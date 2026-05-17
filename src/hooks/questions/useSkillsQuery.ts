import { useState, useEffect } from 'react';
import { getSkills } from '../../api/skills.ts';
import type { ISkills } from '../../types/questions.ts';

interface UseSkillsReturn {
    skills: ISkills[];
    isLoading: boolean;
    error: string | null;
}

export const useSkillsQuery = (): UseSkillsReturn => {
    const [skills, setSkills] = useState<ISkills[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;
        setIsLoading(true);
        setError(null);
        getSkills()
            .then(res => {
                if (cancelled) return;
                setSkills(res.data);
            })
            .catch(() => {
                if (cancelled) return;
                setError('Не удалось загрузить навыки');
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return { skills, isLoading, error };
};