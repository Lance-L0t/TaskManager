
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth


app = FastAPI()

app.include_router(auth.router)


@app.get("/")
def root():
    return {"msg": "Welcome to TaskManager"}
