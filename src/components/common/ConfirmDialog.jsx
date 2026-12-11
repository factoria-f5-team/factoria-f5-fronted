import { useEffect, useId, useRef } from "react";
import { useLanguage } from "../../context/LanguageContext";

function ConfirmDialog({ isOpen, title, message, confirmLabel, onConfirm, onCancel }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const { t } = useLanguage();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleClose() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const choice = dialog.returnValue;
    dialog.returnValue = "";

    if (choice === "confirm") {
      onConfirm();
    } else {
      onCancel();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-gray-200 bg-white p-6 text-[#111827] shadow-2xl dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-100"
    >
      <div className="space-y-3">
        <h1 id={titleId} className="text-lg font-bold">
          {title}
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-300 sm:text-sm">{message}</p>
      </div>

      <form method="dialog" className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          value="cancel"
          autoFocus
          className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base font-semibold text-[#111827] hover:bg-gray-100 dark:border-gray-600 dark:bg-[#1f2636] dark:text-gray-100 dark:hover:bg-gray-700 sm:min-h-0 sm:py-2 sm:text-sm"
        >
          {t.confirm.cancel}
        </button>
        <button
          value="confirm"
          className="min-h-[44px] rounded-lg bg-red-600 px-4 py-2.5 text-base font-semibold text-white hover:bg-red-700 sm:min-h-0 sm:py-2 sm:text-sm"
        >
          {confirmLabel || t.confirm.delete}
        </button>
      </form>
    </dialog>
  );
}

export default ConfirmDialog;
