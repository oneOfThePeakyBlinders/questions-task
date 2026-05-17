import type { Question } from '../../../../types/questions';
import { GURU_CARD } from '../../../../constants/guru';
import { FilterSection } from '../../QuestionsSidebar/FilterSection/FilterSection';
import styles from './QuestionDetailsSidebar.module.scss';

interface QuestionDetailsSidebarProps {
    question: Question;
}

export function QuestionDetailsSidebar({ question }: QuestionDetailsSidebarProps) {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
                <FilterSection title="Уровень">
                    <div className={styles.badges}>
                        <span className={styles.badge}>
                            Сложность: <strong>{question.complexity}</strong>
                        </span>
                        <span className={styles.badge}>
                            Рейтинг: <strong>{question.rate}</strong>
                        </span>
                    </div>
                </FilterSection>

                {question.questionSkills.length > 0 && (
                    <FilterSection title="Навыки">
                        <div className={styles.skills}>
                            {question.questionSkills.map((skill) => (
                                <span key={skill.id} className={styles.skill}>
                                    {skill.title}
                                </span>
                            ))}
                        </div>
                    </FilterSection>
                )}

                {question.keywords.length > 0 && (
                    <FilterSection title="Ключевые слова">
                        <div className={styles.keywords}>
                            {question.keywords.map((keyword) => (
                                <span key={keyword} className={styles.keyword}>
                                    #{keyword}
                                </span>
                            ))}
                        </div>
                    </FilterSection>
                )}

                <FilterSection title="Автор">
                    <p className={styles.author}>
                        Автор:{' '}
                        <span className={styles.authorName}>{question.createdBy.username}</span>
                    </p>
                </FilterSection>
            </div>

            <div className={styles.guruCard}>
                <div className={styles.guruHeader}>
                    <img
                        src={GURU_CARD.avatarSrc}
                        alt={GURU_CARD.name}
                        className={styles.guruAvatar}
                    />
                    <div>
                        <p className={styles.guruName}>{GURU_CARD.name}</p>
                        <p className={styles.guruRole}>{GURU_CARD.role}</p>
                    </div>
                </div>
                <p className={styles.guruDescription}>{GURU_CARD.description}</p>
                <div className={styles.guruLinks}>
                    {GURU_CARD.links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className={styles.guruLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.label}
                        >
                            {link.label[0]}
                        </a>
                    ))}
                </div>
            </div>
        </aside>
    );
}
