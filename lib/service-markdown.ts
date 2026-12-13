import type { Service } from "./services";
import { SERVICE_CONTENT } from "./service-content";
import { SITE_URL } from "./site-config";

export function serviceToMarkdown(service: Service): string {
  const lines: string[] = [
    `# ${service.name}`,
    "",
    service.summary,
    "",
    "## Deliverables",
    "",
  ];

  for (const item of service.deliverables) {
    lines.push(`- ${item}`);
  }

  const extra = SERVICE_CONTENT[service.slug];
  for (const block of extra.blocks) {
    lines.push("", `## ${block.heading}`, "");
    if (block.intro) lines.push(block.intro, "");
    if (block.type === "cards") {
      for (const [title, text] of block.items) lines.push(`- **${title}**: ${text}`);
    } else {
      lines.push(`| ${block.columns.join(" | ")} |`, `|${" --- |".repeat(block.columns.length)}`);
      for (const row of block.rows) lines.push(`| ${row.join(" | ")} |`);
    }
  }

  if (service.pricing) {
    lines.push("");
    lines.push("## Pricing");
    lines.push("");
    lines.push(
      `${service.pricing.setupFee.display} one-time setup fee, then ${service.pricing.monthly.display} covering:`
    );
    for (const item of service.pricing.monthlyIncludes) {
      lines.push(`- ${item}`);
    }
    lines.push("");
    for (const note of service.pricing.notes) {
      lines.push(`- ${note}`);
    }
  }

  if (service.process) {
    lines.push("", "## How it works", "");
    service.process.forEach((step, i) => lines.push(`${i + 1}. ${step.title}: ${step.description}`));
  }

  lines.push("");
  lines.push("## FAQs");
  lines.push("");
  for (const faq of [...service.faqs, ...extra.faqs]) {
    lines.push(`**${faq.question}**`);
    lines.push(faq.answer);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push(`Source: [${service.name}](${SITE_URL}/services/${service.slug}) — nuj studios`);

  return lines.join("\n").replace(/\n{3,}/g, "\n\n");
}
