# PropSpace — Property Listing App

A full-stack real-time property listing application where users can register, list properties
for rent or sale, browse a public feed with search filters, manage their own listings, and update
their account profile and password.

## Tech stack

- **Frontend:** React (Vite) + React Router + Tailwind CSS + Axios
- **Backend:** Node.js + Express, layered into Routes → Controllers/Services → Repositories
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens), passwords salted & hashed with bcrypt

## Project structure

```
propspace/
├── backend/                 # Express API
│   ├── src/
│   │   ├── routes/          # Route definitions + input validation
│   │   ├── controllers/     # Thin HTTP layer, calls services
│   │   ├── services/        # Business logic, validation rules
│   │   ├── repositories/    # Direct database access (Mongoose models)
│   │   ├── models/          # Mongoose schemas (User, Property)
│   │   ├── middleware/       # Auth guard, validation, error handler
│   │   ├── utils/            # ApiError, JWT helpers
│   │   ├── config/           # DB connection
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
└── frontend/                 # React app
    ├── src/
    │   ├── api/               # Axios client + endpoint wrappers
    │   ├── components/
    │   │   ├── ui/             # Button, InputField, SelectField, Loading/Empty/Error states
    │   │   ├── layout/         # Navbar, Footer, Layout, ProtectedRoute
    │   │   └── property/       # PropertyCard, FilterSidebar, PropertyForm
    │   ├── context/            # AuthContext (JWT session state)
    │   ├── pages/               # Route-level pages
    │   └── utils/                # Error formatting helpers
    ├── package.json
    └── .env.example
```

## Getting started

### 1. Backend

```bash
cd backend
cp .env.example .env     # then edit JWT_SECRET, MONGO_URI etc.
npm install
npm run dev               # starts on http://localhost:5000
```

Requires a running MongoDB instance (local `mongod` or a MongoDB Atlas connection string in
`MONGO_URI`).

### 2. Frontend

```bash
cd frontend
cp .env.example .env      # set VITE_API_URL if backend isn't on localhost:5000
npm install
npm run dev                # starts on http://localhost:5173
```

## API overview

| Method | Endpoint                 | Auth | Description                                  |
|--------|--------------------------|------|-----------------------------------------------|
| POST   | /api/auth/register       | No   | Create an account                            |
| POST   | /api/auth/login          | No   | Log in, returns JWT                          |
| GET    | /api/auth/me             | Yes  | Get current user                             |
| PUT    | /api/auth/me             | Yes  | Update profile (username, phone, avatar)     |
| PUT    | /api/auth/me/password    | Yes  | Change password (requires current password) |
| GET    | /api/properties          | No   | Public feed (filter by city/price/type/etc.) |
| GET    | /api/properties/mine     | Yes  | Listings authored by the current user        |
| GET    | /api/properties/:id      | No   | View a single listing                        |
| POST   | /api/properties          | Yes  | Create a listing                             |
| PUT    | /api/properties/:id      | Yes  | Update a listing (author only)               |
| DELETE | /api/properties/:id      | Yes  | Delete a listing (author only)               |

### HTTP status codes

- `200/201` — success
- `400` — validation errors (returns a `details` array of `{ field, message }`)
- `401` — missing/invalid/expired token, or wrong credentials
- `403` — authenticated but not the resource owner
- `404` — resource not found
- `409` — duplicate email/username

## Security notes

- Passwords are hashed with bcrypt (salted) before storage; the hash is never returned in API
  responses.
- All property mutation routes (`POST`, `PUT`, `DELETE`) require a valid JWT; `PUT`/`DELETE`
  additionally verify the requester owns the listing before touching the database.
- The frontend stores the JWT in `localStorage` and attaches it to every request via an Axios
  request interceptor; a response interceptor logs the user out automatically on `401`.
