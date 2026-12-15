package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.TrainingPackage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TrainingPackageRepository extends JpaRepository<TrainingPackage, Long> {
    List<TrainingPackage> findByActiveTrueOrderByDisplayOrderAsc();
    List<TrainingPackage> findAllByOrderByDisplayOrderAsc();
}
