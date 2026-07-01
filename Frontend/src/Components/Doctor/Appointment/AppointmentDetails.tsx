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
  Button,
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
  IconVirusOff,
  IconIdBadge2,
  IconCalendarEvent,
  IconHeartbeat,
  IconInfoCircle,
} from "@tabler/icons-react";
import { getAppointmentDetails } from "../../../Service/AppointmentService";
import { getPatient } from "../../../Service/PatientProfileService";
import { BloodGroupReverseMap } from "../../../Utility/extraUtility";
import { errorNotification } from "../../../Utility/NotificationUtil";
import { dateAndTime } from "../../../Utility/DateUtility";
import ApReport from "./ApReport";
import Prescription from "./Prescription";

const AppointmentDetails = () => {
  const { id } = useParams();
  const [appointment, setAppointment] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [patient, setPatient] = useState<any>(null);
  const [patientLoading, setPatientLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculateAge = (dobString: string) => {
    if (!dobString) return "N/A";
    const birthDate = new Date(dobString);
    if (isNaN(birthDate.getTime())) return "N/A";
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 0 ? `${age} Years` : "0 Years";
  };

  const fetchAppointmentData = () => {
    setRefreshKey((prev) => prev + 1);
    setError(null);
    getAppointmentDetails(id)
      .then((res) => {
        setAppointment(res);
      })
      .catch((err) => {
        const msg = err.response?.data?.message || "Failed to fetch appointment details. Server is unreachable.";
        errorNotification(msg);
        setError(msg);
      });
  };

  useEffect(() => {
    fetchAppointmentData();
  }, [id]);

  useEffect(() => {
    if (appointment?.patientId) {
      setPatientLoading(true);
      getPatient(appointment.patientId)
        .then((res) => {
          setPatient(res);
        })
        .catch(() => {
          // handled silently
        })
        .finally(() => {
          setPatientLoading(false);
        });
    }
  }, [appointment?.patientId]);

  if (error) {
    return (
      <Center style={{ height: "400px" }}>
        <Stack align="center" gap="sm">
          <Text size="lg" fw={600} c="red.6">
            {error}
          </Text>
          <Button variant="outline" color="blue" onClick={fetchAppointmentData}>
            Retry Connection
          </Button>
        </Stack>
      </Center>
    );
  }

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
              {patientLoading ? (
                <Center style={{ height: "200px" }}>
                  <Loader size="md" />
                </Center>
              ) : patient ? (
                <Grid gutter="md" mt="xs">
                  {/* Left Column: General Health Vitals */}
                  <Grid.Col span={{ base: 12, md: 6 }}>
                    <Card withBorder padding="lg" radius="md" h="100%">
                      <Card.Section withBorder inheritPadding py="xs" className="bg-teal-50/20">
                        <Group gap="xs">
                          <IconHeartbeat size={20} className="text-teal-600" />
                          <Text fw={700} c="teal.8" size="md">
                            General Health Vitals
                          </Text>
                        </Group>
                      </Card.Section>

                      <Stack gap="md" mt="md">
                        <Group justify="space-between">
                          <Group gap="xs">
                            <IconCalendarEvent size={18} className="text-slate-400" />
                            <Text size="sm" c="dimmed">Date of Birth (Age)</Text>
                          </Group>
                          <Text fw={600} size="sm">
                            {patient.dob ? `${new Date(patient.dob).toLocaleDateString()} (${calculateAge(patient.dob)})` : "N/A"}
                          </Text>
                        </Group>

                        <Divider />

                        <Group justify="space-between">
                          <Group gap="xs">
                            <IconVaccine size={18} className="text-slate-400" />
                            <Text size="sm" c="dimmed">Blood Group</Text>
                          </Group>
                          <Badge variant="filled" color="red" size="md" radius="sm">
                            {BloodGroupReverseMap[patient.bloodGroup] || patient.bloodGroup || "N/A"}
                          </Badge>
                        </Group>

                        <Divider />

                        <Group justify="space-between">
                          <Group gap="xs">
                            <IconIdBadge2 size={18} className="text-slate-400" />
                            <Text size="sm" c="dimmed">Aadhar Number</Text>
                          </Group>
                          <Text fw={600} size="sm">
                            {patient.aadharNo || "N/A"}
                          </Text>
                        </Group>

                        <Divider />

                        <Group justify="space-between">
                          <Group gap="xs">
                            <IconMapPin size={18} className="text-slate-400" />
                            <Text size="sm" c="dimmed">Home Address</Text>
                          </Group>
                          <Text fw={600} size="sm" className="max-w-[250px] text-right">
                            {patient.address || "N/A"}
                          </Text>
                        </Group>
                      </Stack>
                    </Card>
                  </Grid.Col>

                  {/* Right Column: Allergies & Chronic Conditions */}
                  <Grid.Col span={{ base: 12, md: 6 }}>
                    <Stack gap="md" h="100%">
                      {/* Allergies Card */}
                      <Card withBorder padding="lg" radius="md">
                        <Card.Section withBorder inheritPadding py="xs" className="bg-orange-50/20">
                          <Group gap="xs">
                            <IconVirusOff size={20} className="text-orange-600" />
                            <Text fw={700} c="orange.8" size="md">
                              Known Allergies
                            </Text>
                          </Group>
                        </Card.Section>

                        <div className="mt-4">
                          {patient.allergies && patient.allergies.length > 0 ? (
                            <Group gap="xs">
                              {patient.allergies.map((allergy: string, idx: number) => (
                                <Badge key={idx} variant="light" color="orange" size="md" radius="sm">
                                  {allergy}
                                </Badge>
                              ))}
                            </Group>
                          ) : (
                            <Group gap="xs" wrap="nowrap">
                              <IconInfoCircle size={16} className="text-emerald-500 shrink-0" />
                              <Text size="sm" c="dimmed" fs="italic">
                                No known allergies reported by the patient.
                              </Text>
                            </Group>
                          )}
                        </div>
                      </Card>

                      {/* Chronic Illnesses Card */}
                      <Card withBorder padding="lg" radius="md" className="flex-1">
                        <Card.Section withBorder inheritPadding py="xs" className="bg-red-50/20">
                          <Group gap="xs">
                            <IconReportMedical size={20} className="text-red-600" />
                            <Text fw={700} c="red.8" size="md">
                              Chronic Diseases & Conditions
                            </Text>
                          </Group>
                        </Card.Section>

                        <div className="mt-4">
                          {patient.chronicDiseases ? (
                            <div className="p-3 bg-red-50/30 border border-red-100 rounded-lg">
                              <Text size="sm" fw={600} className="text-red-800">
                                {patient.chronicDiseases}
                              </Text>
                            </div>
                          ) : (
                            <Group gap="xs" wrap="nowrap">
                              <IconInfoCircle size={16} className="text-emerald-500 shrink-0" />
                              <Text size="sm" c="dimmed" fs="italic">
                                No chronic conditions or illnesses on file.
                              </Text>
                            </Group>
                          )}
                        </div>
                      </Card>
                    </Stack>
                  </Grid.Col>
                </Grid>
              ) : (
                <Center style={{ height: "200px" }}>
                  <Text c="dimmed" fs="italic">
                    Patient medical history records not found.
                  </Text>
                </Center>
              )}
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
