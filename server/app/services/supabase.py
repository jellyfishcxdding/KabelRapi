from typing import Optional

from supabase import Client, create_client

from app.core.config import settings


class SupabaseServiceError(Exception):
    pass


class SupabaseRecordNotFoundError(SupabaseServiceError):
    pass


def create_supabase_client(access_token: Optional[str] = None) -> Client:
    client = create_client(settings.supabase_url, settings.supabase_anon_key)
    if access_token is not None:
        client.postgrest.auth(access_token)
    return client
