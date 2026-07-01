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
  Table,
  Badge,
  ScrollArea,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { DatePickerInput } from "@mantine/dates";
import {
  IconStethoscope,
  IconReportMedical,
  IconNotes,
  IconCalendarEvent,
  IconPlus,
  IconTrash,
  IconDeviceFloppy,
  IconPrescription,
  IconTestPipe,
  IconUserShare,
  IconArrowLeft,
  IconFilter,
  IconSearch,
} from "@tabler/icons-react";
import { useParams } from "react-router-dom";
import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
import {
  commonSymptoms,
  medicalTests,
  medicineDosage,
  medicineDuration,
  medicineInstructions,
  medicineType,
} from "../../../Data/DropDownData";
import {
  createMedicalReport,
  getRecordsByPatientId,
  isReportExits,
} from "../../../Service/AppointmentService";
import { useEffect, useState, useMemo } from "react";
import { formatDate } from "../../../Utility/DateUtility";
import { getAllMedicine } from "../../../Service/MedicineService";
import { upperFirst } from "@mantine/hooks";

interface PrescriptionItem {
  id?: number;
  name: string;
  medicineId?: string | number | undefined;
  dosage: string;
  frequency: string;
  duration: number;
  route: string;
  type: string;
  instructions: string;
  prescriptionId?: number;
  notes: string;
}

interface MedicalRecord {
  id: number;
  appointmentId: number;
  patientId: number;
  doctorId: number;
  doctorName: string;
  diagnosis: string;
  symptoms: string[];
  tests: string[];
  notes: string;
  referral: string;
  followUpDate: string;
  createdAt: string;
}

