import { RootLayoutProps } from "./types/rootLayoutProps"
import Sidebar from "./components/Sidebar"
import "./style.css"

const RootLayout = ({children}:RootLayoutProps) => {
    return (
        <div className="h-screen w-screen flex flex-col md:flex-row">
            <div className="bg-secondary flex-2">
                <Sidebar />
            </div>

            <div className="bg-primary h-11/12 md:h-full md:w-3/4 shrink">
                { children }
            </div>
        </div>
    )
}

export default RootLayout