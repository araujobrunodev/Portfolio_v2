import Text from "../components/Text"


const PageNotFound = () => {
    return (
        <div className="page_not_found">
            <Text className="page_not_found_title" text="Página não encontrada" is_title={true} title_order="h1"/>
            <Text className="page_not_found_heading" text="Código 404" is_title={true} title_order="h2"/>
        </div>
    )
}

export default PageNotFound