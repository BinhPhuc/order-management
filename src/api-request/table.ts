import http from "@/lib/http";
import {
  CreateTableBodyType,
  TableListResType,
  TableResType,
  UpdateTableBodyType,
} from "@/schema/table.schema";

export const tableApiRequest = {
  addTable: (data: CreateTableBodyType) =>
    http.post<TableResType>("/tables", data),

  getTableList: () => http.get<TableListResType>("/tables"),

  getTableById: (id: number) => http.get<TableResType>(`/tables/${id}`),

  updateTable: (id: number, data: UpdateTableBodyType) =>
    http.put<TableResType>(`/tables/${id}`, data),

  deleteTable: (id: number) => http.delete<TableResType>(`/tables/${id}`),
};
