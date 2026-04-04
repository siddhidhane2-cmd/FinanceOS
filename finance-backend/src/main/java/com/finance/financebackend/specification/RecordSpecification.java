package com.finance.financebackend.specification;

import com.finance.financebackend.entity.FinancialRecord;
import com.finance.financebackend.enums.RecordType;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class RecordSpecification {
    public static Specification<FinancialRecord> filterBy(RecordType type, String category, LocalDate startDate, LocalDate endDate) {
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (type != null) predicates.add(criteriaBuilder.equal(root.get("type"), type));
            if (category != null && !category.trim().isEmpty()) predicates.add(criteriaBuilder.equal(root.get("category"), category));
            if (startDate != null) predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("date"), startDate));
            if (endDate != null) predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("date"), endDate));
            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}