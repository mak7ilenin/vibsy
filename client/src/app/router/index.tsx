import { createBrowserRouter } from "react-router";

import AppLayout from "@/app/layouts/AppLayout";
import RootLayout from "@/app/layouts/RootLayout";

import GuestRoute from "./GuestRoute";
import LazyRoute from "./LazyRoute";
import OnboardingRoute from "./OnboardingRoute";
import ProtectedRoute from "./ProtectedRoute";
import {
    ChatsPage,
    ConnectionsPage,
    MyProfilePage,
    OnboardingPage,
    RecommendationsPage,
    RegistrationPage,
    WelcomePage,
} from "./LazyPages";
import ProtectedAppLayout from "../layouts/ProtectedAppLayout";

function lazyElement(Page: React.ComponentType, loaderClassName?: string) {
    return (
        <LazyRoute loaderClassName={loaderClassName}>
            <Page />
        </LazyRoute>
    );
}

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                path: "/",
                element: lazyElement(WelcomePage, 'h-dvh')
            },
            {
                element: <RootLayout />,
                children: [
                    {
                        element: <GuestRoute />,
                        children: [
                            {
                                path: "/sign-up",
                                element: lazyElement(RegistrationPage)
                            },
                        ],
                    },
                    {
                        element: <OnboardingRoute />,
                        children: [
                            {
                                path: "/onboarding",
                                element: lazyElement(OnboardingPage)
                            },
                        ],
                    },
                    {
                        element: <ProtectedRoute />,
                        children: [
                            {
                                element: <ProtectedAppLayout />,
                                children: [
                                    {
                                        path: "/me",
                                        element: lazyElement(MyProfilePage)
                                    },
                                    {
                                        path: "/recommendations",
                                        element: lazyElement(RecommendationsPage)
                                    },
                                    {
                                        path: "/connections",
                                        element: lazyElement(ConnectionsPage)
                                    },
                                    {
                                        path: "/chats",
                                        element: lazyElement(ChatsPage)
                                    },
                                    {
                                        path: "/chats/:chatId",
                                        element: lazyElement(ChatsPage)
                                    },
                                ]
                            }
                        ],
                    },
                ],
            },
        ],
    },
]);