# Kollin Liquid Documentation for Customer.io

This document provides all the Liquid templates and personalization patterns used in Kollin's email campaigns. Reference this when building emails in Customer.io.

## Customer Attributes Available

Based on our user data structure, here are the available customer attributes:

### User Identification

- `customer.id` - User ID (e.g., 29433)
- `customer.email` - Email address (e.g., maximegz@kth.se)
- `customer.cio_id` - Customer.io identifier
- `customer.anonymous_id` - Anonymous tracking ID

### Personal Information

- `customer.first_name` - First name (e.g., Maxime)
- `customer.last_name` - Last name (e.g., Zapata)
- `customer.onboarded` - Boolean (true/false)
- `customer.premium` - Boolean (true/false)

### Academic Information

- `customer.school_id` - School ID (e.g., 537)
- `customer.school_name` - School name (e.g., Kungliga Tekniska högskolan)
- `customer.program_id` - Program ID (e.g., 2935)
- `customer.program_name` - Program name (e.g., Civilingenjörsutbildning i industriell ekonomi)
- `customer.enrollment_year` - Year enrolled (e.g., 2023)
- `customer.credits` - Number of credits (e.g., 0)

### Account Status

- `customer.admin` - Boolean (true/false)
- `customer.assistant` - Boolean (true/false)
- `customer.environment` - Environment (e.g., production)
- `customer.version` - Version string
- `customer.created_at` - Account creation timestamp
- `customer._created_in_customerio_at` - Customer.io creation timestamp

## Common Liquid Patterns for Kollin

### 1. Personalized Greetings

```liquid
<!-- Basic greeting with fallback -->
Hej {% if customer.first_name %}{{ customer.first_name }}{% else %}där{% endif %}!

<!-- Formal greeting for Swedish context -->
Hej {{ customer.first_name | default: "student" }}!

<!-- Capitalized name -->
Hej {{ customer.first_name | capitalize | default: "där" }}!
```

### 2. Academic Program Personalization

```liquid
<!-- Show program name if available -->
{% if customer.program_name %}
Din utbildning: {{ customer.program_name }}
{% endif %}

<!-- School-specific content -->
{% if customer.school_name %}
Som student på {{ customer.school_name }}, här är några resurser för dig:
{% endif %}

<!-- Year-based content -->
{% assign current_year = 'now' | date: '%Y' | plus: 0 %}
{% assign study_year = current_year | minus: customer.enrollment_year | plus: 1 %}
{% if study_year > 0 %}
Du är nu i år {{ study_year }} av dina studier.
{% endif %}
```

### 3. Premium vs Free User Content

```liquid
{% if customer.premium %}
<!-- Premium user content -->
Som Premium-medlem har du tillgång till:
- AI-studieassistent
- Avancerad analys
- Obegränsade studiegrupper

{% else %}
<!-- Free user content -->
Uppgradera till Premium för att få tillgång till:
- AI-studieassistent
- Avancerad analys
- Obegränsade studiegrupper

<a href="https://kollin.se/premium" class="kollin-cta-button">Uppgradera till Premium</a>
{% endif %}
```

### 4. Onboarding Status

```liquid
{% if customer.onboarded %}
<!-- Existing user content -->
Välkommen tillbaka till Kollin!

{% else %}
<!-- New user onboarding -->
Välkommen till Kollin! Låt oss hjälpa dig komma igång:

1. Slutför din profil
2. Anslut till dina kurser
3. Börja studera med AI-assistenten

<a href="https://kollin.se/onboarding" class="kollin-cta-button">Slutför registrering</a>
{% endif %}
```

### 5. School-Specific Content

```liquid
{% case customer.school_id %}
{% when 537 %}
<!-- KTH specific content -->
Som KTH-student har du tillgång till specialanpassade resurser för tekniska program.

{% when 123 %}
<!-- Another school -->
Innehåll för annan skola...

{% else %}
<!-- Default content for all schools -->
Som universitetsstudent i Sverige...
{% endcase %}
```

### 6. Credits and Progress

