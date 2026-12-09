// Branch naming convention. See CONTRIBUTING.md, "2. Branch".
//
//   <type>/<description>                 e.g. content/fushimi-inari
//   <type>/<issue>-<description>         e.g. feature/42-planner-inputs
//
// Rules: lowercase letters, digits and hyphens only; description 3–50 characters;
// no leading, trailing or double hyphens.

export const TYPES = ["feature", "fix", "hotfix", "content", "chore", "docs", "refactor", "test"];

// Branches created by tools, exempt from the description rules.
export const AUTOMATION_PREFIXES = ["claude/", "dependabot/", "renovate/"];

// Long-lived branches.
export const PROTECTED = ["master", "main"];

const DESCRIPTION = /^(\d+-)?[a-z0-9]+(-[a-z0-9]+)*$/;

export function checkBranchName(name) {
  if (PROTECTED.includes(name)) {
    return { ok: true, kind: "protected" };
  }
  if (AUTOMATION_PREFIXES.some((prefix) => name.startsWith(prefix))) {
    return { ok: true, kind: "automation" };
  }
  const slash = name.indexOf("/");
  if (slash === -1) {
    return { ok: false, reason: `missing a type prefix: use <type>/<description>` };
  }
  const type = name.slice(0, slash);
  const description = name.slice(slash + 1);
  if (!TYPES.includes(type)) {
    return { ok: false, reason: `unknown type "${type}": use one of ${TYPES.join(", ")}` };
  }
  if (description.includes("/")) {
    return { ok: false, reason: "only one slash is allowed, after the type" };
  }
  if (description.length < 3 || description.length > 50) {
    return { ok: false, reason: "the description must be 3–50 characters" };
  }
  if (!DESCRIPTION.test(description)) {
    return {
      ok: false,
      reason:
        "use lowercase letters, digits and single hyphens, optionally starting with an issue number (42-planner-inputs)",
    };
  }
  return { ok: true, kind: type };
}
