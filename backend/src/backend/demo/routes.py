import sysconfig
from pathlib import Path

from fastapi import APIRouter

from .schemas import DemoData

router = APIRouter()
_seed_file = "returncase-demo.json"
_source_seed = Path(__file__).resolve().parents[3] / "data" / "seed" / _seed_file


@router.get("/api/demo")
def get_demo_data() -> DemoData:
    seed_path = _source_seed
    if not seed_path.is_file():
        seed_path = Path(sysconfig.get_path("data")) / _seed_file
    return DemoData.model_validate_json(seed_path.read_bytes())
