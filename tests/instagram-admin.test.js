import fs from "node:fs";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { loadScript } from "./helpers/load-script.js";

const adminHtml = fs.readFileSync(path.resolve(process.cwd(), "admin/index.html"), "utf8");
const bodyHtml = adminHtml.slice(adminHtml.indexOf("<body"), adminHtml.lastIndexOf("</body>"));

beforeEach(() => {
  document.body.innerHTML = bodyHtml.replace(/<script[\s\S]*?<\/script>/g, "");
  window.history.replaceState({}, "", "/admin/");
  loadScript("admin/app.js");
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function jsonResponse(data) {
  return { ok: true, status: 200, json: async () => data };
}

describe("secao do Instagram", () => {
  it("avisa quando a integracao nao esta configurada", () => {
    window.renderInstagramStatus({ configured: false, connected: false });

    expect(document.getElementById("instagram-status").textContent).toContain("nao configurada");
    expect(document.getElementById("instagram-connect-btn")).toBeNull();
    expect(document.getElementById("instagram-disconnect-btn")).toBeNull();
  });

  it("oferece conectar quando ha configuracao sem conta", () => {
    window.renderInstagramStatus({ configured: true, connected: false });

    expect(document.getElementById("instagram-connect-btn")).not.toBeNull();
    expect(document.getElementById("instagram-status").textContent).toContain("Nenhuma conta conectada");
  });

  it("mostra a conta conectada e a opcao de desconectar", () => {
    window.renderInstagramStatus({
      configured: true,
      connected: true,
      username: "acervo.parnaiba",
      token_expires_at: "2027-01-10T12:00:00Z",
    });

    expect(document.getElementById("instagram-disconnect-btn")).not.toBeNull();
    expect(document.getElementById("instagram-status").textContent).toContain("@acervo.parnaiba");
    expect(document.getElementById("instagram-modal-status").textContent).toContain("@acervo.parnaiba");
    expect(document.getElementById("publish-feed-btn").disabled).toBe(false);
  });

  it("bloqueia a publicacao enquanto nao houver conta conectada", () => {
    window.renderInstagramStatus({ configured: true, connected: false });

    expect(document.getElementById("publish-feed-btn").disabled).toBe(true);
    expect(document.getElementById("publish-story-btn").disabled).toBe(true);
  });
});

describe("publicacoes do Instagram", () => {
  it("lista tipo, status e erro escapado", () => {
    window.renderInstagramPublications([
      { media_type: "feed", status: "published", criado_em: "2026-12-08T12:00:00Z" },
      { media_type: "story", status: "failed", erro: "<script>alert(1)</script>" },
    ]);

    const container = document.getElementById("instagram-publications");
    expect(container.textContent).toContain("Feed");
    expect(container.textContent).toContain("Publicado");
    expect(container.textContent).toContain("Falhou");
    expect(container.innerHTML).toContain("&lt;script&gt;");
    expect(container.innerHTML).not.toContain("<script>");
  });

  it("avisa quando ainda nao ha publicacoes", () => {
    window.renderInstagramPublications([]);

    expect(document.getElementById("instagram-publications").textContent).toContain(
      "Nenhuma publicacao no Instagram ainda"
    );
  });
});

describe("publicar um texto", () => {
  it("envia o tipo de midia escolhido para o endpoint do post", async () => {
    const calls = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url, options = {}) => {
        const target = String(url);
        calls.push({ url: target, options });
        if (target.includes("/instagram/publications")) return jsonResponse([]);
        return jsonResponse({
          id: 1,
          post_id: 7,
          media_type: "story",
          status: "published",
          criado_em: "2026-12-08T12:00:00Z",
        });
      })
    );

    window.renderInstagramStatus({ configured: true, connected: true, username: "acervo.parnaiba" });
    window.openInstagramModal(7);
    await window.publishInstagram("story");

    const publishCall = calls.find((call) => call.url.includes("/instagram/publish/7"));
    expect(publishCall).toBeDefined();
    expect(publishCall.options.method).toBe("POST");
    expect(JSON.parse(publishCall.options.body)).toEqual({ media_type: "story" });
    expect(document.getElementById("instagram-modal-feedback").textContent).toContain("Story concluida");
  });

  it("mostra o erro da API e reabilita os botoes", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url) => {
        if (String(url).includes("/instagram/publications")) return jsonResponse([]);
        return {
          ok: false,
          status: 409,
          json: async () => ({ detail: "Conecte uma conta do Instagram antes de publicar" }),
        };
      })
    );

    window.renderInstagramStatus({ configured: true, connected: true, username: "acervo.parnaiba" });
    window.openInstagramModal(7);
    await window.publishInstagram("feed");

    expect(document.getElementById("instagram-modal-feedback").textContent).toBe(
      "Conecte uma conta do Instagram antes de publicar"
    );
    expect(document.getElementById("publish-feed-btn").disabled).toBe(false);
  });
});

describe("retorno do OAuth", () => {
  it("avisa o resultado e limpa o parametro da URL", () => {
    window.history.replaceState({}, "", "/admin/?instagram=connected");

    window.handleInstagramRedirect();

    expect(document.querySelector(".toast-container").textContent).toContain(
      "Conta do Instagram conectada com sucesso"
    );
    expect(window.location.search).toBe("");
  });
});
