# Use Snow UI with a coding assistant

[Browse the live component index](https://snow-ui.holakirr.com/llms.txt) · [See the skill](../skills/snow-ui/SKILL.md) · [Run the free Next.js dashboard](https://github.com/holakirr/snow-ui-dashboard-starter)

## Add the skill to one project

Review the skill before installing it. From the target project, choose the assistant you use. Each command targets the project and lets you review the installation.

```sh
npx skills add holakirr/snow-ui --skill snow-ui --agent codex
npx skills add holakirr/snow-ui --skill snow-ui --agent claude-code
npx skills add holakirr/snow-ui --skill snow-ui --agent cursor
```

For manual setup, copy the [snow-ui folder](../skills/snow-ui) into `.agents/skills/` for Codex or `.claude/skills/` for Claude Code. In Cursor you can also attach the downloaded SKILL.md to the chat as context. Keep any existing local customizations.

## Choose the starting point

| What you need                               | Start here                                                                                                                                                           | Check the result                                                                        |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| A React dashboard builder with source code  | [Choose a preset](https://pro.snow-ui.holakirr.com/builder), then download Dashboard.tsx for an existing app or the Vite ZIP for a new one.                          | Run npm install and npm run build in the extracted ZIP.                                 |
| A free Next.js admin dashboard              | [Clone the App Router starter](https://pro.snow-ui.holakirr.com/react/next-dashboard) and run npm ci followed by npm run dev.                                        | Open /, /crm and /team locally.                                                         |
| A React dashboard generator for weekly data | In the [chart examples](https://pro.snow-ui.holakirr.com/react/dashboard-charts), choose Edit line in the builder. Apply `[10,20,30,40,50,60,70]` under Custom data. | Enable metrics. The weekly total should be $280. Shared links preserve the layout only. |
| An admin screen for a shadcn project        | Follow the [shadcn dashboard installation guide](https://snow-ui.holakirr.com/shadcn-admin-template/) to add the two editable files.                                 | Confirm that filtering changes the subtotal while the revenue card stays at $765.       |
| A React CRM template with a Kanban board    | Follow the [CRM Starter guide](https://snow-ui.holakirr.com/react-crm-dashboard/) and open the sample pipeline.                                                      | Move Forma to Won. The column should contain three deals worth $9,200.                  |

## Try a prompt

**Codex**

> Use $snow-ui to add the free Admin Starter to /orders. Keep our navigation. Show the subtotal for visible orders alongside weekly revenue. Verify order 1084 and the empty state at 320px.

**Claude Code**

> /snow-ui Add a CRM board with sample deals. Keep keyboard focus on the moved deal after a stage change. Move Forma to Won and check the new total.

**Cursor**

> Use the Snow UI skill and my existing package manager. Add the SaaS Starter to /team with light and dark themes. Check that changing a role updates the seat count. Keep the billing example local.

## Optional registry search

To browse editable source through an assistant, configure the [Snow UI registry](../packages/registry/README.md) in components.json. Then follow the [shadcn MCP guide](https://ui.shadcn.com/docs/mcp) for your client. The free examples run without MCP.

For a visual starting point, [choose a layout and download the React project](https://pro.snow-ui.holakirr.com/builder). Imported values are included in exported code. Use sample amounts when sharing files.
