pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/shivasaiade09/Automated-CI-CD-Pipeline-.git'
            }
        }


        stage('Build Docker Image') {
            steps {
                sh 'docker build -t devops-website:latest .'
            }
        }


        stage('Stop Old Container') {
            steps {
                sh 'docker stop devops-website-container || true'
            }
        }


        stage('Remove Old Container') {
            steps {
                sh 'docker rm devops-website-container || true'
            }
        }


        stage('Deploy New Container') {
            steps {
                sh 'docker run -d -p 80:80 --name devops-website-container devops-website:latest'
            }
        }


        stage('Verify Deployment') {
            steps {
                sh 'docker ps'
            }
        }

    }


    post {

        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed. Check the Console Output.'
        }

    }

}
