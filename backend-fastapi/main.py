from fastapi import FastAPI
from logging_config import setup_logging
import logging

setup_logging()
logger = logging.getLogger(__name__)

app = FastAPI(title="Fast APi backend for RAG")

@app.get("/health")
def check_health():
    return {"message": "OK"}

def main():
    print("Hello from backend-fastapi!")


if __name__ == "__main__":
    main()
