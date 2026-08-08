/**
 * API Service for ImgBB Uploads and Cloud Integrations
 */

export interface ImgBBUploadResponse {
  success: boolean;
  data?: {
    id: string;
    title: string;
    url_viewer: string;
    url: string;
    display_url: string;
    width: string;
    height: string;
    size: number;
    time: string;
    expiration: string;
    image: {
      filename: string;
      name: string;
      mime: string;
      extension: string;
      url: string;
    };
    thumb: {
      filename: string;
      name: string;
      mime: string;
      extension: string;
      url: string;
    };
    delete_url: string;
  };
  error?: {
    message: string;
    code: number;
  };
}

/**
 * Upload an image file or base64 data to ImgBB API
 * @param fileOrBase64 File object or base64 string
 * @param apiKey ImgBB API Key
 */
export async function uploadToImgBB(
  fileOrBase64: File | string,
  apiKey: string
): Promise<{ success: boolean; url?: string; error?: string }> {
  if (!apiKey || apiKey.trim() === "") {
    return {
      success: false,
      error: "ImgBB API Key is required. Please set it in the Admin Settings tab.",
    };
  }

  try {
    const formData = new FormData();
    formData.append("key", apiKey.trim());

    if (typeof fileOrBase64 === "string") {
      // Remove data:image/...;base64, prefix if present
      const cleanBase64 = fileOrBase64.replace(/^data:image\/\w+;base64,/, "");
      formData.append("image", cleanBase64);
    } else {
      formData.append("image", fileOrBase64);
    }

    const response = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: formData,
    });

    const result: ImgBBUploadResponse = await response.json();

    if (result.success && result.data?.url) {
      return {
        success: true,
        url: result.data.url,
      };
    } else {
      return {
        success: false,
        error: result.error?.message || "Failed to upload image to ImgBB.",
      };
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Network error uploading to ImgBB";
    return {
      success: false,
      error: message,
    };
  }
}

/**
 * Test ImgBB API Key validity using a 1x1 transparent PNG pixel
 */
export async function testImgBBKey(apiKey: string): Promise<{ success: boolean; message: string }> {
  if (!apiKey || apiKey.trim() === "") {
    return { success: false, message: "API key cannot be empty" };
  }

  try {
    const transparentPixelBase64 =
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
    const res = await uploadToImgBB(transparentPixelBase64, apiKey);
    if (res.success) {
      return { success: true, message: "ImgBB API connection successful! Ready to host images." };
    }
    return { success: false, message: res.error || "Invalid ImgBB API key." };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error testing ImgBB key";
    return { success: false, message };
  }
}

/**
 * Helper to convert a File object to Data URL (base64)
 */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}
