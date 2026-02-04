import React, { useState } from 'react'
import MultiSelect from '../components/MultiSelect/MultiSelect'

const options = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Angular', value: 'angular' },
  { label: 'Svelte', value: 'svelte' },
];

export const MultiSelectDropDown = () => {
  const [selectedValues,setSelectedValues] = useState<string[]>([])
  const onChange = (val :string[]) =>{
    setSelectedValues(val)
  }
  return (
    <div><MultiSelect options={options} value={selectedValues} onChange={onChange}/></div>
  )
}
