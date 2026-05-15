import MeProfileView from "@/features/me-profile/ui/MeProfileView";
import { profile } from "@/features/me-profile/api/mock";

export default function MyProfilePage() {
    return <MeProfileView profile={profile} />;
}