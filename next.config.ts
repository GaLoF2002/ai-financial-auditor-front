import type { NextConfig } from "next";

const nextConfig: any = {
    // 1. Esto le dice a Next.js que genere HTML estático
    output: 'export',

    // 2. Esto evita errores con las imágenes en Hostinger
    images: {
        unoptimized: true,
    },

    // (Opcional) Si usas carpetas raras en la importación, esto ayuda a evitar errores de linting
    typescript: {
        ignoreBuildErrors: false,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
};

export default nextConfig;