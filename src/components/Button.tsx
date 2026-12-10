import { ButtonProps } from "../types/buttonProps"
import Image from "./Image"

const Button = ({className, height, imagePath, width, id, imageDescription, onClick}:ButtonProps) => {
    return (
        <button id={id} className={className} onClick={() => onClick()}>
            <Image className={`${className}_image`} height={height} source={imagePath} width={width} alt={imageDescription}/>
        </button>
    )
}

export default Button