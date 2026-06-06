"use client";

import * as React from "react";
import { useGetTeamsQuery } from "@/state/api";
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
  { field: "id", headerName: "Team ID", width: 100 },
  { field: "teamName", headerName: "Team Name", width: 200 },
  { field: "productOwnerUsername", headerName: "Product Owner", width: 200 },
  {
    field: "projectManagerUsername",
    headerName: "Project Manager",
    width: 200,
  },
];

const Teams = () => {
  const { data: teams, isLoading, isError } = useGetTeamsQuery();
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
    (item) => item.value !== undefined && item.value !== "",
  );

  const columnLookup = React.useMemo(
    () =>
      Object.fromEntries(
        columns.map((col) => [
          col.field,
          { headerName: col.headerName, type: col.type },
        ]),
      ),
    [],
  );

  if (isLoading) return <div>Loading...</div>;
  if (isError || !teams)
    return <div>An error occurred while fetching teams</div>;

  return (
    <div className="flex w-full flex-col p-8">
      <Header name="Teams" />
      <div className="h-[650px] w-full">
        <DataGrid
          apiRef={apiRef}
          rows={teams ?? []}
          columns={columns}
          pagination
          filterModel={filterModel}
          onFilterModelChange={(newFilterModel) =>
            setFilterModel(newFilterModel)
          }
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

export default Teams;
