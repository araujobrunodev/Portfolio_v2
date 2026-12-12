import Text from "../components/Text"

const AboutMe = () => {
    return (
        <div className="about_me">
            <Text className="about_me_title" text="Bruno Araujo Santos" is_title={true}/>
            <Text className="about_me_heading" text="Fullstack" is_title={true} title_order="h2"/>
            <Text 
                className="about_me_article" 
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