export default function ScanPagination({ currentPage, totalPages, onPageChange }: { currentPage: number; totalPages: number; onPageChange: (page: number) => void }) {
    return (
        <div className="flex justify-center mt-4">
            {currentPage > 1 && <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
            >
                Назад
            </button>}
            <span className="mx-2 my-auto">{currentPage} / {totalPages}</span>
            {currentPage < totalPages && <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
            >
                Вперед
            </button>}
        </div>
    );
}