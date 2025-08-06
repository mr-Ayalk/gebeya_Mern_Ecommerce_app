import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const Logo = ({
  className,
  spanDesign,
}: {
  className?: string;
  spanDesign?: string;
}) => {
  return (
    <Link href={"/"}>
      <h2
        className={cn(
          "text-2xl text-shop-darkGreen font-black tracking-wider uppercase hover:text-shop-lightGreen hoverEffect group font-sans",
          className
        )}
      >
        <span
          className={cn(
            "text-shop-lightGreen group-hover:text-shop-darkGreen hoverEffect",
            spanDesign
          )}
        >
          G
        </span>
        ebeya
      </h2>
    </Link>
  );
};

export default Logo;
