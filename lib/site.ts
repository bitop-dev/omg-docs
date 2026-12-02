/*
 * The site's addresses, repositories and the release it describes, in one
 * place so they are easy to change. Everything else imports from here.
 */

/** The published docs. Used for absolute URLs (Open Graph, metadata). */
export const siteUrl = 'https://docs.omg.bitop.dev';

/** The product's own website. */
export const productSite = 'https://omg.bitop.dev';

/** The docs' own repository: "Edit on GitHub" links point here. */
export const gitConfig = {
  user: 'bitop-dev',
  repo: 'omg-docs',
  branch: 'main',
};

/** The product's repository. */
export const productRepo = 'https://github.com/bitop-dev/open-model-gateway';

/** The Open Model Gateway release these docs describe. */
export const productVersion = 'v0.22.0';

/** The date that release was published (YYYY-MM-DD). */
export const productReleaseDate = '2026-12-01';

/**
 * That release's container image (the multi-arch index) and digest, verified
 * against the GitHub release's digest asset. Deploy as
 * `<productImage>:<productVersion>@<productImageDigest>`. Releases from v0.19.0
 * publish under bitop-dev; v0.3.0 to v0.18.0 stay at ghcr.io/ncecere with their
 * original signing identity.
 */
export const productImage = 'ghcr.io/bitop-dev/open-model-gateway';
export const productImageDigest =
  'sha256:01ced072cf808d902ab7c43035a62fe5a5d0bccfbaa3b5026889e2ea34348f19';

/** Whether that release is still unreleased (the docs then describe current `main`). */
export const productUnreleased = false;

export const appName = 'Open Model Gateway docs';
export const docsRoute = '/docs';

export const docsRepoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

export function editUrl(path: string): string {
  return `${docsRepoUrl}/blob/${gitConfig.branch}/${path}`;
}
