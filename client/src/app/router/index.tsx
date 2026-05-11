import { createBrowserRouter } from "react-router";

import RootLayout from "@/app/layouts/RootLayout";
import AppLayout from "@/app/layouts/AppLayout";
import ProtectedRoute from "./ProtectedRoute";

import WelcomePage from "@/pages/WelcomePage";
import RegistrationPage from "@/pages/RegistrationPage";
import OnboardingPage from "@/pages/OnboardingPage";
import RecommendationsPage from "@/pages/RecommendationsPage";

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
                    { path: '/sign-up', element: <RegistrationPage /> },

                    {
                        element: <ProtectedRoute />,
                        children: [
                            { path: '/onboarding', element: <OnboardingPage /> },
                            { path: '/recommendations', element: <RecommendationsPage /> },
                        ]
                    }
                ]
            }
        ]
    }
]);