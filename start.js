const { spawn } = require("child_process");

// Start backend and frontend dev servers together
const backend = spawn("npm run dev", {
  cwd: "./backend",
  stdio: "inherit",
  shell: true
});

const frontend = spawn("npm run dev", {
  cwd: "./frontend",
  stdio: "inherit",
  shell: true
});

function shutdown() {
  backend.kill();
  frontend.kill();
  process.exit();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
