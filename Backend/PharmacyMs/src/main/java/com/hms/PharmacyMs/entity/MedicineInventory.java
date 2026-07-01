package com.hms.PharmacyMs.entity;

import java.time.LocalDate;

import com.hms.PharmacyMs.dto.MedicineInventoryDTO;
import com.hms.PharmacyMs.dto.StockStatus;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class MedicineInventory {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "medicine_id", nullable = false)
  private Medicine medicine; // Linked to Medicine entity
  private String batchNo; // Batch number for the medicine
  private Integer quantity; // Quantity available in inventory
  private LocalDate expiryDate; // Expiry date of the medicine batch
  private LocalDate addedDate; // Date when the medicine was added to inventory
  private Integer initialQuantity; // Initial quantity available in inventory
  private StockStatus status; // Enum to represent stock status (e.g., IN_STOCK, LOW_STOCK, OUT_OF_STOCK)

  public MedicineInventoryDTO toDTO() {
    return new MedicineInventoryDTO(id, medicine.getId(), batchNo, quantity, expiryDate, addedDate, initialQuantity,
        status);
  }
}
