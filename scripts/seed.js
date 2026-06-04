const BASE_URL = process.env.API_BASE_URL || "http://localhost:8080";

const CITIES = [
  { name: "Tallinn", lat: 59.437, lng: 24.7536 },
  { name: "Tartu", lat: 58.3776, lng: 26.7290 },
  { name: "Narva", lat: 59.3772, lng: 28.1904 },
  { name: "Pärnu", lat: 58.3859, lng: 24.4971 },
];

const FIRST_NAMES_MALE = [
  "Robin", "Nikita", "Oliver", "Maksim", "Rasmus", "Artjom", "Sebastian",
  "Aleksei", "Hugo", "Dmitri", "Mark", "Ivan", "Oskar", "Pavel", "Miron",
  "Andrei", "Aron", "Roman", "David", "Viktor", "Jakob", "Denis", "Martin",
  "Kirill", "Karl", "Igor", "Henri", "Timur", "Markus", "Aleksandr",
];

const FIRST_NAMES_FEMALE = [
  "Sofia", "Anastasia", "Mia", "Natalia", "Eva", "Irina", "Emma", "Olga",
  "Emilia", "Tatjana", "Lenna", "Elena", "Olivia", "Darija", "Nora",
  "Viktoria", "Emily", "Alina", "Amelia", "Polina", "Saara", "Veronika",
  "Marta", "Julija", "Milana", "Anja", "Anneli", "Natalja", "Liisa", "Katarina",
];

const ABOUT_MES = [
  (name) => `Hey I'm ${name}! Always down for a good time. Hit me up!`,
  (name) => `${name} here. Looking for someone to vibe with.`,
  () => `Competitive person looking for equally dedicated matches. Let's go!`,
  () => `Casual and just wants to have fun. No drama please!`,
  (name) => `${name} - love trying new things and meeting new people.`,
  () => `Been around the block. Looking for mature connections.`,
  () => `New to this but learning fast. Patient people appreciated!`,
  () => `Night owl. Usually online after midnight. Love long conversations!`,
  (name) => `${name} - I do everything from hiking to gaming. Let's find our thing!`,
  () => `Somewhere between having it all figured out and absolutely winging it.`,
  () => `I judge people by their Spotify wrapped. Show me yours.`,
  () => `Very normal person with a slightly unhinged sense of humour.`,
  () => `Equal parts adventurous and lazy. Very specific balance.`,
  () => `Chronic overthinker but in a fun way.`,
  () => `My love language is sending memes at 2am. Fair warning.`,
];

const CONVERSATION_HOOKS = [
  "Ask me about my worst travel story",
  "Tell me your most useless fact",
  "Ask me about the last show I binged",
  "Tell me your hottest take",
  "Ask me about my most embarrassing moment",
  "Tell me something nobody knows about you",
  "Ask me what I'd do with a million euros",
  "Tell me your go-to karaoke song",
  "Ask me about my worst date ever",
  "Tell me the last thing that made you laugh",
  "Ask me what I would do differently if I could go back in time",
  "Tell me the weirdest food combination you actually enjoy",
  "Ask me about the best trip I've ever taken",
  "Tell me what you would do on a perfect Saturday",
  "Ask me about the last thing I got obsessed with",
  "Tell me a skill you have that nobody expects",
  "Ask me what fictional world I'd live in",
  "Tell me your most controversial opinion",
  "Ask me about the worst advice I've ever been given",
  "Tell me what you think your superpower would be",
];

const INTERESTS_POOL = [
  ["Gaming", "Coding", "Anime"],
  ["Hiking", "Camping", "Cycling"],
  ["Cooking", "Baking", "Coffee"],
  ["Travel", "Photography", "Languages"],
  ["Music", "Concerts", "Dancing"],
  ["Reading", "Philosophy", "Podcasts"],
  ["Fitness", "Running", "Martial Arts"],
  ["Movies", "Theatre", "Art"],
  ["Football", "Basketball", "Tennis"],
  ["Yoga", "Meditation", "Pilates"],
  ["Swimming", "Skiing", "Climbing"],
  ["Board Games", "Astronomy", "Gardening"],
];

