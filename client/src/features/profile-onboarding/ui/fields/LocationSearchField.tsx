import { useState } from "react";
import {
    Controller,
    type ControllerRenderProps,
    type FieldValues,
    type Path,
    type PathValue,
    type UseFormReturn,
} from "react-hook-form";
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

import type { ProfileLocation } from "@/entities/profile/model/types";
import getLocation, {
    estonianCities,
} from "@/features/profile-onboarding/api/location";

type LocationValue = ProfileLocation | null;

type LocationSearchFieldProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
    label?: string;
};

type LocationControllerProps<TValues extends FieldValues> = {
    field: ControllerRenderProps<TValues, Path<TValues>>;
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
    setLocationText: (value: string) => void;
    setLoading: (value: boolean) => void;
};

export default function LocationSearchField<TValues extends FieldValues>({
    form,
    name,
    label = "Location",
}: LocationSearchFieldProps<TValues>) {
    const currentLocation = form.getValues(name) as LocationValue;

    const [locationText, setLocationText] = useState(
        currentLocation?.name ?? ""
    );
    const [loading, setLoading] = useState(false);

    function setLocationValue(value: LocationValue) {
        form.setValue(name, value as PathValue<TValues, Path<TValues>>, {
            shouldValidate: true,
            shouldDirty: true,
            shouldTouch: true,
        });
    }

    async function getLocationData({
        field,
        form,
        name,
        setLocationText,
        setLoading,
    }: LocationControllerProps<TValues>) {
        setLoading(true);
        form.clearErrors(name);

        try {
            const location = await getLocation();

            field.onChange(location);
            setLocationText(location.name);
        } catch (error) {
            console.error("Failed to get current location:", error);

            form.setError(name, {
                type: "manual",
                message: "Could not get your location. Search for your city instead.",
            });
        } finally {
            setLoading(false);
        }
    }

    function onChange(city: LocationValue) {
        if (!city) {
            setLocationValue(null);
            setLocationText("");
            return;
        }

        setLocationValue(city);
        form.clearErrors(name);
        setLocationText(city.name);
    }

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => {
                const value = field.value as LocationValue;

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>{label}</FieldLabel>

                        <Combobox
                            items={estonianCities}
                            value={value}
                            itemToStringLabel={(city) => city.name}
                            itemToStringValue={(city) => city.name}
                            isItemEqualToValue={(city, value) =>
                                city.name === value.name
                            }
                            onValueChange={(city) => onChange(city)}
                        >
                            <ButtonGroup>
                                <ComboboxInput
                                    className="h-10 w-full"
                                    placeholder="Search your city"
                                    aria-invalid={fieldState.invalid}
                                    value={locationText}
                                    onChange={(e) =>
                                        setLocationText(e.target.value)
                                    }
                                    disabled={loading}
                                />

                                <Button
                                    type="button"
                                    size="md"
                                    variant="outline"
                                    animation="no"
                                    onClick={() =>
                                        getLocationData({
                                            field,
                                            form,
                                            name,
                                            setLocationText,
                                            setLoading,
                                        })
                                    }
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
                                        <ComboboxItem
                                            key={city.name}
                                            value={city}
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
                );
            }}
        />
    );
}
