# Pranav Joshi â€” Portfolio

Personal portfolio website: a static site (HTML, CSS, vanilla JS) hosted on AWS.

**Live:** https://pranavajoshi.in

**Architecture (target):** S3 (private bucket) â†’ CloudFront (HTTPS + CDN) Â· visitor counter on API Gateway â†’ Lambda â†’ DynamoDB Â· deployed by GitHub Actions.

## Project structure

```
site/
â”œâ”€â”€ index.html   # page layout
â”œâ”€â”€ styles.css   # design + dark/light theme
â”œâ”€â”€ main.js      # renders content from data.js
â””â”€â”€ data.js      # â† ALL CONTENT LIVES HERE
```

## Updating content

Edit `site/data.js` only:

- **New skill:** add a string to the right `skills[].items` array
- **New job:** add an object at the top of `experience`
- **New project:** add an object to `projects`
- **New certification:** add to `certifications`
- **Resume button:** copy your PDF to `site/assets/` and set `links.resume` to `"assets/<file>.pdf"`

Bullet points starting with `TODO` are hidden on the live site; replace them with real achievements.

## Run locally

Open the `site` folder in VS Code â†’ right-click `index.html` â†’ **Open with Live Server**.
(Or just double-click `site/index.html`; it works without a server.)

## Infrastructure

`infra/portfolio-stack.yaml` (CloudFormation) creates:

- **S3 bucket**: private, encrypted, public access fully blocked
- **CloudFront distribution**: HTTPS only, HTTP/2 + HTTP/3, compression, AWS managed security headers
- **Origin Access Control**: only this distribution can read the bucket
- **GitHub OIDC provider + IAM role**: GitHub Actions deploys with short-lived tokens, no stored AWS keys. The role can only write to this bucket and invalidate this distribution, and only from the `main` branch of this repo.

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

Required GitHub repo **variables** (Settings â†’ Secrets and variables â†’ Actions â†’ Variables):

| Variable | Value (from the stack outputs) |
|---|---|
| `AWS_ROLE_ARN` | `GitHubDeployRoleArn` |
| `S3_BUCKET` | `BucketName` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `DistributionId` |
