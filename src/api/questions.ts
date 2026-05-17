import { API_ROUTES } from '../constants/api';
import type { QuestionsResponse, Question, PublicQueryParams } from '../types/questions';
import { apiClient } from './client';

export const getQuestions = (params: PublicQueryParams) => {
    const query = new URLSearchParams();
    query.set('page', String(params.page));
    query.set('limit', String(params.limit));
    query.set('status', String(params.status));
    if (params.titleOrDescription) query.set('titleOrDescription', params.titleOrDescription);
    if (params.specializationId?.length) query.set('specializationId', String(params.specializationId));
    if (params.skills?.length) query.set('skills', params.skills.join(','));
    if (params.complexity?.length) query.set('complexity', params.complexity.join(','));
    if (params.rate?.length) query.set('rate', params.rate.join(','));

    return apiClient<QuestionsResponse>(
        `${API_ROUTES.QUESTIONS}/public-questions?${query.toString()}`
    );
};

export const getQuestionById = (id: string) => {
    return apiClient<Question>(`${API_ROUTES.QUESTIONS}/public-questions/${id}`);
};