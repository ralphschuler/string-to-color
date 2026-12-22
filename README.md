# String to Color

Give a string a stable CSS color. Useful for avatars, labels and tags. No runtime dependencies.

```ts
import { stringToColor, stringToHex } from '@ralphschuler/string-to-color';

stringToColor('hello'); // '#9f2cab'
stringToHex('hello');   // '9f2cab'
```

The version-1 mapping is UTF-8 FNV-1a, restricted to 24 bits. Input is normalized to Unicode NFC; case and whitespace remain significant. Colors can collide and do not guarantee accessible contrast. Not for identifiers, access control or cryptography.

## Install

Point the package scope to GitHub Packages in your project's `.npmrc`:

```ini
@ralphschuler:registry=https://npm.pkg.github.com
```

[Authenticate to GitHub Packages](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages), then run:

```sh
npm install @ralphschuler/string-to-color
```

GitHub's npm registry requires authentication even for public packages. Do not commit credentials to `.npmrc`.

## Development and releases

```sh
npm ci
npm test
npm pack --dry-run
```

CI runs on pull requests and pushes to `main` or `next`. Update `package.json` and the lockfile first. After verifying the change on `main`, push a matching `v<version>` tag. The publish workflow tests that tagged commit before publishing it to GitHub Packages. Nothing is published to npmjs.org.

MIT licensed.
