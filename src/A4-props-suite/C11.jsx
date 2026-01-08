import React from 'react'
import C111 from './C111'
export default function C11(nom2) {
  return (
    <fieldset>
        <legend>Composant C11 Nom:{nom2} </legend>
        <C111 nom1={nom2}></C111>
    </fieldset>
  )
}
