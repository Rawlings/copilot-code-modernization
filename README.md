# Remaster

Remaster modernizes a legacy application step by step in GitHub Copilot, and collects evidence that the new code behaves
like the old. It works with any language or framework.

It packages Anthropic's `code-modernization` plugin for GitHub Copilot. For what differs from the original, see
[NOTICE](NOTICE).

## How it works

Each step is a command that writes its findings to `analysis/`. The next step reads them, so you can stop at any time and
continue later in a new session. The original code in `legacy/` is never edited. New code goes to `modernized/`.

| Step | Command | Result |
| --- | --- | --- |
| Start or continue | `/modernize` | Sets up the workspace and tells you the next step |
| Check the setup | `/modernize-preflight` | What is missing before you start |
| Understand | `/modernize-assess`, `/modernize-map`, `/modernize-extract-rules` | An assessment, a map, and the business rules with their source lines |
| Plan | `/modernize-brief`, `/modernize-review` | A plan that you approve |
| Build | `/modernize-uplift`, `/modernize-transform`, or `/modernize-reimagine` | An upgrade, a rewrite, or a rebuild |
| Prove | `/modernize-verify` | Test results that compare the old and new behavior |

`/modernize-harden` reviews security, and `/modernize-status` shows progress.

## Requirements

- GitHub Copilot app, Copilot CLI, or VS Code.
- Python 3.
- For the steps that use many agents: [dynamic workflows](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/dynamic-workflows),
  a public preview in the app and the CLI. In the CLI, turn them on with `/experimental on`. Where they aren't available,
  such as in VS Code, these steps start fewer agents directly.

## Install

In the Copilot app, open **Customize**, add this repository as a marketplace, and install **code-modernization**.

In Copilot CLI, replace `OWNER/REPOSITORY` with this repository:

```bash
copilot plugin marketplace add OWNER/REPOSITORY
copilot plugin install code-modernization@remaster
```

Then open the folder for your project and start:

```text
/modernize my-app --source /path/to/legacy/code
```

## Test

```bash
python3 -m unittest discover -s plugins/code-modernization/scripts/tests
```
