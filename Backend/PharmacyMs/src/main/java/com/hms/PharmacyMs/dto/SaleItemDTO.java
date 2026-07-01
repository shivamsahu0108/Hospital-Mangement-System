package com.hms.PharmacyMs.dto;

import com.hms.PharmacyMs.entity.Medicine;
import com.hms.PharmacyMs.entity.Sale;
import com.hms.PharmacyMs.entity.SaleItem;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SaleItemDTO {
  private Long id;
  private Long saleId;
  private Long medicineId;
  private String batchNo;
  private Integer quantity;
  private Double unitPrice;

  public SaleItem toEntity() {
    return new SaleItem(id, new Sale(saleId), new Medicine(medicineId), batchNo, quantity, unitPrice);
  }
}
