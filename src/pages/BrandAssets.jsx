import { useState, useEffect, useRef } from "react";
import { getAssets, createAsset, deleteAsset } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/common/ConfirmDialog";

const inputStyle =
  "min-h-[48px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#fe4702] focus:outline-none dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-100 sm:min-h-[44px] sm:text-sm";

const filterKeys = ["all", "logo", "template", "photo", "guide"];

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function BrandAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [assetToDelete, setAssetToDelete] = useState(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("logo");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);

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

  // Limpia la URL temporal de vista previa si el componente se desmonta
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleSelectFile(selectedFile) {
    if (!selectedFile) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selectedFile);
    setPreviewUrl(
      selectedFile.type.startsWith("image/") ? URL.createObjectURL(selectedFile) : ""
    );
    setError("");
  }

  function handleClearFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      handleSelectFile(droppedFile);
    }
  }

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
      handleClearFile();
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

  const visibleAssets =
    activeFilter === "all" ? assets : assets.filter((item) => item.category === activeFilter);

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
          className="min-h-[44px] w-full rounded-lg bg-[#fe4702] px-4 py-2.5 text-base font-semibold text-white hover:bg-orange-600 sm:min-h-0 sm:w-auto sm:text-sm"
        >
          {showForm ? t.admin.closeForm : t.admin.uploadAsset}
        </button>
      </div>

      {/* Formulario para subir un archivo desde el ordenador y elegir su categoría de Recursos */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#161b26]"
        >
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            {t.admin.newAssetHeading}
          </h2>

          {/* Título */}
          <div className="space-y-1.5">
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
              placeholder={t.admin.assetTitlePlaceholder}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Selector visual de tipo de recurso (coincide 1:1 con las pestañas de /resources) */}
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-[#111827] dark:text-gray-100">
              {t.admin.assetCategoryLabel}
            </legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {assetCategories.map((cat) => {
                const isSelected = category === cat.value;
                return (
                  <div
                    key={cat.value}
                    className={`flex items-center gap-2 rounded-xl border p-3 transition ${
                      isSelected
                        ? "border-[#fe4702] bg-orange-50 dark:bg-orange-950/40"
                        : "border-gray-300 bg-white dark:border-gray-600 dark:bg-[#1f2636]"
                    }`}
                  >
                    <input
                      id={`asset-cat-${cat.value}`}
                      type="radio"
                      name="asset-category"
                      value={cat.value}
                      checked={isSelected}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-4 w-4 accent-[#fe4702]"
                    />
                    <label
                      htmlFor={`asset-cat-${cat.value}`}
                      className="w-full cursor-pointer text-xs font-semibold text-[#111827] dark:text-gray-100"
                    >
                      {cat.label}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Zona de subida de archivo desde el ordenador + vista previa instantánea */}
          <div className="space-y-2">
            <label
              htmlFor="asset-file"
              className="block text-xs font-semibold text-[#111827] dark:text-gray-100"
            >
              {t.admin.assetFileLabel}
            </label>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-xl border-2 border-dashed p-5 text-center transition ${
                isDragging
                  ? "border-[#fe4702] bg-orange-50/70 dark:bg-orange-950/30"
                  : "border-gray-300 bg-[#F4F5F7] dark:border-gray-600 dark:bg-[#0d1117]"
              }`}
            >
              <input
                ref={fileInputRef}
                id="asset-file"
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => handleSelectFile(e.target.files?.[0] || null)}
                className="w-full cursor-pointer text-sm text-[#111827] file:mr-3 file:rounded-lg file:border-0 file:bg-[#fe4702] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-orange-600 dark:text-gray-100"
              />
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {t.admin.dropzonePrompt}
              </p>
            </div>

            {file && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-[#F4F5F7] p-3 dark:border-gray-700 dark:bg-[#1f2636]">
                <div className="flex items-center gap-3">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={file.name}
                      className="h-14 w-14 rounded-lg border border-gray-200 bg-white object-contain p-1 dark:border-gray-600 dark:bg-[#0d1117]"
                    />
                  ) : (
                    <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#fe4702] text-xs font-bold text-white">
                      PDF
                    </span>
                  )}

                  <div className="text-xs">
                    <p className="font-semibold text-[#111827] dark:text-white">{file.name}</p>
                    <p className="text-gray-500 dark:text-gray-400">
                      {formatFileSize(file.size)} · {t.brandResources.categories[category]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClearFile}
                  className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:bg-transparent dark:text-red-400"
                >
                  {t.admin.removeFile}
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="min-h-[48px] w-full rounded-lg bg-[#fe4702] px-5 py-2.5 text-base font-semibold text-white hover:bg-orange-600 disabled:opacity-60 sm:min-h-0 sm:w-auto sm:text-sm"
          >
            {isSaving ? t.admin.savingAsset : t.admin.saveAsset}
          </button>
        </form>
      )}

      {/* Filtros por categoría iguales al panel público /resources */}
      {!loading && assets.length > 0 && (
        <div role="group" aria-label={t.admin.assetsTitle} className="flex flex-wrap gap-2">
          {filterKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveFilter(key)}
              aria-pressed={activeFilter === key}
              className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:min-h-0 sm:py-1.5 sm:text-xs ${
                activeFilter === key
                  ? "bg-[#fe4702] text-white"
                  : "border border-gray-300 bg-white text-[#111827] hover:border-[#fe4702] hover:text-[#fe4702] dark:border-gray-600 dark:bg-[#161b26] dark:text-gray-100"
              }`}
            >
              {t.brandResources.filterLabels[key]}
            </button>
          ))}
        </div>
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

      {!loading && assets.length > 0 && visibleAssets.length === 0 && !error && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.brandResources.emptyCategory}
        </div>
      )}

      {!loading && visibleAssets.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAssets.map((asset) => (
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
                  className="py-1 text-sm font-semibold text-[#fe4702] hover:underline sm:py-0 sm:text-xs"
                >
                  {t.brandResources.viewDownload} →
                </a>

                <button
                  type="button"
                  onClick={() => setAssetToDelete(asset)}
                  className="py-1 text-sm font-semibold text-red-600 hover:underline dark:text-red-400 sm:py-0 sm:text-xs"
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
