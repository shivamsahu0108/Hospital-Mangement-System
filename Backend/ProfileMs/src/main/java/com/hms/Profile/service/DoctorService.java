package com.hms.Profile.service;

import com.hms.Profile.dto.DoctorDTO;
import com.hms.Profile.exception.HmsException;

public interface DoctorService {
  public Long addDoctor(DoctorDTO doctorDTO) throws HmsException;
  public DoctorDTO getDoctorById(Long id) throws HmsException;
  public DoctorDTO updateDoctor(DoctorDTO doctorDTO) throws HmsException;
  public Boolean doctorExists(Long id) throws HmsException;
}
