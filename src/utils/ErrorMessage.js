import { toast } from "react-toastify";

export const onErrorShowMessage = (error) => {
  try {
    const apiData = error?.response?.data;
    const apiData2 = error?.response?.data?.data;

    const messages = new Set(); // avoid duplicate messages
    extractMessages(apiData, messages);
    extractMessages(apiData2, messages);

    if (messages.size === 0) {
      toast.error("An unexpected error occurred");
    } else {
      messages.forEach((msg) => toast.error(msg));
    }
  } catch (err) {
    toast.error("Error parsing API response");
  }
};

// Recursively extract all possible messages
const extractMessages = (data, messages) => {
  if (!data) return;

  if (typeof data === "string") {
    // ✅ Prevent showing raw HTML as error
    if (
      data.trim().startsWith("<!DOCTYPE html") ||
      data.trim().startsWith("<html")
    ) {
      messages.add("Unexpected server error. Please try again later.");
    } else {
      messages.add(data);
    }
  } else if (Array.isArray(data)) {
    data.forEach((item) => extractMessages(item, messages));
  } else if (typeof data === "object") {
    Object.values(data).forEach((value) => extractMessages(value, messages));
  }
};
