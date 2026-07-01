package com.hms.Profile.service;

import java.util.List;

import com.hms.Profile.dto.PatientDTO;
import com.hms.Profile.dto.PatientDropdown;
import com.hms.Profile.entity.Patient;
import com.hms.Profile.exception.HmsException;

public interface PatientService {
  public Long addPatient(PatientDTO patientDTO) throws HmsException;

  public Patient getPatientById(Long id) throws HmsException;

  public PatientDTO updatePatient(PatientDTO patientDTO) throws HmsException;

  public Boolean patientExists(Long id) throws HmsException;

  public List<PatientDTO> getAllPatients() throws HmsException;

  public List<PatientDropdown> getPatientById(List<Long> id) throws HmsException;
}
