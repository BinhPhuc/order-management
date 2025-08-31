import http from "@/lib/http";
import { AccountResType } from "@/schema/account.schema";

export const userApiRequest = {
  getProfile: () => http.get<AccountResType>("/accounts/me"),
};
