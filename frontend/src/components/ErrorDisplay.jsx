export default function ErrorDisplay({ error }) {
  if (!error) return null;

  return (
    <div className="glass-card p-5 border-red-500/30 animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="font-semibold text-red-400">Request Failed</h3>
          <p className="text-sm text-gray-400 mt-1">{error}</p>
        </div>
      </div>
    </div>
  );
}
