import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronUp, ChevronDown, MoreVertical } from 'lucide-react';
import type { Question } from '../../../types/questions';
import { AnswerContent } from '../AnswerContent/AnswerContent';
import { CodeSnippet } from '../CodeSnippet/CodeSnippet';
import { questionDetailsPath } from '../../../router/helpers/questionDetailsPath.ts';
import styles from './QuestionCard.module.scss';

interface QuestionCardProps {
    question: Question;
}

export function QuestionCard ({ question }: QuestionCardProps)  {
    const [isOpen, setIsOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className={styles.card}>

            <div className={styles.header} onClick={() => setIsOpen(prev => !prev)}>
                <div className={styles.title}>
                    <span className={styles.dot} />
                    <span>{question.title}</span>
                </div>
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            {isOpen && (
                <div className={styles.body}>

                    <div className={styles.meta}>
                        <div className={styles.badges}>
                            <span className={styles.badge}>
                                Рейтинг: <strong>{question.rate}</strong>
                            </span>
                            <span className={styles.badge}>
                                Сложность: <strong>{question.complexity}</strong>
                            </span>
                        </div>

                        <div className={styles.menuWrapper}>
                            <button
                                className={styles.menuBtn}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsMenuOpen(prev => !prev);
                                }}
                            >
                                <MoreVertical size={20} />
                            </button>

                            {isMenuOpen && (
                                <div className={styles.menu}>
                                    <Link
                                        to={questionDetailsPath(question.id)}
                                        className={styles.menuItem}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Подробнее
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {question.code && <CodeSnippet code={question.code} />}

                    <AnswerContent html={question.shortAnswer} />

                </div>
            )}
        </div>
    );
}