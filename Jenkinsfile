pipeline {
  agent any
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Show Files') {
      steps {
        sh 'ls -la'
      }
    }
    stage('Show App') {
      steps {
        sh 'cat app.js'
      }
    }
  }
}
