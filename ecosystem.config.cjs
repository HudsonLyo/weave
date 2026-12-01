module.exports = {
  apps: [
    {
      name: "weave-server",
      cwd: "./apps/server",
      script: "dist/main.js",
      env: { NODE_ENV: "production" },
    },
    {
      name: "weave-client",
      cwd: "./apps/client",
      script: ".output/server/index.mjs",
      env: { NODE_ENV: "production", NITRO_PORT: "8080" },
    },
  ],
};