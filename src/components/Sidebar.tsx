import Menu from "./Menu"
import { HideSidebarContext } from "../contexts/hideSidebar"
import { useState } from "react"
import PageList from "./PageList"
import Contacts from "./Contacts"

const Sidebar = () => {
    const [hide, setHide] = useState(false)

    return (
        <div className="flex flex-col gap-y-11 mb-3">
            <HideSidebarContext.Provider value={{setValue: setHide, value: hide}}>
                <Menu/>

                <PageList/>

                <Contacts/>
            </HideSidebarContext.Provider>
        </div>
    )
}

export default Sidebar