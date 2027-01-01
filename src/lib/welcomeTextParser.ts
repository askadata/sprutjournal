/**
 * Simple markdown-like parser for welcome text.
 * Supports: ## headings, - unordered lists, 1. ordered lists, **bold**, blank lines as paragraph breaks.
 */
export function parseWelcomeText(text: string): string {
  const lines = text.split("\n");
  let html = "";
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) { html += "</ul>"; inUl = false; }
    if (inOl) { html += "</ol>"; inOl = false; }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed === "") {
      closeLists();
      continue;
    }

    // Heading
    if (trimmed.startsWith("## ")) {
      closeLists();
      const content = trimmed.slice(3);
      html += `<h4 class="font-semibold text-foreground mt-3 mb-1">${escapeHtml(content)}</h4>`;
      continue;
    }

    // Unordered list
    if (trimmed.startsWith("- ")) {
      if (inOl) { html += "</ol>"; inOl = false; }
      if (!inUl) { html += '<ul class="list-disc list-inside space-y-0.5">'; inUl = true; }
      html += `<li>${formatInline(trimmed.slice(2))}</li>`;
      continue;
    }

    // Ordered list
    const olMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (olMatch) {
      if (inUl) { html += "</ul>"; inUl = false; }
      if (!inOl) { html += '<ol class="list-decimal list-inside space-y-0.5">'; inOl = true; }
      html += `<li>${formatInline(olMatch[2])}</li>`;
      continue;
    }

    // Regular paragraph
    closeLists();
    html += `<p class="mt-1">${formatInline(trimmed)}</p>`;
  }

  closeLists();
  return html;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatInline(s: string): string {
  let escaped = escapeHtml(s);
  // Bold **text**
  escaped = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Email links
  escaped = escaped.replace(
    /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
    '<a href="mailto:$1" class="underline text-primary">$1</a>'
  );
  return escaped;
}
