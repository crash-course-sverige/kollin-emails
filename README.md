# Kollin Email Marketing Assistant

An AI-powered email marketing system designed specifically for Kollin, the Swedish university study platform. This project provides comprehensive context engineering and structured templates for creating effective email campaigns.

## 🎯 Project Overview

This system enables you to create professional, personalized email campaigns by simply describing what you want to the AI assistant. The assistant has deep knowledge of:

- **Kollin Brand**: Voice, colors, typography, and Swedish university culture
- **User Segments**: Different student types, schools, and programs
- **Campaign Types**: Onboarding, conversion, engagement, and retention
- **Personalization**: Liquid templates with robust fallback strategies

## 🚀 Quick Start

### Basic Usage

Simply tell the assistant what email you want to create:

```
"Create a welcome email for new KTH engineering students"
```

```
"Write a conversion email for free users who have completed 10+ study sessions"
```

```
"Generate a re-engagement email for inactive premium users"
```

The assistant will automatically:

- Select appropriate templates and components
- Apply proper personalization with fallbacks
- Use correct Swedish language and tone
- Follow Kollin brand guidelines
- Include relevant CTAs and social proof

### Advanced Usage

For more specific requirements:

```
"Create an onboarding sequence email 3 for psychology students at Stockholm University, focusing on study group benefits"
```

```
"Write a conversion email for Chalmers engineering students with high AI assistant usage, emphasizing time savings"
```

## 📁 Project Structure

```
emails/
├── .cursorrules                     # Main assistant configuration
├── .cursor/rules/                   # Detailed rule files (.mdc format)
│   ├── C00-email-marketing-best-practices.mdc
│   ├── C01-brand-voice-guidelines.mdc
│   ├── C02-liquid-personalization-patterns.mdc
│   ├── C10-onboarding-campaign-patterns.mdc
│   └── C11-conversion-campaign-patterns.mdc
├── context/                         # Context files for AI understanding
│   ├── audience-segments.md
│   ├── campaign-types.md
│   └── writing-guidelines.md
├── templates/                       # Email template library
│   ├── base/                       # Base templates and components
│   └── campaigns/                  # Campaign-specific templates
├── data/                           # Test data and user personas
└── content/                        # Content examples and subject lines
```

## 🎨 Brand Guidelines

### Colors

- **Primary**: `#2A0205` (kollin-burgundy)
- **CTA**: `#FA1C0C` (bloody-mary)
- **Secondary**: `#86002A` (bordeaux)
- **Accent**: `#E7552B` (aperol)

### Typography

- **Font**: Proxima Nova with fallbacks
- **Headers**: Bold, burgundy color
- **Body**: 16px, line-height 28px

### Voice & Tone

- **Educational-first**: 80% educational, 20% promotional
- **Supportive**: Like a knowledgeable study buddy
- **Swedish-aware**: Understanding of university culture
- **Professional yet approachable**

## 👥 User Segments

### Primary Segments

1. **New Users** - Onboarding focus
2. **Free Users** - Conversion target
3. **Premium Users** - Retention and engagement
4. **At-Risk Users** - Re-engagement campaigns
5. **Power Users** - Advanced features and advocacy

### School-Based Segments

- **KTH** - Engineering and technical focus
- **Stockholm University** - Research and broad academics
- **Chalmers** - Innovation and practical application
- **Regional Universities** - Localized, practical content

## 📧 Campaign Types

### 1. Onboarding (4-7 emails)

- Welcome and expectation setting
- Profile setup guidance
- Feature introduction
- First study session encouragement
- Community introduction

### 2. Conversion (4-5 emails)

- Usage milestone celebration
- Success stories and case studies
- Clear upgrade benefits
- Final reminder with incentive
- Graceful re-engagement

### 3. Engagement & Education

- Weekly progress updates
- Feature adoption campaigns
- Study tips and strategies
- Achievement celebrations

### 4. Re-engagement (4 emails)

- Gentle return invitation
- New features showcase
- Peer success stories
- Special comeback offers

## 🔧 Personalization

### Available Data

```liquid
customer.first_name / customer.last_name
customer.school_name / customer.program_name
customer.enrollment_year / customer.credits
customer.premium / customer.onboarded
customer.study_streak / customer.study_sessions_completed
```

### Safe Patterns

