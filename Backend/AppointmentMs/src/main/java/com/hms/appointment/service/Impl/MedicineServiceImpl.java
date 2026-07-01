package com.hms.appointment.service.Impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hms.appointment.dto.MedicineDTO;
import com.hms.appointment.entity.Medicine;
import com.hms.appointment.repository.MedicineRepository;
import com.hms.appointment.service.MedicineService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class MedicineServiceImpl implements MedicineService {
  private final MedicineRepository medicineRepository;

  @Override
  public Long saveMedicine(MedicineDTO medicineDTO) {
    return medicineRepository.save(medicineDTO.toEntity()).getId();
  }

  @Override
  public List<MedicineDTO> saveAllMedicines(List<MedicineDTO> medicineDTOList) {
    return ((List<Medicine>) medicineRepository.saveAll(
        medicineDTOList.stream().map(MedicineDTO::toEntity).toList())).stream()
        .map(Medicine::toDto).toList();
  }

  @Override
  public List<MedicineDTO> getAllMedicineByPrescriptionId(Long prescriptionId) {
    return medicineRepository.findByPrescription_Id(prescriptionId).stream()
        .map(Medicine::toDto).toList();
  }

  @Override
  public List<MedicineDTO> getAllMedicineByPrescriptionIds(List<Long> prescriptionIds) {
    return medicineRepository.findByPrescription_IdIn(prescriptionIds).stream()
        .map(Medicine::toDto).toList();
  }
}
