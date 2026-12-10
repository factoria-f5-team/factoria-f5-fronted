// Calcula la urgencia de una petición según su fecha límite (YYYY-MM-DD)
export function getUrgencyInfo(dueDateStr) {
  if (!dueDateStr) return null;

  const [year, month, day] = dueDateStr.split("-").map(Number);
  if (!year || !month || !day) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(year, month - 1, day);
  dueDate.setHours(0, 0, 0, 0);

  const diffDays = Math.round((dueDate - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      key: "overdue",
      dotClass: "bg-red-600",
      badgeClass:
        "bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300 border border-red-200 dark:border-red-800",
    };
  }

  if (diffDays <= 1) {
    return {
      key: "urgent",
      dotClass: "bg-[#fe4702]",
      badgeClass:
        "bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300 border border-orange-200 dark:border-orange-800",
    };
  }

  if (diffDays <= 7) {
    return {
      key: "soon",
      dotClass: "bg-amber-500",
      badgeClass:
        "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
    };
  }

  return {
    key: "ok",
    dotClass: "bg-green-600",
    badgeClass:
      "bg-green-100 text-green-800 dark:bg-green-950/70 dark:text-green-300 border border-green-200 dark:border-green-800",
  };
}
