// DoctorProfileService.tsx
import axiosInstance from "../Interceptor/AxiosInterceptor";

const getDoctor = async (id: number) => {
  return axiosInstance
    .get(`/profile/doctor/get/${id}`)
    .then((response) => response.data)
    .catch((error) => error.response.data);
};

const updateDoctor = async (doctor: any) => {
  return axiosInstance
    .put("/profile/doctor/update", doctor)
    .then((response) => response.data)
    .catch((error) => error.response.data);
};

const getDoctorDropdown = async () => {
  return axiosInstance
    .get("/profile/doctor/dropdown")
    .then((response) => response.data)
    .catch((error) => error.response.data);
};
const getAllDoctors = async () => {
  return axiosInstance
    .get("/profile/doctor/getAll")
    .then((response) => response.data)
    .catch((error) => error.response.data);
};
export { getDoctor, updateDoctor, getDoctorDropdown, getAllDoctors };
