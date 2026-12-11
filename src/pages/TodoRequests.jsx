import { useState, useEffect } from "react";
import { getRequests, getTeamMembers, updateRequest, deleteRequest } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { getUrgencyInfo } from "../utils/urgency";

const typeBadgeStyles = {
  poster: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  post: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  newsletter: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
};

function TodoRequests() {
  const [requests, setRequests] = useState([]);
  const [members, setMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortByDueDate, setSortByDueDate] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t } = useLanguage();
  const { showToast } = useToast();

  const statusOptions = [
    { value: "accepted", label: t.admin.statuses.accepted },
    { value: "not_completed", label: t.admin.statuses.not_completed },
    { value: "completed", label: t.admin.statuses.completed },
  ];

  useEffect(() => {
    let active = true;

    Promise.all([getRequests(), getTeamMembers()])
      .then(([requestsData, membersData]) => {
        if (active) {
          setRequests(requestsData.filter((item) => item.status !== "pending"));
          setMembers(membersData);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function loadTodo() {
    setLoading(true);
    setError("");

    try {
      const [requestsData, membersData] = await Promise.all([getRequests(), getTeamMembers()]);
      setRequests(requestsData.filter((item) => item.status !== "pending"));
      setMembers(membersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(requestId, newStatus) {
    setError("");

    try {
      const updated = await updateRequest(requestId, { status: newStatus });
      setRequests((prev) => prev.map((item) => (item.id === requestId ? updated : item)));
      showToast(t.toasts.statusUpdated);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAssignMember(requestId, memberIdValue) {
    if (!memberIdValue) return;
    setError("");

    try {
      const updated = await updateRequest(requestId, {
        assignee_id: Number(memberIdValue),
      });
      setRequests((prev) => prev.map((item) => (item.id === requestId ? updated : item)));
      showToast(t.toasts.assigneeUpdated);
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmDelete() {
    if (!requestToDelete) return;
    const target = requestToDelete;
    setRequestToDelete(null);
    setError("");

    try {
      await deleteRequest(target.id);
      setRequests((prev) => prev.filter((item) => item.id !== target.id));
      showToast(t.toasts.requestDeleted);
    } catch (err) {
      setError(err.message);
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRequests = requests
    .filter((req) => {
      const matchesType = typeFilter === "all" || req.type === typeFilter;
      const matchesStatus = statusFilter === "all" || req.status === statusFilter;
      const matchesSearch =
        normalizedQuery === "" ||
        req.title.toLowerCase().includes(normalizedQuery) ||
        req.briefing.toLowerCase().includes(normalizedQuery) ||
        req.requester_name.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesStatus && matchesSearch;
    })
    .sort((a, b) => (sortByDueDate ? a.due_date.localeCompare(b.due_date) : 0));

  const hasActiveFilters =
    searchQuery.trim() !== "" || typeFilter !== "all" || statusFilter !== "all" || sortByDueDate;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            {t.admin.todoTitle}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">{t.admin.todoSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={loadTodo}
          className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-gray-100 dark:border-gray-600 dark:bg-[#161b26] dark:text-gray-100 dark:hover:bg-gray-800 sm:min-h-0 sm:text-xs"
        >
          {t.admin.refresh}
        </button>
      </div>

      {/* Buscador + filtros por tipo y estado */}
      {!loading && requests.length > 0 && (
        <search className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-[#161b26] lg:flex-row lg:items-center">
          <div className="flex-1">
            <label htmlFor="todo-search" className="sr-only">
              {t.admin.searchPlaceholder}
            </label>
            <input
              id="todo-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.admin.searchPlaceholder}
              className="min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#fe4702] focus:outline-none dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="todo-type-filter" className="sr-only">
              {t.admin.allTypes}
            </label>
            <select
              id="todo-type-filter"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="min-h-[44px] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:flex-none sm:text-sm"
            >
              <option value="all">{t.admin.allTypes}</option>
              <option value="poster">{t.requestForm.types.poster}</option>
              <option value="post">{t.requestForm.types.post}</option>
              <option value="newsletter">{t.requestForm.types.newsletter}</option>
            </select>

            <label htmlFor="todo-status-filter" className="sr-only">
              {t.admin.statuses.all}
            </label>
            <select
              id="todo-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-h-[44px] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:flex-none sm:text-sm"
            >
              <option value="all">{t.admin.statuses.all}</option>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSortByDueDate((prev) => !prev)}
              aria-pressed={sortByDueDate}
              className={`min-h-[44px] rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors sm:min-h-0 sm:px-3 sm:text-xs ${
                sortByDueDate
                  ? "bg-[#fe4702] text-white"
                  : "border border-gray-300 bg-white text-[#111827] hover:border-[#fe4702] hover:text-[#fe4702] dark:border-gray-600 dark:bg-[#1f2636] dark:text-gray-100"
              }`}
            >
              {sortByDueDate ? t.urgency.sortByDueDate : t.urgency.sortDefault}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setTypeFilter("all");
                  setStatusFilter("all");
                  setSortByDueDate(false);
                }}
                className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-600 hover:border-[#fe4702] hover:text-[#fe4702] dark:border-gray-600 dark:bg-[#1f2636] dark:text-gray-300 sm:min-h-0 sm:px-3 sm:text-xs"
              >
                {t.admin.clearFilters}
              </button>
            )}
          </div>
        </search>
      )}

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.loadingPanel}
        </p>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="space-y-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={loadTodo}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-700 dark:bg-transparent dark:text-red-200"
          >
            {t.brandResources.retry}
          </button>
        </div>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.emptyTodo}
        </div>
      )}

      {!loading && !error && requests.length > 0 && filteredRequests.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.noSearchResults}
        </div>
      )}

      {!loading && !error && filteredRequests.length > 0 && (
        <div className="space-y-3">
          {hasActiveFilters && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t.admin.showingCount(filteredRequests.length, requests.length)}
            </p>
          )}

          <ul className="space-y-3">
            {filteredRequests.map((req) => {
              const badgeStyle =
                typeBadgeStyles[req.type] ||
                "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
              const isCompleted = req.status === "completed";
              const urgency = !isCompleted ? getUrgencyInfo(req.due_date) : null;

              return (
                <li
                  key={req.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26] lg:flex-row lg:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
                      >
                        {t.requestForm.types[req.type] || req.type}
                      </span>
                      {urgency && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${urgency.badgeClass}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${urgency.dotClass}`}
                          />
                          {t.urgency[urgency.key]}
                        </span>
                      )}
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {t.admin.dueDateLabel} {req.due_date}
                      </span>
                    </div>

                    <h2
                      className={`text-lg font-bold sm:text-base ${
                        isCompleted
                          ? "text-gray-400 line-through dark:text-gray-500"
                          : "text-[#111827] dark:text-white"
                      }`}
                    >
                      {req.title}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 sm:text-xs">
                      {req.briefing}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-xs">
                      {t.admin.requestedBy} {req.requester_name} ({req.requester_email})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label htmlFor={`todo-assignee-${req.id}`} className="sr-only">
                      {req.title}
                    </label>
                    <select
                      id={`todo-assignee-${req.id}`}
                      value={req.assignee_id ?? ""}
                      onChange={(e) => handleAssignMember(req.id, e.target.value)}
                      className="min-h-[44px] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base font-medium text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:flex-none sm:text-xs"
                    >
                      <option value="" disabled>
                        {t.admin.unassigned}
                      </option>
                      {members.map((member) => (
                        <option key={member.id} value={member.id}>
                          {member.name}
                        </option>
                      ))}
                    </select>

                    <label htmlFor={`status-${req.id}`} className="sr-only">
                      {req.title}
                    </label>
                    <select
                      id={`status-${req.id}`}
                      value={req.status}
                      onChange={(e) => handleStatusChange(req.id, e.target.value)}
                      className="min-h-[44px] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base font-medium text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:flex-none sm:text-xs"
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setRequestToDelete(req)}
                      className="min-h-[44px] w-full rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:bg-transparent dark:text-red-400 dark:hover:bg-red-950/40 sm:min-h-0 sm:w-auto sm:text-xs"
                    >
                      {t.admin.deleteBtn}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(requestToDelete)}
        title={t.confirm.deleteRequestTitle}
        message={requestToDelete ? t.confirm.deleteRequestMsg(requestToDelete.title) : ""}
        onConfirm={confirmDelete}
        onCancel={() => setRequestToDelete(null)}
      />
    </div>
  );
}

export default TodoRequests;
