import { RouterProvider } from "react-router";
import { routes } from "./router";
import "./assets/style.css";
import MessageToast from "./components/MessageToast";

function App() {
  return (
    <>
      <MessageToast />
      <RouterProvider router={routes} />
    </>
  );
}
export default App;
