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
  Table,
  TextInput,
  Text,
  Select,
  Stack,
  Title,
  Tooltip,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  IconCalendarTime,
  IconDeviceFloppy,
  IconPencil,
  IconPackage,
  IconPlus,
  IconSearch,
} from "@tabler/icons-react";
import {
  addStock,
  getAllStock,
  updateStock,
} from "../../../Service/InventoryService";
import { getMedicine, getAllMedicine } from "../../../Service/MedicineService";
import { formatDate } from "../../../Utility/DateUtility";
import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
// medicine details fetched per-id

interface InventoryRecord {
  id: number;
  addedDate: string;
  batchNo: string;
  expiryDate: string;
  initialQuantity: number | null;
  medicineId: number;
  medicineName?: string;
  manufacturer?: string;
  quantity: number;
  status: string;
}

const StockStatus = {
  ACTIVE: "ACTIVE",
  EXPIRED: "EXPIRED",
} as const;

type StockStatus = (typeof StockStatus)[keyof typeof StockStatus];

interface InventoryFormValues {
  batchNo: string;
  medicineId: string | number | "";
  quantity: number | "";
  addedDate: string;
  expiryDate: string;
  status: StockStatus;
}

const statusOptions = [StockStatus.ACTIVE, StockStatus.EXPIRED];

const normalizeInventory = (response: any): InventoryRecord[] => {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  return [];
};

