from fastapi import APIRouter

router = APIRouter(prefix="/api", tags=["api"])


@router.get("/hello")
def hello():
    return {"message": "Hello from worker-checker!"}
