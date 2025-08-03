'use client'

type PaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {

    const renderPageNumbers = () => {
        const pages = [];

        for (let i = 1; i <= totalPages; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => onPageChange(i)}
                    className={`px-2 rounded-sm ${page === i ? 'bg-groSky text-white' : ''
                        }`}
                >
                    {i}
                </button>
            );
        }

        return pages;
    };

    return (
        <div className="p-4 flex items-center justify-between text-gray-500">
            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className="py-2 px-4 rounded-md bg-slate-200 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Previous
            </button>
            <div className="flex items-center gap-2 text-sm">
                {renderPageNumbers()}
            </div>
            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                className="py-2 px-4 rounded-md bg-slate-200 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Next
            </button>
        </div>
    )
}

export default Pagination;