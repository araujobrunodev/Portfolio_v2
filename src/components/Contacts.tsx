import HyperLinkImage from "./Hyperlinkimage"
import Text from "./Text"
import github_icon from "../assets/github_icon.svg"
import linkedin_icon from "../assets/linkedin_icon.svg"
import { useHideSidebarContext } from "../contexts/hideSidebar"

const Contacts = () => {
    const hideSidebar = useHideSidebarContext()

    return (
        <div className="contacts" hidden={hideSidebar.value}>
            <Text className="contacts_text" text="Contacts" is_title={true} title_order="h1"/>
            <HyperLinkImage className="contacts_hyperlink" link="https://github.com/araujobrunodev" target="_self" imagePath={github_icon} width={60} height={60} imageDescription="Github image"/>
            <HyperLinkImage className="contacts_hyperlink" link="https://www.linkedin.com/in/bruno-dev-araujo" target="_self" imagePath={linkedin_icon} width={60} height={60} imageDescription="Linkedin image"/>
        </div>
    )
}

export default Contacts