import { mediaApiRequest } from "@/api-request/media";
import { useMutation } from "@tanstack/react-query";

export const useUploadAvatar = () => {
  const {
    data,
    isPending: loading,
    mutateAsync,
  } = useMutation({
    mutationKey: ["upload-avatar"],
    mutationFn: async (file: FormData) => {
      const response = await mediaApiRequest.uploadAvatar(file);
      return response.payload.data;
    },
  });
  return { data, loading, uploadAvatar: mutateAsync };
};
