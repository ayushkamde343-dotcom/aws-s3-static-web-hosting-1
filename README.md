# AWS S3 Static Web Hosting Demonstration Web App 🚀

This repository contains the complete static website files designed specifically for demonstrating **AWS S3 Static Web Hosting**.

---

## 📁 File Structure

```text
S3-static-web-hosting/
├── index.html        # Primary Index Document for S3 Configuration
├── error.html        # Custom Error Document (404) for S3 Configuration
├── styles.css        # Modern glassmorphism & responsive CSS styling
├── app.js            # Interactive JS (S3 cost calculator slider & CLI simulation)
├── assets/
│   ├── favicon.svg   # Custom SVG icon
│   └── hero.png      # High-res hero visual asset
└── README.md         # AWS S3 Setup & Bucket Policy Guide
```

---

## ⚡ Step-by-Step S3 Bucket Setup Guide

### 1. Create S3 Bucket
1. Open **AWS Management Console** -> **Amazon S3**.
2. Click **Create bucket**.
3. Set **Bucket name** (e.g., `my-cloudscale-demo-bucket`).
4. Select your preferred **AWS Region**.
5. Under **Object Ownership**, keep **ACLs disabled (recommended)**.

---

### 2. Disable "Block All Public Access"
1. In the bucket creation settings (or under **Permissions** tab):
2. **Uncheck** `Block all public access`.
3. Acknowledge the warning checkbox (*I understand that the current settings might result in this bucket and the objects within it becoming public*).
4. Click **Create bucket**.

---

### 3. Apply Public Read Bucket Policy
Go to your bucket -> **Permissions** tab -> **Bucket policy** -> Click **Edit** and paste the following policy (replace `YOUR-BUCKET-NAME` with your actual bucket name):

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
        }
    ]
}
```

---

### 4. Enable Static Website Hosting
1. Go to your bucket -> **Properties** tab.
2. Scroll to the bottom to **Static website hosting** and click **Edit**.
3. Select **Enable**.
4. Choose **Host a static website**.
5. Set:
   - **Index document:** `index.html`
   - **Error document:** `error.html`
6. Click **Save changes**.
7. Note down the generated **Bucket website endpoint URL** (e.g., `http://YOUR-BUCKET-NAME.s3-website-us-east-1.amazonaws.com`).

---

### 5. Deploy Files via AWS CLI

Run the following command from this directory:

```bash
aws s3 sync . s3://YOUR-BUCKET-NAME --exclude ".git/*" --delete
```

Now visit your S3 website endpoint URL in any browser!
