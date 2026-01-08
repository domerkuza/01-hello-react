import React, { Component } from 'react'

export class C202 extends Component {

render() {
    function add(a,b){
        const ad= a+b;
        const so=a-b;
        const mu=a*b;
        const di=a/b;
        return [ad,so,mu,di]
      } 
      const [ad,so,mu,di]=add(8,6);


    return (
     
      <div>
<p>{ad}</p>
<p>{so}</p>
<button className="btn btn-danger">danger</button>


      </div>
    )
  }
}

export default C202