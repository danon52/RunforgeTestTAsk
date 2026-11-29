import { createBrowserRouter, RouterProvider } from "react-router";
import AIpage from "./AIpage";

const router = createBrowserRouter([
    { path: '/about_agent', Component: AIpage }
]);

export default function App() {
    return <RouterProvider router={router} />;
}
