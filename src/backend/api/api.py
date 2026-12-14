from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from backend.database.read_data import get_all_slide_data

app = FastAPI()

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/v1/lessons/{lesson_id}")
def get_lesson(lesson_id: int):
    """Retrieves all lesson slide data."""

    # Validate input
    if lesson_id <= 0:
        raise HTTPException(status_code=400, detail="Invalid lesson id")

    data = get_all_slide_data(lesson_id)

    return data
