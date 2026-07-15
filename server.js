// ─────────────────────────────────────────────────────────────
// Passenger entry point for Hostinger Node.js app hosting.
// Boots the Next.js standalone server produced by `next build`.
//
// After `next build` (output: 'standalone'), the server lives at
// .next/standalone/server.js. The `postbuild` script copies
// .next/static and public into the standalone folder so assets serve.
//
// Passenger sets PORT; default to 3000 for local `npm start`.
// ─────────────────────────────────────────────────────────────
process.env.PORT = process.env.PORT || "3000";
process.env.HOSTNAME = process.env.HOSTNAME || "0.0.0.0";

require("./.next/standalone/server.js");
