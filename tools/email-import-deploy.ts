#!/usr/bin/env node

/**
 * Customer.io Email Import Deployment
 * 
 * Uses Customer.io's email import feature to programmatically upload templates
 * by sending emails to their import address
 */

import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { config } from 'dotenv';
import { EmailConfig } from '../types';

config();

interface ImportOptions {
  subject?: string;
  preheader?: string;
}

class CustomerIOEmailImporter {
  private transporter!: nodemailer.Transporter;

  constructor() {
    this.setupTransporter();
  }

  private setupTransporter(): void {
    // Use environment variables for email configuration
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  /**
   * Import email template to Customer.io by sending to import address
   */
  async importEmail(filePath: string, importAddress: string, options: ImportOptions = {}): Promise<nodemailer.SentMessageInfo> {
    try {
      // Read email file
      const fullPath = path.resolve(filePath);
      const htmlContent = fs.readFileSync(fullPath, 'utf8');
      
      // Extract metadata from comments
      const subjectMatch = htmlContent.match(/Subject Line: (.+)/);
      const preheaderMatch = htmlContent.match(/Preheader: (.+)/);
      
      const subject = subjectMatch 
        ? subjectMatch[1].replace(/\n/, '').trim()
        : `Kollin Email Template - ${path.basename(filePath)}`;
      
      const preheader = preheaderMatch 
        ? preheaderMatch[1].replace(/\n/, '').trim()
        : '';

      console.log('\n📧 CUSTOMER.IO EMAIL IMPORT\n');
      console.log('📁 File:', path.basename(filePath));
      console.log('📝 Subject:', subject);
      console.log('👀 Preheader:', preheader);
      console.log('📮 Import Address:', importAddress);
      
      // Prepare email for import
      const emailOptions: EmailConfig & { headers?: Record<string, string> } = {
        from: process.env.EMAIL_USER || '',
        to: importAddress,
        subject: subject,
        html: htmlContent,
        text: `Kollin Email Template Import\n\nFile: ${path.basename(filePath)}\nSubject: ${subject}\n\nThis email contains HTML content for Customer.io import.`
      };

      // Add preheader as custom header if available
      if (preheader) {
        emailOptions.headers = {
          'X-Preheader': preheader
        };
      }

      console.log('\n🚀 Sending email to Customer.io import address...');
      
      const result = await this.transporter.sendMail(emailOptions);
      
      console.log('✅ Email sent successfully!');
      console.log('📬 Message ID:', result.messageId);
      console.log('\n💡 Next steps:');
      console.log('1. Check Customer.io Design Studio');
      console.log('2. Look for "Imported from Inbound Email" folder');
      console.log('3. Find your template by subject line and timestamp');
      console.log('4. Edit and customize as needed');
      
      return result;
      
    } catch (error) {
      console.error('❌ Import failed:', (error as Error).message);
      throw error;
    }
  }

  /**
   * Get workspace import address from Customer.io
   * Note: This would need to be retrieved manually from Customer.io UI
   */
  getImportInstructions(): void {
    console.log('\n📋 HOW TO GET YOUR IMPORT ADDRESS:\n');
    console.log('1. Go to Customer.io Design Studio');
    console.log('2. Click "Import" button');
    console.log('3. Select "Copy Import Email Address"');
    console.log('4. Use that address with this tool');
    console.log('\n💡 For specific folders:');
    console.log('1. Navigate to desired folder in Design Studio');
    console.log('2. Click options menu (⋯)');
    console.log('3. Select "Copy Import Email Address"');
    console.log('4. Use folder-specific address');
  }

  /**
   * Validate email configuration
   */
  async validateConfig(): Promise<boolean> {
    try {
      console.log('🔍 Validating email configuration...');
      await this.transporter.verify();
      console.log('✅ Email configuration is valid');
      return true;
    } catch (error) {
      console.error('❌ Email configuration error:', (error as Error).message);
      console.log('\n💡 Check your .env file:');
      console.log('EMAIL_USER=your-email@gmail.com');
      console.log('EMAIL_PASS=your-app-password');
      return false;
    }
  }
}

/**
 * Deploy email template via Customer.io import
 */
async function deployViaImport(filePath: string, importAddress?: string): Promise<void> {
  try {
    const importer = new CustomerIOEmailImporter();
    
    // Validate configuration first
    const isValid = await importer.validateConfig();
    if (!isValid) {
      return;
    }
    
    if (!importAddress) {
      importer.getImportInstructions();
      return;
    }
    
    // Import the email
    await importer.importEmail(filePath, importAddress);
    
  } catch (error) {
    console.error('❌ Deployment failed:', (error as Error).message);
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  const filePath = args[0];
  const importAddress = args[1];
  
  if (!filePath) {
    console.log('Usage: ts-node email-import-deploy.ts <email-file> [import-address]');
    console.log('\nExamples:');
    console.log('  # Get import instructions');
    console.log('  ts-node email-import-deploy.ts welcome-email.liquid');
    console.log('');
    console.log('  # Import to workspace');
    console.log('  ts-node email-import-deploy.ts welcome-email.liquid db3f294e-ab35-4616-9ab3-51d60447414e@import.customer.io');
    console.log('');
    console.log('  # Import to specific folder');
    console.log('  ts-node email-import-deploy.ts welcome-email.liquid folder-uuid@import.customer.io');
    process.exit(0);
  }
  
  deployViaImport(filePath, importAddress);
}

export { CustomerIOEmailImporter, deployViaImport };
