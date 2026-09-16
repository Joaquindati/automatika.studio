import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Self-hosting en el VPS: bundle autocontenido para `node server.js`.
  output: "standalone",
  // Evita errores por assets viejos cuando alguien tiene la pestaña abierta
  // durante un deploy. SOURCE_COMMIT lo pasa el workflow como build-arg.
  deploymentId: process.env.SOURCE_COMMIT || undefined,
  poweredByHeader: false,
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default withNextIntl(nextConfig);
