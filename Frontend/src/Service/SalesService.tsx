import axiosInstance from "../Interceptor/AxiosInterceptor";

const createSale = async (data: any) => {
  return axiosInstance
    .post("/pharmacy/sales/create", data)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
};

const updateSale = async (data: any) => {
  return axiosInstance
    .put("/pharmacy/sales/update", data)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
};

const getSaleItems = async (saleId: any) => {
  return axiosInstance
    .get("/pharmacy/sales/getSaleItems/" + saleId)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
};

const getSaleById = async (id: any) => {
  return axiosInstance
    .get("/pharmacy/sales/get/" + id)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
};

const getAllSales = async () => {
  return axiosInstance
    .get("/pharmacy/sales/getAll")
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
};

export { createSale, updateSale, getSaleItems, getSaleById, getAllSales };

