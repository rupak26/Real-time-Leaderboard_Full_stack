const StatsCard = ({ icon, label, value, subtitle }) => {
  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-white/10 rounded-lg">
          {icon}
        </div>
      </div>
      <p className="text-white/60 text-sm font-medium uppercase tracking-wider">{label}</p>
      <p className="text-4xl font-bold text-white my-2">{value}</p>
      {subtitle && (
        <p className="text-white/40 text-xs">{subtitle}</p>
      )}
    </div>
  )
}

export default StatsCard