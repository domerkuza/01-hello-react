import React from 'react'

export class Toto extends React.Component {
    
   
  
    render() {
        function add(a,b){
          const ad= a+b;
          const so=a-b;
          const mu=a*b;
          const di=a/b;
          return {ad,so,mu,di}
        } 
        const {ad,so,mu,di}=add(8,6);
    return (
        <>
        <p>{ad}</p>
        <p>{so}</p>
        <p>{mu}</p>
        <p>{di}</p>
 <div>TotoToto</div>
      <div>TotoToto66</div>
      <button type="button" className="btn btn-sm btn-outline-secondary">Ajouter au panier</button>




        </>
     
    )
  }
}

export default Toto