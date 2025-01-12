import { Rnd } from 'react-rnd';

const RndComponent = ({ children, value }) => {

    const { valueX, valueY, width, height, minWidth, maxWidth, minHeight, maxHeight, bound } = value;

    return (
        <Rnd
            default={{
                x: valueX,
                y: valueY,
                width: width,
                height: height,
            }}
            minWidth={minWidth}
            maxWidth={maxWidth}
            maxHeight={maxHeight}
            bounds={bound}
            className="z-[1000]"
            cancel=".rnd-escape"
        >

            {children}
        </Rnd>
    )
}

export default RndComponent