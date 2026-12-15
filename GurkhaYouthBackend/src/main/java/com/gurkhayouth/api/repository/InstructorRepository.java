package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.Instructor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InstructorRepository extends JpaRepository<Instructor, Long> {
    List<Instructor> findByActiveTrueOrderByDisplayOrderAsc();
    List<Instructor> findAllByOrderByDisplayOrderAsc();
}
