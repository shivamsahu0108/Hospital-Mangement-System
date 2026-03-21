import {
  TextInput,
  Textarea,
  Button,
  Group,
  Stack,
  ActionIcon,
  Text,
  Card,
  Grid,
  Title,
  ThemeIcon,
  TagsInput,
  Paper,
  Select,
  Autocomplete,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { DatePickerInput } from "@mantine/dates";
import {
  IconStethoscope,
  IconReportMedical,
  IconNotes,
  IconCalendarTime,
  IconPlus,
  IconTrash,
  IconDeviceFloppy,
  IconPrescription,
  IconTestPipe,
  IconUserShare,
} from "@tabler/icons-react";
import { useParams } from "react-router-dom";
import { errorNotification, successNotification } from "../../../Utility/NotificationUtil";
import {
  commonSymptoms,
  medicalTests,
  medicineDosage,
  medicineDuration,
  medicineInstructions,
  commonMedicines,
  medicineRoute,
  medicineType,
} from "../../../Data/DropDownData";
import { createMedicalReport } from "../../../Service/AppointmentService";

interface PrescriptionItem {
  id?: number;
  name: string;
  medicineId?: number;
  dosage: string;
  frequency: string;
  duration: number;
  route: string;
  type: string;
  instructions: string;
  prescriptionId?: number;
  notes: string;
}

const ApReport = ({
  patientId,
  doctorId,
}: {
  patientId?: number;
  doctorId?: number;
}) => {
  const { id } = useParams();
  const appIdNum = id ? parseInt(id) : 0;
  const pIdNum = patientId ? Number(patientId) : 0;
  const dIdNum = doctorId ? Number(doctorId) : 0;

  const form = useForm({
    initialValues: {
      diagnosis: "",
      symptoms: [] as string[],
      tests: [] as string[],
      notes: "",
      referral: "",
      followUpDate: null as Date | null,
      prescription: {
        medicines: [
          {
            name: "",
            dosage: "",
            frequency: "",
            duration: 0,
            route: "Oral",
            type: "Tablet",
            instructions: "",
            notes: "",
          },
        ] as PrescriptionItem[],
        notes: "",
        prescriptionDate: new Date(),
        appointmentId: appIdNum,
        patientId: pIdNum,
        doctorId: dIdNum,
      },
      patientId: pIdNum,
      doctorId: dIdNum,
      appointmentId: appIdNum,
    },
    validate: {
      diagnosis: (value) => (value.length < 2 ? "Diagnosis is required" : null),
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Saving Medical Report:", values);
    createMedicalReport(values)
      .then((res) => {
        successNotification("Medical report saved successfully");
        form.reset();
      })
      .catch((err) => {
        errorNotification("Failed to save medical report " + err.response.data.message);
      });
  };

  const addMedicine = () => {
    form.insertListItem("prescription.medicines", {
      name: "",
      dosage: "",
      frequency: "",
      duration: 0,
      route: "Oral",
      type: "Tablet",
      instructions: "",
      notes: "",
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-4">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="xl">
          {/* Main Info Section */}
          <Card withBorder padding="xl" radius="md" shadow="xs">
            <Group mb="lg" gap="xs">
              <ThemeIcon variant="light" color="blue" size="lg">
                <IconReportMedical size={20} />
              </ThemeIcon>
              <Title order={4} className="text-slate-800">
                Medical Report Details
              </Title>
            </Group>

            <Grid gutter="xl">
              <Grid.Col span={12}>
                <TextInput
                  label="Diagnosis"
                  placeholder="Final diagnosis..."
                  withAsterisk
                  leftSection={<IconStethoscope size={16} />}
                  {...form.getInputProps("diagnosis")}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <TagsInput
                  label="Symptoms"
                  placeholder="Select or type symptoms"
                  description="If a symptom is not in the list, type it and press Enter"
                  data={commonSymptoms}
                  {...form.getInputProps("symptoms")}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <TagsInput
                  label="Recommended Tests"
                  placeholder="Select or type tests"
                  description="If a test is not in the list, type it and press Enter"
                  data={medicalTests}
                  leftSection={<IconTestPipe size={16} />}
                  {...form.getInputProps("tests")}
                />
              </Grid.Col>

              <Grid.Col span={12}>
                <Textarea
                  label="Additional Notes"
                  placeholder="Observation notes, patient concerns, etc."
                  minRows={3}
                  leftSection={<IconNotes size={16} className="" />}
                  {...form.getInputProps("notes")}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Referral (Optional)"
                  placeholder="Refer to another specialist..."
                  leftSection={<IconUserShare size={16} />}
                  {...form.getInputProps("referral")}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <DatePickerInput
                  label="Follow-up Date"
                  placeholder="Select next visit date"
                  clearable
                  leftSection={<IconCalendarTime size={16} />}
                  {...form.getInputProps("followUpDate")}
                />
              </Grid.Col>
            </Grid>
          </Card>

          {/* Prescription Section */}
          <Card withBorder padding="xl" radius="md" shadow="xs">
            <Group justify="space-between" mb="lg">
              <Group gap="xs">
                <ThemeIcon variant="light" color="indigo" size="lg">
                  <IconPrescription size={20} />
                </ThemeIcon>
                <Title order={4} className="text-slate-800">
                  Prescription
                </Title>
              </Group>
              <Group gap="sm">
                <DatePickerInput
                  placeholder="Prescription Date"
                  size="xs"
                  className="w-36"
                  {...form.getInputProps("prescription.prescriptionDate")}
                />
                <Button
                  variant="light"
                  color="indigo"
                  size="xs"
                  leftSection={<IconPlus size={16} />}
                  onClick={addMedicine}
                >
                  Add Medicine
                </Button>
              </Group>
            </Group>

            {form.values.prescription.medicines.length === 0 ? (
              <Paper
                withBorder
                p="xl"
                radius="md"
                className="bg-slate-50 border-dashed text-center"
              >
                <Text size="sm" c="dimmed">
                  No medicines added. Click "Add Medicine" to prescribe
                  medications.
                </Text>
              </Paper>
            ) : (
              <Stack gap="md">
                {form.values.prescription.medicines.map((_, index) => (
                  <Paper
                    key={index}
                    withBorder
                    p="md"
                    radius="md"
                    className="bg-slate-50/50"
                  >
                    <Grid align="flex-end" gutter="sm">
                      <Grid.Col span={{ base: 12, md: 4 }}>
                        <Autocomplete
                          label="Medicine Name"
                          placeholder="Ex: Paracetamol"
                          selectFirstOptionOnChange
                          size="xs"
                          data={commonMedicines}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.name`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <Select
                          label="Type"
                          placeholder="Type"
                          size="xs"
                          data={medicineType}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.type`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <Select
                          label="Dosage"
                          placeholder="Ex: 1-0-1"
                          size="xs"
                          data={medicineDosage}
                          searchable
                          allowDeselect={false}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.dosage`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <TextInput
                          label="Frequency"
                          placeholder="Daily"
                          size="xs"
                          {...form.getInputProps(
                            `prescription.medicines.${index}.frequency`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <Select
                          label="Days"
                          placeholder="Days"
                          size="xs"
                          data={medicineDuration}
                          searchable
                          {...form.getInputProps(
                            `prescription.medicines.${index}.duration`,
                          )}
                          onChange={(val) => form.setFieldValue(`prescription.medicines.${index}.duration`, Number(val))}
                          value={form.values.prescription.medicines[index].duration.toString()}
                        />
                      </Grid.Col>

                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <Select
                          label="Route"
                          placeholder="Route"
                          size="xs"
                          data={medicineRoute}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.route`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 3 }}>
                         <Select
                          label="Instructions"
                          placeholder="Select Instruction"
                          size="xs"
                          data={medicineInstructions}
                          searchable
                          allowDeselect={false}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.instructions`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 10, md: 6 }}>
                        <TextInput
                          label="Specific Note"
                          placeholder="Extra instructions..."
                          size="xs"
                          {...form.getInputProps(
                            `prescription.medicines.${index}.notes`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 2, md: 1 }} className="flex justify-end items-end">
                        <ActionIcon
                          color="red"
                          variant="light"
                          size="lg"
                          onClick={() =>
                            form.removeListItem("prescription.medicines", index)
                          }
                        >
                          <IconTrash size={18} />
                        </ActionIcon>
                      </Grid.Col>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
          </Card>

          <Group justify="flex-end">
            <Button
              type="submit"
              size="lg"
              color="blue"
              leftSection={<IconDeviceFloppy size={20} />}
              className="shadow-sm transition-all hover:scale-[1.02]"
            >
              Save Final Report
            </Button>
          </Group>
        </Stack>
      </form>
    </div>
  );
};

export default ApReport;


