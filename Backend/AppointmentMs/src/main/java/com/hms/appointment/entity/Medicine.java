package com.hms.appointment.entity;

import com.hms.appointment.dto.MedicineDTO;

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
@Entity
@AllArgsConstructor
@NoArgsConstructor
public class Medicine {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String name;
  private Long medicineId;
  private String dosage;
  private String frequency; // 1-0-1
  private Integer duration; // in days
  private String route; // e.g., Oral, Intravenous
  private String type; // e.g., Tablet, Syrup, Injection
  private String instructions; // e.g., "Take after food", "Avoid alcohol"
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "prescription_id")
  private Prescription prescription;

  public MedicineDTO toDto() {
    return new MedicineDTO(id, name, medicineId, dosage, frequency, duration, route, type, instructions,
        prescription.getId());
  }
}
