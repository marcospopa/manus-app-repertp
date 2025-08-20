import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import EventModal from '../components/EventModal';
import ConfirmModal from '../components/ConfirmModal';

const Events = () => {
  const { events, deleteEvent, teams } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [eventModal, setEventModal] = useState({ isOpen: false, mode: 'create', event: null });
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, event: null });

  const filteredEvents = events.filter(event =>
    event.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.lugar.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.tipo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateEvent = () => {
    setEventModal({ isOpen: true, mode: 'create', event: null });
  };

  const handleViewEvent = (event) => {
    setEventModal({ isOpen: true, mode: 'view', event });
  };

  const handleEditEvent = (event) => {
    setEventModal({ isOpen: true, mode: 'edit', event });
  };

  const handleDeleteEvent = (event) => {
    setConfirmModal({ isOpen: true, event });
  };

  const confirmDelete = () => {
    if (confirmModal.event) {
      deleteEvent(confirmModal.event.id);
      setConfirmModal({ isOpen: false, event: null });
    }
  };

  const closeEventModal = () => {
    setEventModal({ isOpen: false, mode: 'create', event: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, event: null });
  };

  const getEventTypeColor = (tipo) => {
    switch (tipo) {
      case 'Servicio Regular': return '#93DA97';
      case 'Evento Especial': return '#5E936C';
      case 'Conferencia': return '#3E5F44';
      case 'Concierto': return '#E8FFD7';
      default: return '#93DA97';
    }
  };

  const getStatusColor = (fecha, hora) => {
    const eventDateTime = new Date(`${fecha}T${hora}`);
    const now = new Date();
    
    if (eventDateTime < now) {
      return '#93DA97'; // Verde claro - Completado
    } else if (eventDateTime.getTime() - now.getTime() < 7 * 24 * 60 * 60 * 1000) {
      return '#5E936C'; // Verde medio - Próximo (menos de 7 días)
    } else {
      return '#E8FFD7'; // Verde muy claro - Programado
    }
  };

  const getStatusText = (fecha, hora) => {
    const eventDateTime = new Date(`${fecha}T${hora}`);
    const now = new Date();
    
    if (eventDateTime < now) {
      return 'Completado';
    } else if (eventDateTime.getTime() - now.getTime() < 7 * 24 * 60 * 60 * 1000) {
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

  const getTeamNames = (teamIds) => {
    if (!teamIds || teamIds.length === 0) return 'Sin equipos asignados';
    return teamIds.map(id => {
      const team = teams.find(t => t.id === id);
      return team ? team.nombre : 'Equipo no encontrado';
    }).join(', ');
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#3E5F44' }}>📅 Gestión de Eventos</h1>
        <p className="text-gray-600">Organiza y administra los eventos del ministerio de alabanza</p>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Buscar evento, lugar o tipo..."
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
          onClick={handleCreateEvent}
          className="text-white px-6 py-3 rounded-xl transition duration-200 shadow-md font-medium hover:opacity-90"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          ➕ Crear Nuevo Evento
        </button>
      </div>

      {/* Events Table */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden" style={{ borderColor: '#93DA97', borderWidth: '1px' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}>
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Evento
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Fecha y Hora
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Lugar
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Tipo
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Equipos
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
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-500">
                    {searchTerm ? 'No se encontraron eventos que coincidan con la búsqueda.' : 'No hay eventos programados.'}
                  </td>
                </tr>
              ) : (
                filteredEvents.map((event, index) => (
                  <tr key={event.id} className={`transition duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8FFD7'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f9fafb'}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3"
                          style={{ background: 'linear-gradient(to right, #5E936C, #93DA97)' }}
                        >
                          🎪
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{event.nombre}</div>
                          {event.descripcion && (
                            <div className="text-sm text-gray-600 max-w-xs truncate">{event.descripcion}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">{formatDate(event.fecha)}</div>
                        <div className="text-sm text-gray-600">{formatTime(event.hora)}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <span className="text-lg mr-2">📍</span>
                        <span className="text-gray-700">{event.lugar}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span 
                        className="inline-block text-xs px-2 py-1 rounded-full font-medium text-white"
                        style={{ backgroundColor: getEventTypeColor(event.tipo) }}
                      >
                        {event.tipo || 'Sin tipo'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-700 max-w-xs truncate">
                        {getTeamNames(event.equiposId)}
                      </div>
                      {event.equiposId && event.equiposId.length > 0 && (
                        <div className="text-xs text-gray-500">
                          {event.equiposId.length} equipo{event.equiposId.length !== 1 ? 's' : ''}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <span 
                        className="inline-block text-xs px-2 py-1 rounded-full font-medium text-white"
                        style={{ backgroundColor: getStatusColor(event.fecha, event.hora) }}
                      >
                        {getStatusText(event.fecha, event.hora)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center space-x-2">
                        <button 
                          onClick={() => handleViewEvent(event)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                        >
                          👁️ Ver
                        </button>
                        <button 
                          onClick={() => handleEditEvent(event)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#93DA97', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
                        >
                          ✏️ Editar
                        </button>
                        <button 
                          onClick={() => handleDeleteEvent(event)}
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
            <div className="text-3xl mr-4">📅</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#3E5F44' }}>Total Eventos</p>
              <p className="text-2xl font-bold" style={{ color: '#3E5F44' }}>{events.length}</p>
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
                {events.filter(e => {
                  const eventDateTime = new Date(`${e.fecha}T${e.hora}`);
                  return eventDateTime > new Date();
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
                {events.filter(e => {
                  const eventDateTime = new Date(`${e.fecha}T${e.hora}`);
                  return eventDateTime < new Date();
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
            <div className="text-3xl mr-4">🎭</div>
            <div>
              <p className="text-sm font-medium text-white">Tipos</p>
              <p className="text-2xl font-bold text-white">
                {new Set(events.map(e => e.tipo).filter(Boolean)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <EventModal
        isOpen={eventModal.isOpen}
        onClose={closeEventModal}
        mode={eventModal.mode}
        event={eventModal.event}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmDelete}
        title="🗑️ Eliminar Evento"
        message={`¿Estás seguro de que deseas eliminar el evento "${confirmModal.event?.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default Events;

