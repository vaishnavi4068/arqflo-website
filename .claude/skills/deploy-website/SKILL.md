---
name: deploy-website
description: Deploy the ArqFlo marketing website (arqflo.ai) to GKE, check it, and roll it back. Use when asked to deploy, release, publish or roll back the website, or when preview-request emails stop arriving.
---

# Deploy the ArqFlo website (arqflo.ai)

The person runs the cloud commands in **Google Cloud Shell**. Give them one block at a time and wait for the output.
Do not deploy, push or send a test email without being asked.

## Where it runs

| Thing | Value |
| --- | --- |
| GCP project | `arqflo-dev` (despite the name, it serves the live site) |
| Cluster | `arqflo-cluster`, zone `us-central1-a` |
| Namespace | `default` |
| Deployment | `arqflo-website-arqflo-chart` |
| Container | `arqflo-chart` |
| Image | `us-central1-docker.pkg.dev/arqflo-dev/arqflo-repo/arqflo-website:vN` |
| Repo | https://github.com/vaishnavi4068/arqflo-website |
| Email | Google SMTP (`smtp.gmail.com`); `SMTP_USERNAME` and `SMTP_PASSWORD` (a Google App Password) come from the `website-smtp` secret |

It is not on Cloud Run or Vercel. `gcloud run deploy` would create a new, unused service.
The platform app (platform.arqflo.ai) is a different deployment with its own runbook.

## Before deploying

1. Decide the branch. Deploy from `main`: since 2026-12-27 it holds the latest site (merge commit `7fb1159`).
   The earlier deploy, `v12` on 2026-12-26, was built from `new-landing-design`. GitHub's default branch is `master`,
   which had neither the new design nor these updates on 2026-12-27, so do not deploy it unless it has been merged.
2. On the laptop, the app is in the inner folder `/Applications/arqflo-website/arqflo-website`. Run
   `npm run typecheck`, and `npm run build` with the dev server (port 3001) stopped. Commit and push: Cloud Shell
   builds what is on GitHub, not what is on the laptop.
3. Check the email code matches the server's settings:

   ```bash
   gcloud container clusters get-credentials arqflo-cluster --location us-central1-a --project arqflo-dev
   D=deployment/arqflo-website-arqflo-chart
   kubectl get -n default $D -o jsonpath='{.spec.template.spec.containers[0].image}{"\n"}'
   kubectl exec -n default $D -- sh -c 'env | cut -d= -f1 | grep -E "SMTP"'
   ```

   `app/api/request-preview/route.ts` must read a variable that appears here. Print names only, never values.
4. Save any logged preview requests, because a new pod clears the logs:

   ```bash
   kubectl logs -n default $D | grep -A9 RequestPreview
   ```

## Build

```bash
BRANCH=main     # see step 1
rm -rf ~/arqflo-website-deploy    # a throwaway clone made only for deploying
git clone -b $BRANCH https://github.com/vaishnavi4068/arqflo-website.git ~/arqflo-website-deploy
cd ~/arqflo-website-deploy && git log --oneline -1

IMG=us-central1-docker.pkg.dev/arqflo-dev/arqflo-repo/arqflo-website
gcloud artifacts docker tags list $IMG          # pick the next unused vN
TAG=vN
gcloud builds submit --tag $IMG:$TAG --project arqflo-dev .
```

If the clone asks for a GitHub login: `gh auth login`.

## Roll out

Only after the build says `SUCCESS`:

```bash
D=deployment/arqflo-website-arqflo-chart
kubectl set image -n default $D arqflo-chart=$IMG:$TAG
kubectl rollout status -n default $D --timeout=300s
```

## Check

1. https://arqflo.ai, hard-refresh: the new page shows.
2. **Sign in** opens https://platform.arqflo.ai/signin.
3. One test preview request. It emails real people (see `to:` in the route), so warn them first.
4. If it fails: `kubectl logs -n default $D | grep -A5 RequestPreview`.

## Roll back

```bash
kubectl rollout undo -n default deployment/arqflo-website-arqflo-chart
```

## Traps

- The deployment appears to be Helm-managed. A later `helm upgrade` with an old tag would undo the release, so update
  the image tag in the chart's values too (the chart's location was not found).
- Without `SMTP_USERNAME` and `SMTP_PASSWORD` the live forms show an error. Add them before deploying the SMTP code:
  `kubectl create secret generic website-smtp -n default ...`, then
  `kubectl set env -n default deployment/arqflo-website-arqflo-chart --from=secret/website-smtp`.
  A later `helm upgrade` could drop these variables. Never print the password.
- `NEXT_PUBLIC_APP_URL` is read at build time and the Dockerfile does not pass it in, so the built site uses the
  default in `app/page.tsx`.
- `public/landing.js` drives the page's elements directly. Keep `app/page.tsx` a server component.
- Privacy and Terms links in the footer were placeholders on 2026-12-26.

## History

- Branch used per release: `v12` from `new-landing-design` (commit `68c5fdb`). The next release is to be built from
  `main`.
- 2026-12-26: live image was `v11`. It called SendGrid with only a ZeptoMail token set. Commit `68c5fdb` fixes this
  and was deployed as `v12` the same day. The new page and sign-in link were confirmed live; email delivery had not
  been tested yet.
- During the `v12` rollout the site briefly returned `503` (nginx), then recovered without action. There is one
  replica, so wait for `rollout status` to finish and re-check before rolling back. If the `503` lasts more than a
  minute or two, check `kubectl get pods -n default` and roll back.
