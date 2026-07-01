package com.hms.PharmacyMs.entity;

import java.time.LocalDateTime;

import com.hms.PharmacyMs.dto.MedicineDTO;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Medicine {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String name;
  private String dosage;
  private MedicineCategory category; // e.g., "Antibiotic"
  private MedicineType type; // e.g., "Syrup", "Tablet"
  private String manufacturer;
  private Integer unitPrice;
  private Integer stock;
  private LocalDateTime createdAt;

  public Medicine(Long id) {
    this.id = id;
  }

  public MedicineDTO toDto() {
    return new MedicineDTO(id, name, dosage, category, type, manufacturer, unitPrice, stock, createdAt);
  }
}
