module.exports = {
  apps: [
    {
      name: "website-desa",
      script: "bun",
      args: "start",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
        PORT: 3000
      }
    }
  ]
};
