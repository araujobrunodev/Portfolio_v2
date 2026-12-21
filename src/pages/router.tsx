import { createBrowserRouter } from "react-router"
import RootLayout from ".."
import PageNotFound from "./PageNotFound"
import AboutMe from "./AboutMe"
import TechStack from "./TechStack"
import Projects from "./Projects"

const router = createBrowserRouter(
    [
        {
            path: '/',
            errorElement: <RootLayout children={<PageNotFound />} />,
            children: [
                {
                    path: '/',
                    element: <RootLayout children={<AboutMe />} />
                },
                {
                    path: 'projects',
                    element: <RootLayout children={<Projects />} />
                },
                {
                    path: 'tech_stack',
                    element: <RootLayout children={<TechStack />} />
                }
            ]
        }
    ],
    {
        basename: import.meta.env.BASE_URL
    }
)

export default router