import { useState } from "react";
import { Controller } from "react-hook-form";
import { MapPin } from "lucide-react";

import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/shared/ui/combobox";

import {
    Field,
    FieldLabel,
    FieldError,
} from "@/shared/ui/field";

import { ButtonGroup } from "@/shared/ui/button-group";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";

import getLocation, { estonianCities } from "@/features/profile/api/location";
import type {
    OnboardingStepProps,
    LocationControllerProps,
} from "@/features/profile/model/types";

export default function LocationSearchField({ form }: OnboardingStepProps) {
    const [locationText, setLocationText] = useState('');
    const [loading, setLoading] = useState(false);

    async function getLocationData({ field }: LocationControllerProps) {
        setLoading(true);

        try {
            const location = await getLocation();

            field.onChange(location);
            setLocationText(location.name);
        } finally {
            setLoading(false);
        }
    }

    function onChange(cityName: string | null, { field }: LocationControllerProps) {
        if (!cityName) {
            field.onChange(undefined);
            setLocationText('');
            return;
        }

        const city = estonianCities.find(
            (c) => c.name === cityName
        );

        if (!city) return;

        field.onChange(city);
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
                        onValueChange={(cityName) => onChange(cityName, { field })}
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
                                {loading ? <Spinner /> : (
                                    <MapPin className="size-4 text-white" />
                                )}
                            </Button>
                        </ButtonGroup>
                        <ComboboxContent>
                            <ComboboxEmpty>No city found.</ComboboxEmpty>

                            <ComboboxList>
                                {(city) => (
                                    <ComboboxItem
                                        key={city.name}
                                        value={city.name}
                                    >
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