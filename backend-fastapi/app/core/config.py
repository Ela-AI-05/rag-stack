from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # TODO: instead of model_config, we can go with inner class as well - learn about inner class in python
    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
    }
    app_name: str = "Fast API backend for RAG syste"
    debug: bool = False

settings = Settings()