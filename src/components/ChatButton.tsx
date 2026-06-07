"use client";

import { ComponentPropsWithoutRef } from "react";
import { openTawkToChat } from "@/lib/tawk";

type ChatButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "header";
};

const variants = {
  primary:
    "bg-[linear-gradient(135deg,#f7cf6a_0%,#ff8a3d_42%,#d62446_100%)] text-black shadow-[0_0_38px_rgba(245,166,35,0.35)] hover:shadow-[0_0_48px_rgba(245,166,35,0.55)]",
  secondary:
    "border border-amber-300/35 bg-white/5 text-amber-100 hover:border-amber-200/70 hover:bg-amber-100/10",
  header:
    "border border-amber-300/40 bg-amber-300/10 text-amber-100 shadow-[0_0_24px_rgba(245,166,35,0.18)] hover:bg-amber-300/20",
};

export function ChatButton({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ChatButtonProps) {
  return (
    <button
      {...props}
      type={type}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) {
          openTawkToChat();
        }
      }}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${variants[variant]} ${className}`}
    >
      <span aria-hidden="true" className="text-base leading-none">
        +
      </span>
      {children}
    </button>
  );
}
