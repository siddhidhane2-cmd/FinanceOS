package com.finance.financebackend.controller;

import com.finance.financebackend.dto.RecordRequest;
import com.finance.financebackend.entity.FinancialRecord;
import com.finance.financebackend.enums.RecordType;
import com.finance.financebackend.repository.FinancialRecordRepository;
import com.finance.financebackend.specification.RecordSpecification;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/records")
public class RecordController {

    private final FinancialRecordRepository recordRepository;

    public RecordController(FinancialRecordRepository recordRepository) {
        this.recordRepository = recordRepository;
    }

    @GetMapping
    public ResponseEntity<Page<FinancialRecord>> getRecords(
            @RequestParam(required = false) RecordType type,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE) LocalDate endDate,
            Pageable pageable) {

        Specification<FinancialRecord> spec = RecordSpecification.filterBy(type, category, startDate, endDate);
        return ResponseEntity.ok(recordRepository.findAll(spec, pageable));
    }

    @PostMapping
    public ResponseEntity<FinancialRecord> createRecord(@Valid @RequestBody RecordRequest request) {
        FinancialRecord record = FinancialRecord.builder()
                .amount(request.getAmount())
                .type(request.getType())
                .category(request.getCategory())
                .date(request.getDate())
                .description(request.getDescription())
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(recordRepository.save(record));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRecord(@PathVariable Long id) {
        recordRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}