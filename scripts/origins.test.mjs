import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { editUrl, productRepo, productVersion, productImage, productImageDigest } from '../lib/site.ts';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

// Releases v0.3.0 to v0.18.0 were published before the transfer: their images
// stay at the original path, signed by the original workflow identity. From
// v0.19.0, releases publish under the organization.
const historicalImage = 'ghcr.io/ncecere/open-model-gateway';
const currentImage = 'ghcr.io/bitop-dev/open-model-gateway';
const identity = (owner, version) =>
  `https://github.com/${owner}/open-model-gateway/.github/workflows/image.yml@refs/tags/${version}`;
const digest = 'sha256:01ced072cf808d902ab7c43035a62fe5a5d0bccfbaa3b5026889e2ea34348f19';

// Each release page's image reference, from the GitHub release's
// open-model-gateway-vX.Y.Z.digest.txt asset. v0.14.0 was tagged but never
// published, so its page names no image. Pages not listed name none.
const releaseImages = {
  'v0.3.0': `${historicalImage}:v0.3.0`,
  'v0.6.1': `${historicalImage}:v0.6.1@sha256:4125f40b679fdb0ca846a863c131d53459c665b2ab1c41b270af1bcdfa9a9dbe`,
  'v0.7.0': `${historicalImage}:v0.7.0@sha256:341d104ccb90e5fcda58856240b3b38413bfb0299dfcca532b67302592b200d3`,
  'v0.7.1': `${historicalImage}:v0.7.1@sha256:8e3fba7871fcb6f6e25dcb7bcb209a18731eb2b3cd7f65c27be7668d9ff831a3`,
  'v0.7.2': `${historicalImage}:v0.7.2@sha256:1acdb4bedda74baf5c196913f0823c72ff44a1abfdb04666d94843731e3e0376`,
  'v0.8.0': `${historicalImage}:v0.8.0@sha256:cd42d60638552c6f39a566732f74775d0a3df032ba9c14a058011ecf5296ebda`,
  'v0.9.0': `${historicalImage}:v0.9.0@sha256:fb4ac91bae8aeeed8da5f1203d610c03c0202b60fe236db69e2470a2d816fb39`,
  'v0.9.1': `${historicalImage}:v0.9.1@sha256:da03b565093fded73b6ddbc636d56b60811b4c5dcbfc4956ce62bf4efe0cb819`,
  'v0.9.2': `${historicalImage}:v0.9.2@sha256:c4bb844addeebeadfe3e71c9f756c22e55eccf1d9474958995436e64a43f4b44`,
  'v0.9.3': `${historicalImage}:v0.9.3@sha256:b345e16645b0dd145bb3c9562d13d1c09b9e782fbf7874fad4af088482256d45`,
  'v0.10.0': `${historicalImage}:v0.10.0@sha256:77a37910d5af8ef26cdacec1f7dac026ba2aee32d9de8fd8ab30c039adbcdbe6`,
  'v0.10.1': `${historicalImage}:v0.10.1@sha256:06cafd681326e733ff036724718822cf834d1b582aaf81434948d2d7eb4a2c9a`,
  'v0.11.0': `${historicalImage}:v0.11.0@sha256:28fdd055ed3b8dd5a130873367050e2540e7c2cfe392efa9ec50da9f0b0c8c37`,
  'v0.12.0': `${historicalImage}:v0.12.0@sha256:236dafcdf5cb6d182756f3deae552622f8731ad4946669e888e2dbe712128a8b`,
  'v0.13.0': `${historicalImage}:v0.13.0@sha256:efc4fdeb8ef905ba3f24f298833cc673d193e460d81d99c33e2feeca1ea895dd`,
  'v0.14.1': `${historicalImage}:v0.14.1@sha256:8355f7f4a8960944ec9e0d744b2ad4c510c5e4138e385c0e2080999033288e8d`,
  'v0.15.0': `${historicalImage}:v0.15.0@sha256:67402bdc78c18879e09972d5eb7f0e2f74c2b8a521a6c8f15d99cd38675ad368`,
  'v0.15.1': `${historicalImage}:v0.15.1@sha256:e27050b827fb10b5d409518c8adddb582e626952cf4122e7f893c2d312e9bed0`,
  'v0.16.0': `${historicalImage}:v0.16.0@sha256:b25df46b936db4437ee2d4c403b084510d7a19ec73cbe2325a48c0575e84284d`,
  'v0.17.0': `${historicalImage}:v0.17.0@sha256:fcf4d57aa9c4a235457a1841c658fd367411f5c05192c56d6d4728570f1a9f24`,
  'v0.18.0': `${historicalImage}:v0.18.0@sha256:48c8fffbe551afd55ade33e4f0fc9df6a45c20631f4bfbf38629ad9d737a344f`,
  'v0.19.0': `${currentImage}:v0.19.0@sha256:7c41e5b45cc8a5cae95fbbc6e4b989afc932e720d264e95a22f2fd10849781ad`,
  'v0.20.0': `${currentImage}:v0.20.0@sha256:1bb047a4404161b578232a3857623edb69510ab25e51926e0b041bfb12fc0c19`,
  'v0.21.0': `${currentImage}:v0.21.0@sha256:8928c110ebf0e7144c28b3717c069a7469672aa0c21c22a32d281e243f18ecac`,
  'v0.22.0': `${currentImage}:v0.22.0@${digest}`,
};

