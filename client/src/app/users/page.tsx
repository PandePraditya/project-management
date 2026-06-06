"use client";

import * as React from "react";
import { useGetUsersQuery } from "@/state/api";
import { useAppSelector } from "../redux";
import Header from "@/components/Header";
import {
  DataGrid,
  GridColDef,
  GridFilterItem,
  GridFilterModel,
  GridFilterListIcon,
  GridToolbarProps,
  Toolbar,
  ToolbarButton,
  FilterPanelTrigger,
  useGridApiRef,
  ExportCsv,
  ExportPrint,
  GridDownloadIcon,
} from "@mui/x-data-grid";
import Image from "next/image";
import { dataGridClassNames, dataGridSxStyles } from "../lib/utils";
import { Chip, Stack, Tooltip } from "@mui/material";
import { Printer } from "lucide-react";

declare module "@mui/x-data-grid" {
  interface ToolbarPropsOverrides {
    onRemoveFilter: (filterId: GridFilterItem["id"]) => void;
    activeFilters: GridFilterItem[];
    columnLookup: Record<string, { headerName?: string; type?: string }>;
  }
}

type CustomToolbarProps = GridToolbarProps & {
  onRemoveFilter: (filterId: GridFilterItem["id"]) => void;
  activeFilters: GridFilterItem[];
  columnLookup: Record<string, { headerName?: string; type?: string }>;
};

const CustomToolbar = ({
  onRemoveFilter,
  activeFilters,
  columnLookup,
}: CustomToolbarProps) => {
  return (
    <Toolbar>
        {/* Filter */}
      <Tooltip title="Filters">
        <FilterPanelTrigger render={<ToolbarButton />}>
          <GridFilterListIcon fontSize="small" />
        </FilterPanelTrigger>
      </Tooltip>

      {/* Active Filter Chips */}
      <Stack direction="row" sx={{ gap: 0.5, flex: 1, flexWrap: "wrap" }}>
        {activeFilters.map((filter) => {
          const column = columnLookup[filter.field];
          const field = column?.headerName ?? filter.field;
          const isDate = column?.type === "date";
          const value = isDate
            ? new Date(filter.value).toLocaleDateString()
            : (filter.value ?? "");

          return (
            <Chip
              key={filter.id}
              label={`${field} ${filter.operator} ${value}`}
              onDelete={() => onRemoveFilter(filter.id)}
              sx={{ mx: 0.25 }}
            />
          );
        })}
      </Stack>

      {/* Export and Print */}
      <Tooltip title="Download as CSV">
        <ExportCsv render={<ToolbarButton />}>
          <GridDownloadIcon fontSize="medium" />
        </ExportCsv>
      </Tooltip>
      <Tooltip title="Print">
        <ExportPrint render={<ToolbarButton />}>
          <Printer className="size-6" />
        </ExportPrint>
      </Tooltip>
    </Toolbar>
  );
};

const columns: GridColDef[] = [
  { field: "userId", headerName: "ID", width: 100 },
  { field: "username", headerName: "Username", width: 150 },
  {
    field: "profilePictureUrl",
    headerName: "Profile Picture",
    width: 100,
    renderCell: (params) => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="size-9">
          <Image
            src={`/${params.value}`}
            alt={params.row.username}
            width={100}
            height={50}
            className="h-full rounded-full object-cover"
          />
        </div>
      </div>
    ),
  },
];

const Users = () => {
  const { data: users, isLoading, isError } = useGetUsersQuery();
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const apiRef = useGridApiRef();

  const [filterModel, setFilterModel] = React.useState<GridFilterModel>({
    items: [],
  });

  const onRemoveFilter = (filterId: GridFilterItem["id"]) => {
    setFilterModel((prev) => ({
      items: prev.items.filter((item) => item.id !== filterId),
    }));
  };

  // Derive active filters and column lookup directly from filterModel and columns
  // instead of reading from apiRef during render
  const activeFilters = filterModel.items.filter(
    (item) => item.value !== undefined && item.value !== ""
  );

  const columnLookup = React.useMemo(
    () =>
      Object.fromEntries(
        columns.map((col) => [
          col.field,
          { headerName: col.headerName, type: col.type },
        ])
      ),
    []
  );

  if (isLoading) return <div>Loading...</div>;
  if (isError || !users) return <div>An error occurred while fetching users</div>;

  return (
    <div className="flex w-full flex-col p-8">
      <Header name="Users" />
      <div className="w-full h-[650px]">
        <DataGrid
          apiRef={apiRef}
          rows={users ?? []}
          columns={columns}
          getRowId={(row) => row.userId}
          pagination
          filterModel={filterModel}
          onFilterModelChange={(newFilterModel) => setFilterModel(newFilterModel)}
          slots={{ toolbar: CustomToolbar }}
          slotProps={{
            toolbar: { onRemoveFilter, activeFilters, columnLookup },
            basePopper: { placement: "bottom-start" },
          }}
          showToolbar
          className={dataGridClassNames}
          sx={dataGridSxStyles(isDarkMode)}
        />
      </div>
    </div>
  );
};

export default Users;