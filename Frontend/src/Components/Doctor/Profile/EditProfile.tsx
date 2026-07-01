import {
  TextInput,
  Title,
  Button,
  Select,
  Text,
  Loader,
} from "@mantine/core";
import { Dropzone, IMAGE_MIME_TYPE } from "@mantine/dropzone";
import type { FileWithPath } from "@mantine/dropzone";
import { useForm } from "@mantine/form";
import { useNavigate } from "react-router-dom";
import {
  IconDeviceFloppy,
  IconArrowLeft,
  IconUpload,
  IconPhoto,
  IconX,
  IconCamera,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import {
  doctorDepartment,
  doctorSpecialization,
} from "../../../Data/DropDownData";
import { getDoctor, updateDoctor } from "../../../Service/DoctorProfileService";
import { useSelector } from "react-redux";
import { errorNotification, successNotification } from "../../../Utility/NotificationUtil";
import { useProfilePicture } from "../../../Hooks/useProfilePicture";

const EditProfile = () => {
  const navigate = useNavigate();
  const {
    profileImage,
    setProfileImage,
    isImageLoading,
    fetchProfilePicture,
    handleProfilePictureUpload,
  } = useProfilePicture(null);
  const [file, setFile] = useState<FileWithPath | null>(null);
  const [profile, setProfile] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const user = useSelector((state: any) => state.user);

  useEffect(() => {
    setIsLoading(true);
    getDoctor(user.profileId)
      .then((res: any) => {
        setProfile(res);
        form.setValues(res);

        if (res.profilePictureId) {
          fetchProfilePicture(res.profilePictureId);
        } else if (res.profilePicture) {
          setProfileImage(res.profilePicture);
        }
      })
      .catch((error: any) => {
        console.log(error);
      })
      .finally(() => setIsLoading(false));
  }, [user.profileId, fetchProfilePicture, setProfileImage]);

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      dob: "",
      phone: "",
      address: "",
      licenseNo: "",
      department: "",
      specialization: "",
      totalExp: "",
      profilePictureId: "",
    },
    validate: {
      name: (value) => (value.length < 2 ? "Name must have at least 2 letters" : null),
      phone: (value) => (value.length < 10 ? "Invalid phone number" : null),
      address: (value) => (value.length < 2 ? "Invalid address" : null),
      licenseNo: (value) => (value.length < 12 ? "Invalid license number" : null),
      department: (value) => (value.length < 2 ? "Invalid department" : null),
      specialization: (value) => (value.length < 2 ? "Invalid specialization" : null),
      totalExp: (value) => (value.length < 2 ? "Invalid total experience" : null),
    },
  });

  const handleImageDrop = (files: FileWithPath[]) => {
    const droppedFile = files[0];
    setFile(droppedFile);
    const imageUrl = URL.createObjectURL(droppedFile);
    setProfileImage(imageUrl);
  };

  const handleSubmit = async (values: any) => {
    const { email, ...updatePayload } = values;

    if (file) {
      try {
        const uploadedId = await handleProfilePictureUpload(file);
        updatePayload.profilePictureId = uploadedId;
      } catch (error) {
        return;
      }
    } else {
      updatePayload.profilePictureId = profile.profilePictureId || null;
    }

    updateDoctor(updatePayload)
      .then((res: any) => {
        console.log(res);
        navigate("/doctor/profile");
        successNotification("Profile updated successfully");
      })
      .catch((error: any) => {
        console.log(error.response?.data?.message);
        errorNotification(error.response?.data?.message || "Failed to update profile");
      });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <Loader size="xl" />
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto w-full">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Left Column: Avatar + Upload ── */}
          <div className="lg:w-72 shrink-0">
            <div className="bg-dark rounded-2xl overflow-hidden shadow-lg flex flex-col items-center p-8 gap-5">

              {/* Avatar Preview */}
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-primary-400/20 p-1 ring-4 ring-primary-400/40 shadow-xl">
                  {isImageLoading ? (
                    <div className="w-full h-full rounded-full flex items-center justify-center bg-gray-800">
                      <Loader size="sm" color="white" />
                    </div>
                  ) : (
                    <img
                      src={profileImage || "/avatar.png"}
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover"
                    />
                  )}
                </div>
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary-400 rounded-full flex items-center justify-center border-2 border-dark shadow">
                  <IconCamera size={14} className="text-white" />
                </div>
              </div>

              <div className="text-center">
                <p className="text-white font-semibold text-base">{form.values.name || user.name}</p>
                <p className="text-primary-300 text-xs mt-0.5">{user.email}</p>
              </div>

              {/* Dropzone */}
              <div className="w-full">
                <Text size="xs" c="dimmed" mb="xs" className="text-center text-white/50">
                  PNG or JPG, max 3MB
                </Text>
                <Dropzone
                  onDrop={handleImageDrop}
                  onReject={() => errorNotification("Image must be less than 3MB and a valid format")}
                  maxSize={3 * 1024 ** 2}
                  accept={IMAGE_MIME_TYPE}
                  className="border border-white/20 bg-white/5 hover:bg-white/10 transition-colors rounded-xl cursor-pointer"
                >
                  <div className="flex flex-col items-center justify-center gap-2 py-4" style={{ pointerEvents: "none" }}>
                    <Dropzone.Accept><IconUpload size={24} className="text-primary-300" /></Dropzone.Accept>
                    <Dropzone.Reject><IconX size={24} className="text-red-400" /></Dropzone.Reject>
                    <Dropzone.Idle><IconPhoto size={24} className="text-white/40" /></Dropzone.Idle>
                    <Text size="xs" className="text-white/60 text-center">
                      Drop image or click
                    </Text>
                  </div>
                </Dropzone>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-2 w-full pt-2 border-t border-white/10">
                <Button
                  type="submit"
                  variant="gradient"
                  gradient={{ from: "primary.4", to: "primary.7", deg: 135 }}
                  size="md"
                  radius="xl"
                  leftSection={<IconDeviceFloppy size={16} />}
                  className="w-full"
                >
                  Save Changes
                </Button>
                <Button
                  variant="subtle"
                  color="gray"
                  size="sm"
                  radius="xl"
                  leftSection={<IconArrowLeft size={14} />}
                  onClick={() => navigate("/doctor/profile")}
                  className="w-full text-white/60 hover:text-white"
                >
                  Back to Profile
                </Button>
              </div>
            </div>
          </div>

          {/* ── Right Column: Form Fields ── */}
          <div className="flex-1 flex flex-col gap-6">

            {/* Personal Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <Title order={5} className="text-gray-800 mb-5 pb-3 border-b border-gray-100">
                Personal Details
              </Title>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <TextInput
                  withAsterisk
                  label="Full Name"
                  placeholder="John Doe"
                  {...form.getInputProps("name")}
                />
                <TextInput
                  label="Email"
                  placeholder="example@gmail.com"
                  readOnly
                  disabled
                  {...form.getInputProps("email")}
                />
                <TextInput
                  withAsterisk
                  label="Date of Birth"
                  type="date"
                  {...form.getInputProps("dob")}
                />
                <TextInput
                  withAsterisk
                  label="Phone Number"
                  placeholder="1234567890"
                  {...form.getInputProps("phone")}
                />
                <TextInput
                  withAsterisk
                  label="License Number (Editable only once)"
                  placeholder="1234-5678-901"
                  readOnly={!!profile.licenseNo}
                  {...form.getInputProps("licenseNo")}
                  onChange={(e) => {
                    const val = e.currentTarget.value.replace(/\D/g, "");
                    let formatted = val;
                    if (val.length > 4) formatted = val.slice(0, 4) + "-" + val.slice(4);
                    if (val.length > 8)
                      formatted = val.slice(0, 4) + "-" + val.slice(4, 8) + "-" + val.slice(8, 11);
                    form.setFieldValue("licenseNo", formatted.slice(0, 13));
                  }}
                />
                <TextInput
                  label="Address"
                  placeholder="123, Main Street..."
                  {...form.getInputProps("address")}
                />
              </div>
            </div>

            {/* Professional Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <Title order={5} className="text-gray-800 mb-5 pb-3 border-b border-gray-100">
                Professional Details
              </Title>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <Select
                  label="Specialization"
                  placeholder="Select Specialization"
                  data={doctorSpecialization}
                  {...form.getInputProps("specialization")}
                />
                <Select
                  label="Department"
                  placeholder="Select Department"
                  data={doctorDepartment}
                  {...form.getInputProps("department")}
                />
                <TextInput
                  label="Doctor Experience"
                  placeholder="How many years of experience?"
                  className="sm:col-span-2"
                  {...form.getInputProps("totalExp")}
                />
              </div>
            </div>

          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
