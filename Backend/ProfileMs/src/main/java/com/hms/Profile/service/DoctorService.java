package com.hms.Profile.service;

import java.util.List;

import com.hms.Profile.dto.DoctorDTO;
import com.hms.Profile.dto.DoctorDropdown;
import com.hms.Profile.exception.HmsException;

public interface DoctorService {
  public Long addDoctor(DoctorDTO doctorDTO) throws HmsException;

  public DoctorDTO getDoctorById(Long id) throws HmsException;

  public DoctorDTO updateDoctor(DoctorDTO doctorDTO) throws HmsException;

  public Boolean doctorExists(Long id) throws HmsException;

  public List<DoctorDTO> getAllDoctors() throws HmsException;

  public List<DoctorDropdown> getAllDoctorsForDropdown() throws HmsException;

  public List<DoctorDropdown> getDoctorById(List<Long> ids) throws HmsException;
}
