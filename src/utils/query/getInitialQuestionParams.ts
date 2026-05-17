import { STATUS_OPTIONS } from "../../constants/questions.ts";
import type { PublicQueryParams } from "../../types/questions.ts";
import { parseCommaSeparatedInts, parsePositiveInt } from "./queryParams.ts";

const ALLOWED_STATUS = new Set(STATUS_OPTIONS.map(o => o.value));

function parseStatus(value: string | null): PublicQueryParams['status'] {
    if (value && ALLOWED_STATUS.has(value)) return value as PublicQueryParams['status'];
    return 'all';
}

export const getInitialQuestionParams = (
    searchParams: URLSearchParams
  ): PublicQueryParams => {
    return {
        page: parsePositiveInt(searchParams.get('page'), 1),
        limit: parsePositiveInt(searchParams.get('limit'), 10),
        titleOrDescription: searchParams.get('titleOrDescription') || undefined,
        skills: parseCommaSeparatedInts(searchParams.get('skills')),
        specializationId: parseCommaSeparatedInts(searchParams.get('specializationId')),
        complexity: parseCommaSeparatedInts(searchParams.get('complexity')),
        rate: parseCommaSeparatedInts(searchParams.get('rate')),
        status: parseStatus(searchParams.get('status')),
    };
  };