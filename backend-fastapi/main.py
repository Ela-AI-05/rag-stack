from fastapi import FastAPI
from logging_config import setup_logging
import logging
from app.core import settings

setup_logging()
logger = logging.getLogger(__name__)

app = FastAPI(title = settings.app_name, debug=settings.debug)

@app.get("/health")
def check_health():
    return {"message": "OK"}

# def main():
#     print("Hello from backend-fastapi!")


# if __name__ == "__main__":
#     main()
