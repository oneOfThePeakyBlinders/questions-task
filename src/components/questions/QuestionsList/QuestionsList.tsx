import type { Question } from '../../../types/questions';
import { QuestionCard } from '../QuestionCard/QuestionCard';
import styles from './QuestionsList.module.scss';


interface QuestionsListProps {
    questions: Question[];
    isLoading: boolean;
    error: string | null;
    total: number;
    onResetFilters?: () => void;
    pagination?: React.ReactNode;
}

export function QuestionsList ({ questions, isLoading, error, total, pagination}: QuestionsListProps) {
    return (
        <div className={styles.wrapper}>
            <h1 className={styles.title}>Вопросы <span className={styles.total}>({total})</span></h1>
            {isLoading ? (
                <div className={styles.skeletonList}>
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className={styles.skeletonItem}>
                            <div className={styles.skeletonLine} />
                            <div className={styles.skeletonChevron} />
                        </div>
                    ))}
                </div>
            ) : error ? (
                <p className={styles.error}>{error}</p>
            ) : questions.length === 0 ? (
                    <div className={styles.empty}>
                        <p className={styles.emptyTitle}>
                            К сожалению, по запросу ничего не найдено.
                        </p>

                        <p className={styles.emptySubtitle}>
                            Попробуйте изменить запрос или воспользуйтесь категориями.
                        </p>
                    </div>
                ) : (
                    <div className={styles.list}>
                        {questions.map(question => (
                            <QuestionCard key={question.id} question={question} />
                        ))}
                    </div>
                )}

            {pagination && (
                <div>
                    {pagination}
                </div>
            )}
        </div>
    );
}