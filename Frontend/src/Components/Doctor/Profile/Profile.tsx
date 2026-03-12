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
import { useEffect, useState } from "react";
import { getDoctor } from "../../../Service/DoctorProfileService";
import { useSelector } from "react-redux";
import { formatDate } from "../../../Utility/DateUtility";
const doctor = {
  name: "John Doe",
  email: "example@gmail.com",
  dob: "2004-01-01",
  role: "Doctor",
  phone: "1234567890",
  address: "123, Main road,Mumbai, India",
  licenseNo: "1234-4567-8901",
  specialization: "Cardiology",
  department: "Cardiology",
  totalExp: "10 years",
  profilePicture: "http://randomuser.me/api/portraits/men/7.jpg",
};

const Profile = () => {
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.user);
  const [profile, setProfile] = useState<any>({});
  useEffect(() => {
    getDoctor(user.profileId)
      .then((res: any) => {
        console.log(res);
        setProfile(res);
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
              src={doctor.profilePicture}
              size={120}
              radius={120}
              alt={doctor.name}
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
            variant="light"
            color="primary"
            leftSection={<IconEdit size={18} />}
            onClick={() => navigate("/doctor/profile/edit")}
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
                  License Number
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {profile.licenseNo}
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
                  Department
                </Text>
                <Text size="md" fw={500} className="text-red-600">
                  {profile.department}
                </Text>
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Specialization
                </Text>
                <Text size="md" fw={500} className="text-red-600">
                  {profile.specialization}
                </Text>
              </div>
              <Divider variant="dashed" />
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Experience
                </Text>
                <Text size="md" fw={500} className="text-neutral-900">
                  {profile.totalExp}
                </Text>
              </div>
              <Divider variant="dashed" />
            </div>
          </section>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
