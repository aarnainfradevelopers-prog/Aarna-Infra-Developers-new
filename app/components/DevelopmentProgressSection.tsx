export type ProgressRow = {
  work: string;
  status: string;
  verifiedDate: string;
};

type DevelopmentProgressSectionProps = {
  projectName: string;
  lastVerified: string;
  items: ProgressRow[];
};

export default function DevelopmentProgressSection({
  projectName,
  lastVerified,
  items,
}: DevelopmentProgressSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 pt-6 sm:px-8 lg:px-12">
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
        <div className="border-b border-black/10 bg-[#EFF3EF]/70 px-6 py-5 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#405448]">
              Site Progress Tracker
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#292321]">
              {projectName} — Development Work &amp; Verification
            </h2>
          </div>
          <span className="mt-2 inline-block text-xs font-semibold text-[#5D554F] sm:mt-0">
            Last Verified: {lastVerified}
          </span>
        </div>
        <div className="grid divide-y divide-black/10 sm:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
          {items.map((item) => (
            <div
              key={item.work}
              className="border-b border-r border-black/10 p-5"
            >
              <p className="text-sm font-bold text-[#292321]">{item.work}</p>
              <p className="mt-1 text-sm font-semibold text-[#405448]">
                {item.status}
              </p>
              <p className="mt-1 text-xs text-[#857A70]">{item.verifiedDate}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
