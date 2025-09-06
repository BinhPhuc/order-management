import { tableApiRequest } from "@/api-request/table";
import {
  CreateTableBodyType,
  UpdateTableBodyType,
} from "@/schema/table.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetTableList = () => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["tableList"],
    queryFn: async () => {
      const response = await tableApiRequest.getTableList();
      return response.payload.data;
    },
  });
  return { data: data ?? [], loading };
};

export const useAddTable = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: addTable,
  } = useMutation({
    mutationKey: ["addTable"],
    mutationFn: async (body: CreateTableBodyType) => {
      const response = await tableApiRequest.addTable(body);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tableList"] });
    },
  });
  return { data, loading, addTable };
};

export const useGetTableById = (id: number | undefined) => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["table", id],
    queryFn: async () => {
      const response = await tableApiRequest.getTableById(id as number);
      return response.payload.data;
    },
    enabled: id !== undefined,
  });
  return { data, loading };
};

export const useUpdateTable = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: updateTable,
  } = useMutation({
    mutationKey: ["updateTable"],
    mutationFn: async ({
      id,
      body,
    }: {
      id: number;
      body: UpdateTableBodyType;
    }) => {
      const response = await tableApiRequest.updateTable(id, body);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tableList"] });
    },
  });
  return { data, loading, updateTable };
};

export const useDeleteTable = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: deleteTable,
  } = useMutation({
    mutationKey: ["deleteTable"],
    mutationFn: async (id: number) => {
      const response = await tableApiRequest.deleteTable(id);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tableList"] });
    },
  });
  return { data, loading, deleteTable };
};
