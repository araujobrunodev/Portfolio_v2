import { TextProps } from "../types/textProps"

const Text = ({className, text, id, is_title, title_order}:TextProps) => {
    if (is_title) {
        let Title = title_order
        
        if (Title === undefined) Title = "h1"
        
        const props = {
            className: className,
            id: id
        }

        return (
            <Title {...props}>
                {text}
            </Title>
        )

    } else {
        return (
            <p id={id} className={className}>
                {text}
            </p>
        )
    }
}

export default Text