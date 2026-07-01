import {
  Breadcrumbs,
  Text,
  Card,
  Group,
  Avatar,
  Stack,
  Grid,
  ThemeIcon,
  Badge,
  Divider,
  Loader,
  Center,
  Tabs,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  IconUser,
  IconMail,
  IconPhone,
  IconStethoscope,
  IconCalendarTime,
  IconReportMedical,
  IconNotes,
  IconMapPin,
  IconVaccine,
} from "@tabler/icons-react";
import { getAppointmentDetails } from "../../../Service/AppointmentService";
import { errorNotification } from "../../../Utility/NotificationUtil";
import { dateAndTime } from "../../../Utility/DateUtility";
import ApReport from "./ApReport";
import Prescription from "./Prescription";

const AppointmentDetails = () => {
  const { id } = useParams();
  const [appointment, setAppointment] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchAppointmentData = () => {
    setRefreshKey((prev) => prev + 1);
    getAppointmentDetails(id)
      .then((res) => {
        console.log(res);
        setAppointment(res);
      })
      .catch((err) => {
        errorNotification("Failed to fetch appointment details"+err);
      });
  };

  useEffect(() => {
    fetchAppointmentData();
  }, [id]);

  if (!appointment)
    return (
      <Center style={{ height: "400px" }}>
        <Loader size="xl" variant="bars" />
      </Center>
    );

  return (
    <div className="p-2 md:p-5">
      <Breadcrumbs mb={"xl"}>
        <Link
          className="text-primary-400 hover:underline font-medium"
          to="/doctor/dashboard"
        >
          Dashboard
        </Link>
        <Link
          to="/doctor/appointments"
          className="text-primary-400 hover:underline font-medium"
        >
          Appointments
        </Link>
        <Text className="text-gray-500 font-medium">Details</Text>
      </Breadcrumbs>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Main Info Card */}
        <Card
          shadow="sm"
          padding="xl"
          radius="lg"
          withBorder
          className="bg-white border-slate-100 pb-0"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <Group gap="lg">
              <Avatar
                size={80}
                radius="xl"
                color="blue"
                variant="light"
                className="shadow-sm"
              >
                {appointment.patientName?.charAt(0)}
              </Avatar>
              <Stack gap={4}>
                <Text
                  size="xl"
                  fw={800}
                  className="text-slate-800 tracking-tight"
                >
                  {appointment.patientName}
                </Text>
                <Badge
                  color={appointment.status === "SCHEDULED" ? "blue" : "green"}
                  variant="filled"
                  size="lg"
                  radius="md"
                >
                  {appointment.status}
                </Badge>
              </Stack>
            </Group>
          </div>

          <Grid grow gutter="xl">
            {/* Patient Details Column */}
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Stack gap="xl">
                <div>
                  <Group mb="md" gap="xs">
                    <ThemeIcon color="blue" variant="light" radius="md">
                      <IconUser size={16} />
                    </ThemeIcon>
                    <Text
                      fw={700}
                      size="sm"
                      className="text-slate-600 uppercase tracking-wider"
                    >
                      Patient Contact
                    </Text>
                  </Group>
                  <Stack
                    gap="md"
                    className="bg-slate-50/50 p-4 rounded-xl border border-slate-100"
                  >
                    <Group wrap="nowrap" gap="sm">
                      <IconMail size={16} className="text-blue-500" />
                      <div>
                        <Text size="xs" c="dimmed">
                          Email
                        </Text>
                        <Text size="sm" fw={600}>
                          {appointment.patientEmail}
                        </Text>
                      </div>
                    </Group>
                    <Group wrap="nowrap" gap="sm">
                      <IconPhone size={16} className="text-blue-500" />
                      <div>
                        <Text size="xs" c="dimmed">
                          Phone
                        </Text>
                        <Text size="sm" fw={600}>
                          {appointment.patientPhone}
                        </Text>
                      </div>
                    </Group>
                  </Stack>
                </div>
              </Stack>
            </Grid.Col>

            {/* Appointment Details Column */}
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Stack gap="xl">
                <div>
                  <Group mb="md" gap="xs">
                    <ThemeIcon color="indigo" variant="light" radius="md">
                      <IconCalendarTime size={16} />
                    </ThemeIcon>
                    <Text
                      fw={700}
                      size="sm"
                      className="text-slate-600 uppercase tracking-wider"
                    >
                      Schedule Info
                    </Text>
                  </Group>
                  <Stack
                    gap="md"
                    className="bg-indigo-50/30 p-4 rounded-xl border border-indigo-100"
                  >
                    <Group wrap="nowrap" gap="sm">
                      <IconStethoscope size={16} className="text-indigo-500" />
                      <div>
                        <Text size="xs" c="dimmed">
                          Doctor
                        </Text>
                        <Text size="sm" fw={600}>
                          {appointment.doctorName}
                        </Text>
                      </div>
                    </Group>
                    <Group wrap="nowrap" gap="sm">
                      <IconCalendarTime size={16} className="text-indigo-500" />
                      <div>
                        <Text size="xs" c="dimmed">
                          Time
                        </Text>
                        <Text size="sm" fw={600}>
                          {dateAndTime(appointment.appointmentTime)}
                        </Text>
                      </div>
                    </Group>
                  </Stack>
                </div>
              </Stack>
            </Grid.Col>

            {/* Medical Info Column */}
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Stack gap="xl">
                <div>
                  <Group mb="md" gap="xs">
                    <ThemeIcon color="teal" variant="light" radius="md">
                      <IconReportMedical size={16} />
                    </ThemeIcon>
                    <Text
                      fw={700}
                      size="sm"
                      className="text-slate-600 uppercase tracking-wider"
                    >
                      Medical Notes
                    </Text>
                  </Group>
                  <Stack
                    gap="md"
                    className="bg-teal-50/30 p-4 rounded-xl border border-teal-100"
                  >
                    <Group wrap="nowrap" gap="sm">
                      <IconReportMedical size={16} className="text-teal-500" />
                      <div>
                        <Text size="xs" c="dimmed">
                          Reason
                        </Text>
                        <Text size="sm" fw={600} className="text-teal-700">
                          {appointment.reason || "General Visit"}
                        </Text>
                      </div>
                    </Group>
                    <Group wrap="nowrap" gap="sm" align="flex-start">
                      <IconNotes size={16} className="text-teal-500 mt-1" />
                      <div>
                        <Text size="xs" c="dimmed">
                          Additional Notes
                        </Text>
                        <Text size="sm" fw={600} className="line-clamp-2">
                          {appointment.notes || "No notes provided"}
                        </Text>
                      </div>
                    </Group>
                  </Stack>
                </div>
              </Stack>
            </Grid.Col>
          </Grid>

          <Divider my="xl" className="border-slate-100" />

          <div className="pb-8">
            <Group gap="xs">
              <IconMapPin size={16} className="text-slate-400" />
              <Text size="xs" c="dimmed" fw={600}>
                Patient Address:{" "}
              </Text>
              <Text size="xs" fw={500} className="text-slate-600">
                {appointment.patientAddress}
              </Text>
            </Group>
          </div>
        </Card>
        <div>
          <Tabs variant="pills" defaultValue={"medicalHistory"} my={"md"}>
            <Tabs.List>
              <Tabs.Tab
                value="medicalHistory"
                leftSection={<IconStethoscope size={20} />}
              >
                Medical History
              </Tabs.Tab>
              <Tabs.Tab
                value="prescription"
                leftSection={<IconVaccine size={20} />}
              >
                Prescription
              </Tabs.Tab>
              <Tabs.Tab
                value="report"
                leftSection={<IconReportMedical size={20} />}
              >
                Report
              </Tabs.Tab>
            </Tabs.List>
            <Divider my={"md"} />
            <Tabs.Panel value="medicalHistory">
              <Text>Medical History</Text>
            </Tabs.Panel>
            <Tabs.Panel value="prescription">
              <Prescription
                patientId={appointment.patientId}
                refreshKey={refreshKey}
              />
            </Tabs.Panel>
            <Tabs.Panel value="report">
              <ApReport
                patientId={appointment.patientId}
                doctorId={appointment.doctorId}
                onReportSaved={fetchAppointmentData}
              />
            </Tabs.Panel>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetails;
