import { useEffect, useMemo, useState } from "react";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Modal,
  NumberInput,
  Paper,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
  Autocomplete,
  Tooltip,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  IconCalendarTime,
  IconDeviceFloppy,
  IconPencil,
  IconPackage,
  IconSearch,
  IconVaccine,
} from "@tabler/icons-react";
import { commonMedicines, medicineType } from "../../../Data/DropDownData";
import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
import {
  AddMedicine as apiAddMedicine,
  getAllMedicine as apiGetAllMedicine,
  updateMedicine as apiUpdateMedicine,
} from "../../../Service/MedicineService";
import { formatDate } from "../../../Utility/DateUtility";

const medicineCategories = [
  "Antibiotic",
  "Analgesic",
  "Antipyretic",
  "Antacid",
  "Antiseptic",
  "Vitamin",
  "Supplement",
  "Cardiac",
  "Diabetes",
  "Respiratory",
  "Dermatology",
  "Other",
];

interface MedicineRecord {
  id: number;
  name: string;
  dosage: string;
  category: string;
  type: string;
  manufacturer: string;
  unitPrice: number;
  stock: number;
  createdAt: string;
}

interface MedicineFormValues {
  name: string;
  dosage: string;
  category: string;
  type: string;
  manufacturer: string;
  unitPrice: number | "";
  stock: number | "";
}

const STORAGE_KEY = "hospital-medicine-inventory";

