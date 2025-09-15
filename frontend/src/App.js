import React, { useContext } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Navbar from './components/Common/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Feedback from './pages/Feedback';
import Admin from './pages/Admin';
import ProtectedRoute from './components/Common/ProtectedRoute';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <Router>
      <Navbar user={user} onLogout={logout} />
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/login">
          <Login onLogin={login} />
        </Route>
        <Route path="/signup">
          <Signup />
        </Route>
        <ProtectedRoute path="/profile" user={user}>
          <Profile />
        </ProtectedRoute>
        <ProtectedRoute path="/feedback" user={user}>
          <Feedback />
        </ProtectedRoute>
        <ProtectedRoute path="/admin" user={user && user.role === 'admin'}>
          <Admin />
        </ProtectedRoute>
      </Switch>
    </Router>
  );
}

export default App;