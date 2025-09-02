# 📧 Kollin Email Testing Tools

Send draft emails directly to your inbox for testing and preview.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Email Credentials

**Option A: Gmail (Recommended for testing)**
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: https://support.google.com/accounts/answer/185833
3. Set environment variables:
```bash
export EMAIL_USER="your-email@gmail.com"
export EMAIL_PASS="your-16-character-app-password"
```

**Option B: Other SMTP Providers**
Copy `env.example` to `.env` and configure your SMTP settings.

### 3. Send Test Emails

**Send welcome email:**
```bash
npm run send-welcome
```

**Send Liquid template with test data:**
```bash
npm run send-welcome-liquid
```

**Send with custom test data:**
```bash
npm run test-email
```

**Send any template:**
```bash
node tools/email-sender.js path/to/template.html path/to/data.json
```

## 📋 Usage Examples

### Basic Usage
```bash
# Send HTML template with default test data
node tools/email-sender.js output/drafts/welcome-email-new-users.html

# Send Liquid template with specific user data
node tools/email-sender.js output/drafts/welcome-email-customerio-template.liquid data/test-user.json
```

### Test Different User Scenarios

**New KTH Engineering Student:**
```json
{
  "customer": {
    "first_name": "Erik",
    "school_name": "Kungliga Tekniska högskolan",
    "program_name": "Civilingenjörsutbildning i datateknik",
    "premium": false,
    "onboarded": false
  }
}
```

**Premium Psychology Student:**
```json
{
  "customer": {
    "first_name": "Anna",
    "school_name": "Stockholms universitet", 
    "program_name": "Kandidatprogram i psykologi",
    "premium": true,
    "onboarded": true,
    "study_streak": 23
  }
}
```

**User with Missing Data (test fallbacks):**
```json
{
  "customer": {
    "email": "test@example.com"
  }
}
```

## 🔧 Features

### ✅ Liquid Template Support
- Converts Customer.io Liquid syntax to Handlebars
- Supports `{{ customer.field | default: "fallback" }}`
- Handles `{% if %}`, `{% unless %}`, `{% elsif %}` conditionals
- Processes `contains` operators

### ✅ Smart Personalization Testing
- Test with different user data scenarios
- Verify fallback behavior for missing data
- Preview program-specific content

### ✅ Multiple SMTP Providers
- Gmail (recommended for testing)
- SendGrid
- Mailgun  
- Custom SMTP servers

### ✅ Email Deliverability
- Generates text version automatically
- Proper SMTP authentication
- Connection verification

## 🎯 Testing Scenarios

### Test Different User Types
```bash
# New user (no school/program data)
echo '{"customer":{"first_name":"Test"}}' | node tools/email-sender.js output/drafts/welcome-email-customerio-template.liquid

# KTH Engineering student
node tools/email-sender.js output/drafts/welcome-email-customerio-template.liquid data/kth-engineering-user.json

# Premium user
node tools/email-sender.js output/drafts/welcome-email-customerio-template.liquid data/premium-user.json
```

### Test Personalization Fallbacks
```bash
# Test with minimal data
echo '{"customer":{}}' | node tools/email-sender.js output/drafts/welcome-email-customerio-template.liquid
```

## 🐛 Troubleshooting

### Authentication Errors
```
❌ Error sending email: Invalid login: 535-5.7.8 Username and Password not accepted
```

**Solution:** 
1. Enable 2FA on Gmail
2. Generate App Password (not your regular password)
3. Use the 16-character app password

### Template Errors
```
❌ Error loading template: ENOENT: no such file or directory
```

**Solution:** Check file path is correct relative to project root.

### SMTP Connection Issues
```
❌ Error sending email: connect ECONNREFUSED
```

**Solution:** 
1. Check your internet connection
2. Verify SMTP host and port settings
3. Check if your firewall blocks SMTP ports

## 📊 Email Preview Tips

### Test Mobile Rendering
- Forward the email to your phone
- Check responsive design on different screen sizes
- Verify touch-friendly CTA buttons

### Test Email Clients
- Gmail (web, mobile app)
- Outlook (web, desktop)
- Apple Mail
- Thunderbird

### Verify Personalization
- Test with users who have complete profiles
- Test with users missing school/program data
- Test with premium vs free users
- Test with different program types (engineering, psychology, etc.)

## 🔄 Integration with Customer.io

Once you're happy with your email:

1. **Copy the Liquid template** to Customer.io
2. **Set up the campaign trigger** (signup events)
3. **Configure audience targeting** (exclude test accounts)
4. **Test with real user data** using Customer.io's preview feature
5. **Launch to small percentage** first (10%)

## 📈 Performance Monitoring

After sending test emails, monitor:
- Email rendering across different clients
- Link functionality (UTM tracking)
- Mobile responsiveness
- Loading time for images
- Spam score (use tools like Mail Tester)

This tool helps you perfect your emails before deploying them to thousands of users! 🎯
