import React from 'react'
import C11 from './C11'
export default function C1(nom3) {
  return (
    <fieldset>
           <legend>Composant C11 Nom:{nom3} </legend>
           <C11 nom2={nom3}></C11>
       </fieldset>
  )
}
