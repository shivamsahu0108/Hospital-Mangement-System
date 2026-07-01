import axiosInstance from "../Interceptor/AxiosInterceptor";

const addStock = async (data: any) => {
  return axiosInstance
    .post("/pharmacy/inventory/add", data)
    .then((res) => res.data)
    .catch((err) => {
      throw err;
    });
};

const getStock = async (id: any) => {
  return axiosInstance
    .get("/pharmacy/inventory/get" + id)
    .then((res) => res.data)
    .catch((err) => {
      throw err;
    });
};
const getAllStock = async () => {
  return axiosInstance
    .get("/pharmacy/inventory/getAll")
    .then((res) => {
      console.log("Fetched inventory:", res.data);
      return res.data;
    })
    .catch((err) => {
      throw err;
    });
};
const updateStock = async (data: any) => {
  return axiosInstance
    .put("/pharmacy/inventory/update", data)
    .then((res) => res.data)
    .catch((err) => {
      throw err;
    });
};
export { addStock, getStock, getAllStock, updateStock };
