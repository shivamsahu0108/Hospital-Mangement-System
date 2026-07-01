import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Card,
  Group,
  Paper,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
  Loader,
  ActionIcon,
  Tooltip,
  Button,
} from "@mantine/core";
import { IconSearch, IconPill, IconRefresh } from "@tabler/icons-react";
import { getAllMedicine } from "../../../Service/MedicineService";
import { errorNotification } from "../../../Utility/NotificationUtil";
import { EachWardCapitalize } from "../../../Utility/extraUtility";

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

const STORAGE_KEY = "hospital-medicine-inventory";

const Pharmacy = () => {
  const [medicines, setMedicines] = useState<MedicineRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>("All");
  const [error, setError] = useState<string | null>(null);

  const fetchMedicines = () => {
    setLoading(true);
    setError(null);
    getAllMedicine()
      .then((res: any) => {
        if (Array.isArray(res)) {
          setMedicines(res);
        } else if (Array.isArray(res?.data)) {
          setMedicines(res.data);
        } else {
          loadLocalFallback("Invalid data payload received from server.");
        }
      })
      .catch((err: any) => {
        loadLocalFallback(err.response?.data?.message || "Server connection failed. Please ensure the backend is running.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const loadLocalFallback = (errMsg: string) => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as MedicineRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMedicines(parsed);
          return;
        }
      } catch {
        // ignore
      }
    }
    setError(errMsg);
    errorNotification("Failed to fetch medicines: " + errMsg);
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = new Set(medicines.map((m) => m.category).filter(Boolean));
    return ["All", ...Array.from(uniqueCategories)];
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    let result = medicines;

    if (categoryFilter && categoryFilter !== "All") {
      result = result.filter((m) => m.category === categoryFilter);
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.manufacturer.toLowerCase().includes(query) ||
          m.type.toLowerCase().includes(query)
      );
    }

    return result;
  }, [medicines, search, categoryFilter]);

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return (
        <Badge variant="filled" color="red">
          Out of Stock
        </Badge>
      );
    }
    if (stock < 50) {
      return (
        <Badge variant="light" color="orange">
          Low Stock ({stock})
        </Badge>
      );
    }
    return (
      <Badge variant="light" color="teal">
        In Stock ({stock})
      </Badge>
    );
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-2 md:p-6">
      <div className="flex justify-between items-center">
        <div>
          <Title order={2} className="text-slate-900 flex items-center gap-2">
            <IconPill className="text-primary-500" size={28} />
            Pharmacy Inventory
          </Title>
          <Text c="dimmed" mt={4}>
            View available medicines, track live stock quantities, and check unit pricing.
          </Text>
        </div>
        <Tooltip label="Refresh Inventory" withArrow>
          <ActionIcon
            variant="light"
            color="primary"
            size="lg"
            onClick={fetchMedicines}
            loading={loading}
          >
            <IconRefresh size={18} />
          </ActionIcon>
        </Tooltip>
      </div>

      <Card withBorder radius="lg" shadow="sm">
        <Group justify="space-between" mb="md" align="flex-end">
          <div>
            <Title order={4}>Medicine Directory</Title>
            <Text size="sm" c="dimmed">
              {filteredMedicines.length} of {medicines.length} medicines match search criteria
            </Text>
          </div>
          <Group gap="sm" align="center" wrap="nowrap">
            <TextInput
              placeholder="Search by name, manufacturer..."
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              className="w-72"
            />
            <Select
              placeholder="Filter by Category"
              data={categories}
              value={categoryFilter}
              onChange={setCategoryFilter}
              allowDeselect={false}
              className="w-48"
            />
          </Group>
        </Group>

        <Paper withBorder radius="md" className="overflow-hidden">
          {loading ? (
            <Stack align="center" py={48}>
              <Loader size="lg" />
              <Text c="dimmed" size="sm">
                Fetching pharmacy stock information...
              </Text>
            </Stack>
          ) : error ? (
            <Stack align="center" py={48} gap="sm">
              <Text fw={600} c="red.6">
                {error}
              </Text>
              <Button size="xs" variant="outline" color="blue" onClick={fetchMedicines}>
                Retry Connection
              </Button>
            </Stack>
          ) : (
            <Table striped highlightOnHover withTableBorder className="w-full">
              <Table.Thead bg="gray.1">
                <Table.Tr>
                  <Table.Th>Medicine Name</Table.Th>
                  <Table.Th>Category</Table.Th>
                  <Table.Th>Type & Dosage</Table.Th>
                  <Table.Th>Manufacturer</Table.Th>
                  <Table.Th>Unit Price</Table.Th>
                  <Table.Th>Stock Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {filteredMedicines.length > 0 ? (
                  filteredMedicines.map((medicine) => (
                    <Table.Tr key={medicine.id}>
                      <Table.Td>
                        <Text fw={600} className="text-slate-800">
                          {medicine.name}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge variant="outline" color="blue" size="sm">
                          {medicine.category || "General"}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">
                          {medicine.type} • {medicine.dosage.includes("mg") ? medicine.dosage : `${medicine.dosage}mg`}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm" c="dimmed">
                          {EachWardCapitalize(medicine.manufacturer)}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text fw={600} className="text-primary-700">
                          ₹{medicine.unitPrice}
                        </Text>
                      </Table.Td>
                      <Table.Td>{getStockBadge(medicine.stock)}</Table.Td>
                    </Table.Tr>
                  ))
                ) : (
                  <Table.Tr>
                    <Table.Td colSpan={6}>
                      <Stack align="center" py={36} gap={4}>
                        <Text fw={600}>No medicines found</Text>
                        <Text size="sm" c="dimmed">
                          Try a different search term or change your category filter.
                        </Text>
                      </Stack>
                    </Table.Td>
                  </Table.Tr>
                )}
              </Table.Tbody>
            </Table>
          )}
        </Paper>
      </Card>
    </div>
  );
};

export default Pharmacy;