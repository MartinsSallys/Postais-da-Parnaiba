import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");
const listFiles = (dir, ext) =>
  fs
    .readdirSync(path.join(ROOT, dir), { recursive: true })
    .filter((file) => file.endsWith(ext))
    .map((file) => path.join(dir, file));

const htmlFiles = ["index.html", ...listFiles("pages", ".html"), ...listFiles("admin", ".html")];
const jsFiles = [...listFiles("js", ".js"), ...listFiles("admin", ".js")];

const csp = Object.fromEntries(
  read("_headers")
    .split("\n")
    .find((line) => line.trim().startsWith("Content-Security-Policy:"))
    .replace(/^\s*Content-Security-Policy:/, "")
    .split(";")
    .map((directive) => directive.trim().split(/\s+/))
    .map(([name, ...values]) => [name, values]),
);

describe("Content-Security-Policy", () => {
  it("so permite scripts do proprio site", () => {
    expect(csp["script-src"]).toEqual(["'self'"]);
    expect(csp["object-src"]).toEqual(["'none'"]);
    expect(csp["frame-ancestors"]).toEqual(["'none'"]);
  });

  it("permite chamar a API configurada em js/config.js", () => {
    const apiUrl = read("js/config.js").match(/PRODUCTION_API_URL = "([^"]+)"/)[1];
    expect(csp["connect-src"]).toContain(apiUrl);
  });

  it("nenhuma pagina usa script inline ou atributo on*", () => {
    const offenders = [];
    for (const file of htmlFiles) {
      const html = read(file);
      if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) offenders.push(`${file}: <script> inline`);
      if (/<[^>]+\son[a-z]+\s*=/i.test(html)) offenders.push(`${file}: atributo on*`);
    }
    expect(offenders).toEqual([]);
  });

  it("nenhum script gera HTML com atributo on* nem usa eval", () => {
    const offenders = [];
    for (const file of jsFiles) {
      const code = read(file);
      if (/\son[a-z]+=\\?["']/i.test(code)) offenders.push(`${file}: atributo on*`);
      if (/\beval\(|new Function\(/.test(code)) offenders.push(`${file}: eval`);
    }
    expect(offenders).toEqual([]);
  });
});
