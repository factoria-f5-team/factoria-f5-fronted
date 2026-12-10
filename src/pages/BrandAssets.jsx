import { useState, useEffect } from "react";
import { getAssets, createAsset, deleteAsset } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/common/ConfirmDialog";

const inputStyle =
  "min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#fe4702] focus:outline-none dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100";

function BrandAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [assetToDelete, setAssetToDelete] = useState(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("logo");
  const [file, setFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const { t } = useLanguage();
  const { showToast } = useToast();

  const assetCategories = [
    { value: "logo", label: t.brandResources.categories.logo },
    { value: "template", label: t.brandResources.categories.template },
    { value: "photo", label: t.brandResources.categories.photo },
    { value: "guide", label: t.brandResources.categories.guide },
  ];

  useEffect(() => {
    let active = true;

    getAssets()
      .then((data) => {
        if (active) setAssets(data);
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

    if (title.trim() === "" || !file) {
      setError(t.admin.assetErrorRequired);
      return;
    }

    setError("");
    setIsSaving(true);

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("category", category);
    formData.append("file", file);

    try {
      const created = await createAsset(formData);

      setAssets((prev) => [created, ...prev]);
      setTitle("");
      setCategory("logo");
      setFile(null);
      setShowForm(false);
      showToast(t.toasts.assetCreated);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!assetToDelete) return;
    const target = assetToDelete;
    setAssetToDelete(null);
    setError("");

    try {
      await deleteAsset(target.id);
      setAssets((prev) => prev.filter((item) => item.id !== target.id));
      showToast(t.toasts.assetDeleted);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            {t.admin.assetsTitle}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">{t.admin.assetsSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-[#fe4702] px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          {showForm ? t.admin.closeForm : t.admin.uploadAsset}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26]"
        >
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            {t.admin.newAssetHeading}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="asset-title"
                className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
              >
                {t.admin.assetTitleLabel}
              </label>
              <input
                id="asset-title"
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="asset-category"
                className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
              >
                {t.admin.assetCategoryLabel}
              </label>
              <select
                id="asset-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputStyle}
              >
                {assetCategories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="asset-file"
              className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
            >
              {t.admin.assetFileLabel}
            </label>
            <input
              id="asset-file"
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] file:mr-3 file:rounded-md file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#fe4702] dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 dark:file:bg-orange-950/50"
            />
            {file && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t.requestForm.fileSelected} {file.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="rounded-lg bg-[#fe4702] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
          >
            {isSaving ? t.admin.savingAsset : t.admin.saveAsset}
          </button>
        </form>
      )}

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
          {t.brandResources.loading}
        </p>
      )}

      {!loading && assets.length === 0 && !error && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.admin.emptyAssets}
        </div>
      )}

      {!loading && assets.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((asset) => (
            <article
              key={asset.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-[#161b26]"
            >
              <div className="flex h-36 items-center justify-center overflow-hidden rounded-xl bg-[#F4F5F7] dark:bg-[#0d1117]">
                <img
                  src={asset.file_url}
                  alt={asset.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2"
                />
              </div>

              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#111827] dark:text-white">
                  {asset.title}
                </h2>
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  {t.brandResources.categories[asset.category] || asset.category}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <a
                  href={asset.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#fe4702] hover:underline"
                >
                  {t.brandResources.viewDownload} →
                </a>

                <button
                  type="button"
                  onClick={() => setAssetToDelete(asset)}
                  className="text-xs font-semibold text-red-600 hover:underline dark:text-red-400"
                >
                  {t.admin.deleteBtn}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(assetToDelete)}
        title={t.confirm.deleteAssetTitle}
        message={assetToDelete ? t.confirm.deleteAssetMsg(assetToDelete.title) : ""}
        onConfirm={confirmDelete}
        onCancel={() => setAssetToDelete(null)}
      />
    </div>
  );
}

export default BrandAssets;
