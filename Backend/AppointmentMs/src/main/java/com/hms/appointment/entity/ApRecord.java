package com.hms.appointment.entity;

import java.time.LocalDateTime;

import com.hms.appointment.dto.ApRecordDTO;
import com.hms.appointment.dto.RecordDetails;
import com.hms.appointment.utility.StringListConverter;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class ApRecord {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private Long patientId;
  private Long doctorId;
  @OneToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "appointment_id")
  private Appointment appointment;
  private String diagnosis;
  private String symptoms;
  private String tests;
  private String notes;
  private String referral;
  private String followUpDate;
  private LocalDateTime createdAt;

  public ApRecordDTO toDTO() {
    var symptomList = StringListConverter.convertStringToList(symptoms);
    var testList = StringListConverter.convertStringToList(tests);

    return new ApRecordDTO(
        id,
        patientId,
        doctorId,
        appointment != null ? appointment.getId() : null,
        diagnosis,
        symptomList,
        testList,
        notes,
        referral,
        followUpDate,
        null,
        createdAt);
  }

  public RecordDetails toRecordDetails() {
    var symptomList = StringListConverter.convertStringToList(symptoms);
    var testList = StringListConverter.convertStringToList(tests);

    return new RecordDetails(
        id,
        patientId,
        doctorId,
        null,
        appointment != null ? appointment.getId() : null,
        diagnosis,
        symptomList,
        testList,
        notes,
        referral,
        followUpDate,
        createdAt);
  }
}
