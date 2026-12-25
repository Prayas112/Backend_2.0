import "./App.css"
import { RouterProvider } from "react-router"
import { routes } from "react-router"


const App = () => {
  return (
    <>
    <RouterProvider router = {routes}/>
    </>
  )
}

export default App
