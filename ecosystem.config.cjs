module.exports = {
  apps: [
    {
      name: "hello-world",
      cwd: "./server",
      script: "index.js",
      env: {
        NODE_ENV: "production",
        PORT: 4000,
      },
    },
  ],
};
