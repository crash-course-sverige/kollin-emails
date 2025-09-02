#!/usr/bin/env node

/**
 * Deploy Email to Customer.io Helper
 * 
 * This script helps prepare your local email templates for Customer.io upload
 */

import fs from 'fs';
import path from 'path';

interface EmailMetadata {
  subject?: string;
  preheader?: string;
}

function deployEmail(filePath: string): void {
  try {
    const fullPath = path.resolve(filePath);
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Extract metadata from comments
    const subjectMatch = content.match(/Subject Line: (.+)/);
    const preheaderMatch = content.match(/Preheader: (.+)/);
    
    console.log('\n🚀 CUSTOMER.IO DEPLOYMENT READY\n');
    console.log('📧 Email File:', path.basename(filePath));
    
    if (subjectMatch) {
      console.log('📝 Subject:', subjectMatch[1]);
    }
    
    if (preheaderMatch) {
      console.log('👀 Preheader:', preheaderMatch[1]);
    }
    
    console.log('\n📋 COPY THIS CONTENT TO CUSTOMER.IO:\n');
    console.log('=' .repeat(60));
    console.log(content);
    console.log('=' .repeat(60));
    
    console.log('\n✅ NEXT STEPS:');
    console.log('1. Copy the content above');
    console.log('2. Go to Customer.io Design Studio');
    console.log('3. Create new email → Code editor');
    console.log('4. Paste the content');
    console.log('5. Set subject line and preheader');
    console.log('6. Test and deploy!\n');
    
  } catch (error) {
    console.error('❌ Error reading file:', (error as Error).message);
  }
}

// CLI usage
const filePath = process.argv[2];
if (!filePath) {
  console.log('Usage: ts-node deploy-to-customerio.ts <email-file>');
  console.log('Example: ts-node deploy-to-customerio.ts output/drafts/welcome-email-customerio-template.liquid');
} else {
  deployEmail(filePath);
}

export { deployEmail };
