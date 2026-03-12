import {
  Avatar,
  Card,
  Text,
  Group,
  Badge,
  Title,
  Divider,
  Button,
} from "@mantine/core";
// Redux import removed since mocked data is used directly for now
import { useNavigate } from "react-router-dom";
import { IconEdit } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getPatient } from "../../../Service/PatientProfileService";
import { formatDate } from "../../../Utility/DateUtility";

const patient = {
  name: "John Doe",
  email: "example@gmail.com",
  dob: "2004-01-01",
  role: "Patient",
  phone: "1234567890",
  address: "123, Main road,Mumbai, India",
  aadharNo: "1234-4567-8901",
  bloodGroup: "O+",
  allergies: ["Peanuts"],
  chronicDiseases: "Diabetes",
  profilePicture: "http://randomuser.me/api/portraits/men/7.jpg",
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

const Profile = () => {
  const navigate = useNavigate();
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
        })
        .catch((error: any) => {
          console.log(error);
        });
    }, []);
  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <Card withBorder shadow="sm" radius="md" padding="xl">
        {/* Header Section */}
        <Group wrap="nowrap" align="flex-start" justify="space-between" mb="xl">
          <Group wrap="nowrap" align="flex-start">
            <Avatar
              src={patient.profilePicture}
              size={120}
              radius={120}
              alt={patient.name}
            />
            <div>
              <Title order={2} className="text-neutral-900 mb-1">
                {profile.name}
              </Title>
              <Text c="dimmed" size="lg" mb="md">
                {user.email}
              </Text>
              <Group gap="xs">
                <Badge color="primary" variant="light">
                  {user.role}
                </Badge>
                <Badge color="green" variant="outline">
                  Active
                </Badge>
              </Group>
            </div>
          </Group>
          <Button
            variant="outline"
            color="primary"
            leftSection={<IconEdit size={18} />}
            onClick={() => navigate("/patient/profile/edit")}
          >
            Edit Profile
          </Button>
        </Group>

        <Divider my="xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Personal Information */}
          <section>
            <Title order={4} mb="lg" className="text-neutral-800">
              Personal Information
            </Title>
            <div className="space-y-4">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Date of Birth
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {formatDate(profile.dob)}
                </Text>
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Phone Number
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {profile.phone}
                </Text>
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Aadhar Number
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {profile.aadharNo}
                </Text>
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Address
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {profile.address}
                </Text>
              </div>
            </div>
          </section>

          {/* Medical Information */}
          <section>
            <Title order={4} mb="lg" className="text-neutral-800">
              Medical Profile
            </Title>
            <div className="space-y-4">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Blood Group
                </Text>
                <Text size="md" fw={500} className="text-red-600">
                  {profile.bloodGroup}
                </Text>
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Allergies
                </Text>
                {profile.allergies && profile.allergies.length > 0 ? (
                  <Group gap="xs" mt={4}>
                    {profile.allergies.map((allergy: any, index: any) => (
                      <Badge key={index} color="red" variant="light">
                        {allergy}
                      </Badge>
                    ))}
                  </Group>
                ) : (
                  <Text size="md" fw={500} className="text-neutral-900">
                    None
                  </Text>
                )}
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Chronic Diseases
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {profile.chronicDiseases || "None"}
                </Text>
              </div>
            </div>
          </section>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