```liquid
{% if customer.credits %}
{% if customer.credits > 0 %}
Du har samlat {{ customer.credits }} högskolepoäng hittills. Bra jobbat!
{% else %}
Börja samla högskolepoäng genom att slutföra dina kurser på Kollin.
{% endif %}
{% endif %}
```

### 7. Email Personalization in "To" Field

```liquid
<!-- Use this in the "To" field in Customer.io -->
{{ customer.first_name | default: "" }} {{ customer.last_name | default: "" }} <{{ customer.email }}>

<!-- Or simpler version -->
{{ customer.first_name | default: "Student" }} <{{ customer.email }}>
```

### 8. Date and Time Formatting (Swedish)

```liquid
<!-- Current date in Swedish -->
{{ 'now' | date: "%-d" }}
{% assign month = 'now' | date: "%-m" %}
{% case month %}
{% when '1' %}januari
{% when '2' %}februari
{% when '3' %}mars
{% when '4' %}april
{% when '5' %}maj
{% when '6' %}juni
{% when '7' %}juli
{% when '8' %}augusti
{% when '9' %}september
{% when '10' %}oktober
{% when '11' %}november
{% when '12' %}december
{% endcase %}
{{ 'now' | date: "%Y" }}

<!-- Account age -->
{% assign account_age_days = 'now' | date: "%s" | minus: customer.created_at | divided_by: 86400 %}
Du har varit medlem i {{ account_age_days }} dagar.
```

### 9. Conditional Content Based on User Type

```liquid
{% if customer.admin %}
<!-- Admin-specific content -->
Som administratör kan du:
- Hantera användare
- Se systemstatistik
- Konfigurera inställningar

{% elsif customer.assistant %}
<!-- Assistant-specific content -->
Som assistent kan du:
- Hjälpa studenter
- Moderera innehåll
- Rapportera problem

{% else %}
<!-- Regular student content -->
Som student kan du:
- Studera med AI-assistenten
- Gå med i studiegrupper
- Spåra dina framsteg
{% endif %}
```

### 10. Fallbacks for Missing Data

```liquid
<!-- Safe fallbacks for all personal data -->
{% assign display_name = customer.first_name | default: "Student" %}
{% assign school_display = customer.school_name | default: "ditt universitet" %}
{% assign program_display = customer.program_name | default: "ditt program" %}

Hej {{ display_name }}!

Vi hoppas att dina studier på {{ school_display }} går bra.
```

## Event-Based Personalization

### Study Session Events

```liquid
<!-- If triggered by a study session event -->
{% if event.session_duration %}
Bra jobbat med din {{ event.session_duration }} minuters studiesession!
{% endif %}

{% if event.course_name %}
Du studerade {{ event.course_name }} idag.
{% endif %}

{% if event.topics_covered %}
Ämnen du gick igenom:
{% for topic in event.topics_covered %}
- {{ topic }}
{% endfor %}
{% endif %}
```

### Achievement Events

```liquid
<!-- Achievement unlocked -->
{% if event.achievement_name %}
🎉 Grattis! Du har låst upp: {{ event.achievement_name }}

{% if event.achievement_description %}
{{ event.achievement_description }}
{% endif %}
{% endif %}
```

### Course Progress Events

```liquid
{% if event.course_progress %}
Du har slutfört {{ event.course_progress }}% av {{ event.course_name | default: "kursen" }}.

{% if event.course_progress >= 100 %}
🎓 Fantastiskt! Du har slutfört hela kursen!
{% elsif event.course_progress >= 75 %}
Du är nästan klar! Bara {{ 100 | minus: event.course_progress }}% kvar.
{% elsif event.course_progress >= 50 %}
Du är halvvägs! Fortsätt så här bra.
{% else %}
Bra start! Fortsätt studera för att nå dina mål.
{% endif %}
{% endif %}
```

## Advanced Liquid Patterns

### 1. Loop Through Study Materials

```liquid
{% if customer.recent_materials %}
Dina senaste studiematerial:
{% for material in customer.recent_materials %}
- {{ material.title }} ({{ material.type }})
  Senast öppnad: {{ material.last_accessed | date: "%-d %B" }}
{% endfor %}
{% endif %}
```

