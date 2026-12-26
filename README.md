# Automated CI/CD Pipeline using Jenkins, Docker & AWS

A complete CI/CD project that automatically builds and deploys a containerized web application whenever code is pushed to GitHub.

## Architecture

Developer
↓
GitHub
↓
GitHub Webhook
↓
Jenkins
↓
Docker Build
↓
Docker Container
↓
AWS EC2
↓
Nginx
↓
Web Application

## Technologies

- Git
- GitHub
- Jenkins
- Docker
- AWS EC2
- Nginx
- Linux
- HTML
- CSS
- JavaScript

## Project Structure

Automated-CI-CD-Pipeline/
│
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── Jenkinsfile
├── .dockerignore
└── README.md

## CI/CD Process

1. Developer pushes code to GitHub.
2. GitHub webhook sends a notification to Jenkins.
3. Jenkins checks out the latest source code.
4. Jenkins builds the Docker image.
5. Jenkins stops the previous container.
6. Jenkins removes the previous container.
7. Jenkins starts a new container.
8. Jenkins verifies the running container.
9. The updated website becomes available through the EC2 server.

## Docker

The application is packaged using Docker with Nginx as the web server.

## Jenkins

The CI/CD process is defined using a Jenkinsfile.

## Deployment

The Docker container is deployed on an AWS EC2 Ubuntu server and exposed through port 80.

## Author

Shiva Sai Ade

GitHub: shivasaiade09

LinkedIn: Shiva Sai Ade
