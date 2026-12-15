from typing import Literal, Optional

from fastapi import HTTPException, Request, status
from fastapi.routing import APIRouter

from app.core.rate_limit import limiter
from app.schemas.transformation_case import (
    TransformationCaseListResponse,
)
from app.services.supabase import SupabaseServiceError
from app.services.transformation_cases import list_transformation_cases


router = APIRouter(
    prefix="/transformation-cases",
    tags=["transformation-cases"],
)

TransformationCategory = Literal[
    "Kost & Student",
    "WFH Desk + Monitor",
    "Living Room + Desk",
    "Under-Desk Rack",
    "Office Pod",
    "Creative Studio",
]


@router.get("", response_model=TransformationCaseListResponse)
@limiter.limit("60/minute")
async def read_transformation_cases(
    request: Request,
    category: Optional[TransformationCategory] = None,
) -> TransformationCaseListResponse:
    try:
        cases = list_transformation_cases(category)
    except SupabaseServiceError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Transformation case service unavailable",
        ) from exc

    return TransformationCaseListResponse(items=cases)
