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

import com.hms.PharmacyMs.dto.MedicineInventoryDTO;
import com.hms.PharmacyMs.exception.HmsException;
import com.hms.PharmacyMs.service.MedicineInventoryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/pharmacy/inventory")
@RequiredArgsConstructor
public class MedicineInventoryAPI {
  private final MedicineInventoryService medicineInventoryService;

  @PostMapping("/add")
  public ResponseEntity<MedicineInventoryDTO> addMedicine(@RequestBody MedicineInventoryDTO medicine)
      throws HmsException {
    return new ResponseEntity<>(medicineInventoryService.addMedicine(medicine), HttpStatus.CREATED);
  }

  @PutMapping("/update")
  public ResponseEntity<MedicineInventoryDTO> updateMedicine(@RequestBody MedicineInventoryDTO medicine)
      throws HmsException {
    return new ResponseEntity<>(medicineInventoryService.updateMedicine(medicine), HttpStatus.OK);
  }

  @GetMapping("/get/{id}")
  public ResponseEntity<MedicineInventoryDTO> getMedicine(@PathVariable Long id) throws HmsException {
    return new ResponseEntity<>(medicineInventoryService.getMedicineById(id), HttpStatus.OK);
  }

  @GetMapping("/getAll")
  public ResponseEntity<List<MedicineInventoryDTO>> getAllMedicines() throws HmsException {
    return new ResponseEntity<>(medicineInventoryService.getAllMedicines(), HttpStatus.OK);
  }
}
