# Effects - what to open before a change

| Changing | Open |
|---|---|
| A field shown on a card | [summary](../objects/data/workflow-summary.md), [run](../objects/data/workflow-run.md) |
| A status, its colour or icon | [status](../objects/data/status.md) |
| Repos, org, token, retention | [settings](../objects/runtime/settings.md) |
| Polling or caching | [browser cache](../objects/runtime/browser-cache.md), [refresh](../processes/refresh-dashboard.md) |
| Runners | [Runner](../objects/data/runner.md), [dashboard UI](../objects/runtime/dashboard-ui.md) |
| Theme or colours | [dashboard UI](../objects/runtime/dashboard-ui.md), `../../.interface-design/system.md` |
| Filtering, search, layout | [dashboard UI](../objects/runtime/dashboard-ui.md) |
| Error handling or speed | [refresh](../processes/refresh-dashboard.md), [findings](../findings.md) |
| Ports or hosting | [refresh](../processes/refresh-dashboard.md) steps 2 and 3 |
| Mock data | [settings](../objects/runtime/settings.md), `../../backend/app/mock_client.py`; mirror new run fields there |

Consumers outside this repo: not yet asked of the owner.
