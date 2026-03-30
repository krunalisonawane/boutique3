interface SellerStatsCardProps {
  label: string;
  value: string | number;
  detail: string;
}

export function SellerStatsCard({ label, value, detail }: SellerStatsCardProps) {
  return (
    <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-black/45">{label}</p>
      <p
        className="mt-4 text-3xl text-black"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        {value}
      </p>
      <p className="mt-2 text-sm text-black/60">{detail}</p>
    </div>
  );
}
