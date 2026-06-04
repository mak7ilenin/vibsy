import { Button } from "@/shared/ui/button";

type InterestToggleButtonProps = {
    interest: string;
    selected: boolean;
    disabled: boolean;
    onToggle: (interest: string) => void;
};

export default function InterestToggleButton({
    interest,
    selected,
    disabled,
    onToggle,
}: InterestToggleButtonProps) {
    return (
        <Button
            type="button"
            size="sm"
            variant={selected ? "primary" : "outline"}
            className="rounded-full"
            disabled={disabled}
            onClick={() => onToggle(interest)}
        >
            {interest}
        </Button>
    );
}