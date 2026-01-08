import React from 'react'

export default function Element(props) {
  return (
    <li style={{color:props.couleur}}>{props.valeur}</li>
  )
}
