package com.example.web.profile;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum Gender {
    MALE("male"),
    FEMALE("female"),
    NON_BINARY("non_binary"),
    OTHER("other"),
    PREFER_NOT_TO_SAY("prefer_not_to_say");

    private final String value;

    Gender(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static Gender fromValue(String raw) {
        if (raw == null || raw.isBlank())
            return null;
        String s = raw.trim();
        for (Gender g : values()) {
            if (g.value.equals(s))
                return g;
        }
        throw new IllegalArgumentException("Unsupported gender: " + raw);
    }
}
