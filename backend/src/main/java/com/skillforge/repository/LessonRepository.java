package com.skillforge.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skillforge.entity.Lesson;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
}