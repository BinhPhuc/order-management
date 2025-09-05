import http from "@/lib/http";
import { LogoutBodyType } from "@/schema/auth.schema";
import {
  GuestCreateOrdersBodyType,
  GuestCreateOrdersResType,
  GuestGetOrdersResType,
  GuestLoginBodyType,
  GuestLoginResType,
} from "@/schema/guest.schema";

export const guestApiRequest = {
  sLogin: (body: GuestLoginBodyType) =>
    http.post<GuestLoginResType>("/guest/auth/login", body),

  login: (body: GuestLoginBodyType) =>
    http.post<GuestLoginResType>("/api/guest/auth/login", body, {
      baseUrl: "",
    }),

  sLogout: (body: LogoutBodyType & { accessToken: string }) =>
    http.post(
      "/guest/auth/logout",
      { refreshToken: body.refreshToken },
      {
        headers: {
          Authorization: `Bearer ${body.accessToken}`,
        },
      }
    ),

  logout: () =>
    http.post("/api/guest/auth/logout", null, {
      baseUrl: "",
    }),

  createOrder: (body: GuestCreateOrdersBodyType) =>
    http.post<GuestCreateOrdersResType>("/guest/orders", body),

  getOrderList: () => http.get<GuestGetOrdersResType[]>("/guest/orders"),
};
