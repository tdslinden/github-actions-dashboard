"""Made-up workflow runs for working on the dashboard without a GitHub token."""

from datetime import datetime, timedelta, timezone
from typing import List

from app.github_client import GitHubClient
from app.models import WorkflowRun

LONG_BRANCH = "feature/migrate-checkout-to-the-new-payments-provider-behind-a-flag"
LONG_NAME = "End-to-End Browser Tests (Chromium, Firefox, WebKit) on Staging"

# GitHub (status, conclusion) pairs
PASSED = ("completed", "success")
FAILED = ("completed", "failure")
CANCELLED = ("completed", "cancelled")
SKIPPED = ("completed", "skipped")
STARTUP_FAILURE = ("completed", "startup_failure")
RUNNING = ("in_progress", None)
QUEUED = ("queued", None)
WAITING = ("waiting", None)

# repo -> (workflow file, workflow name, branch, state, minutes ago, actor, event)
MOCK_RUNS = {
    "payments-api": [
        ("ci.yml", "CI", "main", PASSED, 12, "priya-dev", "push"),
        ("ci.yml", "CI", "main", FAILED, 190, "marcus-w", "push"),  # older run
        ("ci.yml", "CI", LONG_BRANCH, FAILED, 25, "marcus-w", "pull_request"),
        ("deploy.yml", "Deploy", "main", WAITING, 9, "priya-dev", "workflow_dispatch"),
    ],
    "web-storefront": [
        ("ci.yml", "CI", "develop", RUNNING, 3, "sofia-r", "push"),
        ("e2e.yml", LONG_NAME, "main", FAILED, 47, "sofia-r", "schedule"),
        ("deploy.yml", "Deploy", "release/2.4", PASSED, 310, "jchen", "release"),
    ],
    "auth-service": [
        ("ci.yml", "CI", "main", PASSED, 65, "jchen", "push"),
        ("codeql.yml", "CodeQL", "main", PASSED, 540, "jchen", "schedule"),
        ("ci.yml", "CI", "dependabot/pip/cryptography-45.0.1", QUEUED, 1, "dependabot[bot]", "pull_request"),
    ],
    "mobile-app": [
        ("build-ios.yml", "Build iOS", "develop", RUNNING, 14, "amara-o", "push"),
        ("build-android.yml", "Build Android", "develop", QUEUED, 2, "amara-o", "push"),
        ("release.yml", "Release", "release/5.0", CANCELLED, 130, "marcus-w", "workflow_dispatch"),
    ],
    "infra-terraform": [
        ("plan.yml", "Terraform Plan", "feature/add-read-replica", PASSED, 38, "devon-k", "pull_request"),
        ("apply.yml", "Terraform Apply", "main", FAILED, 220, "devon-k", "push"),
        ("drift.yml", "Drift Detection", "main", PASSED, 400, "devon-k", "schedule"),
    ],
    "data-pipeline": [
        ("nightly.yml", "Nightly Tests", "main", FAILED, 480, "priya-dev", "schedule"),
        ("lint.yml", "Lint", "feature/backfill-job", CANCELLED, 75, "lee-n", "pull_request"),
    ],
    "design-system": [
        ("ci.yml", "CI", "main", PASSED, 150, "sofia-r", "push"),
        ("publish.yml", "Publish Package", "main", SKIPPED, 149, "sofia-r", "push"),
        ("visual.yml", "Visual Regression", "feature/dark-mode", RUNNING, 6, "lee-n", "pull_request"),
    ],
    "docs-site": [
        ("pages.yml", "Deploy Docs", "main", PASSED, 260, "lee-n", "push"),
        # GitHub names a run by its file path when it cannot parse the file
        ("links.yml", ".github/workflows/links.yml", "main", STARTUP_FAILURE, 18, "amara-o", "push"),
    ],
    "dotfiles": [
        ("lint.yml", "ShellCheck", "main", PASSED, 700, "sam-solo", "push"),
    ],
    "personal-blog": [
        ("pages.yml", "Publish Site", "main", RUNNING, 1, "sam-solo", "push"),
        ("links.yml", "Link Check", "main", CANCELLED, 900, "sam-solo", "schedule"),
    ],
    "home-automation": [
        ("validate.yml", "Validate Config", "main", FAILED, 95, "sam-solo", "push"),
        ("backup.yml", "Nightly Backup", "main", QUEUED, 4, "sam-solo", "schedule"),
    ],
    "cli-toolkit": [
        ("release.yml", "Release", "main", PASSED, 1100, "sam-solo", "release"),
        ("ci.yml", "CI", "feature/windows-support", CANCELLED, 55, "sam-solo", "pull_request"),
        ("ci.yml", "CI", "main", PASSED, 56, "sam-solo", "push"),
    ],
}


class MockGitHubClient(GitHubClient):
    """Stands in for GitHubClient. Makes no network calls."""

    async def fetch_repo_runs(
        self, repo_name: str, per_page: int = 50
    ) -> List[WorkflowRun]:
        now = datetime.now(timezone.utc)
        repo_index = list(MOCK_RUNS).index(repo_name)
        runs = []

        for run_index, row in enumerate(MOCK_RUNS[repo_name]):
            file, name, branch, (status, conclusion), minutes_ago, actor, event = row
            created_at = (now - timedelta(minutes=minutes_ago)).isoformat()
            run_id = 1000 * (repo_index + 1) + run_index
            raw_run = {
                "id": run_id,
                "name": name,
                "event": event,
                "created_at": created_at,
                "run_started_at": created_at,
                "head_branch": branch,
                "head_sha": f"{run_id:040x}",
                "display_title": f"{name} on {branch}",
                "status": status,
                "conclusion": conclusion,
                "html_url": f"https://example.com/{repo_name}/actions/runs/{run_id}",
                "run_number": 100 + run_index,
                "run_attempt": 1,
                "triggering_actor": {
                    "login": actor,
                    "avatar_url": "https://example.com/avatar.png",
                },
                "path": f".github/workflows/{file}",
            }
            runs.append(WorkflowRun(**self._transform_run_data(raw_run)))

        return runs[:per_page]
