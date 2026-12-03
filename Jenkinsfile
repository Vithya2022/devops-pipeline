pipeline {
  agent any
  environment {
    KUBECONFIG = '/var/jenkins_home/.kube/config'
    IMAGE = "devops-pipeline:${BUILD_NUMBER}"
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Docker Build') {
      steps {
        sh 'docker build -t $IMAGE .'
      }
    }
    stage('Load Image to Kind') {
      steps {
        sh 'docker save $IMAGE | docker exec -i desktop-control-plane ctr -n k8s.io images import -'
      }
    }
    stage('Deploy') {
      steps {
        sh 'kubectl --insecure-skip-tls-verify apply -f k8s/'
        sh 'kubectl --insecure-skip-tls-verify set image deployment/devops-app devops-app=$IMAGE'
        sh 'kubectl --insecure-skip-tls-verify rollout status deployment/devops-app --timeout=90s'
      }
    }
  }
}
