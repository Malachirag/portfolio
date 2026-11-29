# Pranav Joshi — Portfolio

Personal portfolio website: a static site (HTML, CSS, vanilla JS) hosted on AWS.

**Live:** https://pranavajoshi.in

**Architecture:** S3 (private bucket) → CloudFront (HTTPS + CDN, custom domain via ACM) · DNS on Cloudflare · deployed by GitHub Actions with OIDC.

## Project structure

```
site/
├── index.html   # page layout
├── styles.css   # design + dark/light theme
├── main.js      # renders content from data.js
└── data.js      # ← ALL CONTENT LIVES HERE
```

## Updating content

Edit `site/data.js` only:

- **New skill:** add a string to the right `skills[].items` array
- **New job:** add an object at the top of `experience`
- **New project:** add an object to `projects`
- **New certification:** add to `certifications`
- **Resume button:** replace `site/assets/Pranav_Joshi_Resume.pdf` (keep the same name)

Bullet points starting with `TODO` are hidden on the live site; replace them with real achievements.

## Run locally

Open the `site` folder in VS Code → right-click `index.html` → **Open with Live Server**.
(Or just double-click `site/index.html`; it works without a server.)

## Infrastructure

`infra/portfolio-stack.yaml` (CloudFormation) creates:

- **S3 bucket**: private, encrypted, public access fully blocked
- **CloudFront distribution**: HTTPS only (TLS 1.2+), HTTP/2 + HTTP/3, compression, AWS managed security headers, custom domain `pranavajoshi.in` + `www`
- **Origin Access Control**: only this distribution can read the bucket
- **GitHub OIDC provider + IAM role**: GitHub Actions deploys with short-lived tokens, no stored AWS keys. The role can only write to this bucket and invalidate this distribution, and only from the `main` branch of this repo (pinned to its immutable owner and repo IDs).

The TLS certificate is issued by AWS Certificate Manager in `us-east-1` and validated through DNS records in Cloudflare (keep the `_…` CNAME records so it auto-renews).

Create or update the stack:

```powershell
aws cloudformation deploy --template-file infra/portfolio-stack.yaml --stack-name portfolio --capabilities CAPABILITY_NAMED_IAM --region ap-south-1
aws cloudformation describe-stacks --stack-name portfolio --region ap-south-1 --query "Stacks[0].Outputs" --output table
```

## CI/CD

`.github/workflows/deploy.yml` runs on every push to `main` that touches `site/`:

1. Logs in to AWS via OIDC
2. Syncs `site/` to S3 (HTML/CSS/JS revalidate on every request, other files cache for a day)
3. Invalidates the CloudFront cache

Required GitHub repo **variables** (Settings → Secrets and variables → Actions → Variables):

| Variable | Value (from the stack outputs) |
|---|---|
| `AWS_ROLE_ARN` | `GitHubDeployRoleArn` |
| `S3_BUCKET` | `BucketName` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `DistributionId` |
