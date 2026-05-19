package com.example.web.profile;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfileInterestRepository extends JpaRepository<ProfileInterest, ProfileInterestId> {
    List<ProfileInterest> findAllByProfileId(Long profileId);
    void deleteAllByProfileId(Long profileId);
}
