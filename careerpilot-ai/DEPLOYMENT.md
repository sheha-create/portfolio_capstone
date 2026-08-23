# 🚀 CareerPilot AI — Deployment Checklist & Rollback Plan

This document outlines the standard operating procedure for deploying **CareerPilot AI** to production (Vercel / Node.js runtime) and the operational rollback plan in the event of an incident.

---

## 📋 Pre-Deployment Verification Checklist

Before triggering a production release, ensure all checks pass:

- [x] **Type Checking**: `npm run build` succeeds with zero TypeScript compilation errors.
- [x] **Automated Tests**: `npm test` runs with 100% passing test suites (>50% component coverage).
- [x] **Environment Secrets**: Server keys (`GROQ_API_KEY` or `ANTHROPIC_API_KEY`) configured in the production hosting dashboard (Vercel Project Settings > Environment Variables).
- [x] **Security Check**: Verified that no secret keys are prefixed with `NEXT_PUBLIC_` or committed to Git.
- [x] **Accessibility Audit**: WCAG 2.1 AA keyboard flow and color contrast validated.
- [x] **Mobile Responsiveness**: Verified layout rendering at 375px mobile viewport.

---

## 🌐 Production Deployment Steps (Vercel)

### Step 1: Push to Production Branch
```bash
git checkout main
git merge feature/careerpilot-ai-completion
git push origin main
```

### Step 2: Vercel Automatic Build & Health Verification
1. Vercel automatically detects the Next.js app in the repository root / `careerpilot-ai` directory.
2. Build command: `npm run build`
3. Verify deployment status in Vercel dashboard:
   - Inspect build logs for any bundle warnings.
   - Access the `/health` endpoint to verify server component and runtime response.
   - Access the `/chat` route and test a streaming career prompt.

---

## 🔄 Rollback Plan

If a critical defect, AI provider outage, or streaming regression occurs in production, follow this rapid rollback procedure:

### Option A: Instant Vercel Dashboard Rollback (< 60 seconds)
1. Log in to the [Vercel Dashboard](https://vercel.com).
2. Navigate to **CareerPilot AI** > **Deployments**.
3. Locate the previous healthy deployment (marked with green status).
4. Click the three dots `...` on the right side and select **Promote to Production**.
5. Traffic is instantaneously redirected to the previous build without rebuilding.

### Option B: Git Revert & Push (< 3 minutes)
```bash
# Revert the faulty commit on the main branch
git revert HEAD -m 1
git push origin main
```
This triggers an automatic continuous integration build that restores the stable state.

---

## 🛡️ Incident Response & AI Failover Configuration

- **Provider Outage**: If Groq LPUs experience latency or rate limits, the system automatically checks for `ANTHROPIC_API_KEY` as a seamless fallback.
- **Client Recovery**: If an ongoing stream terminates abnormally, the client UI retains all partial text, displays a non-blocking error banner, and provides a one-click "Retry" button.
