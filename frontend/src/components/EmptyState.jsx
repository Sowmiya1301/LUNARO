function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Icon size={26} />
      </span>
      <h3 className="text-base font-bold text-ink">{title}</h3>
      {text && (
        <p className="max-w-sm text-sm font-medium text-ink-muted">{text}</p>
      )}
      {action}
    </div>
  );
}

export default EmptyState;
