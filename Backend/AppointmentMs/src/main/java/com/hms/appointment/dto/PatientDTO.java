package com.hms.appointment.dto;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@JsonIgnoreProperties(ignoreUnknown = true)
@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PatientDTO {

  private Long id;
  private String name;
  private String email;
  private LocalDate dob;
  private String phone;
  private String address;
  private String aadharNo;
  private BloodGroup bloodGroup;
  private List<String> allergies;
  private String chronicDiseases;

}