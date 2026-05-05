import React from 'react'
import useMacbookStore from "../store/index.js";
import clsx from "clsx";
import {Canvas} from "@react-three/fiber";
import { OrbitControls} from "@react-three/drei";
import StudioLight from "./StudioLight.jsx";
import MacbookModel14 from "./models/Macbook-14.jsx";
import ModelSwitcher from "./three/ModelSwitcher.jsx";
import {useMediaQuery} from "react-responsive";

const ProductViewer = () => {
    const {color, scale, setColor, setScale} = useMacbookStore()
    const isMobile = useMediaQuery({query:'(max-width: 1024px)'});
    return (
        <section id='product-viewer'>
            <h2>take a closer look.</h2>

           <div className="controls">
               <p className='info'>Macbook Pro | Available in 14" & 16" in Space Grey and Dark</p>

               <div className='flex-center gap-5 mt-5'>
                    <div className="color-control">
                            <div className={clsx('bg-neutral-300', color === '#adb5bd' && 'active')}
                            onClick={()=>setColor('#adb5bd')}/>


                        <div className={clsx('bg-neutral-900', color === '#2e2c2e' && 'active')}
                             onClick={()=>setColor('#2e2c2e')}/>
                    </div>

                   <div className='size-control'>
                       <div className={clsx(scale === 0.06 ? 'bg-white text-black' : 'bg-transparent text-white')}
                            onClick={()=>setScale(0.06)}>
                           <p>14"</p>
                       </div>

                       <div className={clsx(scale === 0.08 ? 'bg-white text-black' : 'bg-transparent text-white')}
                            onClick={()=>setScale(0.08)}>
                           <p>16"</p>
                       </div>
                   </div>
               </div>
           </div>

            <Canvas id='canvas' camera={{position:[0,2,5], fov:50, near:0.1, far:100}}>

                <StudioLight />


                <ModelSwitcher scale={isMobile ? scale - 0.03 : scale} isMobile={isMobile} />
            </Canvas>
        </section>
    )
}
export default ProductViewer
