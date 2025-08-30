"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import { useEffect } from "react";

const menuItems = [
  {
    title: "Món ăn",
    href: "/menu",
  },
  {
    title: "Đơn hàng",
    href: "/orders",
  },
  {
    title: "Đăng nhập",
    href: "/login",
    authRequired: false,
  },
  {
    title: "Quản lý",
    href: "/manage/dashboard",
    authRequired: true,
  },
];

export default function NavItems({ className }: { className?: string }) {
  const { isAuthenticated, checkAuthStatus } = useAuthStore();
  const pathname = usePathname();
  
  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus, pathname]);

  return menuItems.map((item) => {
    if (
      (item.authRequired === true && !isAuthenticated) ||
      (item.authRequired === false && isAuthenticated)
    ) {
      return null;
    }

    return (
      <Link href={item.href} key={item.href} className={className}>
        {item.title}
      </Link>
    );
  });
}
