package com.hms.Profile.service.Impl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.hms.Profile.dto.DoctorDTO;
import com.hms.Profile.dto.DoctorDropdown;
import com.hms.Profile.entity.Doctor;
import com.hms.Profile.exception.HmsException;
import com.hms.Profile.repository.DoctorRepository;
import com.hms.Profile.service.DoctorService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DoctorServiceImpl implements DoctorService {

  private final DoctorRepository doctorRepository;

  @Override
  public Long addDoctor(DoctorDTO doctorDTO) throws HmsException {
    if (doctorDTO.getEmail() != null && doctorRepository.findByEmail(doctorDTO.getEmail()).isPresent())
      throw new HmsException("DOCTOR_ALREADY_EXISTS_EMAIL");
    if (doctorDTO.getLicenseNo() != null && doctorRepository.findByLicenseNo(doctorDTO.getLicenseNo()).isPresent())
      throw new HmsException("DOCTOR_ALREADY_EXISTS_LICENSE");
    return doctorRepository.save(doctorDTO.toEntity()).getId();
  }

  @Override
  public DoctorDTO getDoctorById(Long id) throws HmsException {

    return doctorRepository.findById(id).orElseThrow(() -> new HmsException("DOCTOR_NOT_FOUND")).toDTO();
  }

  @Override
  public DoctorDTO updateDoctor(DoctorDTO doctorDTO) throws HmsException {
    System.out.println("Updating doctor with ID: " + doctorDTO.getLicenseNo());
    Doctor doctor = doctorRepository.findById(doctorDTO.getId())
        .orElseThrow(() -> new HmsException("DOCTOR_NOT_FOUND"));

    // Email cannot be changed
    if (doctorDTO.getEmail() != null && !doctor.getEmail().equals(doctorDTO.getEmail())) {
      throw new HmsException("EMAIL_CANNOT_BE_UPDATED");
    }

    // License validation
    if (doctorDTO.getLicenseNo() != null && !doctorDTO.getLicenseNo().isEmpty()) {

      Optional<Doctor> existingDoctor = doctorRepository.findByLicenseNo(doctorDTO.getLicenseNo());

      // If license exists AND belongs to another doctor
      if (existingDoctor.isPresent()
          && !existingDoctor.get().getId().equals(doctorDTO.getId())) {
        throw new HmsException("DOCTOR_ALREADY_EXISTS_LICENSE");
      }
    }

    Doctor updatedDoctor = doctorDTO.toEntity();
    updatedDoctor.setEmail(doctor.getEmail()); // prevent email change
    updatedDoctor.setLicenseNo(doctorDTO.getLicenseNo() != null ? doctorDTO.getLicenseNo() : doctor.getLicenseNo()); // prevent
                                                                                                                     // license
                                                                                                                     // change

    return doctorRepository.save(updatedDoctor).toDTO();
  }

  @Override
  public Boolean doctorExists(Long id) throws HmsException {
    return doctorRepository.existsById(id);
  }

  @Override
  public List<DoctorDropdown> getAllDoctorsForDropdown() throws HmsException {
    return doctorRepository.findAllDoctorDropdowns();
  }

  @Override
  public List<DoctorDropdown> getDoctorById(List<Long> ids) throws HmsException {
    return doctorRepository.findAllDoctorsDropdownByIds(ids);
  }

  @Override
  public List<DoctorDTO> getAllDoctors() throws HmsException {
    return ((List<Doctor>) doctorRepository.findAll()).stream().map(doctor -> doctor.toDTO()).toList();
  }

}