const RELATIONSHIP_TYPES = ["friendship", "dating", "long_term", "casual"];
const SMOKING_OPTIONS = ["yes", "no", "sometimes"];
const DRINKING_OPTIONS = ["yes", "no", "occasionally"];
const ACTIVITY_LEVELS = ["low", "moderate", "high"];
const SLEEP_SCHEDULES = ["early_bird", "night_owl", "flexible"];
const VIBES = ["locked_in", "romantic", "yapper", "nonchalant", "main_character", "nerd"];
const CORTISOL_OPTIONS = ["low", "medium", "high"];
const GENDERS = ["male", "female"];
const LOOKING_FOR = ["male", "female", "both"];

// Pick a random item from array
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Add a random offset to coordinates 
function jitter() {
  return (Math.random() - 0.5) * 0.08;
}

// Generate a random birth date 
function randomBirthDate(minAge, maxAge) {
  const year = new Date().getFullYear() - Math.floor(Math.random() * (maxAge - minAge + 1)) - minAge;
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Generate a random age range preference
function randomAgeRange() {
  const min = Math.floor(Math.random() * 10) + 18;
  const max = min + Math.floor(Math.random() * 20) + 5;
  return { min, max };
}

// Register a new user 
async function register(email, password) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error(`Register failed: ${res.status}`);
}

// Login and return the session cookie (instead of a bearer token)
async function login(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error(`Login failed: ${res.status}`);
  const cookie = res.headers.get("set-cookie");
  if (!cookie) throw new Error("No cookie returned from login");
  return cookie;
}

// Fill in user's profile
async function patchProfile(cookie, body) {
  const res = await fetch(`${BASE_URL}/me/profile`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Cookie": cookie, // Pass session cookie for auth
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Profile patch failed: ${res.status}`);
}

// Fill in user's bio
async function patchBio(cookie, body) {
  const res = await fetch(`${BASE_URL}/me/bio`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Cookie": cookie,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Bio patch failed: ${res.status}`);
}

// Creates (number) of fake users by calling the API for each one
async function seedUsers(count = 100) {
  console.log(`Seeding ${count} users...\n`);
  let success = 0;
  let failed = 0;

  for (let i = 0; i < count; i++) {
    const gender = pick(GENDERS);
    const firstName = gender === "male" ? pick(FIRST_NAMES_MALE) : pick(FIRST_NAMES_FEMALE);
    const email = `seed_${Date.now()}_${i}@matchme.test`; // Unique email using timestamp
    const password = "Password123!";
    const city = CITIES[i % CITIES.length]; // Spread users across cities
    const ageRange = randomAgeRange();

    try {
        // Register the user
        await register(email, password);

        // Login to get session cookie
        const cookie = await login(email, password);

        // Fill in profile 
        await patchProfile(cookie, {
            firstName,
            aboutMe: pick(ABOUT_MES)(firstName),
            location: city.name,
            latitude: city.lat + jitter(),
            longitude: city.lng + jitter(),
            maxRadiusKm: pick([50, 100, 200, 500]),
            birthDate: randomBirthDate(18, 45),
            gender,
        });

        // Fill in bio + matching pref
        await patchBio(cookie, {
            lookingFor: pick(LOOKING_FOR),
            lookingForAgeMin: ageRange.min,
            lookingForAgeMax: ageRange.max,
            relationshipType: pick(RELATIONSHIP_TYPES),
            smoking: pick(SMOKING_OPTIONS),
            drinking: pick(DRINKING_OPTIONS),
            activityLevel: pick(ACTIVITY_LEVELS),
            sleepSchedule: pick(SLEEP_SCHEDULES),
            vibe: pick(VIBES),
            cortisol: pick(CORTISOL_OPTIONS),
            conversationHook: pick(CONVERSATION_HOOKS),
            interests: pick(INTERESTS_POOL),
        });

        success++;
        console.log(`✓ [${i + 1}/${count}] ${firstName} (${gender}) — ${city.name}`);
    } catch (err) {
        failed++;
        console.log(`✗ [${i + 1}/${count}] Failed — ${err.message}`);
    }
  }

  console.log(`\nDone! ${success} created, ${failed} failed.`);
}

seedUsers(100);
