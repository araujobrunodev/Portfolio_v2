import { RootLayoutProps } from "./types/rootLayoutProps"
import Sidebar from "./components/Sidebar"
import "./style.css"
import { HideSidebarContext } from "./contexts/hideSidebar"
import { useState } from "react"

const RootLayout = ({children}:RootLayoutProps) => {
    const [hide, setHide] = useState(false)

    return (
        <div className="bg-primary h-screen w-screen flex flex-col md:flex-row">
            <div className="bg-secondary flex-2 rounded-b-4xl md:rounded-b-none">
                <HideSidebarContext.Provider value={{setValue: setHide, value: hide}}>
                    <Sidebar />
                </HideSidebarContext.Provider>
            </div>

            <div className="bg-primary h-11/12 md:h-full md:w-3/4 shrink">
                { children }
            </div>
        </div>
    )
}

export default RootLayout