const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { after, test } = require("node:test");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const CLI_PATH = path.join(PROJECT_ROOT, "bin", "cli.js");
const TEMP_HOMES = [];

const createHome = async () => {
  const home = await fs.mkdtemp(path.join(os.tmpdir(), "ui-ux-installer-test-"));
  TEMP_HOMES.push(home);
  return home;
};

const runInstaller = (home, ...args) =>
  spawnSync(process.execPath, [CLI_PATH, "install", ...args], {
    encoding: "utf8",
    env: {
      ...process.env,
      HOME: home,
      USERPROFILE: home,
    },
  });

after(async () => {
  await Promise.all(
    TEMP_HOMES.map((home) => fs.rm(home, { recursive: true, force: true })),
  );
});

test("installs the skill and all agent files under the isolated user home", async () => {
  const home = await createHome();
  const result = runInstaller(home);
  const claudeHome = path.join(home, ".claude");
  const skillFile = path.join(
    claudeHome,
    "skills",
    "ui-ux-product-engineer",
    "SKILL.md",
  );
  const agentsDirectory = path.join(claudeHome, "agents");

  assert.equal(result.status, 0, result.stderr);
  await fs.access(skillFile);

  const agentFiles = await fs.readdir(agentsDirectory);
  assert.deepEqual(agentFiles.sort(), [
    "uxpe-design-system-specialist.md",
    "uxpe-frontend-refactor.md",
    "uxpe-ui-auditor.md",
    "uxpe-ux-reviewer.md",
    "uxpe-visual-qa.md",
  ]);
  assert.match(result.stdout, /Installed 5 agents/);
});

test("refuses existing targets without force and leaves them unchanged", async () => {
  const home = await createHome();
  const claudeHome = path.join(home, ".claude");
  const skillDirectory = path.join(
    claudeHome,
    "skills",
    "ui-ux-product-engineer",
  );
  const existingSkillFile = path.join(skillDirectory, "SKILL.md");
  const agentsDirectory = path.join(claudeHome, "agents");
  const existingAgentFile = path.join(agentsDirectory, "uxpe-ui-auditor.md");

  await fs.mkdir(skillDirectory, { recursive: true });
  await fs.mkdir(agentsDirectory, { recursive: true });
  await fs.writeFile(existingSkillFile, "local skill");
  await fs.writeFile(existingAgentFile, "local agent");

  const result = runInstaller(home);

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Installation stopped/);
  assert.equal(await fs.readFile(existingSkillFile, "utf8"), "local skill");
  assert.equal(await fs.readFile(existingAgentFile, "utf8"), "local agent");
  assert.deepEqual(await fs.readdir(agentsDirectory), ["uxpe-ui-auditor.md"]);
});

test("force overwrites matching files while preserving unrelated agents", async () => {
  const home = await createHome();
  const claudeHome = path.join(home, ".claude");
  const skillDirectory = path.join(
    claudeHome,
    "skills",
    "ui-ux-product-engineer",
  );
  const agentsDirectory = path.join(claudeHome, "agents");

  await fs.mkdir(skillDirectory, { recursive: true });
  await fs.mkdir(agentsDirectory, { recursive: true });
  await fs.writeFile(path.join(skillDirectory, "obsolete.md"), "old file");
  await fs.writeFile(path.join(agentsDirectory, "uxpe-ui-auditor.md"), "old agent");
  await fs.writeFile(path.join(agentsDirectory, "custom-agent.md"), "keep me");

  const result = runInstaller(home, "--force");

  assert.equal(result.status, 0, result.stderr);
  assert.equal(
    await fs.readFile(path.join(agentsDirectory, "custom-agent.md"), "utf8"),
    "keep me",
  );
  assert.notEqual(
    await fs.readFile(path.join(agentsDirectory, "uxpe-ui-auditor.md"), "utf8"),
    "old agent",
  );
  await assert.rejects(fs.access(path.join(skillDirectory, "obsolete.md")));
  await fs.access(path.join(skillDirectory, "SKILL.md"));
});

test("skill and agent names match their files", async () => {
  const skillRoot = path.join(PROJECT_ROOT, "skill", "ui-ux-product-engineer");
  const skill = await fs.readFile(path.join(skillRoot, "SKILL.md"), "utf8");
  assert.match(skill, /^name: ui-ux-product-engineer\r?$/m);

  for (const file of await fs.readdir(path.join(PROJECT_ROOT, "agents"))) {
    const agent = await fs.readFile(path.join(PROJECT_ROOT, "agents", file), "utf8");
    const name = path.basename(file, ".md");
    assert.ok(name.startsWith("uxpe-"), file);
    assert.match(agent, new RegExp(`^name: ${name}\\r?$`, "m"));
    assert.ok(skill.includes(`\`${name}\``), `${name} is not listed in SKILL.md`);
  }
});
