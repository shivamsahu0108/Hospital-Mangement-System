package com.hms.Profile.dto;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.hms.Profile.entity.Patient;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@JsonIgnoreProperties(ignoreUnknown = true)
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PatientDTO {

  private Long id;
  private String name;
  private String email;
  private LocalDate dob;
  private Long profilePictureId;
  private String phone;
  private String address;
  private String aadharNo;
  private BloodGroup bloodGroup;
  private List<String> allergies;
  private String chronicDiseases;

  public Patient toEntity() {
    return new Patient(
        this.id,
        this.name,
        this.email,
        this.dob,
        this.profilePictureId,
        this.phone,
        this.address,
        this.aadharNo,
        this.bloodGroup,
        this.allergies,
        this.chronicDiseases);
  }
}