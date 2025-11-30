
import React from "react";

import { cn } from "../lib/utils";
import type { ButtonProps } from "../types";

const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  width,
  height,
  icon: Icon,
  iconPosition = "right",
  onClick,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        width: width || "auto",
        height: height || "auto",
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 font-medium transition-all duration-200 active:scale-[0.98]",

        variant === "primary" &&
          "bg-amber-950 text-white hover:bg-black/90 shadow-md",

        variant === "secondary" &&
          " bg-white/40 backdrop-blur-sm  text-black border border-black/20 hover:bg-black/5",

        className
      )}
    >
      {/* left icon */}
      {Icon && iconPosition === "left" && <Icon size={18} />}

      {label}

      {/* right icon */}
      {Icon && iconPosition === "right" && <Icon size={18} />}
    </button>
  );
};

export default Button;
