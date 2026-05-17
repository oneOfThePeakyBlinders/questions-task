import { useEffect, useRef } from 'react';
import { highlightCodeBlocks } from '../../../utils/code/highlightCodeBlocks';
import styles from './AnswerContent.module.scss';

interface AnswerContentProps {
    html: string;
}

const COPY_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';

const CHECK_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

export function AnswerContent({ html }: AnswerContentProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        highlightCodeBlocks(container);

        const cleanups: Array<() => void> = [];

        container.querySelectorAll('pre').forEach((pre) => {
            if (pre.querySelector('[data-copy-btn]')) return;

            const button = document.createElement('button');
            button.type = 'button';
            button.className = styles.copyBtn;
            button.setAttribute('data-copy-btn', 'true');
            button.setAttribute('aria-label', 'Скопировать код');

            const icon = document.createElement('span');
            icon.className = styles.copyIcon;
            icon.innerHTML = COPY_ICON;

            button.appendChild(icon);
            pre.classList.add(styles.codeBlock);
            pre.appendChild(button);

            const onCopy = async () => {
                const code = pre.querySelector('code')?.textContent ?? '';
                try {
                    await navigator.clipboard.writeText(code);
                    icon.innerHTML = CHECK_ICON;
                    window.setTimeout(() => {
                        icon.innerHTML = COPY_ICON;
                    }, 1500);
                } catch {
                    /* clipboard unavailable */
                }
            };

            button.addEventListener('click', onCopy);
            cleanups.push(() => button.removeEventListener('click', onCopy));
        });

        return () => {
            cleanups.forEach((fn) => fn());
        };
    }, [html]);

    return (
        <div
            ref={containerRef}
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
