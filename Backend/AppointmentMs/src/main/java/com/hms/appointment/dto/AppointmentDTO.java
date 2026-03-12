package com.hms.appointment.dto;

import java.time.LocalDateTime;

import com.hms.appointment.entity.Appointment;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentDTO {
  private Long id;
  private Long doctorId;
  private Long patientId;
  private LocalDateTime appointmentTime;
  private Status status;
  private String reason;
  private String notes;

  public Appointment toEntity() {
    return new Appointment(id, doctorId, patientId, appointmentTime, status, reason, notes);
  }
}
