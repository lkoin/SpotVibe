package com.spotvibe.api.repository;

import com.spotvibe.api.model.Spot;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpotRepository extends JpaRepository<Spot, Long> {

    List<Spot> findByCityIgnoreCaseOrderByNameAsc(String city);

    List<Spot> findByCategoryIgnoreCaseOrderByNameAsc(String category);

    List<Spot> findByCityIgnoreCaseAndCategoryIgnoreCaseOrderByNameAsc(String city, String category);
}
