import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
// Static assets (`_next/*`) get their own namespace, independent of basePath.
// Both `runtz-landing` and the platform frontend live at the domain root now,
// and both are Next.js apps that default to serving chunks at `/_next/*` — an
// explicit assetPrefix here is what keeps the two from colliding. See
// secrets-helm/ingress-*.yaml for the matching Ingress rule.
const assetPrefix = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? '/_landing';

/** @type {import('next').NextConfig} */
const config = {
  agentRules: false,
  reactStrictMode: true,
  output: 'standalone',
  ...(basePath ? { basePath } : {}),
  assetPrefix,
  // Compatibility for every link already published under the old /home
  // prefix (docs, READMEs, bookmarks, search engines). Kept indefinitely —
  // cheap, and the ingress still has to route /home* here for these to fire.
  async redirects() {
    return [
      { source: '/docs/scans/cloud', destination: '/docs/scans/google-cloud', permanent: true },
      { source: '/:lang(pt-br|es)/docs/scans/cloud', destination: '/:lang/docs/scans/google-cloud', permanent: true },
      { source: '/en/docs/scans/cloud', destination: '/docs/scans/google-cloud', permanent: true },
      { source: '/docs/cloud/google-cloud', destination: '/docs/scans/google-cloud', permanent: true },
      { source: '/:lang(pt-br|es)/docs/cloud/google-cloud', destination: '/:lang/docs/scans/google-cloud', permanent: true },
      { source: '/en/docs/cloud/google-cloud', destination: '/docs/scans/google-cloud', permanent: true },
      { source: '/newletter/:path*', destination: '/newsletter/:path*', permanent: true },
      { source: '/:lang(pt-br|es)/newletter/:path*', destination: '/:lang/newsletter/:path*', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/home/:path*', destination: '/:path*', permanent: true },
    ];
  },
};

export default withMDX(config);
