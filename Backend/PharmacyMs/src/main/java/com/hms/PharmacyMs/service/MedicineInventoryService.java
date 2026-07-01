package com.hms.PharmacyMs.service;

import java.util.List;

import com.hms.PharmacyMs.dto.MedicineInventoryDTO;
import com.hms.PharmacyMs.exception.HmsException;

public interface MedicineInventoryService {
  List<MedicineInventoryDTO> getAllMedicines() throws HmsException;

  MedicineInventoryDTO getMedicineById(Long id) throws HmsException;

  MedicineInventoryDTO addMedicine(MedicineInventoryDTO medicine) throws HmsException;

  MedicineInventoryDTO updateMedicine(MedicineInventoryDTO medicine) throws HmsException;

  String sellStock(Long medicineId, Integer quantity) throws HmsException;

  void deleteMedicine(Long id) throws Exception;

  void deleteExpiredMedicines() throws HmsException;
}
