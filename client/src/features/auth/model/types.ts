import * as z from 'zod';
import { loginSchema, registrationSchema } from './schemas';

export type LoginFormValues = z.infer<typeof loginSchema>;
export type LoginFormProps = {
    onSubmittingChange?: (value: boolean) => void;
};
export type LoginDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
export type RegistrationCardProps = {
    openLogin: () => void;
}