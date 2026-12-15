from uuid import UUID

from httpx import HTTPError
from postgrest.exceptions import APIError

from app.schemas.booking import BookingCreate
from app.services.supabase import (
    SupabaseRecordNotFoundError,
    SupabaseServiceError,
    create_supabase_client,
)


BOOKING_COLUMNS = (
    "id,booking_reference,status,full_name,email,phone,"
    "package_name,cable_count,setup_notes,preferred_at,created_at"
)


def create_booking(payload: BookingCreate) -> dict:
    client = create_supabase_client()
    insert_data = payload.model_dump(mode="json")

    try:
        response = (
            client.table("bookings")
            .insert(insert_data)
            .select(BOOKING_COLUMNS)
            .single()
            .execute()
        )
    except (APIError, HTTPError) as exc:
        raise SupabaseServiceError("Could not create booking") from exc

    if not isinstance(response.data, dict):
        raise SupabaseServiceError("Supabase returned an invalid booking")

    return response.data


def get_booking(booking_id: UUID, access_token: str) -> dict:
    client = create_supabase_client(access_token)

    try:
        response = (
            client.table("bookings")
            .select(BOOKING_COLUMNS)
            .eq("id", str(booking_id))
            .single()
            .execute()
        )
    except APIError as exc:
        if getattr(exc, "code", None) == "PGRST116":
            raise SupabaseRecordNotFoundError("Booking not found") from exc
        raise SupabaseServiceError("Could not read booking") from exc
    except HTTPError as exc:
        raise SupabaseServiceError("Could not read booking") from exc

    if not isinstance(response.data, dict):
        raise SupabaseRecordNotFoundError("Booking not found")

    return response.data
