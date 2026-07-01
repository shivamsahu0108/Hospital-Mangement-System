package com.hms.appointment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.appointment.entity.Medicine;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {
  List<Medicine> findByPrescription_Id(Long prescriptionId);
  List<Medicine> findByPrescription_IdIn(List<Long> prescriptionIds);
}
