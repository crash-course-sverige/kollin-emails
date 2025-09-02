#!/usr/bin/env node

/**
 * Email Draft Sender for Kollin
 * Sends draft emails to kristofer@kollin.io for testing
 * 
 * Usage: ts-node tools/email-sender.ts [template-file] [user-data-file]
 * Example: ts-node tools/email-sender.ts output/drafts/welcome-email-new-users.html data/test-user.json
 */

import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import Handlebars from 'handlebars';
import { config } from 'dotenv';
import { PersonalizationData, EmailConfig } from '../types';

// Load environment variables from .env file
config();

// Register Handlebars helpers
Handlebars.registerHelper('contains', function(str: string, substring: string): boolean {
  if (typeof str === 'string' && typeof substring === 'string') {
    return str.includes(substring);
  }
  return false;
});

// Configuration
const CONFIG = {
  // Test email address
  testEmail: 'kristofer@kollin.io',
  
  // SMTP Configuration (using Gmail as example - you can change this)
  smtp: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASS || 'your-app-password'
    }
  },
  
  // Email defaults
  from: 'Kollin Test <test@kollin.se>',
  subject: '[TEST] Kollin Email Draft'
};

interface UserData {
  customer: PersonalizationData;
}

/**
 * Convert Liquid template to Handlebars template
 * Basic conversion for testing purposes
 */
