package com.hms.appointment.service;

import java.util.List;

import com.hms.appointment.dto.PrescriptionDTO;
import com.hms.appointment.exception.HmsException;

public interface PrescriptionService {
  public Long savePrescription(PrescriptionDTO prescriptionDTO);

  public PrescriptionDTO getPrescriptionByAppointmentId(Long appointmentId) throws HmsException;

  public PrescriptionDTO getPrescriptionById(Long presciptionId) throws HmsException;
}
