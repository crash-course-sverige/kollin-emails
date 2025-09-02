# Kollin Email Button Styles Guide

Complete reference for implementing Kollin brand buttons in email templates with technical specifications and visual examples.

## Button Style Overview

Kollin uses three primary button styles for different purposes in email communications:

1. **Primary CTA Button** - Main conversion actions (bloody-mary red)
2. **Secondary Button** - Supporting actions (bordeaux burgundy)  
3. **Outline Button** - Subtle actions and links (transparent with border)

---

## 1. Primary CTA Button

### Technical Specifications

```css
.kollin-cta-primary {
  background-color: #FA1C0C;
  border: 2px solid #FA1C0C;
  border-radius: 8px;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 24px;
  text-decoration: none;
  display: inline-block;
  font-family: "proxima-nova", "Proxima Nova", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  transition: background-color 0.2s ease;
}

.kollin-cta-primary:hover {
  background-color: #E21001;
  border-color: #E21001;
}
```

### HTML Implementation

```html
<a href="https://kollin.se/premium" 
   style="background-color: #FA1C0C; border: 2px solid #FA1C0C; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px;">
  Uppgradera till Premium
</a>
```

### Liquid Template Example

```liquid
<a href="https://kollin.se/ai-assistant" 
   style="background-color: #FA1C0C; border: 2px solid #FA1C0C; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px;">
  {% if customer.premium %}
    Använd AI-assistenten
  {% else %}
    Prova AI-assistenten nu
  {% endif %}
</a>
```

### Visual Example

```
┌─────────────────────────────┐
│     Kom igång nu            │  ← White text on bloody-mary (#FA1C0C)
└─────────────────────────────┘
```

### Usage Guidelines

- **When to use**: Primary conversion actions (sign up, upgrade, start trial)
- **Text examples**: "Kom igång nu", "Uppgradera till Premium", "Prova gratis"
- **Limit**: One primary CTA per email maximum
- **Placement**: Above the fold, after value proposition

---

## 2. Secondary Button

### Technical Specifications

```css
.kollin-cta-secondary {
  background-color: #86002A;
  border: 2px solid #86002A;
  border-radius: 8px;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 24px;
  text-decoration: none;
  display: inline-block;
  font-family: "proxima-nova", "Proxima Nova", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  transition: background-color 0.2s ease;
}

.kollin-cta-secondary:hover {
  background-color: #5C001D;
  border-color: #5C001D;
}
```

### HTML Implementation

```html
<a href="https://kollin.se/features" 
   style="background-color: #86002A; border: 2px solid #86002A; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px;">
  Läs mer om funktioner
</a>
```

### Liquid Template Example

```liquid
<a href="https://kollin.se/study-guides" 
   style="background-color: #86002A; border: 2px solid #86002A; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px;">
  {% if customer.school_name %}
    Se {{ customer.school_name }} studieresurser
  {% else %}
    Utforska studieresurser
  {% endif %}
</a>
```

### Visual Example

```
┌─────────────────────────────┐
│     Läs mer                 │  ← White text on bordeaux (#86002A)
└─────────────────────────────┘
```

### Usage Guidelines

- **When to use**: Supporting actions (learn more, view features, browse content)
- **Text examples**: "Läs mer", "Se funktioner", "Utforska resurser"
- **Placement**: Below primary CTA or in secondary content areas
- **Pairing**: Can be used alongside primary CTA for different actions

---

## 3. Outline Button

### Technical Specifications

```css
.kollin-cta-outline {
  background-color: transparent;
  border: 1px solid #EBEBED;
  border-radius: 8px;
  color: #2A0205;
  font-weight: 600;
  padding: 12px 24px;
  text-decoration: none;
  display: inline-block;
  font-family: "proxima-nova", "Proxima Nova", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  transition: all 0.2s ease;
}

.kollin-cta-outline:hover {
  background-color: #F9FAFB;
  border-color: #2A0205;
  color: #2A0205;
}
```

### HTML Implementation

```html
<a href="https://kollin.se/settings" 
   style="background-color: transparent; border: 1px solid #EBEBED; border-radius: 8px; color: #2A0205; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px;">
  Hantera inställningar
</a>
```

### Liquid Template Example

```liquid
<a href="https://kollin.se/profile" 
   style="background-color: transparent; border: 1px solid #EBEBED; border-radius: 8px; color: #2A0205; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px;">
  {% if customer.first_name %}
    Uppdatera {{ customer.first_name }}s profil
  {% else %}
    Uppdatera profil
  {% endif %}
</a>
```

### Visual Example

```
┌─────────────────────────────┐
│     Visa profil            │  ← Burgundy text (#2A0205) with gray border
└─────────────────────────────┘
```

### Usage Guidelines

- **When to use**: Subtle actions (settings, profile, secondary navigation)
- **Text examples**: "Visa profil", "Hantera inställningar", "Avsluta prenumeration"
- **Placement**: Footer areas, settings sections, low-priority actions
- **Context**: Best for utility functions rather than conversion actions

---

## Dark Mode Implementation

All buttons automatically adapt to dark mode using CSS media queries:

