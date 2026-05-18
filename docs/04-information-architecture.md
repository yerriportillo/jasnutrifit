# 04 — Information Architecture

The IA work happened in three layers: a site map (top-down structural plan), card sorting (validating what content matters most with users), and a user task flow (modeling how a member navigates the live app between sections).

---

## Site Map

URL: `https://jasnutri-fit.com`

### Top-Level Sections

```
1. Home

2. Training
   ├── Group Training
   ├── Personal Training
   └── Sports Training

3. Nutrition
   ├── Meal Planning
   ├── Supplements
   └── INBody 570

4. Weight Loss
   ├── Fitness Journey
   └── Community

5. About Us
   ├── Trainers
   └── Gym Space

6. Careers
   ├── Trainers
   └── Personal Trainers

7. Contact

8. Shop

9. Miscellaneous
   ├── Spanish Version Pages
   └── Privacy Policy
```

### Page Templates (7)

1. Home Page
2. Default Page
3. Nutrition Page
4. Training Page
5. Contact Page
6. About Us Page
7. Careers Page

---

## Content Breakdown by Section

### 1. Home
- Weight Loss promotions CTA (Top)
- Nutrition CTA
- Training CTA
- Contact Us Info
- About Us CTA (Last)
- Partner Logos

### 2. Nutrition
- **Nutrition Programs Overview**
- **Meal Planning**
  - Why creating meal plans are important
  - Client Transformation quotes from following nutrition guidance
- **Supplements**
  - Images and Details of supplements available
- **INBody 570**
  - Detail of reading

### 3. Training
- **Training Programs Overview**
- **Training Services**
- Photo Gallery from different training sessions
- Group of each pricing
- **Group Training**
  - Group Training Details
  - Pricing Options
- **Personal Training**
  - Personal Training Details
  - Pricing Options
- **Sports Training**
  - Sports Training Details
  - Pricing Options
- **POs** (Programs)

### 4. Weight Loss
- Weight Loss Overview
- Weight Loss Services with different programs pricing
- Community Slides from Social Media
- Latest Reviews

### 5. About Us
- **Leadership**
  - About Owners
- **Community**
  - Brand Images from Clients
  - Reviews
- **Trainers**
  - Each Trainer image and details
- **Gym Space**
  - Images of the gym
  - Available spaces

### 6. Careers
- Career Overview
- **Details**
  - Position Found here
  - Available positions
- **Contact**
  - Contact form
  - Location Details
- **Support**
  - FAQs

### 7. Spanish Pages
- Page Content
- Privacy Policy, Terms of Use, Terms of Use (Enterprise), SLA
- Page Content of Security and Privacy

---

## Card Sorting

Card sorting was conducted on Miro with the prompt **"What should be more important?"** Participants sorted content cards into the four categories identified as most strategically important.

### Final Categories

| Category | Why it matters |
|---|---|
| **Business** | Conversion-critical content (signup, pricing, trial offers) |
| **Content & Messaging** | Tone, language, what story the brand tells |
| **Accessibility** | Bilingual support, readability, navigation clarity |
| **Brand & Trust** | Trainer profiles, member testimonials, authentic photography |

### Example Sort (Card Participant 1)

| Category | Cards sorted into it |
|---|---|
| Training Sort | Trainer messaging, Clear signup flow, Bilingual interface, WhatsApp chat, Community events |
| Sort the Cards In the categories | Trainer profiles, Class scheduling, Member testimonials, Mobile optimized, Intro call option |

### Card Sorting Themes Surfaced

**Business cards** — "What's the simplest path from prospect to member?" "What price is in the journey?" people end up clicking off "How can we reduce friction in the signup process?"

**Content & Messaging cards** — "What parts of the trainer Spanish-speaking community do we represent?" "What build trust in potential customers?"

**Accessibility cards** — "Should the website be bilingual or have language toggle prefer?" "How does Spanish/English communication preference impact users?" "What accessibility features support our community needs?"

**Brand & Trust cards** — "Should member testimonials be featured prominently?" "How do we visually communicate the multicultural community without it feeling forced?"

---

## Miro Exercise: "What does Sofia actually need from the website and app?"

This was a divergent exercise where the team rapidly generated everything Sofia might want, then converged it onto the card sorting categories. Results fed directly into both the sitemap priorities and the wireframe content order.

---

## User Task Flow

The live user task flow models how a member moves through the *app* (post-signup) between three connected surfaces: **Calendar**, **Home**, and **Profile**.

### Key

- 🔴 Connected to Calendar
- 🟡 Connected to Home
- 🔵 Connected to Profile

### Flow

```
Log in
  └─→ Home
        ├─→ Notifications alert
        ├─→ Things to do
        │     └─→ Things that are next: Class Scheduling
        │           └─→ Users start own daily plans
        ├─→ Classes
        │     ├─→ View into the different selections to work between
        │     │     └─→ Different selections to pick: Personal Trainer
        │     ├─→ Book a class
        │     └─→ Group Trainer
        ├─→ Users Profile (center of profile flow)
        │     ├─→ Add into User Profile
        │     ├─→ Go to back arrow
        │     └─→ Access to all relevant gym setting
        └─→ Sign Out
```

The flow surfaces the design pressure points that became usability test targets: scheduling clarity, navigation between Home and Profile, and where the user expects their daily agenda to live.
