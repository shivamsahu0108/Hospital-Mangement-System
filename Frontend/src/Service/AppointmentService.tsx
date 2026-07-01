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
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      {
        throw error;
      }
    });
};

const isReportExits = async (appointmentId: any) => {
  return axiosInstance
    .get("/appointment/report/isRecordExist/" + appointmentId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      {
        throw error;
      }
    });
};
const getRecordsByPatientId = async (patientId: any) => {
  return axiosInstance
    .get("/appointment/report/getRecordsByPatientId/" + patientId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      {
        throw error;
      }
    });
};
const getPrescriptionsByPatientId = async (patientId: any) => {
  return axiosInstance
    .get("/appointment/report/getPrescriptionsByPatientId/" + patientId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};

const getAllPrescriptions = async () => {
  return axiosInstance
    .get("/appointment/report/getAllPrescriptions")
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const getMedicineByPrescriptionId = async (prescriptionId: any) => {
  return axiosInstance
    .get("/appointment/report/getMedicinesByPrescriptionById/" + prescriptionId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};

const countAppointmentByPatient = async (patientId: any) => {
  return axiosInstance
    .get("/appointment/getVisitCountByPatientId/" + patientId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const countAppointmentByDoctor = async (doctorId: any) => {
  return axiosInstance
    .get("/appointment/getVisitCountByDoctorId/" + doctorId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const countAllAppointment = async () => {
  return axiosInstance
    .get("/appointment/getVisitCount")
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const countReasonByPatient = async (patientId: any) => {
  return axiosInstance
    .get("/appointment/getReasonCountByPatientId/" + patientId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const countReasonByDoctor = async (doctorId: any) => {
  return axiosInstance
    .get("/appointment/getReasonCountByDoctorId/" + doctorId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const countAllReasons = async () => {
  return axiosInstance
    .get("/appointment/getCountReasons")
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const getMedicinesConsumedByPatientId = async (patientId: any) => {
  return axiosInstance
    .get("/appointment/getMedicinesByPatientId/" + patientId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const getTodayAppointments = async () => {
  return axiosInstance
    .get("/appointment/today")
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
    });
};
const getPatientsByDoctorId = async (doctorId: any) => {
  return axiosInstance
    .get("/appointment/getPatientsByDoctorId/" + doctorId)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      throw error;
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
  isReportExits,
  getRecordsByPatientId,
  getPrescriptionsByPatientId,
  getAllPrescriptions,
  getMedicineByPrescriptionId,
  countAppointmentByPatient,
  countAppointmentByDoctor,
  countAllAppointment,
  countReasonByPatient,
  countReasonByDoctor,
  countAllReasons,
  getMedicinesConsumedByPatientId,
  getTodayAppointments,
  getPatientsByDoctorId,
};
