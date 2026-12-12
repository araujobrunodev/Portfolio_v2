import Menu from "./Menu"
import { HideSidebarContext } from "../contexts/hideSidebar"
import { useState } from "react"
import PageList from "./PageList"

const Sidebar = () => {
    const [hide, setHide] = useState(false)

    return (
        <div className="sidebar">
            <HideSidebarContext.Provider value={{setValue: setHide, value: hide}}>
                <Menu/>

                <PageList/>

                {/* Contacts component */}
            </HideSidebarContext.Provider>
        </div>
    )
}

export default Sidebar