from typing import Optional

from httpx import HTTPError
from postgrest.exceptions import APIError

from app.services.supabase import SupabaseServiceError, create_supabase_client


CASE_COLUMNS = (
    "id,title,category,before_image,after_image,before_label,after_label"
)


def list_transformation_cases(category: Optional[str]) -> list[dict]:
    client = create_supabase_client()
    query = client.table("transformation_cases").select(CASE_COLUMNS)

    if category is not None:
        query = query.eq("category", category)

    try:
        response = query.execute()
    except (APIError, HTTPError) as exc:
        raise SupabaseServiceError("Could not read transformation cases") from exc

    if not isinstance(response.data, list):
        raise SupabaseServiceError("Supabase returned invalid transformation cases")

    return response.data
