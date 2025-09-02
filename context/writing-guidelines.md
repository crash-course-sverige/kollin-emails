# Kollin Email Writing Guidelines

## Brand Voice & Tone

### Core Brand Personality
**Educational First**: We're educators before marketers. Every email should teach something valuable.
**Supportive Mentor**: Like a knowledgeable study buddy who genuinely wants to help.
**Swedish Academic Culture**: Understanding of Swedish university traditions and expectations.
**Technically Credible**: Accurate information with engineering and academic precision.

### Tone Spectrum by Context

#### Onboarding Emails: Encouraging & Guiding
- **Energy Level**: Warm and welcoming, not overwhelming
- **Language**: Clear instructions, step-by-step guidance
- **Emotional Tone**: Excited but patient, like a good teacher
- **Example**: "Välkommen till Kollin! Vi är här för att hjälpa dig lyckas med dina studier."

#### Educational Content: Authoritative & Helpful
- **Energy Level**: Confident and knowledgeable
- **Language**: Precise, informative, actionable
- **Emotional Tone**: Expert guidance with genuine care
- **Example**: "Här är tre beprövade strategier som hjälper KTH-studenter att förbättra sina resultat."

#### Promotional Emails: Value-Focused & Respectful
- **Energy Level**: Enthusiastic but not pushy
- **Language**: Benefit-focused, clear value proposition
- **Emotional Tone**: Respectful of student budgets and priorities
- **Example**: "Premium-funktioner som kan spara dig 5 timmar studietid per vecka."

#### Re-engagement: Understanding & Supportive
- **Energy Level**: Gentle and patient
- **Language**: Empathetic, non-judgmental
- **Emotional Tone**: "We understand student life is busy"
- **Example**: "Vi förstår att studentlivet kan vara intensivt. Kom tillbaka när du är redo."

## Swedish Language Guidelines

### Formality Levels

#### Standard Business Swedish (Most Emails)
- Use "du" form (informal but professional)
- Professional but approachable vocabulary
- Clear, direct communication style
- **Example**: "Du kan förbättra dina studieresultat med dessa verktyg."

#### Academic Swedish (Educational Content)
- Slightly more formal vocabulary
- Technical terms when appropriate
- Maintain accessibility for all education levels
- **Example**: "Forskningsstudier visar att aktiv återkoppling förbättrar inlärningsresultaten."

#### Casual Swedish (Community/Social Content)
- Relaxed, friendly tone
- Conversational language
- Student slang when appropriate
- **Example**: "Kul att se dig aktiv i studiegruppen!"

### Swedish Grammar & Style Rules

#### Personalization Patterns
```liquid
<!-- Correct greeting patterns -->
Hej {{ customer.first_name | default: "student" }}!
Hej {{ customer.first_name | default: "där" }}!

<!-- School references -->
Som student på {{ customer.school_name | default: "ditt universitet" }}...
{% if customer.school_name %}På {{ customer.school_name }} vet vi att...{% endif %}

<!-- Program-specific content -->
{% if customer.program_name %}
Inom {{ customer.program_name }} är det viktigt att...
{% endif %}
```

#### Common Swedish Email Phrases
- **Opening**: "Hej [Name]!", "Kul att höra från dig!", "Hoppas allt är bra!"
- **Transitions**: "Förresten...", "Dessutom...", "Det här kan också intressera dig..."
- **Closing**: "Ha det bra!", "Lycka till med studierna!", "Vi hörs snart!"
- **Call-to-Action**: "Kom igång nu", "Läs mer här", "Prova idag"

#### Technical Terms Translation
- **Study Session**: "Studiesession" (not "studiepass")
- **Flashcards**: "Flashcards" (commonly used) or "Minneslappar"
- **AI Assistant**: "AI-assistent" or "AI-studieassistent"
- **Premium**: "Premium" (keep English)
- **Dashboard**: "Översikt" or "Dashboard"

### Avoiding Common Swedish Email Mistakes
- Don't overuse "väldigt" (very) - use stronger adjectives instead
- Avoid English word order in Swedish sentences
- Use Swedish punctuation rules (space before question/exclamation marks)
- Don't translate English idioms literally

## Content Structure Guidelines

### Email Hierarchy

#### Subject Line (6-10 words)
- Lead with value or benefit
- Include personalization when relevant
- Create curiosity without being clickbait
- A/B test different approaches

**Good Examples:**
- "Nya AI-funktioner för KTH-studenter"
- "Din studievecka: 12 timmar sparade"
- "Hej Emma! Dina framsteg denna månad"

**Avoid:**
- "VIKTIGT: Läs detta nu!" (too aggressive)
- "Kollin Newsletter #47" (no value)
- "Du kommer inte tro vad som hänt" (clickbait)

#### Opening (First 2-3 sentences)
- Personalized greeting
- Context for why they're receiving this email
- Clear value proposition or main point

**Template:**
```
Hej {{ customer.first_name | default: "student" }}!

{% if customer.school_name %}
Som {{ customer.program_name | default: "student" }} på {{ customer.school_name }} 
{% else %}
Som universitetsstudent 
{% endif %}
vill vi dela [specific value/update/tip] som kan hjälpa dig [specific benefit].
```

#### Body Content Structure
1. **Main Value/Message** (1-2 paragraphs)
2. **Supporting Details** (bullets or short paragraphs)
3. **Social Proof** (testimonial, statistic, or success story)
4. **Clear Call-to-Action** (single, specific action)
5. **Secondary Information** (if needed)

#### Closing
- Supportive sign-off
- Team signature
- Encouragement for their studies

**Template:**
```
Lycka till med dina studier!

Med vänliga hälsningar,
Kollin-teamet

P.S. [Optional: Additional tip or reminder]
```

