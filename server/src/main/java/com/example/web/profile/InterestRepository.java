package com.example.web.profile;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterestRepository extends JpaRepository<Interest, Long> {
    List<Interest> findAllByIdIn(List<Long> ids);
    Optional<Interest> findByName(String name);
}
