"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UpdateMeBody, UpdateMeBodyType } from "@/schema/account.schema";
import { useEffect, useRef, useState } from "react";
import { useUploadAvatar } from "@/hooks/media-hook";
import { useFetchProfile, useSetProfile } from "@/hooks/user-hook";
import { userApiRequest } from "@/api-request/user";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

export default function UpdateProfileForm() {
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const { data: profileData } = useFetchProfile();
  const { updateProfile } = useSetProfile();
  const { uploadAvatar } = useUploadAvatar();
  console.log(profileData);
  const form = useForm<UpdateMeBodyType>({
    resolver: zodResolver(UpdateMeBody),
    defaultValues: {
      name: "",
      avatar: undefined,
    },
  });
  useEffect(() => {
    if (profileData) {
      form.reset({
        name: profileData.name || "",
        avatar: profileData.avatar ?? undefined,
      });
    }
  }, [profileData, form]);
  const avatar = form.getValues("avatar");
  const name = form.getValues("name");
  const previewAvatar = file ? URL.createObjectURL(file) : avatar;

  const onSubmit: SubmitHandler<UpdateMeBodyType> = async (
    data: UpdateMeBodyType
  ) => {
    try {
      let body = data;
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const avatarUrl = await uploadAvatar(formData);
        body = { ...body, avatar: avatarUrl };
      }
      const response = await updateProfile(body);
      toast.success(response.message);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Form {...form}>
      <form
        noValidate
        className="grid auto-rows-max items-start gap-4 md:gap-8"
        onSubmit={form.handleSubmit(onSubmit)}
        onReset={() => {
          form.reset();
          setFile(null);
        }}
      >
        <Card x-chunk="dashboard-07-chunk-0">
          <CardHeader>
            <CardTitle>Thông tin cá nhân</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              <FormField
                control={form.control}
                name="avatar"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex gap-2 items-start justify-start">
                      <Avatar className="aspect-square w-[100px] h-[100px] rounded-md object-cover">
                        <AvatarImage src={previewAvatar} />
                        <AvatarFallback className="rounded-none">
                          {name ? name.slice(0, 2).toUpperCase() : ""}
                        </AvatarFallback>
                      </Avatar>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        ref={avatarInputRef}
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null;
                          if (file) {
                            setFile(file);
                          }
                        }}
                      />
                      <button
                        className="flex aspect-square w-[100px] items-center justify-center rounded-md border border-dashed"
                        type="button"
                        onClick={() => avatarInputRef.current?.click()}
                      >
                        <Upload className="h-4 w-4 text-muted-foreground" />
                        <span className="sr-only">Upload</span>
                      </button>
                    </div>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <div className="grid gap-3">
                      <Label htmlFor="name">Tên</Label>
                      <Input
                        id="name"
                        type="text"
                        className="w-full"
                        {...field}
                      />
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <div className=" items-center gap-2 md:ml-auto flex">
                <Button variant="outline" size="sm" type="reset">
                  Hủy
                </Button>
                <Button size="sm" type="submit">
                  Lưu thông tin
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
