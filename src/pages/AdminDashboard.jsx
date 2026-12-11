import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getRequests, getAssets, getTeamMembers, updateRequest } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";

const typeBadgeStyles = {
  poster: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  post: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  newsletter: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
};

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [assets, setAssets] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t } = useLanguage();
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;

    Promise.all([getRequests(), getAssets(), getTeamMembers()])
      .then(([requestsData, assetsData, membersData]) => {
        if (active) {
          setRequests(requestsData);
          setAssets(assetsData);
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

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [requestsData, assetsData, membersData] = await Promise.all([
        getRequests(),
        getAssets(),
        getTeamMembers(),
      ]);
      setRequests(requestsData);
      setAssets(assetsData);
      setMembers(membersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleDone(request) {
    const nextStatus = request.status === "completed" ? "accepted" : "completed";
    setError("");

    try {
      const updated = await updateRequest(request.id, { status: nextStatus });
      setRequests((prev) => prev.map((item) => (item.id === request.id ? updated : item)));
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

  const todoRequests = requests.filter((item) => item.status !== "pending");
  const pendingCount = requests.filter((item) => item.status === "pending").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
          {t.admin.panelTitle}
        </h1>

        {pendingCount > 0 && (
          <Link
            to="/admin/review"
            className="inline-flex min-h-[40px] items-center rounded-lg bg-orange-50 px-3.5 py-2 text-sm font-semibold text-[#fe4702] hover:bg-orange-100 dark:bg-orange-950/40 sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-xs"
          >
            {t.admin.pendingBanner(pendingCount)}
          </Link>
        )}
      </div>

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
            onClick={loadDashboard}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-700 dark:bg-transparent dark:text-red-200"
          >
            {t.brandResources.retry}
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                {t.admin.todoTitle}
              </h2>
              <Link
                to="/admin/todo"
                className="py-1 text-sm font-semibold text-[#fe4702] hover:underline sm:py-0 sm:text-xs"
              >
                {t.admin.viewAll}
              </Link>
            </div>

            {todoRequests.length === 0 ? (
              <p className="py-4 text-sm text-gray-500 dark:text-gray-400">
                {t.admin.emptyTodoDashboard}{" "}
                <Link to="/admin/review" className="font-semibold text-[#fe4702] underline">
                  {t.nav.review}
                </Link>
                .
              </p>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {todoRequests.slice(0, 5).map((req) => {
                  const badgeStyle =
                    typeBadgeStyles[req.type] ||
                    "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
                  const isDone = req.status === "completed";

                  return (
                    <li
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          id={`dash-todo-${req.id}`}
                          type="checkbox"
                          checked={isDone}
                          onChange={() => handleToggleDone(req)}
                          className="h-4 w-4 accent-[#fe4702]"
                        />
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
                        >
                          {t.requestForm.types[req.type] || req.type}
                        </span>
                        <label
                          htmlFor={`dash-todo-${req.id}`}
                          className={`cursor-pointer text-base font-semibold sm:text-sm ${
                            isDone
                              ? "text-gray-400 line-through dark:text-gray-500"
                              : "text-[#111827] dark:text-gray-100"
                          }`}
                        >
                          {req.title}
                        </label>
                      </div>

                      <div className="flex w-full flex-wrap items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400 sm:w-auto sm:text-xs">
                        <span>
                          {t.admin.dateLabel} {req.due_date}
                        </span>

                        <label htmlFor={`dash-assignee-${req.id}`} className="sr-only">
                          {req.title}
                        </label>
                        <select
                          id={`dash-assignee-${req.id}`}
                          value={req.assignee_id ?? ""}
                          onChange={(e) => handleAssignMember(req.id, e.target.value)}
                          className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-3 py-2 text-base font-medium text-[#111827] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-0 sm:px-2.5 sm:py-1.5 sm:text-xs"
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
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                {t.admin.assetsTitle}
              </h2>
              <Link
                to="/admin/assets"
                className="btn-glow inline-flex min-h-[44px] items-center rounded-lg bg-[#fe4702] px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 sm:min-h-0 sm:text-xs"
              >
                {t.admin.uploadAsset}
              </Link>
            </div>

            {assets.length === 0 ? (
              <p className="py-4 text-sm text-gray-500 dark:text-gray-400">
                {t.admin.emptyAssets}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {assets.slice(0, 3).map((asset) => (
                  <article
                    key={asset.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 p-3 dark:border-gray-700 dark:bg-[#1f2636]"
                  >
                    <div className="flex h-28 items-center justify-center overflow-hidden rounded-lg bg-[#F4F5F7] dark:bg-[#0d1117]">
                      <img
                        src={asset.file_url}
                        alt={asset.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-2"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                        {asset.title}
                      </h3>
                      <span className="mt-1 inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                        {t.brandResources.categories[asset.category] || asset.category}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
