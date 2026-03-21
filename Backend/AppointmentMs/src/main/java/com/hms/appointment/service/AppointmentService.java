package com.hms.appointment.service;

import java.time.LocalDateTime;
import java.util.List;

import com.hms.appointment.dto.AppointmentDTO;
import com.hms.appointment.dto.AppointmentDetails;
import com.hms.appointment.exception.HmsException;

public interface AppointmentService {
  Long scheduleAppointment(AppointmentDTO appointmentDTO);

  void cancelAppointment(Long appointmentId) throws HmsException;

  void completeAppointment(Long appointmentId);

  void rescheduleAppointment(Long appointmentId, AppointmentDTO appointmentDTO);

  AppointmentDTO getAppointmentDetails(Long appointmentId) throws HmsException;

  AppointmentDetails getAppointmentDetailsWithName(Long appointmentId) throws HmsException;

  List<AppointmentDetails> getAllAppointmentsForPatient(Long patientId) throws HmsException;

  List<AppointmentDetails> getAllAppointmentsForDoctor(Long doctorId) throws HmsException;
}
