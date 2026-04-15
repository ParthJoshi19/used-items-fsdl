import { cn } from "../../lib/utils";

function Badge({ className, variant = "default", ...props }) {
  const styles = {
    default: "bg-slate-900 text-white",
    approved: "bg-emerald-100 text-emerald-700",
    pending: "bg-amber-100 text-amber-700",
    rejected: "bg-rose-100 text-rose-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
        styles[variant] || styles.default,
        className
      )}
      {...props}
    />
  );
}

export { Badge };
