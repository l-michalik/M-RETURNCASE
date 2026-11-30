# Project map

| Change | Implementation owner | Check |
| --- | --- | --- |
| Start page and base styles | [App.tsx](../frontend/src/App.tsx), [index.css](../frontend/src/index.css) | Run `npm run lint` and `npm run build` in `frontend/`. |
| HTML metadata and React entry point | [index.html](../frontend/index.html), [main.tsx](../frontend/src/main.tsx) | Run `npm run dev` in `frontend/` and open the local app. |
| Python packaging | [pyproject.toml](../backend/pyproject.toml), [backend package](../backend/src/backend/) | Run `uv build` in `backend/`. |

See the [MVP brief](project-brief/initial-brief.md) for the planned API, persistence,
and refund workflow.
