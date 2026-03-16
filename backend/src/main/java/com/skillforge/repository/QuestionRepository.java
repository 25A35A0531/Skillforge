package com.skillforge.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skillforge.entity.Question;

public interface QuestionRepository extends JpaRepository<Question, Long> {
}