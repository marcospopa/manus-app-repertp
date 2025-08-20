import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import SetlistModal from '../components/SetlistModal';
import ConfirmModal from '../components/ConfirmModal';

const Setlists = () => {
  const { setlists, deleteSetlist, songs } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [setlistModal, setSetlistModal] = useState({ isOpen: false, mode: 'create', setlist: null });
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, setlist: null });

  const filteredSetlists = setlists.filter(setlist =>
    setlist.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    setlist.ocasion?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateSetlist = () => {
    setSetlistModal({ isOpen: true, mode: 'create', setlist: null });
  };

  const handleViewSetlist = (setlist) => {
    setSetlistModal({ isOpen: true, mode: 'view', setlist });
  };

  const handleEditSetlist = (setlist) => {
    setSetlistModal({ isOpen: true, mode: 'edit', setlist });
  };

  const handleDeleteSetlist = (setlist) => {
    setConfirmModal({ isOpen: true, setlist });
  };

  const confirmDelete = () => {
    if (confirmModal.setlist) {
      deleteSetlist(confirmModal.setlist.id);
      setConfirmModal({ isOpen: false, setlist: null });
    }
  };

  const closeSetlistModal = () => {
    setSetlistModal({ isOpen: false, mode: 'create', setlist: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, setlist: null });
  };

  const getSongTitles = (songIds) => {
    if (!songIds || songIds.length === 0) return 'Sin canciones';
    return songIds.map(id => {
      const song = songs.find(s => s.id === id);
      return song ? song.titulo : 'Canción no encontrada';
    }).join(', ');
  };

  const calculateTotalDuration = (songIds) => {
    if (!songIds || songIds.length === 0) return '0:00';
    
    let totalMinutes = 0;
    songIds.forEach(id => {
      const song = songs.find(s => s.id === id);
      if (song && song.duracion) {
        const [minutes, seconds] = song.duracion.split(':').map(Number);
        totalMinutes += minutes + (seconds / 60);
      }
    });
    
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.round(totalMinutes % 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getOccasionColor = (ocasion) => {
    switch (ocasion) {
      case 'Servicio Regular': return '#93DA97';
      case 'Evento Especial': return '#5E936C';
      case 'Navidad': return '#3E5F44';
      case 'Pascua': return '#E8FFD7';
      case 'Bautismo': return '#93DA97';
      default: return '#93DA97';
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#3E5F44' }}>📋 Gestión de Setlists</h1>
        <p className="text-gray-600">Organiza y administra las listas de canciones para servicios y eventos</p>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Buscar setlist o ocasión..."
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
          onClick={handleCreateSetlist}
          className="text-white px-6 py-3 rounded-xl transition duration-200 shadow-md font-medium hover:opacity-90"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          ➕ Crear Nuevo Setlist
        </button>
      </div>

      {/* Setlists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredSetlists.length === 0 ? (
          <div className="col-span-full py-12 text-center text-gray-500">
            {searchTerm ? 'No se encontraron setlists que coincidan con la búsqueda.' : 'No hay setlists creados.'}
          </div>
        ) : (
          filteredSetlists.map((setlist) => (
            <div 
              key={setlist.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden transition duration-200 hover:shadow-xl"
              style={{ borderColor: '#93DA97', borderWidth: '1px' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              {/* Card Header */}
              <div 
                className="p-4"
                style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3"
                      style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
                    >
                      📋
                    </div>
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: '#3E5F44' }}>{setlist.nombre}</h3>
                      {setlist.ocasion && (
                        <span 
                          className="inline-block text-xs px-2 py-1 rounded-full font-medium text-white mt-1"
                          style={{ backgroundColor: getOccasionColor(setlist.ocasion) }}
                        >
                          {setlist.ocasion}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                {setlist.descripcion && (
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{setlist.descripcion}</p>
                )}
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <span className="mr-2">🎵</span>
                    <span>{setlist.cancionesId ? setlist.cancionesId.length : 0} canciones</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <span className="mr-2">⏱️</span>
                    <span>{calculateTotalDuration(setlist.cancionesId)}</span>
                  </div>
                  {setlist.fecha_creacion && (
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">📅</span>
                      <span>Creado: {new Date(setlist.fecha_creacion).toLocaleDateString('es-ES')}</span>
                    </div>
                  )}
                </div>

                {/* Song Preview */}
                {setlist.cancionesId && setlist.cancionesId.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">CANCIONES:</p>
                    <div className="text-sm text-gray-700 max-h-20 overflow-y-auto">
                      {setlist.cancionesId.slice(0, 3).map((songId, index) => {
                        const song = songs.find(s => s.id === songId);
                        return (
                          <div key={songId} className="flex items-center mb-1">
                            <span className="text-xs text-gray-400 mr-2">{index + 1}.</span>
                            <span className="truncate">{song ? song.titulo : 'Canción no encontrada'}</span>
                          </div>
                        );
                      })}
                      {setlist.cancionesId.length > 3 && (
                        <div className="text-xs text-gray-400 mt-1">
                          +{setlist.cancionesId.length - 3} más...
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-between space-x-2">
                  <button 
                    onClick={() => handleViewSetlist(setlist)}
                    className="flex-1 px-3 py-2 rounded-lg text-sm transition duration-150"
                    style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                  >
                    👁️ Ver
                  </button>
                  <button 
                    onClick={() => handleEditSetlist(setlist)}
                    className="flex-1 px-3 py-2 rounded-lg text-sm transition duration-150"
                    style={{ backgroundColor: '#93DA97', color: '#3E5F44' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
                  >
                    ✏️ Editar
                  </button>
                  <button 
                    onClick={() => handleDeleteSetlist(setlist)}
                    className="flex-1 bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm hover:bg-red-200 transition duration-150"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">📋</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#3E5F44' }}>Total Setlists</p>
              <p className="text-2xl font-bold" style={{ color: '#3E5F44' }}>{setlists.length}</p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #93DA97, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🎵</div>
            <div>
              <p className="text-sm font-medium text-white">Total Canciones</p>
              <p className="text-2xl font-bold text-white">
                {setlists.reduce((total, setlist) => total + (setlist.cancionesId ? setlist.cancionesId.length : 0), 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">⏱️</div>
            <div>
              <p className="text-sm font-medium text-white">Duración Promedio</p>
              <p className="text-2xl font-bold text-white">
                {setlists.length > 0 ? 
                  Math.round(setlists.reduce((total, setlist) => {
                    const duration = calculateTotalDuration(setlist.cancionesId);
                    const minutes = parseInt(duration.replace(/[^\d]/g, '')) || 0;
                    return total + minutes;
                  }, 0) / setlists.length) + 'm' : '0m'
                }
              </p>
            </div>
          </div>
        </div>

        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #3E5F44, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🎭</div>
            <div>
              <p className="text-sm font-medium text-white">Ocasiones</p>
              <p className="text-2xl font-bold text-white">
                {new Set(setlists.map(s => s.ocasion).filter(Boolean)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <SetlistModal
        isOpen={setlistModal.isOpen}
        onClose={closeSetlistModal}
        mode={setlistModal.mode}
        setlist={setlistModal.setlist}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmDelete}
        title="🗑️ Eliminar Setlist"
        message={`¿Estás seguro de que deseas eliminar el setlist "${confirmModal.setlist?.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default Setlists;

