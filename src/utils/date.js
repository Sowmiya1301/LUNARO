export const toKey = (date = new Date()) => date.toLocaleDateString("en-CA");

export const formatDate = (key) => {
  if (!key) return "No date";
  if (key === toKey()) return "Today";
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
};
