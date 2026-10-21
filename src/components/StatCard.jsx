function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4">
      <div
        className={`flex h-[46px] items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={22} />
      </div>
      <div className="text-[13px] font-medium text-ink-muted">
        <p>{label}</p>
        <p className="text-[26px] font-bold leading-tight text-pink-100">
          {value}
        </p>
      </div>
    </div>
  );
}

export default StatCard;
