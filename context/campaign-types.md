# Kollin Email Campaign Types

## 1. Welcome & Onboarding Sequence

### Campaign Overview
**Duration:** 4-7 emails over 2-3 weeks
**Goal:** Help new users achieve their first study success
**Success Metrics:** Onboarding completion rate, first study session, feature adoption

### Email Sequence

#### Email 1: Welcome & Expectation Setting
**Timing:** Immediately after signup
**Subject Line Examples:**
- "Välkommen till Kollin, [First Name]!"
- "Din studieresa börjar nu 🎓"
- "Redo att förbättra dina studier?"

**Content Focus:**
- Warm welcome and excitement
- Clear next steps
- Platform overview
- Expectation setting for journey

**Key Elements:**
```liquid
Hej {{ customer.first_name | default: "student" }}!

Välkommen till Kollin – Sveriges smartaste studieplattform för universitetsstudenter.

{% if customer.school_name %}
Som student på {{ customer.school_name }} kommer du att få tillgång till:
{% else %}
Som universitetsstudent kommer du att få tillgång till:
{% endif %}

• AI-driven studieassistent
• Personliga studiestrategier  
• Samarbetsverktyg för gruppstudier
• Framstegsanalys och insikter
```

#### Email 2: Account Setup Guide
**Timing:** 24 hours after signup (if profile incomplete)
**Subject Line Examples:**
- "Nästa steg: Slutför din profil"
- "5 minuter till bättre studier"
- "Din personliga studieplan väntar"

**Content Focus:**
- Profile completion guidance
- Course connection instructions
- Study goal configuration
- Quick setup checklist

#### Email 3: Core Feature Introduction
**Timing:** 3 days after signup
**Subject Line Examples:**
- "Upptäck din AI-studieassistent"
- "Så här studerar du smartare"
- "Dina nya studieverktyg"

**Content Focus:**
- AI assistant demonstration
- Study materials overview
- Practice test introduction
- Feature benefits explanation

#### Email 4: First Study Session Encouragement
**Timing:** 5 days after signup (if no study sessions)
**Subject Line Examples:**
- "Dags för din första studiesession!"
- "Kom igång med 15 minuter"
- "Din första framsteg väntar"

**Content Focus:**
- Gentle encouragement to start
- Quick win guidance (15-minute session)
- Success tips for beginners
- Motivational messaging

#### Email 5: Progress Review & Feature Exploration
**Timing:** 1 week after signup
**Subject Line Examples:**
- "Din första vecka på Kollin"
- "Utforska fler funktioner"
- "Nästa nivå av dina studier"

**Content Focus:**
- Week 1 progress summary
- Additional feature introduction
- Study tips and strategies
- Community features preview

#### Email 6: Community Introduction
**Timing:** 10 days after signup
**Subject Line Examples:**
- "Träffa andra studenter"
- "Studiegrupper som passar dig"
- "Lär dig tillsammans med andra"

**Content Focus:**
- Study group benefits
- Peer connection opportunities
- Community success stories
- Collaboration tools introduction

#### Email 7: Success Metrics & Advanced Features
**Timing:** 2 weeks after signup
**Subject Line Examples:**
- "Dina framsteg hittills"
- "Redo för avancerade funktioner?"
- "Nästa fas av din studieresa"

**Content Focus:**
- Progress celebration
- Advanced feature introduction
- Success metrics explanation
- Long-term goal setting

## 2. Trial-to-Paid Conversion Sequence

### Campaign Overview
**Duration:** 4-5 emails over trial period
**Goal:** Convert free trial users to premium subscriptions
**Success Metrics:** Conversion rate, feature usage, engagement depth

### Email Sequence

#### Email 1: Usage Milestone Celebration
**Timing:** Week 2 of trial
**Subject Line Examples:**
- "Du har redan studerat [X] timmar!"
- "Fantastiska framsteg, [Name]!"
- "Kolla in dina studieresultat"

**Content Focus:**
- Usage statistics celebration
- Progress visualization
- Premium benefits preview
- Social proof integration

#### Email 2: Success Story & Case Study
**Timing:** Week 3 of trial
**Subject Line Examples:**
- "Så här förbättrade Anna sina betyg"
- "Från 3:a till VG på 6 veckor"
- "Verkliga resultat från KTH-studenter"

**Content Focus:**
- Detailed success story
- Similar student profiles
- Specific results and metrics
- Premium feature attribution

#### Email 3: Upgrade Benefits & Clear CTA
**Timing:** 1 week before trial expiry
**Subject Line Examples:**
- "Din provperiod slutar snart"
- "Fortsätt dina framsteg med Premium"
- "Missa inte dina studieresultat"

**Content Focus:**
- Trial progress summary
- Premium vs free comparison
- Clear upgrade benefits
- Strong call-to-action

#### Email 4: Final Reminder with Incentive
**Timing:** 3 days before expiry
**Subject Line Examples:**
- "Sista chansen: 20% rabatt"
- "3 dagar kvar av din provperiod"
- "Säkra dina studieframsteg"

**Content Focus:**
- Urgency messaging
- Limited-time discount
- Feature loss prevention
- Easy upgrade process

#### Email 5: Graceful Re-engagement
**Timing:** Day after trial expiry
**Subject Line Examples:**
- "Vi saknar dig redan"
- "Kom tillbaka när du är redo"
- "Dina studier väntar på dig"

**Content Focus:**
- Understanding and supportive tone
- Extended trial offer
- No-pressure messaging
- Value reminder

## 3. Feature Adoption & Education Series

