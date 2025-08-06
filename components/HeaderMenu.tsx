"use client";
import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const HeaderMenu = () => {
  const pathname = usePathname();

  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-7 text-sm capitalize font-semibold text-lightColor">
      {headerData?.map((item) => (
        <Link
          key={item?.title}
          href={item?.href}
          className={`hover:text-shop-lightGreen hoverEffect relative group
              ${pathname === item?.href && "text-shop-lightGreen"}`}
        >
          {item?.title}
          <span
            className={`absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-shop-lightGreen group-hover:w-1/2 hoverEfffect group-hover:left-0
                ${pathname === item?.href && "w-1/2"}
                `}
          ></span>
          <span
            className={`absolute -bottom-0.5 right-1/2 w-0 h-0.5 bg-shop-lightGreen group-hover:w-1/2 hoverEfffect group-hover:right-0   ${
              pathname === item?.href && "w-1/2"
            }`}
          ></span>
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;
