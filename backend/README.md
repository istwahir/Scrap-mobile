# Kiambu Recycling - Backend (Node/Express + TypeScript)

This folder contains a minimal TypeScript + Express scaffold for the Kiambu Recycling Platform API. The implementation provides a starting point for the endpoints listed in the MCP. Most controller handlers are stubs and should be replaced with full business logic.

Quick start

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.

2. Install dependencies:

```bash
cd backend
npm install
```

3. Run the dev server:

```bash
npm run start
```

Server will start on `PORT` (default 4000) and expose routes under `/api`.

Next steps

- Implement remaining Mongoose models and indexes.
- Add validation, file upload handlers (e.g., for collector documents, photos).
- Add pagination, rate limiting and input sanitization.
- Add integration tests and CI.
