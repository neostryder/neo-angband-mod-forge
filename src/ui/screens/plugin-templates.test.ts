/**
 * The file editor's starter must survive the same export and checks as a mod.
 */

import { spawnSync } from "node:child_process";
import { mkdtempDisposableSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import * as sdk from "@rpgm-tools/neo-angband-mod-sdk";
import type { Api2ModDefinition, Api2Result, ModApi2 } from "@rpgm-tools/neo-angband-mod-sdk";
import { emitDraft } from "../../model/build.js";
import { newDraft } from "../../model/draft.js";
import { scriptApi } from "../../model/manifest-doc.js";
import { PLUGIN_STARTER_SETTING, PLUGIN_TEMPLATE_API2 } from "./files.js";

/** The template's default export, evaluated the way a module body would be. */
function definition(source: string): Api2ModDefinition {
  expect(source).toContain("export default {");
  const body = source.replace("export default {", "return {");
  return (new Function(body) as () => Api2ModDefinition)();
}

describe("the API 2 template", () => {
  it("declares API 2.4 as the floor for the hook settings record", () => {
    const plugin = definition(PLUGIN_TEMPLATE_API2);
    expect(plugin.api).toBe(">=2.4.0 <3.0.0");
    expect(sdk.apiRangeVerdict(plugin.api, "2.3.0").ok).toBe(false);
    expect(sdk.apiRangeVerdict(plugin.api, "2.4.0").ok).toBe(true);
    expect(sdk.apiRangeVerdict(plugin.api).ok).toBe(true);
    expect(scriptApi(PLUGIN_TEMPLATE_API2).range).toBe(plugin.api);
  });

  it("logs and stops when the world cannot be read, instead of throwing", async () => {
    const plugin = definition(PLUGIN_TEMPLATE_API2);
    const lines: string[] = [];
    const refused: Api2Result<never> = { ok: false, reason: "unavailable", message: "no game yet" };
    const mod = {
      meta: { log: (m: string) => lines.push(m) },
      view: { world: () => Promise.resolve(refused) },
    } as unknown as ModApi2;
    await plugin.start?.(mod);
    expect(lines).toEqual(["no world to read yet: unavailable"]);
    expect(() => plugin.stop?.()).not.toThrow();
  });

  it("logs its greeting when the world answers without a player view", async () => {
    const plugin = definition(PLUGIN_TEMPLATE_API2);
    const lines: string[] = [];
    const mod = {
      meta: { log: (m: string) => lines.push(m) },
      view: { world: () => Promise.resolve({ ok: true, value: { player: null } }) },
    } as unknown as ModApi2;
    await plugin.start?.(mod);
    expect(lines).toEqual(["hello from a hand-written plugin"]);
  });

  it.each([
    { choice: "missing", settings: {}, logCount: true },
    { choice: "enabled", settings: { "log-known-unique-kills": 1 }, logCount: true },
    { choice: "disabled", settings: { "log-known-unique-kills": 0 }, logCount: false },
  ])("uses the $choice setting for the known unique kill log", async ({ settings, logCount }) => {
    const plugin = definition(PLUGIN_TEMPLATE_API2);
    plugin.hooks?.({ id: "starter", flags: {}, settings });
    const lines: string[] = [];
    const player = { slainUniques: [{ raceIndex: 1, name: "Grip" }] };
    const mod = {
      meta: { log: (m: string) => lines.push(m) },
      view: { world: () => Promise.resolve({ ok: true, value: { player } }) },
    } as unknown as ModApi2;
    await plugin.start?.(mod);
    expect(lines).toEqual(
      logCount ? ["hello from a hand-written plugin", "Known unique kills: 1"] : ["hello from a hand-written plugin"],
    );
  });

  it.each(["content", "plugin"])("checks the exported %s starter with the published SDK", async (kind) => {
    const draft = {
      ...newDraft("starter", "1.23.0-beta.5", "2026-12-04T00:00:00.000Z"),
      author: "Mod author",
      description: "A starter draft from ModForge.",
      repository: "https://github.com/example/starter",
      ...(kind === "plugin" ? {
        extras: { "plugin.js": PLUGIN_TEMPLATE_API2 },
        manifestExtras: { settings: [PLUGIN_STARTER_SETTING] },
      } : {}),
    };
    const folder = mkdtempDisposableSync(resolve("node_modules/.modforge-scaffold-"));
    try {
      const files = emitDraft(sdk, draft);
      for (const file of files) writeFileSync(join(folder.path, file.path), file.contents);
      const manifest = sdk.validateManifest(JSON.parse(readFileSync(join(folder.path, "manifest.json"), "utf8")));
      expect(manifest.id).toBe(draft.id);

      const checker = fileURLToPath(new URL(
        "./bin/neo-angband-mod-check.mjs",
        import.meta.resolve("@rpgm-tools/neo-angband-mod-sdk/package.json"),
      ));
      const check = spawnSync(process.execPath, [checker, folder.path, "--json"], { encoding: "utf8", windowsHide: true });
      if (kind === "content") {
        expect(files.map((file) => file.path)).toEqual(["manifest.json"]);
        expect(manifest.runtime).toBe("data");
        // SDK beta.5's standards check validates schema 2 fields again as a bare schema 1 manifest.
        expect(check.status, check.error?.message ?? check.stdout + check.stderr).toBe(1);
        const report = JSON.parse(check.stdout) as sdk.ModFindingReport;
        expect(report.findings.filter((finding) => finding.severity === "block")).toEqual([
          expect.objectContaining({ rule: "checks/manifest-fields", message: expect.stringContaining('runtime must be "in-process" or "worker"') }),
        ]);
        return;
      }
      expect(check.status, check.error?.message ?? check.stdout + check.stderr).toBe(0);
      expect(manifest.settings).toEqual([PLUGIN_STARTER_SETTING]);

      const entry = join(folder.path, "plugin.js");
      const tsc = fileURLToPath(new URL("./bin/tsc", import.meta.resolve("typescript/package.json")));
      const typecheck = spawnSync(
        process.execPath,
        [tsc, "--ignoreConfig", "--allowJs", "--checkJs", "--noEmit", "--strict", "--skipLibCheck",
          "--target", "ES2022", "--module", "ESNext", "--moduleResolution", "bundler", entry],
        { encoding: "utf8", windowsHide: true },
      );
      expect(typecheck.status, typecheck.error?.message ?? typecheck.stdout + typecheck.stderr).toBe(0);

      const { default: plugin } = await import(/* @vite-ignore */ pathToFileURL(entry).href) as { default: Api2ModDefinition };
      expect(plugin.api).toBe(manifest.api);
      expect(plugin.start).toBeTypeOf("function");
    } finally {
      folder.remove();
    }
  });
});
