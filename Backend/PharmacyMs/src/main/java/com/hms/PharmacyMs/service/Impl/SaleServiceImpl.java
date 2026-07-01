package com.hms.PharmacyMs.service.Impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.hms.PharmacyMs.dto.SaleDTO;
import com.hms.PharmacyMs.dto.SaleItemDTO;
import com.hms.PharmacyMs.dto.SaleRequest;
import com.hms.PharmacyMs.entity.Sale;
import com.hms.PharmacyMs.exception.HmsException;
import com.hms.PharmacyMs.repository.SaleRepository;
import com.hms.PharmacyMs.service.MedicineInventoryService;
import com.hms.PharmacyMs.service.SaleItemService;
import com.hms.PharmacyMs.service.SaleService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SaleServiceImpl implements SaleService {

  private final MedicineInventoryService medicineInventoryService;
  private final SaleRepository saleRepository;
  private final SaleItemService saleItemService;

  @Override
  @Transactional
  public Long createSale(SaleRequest dto) throws HmsException {
    if (saleRepository.existsByPrescriptionId(dto.getPrescriptionId()))
      throw new HmsException("SALE_ALREADY_EXISTS");
    for (SaleItemDTO saleItem : dto.getSaleItems()) {
      saleItem.setBatchNo(medicineInventoryService.sellStock(saleItem.getMedicineId(), saleItem.getQuantity()));
    }
    Sale sale = new Sale(null, dto.getPrescriptionId(), dto.getBuyerName(), dto.getBuyerContact(), LocalDateTime.now(),
        dto.getTotalAmount());
    sale = saleRepository.save(sale);
    saleItemService.createSaleItems(sale.getId(), dto.getSaleItems());
    return sale.getId();
  }

  @Override
  public void updateSale(SaleDTO dto) throws HmsException {
    System.out.println(dto);
    Sale sale = saleRepository.findById(dto.getId())
        .orElseThrow(() -> new HmsException("SALE_NOT_FOUND"));
    sale.setSaleDate(LocalDateTime.now());
    sale.setTotalAmount(dto.getTotalAmount());
    sale.setBuyerName(dto.getBuyerName());
    sale.setBuyerContact(dto.getBuyerContact());
    saleRepository.save(sale);
  }

  @Override
  public SaleDTO getSaleById(Long id) throws HmsException {
    return saleRepository.findById(id).orElseThrow(() -> new HmsException("SALE_NOT_FOUND")).toDTO();
  }

  @Override
  public SaleDTO getSaleByPrescriptionId(Long id) throws HmsException {
    return saleRepository.findByPrescriptionId(id)
        .orElseThrow(() -> new HmsException("SALE_NOT_FOUND")).toDTO();
  }

  @Override
  public List<SaleDTO> getAllSales() throws HmsException {
    return ((List<Sale>) saleRepository.findAll()).stream().map(Sale::toDTO).toList();
  }

}
