// import React, { useState, useEffect } from "react";
// // import "./Routes/Router";
// // import "./Components/Guests";
import GetParty from "./Routes/Router";

// function App() {
//   // const [guests, setGuests] = useState();

//   return (
//     <>
//       <h1>Hello</h1>
//     </>
//   );
// }

// export default App();

import React from "react";

export default function App() {
  const { party, loading, error } = GetParty(
    "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2505-ftb-ct-web-pt/guests"
  );

  console.log(party);
  console.log("loading", loading);
  console.log("error", error);
  return <div>App</div>;
}
