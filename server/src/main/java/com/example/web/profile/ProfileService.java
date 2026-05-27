package com.example.web.profile;

import com.example.web.profile.dto.BioResponse;
import com.example.web.profile.dto.PatchMeBioRequest;
import com.example.web.profile.dto.PatchMeProfileRequest;
import com.example.web.profile.dto.PublicProfileResponse;
import com.example.web.user.User;
import com.example.web.user.UserNotFoundException;
import com.example.web.user.UserRepository;
import com.example.web.user.UserSummaryResponse;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final ProfileVisibilityService profileVisibilityService;
    private final InterestRepository interestRepository;
    private final ProfileInterestRepository profileInterestRepository;

    public ProfileService(
            UserRepository userRepository,
            ProfileRepository profileRepository,
            ProfileVisibilityService profileVisibilityService,
            InterestRepository interestRepository,
            ProfileInterestRepository profileInterestRepository) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.profileVisibilityService = profileVisibilityService;
        this.interestRepository = interestRepository;
        this.profileInterestRepository = profileInterestRepository;
    }

    @Transactional(readOnly = true)
    public UserSummaryResponse getUserSummary(Long viewerUserId, Long targetUserId) {
        requireExistingUser(targetUserId);
        if (!profileVisibilityService.canView(viewerUserId, targetUserId))
            throw new UserNotFoundException("User not found");
        return profileRepository
                .findByUserId(targetUserId)
                .map(p -> new UserSummaryResponse(
                        targetUserId,
                        p.getFirstName(),
                        p.getPictureUrl(),
                        p.getLocation(),
                        p.getAboutMe(),
                        p.getGender(),
                        p.isOnline(),
                        p.isProfileCompleted()))
                .orElseGet(() -> new UserSummaryResponse(targetUserId, null, null, null, null, null, false, false));
    }

    @Transactional(readOnly = true)
    public PublicProfileResponse getPublicProfile(Long viewerUserId, Long targetUserId) {
        requireExistingUser(targetUserId);
        if (!profileVisibilityService.canView(viewerUserId, targetUserId))
            throw new UserNotFoundException("User not found");
        return profileRepository
                .findByUserId(targetUserId)
                .map(p -> toProfile(targetUserId, p))
                .orElseGet(() -> PublicProfileResponse.empty(targetUserId));
    }

    @Transactional(readOnly = true)
    public BioResponse getBio(Long viewerUserId, Long targetUserId) {
        requireExistingUser(targetUserId);
        if (!profileVisibilityService.canView(viewerUserId, targetUserId))
            throw new UserNotFoundException("User not found");
        return profileRepository
                .findByUserId(targetUserId)
                .map(p -> toBio(p, getInterestNames(p.getId())))
                .orElseGet(() -> BioResponse.empty(targetUserId));
    }

    @Transactional
    public PublicProfileResponse patchPictureUrl(Long userId, String pictureUrl) {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
        Profile profile = profileRepository.findByUserId(userId).orElseGet(() -> profileRepository.save(new Profile(user)));
        profile.setPictureUrl(pictureUrl);
        recalculateCompletion(profile);
        return toProfile(userId, profileRepository.save(profile));
    }

    @Transactional
    public PublicProfileResponse patchMeProfile(Long userId, PatchMeProfileRequest body) {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
        Profile profile = profileRepository.findByUserId(userId).orElseGet(() -> profileRepository.save(new Profile(user)));
        if (body.firstName() != null)
            profile.setFirstName(trimToNull(body.firstName()));
        if (body.aboutMe() != null)
            profile.setAboutMe(trimToNull(body.aboutMe()));
        if (body.pictureUrl() != null)
            profile.setPictureUrl(trimToNull(body.pictureUrl()));
        if (body.location() != null)
            profile.setLocation(trimToNull(body.location()));
        if (body.latitude() != null)
            profile.setLatitude(body.latitude());
        if (body.longitude() != null)
            profile.setLongitude(body.longitude());
        if (body.maxRadiusKm() != null)
            profile.setMaxRadiusKm(body.maxRadiusKm());
        if (body.birthDate() != null)
            profile.setBirthDate(body.birthDate());
        if (body.gender() != null)
            profile.setGender(body.gender());
        recalculateCompletion(profile);
        Profile saved = profileRepository.save(profile);
        return toProfile(userId, saved);
    }

    @Transactional
    public BioResponse patchMeBio(Long userId, PatchMeBioRequest body) {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
        Profile profile = profileRepository.findByUserId(userId).orElseGet(() -> profileRepository.save(new Profile(user)));
        if (body.lookingFor() != null)
            profile.setLookingFor(trimToNull(body.lookingFor()));
        if (body.lookingForAgeMin() != null)
            profile.setLookingForAgeMin(body.lookingForAgeMin());
        if (body.lookingForAgeMax() != null)
            profile.setLookingForAgeMax(body.lookingForAgeMax());
        if (body.relationshipType() != null)
            profile.setRelationshipType(trimToNull(body.relationshipType()));
        if (body.smoking() != null)
            profile.setSmoking(trimToNull(body.smoking()));
        if (body.drinking() != null)
            profile.setDrinking(trimToNull(body.drinking()));
        if (body.activityLevel() != null)
            profile.setActivityLevel(trimToNull(body.activityLevel()));
        if (body.sleepSchedule() != null)
            profile.setSleepSchedule(trimToNull(body.sleepSchedule()));
        if (body.vibe() != null)
            profile.setVibe(trimToNull(body.vibe()));
        if (body.cortisol() != null)
            profile.setCortisol(trimToNull(body.cortisol()));
        if (body.conversationHook() != null)
            profile.setConversationHook(trimToNull(body.conversationHook()));

        if (body.interests() != null) {
            profileInterestRepository.deleteAllByProfileId(profile.getId());
            body.interests().forEach(name ->
                interestRepository.findByName(name).ifPresent(interest ->
                profileInterestRepository.save(new ProfileInterest(profile, interest))));
        }

        recalculateCompletion(profile);
        Profile saved = profileRepository.save(profile);
        return toBio(saved, getInterestNames(saved.getId()));
    }

    private List<String> getInterestNames(Long profileId) {
        return profileInterestRepository.findAllByProfileId(profileId)
                .stream()
                .map(pi -> pi.getInterest().getName())
                .toList();
    }

    private void requireExistingUser(Long userId) {
        if (!userRepository.existsById(userId))
            throw new UserNotFoundException("User not found");
    }

    private static String trimToNull(String value) {
        if (value == null)
            return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private void recalculateCompletion(Profile p) {
        boolean done = nonBlank(p.getFirstName())
                && nonBlank(p.getAboutMe())
                && nonBlank(p.getLocation())
                && p.getLatitude() != null
                && p.getLongitude() != null
                && p.getMaxRadiusKm() != null
                && p.getMaxRadiusKm() > 0
                && p.getBirthDate() != null
                && p.getGender() != null
                && nonBlank(p.getLookingFor())
                && p.getLookingForAgeMin() != null
                && p.getLookingForAgeMax() != null
                && p.getLookingForAgeMin() <= p.getLookingForAgeMax()
                && nonBlank(p.getRelationshipType())
                && nonBlank(p.getSmoking())
                && nonBlank(p.getDrinking())
                && nonBlank(p.getActivityLevel())
                && nonBlank(p.getSleepSchedule())
                && nonBlank(p.getVibe());
        p.setProfileCompleted(done);
    }

    private static boolean nonBlank(String s) {
        return s != null && !s.isBlank();
    }

    private PublicProfileResponse toProfile(Long userId, Profile p) {
        return new PublicProfileResponse(
                userId,
                p.getFirstName(),
                p.getAboutMe(),
                p.getPictureUrl(),
                p.getLocation(),
                p.getLatitude(),
                p.getLongitude(),
                p.getMaxRadiusKm(),
                p.getBirthDate(),
                p.getGender(),
                p.isOnline(),
                p.isProfileCompleted());
    }

    private BioResponse toBio(Profile p, List<String> interests) {
        return new BioResponse(
                p.getUser().getId(),
                p.getLookingFor(),
                p.getLookingForAgeMin(),
                p.getLookingForAgeMax(),
                p.getRelationshipType(),
                p.getSmoking(),
                p.getDrinking(),
                p.getActivityLevel(),
                p.getSleepSchedule(),
                p.getVibe(),
                p.getCortisol(),
                p.getConversationHook(),
                interests,
                p.isProfileCompleted());
    }
}
