# Tellvira architecture

## Current stack

- Frontend: Next.js App Router, plain JavaScript, shared dashboard and server-rendered marketing/docs pages.
- Widget: standalone vanilla JavaScript bundle in `public/widget.js`; source lives under `widget/src` and mounts in Shadow DOM.
- Backend: Laravel API owns authentication, onboarding, bot configuration, knowledge ingestion, conversations, leads, billing, emails, jobs and AI/RAG/chat streaming.
- Database: MariaDB; migrations are managed by Laravel. Vector SQL is isolated in `App\Services\Ai\Retriever`.
- Ownership: records belong directly to users through `user_id`; bots and related data are constrained by owner policies and scopes. There are no tenants.
- Billing provider: Creem. Webhooks use signature verification and event idempotency.
- Plan limits: admin-managed plan and feature tables are the runtime source of truth. `config/plans.php` seeds defaults only.

## Main flows

- Widget script: `https://cdn.tellvira.com/widget.js`; it loads `/api/v1/widget/config/{bot_public_id}`, checks allowed Origin, then uses `/api/v1/chat/{bot_public_id}` and lead endpoints.
- Dashboard requests call the Laravel `/api/v1` routes through `src/lib/api.js` and endpoint modules.
- Knowledge uploads and URL imports create database records and queue ingestion jobs. Crawl, file-size, storage, source and upload limits use database entitlements.
- Chat streams SSE from Laravel. Usage and conversation limits are enforced using the owner's active database plan.
- Billing changes, cancellations, portal and invoices use the Creem integration.

## Widget and billing behavior

- Embed with `<script src="https://cdn.tellvira.com/widget.js" defer data-bot-id="YOUR_BOT_ID"></script>`.
- Working hours inform timing answers without changing widget availability. Each lead has one editable notes field. Widget config includes `launcher_icon` (launcher-only, independent of the bot logo) and `font_size` (message and input text, 13/14/16 px).
- URL and file duplicates are checked per bot before limits or ingestion. Active duplicates return 409 with the existing source ID and status. Re-adding a failed source retries the same record. URL comparison lowercases scheme and host, strips the fragment and trailing path slash, and preserves path case and query. File comparison uses SHA-256 of the original bytes, with existing originals backfilled where available.
- Chat streams incremental SSE tokens and uses `replace` to replace the full reply. Recognized refusals before output receive a safe reply with HTTP 200. Unhandled preparation errors return 503. A content filter or failure after text was sent replaces the partial response with the safe reply.
- Billing queues **Your plan changed** when the effective plan changes, including a first paid upgrade, an applied downgrade, and a return to Free after paid access ends. Scheduling a downgrade, renewing the same plan, and keeping a subscription do not trigger it. **Your cancellation is scheduled** is queued when an app, sync, or portal/webhook cancellation first schedules a future end date. It includes the current plan, access end date, and how to keep the subscription. **Payment needs attention** is queued when a billing webhook first moves the subscription into past-due status.

## Security and operations

- Scope private data by user ownership and bot relationships. Public widget requests require an allowed Origin and per-IP/bot/conversation rate limits.
- Keep API keys and AI provider secrets server-side. Do not log message or lead PII.
- Queues handle ingestion and transactional email delivery. Cache bot config and invalidate it after config changes.
- See the backend repository's `docs/api-contract.md` for current route and response contracts.
