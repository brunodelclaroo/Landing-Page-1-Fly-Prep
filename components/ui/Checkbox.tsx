import { InputHTMLAttributes, ReactNode, forwardRef } from "react";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  children: ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ children, error, className = "", ...props }, ref) {
    return (
      <div className="flex flex-col gap-1.5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            ref={ref}
            type="checkbox"
            className={`peer sr-only ${className}`}
            aria-invalid={error ? true : undefined}
            {...props}
          />
          <span
            aria-hidden
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] border-white/30 text-white transition-[background-color,border-color] duration-200 peer-checked:border-orange-accent peer-checked:bg-orange-accent peer-checked:[&_svg]:scale-100 peer-checked:[&_svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-orange-accent/60"
          >
            <svg
              viewBox="0 0 12 10"
              className="h-3 w-3 scale-50 opacity-0 transition-[transform,opacity] duration-200"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 5.5 4.2 8.5 11 1.5" />
            </svg>
          </span>
          <span className="text-[14px] font-medium leading-normal text-text-secondary">
            {children}
          </span>
        </label>
        {error && <p className="text-[13px] text-[#FF6B6B]">{error}</p>}
      </div>
    );
  },
);
