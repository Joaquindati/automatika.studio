import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  /** Abre en otra pestaña (WhatsApp). */
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variantStyles = {
  // Verde 700 para el fondo: con texto blanco pasa AA (el #22c55e da 2,3:1, ver BRAND-MANUAL y brand-brief).
  primary:
    "bg-primary-700 text-white hover:bg-primary-800 shadow-lg shadow-primary/25 hover:shadow-primary/40",
  secondary:
    "bg-transparent text-primary-700 border-2 border-primary-700 hover:bg-primary-700 hover:text-white",
  outline:
    "bg-white/70 text-neutral-900 border-2 border-neutral-200 hover:border-primary hover:text-primary-700",
  white:
    "bg-white text-primary-700 hover:bg-neutral-50 shadow-lg",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  external = false,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
  const styles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={styles} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {children}
    </button>
  );
}
