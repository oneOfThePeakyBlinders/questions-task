import { useParams } from 'react-router-dom';
import { useQuestion } from '../../hooks/questions/useQuestion.ts';
import { useQuestionNavigation } from '../../hooks/questions/useQuestionNavigation.ts';
import { QuestionDetailsNav } from '../../components/questions/QuestionDetails/QuestionDetailsNav/QuestionDetailsNav.tsx';
import { ExpandableAnswer } from '../../components/questions/QuestionDetails/ExpandableAnswer/ExpandableAnswer.tsx';
import { QuestionDetailsSidebar } from '../../components/questions/QuestionDetails/QuestionDetailsSidebar/QuestionDetailsSidebar.tsx';
import { CodeSnippet } from '../../components/questions/CodeSnippet/CodeSnippet.tsx';
import styles from './QuestionDetailsPage.module.scss';

export function QuestionDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { question, isLoading, error } = useQuestion(id);
    const { prevId, nextId } = useQuestionNavigation(question?.id);

    if (isLoading) {
        return (
            <div className={`page ${styles.page}`}>
                <div className="container">
                    <p className={styles.state}>Загрузка...</p>
                </div>
            </div>
        );
    }

    if (error || !question) {
        return (
            <div className={`page ${styles.page}`}>
                <div className="container">
                    <p className={`${styles.state} ${styles.stateError}`}>
                        {error ?? 'Вопрос не найден'}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={`page ${styles.page}`}>
            <div className="container">
                <div className="layout">
                    <div className={`mainColumn ${styles.main}`}>
                        <header className={styles.headerCard}>
                            <h1 className={styles.title}>{question.title}</h1>
                            {question.description && (
                                <p className={styles.description}>{question.description}</p>
                            )}
                        </header>

                        <QuestionDetailsNav prevId={prevId} nextId={nextId} />

                        {question.code && <CodeSnippet code={question.code} />}

                        <ExpandableAnswer title="Краткий ответ" html={question.shortAnswer} />

                        <ExpandableAnswer
                            title="Развёрнутый ответ"
                            html={question.longAnswer}
                            collapsible
                        />
                    </div>

                    <div className="questionsAside">
                        <QuestionDetailsSidebar question={question} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuestionDetailsPage;
