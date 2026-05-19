CREATE TABLE interests (
    id   BIGSERIAL PRIMARY KEY,
    name VARCHAR(64) UNIQUE NOT NULL
);

CREATE TABLE profile_interests (
    profile_id  BIGINT NOT NULL REFERENCES profiles(id),
    interest_id BIGINT NOT NULL REFERENCES interests(id),
    PRIMARY KEY (profile_id, interest_id)
);