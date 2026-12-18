
export default function ManagementPage() {
  return (
    <div>
      <p className="text-sm font-medium uppercase tracking-[2px] text-[#A18432]">
        Nagar Boutique Management
      </p>

      <h1 className="mt-3 font-serif text-4xl md:text-5xl">
        Overview
      </h1>

      <p className="mt-3 text-sm text-[#777064]">
        A practical view of the store today.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Shop-owned stock", value: "48 pieces" },
          { label: "Retail sales today", value: "₹7,000" },
          { label: "Pending tailoring jobs", value: "3 jobs" },
          { label: "Expenses recorded", value: "₹1,200" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5"
          >
            <p className="text-sm text-[#777064]">{item.label}</p>
            <h2 className="mt-4 text-3xl font-semibold">{item.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