### 2. Conditional Styling Based on User Preferences

```liquid
<!-- Different button styles based on user type -->
{% if customer.premium %}
<a href="{{ link_url }}" style="background-color: #FA1C0C; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">
  Premium-funktion
</a>
{% else %}
<a href="{{ link_url }}" style="background-color: #86002A; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">
  Upptäck Premium
</a>
{% endif %}
```

### 3. Dynamic Content Based on Study Patterns

```liquid
{% assign last_login_days = 'now' | date: "%s" | minus: customer.last_login | divided_by: 86400 %}

{% if last_login_days > 7 %}
Vi saknar dig! Kom tillbaka och fortsätt dina studier.
{% elsif last_login_days > 3 %}
Det har gått några dagar sedan du var här senast. Vad sägs om en snabb studiesession?
{% else %}
Bra att se dig aktiv på Kollin! Fortsätt så här bra.
{% endif %}
```

## Testing Your Liquid Code

### Common Fallback Pattern

```liquid
<!-- Always use this pattern for safe personalization -->
{% assign safe_name = customer.first_name | default: "Student" %}
{% assign safe_school = customer.school_name | default: "ditt universitet" %}
{% assign safe_program = customer.program_name | default: "ditt program" %}

Hej {{ safe_name }}!

Som student på {{ safe_school }} inom {{ safe_program }},
här är några resurser som kan hjälpa dig:
```

### Debug Information (Remove in Production)

```liquid
<!-- Use this to debug customer data -->
{% comment %}
DEBUG INFO:
Customer ID: {{ customer.id }}
Name: {{ customer.first_name }} {{ customer.last_name }}
School: {{ customer.school_name }}
Program: {{ customer.program_name }}
Premium: {{ customer.premium }}
Onboarded: {{ customer.onboarded }}
{% endcomment %}
```

## Company Information

**Crash Course Sverige AB**

- **Organization Number**: 559039-3483
- **Address**: St Göransgatan 63, 112 38 Stockholm
- **Email**: contact@kollin.io
- **Website**: kollin.io

Use this information in email footers and legal notices.

## Testing Your Liquid Templates

### Mock User Data

We've created comprehensive mock user data in `kollin-mock-users.json` with 10 different user profiles covering:

- **Different user types**: Premium, free, admin, assistant, new users
- **Various schools**: KTH, Stockholm University, Chalmers, Göteborg University, etc.
- **Different programs**: Engineering, Psychology, Law, Medicine, Business, etc.
- **Activity levels**: Active users, at-risk users, new signups
- **Study progress**: Various credit levels, study streaks, achievements

### Test Scenarios

Use these user profiles to test different email scenarios:

1. **New User Onboarding** (Users: 29435, 29441)

   ```liquid
   {% if customer.onboarded == false %}
   Välkommen till Kollin! Låt oss hjälpa dig komma igång.
   {% endif %}
   ```

2. **Premium Upsell** (Test with free users: 29433, 29437, 29439)

   ```liquid
   {% unless customer.premium %}
   Uppgradera till Premium för fler funktioner!
   {% endunless %}
   ```

3. **Re-engagement** (At-risk users: 29437, 29439)

   ```liquid
   {% assign days_since_login = 'now' | date: "%s" | minus: customer.last_login | divided_by: 86400 %}
   {% if days_since_login > 7 %}
   Vi saknar dig på Kollin!
   {% endif %}
   ```

4. **Achievement Celebration** (High achievers: 29434, 29436, 29440)
   ```liquid
   {% if customer.study_streak > 20 %}
   🔥 Fantastisk studiestreak på {{ customer.study_streak }} dagar!
   {% endif %}
   ```

### Testing Checklist

- [ ] Test with premium vs free users
- [ ] Test with different schools and programs
- [ ] Test with admin/assistant vs regular users
- [ ] Test with new vs established users
- [ ] Test with active vs inactive users
- [ ] Verify Swedish language and formatting
- [ ] Check fallbacks for missing data
- [ ] Test mobile responsiveness

