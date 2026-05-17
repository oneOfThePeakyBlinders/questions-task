import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnswerContent } from '../../AnswerContent/AnswerContent';
import styles from './ExpandableAnswer.module.scss';

const COLLAPSED_MAX_HEIGHT = 320;

interface ExpandableAnswerProps {
    title: string;
    html: string;
    collapsible?: boolean;
}

export function ExpandableAnswer({ title, html, collapsible = false }: ExpandableAnswerProps) {
    const contentRef = useRef<HTMLDivElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [canExpand, setCanExpand] = useState(false);

    useEffect(() => {
        if (!collapsible) {
            setCanExpand(false);
            return;
        }

        const node = contentRef.current;
        if (!node) return;

        const checkOverflow = () => {
            setCanExpand(node.scrollHeight > COLLAPSED_MAX_HEIGHT);
        };

        checkOverflow();
        const observer = new ResizeObserver(checkOverflow);
        observer.observe(node);

        return () => observer.disconnect();
    }, [html, collapsible]);

    const showToggle = collapsible && canExpand;
    const bodyClassName = [
        styles.body,
        showToggle && !isExpanded ? styles.bodyCollapsed : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <section className={styles.card}>
            <h2 className={styles.title}>{title}</h2>
            <div ref={contentRef} className={bodyClassName}>
                <AnswerContent html={html} />
            </div>

            {showToggle && (
                <button
                    type="button"
                    className={styles.toggle}
                    onClick={() => setIsExpanded((prev) => !prev)}
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? 'Свернуть' : 'Развернуть'}
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
            )}
        </section>
    );
}
