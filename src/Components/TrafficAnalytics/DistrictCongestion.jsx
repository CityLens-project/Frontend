export default function DistrictCongestion({ data, currentTime }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-[#1E2F50]">
        Congestion by district
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Demo snapshot · Updated at {currentTime}
      </p>

      <div className="mt-5 space-y-5">
        {data.map((district) => (
          <div key={district.name}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-[#1E2F50]">
                {district.name}
              </span>
              <span className="text-xs font-medium text-[#1E2F50]">
                {district.value}%
              </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${district.color}`}
                style={{ width: `${district.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
