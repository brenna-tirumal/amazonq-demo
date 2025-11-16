# Amazon Q Documentation Website

A simple React application displaying links to Amazon Q documentation, deployed using AWS S3 and CloudFront.

## Prerequisites

- Node.js and npm
- AWS CLI configured with appropriate permissions
- AWS account with permissions for S3, CloudFront, and CloudFormation

## Local Development

```bash
npm install
npm start
```

## Deployment

1. Update the `BucketName` parameter in `cloudformation.yaml` if needed (must be globally unique)
2. Run the deployment script:

```bash
./deploy.sh
```

## Architecture

- **S3 Bucket**: Hosts static website files with public access blocked
- **CloudFront**: CDN with Origin Access Control (OAC) for secure S3 access
- **OAC**: Replaces legacy Origin Access Identity for better security

## Manual Deployment Steps

If you prefer manual deployment:

1. Build the React app: `npm run build`
2. Deploy CloudFormation: `aws cloudformation deploy --template-file cloudformation.yaml --stack-name amazonq-docs-website`
3. Upload files: `aws s3 sync build/ s3://your-bucket-name`
4. Create CloudFront invalidation: `aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"`