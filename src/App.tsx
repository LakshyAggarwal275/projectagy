import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';
import PostTask from './pages/PostTask';
import TaskDetail from './pages/TaskDetail';
import Profile from './pages/Profile';
import Landing from './pages/Landing';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import { useAuthStore } from './stores/authStore';
import { useEffect } from 'react';
import NearbyTasks from './pages/NearbyTasks';

function App() {
  const { initializeDemo } = useAuthStore();

  useEffect(() => {
    // Initialize demo data on load
    initializeDemo();
  }, [initializeDemo]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/post-task" element={<PostTask />} />
          <Route path="/nearby-tasks" element={<NearbyTasks />} />
          <Route path="/task/:id" element={<TaskDetail />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
