# FORGE Fitness · From first visit to repeat booking

[Live demo](https://forge-fitness-iota-eight.vercel.app/) | [Source on GitHub](https://github.com/faisalshafique146/forge-fitness)

![Desktop, tablet and mobile versions of the same homepage](images/responsive.webp)

**Role** — Design direction, frontend development and verification with AI assistance. I chose the design direction and reviewed the result. Codex assisted with implementation, testing and documentation. Impeccable informed visual exploration and structured critique.

**Scope** — A fictional client brief, a React frontend and simulated transactions. The audience and business problems came from the brief. No customer interviews or commercial outcomes are claimed.

## One club, two reasons to visit

A first-time lifter wants to know whether someone will guide them. A commuter looking for a class needs the right branch, start time and availability before leaving work. In the scenario, reception repeatedly answers those questions by phone or message.

The first screen pairs a coach-led introduction with the time commitment and a no-card reassurance. The timetable stays one action away. Below the hero, visitors can compare London branches, inspect sample sessions, compare plans and return to the free trial invitation. Members have a shorter path through Today, Bookings and Profile.

## Choosing the visual direction

I compared seven desktop studies, shortlisted a cinematic composition and an asymmetric split, then reviewed four mobile alternatives. The decisive feature of the cinematic direction was the shared glance in the photograph. It made the offer of help believable. A split layout gave the text more room but reduced that moment of connection.

Barlow Condensed gives the headline a compact athletic shape. DM Sans keeps dates, prices and instructions legible. Carbon and warm off-white separate orientation from detailed reading. Electric lime draws attention to a primary decision. On the cancellation screen, that decision is **Keep booking**, which makes an unintended cancellation less likely.

![Membership comparison across three monthly plans](images/memberships.webp)

## Designing for a moving viewport

On a 320 × 568 screen the reassurance initially extended below the fold. Adjusting photograph height according to the available viewport recovered space while preserving the headline and booking target. On short landscape screens the composition can move to a side-by-side layout while retaining compact navigation. The photograph uses responsive sources so narrow screens can fetch a smaller file.

Screenshot comparison uncovered a different problem. The page fit the viewport, yet a native dropdown cut off “Express Conditioning” at 731px. Reducing internal padding helped at tablet sizes. With enlarged text and very little room, the selected value wraps in a separate visual layer while the native control handles keys and selection. I checked the option names in Chrome’s accessibility tree.

![Clapham selected in the interactive club explorer](images/clubs.webp)

## Turning designs into reusable states

Eleven route patterns cover the experience. Each of the eight sessions uses the same class detail component. The route supplies an ID, and [the fixture module](../src/data/fitness.js) supplies the time, club, coach and eligibility. Query parameters preserve filters for browser history and return navigation.

The member provider owns the active session and reserved IDs. A class with three initial places and one matching reservation has two remaining. Cancelling removes the ID. Today, the timetable and booking management all read the same calculation. Keeping this value derived avoids synchronising separate counters on every screen.

![Sam’s member dashboard showing tonight’s availability](images/dashboard.webp)

## Designing recovery into the journeys

The trial has four steps followed by a separate demo summary. The appointment inventory is independent from group classes. Changing clubs rechecks the selected slot. When Wednesday is full at Canary Wharf, a single message explains the problem and offers Thursday. That shortcut focuses the first available appointment so a keyboard user can make the decision.

![Club choice, time selection, editable review and simulated confirmation](images/trial.webp)

The form checks only the supplied sample values. It stores flags indicating a match. Invalid fields gain explicit text, a heavier outline and associated error descriptions. A plan preference can be removed during review without clearing the appointment.

A member can abandon a cancellation or confirm it and immediately see restored availability. Booking checks also run in the reducer so repeated actions cannot consume another place.

![Booking confirmation, management, cancellation choice and restored availability](images/booking.webp)

## Measuring the loading experience

The settled homepage looked correct, but on a cold load the headline briefly occupied more lines. That moved the trial action as the web fonts arrived. I preloaded Barlow Condensed 700 and DM Sans 400, adjusted the temporary fallback heading and expressed the copy measure in em so it would stay stable during a font swap.

The table records a local production build in fresh Chromium contexts. A frame-by-frame check tracked the first booking link’s top position. Each width had one baseline and one revised sample per condition. In the delayed condition WOFF2 responses were held for 650ms.

| Width | Button movement with delay | CLS with delay | CLS without delay |
| --- | --- | --- | --- |
| 320px | 75px → 0px | 0.0709 → 0.0078 | 0.0711 → 0.0005 |
| 390px | 24px → 0px | 0.0256 → 0.0040 | 0.0273 → 0.0003 |
| 1440px | 188px → 0px | 0.0385 → 0.0040 | 0.0385 → 0.0029 |

Cumulative Layout Shift (CLS) measures unexpected movement across the page. The button stayed still in these samples while smaller movements remained elsewhere. Delayed-font tests also recorded slower Largest Contentful Paint in the revised runs. The strongest evidence supports better target stability. These local measurements cannot predict real-user performance.

## Hosted results

I repeated the homepage checks against the public HTTPS deployment using fresh headless Chrome contexts, without artificial throttling. The hero image was the largest visible content element in each sample.

| Viewport | Largest Contentful Paint | Cumulative Layout Shift |
| --- | --- | --- |
| 320 x 568 | 892 ms | 0.00051 |
| 390 x 844 | 888 ms | 0.00026 |
| 1440 x 900 | 1,088 ms | 0.00286 |

These are individual lab observations from one test environment. They do not estimate real-user Core Web Vitals or represent a Lighthouse score. Chrome fetched the 648w AVIF on both phones and the 1536w version on desktop. The two visual layers shared a single image transfer.

I also exercised the hosted trial, booking, cancellation and reset paths, refreshed nested routes and checked keyboard focus, reduced motion, forced colours and validation alerts. Reloading a member route returns the visitor to the demo entry screen because the session lives in memory.

## Verification and outcome

- Six Node tests cover filtering, eligibility, repeated actions, trial availability and sample validation. Browser checks independently exercised all 560 combinations of day, club, class and level.
- A responsive sweep covered 17 states at 24 viewport sizes and two root text scales. A separate Chrome run at 200% browser zoom exercised both journeys.
- On mobile, advancing the timetable once left both new start times above the visible area. Focusing and revealing the new date heading fixed the issue while keeping the weekday strip stationary when used directly.
- Keyboard, forced-colour and reduced-motion checks complemented visual review. Physical devices, screen readers, Firefox and WebKit remain outside the verified coverage.

The result is a working frontend walkthrough with reversible bookings, explicit demo boundaries and no external services. The most useful lesson was to test what happens **between** screenshots. A settled image can hide a moving button, a lost focus target or a repeated state change.

[Back to the project](../README.md)
