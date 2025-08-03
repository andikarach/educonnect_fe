'use client'

import React from "react"

type Column = {
    header: string
    accessor: string
    className?: string
}
const Table = ({
    columns,
    renderRow,
    data
}: {
    columns: Column[],
    renderRow: (item: any, index: number) => React.ReactNode,
    data: any[]
}) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full mt-4 min-w-max">
                <thead>
                    <tr className="text-left text-gray-500 text-sm" >
                        {columns.map(col => (
                            <th
                                key={col.accessor}
                                className={`text-xs font-semibold text-gray-500 ${col.accessor === 'actions' ? 'text-center' : 'text-left'
                                    } ${col.className}`}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => renderRow(item, index))}
                </tbody>
            </table>
        </div>
    )

}

export default Table;