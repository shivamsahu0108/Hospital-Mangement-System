
package com.hms.PharmacyMs.dto;

import java.time.LocalDate;

import com.hms.PharmacyMs.entity.Medicine;
import com.hms.PharmacyMs.entity.MedicineInventory;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MedicineInventoryDTO {
  private Long id;
  private Long medicineId; // Linked to Medicine entity
  private String batchNo; // Batch number for the medicine
  private Integer quantity; // Quantity available in inventory
  private LocalDate expiryDate; // Expiry date of the medicine batch
  private LocalDate addedDate;
  private Integer initialQuantity; // Initial quantity available in inventory
  private StockStatus status; // Enum to represent stock status (e.g., IN_STOCK, LOW_STOCK, OUT_OF_STOCK)

  public MedicineInventory toEntity() {
    return new MedicineInventory(id, new Medicine(medicineId), batchNo, quantity, expiryDate, addedDate,
        initialQuantity, status);
  }
}