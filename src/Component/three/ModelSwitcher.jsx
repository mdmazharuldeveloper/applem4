import React, {useRef} from 'react'
import {PresentationControls} from "@react-three/drei";
import MacbookModel16 from "../models/Macbook-16.jsx";
import MacbookModel14 from "../models/Macbook-14.jsx";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";


const animationDuration = 1;
const offsetDistance = 5;

const fadeMeshes= (group,opacity)=>{
    if(!group) return ;

    group.traverse((child)=>{
        if(child.isMesh){
            child.material.transparent = true;
            gsap.to(child.material, {opacity, duration:animationDuration});
        }
    })
}

const moveGroup = (group,x)=>{
    if(!group) return ;
    gsap.to(group.position, {x, duration:animationDuration});

}



const ModelSwitcher = ({scale,isMobile}) => {
    const smallMacbookRef = useRef(null);
    const largeMacbookRef = useRef(null);


    const showLargeMacbook = scale === 0.08 || scale === 0.05;

    useGSAP(()=>{
        if(showLargeMacbook){
            moveGroup(smallMacbookRef.current, -offsetDistance)
            moveGroup(largeMacbookRef.current, 0)

            fadeMeshes(smallMacbookRef.current, 0)
            fadeMeshes(largeMacbookRef.current, 1)
        } else {
            moveGroup(smallMacbookRef.current, 0)
            moveGroup(largeMacbookRef.current, offsetDistance)

            fadeMeshes(smallMacbookRef.current, 1)
            fadeMeshes(largeMacbookRef.current, 0)
        }
    },[scale])

    const controlsConfig={
        snap: true,
        speed:1,
        zoom:1,
        azimuth:[-Infinity,-Infinity],
        config:{mass:1, tension:0, friction:26},
    }


    return (
        <>
        <PresentationControls>
            <group ref={largeMacbookRef}>
                <MacbookModel16 scale={isMobile ?  0.05 : 0.08} />
            </group>
        </PresentationControls>


            <PresentationControls >
                <group ref={smallMacbookRef}>
                    <MacbookModel14 scale={isMobile ?  0.03 : 0.06} />
                </group>
            </PresentationControls>
        </>
    )
}
export default ModelSwitcher
