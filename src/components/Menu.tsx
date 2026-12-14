import { useState, useEffect  } from "react"
import Button from "./Button"
import Image from "./Image"
import cloudImage from "../assets/cloud.svg"
import menuImage from "../assets/menu.svg"
import { useHideSidebarContext } from '../contexts/hideSidebar'

const Menu = () => {
    const query = '(max-width: 768px)' // It might be change
    const [match, setMatch] = useState(() => window.matchMedia(query).matches)
    const hideSidebarContext = useHideSidebarContext()

    useEffect(() => {
        const media_query = window.matchMedia(query)

        if (media_query.matches) hideSidebarContext.setValue(true)

        const event_triggered = (event: MediaQueryListEvent) => setMatch(event.matches)
        
        media_query.addEventListener("change", event_triggered)

        return () => media_query.removeEventListener("change", () => event_triggered)
    }, [])

    const showSidebar = () => {
        hideSidebarContext.setValue(!hideSidebarContext.value)
    }

    if (match) {
        return (
            <Button className="w-[17%] flex flex-1 ml-2" imagePath={menuImage} onClick={() => showSidebar()} height={50} width={50} imageDescription="Menu button"/>
        )
    } else {
        hideSidebarContext.setValue(false)
        
        return (
            <Image className="w-full" source={cloudImage} height={100} width={100} alt="Menu cloud"/>
        )
    }
}

export default Menu