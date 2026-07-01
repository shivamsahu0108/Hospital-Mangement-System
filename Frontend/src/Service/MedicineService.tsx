import axiosInstance from "../Interceptor/AxiosInterceptor";

const CATEGORY_MAP: Record<string, string> = {
  antibiotic: "ANTIBIOTIC",
  analgesic: "ANALGESIC",
  antipyretic: "ANTIPYRETIC",
  antiseptic: "ANTISEPTIC",
  vaccine: "VACCINE",
  antidepressant: "ANTIDEPRESSANT",
  antifungal: "ANTIFUNGAL",
  antiviral: "ANTIVIRAL",
  antihistamine: "ANTIHISTAMINE",
  anticonvulsant: "ANTICONVULSANT",
  // add any other mappings here as needed
};

function normalizeCategory(input?: string) {
  if (!input) return "OTHER";
  const key = String(input).trim().toLowerCase();
  // direct mapping if present
  if (CATEGORY_MAP[key]) return CATEGORY_MAP[key];
  // try to match by removing spaces and common suffixes
  const simple = key.replace(/[^a-z0-9]/g, "");
  for (const k of Object.keys(CATEGORY_MAP)) {
    if (k.replace(/[^a-z0-9]/g, "") === simple) return CATEGORY_MAP[k];
  }
  return "OTHER";
}

const AddMedicine = async (data: any) => {
  // ensure category and type are sent as the Java enum names expected by backend
  const payload = { ...data };
  if (payload.category) payload.category = normalizeCategory(payload.category);
  else payload.category = "OTHER";
  if (payload.type) payload.type = normalizeType(payload.type);
  else payload.type = "TABLET";

  return axiosInstance
    .post("/pharmacy/medicines/add", payload)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};

const TYPE_MAP: Record<string, string> = {
  tablet: "TABLET",
  capsule: "CAPSULE",
  syrup: "SYRUP",
  injection: "INJECTION",
  ointment: "OINTMENT",
  drops: "DROPS",
  liquid: "LIQUID",
  powder: "POWDER",
  cream: "CREAM",
  spray: "SPRAY",
  // map common variants
  sachet: "POWDER",
  inhaler: "LIQUID",
};

function normalizeType(input?: string) {
  if (!input) return "TABLET";
  const key = String(input).trim().toLowerCase();
  if (TYPE_MAP[key]) return TYPE_MAP[key];
  const simple = key.replace(/[^a-z0-9]/g, "");
  for (const k of Object.keys(TYPE_MAP)) {
    if (k.replace(/[^a-z0-9]/g, "") === simple) return TYPE_MAP[k];
  }
  return "TABLET";
}

const getMedicine = async (id: any) => {
  return axiosInstance
    .get("/pharmacy/medicines/get/" + id)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};

const getAllMedicine = async () => {
  return axiosInstance
    .get("/pharmacy/medicines/getAll")
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};

const updateMedicine = async (data: any) => {
  const payload = { ...data };
  if (payload.category) payload.category = normalizeCategory(payload.category);
  else payload.category = "OTHER";
  if (payload.type) payload.type = normalizeType(payload.type);
  else payload.type = "TABLET";

  return axiosInstance
    .put("/pharmacy/medicines/update", payload)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};

export { AddMedicine, getMedicine, getAllMedicine, updateMedicine };
