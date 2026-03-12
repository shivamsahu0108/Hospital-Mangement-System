package com.hms.user.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.hms.user.dto.Roles;
import com.hms.user.dto.UserDto;

import reactor.core.publisher.Mono;

@Service
public class ApiService {
  @Autowired
  private WebClient.Builder webClient;

  public Mono<Integer> addProfile(UserDto userDto) {
    if (userDto.getRole().equals(Roles.DOCTOR)) {
      return webClient.build().post().uri("http://localhost:9100/profile/doctor/add")
          .bodyValue(userDto)
          .retrieve()
          .bodyToMono(Integer.class);

    } else if (userDto.getRole().equals(Roles.PATIENT)) {
      return webClient.build().post().uri("http://localhost:9100/profile/patient/add")
          .bodyValue(userDto)
          .retrieve()
          .bodyToMono(Integer.class);

    }
    return null;
  }
}
