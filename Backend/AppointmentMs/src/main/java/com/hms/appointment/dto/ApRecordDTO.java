package com.hms.appointment.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.hms.appointment.entity.ApRecord;
import com.hms.appointment.entity.Appointment;
import com.hms.appointment.utility.StringListConverter;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApRecordDTO {
  private Long id;
  private Long patientId;
  private Long doctorId;
  private Long appointmentId;
  private String diagnosis;
  private List<String> symptoms;
  private List<String> tests;
  private String notes;
  private String referral;
  private String followUpDate;
  private PrescriptionDTO prescription;
  private LocalDateTime createdAt;

  public ApRecord toEntity() {
    return new ApRecord(id, patientId, doctorId, new Appointment(appointmentId), diagnosis,
        StringListConverter.convertListToString(symptoms), StringListConverter.convertListToString(tests), notes,
        referral, followUpDate, createdAt);
  }
}
