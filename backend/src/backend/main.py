from fastapi import FastAPI

from .demo.routes import router as demo_router

app = FastAPI(title="RETURNCASE")
app.include_router(demo_router)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
