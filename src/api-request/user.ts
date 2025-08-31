import http from "@/lib/http";
import { AccountResType, UpdateMeBodyType } from "@/schema/account.schema";

export const userApiRequest = {
  getProfile: () => http.get<AccountResType>("/accounts/me"),
  updateProfile: (data: UpdateMeBodyType) =>
    http.put<AccountResType>("/accounts/me", data),
};
