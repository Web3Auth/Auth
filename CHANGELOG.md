# @web3auth/auth

## 12.1.1

### Patch Changes

- d5a529d: Bump vite-plus from ^1.6.0 to 1.8.0 and align the Vite alias (`vp migrate` + `vp install`), so `vp` commands resolve again. Also bumps the vitest family to 5.1.1, the versions vite-plus 1.8.0 peers expect.

## 12.1.0

### Minor Changes

- fbe73ff: Remove the Email Passwordless `flow_type` login option.

### Patch Changes

- 0b5755f: Vue example: select the client ID per network and per server environment. The `production` and `staging` build envs use the production server client ID. The `development` and `testing` build envs use the development server client ID.

## 12.0.0

### Major Changes

- 3414598: Require Node.js 24.22 or later and npm 12. Development and CI run on Node 26. Build with Vite+ into the existing `dist/lib.esm` and `dist/lib.cjs` paths for every subpath export, targeting ES2022 so `Object.hasOwn` stays native. Type declarations move from `dist/lib.cjs/types/` to sit next to the CommonJS files, for example `dist/lib.cjs/index.d.ts`; the `exports` map points at the new paths. Drop the `@babel/runtime` peer dependency. Depend on `@toruslabs/customauth` 23, `@toruslabs/ffjavascript` 7, `@toruslabs/constants` 17, `@toruslabs/metadata-helpers` 9, `@toruslabs/session-manager` 6, and `@toruslabs/secure-pub-sub` 5. `getHashQueryParams` now returns only the known redirect keys. In iframe mode, a redirect resumes login only when `loginParams` is valid JSON that names an auth connection.
