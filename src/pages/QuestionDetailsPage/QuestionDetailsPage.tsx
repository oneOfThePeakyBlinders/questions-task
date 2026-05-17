import { useParams } from 'react-router-dom';
import { useQuestion } from '../hooks/questions/useQuestion';
import { useQuestionNavigation } from '../hooks/questions/useQuestionNavigation';
import { QuestionDetailsNav } from '../components/questions/QuestionDetails/QuestionDetailsNav/QuestionDetailsNav';
import { ExpandableAnswer } from '../components/questions/QuestionDetails/ExpandableAnswer/ExpandableAnswer';
import { QuestionDetailsSidebar } from '../components/questions/QuestionDetails/QuestionDetailsSidebar/QuestionDetailsSidebar';
import { CodeSnippet } from '../components/questions/CodeSnippet/CodeSnippet';
import pageStyles from './QuestionDetailsPage.module.scss';

export function QuestionDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { question, isLoading, error } = useQuestion(id);
    const { prevId, nextId } = useQuestionNavigation(question?.id);

    if (isLoading) {
        return (
            <div className={`page ${pageStyles.page}`}>
                <div className="container">
                    <p className={pageStyles.state}>Загрузка...</p>
                </div>
            </div>
        );
    }

    if (error || !question) {
        return (
            <div className={`page ${pageStyles.page}`}>
                <div className="container">
                    <p className={`${pageStyles.state} ${pageStyles.stateError}`}>
                        {error ?? 'Вопрос не найден'}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={`page ${pageStyles.page}`}>
            <div className="container">
                <div className="layout">
                    <div className={`mainColumn ${pageStyles.main}`}>
                        <header className={pageStyles.headerCard}>
                            <h1 className={pageStyles.title}>{question.title}</h1>
                            {question.description && (
                                <p className={pageStyles.description}>{question.description}</p>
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
