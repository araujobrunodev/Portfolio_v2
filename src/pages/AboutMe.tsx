import Text from "../components/Text"

const AboutMe = () => {
    return (
        <div className="w-full animate-spotlight-drop flex-1 flex flex-col text-tertiary font-inter gap-3">
            <Text className="text-4xl text-center" text="Bruno Araujo Santos" is_title={true}/>
            <Text className="text-3xl text-center" text="Fullstack" is_title={true} title_order="h2"/>
            <Text 
                className="text-[22px] indent-6 bg-secondary rounded-2xl ml-4 mr-4 p-4" 
                text="
                    sou fullstack que adora entender e formular estruturas mais estavéis e rápidas. 
                    Aos 16 anos fiquei interessado pela área por curiosidade de saber como funciona jogos e sites, além de ser incentivado pelo meu irmão. 
                    Eu gosto de conhecer e aplicar novas formas eficientes de aprimorar meu trabalho.  
                    Manejo o Typescript, Git, React e tenho compreensão em estrutura Linux, estrutura Windows, topologia e protocolos.
                " 
                is_title={false}
            />
        </div>
    )
}

export default AboutMe