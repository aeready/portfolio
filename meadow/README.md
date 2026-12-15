# Anna Ready · current portfolio

The live site at https://annaready.kr/ uses this directory. The earlier Worker and web directory at the repository root belong to the previous site. Sites source revision f210adeae9953f53c1baaba348a253dfd987020c (version 208).

From this directory, run `node restore.mjs` once to reconstruct the media in dist. The script reads the local media chunks in order and checks their combined SHA-256 digest. No external downloads are needed. Requires Node 20+ and tar. Run this on a fresh checkout, as extraction replaces the files contained in the media archive.

Run `node routes.mjs` after editing the page template or project descriptions, then `node verify.mjs`. Serve dist at the root of a local HTTP server. Publish the static dist directory with the existing Sites project ID. Running the old root build does not publish this version.
