import { useEffect, useState } from 'react';
import { getQuestions } from '../../api/questions';
import { DEFAULT_PARAMS } from '../../constants/questions';

interface QuestionNavigation {
    prevId: number | null;
    nextId: number | null;
    isLoading: boolean;
}

export const useQuestionNavigation = (currentId: number | undefined): QuestionNavigation => {
    const [prevId, setPrevId] = useState<number | null>(null);
    const [nextId, setNextId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!currentId) {
            setPrevId(null);
            setNextId(null);
            return;
        }

        let cancelled = false;
        setIsLoading(true);

        getQuestions({ ...DEFAULT_PARAMS, page: 1, limit: 100 })
            .then((res) => {
                if (cancelled) return;
                const index = res.data.findIndex((q) => q.id === currentId);
                if (index === -1) {
                    setPrevId(null);
                    setNextId(null);
                    return;
                }
                setPrevId(index > 0 ? res.data[index - 1].id : null);
                setNextId(index < res.data.length - 1 ? res.data[index + 1].id : null);
            })
            .catch(() => {
                if (cancelled) return;
                setPrevId(null);
                setNextId(null);
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [currentId]);

    return { prevId, nextId, isLoading };
};
