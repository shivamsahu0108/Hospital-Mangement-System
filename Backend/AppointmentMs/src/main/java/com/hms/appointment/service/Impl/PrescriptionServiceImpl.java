package com.hms.appointment.service.Impl;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.hms.appointment.clients.ProfileClient;
import com.hms.appointment.dto.DoctorName;
import com.hms.appointment.dto.MedicineDTO;
import com.hms.appointment.dto.PatientName;
import com.hms.appointment.dto.PrescriptionDTO;
import com.hms.appointment.dto.PrescriptionDetails;
import com.hms.appointment.entity.Prescription;
import com.hms.appointment.exception.HmsException;
import com.hms.appointment.repository.PrescriptionRepository;
import com.hms.appointment.service.MedicineService;
import com.hms.appointment.service.PrescriptionService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PrescriptionServiceImpl implements PrescriptionService {
  private final PrescriptionRepository prescriptionRepository;
  private final MedicineService medicineService;
  private final ProfileClient profileClient;

  @Override
  public Long savePrescription(PrescriptionDTO prescriptionDTO) {
    Long prescriptionId = prescriptionRepository.save(prescriptionDTO.toEntity()).getId();
    prescriptionDTO.getMedicines().forEach(medicineDTO -> medicineDTO.setPrescriptionId(prescriptionId));
    medicineService.saveAllMedicines(prescriptionDTO.getMedicines());
    return prescriptionId;
  }

  @Override
  public PrescriptionDTO getPrescriptionByAppointmentId(Long appointmentId) throws HmsException {
    PrescriptionDTO prescriptionDTO = prescriptionRepository.findByAppointment_Id(appointmentId)
        .orElseThrow(() -> new HmsException("PRESCRIPTION_NOT_FOUND")).toDTO();
    prescriptionDTO.setMedicines(medicineService.getAllMedicineByPrescriptionId(prescriptionDTO.getId()));
    return prescriptionDTO;
  }

  @Override
  public PrescriptionDTO getPrescriptionById(Long prescriptionId) throws HmsException {
    PrescriptionDTO prescriptionDTO = prescriptionRepository.findById(prescriptionId)
        .orElseThrow(() -> new HmsException("PRESCRIPTION_NOT_FOUND")).toDTO();
    prescriptionDTO.setMedicines(medicineService.getAllMedicineByPrescriptionId(prescriptionDTO.getId()));
    return prescriptionDTO;
  }

  @Override
  public List<PrescriptionDetails> getPrescriptionsByPatientId(Long patientId) throws HmsException {
    List<Prescription> prescriptions = prescriptionRepository.findAllByPatientId(patientId);

    List<PrescriptionDetails> prescriptionDetails = prescriptions.stream()
        .map(prescription -> prescription.toDetails(null))
        .toList();
    prescriptionDetails.forEach(details -> {
      details.setMedicines(medicineService.getAllMedicineByPrescriptionId(details.getId()));
    });
    List<Long> doctorIds = prescriptionDetails.stream().map(PrescriptionDetails::getDoctorId).distinct().toList();
    List<DoctorName> doctorNames = profileClient.getDoctorById(doctorIds);
    Map<Long, String> doctorMap = doctorNames.stream()
        .collect(Collectors.toMap(DoctorName::getId, DoctorName::getName));
    prescriptionDetails.forEach(details -> {
      String doctorName = doctorMap.get(details.getDoctorId());
      if (doctorName != null) {
        details.setDoctorName(doctorName);
      } else {
        details.setDoctorName("Unknown Doctor");
      }
    });
    return prescriptionDetails;
  }

  @Override
  public List<PrescriptionDetails> getPrescriptions() throws HmsException {
    List<Prescription> prescriptions = (List<Prescription>) prescriptionRepository.findAll();
    List<PrescriptionDetails> prescriptionDetails = prescriptions.stream()
        .map(prescription -> prescription.toDetails(null))
        .toList();
    List<Long> doctorIds = prescriptionDetails.stream()
        .map(PrescriptionDetails::getDoctorId)
        .distinct()
        .toList();
    List<Long> patientIds = prescriptionDetails.stream().map(PrescriptionDetails::getPatientId)
        .distinct().toList();
    List<DoctorName> doctorNames = profileClient.getDoctorById(doctorIds);
    List<PatientName> patientNames = profileClient.getPatientById(patientIds);
    Map<Long, String> doctorMap = doctorNames.stream()
        .collect(Collectors.toMap(DoctorName::getId, DoctorName::getName));
    Map<Long, String> patientMap = patientNames.stream()
        .collect(Collectors.toMap(PatientName::getId, PatientName::getName));
    prescriptionDetails.forEach(details -> {
      String doctorName = doctorMap.get(details.getDoctorId());
      String patientName = patientMap.get(details.getPatientId());
      if (doctorName != null) {
        details.setDoctorName(doctorName);
      } else {
        details.setDoctorName("Unknown Doctor");
      }
      if (patientName != null) {
        details.setPatientName(patientName);
      } else {
        details.setPatientName("Unknown Patient");
      }
    });
    return prescriptionDetails;
  }

  @Override
  public List<MedicineDTO> getMedicineByPatientId(Long patientId) throws HmsException {
    List<Long> prescriptionIds = prescriptionRepository.findAllPreIdsByPatient(patientId);
    return medicineService.getAllMedicineByPrescriptionIds(prescriptionIds);
  }

}