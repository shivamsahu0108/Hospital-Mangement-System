import { useEffect, useMemo, useState } from "react";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Group,
  Loader,
  Modal,
  NumberInput,
  Paper,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconCalendarTime,
  IconDeviceFloppy,
  IconSearch,
  IconPlus,
  IconEye,
  IconTrash,
  IconPencil,
  IconPrescription,
} from "@tabler/icons-react";
import {
  createSale,
  updateSale,
  getSaleItems,
  getAllSales,
} from "../../../Service/SalesService";
import { getAllMedicine } from "../../../Service/MedicineService";
import {
  getAllPrescriptions,
  getMedicineByPrescriptionId,
} from "../../../Service/AppointmentService";
import { formatDate } from "../../../Utility/DateUtility";
import {
  errorNotification,
  successNotification,
} from "../../../Utility/NotificationUtil";
import { freqMap } from "../../../Data/DropDownData";

interface SaleRecord {
  id: number;
  prescriptionId: number;
  saleDate: string;
  totalAmount: number;
  buyerName: string;
  buyerContact: string;
}

interface SaleItemInput {
  medicineId: string | undefined;

  quantity: number;
  unitPrice: number;
}

const STORAGE_KEY = "hospital-sales";

const Sales = () => {
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [loadingSales, setLoadingSales] = useState(true);
  const [search, setSearch] = useState("");
  const [createOpened, setCreateOpened] = useState(false);
  const [itemsOpened, setItemsOpened] = useState(false);
  const [editingSale, setEditingSale] = useState<SaleRecord | null>(null);

  // Sale creation form states
  const [buyerName, setBuyerName] = useState("");
  const [buyerContact, setBuyerContact] = useState("");
  const [prescriptionId, setPrescriptionId] = useState<number | "">("");
  const [items, setItems] = useState<SaleItemInput[]>([
    { medicineId: "", quantity: 1, unitPrice: 0 },
  ]);

  // View items states
  const [selectedSale, setSelectedSale] = useState<SaleRecord | null>(null);
  const [selectedSaleItems, setSelectedSaleItems] = useState<any[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);

  // Medicine details
  const [medicinesList, setMedicinesList] = useState<any[]>([]);
  const [medicineMap, setMedicineMap] = useState<Record<number, any>>({});

  // Prescription search states
  const [prescriptionsList, setPrescriptionsList] = useState<any[]>([]);
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<
    string | null
  >(null);
  const [loadingPrescriptionMeds, setLoadingPrescriptionMeds] = useState(false);

  // Fetch medicines list for dropdown and lookup map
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
        setMedicineMap(map);
      })
      .catch((err) => {
        console.error("Failed to fetch medicines:", err);
      });
  }, []);

  // Fetch all prescriptions for lookup
  useEffect(() => {
    getAllPrescriptions()
      .then((res: any) => {
        const list = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
            ? res.data
            : [];
        console.log(list);
        setPrescriptionsList(list);
      })
      .catch((err) => {
        console.error("Failed to fetch prescriptions:", err);
      });
  }, []);

  // Fetch all sales (with fallback)
  useEffect(() => {
    setLoadingSales(true);
    getAllSales()
      .then((res: any) => {
        const list = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
            ? res.data
            : [];
        setSales(list);
      })
      .catch(() => {
        // Fallback to localStorage
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
              setSales(parsed);
            }
          } catch {
            errorNotification("Failed to load saved sales record.");
          }
        }
      })
      .finally(() => setLoadingSales(false));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
  }, [sales]);

  // Handle search filtration
  const filteredSales = useMemo(() => {
    if (!search.trim()) return sales;
    const query = search.toLowerCase();
    return sales.filter(
      (sale) =>
        String(sale.id).includes(query) ||
        String(sale.prescriptionId).includes(query) ||
        (sale.buyerName && sale.buyerName.toLowerCase().includes(query)) ||
        (sale.buyerContact && sale.buyerContact.includes(query)),
    );
  }, [sales, search]);

  const handleItemChange = (
    index: number,
    field: keyof SaleItemInput,
    value: any,
  ) => {
    const newItems = [...items];
    if (field === "medicineId") {
      newItems[index].medicineId = value;
      const med = medicinesList.find((m) => String(m.id) === value);
      if (med) {
        newItems[index].unitPrice = med.unitPrice || 0;
      }
    } else if (field === "quantity") {
      newItems[index].quantity = Number(value) || 0;
    } else if (field === "unitPrice") {
      newItems[index].unitPrice = Number(value) || 0;
    }
    setItems(newItems);
  };

  const addItemRow = () => {
    setItems([...items, { medicineId: "", quantity: 1, unitPrice: 0 }]);
  };

  const removeItemRow = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  };

  const openCreateModal = () => {
    setEditingSale(null);
    setBuyerName("");
    setBuyerContact("");
    setPrescriptionId("");
    setSelectedPrescriptionId(null);
    setItems([{ medicineId: "", quantity: 1, unitPrice: 0 }]);
    setCreateOpened(true);
  };
  const calculateQuantity = (freq: string, duration: number) => {
    const freqValue = freqMap[freq] || 0;
    return Math.ceil(freqValue * duration);
    
  }
  const handlePrescriptionSelect = async (value: string | null) => {
    console.log(value);
    setSelectedPrescriptionId(value);

    if (!value) {
      // Cleared selection — reset fields
      setPrescriptionId("");
      setBuyerName("");
      setBuyerContact("");
      setItems([{ medicineId: undefined, quantity: 1, unitPrice: 0 }]);
      return;
    }

    const found = prescriptionsList.find((p: any) => String(p.id) === value);

    if (found) {
      setPrescriptionId(found.id);

      // Auto-fill buyer info from prescription's patient if available
      if (found.patientName) {
        setBuyerName(found.patientName);
      }
      if (found.patientContact) {
        setBuyerContact(found.patientContact);
      }

      // Fetch medicines from backend using prescription ID
      setLoadingPrescriptionMeds(true);
      try {
        const res = await getMedicineByPrescriptionId(found.id);
        const medicines = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
            ? res.data
            : [];

        if (medicines.length > 0) {
          const mappedItems: SaleItemInput[] = medicines.filter((med: any) => med.medicineId != null).map((med: any) => {
            const medId = med.medicineId ? String(med.medicineId) : "";
            const matchedMedicine = medicinesList.find(
              (m) => String(m.id) === medId,
            );
            return {
              medicineId: medId,
              quantity: calculateQuantity(med.frequency, med.duration),
              unitPrice: matchedMedicine?.unitPrice || med.unitPrice || 0,
            };
          });
          setItems(mappedItems);
        }

        successNotification(`Prescription selected! Details auto-filled.`);
      } catch (err) {
        console.error("Failed to fetch medicines for prescription:", err);
        errorNotification("Failed to load medicines for this prescription.");
      } finally {
        setLoadingPrescriptionMeds(false);
      }
    }
  };

  // Build dropdown options: "Dr. DoctorName — Date"
  const prescriptionOptions = useMemo(() => {
    return prescriptionsList.map((p: any) => ({
      value: String(p.id),
      label: p.patientName,
      description: `Prescription by Dr. ${p.doctorName} on ${formatDate(p.prescriptionDate)}`,
    }));
  }, [prescriptionsList]);

  const openEditModal = async (sale: SaleRecord) => {
    setEditingSale(sale);
    setBuyerName(sale.buyerName || "");
    setBuyerContact(sale.buyerContact || "");
    setPrescriptionId(sale.prescriptionId);
    setCreateOpened(true);

    try {
      const res = await getSaleItems(sale.id);
      const itemsList = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : [];
      if (itemsList.length > 0) {
        setItems(
          itemsList.map((item: any) => ({
            medicineId: String(item.medicineId),
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        );
      } else {
        setItems([{ medicineId: "", quantity: 1, unitPrice: 0 }]);
      }
    } catch {
      setItems([{ medicineId: "", quantity: 1, unitPrice: 0 }]);
    }
  };

  const submitSale = async () => {
    let finalPrescriptionId: number;
    if (prescriptionId !== "") {
      finalPrescriptionId = Number(prescriptionId);
    } else {
      const maxId = sales.reduce((max, sale) => {
        const pId = Number(sale.prescriptionId);
        return !isNaN(pId) && pId > max ? pId : max;
      }, 10000);
      finalPrescriptionId = maxId + 1;
    }

    const invalidItem = items.find(
      (item) => !item.medicineId || item.quantity <= 0,
    );
    if (invalidItem) {
      errorNotification(
        "All items must have a selected medicine and quantity greater than 0.",
      );
      return;
    }

    const overStockItem = items.find((item) => {
      const med = medicinesList.find((m) => String(m.id) === String(item.medicineId));
      return med && item.quantity > (med.stock || 0);
    });
    if (overStockItem) {
      const med = medicinesList.find((m) => String(m.id) === String(overStockItem.medicineId));
      errorNotification(
        `"${med?.name || "Medicine"}" has only ${med?.stock || 0} in stock, but quantity is ${overStockItem.quantity}.`,
      );
      return;
    }

    const payload = {
      prescriptionId: finalPrescriptionId,
      totalAmount: calculateTotal(),
      buyerName: buyerName.trim(),
      buyerContact: buyerContact.trim(),
      saleItems: items.map((item) => ({
        medicineId: Number(item.medicineId),
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
    };
    console.log(payload);
    try {
      if (editingSale) {
        // call real backend update sale
        await updateSale({
          id: editingSale.id,
          prescriptionId: finalPrescriptionId,
          totalAmount: payload.totalAmount,
          buyerName: buyerName.trim(),
          buyerContact: buyerContact.trim(),
        });
        const updatedRecord: SaleRecord = {
          id: editingSale.id,
          prescriptionId: finalPrescriptionId,
          saleDate: new Date().toISOString(),
          totalAmount: payload.totalAmount,
          buyerName: buyerName.trim(),
          buyerContact: buyerContact.trim(),
        };
        setSales((current) =>
          current.map((item) =>
            item.id === editingSale.id ? updatedRecord : item,
          ),
        );
        setCreateOpened(false);
        successNotification("Sale updated successfully.");
      } else {
        // call real backend create sale
        const createdId = await createSale(payload);
        const newSale: SaleRecord = {
          id:
            createdId && typeof createdId === "number" ? createdId : Date.now(),
          prescriptionId: finalPrescriptionId,
          saleDate: new Date().toISOString(),
          totalAmount: payload.totalAmount,
          buyerName: buyerName.trim(),
          buyerContact: buyerContact.trim(),
        };
        setSales((current) => [newSale, ...current]);
        setCreateOpened(false);
        successNotification("Medicine Sold successfully.");
      }
    } catch (err: any) {
      errorNotification(
        `Failed to ${editingSale ? "update" : "sell"} medicine: ` +
          (err?.response?.data?.message || err?.message || "server error"),
      );
    }
  };

  const openViewItemsModal = async (sale: SaleRecord) => {
    setSelectedSale(sale);
    setSelectedSaleItems([]);
    setLoadingItems(true);
    setItemsOpened(true);

    try {
      const res = await getSaleItems(sale.id);
      const itemsList = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : [];
      setSelectedSaleItems(itemsList);
    } catch (err) {
      console.error("Failed to load sale items from server", err);
      errorNotification("Failed to retrieve items from the server.");
    } finally {
      setLoadingItems(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-2 md:p-6">
      <div>
        <Title order={2} className="text-slate-900">
          Sales Management
        </Title>
        <Text c="dimmed" mt={4}>
          Record pharmacy sales, associate them with patient prescriptions, and
          track revenue.
        </Text>
      </div>

      <Card withBorder radius="lg" shadow="sm">
        <Group justify="space-between" mb="md" align="flex-end">
          <div>
            <Title order={4}>Sales Registry</Title>
            <Text size="sm" c="dimmed">
              {sales.length} sale record{sales.length === 1 ? "" : "s"} logged
            </Text>
          </div>
          <Group gap="sm" align="center" wrap="nowrap">
            <TextInput
              placeholder="Search by sale or prescription ID"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              className="w-72"
            />
            <Button
              leftSection={<IconPlus size={18} />}
              onClick={openCreateModal}
            >
              Add Sale
            </Button>
          </Group>
        </Group>

        <Paper withBorder radius="md" className="overflow-hidden">
          <Table striped highlightOnHover withTableBorder className="w-full">
            <Table.Thead bg="gray.1">
              <Table.Tr>
                <Table.Th>Prescription ID</Table.Th>
                <Table.Th>Buyer Name</Table.Th>
                <Table.Th>Buyer Contact</Table.Th>
                <Table.Th>Sale Date</Table.Th>
                <Table.Th>Total Amount</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loadingSales ? (
                <Table.Tr>
                  <Table.Td colSpan={6}>
                    <Stack align="center" py={36} gap={4}>
                      <Loader />
                      <Text size="sm" c="dimmed">Loading sales records...</Text>
                    </Stack>
                  </Table.Td>
                </Table.Tr>
              ) : filteredSales.length > 0 ? (
                filteredSales.map((sale) => (
                  <Table.Tr key={sale.id}>
                    <Table.Td fw={600}>{sale.prescriptionId}</Table.Td>
                    <Table.Td fw={600}>
                      {sale.buyerName || "Walk-in Customer"}{" "}
                    </Table.Td>
                    <Table.Td>
                      {sale.buyerContact || "No Phone Contact"}
                    </Table.Td>
                    <Table.Td>
                      <Group gap={6} wrap="nowrap">
                        <IconCalendarTime size={14} />
                        <Text size="sm">{formatDate(sale.saleDate)}</Text>
                      </Group>
                    </Table.Td>
                    <Table.Td fw={600} className="text-emerald-600">
                      ₹{sale.totalAmount}
                    </Table.Td>
                    <Table.Td>
                      <Group gap={4} wrap="nowrap" justify="flex-end">
                        <Tooltip label="View Items" withArrow position="top">
                          <ActionIcon
                            variant="subtle"
                            color="blue"
                            onClick={() => openViewItemsModal(sale)}
                            aria-label="View sale items"
                          >
                            <IconEye size={18} />
                          </ActionIcon>
                        </Tooltip>
                        <Tooltip label="Edit Sale" withArrow position="top">
                          <ActionIcon
                            variant="subtle"
                            color="blue"
                            onClick={() => openEditModal(sale)}
                            aria-label="Edit sale details"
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
                  <Table.Td colSpan={6}>
                    <Stack align="center" py={36} gap={4}>
                      <Text fw={600}>No sales records found</Text>
                      <Text size="sm" c="dimmed">
                        Try a different search term or add a new sale
                        transaction.
                      </Text>
                    </Stack>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Paper>
      </Card>

      {/* Add Sale Modal */}
      <Modal
        opened={createOpened}
        onClose={() => setCreateOpened(false)}
        title={
          editingSale ? "Update Sale Information" : "Sell Medicine Information"
        }
        centered
        size="lg"
      >
        <Stack gap="md">
          {/* Prescription Search Section */}
          {!editingSale && (
            <Paper
              withBorder
              radius="md"
              p="md"
              bg={selectedPrescriptionId ? "teal.0" : "blue.0"}
              styles={{
                root: {
                  borderStyle: "dashed",
                  borderColor: selectedPrescriptionId ? "#12b886" : "#228be6",
                },
              }}
            >
              <Group gap="xs" mb={8}>
                <IconPrescription
                  size={18}
                  color={selectedPrescriptionId ? "#12b886" : "#228be6"}
                />
                <Text
                  fw={600}
                  size="sm"
                  c={selectedPrescriptionId ? "teal.9" : "blue.9"}
                >
                  {selectedPrescriptionId
                    ? "✓ Prescription Selected"
                    : "Search Prescription to Auto-Fill"}
                </Text>
              </Group>
              <Select
                placeholder="Search by patient name, doctor or date..."
                data={prescriptionOptions}
                value={selectedPrescriptionId}
                onChange={handlePrescriptionSelect}
                searchable
                clearable
                nothingFoundMessage="No prescriptions found"
                leftSection={<IconSearch size={16} />}
                renderOption={({ option }) => (
                  <div>
                    <Text size="sm" fw={500}>
                      {option.label}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {(option as any).description}
                    </Text>
                  </div>
                )}
                filter={({ options, search }) => {
                  const query = search.toLowerCase().trim();
                  if (!query) return options;
                  return options.filter((opt) => {
                    if (!("label" in opt)) return false;
                    return (
                      opt.label.toLowerCase().includes(query) ||
                      ((opt as any).description || "")
                        .toLowerCase()
                        .includes(query)
                    );
                  });
                }}
              />
              {selectedPrescriptionId && (
                <Text size="xs" c="teal.7" mt={6} fw={500}>
                  Buyer name, contact & medicines have been auto-filled below.
                </Text>
              )}
            </Paper>
          )}

          <TextInput
            label="Buyer Name"
            placeholder="Enter buyer name"
            value={buyerName}
            onChange={(event) => setBuyerName(event.currentTarget.value)}
            required
          />
          <NumberInput
            label="Buyer Phone"
            placeholder="Enter buyer phone"
            value={buyerContact}
            onChange={(value) => setBuyerContact(value.toString())}
            required
            hideControls
            min={0}
            maxLength={10}
          />
          <div>
            <Group justify="space-between" mb="xs">
              <Text fw={600} size="sm">
                Medicines list
              </Text>
              <Button
                variant="light"
                size="xs"
                leftSection={<IconPlus size={14} />}
                onClick={addItemRow}
              >
                Add Row
              </Button>
            </Group>

            <Stack gap="xs">
              {loadingPrescriptionMeds ? (
                <Paper withBorder radius="md" p="xl" className="text-center">
                  <Stack align="center" gap="xs">
                    <Loader size="sm" />
                    <Text size="sm" c="dimmed">Loading medicines from prescription...</Text>
                  </Stack>
                </Paper>
              ) : items.map((item, index) => (
                <Group key={index} align="flex-end" wrap="nowrap" gap="xs">
                  <Select
                    label={index === 0 ? "Select Medicine" : undefined}
                    placeholder="Search & select medicine"
                    data={medicinesList
                      .filter((m) => {
                        const isSelectedElsewhere = items.some(
                          (otherItem, otherIdx) =>
                            otherIdx !== index &&
                            String(otherItem.medicineId) === String(m.id),
                        );
                        return !isSelectedElsewhere;
                      })
                      .map((m) => ({
                        value: String(m.id),
                        label: `${m.name} (${m.dosage}mg) \n ${m.manufacturer}`,
                      }))}
                    value={item.medicineId}
                    onChange={(val) =>
                      handleItemChange(index, "medicineId", val)
                    }
                    searchable
                    className="flex-1"
                  />
                  <NumberInput
                    label={
                      index === 0
                        ? `Qty (${medicinesList.find((m) => String(m.id) === item.medicineId)?.stock || 0})`
                        : undefined
                    }
                    placeholder="1"
                    min={1}
                    max={
                      medicinesList.find(
                        (m) => String(m.id) === item.medicineId,
                      )?.stock || 0
                    }
                    allowNegative={false}
                    value={item.quantity}
                    onChange={(val) => handleItemChange(index, "quantity", val)}
                    className="w-24"
                  />
                  <TextInput
                    label={index === 0 ? "Price/unit" : undefined}
                    placeholder="Price"
                    leftSection="₹"
                    value={item.unitPrice}
                    disabled
                    className="w-28"
                  />
                  <TextInput
                    label={index === 0 ? "Total Price" : undefined}
                    placeholder="Total"
                    leftSection="₹"
                    value={item.quantity * item.unitPrice}
                    disabled
                    className="w-28"
                  />
                  <ActionIcon
                    color="red"
                    variant="subtle"
                    size="lg"
                    onClick={() => removeItemRow(index)}
                    disabled={items.length === 1}
                    mb={4}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              ))}
            </Stack>
          </div>

          <Group justify="space-between" mt="md" className="border-t pt-4">
            <Text fw={700} size="lg">
              Total Amount:{" "}
              <span className="text-emerald-600">₹{calculateTotal()}</span>
            </Text>
            <Group gap="sm">
              <Button
                variant="light"
                color="gray"
                onClick={() => setCreateOpened(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                leftSection={<IconDeviceFloppy size={18} />}
                onClick={submitSale}
              >
                {editingSale ? "Update Sale" : "Save Sale"}
              </Button>
            </Group>
          </Group>
        </Stack>
      </Modal>

      {/* View Sale Items Modal */}
      <Modal
        opened={itemsOpened}
        onClose={() => setItemsOpened(false)}
        title={`Items for Sale Record`}
        centered
        size="lg"
      >
        {loadingItems ? (
          <Stack align="center" py={36}>
            <Text>Loading sale details...</Text>
          </Stack>
        ) : selectedSaleItems.length > 0 ? (
          <Stack gap="md">
            <Paper p="sm" withBorder radius="md" bg="gray.0">
              <Group justify="space-between">
                <div>
                  <Text size="xs" c="dimmed" fw={500}>
                    Buyer Name
                  </Text>
                  <Text fw={600} size="sm">
                    {selectedSale?.buyerName || "Walk-in Customer"}
                  </Text>
                </div>
                <div>
                  <Text size="xs" c="dimmed" fw={500}>
                    Buyer Contact
                  </Text>
                  <Text fw={600} size="sm">
                    {selectedSale?.buyerContact || "No Phone Contact"}
                  </Text>
                </div>
              </Group>
            </Paper>
            <Paper withBorder radius="md" className="overflow-hidden">
              <Table striped highlightOnHover className="w-full">
                <Table.Thead bg="gray.1">
                  <Table.Tr>
                    <Table.Th>Medicine</Table.Th>
                    <Table.Th>Batch No</Table.Th>
                    <Table.Th>Quantity</Table.Th>
                    <Table.Th>Unit Price</Table.Th>
                    <Table.Th>Total Price</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {selectedSaleItems.map((item) => (
                    <Table.Tr key={item.id}>
                      <Table.Td>
                        <div>
                          <Text fw={600}>
                            {medicineMap[Number(item.medicineId)]?.name ||
                              `Medicine ID: ${item.medicineId}`}
                          </Text>
                          <Text size="xs" c="dimmed">
                            {medicineMap[Number(item.medicineId)]?.dosage +
                              "mg" || ""}
                          </Text>
                        </div>
                      </Table.Td>
                      <Table.Td>
                        <Badge variant="outline" color="gray">
                          {item.batchNo || "Unknown"}
                        </Badge>
                      </Table.Td>
                      <Table.Td>{item.quantity}</Table.Td>
                      <Table.Td>₹{item.unitPrice}</Table.Td>
                      <Table.Td fw={600}>
                        ₹{item.quantity * item.unitPrice}
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Paper>
            <Group justify="flex-end" className="border-t pt-4">
              <Text fw={700} size="md">
                Grand Total:{" "}
                <span className="text-emerald-600">
                  ₹{selectedSale?.totalAmount}
                </span>
              </Text>
            </Group>
          </Stack>
        ) : (
          <Stack align="center" py={36}>
            <Text>No items returned for this sale from the server.</Text>
          </Stack>
        )}
      </Modal>
    </div>
  );
};

export default Sales;
