"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, { useState } from "react";


interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.div
      // IMPORTANT: Change this to class of `fixed` if you want the navbar to be fixed
      className={cn("sticky inset-x-0 top-4 z-40 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: "blur(14px)",
        boxShadow: visible
          ? "0 12px 36px -8px rgba(20, 10, 28, 0.7), 0 0 0 1px rgba(127, 99, 159, 0.25), 0 0 24px rgba(224, 174, 208, 0.08)"
          : "0 4px 20px -2px rgba(20, 10, 28, 0.4), 0 0 0 1px rgba(127, 99, 159, 0.18)",
        width: visible ? "68%" : "100%",
        y: visible ? 12 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 30,
      }}
      style={{
        maxWidth: "1140px",
        minWidth: "620px",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full flex-row items-center justify-between self-start rounded-full px-5 py-2.5 lg:flex transition-colors duration-300",
        visible
          ? "bg-[#25142E]/85 border border-[#7F639F]/30"
          : "bg-[#25142E]/60 border border-[#7F639F]/20",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-1 text-sm font-medium transition duration-200 lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => (
        <a
          key={`link-${idx}`}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-1.5 text-xs uppercase tracking-[0.14em] text-white/80 transition-colors duration-200 hover:text-white"
        >
          {hovered === idx && (
            <motion.div
              layoutId="nav-hovered"
              className="absolute inset-0 h-full w-full rounded-full bg-[#7F639F]/25 border border-[#E0AED0]/30"
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: "blur(14px)",
        boxShadow: visible
          ? "0 12px 30px -6px rgba(20, 10, 28, 0.7), 0 0 0 1px rgba(127, 99, 159, 0.28)"
          : "0 4px 16px -2px rgba(20, 10, 28, 0.4), 0 0 0 1px rgba(127, 99, 159, 0.2)",
        width: visible ? "94%" : "100%",
        paddingRight: "16px",
        paddingLeft: "16px",
        borderRadius: "9999px",
        y: visible ? 8 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 30,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-1.5rem)] flex-col items-center justify-between px-4 py-2.5 lg:hidden transition-colors duration-300",
        visible
          ? "bg-[#25142E]/90 border border-[#7F639F]/35"
          : "bg-[#25142E]/70 border border-[#7F639F]/25",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-2xl bg-[#25142E]/95 backdrop-blur-xl px-6 py-6 border border-[#7F639F]/35 shadow-[0_16px_40px_-10px_rgba(20,10,28,0.9),0_0_30px_rgba(127,99,159,0.15)]",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = React.forwardRef<
  HTMLButtonElement,
  {
    isOpen: boolean;
    onClick: () => void;
    controlsId?: string;
  }
>(({ isOpen, onClick, controlsId }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      className="flex h-9 w-9 max-sm:h-11 max-sm:w-11 max-sm:min-h-11 max-sm:min-w-11 items-center justify-center rounded-full text-white transition-transform duration-150 hover:text-[#E0AED0] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0AED0] touch-manipulation select-none [-webkit-tap-highlight-color:transparent] cursor-pointer"
    >
      {isOpen ? (
        <IconX className="h-5 w-5" aria-hidden="true" />
      ) : (
        <IconMenu2 className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
});

MobileNavToggle.displayName = "MobileNavToggle";

export const NavbarLogo = () => {
  return (
    <Link
      href="/"
      className="relative z-20 mr-4 flex items-center gap-1.5 px-2 py-1 max-sm:min-h-11 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:text-[#E0AED0]"
    >
      <span>CELESTIAL</span>
      <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
    </Link>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.1em] relative cursor-pointer transition-all duration-200 inline-flex items-center justify-center text-center";

  const variantStyles = {
    primary:
      "bg-white text-[#25142E] hover:bg-[#E0AED0] hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_20px_rgba(255,255,255,0.25)]",
    secondary:
      "bg-transparent border border-[#7F639F]/40 text-white hover:border-[#E0AED0]/60 hover:text-white",
    dark:
      "bg-[#25142E] text-white border border-[#7F639F]/30 hover:border-[#E0AED0]/50",
    gradient:
      "bg-gradient-to-r from-[#E0AED0] to-[#7F639F] text-[#25142E] font-bold shadow-[0_0_20px_rgba(224,174,208,0.3)]",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
