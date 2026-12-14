import Text from "../components/Text"


const PageNotFound = () => {
    return (
        <div className="flex flex-col font-inter text-tertiary gap-2">
            <Text className="text-6xl text-center" text="Página não encontrada" is_title={true} title_order="h1"/>
            <Text className="text-3xl text-center" text="Código 404" is_title={true} title_order="h2"/>
        </div>
    )
}

export default PageNotFound