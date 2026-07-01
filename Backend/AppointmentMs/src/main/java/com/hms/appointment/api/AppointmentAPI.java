package com.hms.appointment.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hms.appointment.dto.AppointmentDTO;
import com.hms.appointment.dto.AppointmentDetails;
import com.hms.appointment.dto.MedicineDTO;
import com.hms.appointment.dto.MonthlyVisitDTO;
import com.hms.appointment.dto.PatientDTO;
import com.hms.appointment.dto.ReasonCountDTO;
import com.hms.appointment.exception.HmsException;
import com.hms.appointment.service.AppointmentService;
import com.hms.appointment.service.PrescriptionService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/appointment")
@Validated
@RequiredArgsConstructor
public class AppointmentAPI {

  private final AppointmentService appointmentService;
  private final PrescriptionService prescriptionService;

  @PostMapping("/schedule")
  public ResponseEntity<Long> scheduleAppointment(@RequestBody AppointmentDTO appointmentDTO) {
    return new ResponseEntity<>(appointmentService.scheduleAppointment(appointmentDTO), HttpStatus.CREATED);
  }

  @PutMapping("/complete/{appointmentId}")
  public ResponseEntity<String> completeAppointment(@PathVariable Long appointmentId) {
    appointmentService.completeAppointment(appointmentId);
    return new ResponseEntity<>("Appointment completed successfully", HttpStatus.OK);
  }

  @PutMapping("/update/{appointmentId}")
  public ResponseEntity<String> rescheduleAppointment(@PathVariable Long appointmentId,
      @RequestBody AppointmentDTO appointmentDTO) {
    appointmentService.rescheduleAppointment(appointmentId, appointmentDTO);
    return new ResponseEntity<>("Appointment rescheduled successfully", HttpStatus.OK);
  }

  @PutMapping("/cancel/{appointmentId}")
  public ResponseEntity<String> cancelAppointment(@PathVariable Long appointmentId) throws HmsException {
    appointmentService.cancelAppointment(appointmentId);
    return new ResponseEntity<>("Appointment cancelled successfully", HttpStatus.OK);
  }

  @GetMapping("/get/{appointmentId}")
  public ResponseEntity<AppointmentDTO> getAppointmentDetails(@PathVariable Long appointmentId) throws HmsException {
    return new ResponseEntity<>(appointmentService.getAppointmentDetails(appointmentId), HttpStatus.OK);
  }

  @GetMapping("/get/details/{appointmentId}")
  public ResponseEntity<AppointmentDetails> getAppointmentDetailsWithName(@PathVariable Long appointmentId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getAppointmentDetailsWithName(appointmentId), HttpStatus.OK);
  }

  @GetMapping("/getAllByPatient/{patientId}")
  public ResponseEntity<List<AppointmentDetails>> getAllAppointmentsForPatient(@PathVariable Long patientId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getAllAppointmentsForPatient(patientId), HttpStatus.OK);
  }

  @GetMapping("/getAllByDoctor/{doctorId}")
  public ResponseEntity<List<AppointmentDetails>> getAllAppointmentsForDoctor(@PathVariable Long doctorId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getAllAppointmentsForDoctor(doctorId), HttpStatus.OK);
  }

  @GetMapping("/getVisitCountByPatientId/{patientId}")
  public ResponseEntity<List<MonthlyVisitDTO>> getAppointmentCountByPatientId(@PathVariable Long patientId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getAppointmentCountByPatient(patientId), HttpStatus.OK);
  }

  @GetMapping("/getVisitCountByDoctorId/{doctorId}")
  public ResponseEntity<List<MonthlyVisitDTO>> getAppointmentCountByDoctorId(@PathVariable Long doctorId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getAppointmentCountByDoctor(doctorId), HttpStatus.OK);
  }

  @GetMapping("/getVisitCount")
  public ResponseEntity<List<MonthlyVisitDTO>> getAppointmentCount() throws HmsException {
    return new ResponseEntity<>(appointmentService.getAppointmentCount(), HttpStatus.OK);
  }

  @GetMapping("/getReasonCountByPatientId/{patientId}")
  public ResponseEntity<List<ReasonCountDTO>> getReasonCountByPatientId(@PathVariable Long patientId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getReasonCountByPatientId(patientId), HttpStatus.OK);
  }

  @GetMapping("/getReasonCountByDoctorId/{doctorId}")
  public ResponseEntity<List<ReasonCountDTO>> getReasonCountByDoctorId(@PathVariable Long doctorId)
      throws HmsException {
    return new ResponseEntity<>(appointmentService.getReasonCountByDoctorId(doctorId), HttpStatus.OK);
  }

  @GetMapping("/getCountReasons")
  public ResponseEntity<List<ReasonCountDTO>> getReasons() throws HmsException {
    return new ResponseEntity<>(appointmentService.getReasonCount(), HttpStatus.OK);
  }

  @GetMapping("/getMedicinesByPatientId/{patientId}")
  public ResponseEntity<List<MedicineDTO>> getMedicineByPatient(@PathVariable Long patientId) throws HmsException {
    return new ResponseEntity<>(prescriptionService.getMedicineByPatientId(patientId), HttpStatus.OK);
  }

  @GetMapping("/today")
  public ResponseEntity<List<AppointmentDetails>> getTodayAppointments() throws HmsException {
    return new ResponseEntity<>(appointmentService.getTodayAppointments(), HttpStatus.OK);
  }
  @GetMapping("/getPatientsByDoctorId/{doctorId}")
  public ResponseEntity<List<PatientDTO>> getPatientsByDoctorId(@PathVariable Long doctorId) throws HmsException {
    return new ResponseEntity<>(appointmentService.getPatientsByDoctorId(doctorId), HttpStatus.OK);
  }
}