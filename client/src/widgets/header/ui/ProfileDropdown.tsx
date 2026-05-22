import { User, LogOut } from "lucide-react";
import { useNavigate } from "react-router";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/shared/ui/dropdown-menu";
import { Button } from "@/shared/ui/button";

import { logout } from "@/features/auth/api";
import { toast } from "sonner";
import { getErrorMessage } from "@/shared/api/errors";
import { useAuth } from "@/app/providers/auth";
import { useMutation } from "@tanstack/react-query";

export default function ProfileDropdown() {
    const navigate = useNavigate();
    const { user, setUser } = useAuth();

    const logoutMutation = useMutation({
        mutationFn: async () => {
            await logout();
        },
        onSuccess: () => {
            setUser(null);
        },
        onError: (error) => {
            toast.error(getErrorMessage(error));
        }
    })

    const handleLogout = () => logoutMutation.mutate();

    if (!user?.profileCompleted) {
        return (
            <Button
                variant='secondary'
                size='icon-lg'
                className=''
                onClick={handleLogout}
            >
                <LogOut size={20} />
            </Button>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='secondary' size='icon-lg' className='group' >
                    <User
                        strokeWidth={2}
                        className="w-full transition-all group-hover:text-primary"
                    />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-40" align="start">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigate('/me')}>
                        Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/connections')}>
                        Connections
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/chats')}>
                        Chats
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                    <DropdownMenuItem onClick={handleLogout}>
                        Log out
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
