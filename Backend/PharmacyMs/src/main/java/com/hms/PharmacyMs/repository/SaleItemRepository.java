package com.hms.PharmacyMs.repository;

import java.util.List;

import org.springframework.data.repository.CrudRepository;

import com.hms.PharmacyMs.entity.SaleItem;

public interface SaleItemRepository extends CrudRepository<SaleItem, Long> {
  List<SaleItem> findBySaleId(Long saleId);

  List<SaleItem> findByMedicineId(Long medicineId);
}