```liquid
<!-- Always use fallbacks -->
Hej {% if customer.first_name %}{{ customer.first_name }}{% else %}student{% endif %}!

<!-- School context -->
{% if customer.school_name %}
Som student på {{ customer.school_name }}...
{% else %}
Som universitetsstudent...
{% endif %}
```

## 📊 Success Metrics

### Target KPIs

- **Open Rate**: 25-35%
- **Click Rate**: 3-8%
- **Conversion Rate**: 2-5%
- **Unsubscribe Rate**: <0.5%

### Campaign-Specific

- **Onboarding**: >70% completion rate
- **Conversion**: >15% trial-to-paid
- **Re-engagement**: >25% return rate

## 🧪 Testing

### Mock User Data

Use the test scenarios in `data/kollin-mock-users.json`:

- New users (onboarding testing)
- Premium vs free users (conversion testing)
- Different schools and programs
- Various engagement levels

### Testing Checklist

- [ ] Personalization with different user types
- [ ] Mobile responsiveness
- [ ] Dark mode compatibility
- [ ] Swedish language accuracy
- [ ] Brand guideline compliance
- [ ] Link functionality

## 🛠️ Development Workflow

### Creating New Emails

1. **Brief the Assistant**: Describe the email purpose and audience
2. **Review Output**: Check personalization, tone, and brand compliance
3. **Test**: Use mock user data to validate Liquid logic
4. **Refine**: Iterate based on testing results
5. **Deploy**: Upload to Customer.io or email platform

### Adding New Campaign Types

1. Create new `.mdc` rule file in `.cursor/rules/`
2. Follow naming convention: `C##-campaign-type.mdc`
3. Include specific patterns and examples
4. Add templates to `templates/campaigns/`
5. Update context files as needed

## 📚 Reference Files

### Context Engineering

- `context/audience-segments.md` - User personas and segmentation
- `context/campaign-types.md` - Campaign structures and sequences
- `context/writing-guidelines.md` - Swedish language and tone

### Templates

- `templates/base/kollin-base.html` - Master email template
- `templates/base/components/` - Reusable components
- `templates/campaigns/` - Campaign-specific templates

### Rules

- `.cursor/rules/C00-email-marketing-best-practices.mdc` - Core principles
- `.cursor/rules/C01-brand-voice-guidelines.mdc` - Brand consistency
- `.cursor/rules/C02-liquid-personalization-patterns.mdc` - Personalization

## 🔄 Maintenance

### Regular Updates

- Review rules monthly for relevance
- Update user personas based on data insights
- Refresh success stories and social proof
- Test new personalization patterns

### Performance Monitoring

- Track campaign performance metrics
- A/B test subject lines and CTAs
- Monitor unsubscribe rates
- Analyze user feedback

## 🛠️ Development

> **🎯 100% TypeScript Project**: All tools and scripts are written in TypeScript for better type safety, IntelliSense, and maintainability. No Python dependencies required!

### Setup
```bash
pnpm install
pnpm dev  # Start development server (TypeScript)
```

### Available Commands
```bash
# Development
pnpm dev          # Start TypeScript development server
pnpm serve        # Start simple HTTP server on port 8080
pnpm serve-simple # Start simple HTTP server on port 3000

# Email Tools
pnpm send-email           # Send test email
pnpm decode-email         # Decode quoted-printable HTML emails
pnpm deploy-to-customerio # Deploy to Customer.io

# Code Quality
pnpm lint        # Check and fix TypeScript issues
pnpm type-check  # Check TypeScript types without building
pnpm build       # Build TypeScript to JavaScript
pnpm format      # Format all files with Prettier
pnpm format:check # Check if files are properly formatted
```

### Before Committing
1. Run `pnpm type-check` to ensure TypeScript types are correct
2. Run `pnpm lint` to fix any code issues
3. Run `pnpm format` to ensure consistent formatting
4. Test your email templates with the dev server

## 🤝 Contributing

When adding new features or campaigns:

1. Follow existing naming conventions
2. Include comprehensive examples
3. Test with multiple user scenarios
4. Update documentation
5. Maintain brand consistency

## 📞 Support

For questions about the email marketing system:

- **Email**: contact@kollin.io
- **Documentation**: This README and context files
- **Templates**: Check `templates/` directory for examples

---

**Remember**: The goal is to create emails that genuinely help Swedish university students succeed in their studies while growing Kollin's user base through value-first communication.
