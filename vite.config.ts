import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Standard TanStack Start config for deployment on Vercel.
// (Replaces the Lovable-only @lovable.dev/vite-tanstack-config preset,
// which bundles a Cloudflare-targeted Nitro build that isn't available
// outside the Lovable platform.)
export default defineConfig({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      target: "vercel",
      server: { entry: "server" },
    }),
    viteReact(),
  ],
});
