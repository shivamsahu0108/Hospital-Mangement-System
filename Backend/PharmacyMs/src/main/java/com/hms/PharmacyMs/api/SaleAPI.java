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

import com.hms.PharmacyMs.dto.ResponseDTO;
import com.hms.PharmacyMs.dto.SaleDTO;
import com.hms.PharmacyMs.dto.SaleItemDTO;
import com.hms.PharmacyMs.dto.SaleRequest;
import com.hms.PharmacyMs.exception.HmsException;
import com.hms.PharmacyMs.service.SaleItemService;
import com.hms.PharmacyMs.service.SaleService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/pharmacy/sales")
@RequiredArgsConstructor
public class SaleAPI {
  private final SaleService saleService;
  private final SaleItemService saleItemService;

  @PostMapping("/create")
  public ResponseEntity<Long> createSale(@RequestBody SaleRequest saleDTO) throws HmsException {
    return new ResponseEntity<>(saleService.createSale(saleDTO), HttpStatus.CREATED);
  }

  @PutMapping("/update")
  public ResponseEntity<ResponseDTO> updateSale(@RequestBody SaleDTO saleDTO) throws HmsException {
    saleService.updateSale(saleDTO);
    return new ResponseEntity<>(new ResponseDTO("Sale updated successfully"), HttpStatus.OK);
  }

  @GetMapping("/getSaleItems/{saleId}")
  public ResponseEntity<List<SaleItemDTO>> getSaleItems(@PathVariable Long saleId) throws HmsException {
    List<SaleItemDTO> saleItems = saleItemService.getSaleItemsBySaleId(saleId);
    return new ResponseEntity<>(saleItems, HttpStatus.OK);
  }

  @GetMapping("/get/{id}")
  public ResponseEntity<SaleDTO> getSaleById(@PathVariable Long id) throws HmsException {
    SaleDTO sale = saleService.getSaleById(id);
    return new ResponseEntity<>(sale, HttpStatus.OK);
  }

  @GetMapping("/getAll")
  public ResponseEntity<List<SaleDTO>> getAllSales() throws HmsException {
    List<SaleDTO> sales = saleService.getAllSales();
    return new ResponseEntity<>(sales, HttpStatus.OK);
  }

}
