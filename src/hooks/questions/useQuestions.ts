import {useState, useEffect, useCallback} from 'react';
import {useSearchParams} from 'react-router-dom';
import {getQuestions} from '../../api/questions.ts';
import type {Question, PublicQueryParams} from '../../types/questions.ts';
import {getInitialQuestionParams} from '../../utils/query/getInitialQuestionParams.ts';


interface UseQuestionsReturn {
    questions: Question[];
    total: number;
    isLoading: boolean;
    error: string | null;
    params: PublicQueryParams;
    setParams: (patch: Partial<PublicQueryParams>) => void;
    setFilters: (filters: Partial<PublicQueryParams>) => void;
}

export const useQuestions = (): UseQuestionsReturn => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [questions, setQuestions] = useState<Question[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [params, setParamsState] = useState<PublicQueryParams>(getInitialQuestionParams(searchParams));


    const setParams = useCallback((patch: Partial<PublicQueryParams>) => {
        setParamsState(prev => ({...prev, ...patch}));
    }, []);

    const setFilters = useCallback((patch: Partial<PublicQueryParams>) => {
        setParamsState(prev => ({ ...prev, ...patch, page: 1 }));
    }, []);

    useEffect(() => {
        const query = new URLSearchParams();

        query.set('page', String(params.page));
        query.set('limit', String(params.limit));
        query.set('status', String(params.status));

        if (params.titleOrDescription) {
            query.set('titleOrDescription', params.titleOrDescription);
        }

        if (params.skills?.length) {
            query.set('skills', params.skills.join(','));
        }

        if (params.specializationId?.length) {
            query.set('specializationId', params.specializationId.join(','));
        }

        if (params.complexity?.length) {
            query.set('complexity', params.complexity.join(','));
        }

        if (params.rate?.length) {
            query.set('rate', params.rate.join(','));
        }

        setSearchParams(query);
    }, [params, setSearchParams]);

    useEffect(() => {
        let cancelled = false;
        setIsLoading(true);
        setError(null);

        getQuestions(params)
            .then(res => {
                if (cancelled) return;
                setQuestions(res.data);
                setTotal(res.total);
            })
            .catch(() => {
                if (cancelled) return;
                setError('Не удалось загрузить вопросы');
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [params]);

    return {questions, total, isLoading, error, params, setParams, setFilters};
};