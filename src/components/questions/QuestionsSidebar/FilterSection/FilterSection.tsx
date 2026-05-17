import styles from './FilterSection.module.scss'

interface FilterSectionProps {
    title: string;
    children: React.ReactNode;
}

export const FilterSection = ({ title, children }: FilterSectionProps) => (
    <div className={styles.section}>
        <p className={styles.sectionTitle}>{title}</p>
        {children}
    </div>
);