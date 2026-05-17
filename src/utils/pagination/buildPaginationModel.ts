export const DOTS = 'DOTS' as const;

export function buildPaginationModel(currentPage: number, totalPages: number) {
    if (totalPages <= 0) return [];
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const siblings = 1;
    const boundary = 1;

    const leftSiblingIndex  = Math.max(currentPage - siblings, boundary + 1);
    const rightSiblingIndex = Math.min(currentPage + siblings, totalPages - boundary);

    const showLeftDots  = leftSiblingIndex > boundary + 2;
    const showRightDots = rightSiblingIndex < totalPages - boundary - 1;

    const pages: Array<number | typeof DOTS> = [];

    pages.push(1);

    if (showLeftDots) {
        pages.push(DOTS);
    } else {
        for (let p = 2; p < leftSiblingIndex; p++) pages.push(p);
    }

    for (let p = leftSiblingIndex; p <= rightSiblingIndex; p++) pages.push(p);

    if (showRightDots) {
        pages.push(DOTS);
    } else {
        for (let p = rightSiblingIndex + 1; p < totalPages; p++) pages.push(p);
    }

    pages.push(totalPages);

    return pages;
}