import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import SongModal from '../components/SongModal';
import ConfirmModal from '../components/ConfirmModal';

const Songs = () => {
  const { songs, deleteSong } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [songModal, setSongModal] = useState({ isOpen: false, mode: 'create', song: null });
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, song: null });

  const filteredSongs = songs.filter(song =>
    song.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artista.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateSong = () => {
    setSongModal({ isOpen: true, mode: 'create', song: null });
  };

  const handleViewSong = (song) => {
    setSongModal({ isOpen: true, mode: 'view', song });
  };

  const handleEditSong = (song) => {
    setSongModal({ isOpen: true, mode: 'edit', song });
  };

  const handleDeleteSong = (song) => {
    setConfirmModal({ isOpen: true, song });
  };

  const confirmDelete = () => {
    if (confirmModal.song) {
      deleteSong(confirmModal.song.id);
      setConfirmModal({ isOpen: false, song: null });
    }
  };

  const closeSongModal = () => {
    setSongModal({ isOpen: false, mode: 'create', song: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, song: null });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Fácil': return '#93DA97';
      case 'Intermedio': return '#5E936C';
      case 'Difícil': return '#3E5F44';
      default: return '#93DA97';
    }
  };

  const getDurationMinutes = (duration) => {
    const [minutes, seconds] = duration.split(':').map(Number);
    return minutes + (seconds > 30 ? 1 : 0);
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#3E5F44' }}>🎶 Gestión de Canciones</h1>
        <p className="text-gray-600">Administra el repertorio de canciones del ministerio de alabanza</p>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Buscar canción o artista..."
            className="w-full p-3 pl-4 pr-10 border-2 rounded-xl focus:outline-none bg-white shadow-sm"
            style={{ 
              borderColor: '#93DA97',
              focusBorderColor: '#5E936C'
            }}
            onFocus={(e) => e.target.style.borderColor = '#5E936C'}
            onBlur={(e) => e.target.style.borderColor = '#93DA97'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={handleCreateSong}
          className="text-white px-6 py-3 rounded-xl transition duration-200 shadow-md font-medium hover:opacity-90"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          ➕ Agregar Nueva Canción
        </button>
      </div>

      {/* Songs Table */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden" style={{ borderColor: '#93DA97', borderWidth: '1px' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}>
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Título
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Artista
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Género
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Duración
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Dificultad
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Tono
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSongs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-500">
                    {searchTerm ? 'No se encontraron canciones que coincidan con la búsqueda.' : 'No hay canciones registradas.'}
                  </td>
                </tr>
              ) : (
                filteredSongs.map((song, index) => (
                  <tr key={song.id} className={`transition duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8FFD7'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f9fafb'}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3"
                          style={{ background: 'linear-gradient(to right, #5E936C, #93DA97)' }}
                        >
                          🎵
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">{song.titulo}</span>
                          {song.letra_disponible && (
                            <div className="text-xs text-green-600">📄 Letra disponible</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{song.artista}</td>
                    <td className="py-4 px-6">
                      <span 
                        className="inline-block text-xs px-2 py-1 rounded-full font-medium"
                        style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                      >
                        {song.genero}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{song.duracion}</td>
                    <td className="py-4 px-6">
                      <span 
                        className="inline-block text-xs px-2 py-1 rounded-full font-medium text-white"
                        style={{ backgroundColor: getDifficultyColor(song.dificultad) }}
                      >
                        {song.dificultad}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-mono text-sm font-semibold" style={{ color: '#5E936C' }}>
                        {song.tono}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center space-x-2">
                        <button 
                          onClick={() => handleViewSong(song)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                        >
                          👁️ Ver
                        </button>
                        <button 
                          onClick={() => handleEditSong(song)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#93DA97', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
                        >
                          ✏️ Editar
                        </button>
                        <button 
                          onClick={() => handleDeleteSong(song)}
                          className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition duration-150"
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🎵</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#3E5F44' }}>Total Canciones</p>
              <p className="text-2xl font-bold" style={{ color: '#3E5F44' }}>{songs.length}</p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #93DA97, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">⏱️</div>
            <div>
              <p className="text-sm font-medium text-white">Duración Total</p>
              <p className="text-2xl font-bold text-white">
                {songs.reduce((total, song) => total + getDurationMinutes(song.duracion), 0)} min
              </p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">📄</div>
            <div>
              <p className="text-sm font-medium text-white">Con Letra</p>
              <p className="text-2xl font-bold text-white">
                {songs.filter(s => s.letra_disponible).length}
              </p>
            </div>
          </div>
        </div>

        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #3E5F44, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🎼</div>
            <div>
              <p className="text-sm font-medium text-white">Géneros</p>
              <p className="text-2xl font-bold text-white">
                {new Set(songs.map(s => s.genero)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <SongModal
        isOpen={songModal.isOpen}
        onClose={closeSongModal}
        mode={songModal.mode}
        song={songModal.song}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmDelete}
        title="🗑️ Eliminar Canción"
        message={`¿Estás seguro de que deseas eliminar "${confirmModal.song?.titulo}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default Songs;

