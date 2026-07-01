package com.hms.Profile.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.hms.Profile.dto.DoctorDTO;
import com.hms.Profile.dto.DoctorDropdown;
import com.hms.Profile.exception.HmsException;
import com.hms.Profile.service.DoctorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/profile/doctor")
@Validated

@RequiredArgsConstructor
public class DoctorAPI {

  private final DoctorService doctorService;

  @PostMapping("/add")
  public ResponseEntity<Long> addDoctor(@RequestBody DoctorDTO doctorDTO) throws HmsException {
    return new ResponseEntity<>(doctorService.addDoctor(doctorDTO), HttpStatus.CREATED);
  }

  @GetMapping("/get/{id}")
  public ResponseEntity<DoctorDTO> getDoctorById(@PathVariable Long id) throws HmsException {
    System.out.println("Received request to get doctor with id: " + id);
    return new ResponseEntity<>(doctorService.getDoctorById(id), HttpStatus.OK);

  }
    @GetMapping("/getProfileId/{id}")
  public ResponseEntity<Long> getProfileIdByUserId(@PathVariable Long id) throws HmsException {
    return new ResponseEntity<>(doctorService.getDoctorById(id).getProfilePictureId(), HttpStatus.OK);
  }

  @PutMapping("/update")
  public ResponseEntity<DoctorDTO> updateDoctor(@RequestBody DoctorDTO doctorDTO) throws HmsException {
    return new ResponseEntity<>(doctorService.updateDoctor(doctorDTO), HttpStatus.OK);
  }

  @GetMapping("/exists/{id}")
  public ResponseEntity<Boolean> doctorExists(@PathVariable Long id) throws HmsException {
    return new ResponseEntity<>(doctorService.doctorExists(id), HttpStatus.OK);
  }

  @GetMapping("/dropdown")
  public ResponseEntity<List<DoctorDropdown>> getDoctorsDropdowns() throws HmsException {
    return new ResponseEntity<>(doctorService.getAllDoctorsForDropdown(), HttpStatus.OK);
  }

  @GetMapping("/getAll")
  public ResponseEntity<List<DoctorDTO>> getAllPatients() throws HmsException {
    return new ResponseEntity<>(doctorService.getAllDoctors(), HttpStatus.OK);
  }

  @GetMapping("/getDoctorById")
  public ResponseEntity<List<DoctorDropdown>> getDoctorById(@RequestParam List<Long> ids) throws HmsException {
    return new ResponseEntity<>(doctorService.getDoctorById(ids), HttpStatus.OK);
  }

}
