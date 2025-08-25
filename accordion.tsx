import * as React from "react";

export const Accordion = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);

export const AccordionItem = ({ value, children }: { value: string; children: React.ReactNode }) => <div data-value={value} className="border-b border-slate-200">{children}</div>;

export const AccordionTrigger = ({ children }: { children: React.ReactNode }) => (
  <details className="group">
    <summary className="cursor-pointer list-none py-3 text-sm font-medium text-slate-900 hover:opacity-80">{children}</summary>
  </details>
);

// Simple content block following a <details> sibling pattern.
export const AccordionContent = ({ children }: { children: React.ReactNode }) => (
  <div className="py-2 text-sm text-slate-600">{children}</div>
);
