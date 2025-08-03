type PageSizeSelectorProps = {
    pageSize: number;
    onChange: (newPageSize: number) => void;
};

const PageSizeSelector = ({ pageSize, onChange }: PageSizeSelectorProps) => {
    return (
        <div className="inline-block">
            <label htmlFor="pageSize" className="mr-2 text-sm font-medium text-gray-700">
                Show
            </label>
            <select
                id="pageSize"
                value={pageSize}
                onChange={(e) => onChange(Number(e.target.value))}
                className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
                {[10, 20, 50, 100].map((size) => (
                    <option key={size} value={size}>
                        {size}
                    </option>
                ))}
            </select>
            <span className="ml-2 text-sm text-gray-700">entries</span>
        </div>
    );
};

export default PageSizeSelector;
