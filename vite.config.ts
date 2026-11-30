import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

const CMS_PORT = 8765;

/**
 * Starts PHP's built-in server for the CMS (cms/) alongside `vite dev`, so /cms works
 * without a second terminal. Skipped when CMS_DEV_URL points at another server (e.g. Apache).
 * Uses `php` from PATH, falling back to XAMPP's default install; set PHP_BIN to override.
 */
function phpCmsDevServer(): Plugin {
  let php: ChildProcess | undefined;
  return {
    name: "sonex:php-cms",
    apply: "serve",
    configureServer(server) {
      if (process.env["CMS_DEV_URL"]) return;
      const xampp = "C:/xampp/php/php.exe";
      const bin = process.env["PHP_BIN"] ?? (existsSync(xampp) ? xampp : "php");
      php = spawn(bin, ["-S", `127.0.0.1:${CMS_PORT}`, "-t", "."], { stdio: "ignore" });
      php.on("error", (err) =>
        server.config.logger.error(
          `[cms] Could not start PHP (${bin}): ${err.message}. Install PHP or set PHP_BIN.`,
        ),
      );
      php.on("exit", (code) => {
        if (code)
          server.config.logger.warn(
            `[cms] PHP server exited (code ${code}). Is port ${CMS_PORT} in use?`,
          );
      });
      server.config.logger.info(`  ➜  CMS admin: http://localhost:8080/cms/admin/`);
      const stop = () => php?.kill();
      server.httpServer?.on("close", stop);
      process.once("exit", stop);
    },
  };
}

/**
 * The build mode picks the output:
 *   default (`npm run build`) - plain HTML/JS/CSS in dist/client for shared hosting (Apache + PHP CMS).
 *                      Pages are prerendered; product pages fall back to the SPA shell.
 *   vps (`npm run build:vps`) - a Node server in .output/ for a VPS (`node .output/server/index.mjs`).
 */
export default defineConfig(({ command, mode }) => {
  const target = mode === "vps" ? "node" : "static";
  return {
    server: {
      host: "::",
      port: 8080,
      proxy: {
        // The PHP CMS (cms/), started automatically by phpCmsDevServer().
        "/cms": {
          target: process.env["CMS_DEV_URL"] ?? `http://127.0.0.1:${CMS_PORT}`,
          changeOrigin: true,
        },
      },
    },
    resolve: {
      tsconfigPaths: true,
      alias: { "@": `${process.cwd()}/src` },
      dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
    },
    plugins: [
      phpCmsDevServer(),
      tailwindcss(),
      tanstackStart({
        // Use src/server.ts (SSR error wrapper) as the server entry.
        server: { entry: "server" },
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
        ...(target === "static" && {
          prerender: { enabled: true, crawlLinks: true },
          spa: { enabled: true },
        }),
      }),
      ...(command === "build" && target === "node" ? [nitro({ preset: "node-server" })] : []),
      viteReact(),
    ],
  };
});
