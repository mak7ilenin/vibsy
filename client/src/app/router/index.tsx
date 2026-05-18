import { createBrowserRouter } from "react-router";

import RootLayout from "@/app/layouts/RootLayout";
import AppLayout from "@/app/layouts/AppLayout";
import ProtectedRoute from "./ProtectedRoute";
import OnboardingRoute from "./OnboardingRoute";
import GuestRoute from "./GuestRoute";

import WelcomePage from "@/pages/WelcomePage";
import RegistrationPage from "@/pages/RegistrationPage";
import OnboardingPage from "@/pages/OnboardingPage";
import RecommendationsPage from "@/pages/RecommendationsPage";
import MyProfilePage from "@/pages/MyProfilePage";
import ConnectionsPage from "@/pages/ConnectionsPage";

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                path: '/',
                element: <WelcomePage />
            },
            {
                element: <RootLayout />,
                children: [
                    {
                        element: <GuestRoute />,
                        children: [{ path: '/sign-up', element: <RegistrationPage /> }],
                    },
                    {
                        element: <OnboardingRoute />,
                        children: [{ path: '/onboarding', element: <OnboardingPage /> }]
                    },
                    {
                        element: <ProtectedRoute />,
                        children: [
                            { path: '/me', element: <MyProfilePage /> },
                            { path: '/recommendations', element: <RecommendationsPage /> },
                            { path: '/connections', element: <ConnectionsPage /> },
                        ]
                    }
                ]
            }
        ]
    }
]);