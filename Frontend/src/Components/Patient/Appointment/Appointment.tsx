import { useEffect, useState } from "react";
import { Button, LoadingOverlay, Modal, Select, Textarea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useForm } from "@mantine/form";
import { DateInput } from "@mantine/dates";
import { Badge, Text } from "@mantine/core";
import { useSelector } from "react-redux";
import { getDoctorDropdown } from "../../../Service/DoctorProfileService";
import {
  cancelAppointment,
  getAppointmentByPatient,
  ScheduleAppointment,
  updateAppointment,
} from "../../../Service/AppointmentService";
import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
import { appointmentReason } from "../../../Data/DropDownData";
import AppointmentTable from "./AppointmentTable";

const Appointment = () => {
  const user = useSelector((state: any) => state.user);
  const [opened, { open, close }] = useDisclosure(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [doctor, setDoctor] = useState<any[]>([]);

  const fetchAppointments = () => {
    setLoading(true);
    getAppointmentByPatient(user?.profileId || user?.id)
      .then((data) => {
        setAppointments(data);
      })
      .catch((err) => {
        errorNotification(err.response?.data?.message || "Failed to get appointments");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAppointments();
    getDoctorDropdown().then((data) => {
      setDoctor(
        data.map((item: any) => ({
          label: "Dr. " + item.name,
          value: "" + item.id,
        })),
      );
    });
  }, []);

  const form = useForm({
    initialValues: {
      doctorId: "",
      appointmentDate: null as Date | null,
      appointmentTimeSlot: "",
      reason: "",
      notes: "",
    },
    validate: {
      doctorId: (value) => (value ? null : "Doctor is required"),
      appointmentDate: (value) => (value ? null : "Appointment date is required"),
      appointmentTimeSlot: (value) => (value ? null : "Appointment time is required"),
      reason: (value) => (value ? null : "Reason is required"),
    },
  });

  const TIME_SLOTS = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM"
  ];

  const handleAddSubmit = (values: any) => {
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

    const payload = {
      doctorId: values.doctorId,
      reason: values.reason,
      notes: values.notes,
      patientId: user?.profileId || user?.id,
      appointmentTime: date.toISOString().slice(0, 19),
    };

    setLoading(true);
    ScheduleAppointment(payload)
      .then(() => {
        close();
        form.reset();
        successNotification("Appointment scheduled successfully");
        fetchAppointments();
      })
      .catch((err) => {
        errorNotification(err.response?.data?.message || "Failed to schedule appointment");
        setLoading(false);
      });
  };

  const handleEdit = async (id: string, data: any) => {
    await updateAppointment(id, data);
    fetchAppointments();
  };

  const handleDelete = async (id: string) => {
    await cancelAppointment(id);
    fetchAppointments();
  };

  return (
    <div className="flex flex-col gap-6 p-2 md:p-6 w-full h-full bg-gray-50 bg-opacity-30">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 font-serif">Appointments</h1>
          <p className="text-gray-500 mt-1">Manage all your scheduled and completed appointments.</p>
        </div>
      </div>

      <AppointmentTable
        appointments={appointments}
        doctors={doctor}
        loading={loading}
        onRefresh={fetchAppointments}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={open}
      />

      <Modal
        opened={opened}
        onClose={close}
        size="md"
        title={<div className="text-xl font-semibold text-blue-600">Schedule New Appointment</div>}
        centered
        overlayProps={{ blur: 3, opacity: 0.55 }}
        radius="lg"
      >
        <LoadingOverlay visible={loading} overlayProps={{ blur: 2, radius: "sm" }} zIndex={1000} />
        <form onSubmit={form.onSubmit(handleAddSubmit)} className="flex flex-col gap-5 mt-2">
          <Select
            withAsterisk
            data={doctor}
            label="Doctor"
            placeholder="Select Doctor"
            {...form.getInputProps("doctorId")}
            searchable
          />
          <DateInput
            minDate={new Date()}
            withAsterisk
            label="Appointment Date"
            placeholder="Pick date"
            {...form.getInputProps("appointmentDate")}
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
                  variant={form.values.appointmentTimeSlot === slot ? "filled" : "outline"}
                  color={form.values.appointmentTimeSlot === slot ? "blue" : "gray"}
                  className="cursor-pointer hover:bg-blue-50 transition-colors"
                  onClick={() => form.setFieldValue("appointmentTimeSlot", slot)}
                >
                  {slot}
                </Badge>
              ))}
            </div>
            {form.errors.appointmentTimeSlot && (
              <Text c="red" size="xs" mt={5}>
                {form.errors.appointmentTimeSlot as string}
              </Text>
            )}
          </div>
          <Select
            withAsterisk
            label="Reason for Appointment"
            placeholder="Select Reason"
            data={appointmentReason}
            {...form.getInputProps("reason")}
            searchable
          />
          <Textarea
            label="Additional Notes"
            placeholder="Enter any Additional Notes"
            minRows={3}
            autosize
            {...form.getInputProps("notes")}
          />
          <div className="flex gap-3 justify-end mt-4">
            <Button variant="default" onClick={close}>Cancel</Button>
            <Button type="submit" color="blue">Schedule Appointment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Appointment;
