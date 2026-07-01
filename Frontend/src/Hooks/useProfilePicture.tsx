import { useState, useCallback } from "react";
import { getMedia, uploadMedia } from "../Service/MediaService";
import { errorNotification } from "../Utility/NotificationUtil";

export const useProfilePicture = (initialImage: string | null = null) => {
  const [profileImage, setProfileImage] = useState<string | null>(initialImage);
  const [isImageLoading, setIsImageLoading] = useState(false);

  const fetchProfilePicture = useCallback(async (id: number | null) => {
    if (!id) return;
    setIsImageLoading(true);
    try {
      const mediaRes = await getMedia(id);
      const imageUrl = URL.createObjectURL(mediaRes);
      setProfileImage(imageUrl);
    } catch (err) {
      console.log("Failed to load profile image", err);
    } finally {
      setIsImageLoading(false);
    }
  }, []);

  const handleProfilePictureUpload = useCallback(async (file: File) => {
    try {
      const uploadResponse = await uploadMedia(file);
      return uploadResponse?.id;
    } catch (error: any) {
      console.error("Image upload failed:", error);
      
      let errorMessage = error.response?.data?.message || "Failed to upload profile picture";
      
      // Spring Boot often returns a 413 Payload Too Large or a 500 without a proper message for MaxUploadSizeExceededException
      if (
        error.response?.status === 413 || 
        errorMessage.includes("Maximum upload size exceeded") ||
        errorMessage.includes("Failed to upload profile picture") // Fallback if no specific message
      ) {
        errorMessage = "Image must be less than 3MB and a valid format";
      }
      
      errorNotification(errorMessage);
      throw error;
    }
  }, []);

  return {
    profileImage,
    setProfileImage,
    isImageLoading,
    fetchProfilePicture,
    handleProfilePictureUpload,
  };
};
