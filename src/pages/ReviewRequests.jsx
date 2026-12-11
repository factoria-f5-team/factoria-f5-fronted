import { useState, useEffect } from "react";
import { getRequests, getTeamMembers, updateRequest, deleteRequest } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { getUrgencyInfo } from "../utils/urgency";

function ReviewRequests() {
  const [requests, setRequests] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedAssignees, setSelectedAssignees] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortByDueDate, setSortByDueDate] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t } = useLanguage();
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;

    Promise.all([getRequests(), getTeamMembers()])
      .then(([requestsData, membersData]) => {
        if (active) {
          setRequests(requestsData.filter((item) => item.status === "pending"));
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

  async function loadRequests() {
    setLoading(true);
    setError("");

    try {
      const [requestsData, membersData] = await Promise.all([getRequests(), getTeamMembers()]);
      setRequests(requestsData.filter((item) => item.status === "pending"));
      setMembers(membersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAccept(requestId) {
    setError("");

    const chosenMemberId = selectedAssignees[requestId];
    const payload = chosenMemberId
      ? { status: "accepted", assignee_id: Number(chosenMemberId) }
      : { status: "accepted" };

    try {
      await updateRequest(requestId, payload);
      setRequests((prev) => prev.filter((item) => item.id !== requestId));
      showToast(t.toasts.requestAccepted);
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmReject() {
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
      const matchesSearch =
        normalizedQuery === "" ||
        req.title.toLowerCase().includes(normalizedQuery) ||
        req.briefing.toLowerCase().includes(normalizedQuery) ||
        req.requester_name.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesSearch;
    })
    .sort((a, b) => (sortByDueDate ? a.due_date.localeCompare(b.due_date) : 0));

  const hasActiveFilters = searchQuery.trim() !== "" || typeFilter !== "all" || sortByDueDate;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            {t.admin.reviewTitle}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">{t.admin.reviewSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={loadRequests}
          className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-gray-100 dark:border-gray-600 dark:bg-[#161b26] dark:text-gray-100 dark:hover:bg-gray-800 sm:min-h-0 sm:text-xs"
        >
          {t.admin.refresh}
        </button>
      </div>

      {/* Buscador y filtro por tipo */}
      {!loading && requests.length > 0 && (
        <search className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-[#161b26] sm:flex-row sm:items-center">
          <div className="flex-1">
            <label htmlFor="review-search" className="sr-only">
              {t.admin.searchPlaceholder}
            </label>
            <input
              id="review-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.admin.searchPlaceholder}
              className="min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#fe4702] focus:outline-none dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="review-type-filter" className="sr-only">
              {t.admin.allTypes}
            </label>
            <select
              id="review-type-filter"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="min-h-[44px] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:flex-none sm:text-sm"
            >
              <option value="all">{t.admin.allTypes}</option>
              <option value="poster">{t.requestForm.types.poster}</option>
              <option value="post">{t.requestForm.types.post}</option>
              <option value="newsletter">{t.requestForm.types.newsletter}</option>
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
            onClick={loadRequests}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-700 dark:bg-transparent dark:text-red-200"
          >
            {t.brandResources.retry}
          </button>
        </div>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.emptyReview}
        </div>
      )}

      {!loading && !error && requests.length > 0 && filteredRequests.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.noSearchResults}
        </div>
      )}

      {!loading && !error && filteredRequests.length > 0 && (
        <div className="space-y-4">
          {hasActiveFilters && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t.admin.showingCount(filteredRequests.length, requests.length)}
            </p>
          )}

          {filteredRequests.map((req) => {
            const urgency = getUrgencyInfo(req.due_date);

            return (
              <article
                key={req.id}
                className="space-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-[#fe4702] dark:bg-orange-950/40">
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
                    </div>
                    <h2 className="text-lg font-bold text-[#111827] dark:text-white">{req.title}</h2>
                  </div>

                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {t.admin.dueDateLabel}{" "}
                  <strong className="text-[#111827] dark:text-white">{req.due_date}</strong>
                </span>
              </div>

              <p className="text-base text-gray-700 dark:text-gray-300 sm:text-sm">{req.briefing}</p>

              <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-gray-500 dark:text-gray-400 sm:text-xs">
                <span>
                  {t.admin.requester}{" "}
                  <strong className="text-[#111827] dark:text-white">{req.requester_name}</strong>
                </span>
                <span>
                  {t.admin.email} {req.requester_email}
                </span>
                {req.image_url && (
                  <a
                    href={req.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#fe4702] underline"
                  >
                    {t.admin.viewRefImage}
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <label htmlFor={`review-assignee-${req.id}`} className="sr-only">
                  {t.admin.assignOptional}
                </label>
                <select
                  id={`review-assignee-${req.id}`}
                  value={selectedAssignees[req.id] || ""}
                  onChange={(e) =>
                    setSelectedAssignees((prev) => ({
                      ...prev,
                      [req.id]: e.target.value,
                    }))
                  }
                  className="min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base font-medium text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:w-auto sm:text-xs"
                >
                  <option value="">{t.admin.assignOptional}</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => handleAccept(req.id)}
                  className="min-h-[44px] flex-1 rounded-lg bg-[#fe4702] px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 sm:min-h-0 sm:flex-none sm:text-xs"
                >
                  {t.admin.acceptBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setRequestToDelete(req)}
                  className="min-h-[44px] flex-1 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:bg-transparent dark:text-red-400 dark:hover:bg-red-950/40 sm:min-h-0 sm:flex-none sm:text-xs"
                >
                  {t.admin.rejectBtn}
                </button>
              </div>
            </article>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(requestToDelete)}
        title={t.confirm.rejectRequestTitle}
        message={requestToDelete ? t.confirm.rejectRequestMsg(requestToDelete.title) : ""}
        onConfirm={confirmReject}
        onCancel={() => setRequestToDelete(null)}
      />
    </div>
  );
}

export default ReviewRequests;
