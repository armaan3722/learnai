import os
from typing import Any

import uvicorn
from dotenv import load_dotenv

from src.backend.api.api import app


def get_int_value(value: Any, default: int) -> int:
    if value is None:
        return default

    try:
        value = int(value)
        return value
    except ValueError:
        return default


def main() -> None:
    # Load environment variables
    load_dotenv()

    # Get environment variables
    app_mode = os.getenv("APP_MODE")
    dev_data_folder = os.getenv("DEV_DATA_FOLDER")

    # Do fallback variable values
    hosting_port = get_int_value(os.getenv("HOSTING_PORT"), 8000)
    frontend_port = get_int_value(os.getenv("FRONTEND_PORT"), 5173)

    # Check if dev mode enabled
    if app_mode == "dev":
        uvicorn.run(
            "src.backend.api.api:app", host="127.0.0.1", port=hosting_port, reload=True
        )
        return

    # Check for preview mode
    if app_mode == "preview":
        app.frontend(
            "/",
            directory="/home/armaan/Documents/code-files/python-and-website/learnai/dist",
            fallback="index.html",
        )
        uvicorn.run(
            "src.backend.api.api:app", host="127.0.0.1", port=hosting_port, reload=False
        )


if __name__ == "__main__":
    main()