const Inventory = () => {
  const [inventory, setInventory] = useState<InventoryRecord[]>([]);
  const [search, setSearch] = useState("");
  const [modalOpened, setModalOpened] = useState(false);
  const [editingInventory, setEditingInventory] =
    useState<InventoryRecord | null>(null);
  const [medicineMap, setMedicineMap] = useState<Record<number, any>>({});
  const [medicinesList, setMedicinesList] = useState<any[]>([]);

  useEffect(() => {
    getAllMedicine()
      .then((res: any) => {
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
        setMedicineMap((prev) => ({ ...map, ...prev }));
      })
      .catch(() => {
        // ignore
      });
  }, []);

  const form = useForm<InventoryFormValues>({
    initialValues: {
      batchNo: "",
      medicineId: "",
      quantity: "",
      addedDate: new Date().toISOString().slice(0, 10),
      expiryDate: new Date().toISOString().slice(0, 10),
      status: StockStatus.ACTIVE,
    },
    validate: {
      batchNo: (value) =>
        value.trim().length < 2 ? "Batch number is required" : null,
      medicineId: (value) => (value === "" ? "Medicine ID is required" : null),
      quantity: (value) =>
        value === "" || Number(value) < 0 ? "Enter a valid quantity" : null,
      expiryDate: (value) => (value ? null : "Expiry date is required"),
      status: (value) => (value ? null : "Status is required"),
    },
  });

  useEffect(() => {
    getAllStock()
      .then((res: any) => {
        const records = normalizeInventory(res);
        setInventory(records);
        const ids = Array.from(
          new Set(records.map((r) => Number(r.medicineId))),
        );
        void fetchMedicines(ids);
      })
      .catch((error) => {
        console.error("Failed to load inventory:", error);
        errorNotification("Failed to load inventory records.");
      });
  }, []);

  const fetchMedicines = async (ids: number[]) => {
    const missing = ids.filter((id) => id && !medicineMap[id]);
    if (missing.length === 0) return;

    const promises = missing.map((id) =>
      getMedicine(id)
        .then((res: any) => ({ id, res }))
        .catch(() => ({ id, res: null })),
    );

    const results = await Promise.all(promises);
    const newMap: Record<number, any> = {};
    results.forEach((r) => {
      if (r.res) newMap[r.id] = r.res;
      else newMap[r.id] = { manufacturer: "Unknown", name: `Medicine ${r.id}` };
    });

    // merge into map and propagate into inventory records so UI shows names/manufacturers
    setMedicineMap((prev) => {
      const merged = { ...prev, ...newMap };
      setInventory((curr) =>
        curr.map((rec) => {
          const info = merged[Number(rec.medicineId)];
          return {
            ...rec,
            medicineName: info?.name ?? rec.medicineName,
            manufacturer: info?.manufacturer ?? rec.manufacturer,
          };
        }),
      );
      return merged;
    });
  };

  const filteredInventory = useMemo(() => {
    if (!search.trim()) {
      return inventory;
    }

    const query = search.toLowerCase();

    return inventory.filter(
      (record) =>
        record.batchNo.toLowerCase().includes(query) ||
        String(record.medicineId).includes(query) ||
        record.status.toLowerCase().includes(query) ||
        String(record.quantity).includes(query),
    );
  }, [inventory, search]);

  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case StockStatus.ACTIVE:
        return "teal";
      case StockStatus.EXPIRED:
        return "red";
      default:
        return "gray";
    }
  };

  const openCreateModal = () => {
    setEditingInventory(null);
    form.reset();
    form.setValues({
      batchNo: "",
      medicineId: "",
      quantity: "",
      addedDate: new Date().toISOString().slice(0, 10),
      expiryDate: new Date().toISOString().slice(0, 10),
      status: StockStatus.ACTIVE,
    });
    setModalOpened(true);
  };

  const openEditModal = (record: InventoryRecord) => {
    setEditingInventory(record);
    form.setValues({
      batchNo: record.batchNo,
      medicineId: String(record.medicineId),
      quantity: record.quantity,
      addedDate:
        record.addedDate?.slice(0, 10) || new Date().toISOString().slice(0, 10),
      expiryDate:
        record.expiryDate?.slice(0, 10) ||
        new Date().toISOString().slice(0, 10),
      status: record.status.toUpperCase() as StockStatus,
    });
    setModalOpened(true);
  };

  // when medicineId in form changes, fetch the medicine details to show in modal
  useEffect(() => {
    const id = form.values.medicineId as any;
    if (!id) return;
    const num = Number(id);
    if (Number.isNaN(num)) return;
    void fetchMedicines([num]);
  }, [form.values.medicineId]);

  const submitInventory = async (values: InventoryFormValues) => {
    const payload = {
      ...(editingInventory?.id ? { id: editingInventory.id } : {}),
      batchNo: values.batchNo.trim(),
      medicineId: Number(values.medicineId),
      medicineName: medicineMap[Number(values.medicineId)]?.name,
      manufacturer: medicineMap[Number(values.medicineId)]?.manufacturer,
      quantity: Number(values.quantity),
      initialQuantity:
        editingInventory?.initialQuantity ?? Number(values.quantity),
      addedDate: editingInventory?.addedDate || values.addedDate,
      expiryDate: values.expiryDate,
      status: values.status,
    };

    try {
      const response = editingInventory
        ? await updateStock(payload)
        : await addStock(payload);
      const savedRecord: InventoryRecord =
        response && response.id
          ? response
          : ({
              id: editingInventory?.id ?? Date.now(),
              ...payload,
            } as InventoryRecord);

      setInventory((current) =>
        editingInventory
          ? current.map((item) =>
              item.id === editingInventory.id ? savedRecord : item,
            )
          : [savedRecord, ...current],
      );
      // ensure we have manufacturer info for the saved record
      void fetchMedicines([Number(savedRecord.medicineId)]);
      setModalOpened(false);
      setEditingInventory(null);
      form.reset();
      successNotification(
        editingInventory
          ? "Inventory updated successfully"
          : "Inventory added successfully",
      );
    } catch (error: any) {
      errorNotification(
        `Failed to ${editingInventory ? "update" : "add"} inventory: ${error?.message || "server error"}`,
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-2 md:p-6">
      <div>
        <Title order={2} className="text-slate-900">
          Inventory Management
        </Title>
        <Text c="dimmed" mt={4}>
          Track stock batches, expiry dates, and current quantity in one place.
        </Text>
      </div>

      <Card withBorder radius="lg" shadow="sm">
        <Group justify="space-between" mb="md" align="flex-end">
          <div>
            <Title order={4}>Inventory List</Title>
            <Text size="sm" c="dimmed">
              {inventory.length} inventory record
              {inventory.length === 1 ? "" : "s"}
            </Text>
          </div>

          <Group gap="sm" align="center" wrap="nowrap">
            <TextInput
              placeholder="Search batch, medicine id, status, quantity"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              className="w-80"
            />
            <Button
              leftSection={<IconPlus size={18} />}
              onClick={openCreateModal}
            >
              Add Inventory
            </Button>
          </Group>
        </Group>

        <Paper withBorder radius="md" className="overflow-hidden">
          <Table striped highlightOnHover withTableBorder className="w-full">
            <Table.Thead bg="gray.1">
              <Table.Tr>
                <Table.Th>Medicine</Table.Th>
                <Table.Th>Batch No</Table.Th>
                <Table.Th>Quantity</Table.Th>
                <Table.Th>Remaining Quantity</Table.Th>
                <Table.Th>Added Date</Table.Th>
                <Table.Th>Expiry Date</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredInventory.length > 0 ? (
                filteredInventory.map((record) => (
                  <Table.Tr key={record.id}>
                    <Table.Td>
                      <div>
                        <Text fw={600}>
                          {medicineMap[Number(record.medicineId)]?.name ||
                            `Medicine ${record.medicineId}`}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {medicineMap[Number(record.medicineId)]
                            ?.manufacturer || "Unknown"}
                        </Text>
                      </div>
                    </Table.Td>

                    <Table.Td>
                      <div>
                        <Text fw={600}>{record.batchNo}</Text>
                      </div>
                    </Table.Td>

                    <Table.Td>
                      <Group gap={6} wrap="nowrap">
                        <IconPackage size={14} />
                        <Text size="sm">{record.quantity}</Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{record.initialQuantity ?? "0"}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={6} wrap="nowrap">
                        <IconCalendarTime size={14} />
                        <Text size="sm">{formatDate(record.addedDate)}</Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{formatDate(record.expiryDate)}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={6} wrap="nowrap">
                        <Badge
                          variant="light"
                          color={getStatusColor(record.status)}
                        >
                          {record.status}
                        </Badge>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Tooltip label="Edit" withArrow position="top">
                        <ActionIcon
                          variant="subtle"
                          color="blue"
                          onClick={() => openEditModal(record)}
                          aria-label="Edit inventory"
                        >
                          <IconPencil size={18} />
                        </ActionIcon>
                      </Tooltip>
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                <Table.Tr>
                  <Table.Td colSpan={8}>
                    <div className="py-10 text-center">
                      <Text fw={600}>No inventory records found</Text>
                      <Text size="sm" c="dimmed">
                        Try a different search term or load inventory from the
                        server.
                      </Text>
                    </div>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Paper>
      </Card>

      <Modal
        opened={modalOpened}
        onClose={() => {
          setModalOpened(false);
          setEditingInventory(null);
          form.reset();
        }}
        title={editingInventory ? "Update Inventory" : "Add Inventory"}
        centered
        size="lg"
      >
        <form onSubmit={form.onSubmit(submitInventory)}>
          <Stack gap="md">
            <Select
              label="Medicine"
              placeholder="Select a medicine"
              searchable
              data={medicinesList.map((medicine) => ({
                value: String(medicine.id),
                label: medicine.name,
              }))}
              {...form.getInputProps("medicineId")}
            />

            <div>
              <Text fw={600}>
                {medicineMap[Number(form.values.medicineId)]?.name || ""}
              </Text>
              <Text size="xs" c="dimmed">
                {medicineMap[Number(form.values.medicineId)]?.manufacturer ||
                  ""}
              </Text>
            </div>

            <TextInput
              label="Batch No"
              placeholder="CP-2026-01"
              {...form.getInputProps("batchNo")}
            />

            <NumberInput
              label="Quantity"
              placeholder="50"
              min={0}
              allowNegative={false}
              {...form.getInputProps("quantity")}
            />

            <TextInput
              label="Expiry Date"
              type="date"
              {...form.getInputProps("expiryDate")}
            />
            {editingInventory?.status ? (
            <Select
              label="Status"
              data={statusOptions}
              searchable
              allowDeselect={false}
              {...form.getInputProps("status")}
            />)  :(
              null
            )  }

            <Group justify="flex-end" mt="sm">
              <Button
                variant="light"
                color="gray"
                onClick={() => {
                  setModalOpened(false);
                  setEditingInventory(null);
                  form.reset();
                }}
              >
                Reset
              </Button>
              <Button
                type="submit"
                leftSection={<IconDeviceFloppy size={18} />}
              >
                {editingInventory ? "Update Inventory" : "Save Inventory"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </div>
  );
};

export default Inventory;
