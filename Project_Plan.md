# Real Estate Project — Working Plan

> Status: Planning draft  
> Repository: https://github.com/VivekVallabhan3407/RealEstateProject  
> Rule: Preserve the existing working frontend. Build and understand the backend first; change the frontend only when integration or a real product requirement calls for it.

## 1. Project goal

Turn the existing React real-estate frontend into a working full-stack application for browsing properties, viewing property details, managing a user account and wishlist, and submitting property enquiries.

This is also a backend-learning project. Implementations should be built step by step, with the concepts and design understood before code is written.

## 2. Existing project — initial understanding

The repository README describes a React and Tailwind CSS application. It lists:

- Property listings and property detail pages
- Login and signup pages, with an `AuthContext`
- User profile and profile editing
- Wishlist
- Mortgage/rent calculator
- Contact form/modal
- About, projects/showcase and testimonials sections
- Filtering, pagination, responsive layout, animations and toast notifications
- Property data currently listed in `src/data/proeprties.json` (filename spelling as documented in the README)

**Verification note:** This is an initial inventory from the README and repository listing, not a confirmed feature-by-feature code audit. During Phase 0, run the app and inspect the actual components and behaviour. Mark each item as Working, Partial, Broken, or Not implemented.

## 3. Product scope

### Core user capabilities

1. Browse available properties.
2. Search and filter properties.
3. View an individual property's details.
4. Register, log in and log out.
5. View and update a profile.
6. Save and remove wishlist properties, with the list associated with the logged-in user.
7. Submit an enquiry about a property.
8. Use the existing mortgage/rent calculator.

### Later / optional capabilities

- Multiple images and a property image gallery.
- Better search suggestions and location-based filters.
- Admin/owner property management (create, update, publish/unpublish and delete listings).
- Enquiry management for the person managing a listing.
- Pagination, sorting and improved filtering backed by the API.
- Deployment, production configuration, logging and security hardening.

Optional features are not commitments. Prioritise them only after the core application works and the learning goals are met.

## 4. Proposed technical direction

The current repository is a React frontend. The backend stack is a proposal, not a final decision:

- Node.js
- Express
- MongoDB with Mongoose, unless project requirements suggest a relational database is a better fit
- REST APIs
- Environment variables for secrets and configuration
- Password hashing and token/session-based authentication, with the approach selected and explained before implementation

Keep the frontend and backend clearly separated, for example:

```text
RealEstateProject/
├── frontend/   # existing React app (move only if needed; avoid unnecessary restructuring)
├── backend/    # Node.js / Express API
└── PROJECT_PLAN.md
```

Do not restructure the existing repository just to match this example. First inspect the current root layout and choose the least disruptive arrangement.

## 5. Backend-first implementation roadmap

### Phase 0 — Understand and baseline the existing app

- [ ] Confirm the app runs locally.
- [ ] Inspect the actual folder structure and package scripts.
- [ ] Walk through each page and important user flow.
- [ ] Inspect property JSON and identify its fields.
- [ ] Inspect how authentication, profile and wishlist currently work (local state, local storage, mock data, or something else).
- [ ] Record each feature as Working / Partial / Broken / Not implemented.
- [ ] Preserve a clean Git checkpoint before backend changes.

**Exit condition:** We can explain what the current frontend does and what data it needs.

### Phase 1 — Requirements and data design

- [ ] Define user roles and permissions (start with ordinary user; decide whether admin/owner is needed).
- [ ] Define the property fields using the existing property data and UI.
- [ ] Define the core entities and relationships.
- [ ] Sketch the API resources and request/response examples.
- [ ] Decide database and authentication approach based on requirements.

**Exit condition:** We have a small, understandable data model and API plan before writing routes.

### Phase 2 — Backend foundation

- [ ] Create backend project and understand `package.json`.
- [ ] Configure environment variables safely.
- [ ] Create the Express server.
- [ ] Add middleware, central error handling and a health-check route.
- [ ] Connect the database.
- [ ] Test endpoints with Postman or an equivalent API client.

**Learning topics:** Node modules, npm scripts, HTTP, Express, middleware, environment variables, async/await, error handling and database connection lifecycle.

### Phase 3 — Property APIs

- [ ] Create the Property model/schema.
- [ ] Implement list and detail endpoints.
- [ ] Implement filtering, search, sorting and pagination only as required.
- [ ] Add validation and predictable error responses.
- [ ] Test success, empty-result and invalid-input cases.

**Exit condition:** Property data can be served by the backend and tested independently of React.

### Phase 4 — Authentication and user APIs

- [ ] Implement registration.
- [ ] Implement login and logout strategy.
- [ ] Hash passwords; never store plaintext passwords.
- [ ] Add authentication middleware.
- [ ] Implement current-user profile and profile update.
- [ ] Enforce authorization and validate input.

**Exit condition:** A user can securely access only their own account data.

### Phase 5 — Wishlist and enquiries

- [ ] Design wishlist ownership and duplicate handling.
- [ ] Add and remove wishlist properties.
- [ ] Fetch the logged-in user's wishlist.
- [ ] Create property enquiry endpoint.
- [ ] Decide how enquiries are stored and who can view/manage them.
- [ ] Test authorization and validation.

### Phase 6 — Connect the existing frontend

Only after the corresponding APIs work:

- [ ] Replace static property data with API calls.
- [ ] Connect signup/login and auth state.
- [ ] Connect profile reads and updates.
- [ ] Connect wishlist to the logged-in user's backend data.
- [ ] Connect the contact/enquiry form.
- [ ] Add loading, empty, success and error states.
- [ ] Keep the current UI wherever it already works.

