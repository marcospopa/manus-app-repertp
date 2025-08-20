
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Sidebar from './components/Sidebar';
import Members from './pages/Members';
import Teams from './pages/Teams';
import Songs from './pages/Songs';
import Setlists from './pages/Setlists';
import Rehearsals from './pages/Rehearsals';
import Events from './pages/Events';
import './App.css';

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="flex h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-50">
          <Sidebar />
          <div className="flex-1 p-8 overflow-y-auto">
            <Routes>
              <Route path="/members" element={<Members />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/songs" element={<Songs />} />
              <Route path="/setlists" element={<Setlists />} />
              <Route path="/rehearsals" element={<Rehearsals />} />
              <Route path="/events" element={<Events />} />
              <Route path="/" element={<Members />} /> {/* Default route */}
            </Routes>
          </div>
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;


