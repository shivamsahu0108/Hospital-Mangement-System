package com.hms.user.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.hms.user.config.FeignClientInterceptor;
import com.hms.user.dto.UserDto;

@FeignClient(name = "ProfileMs", url = "${profileMs.url}", configuration = FeignClientInterceptor.class)
public interface ProfileClient {

  @PostMapping("/profile/doctor/add")
  Long addDoctor(@RequestBody UserDto userDto);

  @PostMapping("/profile/patient/add")
  Long addPatient(@RequestBody UserDto userDto);

  @GetMapping("/profile/doctor/getProfileId/{id}")
  Long getDoctor(@PathVariable Long id);

  @GetMapping("/profile/patient/getProfileId/{id}")
  Long getPatient(@PathVariable Long id);
}
