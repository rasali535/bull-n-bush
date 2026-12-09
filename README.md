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

## Local preview
Open `index.html` in a browser. No build step is required.

## Deployment
The project is a static site and can be deployed from the repository root on Vercel with no build command.
