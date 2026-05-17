import type {PublicQueryParams} from "../types/questions.ts";

export const COMPLEXITY_LABELS = {
    1: 'Легкий',
    2: 'Средний',
    3: 'Сложный',
} as const;

export const DEFAULT_PARAMS: PublicQueryParams = {
    page: 1,
    limit: 10,
    status: "all"
};

export const COMPLEXITY_OPTIONS = [
    { label: '1-3', values: [1, 2, 3] },
    { label: '4-6', values: [4, 5, 6] },
    { label: '7-8', values: [7, 8] },
    { label: '9-10', values: [9, 10] },
];

export const RATE_OPTIONS = [1, 2, 3, 4, 5];

export const STATUS_OPTIONS: { label: string; value: string }[] = [
    { label: 'Все', value: 'all' },
    { label: 'Изученные', value: 'learned' },
    { label: 'Не изученные', value: 'not-learned' },
];

export const SKILLS_VISIBLE_COUNT = 6;