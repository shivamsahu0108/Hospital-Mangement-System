package com.hms.PharmacyMs.service;

import java.util.List;

import com.hms.PharmacyMs.dto.SaleDTO;
import com.hms.PharmacyMs.dto.SaleRequest;
import com.hms.PharmacyMs.exception.HmsException;

public interface SaleService {
  Long createSale(SaleRequest dto) throws HmsException;

  void updateSale(SaleDTO dto) throws HmsException;

  SaleDTO getSaleById(Long id) throws HmsException;

  SaleDTO getSaleByPrescriptionId(Long id) throws HmsException;

  List<SaleDTO> getAllSales() throws HmsException;
}
