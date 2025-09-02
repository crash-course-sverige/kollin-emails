#!/usr/bin/env node

/**
 * Customer.io API Integration Helper
 * 
 * Since Customer.io doesn't support creating new email templates via API,
 * this script helps with the hybrid approach:
 * 1. Create template manually in Customer.io (one-time)
 * 2. Update content programmatically via API
 */

import fs from 'fs';
import path from 'path';
import { CustomerIOConfig, DeploymentResult } from '../types';

interface TransactionalEmailData {
  to: string;
  subject: string;
  body: string;
  from?: string;
}

interface DeploymentOptions {
  mode?: 'update' | 'send';
  transactionalId?: string;
  contentId?: string;
  to?: string;
  from?: string;
}

class CustomerIOAPI {
  private apiKey: string;
  private baseURL: string;

  constructor(apiKey: string, region: 'us' | 'eu' = 'us') {
    this.apiKey = apiKey;
    this.baseURL = region === 'eu' 
      ? 'https://api-eu.customer.io/v1' 
      : 'https://api.customer.io/v1';
  }

  /**
   * Update existing transactional email template content
   * Note: Template must already exist in Customer.io
   */
  async updateTransactionalTemplate(transactionalId: string, contentId: string, htmlContent: string): Promise<any> {
    const url = `${this.baseURL}/transactional/${transactionalId}/content/${contentId}`;
    
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          body: htmlContent,
          type: 'email'
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('❌ Failed to update template:', (error as Error).message);
      throw error;
    }
  }

  /**
   * Send transactional email with full HTML content
   * No template needed - sends complete email
   */
  async sendTransactionalEmail(emailData: TransactionalEmailData): Promise<any> {
    const url = `${this.baseURL}/send/email`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(emailData)
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('❌ Failed to send email:', (error as Error).message);
      throw error;
    }
  }

  /**
   * Trigger existing broadcast campaign
   */
  async triggerBroadcast(broadcastId: string, data: Record<string, any> = {}): Promise<any> {
    const url = `${this.baseURL}/campaigns/${broadcastId}/triggers`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          data,
          email_add_duplicates: false,
          email_ignore_missing: false
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('❌ Failed to trigger broadcast:', (error as Error).message);
      throw error;
    }
  }
}

/**
 * Deploy email template to Customer.io
 */
async function deployEmail(filePath: string, options: DeploymentOptions = {}): Promise<DeploymentResult | void> {
  try {
    // Read email file
    const fullPath = path.resolve(filePath);
    const htmlContent = fs.readFileSync(fullPath, 'utf8');
    
    // Extract metadata
    const subjectMatch = htmlContent.match(/Subject Line: (.+)/);
    const subject = subjectMatch ? subjectMatch[1].replace(/\n/, '') : 'Default Subject';
    
    console.log('\n🚀 CUSTOMER.IO API DEPLOYMENT\n');
    console.log('📧 Email File:', path.basename(filePath));
    console.log('📝 Subject:', subject);
    
    // Initialize API client
    const apiKey = process.env.CUSTOMERIO_API_KEY;
    if (!apiKey) {
      console.error('❌ Missing CUSTOMERIO_API_KEY environment variable');
      console.log('\n💡 Add to your .env file:');
      console.log('CUSTOMERIO_API_KEY=your_api_key_here');
      return;
    }
    
    const client = new CustomerIOAPI(apiKey);
    
    if (options.mode === 'update' && options.transactionalId && options.contentId) {
      // Update existing template
      console.log(`\n🔄 Updating template ${options.transactionalId}...`);
      const result = await client.updateTransactionalTemplate(
        options.transactionalId, 
        options.contentId, 
        htmlContent
      );
      console.log('✅ Template updated successfully!');
      return {
        success: true,
        templateId: options.transactionalId,
        message: 'Template updated successfully'
      };
      
    } else if (options.mode === 'send' && options.to) {
      // Send as transactional email
      console.log(`\n📤 Sending email to ${options.to}...`);
      const result = await client.sendTransactionalEmail({
        to: options.to,
        subject: subject,
        body: htmlContent,
        from: options.from || 'hello@kollin.se'
      });
      console.log('✅ Email sent successfully!');
      return {
        success: true,
        message: `Email sent to ${options.to}`
      };
      
    } else {
      // Show available options
      console.log('\n📋 AVAILABLE DEPLOYMENT OPTIONS:\n');
      console.log('1. UPDATE EXISTING TEMPLATE:');
      console.log('   ts-node customerio-api-deploy.ts email.liquid --mode=update --transactional-id=123 --content-id=456');
      console.log('\n2. SEND AS TRANSACTIONAL EMAIL:');
      console.log('   ts-node customerio-api-deploy.ts email.liquid --mode=send --to=test@example.com');
      console.log('\n3. MANUAL UPLOAD (Recommended for new templates):');
      console.log('   - Copy content with: ts-node deploy-to-customerio.ts email.liquid');
      console.log('   - Paste in Customer.io Design Studio');
      console.log('\n💡 For new email templates, use the manual upload method first!');
    }
    
  } catch (error) {
    console.error('❌ Deployment failed:', (error as Error).message);
    return {
      success: false,
      message: (error as Error).message,
      errors: [(error as Error).message]
    };
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  const filePath = args[0];
  
  if (!filePath) {
    console.log('Usage: ts-node customerio-api-deploy.ts <email-file> [options]');
    console.log('\nOptions:');
    console.log('  --mode=update          Update existing template');
    console.log('  --mode=send            Send as transactional email');
    console.log('  --transactional-id=X   Template ID (for update mode)');
    console.log('  --content-id=X         Content ID (for update mode)');
    console.log('  --to=email@domain.com  Recipient (for send mode)');
    console.log('  --from=email@domain.com Sender (optional)');
    process.exit(0);
  }
  
  // Parse options
  const options: DeploymentOptions = {};
  args.slice(1).forEach(arg => {
    const [key, value] = arg.replace('--', '').split('=');
    const normalizedKey = key.replace('-', '_') as keyof DeploymentOptions;
    (options as any)[normalizedKey] = value;
  });
  
  deployEmail(filePath, options);
}

export { CustomerIOAPI, deployEmail };
