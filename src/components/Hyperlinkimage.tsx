import { HyperLinkImageProps } from "../types/hyperlinkimageProps"
import Image from "./Image"

const HyperLinkImage = ({className, height, imagePath, link, target, width, id, imageDescription}:HyperLinkImageProps) => {
    return (
        <a className={className} id={id} href={link} target={target}>
            <Image className={`${className}_image`} height={height} source={imagePath} width={width} alt={imageDescription}/>
        </a>
    )
}

export default HyperLinkImage