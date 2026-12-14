import HyperLinkImage from "./Hyperlinkimage"
import Text from "./Text"
import github_icon from "../assets/github_icon.svg"
import linkedin_icon from "../assets/linkedin_icon.svg"
import { useHideSidebarContext } from "../contexts/hideSidebar"

const Contacts = () => {
    const hideSidebar = useHideSidebarContext()

    return (
        <div className="self-center flex flex-col flex-1 gap-2" hidden={hideSidebar.value}>
            <Text className="flex-1 self-center text-3xl md:text-2xl text-tertiary" text="Contatos" is_title={true} title_order="h1"/>
            <div className="flex-1 flex flex-row gap-2.5">
                <HyperLinkImage className="flex-1 hover:border-2 hover:rounded-2xl hover:border-primary" link="https://github.com/araujobrunodev" target="_self" imagePath={github_icon} width={60} height={60} imageDescription="Github image"/>
                <HyperLinkImage className="flex-1 hover:border-2 hover:rounded-2xl hover:border-primary" link="https://www.linkedin.com/in/bruno-dev-araujo" target="_self" imagePath={linkedin_icon} width={60} height={60} imageDescription="Linkedin image"/>
            </div>
        </div>
    )
}

export default Contacts