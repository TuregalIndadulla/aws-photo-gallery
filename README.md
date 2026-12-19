# AWS Photo Gallery — Week 1

A responsive static photo gallery hosted on **Amazon S3**, built using HTML, CSS and JavaScript. The gallery loads photo details from `photos.json` and displays eight scenic images.

## 🌐 Live Website

**[View AWS Photo Gallery](http://aws-photo-gallery-indadulla-2026.s3-website-us-east-1.amazonaws.com/)**

## 📂 GitHub Repository

[View Source Code on GitHub](https://github.com/TuregalIndadulla/aws-photo-gallery)

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Amazon S3
- AWS CLI
- Git and GitHub

## ✨ Features

- Responsive photo gallery layout
- Eight locally stored scenic images
- Gallery content loaded dynamically from `photos.json`
- Image lightbox for viewing photos
- Hosted using Amazon S3 Static Website Hosting

## 📁 Project Structure

- `index.html` — page structure
- `style.css` — responsive layout and styling
- `script.js` — loads JSON data and controls the image lightbox
- `photos.json` — photo titles, descriptions and image paths
- `photos/` — eight JPEG photos

## 🚀 AWS Deployment

The project was deployed using Amazon S3 and AWS CLI.

1. Created an S3 bucket.
2. Enabled Static Website Hosting.
3. Uploaded project files using AWS CLI.
4. Configured public read access for website files.
5. Tested the live website using the S3 website endpoint.

## 🖼️ Website Screenshot

![AWS Photo Gallery Screenshot](screenshots/gallery-homepage.png)

*Screenshot of the deployed AWS Photo Gallery.*

## 💻 Run Locally

Run the project using VS Code Live Server or another local HTTP server because the page loads JSON data using `fetch()`.

## 🔐 Security Note

AWS credentials are not included in this repository. Never upload access keys, secret keys or temporary lab credentials to GitHub.

## 📌 Learning Outcome

This project helped me practice static website hosting, Amazon S3, AWS CLI, Git and GitHub as part of my AWS internship Week 1 assignment.

---

**Project:** AWS Photo Gallery  
**Track:** AWS Cloud Computing Internship — Week 1
