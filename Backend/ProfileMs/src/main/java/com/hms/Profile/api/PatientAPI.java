package com.hms.Profile.api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hms.Profile.dto.PatientDTO;
import com.hms.Profile.exception.HmsException;
import com.hms.Profile.service.PatientService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@RequestMapping("/profile/patient")
@Validated
public class PatientAPI {

  @Autowired
  private PatientService patientService;

  @PostMapping("/add")
  public ResponseEntity<Long> addPatient(@RequestBody PatientDTO patientDTO) throws HmsException {
    return new ResponseEntity<>(patientService.addPatient(patientDTO), HttpStatus.CREATED);
  }

  @GetMapping("/get/{id}")
  public ResponseEntity<PatientDTO> getPatientById(@PathVariable Long id) throws HmsException {
    return new ResponseEntity<>(patientService.getPatientById(id).toDTO(), HttpStatus.OK);
  }

  @PutMapping("/update")
  public ResponseEntity<PatientDTO> updatePatient(@RequestBody PatientDTO patientDTO) throws HmsException {
    return new ResponseEntity<>(patientService.updatePatient(patientDTO), HttpStatus.OK);
  }

  @GetMapping("/exists/{id}")
  public ResponseEntity<Boolean> patientExists(@PathVariable Long id) throws HmsException {
    return new ResponseEntity<>(patientService.patientExists(id), HttpStatus.OK);
  }

}
