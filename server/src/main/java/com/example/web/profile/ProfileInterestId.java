package com.example.web.profile;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Embeddable
@NoArgsConstructor
@AllArgsConstructor
public class ProfileInterestId implements Serializable {

    private Long profileId;
    private Long interestId;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ProfileInterestId other)) return false;
        return Objects.equals(profileId, other.profileId) &&
               Objects.equals(interestId, other.interestId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(profileId, interestId);
    }
}
