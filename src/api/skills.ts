import { API_ROUTES } from '../constants/api';
import type { ISkills } from '../types/questions';
import { apiClient } from './client';

interface SkillsResponse {
    data: ISkills[];
    page: number;
    limit: number;
    total: number;
}

export const getSkills = () => {
    return apiClient<SkillsResponse>(`${API_ROUTES.SKILLS}?limit=10`);
};