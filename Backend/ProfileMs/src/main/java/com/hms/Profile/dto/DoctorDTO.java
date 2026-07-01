package com.hms.Profile.dto;

import java.time.LocalDate;

import com.hms.Profile.entity.Doctor;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DoctorDTO {
  private Long id;
  private String name;
  private String email;
  private LocalDate dob;
  private Long profilePictureId;
  private String phone;
  private String address;
  private String licenseNo;
  private String specialization;
  private String department;
  private Integer totalExp;

  public Doctor toEntity() {
    return new Doctor(this.id, this.name, this.email, this.dob, this.profilePictureId, this.phone, this.address, this.licenseNo,
        this.specialization, this.department, this.totalExp);
  }
}