const Medicine = () => {
  const [medicines, setMedicines] = useState<MedicineRecord[]>([]);
  const [search, setSearch] = useState("");
  const [createOpened, setCreateOpened] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<MedicineRecord | null>(
    null,
  );

  useEffect(() => {
    // try loading from backend first
    apiGetAllMedicine()
      .then((res: any) => {
        console.log("Fetched medicines from server:", res);
        if (Array.isArray(res)) {
          setMedicines(res);

          return;
        }
        // if backend returns wrapped payload, try to read .data
        if (Array.isArray(res?.data)) {
          setMedicines(res.data);
          return;
        }
        // fallback to localStorage
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (!stored) return;
        try {
          const parsed = JSON.parse(stored) as MedicineRecord[];
          if (Array.isArray(parsed)) {
            setMedicines(parsed);
          }
        } catch {
          errorNotification("Saved medicine data could not be loaded.");
        }
      })
      .catch(() => {
        // on error, fallback to localStorage
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (!stored) return;
        try {
          const parsed = JSON.parse(stored) as MedicineRecord[];
          if (Array.isArray(parsed)) {
            setMedicines(parsed);
          }
        } catch {
          errorNotification(
            "Failed to load medicines from server and local data is corrupt.",
          );
        }
      });
  }, []);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(medicines));
  }, [medicines]);

  const form = useForm<MedicineFormValues>({
    initialValues: {
      name: "",
      dosage: "",
      category: "",
      type: "Tablet",
      manufacturer: "",
      unitPrice: "",
      stock: "",
    },
    validate: {
      name: (value) =>
        value.trim().length < 2 ? "Medicine name is required" : null,
      dosage: (value) =>
        value.trim().length < 1 ? "Dosage is required" : null,
      category: (value) => (value ? null : "Category is required"),
      type: (value) => (value ? null : "Type is required"),
      manufacturer: (value) =>
        value.trim().length < 2 ? "Manufacturer is required" : null,
      unitPrice: (value) =>
        value === "" || Number(value) <= 0 ? "Enter a valid unit price" : null,
      stock: (value) =>
        value === "" || Number(value) < 0 ? "Enter a valid stock amount" : null,
    },
  });

  const filteredMedicines = useMemo(() => {
    if (!search.trim()) return medicines;

    const query = search.toLowerCase();
    return medicines.filter(
      (medicine) =>
        medicine.name.toLowerCase().includes(query) ||
        medicine.category.toLowerCase().includes(query) ||
        medicine.type.toLowerCase().includes(query) ||
        medicine.manufacturer.toLowerCase().includes(query),
    );
  }, [medicines, search]);

  const openCreateModal = () => {
    setEditingMedicine(null);
    form.reset();
    form.setFieldValue("type", "Tablet");
    setCreateOpened(true);
  };

  const openEditModal = (medicine: MedicineRecord) => {
    setEditingMedicine(medicine);
    form.setValues({
      name: medicine.name,
      dosage: medicine.dosage,
      category: medicine.category,
      type: medicine.type,
      manufacturer: medicine.manufacturer,
      unitPrice: medicine.unitPrice,
      stock: medicine.stock,
    });
    setCreateOpened(true);
  };

  const addMedicine = async (values: MedicineFormValues) => {
    const payload = {
      name: values.name.trim(),
      dosage: values.dosage.trim(),
      category: values.category,
      type: values.type,
      manufacturer: values.manufacturer.trim(),
      unitPrice: Number(values.unitPrice),
      stock: Number(values.stock),
    };

    try {
      const created = await apiAddMedicine(payload);
      const newRecord: MedicineRecord =
        created && created.id
          ? created
          : ({
              id: Date.now(),
              createdAt: new Date().toISOString(),
              ...payload,
            } as MedicineRecord);

      setMedicines((current) => [newRecord, ...current]);
      form.reset();
      form.setFieldValue("type", "Tablet");
      setCreateOpened(false);
      successNotification("Medicine added successfully");
    } catch (err: any) {
      errorNotification(
        "Failed to add medicine: " + (err?.message || "server error"),
      );
    }
  };

  const updateMedicine = async (values: MedicineFormValues) => {
    if (!editingMedicine) {
      return addMedicine(values);
    }

    const payload = {
      id: editingMedicine.id,
      createdAt: editingMedicine.createdAt,
      name: values.name.trim(),
      dosage: values.dosage.trim(),
      category: values.category,
      type: values.type,
      manufacturer: values.manufacturer.trim(),
      unitPrice: Number(values.unitPrice),
    };

    try {
      const updated = await apiUpdateMedicine(payload);
      const updatedRecord: MedicineRecord =
        updated && updated.id ? updated : ({ ...payload } as MedicineRecord);

      setMedicines((current) =>
        current.map((medicine) =>
          medicine.id === editingMedicine.id ? updatedRecord : medicine,
        ),
      );
      form.reset();
      form.setFieldValue("type", "Tablet");
      setEditingMedicine(null);
      setCreateOpened(false);
      successNotification("Medicine updated successfully");
    } catch (err: any) {
      errorNotification(
        "Failed to update medicine: " + (err?.message || "server error"),
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-2 md:p-6">
      <div>
        <Title order={2} className="text-slate-900">
          Medicine Management
        </Title>
        <Text c="dimmed" mt={4}>
          Add new medicines, track stock, and maintain inventory information in
          one place.
        </Text>
      </div>

      <Card withBorder radius="lg" shadow="sm">
        <Group justify="space-between" mb="md" align="flex-end">
          <div>
            <Title order={4}>Inventory List</Title>
            <Text size="sm" c="dimmed">
              {medicines.length} medicine{medicines.length === 1 ? "" : "s"} in
              inventory
            </Text>
          </div>
          <Group gap="sm" align="center" wrap="nowrap">
            <TextInput
              placeholder="Search medicines"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              className="w-72"
            />
            <Button
              leftSection={<IconVaccine size={18} />}
              onClick={openCreateModal}
            >
              Add Medicine
            </Button>
          </Group>
        </Group>

        <Paper withBorder radius="md" className="overflow-hidden">
          <Table striped highlightOnHover withTableBorder className="w-full">
            <Table.Thead bg="gray.1">
              <Table.Tr>
                <Table.Th>Medicine</Table.Th>
                <Table.Th>Menufacturer</Table.Th>
                <Table.Th>Dosage</Table.Th>
                <Table.Th>Stock</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Unit Price</Table.Th>
                <Table.Th>Added</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredMedicines.length > 0 ? (
                filteredMedicines.map((medicine) => (
                  <Table.Tr key={medicine.id}>
                    <Table.Td>
                      <div>
                        <Text fw={600}>{medicine.name}</Text>
                        <Text size="xs" c="dimmed">
                          {medicine.category}{" "}
                        </Text>
                      </div>
                    </Table.Td>
                    <Table.Td>
                      <Badge variant="light" color="grey" size="14">
                        {medicine.manufacturer}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      {medicine.dosage.includes("mg") ? medicine.dosage : `${medicine.dosage}mg`}
                    </Table.Td>
                    <Table.Td>{medicine.stock}</Table.Td>
                    <Table.Td>{medicine.type}</Table.Td>
                    <Table.Td>₹{medicine.unitPrice}</Table.Td>

                    <Table.Td>
                      <Group gap={6} wrap="nowrap">
                        <IconCalendarTime size={14} />
                        <Text size="sm">{formatDate(medicine.createdAt)}</Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={4} wrap="nowrap">
                        <Tooltip label="Edit" withArrow position="top">
                          <ActionIcon
                            variant="subtle"
                            color="blue"
                            onClick={() => openEditModal(medicine)}
                            aria-label="Edit medicine"
                          >
                            <IconPencil size={18} />
                          </ActionIcon>
                        </Tooltip>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                <Table.Tr>
                  <Table.Td colSpan={7}>
                    <Stack align="center" py={36} gap={4}>
                      <Text fw={600}>No medicines found</Text>
                      <Text size="sm" c="dimmed">
                        Try a different search term or add a new medicine.
                      </Text>
                    </Stack>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Paper>
      </Card>

      <Modal
        opened={createOpened}
        onClose={() => {
          setCreateOpened(false);
          setEditingMedicine(null);
          form.reset();
          form.setFieldValue("type", "Tablet");
        }}
        title={editingMedicine ? "Update Medicine" : "Add Medicine"}
        centered
        size="lg"
      >
        <form onSubmit={form.onSubmit(updateMedicine)}>
          <Stack gap="md">
            <Autocomplete
              label="Medicine Name"
              placeholder="Paracetamol 500mg"
              data={commonMedicines}
              leftSection={<IconSearch size={16} />}
              {...form.getInputProps("name")}
            />

            <TextInput
              label="Dosage"
              placeholder="500mg"
              {...form.getInputProps("dosage")}
            />

            <Select
              label="Category"
              placeholder="Select category"
              data={medicineCategories}
              searchable
              allowDeselect={false}
              {...form.getInputProps("category")}
            />

            <Select
              label="Type"
              placeholder="Tablet"
              data={medicineType}
              searchable
              allowDeselect={false}
              {...form.getInputProps("type")}
            />

            <TextInput
              label="Manufacturer"
              placeholder="Cipla"
              {...form.getInputProps("manufacturer")}
            />

            <NumberInput
              label="Unit Price"
              placeholder="12"
              min={1}
              allowNegative={false}
              leftSection="₹"
              {...form.getInputProps("unitPrice")}
            />

            <Group justify="flex-end" mt="sm">
              <Button
                variant="light"
                color="gray"
                onClick={() => {
                  form.reset();
                  form.setFieldValue("type", "Tablet");
                }}
              >
                Reset
              </Button>
              <Button
                type="submit"
                leftSection={<IconDeviceFloppy size={18} />}
              >
                {editingMedicine ? "Update Medicine" : "Save Medicine"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </div>
  );
};

export default Medicine;
