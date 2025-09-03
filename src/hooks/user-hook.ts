import { userApiRequest } from "@/api-request/user";
import {
  ChangePasswordBodyType,
  CreateEmployeeAccountBodyType,
  UpdateEmployeeAccountBodyType,
  UpdateMeBodyType,
} from "@/schema/account.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useFetchProfile = () => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await userApiRequest.getProfile();
      return response.payload.data;
    },
  });
  return { data, loading };
};

export const useSetProfile = () => {
  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationFn: async (data: UpdateMeBodyType) => {
      const response = await userApiRequest.updateProfile(data);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });
  return { updateProfile: mutateAsync };
};

export const useChangePassword = () => {
  const { mutateAsync } = useMutation({
    mutationFn: async (data: ChangePasswordBodyType) => {
      const response = await userApiRequest.changePassword(data);
      return response.payload;
    },
  });
  return { changePassword: mutateAsync };
};

export const useFetchAccountList = () => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["accountList"],
    queryFn: async () => {
      const response = await userApiRequest.listAccounts();
      return response.payload.data;
    },
  });
  return { data, loading };
};

export const useAddEmployee = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync,
  } = useMutation({
    mutationFn: async (data: CreateEmployeeAccountBodyType) => {
      const response = await userApiRequest.addEmployee(data);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["accountList"],
      });
    },
  });
  return { data, loading, addEmployee: mutateAsync };
};

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync,
  } = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: UpdateEmployeeAccountBodyType;
    }) => {
      const response = await userApiRequest.updateEmployee(id, data);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["accountList"],
      });
    },
  });
  return { data, loading, updateEmployee: mutateAsync };
};

export const useFetchAccountById = (id: number | undefined) => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["account", id],
    queryFn: async () => {
      const response = await userApiRequest.getEmployee(id as number);
      return response.payload.data;
    },
    enabled: id !== undefined,
  });
  return { data, loading };
};

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationFn: async (id: number) => {
      const response = await userApiRequest.deleteEmployee(id);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["accountList"],
      });
    },
  });
  return { deleteEmployee: mutateAsync };
};
