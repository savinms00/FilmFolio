import React from 'react';
import Home from './Pages/Home';
import Movies from './Pages/Movies';
import MovieDetails from './Pages/MovieDetails';
import SeatLayout from './Pages/SeatLayout';
import MyBookings from './Pages/MyBookings';
import Favourite from './Pages/Favourite';
import Navbar from './Components/Navbar';
import { Routes, Route, useLocation } from 'react-router-dom';
import Footer from './Components/Footer';
import {Toaster} from 'react-hot-toast';
import Layout from './Pages/admin/Layout';
import Dashboard from './Pages/admin/Dashboard';
import AddShow from './Pages/admin/AddShow';
import ListShows from './Pages/admin/ListShows';
import ListBooking from './Pages/admin/ListBooking';
import { useAppContext } from './context/AppContext';
import { SignIn } from '@clerk/clerk-react';


const App = () => {

  const isAdminRoute=useLocation().pathname.startsWith('/admin');
  const {user}= useAppContext()
  return (
    <>
      <Toaster/>
      
      {!isAdminRoute && <Navbar/>}
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Movies" element={<Movies/>}/>
        <Route path="/movies/:id" element={<MovieDetails/>}/>
        <Route path="/movies/:id/:date" element={<SeatLayout/>}/>
        <Route path="/my-bookings" element={<MyBookings/>}/>
        <Route path="/favourite" element={<Favourite/>}/>
        <Route path='/admin/*' element={user ? <Layout/> : (
          <div className='min-h-screen flex justify-center items-center'>
            <SignIn fallbackRedirectUrl={'/admin'}/> 
          </div>
        )}>
          <Route index element={<Dashboard/>}/>
          <Route path='add-shows' element={<AddShow/>}/>
          <Route path='list-shows' element={<ListShows/>}/>
          <Route path='list-bookings' element={<ListBooking/>}/>


        </Route>
      </Routes>
      {!isAdminRoute && <Footer/>}
    </>
  )
}

export default App