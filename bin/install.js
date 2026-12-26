#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");

const SKILL_NAME = "editorial-storytelling-pptx";
const PKG_ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`
Usage:
  npx github:ae-saouiqui/editorial-storytelling-pptx [options]

Options:
  --local, -l   Install into ./.agents/skills/${SKILL_NAME} (project-specific)
  --help, -h    Show this help message

Default (no flags):
  Installs globally into ~/.gemini/config/skills/${SKILL_NAME}
`);
  process.exit(0);
}

const isLocal = args.includes("--local") || args.includes("-l");
const targetDir = isLocal
  ? path.join(process.cwd(), ".agents", "skills", SKILL_NAME)
  : path.join(os.homedir(), ".gemini", "config", "skills", SKILL_NAME);

try {
  fs.mkdirSync(targetDir, { recursive: true });

  for (const item of ["SKILL.md", "references", "requirements.txt"]) {
    const src = path.join(PKG_ROOT, item);
    const dst = path.join(targetDir, item);
    if (fs.existsSync(src)) {
      fs.cpSync(src, dst, { recursive: true, force: true });
    }
  }

  console.log(`\nInstalled "${SKILL_NAME}" (${isLocal ? "project" : "global"}) to:`);
  console.log(`  ${targetDir}\n`);
  console.log("Install Python dependencies (Linux / macOS / Windows):");
  console.log(`  pip install -r "${path.join(targetDir, "requirements.txt")}"\n`);
} catch (err) {
  console.error(`\nFailed to install "${SKILL_NAME}": ${err.message}\n`);
  process.exit(1);
}
