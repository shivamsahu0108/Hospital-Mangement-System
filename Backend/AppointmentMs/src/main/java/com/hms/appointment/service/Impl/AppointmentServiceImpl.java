package com.hms.appointment.service.Impl;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import com.hms.appointment.clients.ProfileClient;
import com.hms.appointment.dto.AppointmentDTO;
import com.hms.appointment.dto.AppointmentDetails;
import com.hms.appointment.dto.DoctorDTO;
import com.hms.appointment.dto.PatientDTO;
import com.hms.appointment.dto.Status;
import com.hms.appointment.entity.Appointment;
import com.hms.appointment.exception.HmsException;
import com.hms.appointment.repository.ApponitmentRepository;
import com.hms.appointment.service.ApiService;
import com.hms.appointment.service.AppointmentService;

@Service
public class AppointmentServiceImpl implements AppointmentService {
  @Autowired
  private ApponitmentRepository appointmentRepository;

  @Autowired
  private ApiService apiService;

  @Autowired
  private ProfileClient profileClient;

  @Override
  public Long scheduleAppointment(AppointmentDTO appointmentDTO) {
    Boolean doctorExists = profileClient.doctorExists(appointmentDTO.getDoctorId());
    if (!doctorExists) {
      throw new RuntimeException("DOCTOR_NOT_FOUND");
    }
    Boolean patientExists = profileClient.patientExists(appointmentDTO.getPatientId());
    if (!patientExists) {
      throw new RuntimeException("PATIENT_NOT_FOUND");
    }
    appointmentDTO.setStatus(Status.SCHEDULED);
    return appointmentRepository.save(appointmentDTO.toEntity()).getId();
  }

  @Override
  public void cancelAppointment(Long appointmentId) throws HmsException {
    Appointment appointment = appointmentRepository.findById(appointmentId)
        .orElseThrow(() -> new HmsException("APPOINTMENT_NOT_FOUND"));

    if (appointment.getStatus().equals(Status.CANCELLED)) {
      throw new HmsException("APPOINTMENT_ALREADY_CANCELLED");
    }
    appointment.setStatus(Status.CANCELLED);
    appointmentRepository.save(appointment);
  }

  @Override
  public void completeAppointment(Long appointmentId) {
    // TODO Auto-generated method stub
    throw new UnsupportedOperationException("Unimplemented method 'completeAppointment'");
  }

  @Override
  public void rescheduleAppointment(Long appointmentId, String newDateTime) {
    // TODO Auto-generated method stub
    throw new UnsupportedOperationException("Unimplemented method 'rescheduleAppointment'");
  }

  @Override
  public AppointmentDTO getAppointmentDetails(Long appointmentId) throws HmsException {
    return appointmentRepository.findById(appointmentId).orElseThrow(() -> new HmsException("APPOINTMENT_NOT_FOUND"))
        .toDTO();
  }

  @Override
  public AppointmentDetails getAppointmentDetailsWithName(Long appointmentId) throws HmsException {
    AppointmentDTO appointmentDTO = appointmentRepository.findById(appointmentId)
        .orElseThrow(() -> new HmsException("APPOINTMENT_NOT_FOUND"))
        .toDTO();
    DoctorDTO doctorDTO = profileClient.getDoctorById(appointmentDTO.getDoctorId());
    PatientDTO patientDTO = profileClient.getPatientById(appointmentDTO.getPatientId());

    return new AppointmentDetails(appointmentDTO.getId(), appointmentDTO.getDoctorId(), doctorDTO.getName(),
        appointmentDTO.getPatientId(), patientDTO.getName(), patientDTO.getEmail(), patientDTO.getPhone(),
        appointmentDTO.getAppointmentTime(),
        appointmentDTO.getStatus(), appointmentDTO.getReason(), appointmentDTO.getNotes());
  }
}
