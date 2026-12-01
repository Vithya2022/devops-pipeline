pipeline {
  agent any
  environment {
    KUBECONFIG = '/var/jenkins_home/.kube/config'
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Docker Build') {
      steps {
        sh 'docker build -t devops-pipeline:${BUILD_NUMBER} .'
      }
    }
    stage('Deploy') {
      steps {
        sh 'kubectl --insecure-skip-tls-verify apply -f k8s/deployment.yaml'
        sh 'kubectl --insecure-skip-tls-verify rollout status deployment/devops-app --timeout=60s'
      }
    }
  }
}
