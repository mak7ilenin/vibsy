import type { ProfilePreviewData } from "../model/types";

type ProfilePreviewAboutProps = {
    profile: ProfilePreviewData;
};

export default function ProfilePreviewAbout({ profile }: ProfilePreviewAboutProps) {
    return (
        <section className="mt-4">
            <h3 className="mb-1! text-base font-semibold">
                About me
            </h3>

            <p className="mt-1.5 text-sm leading-5 text-muted-foreground">
                {profile.aboutMe}
            </p>
        </section>
    );
}