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
    
        return knowledges.map((item) => {
            return <li className="item">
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

        return icons.map((icon) => {
            return <Image className="tech_stack_image" source={icon.path} width={30} height={30} alt={icon.description}/>
        })
    }

    return (
        <div className="tech_stack">
            <Text className="tech_stack_title" text="Habilidades" is_title={true}/>

            <div className="tech_stack_section">
                <Text className="tech_stack_heading" text="Principais" is_title={true} title_order="h2"/>
                
                <div className="section_icons">
                    { createIcons() }
                </div>
            </div>

            <div className="tech_stack_section">
                <Text className="tech_stack_heading" text="Secundárias" is_title={true} title_order="h2"/>
            
                <ul className="list_itens">
                    { createListOfChildren() }
                </ul>
            </div>
        </div>
    )
}

export default TechStack