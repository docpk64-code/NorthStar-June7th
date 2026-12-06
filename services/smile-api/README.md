# NorthStar Smile Preview — photo service (Google Cloud Run)

Patient smile photos go **directly from the browser to this service** and on to OpenAI's image-edit endpoint.
They never pass through Netlify. Nothing is stored: photos and results exist only in memory for the request.

Covered by: Google Cloud HIPAA BAA (accepted in the Cloud console) and the OpenAI BAA
(OpenAI org must also be provisioned with Modified Retention).

## Endpoints
- `GET  /smile-status`  → `{ enabled, consentVersion }`
- `POST /smile-generate` → patient photo + treatment + consent (only from https://northstarimplants.com)
- `POST /smile-verify`  → treatment only; always uses the public fictional sample image (test mode)

## Switches (Cloud Run environment variables)
| Variable | Meaning |
|---|---|
| `SMILE_AI_TEST_ENABLED=true` | allow the sample-image test |
| `SMILE_AI_PRIVACY_READY=true` + `SMILE_AI_ENABLED=true` | allow real patient photos |
| `SMILE_DAILY_CAP` | max generations per instance per day (default 150) |

Turn patient generation on/off without redeploying code:
```
gcloud run services update northstar-smile-api --region us-east4 \
  --update-env-vars SMILE_AI_ENABLED=true,SMILE_AI_PRIVACY_READY=true,SMILE_AI_TEST_ENABLED=false
```
Emergency off: set `SMILE_AI_ENABLED=false`.

## Limits
2 requests per IP per 3 minutes, daily cap per instance, max 2 instances, 180s request timeout.

## Deploy
In Google Cloud Shell, from this folder: `bash deploy.sh`. Tests: `npm test` (OpenAI mocked).
