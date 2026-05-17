import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './CodeSnippet.module.scss';

interface CodeSnippetProps {
    code: string;
    language?: string;
}

export function CodeSnippet({ code, language = 'javascript' }: CodeSnippetProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            /* clipboard unavailable */
        }
    };

    return (
        <div className={styles.wrapper}>
            <button
                type="button"
                className={styles.copyBtn}
                onClick={handleCopy}
                aria-label="Скопировать код"
            >
                {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <SyntaxHighlighter
                language={language}
                style={oneDark}
                customStyle={{
                    margin: 0,
                    padding: '16px 18px',
                    borderRadius: 12,
                    fontSize: 13,
                    lineHeight: 1.6,
                }}
                codeTagProps={{
                    style: {
                        fontFamily: "'Fira Code', ui-monospace, Consolas, monospace",
                    },
                }}
            >
                {code}
            </SyntaxHighlighter>
        </div>
    );
}
