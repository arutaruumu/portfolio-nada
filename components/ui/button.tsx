import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "light";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group relative appearance-none border-none bg-none p-2 font-bold uppercase text-sm tracking-wide cursor-pointer select-none transition-all duration-150 mb-5",
          variant === "default"
            ? "[--background-color:#0f1923] [--border-color:#7D8082] [--button-background-color:#ece8e1] [--highlight-color:#ff4655] [--button-text-color:var(--background-color)] [--button-text-color-hover:var(--button-background-color)] [--button-bits-color:var(--background-color)] [--button-bits-color-hover:var(--button-background-color)]"
            : "[--background-color:#0f1923] [--border-color:#7D8082] [--button-background-color:var(--background-color)] [--highlight-color:#ff4655] [--button-text-color:var(--highlight-color)] [--button-text-color-hover:#ece8e1] [--button-inner-border-color:var(--highlight-color)] [--button-bits-color:var(--background-color)] [--button-bits-color-hover:#ece8e1]",
          className
        )}
        {...props}
      >
        {/* wrapper border supaya bisa di-scale */}
        <span className="absolute inset-0 pointer-events-none transition-transform duration-200 ease-out group-hover:scale-105">
          {/* border atas */}
          <span className="absolute inset-x-0 top-0 h-[calc(40%-5px)] border border-[color:var(--border-color)] border-b-0"></span>
          {/* border bawah */}
          <span className="absolute inset-x-0 bottom-0 h-[calc(40%-5px)] border border-[color:var(--border-color)] border-t-0"></span>
        </span>

        {/* inner */}
        <span className="btn__inner relative block bg-[color:var(--button-background-color)] px-8 py-5 overflow-hidden shadow-[inset_0_0_0_1px_var(--button-inner-border-color,transparent)]">
          {/* bit kiri atas */}
          <span className="absolute top-0 left-0 w-[2px] h-[2px] bg-[color:var(--button-bits-color)]"></span>

          {/* bit kanan bawah */}
          <span className="absolute right-0 bottom-0 w-[4px] h-[4px] bg-[color:var(--button-bits-color)] transition-all duration-200 group-hover:bg-[color:var(--button-bits-color-hover)]"></span>

          {/* slide highlight */}
          <span className="absolute top-0 bottom-[-1px] left-[-8px] w-0 bg-[color:var(--highlight-color)] -skew-x-[15deg] transition-all duration-200 group-hover:w-[calc(100%+15px)]"></span>

          {/* text */}
          <span className="relative z-10 text-[color:var(--button-text-color)] group-hover:text-[color:var(--button-text-color-hover)]">
            {children}
          </span>
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
