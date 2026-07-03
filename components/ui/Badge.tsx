interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "new" | "sale";
  className?: string;
}

const variantStyles = {
  default: "bg-stone-900 text-white",
  new: "bg-emerald-600 text-white",
  sale: "bg-red-600 text-white",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
