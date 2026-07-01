package com.hms.PharmacyMs.service.Impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.hms.PharmacyMs.dto.MedicineInventoryDTO;
import com.hms.PharmacyMs.dto.StockStatus;
import com.hms.PharmacyMs.entity.MedicineInventory;
import com.hms.PharmacyMs.exception.HmsException;
import com.hms.PharmacyMs.repository.MedicineInventoryRespository;
import com.hms.PharmacyMs.service.MedicineInventoryService;
import com.hms.PharmacyMs.service.MedicineService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class MedicineInventoryServiceImpl implements MedicineInventoryService {

  private final MedicineInventoryRespository medicineInventoryRespository;
  private final MedicineService medicineService;

  @Override
  public List<MedicineInventoryDTO> getAllMedicines() throws HmsException {
    List<MedicineInventory> inventories = (List<MedicineInventory>) medicineInventoryRespository.findAll();
    return inventories.stream().map(MedicineInventory::toDTO).toList();
  }

  @Override
  public MedicineInventoryDTO getMedicineById(Long id) throws HmsException {
    return medicineInventoryRespository.findById(id).orElseThrow(() -> new HmsException("INVENTORY_NOT_FOUND")).toDTO();
  }

  @Override
  public MedicineInventoryDTO addMedicine(MedicineInventoryDTO medicine) throws HmsException {
    medicine.setAddedDate(LocalDate.now());
    medicineService.addStock(medicine.getMedicineId(), medicine.getQuantity());
    medicine.setInitialQuantity(medicine.getQuantity());
    medicine.setStatus(StockStatus.ACTIVE);
    return medicineInventoryRespository.save(medicine.toEntity()).toDTO();
  }

  @Override
  public MedicineInventoryDTO updateMedicine(MedicineInventoryDTO medicine) throws HmsException {
    MedicineInventory existingInventory = medicineInventoryRespository.findById(medicine.getId())
        .orElseThrow(() -> new HmsException("INVENTORY_NOT_FOUND"));
    existingInventory.setBatchNo(medicine.getBatchNo());
    if (existingInventory.getInitialQuantity() < medicine.getQuantity()) {
      medicineService.addStock(medicine.getMedicineId(),
          medicine.getQuantity() - existingInventory.getInitialQuantity());
    } else if (existingInventory.getInitialQuantity() > medicine.getQuantity()) {
      medicineService.removeStock(medicine.getMedicineId(),
          existingInventory.getInitialQuantity() - medicine.getQuantity());
    }
    existingInventory.setQuantity(medicine.getQuantity());
    existingInventory.setInitialQuantity(medicine.getQuantity());
    existingInventory.setExpiryDate(medicine.getExpiryDate());
    existingInventory.setStatus(medicine.getStatus());
    return medicineInventoryRespository.save(existingInventory).toDTO();
  }

  private void markedExpire(List<MedicineInventory> inventories) throws HmsException {
    for (MedicineInventory inventory : inventories) {
      inventory.setStatus(StockStatus.EXPIRED);
    }
    medicineInventoryRespository.saveAll(inventories);
  }

  @Override
  public void deleteMedicine(Long id) throws HmsException {
    medicineInventoryRespository.deleteById(id);
  }

  @Override
  @Scheduled(cron = "0 35 15 * * ?")
  public void deleteExpiredMedicines() throws HmsException {
    List<MedicineInventory> expiredInventories = medicineInventoryRespository.findByExpiryDateBefore(LocalDate.now());
    for (MedicineInventory inventory : expiredInventories) {
      medicineService.removeStock(inventory.getMedicine().getId(), inventory.getQuantity());
    }
    this.markedExpire(expiredInventories);
  }

  @Override
  public String sellStock(Long medicineId, Integer quantity) throws HmsException {
    System.out.println("Selling stock for medicine ID: " + medicineId + " with quantity: " + quantity);
    List<MedicineInventory> inventories = medicineInventoryRespository
        .findByMedicineIdAndExpiryDateAfterAndQuantityGreaterThanAndStatusOrderByExpiryDateAsc(medicineId,
            LocalDate.now(), 0, StockStatus.ACTIVE);
    System.out.println("Found " + inventories + " inventory records for medicine ID: " + medicineId);
    if (inventories.isEmpty())
      throw new HmsException("OUT_OF_STOCK");
    StringBuilder batchDetails = new StringBuilder();
    int remainingQuantity = quantity;
    for (MedicineInventory inventory : inventories) {
      if (remainingQuantity <= 0)
        break;
      int availableQuantity = inventory.getQuantity();
      if (availableQuantity <= remainingQuantity) {
        batchDetails.append(String.format("Batch %s: %d units\n", inventory.getBatchNo(), availableQuantity));
        remainingQuantity -= availableQuantity;
        inventory.setQuantity(0);
        inventory.setStatus(StockStatus.EXPIRED);
      } else {
        batchDetails.append(String.format("Batch %s: %d units\n", inventory.getBatchNo(), remainingQuantity));
        inventory.setQuantity(availableQuantity - remainingQuantity);
        medicineService.removeStock(medicineId, remainingQuantity);
        remainingQuantity = 0;
      }
    }
    if (remainingQuantity > 0) {
      throw new HmsException("INSUFFICIENT_STOCK");
    }
    medicineService.removeStock(medicineId, quantity);
    medicineInventoryRespository.saveAll(inventories);
    return batchDetails.toString();
  }

}
