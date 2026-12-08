import fs from "node:fs";
import path from "node:path";

import { beforeEach, describe, expect, it } from "vitest";

import { loadScript } from "./helpers/load-script.js";

const adminHtml = fs.readFileSync(path.resolve(process.cwd(), "admin/index.html"), "utf8");
const bodyHtml = adminHtml.slice(adminHtml.indexOf("<body"), adminHtml.lastIndexOf("</body>"));

const visibleRequiredFields = {
  postal: { "field-title": "Porto das Barcas" },
  post: {
    "field-title-post": "A Parnaiba antiga",
    "field-author": "Equipe editorial",
    "field-category": "cronica",
    "field-content": "Texto do artigo.",
  },
  timeline: { "field-titulo-evento": "Inauguracao do Porto", "field-data-evento": "1925" },
};

beforeEach(() => {
  document.body.innerHTML = bodyHtml.replace(/<script[\s\S]*?<\/script>/g, "");
  loadScript("admin/app.js");
});

describe("formulario do painel", () => {
  for (const [type, fields] of Object.entries(visibleRequiredFields)) {
    it(`permite enviar um novo registro do tipo ${type}`, async () => {
      await window.openModal(type);
      const form = document.getElementById("entity-form");

      expect(form.checkValidity()).toBe(false);

      for (const [id, value] of Object.entries(fields)) {
        document.getElementById(id).value = value;
      }

      const blocked = [...form.elements].filter((el) => !el.checkValidity()).map((el) => el.name);
      expect(blocked).toEqual([]);
    });
  }

  it("mantem a validacao ao trocar de tipo de registro", async () => {
    await window.openModal("timeline");
    await window.openModal("postal");

    expect(document.getElementById("field-title").required).toBe(true);
    expect(document.getElementById("field-titulo-evento").required).toBe(false);

    await window.openModal("timeline");
    expect(document.getElementById("field-titulo-evento").required).toBe(true);
    expect(document.getElementById("field-title").required).toBe(false);
  });
});

describe("formatApiError", () => {
  it("lista os campos invalidos de um erro 422 em vez de [object Object]", () => {
    const message = window.formatApiError([
      { type: "enum", loc: ["body", "categoria"], msg: "Input should be 'cronica'" },
      { type: "missing", loc: ["body", "titulo"], msg: "Field required" },
    ]);

    expect(message).toBe("Verifique os campos: categoria, titulo.");
  });

  it("mantem mensagens de texto e ignora valores vazios", () => {
    expect(window.formatApiError("Senha atual incorreta")).toBe("Senha atual incorreta");
    expect(window.formatApiError(undefined)).toBe("");
    expect(window.formatApiError([])).toBe("");
  });
});
