"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  isLoading?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-8 min-h-11 text-[15px] font-semibold transition-[filter,transform,border-color,opacity] duration-150";

const variants: Record<ButtonVariant, string> = {
  primary:
    "text-white bg-gradient-to-r from-orange-accent to-[#FF8B4A] shadow-[0_8px_24px_rgba(247,115,53,0.4)] enabled:hover:brightness-110",
  secondary:
    "text-white bg-transparent border border-white/20 enabled:hover:border-orange-accent",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  isLoading = false,
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled) || isLoading;
  const disabledStyle = isLoading
    ? "disabled:opacity-80 disabled:cursor-wait"
    : "disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <motion.button
      whileHover={{ scale: isDisabled ? 1 : 1.02 }}
      whileTap={{ scale: isDisabled ? 1 : 0.98 }}
      className={`${base} ${variants[variant]} ${disabledStyle} ${className}`}
      disabled={isDisabled}
      {...(props as Record<string, unknown>)}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      ) : (
        children
      )}
    </motion.button>
  );
}