test('navigation and edit links use the transferred repositories', () => {
  assert.equal(productRepo, 'https://github.com/bitop-dev/open-model-gateway');
  assert.equal(editUrl('content/docs/self-hosting/container.mdx'),
    'https://github.com/bitop-dev/omg-docs/blob/main/content/docs/self-hosting/container.mdx');
});

test('docs publishing and image metadata use the organization package', () => {
  const workflow = read('.github/workflows/publish.yaml');
  const tags = [...workflow.matchAll(/^\s+(ghcr\.io\/[^\r\n]+)$/gm)].map((match) => match[1]);
  assert.deepEqual(tags, [
    'ghcr.io/bitop-dev/omg-docs:${{ github.sha }}',
    'ghcr.io/bitop-dev/omg-docs:latest',
  ]);
  assert.match(read('Dockerfile'), /org\.opencontainers\.image\.source="https:\/\/github\.com\/bitop-dev\/omg-docs"/);
  assert.match(read('README.md'), /ghcr\.io\/bitop-dev\/omg-docs:<full commit sha>/);
  assert.match(read('README.md'), /ghcr\.io\/bitop-dev\/omg-docs:latest/);
});

test('the described release is v0.22.0 under bitop-dev, with its verified digest', () => {
  assert.equal(productVersion, 'v0.22.0');
  assert.equal(productImage, currentImage);
  assert.equal(productImageDigest, digest);
  const page = read('content/docs/self-hosting/container.mdx');
  // The current release verifies against the organization's identity ...
  assert.ok(page.includes(`cosign verify ${currentImage}@${digest} \\\n  --certificate-identity ${identity('bitop-dev', 'v0.22.0')} \\`));
  // ... and a pre-transfer release against its original path and identity.
  assert.ok(page.includes(`cosign verify ${releaseImages['v0.18.0'].replace(':v0.18.0', '')} \\\n  --certificate-identity ${identity('ncecere', 'v0.18.0')} \\`));
  assert.equal(page.split('--certificate-oidc-issuer https://token.actions.githubusercontent.com').length - 1, 2);
  // Pull, migrate, provision-user and Compose all use the same released bytes.
  assert.equal(page.split(`${currentImage}:v0.22.0@${digest}`).length - 1, 4);
  assert.ok(!page.includes(`${historicalImage}:v0.19`) && !page.includes(`${historicalImage}:v0.2`),
    'a post-transfer release named under the old path');
  assert.ok(!/ghcr\.io\/bitop-dev\/open-model-gateway:v0\.(?:[3-9]|1[0-8])\./.test(page),
    'a pre-transfer release named under the new path');
});

test('release pages keep their complete, verified image references', () => {
  for (const name of readdirSync(new URL('content/docs/releases/', root))) {
    if (!/^v[\d-]+\.mdx$/.test(name)) continue;
    const page = read(`content/docs/releases/${name}`);
    const version = name.replace('.mdx', '').replaceAll('-', '.');
    const expected = Object.hasOwn(releaseImages, version) ? [releaseImages[version]] : [];
    // Tagged references must be exactly the release's own image; a bare registry
    // path (naming where releases live) is allowed in prose.
    const tagged = [...page.matchAll(/ghcr\.io\/[^\s`]+/g)].map((match) => match[0]).filter((ref) => ref.includes(':'));
    assert.deepEqual(tagged, expected, name);
  }
});

test('source links move while the exact historical signing identity stays', () => {
  function check(path) {
    for (const match of read(path).matchAll(/(?:https:\/\/)?github\.com\/ncecere\/[^\s`'"<>\)]+/g)) {
      assert.match(match[0], /^https:\/\/github\.com\/ncecere\/open-model-gateway\/\.github\/workflows\/image\.yml@refs\/tags\/v(?:X\.Y\.Z|0\.(?:[3-9]|1[0-8])\.\d+)$/,
        `${path}: old repository link (only a pre-transfer release's signing identity may name ncecere)`);
    }
  }
  function walk(path) {
    for (const entry of readdirSync(new URL(`${path}/`, root), { withFileTypes: true })) {
      const child = join(path, entry.name);
      if (entry.isDirectory()) walk(child);
      else if (/\.(mdx?|tsx?|css)$/.test(entry.name)) check(child);
    }
  }
  for (const path of ['content', 'lib', 'app', 'components']) walk(path);
  check('README.md');
  check('Dockerfile');
});
