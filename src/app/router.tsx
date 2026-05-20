import { createBrowserRouter } from 'react-router-dom'
import { AboutPage } from '../pages/about-page'
import { HomePage } from '../pages/home-page'
import App from '../App'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
    ],
  },
])
