# M-RETURNCASE

## Project Overview

M-RETURNCASE is a demo for handling online-store returns, exchanges, and complaints.
The repository contains a React start page and a FastAPI application scaffold.
The [MVP brief](docs/project-brief/initial-brief.md) describes the planned customer
and staff workflows.

## Tech Stack

- Frontend uses React, TypeScript, and Vite, with Oxlint for linting.
- The backend uses Python, FastAPI, Uvicorn, and uv.
- The MVP plans to use PostgreSQL and Stripe in test mode.

## Prerequisites

- Node.js 20.19+ on the 20.x line or Node.js 22.12+, with npm.
- Python 3.13 and uv for running the backend.

## Quick Start

Install the frontend dependencies from the repository root.

```sh
npm --prefix frontend ci
```

Open the repository root in VS Code and press **Cmd+Shift+B** on macOS
to start both servers in separate terminals.

To start them manually, run `npm run dev` from `frontend/` and
`uv run uvicorn backend.main:app --reload --port 8001` from `backend/`
in separate terminals.

Open the [frontend](http://localhost:5173) or the [API docs](http://127.0.0.1:8001/docs).

## Configuration

The current scaffold requires no environment variables. Vite settings are in
[frontend/vite.config.ts](frontend/vite.config.ts). Python version and
package metadata are in [backend/.python-version](backend/.python-version)
and [backend/pyproject.toml](backend/pyproject.toml).

## Project Structure

- [frontend/](frontend/) contains the browser application and its build tooling.
- [backend/](backend/) contains the FastAPI application.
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
