import { useEffect, useMemo, useState } from "react";
import { ListChecks } from "lucide-react";
import FiltersBar from "../components/admin/FiltersBar";
import GrievancesTable from "../components/admin/GrievancesTable";
import Pagination from "../components/admin/Pagination";
import {
  adminCategoryOptions,
  adminPriorityOptions,
  adminStatusFilterOptions,
} from "../data/adminGrievancesData";

const PAGE_SIZE = 5;

function isBetweenDate(dateValue, fromDate, toDate) {
  const date = new Date(dateValue);
  if (fromDate && date < new Date(fromDate)) {
    return false;
  }
  if (toDate) {
    const to = new Date(toDate);
    to.setHours(23, 59, 59, 999);
    if (date > to) {
      return false;
    }
  }
  return true;
}

function AllGrievancesPage({ grievances, onViewDetails, onAssign, onResolve }) {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    category: "",
    priority: "",
    fromDate: "",
    toDate: "",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Apply all filters on the client for admin triage workflow.
  const filteredGrievances = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return grievances.filter((item) => {
      const matchesSearch =
        !query ||
        item.id.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.studentName.toLowerCase().includes(query);

      const matchesStatus = !filters.status || item.status === filters.status;
      const matchesCategory =
        !filters.category || item.category === filters.category;
      const matchesPriority =
        !filters.priority || item.priority === filters.priority;
      const matchesDate = isBetweenDate(
        item.submittedAt,
        filters.fromDate,
        filters.toDate,
      );

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority &&
        matchesDate
      );
    });
  }, [grievances, filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredGrievances.length / PAGE_SIZE),
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const pagedGrievances = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredGrievances.slice(start, start + PAGE_SIZE);
  }, [filteredGrievances, currentPage]);

  const updateFilter = (key, value) => {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      status: "",
      category: "",
      priority: "",
      fromDate: "",
      toDate: "",
    });
    setCurrentPage(1);
  };

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          All Grievances
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Search, filter, and manage every submitted grievance from one place.
        </p>
      </header>

      <FiltersBar
        filters={filters}
        options={{
          statuses: adminStatusFilterOptions,
          categories: adminCategoryOptions,
          priorities: adminPriorityOptions,
        }}
        onChange={updateFilter}
        onReset={resetFilters}
      />

      <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <header className="flex items-center justify-between border-b border-slate-200 px-4 py-4">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              Grievances Table
            </h2>
          </div>
          <span className="text-sm text-slate-500">
            Showing {pagedGrievances.length} of {filteredGrievances.length}
          </span>
        </header>

        <GrievancesTable
          grievances={pagedGrievances}
          onView={onViewDetails}
          onAssign={onAssign}
          onResolve={onResolve}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalRecords={filteredGrievances.length}
          onPageChange={setCurrentPage}
        />
      </section>
    </div>
  );
}

export default AllGrievancesPage;
