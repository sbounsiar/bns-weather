// Skeleton Card

const LoadingSkeleton = () => {
  return (
    <div className="space-y-6! mt-6! mb-6!">
      {/* ===== MAIN WEATHER CARD ===== */}
      <div className="glass center-col p-6! rounded-xl animate-pulse">
        {/* City */}
        <div className="h-6 w-40 bg-white/20 rounded mb-3!" />

        {/* Date */}
        <div className="h-4 w-32 bg-white/20 rounded mb-6!" />

        {/* Icon */}
        <div className="h-28 w-28 bg-white/20 rounded-full mb-6!" />

        {/* Temperature */}
        <div className="h-10 w-24 bg-white/20 rounded mb-3!" />

        {/* Condition */}
        <div className="h-5 w-36 bg-white/20 rounded mb-6" />

        {/* Feels like */}
        <div className="flex! items-center! gap-2!">
          <div className="h-5 w-5 bg-white/20 rounded" />
          <div className="h-4 w-48 bg-white/20 rounded" />
        </div>
      </div>

      {/* ===== STATS GRID ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="stat-box">
            <div className="stat-value">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-white/20 rounded" />
                <div className="h-4 w-16 bg-white/20 rounded" />
              </div>
            </div>
            <div className="stat-label">
              <div className="h-3 w-20 bg-white/20 rounded mt-2" />
            </div>
          </div>
        ))}
      </div>

      {/* ===== FORECAST ===== */}
      <div className="glass grid grid-cols-2 sm:grid-cols-5 gap-2 animate-pulse">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="stat-box-grid">
            {/* Day */}
            <div className="h-3 w-12 bg-white/20 rounded" />

            {/* Icon */}
            <div className="h-10 w-10 bg-white/20 rounded-full my-3! mx-auto!" />

            {/* Temp */}
            <div className="h-3 w-10 bg-white/20 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeleton;
