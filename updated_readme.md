# AWS Photo Gallery – Week 2: Secure Private Image Uploads

## 1. Project Overview

In Week 1, we developed and deployed a photo gallery website using Amazon S3 static website hosting.

In Week 2, we extended the application by implementing a secure image-upload feature. Users can select images from the website and upload them directly to a separate private S3 bucket using presigned URLs.

## 2. AWS Services Used

- **Amazon S3:** Hosts the public website and stores uploaded images privately.
- **AWS Lambda:** Generates temporary presigned upload URLs using Python.
- **Amazon API Gateway:** Provides an HTTP API endpoint for requesting upload URLs.
- **AWS IAM:** Controls Lambda's permissions to access S3.
- **Amazon CloudWatch:** Stores Lambda execution logs.

## 3. Architecture

Website → API Gateway → Lambda → Presigned URL → Private S3 Bucket.

The browser requests a presigned URL from API Gateway. Lambda generates the URL, and the browser uses it to upload the selected image directly to the private S3 bucket.

## 4. S3 Bucket Configuration

### Public website bucket

`aws-photo-gallery-indadulla-2026`

- Static website hosting enabled.
- Contains HTML, CSS, JavaScript and gallery images.
- Public access configured for website visitors.

### Private uploads bucket

`aws-photo-gallery-uploads-indadulla-2026`

- Block Public Access enabled.
- Default encryption enabled.
- CORS configured to allow PUT requests from the website origin.
- Uploaded images stored under the `uploads/` prefix.

## 5. IAM Configuration

Execution role:

`PhotoGalleryLambdaExecutionRole`

Attached policies:

- `PhotoGalleryLambdaUploadPolicy`
- `AWSLambdaBasicExecutionRole`

The custom policy allows `s3:PutObject` only on:

`arn:aws:s3:::aws-photo-gallery-uploads-indadulla-2026/uploads/*`

## 6. AWS Lambda

Function name: `PhotoGalleryUploadFunction`

Runtime: Python.

Responsibilities:

1. Receives the requested filename and content type.
2. Validates the image type.
3. Generates a unique object key using UUID.
4. Creates a presigned S3 `put_object` URL.
5. Returns the URL and object key to the frontend.

URL validity: 300 seconds.

## 7. API Gateway

API name: `PhotoGalleryUploadAPI`

API type: HTTP API.

Route: `POST /upload-url`

Integration: `PhotoGalleryUploadFunction`

CORS configured for the public website origin, allowing POST requests with the content-type header.

## 8. Frontend Implementation

The website provides:

- Image selection.
- Upload button.
- Upload progress indicator.
- Success and error messages.

The browser first requests a presigned URL from API Gateway. It then uploads the selected file directly to S3 using an HTTP PUT request.

No AWS access keys are stored in frontend JavaScript.

## 9. Testing and Verification

The following tests were completed:

- Lambda successfully generated a presigned URL.
- API Gateway returned the upload URL.
- Backend upload was tested successfully.
- Browser upload initially encountered an API Gateway CORS issue.
- API Gateway CORS configuration was corrected.
- Image upload from the deployed website succeeded.
- Uploaded image was verified inside the private S3 bucket.

## 10. Security Considerations

- Private uploads bucket has Block Public Access enabled.
- Lambda uses an IAM execution role.
- S3 permissions are restricted to the uploads prefix.
- Presigned URLs are temporary.
- AWS credentials are not exposed to the frontend.
- Website and private upload storage use separate buckets.

## 11. Project Outcome

Successfully extended the Week 1 photo gallery with a private image-upload system using Amazon S3, AWS Lambda, API Gateway and IAM.
