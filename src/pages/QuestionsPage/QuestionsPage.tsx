import {QuestionsList} from "../components/questions/QuestionsList/QuestionsList.tsx";
import {useQuestions} from "../hooks/questions/useQuestions.ts";
import {useDebounce} from "../hooks/common/useDebounce.ts";
import {useEffect, useState} from "react";
import {QuestionsSidebar} from "../components/questions/QuestionsSidebar/QuestionsSidebar.tsx";
import {useSkillsQuery} from "../hooks/questions/useSkillsQuery.ts";
import {QuestionsPagination} from "../components/questions/QuestionsList/QuestionsPagination/QuestionsPagination.tsx";
import {useSpecializationsQuery} from "../hooks/questions/useSpecializationsQuery.ts";

function QuestionsPage() {
    const {questions, total, isLoading, error, params, setParams, setFilters} = useQuestions();
    const {skills} = useSkillsQuery();
    const {specializations} = useSpecializationsQuery();
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 400);

    useEffect(() => {
        setFilters({titleOrDescription: debouncedSearch || undefined});
    }, [debouncedSearch, setParams]);

    const handlePageChange = (page: number) => {
        setParams({page});
        window.scrollTo({top: 0, behavior: 'smooth'});
    };

    const totalPages = Math.ceil(total / params.limit);

    return (
        <div className='page'>
            <div className='container'>
                <div className='layout'>
                    <div className='questionsMain'>
                        <QuestionsList
                            questions={questions}
                            isLoading={isLoading}
                            error={error}
                            total={total}
                            pagination={
                                <QuestionsPagination page={params.page ?? 1} goToPage={handlePageChange}
                                                     totalPages={totalPages}/>
                            }
                        />
                    </div>
                    <div className='questionsAside'>
                        <QuestionsSidebar
                            skills={skills}
                            specializations={specializations}
                            params={params}
                            onParamsChange={setFilters}
                            search={search}
                            onSearchChange={setSearch}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuestionsPage;