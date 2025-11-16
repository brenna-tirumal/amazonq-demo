Amazon Q can now help you write, modify, and maintain code by combining the power of natural language understanding with the ability to take actions on your behalf such as directly making code changes, modifying files, and running commands.

---

<div style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 200px 0 20px 0;">

<div style="font-size: 24px; margin-bottom: 12px;"><strong>Amazon Q</strong></div>
<div style="background: rgba(128, 128, 128, 0.15); border: 1px solid rgba(128, 128, 128, 0.25); border-radius: 8px; padding: 8px; margin: 4px 0; text-align: center;">
<div style="font-size: 14px; margin-bottom: 4px;"><strong>Did you know?</strong></div>
<div>MCP is available in Amazon Q!</div>
</div>

Select code & ask me to explain, debug or optimize it, or type `/` for quick actions

</div>

---

I ran the deploy.sh script and got the following error Failed to create/update the stack. Run the following command
to fetch the list of events leading up to the failure
aws cloudformation describe-stack-events --stack-name amazonq-docs-website
fatal error: An error occurred (NoSuchBucket) when calling the ListObjectsV2 operation: The specified bucket does not exist

An error occurred (NoSuchDistribution) when calling the CreateInvalidation operation: The specified distribution does not exist.

---


The error indicates that the CloudFormation stack deployment failed, so the S3 bucket and CloudFront distribution were never created. Let me first check the CloudFormation events to see what went wrong, then fix the deployment script.

---

Check CloudFormation stack events to identify why the deployment failed

---

shell

---


The issue is with the S3 bucket policy - it has an invalid resource. Let me check the CloudFormation template to see what's wrong:

---


I found the issue! In the bucket policy, there's a typo in the condition. It should be `AWS:SourceArn` but it's written as `AWS:SourceArn` (which is correct), but the real issue is that we're trying to reference the CloudFront distribution in a circular dependency. Let me fix this and also improve the deployment script to handle errors properly:

---

Fix the circular dependency in the bucket policy by using the correct condition key

---


Actually, let me check the exact issue. The problem might be with the condition key. Let me fix it properly:

---

Fix the condition key in the bucket policy - it should be aws:SourceArn not AWS:SourceArn

---


Now let me fix the deployment script to handle errors properly and not continue if the CloudFormation deployment fails:

---

Add error handling to the deployment script to stop execution if CloudFormation deployment fails

---


Now let's clean up the failed stack and redeploy:

---

Delete the failed CloudFormation stack so we can redeploy cleanly

---

shell

---

Wait for the stack deletion to complete before redeploying

---

shell

---


Now let's run the deployment script again:

---

Run the fixed deployment script

---

```shell
./deploy.sh