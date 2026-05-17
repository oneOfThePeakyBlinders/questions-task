import { useEffect, useState } from 'react';
import { getQuestionById } from '../../api/questions';
import type { Question } from '../../types/questions';

interface UseQuestionReturn {
    question: Question | null;
    isLoading: boolean;
    error: string | null;
}

export const useQuestion = (id: string | undefined): UseQuestionReturn => {
    const [question, setQuestion] = useState<Question | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setQuestion(null);
            setError('Вопрос не найден');
            return;
        }

        let cancelled = false;
        setIsLoading(true);
        setError(null);

        getQuestionById(id)
            .then((data) => {
                if (cancelled) return;
                setQuestion(data);
            })
            .catch(() => {
                if (cancelled) return;
                setQuestion(null);
                setError('Не удалось загрузить вопрос');
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    return { question, isLoading, error };
};