### Phase 7 — Optional product improvements

Choose based on value and available time:

- [ ] Property image gallery and image upload.
- [ ] Admin/owner dashboard and property CRUD.
- [ ] Enquiry management.
- [ ] Advanced search suggestions and location filters.
- [ ] Improved sorting and pagination.
- [ ] Deployment and production readiness.

## 6. API planning — initial resource list

These are candidate resources, not final endpoint contracts:

| Resource | Purpose |
|---|---|
| `/api/health` | Check whether the API is running |
| `/api/properties` | List and search properties |
| `/api/properties/:id` | Get one property |
| `/api/auth/register` | Register |
| `/api/auth/login` | Log in |
| `/api/users/me` | Read/update current user's profile |
| `/api/users/me/wishlist` | Read and manage current user's wishlist |
| `/api/enquiries` | Submit an enquiry |

Exact methods, payloads, validation rules and permissions will be documented before each feature is implemented.

## 7. Working and learning rules

1. Work in small steps; one main task at a time.
2. Explain the problem and concept before implementation.
3. Discuss the data flow and API design before writing code.
4. The learner writes the implementation; review and debugging should build understanding rather than encourage blind copy/paste.
5. Do not add dependencies or restructure folders without a reason.
6. Do not break working frontend behaviour to make room for backend work.
7. Test each endpoint independently before integrating it with React.
8. Never commit `.env`, credentials, tokens or database connection secrets.
9. Keep Git commits small and meaningful.
10. Update this plan when a decision is made or a phase is completed. Distinguish confirmed facts from assumptions.

## 8. Progress tracker

| Phase | Status | Notes |
|---|---|---|
| Phase 0 — Existing app audit | Not started | App has been run locally; detailed code/flow audit remains |
| Phase 1 — Requirements and data design | Not started | |
| Phase 2 — Backend foundation | Not started | |
| Phase 3 — Property APIs | Not started | |
| Phase 4 — Authentication and user APIs | Not started | |
| Phase 5 — Wishlist and enquiries | Not started | |
| Phase 6 — Frontend integration | Not started | |
| Phase 7 — Optional improvements | Not started | |

## 9. Decisions log

Record important decisions here with a short reason and date. Do not silently change architecture or scope.

| Date | Decision | Reason |
|---|---|---|
| 2026-12-15 | Backend-first learning approach; preserve the existing frontend and integrate it after APIs are tested. | Build backend understanding while keeping the current working UI stable. |

---

**Next action:** complete Phase 0 by inspecting the current source code and testing the existing user flows. Do not start backend implementation until we understand the data and behaviour the frontend already expects.

## Coding Standards and Naming Conventions

We will follow consistent naming conventions throughout the backend. These conventions will be used across JavaScript, Express routes, Prisma models, database fields, and API responses.

### 1. Naming Convention Rules

| Element | Convention | Example |
|---|---|---|
| Variables | camelCase | `propertyId` |
| Functions | camelCase | `createProperty()` |
| Constants | UPPER_SNAKE_CASE | `JWT_SECRET` |
| File names | lowercase with dots where appropriate | `property.routes.js` |
| Folder names | lowercase | `controllers` |
| Prisma models | PascalCase | `Property` |
| Prisma fields | camelCase | `ownerId` |
| API URL paths | kebab-case for multiword segments | `/property-requests` |
| API resource names | lowercase, plural nouns | `/properties` |
| URL parameters | camelCase | `:propertyId` |
| Query parameters | camelCase | `?minPrice=500000` |
| JSON request/response fields | camelCase | `propertyType` |

### 2. API URL Naming Convention

API endpoints will use RESTful resource-based naming.

- Use lowercase letters for URL paths.
- Use plural nouns for collection resources.
- Use kebab-case (`-`) when a URL segment contains multiple words.
- Use HTTP methods to indicate the operation instead of adding action words unnecessarily.
- Use camelCase for route parameter names and query parameters.

Examples:

```http
GET    /api/properties
GET    /api/properties/:propertyId
POST   /api/properties
PATCH  /api/properties/:propertyId
DELETE /api/properties/:propertyId

GET    /api/admin/property-requests
PATCH  /api/admin/property-requests/:requestId
```

### 3. JavaScript Naming Convention

Variables and functions will use camelCase.

```javascript
const propertyId = req.params.propertyId;

function createProperty() {
    // Implementation
}
```

Constants whose values are intended to remain fixed will use UPPER_SNAKE_CASE.

```javascript
const JWT_SECRET = process.env.JWT_SECRET;
```

### 4. Prisma and Database Naming Convention

- Prisma model names will use PascalCase.
- Prisma field names will use camelCase.
- Relationships will use clear and meaningful names.
- Foreign key fields will follow the `relatedEntityId` pattern.

Example:

```prisma
model Property {
    id          Int    @id @default(autoincrement())
    title       String
    ownerId     Int
    propertyType String
}
```

### 5. File and Folder Naming Convention

Files will use lowercase names. Where appropriate, a dot will separate the resource name from its purpose.

Examples:

```text
property.routes.js
property.controller.js
property.service.js
auth.middleware.js
```

Folder names will use lowercase:

```text
config/
controllers/
middleware/
routes/
services/
```

### 6. Consistency Rule

These conventions will be followed throughout the project. We will not mix different naming styles without a specific technical reason.

**Final decision:**
- JavaScript: camelCase
- Constants: UPPER_SNAKE_CASE
- API URL paths: lowercase with kebab-case for multiword segments
- Prisma models: PascalCase
- Prisma fields and JSON fields: camelCase
- Files and folders: lowercase
