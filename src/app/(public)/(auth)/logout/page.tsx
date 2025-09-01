"use client";
import { useLogout } from "@/hooks/auth-hook";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";

export default function LogoutPage() {
  const { logout } = useLogout();
  const ref = useRef<any>(null);
  const router = useRouter();
  useEffect(() => {
    if (ref.current) {
      return;
    }
    ref.current = logout;
    logout().then(() => {
      router.push("/login");
      setTimeout(() => {
        ref.current = null;
      }, 1000);
    });
  }, [logout, router]);
  return <div>LogoutPage</div>;
}
