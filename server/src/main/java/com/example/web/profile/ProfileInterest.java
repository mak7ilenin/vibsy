package com.example.web.profile;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "profile_interests")
public class ProfileInterest {

    @EmbeddedId
    private ProfileInterestId id = new ProfileInterestId();

    @ManyToOne(optional = false)
    @MapsId("profileId")
    @JoinColumn(name = "profile_id")
    private Profile profile;

    @ManyToOne(optional = false)
    @MapsId("interestId")
    @JoinColumn(name = "interest_id")
    private Interest interest;

    public ProfileInterest(Profile profile, Interest interest) {
        this.profile = profile;
        this.interest = interest;
        this.id = new ProfileInterestId(profile.getId(), interest.getId());
    }
}
