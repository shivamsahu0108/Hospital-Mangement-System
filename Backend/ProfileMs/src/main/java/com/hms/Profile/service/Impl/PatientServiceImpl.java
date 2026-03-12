package com.hms.Profile.service.Impl;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hms.Profile.dto.PatientDTO;
import com.hms.Profile.entity.Doctor;
import com.hms.Profile.entity.Patient;
import com.hms.Profile.exception.HmsException;
import com.hms.Profile.repository.PatientRepository;
import com.hms.Profile.service.PatientService;

@Service
public class PatientServiceImpl implements PatientService {
  @Autowired
  private PatientRepository patientRepository;

  @Override
  public Long addPatient(PatientDTO patientDTO) throws HmsException {
    if (patientDTO.getEmail() != null && patientRepository.findByEmail(patientDTO.getEmail()).isPresent())
      throw new HmsException("PATIENT_ALREADY_EXISTS_EMAIL");
    if (patientDTO.getAadharNo() != null && patientRepository.findByAadharNo(patientDTO.getAadharNo()).isPresent())
      throw new HmsException("PATIENT_ALREADY_EXISTS_AADHAR");
    return patientRepository.save(patientDTO.toEntity()).getId();
  }

  @Override
  public Patient getPatientById(Long id) throws HmsException {
    return patientRepository.findById(id).orElseThrow(() -> new HmsException("PATIENT_NOT_FOUND"));
  }

  @Override
  public PatientDTO updatePatient(PatientDTO patientDTO) throws HmsException {
    Patient patient = patientRepository.findById(patientDTO.getId())
        .orElseThrow(() -> new HmsException("PATIENT_NOT_FOUND"));
    if (patientDTO.getEmail() != null && !patientDTO.getEmail().equals(patient.getEmail())) {
      throw new HmsException("EMAIL_CANNOT_BE_UPDATED");
    }
    if (patientDTO.getAadharNo() != null && !patientDTO.getAadharNo().equals(patient.getAadharNo())) {
      Optional<Patient> existingPatient = patientRepository.findByAadharNo(patientDTO.getAadharNo());
      if (existingPatient.isPresent() && !existingPatient.get().getId().equals(patientDTO.getId())) {
        throw new HmsException("PATIENT_ALREADY_EXISTS_AADHAR");
      }
    }

    Patient updatedPatient = patientDTO.toEntity();
    updatedPatient.setEmail(patient.getEmail()); // prevent email change
    updatedPatient.setAadharNo(patientDTO.getAadharNo() != null ? patientDTO.getAadharNo() : patient.getAadharNo()); // prevent
                                                                                                                     // aadhar
                                                                                                                     // change
    return patientRepository.save(updatedPatient).toDTO();
  }

  @Override
  public Boolean patientExists(Long id) throws HmsException {
    return patientRepository.existsById(id);
  }
}
