"use client";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { Button } from "./ui/button";
import { userAPI } from "@/api/user";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const { mutate: LogoutMutate, isPending } = useMutationHandler(
    userAPI.logout,
    {
      onSuccess: () => {
        toast.success("User logged out successfully!");
        router.push("/login");
      },
      onError: () => {
        toast.error("User Logout-failed!");
      },
    }
  );

  return (
    <Button className="" variant="outline" onClick={LogoutMutate}>
      {isPending ? "Logging-out" : "logout"}
    </Button>
  );
}
