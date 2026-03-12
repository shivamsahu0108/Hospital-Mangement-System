package com.hms.appointment.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.hms.appointment.dto.DoctorDTO;
import com.hms.appointment.dto.PatientDTO;

import reactor.core.publisher.Mono;

@Service
public class ApiService {
  @Autowired
  private WebClient.Builder webClient;

  public Mono<Boolean> doctorExists(Long Id) {
    return webClient.build().get()
        .uri("http://localhost:9100/profile/doctor/exists/{id}", Id)
        .retrieve()
        .bodyToMono(Boolean.class);
  }

  public Mono<Boolean> patientExists(Long Id) {
    return webClient.build().get()
        .uri("http://localhost:9100/profile/patient/exists/{id}", Id)
        .retrieve()
        .bodyToMono(Boolean.class);
  }

  public Mono<DoctorDTO> getDoctorById(Long Id) {
    return webClient.build().get()
        .uri("http://localhost:9100/profile/doctor/get/{id}", Id)
        .retrieve()
        .bodyToMono(DoctorDTO.class);
  }

  public Mono<PatientDTO> getPatientById(Long Id) {
    return webClient.build().get()
        .uri("http://localhost:9100/profile/patient/get/{id}", Id)
        .retrieve()
        .bodyToMono(PatientDTO.class);
  }
  
}
