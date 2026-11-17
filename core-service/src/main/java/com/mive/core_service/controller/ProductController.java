package com.mive.core_service.controller;

import com.mive.core_service.dto.response.Product;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProductController {

  @GetMapping("/product")
  public Product getByCode(@RequestParam(defaultValue = "MCID0001") String code) {
    return new Product("absn-sgsg", "Classic Banking", code, "Transaction Account");
  }
}
