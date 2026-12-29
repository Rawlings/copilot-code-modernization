<div align="center">

<img src="assets/banner.svg" alt="Copilot Code Modernization" width="100%">

### 🚀 Turn legacy code into modern code, and *prove* it still works.

**A swarm of specialist agents for GitHub Copilot that reads your whole codebase, not just the first two files.**

[![GitHub Copilot](https://img.shields.io/badge/GitHub_Copilot-App_%7C_CLI_%7C_VS_Code-8957e5?style=for-the-badge&logo=githubcopilot&logoColor=white)](#-quick-start)
[![Any language](https://img.shields.io/badge/Legacy_stack-ANY-2dd4ff?style=for-the-badge)](#-the-pipeline)
[![License](https://img.shields.io/badge/License-Apache_2.0-3fe08f?style=for-the-badge)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Early_release-ff9f1c?style=for-the-badge)](#-status)

[Quick start](#-quick-start) • [Why](#-why) • [The pipeline](#-the-pipeline) • [Under the hood](#-under-the-hood) • [Status](#-status)

</div>

---

## 🤯 Why

Ask an AI to "modernize this app" and it opens a couple of files, then starts **guessing**.

This plugin doesn't let it. Code decides what gets read, agents do the reading, and other agents check their work.

| | |
| --- | --- |
| 🧠 **Reads everything** | The codebase is split into parts and every part gets its own agent. Gaps are reported, not hidden. |
| 🔍 **Cites its sources** | Business rules come with the file and line they were mined from, then get refereed. |
| 🙋 **You stay in charge** | It writes a plan and waits for your approval before building. |
| 🧪 **Proof, not vibes** | Tests compare the old behavior with the new. |
| 🔒 **Hands off your legacy** | Old code stays in `legacy/`. New code goes to `modernized/`. |
| ⏯️ **Stop any time** | Findings live in `analysis/`, so a new session picks up where you left off. |

## ⚡ Quick start

**Copilot CLI**

```bash
copilot plugin marketplace add Rawlings/copilot-code-modernization
```

```bash
copilot plugin install code-modernization@copilot-code-modernization
```

**Copilot app:** open **Customize**, add `https://github.com/Rawlings/copilot-code-modernization.git` as a marketplace, and install **code-modernization**.

Then point it at your dinosaur 🦖

```text
/modernize my-app --source /path/to/legacy/code
```

That's it. It tells you the next step every time.

## 🗺️ The pipeline

```mermaid
flowchart LR
    A[🦖 Legacy code] --> B[🔎 Assess and map]
    B --> C[📜 Mine business rules]
    C --> D{🙋 You approve the plan}
    D --> E[⬆️ Uplift]
    D --> F[🔁 Transform]
    D --> G[🏗️ Reimagine]
    E --> H[✅ Verify]
    F --> H
    G --> H
    H --> I[✨ Modern code]
```

| Command | What you get |
| --- | --- |
| `/modernize` | 🎬 Workspace setup and your next step |
| `/modernize-preflight` | 🩺 What's missing before you start |
| `/modernize-assess` | 📊 An honest assessment |
| `/modernize-map` | 🗺️ An interactive map of the system |
| `/modernize-extract-rules` | 📜 Business rules with source lines |
| `/modernize-brief` | 📝 The modernization plan |
| `/modernize-review` | 👀 Your review of the extracted rules |
| `/modernize-uplift` | ⬆️ Same stack, newer version |
| `/modernize-transform` | 🔁 One module rewritten in a new stack |
| `/modernize-reimagine` | 🏗️ A rebuild from the rules up |
| `/modernize-verify` | ✅ Old and new behavior compared |
| `/modernize-harden` | 🛡️ Security review |
| `/modernize-status` | 📈 Where you are |

## 🔧 Under the hood

- **13 commands**, packaged as Copilot skills.
- **8 specialist agents**: analyst, rules extractor, security auditor, architecture critic, test engineer, and more.
- **6 [dynamic workflows](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/dynamic-workflows)** that fan agents out in parallel, up to hundreds on a large codebase.
- **Python scripts** that do the counting, comparing, and reporting, so the model doesn't have to.

> [!TIP]
> Dynamic workflows are in public preview. In Copilot CLI, turn them on with `/experimental on`. Where they aren't available, the commands fall back to fewer, direct subagents.

> [!IMPORTANT]
> Lots of agents means lots of Copilot credits. Rule extraction shows an estimate and asks you to approve a limit first.

**You need:** GitHub Copilot and Python 3.

## 🚧 Status

**Early release.** The scripts are covered by tests and the workflows are exercised against a stand-in for Copilot, but the plugin hasn't been run end to end inside Copilot yet. Try it on a copy, and [tell us what breaks](https://github.com/Rawlings/copilot-code-modernization/issues).

```bash
python3 -m unittest discover -s plugins/code-modernization/scripts/tests
```

## 🙏 Credits and license

Built on Anthropic's [`code-modernization`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/code-modernization) plugin, repackaged for GitHub Copilot. See [NOTICE](NOTICE) for what changed. Licensed under [Apache 2.0](LICENSE). Not affiliated with or endorsed by Anthropic or GitHub.
