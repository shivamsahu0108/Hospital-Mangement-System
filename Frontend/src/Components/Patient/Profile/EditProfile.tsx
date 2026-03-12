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
import { useSelector } from "react-redux";
import {
  getPatient,
  updatePatient,
} from "../../../Service/PatientProfileService";
import { bloodGroups } from "../../../Data/DropDownData";
import { formatAadhaar } from "../../../Utility/DateUtility";
import { errorNotification, successNotification } from "../../../Utility/NotificationUtil";

// Mock details (ideally populated from Redux)
const patientData = {
  name: "John Doe",
  email: "example@gmail.com",
  dob: "2004-01-01",
  phone: "1234567890",
  address: "123, Main road,Mumbai, India",
  aadharNo: "1234-4567-8901",
  bloodGroup: "O+",
  allergies: ["Peanuts"],
  chronicDiseases: "Diabetes",
  profilePicture: "http://randomuser.me/api/portraits/men/8.jpg",
};
const bloodGroupMap: any = {
  "A+": "A_POSITIVE",
  "A-": "A_NEGATIVE",
  "B+": "B_POSITIVE",
  "B-": "B_NEGATIVE",
  "AB+": "AB_POSITIVE",
  "AB-": "AB_NEGATIVE",
  "O+": "O_POSITIVE",
  "O-": "O_NEGATIVE",
};
const bloodGroupReverseMap: any = {
  A_POSITIVE: "A+",
  A_NEGATIVE: "A-",
  B_POSITIVE: "B+",
  B_NEGATIVE: "B-",
  AB_POSITIVE: "AB+",
  AB_NEGATIVE: "AB-",
  O_POSITIVE: "O+",
  O_NEGATIVE: "O-",
};
const EditProfile = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState<string | null>(
    patientData.profilePicture,
  );
  const [file, setFile] = useState<FileWithPath | null>(null);
  const user = useSelector((state: any) => state.user);
  const [profile, setProfile] = useState<any>({});
  useEffect(() => {
    getPatient(user.profileId)
      .then((res: any) => {
        const formatted = {
          ...res,
          bloodGroup: bloodGroupReverseMap[res.bloodGroup] || "",
          allergies: Array.isArray(res.allergies)
            ? res.allergies
            : res.allergies
              ? [res.allergies]
              : [],
        };
        console.log(formatted);
        setProfile(formatted);
        form.setValues(formatted);
        setProfileImage(res.profilePicture);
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
      aadharNo: "",
      bloodGroup: "",
      allergies: [],
      chronicDiseases: "",
      profilePicture: "",
    },
    validate: {
      name: (value) =>
        value.length < 2 ? "Name must have at least 2 letters" : null,
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email format",
      phone: (value) => (value.length < 10 ? "Invalid phone number" : null),
      aadharNo: (value) => (value.length < 12 ? "Invalid aadhar number" : null),
      bloodGroup: (value) => (value.length < 2 ? "Invalid blood group" : null),
      dob: (value) => (value.length < 2 ? "Invalid dob" : null),
      address: (value) => (value.length < 2 ? "Invalid address" : null),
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

    updatePayload.bloodGroup = bloodGroupMap[values.bloodGroup];
    delete updatePayload.chronicDisease;
    console.log("Updated Profile Values:", updatePayload);
    updatePatient(updatePayload)
      .then((res: any) => {
        console.log(res);
        navigate("/patient/profile");
        successNotification("Profile updated successfully");
      })
      .catch((error: any) => {
        console.log(error);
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
              onClick={() => navigate("/patient/profile")}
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
                label="Aadhaar Number (Editable only once)"
                placeholder="1234-5678-9012"
                disabled={!!profile.aadharNo}
                {...form.getInputProps("aadharNo")}
                onChange={(e) =>
                  form.setFieldValue(
                    "aadharNo",
                    formatAadhaar(e.currentTarget.value),
                  )
                }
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
                label="Blood Group"
                placeholder="Select Blood Group"
                data={bloodGroups}
                defaultValue={bloodGroupReverseMap[profile.bloodGroup]}
                {...form.getInputProps("bloodGroup")}
              />
              <TagsInput
                label="Allergies"
                placeholder="Press Enter to add tags..."
                clearable
                {...form.getInputProps("allergies")}
              />
              <TextInput
                label="Chronic Diseases"
                placeholder="Diabetes, Hypertension..."
                {...form.getInputProps("chronicDiseases")}
              />
            </div>
          </div>

          <Group justify="flex-end" mt="xl">
            <Button
              variant="outline"
              color="gray"
              onClick={() => navigate("/patient/profile")}
            >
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
