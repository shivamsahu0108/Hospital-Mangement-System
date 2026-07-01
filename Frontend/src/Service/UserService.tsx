import axiosInstance from "../Interceptor/AxiosInterceptor";

const registerUser = async (user: any) => {
  return axiosInstance
    .post("/user/register", user)
    .then((response: any) => {
      return response.data;
    })
    .catch((err: any) => {
      throw err;
    });
};
const loginUser = async (user: any) => {
  return axiosInstance
    .post("/user/login", user)
    .then((response: any) => {
      return response.data;
    })
    .catch((err: any) => {
      throw err;
    });
};
const getUserProfile = async (id: number) => {
  return axiosInstance
    .get(`/user/getProfile/${id}`)
    .then((response: any) => {
      console.log(response);
      return response.data;
    })
    .catch((err: any) => {
      throw err;
    });
};
const getRegistrationCounts = async () => {
  return axiosInstance
    .get("/user/getRegistrationCounts")
    .then((response: any) => {
      console.log(response);
      return response.data;
    })
    .catch((err: any) => {
      throw err;
    });
};
export { registerUser, loginUser, getUserProfile, getRegistrationCounts };
