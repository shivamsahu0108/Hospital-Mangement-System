package com.hms.PharmacyMs.service.Impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hms.PharmacyMs.dto.SaleItemDTO;
import com.hms.PharmacyMs.entity.SaleItem;
import com.hms.PharmacyMs.exception.HmsException;
import com.hms.PharmacyMs.repository.SaleItemRepository;
import com.hms.PharmacyMs.service.SaleItemService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SaleItemServiceImpl implements SaleItemService {

  private final SaleItemRepository saleItemRepository;

  @Override
  public Long createSaleItem(SaleItemDTO dto) throws HmsException {
    return saleItemRepository.save(dto.toEntity()).getId();
  }

  @Override
  public void createMultipleSaleItems(Long saleId, Long medicineId, List<SaleItemDTO> dtos) throws HmsException {
    dtos.stream().map((x) -> {
      x.setSaleId(saleId);
      x.setMedicineId(medicineId);
      return x.toEntity();
    }).forEach(saleItemRepository::save);
  }

  @Override
  public void updateSaleItem(SaleItemDTO dto) throws HmsException {
    SaleItem existingSaleItem = saleItemRepository.findById(dto.getId())
        .orElseThrow(() -> new HmsException("SALE_ITEM_NOT_FOUND"));
    existingSaleItem.setQuantity(dto.getQuantity());
    existingSaleItem.setUnitPrice(dto.getUnitPrice());
    saleItemRepository.save(existingSaleItem);
  }

  @Override
  public List<SaleItemDTO> getSaleItemsBySaleId(Long saleId) throws HmsException {
    return saleItemRepository.findBySaleId(saleId).stream().map(SaleItem::toDTO).toList();
  }

  @Override
  public SaleItemDTO getSaleItemById(Long id) throws HmsException {
    return saleItemRepository.findById(id).map(SaleItem::toDTO)
        .orElseThrow(() -> new HmsException("SALE_ITEM_NOT_FOUND"));
  }

  @Override
  public void createSaleItems(Long saleId, List<SaleItemDTO> dtos) throws HmsException {

    dtos.stream().map((x) -> {
      x.setSaleId(saleId);
      return x.toEntity();
    }).forEach(saleItemRepository::save);
  }

}
