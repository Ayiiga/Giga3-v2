/** Display-only assistant response title split — stored message content is never modified. */

export interface ResponseDisplayParts {
  title: string | null;
  content: string;
}

const MIN_CHARS_FOR_DERIVED_TITLE = 140;

function cleanDisplayTitle(raw: string): string {
  return raw
    .replace(/^\*\*(.+)\*\*$/, "$1")
    .replace(/^#{1,3}\s+/, "")
    .trim();
}

function stripLeadingBlankLines(text: string): string {
  return text.replace(/^\n+/, "");
}

/**
 * Splits assistant markdown into a prominent display title and remaining body.
 * When no title is inferred, returns the original content unchanged.
 */
export function splitAssistantResponseDisplay(raw: string): ResponseDisplayParts {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length < MIN_CHARS_FOR_DERIVED_TITLE) {
    return { title: null, content: raw };
  }

  const lines = trimmed.split("\n");
  const firstLine = lines[0].trim();

  const markdownHeading = firstLine.match(/^#{1,2}\s+(.+)$/);
  if (markdownHeading) {
    const rest = stripLeadingBlankLines(lines.slice(1).join("\n"));
    if (rest.length >= 40) {
      return { title: cleanDisplayTitle(markdownHeading[1]), content: rest };
    }
  }

  const boldTitle = firstLine.match(/^\*\*(.+)\*\*$/);
  if (boldTitle && lines.length > 1 && lines[1].trim() === "") {
    const rest = stripLeadingBlankLines(lines.slice(2).join("\n"));
    if (rest.length >= 40) {
      return { title: cleanDisplayTitle(boldTitle[1]), content: rest };
    }
  }

  return { title: null, content: raw };
}
