import './env.mjs';
import {OAuth2Client} from 'google-auth-library';

const client = new OAuth2Client();
export async function verifyGoogleCredential(credential, audience) {
 const ticket = await client.verifyIdToken({idToken:credential, audience});
 return ticket.getPayload();
}
