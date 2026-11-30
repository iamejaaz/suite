const { spawnSync } = require("node:child_process")

const PNPM = "pnpm@12.10.1"
const run = (command, args) => spawnSync(command, args, { stdio: "inherit" }).status

const args = process.argv.slice(2)
if (args.includes("--version") || args.includes("-v")) {
  console.log("1.22.22")
  process.exit(0)
}
if (spawnSync("pnpm", ["--version"], { stdio: "ignore" }).status !== 0 && run("npm", ["install", "-g", PNPM]) !== 0) {
  process.exit(1)
}
const install = !args.length || args[0] === "install" || args[0].startsWith("-")
const pnpmArgs = install ? ["install", "--frozen-lockfile", "--config.confirm-modules-purge=false"] : args
process.exit(run("pnpm", pnpmArgs) ?? 1)
