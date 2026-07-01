package com.hms.PharmacyMs.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hms.PharmacyMs.dto.MedicineDTO;
import com.hms.PharmacyMs.dto.ResponseDTO;
import com.hms.PharmacyMs.exception.HmsException;
import com.hms.PharmacyMs.service.MedicineService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/pharmacy/medicines")
@RequiredArgsConstructor
public class MedicineAPI {
  private final MedicineService medicineService;

  @PostMapping("/add")
  public ResponseEntity<Long> addMedicine(@RequestBody MedicineDTO medicineDTO) throws HmsException {
    return new ResponseEntity<>(medicineService.addMedicine(medicineDTO), HttpStatus.CREATED);
  }

  @GetMapping("/get/{medicineId}")
  public ResponseEntity<MedicineDTO> getMedicine(@PathVariable Long medicineId) throws HmsException {
    return new ResponseEntity<>(medicineService.getMedicineById(medicineId), HttpStatus.OK);
  }

  @PutMapping("/update")
  public ResponseEntity<ResponseDTO> updateMedicine(@RequestBody MedicineDTO medicineDTO) throws HmsException {
    medicineService.updateMedicine(medicineDTO);
    return new ResponseEntity<>(new ResponseDTO("Medicine updated successfully"), HttpStatus.OK);
  }

  @GetMapping("/getAll")
  public ResponseEntity<List<MedicineDTO>> getAllMedicines() throws HmsException {
    return new ResponseEntity<>(medicineService.getAllMedicines(), HttpStatus.OK);
  }
}
