package com.hms.appointment.service;

import java.util.List;

import com.hms.appointment.dto.ApRecordDTO;
import com.hms.appointment.dto.RecordDetails;
import com.hms.appointment.exception.HmsException;

public interface ApRecordService {
  public Long createApRecord(ApRecordDTO apRecordDTO) throws HmsException;

  public void updateApRecord(ApRecordDTO apRecordDTO) throws HmsException;

  public void deleteApRecord(Long id) throws HmsException;

  public ApRecordDTO getApRecordByAppointmentId(Long appointmentId) throws HmsException;

  public ApRecordDTO getApRecordDetailsByAppointmentId(Long appointmentId) throws HmsException;

  public ApRecordDTO getApRecordById(Long id) throws HmsException;

  List<RecordDetails> getRecordsByPatientId(Long patientId) throws HmsException;

  Boolean isRecordExists(Long appointmentId) throws HmsException;
}
