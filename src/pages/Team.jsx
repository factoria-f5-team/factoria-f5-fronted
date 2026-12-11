import { useState, useEffect } from "react";
import { getTeamMembers, createTeamMember, deleteTeamMember } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/common/ConfirmDialog";

const inputStyle =
  "min-h-[48px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#fe4702] focus:outline-none dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-[44px] sm:text-sm";

function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [memberToDelete, setMemberToDelete] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { t } = useLanguage();
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;

    getTeamMembers()
      .then((data) => {
        if (active) setMembers(data);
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

  async function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "" || role.trim() === "") {
      setError(t.admin.memberErrorRequired);
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      const created = await createTeamMember({
        name: name.trim(),
        email: email.trim(),
        role: role.trim(),
      });
      setMembers((prev) => [...prev, created]);
      setName("");
      setEmail("");
      setRole("");
      showToast(t.toasts.memberCreated);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!memberToDelete) return;
    const target = memberToDelete;
    setMemberToDelete(null);
    setError("");

    try {
      await deleteTeamMember(target.id);
      setMembers((prev) => prev.filter((item) => item.id !== target.id));
      showToast(t.toasts.memberDeleted);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
          {t.admin.teamTitle}
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300">{t.admin.teamSubtitle}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26]"
      >
        <h2 className="text-base font-bold text-[#111827] dark:text-white">
          {t.admin.addMemberHeading}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label
              htmlFor="member-name"
              className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
            >
              {t.admin.memberName}
            </label>
            <input
              id="member-name"
              type="text"
              maxLength={120}
              placeholder="Ej. Lucía Martínez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="member-email"
              className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
            >
              {t.admin.memberEmail}
            </label>
            <input
              id="member-email"
              type="email"
              placeholder="lucia@factoriaf5.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="member-role"
              className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
            >
              {t.admin.memberRole}
            </label>
            <input
              id="member-role"
              type="text"
              maxLength={80}
              placeholder="Ej. Diseñadora Gráfica"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={inputStyle}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="min-h-[48px] w-full rounded-lg bg-[#fe4702] px-5 py-2.5 text-base font-semibold text-white hover:bg-orange-600 disabled:opacity-60 sm:min-h-0 sm:w-auto sm:text-sm"
        >
          {isSaving ? t.admin.addingMember : t.admin.addMemberBtn}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.loadingPanel}
        </p>
      )}

      {!loading && members.length === 0 && !error && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.emptyTeam}
        </div>
      )}

      {!loading && members.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-[#161b26]"
            >
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[#111827] dark:text-white sm:text-base">
                  {member.name}
                </h2>
                <p className="text-sm font-medium text-[#fe4702] sm:text-xs">{member.role}</p>
                <p className="break-all text-sm text-gray-500 dark:text-gray-400 sm:text-xs">
                  {member.email}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMemberToDelete(member)}
                className="py-1 text-sm font-semibold text-red-600 hover:underline dark:text-red-400 sm:py-0 sm:text-xs"
              >
                {t.admin.deleteBtn}
              </button>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(memberToDelete)}
        title={t.confirm.deleteMemberTitle}
        message={memberToDelete ? t.confirm.deleteMemberMsg(memberToDelete.name) : ""}
        onConfirm={confirmDelete}
        onCancel={() => setMemberToDelete(null)}
      />
    </div>
  );
}

export default Team;
