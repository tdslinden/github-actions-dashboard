"""Made-up workflow runs for working on the dashboard without a GitHub token."""

from datetime import datetime, timedelta, timezone
from typing import List

from app.github_client import GitHubClient
from app.models import Runner, WorkflowRun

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
PENDING = ("pending", None)  # not mapped, so it shows as unknown

# repo -> (workflow file, workflow name, branch, state, minutes ago, actor, event, title)
# fmt: off
MOCK_RUNS = {
    "payments-api": [
        ("ci.yml", "CI", "main", PASSED, 12, "priya-dev", "push", "Retry card captures when the gateway times out"),
        ("ci.yml", "CI", "main", FAILED, 190, "marcus-w", "push", "Bump request timeout for card captures"),  # older run
        ("ci.yml", "CI", LONG_BRANCH, FAILED, 25, "marcus-w", "pull_request", "Move checkout to the new payments provider behind a flag"),
        ("deploy.yml", "Deploy", "main", WAITING, 9, "priya-dev", "workflow_dispatch", "Deploy the payments service to production"),
    ],
    "web-storefront": [
        ("ci.yml", "CI", "develop", RUNNING, 3, "sofia-r", "push", "Cache product images at the edge"),
        ("e2e.yml", LONG_NAME, "main", FAILED, 47, "sofia-r", "schedule", "Run the nightly browser suite against staging"),
        ("deploy.yml", "Deploy", "release/2.4", PASSED, 310, "jchen", "release", "Ship storefront 2.4"),
    ],
    "auth-service": [
        ("ci.yml", "CI", "main", PASSED, 65, "jchen", "push", "Rotate session keys without logging users out"),
        ("codeql.yml", "CodeQL", "main", PASSED, 540, "jchen", "schedule", "Weekly code scanning"),
        ("ci.yml", "CI", "dependabot/pip/cryptography-45.0.1", QUEUED, 1, "dependabot[bot]", "pull_request", "Bump cryptography to 45.0.1"),
    ],
    "mobile-app": [
        ("build-ios.yml", "Build iOS", "develop", RUNNING, 14, "amara-o", "push", "Add offline support to the order history screen"),
        ("build-android.yml", "Build Android", "develop", QUEUED, 2, "amara-o", "push", "Fix crash when opening a push notification"),
        ("release.yml", "Release", "release/5.0", CANCELLED, 130, "marcus-w", "workflow_dispatch", "Release mobile 5.0"),
    ],
    "infra-terraform": [
        ("plan.yml", "Terraform Plan", "feature/add-read-replica", PASSED, 38, "devon-k", "pull_request", "Add a read replica for the reporting database"),
        ("apply.yml", "Terraform Apply", "main", FAILED, 220, "devon-k", "push", "Apply network changes to production"),
        ("drift.yml", "Drift Detection", "main", PASSED, 400, "devon-k", "schedule", "Check for configuration drift"),
    ],
    "data-pipeline": [
        ("nightly.yml", "Nightly Tests", "main", FAILED, 480, "priya-dev", "schedule", "Run the nightly pipeline tests"),
        ("lint.yml", "Lint", "feature/backfill-job", CANCELLED, 75, "lee-n", "pull_request", "Backfill orders from the old warehouse"),
    ],
    "design-system": [
        ("ci.yml", "CI", "main", PASSED, 150, "sofia-r", "push", "Align button focus rings across themes"),
        ("publish.yml", "Publish Package", "main", SKIPPED, 149, "sofia-r", "push", "Publish the component package"),
        ("visual.yml", "Visual Regression", "feature/dark-mode", RUNNING, 6, "lee-n", "pull_request", "Add dark mode to form controls"),
    ],
    "docs-site": [
        ("pages.yml", "Deploy Docs", "main", PASSED, 260, "lee-n", "push", "Publish the updated getting started guide"),
        # GitHub names a run by its file path when it cannot parse the file
        ("links.yml", ".github/workflows/links.yml", "main", STARTUP_FAILURE, 18, "amara-o", "push", "Add a weekly broken link check"),
    ],
    "dotfiles": [
        ("lint.yml", "ShellCheck", "main", PASSED, 700, "sam-solo", "push", "Tidy the shell aliases"),
    ],
    "personal-blog": [
        ("pages.yml", "Publish Site", "main", RUNNING, 1, "sam-solo", "push", "Write up the home lab migration"),
        ("links.yml", "Link Check", "main", CANCELLED, 900, "sam-solo", "schedule", "Check external links"),
    ],
    "home-automation": [
        ("validate.yml", "Validate Config", "main", FAILED, 95, "sam-solo", "push", "Add motion sensors to the hallway lights"),
        ("backup.yml", "Nightly Backup", "main", QUEUED, 4, "sam-solo", "schedule", "Nightly configuration backup"),
        ("update.yml", "Update Devices", "main", PENDING, 8, "sam-solo", "schedule", "Check devices for firmware updates"),
    ],
    "cli-toolkit": [
        ("release.yml", "Release", "main", PASSED, 1100, "sam-solo", "release", "Release 0.8.0"),
        ("ci.yml", "CI", "feature/windows-support", CANCELLED, 55, "sam-solo", "pull_request", "Support paths with spaces on Windows"),
        ("ci.yml", "CI", "main", PASSED, 56, "sam-solo", "push", "Improve error messages for missing config files"),
    ],
}
# fmt: on


# name, status, os, scope, group, labels
# fmt: off
_RUNNER_ROWS = [
    ("build-linux-01", "active", "Linux", "org", "Build pool", ["self-hosted", "linux", "x64", "docker"]),
    ("build-linux-02", "idle", "Linux", "org", "Build pool", ["self-hosted", "linux", "x64", "docker"]),
    ("build-linux-arm-01", "offline", "Linux", "org", "Build pool", ["self-hosted", "linux", "arm64"]),
    ("deploy-prod-01", "idle", "Linux", "org", "Deploy pool", ["self-hosted", "linux", "production", "restricted-network-access"]),
    ("mac-mini-ios-01", "active", "macOS", "org", "Mobile pool", ["self-hosted", "macos", "arm64", "xcode"]),
    ("windows-signing-01", "idle", "Windows", "org", "Mobile pool", ["self-hosted", "windows", "x64", "code-signing"]),
    ("homelab-pi", "idle", "Linux", "home-automation", "Default", ["self-hosted", "linux", "arm64", "raspberry-pi"]),
    ("sam-desktop-gpu", "offline", "Windows", "cli-toolkit", "Default", ["self-hosted", "windows", "x64", "gpu"]),
]
# fmt: on

MOCK_RUNNERS = [
    Runner(
        id=201 + index,
        name=name,
        status=status,
        os=os,
        scope=scope,
        group=group,
        labels=labels,
    )
    for index, (name, status, os, scope, group, labels) in enumerate(_RUNNER_ROWS)
]


class MockGitHubClient(GitHubClient):
    """Stands in for GitHubClient. Makes no network calls."""

    async def fetch_repo_runs(
        self, repo_name: str, per_page: int = 50
    ) -> List[WorkflowRun]:
        now = datetime.now(timezone.utc)
        repo_index = list(MOCK_RUNS).index(repo_name)
        runs = []

        for run_index, row in enumerate(MOCK_RUNS[repo_name]):
            (
                file,
                name,
                branch,
                (status, conclusion),
                minutes_ago,
                actor,
                event,
                title,
            ) = row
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
                "display_title": title,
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
