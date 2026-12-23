import { createServerFn } from "@tanstack/react-start";

export type FonteWeb = { titulo: string; url: string };

export type PesquisaWeb =
  | { ok: true; texto: string; fontes: FonteWeb[] }
  | { ok: false; error: string };

function extrair(body: unknown): { texto: string; fontes: FonteWeb[] } {
  const output = (body as { output?: unknown[] } | null)?.output;
  if (!Array.isArray(output)) return { texto: "", fontes: [] };

  const mensagens = output.filter((item) => (item as { type?: string }).type === "message");
  const ultima = mensagens[mensagens.length - 1] as { content?: unknown[] } | undefined;
  const partes = Array.isArray(ultima?.content) ? ultima.content : [];
  const textos: string[] = [];
  const fontes: FonteWeb[] = [];
  const vistas = new Set<string>();

  const add = (url: string, titulo: string) => {
    const limpa = url.replace(/[.,;]+$/, "");
    if (!/^https?:\/\//.test(limpa) || vistas.has(limpa)) return;
    vistas.add(limpa);
    fontes.push({ titulo: titulo.trim() || limpa, url: limpa });
  };

  for (const parte of partes) {
    const p = parte as {
      type?: string;
      text?: string;
      annotations?: { type?: string; url?: string; title?: string }[];
    };
    if (p.type === "output_text" && typeof p.text === "string") textos.push(p.text);
    for (const ann of p.annotations ?? []) {
      if (ann.url) add(ann.url, ann.title || ann.url);
    }
  }

  const texto = textos.join("\n\n").trim();
  const md = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  for (const achado of texto.matchAll(md)) add(achado[2], achado[1]);
  return { texto, fontes: fontes.slice(0, 6) };
}

export const pesquisarWeb = createServerFn({ method: "POST" })
  .validator((input: unknown): { q: string } => {
    const q = String((input as { q?: unknown } | null)?.q ?? "").trim();
    if (q.length < 3 || q.length > 180) {
      throw new Error("Escreva entre 3 e 180 caracteres.");
    }
    return { q };
  })
  .handler(async ({ data }): Promise<PesquisaWeb> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "Pesquisa web indisponível neste ambiente." };

    let res: Response;
    try {
      res = await fetch("https://api.x.ai/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-4.5",
          max_output_tokens: 500,
          input: [
            {
              role: "system",
              content:
                "Médico no plantão, Brasil. Responda em português, direto, em até 12 linhas. Não descreva a busca. Cite o link da página usada. Não invente dose, estudo ou número. Se a fonte não trouxer o dado, diga que não encontrou. Não prescreva e não peça dado de paciente.",
            },
            { role: "user", content: data.q },
          ],
          tools: [
            {
              type: "web_search",
              user_location: { type: "approximate", country: "BR", timezone: "America/Sao_Paulo" },
            },
          ],
        }),
      });
    } catch {
      return { ok: false, error: "A busca não respondeu. Tente de novo." };
    }

    if (!res.ok) {
      return { ok: false, error: `A busca falhou (${res.status}).` };
    }

    const body: unknown = await res.json();
    const { texto, fontes } = extrair(body);
    if (!texto) return { ok: false, error: "A busca voltou vazia." };
    return { ok: true, texto, fontes };
  });
