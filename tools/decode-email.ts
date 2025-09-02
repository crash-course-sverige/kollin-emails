#!/usr/bin/env node

/**
 * Email HTML Decoder
 * 
 * Decodes quoted-printable encoded HTML email content
 * Converted from Python to TypeScript for consistency
 */

import fs from 'fs';
import path from 'path';

/**
 * Decode quoted-printable encoded content
 */
function decodeQuotedPrintable(encoded: string): string {
  return encoded
    // Replace =XX hex sequences with actual characters
    .replace(/=([0-9A-F]{2})/gi, (match, hex) => {
      return String.fromCharCode(parseInt(hex, 16));
    })
    // Replace soft line breaks (= at end of line)
    .replace(/=\r?\n/g, '')
    // Replace remaining = sequences
    .replace(/=\r/g, '\r')
    .replace(/=\n/g, '\n');
}

/**
 * Decode quoted-printable encoded HTML email content
 */
function decodeEmailHtml(inputFile: string, outputFile?: string): boolean {
  try {
    const resolvedInputPath = path.resolve(inputFile);
    const finalOutputFile = outputFile || inputFile.replace('.html', '-decoded.html');
    const resolvedOutputPath = path.resolve(finalOutputFile);
    
    // Read encoded content
    const encodedContent = fs.readFileSync(resolvedInputPath, 'utf8');
    
    // Decode quoted-printable
    const decodedContent = decodeQuotedPrintable(encodedContent);
    
    // Write decoded content
    fs.writeFileSync(resolvedOutputPath, decodedContent, 'utf8');
    
    console.log(`✅ Successfully decoded ${path.basename(inputFile)} → ${path.basename(finalOutputFile)}`);
    console.log(`📁 Input:  ${resolvedInputPath}`);
    console.log(`📁 Output: ${resolvedOutputPath}`);
    
    return true;
    
  } catch (error) {
    console.error('❌ Error decoding file:', (error as Error).message);
    return false;
  }
}

/**
 * Decode multiple email files
 */
function decodeMultipleFiles(inputFiles: string[], outputDir?: string): boolean {
  let allSuccessful = true;
  
  for (const inputFile of inputFiles) {
    try {
      let outputFile: string;
      
      if (outputDir) {
        const basename = path.basename(inputFile, path.extname(inputFile));
        const extension = path.extname(inputFile);
        outputFile = path.join(outputDir, `${basename}-decoded${extension}`);
      } else {
        outputFile = inputFile.replace(path.extname(inputFile), `-decoded${path.extname(inputFile)}`);
      }
      
      const success = decodeEmailHtml(inputFile, outputFile);
      if (!success) {
        allSuccessful = false;
      }
    } catch (error) {
      console.error(`❌ Failed to process ${inputFile}:`, (error as Error).message);
      allSuccessful = false;
    }
  }
  
  return allSuccessful;
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('📧 Kollin Email HTML Decoder');
    console.log('');
    console.log('Usage: ts-node decode-email.ts <input-file> [output-file]');
    console.log('       ts-node decode-email.ts <input-file1> <input-file2> ... --output-dir <dir>');
    console.log('');
    console.log('Examples:');
    console.log('  ts-node decode-email.ts email-template.html');
    console.log('  ts-node decode-email.ts email-template.html decoded-email.html');
    console.log('  ts-node decode-email.ts *.html --output-dir decoded/');
    console.log('');
    console.log('Description:');
    console.log('  Decodes quoted-printable encoded HTML email content.');
    console.log('  Useful for processing email templates exported from email clients.');
    process.exit(1);
  }
  
  // Check for output directory flag
  const outputDirIndex = args.indexOf('--output-dir');
  let outputDir: string | undefined;
  let inputFiles: string[];
  
  if (outputDirIndex !== -1) {
    outputDir = args[outputDirIndex + 1];
    inputFiles = args.slice(0, outputDirIndex);
    
    // Create output directory if it doesn't exist
    if (outputDir && !fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  } else {
    inputFiles = args.slice(0, -1);
    const lastArg = args[args.length - 1];
    
    // If we have more than one argument and the last one doesn't exist as a file,
    // treat it as output file for single file mode
    if (args.length === 2 && !fs.existsSync(lastArg)) {
      const inputFile = args[0];
      const outputFile = args[1];
      decodeEmailHtml(inputFile, outputFile);
      process.exit(0);
    } else {
      inputFiles = args;
    }
  }
  
  if (inputFiles.length === 1 && !outputDir) {
    // Single file mode
    decodeEmailHtml(inputFiles[0]);
  } else {
    // Multiple files mode
    const success = decodeMultipleFiles(inputFiles, outputDir);
    process.exit(success ? 0 : 1);
  }
}

export { decodeEmailHtml, decodeQuotedPrintable, decodeMultipleFiles };
