import { RootLayoutProps } from "./types/rootLayoutProps"
import Sidebar from "./components/Sidebar"
import "./style.css"
import { HideSidebarContext } from "./contexts/hideSidebar"
import { useState } from "react"

const RootLayout = ({children}:RootLayoutProps) => {
    const [hide, setHide] = useState(false)
    const style = 'rounded-b-4xl'

    return (
        <div className="bg-primary relative h-screen w-screen flex flex-col md:flex-row">
            <div className={`${!hide ? style : ""} fixed w-full bg-secondary md:static flex-2 md:rounded-b-none md:flex`}>
                <HideSidebarContext.Provider value={{setValue: setHide, value: hide}}>
                    <Sidebar />
                </HideSidebarContext.Provider>
            </div>

            <div className="bg-primary h-full mt-[20%] md:mt-0 md:w-3/4 shrink flex items-center">
                { children }
            </div>
        </div>
    )
}

export default RootLayout