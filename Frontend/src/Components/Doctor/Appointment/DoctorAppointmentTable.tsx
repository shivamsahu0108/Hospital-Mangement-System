import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  ActionIcon,
  Badge,
  Menu,
  Pagination,
  Group,
  Avatar,
  Paper,
  Text,
  TextInput,
  Select,
  Tooltip,
  LoadingOverlay,
  Modal,
  Button,
} from "@mantine/core";

import { DateInput } from "@mantine/dates";
import {
  IconSearch,
  IconFilter,
  IconClock,
  IconCalendarEvent,
  IconDotsVertical,
  IconCheck,
  IconX,
  IconEye,
  IconUser,
  IconPhone,
  IconMail,
  IconMapPin,
  IconInfoCircle,
  IconFileText,
} from "@tabler/icons-react";

import { dateAndTime } from "../../../Utility/DateUtility";
import { getAppointmentDetails } from "../../../Service/AppointmentService";
import { errorNotification } from "../../../Utility/NotificationUtil";

interface DoctorAppointmentTableProps {
  appointments: any[];
  loading: boolean;
  onRefresh: () => void;
  onStatusUpdate: (id: string, status: string) => Promise<void>;
}

const DoctorAppointmentTable: React.FC<DoctorAppointmentTableProps> = ({
  appointments,
  loading,
  onStatusUpdate,
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState<Date | null>(null);
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  // View Details Modal State
  const [detailsOpened, setDetailsOpened] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState<any>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleViewDetails = async (id: string) => {
    setDetailsLoading(true);
    setDetailsOpened(true);
    try {
      const data = await getAppointmentDetails(id);
      setSelectedDetails(data);
      console.log(data)
    } catch (err: any) {
      errorNotification("Failed to fetch appointment details");
      setDetailsOpened(false);
    } finally {
      setDetailsLoading(false);
    }
  };

  const filteredData = useMemo(() => {
    return appointments.filter((app) => {
      let matches = true;
      if (search.trim() !== "") {
        const query = search.toLowerCase();
        matches =
          app.patientName?.toLowerCase().includes(query) ||
          app.reason?.toLowerCase().includes(query) ||
          app.notes?.toLowerCase().includes(query);
      }
      if (statusFilter && matches) {
        matches = app.status === statusFilter;
      }
      if (timeFilter && matches && app.appointmentTime) {
        const appDate = new Date(app.appointmentTime);
        const now = new Date();
        const todayStart = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
        );
        const apptStart = new Date(
          appDate.getFullYear(),
          appDate.getMonth(),
          appDate.getDate(),
        );

        if (timeFilter === "TODAY") {
          matches = apptStart.getTime() === todayStart.getTime();
        } else if (timeFilter === "UPCOMING") {
          matches = apptStart.getTime() > todayStart.getTime();
        } else if (timeFilter === "PAST") {
          matches = apptStart.getTime() < todayStart.getTime();
        }
      }
      if (dateFilter && matches && app.appointmentTime) {
        const appDate = new Date(app.appointmentTime).toDateString();
        const filterDate = new Date(dateFilter).toDateString();
        matches = appDate === filterDate;
      }
      return matches;
    });
  }, [appointments, search, statusFilter, timeFilter, dateFilter]);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, page]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "green";
      case "CANCELLED":
        return "red";
      case "SCHEDULED":
      case "RESCHEDULED":
      default:
        return "blue";
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Paper shadow="xs" p="md" radius="lg" className="border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
            <TextInput
              placeholder="Search patient or reason..."
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(e) => {
                setSearch(e.currentTarget.value);
                setPage(1);
              }}
              className="w-full md:w-72"
              radius="md"
              size="md"
            />
            <div className="flex gap-2 w-full md:w-auto">
              <Select
                placeholder="Status"
                leftSection={<IconFilter size={16} />}
                data={[
                  { value: "SCHEDULED", label: "Scheduled" },
                  { value: "COMPLETED", label: "Completed" },
                  { value: "CANCELLED", label: "Cancelled" },
                ]}
                value={statusFilter}
                onChange={(v) => {
                  setStatusFilter(v);
                  setPage(1);
                }}
                clearable
                radius="md"
                size="md"
                className="w-36"
              />
              <Select
                placeholder="Timeline"
                leftSection={<IconClock size={16} />}
                data={[
                  { value: "TODAY", label: "Today" },
                  { value: "UPCOMING", label: "Upcoming" },
                  { value: "PAST", label: "Past" },
                ]}
                value={timeFilter}
                onChange={(v) => {
                  setTimeFilter(v);
                  setPage(1);
                }}
                clearable
                radius="md"
                size="md"
                className="w-32"
              />
              <DateInput
                placeholder="Date"
                value={dateFilter}
                onChange={(d: any) => {
                  setDateFilter(d);
                  setPage(1);
                }}
                clearable
                radius="md"
                size="md"
                className="w-40"
                leftSection={<IconCalendarEvent size={16} />}
              />
            </div>
          </div>
        </div>
      </Paper>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative min-h-[400px]">
        <LoadingOverlay visible={loading} overlayProps={{ blur: 2 }} />

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase">
                  Sr.
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase">
                  Patient
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase">
                  Date & Time
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase">
                  Purpose
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase text-center">
                  Status
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400">
                    <IconCalendarEvent
                      size={48}
                      className="mx-auto mb-4 opacity-20"
                    />
                    <Text fw={500}>No appointments found</Text>
                  </td>
                </tr>
              ) : (
                paginatedData.map((rowData, index) => (
                  <tr
                    key={rowData.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-6 text-sm text-slate-500">
                      {(page - 1) * itemsPerPage + index + 1}
                    </td>
                    <td className="py-4 px-6">
                      <Group gap="sm">
                        <Avatar color="cyan" radius="xl">
                          {rowData.patientName?.charAt(0)}
                        </Avatar>
                        <Text size="sm" fw={600}>
                          {rowData.patientName}
                        </Text>
                      </Group>
                    </td>
                    <td className="py-4 px-6">
                      <Badge
                        variant="light"
                        color="blue"
                        leftSection={<IconClock size={12} />}
                      >
                        {dateAndTime(rowData.appointmentTime)}
                      </Badge>
                    </td>
                    <td className="py-4 px-6 max-w-[200px]">
                      <Text size="sm" fw={500} truncate>
                        {rowData.reason}
                      </Text>
                      <Tooltip label={rowData.notes} disabled={!rowData.notes}>
                        <Text size="xs" c="dimmed" truncate>
                          {rowData.notes}
                        </Text>
                      </Tooltip>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Badge
                        color={getStatusColor(rowData.status)}
                        variant="filled"
                      >
                        {rowData.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        <Menu position="bottom-end" shadow="md">
                          <Menu.Target>
                            <ActionIcon variant="subtle" color="gray">
                              <IconDotsVertical size={20} />
                            </ActionIcon>
                          </Menu.Target>
                          <Menu.Dropdown>
                            <Menu.Item
                              leftSection={<IconEye size={16} />}
                              onClick={() => handleViewDetails(rowData.id)}
                            >
                              View Details
                            </Menu.Item>
                            <Menu.Divider />
                            <Menu.Item
                              leftSection={<IconCheck size={16} />}
                              color="green"
                              onClick={() =>
                                onStatusUpdate(rowData.id, "COMPLETED")
                              }
                              disabled={
                                rowData.status !== "SCHEDULED" &&
                                rowData.status !== "RESCHEDULED"
                              }
                            >
                              Mark Completed
                            </Menu.Item>

                            <Menu.Item
                              leftSection={<IconX size={16} />}
                              color="red"
                              onClick={() =>
                                onStatusUpdate(rowData.id, "CANCELLED")
                              }
                              disabled={
                                rowData.status !== "SCHEDULED" &&
                                rowData.status !== "RESCHEDULED"
                              }
                            >
                              Cancel Appointment
                            </Menu.Item>
                          </Menu.Dropdown>
                        </Menu>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filteredData.length > 0 && (
          <div className="flex justify-between items-center p-4 border-t border-slate-100 bg-slate-50/50">
            <Text size="sm" c="dimmed">
              Showing <b>{(page - 1) * itemsPerPage + 1}</b> to{" "}
              <b>{Math.min(page * itemsPerPage, filteredData.length)}</b> of{" "}
              <b>{filteredData.length}</b>
            </Text>
            <Pagination
              total={totalPages}
              value={page}
              onChange={setPage}
              color="blue"
              radius="md"
            />
          </div>
        )}
      </div>

      {/* Details Modal */}
      <Modal
        opened={detailsOpened}
        onClose={() => setDetailsOpened(false)}
        title={
          <Group gap="xs">
            <IconInfoCircle size={20} className="text-blue-500" />
            <Text fw={700} size="lg">
              Appointment Details
            </Text>
          </Group>
        }
        size="lg"
        radius="lg"
        centered
        overlayProps={{ blur: 3, opacity: 0.55 }}
      >
        <LoadingOverlay visible={detailsLoading} overlayProps={{ blur: 2 }} />
        {selectedDetails && (
          <div className="flex flex-col gap-6 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Patient Info Section */}
              <Paper withBorder p="md" radius="md" className="bg-slate-50/50">
                <Text
                  fw={700}
                  size="sm"
                  mb="md"
                  className="text-slate-500 uppercase tracking-wider flex items-center gap-2"
                >
                  <IconUser size={16} /> Patient Information
                </Text>
                <div className="space-y-3">
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">
                      Name
                    </Text>
                    <Text fw={600}>{selectedDetails.patientName}</Text>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">
                      Email
                    </Text>
                    <Group gap={6}>
                      <IconMail size={14} className="text-slate-400" />
                      <Text size="sm">
                        {selectedDetails.patientEmail || "N/A"}
                      </Text>
                    </Group>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">
                      Phone
                    </Text>
                    <Group gap={6}>
                      <IconPhone size={14} className="text-slate-400" />
                      <Text size="sm">
                        {selectedDetails.patientPhone || "N/A"}
                      </Text>
                    </Group>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">
                      Address
                    </Text>
                    <Group gap={6}>
                      <IconMapPin size={14} className="text-slate-400" />
                      <Text size="sm" className="wrap-break-word">
                        {selectedDetails.patientAddress || "N/A"}
                      </Text>
                    </Group>
                  </div>
                </div>
              </Paper>

              {/* Appointment Info Section */}
              <Paper withBorder p="md" radius="md" className="bg-slate-50/50">
                <Text
                  fw={700}
                  size="sm"
                  mb="md"
                  className="text-slate-500 uppercase tracking-wider flex items-center gap-2"
                >
                  <IconCalendarEvent size={16} /> Schedule Details
                </Text>
                <div className="space-y-3">
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">
                      Date & Time
                    </Text>
                    <Badge variant="light" color="blue" fullWidth size="lg">
                      {dateAndTime(selectedDetails.appointmentTime)}
                    </Badge>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">
                      Status
                    </Text>
                    <Badge
                      color={getStatusColor(selectedDetails.status)}
                      variant="filled"
                      fullWidth
                      size="lg"
                    >
                      {selectedDetails.status}
                    </Badge>
                  </div>
                </div>
              </Paper>
            </div>

            {/* Consultation Section */}
            <Paper withBorder p="md" radius="md" className="bg-blue-50/30">
              <Text
                fw={700}
                size="sm"
                mb="md"
                className="text-slate-500 uppercase tracking-wider flex items-center gap-2"
              >
                <IconFileText size={16} /> Consultation Notes
              </Text>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <Text size="xs" c="dimmed">
                    Reason for Visit
                  </Text>
                  <Text fw={600} className="text-blue-700">
                    {selectedDetails.reason || "No reason provided"}
                  </Text>
                </div>
                <div className="flex flex-col">
                  <Text size="xs" c="dimmed">
                    Additional Notes
                  </Text>
                  <Paper
                    withBorder
                    p="sm"
                    radius="sm"
                    className="bg-white min-h-[80px]"
                  >
                    <Text size="sm" className="whitespace-pre-wrap">
                      {selectedDetails.notes ||
                        "No additional notes provided by the patient."}
                    </Text>
                  </Paper>
                </div>
              </div>
            </Paper>

            <Group justify="flex-end" mt="md">
              <Button
                variant="filled"
                color="blue"
                onClick={() => navigate("" + selectedDetails.id)}
              >
                View Detailed Report
              </Button>
              <Button
                variant="filled"
                color="red"
                onClick={() => setDetailsOpened(false)}
              >
                Close
              </Button>
            </Group>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DoctorAppointmentTable;
