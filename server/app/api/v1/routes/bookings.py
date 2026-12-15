from uuid import UUID

from fastapi import Depends, HTTPException, Request, status
from fastapi.routing import APIRouter

from app.core.rate_limit import limiter
from app.core.security import AuthenticatedUser, get_current_user
from app.schemas.booking import (
    BookingCreate,
    BookingCreateResponse,
    BookingResponse,
)
from app.services.bookings import (
    create_booking,
    get_booking,
)
from app.services.supabase import (
    SupabaseRecordNotFoundError,
    SupabaseServiceError,
)


router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.post(
    "",
    response_model=BookingCreateResponse,
    status_code=status.HTTP_201_CREATED,
)
@limiter.limit("10/minute")
async def submit_booking(request: Request, payload: BookingCreate) -> BookingCreateResponse:
    try:
        booking = create_booking(payload)
    except SupabaseServiceError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Booking service unavailable",
        ) from exc

    return BookingCreateResponse.model_validate(booking)


@router.get("/{booking_id}", response_model=BookingResponse)
@limiter.limit("60/minute")
async def read_booking(
    request: Request,
    booking_id: UUID,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> BookingResponse:
    try:
        booking = get_booking(booking_id, current_user.access_token)
    except SupabaseRecordNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found",
        ) from exc
    except SupabaseServiceError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Booking service unavailable",
        ) from exc

    return BookingResponse.model_validate(booking)
