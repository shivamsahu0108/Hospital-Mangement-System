package com.hms.Profile.service;

import com.hms.Profile.dto.PatientDTO;
import com.hms.Profile.entity.Patient;
import com.hms.Profile.exception.HmsException;

public interface PatientService {
  public Long addPatient(PatientDTO patientDTO) throws HmsException;
  public Patient getPatientById(Long id) throws HmsException;
  public PatientDTO updatePatient(PatientDTO patientDTO) throws HmsException;
  public Boolean patientExists(Long id) throws HmsException;
}
