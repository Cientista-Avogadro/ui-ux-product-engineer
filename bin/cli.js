#!/usr/bin/env node

const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const PACKAGE_ROOT = path.resolve(__dirname, "..");
const SKILL_SOURCE = path.join(PACKAGE_ROOT, "skill", "ui-ux-product-engineer");
const AGENTS_SOURCE = path.join(PACKAGE_ROOT, "agents");
const CLAUDE_HOME = path.join(os.homedir(), ".claude");
const SKILL_TARGET = path.join(CLAUDE_HOME, "skills", "ui-ux-product-engineer");
const AGENTS_TARGET = path.join(CLAUDE_HOME, "agents");

const printUsage = () => {
  process.stdout.write(
    "Install the UI/UX Product Engineer skill and Claude Code agents.\n\n" +
      "Usage:\n" +
      "  npx ui-ux-product-engineer install [--force]\n\n" +
      "Without --force, installation stops if the skill or any agent already exists.\n" +
      "With --force, existing files with these names are overwritten.\n",
  );
};

const getAgentFiles = async () => {
  const entries = await fs.readdir(AGENTS_SOURCE, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();
};

const findConflicts = async (agentFiles) => {
  const conflicts = [];

  try {
    await fs.access(SKILL_TARGET);
    conflicts.push(SKILL_TARGET);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }

  for (const agentFile of agentFiles) {
    const target = path.join(AGENTS_TARGET, agentFile);
    try {
      await fs.access(target);
      conflicts.push(target);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
  }

  return conflicts;
};

const install = async ({ force }) => {
  await fs.access(path.join(SKILL_SOURCE, "SKILL.md"));
  const agentFiles = await getAgentFiles();
  if (agentFiles.length === 0) {
    throw new Error(`No agent Markdown files found in ${AGENTS_SOURCE}`);
  }

  const conflicts = await findConflicts(agentFiles);
  if (conflicts.length > 0 && !force) {
    throw new Error(
      "Installation stopped because these targets already exist:\n" +
        conflicts.map((target) => `  ${target}`).join("\n") +
        "\nBack up any local changes, then rerun with --force to overwrite matching files.",
    );
  }

  await fs.mkdir(path.dirname(SKILL_TARGET), { recursive: true });
  await fs.mkdir(AGENTS_TARGET, { recursive: true });
  if (force) {
    await fs.rm(SKILL_TARGET, { recursive: true, force: true });
  }
  await fs.cp(SKILL_SOURCE, SKILL_TARGET, { recursive: true, force });

  for (const agentFile of agentFiles) {
    await fs.copyFile(
      path.join(AGENTS_SOURCE, agentFile),
      path.join(AGENTS_TARGET, agentFile),
    );
  }

  process.stdout.write(
    `Installed the skill to ${SKILL_TARGET}\n` +
      `Installed ${agentFiles.length} agents to ${AGENTS_TARGET}\n` +
      "Restart Claude Code and run /ui-ux-product-engineer in a project.\n",
  );
};

const main = async () => {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    printUsage();
    return;
  }

  const [command, ...options] = args;
  if (command !== "install" || options.some((option) => option !== "--force")) {
    throw new Error("Unknown command or option. Run with --help for usage.");
  }

  await install({ force: options.includes("--force") });
};

main().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
