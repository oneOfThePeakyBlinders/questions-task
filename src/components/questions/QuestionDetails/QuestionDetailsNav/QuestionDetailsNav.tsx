import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { questionDetailsPath } from '../../../../router/helpers/questionDetailsPath.ts';
import styles from './QuestionDetailsNav.module.scss';

interface QuestionDetailsNavProps {
    prevId: number | null;
    nextId: number | null;
}

export function QuestionDetailsNav({ prevId, nextId }: QuestionDetailsNavProps) {
    return (
        <nav className={styles.nav} aria-label="Навигация по вопросам">
            {prevId ? (
                <Link to={questionDetailsPath(prevId)} className={styles.link}>
                    <ChevronLeft size={18} aria-hidden />
                    Предыдущий
                </Link>
            ) : (
                <span className={`${styles.link} ${styles.linkDisabled}`}>
                    <ChevronLeft size={18} aria-hidden />
                    Предыдущий
                </span>
            )}

            {nextId ? (
                <Link to={questionDetailsPath(nextId)} className={styles.link}>
                    Следующий
                    <ChevronRight size={18} aria-hidden />
                </Link>
            ) : (
                <span className={`${styles.link} ${styles.linkDisabled}`}>
                    Следующий
                    <ChevronRight size={18} aria-hidden />
                </span>
            )}
        </nav>
    );
}
