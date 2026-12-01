module.exports = {
  apps: [
    {
      name: "weave-server",
      cwd: "./apps/server",
      script: "dist/main.js",
      node_args: "--env-file=../../.env.prod",
    },
    {
      name: "weave-client",
      cwd: "./apps/client",
      script: ".output/server/index.mjs",
      node_args: "--env-file=../../.env.prod",
    },
  ],
};
