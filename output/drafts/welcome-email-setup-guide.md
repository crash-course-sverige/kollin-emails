# Kollin Welcome Email - Customer.io Setup Guide

## Campaign Configuration

### 1. Campaign Type

- **Type**: Event-triggered campaign
- **Trigger Event**: `signup_submit_clicked` or `user_created`
- **Timing**: Send immediately (0 minutes delay)

### 2. Audience Targeting

**Include users who:**

- Have the event `signup_submit_clicked` OR `user_created`
- `email` is not empty
- `unsubscribed` is false

**Exclude users who:**

- `onboarded` is true (already completed onboarding)
- Are in segment "test accounts" (ID: 123)

### 3. Email Settings

**Subject Line Options (A/B Test):**

- Variant A: `Välkommen till Kollin, {{ customer.first_name | default: "student" }}! 🎓`
- Variant B: `{{ customer.first_name | default: "Student" }}, din AI-studieassistent väntar på dig`
- Variant C: `Hej {{ customer.first_name | default: "där" }}! Redo att förbättra dina studier?`

**Preheader:**
`Din AI-studieassistent väntar på dig. Kom igång på 2 minuter.`

**From Name:** `Kollin-teamet`
**From Email:** `hej@kollin.se`
**Reply-To:** `contact@kollin.io`

### 4. Personalization Variables Used

The email template uses these Customer.io attributes:

- `customer.first_name` - User's first name (fallback: "student")
- `customer.school_name` - University name
- `customer.program_name` - Academic program
- `customer.onboarded` - Onboarding completion status

**Required Attributes Setup:**
Ensure these attributes are being sent to Customer.io from your app:

```javascript
// Example user identification
cio.identify("user_id", {
  first_name: "Anna",
  last_name: "Lindberg",
  email: "anna@example.com",
  school_name: "Stockholms universitet",
  program_name: "Kandidatprogram i psykologi",
  enrollment_year: 2023,
  onboarded: false,
  premium: false,
  created_at: Math.floor(Date.now() / 1000),
});
```

### 5. Campaign Flow Setup

**Step 1: Welcome Email (This email)**

- Send immediately after signup
- Goal: Set expectations and encourage profile completion

**Step 2: Profile Completion Reminder**

- Send 24 hours later IF `onboarded` is still false
- Goal: Complete user profile for better personalization

**Step 3: AI Assistant Introduction**

- Send 3 days after signup
- Goal: Introduce core AI features

**Step 4: First Study Session Push**

- Send 5 days after signup IF no study sessions completed
- Goal: Get user to complete first successful study session

### 6. Success Metrics to Track

**Primary KPIs:**

- Open Rate: Target >25% (Swedish university students)
- Click-through Rate: Target >4% (educational content)
- Onboarding Completion Rate: Target >70% within 7 days
- Profile Completion Rate: Target >60% within 24 hours

**Secondary KPIs:**

- Time to first study session
- Premium conversion rate from welcome email cohort
- Unsubscribe rate (keep <0.5%)

### 7. A/B Testing Strategy

**Test 1: Subject Line Personalization**

- A: With first name + emoji
- B: Focus on AI assistant
- C: Casual greeting

**Test 2: CTA Button Text**

- A: "Kom igång nu (2 minuter)"
- B: "Starta din studieresa"
- C: "Upptäck Kollin"

**Test 3: Program-Specific Content**

- A: Show program-specific content for all users
- B: Show program-specific content only for identified programs
- C: Generic content for all users

### 8. Liquid Template Variables Reference

```liquid
<!-- Safe personalization patterns -->
{{ customer.first_name | default: "student" }}
{{ customer.school_name | default: "ditt universitet" }}
{{ customer.program_name | default: "ditt program" }}

<!-- Conditional content blocks -->
{% if customer.school_name and customer.program_name %}
  <!-- Full academic context -->
{% elsif customer.school_name %}
  <!-- School only -->
{% else %}
  <!-- Generic university content -->
{% endif %}

<!-- Program-specific messaging -->
{% if customer.program_name contains "ingenjör" %}
  <!-- Engineering-specific content -->
{% elsif customer.program_name contains "psykologi" %}
  <!-- Psychology-specific content -->
{% elsif customer.program_name contains "medicin" %}
  <!-- Medical-specific content -->
{% endif %}
```

### 9. Mobile Optimization

The email template includes:

- Responsive design for mobile devices
- Touch-friendly CTA buttons (minimum 44px height)
- Readable font sizes on small screens
- Optimized images with alt text

### 10. Deliverability Best Practices

**Authentication Setup:**

- SPF record configured for kollin.se
- DKIM signing enabled
- DMARC policy set to quarantine

**Content Guidelines:**

- Balanced text-to-image ratio
- No spam trigger words
- Clear unsubscribe link
- Proper HTML structure

### 11. Integration with PostHog

Track email engagement in PostHog:

```javascript
// Track email opens
posthog.capture("email_opened", {
  campaign: "welcome_email",
  email_type: "onboarding",
  user_segment: "new_signup",
});

// Track CTA clicks
posthog.capture("email_cta_clicked", {
  campaign: "welcome_email",
  cta_text: "Kom igång nu",
  destination: "onboarding_start",
});
```

### 12. Follow-up Campaign Triggers

After this welcome email, trigger these campaigns based on user behavior:

**If user completes onboarding:**

- Send "AI Assistant Introduction" email (Day 2)

**If user doesn't complete onboarding:**

- Send "Profile Completion Reminder" email (Day 1)
- Send "We're here to help" email (Day 3)

**If user clicks CTA but doesn't complete onboarding:**

- Send "Continue where you left off" email (Day 2)

### 13. Localization Notes

**Swedish Language Guidelines:**

- Use "du" form (informal) throughout
- Proper Swedish grammar and spelling
- University-specific terminology
- Cultural references to Swedish academic life

**Time Zone Considerations:**

- All users are in Sweden (CET/CEST)
- Send during business hours (9 AM - 6 PM)
- Avoid sending during Swedish holidays

### 14. Quality Assurance Checklist

Before launching:

- [ ] Test with different user data scenarios
- [ ] Verify all links work correctly
- [ ] Check mobile rendering
- [ ] Test personalization fallbacks
- [ ] Validate HTML/CSS
- [ ] Spell-check Swedish content
- [ ] Test unsubscribe link
- [ ] Verify tracking pixels
- [ ] Check image loading
- [ ] Test in major email clients

### 15. Campaign Launch Plan

**Phase 1: Soft Launch (Week 1)**

- Send to 10% of new signups
- Monitor metrics closely
- Gather feedback

**Phase 2: Optimization (Week 2)**

- Analyze performance data
- Implement improvements
- A/B test variations

**Phase 3: Full Rollout (Week 3)**

- Deploy to all new signups
- Continue monitoring
- Regular optimization

This welcome email is designed to create a strong first impression, set clear expectations, and guide new users toward their first success with Kollin. The combination of personalization, clear value proposition, and actionable next steps should drive high engagement and onboarding completion rates.