## Best Practices for Kollin Emails

1. **Always use fallbacks** for personalization
2. **Test with different user types** (premium, free, admin, assistant)
3. **Use Swedish language** appropriately
4. **Include school-specific content** when relevant
5. **Respect user preferences** and subscription status
6. **Use consistent Kollin branding** (colors, fonts, tone)
7. **Mobile-first approach** for all content
8. **Clear call-to-actions** with proper button styling

## Quick Reference: Customer.io Liquid Filters

- `| default: "fallback"` - Provide fallback value
- `| capitalize` - Capitalize first letter
- `| upcase` - Convert to uppercase
- `| downcase` - Convert to lowercase
- `| date: "%B %d, %Y"` - Format dates
- `| plus: 1` - Add numbers
- `| minus: 1` - Subtract numbers
- `| divided_by: 86400` - Divide (useful for time calculations)
- `| size` - Get array/string length

## Email Footer Template

```liquid
<!-- Standard Kollin Footer -->
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
  <tr>
    <td style="background-color: #F9FAFB; border-radius: 34px; padding: 40px; font-family: 'proxima-nova', sans-serif; font-size: 12px; color: #575f6a; text-align: center;">

      <!-- Social Links -->
      <p style="margin: 0 0 24px 0;">
        <a href="https://twitter.com/kollinse" style="text-decoration: none; margin: 0 10px;">Twitter</a>
        <a href="https://linkedin.com/company/kollinse" style="text-decoration: none; margin: 0 10px;">LinkedIn</a>
        <a href="https://instagram.com/kollinse" style="text-decoration: none; margin: 0 10px;">Instagram</a>
      </p>

      <!-- Links -->
      <p style="margin: 0 0 6px 0;">
        <a href="https://kollin.io/login" style="color: #86002A; text-decoration: none;">Logga in på Kollin</a>
        <span>&nbsp;&bull;&nbsp;</span>
        <a href="https://kollin.io/unsubscribe" style="color: #86002A; text-decoration: none;">Avsluta prenumeration</a>
      </p>

      <p style="margin: 0 0 6px 0;">
        <a href="https://kollin.io/privacy" style="color: #86002A; text-decoration: none;">Integritetspolicy</a>
        <span>&nbsp;&bull;&nbsp;</span>
        <a href="https://kollin.io/terms" style="color: #86002A; text-decoration: none;">Användarvillkor</a>
        <span>&nbsp;&bull;&nbsp;</span>
        <a href="mailto:contact@kollin.io" style="color: #86002A; text-decoration: none;">Kontakta oss</a>
      </p>

      <!-- Company Information -->
      <p style="margin: 0 0 6px 0;">
        Crash Course Sverige AB &nbsp;&bull;&nbsp; Org.nr: 559039-3483<br>
        St Göransgatan 63, 112 38 Stockholm
      </p>

      <p style="margin: 0;">
        Du får detta meddelande eftersom du är registrerad användare på Kollin.
      </p>

    </td>
  </tr>
</table>
```

## Example Complete Email Template

```liquid
<!-- Subject Line -->
{% if customer.first_name %}Hej {{ customer.first_name }}! Nya funktioner på Kollin{% else %}Nya funktioner på Kollin{% endif %}

<!-- Email Body -->
Hej {{ customer.first_name | default: "Student" }}!

{% if customer.school_name %}
Som student på {{ customer.school_name }} vill vi dela några spännande nyheter med dig.
{% else %}
Vi har några spännande nyheter att dela med dig!
{% endif %}

{% if customer.premium %}
Som Premium-medlem får du först tillgång till våra nya AI-funktioner:
{% else %}
Här är vad som är nytt på Kollin:
{% endif %}

<!-- Content continues with Kollin branding and styling -->

Med vänliga hälsningar,<br>
Kollin-teamet

{% if customer.school_name %}
P.S. Lycka till med dina studier på {{ customer.school_name }}!
{% endif %}

<!-- Use the footer template above -->
```

This documentation should cover all the common patterns you'll need when creating personalized emails in Customer.io for Kollin users.
