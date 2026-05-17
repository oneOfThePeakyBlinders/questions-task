import {useState} from 'react';
import {Search} from 'lucide-react';
import type {ISkills, ISpecializations} from '../../../types/questions';
import type {PublicQueryParams} from '../../../types/questions';
import styles from './QuestionsSidebar.module.scss';
import {COMPLEXITY_OPTIONS, RATE_OPTIONS, SKILLS_VISIBLE_COUNT, STATUS_OPTIONS} from "../../../constants/questions.ts";
import {FilterSection} from "./FilterSection/FilterSection.tsx";

interface QuestionsSidebarProps {
    skills: ISkills[];
    specializations: ISpecializations[];
    params: PublicQueryParams;
    onParamsChange: (patch: Partial<PublicQueryParams>) => void;
    search: string;
    onSearchChange: (value: string) => void;
}

export const QuestionsSidebar = ({
                                     skills,
                                     specializations,
                                     params,
                                     onParamsChange,
                                     search,
                                     onSearchChange,
                                 }: QuestionsSidebarProps) => {
    const [showAllSkills, setShowAllSkills] = useState(false);
    const [showAllSpecs, setShowAllSpecs] = useState(false);

    const visibleSkills = showAllSkills ? skills : skills.slice(0, SKILLS_VISIBLE_COUNT);
    const visibleSpecs = showAllSpecs ? specializations : specializations.slice(0, SKILLS_VISIBLE_COUNT);


    const toggleSkill = (id: number) => {
        const current = params.skills ?? [];
        const updated = current.includes(id)
            ? current.filter(s => s !== id)
            : [...current, id];
        onParamsChange({skills: updated.length ? updated : undefined});
    };

    const toggleSpecialization = (id: number) => {
        const current = params.specializationId ?? [];
        const updated = current.includes(id) ? current.filter(s => s !== id) : [...current, id];
        onParamsChange({ specializationId: updated.length ? updated : undefined });
    };

    const toggleComplexity = (values: number[]) => {
        const current = params.complexity ?? [];
        const isSelected = values.every(v => current.includes(v));
        const updated = isSelected
            ? current.filter(v => !values.includes(v))
            : [...new Set([...current, ...values])];
        onParamsChange({complexity: updated.length ? updated : undefined});
    };

    const toggleRate = (rate: number) => {
        const current = params.rate ?? [];
        const updated = current.includes(rate)
            ? current.filter(r => r !== rate)
            : [...current, rate];
        onParamsChange({rate: updated.length ? updated : undefined});
    };

    const isComplexitySelected = (values: number[]) => {
        const current = params.complexity ?? [];
        return values.every(v => current.includes(v));
    };

    return (
        <aside className={styles.sidebar}>

            <div className={styles.searchWrapper}>
                <Search size={16} className={styles.searchIcon}/>
                <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Введите запрос..."
                    value={search}
                    onChange={e => onSearchChange(e.target.value)}
                />
            </div>

            <FilterSection title="Специализация">
                <div className={styles.tags}>
                    {visibleSpecs.map(spec => (
                        <button
                            key={spec.id}
                            className={`${styles.tag} ${params.specializationId?.includes(spec.id) ? styles.tagActive : ''}`}
                            onClick={() => toggleSpecialization(spec.id)}
                        >
                            {spec.title}
                        </button>
                    ))}
                </div>
                {specializations.length > SKILLS_VISIBLE_COUNT && (
                    <button className={styles.showAll} onClick={() => setShowAllSpecs(prev => !prev)}>
                        {showAllSpecs ? 'Скрыть' : 'Посмотреть все'}
                    </button>
                )}
            </FilterSection>

            <FilterSection title="Навыки">
                <div className={styles.tags}>
                    {visibleSkills.map(skill => (
                        <button
                            key={skill.id}
                            className={`${styles.tag} ${params.skills?.includes(skill.id) ? styles.tagActive : ''}`}
                            onClick={() => toggleSkill(skill.id)}
                        >
                            {skill.title}
                        </button>
                    ))}
                </div>
                {skills.length > SKILLS_VISIBLE_COUNT && (
                    <button
                        className={styles.showAll}
                        onClick={() => setShowAllSkills(prev => !prev)}
                    >
                        {showAllSkills ? 'Скрыть' : 'Посмотреть все'}
                    </button>
                )}
            </FilterSection>

            <FilterSection title="Уровень сложности">
                <div className={styles.pills}>
                    {COMPLEXITY_OPTIONS.map(option => (
                        <button
                            key={option.label}
                            className={`${styles.pill} ${isComplexitySelected(option.values) ? styles.pillActive : ''}`}
                            onClick={() => toggleComplexity(option.values)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Рейтинг">
                <div className={styles.pills}>
                    {RATE_OPTIONS.map(rate => (
                        <button
                            key={rate}
                            className={`${styles.pill} ${params.rate?.includes(rate) ? styles.pillActive : ''}`}
                            onClick={() => toggleRate(rate)}
                        >
                            {rate}
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Статус">
                <div className={styles.pills}>
                    {STATUS_OPTIONS.map(option => (
                        <button
                            key={option.value}
                            className={`${styles.pill} ${params.status === option.value ? styles.pillActive : ''}`}
                            onClick={() => onParamsChange({status: option.value})}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </FilterSection>

        </aside>
    );
};