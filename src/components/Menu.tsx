import { useState, useEffect  } from "react"
import Button from "./Button"
import Image from "./Image"
import cloudImage from "../assets/cloud.svg"
import menuImage from "../assets/menu.svg"

const Menu = () => {
    const query = '(max-width: 768px)' // could it be change
    const [match, setMatch] = useState(() => window.matchMedia(query).matches)
    
    console.log(match)
    useEffect(() => {
        const media_query = window.matchMedia(query)

        const event_triggered = (event: MediaQueryListEvent) => setMatch(event.matches)
        
        media_query.addEventListener("change", event_triggered)

        return () => media_query.removeEventListener("change", () => event_triggered)
    }, [])

    if (match) {
        return (
            <Button className="menu_button" imagePath={menuImage} onClick={() => {}} height={100} width={100} imageDescription="Menu button"/>
        )
    } else {
        return (
            <Image className="menu_cloud" source={cloudImage} height={100} width={100} alt="Menu cloud"/>
        )
    }
}

export default Menu