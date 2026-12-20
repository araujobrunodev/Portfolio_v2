import Text from "../components/Text"
import Image from "../components/Image"
import { TechStackIcons } from "../types/techStackIcons"
import git_icon from "../assets/git_icon.svg"
import nodejs_icon from "../assets/nodejs_icon.svg"
import react_icon from "../assets/react_icon.svg"
import typescript_icon from "../assets/typescript_icon.svg"

const TechStack = () => {
    const createListOfChildren = () => {
        const knowledges = ['Topologia', 'Arquitetura windows', 'Arquitetura linux', 'Bash', 'C#', 'Unity 3D']
    
        return knowledges.map((item, index) => {
            return <li className="text" key={index}>
                {item}
            </li>
        })
    }

    const createIcons = () => {
        const icons:TechStackIcons[] = [
            {
                path: typescript_icon,
                description: "Typescript icon"
            },
            {
                path: react_icon,
                description: "React icon"
            },
            {
                path: git_icon,
                description: "Git icon"
            },
            {
                path: nodejs_icon,
                description: "Nodejs icon"
            }
        ]

        return icons.map((icon, index) => {
            return <Image className="flex-1 md:size-[3.3rem]" key={index} source={icon.path} width={30} height={30} alt={icon.description}/>
        })
    }

    return (
        <div className="animate-spotlight-drop flex w-full flex-col gap-5 pl-[5%] pr-[5%] md:pl-[15%] md:pr-[15%]">
            <Text className="flex-1 title-1 text-center" text="Habilidades" is_title={true}/>

            <div className="tech_stack_section">
                <Text className="flex-2 title-2 text-center bg-primary ml-[20%] mr-[20%]" text="Principais" is_title={true} title_order="h2"/>
                
                <div className="flex flex-row items-center gap-5 ml-[10%] mr-[10%] md:ml-[25%] md:mr-[25%]">
                    { createIcons() }
                </div>
            </div>

            <div className="tech_stack_section">
                <Text className="flex-2 title-2 text-center bg-primary ml-[20%] mr-[20%]" text="Secundárias" is_title={true} title_order="h2"/>
            
                <ul className="flex-1 flex flex-col flex-wrap gap-3 list-disc list-inside text">
                    { createListOfChildren() }
                </ul>
            </div>
        </div>
    )
}

export default TechStack