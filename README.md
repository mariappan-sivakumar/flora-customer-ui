# Imai Flora Customer UI

This is a brand new standalone Angular 18+ application for the Imai Flora customer-facing catalog website.

## Client-Side UI Refinements
The **Logistics Readiness** toggle ("Export Ready (UI Only)") on the Garlands list page is implemented as a mock/client-side-only refinement. It is present in the UI for visual parity with the design mockup but does not trigger a backend query, as the current `/api/garland` backend endpoint does not support filtering by logistics status.

## Sort Values
The exact allowed `sortBy` values confirmed from the Swagger documentation (`api-docs.json`) for the `/api/garland` endpoint are limited to avoid native-query crashes on the backend. Only the following sort values are actively wired up in the UI:
- `name`
- `price`
- `createdAt`

*Note: While other properties exist on the `GarlandResponse` object (e.g., `productCode`, `materials`, `imageUrl`, etc.), they are not used for sorting in this application.*

## Map Setup
The Contact Us page features a static map placeholder that links directly to the specified Google Maps URL for Imai Flora. A live embed is not included per the requirements.

## Running Locally
Run `npm run start` (or `npx ng serve`) and navigate to `http://localhost:4200/`.

## Authentication
This application interacts only with public GET endpoints. There is no JWT, auth interceptor, or login flow implemented.
