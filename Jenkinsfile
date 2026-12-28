pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        PROD_DIR = '/opt/apps/habits-tracker'
    }

    stages {
        stage('Deploy production') {
            when {
                branch 'main'
            }

            steps {
                withCredentials([
                    string(
                        credentialsId: 'prod-habitstracker-host',
                        variable: 'PROD_HOST'
                    ),
                    string(
                        credentialsId: 'prod-habitstracker-user',
                        variable: 'PROD_USER'
                    )
                ]) {
                    sshagent(credentials: ['prod-habitstracker-ssh']) {
                        sh '''
                            ssh -o StrictHostKeyChecking=yes \
                                "$PROD_USER@$PROD_HOST" "
                                set -e
                                cd '$PROD_DIR'

                                test -f .env
                                test \\"\\$(git branch --show-current)\\" = main

                                git pull --ff-only origin main

                                docker compose \
                                    -f compose.yml \
                                    -f compose-prox.yml \
                                    config --quiet

                                docker compose \
                                    -f compose.yml \
                                    -f compose-prox.yml \
                                    up -d --build --wait --wait-timeout 120
                            "
                        '''
                    }
                }
            }
        }

        stage('Verify deployment') {
            when {
                branch 'main'
            }

            steps {
                withCredentials([
                    string(
                        credentialsId: 'prod-habitstracker-host',
                        variable: 'PROD_HOST'
                    ),
                    string(
                        credentialsId: 'prod-habitstracker-user',
                        variable: 'PROD_USER'
                    )
                ]) {
                    sshagent(credentials: ['prod-habitstracker-ssh']) {
                        sh '''
                            ssh -o StrictHostKeyChecking=yes \
                                "$PROD_USER@$PROD_HOST" "
                                cd '$PROD_DIR' &&
                                docker compose \
                                    -f compose.yml \
                                    -f compose-prox.yml \
                                    ps
                            "
                        '''
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Habits Tracker production pipeline completed.'
        }

        failure {
            echo 'Production deployment failed. Check the logs.'
        }
    }
}