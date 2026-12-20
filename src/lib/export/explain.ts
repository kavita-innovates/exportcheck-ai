import { createServerFn } from "@tanstack/react-start";

const MAX_INPUT = 3500;

export const explainFindings = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const data = input as { findings?: string };
    const findings = data?.findings?.trim() ?? "";
    if (!findings || findings.length > MAX_INPUT) {
      throw new Error("Findings are missing or too long.");
    }
    return { findings };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "AI summary is not available in this environment." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 180,
        temperature: 0,
        messages: [
          {
            role: "system",
            content:
              "You summarize export-document comparison findings for a human reviewer. Use only the findings provided. Do not invent fields, numbers, parties, or dates. Do not say the documents are customs-approved, legally compliant, or cleared. Three short sentences: what matched, what conflicts, what to check. If a value is missing, say it was not found.",
          },
          { role: "user", content: data.findings },
        ],
      }),
    });

    if (!res.ok) {
      const unavailable = res.status === 402 || res.status === 403;
      return {
        ok: false as const,
        error: unavailable
          ? "A written summary isn’t available right now. The field-by-field report is unchanged."
          : `Summary failed (${res.status}). The field report is unchanged.`,
      };
    }

    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "The summary came back empty." };
    const safe = text.replace(/customs[-\s]?approv\w*/gi, "not a customs decision").slice(0, 700);
    return { ok: true as const, text: safe };
  });
