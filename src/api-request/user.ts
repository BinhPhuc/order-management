import http from "@/lib/http";
import {
  AccountListResType,
  AccountResType,
  ChangePasswordBodyType,
  CreateEmployeeAccountBodyType,
  UpdateEmployeeAccountBodyType,
  UpdateMeBodyType,
} from "@/schema/account.schema";

export const userApiRequest = {
  getProfile: () => http.get<AccountResType>("/accounts/me"),

  updateProfile: (data: UpdateMeBodyType) =>
    http.put<AccountResType>("/accounts/me", data),

  changePassword: (data: ChangePasswordBodyType) =>
    http.put<AccountResType>("/accounts/change-password", data),

  listAccounts: () => http.get<AccountListResType>("/accounts"),

  addEmployee: (data: CreateEmployeeAccountBodyType) =>
    http.post<AccountResType>("/accounts", data),

  updateEmployee: (id: number, data: UpdateEmployeeAccountBodyType) =>
    http.put<AccountResType>(`/accounts/detail/${id}`, data),

  getEmployee: (id: number) =>
    http.get<AccountResType>(`/accounts/detail/${id}`),

  deleteEmployee: (id: number) =>
    http.delete<AccountResType>(`/accounts/detail/${id}`),
};
