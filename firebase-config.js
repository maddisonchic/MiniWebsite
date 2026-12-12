// Online sign-in for MiniWebsite.
//
// While apiKey is empty, accounts are saved on each device only (you can sign in,
// but only on the phone or computer where you made the account).
//
// To turn on real online accounts (sign in anywhere, Google sign-in, password reset):
// 1. Go to https://console.firebase.google.com and click "Add project" (free).
// 2. In the project, click the </> (Web) icon to add a web app, then copy its config here.
// 3. Build > Authentication > Get started > Sign-in method: turn on "Email/Password" and "Google".
// 4. Authentication > Settings > Authorized domains: add  maddisonchic.github.io
//
// These values are safe to publish: Firebase web keys are meant to be public.
window.MW_FIREBASE = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  appId: '',
};
