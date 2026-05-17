// src/hooks/useSpecializations.ts
import { useState, useEffect } from 'react';
import { getSpecializations } from '../../api/specializations.ts';
import type { ISpecializations } from '../../types/questions.ts';

interface UseSpecializationsReturn {
    specializations: ISpecializations[];
    isLoading: boolean;
    error: string | null;
}

export const useSpecializations = (): UseSpecializationsReturn => {
    const [specializations, setSpecializations] = useState<ISpecializations[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;
        setIsLoading(true);
        setError(null);
        getSpecializations()
            .then(res => {
                if (cancelled) return;
                setSpecializations(res.data);
            })
            .catch(() => {
                if (cancelled) return;
                setError('Не удалось загрузить специализации');
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return { specializations, isLoading, error };
};