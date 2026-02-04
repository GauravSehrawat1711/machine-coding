import React from 'react'
import AccordionWrapper from '../components/Accordion/Accordion'
import { AccordianData } from '../constant'
const Accordion = () => {
    
    return (
        <>
         <h1>Accordion</h1>
        <AccordionWrapper 
        item={AccordianData}
        allowMultiple={false}
        />
        </>
    )
}

export default Accordion