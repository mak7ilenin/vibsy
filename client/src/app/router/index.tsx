import { createBrowserRouter } from "react-router";

import RootLayout from "@/app/layouts/RootLayout";
import AppLayout from "@/app/layouts/AppLayout";
import ProtectedRoute from "./ProtectedRoute";
import OnboardingRoute from "./OnboardingRoute";
import GuestRoute from "./GuestRoute";
import LazyRoute from "./LazyRoute";
import {
    ChatsPage,
    ConnectionsPage,
    MyProfilePage,
    OnboardingPage,
    RecommendationsPage,
    RegistrationPage,
    WelcomePage,
} from "./LazyPages";

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                path: '/',
                element: <LazyRoute><WelcomePage /></LazyRoute>
            },
            {
                element: <RootLayout />,
                children: [
                    {
                        element: <GuestRoute />,
                        children: [
                            {
                                path: '/sign-up',
                                element: <LazyRoute><RegistrationPage /></LazyRoute>,
                            },
                        ],
                    },
                    {
                        element: <OnboardingRoute />,
                        children: [
                            {
                                path: '/onboarding',
                                element: <LazyRoute><OnboardingPage /></LazyRoute>,
                            },
                        ]
                    },
                    {
                        element: <ProtectedRoute />,
                        children: [
                            {
                                path: '/me',
                                element: <LazyRoute><MyProfilePage /></LazyRoute>,
                            },
                            {
                                path: '/recommendations',
                                element: <LazyRoute><RecommendationsPage /></LazyRoute>,
                            },
                            {
                                path: '/connections',
                                element: <LazyRoute><ConnectionsPage /></LazyRoute>,
                            },
                            {
                                path: '/chats',
                                element: <LazyRoute><ChatsPage /></LazyRoute>,
                            },
                            {
                                // TODO: If backend later exposes a publicId/slug/conversationKey,
                                // prefer that opaque value over numeric database ids in URLs.
                                path: '/chats/:chatId',
                                element: <LazyRoute><ChatsPage /></LazyRoute>,
                            },
                        ]
                    }
                ]
            }
        ]
    }
]);
