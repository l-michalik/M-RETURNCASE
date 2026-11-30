# M-RETURNCASE

## Project Overview

M-RETURNCASE is a demo for handling online-store returns, exchanges, and complaints.
The repository contains a React start page and a Python package scaffold.
The [MVP brief](docs/project-brief/initial-brief.md) describes the planned customer
and staff workflows.

## Tech Stack

- Frontend uses React, TypeScript, and Vite, with Oxlint for linting.
- The backend scaffold uses Python and the uv build backend.
- The MVP plans to use FastAPI, PostgreSQL, and Stripe in test mode.

## Prerequisites

- Node.js 20.19+ on the 20.x line or Node.js 22.12+, with npm.
- Python 3.13 and uv for working on the backend package.

## Quick Start

From the repository root, start the frontend.

```sh
cd frontend
npm ci
npm run dev
```

Open [the local app](http://localhost:5173).

## Configuration

The current scaffold requires no environment variables. Vite settings are in
[frontend/vite.config.ts](frontend/vite.config.ts). Python version and
package metadata are in [backend/.python-version](backend/.python-version)
and [backend/pyproject.toml](backend/pyproject.toml).

## Project Structure

- [frontend/](frontend/) contains the browser application and its build tooling.
- [backend/](backend/) contains the Python package scaffold.
- [docs/](docs/index.md) contains the project brief and implementation map.

## Development

Run `npm run lint` and `npm run build` from `frontend/`. Use
`npm run preview` to serve the built frontend locally. Run `uv build`
from `backend/` to check Python packaging.

## Architecture

Vite serves the React app independently. For the MVP, FastAPI will own case
state and refund rules, with PostgreSQL storing orders and cases. A payment
worker will submit refunds, and verified Stripe webhooks will update their status.

## Deployment

## Contributing

- Use the [project map](docs/project-map.md) to find the code and checks for your change.
- Before submitting a change, run the relevant checks in [Development](#development).
- Update the relevant documentation when your change affects setup, configuration,
  or user-facing behavior. Keep setup instructions in this README.
