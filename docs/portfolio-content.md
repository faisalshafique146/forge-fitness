# FORGE Fitness · Portfolio materials

[Live demo](https://forge-fitness-iota-eight.vercel.app/) | [Source on GitHub](https://github.com/faisalshafique146/forge-fitness)

## Short description

A responsive React prototype for three fictional London strength clubs. Visitors can plan a coached trial, and members can reserve or cancel classes with availability shared across the site.

## Detailed description

I directed the design and developed FORGE Fitness with AI assistance from OpenAI Codex and design guidance from Impeccable. The project explores two questions. How can a strength club welcome a first-time lifter? How quickly can a member find a class after work and change plans?

I chose a photographic homepage, a filterable seven-day timetable and separate flows for free visits and member bookings. React Router preserves public selections in the URL. A shared reducer protects against duplicate reservations. I used browser evidence to refine keyboard recovery, narrow-screen controls and font-loading stability. All data and transactions are simulated.

## Resume bullets

- Developed an AI-assisted React and Vite prototype with 11 route patterns, a four-step trial flow and member booking management for three fictional clubs.
- Modelled booking eligibility and derived availability with React Context and a reducer, with regression tests for duplicate bookings, cancellation and restricted access.
- Reduced observed booking-button movement from 188px to 0px at 1440px in a local Chromium test with a 650ms font delay through targeted preloading and fallback typography.

## GitHub description

Responsive React fitness club prototype with a filterable timetable, guided trial flow and simulated member bookings. Built with Vite, React Router and Tailwind CSS.

**Suggested topics** — `react`, `vite`, `react-router`, `tailwindcss`, `responsive-design`, `accessibility`, `frontend`, `portfolio-project`

## LinkedIn draft

A button can look perfectly placed in a screenshot and still move just as someone tries to tap it.

That was one of the most useful lessons from building FORGE Fitness, my React portfolio project for a fictional group of London strength clubs. In a local test with delayed fonts, the booking action moved 188px at desktop width. After adjusting the fallback typography and preloading two local fonts, I measured zero movement for that button in the same test.

I also built a guided trial journey and a member demo where booking and cancelling update the same timetable. The part I most enjoyed was testing the awkward moments, like changing clubs after choosing a time or recovering when both appointments are full.

I directed the design, used OpenAI Codex for implementation and testing assistance, and worked with Impeccable for design feedback. Everything runs on fictional data.

Try the demo at https://forge-fitness-iota-eight.vercel.app/

What interaction do you always check before calling a frontend finished?

## 30-second interview explanation

FORGE is a React prototype for a fictional strength club. I designed it around a beginner planning a first visit and a member booking after work. Both can explore the same clubs, but trial appointments and group classes use different rules. My favourite engineering decision was calculating availability from a single list of bookings. That keeps the timetable and dashboard consistent. I directed the design and used Codex and Impeccable to help implement and review it.

## Two-minute technical explanation

I started with a fictional brief for three London strength clubs. Beginners needed reassurance about the first visit, while members needed to see tonight’s availability quickly. I considered several compositions and chose a photographic hero where the people remain visible on mobile. The timetable uses aligned times and compact rows because comparison is the main task there.

I organised the frontend around React Router. A single class page uses a session ID. The timetable stores its filters in the URL, which makes Back and Forward useful. The trial flow keeps local state so visitors can edit a visit without sending data anywhere.

For members, I put booking rules in a reducer. The fixture stores the initial capacity and the member state stores reserved IDs. If Sam books Strength Foundations, the dashboard and timetable both show the result. Cancelling restores exactly one place. The reducer checks eligibility even when the screen already hides an invalid action.

I used Node tests for rules and Chrome automation for actual journeys. One issue appeared only after advancing to another day on a phone. The results updated above the viewport. Moving focus to the new date heading made the next action clear. Another issue appeared during font loading, when the booking button moved before the page settled.

I made the design decisions and reviewed the implementation with assistance from Codex and Impeccable. This project demonstrates frontend behaviour. Real reservations would require authentication and server-side capacity enforcement.

## Interview questions

1. **Why put filters in the URL?** It makes a selected timetable shareable and preserves the selection when returning from a class.
2. **Why use a reducer?** Entry, booking, cancellation and exit have explicit rules. A reducer lets me test those rules without mounting the UI.
3. **How do you prevent duplicates?** The reducer checks existing session IDs before adding one. Availability is derived from membership in that list.
4. **Why separate trial and group schedules?** A trial reserves an introductory visit. A class consumes a class place. Mixing them would show incorrect inventory.
5. **What happens when a visitor changes clubs?** The selected appointment is checked again. An unavailable time is cleared, with a recovery action when a whole day is full.
6. **How did you test the timetable?** Seven days times four club choices times five class choices times four level choices yields 560 combinations, including unrestricted choices. I compared the returned session IDs and order with the fixtures.
7. **What did accessibility testing uncover?** A shortcut removed its own focused button. I moved focus to the first available time so keyboard users could continue without searching backwards.
8. **What did you measure for performance?** I tracked booking-button position and CLS in fresh local Chromium sessions with and without a 650ms font delay. These are lab results.
9. **How would you make it production-ready?** Add authenticated identities, atomic capacity checks on a server, durable reservations, privacy controls and independent device and accessibility testing.
10. **What did AI contribute?** Codex assisted with coding, debugging, tests and writing. Impeccable guided exploration and review. I set the constraints, compared alternatives, approved decisions and used measured evidence to evaluate the result.
