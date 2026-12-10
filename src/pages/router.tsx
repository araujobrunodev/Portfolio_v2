import { createBrowserRouter } from "react-router"

const router = createBrowserRouter([
    {
        path: '/',
        errorElement: '',
        children: [
            {
                path: '/',
                element: ''
            }
        ]
    }
])

export default router