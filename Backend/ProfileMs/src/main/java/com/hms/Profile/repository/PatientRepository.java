package com.hms.Profile.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import com.hms.Profile.dto.PatientDropdown;
import com.hms.Profile.entity.Patient;

public interface PatientRepository extends CrudRepository<Patient, Long> {
  Optional<Patient> findByEmail(String email);

  Optional<Patient> findByAadharNo(String aadharNo);

  @Query("SELECT p.id AS id,p.name AS name FROM Patient p WHERE p.id in ?1")
  List<PatientDropdown> findAllPatientsDropdownByIds(List<Long> ids);
}
