/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // ✅ Non-WWW -> WWW (301) - SEO : www.taxi-antibes.fr est la version canonique
      {
        source: "/:path*",
        has: [{ type: "host", value: "taxi-antibes.fr" }],
        destination: "https://www.taxi-antibes.fr/:path*",
        permanent: true, // 301 redirect
      },
      // Redirections blog existantes
      {
        source: '/blog-0',
        destination: '/blog',
        permanent: true, // 301 redirect
      },
      {
        source: '/blog-1',
        destination: '/blog',
        permanent: true, // 301 redirect
      },
      // Redirections services pour corriger les 404
      {
        source: '/services/transferts-aeroport',
        destination: '/services/taxi-aeroport-nice',
        permanent: true, // 301 redirect
      },
      {
        source: '/services/transport-medical',
        destination: '/services/taxi-conventionne',
        permanent: true, // 301 redirect
      },
      {
        source: "/blog/taxi-antibes-numero-officiel",
        destination: "/taxi-antibes-numero",
        permanent: true, // 308 en Next.js 15
      },
      // 404 GSC : suffixes numériques / brouillon / secteur aéroport
      {
        source: "/blog/taxi-antibes-vers-cannes-2",
        destination: "/blog/taxi-antibes-vers-cannes",
        permanent: true,
      },
      {
        source: "/services/taxi-aeroport-nice-3",
        destination: "/services/taxi-aeroport-nice",
        permanent: true,
      },
      {
        source: "/blog/draft/voyage-tourisme/que-faire-antibes-guide-complet-2026",
        destination: "/blog/que-faire-antibes-guide-complet-2026",
        permanent: true,
      },
      {
        source: "/secteurs/juan-les-pins-4",
        destination: "/secteurs/juan-les-pins",
        permanent: true,
      },
      {
        source: "/secteurs/juan-les-pins-3",
        destination: "/secteurs/juan-les-pins",
        permanent: true,
      },
      {
        source: "/blog/hopitaux-centres-medicaux-nice-guide-complet-4",
        destination: "/blog/hopitaux-centres-medicaux-nice-guide-complet",
        permanent: true,
      },
      {
        source: "/secteurs/aeroport-nice",
        destination: "/services/taxi-aeroport-nice",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
