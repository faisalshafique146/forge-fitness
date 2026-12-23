# FORGE Fitness

[Live demo](https://forge-fitness-iota-eight.vercel.app/) | [Try the timetable](https://forge-fitness-iota-eight.vercel.app/timetable) | [Enter the member demo](https://forge-fitness-iota-eight.vercel.app/member)

A React prototype for three fictional London strength clubs. Visitors can compare branches and plan a coached first visit. Members can find a class, reserve a place and cancel it.

![FORGE homepage with two people training and a free trial invitation](docs/images/desktop.webp)

[Design and engineering case study](docs/case-study.md) · [Responsive overview](docs/images/responsive.webp) · [Mobile homepage](docs/images/mobile.webp)

## Try the two journeys

**First visit.** From Memberships, choose a plan to express interest or go straight to Book a Free Trial. Try Canary Wharf on Wednesday 10 March. Both appointments are full. Follow the Thursday shortcut, choose a time and use **Use sample details**. Review the visit and confirm the simulation.

**Member.** Enter the demo as Sam Patel. Book Monday’s Strength Foundations at Shoreditch. Availability falls from three places to two. Check Today and Bookings, then cancel and see the third place return. Try Barbell Club for a full class or Clapham for a membership restriction.

Everything uses fictional fixtures for 8–14 March 2027. Only Sam and `sam@example.test` are accepted. Please keep personal information out of the form. Reloading clears demo state. There is no server-side account, real reservation, payment or email delivery.

## Running locally

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. No API keys or environment file are required.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the project with Oxlint |
| `node --test tests/fitness.test.js` | Run the six booking, filtering and validation tests |
| `npm run build` | Generate the static site in `dist/` |
| `npm run preview` | Serve the latest build locally |

## How it works

- **React 19 and React Router 8.** Eleven route patterns share one header and footer. The timetable keeps the selected day, club, class and level in the URL. [Explore the club selector](docs/images/clubs.webp) or [see the filtered timetable](docs/images/timetable.webp).
- **Context and a reducer.** Member screens share a list of reserved session IDs. Availability is calculated from the fixtures and that list. A duplicate booking cannot subtract another place.
- **Vite 8 and Tailwind CSS 4.** Shared typography and colour tokens support custom CSS for the photo crop, compact landscape layouts and container-based reflow. The mobile composition keeps both expressions visible and the trial action within reach.
- **Accessibility.** Native form controls, associated errors, keyboard focus recovery, reduced motion and forced-colour treatments support the main tasks. The trial and class booking flows remain separate.
- **Loading.** Responsive AVIF sources and local fonts keep delivery predictable. Preloading two fonts and matching fallback text dimensions eliminated observed booking-button movement in three delayed-font tests.

## Source map

| Path | Responsibility |
| --- | --- |
| [src/App.jsx](src/App.jsx) | Routing, titles, focus and scroll restoration |
| [src/pages](src/pages) | Public, timetable, trial and member views |
| [src/components](src/components) | Shared navigation, UI and demo state |
| [src/features/home](src/features/home) | Homepage sections and photographic composition |
| [src/data/fitness.js](src/data/fitness.js) | Fixtures, eligibility, filtering, validation and reducer |
| [src/styles](src/styles) | Tokens, interaction states and page layouts |
| [tests](tests) | Node regression tests |
| [vercel.json](vercel.json) | Vite build and client route fallback |

## Verification and limits

The logic tests exercise all 560 supported timetable filter combinations. Separate local Chrome checks covered booking and recovery, keyboard navigation, 200% zoom and root text enlargement. The [case study](docs/case-study.md) records the scope and limitations. Physical devices, screen readers, WebKit and Firefox still need independent checks. Browser walkthroughs are documented results, separate from the committed Node suite.

The site runs on Vercel. To reproduce the deployment, host `dist/` at the origin root. The Vercel configuration serves the React entry point for extensionless paths such as `/classes/s1`. A direct visit to a member-only URL after a reload returns to demo entry.

## Credits

I directed the creative choices and reviewed the work. OpenAI Codex assisted with React implementation, debugging, testing and documentation. Impeccable guided design exploration, critique and refinement.

The supplied gym scene and project-generated coaching scene are illustrative AI imagery. They do not depict verified staff or premises. Barlow Condensed and DM Sans are served locally through Fontsource under the SIL Open Font License 1.1. See [third-party notices](public/third-party-notices.txt) for font and runtime credits.
