/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Le linting tourne en local (`npm run lint`) — on n'en fait pas un bloqueur
  // de déploiement pour éviter qu'un warning de style fasse échouer un build
  // sur Vercel.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
