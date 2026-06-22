import { StrictMode } from "react"; // import React strict mode wrapper
import { createRoot } from "react-dom/client"; // import React DOM createRoot API
import App from "./App.jsx"; // import main App component
import "./index.css"; // import global CSS styles

createRoot(document.getElementById("root")).render( // mount the React app into the DOM
  <StrictMode> {/* enable additional checks in development */}
    <App /> {/* render the App component */}
  </StrictMode>,
);
