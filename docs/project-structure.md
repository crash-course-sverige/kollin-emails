# Email Assistant Project Structure

## Recommended Folder Organization

```
emails/
├── .cursorrules                          # Main Cursor rules file
├── README.md                            # Project overview and usage
├── 
├── context/                             # Context engineering files
│   ├── brand-context.md                 # Brand voice, colors, guidelines
│   ├── audience-segments.md             # User personas and segments
│   ├── campaign-types.md                # Different email campaign contexts
│   ├── liquid-patterns.md               # Liquid template patterns
│   └── writing-guidelines.md            # Tone, style, language rules
│
├── templates/                           # Email template library
│   ├── base/                           # Base templates
│   │   ├── kollin-base.html            # Main template structure
│   │   ├── components/                 # Reusable components
│   │   │   ├── header.html
│   │   │   ├── footer.html
│   │   │   ├── cta-button.html
│   │   │   ├── content-block.html
│   │   │   └── social-links.html
│   │   └── layouts/                    # Different layout options
│   │       ├── single-column.html
│   │       ├── two-column.html
│   │       └── newsletter.html
│   │
│   ├── campaigns/                      # Campaign-specific templates
│   │   ├── onboarding/
│   │   │   ├── welcome.html
│   │   │   ├── setup-guide.html
│   │   │   └── first-study-session.html
│   │   ├── engagement/
│   │   │   ├── weekly-progress.html
│   │   │   ├── feature-announcement.html
│   │   │   └── milestone-celebration.html
│   │   ├── conversion/
│   │   │   ├── trial-reminder.html
│   │   │   ├── upgrade-benefits.html
│   │   │   └── final-chance.html
│   │   └── retention/
│   │       ├── win-back.html
│   │       ├── re-engagement.html
│   │       └── comeback-offer.html
│   │
│   └── transactional/                  # System emails
│       ├── verification.html
│       ├── password-reset.html
│       ├── billing-receipt.html
│       └── security-alert.html
│
├── content/                            # Content strategy and examples
│   ├── subject-lines/                  # Subject line library
│   │   ├── onboarding.md
│   │   ├── engagement.md
│   │   ├── conversion.md
│   │   └── retention.md
│   ├── copy-examples/                  # Email copy examples
│   │   ├── welcome-series.md
│   │   ├── feature-announcements.md
│   │   ├── progress-updates.md
│   │   └── win-back-campaigns.md
│   └── personalization/                # Personalization strategies
│       ├── user-segments.md
│       ├── dynamic-content.md
│       └── behavioral-triggers.md
│
├── data/                               # Data and testing files
│   ├── user-personas.json             # Detailed user personas
│   ├── test-scenarios.json            # Testing scenarios
│   ├── campaign-metrics.json          # Success metrics and KPIs
│   └── a-b-test-results.json          # A/B testing data
│
├── tools/                              # Automation and helper tools
│   ├── email-generator.js             # Main email generation script
│   ├── template-validator.js          # HTML/CSS validation
│   ├── personalization-tester.js      # Test personalization logic
│   ├── subject-line-analyzer.js       # Subject line optimization
│   └── preview-generator.js           # Generate email previews
│
├── assets/                             # Static assets
│   ├── images/                        # Email images
│   │   ├── logos/
│   │   ├── icons/
│   │   ├── headers/
│   │   └── social/
│   ├── css/                           # Shared CSS
│   │   ├── kollin-email-styles.css
│   │   └── dark-mode.css
│   └── fonts/                         # Font files
│
├── output/                             # Generated emails
│   ├── drafts/                        # Work in progress
│   ├── ready/                         # Ready for review
│   └── sent/                          # Archive of sent emails
│
└── docs/                              # Documentation
    ├── setup-guide.md                 # How to use the system
    ├── best-practices.md              # Email best practices
    ├── troubleshooting.md             # Common issues
    └── changelog.md                   # Version history
```

## Key Benefits of This Structure

1. **Context Engineering**: Separate context files provide rich background for the AI
2. **Modular Templates**: Reusable components speed up email creation
3. **Campaign Organization**: Clear separation by email purpose and audience
4. **Testing Support**: Built-in testing data and scenarios
5. **Automation Ready**: Tools folder for scripts and automation
6. **Scalable**: Easy to add new campaigns, templates, and content types

## Usage Workflow

1. **Brief the Assistant**: "Create a welcome email for new KTH engineering students"
2. **AI Process**: 
   - Reads brand context and guidelines
   - Identifies user segment (new users, engineering, KTH)
   - Selects appropriate template and components
   - Applies personalization patterns
   - Generates email with proper Liquid syntax
3. **Output**: Complete email ready for Customer.io

## Next Steps

1. Implement this folder structure
2. Create comprehensive .cursorrules file
3. Populate context files with existing knowledge
4. Build template library from existing examples
5. Create automation tools for email generation
