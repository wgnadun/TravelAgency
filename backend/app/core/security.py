"""
Security utilities and placeholders.
"""

def generate_api_key() -> str:
    import secrets
    return secrets.token_urlsafe(32)
