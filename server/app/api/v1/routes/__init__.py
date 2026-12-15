from fastapi import APIRouter

from app.api.v1.routes.bookings import router as bookings_router
from app.api.v1.routes.transformation_cases import (
    router as transformation_cases_router,
)


router = APIRouter()
router.include_router(transformation_cases_router)
router.include_router(bookings_router)
