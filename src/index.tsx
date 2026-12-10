import { RootLayoutProps } from "./types/rootLayoutProps"
import Sidebar from "./components/Sidebar"

const RootLayout = ({children}:RootLayoutProps) => {
    return (
        <div className="root_layout">
            <div className="sidebar_layout">
                <Sidebar />
            </div>

            <div className="main_content_layout">
                { children }
            </div>
        </div>
    )
}

export default RootLayout