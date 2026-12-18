import { createBrowserRouter } from "react-router";
import Layout from "../Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact"
import Skills from "../pages/Skill"
import Projects from '../pages/Projects'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: '/about', element: <About />},
            { path: '/projects', element: <Projects />},
            { path: '/skills', element: <Skills /> },
            { path: '/contact', element: <Contact />}
        ],
    }
]);