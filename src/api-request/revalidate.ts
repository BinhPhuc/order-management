import http from "@/lib/http";

export const revalidateApiRequest = {
  revalidate: (tag: string) => http.get(`/revalidate?tag=${tag}`),
};
