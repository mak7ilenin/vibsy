import { useState } from "react";
import { Controller, type ControllerRenderProps } from "react-hook-form";
import { MapPin } from "lucide-react";

import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/shared/ui/combobox";

import { Field, FieldLabel, FieldError } from "@/shared/ui/field";
import { ButtonGroup } from "@/shared/ui/button-group";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";

import getLocation, { estonianCities } from "@/features/profile-onboarding/api/location";
import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";
import type { OnboardingFormValues } from "@/features/profile-onboarding/model/schemas";

type LocationControllerProps = {
    field: ControllerRenderProps<OnboardingFormValues, 'location'>;
}
type LocationValue = OnboardingFormValues["location"];

export default function LocationSearchField({ form }: OnboardingStepProps) {
    const [locationText, setLocationText] = useState(
        form.getValues("location")?.name ?? ""
    );
    const [loading, setLoading] = useState(false);

    async function getLocationData({ field }: LocationControllerProps) {
        setLoading(true);
        form.clearErrors("location");

        try {
            const location = await getLocation();

            field.onChange(location);
            setLocationText(location.name);
        } catch (error) {
            console.error("Failed to get current location:", error);

            form.setError("location", {
                type: "manual",
                message: "Could not get your location. Search for your city instead.",
            });
        } finally {
            setLoading(false);
        }
    }

    function onChange(cityName: string | null) {
        if (!cityName) {
            form.setValue("location", null as LocationValue, {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            });
            setLocationText("");
            return;
        }

        const city = estonianCities.find((c) => c.name === cityName);

        if (!city) return;

        form.setValue("location", city, {
            shouldValidate: true,
            shouldDirty: true,
            shouldTouch: true,
        });
        form.clearErrors("location");

        setLocationText(city.name);
    }

    return (
        <Controller
            name="location"
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Location</FieldLabel>

                    <Combobox
                        items={estonianCities}
                        value={field.value?.name ?? ''}
                        onValueChange={(cityName) => onChange(cityName)}
                    >
                        <ButtonGroup>
                            <ComboboxInput
                                className="h-10 w-full"
                                placeholder="Search your city"
                                aria-invalid={fieldState.invalid}
                                value={locationText}
                                onChange={(e) => setLocationText(e.target.value)}
                                disabled={loading}
                            />

                            <Button
                                type="button"
                                size='md'
                                variant='outline'
                                animation='no'
                                onClick={() => getLocationData({ field })}
                                disabled={loading}
                            >
                                {loading ? (
                                    <Spinner />
                                ) : (
                                    <MapPin
                                        strokeWidth={1.5}
                                        className="size-4.5 text-(--text-primary)"
                                    />
                                )}
                            </Button>
                        </ButtonGroup>

                        <ComboboxContent>
                            <ComboboxEmpty>No city found.</ComboboxEmpty>

                            <ComboboxList>
                                {(city) => (
                                    <ComboboxItem key={city.name} value={city.name}>
                                        {city.name}
                                    </ComboboxItem>
                                )}
                            </ComboboxList>
                        </ComboboxContent>
                    </Combobox>

                    {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}