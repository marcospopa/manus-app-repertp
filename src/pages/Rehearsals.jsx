import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import RehearsalModal from '../components/RehearsalModal';
import ConfirmModal from '../components/ConfirmModal';

const Rehearsals = () => {
  const { rehearsals, deleteRehearsal, teams, songs } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [rehearsalModal, setRehearsalModal] = useState({ isOpen: false, mode: 'create', rehearsal: null });
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, rehearsal: null });

  const filteredRehearsals = rehearsals.filter(rehearsal =>
    rehearsal.lugar.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teams.find(t => t.id === rehearsal.equipoId)?.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateRehearsal = () => {
    setRehearsalModal({ isOpen: true, mode: 'create', rehearsal: null });
  };

  const handleViewRehearsal = (rehearsal) => {
    setRehearsalModal({ isOpen: true, mode: 'view', rehearsal });
  };

  const handleEditRehearsal = (rehearsal) => {
    setRehearsalModal({ isOpen: true, mode: 'edit', rehearsal });
  };

  const handleDeleteRehearsal = (rehearsal) => {
    setConfirmModal({ isOpen: true, rehearsal });
  };

  const confirmDelete = () => {
    if (confirmModal.rehearsal) {
      deleteRehearsal(confirmModal.rehearsal.id);
      setConfirmModal({ isOpen: false, rehearsal: null });
    }
  };

  const closeRehearsalModal = () => {
    setRehearsalModal({ isOpen: false, mode: 'create', rehearsal: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, rehearsal: null });
  };

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.nombre : 'Equipo no encontrado';
  };

  const getSongTitles = (songIds) => {
    if (!songIds || songIds.length === 0) return 'Sin canciones';
    return songIds.map(id => {
      const song = songs.find(s => s.id === id);
      return song ? song.titulo : 'Canción no encontrada';
    }).join(', ');
  };

  const getStatusColor = (fecha, hora) => {
    const rehearsalDateTime = new Date(`${fecha}T${hora}`);
    const now = new Date();
    
    if (rehearsalDateTime < now) {
      return '#93DA97'; // Verde claro - Completado
    } else if (rehearsalDateTime.getTime() - now.getTime() < 24 * 60 * 60 * 1000) {
      return '#5E936C'; // Verde medio - Próximo (menos de 24h)
    } else {
      return '#E8FFD7'; // Verde muy claro - Programado
    }
  };

  const getStatusText = (fecha, hora) => {
    const rehearsalDateTime = new Date(`${fecha}T${hora}`);
    const now = new Date();
    
    if (rehearsalDateTime < now) {
      return 'Completado';
    } else if (rehearsalDateTime.getTime() - now.getTime() < 24 * 60 * 60 * 1000) {
      return 'Próximo';
    } else {
      return 'Programado';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#3E5F44' }}>🎤 Gestión de Ensayos</h1>
        <p className="text-gray-600">Programa y administra los ensayos del ministerio de alabanza</p>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Buscar por lugar o equipo..."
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
          onClick={handleCreateRehearsal}
          className="text-white px-6 py-3 rounded-xl transition duration-200 shadow-md font-medium hover:opacity-90"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          ➕ Programar Nuevo Ensayo
        </button>
      </div>

      {/* Rehearsals Table */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden" style={{ borderColor: '#93DA97', borderWidth: '1px' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}>
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Fecha y Hora
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Lugar
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Equipo
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Canciones
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Estado
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredRehearsals.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-500">
                    {searchTerm ? 'No se encontraron ensayos que coincidan con la búsqueda.' : 'No hay ensayos programados.'}
                  </td>
                </tr>
              ) : (
                filteredRehearsals.map((rehearsal, index) => (
                  <tr key={rehearsal.id} className={`transition duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8FFD7'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f9fafb'}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3"
                          style={{ background: 'linear-gradient(to right, #5E936C, #93DA97)' }}
                        >
                          📅
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{formatDate(rehearsal.fecha)}</div>
                          <div className="text-sm text-gray-600">{formatTime(rehearsal.hora)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <span className="text-lg mr-2">📍</span>
                        <span className="text-gray-700">{rehearsal.lugar}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span 
                        className="inline-block text-xs px-2 py-1 rounded-full font-medium"
                        style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                      >
                        {getTeamName(rehearsal.equipoId)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-700 max-w-xs truncate">
                        {getSongTitles(rehearsal.cancionesId)}
                      </div>
                      {rehearsal.cancionesId && rehearsal.cancionesId.length > 0 && (
                        <div className="text-xs text-gray-500">
                          {rehearsal.cancionesId.length} canción{rehearsal.cancionesId.length !== 1 ? 'es' : ''}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <span 
                        className="inline-block text-xs px-2 py-1 rounded-full font-medium text-white"
                        style={{ backgroundColor: getStatusColor(rehearsal.fecha, rehearsal.hora) }}
                      >
                        {getStatusText(rehearsal.fecha, rehearsal.hora)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center space-x-2">
                        <button 
                          onClick={() => handleViewRehearsal(rehearsal)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                        >
                          👁️ Ver
                        </button>
                        <button 
                          onClick={() => handleEditRehearsal(rehearsal)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#93DA97', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
                        >
                          ✏️ Editar
                        </button>
                        <button 
                          onClick={() => handleDeleteRehearsal(rehearsal)}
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
            <div className="text-3xl mr-4">🎤</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#3E5F44' }}>Total Ensayos</p>
              <p className="text-2xl font-bold" style={{ color: '#3E5F44' }}>{rehearsals.length}</p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #93DA97, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">⏰</div>
            <div>
              <p className="text-sm font-medium text-white">Próximos</p>
              <p className="text-2xl font-bold text-white">
                {rehearsals.filter(r => {
                  const rehearsalDateTime = new Date(`${r.fecha}T${r.hora}`);
                  return rehearsalDateTime > new Date();
                }).length}
              </p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">✅</div>
            <div>
              <p className="text-sm font-medium text-white">Completados</p>
              <p className="text-2xl font-bold text-white">
                {rehearsals.filter(r => {
                  const rehearsalDateTime = new Date(`${r.fecha}T${r.hora}`);
                  return rehearsalDateTime < new Date();
                }).length}
              </p>
            </div>
          </div>
        </div>

        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #3E5F44, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🏢</div>
            <div>
              <p className="text-sm font-medium text-white">Lugares</p>
              <p className="text-2xl font-bold text-white">
                {new Set(rehearsals.map(r => r.lugar)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <RehearsalModal
        isOpen={rehearsalModal.isOpen}
        onClose={closeRehearsalModal}
        mode={rehearsalModal.mode}
        rehearsal={rehearsalModal.rehearsal}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmDelete}
        title="🗑️ Eliminar Ensayo"
        message={`¿Estás seguro de que deseas eliminar el ensayo del ${confirmModal.rehearsal?.fecha} en ${confirmModal.rehearsal?.lugar}? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default Rehearsals;

