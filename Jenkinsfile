pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  environment {
    DEPLOY_DIR = "${env.HOME}/apps/hello-world"
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Build client') {
      steps {
        dir('client') {
          sh 'npm ci'
          sh 'npm run build'
        }
      }
    }

    stage('Install server deps') {
      steps {
        dir('server') {
          sh 'npm ci --omit=dev'
        }
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          set -eu
          mkdir -p "$DEPLOY_DIR/server" "$DEPLOY_DIR/client/dist"
          rsync -a --delete server/ "$DEPLOY_DIR/server/"
          rsync -a --delete client/dist/ "$DEPLOY_DIR/client/dist/"
          cp ecosystem.config.cjs "$DEPLOY_DIR/"
          cd "$DEPLOY_DIR"
          pm2 startOrReload ecosystem.config.cjs --update-env
          pm2 save
        '''
      }
    }
  }

  post {
    success { echo "Deployed: http://<this-host>:4000" }
    failure { echo "Build/deploy failed — see stage logs above." }
  }
}
