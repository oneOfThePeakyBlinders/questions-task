import hljs from 'highlight.js';

const LANGUAGE_ALIASES: Record<string, string> = {
    js: 'javascript',
    ts: 'typescript',
    jsx: 'javascript',
    tsx: 'typescript',
    html: 'xml',
    plaintext: '',
};

export function getHighlightLanguage(className: string): string | null {
    const match = /language-([\w-]+)/.exec(className);
    if (!match) return null;

    const raw = match[1].toLowerCase();
    const resolved = LANGUAGE_ALIASES[raw] ?? raw;
    if (!resolved || !hljs.getLanguage(resolved)) return null;

    return resolved;
}

export function highlightCodeBlocks(root: HTMLElement): void {
    root.querySelectorAll('pre code').forEach((node) => {
        const block = node as HTMLElement;
        if (block.dataset.highlighted === 'yes') return;

        const language = getHighlightLanguage(block.className);
        if (!language) return;

        hljs.highlightElement(block);
        block.dataset.highlighted = 'yes';
    });
}
