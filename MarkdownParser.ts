let currentContainer: HTMLElement | null = document.getElementById('output');

let inInlineCode = false;
let inCodeBlock = false;
let backtickBuffer = 0;

let inlineCodeSpan: HTMLElement | null = null;
let codeBlockPre: HTMLElement | null = null;

export function addToken(token: string) {
    if (!currentContainer) return;

    // Handle backticks specially
    if (token === '`') {
        backtickBuffer++;

        // Triple backticks -> code block
        if (backtickBuffer === 3) {
            backtickBuffer = 0;

            if (!inCodeBlock) {
                inCodeBlock = true;
                codeBlockPre = document.createElement('pre');
                codeBlockPre.style.background = '#1e1e1e';
                codeBlockPre.style.color = '#d4d4d4';
                codeBlockPre.style.padding = '8px';
                codeBlockPre.style.borderRadius = '4px';
                currentContainer.appendChild(codeBlockPre);
            } else {
                inCodeBlock = false;
                codeBlockPre = null;
            }
        }
        return;
    }

    // Single backtick -> inline code
    if (backtickBuffer === 1) {
        backtickBuffer = 0;

        if (!inInlineCode) {
            inInlineCode = true;
            inlineCodeSpan = document.createElement('span');
            inlineCodeSpan.style.background = '#f4f4f4';
            inlineCodeSpan.style.fontFamily = 'monospace';
            inlineCodeSpan.style.padding = '2px 4px';
            inlineCodeSpan.style.borderRadius = '3px';
            currentContainer.appendChild(inlineCodeSpan);
        } else {
            inInlineCode = false;
            inlineCodeSpan = null;
        }
    }

    // Reset buffer
    backtickBuffer = 0;

    // Append content
    if (inCodeBlock && codeBlockPre) {
        codeBlockPre.innerText += token;
    } else if (inInlineCode && inlineCodeSpan) {
        inlineCodeSpan.innerText += token;
    } else {
        const span = document.createElement('span');
        span.innerText = token;
        currentContainer.appendChild(span);
    }
}
