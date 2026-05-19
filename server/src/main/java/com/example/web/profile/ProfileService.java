package com.example.web.profile;

import com.example.web.profile.dto.BioResponse;
import com.example.web.profile.dto.MeProfileResponse;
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
                        targetUserId, p.getFirstName(), p.getPictureUrl(), p.isProfileCompleted()))
                .orElseGet(() -> new UserSummaryResponse(targetUserId, null, null, false));
    }

    @Transactional(readOnly = true)
    public PublicProfileResponse getPublicProfile(Long viewerUserId, Long targetUserId) {
        requireExistingUser(targetUserId);
        if (!profileVisibilityService.canView(viewerUserId, targetUserId))
            throw new UserNotFoundException("User not found");
        return profileRepository
                .findByUserId(targetUserId)
                .map(p -> new PublicProfileResponse(
                        targetUserId, p.getLocation(), p.getAboutMe(), p.getGender(), p.isProfileCompleted()))
                .orElseGet(() -> new PublicProfileResponse(targetUserId, null, null, null, false));
    }

    @Transactional(readOnly = true)
    public BioResponse getBio(Long viewerUserId, Long targetUserId) {
        requireExistingUser(targetUserId);
        if (!profileVisibilityService.canView(viewerUserId, targetUserId))
            throw new UserNotFoundException("User not found");
        return profileRepository
                .findByUserId(targetUserId)
                .map(p -> toBio(p, getInterestIds(p.getId())))
                .orElseGet(() -> BioResponse.empty(targetUserId));
    }

    @Transactional
    public MeProfileResponse patchMeProfile(Long userId, PatchMeProfileRequest body) {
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
        return toMeProfile(profileRepository.save(profile));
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
        
        if (body.interestIds() != null) {
            profileInterestRepository.deleteAllByProfileId(profile.getId());
            List<Interest> interests = interestRepository.findAllByIdIn(body.interestIds());
            interests.forEach(interest ->
                    profileInterestRepository.save(new ProfileInterest(profile, interest)));
        }

        recalculateCompletion(profile);
        Profile saved = profileRepository.save(profile);
        return toBio(saved, getInterestIds(saved.getId()));
    }

    // Get interest Ids for a profile
    private List<Long> getInterestIds(Long profileId) {
        return profileInterestRepository.findAllByProfileId(profileId)
                .stream()
                .map(pi -> pi.getInterest().getId())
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

    private MeProfileResponse toMeProfile(Profile p) {
        return new MeProfileResponse(
                p.getFirstName(),
                p.getAboutMe(),
                p.getPictureUrl(),
                p.getLocation(),
                p.getLatitude(),
                p.getLongitude(),
                p.getMaxRadiusKm(),
                p.getBirthDate(),
                p.getGender(),
                p.isProfileCompleted());
    }

    private BioResponse toBio(Profile p, List<Long> interestIds) {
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
                interestIds,
                p.isProfileCompleted());
    }
}
