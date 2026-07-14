import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query";

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL || 'https://api.yeatwork.ru',
    }),
    tagTypes: [
        'Questions',
        'Skills',
        'Specializations',
        'Trainer',
    ],
    endpoints: () => ({}),
});