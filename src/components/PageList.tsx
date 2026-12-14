import { Link } from "react-router"
import { useHideSidebarContext } from "../contexts/hideSidebar"

const PageList = () => {
    const hideSidebar = useHideSidebarContext()

    return (
        <div className="self-center w-1/2 md:w-[70%] flex flex-col gap-4 font-inter text-3xl md:text-2xl text-tertiary border-l-2 border-l-white pl-8 md:pl-5 md:flex-4 md:mb-[90%]" hidden={hideSidebar.value}>
            <Link className="flex-1 hover:bg-primary" onClick={() => hideSidebar.setValue(true)} to={'/'}>Sobre mim</Link>
            <Link className="flex-1 hover:bg-primary" onClick={() => hideSidebar.setValue(true)} to={'/projects'}>Projetos</Link>
            <Link className="flex-1 hover:bg-primary" onClick={() => hideSidebar.setValue(true)} to={'/tech_stack'}>Conjuto de Habilidades</Link>
        </div>
    )
}

export default PageList