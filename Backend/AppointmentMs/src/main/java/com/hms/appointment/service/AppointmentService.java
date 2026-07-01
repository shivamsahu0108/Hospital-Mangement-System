package com.hms.appointment.service;

import java.util.List;

import com.hms.appointment.dto.AppointmentDTO;
import com.hms.appointment.dto.AppointmentDetails;
import com.hms.appointment.dto.MonthlyVisitDTO;
import com.hms.appointment.dto.PatientDTO;
import com.hms.appointment.dto.ReasonCountDTO;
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

  List<MonthlyVisitDTO> getAppointmentCountByPatient(Long patientId) throws HmsException;

  List<MonthlyVisitDTO> getAppointmentCountByDoctor(Long doctorId) throws HmsException;

  List<MonthlyVisitDTO> getAppointmentCount() throws HmsException;

  List<ReasonCountDTO> getReasonCountByPatientId(Long patientId) throws HmsException;

  List<ReasonCountDTO> getReasonCountByDoctorId(Long doctorId) throws HmsException;

  List<ReasonCountDTO> getReasonCount() throws HmsException;

  List<AppointmentDetails> getTodayAppointments() throws HmsException;

  List<PatientDTO> getPatientsByDoctorId(Long doctorId) throws HmsException;
}
