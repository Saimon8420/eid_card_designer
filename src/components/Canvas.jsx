import { useEffect, useCallback, useContext } from 'react';
import CanvasContext from './Context/canvasContext/CanvasContext';
import ActiveObjectContext from './Context/activeObject/ObjectContext';
import { Rnd } from 'react-rnd';
import OpenContext from './Context/openContext/OpenContext';
import CanvasSetting from './CanvasSetting';
import { EditPanel } from './EditPanel';
import ObjectPanel from './ObjectPanel';
import { AspectCanvas } from './AspectCanvas';

const Canvas = () => {
    const { canvas } = useContext(CanvasContext);

    const { openSetting, openObjectPanel, openPanel } = useContext(OpenContext);

    const { setActiveObject } = useContext(ActiveObjectContext);

    useEffect(() => {
        if (canvas) {
            canvas.on('mouse:down', () => {
                const activeObject = canvas?.getActiveObject();
                setActiveObject(activeObject);
            });
        }
    }, [canvas]);

    const removeSelected = useCallback(() => {
        const activeObject = canvas?.getActiveObject();
        const allObjects = canvas?.getObjects();

        const textObjects = allObjects.filter((obj) => obj.type === 'textbox' || obj.type === 'text' || obj.type === 'i-text');

        if (activeObject) {
            canvas.remove(activeObject);
            setActiveObject(null);
        }
        if (activeObject && textObjects?.length === 1) {
            canvas.remove(activeObject);
            setActiveObject(null);
        }
        if (activeObject.length > 1) {
            canvas.remove(...activeObject);
            setActiveObject(null);
        }
    }, [canvas, setActiveObject]);

    useEffect(() => {
        const handleDeleteKey = (event) => {
            if (event.key === 'Delete') {
                removeSelected();
            }
        };
        window.addEventListener('keydown', handleDeleteKey);
        return () => {
            window.removeEventListener('keydown', handleDeleteKey);
        };
    }, [removeSelected]);

    return (
        <div className='flex flex-col items-center relative w-full h-full overflow-hidden'>

            {openSetting && (
                <Rnd
                    className='z-[1000]'
                    default={{
                        x: 0,
                        y: 20,
                    }}
                    minWidth={220}
                    maxWidth={250}
                    minHeight={150}
                    bounds='parent'
                >
                    <CanvasSetting />
                </Rnd>
            )}

            {
                openPanel &&
                <EditPanel />
            }

            {openObjectPanel && <ObjectPanel />}

            {/* Main canvas */}
            <AspectCanvas />
        </div>
    );
};

export default Canvas;
