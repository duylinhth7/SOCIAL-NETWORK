import logo from './logo.svg';
import './App.css';
import { Routes, Route, Navigate } from "react-router-dom";
import LayoutDefault from './layouts/layoutDefault';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgetPassword from './pages/ForgetPassword';
import OtpPassword from './pages/OtpPassword';
import ResetPassword from './pages/ResetPassword';
import socket from './socket';
import { useContext, useEffect } from 'react';
import Notification from './pages/Notification';
import PostDetail from './pages/PostDetail';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import NotFound from './pages/NotFound';
import Message from './pages/Message';
import AuthContext from './contexts/AuthContext';

//tesst
function App() {
  useEffect(() => {
    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);
  const {user} = useContext(AuthContext);
  console.log(user);
  
  return (
    <>
      <Routes>
        {/* Các trang không cần login */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/forget-password/otp/:email" element={<OtpPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Các trang cần login */}
        <Route
          path="/"
          element={user ? <LayoutDefault /> : <Navigate to="/login" />}
        >
          <Route path="/" element={<Home />} />
          <Route path="/notification" element={<Notification />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/messages/*" element={<Message />} />
          <Route path="/messages/c/:roomId" element={<Message />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

    </>
  );
}

export default App;
