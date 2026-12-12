import Menu from "./Menu"
import { HideSidebarContext } from "../contexts/hideSidebar"
import { useState } from "react"
import PageList from "./PageList"
import Contacts from "./Contacts"

const Sidebar = () => {
    const [hide, setHide] = useState(false)

    return (
        <div className="sidebar">
            <HideSidebarContext.Provider value={{setValue: setHide, value: hide}}>
                <Menu/>

                <PageList/>

                <Contacts/>
            </HideSidebarContext.Provider>
        </div>
    )
}

export default Sidebar