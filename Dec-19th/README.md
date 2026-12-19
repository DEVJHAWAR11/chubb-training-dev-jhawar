# December 19 — Help desk and access control

Start a simulated requester or dispatcher session, submit a ticket, and view the assigned queue as a dispatcher. All data is in memory. The client guard is for navigation only. See the session notes for how server authorization would work.

```sh
cd support-queue
npm install
npm start
```

## Authentication and authorization notes

The role selector simulates a session for the exercise. In an application with a
backend, the identity provider would authenticate the user and issue a token.
An HTTP interceptor can attach an access token to requests for the app's API.
The API must verify the token and enforce permissions on every ticket operation.
Angular route guards control which page opens. They cannot grant access to API data.
