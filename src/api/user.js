import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/utils/jwt";
import user_data_json from "@/lib/user-data.json";

// console.log(user_data_json);

export const userAPI = {
  signup: async (formData) => {
    if (!validateUser(formData)) {
      user_data_json.data.push(formData);
      return { message: "signed-up successfully!" };
    } else {
      throw new Error("Duplicate Credentials");
    }
  },

  login: async (formData) => {
    if (validateUser(formData)) {
      await createSession(formData);
      return { message: "logged-in successfully!" };
    } else {
      throw new Error("Invalid Credentials");
    }
  },

  logout: async () => {
    await deleteSession();
    return { message: "logged-in successfully!" };
  },
};

const validateUser = (formData) =>
  user_data_json?.data?.some(
    (user) => user.email == formData.email && user.password == formData.password
  );
