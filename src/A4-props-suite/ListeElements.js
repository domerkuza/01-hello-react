import React from 'react'
import Element from './Element'
export default function ListeElements(props) {
  return (
    <ul>
      {
        props.tab.map(function(elem,i){
            return <Element key={i} valeur={elem} couleur={props.cl}></Element>
        })
      }
    </ul>
  )
}
