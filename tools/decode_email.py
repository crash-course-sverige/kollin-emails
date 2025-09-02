#!/usr/bin/env python3
import quopri
import sys

def decode_email_html(input_file, output_file):
    """Decode quoted-printable encoded HTML email content"""
    try:
        with open(input_file, 'rb') as f:
            encoded_content = f.read()
        
        # Decode quoted-printable
        decoded_content = quopri.decodestring(encoded_content)
        
        # Write decoded content
        with open(output_file, 'wb') as f:
            f.write(decoded_content)
        
        print(f"Successfully decoded {input_file} to {output_file}")
        return True
        
    except Exception as e:
        print(f"Error decoding file: {e}")
        return False

if __name__ == "__main__":
    input_file = "email-template.html"
    output_file = "email-template-decoded.html"
    
    decode_email_html(input_file, output_file)
