import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "secondary";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", asChild, variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2";
    const styles =
      variant === "secondary"
        ? "bg-white border border-slate-200 text-slate-900 hover:bg-slate-50"
        : "bg-[var(--brand-orange)] text-white hover:opacity-95";
    if (asChild) {
      // @ts-ignore
      return React.cloneElement(props.children as any, {
        className: [base, styles, className].join(" "),
      });
    }
    return <button ref={ref} className={[base, styles, className].join(" ")} {...props} />;
  }
);
Button.displayName = "Button";
