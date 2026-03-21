import {
  Card,
  TextInput,
  Title,
  Button,
  Group,
  Select,
  Avatar,
  Text,
  TagsInput,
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
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import {
  doctorDepartment,
  doctorSpecialization,
} from "../../../Data/DropDownData";
import { getDoctor, updateDoctor } from "../../../Service/DoctorProfileService";
import { useSelector } from "react-redux";
import { errorNotification, successNotification } from "../../../Utility/NotificationUtil";
// Mock details (ideally populated from Redux)
const patientData = {
  name: "John Doe",
  email: "example@gmail.com",
  dob: "2004-01-01",
  phone: "1234567890",
  address: "123, Main road,Mumbai, India",
  licenseNo: "1234-4567-8901",
  department: "Cardiology",
  specialization: "Cardiology",
  experience: "5",
  profilePicture: "http://randomuser.me/api/portraits/men/7.jpg",
};

const EditProfile = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState<string | null>(
    patientData.profilePicture,
  );
  const [file, setFile] = useState<FileWithPath | null>(null);
  const [profile, setProfile] = useState<any>({});
  const user = useSelector((state: any) => state.user);
  useEffect(() => {
    getDoctor(user.profileId)
      .then((res: any) => {
        console.log(res);
        setProfile(res);
        form.setValues(res);
      })
      .catch((error: any) => {
        console.log(error);
      });
  }, []);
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
      profilePicture: "",
    },

    validate: {
      name: (value) =>
        value.length < 2 ? "Name must have at least 2 letters" : null,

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
    // Create a local URL for instant preview
    const imageUrl = URL.createObjectURL(droppedFile);
    setProfileImage(imageUrl);
    form.setFieldValue("profilePicture", imageUrl);
  };

  const handleSubmit = (values: any) => {
    // Exclude email from the update payload
    const { email, ...updatePayload } = values;

    console.log("Updated Profile Values:", updatePayload);
    updateDoctor(updatePayload)
      .then((res: any) => {
        console.log(res);
        navigate("/doctor/profile");
        successNotification("Profile updated successfully");
      })
      .catch((error: any) => {
        console.log(error.response.data.message);
        errorNotification(error.response.data.message);
      });
    if (file) {
      console.log("New Profile Image File ready for upload:", file.name);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <Card withBorder shadow="sm" radius="md" padding="xl">
        {/* Header Setup */}
        <Group justify="space-between" mb="xl">
          <Group>
            <Button
              variant="subtle"
              color="gray"
              onClick={() => navigate("/doctor/profile")}
              leftSection={<IconArrowLeft size={18} />}
              px={0}
            >
              Back
            </Button>
            <Title order={3} className="text-neutral-900">
              Edit Profile
            </Title>
          </Group>
        </Group>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          {/* Photo Edit Section */}
          <div className="mb-10 flex flex-col md:flex-row items-center gap-8 bg-neutral-50 p-6 rounded-lg border border-neutral-100">
            <div className="relative group cursor-pointer">
              <Avatar
                src={profileImage}
                size={140}
                radius={140}
                alt={form.values.name}
                className="border-4 border-white shadow-md"
              />
              {/* Fallback overlay hover effect placeholder, actual interaction comes from dropzone */}
            </div>

            <div className="flex-1 w-full">
              <Title order={5} mb="xs" className="text-neutral-800">
                Profile Photo
              </Title>
              <Text size="sm" c="dimmed" mb="md">
                We recommend an image of at least 300x300. You can upload a PNG
                or JPG.
              </Text>

              <Dropzone
                onDrop={handleImageDrop}
                onReject={(files: any) => console.log("rejected files", files)}
                maxSize={3 * 1024 ** 2}
                accept={IMAGE_MIME_TYPE}
                className="hover:bg-primary-50 transition-colors border-dashed bg-white"
              >
                <Group
                  justify="center"
                  gap="xl"
                  style={{ pointerEvents: "none" }}
                >
                  <Dropzone.Accept>
                    <IconUpload
                      size={40}
                      className="text-primary-500"
                      stroke={1.5}
                    />
                  </Dropzone.Accept>
                  <Dropzone.Reject>
                    <IconX size={40} className="text-red-500" stroke={1.5} />
                  </Dropzone.Reject>
                  <Dropzone.Idle>
                    <IconPhoto
                      size={40}
                      className="text-neutral-400"
                      stroke={1.5}
                    />
                  </Dropzone.Idle>

                  <div>
                    <Text size="md" inline fw={500}>
                      Drag image here or click to select file
                    </Text>
                    <Text size="xs" c="dimmed" inline mt={7}>
                      File should not exceed 3MB
                    </Text>
                  </div>
                </Group>
              </Dropzone>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-6">
              <Title order={5} className="text-neutral-800 border-b pb-2">
                Personal details
              </Title>
              <TextInput
                withAsterisk
                label="Full Name"
                placeholder="John Doe"
                {...form.getInputProps("name")}
              />
              <TextInput
                withAsterisk
                label="Email"
                placeholder="example@gmail.com"
                readOnly
                disabled={true}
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
                  if (val.length > 4) {
                    formatted = val.slice(0, 4) + "-" + val.slice(4);
                  }
                  if (val.length > 8) {
                    formatted =
                      val.slice(0, 4) +
                      "-" +
                      val.slice(4, 8) +
                      "-" +
                      val.slice(8, 11);
                  }
                  form.setFieldValue("licenseNo", formatted.slice(0, 13));
                }}
              />
              <TextInput
                label="Address"
                placeholder="123, Main Street..."
                {...form.getInputProps("address")}
              />
            </div>

            <div className="space-y-6">
              <Title order={5} className="text-neutral-800 border-b pb-2">
                Medical details
              </Title>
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
                placeholder="How many years of experience you have?"
                {...form.getInputProps("totalExp")}
              />
            </div>
          </div>

          <Group justify="flex-end" mt="xl">
            <Button variant="outline" color="gray">
              Cancel
            </Button>
            <Button
              type="submit"
              color="primary"
              leftSection={<IconDeviceFloppy size={18} />}
            >
              Save Changes
            </Button>
          </Group>
        </form>
      </Card>
    </div>
  );
};

export default EditProfile;


