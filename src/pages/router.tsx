import { createBrowserRouter } from "react-router"
import RootLayout from ".."
import PageNotFound from "./PageNotFound"

const router = createBrowserRouter([
    {
        path: '/',
        errorElement: <RootLayout children={<PageNotFound/>}/>,
        children: [
            {
                path: '/',
                element: <RootLayout children={'Homepage'}/>
            },
            {
                path: 'projects',
                element: <RootLayout children={'Projects'}/>
            },
            {
                path: 'teck_stack',
                element: <RootLayout children={'Teck stack'}/>
            }
        ]
    }
])

export default router