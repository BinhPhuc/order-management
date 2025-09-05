"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import { useEffect } from "react";
import { Role } from "@/constants/type";
import { RoleType } from "../../../types/jwt.types";
import { useAppContext } from "@/components/app-provider";

const menuItems: {
  title: string;
  href: string;
  role?: RoleType[];
  hideWhenLogin?: boolean;
}[] = [
  {
    title: "Trang chủ",
    href: "/",
  },
  {
    title: "Menu",
    href: "/guest/menu",
    role: [Role.Guest],
  },
  {
    title: "Đơn hàng",
    href: "/guest/orders",
    role: [Role.Guest],
  },
  {
    title: "Đăng nhập",
    href: "/login",
    hideWhenLogin: true,
  },
  {
    title: "Quản lý",
    href: "/manage/dashboard",
    role: [Role.Owner, Role.Employee],
  },
];

export default function NavItems({ className }: { className?: string }) {
  // const { isAuthenticated, checkAuthStatus } = useAuthStore();
  // const pathname = usePathname();

  // useEffect(() => {
  //   checkAuthStatus();
  // }, [checkAuthStatus, pathname]);
  const { role } = useAppContext();

  return menuItems.map((item) => {
    const isAuth = item.role && role && item.role.includes(role);
    const canShow =
      (item.role === undefined && !item.hideWhenLogin) ||
      (item.hideWhenLogin && !role);
    if (isAuth || canShow) {
      return (
        <Link href={item.href} key={item.href} className={className}>
          {item.title}
        </Link>
      );
    }

    return null;
  });
}
