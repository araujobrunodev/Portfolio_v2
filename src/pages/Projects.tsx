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
        fetch(`${import.meta.env.BASE_URL}projects.json`)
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
            <Text className="flex-1 mr-[10%] ml-[10%] p-3 rounded-xl title-1 bg-secondary text-center" text={warn} is_title={true} />
        )
    }

    const dotNavigation = () => {
        return json_file.map((_, index) => {
            const current_dot = current_project === index ? dot_page_marked_icon : dot_page_unmarked_icon
            return <Image className="flex-1 size-[0.9rem]" width={20} height={20} source={current_dot} alt="Dot icone" key={index} />
        })
    }

    const techStackUsed = () => {
        return json_file[current_project].techStack.map((tech, index) => {
            return <Image className="flex-1 object-fill rounded-full bg-gray-500" width={20} height={20} source={TECH_STACK_ICONS[tech]} alt={`${tech} icone`} key={index} />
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
        <div className="animate-spotlight-drop w-full flex-1 flex flex-col items-center mr-[2%] ml-[2%]">
            <Text className="flex-1 title-1" text="Projetos" is_title={true} />

            <div className="flex-1 flex flex-col rounded-xl bg-secondary gap-2 pt-2 pb-2 md:ml-10 md:mr-10">
                <div className="flex-1 flex flex-row">
                    <Button className="self-center size-full object-scale-down" height={20} width={20} imagePath={arrow_left_icon} onClick={() => previousProject()} imageDescription="Seta esquerda icone" />

                    <div className="flex flex-col gap-2 rounded-xl bg-secondary-lighten p-3">
                        <Text className="bg-primary leading-10 title-2 flex-1 text-center ml-[20%] mr-[20%]" text={json_file[current_project].title} is_title={true} title_order="h2" />

                        <div className=" flex flex-row gap-2 flex-wrap">
                            <Text className="bg-secondary text rounded-xl p-2" is_title={false} text={json_file[current_project].description} />

                            <div className="bg-secondary flex-1 rounded-xl flex flex-col gap-2 pb-2 pt-2">
                                <Text className="text flex-1 text-center md:p-1" text="Tecnologia usada" is_title={true} title_order="h3" />

                                <div className="flex-1 flex w-1/2 self-center items-centers flex-row flex-wrap gap-2 md:gap-4 p-2">
                                    {techStackUsed()}
                                </div>
                            </div>
                        </div>

                        <HyperLinkImage className="self-end size-fit object-scale-down" height={20} width={20} imagePath={external_link_icon} link={json_file[current_project].link} target="_self" imageDescription="external link icone" />
                    </div>

                    <Button className="self-center size-full object-scale-down" height={20} width={20} imagePath={arrow_right_icon} onClick={() => nextProject()} imageDescription="Seta direita icone" />
                </div>

                <div className="flex-1 flex">
                    {dotNavigation()}
                </div>
            </div>
        </div>
    )
}

export default Projects