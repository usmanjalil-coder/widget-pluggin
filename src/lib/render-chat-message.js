function appendInline(parent, text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s]+)/g);
  for (const part of parts) {
    if (!part) continue;
    let element;
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      element = document.createElement("strong");
      element.textContent = part.slice(2, -2);
    } else if (/^\*[^*]+\*$/.test(part)) {
      element = document.createElement("em");
      element.textContent = part.slice(1, -1);
    } else if (/^https?:\/\//.test(part)) {
      element = document.createElement("a");
      element.href = part;
      element.target = "_blank";
      element.rel = "noopener noreferrer";
      element.textContent = part;
    } else {
      parent.append(part);
      continue;
    }
    parent.append(element);
  }
}

function tableCells(line) {
  const text = line?.trim();
  if (!text) return null;

  const parts = text.split(/(?<!\\)\|/);
  if (parts.length === 1) return null;
  if (parts[0] === "") parts.shift();
  if (parts.at(-1) === "") parts.pop();
  return parts.map((part) => part.trim().replace(/\\\|/g, "|"));
}

function tableHeaders(line, separator, isLastLine) {
  const headers = tableCells(line);
  const columns = tableCells(separator);
  if (!headers?.some(Boolean) || !columns?.length || columns.length > headers.length) return null;
  if (columns.length === headers.length && columns.every((cell) => /^:?-+:?$/.test(cell))) {
    return headers;
  }
  // Hide the separator as soon as a streamed final line looks like one.
  if (isLastLine && columns.some(Boolean)
    && columns.every((cell, index) => /^:?-+:?$/.test(cell)
      || (index === columns.length - 1 && /^:?$/.test(cell)))) {
    return headers;
  }
  return null;
}

function appendTableRow(content, headers, cells) {
  const block = document.createElement("p");
  cells.slice(0, headers.length).forEach((cell, index) => {
    if (!cell) return;
    if (block.hasChildNodes()) block.append(document.createElement("br"));
    if (headers[index]) {
      const label = document.createElement("strong");
      label.textContent = headers[index].replace(/\*\*([^*]+)\*\*/g, "$1") + ":";
      block.append(label, " ");
    }
    appendInline(block, cell);
  });
  if (block.hasChildNodes()) content.append(block);
}

export function renderChatMessage(target, value) {
  const content = document.createDocumentFragment();
  const lines = String(value ?? "").split(/\r?\n/);
  let list;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const headers = tableHeaders(line, lines[index + 1], index + 1 === lines.length - 1);
    if (headers) {
      list = null;
      index++;
      while (index + 1 < lines.length) {
        const row = lines[index + 1];
        if (/^\s*[-*]\s/.test(row) || tableHeaders(row, lines[index + 2], false)) break;
        const cells = tableCells(row);
        if (!cells?.length) break;
        appendTableRow(content, headers, cells);
        index++;
      }
      continue;
    }
    const bullet = /^\s*[-*]\s+(.+)$/.exec(line);
    if (bullet) {
      if (!list) {
        list = document.createElement("ul");
        content.append(list);
      }
      const item = document.createElement("li");
      appendInline(item, bullet[1]);
      list.append(item);
    } else {
      list = null;
      const paragraph = document.createElement("p");
      appendInline(paragraph, line);
      content.append(paragraph);
    }
  }
  target.replaceChildren(content);
}
