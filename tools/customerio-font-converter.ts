#!/usr/bin/env node

/**
 * Customer.io Font Converter
 * 
 * Converts standard font styles to Customer.io Design Studio component syntax
 */

import fs from 'fs';
import path from 'path';

interface FontMappings {
  [key: string]: string;
}

class CustomerIOFontConverter {
  private fontMappings: FontMappings;

  constructor() {
    // Customer.io font mappings
    this.fontMappings = {
      'proxima-nova': 'globalStyles.fonts.proximanova_ssdnjvmry3e7',
      'proxima-nova-wide': 'globalStyles.fonts.proximanovawide_ssdnjvmry3e7',
      'helvetica': 'globalStyles.fonts.helvetica_ssdnjvmry3e7',
      'arial': 'globalStyles.fonts.arial_ssdnjvmry3e7'
    };
  }

  /**
   * Convert inline font styles to Customer.io components
   */
  convertFontStyles(htmlContent: string): string {
    let converted = htmlContent;

    // Convert h1-h6 tags with font styles
    const headingRegex = /<(h[1-6])\s+style="([^"]*font-family[^"]*)"[^>]*>(.*?)<\/\1>/gi;
    converted = converted.replace(headingRegex, (match, tag, style, content) => {
      const fontWeight = this.extractFontWeight(style);
      const fontFamily = this.extractAndConvertFontFamily(style);
      
      return `<x-base tag="${tag}" font-weight="${fontWeight}" :font-family="${fontFamily}">
  ${content.trim()}
</x-base>`;
    });

    // Convert p tags with font styles
    const paragraphRegex = /<p\s+style="([^"]*font-family[^"]*)"[^>]*>(.*?)<\/p>/gi;
    converted = converted.replace(paragraphRegex, (match, style, content) => {
      const fontWeight = this.extractFontWeight(style);
      const fontFamily = this.extractAndConvertFontFamily(style);
      
      return `<x-base font-weight="${fontWeight}" :font-family="${fontFamily}">
  ${content.trim()}
</x-base>`;
    });

    return converted;
  }

  /**
   * Extract font-weight from style string
   */
  private extractFontWeight(style: string): string {
    const weightMatch = style.match(/font-weight:\s*(\d+|bold|normal)/i);
    if (weightMatch) {
      const weight = weightMatch[1].toLowerCase();
      if (weight === 'bold') return '700';
      if (weight === 'normal') return '400';
      return weight;
    }
    return '400'; // default
  }

  /**
   * Extract and convert font-family to Customer.io format
   */
  private extractAndConvertFontFamily(style: string): string {
    const familyMatch = style.match(/font-family:\s*([^;]+)/i);
    if (familyMatch) {
      const fontFamily = familyMatch[1].toLowerCase();
      
      // Check for proxima-nova variants
      if (fontFamily.includes('proxima-nova') && fontFamily.includes('wide')) {
        return this.fontMappings['proxima-nova-wide'];
      } else if (fontFamily.includes('proxima-nova')) {
        return this.fontMappings['proxima-nova'];
      } else if (fontFamily.includes('helvetica')) {
        return this.fontMappings['helvetica'];
      } else if (fontFamily.includes('arial')) {
        return this.fontMappings['arial'];
      }
    }
    
    return this.fontMappings['proxima-nova']; // default
  }

  /**
   * Convert email template file
   */
  convertFile(inputPath: string, outputPath?: string): string {
    try {
      const content = fs.readFileSync(inputPath, 'utf8');
      const converted = this.convertFontStyles(content);
      
      const finalPath = outputPath || inputPath.replace('.liquid', '-customerio.liquid');
      fs.writeFileSync(finalPath, converted);
      
      console.log(`✅ Converted: ${path.basename(inputPath)} → ${path.basename(finalPath)}`);
      return finalPath;
      
    } catch (error) {
      console.error('❌ Conversion failed:', (error as Error).message);
      throw error;
    }
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  const inputFile = args[0];
  const outputFile = args[1];
  
  if (!inputFile) {
    console.log('Usage: ts-node customerio-font-converter.ts <input-file> [output-file]');
    console.log('\nExample:');
    console.log('  ts-node customerio-font-converter.ts welcome-email.liquid welcome-email-customerio.liquid');
    process.exit(0);
  }
  
  const converter = new CustomerIOFontConverter();
  converter.convertFile(inputFile, outputFile);
}

export { CustomerIOFontConverter };
