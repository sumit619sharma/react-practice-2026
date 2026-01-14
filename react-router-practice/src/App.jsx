
import {RouterProvider, createBrowserRouter} from "react-router-dom"
import Layout from './Components/Layout'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
import User from './Components/User'
import NotFound from './Components/NotFound'
import ProtectedRoute from './Components/ProtectedRoute'
import Products from "./pages/Products"
import DynamicCircle from "./Components/DynamicCircle"
import Profile from "./pages/Profile"
import { Provider } from 'react-redux'

import store from './store'
import { Profiler } from "react"
import Posts from "./pages/Posts"
import Rating from "./Components/Rating"
import TrafficLight from "./Components/TrafficLight"
import Accordian from "./pages/Accordian"

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout/>,
      children: [
        {
          path: "",
          element: <Home/>

        },
         {
          path: "about",
          element: <About/>
        },
        {
          path: "contact",
          element: <Contact/>
        },
        {
          path: "user/:userId",
          element: 
          <ProtectedRoute>
            <User/>
          </ProtectedRoute>
        },
        {
          path: "products",
          element: <Products/>
        },
        {
          path: "circle",
          element: <DynamicCircle/>
        },
        {
          path: "profile",
          element: <Profile />
        },
        {
          path: "posts",
          element: <Posts/>
        },
        {
          path: "rating",
          element: <Rating/>
        },
        {
          path:"traffic-light",
          element: <TrafficLight/>
        },
        {
          path: "accordian",
          element: <Accordian/>
        }
        ,{
          path: "*",
          element: <NotFound/>
        }
      ]
    }
  ]);

  return (
    <>
    <Provider  store={store}>
     <RouterProvider router={router}/>
    </Provider>
    </>
  )
}

export default App
