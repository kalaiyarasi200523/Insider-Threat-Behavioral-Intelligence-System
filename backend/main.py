"""
FastAPI Server Entry Point
Textile Waste Intelligence Platform - Milestone 3 Backend
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.api.sustainability_routes import router as sustainability_router

app = FastAPI(
    title="Textile Waste Intelligence Platform API",
    description="Backend API for Material Recognition, Waste Classification, Recyclability Assessment & Sustainability Intelligence (Milestone 3)",
    version="3.0.0"
)

# Configure CORS for React frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows requests from Vite dev server (e.g. http://localhost:3000 / 3001)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(sustainability_router)

@app.get("/")
def root():
    return {
        "status": "online",
        "platform": "Textile Waste Intelligence Platform API",
        "milestone": "Milestone 3 — Sustainability Intelligence & Recommendations",
        "docs_url": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
