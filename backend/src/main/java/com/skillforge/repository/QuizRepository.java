package com.skillforge.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skillforge.entity.Quiz;
import java.util.List;

public interface QuizRepository extends JpaRepository<Quiz, Long> {

    List<Quiz> findByCourseId(Long courseId);

    
}
