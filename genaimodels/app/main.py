# genaimodels/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.anurodhai import router as anurodhai_router
from app.models.anurodhai_models import PromptRequest
from app.services.anurodhai_service import generate_description

# Initialize FastAPI app
app = FastAPI()

# CORS Middleware to allow requests from the frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Allows your frontend
    allow_credentials=True,
    allow_methods=["*"],    # Allows all HTTP methods
    allow_headers=["*"],    # Allows all headers
)

# Include the AnurodhAI router with a prefix for the API
app.include_router(anurodhai_router)



@app.post("/generate")
async def generate_description_endpoint(data: PromptRequest):
    result = generate_description(data.prompt)
    return {"description": result}
# Optional: Root endpoint for testing
@app.get("/")
def read_root():
    return {"message": "Welcome to AnurodhAI API"}

