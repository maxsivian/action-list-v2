// App.js

import './App.css'
import Navbar from './components/Navbar'
import Loading from './components/Loading';
import SyncDataAcrossTabs from './components/SyncDataAcrossTabs';
import LoadingBarComponent from './components/LoadingBar';

// import Home from './components/Home';
// import About from './components/About'
// import TaskInputContainer from './components/TaskInputContainer'
// import TasksDisplayContainer from './components/TasksDisplayContainer'
// import UpdateTaskPopUp from './components/UpdateTaskPopUp'
// import ToTopButton from './components/ToTopButton';

import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import { Suspense, lazy } from 'react';



const Home = lazy(() => import('./components/Home'));
const About = lazy(() => import('./components/About'));
const NotFound = lazy(() => import('./components/NotFound'));
// const TaskInputContainer = lazy(() => import('./components/TaskInputContainer'));
// const TasksDisplayContainer = lazy(() => import('./components/TasksDisplayContainer'));
// const UpdateTaskPopUp = lazy(() => import('./components/UpdateTaskPopUp'));
// const ToTopButton = lazy(() => import('./components/ToTopButton'));



function Layout() {
  return (
    <>
      <SyncDataAcrossTabs />
      <LoadingBarComponent />
      <Navbar />
      <Suspense fallback={<Loading />}>
        <Outlet />
      </Suspense>
    </>
  );
}


function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <Home />
          ),
        },
        {
          path: 'about',
          // path: '/about', //both works
          element: (
            <About />
          ),
        },
        {
          path: '*',
          element: (
            <NotFound />
          ),
        },
      ],
    },
  ],
{
  // basename: "/action-list-v2/"
});

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
