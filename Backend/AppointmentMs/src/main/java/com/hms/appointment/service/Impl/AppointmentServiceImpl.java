package com.hms.appointment.service.Impl;

import java.time.LocalDateTime;
import java.util.List;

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
import com.hms.appointment.repository.AppointmentRepository;
import com.hms.appointment.service.ApiService;
import com.hms.appointment.service.AppointmentService;

@Service
public class AppointmentServiceImpl implements AppointmentService {
  @Autowired
  private AppointmentRepository appointmentRepository;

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
    Appointment appointment = appointmentRepository.findById(appointmentId)
        .orElseThrow(() -> new RuntimeException("APPOINTMENT_NOT_FOUND"));
    appointment.setStatus(Status.COMPLETED);
    appointmentRepository.save(appointment);
  }

  @Override
  public void rescheduleAppointment(Long appointmentId, AppointmentDTO appointmentDTO) {

    Appointment appointment = appointmentRepository
        .findById(appointmentId)
        .orElseThrow(() -> new RuntimeException("APPOINTMENT_NOT_FOUND"));

    appointment.setStatus(Status.RESCHEDULED);
    appointment.setAppointmentTime(appointmentDTO.getAppointmentTime());
    appointment.setReason(appointmentDTO.getReason());
    appointment.setNotes(appointmentDTO.getNotes());

    appointmentRepository.save(appointment);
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
        doctorDTO.getPhone(), doctorDTO.getAddress(), doctorDTO.getSpecialization(), doctorDTO.getDepartment(),
        appointmentDTO.getPatientId(), patientDTO.getName(), patientDTO.getEmail(), patientDTO.getPhone(),
        patientDTO.getAddress(),
        appointmentDTO.getAppointmentTime(),
        appointmentDTO.getStatus(), appointmentDTO.getReason(), appointmentDTO.getNotes());
  }

  @Override
  public List<AppointmentDetails> getAllAppointmentsForPatient(Long patientId) throws HmsException {
    return appointmentRepository.findAllByPatientId(patientId).stream()
        .map(appointment -> {
          DoctorDTO doctorDTO = profileClient.getDoctorById(appointment.getDoctorId());
          appointment.setDoctorName(doctorDTO.getName());
          appointment.setDoctorPhone(doctorDTO.getPhone());
          appointment.setDoctorAddress(doctorDTO.getAddress());
          appointment.setDoctorSpecialization(doctorDTO.getSpecialization());
          appointment.setDoctorDepartment(doctorDTO.getDepartment());
          return appointment;
        }).toList();
  }

  @Override
  public List<AppointmentDetails> getAllAppointmentsForDoctor(Long doctorId) throws HmsException {
    return appointmentRepository.findAllByDoctorId(doctorId).stream()
        .map(appointment -> {
          PatientDTO patientDTO = profileClient.getPatientById(appointment.getPatientId());
          appointment.setPatientName(patientDTO.getName());
          appointment.setPatientEmail(patientDTO.getEmail());
          appointment.setPatientPhone(patientDTO.getPhone());
          appointment.setPatientAddress(patientDTO.getAddress());
          return appointment;
        }).toList();
  }
}