### Campaign Overview
**Duration:** Ongoing, triggered by behavior
**Goal:** Increase feature usage and platform value
**Success Metrics:** Feature adoption rate, engagement depth, retention

### Trigger-Based Emails

#### Unused AI Assistant
**Trigger:** 7 days without AI interaction
**Subject Line:** "Din AI-assistent saknar dig"
**Content:** AI benefits, usage examples, quick start guide

#### Low Study Session Activity
**Trigger:** 5 days without study sessions
**Subject Line:** "Kom tillbaka till dina studier"
**Content:** Motivation, quick session ideas, progress reminder

#### No Group Participation
**Trigger:** 14 days without group activity
**Subject Line:** "Upptäck kraften i gruppstudier"
**Content:** Group benefits, success stories, joining instructions

## 4. Re-engagement & Win-Back Campaign

### Campaign Overview
**Duration:** 4 emails over 3 weeks
**Goal:** Reactivate dormant users
**Success Metrics:** Return rate, session completion, feature re-adoption

### Email Sequence

#### Email 1: Gentle Return Invitation
**Timing:** 7 days of inactivity
**Subject Line Examples:**
- "Vi saknar dig på Kollin"
- "Dina studier väntar på dig"
- "Kom tillbaka när du är redo"

**Content Focus:**
- Gentle, non-pushy tone
- Understanding of busy student life
- Easy return pathway
- Value reminder

#### Email 2: New Features & Improvements
**Timing:** 14 days of inactivity
**Subject Line Examples:**
- "Se vad som är nytt på Kollin"
- "Förbättringar medan du var borta"
- "Nya verktyg för dina studier"

**Content Focus:**
- Platform improvements
- New feature highlights
- Enhanced user experience
- Comeback incentive

#### Email 3: Peer Success Stories
**Timing:** 21 days of inactivity
**Subject Line Examples:**
- "Andra studenter når sina mål"
- "Inspirerande framsteg från dina kurskamrater"
- "Du kan också lyckas"

**Content Focus:**
- Peer success stories
- Achievement highlights
- Motivational messaging
- Community updates

#### Email 4: Special Comeback Offer
**Timing:** 30 days of inactivity
**Subject Line Examples:**
- "Välkommen tillbaka-erbjudande"
- "Vi vill ha dig tillbaka"
- "Sista chansen att återvända"

**Content Focus:**
- Special offer or extended trial
- Personal invitation
- Easy reactivation process
- No-commitment approach

## 5. Weekly Progress & Motivation

### Campaign Overview
**Duration:** Ongoing weekly emails
**Goal:** Maintain engagement and motivation
**Success Metrics:** Open rates, click-through, continued usage

### Weekly Email Structure

#### Monday: Week Planning
**Subject Line:** "Planera din studievecka"
**Content:** Weekly goals, schedule optimization, upcoming deadlines

#### Wednesday: Mid-Week Motivation
**Subject Line:** "Halvvägs genom veckan!"
**Content:** Progress check-in, motivational content, quick tips

#### Friday: Week Wrap-Up
**Subject Line:** "Veckan som gick: Dina framsteg"
**Content:** Week summary, achievements, weekend study tips

#### Sunday: Preparation & Reflection
**Subject Line:** "Förbered dig för nästa vecka"
**Content:** Reflection prompts, goal setting, week ahead preview

## 6. Transactional Email Suite

### Account Management
- Email verification
- Password reset
- Profile updates
- Security notifications

### Billing & Subscriptions
- Payment confirmations
- Billing receipts
- Subscription renewals
- Payment failures

### Study Activities
- Session completion confirmations
- Achievement notifications
- Progress milestones
- Exam reminders

### System Notifications
- Maintenance announcements
- Feature updates
- Policy changes
- Security alerts

## 7. Seasonal & Event-Based Campaigns

### Academic Calendar Alignment

#### Semester Start
**Timing:** August/September, January
**Focus:** Goal setting, fresh start motivation, study planning

#### Exam Periods
**Timing:** December, May/June
**Focus:** Exam preparation, stress management, study strategies

#### Summer Break
**Timing:** June-August
**Focus:** Skill development, course preparation, light engagement

#### Holiday Periods
**Timing:** Christmas, Easter, Midsummer
**Focus:** Rest and recharge, light content, community building

### Special Events

#### University Fairs
**Focus:** Student recruitment, platform awareness, special offers

#### Academic Conferences
**Focus:** Thought leadership, research insights, expert content

#### Student Achievement Periods
**Focus:** Success celebrations, peer recognition, motivation

## Campaign Personalization Strategy

### Dynamic Content Blocks
```liquid
{% if customer.school_id == 537 %}
<!-- KTH-specific content -->
{% elsif customer.school_id == 101 %}
<!-- Stockholm University content -->
{% else %}
<!-- General university content -->
{% endif %}
```

### Behavioral Triggers
- Study session patterns
- Feature usage frequency
- Community interaction levels
- Achievement milestones

### Temporal Personalization
- Time of day preferences
- Day of week patterns
- Academic calendar events
- Personal milestones

### Success Metrics by Campaign Type

#### Onboarding
- Completion rate: >70%
- First study session: >50%
- Feature adoption: >60%

#### Conversion
- Trial-to-paid: >15%
- Feature usage increase: >40%
- Engagement depth: >30%

#### Re-engagement
- Return rate: >25%
- Session completion: >40%
- Continued usage: >60%

#### Weekly Motivation
- Open rate: >30%
- Click rate: >8%
- Study session increase: >20%
