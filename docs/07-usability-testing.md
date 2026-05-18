# 07 — Usability Testing

## Hypothesis

> In this usability study, the goal is to create solutions by incorporating the brand's core values, with a focus on user-centered design so members can experience their progress when visiting the gym on a daily basis.

The hypothesis frames the test as a *values* experiment as much as a *usability* experiment: does the redesigned product actually surface the brand's stated community-and-culture priorities in a way users can feel?

## Focused User Task Goals

- **Primary task:** Schedule a class on the calendar
- **Secondary task:** Check workout progress

These two tasks were chosen because they represent the two highest-frequency in-app actions for an active member — and because they cross all four of the affinity categories below (navigation, scheduling, CTA behavior, and home/agenda layout).

## Method

- **2 participants** were given the prototype and asked to follow a scripted scenario
- Sessions were observed and notes captured on Miro sticky notes
- Post-session, notes were affinity-mapped into six categories that emerged from the data
- Heart and star reactions on individual sticky notes indicated **agreement / strong signals across both participants**

## Affinity Mapping — Categories and Findings

### 🏠 Home (User's Home Screen)

Highest-priority findings — both participants flagged these.

- ⭐⭐ **Needs less on main screen for user to understand** — the home screen was overloaded in the first prototype
- ⭐ **Highlight the plan results on user working out agenda**
- 🩷 **Show status of daycare or class**
- ⭐ **User Progress should have class included**
- **More spacing on home**
- **Class should be highlighted more because it's unique for a gym**
- **Very quick on finding what user wants**
- ⭐ **Colors are matching the brand**
- **First thing was users name for welcoming**
- 🩷 **Less things for user**
- **Home screen icon needs to be clear**

**Takeaway:** The home screen needs a clear hierarchy with the user's name + today's plan as the dominant module, and noticeably less competing content elsewhere.

### 📅 Scheduling or Booking

Second-priority cluster — participants agreed strongly here too.

- ⭐⭐ **Shows current day or next day events**
- **Categorizing class or activity should be clear**
- 🩷 **Clear on results of booking class to schedule**
- ⭐ **Shows users schedule for the class added**
- **Calendar should be both as a list and calendar format**
- **Easy searching for class on Dates**
- **Needs more details on results screen**
- 🩷 **Status of results on calendar**
- 💧 **User goes directly to calendar for status of booking results**

**Takeaway:** Users want a dual-format calendar (list + grid), with status confirmation that's visible *both* immediately after booking *and* persistent on the calendar view itself.

### 🧭 Navigation

- ⭐💧 **Nav bar should include user profile**
- 💧 **Home screen button in nav needs to be more clear**
- 💧 **Users did not take long to find Planning Categories**
- ⭐ **Users eyes follow the icons**

**Takeaway:** The nav bar needs a user profile entry point (currently missing or unclear), and the home icon needs sharper visual definition. The fact that users *did* find Planning Categories quickly validated the icon-led nav approach.

### 🟧 CTA Buttons

- 🩷 **The button needs to be bold**
- **Colors needs to bold**
- **Icons on buttons can help User**
- ⭐ **Icons show and helps with decision making**

**Takeaway:** Strengthen button weight and add icons to CTAs — users were navigating by icon recognition more than by button label.

### 💜 Gym Progress

- **User should have all shown options on gym progress**
- **Gym progress should be highlighted after results booking or calendar**

**Takeaway:** Gym progress is downstream of booking — users expect to see updated progress data *after* completing a booking flow, not as a standalone tab.

### 🧡 User Agenda

- **Clear on the daily plan for the week**
- **Add users results from calendar to agenda**
- **Connect meal plan results to Agenda**

**Takeaway:** The Agenda needs to function as a single aggregate view that pulls in *all* user data — calendar bookings, workout results, and meal plan adherence — rather than being a separate to-do list.

---

## What Worked

- **Brand color recognition** — both participants noticed and approved the orange/community color palette without prompting (the brand felt *consistent* with what they'd seen on Instagram)
- **Welcome by name on the home screen** — first thing both participants noticed
- **Icon-led navigation** — users found Planning Categories quickly via the icons, validating the visual nav system

## What Needs Iteration

| Issue | Severity | Proposed fix |
|---|---|---|
| Home screen overloaded | High | Cut content; promote today's plan + class status, demote secondary modules |
| Calendar lacks dual format | High | Ship both list and grid views, toggleable |
| Booking confirmation status unclear | High | Add immediate confirmation toast + persistent status on calendar item |
| Nav bar missing profile entry | Medium | Add profile icon to persistent nav |
| Home icon unclear | Medium | Redesign or relabel home icon |
| CTA buttons too light | Medium | Bolder weight, icon pairing |
| Gym Progress disconnected from booking | Medium | Surface progress update after booking completion |
| Agenda lacks cross-feature aggregation | Medium | Wire calendar, workout results, and meal plan into single Agenda view |

## Sample Size Caveat

Two participants is a directional signal, not a statistical one. The patterns in the affinity map are strong enough to act on (every category had reaction stickers from both participants), but a follow-up round with 5–8 participants — ideally split between 1st and 2nd generation users to test the "Respeto vs. Hype" pattern from the cultural research — would meaningfully strengthen the next iteration.