const ApReport = ({
  patientId,
  doctorId,
  onReportSaved,
}: {
  patientId?: number;
  doctorId?: number;
  onReportSaved?: () => void;
}) => {
  const { id } = useParams();
  const appIdNum = id ? parseInt(id) : 0;
  const pIdNum = patientId ? Number(patientId) : 0;
  const dIdNum = doctorId ? Number(doctorId) : 0;

  const [isCreating, setIsCreating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [search, setSearch] = useState("");
  const [reportExists, setReportExists] = useState(false);
  const [medicinesList, setMedicinesList] = useState<any[]>([]);
  const [medicineMap, setMedicineMap] = useState<Record<string, any>>({});

  const fetchRecords = () => {
    getAllMedicine()
      .then((res: any) => {
        console.table(res);
        const list = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
            ? res.data
            : [];
        setMedicinesList(list);
        const map: Record<number, any> = {};
        list.forEach((m: any) => {
          if (m?.id) map[m.id] = m;
        });
        setMedicineMap(map);
      })
      .catch((err) => {
        console.error("Failed to fetch medicines:", err);
      });
    getRecordsByPatientId(pIdNum)
      .then((res) => {
        setRecords(res);
      })
      .catch(() => {
        errorNotification("Failed to get medical report history");
      });

    if (appIdNum) {
      isReportExits(appIdNum)
        .then((res) => {
          setReportExists(res);
        })
        .catch((err) => {
          console.log("Check record exists error:", err);
        });
    }
  };

  useEffect(() => {
    if (pIdNum) {
      fetchRecords();
    }
  }, [pIdNum, appIdNum]);

  const filteredRecords = useMemo(() => {
    if (!search.trim()) return records;
    const s = search.toLowerCase();
    return records.filter(
      (r) =>
        r.diagnosis?.toLowerCase().includes(s) ||
        r.doctorName?.toLowerCase().includes(s) ||
        r.notes?.toLowerCase().includes(s),
    );
  }, [records, search]);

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
            medicineId: "",
            name: "",
            dosage: "",
            frequency: "",
            duration: 0,
            route: "",
            type: "",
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
    if (submitting || reportExists) return;
    setSubmitting(true);

    const payload = {
      ...values,
      prescription: {
        ...values.prescription,
        medicines: values.prescription.medicines.map((med) => ({
          ...med,
          medicineId:
            med.medicineId === "Other" || med.medicineId === ""
              ? null
              : Number(med.medicineId),
          frequency: med.frequency,
        })),
      },
    };

    createMedicalReport(payload)
      .then(() => {
        successNotification("Medical report saved successfully");
        form.reset();
        setIsCreating(false);
        setReportExists(true);
        fetchRecords();
        onReportSaved?.();
      })
      .catch((err) => {
        errorNotification(
          "Failed to save medical report " +
            (err.response?.data?.message || err.message),
        );
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const addMedicine = () => {
    form.insertListItem("prescription.medicines", {
      medicineId: "",
      name: "",
      dosage: "",
      frequency: "",
      duration: 0,
      route: "",
      type: "Tablet",
      instructions: "",
      notes: "",
    });
  };

  const handleChangeMed = (medId: string | null, index: number) => {
    if (medId && medId !== "Other") {
      const selectedMed = medicineMap[medId];
      form.setFieldValue(
        `prescription.medicines.${index}.medicineId`,
        selectedMed?.id ? String(selectedMed.id) : "",
      );
      form.setFieldValue(
        `prescription.medicines.${index}.name`,
        selectedMed?.name || "",
      );
      form.setFieldValue(
        `prescription.medicines.${index}.dosage`,
        selectedMed?.dosage || "",
      );
      form.setFieldValue(
        `prescription.medicines.${index}.type`,
        selectedMed?.type ? upperFirst(selectedMed.type.toLowerCase()) : "",
      );
    } else {
      form.setFieldValue(`prescription.medicines.${index}.name`, "");
      form.setFieldValue(
        `prescription.medicines.${index}.medicineId`,
        medId || "",
      );
      form.setFieldValue(`prescription.medicines.${index}.dosage`, "");
      form.setFieldValue(`prescription.medicines.${index}.type`, "");
    }
  };
  if (!isCreating) {
    return (
      <Card withBorder padding="xl" radius="md" shadow="sm">
        <Group justify="space-between" mb="xl">
          <Group gap="sm">
            <ThemeIcon size="xl" radius="md" variant="light" color="blue">
              <IconReportMedical size={24} />
            </ThemeIcon>
            <div>
              <Title order={3}>Medical Records History</Title>
              <Text c="dimmed" size="xs">
                View and manage clinical observations
              </Text>
            </div>
          </Group>
          <Group gap="md">
            {records.length > 0 && (
              <TextInput
                placeholder="Filter history..."
                leftSection={<IconSearch size={16} />}
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
                className="w-64"
                size="sm"
                radius="md"
              />
            )}
            {!reportExists && (
              <Button
                leftSection={<IconPlus size={18} />}
                onClick={() => setIsCreating(true)}
                size="sm"
              >
                Create New Report
              </Button>
            )}
            {reportExists && (
              <Badge color="green" variant="light" size="lg" radius="sm">
                Report Created
              </Badge>
            )}
          </Group>
        </Group>

        <ScrollArea>
          <Table
            verticalSpacing="md"
            highlightOnHover
            withTableBorder
            striped
            className="w-full"
          >
            <Table.Thead bg="gray.1">
              <Table.Tr>
                <Table.Th style={{ width: "25%" }}>Doctor Name</Table.Th>
                <Table.Th style={{ width: "20%" }}>Report Date</Table.Th>
                <Table.Th style={{ width: "25%" }}>Diagnosis</Table.Th>
                <Table.Th style={{ width: "30%" }}>Clinical Notes</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <Table.Tr key={record.id}>
                    <Table.Td>
                      <Group gap="xs">
                        <IconStethoscope size={16} color="#228be6" />
                        <Text size="sm" fw={500}>
                          Dr. {record.doctorName}
                        </Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{formatDate(record.createdAt)}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge variant="dot" color="blue" size="sm">
                        {record.diagnosis}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Text
                        size="sm"
                        c="dimmed"
                        lineClamp={1}
                        title={record.notes}
                      >
                        {record.notes || "No notes"}
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <Stack align="center" py={60} gap="xs">
                      <IconFilter size={48} color="#dee2e6" stroke={1} />
                      <Text fw={500}>No reports found for this patient.</Text>
                      <Button
                        variant="subtle"
                        size="xs"
                        onClick={() => setIsCreating(true)}
                      >
                        Create the first report now
                      </Button>
                    </Stack>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-4">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="xl">
          <Card
            withBorder
            padding="md"
            radius="md"
            bg="blue.0"
            styles={{
              root: { borderStyle: "dashed", borderColor: "#228be6" },
            }}
          >
            <Group justify="space-between">
              <Group gap="sm">
                <ActionIcon
                  variant="light"
                  color="blue"
                  onClick={() => setIsCreating(false)}
                >
                  <IconArrowLeft size={18} />
                </ActionIcon>
                <Text fw={600} c="blue.9">
                  Creating New Medical Report
                </Text>
              </Group>
            </Group>
          </Card>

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
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Referral"
                  placeholder="Refer to another specialist..."
                  leftSection={<IconUserShare size={16} />}
                  {...form.getInputProps("referral")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <DatePickerInput
                  label="Follow-Up Date"
                  placeholder="Select follow-up date"
                  leftSection={<IconCalendarEvent size={16} />}
                  clearable
                  minDate={new Date()}
                  {...form.getInputProps("followUpDate")}
                />
              </Grid.Col>
              <Grid.Col span={12}>
                <Textarea
                  label="Additional Notes"
                  placeholder="Observation notes, patient concerns, etc."
                  minRows={3}
                  leftSection={<IconNotes size={16} />}
                  {...form.getInputProps("notes")}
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
                      {/* Row 1: Medicine selection + Type + Dosage + Delete */}
                      <Grid.Col
                        span={{
                          base: 12,
                          md:
                            form.values.prescription.medicines[index]
                              .medicineId === "Other"
                              ? 3
                              : 5,
                        }}
                      >
                        <Select
                          label="Medicine Name"
                          placeholder="Ex: Paracetamol"
                          size="xs"
                          data={[
                            ...medicinesList
                              .filter((m) => {
                                const isSelectedElsewhere =
                                  form.values.prescription.medicines.some(
                                    (otherItem, otherIdx) =>
                                      otherIdx !== index &&
                                      String(otherItem.medicineId) ===
                                        String(m.id),
                                  );
                                return !isSelectedElsewhere;
                              })
                              .map((m) => ({
                                value: String(m.id),
                                label: `${m.name} (${m.dosage}mg) - ${upperFirst(m.manufacturer)}`,
                              })),
                            { value: "Other", label: "Other" },
                          ]}
                          searchable
                          {...form.getInputProps(
                            `prescription.medicines.${index}.medicineId`,
                          )}
                          onChange={(value) => handleChangeMed(value, index)}
                        />
                      </Grid.Col>
                      {form.values.prescription.medicines[index].medicineId ===
                        "Other" && (
                        <Grid.Col span={{ base: 6, md: 2 }}>
                          <TextInput
                            label="Custom Name"
                            placeholder="Ex: Paracetamol"
                            size="xs"
                            {...form.getInputProps(
                              `prescription.medicines.${index}.name`,
                            )}
                          />
                        </Grid.Col>
                      )}
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <Select
                          label="Type"
                          placeholder="Type"
                          disabled={
                            form.values.prescription.medicines[index].medicineId !== "Other"
                          }
                          size="xs"
                          data={medicineType}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.type`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <TextInput
                          label="Dosage (mg)"
                          disabled={
                            form.values.prescription.medicines[index].medicineId !== "Other"
                          }
                          placeholder="Ex: 500"
                          size="xs"
                          {...form.getInputProps(
                            `prescription.medicines.${index}.dosage`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 2 }}>
                        <Select
                          label="Frequency"
                          placeholder="Ex: 1-0-1"
                          size="xs"
                          data={medicineDosage}
                          searchable
                          allowDeselect={false}
                          {...form.getInputProps(
                            `prescription.medicines.${index}.frequency`,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col
                        span={{ base: 2, md: 1 }}
                        className="flex justify-end items-end"
                      >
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

                      {/* Row 2: Days + Instructions */}
                      <Grid.Col span={{ base: 6, md: 4 }}>
                        <Select
                          label="Days"
                          placeholder="Days"
                          size="xs"
                          data={medicineDuration}
                          searchable
                          {...form.getInputProps(
                            `prescription.medicines.${index}.duration`,
                          )}
                          onChange={(val) =>
                            form.setFieldValue(
                              `prescription.medicines.${index}.duration`,
                              Number(val),
                            )
                          }
                          value={form.values.prescription.medicines[
                            index
                          ].duration.toString()}
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 6, md: 4 }}>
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
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
          </Card>

          <Group justify="flex-end" mb="xl">
            <Button
              variant="outline"
              color="gray"
              onClick={() => setIsCreating(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="lg"
              color="blue"
              loading={submitting}
              disabled={submitting}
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
