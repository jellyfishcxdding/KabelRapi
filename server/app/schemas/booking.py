from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
)


PackageName = Literal[
    "Kost & Student Desk",
    "WFH Desk + Monitor Pro",
    "Studio & Small Office",
]

BookingStatus = Literal["pending", "confirmed", "cancelled"]


class StrictModel(BaseModel):
    model_config = ConfigDict(
        extra="forbid",
        strict=True,
    )


class BookingCreate(StrictModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=8, max_length=20)
    package_name: PackageName
    cable_count: int = Field(ge=1, le=1000)
    setup_notes: str = Field(min_length=10, max_length=2000)
    preferred_at: datetime

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        digits = "".join(character for character in value if character.isdigit())
        if len(digits) < 8 or len(digits) > 15:
            raise ValueError("phone must contain 8 to 15 digits")
        return value

    @field_validator("preferred_at")
    @classmethod
    def validate_timezone(cls, value: datetime) -> datetime:
        if value.tzinfo is None or value.utcoffset() is None:
            raise ValueError("preferred_at must include a timezone")
        return value


class BookingCreateResponse(StrictModel):
    id: UUID
    booking_reference: str
    status: BookingStatus
    full_name: str
    package_name: PackageName
    cable_count: int
    preferred_at: datetime
    created_at: datetime


class BookingResponse(StrictModel):
    id: UUID
    booking_reference: str
    status: BookingStatus
    full_name: str
    email: EmailStr
    phone: str
    package_name: PackageName
    cable_count: int
    setup_notes: str
    preferred_at: datetime
    created_at: datetime
