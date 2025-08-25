import * as React from "react";

export const Badge = ({ className = "", variant = "default", ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "secondary" }) => {
  const styles =
    variant === "secondary"
      ? "border border-slate-300 bg-white text-slate-700"
      : "bg-slate-900 text-white";
  return <span className={["inline-block text-xs rounded-full px-2 py-1", styles, className].join(" ")} {...props} />;
};
