import { Link } from "react-router"
import { useHideSidebarContext } from "../contexts/hideSidebar"

const PageList = () => {
    const hideSidebar = useHideSidebarContext()

    return (
        <div className="page_list" hidden={hideSidebar.value}>
            <Link className="page_list_text" to={'/'}>Sobre mim</Link>
            <Link className="page_list_text" to={'projects'}>Projetos</Link>
            <Link className="page_list_text" to={'tech_stack'}>Conjuto de Habilidades</Link>
        </div>
    )
}

export default PageList