# Bull & Bush — Digital Experience Concept

A multi-page hospitality website concept created independently by Ras Ali Labs for presentation to Bull & Bush. It is not an official site and does not imply an engagement or approval.

## Pages
- Home — brand story and primary calls to action
- Menu — visual menu categories (illustrative only)
- Experience — hospitality storytelling and occasion highlights
- What's On — event calendar layout (sample categories only)
- Reservations — enquiry journey demonstration
- Visit Us — location and visitor information placeholders

## Shared experience
- Responsive desktop/mobile navigation
- Consistent visual system, typography, image-led layouts and subtle motion
- Floating Mari AI assistant preview on every page
- Accessible form labels and status feedback

## Mari AI integration
The chat panel currently runs in clearly labelled preview mode with local demonstration responses. It is **not connected to a live Mari AI service**.

Mari's public website widget routes are known to include:
- `/api/mari/widget/session`
- `/api/mari/widget/chat`

However, the exact request/response schema, API base URL, public bot token and approved domain configuration must be confirmed by the Mari platform before enabling network calls. Use `mari-config.example.js` as a configuration reference. Never place private provider/API credentials in browser code. The live integration should use a public bot connection token and server-side session/domain validation.

## Prototype limitations
- Reservation form is demo-only; no details are transmitted or stored.
- Menu categories, event types, photos and venue information are illustrative or pending confirmation.
- No real prices, dates, opening hours, phone number, address, booking provider or map have been asserted.
- Replace all photography with authorized Bull & Bush imagery before production.

## Client presentation

See [PITCH-WALKTHROUGH.md](PITCH-WALKTHROUGH.md) for the suggested client demonstration flow, talk tracks, discovery questions and prototype limitations.

## Local preview
Open `index.html` in a browser. No build step is required.

## Deployment
The project is a static site and can be deployed from the repository root on Vercel with no build command.

## Latest prototype additions
- Dedicated Indoor Cricket / Action Sports page and navigation (public listing describes Action Sports at Bull &amp; Bush as focused mainly on Action Cricket).
- Interactive mock menu with search, category filters and a tasting-list demo. All menu dishes and BWP prices are fictional.
- Scheduled event feed on the homepage and What's On page, including publish and expiry windows.
- Event admin prototype at `/admin.html` with flyer upload, publish time, event start/end and event management list.
- Venue photography sourced from public Bull & Bush listings. Commercial image-use permission must be confirmed before launch.

### Important event-admin limitation
The current event manager uses browser localStorage. Events and flyer uploads are visible only in the same browser/device. It is a workflow demo, not yet a secure shared publishing service. Production requires authenticated staff roles, shared database/object storage, and a server-side public events API that enforces publish and expiry times.

### Photo source notes
- Gabs Guide venue interior: https://www.gabsguide.co.bw/
- Tripadvisor Bull & Bush Pub gallery: https://www.tripadvisor.com/Restaurant_Review-g293767-d1212052-Reviews-Bull_Bush_Pub-Gaborone_South_East_District.html
