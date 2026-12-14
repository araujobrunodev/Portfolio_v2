import Menu from "./Menu"
import PageList from "./PageList"
import Contacts from "./Contacts"

const Sidebar = () => {
    return (
        <div className="flex flex-col gap-y-11 md:gap-y-[5%] mb-3">
            <Menu/>

            <PageList/>

            <Contacts/>
        </div>
    )
}

export default Sidebar