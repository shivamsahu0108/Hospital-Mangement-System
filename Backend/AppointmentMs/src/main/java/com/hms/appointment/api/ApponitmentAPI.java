package com.hms.appointment.api;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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
import com.hms.appointment.exception.HmsException;
import com.hms.appointment.service.AppointmentService;

@RestController
@RequestMapping("/appointment")
@Validated
public class ApponitmentAPI {
  @Autowired
  private AppointmentService appointmentService;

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
  public ResponseEntity<String> rescheduleAppointment(@PathVariable Long appointmentId, @RequestBody AppointmentDTO appointmentDTO) {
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
}