### Content Balance Rules

#### 80/20 Educational-to-Promotional Ratio
- **80% Educational**: Tips, strategies, insights, support
- **20% Promotional**: Product features, upgrades, announcements

#### One Primary Message Per Email
- Focus on single main objective
- Support with related but secondary information
- Avoid competing calls-to-action

#### Scannable Format
- Use headers and subheaders
- Bullet points for lists
- Short paragraphs (2-3 sentences)
- White space for visual breathing room

## Personalization Strategy

### Personalization Hierarchy

#### Level 1: Basic Personal Info
```liquid
Hej {{ customer.first_name | default: "student" }}!
```

#### Level 2: Academic Context
```liquid
{% if customer.school_name and customer.program_name %}
Som {{ customer.program_name }}-student på {{ customer.school_name }}
{% elsif customer.school_name %}
Som student på {{ customer.school_name }}
{% else %}
Som universitetsstudent
{% endif %}
```

#### Level 3: Behavioral Data
```liquid
{% if customer.study_streak > 7 %}
Din studiestreak på {{ customer.study_streak }} dagar är imponerande!
{% elsif customer.credits > 60 %}
Med {{ customer.credits }} högskolepoäng har du kommit långt i dina studier.
{% endif %}
```

#### Level 4: Dynamic Content
```liquid
{% if customer.premium %}
Som Premium-medlem får du tillgång till våra senaste AI-funktioner:
{% else %}
Här är vad du kan uppnå med Premium-funktioner:
{% endif %}
```

### Fallback Strategy
Always provide meaningful fallbacks for missing data:

```liquid
{% assign safe_name = customer.first_name | default: "student" %}
{% assign safe_school = customer.school_name | default: "ditt universitet" %}
{% assign safe_program = customer.program_name | default: "ditt program" %}
```

## Call-to-Action Guidelines

### CTA Principles
- **One Primary CTA** per email
- **Action-oriented language** (verbs, not nouns)
- **Specific and clear** about what happens next
- **Value-focused** (benefit, not just action)

### CTA Language Patterns

#### Discovery/Learning CTAs
- "Upptäck hur" (Discover how)
- "Lär dig mer" (Learn more)
- "Se exemplet" (See the example)
- "Utforska funktionen" (Explore the feature)

#### Action/Engagement CTAs
- "Kom igång nu" (Get started now)
- "Prova idag" (Try today)
- "Börja din session" (Start your session)
- "Anslut till gruppen" (Join the group)

#### Conversion CTAs
- "Uppgradera till Premium" (Upgrade to Premium)
- "Starta din provperiod" (Start your trial)
- "Välj din plan" (Choose your plan)
- "Säkra ditt erbjudande" (Secure your offer)

### CTA Button Design
```html
<a href="[URL]" class="kollin-cta-button" style="background-color: #FA1C0C; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">
  [CTA Text]
</a>
```

## Subject Line Strategy

### Subject Line Types

#### Value-Driven
- "5 studietips som förbättrar dina betyg"
- "Spara 3 timmar per vecka med dessa verktyg"
- "Så här klarar du tentan på första försöket"

#### Personal/Curiosity
- "Hej [Name], detta kan intressera dig"
- "Din studiestatistik är imponerande"
- "Något nytt för KTH-studenter"

#### Urgency/Timeliness
- "Sista veckan av din provperiod"
- "Tentaperioden närmar sig"
- "Begränsat erbjudande för studenter"

#### Question-Based
- "Redo för nästa nivå av dina studier?"
- "Vill du förbättra dina studieresultat?"
- "Behöver du hjälp med gruppstudier?"

### Subject Line Testing
Always create 2-3 variants for A/B testing:
- **Variant A**: Direct value proposition
- **Variant B**: Personal/curiosity angle
- **Variant C**: Question or emotional hook

## Content Themes by Campaign Type

### Onboarding Content Themes
- **Guidance**: Step-by-step instructions
- **Encouragement**: "You can do this" messaging
- **Value Discovery**: "Here's what you can achieve"
- **Community**: "You're not alone in this journey"

### Educational Content Themes
- **Study Strategies**: Proven methods and techniques
- **Time Management**: Efficiency and productivity tips
- **Exam Preparation**: Specific preparation strategies
- **Skill Development**: Academic and professional skills

### Promotional Content Themes
- **Value Demonstration**: Show, don't just tell
- **Social Proof**: Success stories and testimonials
- **Feature Benefits**: How features solve real problems
- **Investment Justification**: ROI of premium features

### Re-engagement Content Themes
- **Understanding**: "We know student life is busy"
- **Progress Preservation**: "Don't lose your momentum"
- **New Opportunities**: "Here's what you've missed"
- **Easy Return**: "Come back when you're ready"

## Quality Assurance Checklist

### Content Review
- [ ] Single, clear main message
- [ ] 80/20 educational-to-promotional balance
- [ ] Appropriate tone for audience and context
- [ ] Swedish grammar and spelling correct
- [ ] Personalization tested with different user types

### Technical Review
- [ ] All Liquid variables have fallbacks
- [ ] Links are functional and tracked
- [ ] Mobile-responsive design
- [ ] Dark mode compatibility
- [ ] Accessibility compliance

### Brand Compliance
- [ ] Kollin brand voice maintained
- [ ] Visual brand guidelines followed
- [ ] Legal requirements met (unsubscribe, etc.)
- [ ] Company information included in footer

### Performance Optimization
- [ ] Subject line optimized for open rates
- [ ] CTA clear and compelling
- [ ] Email length appropriate for content type
- [ ] Scannable format with good visual hierarchy
