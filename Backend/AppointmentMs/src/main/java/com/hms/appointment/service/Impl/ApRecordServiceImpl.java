package com.hms.appointment.service.Impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.hms.appointment.clients.ProfileClient;
import com.hms.appointment.dto.ApRecordDTO;
import com.hms.appointment.dto.DoctorName;
import com.hms.appointment.dto.RecordDetails;
import com.hms.appointment.entity.ApRecord;
import com.hms.appointment.exception.HmsException;
import com.hms.appointment.repository.ApRecordRepository;
import com.hms.appointment.service.ApRecordService;
import com.hms.appointment.service.PrescriptionService;
import com.hms.appointment.utility.StringListConverter;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class ApRecordServiceImpl implements ApRecordService {

  private final ApRecordRepository apRecordRepository;
  private final PrescriptionService prescriptionService;
  private final ProfileClient profileClient;

  @Override
  public Long createApRecord(ApRecordDTO apRecordDTO) throws HmsException {
    Optional<ApRecord> existingRecord = apRecordRepository.findByAppointment_Id(apRecordDTO.getAppointmentId());
    if (existingRecord.isPresent()) {
      throw new HmsException("APPOINTMENT_RECORD_ALREADY_EXISTS");
    }
    apRecordDTO.setCreatedAt(LocalDateTime.now());
    Long id = apRecordRepository.save(apRecordDTO.toEntity()).getId();
    if (apRecordDTO.getPrescription() != null) {
      apRecordDTO.getPrescription().setAppointmentId(apRecordDTO.getAppointmentId());
      prescriptionService.savePrescription(apRecordDTO.getPrescription());
    }
    return id;
  }

  @Override
  public void updateApRecord(ApRecordDTO apRecordDTO) throws HmsException {
    ApRecord existing = apRecordRepository.findById(apRecordDTO.getId())
        .orElseThrow(() -> new HmsException("APPOINTMENT_RECORD_NOT_FOUND"));
    existing.setDiagnosis(apRecordDTO.getDiagnosis());
    existing.setNotes(apRecordDTO.getNotes());
    existing.setFollowUpDate(apRecordDTO.getFollowUpDate());
    existing.setSymptoms(StringListConverter.convertListToString(apRecordDTO.getSymptoms()));
    existing.setTests(StringListConverter.convertListToString(apRecordDTO.getTests()));
    existing.setReferral(apRecordDTO.getReferral());
    apRecordRepository.save(existing);
  }

  @Override
  public void deleteApRecord(Long id) throws HmsException {
    ApRecord existing = apRecordRepository.findById(id)
        .orElseThrow(() -> new HmsException("APPOINTMENT_RECORD_NOT_FOUND"));
    apRecordRepository.delete(existing);
  }

  @Override
  public ApRecordDTO getApRecordByAppointmentId(Long appointmentId) throws HmsException {
    return apRecordRepository.findByAppointment_Id(appointmentId)
        .orElseThrow(() -> new HmsException("APPOINTMENT_RECORD_NOT_FOUND"))
        .toDTO();
  }

  @Override
  public ApRecordDTO getApRecordById(Long id) throws HmsException {
    return apRecordRepository.findById(id)
        .orElseThrow(() -> new HmsException("APPOINTMENT_RECORD_NOT_FOUND"))
        .toDTO();
  }

  @Override
  public ApRecordDTO getApRecordDetailsByAppointmentId(Long appointmentId) throws HmsException {
    ApRecordDTO apRecord = apRecordRepository.findByAppointment_Id(appointmentId)
        .orElseThrow(() -> new HmsException("APPOINTMENT_RECORD_NOT_FOUND"))
        .toDTO();
    prescriptionService.getPrescriptionByAppointmentId(appointmentId);
    apRecord.setPrescription(prescriptionService.getPrescriptionByAppointmentId(appointmentId));
    return apRecord;
  }

  @Override
  public List<RecordDetails> getRecordsByPatientId(Long patientId) throws HmsException {
    List<ApRecord> records = apRecordRepository.findByPatientId(patientId);
    List<RecordDetails> recordDetails = records.stream().map(ApRecord::toRecordDetails).toList();
    List<Long> doctorIds = recordDetails.stream().map(RecordDetails::getDoctorId).distinct().toList();
    List<DoctorName> doctors = profileClient.getDoctorById(doctorIds);
    Map<Long, String> doctorMap = doctors.stream()
        .collect(Collectors.toMap(DoctorName::getId, DoctorName::getName));
    recordDetails.forEach(record -> {
      String doctorName = doctorMap.get(record.getDoctorId());
      if (doctorName != null) {
        record.setDoctorName(doctorName);
      } else {
        record.setDoctorName("Unknown Doctor");
      }
    });
    return recordDetails;
  }

  @Override
  public Boolean isRecordExists(Long appointmentId) throws HmsException {
    return apRecordRepository.existsByAppointment_Id(appointmentId);
  }

}
