package com.hms.appointment.dto;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentDetails {
  private Long id;
  private Long doctorId;
  private String doctorName;
  private String doctorPhone;
  private String doctorAddress;
  private String doctorSpecialization;
  private String doctorDepartment;
  private Long patientId;
  private String patientName;
  private String patientEmail;
  private String patientPhone;
  private String patientAddress;
  private LocalDateTime appointmentTime;
  private Status status;
  private String reason;
  private String notes;

}
