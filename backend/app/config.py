from pydantic import model_validator
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    mock_mode: bool = False
    github_token: str = ""
    github_org: str = ""
    repos: str = ""
    retention_days: int = 7

    class Config:
        env_file = ".env"
        hide_input_in_errors = True  # keep the token out of error messages

    @model_validator(mode="after")
    def require_github_settings(self):
        """The GitHub settings are only optional in mock mode."""
        if not self.mock_mode:
            required = ("github_token", "github_org", "repos")
            missing = [n.upper() for n in required if not getattr(self, n)]
            if missing:
                raise ValueError(
                    f"Set {', '.join(missing)} in .env, or set MOCK_MODE=true"
                )
        return self


settings = Settings()


def get_repos_list() -> list[str]:
    """Parse REPOS env var into list"""
    return [r.strip() for r in settings.repos.split(",")]
