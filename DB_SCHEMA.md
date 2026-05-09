// match-me database schema (DBML). Human-readable index: README.md

Table users {
id integer [pk, increment]
email varchar [unique, not null]
password_hash varchar [not null]
created_at timestamp [not null, default: `now()`]
}

Table profiles {
id integer [pk, increment]
user_id integer [unique, not null, ref: - users.id]
first_name varchar [not null]
about_me text
picture_url varchar
location varchar [not null]
latitude float [not null]
longitude float [not null]
max_radius_km integer [not null]
birth_date date [not null]
gender varchar [note: 'male/female/non_binary/other/prefer_not_to_say']
online boolean [not null, default: false]
looking_for varchar [not null, note: 'male/female/both']
looking_for_age_min integer [not null]
looking_for_age_max integer [not null]
relationship_type varchar [not null, note: 'friendship/dating/long_term/casual']
smoking varchar [not null, note: 'yes/no/sometimes']
drinking varchar [not null, note: 'yes/no/occasionally']
activity_level varchar [not null, note: 'low/moderate/high']
sleep_schedule varchar [not null, note: 'early_bird/night_owl/flexible']
vibe varchar [not null, note: 'locked_in/romantic/yapper/nonchalant/main_character/nerd — display / light categorization']
cortisol varchar [note: 'low/high/medium']
conversation_hook text [note: 'Icebreaker line shown on profile']
created_at timestamp [not null, default: `now()`]
updated_at timestamp [not null, default: `now()`]
}

Table questions {
id integer [pk, increment]
vibe varchar [not null, note: 'locked_in/romantic/yapper/nonchalant/main_character/nerd']
question varchar [not null]

indexes {
(vibe, question) [unique]
}
}

Table profile_questions {
id integer [pk, increment]
profile_id integer [not null, ref: > profiles.id]
question_id integer [not null, ref: > questions.id]
answer text [not null]

indexes {
(profile_id, question_id) [unique]
}
}

Table interests {
id integer [pk, increment]
name varchar [unique, not null]
}

Table profile_interests {
profile_id integer [not null, ref: > profiles.id]
interest_id integer [not null, ref: > interests.id]

indexes {
(profile_id, interest_id) [unique]
}
}

Table connections {
id integer [pk, increment]
requester_id integer [not null, ref: > users.id]
receiver_id integer [not null, ref: > users.id]
status varchar [not null, note: 'pending/accepted/rejected']
created_at timestamp [not null, default: `now()`]
updated_at timestamp [not null, default: `now()`]

indexes {
requester_id
receiver_id
(requester_id, receiver_id) [unique]
}
}

Table dismissals {
id integer [pk, increment]
user_id integer [not null, ref: > users.id]
dismissed_id integer [not null, ref: > users.id]
created_at timestamp [not null, default: `now()`]

indexes {
(user_id, dismissed_id) [unique]
}
}

Table chats {
id integer [pk, increment]
user1_id integer [not null, ref: > users.id, note: 'always smaller user id']
user2_id integer [not null, ref: > users.id, note: 'always larger user id']
created_at timestamp [not null, default: `now()`]
updated_at timestamp [not null, default: `now()`]

indexes {
user1_id
user2_id
(user1_id, user2_id) [unique]
}
}

Table messages {
id integer [pk, increment]
chat_id integer [not null, ref: > chats.id]
sender_id integer [not null, ref: > users.id]
content text [not null]
is_read boolean [not null, default: false]
created_at timestamp [not null, default: `now()`]

indexes {
chat_id
sender_id
}
}
