import React, { useState } from 'react'
import AccordionItem from './AccordionItem'
type Item = {
    id: number,
    title: string,
    content: string,
}
type Props = {
    item: Item[],
    allowMultiple?: boolean
}
const AccordionWrapper = ({ item, allowMultiple = false }: Props) => {
    const [openIds, setOpenIds] = useState<number[]>([])
    const toggleItem = (id: number) => {
        setOpenIds((prev)=>{
            if(allowMultiple){
                return prev.includes(id)? prev.filter((item)=>item!=id) : [...prev,id]
            }
            return prev.includes(id)? prev.filter((item)=>item!=id) : [id]
            
        })
    }
    return (
        <div>
            {item?.map((item: Item) => {
                return (
                    <AccordionItem
                        key={item.id}
                        title={item.title}
                        isOpen={openIds.includes(item.id)}
                        onToggle={() => toggleItem(item.id)}
                    >
                        {item.content}
                    </AccordionItem>
                )
            })}
        </div>
    )
}

export default AccordionWrapper