import { ImageProps } from "../types/imageProps"

const Image = ({className, height, source, width, alt, id}:ImageProps) => {
    return (
        <img 
            src={source}
            width={width}
            height={height}
            alt={alt}
            className={className}
            id={id}
        />
    )
}

export default Image