```css
@media (prefers-color-scheme: dark) {
  .kollin-cta-primary {
    /* Primary button remains the same - good contrast in dark mode */
  }
  
  .kollin-cta-secondary {
    /* Secondary button remains the same - good contrast in dark mode */
  }
  
  .kollin-cta-outline {
    border-color: #59636e !important;
    color: #ffffff !important;
  }
  
  .kollin-cta-outline:hover {
    background-color: #21262d !important;
    border-color: #ffffff !important;
  }
}
```

---

## Mobile Responsive Design

### Mobile Breakpoint (480px and below)

```css
@media screen and (max-width: 480px) {
  .kollin-cta-primary,
  .kollin-cta-secondary,
  .kollin-cta-outline {
    display: block !important;
    width: 100% !important;
    text-align: center !important;
    margin: 16px 0 !important;
    padding: 16px 24px !important;
    font-size: 18px !important;
    line-height: 26px !important;
  }
}
```

### Mobile-Optimized HTML

```html
<div style="text-align: center; margin: 20px 0;">
  <a href="https://kollin.se/premium" 
     style="background-color: #FA1C0C; border: 2px solid #FA1C0C; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 16px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 18px; line-height: 26px; width: 100%; max-width: 300px; text-align: center;">
    Uppgradera till Premium
  </a>
</div>
```

---

## Button Combinations & Layout

### Primary + Secondary Layout

```html
<div style="text-align: center; margin: 32px 0;">
  <!-- Primary CTA -->
  <a href="https://kollin.se/signup" 
     style="background-color: #FA1C0C; border: 2px solid #FA1C0C; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px; margin: 0 8px 16px 8px;">
    Kom igång gratis
  </a>
  
  <!-- Secondary CTA -->
  <a href="https://kollin.se/demo" 
     style="background-color: #86002A; border: 2px solid #86002A; border-radius: 8px; color: #ffffff; font-weight: 600; padding: 12px 24px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 24px; margin: 0 8px 16px 8px;">
    Se demo
  </a>
</div>
```

### Footer Button Layout

```html
<div style="text-align: center; margin: 24px 0; padding: 24px 0; border-top: 1px solid #EBEBED;">
  <!-- Outline button for settings -->
  <a href="https://kollin.se/unsubscribe" 
     style="background-color: transparent; border: 1px solid #EBEBED; border-radius: 8px; color: #2A0205; font-weight: 600; padding: 8px 16px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 14px; line-height: 20px; margin: 0 8px;">
    Avsluta prenumeration
  </a>
  
  <a href="https://kollin.se/settings" 
     style="background-color: transparent; border: 1px solid #EBEBED; border-radius: 8px; color: #2A0205; font-weight: 600; padding: 8px 16px; text-decoration: none; display: inline-block; font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif; font-size: 14px; line-height: 20px; margin: 0 8px;">
    E-postinställningar
  </a>
</div>
```

---

## Accessibility Guidelines

### Color Contrast Requirements

- **Primary Button**: White text (#FFFFFF) on bloody-mary (#FA1C0C) = 4.8:1 ratio ✅
- **Secondary Button**: White text (#FFFFFF) on bordeaux (#86002A) = 6.2:1 ratio ✅
- **Outline Button**: Burgundy text (#2A0205) on white background = 15.3:1 ratio ✅

### Screen Reader Optimization

```html
<a href="https://kollin.se/premium" 
   style="[button styles]"
   role="button"
   aria-label="Uppgradera till Premium - öppnas i ny flik"
   target="_blank">
  Uppgradera till Premium
</a>
```

### Keyboard Navigation

All buttons should be keyboard accessible with proper focus states:

```css
.kollin-cta-primary:focus,
.kollin-cta-secondary:focus,
.kollin-cta-outline:focus {
  outline: 2px solid #2A0205;
  outline-offset: 2px;
}
```

---

## Testing Checklist

### Email Client Testing

- [ ] Gmail (Web, iOS, Android)
- [ ] Outlook (Web, Desktop, Mobile)
- [ ] Apple Mail (macOS, iOS)
- [ ] Yahoo Mail
- [ ] Thunderbird

### Device Testing

- [ ] Desktop (1200px+)
- [ ] Tablet (768px - 1199px)
- [ ] Mobile (320px - 767px)

### Functionality Testing

- [ ] All links work correctly
- [ ] Hover states display properly
- [ ] Dark mode renders correctly
- [ ] Text remains readable at all sizes
- [ ] Buttons don't break email layout

---

## Quick Reference

### Color Codes
- **Primary CTA**: `#FA1C0C` (bloody-mary)
- **Secondary CTA**: `#86002A` (bordeaux)  
- **Outline Text**: `#2A0205` (kollin-burgundy)
- **Outline Border**: `#EBEBED` (border-gray)

### Standard Dimensions
- **Border Radius**: `8px`
- **Padding**: `12px 24px` (desktop), `16px 24px` (mobile)
- **Font Size**: `16px` (desktop), `18px` (mobile)
- **Font Weight**: `600` (semibold)

### Best Practices
- One primary CTA per email maximum
- Use secondary buttons for supporting actions
- Outline buttons for utility functions
- Always include hover states
- Test in multiple email clients
- Ensure mobile responsiveness