function liquidToHandlebars(liquidTemplate: string): string {
  let result = liquidTemplate;
  
  // Remove Liquid comments first
  result = result.replace(/\{\%\s*comment\s*\%\}[\s\S]*?\{\%\s*endcomment\s*\%\}/g, '');
  
  // Convert Liquid variables with defaults
  result = result.replace(/\{\{\s*customer\.(\w+)\s*\|\s*default:\s*"([^"]+)"\s*\}\}/g, '{{#if customer.$1}}{{customer.$1}}{{else}}$2{{/if}}');
  
  // Convert simple Liquid variables
  result = result.replace(/\{\{\s*customer\.(\w+)\s*\}\}/g, '{{customer.$1}}');
  
  // Convert complex conditionals with contains
  result = result.replace(/\{\%\s*if\s+customer\.(\w+)\s+and\s+customer\.(\w+)\s*\%\}/g, '{{#if customer.$1}}{{#if customer.$2}}');
  result = result.replace(/\{\%\s*if\s+customer\.(\w+)\s+contains\s+"([^"]+)"\s*\%\}/g, '{{#if (contains customer.$1 "$2")}}');
  
  // Convert basic conditionals
  result = result.replace(/\{\%\s*if\s+customer\.(\w+)\s*\%\}/g, '{{#if customer.$1}}');
  result = result.replace(/\{\%\s*unless\s+customer\.(\w+)\s*\%\}/g, '{{#unless customer.$1}}');
  
  // Convert elsif to nested if-else (simpler approach)
  result = result.replace(/\{\%\s*elsif\s+customer\.(\w+)\s+contains\s+"([^"]+)"\s*\%\}/g, '{{/if}}{{#if (contains customer.$1 "$2")}}');
  result = result.replace(/\{\%\s*elsif\s+customer\.(\w+)\s*\%\}/g, '{{/if}}{{#if customer.$1}}');
  
  // Convert else
  result = result.replace(/\{\%\s*else\s*\%\}/g, '{{else}}');
  
  // Convert end tags
  result = result.replace(/\{\%\s*endif\s*\%\}/g, '{{/if}}');
  result = result.replace(/\{\%\s*endunless\s*\%\}/g, '{{/unless}}');
  
  return result;
}

/**
 * Load and parse template file
 */
function loadTemplate(templatePath: string): string {
  try {
    const fullPath = path.resolve(templatePath);
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Determine if it's a Liquid template (contains {% or {{ with customer.)
    const isLiquid = (content.includes('{%') || (content.includes('{{') && content.includes('customer.')));
    
    if (isLiquid) {
      console.log('📝 Converting Liquid template to Handlebars...');
      return liquidToHandlebars(content);
    }
    
    console.log('📄 Loading HTML template...');
    return content;
  } catch (error) {
    console.error('❌ Error loading template:', (error as Error).message);
    process.exit(1);
  }
}

/**
 * Load test user data
 */
function loadUserData(dataPath?: string): UserData {
  try {
    if (!dataPath) {
      // Default test user data
      return {
        customer: {
          first_name: 'Kristofer',
          last_name: 'Espinosa',
          email: 'kristofer@kollin.io',
          school_name: 'Kungliga Tekniska högskolan',
          program_name: 'Civilingenjörsutbildning i datateknik',
          enrollment_year: 2023,
          premium: false,
          onboarded: false,
          credits: 45,
          study_streak: 7
        }
      };
    }
    
    const fullPath = path.resolve(dataPath);
    const content = fs.readFileSync(fullPath, 'utf8');
    return JSON.parse(content) as UserData;
  } catch (error) {
    console.error('❌ Error loading user data:', (error as Error).message);
    console.log('📝 Using default test data...');
    return {
      customer: {
        first_name: 'Kristofer',
        last_name: 'Espinosa',
        email: 'kristofer@kollin.io',
        school_name: 'Kungliga Tekniska högskolan',
        program_name: 'Civilingenjörsutbildning i datateknik',
        enrollment_year: 2023,
        premium: false,
        onboarded: false,
        credits: 45,
        study_streak: 7
      }
    };
  }
}

/**
 * Create email transporter
 */
function createTransporter(): nodemailer.Transporter {
  return nodemailer.createTransport(CONFIG.smtp);
}

/**
 * Send email
 */
async function sendEmail(htmlContent: string, subject: string, userData: UserData): Promise<nodemailer.SentMessageInfo> {
  try {
    const transporter = createTransporter();
    
    // Verify connection
    await transporter.verify();
    console.log('✅ SMTP connection verified');
    
    // Compile template with user data
    const template = Handlebars.compile(htmlContent);
    const compiledHtml = template(userData);
    
    // Email options
    const mailOptions: EmailConfig = {
      from: CONFIG.from,
      to: CONFIG.testEmail,
      subject: subject,
      html: compiledHtml,
      // Add text version for better deliverability
      text: compiledHtml.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
    };
    
    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Email sent successfully!');
    console.log('📬 Message ID:', info.messageId);
    console.log('📮 Sent to:', CONFIG.testEmail);
    
    return info;
  } catch (error) {
    console.error('❌ Error sending email:', (error as Error).message);
    
    if ((error as any).code === 'EAUTH') {
      console.log('\n🔐 Authentication failed. Please check:');
      console.log('1. EMAIL_USER environment variable is set');
      console.log('2. EMAIL_PASS environment variable is set (use App Password for Gmail)');
      console.log('3. Enable 2FA and generate App Password: https://support.google.com/accounts/answer/185833');
    }
    
    process.exit(1);
  }
}

/**
 * Main function
 */
async function main(): Promise<void> {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('📧 Kollin Email Draft Sender');
    console.log('');
    console.log('Usage: ts-node tools/email-sender.ts [template-file] [user-data-file]');
    console.log('');
    console.log('Examples:');
    console.log('  ts-node tools/email-sender.ts output/drafts/welcome-email-new-users.html');
    console.log('  ts-node tools/email-sender.ts output/drafts/welcome-email-customerio-template.liquid data/test-user.json');
    console.log('');
    console.log('Environment variables needed:');
    console.log('  EMAIL_USER - Your email address (e.g., your-email@gmail.com)');
    console.log('  EMAIL_PASS - Your email app password');
    console.log('');
    process.exit(1);
  }
  
  const templatePath = args[0];
  const dataPath = args[1];
  
  console.log('🚀 Starting email draft sender...');
  console.log('📄 Template:', templatePath);
  console.log('📊 Data:', dataPath || 'default test data');
  console.log('📧 Recipient:', CONFIG.testEmail);
  console.log('');
  
  // Load template and data
  const template = loadTemplate(templatePath);
  const userData = loadUserData(dataPath);
  
  // Generate subject line
  const templateName = path.basename(templatePath, path.extname(templatePath));
  const subject = `[TEST] ${templateName} - Kollin Email Draft`;
  
  // Send email
  await sendEmail(template, subject, userData);
  
  console.log('');
  console.log('✨ Done! Check your inbox at kristofer@kollin.io');
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

export { sendEmail, loadTemplate, loadUserData };
