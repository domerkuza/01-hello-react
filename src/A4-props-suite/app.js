import React from "react";
import ListeElements from "./ListeElements.js";
import C1 from "./C1.JSX";
var villes=["casa","oujda","marrakech","tanger","settat"]
function App() {
    return (<>
    <ListeElements tab={villes} cl={"red"}></ListeElements>
    <C1 nom3="reda"></C1>
    </>
    );
  }
  
  export default App;