"""
FastAPI Server Entry Point
Textile Waste Intelligence Platform - Complete Milestones 1, 2, 3 & 4 Backend
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.api.auth_routes import router as auth_router
from backend.api.inventory_routes import router as inventory_router
from backend.api.dataset_routes import router as dataset_router
from backend.api.sustainability_routes import router as sustainability_router
from backend.api.notification_routes import router as notification_router
from backend.api.dashboard_routes import router as dashboard_router

app = FastAPI(
    title="Textile Waste Intelligence Platform API",
    description="Complete Backend API for User Authentication, Inventory Management, Material Recognition, Waste Classification, Recyclability Assessment, Sustainability Intelligence, Executive Dashboard & Notifications (Milestones 1-4)",
    version="4.1.0"
)

# Configure CORS for React frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows requests from Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth_router)
app.include_router(inventory_router)
app.include_router(dataset_router)
app.include_router(sustainability_router)
app.include_router(notification_router)
app.include_router(dashboard_router)

@app.get("/")
def root():
    return {
        "status": "online",
        "platform": "Textile Waste Intelligence Platform API",
        "milestones": "Complete Milestones 1, 2, 3 & 4 Active",
        "docs_url": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
