package com.hms.appointment.service;

import java.util.List;

import com.hms.appointment.dto.MedicineDTO;

public interface MedicineService {
  public Long saveMedicine(MedicineDTO medicineDTO);

  public List<MedicineDTO> saveAllMedicines(List<MedicineDTO> medicineDTOList);

  public List<MedicineDTO> getAllMedicineByPrescriptionId(Long prescriptionId);

  public List<MedicineDTO> getAllMedicineByPrescriptionIds(List<Long> prescriptionIds);
}
