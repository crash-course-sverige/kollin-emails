# Kollin Audience Segments

## Primary User Segments

### 1. New Users (Onboarding)
**Characteristics:**
- `customer.onboarded: false`
- Recently signed up (0-7 days)
- Haven't completed profile setup
- Zero or minimal platform usage

**Needs:**
- Clear guidance on getting started
- Understanding of platform value
- Quick wins to build confidence
- Expectation setting for study journey

**Email Approach:**
- Welcome and orientation focused
- Step-by-step guidance
- Encouraging and supportive tone
- Clear next actions

**Personalization:**
```liquid
{% unless customer.onboarded %}
Välkommen till Kollin! Låt oss hjälpa dig komma igång med dina studier.
{% endunless %}
```

### 2. Free Users (Conversion Target)
**Characteristics:**
- `customer.premium: false`
- `customer.onboarded: true`
- Active platform usage
- Limited feature access

**Needs:**
- Understanding of premium benefits
- Social proof and success stories
- Clear value demonstration
- Gentle upgrade encouragement

**Email Approach:**
- Value-first content
- Feature comparisons
- Success stories from premium users
- Limited-time offers

**Personalization:**
```liquid
{% unless customer.premium %}
Som aktiv Kollin-användare kan du få ännu mer ut av dina studier med Premium-funktioner.
{% endunless %}
```

### 3. Premium Users (Retention Focus)
**Characteristics:**
- `customer.premium: true`
- Higher engagement levels
- Access to all features
- Investment in platform success

**Needs:**
- Advanced tips and strategies
- Exclusive content and features
- Community recognition
- Continued value demonstration

**Email Approach:**
- Advanced educational content
- Exclusive insights and tips
- Early access to new features
- Community highlights

**Personalization:**
```liquid
{% if customer.premium %}
Som Premium-medlem får du tillgång till våra senaste AI-funktioner innan alla andra.
{% endif %}
```

### 4. At-Risk Users (Re-engagement)
**Characteristics:**
- Low recent activity
- `last_login` > 7 days ago
- Declining engagement metrics
- Potential churn risk

**Needs:**
- Gentle re-engagement
- Reminder of platform value
- New feature awareness
- Comeback incentives

**Email Approach:**
- "We miss you" messaging
- Highlight missed opportunities
- New features and improvements
- Special return offers

**Personalization:**
```liquid
{% assign days_since_login = 'now' | date: "%s" | minus: customer.last_login | divided_by: 86400 %}
{% if days_since_login > 7 %}
Vi saknar dig på Kollin! Mycket har hänt sedan du var här senast.
{% endif %}
```

### 5. Power Users (Advocacy)
**Characteristics:**
- High engagement scores
- Long study streaks
- Multiple achievements
- Active community participation

**Needs:**
- Advanced features and content
- Recognition and status
- Opportunities to help others
- Beta access to new features

**Email Approach:**
- Advanced study strategies
- Community leadership opportunities
- Beta testing invitations
- Success celebrations

**Personalization:**
```liquid
{% if customer.study_streak > 20 %}
Din studiestreak på {{ customer.study_streak }} dagar är inspirerande! 
{% endif %}
```

## School-Based Segments

### KTH (Kungliga Tekniska högskolan)
**Program Focus:** Engineering, Technology
**Content Themes:** Technical precision, innovation, industry connections
**Language:** Technical Swedish, engineering terminology

### Stockholm University
**Program Focus:** Liberal arts, sciences, social sciences
**Content Themes:** Research methods, academic writing, broad knowledge
**Language:** Academic Swedish, formal tone

### Chalmers
**Program Focus:** Engineering, technology, innovation
**Content Themes:** Practical application, industry relevance, technical skills
**Language:** Technical Swedish, innovation focus

### Gothenburg University
**Program Focus:** Law, humanities, social sciences
**Content Themes:** Critical thinking, analysis, professional development
**Language:** Professional Swedish, analytical tone

### Regional Universities
**Program Focus:** Varied, often more practical/applied
**Content Themes:** Local relevance, practical skills, career preparation
**Language:** Accessible Swedish, practical focus

## Program-Based Segments

### Engineering Programs
**Study Challenges:** Complex mathematics, technical concepts, project work
**Content Focus:** Problem-solving strategies, technical study methods, peer collaboration
**Success Metrics:** Course completion, project success, technical skill development

### Business Programs
**Study Challenges:** Case studies, group work, practical application
**Content Focus:** Leadership development, networking, real-world application
**Success Metrics:** Internship placement, networking success, career readiness

### Medical Programs
**Study Challenges:** Intensive memorization, clinical skills, high pressure
**Content Focus:** Memory techniques, stress management, clinical preparation
**Success Metrics:** Exam performance, clinical competency, patient care skills

### Liberal Arts Programs
**Study Challenges:** Research methods, critical analysis, writing skills
**Content Focus:** Research techniques, analytical thinking, academic writing
**Success Metrics:** Research quality, analytical skills, academic achievement

## Behavioral Segments

### Study Pattern Segments

#### Consistent Studiers
- Regular daily/weekly study sessions
- Steady progress across courses
- Good time management

#### Intensive Studiers
- Long study sessions before exams
- Irregular but focused study patterns
- High stress during exam periods

#### Social Studiers
- Prefer group study sessions
- Active in study communities
- Learn through discussion and collaboration

#### Independent Studiers
- Prefer solo study time
- Self-directed learning approach
- Minimal community interaction

### Engagement Level Segments

#### Highly Engaged
- Daily platform usage
- Multiple feature adoption
- Community participation

#### Moderately Engaged
- Weekly platform usage
- Basic feature usage
- Occasional community interaction

#### Low Engagement
- Sporadic platform usage
- Limited feature adoption
- Minimal community interaction

## Lifecycle Stage Segments

### Discovery Stage (0-7 days)
- Just learned about Kollin
- Evaluating platform fit
- Comparing with alternatives

### Onboarding Stage (1-4 weeks)
- Learning platform features
- Setting up study routines
- Building initial habits

### Growth Stage (1-6 months)
- Regular platform usage
- Exploring advanced features
- Seeing study improvements

### Mastery Stage (6+ months)
- Power user behaviors
- Helping other students
- Platform advocacy

### Renewal Stage (Annual)
- Subscription renewal decisions
- Value assessment
- Competitive evaluation

## Segmentation Strategy for Emails

### Dynamic Segmentation
Use multiple attributes to create precise segments:
```liquid
{% if customer.school_id == 537 and customer.program_name contains "ingenjör" and customer.premium == false %}
<!-- KTH Engineering Free User Content -->
{% endif %}
```

### Behavioral Triggers
- Study session completion
- Feature usage patterns
- Community interaction levels
- Achievement unlocks

### Temporal Segmentation
- Academic calendar alignment
- Exam periods
- Semester transitions
- Holiday breaks

### Personalization Hierarchy
1. **Individual**: Name, school, program
2. **Behavioral**: Usage patterns, preferences
3. **Segment**: School type, program category
4. **Universal**: Brand values, general benefits
