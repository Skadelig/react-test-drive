import { createHashRouter, RouterProvider } from "react-router"
import HomePage from "../pages/home/Home";
import NotFoundPage from "../pages/404/404";

const router = createHashRouter([
    {
        path: '/',
        element: <HomePage />
    },
    {
        path: '/404',
        element: <NotFoundPage />
    }
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />
}