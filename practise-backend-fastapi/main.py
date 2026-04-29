from fastapi import FastAPI
from app.users.routers import router as users_router
from app.collegues.routers import router as collegues_router
from app.friends.routers import router as friends_router

app = FastAPI(title="Fast API tutorial")

@app.get("/")
def root():
    return {"message": "Hello World"}

app.include_router(users_router)
app.include_router(collegues_router)
app.include_router(friends_router)

@app.get("/search")
def search(q: str, page: int = 1, limit: int = 10):
    return {"query": q, "page": page, "limit": limit}


def main():
    print("Hello from backend-fastapi!")


if __name__ == "__main__":
    main()
