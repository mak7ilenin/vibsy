import { User, LogOut, Sun, Moon } from "lucide-react";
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
import { useTheme } from "@/shared/lib/theme/useTheme";

export default function ProfileDropdown() {
    const navigate = useNavigate();
    const { user, setUser } = useAuth();
    const { theme, setTheme } = useTheme();

    const isDark = theme === "dark";

    function handleThemeToggle() {
        setTheme(isDark ? "light" : "dark");
    }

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
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                    <DropdownMenuLabel>Settings</DropdownMenuLabel>
                    
                    <DropdownMenuItem onClick={handleThemeToggle}>
                        {isDark ? (
                            <Sun size={14} className="mr-1" />
                        ) : (
                            <Moon size={14} className="mr-1" />
                        )}

                        {isDark ? "Light mode" : "Dark mode"}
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
