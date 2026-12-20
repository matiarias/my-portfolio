// @vitest-environment node
import { execFileSync, spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { test, expect } from "vitest";

// Git for Windows includes sh alongside mingw64, even when sh isn't on PATH.
const shell =
  process.platform === "win32"
    ? resolve(
        execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim(),
        "../../../bin/sh.exe",
      )
    : "sh";
function hook(name: string, args: string[], input = "") {
  // On POSIX, pipe through printf so hooks that exit before reading stdin
  // (for example `reference-transaction committed`) do not surface EPIPE from spawnSync.
  const result =
    process.platform === "win32"
      ? spawnSync(shell, [".husky/" + name, ...args], { input, encoding: "utf8" })
      : spawnSync(
          shell,
          [
            "-c",
            'name="$1"; input="$2"; shift 2; printf "%s" "$input" | sh ".husky/$name" "$@"',
            "sh",
            name,
            input,
            ...args,
          ],
          { encoding: "utf8" },
        );
  if (result.error) throw result.error;
  return result.status;
}
test("branch policy requires a description", () => {
  for (const name of [
    "main",
    "feat/a",
    "fix/a",
    "refactor/a",
    "chore/a",
    "docs/a",
    "test/a",
    "ci/a",
    "codex/a",
  ])
    expect(hook("branch-name", [name])).toBe(0);
  for (const name of ["feat/", "feature/foo", "dev", ""])
    expect(hook("branch-name", [name])).toBe(1);
}, 15000);
test("only new local branches are checked before a transaction", () => {
  const input = "0000 abcd refs/heads/legacy\n";
  expect(hook("reference-transaction", ["prepared"], input)).toBe(1);
  expect(hook("reference-transaction", ["committed"], input)).toBe(0);
  expect(
    hook(
      "reference-transaction",
      ["prepared"],
      "abcd 0000 refs/heads/old\n0000 abcd refs/tags/v1\nabcd dcba refs/heads/old\n0000 abcd refs/heads/feat/a\n",
    ),
  ).toBe(0);
});
test("push validates the remote name even after a deletion", () => {
  expect(
    hook(
      "pre-push",
      [],
      "(delete) 0000 refs/heads/old abcd\nrefs/heads/feat/a abcd refs/heads/invalid 0000\n",
    ),
  ).toBe(1);
});
