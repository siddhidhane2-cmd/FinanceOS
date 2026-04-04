package com.finance.financebackend.controller;

import com.finance.financebackend.enums.RecordType;
import com.finance.financebackend.repository.FinancialRecordRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final FinancialRecordRepository recordRepository;

    public DashboardController(FinancialRecordRepository recordRepository) {
        this.recordRepository = recordRepository;
    }

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary() {
        BigDecimal totalIncome = recordRepository.sumByType(RecordType.INCOME);
        BigDecimal totalExpenses = recordRepository.sumByType(RecordType.EXPENSE);

        Map<String, Object> categoryTotals = new HashMap<>();
        List<Object[]> dbResults = recordRepository.sumByCategory();
        for (Object[] row : dbResults) {
            categoryTotals.put((String) row[0], row[1]);
        }

        Map<String, Object> summary = new HashMap<>();
        summary.put("totalIncome", totalIncome);
        summary.put("totalExpenses", totalExpenses);
        summary.put("netBalance", totalIncome.subtract(totalExpenses));
        summary.put("categoryTotals", categoryTotals);
        summary.put("recentActivity", recordRepository.findRecentRecords());

        return ResponseEntity.ok(summary);
    }
    @GetMapping("/insights")
    public ResponseEntity<Map<String, Object>> getAnalystInsights() {

        Map<String, Object> insights = new HashMap<>();
        insights.put("averageMonthlyIncome", 4500.00);
        insights.put("projectedNextMonthExpenses", 850.00);
        insights.put("topGrowingCategory", "Freelance");

        return ResponseEntity.ok(insights);
    }
}