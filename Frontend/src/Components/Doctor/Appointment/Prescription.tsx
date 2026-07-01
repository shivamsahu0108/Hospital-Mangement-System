import { useEffect, useState, useMemo } from "react";
import { getPrescriptionsByPatientId } from "../../../Service/AppointmentService";
import {
  Table,
  Card,
  Text,
  Badge,
  ScrollArea,
  Group,
  Button,
  Tooltip,
  TextInput,
  Select,
  Stack,
  Modal,
  Paper,
  Grid,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconStethoscope,
  IconCalendar,
  IconNotes,
  IconMedicineSyrup,
  IconEye,
  IconSearch,
  IconSortAscending,
  IconFilter,
  IconInfoCircle,
  IconPill,
} from "@tabler/icons-react";
import { formatDate } from "../../../Utility/DateUtility";
import { useNavigate } from "react-router-dom";

interface PrescriptionData {
  id: number;
  appointmentId: number;
  doctorId: number;
  doctorName: string;
  patientId: number;
  prescriptionDate: string;
  notes: string;
  medicines: any[];
}

const Prescription = ({
  patientId,
  refreshKey,
}: {
  patientId: number;
  refreshKey?: number;
}) => {
  const [prescriptions, setPrescriptions] = useState<PrescriptionData[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<string | null>("date_desc");
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedPrescription, setSelectedPrescription] =
    useState<PrescriptionData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getPrescriptionsByPatientId(patientId)
      .then((res) => {
        setPrescriptions(res);
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [patientId, refreshKey]);

  const filteredAndSortedData = useMemo(() => {
    let raw = [...prescriptions];

    // Filter
    if (search) {
      const s = search.toLowerCase();
      raw = raw.filter(
        (p) =>
          p.doctorName.toLowerCase().includes(s) ||
          p.notes?.toLowerCase().includes(s),
      );
    }

    // Sort
    raw.sort((a, b) => {
      if (sortBy === "date_desc")
        return (
          new Date(b.prescriptionDate).getTime() -
          new Date(a.prescriptionDate).getTime()
        );
      if (sortBy === "date_asc")
        return (
          new Date(a.prescriptionDate).getTime() -
          new Date(b.prescriptionDate).getTime()
        );
      if (sortBy === "meds_desc")
        return (b.medicines?.length || 0) - (a.medicines?.length || 0);
      return 0;
    });

    return raw;
  }, [prescriptions, search, sortBy]);

  const rows = filteredAndSortedData.map((item, index) => (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Text size="sm" fw={600} c="dimmed">
          {index + 1}.
        </Text>
      </Table.Td>
      <Table.Td>
        <Group gap="sm">
          <IconStethoscope size={20} color="#228be6" />
          <Text size="sm" fw={600} c="#495057">
            {item.doctorName}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <IconCalendar size={18} color="#868e96" />
          <Text size="sm" c="#495057">
            {formatDate(item.prescriptionDate)}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Tooltip label="Click to view medicines" withArrow>
          <Badge
            variant="light"
            color="cyan"
            leftSection={<IconMedicineSyrup size={14} />}
            className="cursor-pointer hover:scale-105 transition-transform"
            onClick={() => {
              setSelectedPrescription(item);
              open();
            }}
          >
            {item.medicines?.length || 0} Meds
          </Badge>
        </Tooltip>
      </Table.Td>
      <Table.Td>
        <Group gap="xs" align="flex-start" wrap="nowrap">
          <IconNotes size={18} color="#f59f00" />
          <Text size="sm" c="#495057" lineClamp={2} title={item.notes}>
            {item.notes || "No additional notes provided."}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <Tooltip label="View Medicines List" withArrow position="left">
            <Button
              variant="filled"
              color="blue"
              size="xs"
              leftSection={<IconPill size={18} />}
              onClick={() => {
                setSelectedPrescription(item);
                open();
              }}
            >
              View
            </Button>
          </Tooltip>
          <Tooltip label="Go to Appointment Details" withArrow position="left">
            <Button
              variant="subtle"
              color="blue"
              size="xs"
              leftSection={<IconEye size={16} />}
              onClick={() => {
                navigate(`/doctor/appointments/${item.appointmentId}`);
                window.location.reload();
              }}
            >
              View
            </Button>
          </Tooltip>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Card shadow="sm" padding="xl" radius="md" withBorder>
      <Card.Section withBorder inheritPadding py="md" mb="md" bg="gray.0">
        <Stack gap="md">
          <Group justify="space-between">
            <Text fw={700} size="xl" c="blue.8">
              Prescription Records History
            </Text>
            <Badge color="blue" variant="filled" size="lg" radius="sm">
              {filteredAndSortedData.length} Records Found
            </Badge>
          </Group>

          <Group grow align="flex-end">
            <TextInput
              placeholder="Search by Doctor Name or Clinical Notes..."
              leftSection={<IconSearch size={18} stroke={1.5} />}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              radius="md"
              label="Quick Search"
            />
            <Select
              label="Sort Results By"
              placeholder="Choose sort order"
              value={sortBy}
              onChange={setSortBy}
              data={[
                { value: "date_desc", label: "Newest First" },
                { value: "date_asc", label: "Oldest First" },
                { value: "meds_desc", label: "Most Medicines" },
              ]}
              leftSection={<IconSortAscending size={18} stroke={1.5} />}
              radius="md"
            />
          </Group>
        </Stack>
      </Card.Section>

      <ScrollArea h={450} offsetScrollbars>
        <Table verticalSpacing="md" highlightOnHover striped stickyHeader>
          <Table.Thead bg="gray.1">
            <Table.Tr>
              <Table.Th style={{ width: "60px" }}>Sr.</Table.Th>
              <Table.Th>Doctor Name</Table.Th>
              <Table.Th>Prescription Date</Table.Th>
              <Table.Th>Total Medicines</Table.Th>
              <Table.Th>Clinical Notes</Table.Th>
              <Table.Th>Action</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {rows.length > 0 ? (
              rows
            ) : (
              <Table.Tr>
                <Table.Td colSpan={6}>
                  <Stack align="center" py={100} gap="xs">
                    <IconFilter size={40} color="#adb5bd" stroke={1} />
                    <Text c="dimmed" fs="italic">
                      No matching records found. Try adjusting your search
                      filters.
                    </Text>
                  </Stack>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>

      <Modal
        opened={opened}
        onClose={close}
        title={
          <Group gap="xs">
            <IconMedicineSyrup size={20} color="#228be6" />
            <Text fw={700}>
              Prescription Details - {selectedPrescription?.doctorName}
            </Text>
          </Group>
        }
        size="xl"
        radius="md"
        centered
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        <div className="space-y-4">
          <Paper withBorder p="md" radius="md" bg="blue.0">
            <Grid>
              <Grid.Col span={6}>
                <Text size="xs" c="dimmed">
                  Prescription Date
                </Text>
                <Text fw={600}>
                  {selectedPrescription?.prescriptionDate
                    ? formatDate(selectedPrescription.prescriptionDate)
                    : "N/A"}
                </Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="xs" c="dimmed">
                  Type
                </Text>
                <Text fw={600}>{selectedPrescription?.medicines[0].type}</Text>
              </Grid.Col>
            </Grid>
          </Paper>

          <Table verticalSpacing="sm" withTableBorder withColumnBorders>
            <Table.Thead bg="gray.0">
              <Table.Tr>
                <Table.Th>Medicine Name</Table.Th>
                <Table.Th>Dosage</Table.Th>
                <Table.Th>Frequency</Table.Th>
                <Table.Th>Route</Table.Th>
                <Table.Th>Instructions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {selectedPrescription?.medicines?.map((med, idx) => (
                <Table.Tr key={idx}>
                  <Table.Td fw={600} className="text-blue-700">
                    {med.name}
                  </Table.Td>
                  <Table.Td>
                    <Badge variant="light" color="indigo" size="sm" radius="sm">
                      {med.dosage}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{med.frequency}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" c="dimmed">
                      {med.route || "Oral"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="xs" color="#495057">
                      {med.instructions || "As directed"}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          {selectedPrescription?.notes && (
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 flex gap-2">
              <IconInfoCircle
                size={20}
                className="text-orange-500 mt-0.5 shrink-0"
              />
              <div>
                <Text fw={700} size="sm" className="text-orange-800">
                  Doctor's Clinical Notes
                </Text>
                <Text size="sm" className="text-orange-700 mt-1">
                  {selectedPrescription.notes}
                </Text>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </Card>
  );
};

export default Prescription;
