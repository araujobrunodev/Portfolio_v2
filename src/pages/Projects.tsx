import Text from "../components/Text"
import Button from "../components/Button"
import HyperLinkImage from "../components/Hyperlinkimage"
import { useEffect, useState } from "react"
import { ProjectsJson } from "../types/projectsJson"
import Image from "../components/Image"
import arrow_left_icon from "../assets/arrow_left_icon.svg"
import arrow_right_icon from "../assets/arrow_right_icon.svg"
import dot_page_marked_icon from "../assets/dot_page_marked.svg"
import dot_page_unmarked_icon from "../assets/dot_page_unmarked.svg"
import external_link_icon from "../assets/external_link.svg"
import react2_icon from "../assets/react2_icon.svg"
import typescript2_icon from "../assets/typescript2_icon.svg"
import unity3d_icon from "../assets/unity3d.svg"
import websocket_icon from "../assets/websocket_icon.svg"
import csharp from "../assets/csharp_icon.svg"

const TECH_STACK_ICONS: Record<string, string> = {
    "react": react2_icon,
    "websocket": websocket_icon,
    "typescript": typescript2_icon,
    "unity3d": unity3d_icon,
    "c#": csharp
}

const Projects = () => {
    const [json_file, setJson_file] = useState<ProjectsJson[]>([])
    const [request_failed, setRequest_failed] = useState("")
    const [is_loading, setIs_loading] = useState(true)
    const [current_project, setCurrent_project] = useState(0)
    const warn = is_loading ? "Carregando os projetos" : (request_failed || "Nenhum projeto encontrado")

    useEffect(() => {
        fetch("/projects.json")
            .then((resp) => {
                if (!resp.ok) throw new Error(resp.statusText || `Código de status: ${resp.status}`)

                return resp.json()
            }).then((json_response) => {
                setJson_file(json_response as ProjectsJson[])

            }).catch((err) => {
                setRequest_failed(err instanceof Error ? err.message : "Erro ao baixar o arquivo json")
            
            }).finally(() => {
                setIs_loading(false)
            
            })
    }, [])

    if (is_loading || request_failed.length !== 0 || json_file.length === 0) {
        return (
            <Text className="" text={warn} is_title={true} />
        )
    }

    const dotNavigation = () => {
        return json_file.map((_, index) => {
            const current_dot = current_project === index ? dot_page_marked_icon : dot_page_unmarked_icon
            return <Image className="" width={20} height={20} source={current_dot} alt="Dot icone" key={index} />
        })
    }

    const techStackUsed = () => {
        return json_file[current_project].techStack.map((tech, index) => {
            return <Image className="" width={20} height={20} source={TECH_STACK_ICONS[tech]} alt={`${tech} icone`} key={index} />
        })
    }

    const nextProject = () => {
        if (current_project < (json_file.length - 1))
            setCurrent_project(current_project + 1)
    }

    const previousProject = () => {
        if (current_project > 0)
            setCurrent_project(current_project - 1)
    }

    return (
        <div className="">
            <Text className="" text="Projetos" is_title={true} />

            <div className="">
                <div className="">
                    <Button className="" height={20} width={20} imagePath={arrow_left_icon} onClick={() => previousProject()} imageDescription="Seta esquerda icone" />

                    <div className="">
                        <Text className="" text={json_file[current_project].title} is_title={true} title_order="h2" />

                        <div className="">
                            <Text className="" is_title={false} text={json_file[current_project].description} />

                            <div className="">
                                <Text className="" text="Tecnologia usada" is_title={true} title_order="h3" />

                                {techStackUsed()}
                            </div>
                        </div>

                        <HyperLinkImage className="" height={20} width={20} imagePath={external_link_icon} link={json_file[current_project].link} target="_self" imageDescription="external link icone" />
                    </div>

                    <Button className="" height={20} width={20} imagePath={arrow_right_icon} onClick={() => nextProject()} imageDescription="Seta direita icone" />
                </div>

                <div className="">
                    {dotNavigation()}
                </div>
            </div>
        </div>
    )
}

export default Projects