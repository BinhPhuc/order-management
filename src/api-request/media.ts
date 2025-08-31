import http from "@/lib/http";
import { UploadImageResType } from "@/schema/media.schema";

export const mediaApiRequest = {
  uploadAvatar: (file: FormData) => http.post<UploadImageResType>("/media/upload", file),
};
