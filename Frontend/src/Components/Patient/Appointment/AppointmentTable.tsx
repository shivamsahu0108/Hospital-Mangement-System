import { useState, useMemo } from "react";
import {
  ActionIcon,
  Button,
  Modal,
  Select,
  Textarea,
  LoadingOverlay,
  Text,
  TextInput,
  Badge,
  Menu,
  Pagination,
  Group,
  Avatar,
  Paper,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useForm } from "@mantine/form";
import { DateInput } from "@mantine/dates";
import {
  IconEdit,
  IconPlus,
  IconTrash,
  IconCalendarEvent,
  IconSearch,
  IconFilter,
  IconX,
  IconDotsVertical,
  IconClock,
  IconFileText,
  IconEye,
  IconUser,
  IconPhone,
  IconMail,
  IconMapPin,
  IconStethoscope,
  IconInfoCircle,
} from "@tabler/icons-react";



import { dateAndTime } from "../../../Utility/DateUtility";
import { appointmentReason } from "../../../Data/DropDownData";
import { modals } from "@mantine/modals";
import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
import { getAppointmentDetails } from "../../../Service/AppointmentService";


interface AppointmentTableProps {
  appointments: any[];
  doctors: any[];
  loading: boolean;
  onRefresh: () => void;
  onEdit: (id: string, data: any) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onAdd: () => void;
}

