import { createBrowserRouter } from 'react-router-dom';

import { ROUTES } from '../constants/routes.ts'

import { MainLayout } from '../layouts/MainLayout.tsx'
import HomePage from "../pages/HomePage/HomePage.tsx";
import QuestionsPage from "../pages/QuestionsPage/QuestionsPage.tsx";
import QuestionDetailsPage from "../pages/QuestionDetailsPage/QuestionDetailsPage.tsx";


export const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            {
                path: ROUTES.HOME,
                element: <HomePage />,
            },
            {
                path: ROUTES.QUESTIONS,
                element: <QuestionsPage />,
            },
            {
                path: ROUTES.QUESTION_DETAILS,
                element: <QuestionDetailsPage />,
            },
        ],
    },
]);