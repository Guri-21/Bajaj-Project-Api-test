export default function SummaryCard({ summary }) {
  const stats = [
    {
      label: 'Trees',
      value: summary.total_trees,
      color: 'from-emerald-500 to-teal-500',
      icon: '🌳',
    },
    {
      label: 'Cycles',
      value: summary.total_cycles,
      color: 'from-amber-500 to-orange-500',
      icon: '🔄',
    },
    {
      label: 'Largest Root',
      value: summary.largest_tree_root || '—',
      color: 'from-violet-500 to-purple-500',
      icon: '👑',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="glass-card p-5 flex items-center gap-4 group hover:bg-white/10 transition-all duration-300"
        >
          <div className="text-3xl">{stat.icon}</div>
          <div>
            <div className="text-xs uppercase tracking-widest text-gray-500 font-medium">
              {stat.label}
            </div>
            <div
              className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
            >
              {stat.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
