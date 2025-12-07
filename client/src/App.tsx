import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Discovery from './pages/Discovery';
import CongregationHub from './pages/CongregationHub';

import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';

import CreateCongregation from './pages/CreateCongregation';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
                    <Routes>
                        <Route path="/" element={<Discovery />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/create-congregation" element={<CreateCongregation />} />
                        <Route path="/congregation/:id/*" element={<CongregationHub />} />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
