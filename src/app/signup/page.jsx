"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { toast } from "react-toastify";
import { userAPI } from "@/api/user";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupForm() {
  const formRef = useRef(null);
  const router = useRouter();

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const { mutate: signupMutate, isPending } = useMutationHandler(
    userAPI.signup,
    {
      onSuccess: (data) => {
        toast.success(data?.message || "Signup successful!");
        formRef.current?.reset();
        setErrors({});
        setTouched({});
        router.push("/login");
      },
      onError: (error) => {
        toast.error("Signup failed!");
        toast.error(error.message);
      },
    }
  );

  // Validation logic
  const validate = (fieldValues) => {
    const newErrors = {};

    if (!fieldValues.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValues.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!fieldValues.password) {
      newErrors.password = "Password is required";
    } else if (fieldValues.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!fieldValues.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (fieldValues.password !== fieldValues.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const formData = new FormData(formRef.current);
    const payload = {
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || "").trim(),
      confirmPassword: String(formData.get("confirmPassword") || "").trim(),
    };

    const newErrors = validate(payload);
    setErrors(newErrors);
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const payload = {
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || "").trim(),
      confirmPassword: String(formData.get("confirmPassword") || "").trim(),
    };

    const newErrors = validate(payload);
    setErrors(newErrors);
    setTouched({ email: true, password: true, confirmPassword: true });

    if (Object.keys(newErrors).length === 0) {
      signupMutate(payload);
    }
  };

  const getErrorMessage = (field) =>
    touched[field] && errors[field] ? (
      <p className="text-red-500 text-sm">{errors[field]}</p>
    ) : null;

  return (
    <main className="w-full min-h-screen flex items-center justify-center mx-auto py-16 relative z-10">
      <div className="w-[98%] max-w-2xl bg-white rounded-xl shadow-[0_0_10px] shadow-gray-200 p-6 md:p-12">
        <h1 className="text-[24px] md:text-[32px] font-[400] text-[#3f3f3f] mb-6 text-center">
          Sign Up
        </h1>

        <form className="space-y-6" onSubmit={handleFormSubmit} ref={formRef}>
          {/* Email */}
          <div>
            <div className="border border-[#D4D5DA] rounded-[5px] bg-white relative focus-within:border-sky-600 group h-[44px] flex items-center">
              <Label
                htmlFor="email"
                className="flex items-center text-[14px] px-2 absolute -top-4 left-[1rem] rounded-[6px] bg-white text-[#3F3F3F]"
              >
                Email <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                type="email"
                id="email"
                name="email"
                className="border-none outline-none flex-1 h-full w-full rounded-[5px] !text-lg"
                onChange={handleChange}
                required
              />
            </div>
            {getErrorMessage("email")}
          </div>

          {/* Password */}
          <div>
            <div className="border border-[#D4D5DA] rounded-[5px] bg-white relative focus-within:border-sky-600 group h-[44px] flex items-center">
              <Label
                htmlFor="password"
                className="flex items-center text-[14px] px-2 absolute -top-4 left-[1rem] rounded-[6px] bg-white text-[#3F3F3F]"
              >
                Password <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                type="password"
                id="password"
                name="password"
                className="border-none outline-none flex-1 h-full w-full rounded-[5px] !text-lg"
                onChange={handleChange}
                required
              />
            </div>
            {getErrorMessage("password")}
          </div>

          {/* Confirm Password */}
          <div>
            <div className="border border-[#D4D5DA] rounded-[5px] bg-white relative focus-within:border-sky-600 group h-[44px] flex items-center">
              <Label
                htmlFor="confirmPassword"
                className="flex items-center text-[14px] px-2 absolute -top-4 left-[1rem] rounded-[6px] bg-white text-[#3F3F3F]"
              >
                Confirm Password <span className="text-red-500 ml-1">*</span>
              </Label>
              <Input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="border-none outline-none flex-1 h-full w-full rounded-[5px] !text-lg"
                onChange={handleChange}
                required
              />
            </div>
            {getErrorMessage("confirmPassword")}
          </div>

          <div className="flex items-center justify-start text-lg !m-0 !mb-1">
            <Link href="/login">
              Already have a account{" "}
              <span className="text-blue-600 underline">Login</span>
            </Link>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full text-[16px] font-[400] bg-[linear-gradient(90deg,#0081FF_-1.75%,#01A6FF_100%)] text-white py-3 rounded-[5px] h-[44px]"
          >
            {isPending ? "Signing up..." : "Sign Up"}
          </Button>
        </form>
      </div>
    </main>
  );
}
