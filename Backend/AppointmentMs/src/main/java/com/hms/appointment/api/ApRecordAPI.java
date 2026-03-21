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

import com.hms.appointment.dto.ApRecordDTO;
import com.hms.appointment.dto.RecordDetails;
import com.hms.appointment.exception.HmsException;
import com.hms.appointment.service.ApRecordService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/appointment/report")
@Validated
@RequiredArgsConstructor
// @CrossOrigin
public class ApRecordAPI {

  private final ApRecordService apRecordService;

  @PostMapping("/create")
  public ResponseEntity<Long> createAppointmentReport(@RequestBody ApRecordDTO apRecordDTO) throws HmsException {
    return new ResponseEntity<>(apRecordService.createApRecord(apRecordDTO), HttpStatus.CREATED);
  }

  @PutMapping("/update")
  public ResponseEntity<String> updateAppointmentReport(@RequestBody ApRecordDTO apRecordDTO) throws HmsException {
    apRecordService.updateApRecord(apRecordDTO);
    return new ResponseEntity<>("Appointment Report Updated.", HttpStatus.OK);
  }

  @GetMapping("/getByAppointmentId/{appointmentId}")
  public ResponseEntity<ApRecordDTO> getAppointmentReportByAppointmentId(@PathVariable Long appointmentId) throws HmsException {
    return new ResponseEntity<>(apRecordService.getApRecordByAppointmentId(appointmentId), HttpStatus.OK);
  }

  @GetMapping("/getDetailsByAppointmentId/{appointmentId}")
  public ResponseEntity<ApRecordDTO> getDetailsAppointmentReport(@PathVariable Long appointmentId) throws HmsException {
    return new ResponseEntity<>(apRecordService.getApRecordDetailsByAppointmentId(appointmentId), HttpStatus.OK);
  }

  @GetMapping("/getById/{id}")
  public ResponseEntity<ApRecordDTO> getAppointmentReportById(@PathVariable Long id) throws HmsException {
    return new ResponseEntity<>(apRecordService.getApRecordById(id), HttpStatus.OK);
  }

  @GetMapping("/getRecordsByPatientId/{patientId}")
  public ResponseEntity<List<RecordDetails>> getRecordsByPatientId(@PathVariable Long patientId) throws HmsException {
    return new ResponseEntity<>(apRecordService.getRecordsByPatientId(patientId), HttpStatus.OK);
  }
}
