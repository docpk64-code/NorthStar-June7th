#!/usr/bin/env bash
# Deploy the NorthStar Smile Preview photo service to Google Cloud Run.
# Run in Google Cloud Shell from this folder:  bash deploy.sh
# Prerequisite: the Google Cloud HIPAA BAA is accepted for this account/project.
set -euo pipefail

REGION="${REGION:-us-east4}"            # Northern Virginia
SERVICE="northstar-smile-api"
SECRET="openai-api-key"
SA_NAME="smile-api-runtime"

PROJECT="$(gcloud config get-value project 2>/dev/null)"
if [[ -z "$PROJECT" ]]; then echo "Select a project first: gcloud config set project YOUR_PROJECT_ID"; exit 1; fi
echo "Project: $PROJECT   Region: $REGION"

gcloud services enable run.googleapis.com cloudbuild.googleapis.com secretmanager.googleapis.com artifactregistry.googleapis.com

SA="${SA_NAME}@${PROJECT}.iam.gserviceaccount.com"
gcloud iam service-accounts describe "$SA" >/dev/null 2>&1 || \
  gcloud iam service-accounts create "$SA_NAME" --display-name "NorthStar Smile API runtime"

if ! gcloud secrets describe "$SECRET" >/dev/null 2>&1; then
  echo
  echo "Paste the OpenAI API key for the BAA-covered OpenAI organization, then press Enter."
  echo "(Input is hidden. It goes straight into Google Secret Manager.)"
  read -rs KEY; echo
  printf '%s' "$KEY" | gcloud secrets create "$SECRET" --replication-policy=automatic --data-file=-
  unset KEY
else
  echo "Secret '$SECRET' already exists. To replace the key later: gcloud secrets versions add $SECRET --data-file=-"
fi
gcloud secrets add-iam-policy-binding "$SECRET" --member="serviceAccount:$SA" --role="roles/secretmanager.secretAccessor" >/dev/null

# Starts in TEST mode: only the fictional sample image can be processed.
gcloud run deploy "$SERVICE" \
  --source . \
  --region "$REGION" \
  --service-account "$SA" \
  --allow-unauthenticated \
  --set-secrets "OPENAI_API_KEY=${SECRET}:latest" \
  --set-env-vars "SMILE_AI_ENABLED=false,SMILE_AI_PRIVACY_READY=false,SMILE_AI_TEST_ENABLED=true,SMILE_DAILY_CAP=150" \
  --timeout 180 --concurrency 10 --max-instances 2 --min-instances 0 \
  --memory 512Mi --cpu 1

URL="$(gcloud run services describe "$SERVICE" --region "$REGION" --format='value(status.url)')"
echo
echo "Deployed: $URL"
echo "Send this URL to Claude (it is not a secret)."
