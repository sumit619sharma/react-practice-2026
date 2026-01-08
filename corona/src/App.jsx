import './App.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout'
import CoronaDosa from './components/CoronaDosa'
import DoesTwo from './components/DoesTwo'
import DoseOne from './components/DoseOne'
import DoseThree from './components/DoseThree'
import { store } from './redux/store'
import { Provider } from 'react-redux'
function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path:"", element:<CoronaDosa />
        },
        {
          path:"dose-one", element:<DoseOne />
        },
        {
          path:"dose-two", element:<DoesTwo />
        },  
        {
          path:"dose-three", element:<DoseThree />
        }
      ]
    }
  ]);

  return (
    <>
    <Provider store={store}>
    <RouterProvider router={router} />
    </Provider>
    </>
  )
}

export default App
