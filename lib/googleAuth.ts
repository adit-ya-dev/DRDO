// lib/googleAuth.ts
import { GoogleAuth } from "google-auth-library";
import fs from "fs-extra";

const SCOPES = ["https://www.googleapis.com/auth/cloud-platform"];

export async function getGoogleAccessToken(): Promise<string> {
  const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  let auth: GoogleAuth;

  if (keyPath && (await fs.pathExists(keyPath))) {
    const credentials = await fs.readJSON(keyPath);
    auth = new GoogleAuth({ credentials, scopes: SCOPES });
  } else {
    // Use ADC if running on GCP (or GOOGLE_APPLICATION_CREDENTIALS is set)
    auth = new GoogleAuth({ scopes: SCOPES });
  }

  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  if (!tokenResponse || !tokenResponse.token) throw new Error("Failed to obtain Google access token");
  return tokenResponse.token;
}
