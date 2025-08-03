// app/generate/templates/listTemplate.ts
import { toPascalCase } from "../utils/case";

export const listTemplate = ({
  entity,
  apiPath,
  type_form,
}: {
  entity: string;
  apiPath: string;
  type_form: "modal" | "page";
}) => {
  const Entity = toPascalCase(entity);
  const entityId = `${entity}Id`;
  const mapper = `mapApiTo${Entity}`;
  const typeName = Entity;

  const isModal = type_form === "modal";

  const updateButton = isModal
    ? `<FormModal table="${entity}" type="update" dataId={item.${entityId}} onSuccess={fetchItems} />`
    : `<Link href="/${entity}/update/\${item.${entityId}}" className="w-7 h-7 flex items-center justify-center rounded-full bg-groYellow">
              <Image src="/update.png" alt="update" width={14} height={14} />
            </Link>`;

  const createButton = isModal
    ? `<FormModal table="${entity}" type="create" onSuccess={fetchItems} />`
    : `<Link href="/${entity}/create" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
              <Image src="/create.png" alt="add" width={14} height={14} />
            </Link>`;

  const deleteButton = `<FormModal table="${entity}" type="delete" dataId={item.${entityId}} onSuccess={fetchItems} />`;

  return `'use client'

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import Image from "next/image";
import { ${typeName} } from "@/types/${Entity}";
import { ${mapper} } from "@/mappers/${Entity}Mapper";
import { useEffect, useState } from "react";
import FormModal from "@/components/FormModal";
import { fetchData } from "@/services/api";
import PageSizeSelector from "@/components/PageSizeSelector";
import Link from "next/link";

const columns = [
  {
    header: 'No',
    accessor: 'no',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Name',
    accessor: '${entity}Name',
  },
  {
    header: 'Actions',
    accessor: 'actions',
  },
];

const ${Entity}ListPage = () => {
  const [items, setItems] = useState<${typeName}[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<{ page: number; totalPages: number } | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchItems = async (searchValue = "", pageNumber = 1) => {
    const { data, meta } = await fetchData<${typeName}>(
      \`${apiPath}?search=\${searchValue}&page=\${pageNumber}&limit=\${pageSize}\`,
      ${mapper}
    );
    setItems(data);
    setMeta(meta);
  };

  useEffect(() => {
    fetchItems(search, page);
  }, [search, page, pageSize]);

  const renderRow = (item: ${typeName}, index: number) => {
    return (
      <tr key={item.${entityId}} className="border-b border-gray-200 text-sm even:bg-slate-50 hover:bg-groPurpleLight">
        <td className="hidden md:table-cell">
          {(meta ? (meta.page - 1) * pageSize : 0) + index + 1}
        </td>
        <td className="hidden md:table-cell">{item.${entity}Name}</td>
        <td className="hidden md:table-cell">
          <div className="flex items-center justify-center gap-2">
            ${updateButton}
            ${deleteButton}
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">List ${entity}</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <TableSearch onSearch={(value) => {
            setPage(1);
            setSearch(value);
          }} />
          <div className="flex items-center gap-4 self-end">
            <PageSizeSelector
              pageSize={pageSize}
              onChange={(newSize) => {
                setPageSize(newSize);
                setPage(1);
              }}
            />
            <button className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
              <Image src="/filter.png" alt="filter" width={14} height={14} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
              <Image src="/sort.png" alt="sort" width={14} height={14} />
            </button>
            ${createButton}
          </div>
        </div>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <Table columns={columns} renderRow={renderRow} data={items} />
      )}

      {meta && (
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          onPageChange={(newPage) => fetchItems(search, newPage)}
        />
      )}
    </div>
  );
};

export default ${Entity}ListPage;
`;
};
