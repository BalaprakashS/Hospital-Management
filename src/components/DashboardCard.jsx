// Reusable statistic card for dashboards.
// Props: icon (component), label, value, tint (tailwind bg class), trend (optional string)
export default function DashboardCard({ icon: Icon, label, value, tint = 'bg-clinical', trend }) {
  return (
    <div className="card p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-soft transition-all duration-300">
      <div className={`${tint} text-white rounded-xl w-12 h-12 flex items-center justify-center text-xl shrink-0`}>
        <Icon />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-slate-500 truncate">{label}</p>
        <p className="text-2xl font-display font-bold text-navy">{value}</p>
        {trend && <p className="text-xs text-pulse font-medium mt-0.5">{trend}</p>}
      </div>
    </div>
  )
}
