import { API_ROUTES } from '../constants/api';
import type { ISpecializations } from '../types/questions';
import { apiClient } from './client';

interface SpecializationsResponse {
    data: ISpecializations[];
    page: number;
    limit: number;
    total: number;
}

export const getSpecializations = () => {
    return apiClient<SpecializationsResponse>(`${API_ROUTES.SPECIALIZATIONS}?limit=10`);
};