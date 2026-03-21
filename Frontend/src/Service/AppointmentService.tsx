import axiosInstance from "../Interceptor/AxiosInterceptor";

const ScheduleAppointment = async (data: any) => {
  return axiosInstance
    .post("/appointment/schedule", data)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const completeAppointment = async (id: any) => {
  return axiosInstance
    .put("/appointment/complete/" + id)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const cancelAppointment = async (id: any) => {
  return axiosInstance
    .put("/appointment/cancel/" + id)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const updateAppointment = async (id: any, data: any) => {
  return axiosInstance
    .put("/appointment/update/" + id, data)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const getAppointment = async (id: any) => {
  return axiosInstance
    .get("/appointment/get/" + id)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const getAppointmentDetails = async (id: any) => {
  return axiosInstance
    .get("/appointment/get/details/" + id)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const getAppointmentByPatient = async (patientId: any) => {
  return axiosInstance
    .get("/appointment/getAllByPatient/" + patientId)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const getAppointmentByDoctor = async (doctorId: any) => {
  return axiosInstance
    .get("/appointment/getAllByDoctor/" + doctorId)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      {
        throw error;
      }
    });
};

const createMedicalReport = async (data: any) => {
  return axiosInstance
    .post("/appointment/report/create", data)
    .then((response:any) => {
      return response.data;
    })
    .catch((error:any) => {
      { throw error; }
    });
};

export {
  ScheduleAppointment,
  cancelAppointment,
  getAppointment,
  completeAppointment,
  getAppointmentDetails,
  getAppointmentByPatient,
  getAppointmentByDoctor,
  updateAppointment,
  createMedicalReport,
};
