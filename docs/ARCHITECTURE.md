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

- Widget script: `https://tellvira.com/widget.js`; it loads `/api/v1/widget/config/{bot_public_id}`, checks allowed Origin, then uses `/api/v1/chat/{bot_public_id}` and lead endpoints.
- Dashboard requests call the Laravel `/api/v1` routes through `src/lib/api.js` and endpoint modules.
- Knowledge uploads and URL imports create database records and queue ingestion jobs. Crawl, file-size, storage, source and upload limits use database entitlements.
- Chat streams SSE from Laravel. Usage and conversation limits are enforced using the owner's active database plan.
- Billing changes, cancellations, portal and invoices use the Creem integration.

## Security and operations

- Scope private data by user ownership and bot relationships. Public widget requests require an allowed Origin and per-IP/bot/conversation rate limits.
- Keep API keys and AI provider secrets server-side. Do not log message or lead PII.
- Queues handle ingestion and transactional email delivery. Cache bot config and invalidate it after config changes.
- See `docs/api-contract.md` for current route and response contracts.
