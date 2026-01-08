import './App.css'
import { Provider } from 'react-redux'

import { store } from './store'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Products from './pages/Products'
import Home from './pages/Home'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      { path: "", element: <Home/> },
      {path: "products", element: <Products /> }
    ]
  }
])

function App() {

  return (
    <>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
    </>
  )
}

export default App
