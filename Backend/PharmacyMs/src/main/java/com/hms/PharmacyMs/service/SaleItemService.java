package com.hms.PharmacyMs.service;

import java.util.List;

import com.hms.PharmacyMs.dto.SaleItemDTO;
import com.hms.PharmacyMs.exception.HmsException;

public interface SaleItemService {
  Long createSaleItem(SaleItemDTO dto) throws HmsException;

  void createSaleItems(Long saleId, List<SaleItemDTO> dtos) throws HmsException;

  void createMultipleSaleItems(Long saleId, Long medicineId, List<SaleItemDTO> dtos) throws HmsException;

  void updateSaleItem(SaleItemDTO dto) throws HmsException;

  List<SaleItemDTO> getSaleItemsBySaleId(Long saleId) throws HmsException;

  SaleItemDTO getSaleItemById(Long id) throws HmsException;
}
