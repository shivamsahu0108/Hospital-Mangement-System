// DoctorProfileService.tsx
import axiosInstance from "../Interceptor/AxiosInterceptor";

const getDoctor = async (id: number) => {
  const response = await axiosInstance.get(`/profile/doctor/get/${id}`);
  return response.data;
};

const updateDoctor = async (doctor: any) => {
  const response = await axiosInstance.put("/profile/doctor/update", doctor);
  return response.data;
};

export { getDoctor, updateDoctor };