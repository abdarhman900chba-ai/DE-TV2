import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    // Keep optimized images cached for 31 days to limit repeat transformations.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Standalone output creates symlinks, which fails on Windows without elevated rights.
  output: process.platform === 'win32' ? undefined : 'standalone',
  // Every page URL ends in a slash; Next permanently redirects the slashless form.
  trailingSlash: true,
  async redirects() {
    const moved: Record<string, string> = {
      '/': '/de/',
      '/preise': '/de/plans/',
      '/faq': '/de/faq/',
      '/blog': '/de/blog/',
      '/blog/:slug': '/de/blog/:slug/',
      '/support': '/de/contact/',
      '/ueber-uns': '/de/about/',
      '/datenschutz': '/de/datenschutz/',
      '/dmca': '/de/impressum/',
      '/impressum': '/de/impressum/',
      '/agb': '/de/agb/',
      '/anbieter-iptv': '/de/anbieter-iptv/',
      '/bewertungen': '/de/bewertungen/',
      '/einrichtung': '/de/einrichtung/',
      '/iptv-kaufen': '/de/iptv-kaufen/',
      '/kostenlos-testen': '/de/kostenlos-testen/',
      '/reseller-werden': '/de/reseller-werden/',
      '/rueckgabe': '/de/rueckgabe/',
      '/sender/:slug': '/de/sender/:slug/',
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;