const AppointmentTable: React.FC<AppointmentTableProps> = ({
  appointments,
  doctors,
  loading,
  onEdit,
  onDelete,
  onAdd,
}) => {
  // Global View State
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState<Date | null>(null);
  const [page, setPage] = useState(1);
  const itemsPerPage = 7;

  // Edit Modal State
  const [editOpened, { open: openEdit, close: closeEdit }] =
    useDisclosure(false);
  const [editLoading, setEditLoading] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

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
    } catch (err: any) {
      errorNotification("Failed to fetch appointment details");
      setDetailsOpened(false);
    } finally {
      setDetailsLoading(false);
    }
  };


  const editForm = useForm({
    initialValues: {
      doctorId: "",
      appointmentDate: null as Date | null,
      appointmentTimeSlot: "",
      reason: "",
      notes: "",
    },
    validate: {
      doctorId: (value) => (value ? null : "Doctor is required"),
      appointmentDate: (value) =>
        value ? null : "Appointment date is required",
      appointmentTimeSlot: (value) =>
        value ? null : "Appointment time is required",
      reason: (value) => (value ? null : "Reason is required"),
    },
  });

  const TIME_SLOTS = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
  ];

  // Derived filtered & paginated data
  const filteredData = useMemo(() => {
    return appointments.filter((app) => {
      let matches = true;
      if (search.trim() !== "") {
        const query = search.toLowerCase();
        matches =
          app.doctorName?.toLowerCase().includes(query) ||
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

  const handleEditClick = (rowData: any) => {
    setSelectedAppointment(rowData);
    const docId = doctors.find(
      (d: any) =>
        d.label === `Dr. ${rowData.doctorName}` ||
        d.label === rowData.doctorName,
    )?.value;

    const apptDate = rowData.appointmentTime
      ? new Date(rowData.appointmentTime)
      : new Date();

    let hoursStr = apptDate.getHours();
    let modifier = "AM";
    if (hoursStr >= 12) {
      modifier = "PM";
      if (hoursStr > 12) hoursStr -= 12;
    }
    if (hoursStr === 0) hoursStr = 12;
    const hh = String(hoursStr).padStart(2, "0");
    const mm = String(apptDate.getMinutes()).padStart(2, "0");
    const slotStr = `${hh}:${mm} ${modifier}`;

    editForm.setValues({
      doctorId: docId || "",
      appointmentDate: apptDate,
      appointmentTimeSlot: slotStr,
      reason: appointmentReason.includes(rowData.reason)
        ? rowData.reason
        : appointmentReason[0],
      notes: rowData.notes || "",
    });
    openEdit();
  };

  const handleEditSubmit = async (values: any) => {
    if (!selectedAppointment) return;
    if (!values.appointmentDate || !values.appointmentTimeSlot) return;

    const date = new Date(values.appointmentDate);
    const [time, modifier] = values.appointmentTimeSlot.split(" ");
    let [hours, minutes] = time.split(":");
    let h = parseInt(hours, 10);
    if (h === 12) {
      h = modifier === "PM" ? 12 : 0;
    } else if (modifier === "PM") {
      h += 12;
    }
    date.setHours(h, parseInt(minutes, 10), 0, 0);

    setEditLoading(true);
    const payload = {
      doctorId: values.doctorId,
      reason: values.reason,
      notes: values.notes,
      appointmentTime: date.toISOString().slice(0, 19),
    };

    try {
      await onEdit(selectedAppointment.id, payload);
      successNotification("Appointment updated successfully");
      closeEdit();
    } catch (err: any) {
      errorNotification(
        err.response?.data?.message || "Failed to update appointment",
      );
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteClick = (rowData: any) => {
    modals.openConfirmModal({
      title: (
        <span className="text-xl font-serif font-semibold">
          Cancel Appointment?
        </span>
      ),
      children: (
        <Text size="sm">
          Are you sure you want to cancel the appointment with{" "}
          <b>Dr. {rowData.doctorName}</b>? This action cannot be undone.
        </Text>
      ),
      labels: { confirm: "Confirm Cancellation", cancel: "Keep Appointment" },
      confirmProps: { color: "red" },
      onConfirm: async () => {
        try {
          await onDelete(rowData.id);
          successNotification("Appointment cancelled successfully");
        } catch (error: any) {
          errorNotification(
            error.response?.data?.message ||
              "Something went wrong while cancelling",
          );
        }
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Filter Bar */}
      <Paper
        shadow="xs"
        p="md"
        radius="lg"
        className="border border-gray-100 bg-white"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
            <TextInput
              placeholder="Search doctor, reason..."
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
                placeholder="All Status"
                leftSection={<IconFilter size={16} />}
                data={[
                  { value: "SCHEDULED", label: "Scheduled" },
                  { value: "COMPLETED", label: "Completed" },
                  { value: "CANCELLED", label: "Cancelled" },
                  { value: "RESCHEDULED", label: "Rescheduled" },
                ]}
                value={statusFilter}
                onChange={(v) => {
                  setStatusFilter(v);
                  setPage(1);
                }}
                clearable
                radius="md"
                size="md"
                className="w-36 grow"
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
                className="w-32 grow"
              />
              <DateInput
                placeholder="Any Date"
                value={dateFilter}
                onChange={(d: any) => {
                  setDateFilter(d);
                  setPage(1);
                }}
                clearable
                radius="md"
                size="md"
                className="w-40 grow"
                leftSection={<IconCalendarEvent size={16} />}
              />
            </div>
          </div>

          <Button
            leftSection={<IconPlus size={18} />}
            onClick={onAdd}
            variant="gradient"
            gradient={{ from: "blue", to: "cyan" }}
            size="md"
            radius="md"
            className="shadow-sm font-semibold transition-transform hover:scale-105"
          >
            New Appointment
          </Button>
        </div>
      </Paper>

      {/* Main Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative min-h-[400px]">
        <LoadingOverlay visible={loading} overlayProps={{ blur: 2 }} />

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">
                  Sr.
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">
                  Doctor
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider">
                  Purpose & Notes
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-center">
                  Status
                </th>
                <th className="py-4 px-6 font-semibold text-slate-600 text-sm uppercase tracking-wider text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="flex flex-col items-center justify-center p-16 text-gray-400">
                      <IconCalendarEvent
                        size={64}
                        stroke={1}
                        className="mb-4 text-gray-300"
                      />
                      <Text size="lg" fw={500} c="dimmed">
                        No appointments found
                      </Text>
                      <Text size="sm" c="dimmed">
                        Try adjusting your filters or booking a new one.
                      </Text>
                      {(search || statusFilter || timeFilter || dateFilter) && (
                        <Button
                          variant="subtle"
                          color="gray"
                          mt="md"
                          onClick={() => {
                            setSearch("");
                            setStatusFilter(null);
                            setTimeFilter(null);
                            setDateFilter(null);
                          }}
                          leftSection={<IconX size={16} />}
                        >
                          Clear Filters
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedData.map((rowData, index) => {
                  const isCancelled = rowData.status === "CANCELLED";
                  const isCompleted = rowData.status === "COMPLETED";

                  return (
                    <tr
                      key={rowData.id}
                      className={`
                        border-b last:border-0 border-slate-100 hover:bg-slate-50 transition-colors
                        ${isCancelled ? "opacity-70 bg-red-50/30" : ""}
                      `}
                    >
                      <td className="py-4 px-6 text-sm text-slate-500 font-medium">
                        {(page - 1) * itemsPerPage + index + 1}
                      </td>

                      {/* Doctor Column */}
                      <td className="py-4 px-6">
                        <Group gap="sm">
                          <Avatar
                            color="blue"
                            radius="xl"
                            alt={rowData.doctorName}
                          >
                            {rowData.doctorName?.charAt(0) || "D"}
                          </Avatar>
                          <div>
                            <Text size="sm" fw={600} className="text-slate-800">
                              Dr. {rowData.doctorName}
                            </Text>
                          </div>
                        </Group>
                      </td>

                      {/* Time Column */}
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1">
                          <Badge
                            variant="light"
                            color="blue"
                            size="md"
                            leftSection={<IconClock size={12} />}
                            className="w-fit"
                          >
                            {dateAndTime(rowData.appointmentTime)}
                          </Badge>
                        </div>
                      </td>

                      {/* Notes Column */}
                      <td className="py-4 px-6 max-w-[250px]">
                        <Text
                          size="sm"
                          fw={500}
                          className="text-slate-700 truncate"
                        >
                          {rowData.reason}
                        </Text>
                        <Tooltip
                          label={rowData.notes}
                          disabled={!rowData.notes}
                          multiline
                          w={250}
                        >
                          <Text
                            size="xs"
                            c="dimmed"
                            className="truncate mt-1 flex items-center gap-1"
                          >
                            {rowData.notes ? (
                              <>
                                <IconFileText size={12} /> {rowData.notes}
                              </>
                            ) : (
                              "-"
                            )}
                          </Text>
                        </Tooltip>
                      </td>

                      {/* Status Column */}
                      <td className="py-4 px-6 text-center">
                        <Badge
                          color={getStatusColor(rowData.status)}
                          variant="light"
                          size="lg"
                          className="font-semibold uppercase tracking-wider"
                        >
                          {rowData.status}
                        </Badge>
                      </td>

                      {/* Actions Column */}
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center">
                          <Menu position="bottom-end" withArrow shadow="md">
                            <Menu.Target>
                              <ActionIcon
                                variant="subtle"
                                color="gray"
                                size="lg"
                              >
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
                                leftSection={<IconEdit size={16} />}
                                onClick={() => handleEditClick(rowData)}
                                disabled={isCancelled || isCompleted}
                                color="blue"
                              >
                                Edit Details
                              </Menu.Item>

                              <Menu.Divider />
                              <Menu.Item
                                leftSection={<IconTrash size={16} />}
                                color="red"
                                onClick={() => handleDeleteClick(rowData)}
                                disabled={isCancelled || isCompleted}
                              >
                                Cancel Appointment
                              </Menu.Item>
                            </Menu.Dropdown>
                          </Menu>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {filteredData.length > 0 && (
          <div className="flex flex-col md:flex-row justify-between items-center p-4 border-t border-slate-100 bg-slate-50/50">
            <Text size="sm" c="dimmed" className="mb-4 md:mb-0">
              Showing <b>{(page - 1) * itemsPerPage + 1}</b> to{" "}
              <b>{Math.min(page * itemsPerPage, filteredData.length)}</b> of{" "}
              <b>{filteredData.length}</b> appointments
            </Text>
            <Pagination
              total={totalPages}
              value={page}
              onChange={setPage}
              color="blue"
              radius="md"
              withEdges
            />
          </div>
        )}
      </div>

      {/* Edit Appointment Modal */}
      <Modal
        opened={editOpened}
        onClose={closeEdit}
        size="md"
        title={
          <div className="text-xl font-semibold text-blue-600 flex items-center gap-2">
            <IconEdit size={24} /> Edit Appointment
          </div>
        }
        centered
        overlayProps={{ blur: 3, opacity: 0.55 }}
        transitionProps={{ transition: "pop" }}
        radius="lg"
      >
        <LoadingOverlay
          visible={editLoading}
          overlayProps={{ blur: 2, radius: "sm" }}
          zIndex={1000}
        />
        <form
          onSubmit={editForm.onSubmit(handleEditSubmit)}
          className="flex flex-col gap-5 mt-2"
        >
          <Select
            withAsterisk
            data={doctors}
            label="Doctor"
            placeholder="Select Doctor"
            {...editForm.getInputProps("doctorId")}
            searchable
            disabled
            description="You cannot change the doctor for an existing appointment. Please cancel and re-book if needed."
          />
          <DateInput
            minDate={new Date()}
            withAsterisk
            label="Appointment Date"
            placeholder="Pick date"
            {...editForm.getInputProps("appointmentDate")}
            popoverProps={{ withinPortal: true }}
          />

          <div>
            <Text size="sm" fw={500} mb={5}>
              Available Time Slots <span className="text-red-500">*</span>
            </Text>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => (
                <Badge
                  key={slot}
                  size="lg"
                  variant={
                    editForm.values.appointmentTimeSlot === slot
                      ? "filled"
                      : "outline"
                  }
                  color={
                    editForm.values.appointmentTimeSlot === slot
                      ? "blue"
                      : "gray"
                  }
                  className="cursor-pointer hover:bg-blue-50 transition-colors"
                  onClick={() =>
                    editForm.setFieldValue("appointmentTimeSlot", slot)
                  }
                >
                  {slot}
                </Badge>
              ))}
            </div>
            {editForm.errors.appointmentTimeSlot && (
              <Text c="red" size="xs" mt={5}>
                {editForm.errors.appointmentTimeSlot as string}
              </Text>
            )}
          </div>
          <Select
            withAsterisk
            label="Reason for Appointment"
            placeholder="Select Reason"
            data={appointmentReason}
            {...editForm.getInputProps("reason")}
            searchable
          />
          <Textarea
            label="Additional Notes"
            placeholder="Update notes..."
            minRows={3}
            autosize
            {...editForm.getInputProps("notes")}
          />
          <div className="flex gap-3 justify-end mt-4">
            <Button variant="default" onClick={closeEdit}>
              Cancel
            </Button>
            <Button type="submit" color="blue">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Details Modal */}
      <Modal
        opened={detailsOpened}
        onClose={() => setDetailsOpened(false)}
        title={
          <Group gap="xs">
            <IconInfoCircle size={20} className="text-blue-500" />
            <Text fw={700} size="lg">Appointment Details</Text>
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
              {/* Doctor Info Section */}
              <Paper withBorder p="md" radius="md" className="bg-slate-50/50">
                <Text fw={700} size="sm" mb="md" className="text-slate-500 uppercase tracking-wider flex items-center gap-2">
                  <IconUser size={16} /> Doctor Information
                </Text>
                <div className="space-y-3">
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">Name</Text>
                    <Text fw={600}>Dr. {selectedDetails.doctorName}</Text>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">Specialization & Dept</Text>
                    <Group gap={6}>
                      <IconStethoscope size={14} className="text-slate-400" />
                      <Text size="sm">{selectedDetails.doctorSpecialization} ({selectedDetails.doctorDepartment})</Text>
                    </Group>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">Contact & Address</Text>
                    <div className="space-y-1">
                      <Group gap={6}>
                        <IconPhone size={14} className="text-slate-400" />
                        <Text size="sm">{selectedDetails.doctorPhone || "N/A"}</Text>
                      </Group>
                      <Group gap={6}>
                        <IconMapPin size={14} className="text-slate-400" />
                        <Text size="sm">{selectedDetails.doctorAddress || "N/A"}</Text>
                      </Group>
                    </div>
                  </div>
                </div>

              </Paper>

              {/* Appointment Info Section */}
              <Paper withBorder p="md" radius="md" className="bg-slate-50/50">
                <Text fw={700} size="sm" mb="md" className="text-slate-500 uppercase tracking-wider flex items-center gap-2">
                  <IconCalendarEvent size={16} /> Schedule Details
                </Text>
                <div className="space-y-3">
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">Date & Time</Text>
                    <Badge variant="light" color="blue" fullWidth size="lg">
                      {dateAndTime(selectedDetails.appointmentTime)}
                    </Badge>
                  </div>
                  <div className="flex flex-col">
                    <Text size="xs" c="dimmed">Status</Text>
                    <Badge color={getStatusColor(selectedDetails.status)} variant="filled" fullWidth size="lg">
                      {selectedDetails.status}
                    </Badge>
                  </div>
                </div>
              </Paper>
            </div>

            {/* Consultation Section */}
            <Paper withBorder p="md" radius="md" className="bg-blue-50/30">
              <Text fw={700} size="sm" mb="md" className="text-slate-500 uppercase tracking-wider flex items-center gap-2">
                 <IconFileText size={16} /> Consultation Notes
              </Text>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <Text size="xs" c="dimmed">Reason for Visit</Text>
                  <Text fw={600} className="text-blue-700">{selectedDetails.reason || "No reason provided"}</Text>
                </div>
                <div className="flex flex-col">
                  <Text size="xs" c="dimmed">Additional Notes</Text>
                  <Paper withBorder p="sm" radius="sm" className="bg-white min-h-[80px]">
                    <Text size="sm" className="whitespace-pre-wrap">
                      {selectedDetails.notes || "No additional notes provided."}
                    </Text>
                  </Paper>
                </div>
              </div>
            </Paper>

            <Group justify="flex-end" mt="md">
              <Button variant="light" onClick={() => setDetailsOpened(false)}>Close</Button>
            </Group>
          </div>
        )}
      </Modal>
    </div>

  );
};

export default AppointmentTable;
