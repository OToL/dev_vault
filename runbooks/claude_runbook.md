---
layout: runbook.njk
title: Claude Runbook
date: 2026-10-10
---

# CLAUDE.md

- Keep it under 200 lines
- If > 100 lines, add an index at the top
- Use `/doctor prompt-audit` to automatically clean up the main CLAUDE.md as well as any other prompts
- Trust your model and specify only what is specific to your domain or workflows
- Use separate md files for non-core information, indexed/linked from other files, e.g. if you need to process crash dumps, read `prompts\crash_processing.md`
- Avoid using capitals to express constraints (e.g. `DO NOT COMMIT FILES`) because they are often ignored by the model; prefer an explicit section in your prompts e.g. `# Guardrails`

# SKILLS

- Do not use too many or overly exhaustive SKILLs because frontier models are now very capable and need fewer instructions to achieve their goal
- Try to achieve your goal using the model's capabilities first and create SKILL(s) to steer/correct it when needed
- Use `/skill-doctor` to see the cost (number of consumed tokens) and usage (hit count) of your skills  

# Session & Context

- Name your session with `/rename` so it is easy to resume
- Keep context under 60% and compact/hand off when exceeding this limit
- Regularly inspect your context usage with `/context`
- Extend session retention to several months in your user config (~/.claude/settings.json)
    ```
    {
      "cleanupPeriodDays": 180
    }
    ```
- Use a status line with key information e.g. context usage, etc.
- Configure a Pure-style status line with `/statusline`:
    - Working directory
    - Git branch
    - Model name
    - Model effort
    - Context usage
- MCPs are great but sometimes inefficient
    - Monitor their performance (request count) and tokens consumption (large answers to process)
    - When available, prefer CLIs because they are often more efficient and allow batch processing e.g. Perforce MCP vs CLI

# Basic Workflows

- Select the model suitable for your task with `/model` 
    | model  | task                                                   |
    |--------|--------------------------------------------------------|
    | Fable  | Most capable for the hardest and longest running tasks |
    | Opus   | Complex work and everyday tasks                        |
    | Sonnet | Most efficient for simple and coding tasks             |
    | Haiku  | Best for quick answers                                 |
- Select appropriate effort level with `/effort`; `medium` is usually sufficient for most tasks
- Avoid using detailed multi-step plans; trust the model and steer its behaviour via clear `Guardrails` and intermediate/final `Verifications`
- Most tasks can be completed using a simple 3-step workflow:
    - Goal: what you want
    - Guardrails: constraints e.g. do not submit by yourself
        - When possible, use hooks to implement guardrails because they are free (they cost 0 tokens) and always executed
    - Verifications: how the model can verify it has achieved the goal 
        - Verifications must be clear and unambiguous e.g. yes/no or reference image.
        - Keep heavyweight verifications (e.g. full test suites) for the final checks and lightweight ones for intermediate checks
        - Use a fresh sub-agent to verify and improve the output   
        - Human verifications shall be used only when needed (e.g. final checks) because they slow down the process
- Use sub-agents for independent (sub-)tasks but do not overthink it because frontier models usually do this by themselves
- For long running tasks, `/goal <prompt>` can be used to automatically accept and know how to stop
