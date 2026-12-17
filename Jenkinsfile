pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Verify Environment') {
            steps {
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Testing functionalities'){
            steps{
                bat 'npm test'
            }
        }

        stage('Build & Syntax Check') {
            steps {
                bat 'node -c index.js && node -c serveur.js'
            }
        }
    }
}
