import { useState } from "react";
import { createRequest } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";
import { useToast } from "../../context/ToastContext";

const inputStyle =
  "min-h-[48px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#fe4702] focus:outline-none dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100";

const labelStyle = "block text-sm font-semibold text-[#111827] dark:text-gray-100";

function RequestForm({ initialType = "poster" }) {
  const { t } = useLanguage();
  const { showToast } = useToast();

  const pieceTypes = [
    { id: "poster", label: t.requestForm.types.poster },
    { id: "post", label: t.requestForm.types.post },
    { id: "newsletter", label: t.requestForm.types.newsletter },
  ];

  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState("");
  const [requesterName, setRequesterName] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [briefing, setBriefing] = useState("");
  const [file, setFile] = useState(null);

  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      title.trim() === "" ||
      requesterName.trim() === "" ||
      requesterEmail.trim() === "" ||
      dueDate === "" ||
      briefing.trim() === ""
    ) {
      setError(t.requestForm.errorRequired);
      return;
    }

    if (!requesterEmail.includes("@") || requesterEmail.trim().length < 5) {
      setError(t.requestForm.errorEmail);
      return;
    }

    if (dueDate < today) {
      setError(t.requestForm.errorPastDate);
      return;
    }

    setError("");
    setIsSending(true);

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("type", type);
    formData.append("briefing", briefing.trim());
    formData.append("due_date", dueDate);
    formData.append("requester_name", requesterName.trim());
    formData.append("requester_email", requesterEmail.trim());
    if (file) {
      formData.append("file", file);
    }

    try {
      await createRequest(formData);

      setSent(true);
      showToast(t.requestForm.toastCreated);
      setTitle("");
      setRequesterName("");
      setRequesterEmail("");
      setDueDate("");
      setBriefing("");
      setFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#161b26]">
      {sent ? (
        <div role="status" className="space-y-4">
          <p className="text-xl font-bold text-green-700 dark:text-green-400">
            {t.requestForm.sentTitle}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{t.requestForm.sentBody}</p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-lg bg-[#fe4702] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            {t.requestForm.sendAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <fieldset className="space-y-2">
            <legend className={labelStyle}>{t.requestForm.pieceType}</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {pieceTypes.map((piece) => (
                <div
                  key={piece.id}
                  className={`flex items-center gap-2 rounded-xl border p-3 ${
                    type === piece.id
                      ? "border-[#fe4702] bg-orange-50 dark:bg-orange-950/30"
                      : "border-gray-300 bg-white dark:border-gray-600 dark:bg-[#1f2636]"
                  }`}
                >
                  <input
                    id={`type-${piece.id}`}
                    type="radio"
                    name="type"
                    value={piece.id}
                    checked={type === piece.id}
                    onChange={(e) => setType(e.target.value)}
                    className="h-4 w-4 accent-[#fe4702]"
                  />
                  <label
                    htmlFor={`type-${piece.id}`}
                    className="w-full cursor-pointer text-sm font-medium text-[#111827] dark:text-gray-100"
                  >
                    {piece.label}
                  </label>
                </div>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className={labelStyle}>
              {t.requestForm.titleLabel}
            </label>
            <input
              id="title"
              type="text"
              maxLength={150}
              placeholder={t.requestForm.titlePlaceholder}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="requesterName" className={labelStyle}>
                {t.requestForm.nameLabel}
              </label>
              <input
                id="requesterName"
                type="text"
                maxLength={120}
                autoComplete="name"
                placeholder={t.requestForm.namePlaceholder}
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="requesterEmail" className={labelStyle}>
                {t.requestForm.emailLabel}
              </label>
              <input
                id="requesterEmail"
                type="email"
                maxLength={160}
                autoComplete="email"
                placeholder={t.requestForm.emailPlaceholder}
                value={requesterEmail}
                onChange={(e) => setRequesterEmail(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="dueDate" className={labelStyle}>
              {t.requestForm.dueDateLabel}
            </label>
            <input
              id="dueDate"
              type="date"
              min={today}
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="briefing" className={labelStyle}>
              {t.requestForm.briefingLabel}
            </label>
            <textarea
              id="briefing"
              rows={4}
              placeholder={t.requestForm.briefingPlaceholder}
              value={briefing}
              onChange={(e) => setBriefing(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="file" className={labelStyle}>
              {t.requestForm.fileLabel}
            </label>
            <input
              id="file"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] file:mr-3 file:rounded-md file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#fe4702] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 dark:file:bg-orange-950/50"
            />
            {file && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t.requestForm.fileSelected} {file.name}
              </p>
            )}
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300"
            >
              {error}
            </p>
          )}

          {isSending && (
            <p role="status" className="text-xs text-gray-500 dark:text-gray-400">
              {t.requestForm.sendingNotice}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="min-h-[48px] rounded-lg bg-[#fe4702] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
          >
            {isSending ? t.requestForm.sendingBtn : t.requestForm.submitBtn}
          </button>
        </form>
      )}
    </div>
  );
}

export default RequestForm;
