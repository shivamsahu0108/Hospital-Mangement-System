package com.hms.PharmacyMs.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.repository.CrudRepository;

import com.hms.PharmacyMs.dto.StockStatus;
import com.hms.PharmacyMs.entity.MedicineInventory;

public interface MedicineInventoryRespository extends CrudRepository<MedicineInventory, Long> {

  List<MedicineInventory> findByExpiryDateBefore(LocalDate date);

  List<MedicineInventory> findByMedicineIdAndExpiryDateAfterAndQuantityGreaterThanAndStatusOrderByExpiryDateAsc(
      Long medicineId,
      LocalDate date, Integer quantity, StockStatus status);
}
