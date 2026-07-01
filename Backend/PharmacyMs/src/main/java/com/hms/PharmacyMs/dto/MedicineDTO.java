package com.hms.PharmacyMs.dto;

import java.time.LocalDateTime;

import com.hms.PharmacyMs.entity.Medicine;
import com.hms.PharmacyMs.entity.MedicineCategory;
import com.hms.PharmacyMs.entity.MedicineType;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MedicineDTO {
  private Long id;
  private String name;
  private String dosage;
  private MedicineCategory category; // e.g., "Antibiotic"
  private MedicineType type; // e.g., "Syrup", "Tablet"
  private String manufacturer;
  private Integer unitPrice;
  private Integer stock;
  private LocalDateTime createdAt;

  public Medicine toEntity() {
    return new Medicine(id, name, dosage, category, type, manufacturer, unitPrice, stock, createdAt);
  }
}
