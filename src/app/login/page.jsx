"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { toast } from "react-toastify";
import { userAPI } from "@/api/user";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginForm() {
  const formRef = useRef(null);
  const router = useRouter();

  const { mutate: loginMutate, isPending } = useMutationHandler(
    userAPI.login, // ✅ should be implemented inside "@/api/login"
    {
      onSuccess: (data) => {
        toast.success(data?.message || "Login successful!");
        formRef.current?.reset();
        router.push("/dashboard");
      },
      onError: (error) => {
        toast.error("Login failed!");
        toast.error(error.message);
      },
    }
  );

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const payload = {
      email: String(formData.get("email") || ""),
      password: String(formData.get("password") || ""),
    };

    loginMutate(payload);
  };

  return (
    <main className="w-full min-h-screen flex items-center justify-center mx-auto py-16 relative z-10">
      {/* Login Section */}
      <div className="w-[98%] max-w-2xl bg-white rounded-xl shadow-[0_0_10px] shadow-gray-200 p-6 md:p-12">
        <h1 className="text-[24px] md:text-[32px] font-[400] text-[#3f3f3f] mb-6 text-center">
          Login
        </h1>

        <form className="space-y-6" onSubmit={handleFormSubmit} ref={formRef}>
          {/* Email */}
          <div className="border border-[#D4D5DA] rounded-[5px] bg-white relative focus-within:border-sky-600 group h-[44px] flex items-center justify-center">
            <Label
              htmlFor="email"
              className="flex items-center text-[14px] tracking-[.15px] px-2 absolute -top-4 left-[1rem] bg-white text-[#3F3F3F] group-focus-within:text-sky-700 font-[300] group-focus-within:font-[600]"
            >
              Email
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              type="email"
              id="email"
              name="email"
              className="border-none outline-none flex-1 h-full w-full rounded-[5px] !text-lg text-[#3F3F3F] font-[400] group-focus-within:font-[600]"
              required
            />
          </div>

          {/* Password */}
          <div className="border border-[#D4D5DA] rounded-[5px] bg-white relative focus-within:border-sky-600 group h-[44px] flex items-center justify-center">
            <Label
              htmlFor="password"
              className="flex items-center text-[14px] tracking-[.15px] px-2 absolute -top-4 left-[1rem] bg-white text-[#3F3F3F] group-focus-within:text-sky-700 font-[300] group-focus-within:font-[600]"
            >
              Password
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              type="password"
              id="password"
              name="password"
              className="border-none outline-none flex-1 h-full w-full rounded-[5px] !text-lg text-[#3F3F3F] font-[400] group-focus-within:font-[600]"
              required
            />
          </div>

          <div className="flex items-center justify-start text-lg !m-0 !mb-1">
            <Link href="/signup">
              Don't have a account{" "}
              <span className="text-blue-600 underline">Signup</span>
            </Link>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full text-[16px] font-[300] bg-[linear-gradient(90deg,#0081FF_-1.75%,#01A6FF_100%)] text-white py-3 rounded-[5px] h-[44px]"
          >
            {isPending ? "Logging in.." : "Login"}
          </Button>
        </form>
      </div>
    </main>
  );
}
