export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-(--radius-card) border border-line bg-white p-6 ${className}`}
    >
      {children}
    </div>
  );
}
