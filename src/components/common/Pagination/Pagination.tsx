import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './QuestionsPagination.module.scss'
import {buildPaginationModel, DOTS} from "../../../../utils/pagination/buildPaginationModel.ts";

type Props = {
    page: number;
    totalPages: number;
    goToPage: (p: number) => void;
};

export function QuestionsPagination({ page, totalPages, goToPage }: Props) {
    if (totalPages <= 1) return <nav className={styles.pagination} aria-hidden />;

    const model = buildPaginationModel(page, totalPages);

    return (
        <nav className={styles.pagination} aria-label="Пагинация">
            <button
                type="button"
                className={styles.pageBtn}
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
                aria-label="Предыдущая страница"
            >
                <ChevronLeft size={18} aria-hidden />
            </button>

            {model.map((item, idx) => {
                if (item === DOTS) {
                    return <span key={`dots-${idx}`} className={styles.dots} aria-hidden>…</span>;
                }
                return (
                    <button
                        key={item}
                        type="button"
                        className={`${styles.pageNum} ${item === page ? styles.pageNumActive : ''}`}
                        onClick={() => goToPage(item)}
                        aria-current={item === page ? 'page' : undefined}
                    >
                        {item}
                    </button>
                );
            })}

            <button
                type="button"
                className={styles.pageBtn}
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
                aria-label="Следующая страница"
            >
                <ChevronRight size={18} aria-hidden />
            </button>
        </nav>
    );
}