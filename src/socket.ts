"use client";

import env from "@/data/env/client";
import { getAccessTokenFromLocalStorage } from "@/lib/utils";
import { io } from "socket.io-client";

export const socket = io(env.NEXT_PUBLIC_API_ENDPOINT, {
  auth: {
    Authentication: `Bearer ${getAccessTokenFromLocalStorage()}`,
  },
});
