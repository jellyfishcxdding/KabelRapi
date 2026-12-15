from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


TransformationCategory = Literal[
    "Kost & Student",
    "WFH Desk + Monitor",
    "Living Room + Desk",
    "Under-Desk Rack",
    "Office Pod",
    "Creative Studio",
]


class StrictModel(BaseModel):
    model_config = ConfigDict(
        extra="forbid",
        strict=True,
    )


class TransformationCase(StrictModel):
    id: UUID
    title: str = Field(min_length=2, max_length=120)
    category: TransformationCategory
    before_image: str
    after_image: str
    before_label: str
    after_label: str


class TransformationCaseListResponse(StrictModel):
    items: list[TransformationCase]
