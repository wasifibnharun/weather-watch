export default function LoadingSkeleton() {
  return (
    <div className="mt-6 rounded-3xl bg-white/10 backdrop-blur-xl p-8 border border-white/20 shadow-2xl animate-pulse">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 w-40 bg-white/20 rounded-lg"></div>
        <div className="h-6 w-24 bg-white/20 rounded-full"></div>
      </div>
      <div className="flex flex-col items-center my-6">
        <div className="w-24 h-24 bg-white/20 rounded-full mb-4"></div>
        <div className="h-16 w-32 bg-white/20 rounded-xl mb-3"></div>
        <div className="h-6 w-28 bg-white/20 rounded-lg"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-20 bg-white/10 rounded-xl"></div>
        ))}
      </div>
    </div>
  );
}
