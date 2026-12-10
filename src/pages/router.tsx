import { createBrowserRouter } from "react-router"
import RootLayout from ".."

const router = createBrowserRouter([
    {
        path: '/',
        errorElement: <RootLayout children={'404 page'}/>,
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