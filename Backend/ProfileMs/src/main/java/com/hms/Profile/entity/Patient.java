package com.hms.Profile.entity;

import java.time.LocalDate;
import java.util.List;

import com.hms.Profile.dto.BloodGroup;
import com.hms.Profile.dto.PatientDTO;

import jakarta.persistence.Column;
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
public class Patient {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String name;
  @Column(unique = true)
  private String email;
  private LocalDate dob;
  private Long profilePictureId;
  private String phone;
  private String address;
  @Column(unique = true)
  private String aadharNo;
  private BloodGroup bloodGroup;
  private List<String> allergies;
  private String chronicDiseases;

  public PatientDTO toDTO() {
    return new PatientDTO(this.id, this.name, this.email, this.dob, this.profilePictureId, this.phone, this.address,
        this.aadharNo,
        this.bloodGroup, this.allergies, this.chronicDiseases);
  }
}
