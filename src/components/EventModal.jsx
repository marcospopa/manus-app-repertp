import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useData } from '../context/DataContext';

const EventModal = ({ isOpen, onClose, mode, event }) => {
  const { addEvent, updateEvent, teams, setlists } = useData();
  
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    fecha: '',
    hora: '',
    lugar: '',
    tipo: '',
    equiposId: [],
    setlistId: '',
    notas: '',
    asistencia_esperada: ''
  });

  const [errors, setErrors] = useState({});

  const eventTypes = [
    'Servicio Regular',
    'Evento Especial',
    'Conferencia',
    'Concierto',
    'Retiro',
    'Celebración',
    'Evangelismo'
  ];

  useEffect(() => {
    if (event && (mode === 'edit' || mode === 'view')) {
      setFormData({
        nombre: event.nombre || '',
        descripcion: event.descripcion || '',
        fecha: event.fecha || '',
        hora: event.hora || '',
        lugar: event.lugar || '',
        tipo: event.tipo || '',
        equiposId: event.equiposId || [],
        setlistId: event.setlistId || '',
        notas: event.notas || '',
        asistencia_esperada: event.asistencia_esperada || ''
      });
    } else if (mode === 'create') {
      setFormData({
        nombre: '',
        descripcion: '',
        fecha: '',
        hora: '',
        lugar: '',
        tipo: '',
        equiposId: [],
        setlistId: '',
        notas: '',
        asistencia_esperada: ''
      });
    }
    setErrors({});
  }, [event, mode, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleTeamSelection = (teamId) => {
    setFormData(prev => ({
      ...prev,
      equiposId: prev.equiposId.includes(teamId)
        ? prev.equiposId.filter(id => id !== teamId)
        : [...prev.equiposId, teamId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre del evento es requerido';
    if (!formData.fecha.trim()) newErrors.fecha = 'La fecha es requerida';
    if (!formData.hora.trim()) newErrors.hora = 'La hora es requerida';
    if (!formData.lugar.trim()) newErrors.lugar = 'El lugar es requerido';
    if (!formData.tipo) newErrors.tipo = 'El tipo de evento es requerido';
    
    // Validate date is not in the past (only for create mode)
    if (mode === 'create' && formData.fecha && formData.hora) {
      const eventDateTime = new Date(`${formData.fecha}T${formData.hora}`);
      const now = new Date();
      if (eventDateTime < now) {
        newErrors.fecha = 'La fecha y hora no pueden ser en el pasado';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const eventData = {
      ...formData,
      id: event?.id || `event_${Date.now()}`
    };

    if (mode === 'create') {
      addEvent(eventData);
    } else if (mode === 'edit') {
      updateEvent(event.id, eventData);
    }

    onClose();
  };

  const getTitle = () => {
    switch (mode) {
      case 'create': return '📅 Crear Nuevo Evento';
      case 'edit': return '✏️ Editar Evento';
      case 'view': return '👁️ Detalles del Evento';
      default: return 'Evento';
    }
  };

  const isReadOnly = mode === 'view';

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.nombre : 'Equipo no encontrado';
  };

  const getSetlistName = (setlistId) => {
    const setlist = setlists.find(s => s.id === setlistId);
    return setlist ? setlist.nombre : 'Setlist no encontrado';
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getTitle()} size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Event Name and Description */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Nombre del Evento *
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              disabled={isReadOnly}
              placeholder="Servicio Dominical, Concierto de Navidad, etc."
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.nombre ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.nombre ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.nombre ? '#ef4444' : '#93DA97')}
            />
            {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              disabled={isReadOnly}
              rows={3}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none resize-none ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
              placeholder="Descripción breve del evento..."
            />
          </div>
        </div>

        {/* Date, Time and Location */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Fecha *
            </label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.fecha ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.fecha ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.fecha ? '#ef4444' : '#93DA97')}
            />
            {errors.fecha && <p className="text-red-500 text-sm mt-1">{errors.fecha}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Hora *
            </label>
            <input
              type="time"
              name="hora"
              value={formData.hora}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.hora ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.hora ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.hora ? '#ef4444' : '#93DA97')}
            />
            {errors.hora && <p className="text-red-500 text-sm mt-1">{errors.hora}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Lugar *
            </label>
            <input
              type="text"
              name="lugar"
              value={formData.lugar}
              onChange={handleInputChange}
              disabled={isReadOnly}
              placeholder="Santuario, Auditorio, etc."
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.lugar ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.lugar ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.lugar ? '#ef4444' : '#93DA97')}
            />
            {errors.lugar && <p className="text-red-500 text-sm mt-1">{errors.lugar}</p>}
          </div>
        </div>

        {/* Event Type and Expected Attendance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Tipo de Evento *
            </label>
            {isReadOnly ? (
              <input
                type="text"
                value={formData.tipo}
                disabled
                className="w-full p-3 border-2 rounded-xl bg-gray-100"
                style={{ borderColor: '#93DA97' }}
              />
            ) : (
              <select
                name="tipo"
                value={formData.tipo}
                onChange={handleInputChange}
                className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                  errors.tipo ? 'border-red-500' : 'border-gray-200'
                } bg-white`}
                style={{ 
                  borderColor: errors.tipo ? '#ef4444' : '#93DA97',
                  focusBorderColor: '#5E936C'
                }}
              >
                <option value="">Seleccionar tipo...</option>
                {eventTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            )}
            {errors.tipo && <p className="text-red-500 text-sm mt-1">{errors.tipo}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Asistencia Esperada
            </label>
            <input
              type="text"
              name="asistencia_esperada"
              value={formData.asistencia_esperada}
              onChange={handleInputChange}
              disabled={isReadOnly}
              placeholder="200 personas, 50-100, etc."
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
            />
          </div>
        </div>

        {/* Teams Selection */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Equipos Participantes
          </label>
          {isReadOnly ? (
            <div className="space-y-2">
              {formData.equiposId.length === 0 ? (
                <p className="text-gray-500 italic">Sin equipos asignados</p>
              ) : (
                formData.equiposId.map(teamId => (
                  <div key={teamId} className="flex items-center p-2 bg-gray-100 rounded-lg">
                    <span className="text-sm">{getTeamName(teamId)}</span>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="max-h-32 overflow-y-auto border-2 rounded-xl p-3" style={{ borderColor: '#93DA97' }}>
              {teams.length === 0 ? (
                <p className="text-gray-500 italic">No hay equipos disponibles</p>
              ) : (
                teams.map(team => (
                  <div key={team.id} className="flex items-center mb-2">
                    <input
                      type="checkbox"
                      id={`team-${team.id}`}
                      checked={formData.equiposId.includes(team.id)}
                      onChange={() => handleTeamSelection(team.id)}
                      className="mr-3 w-4 h-4"
                      style={{ accentColor: '#5E936C' }}
                    />
                    <label htmlFor={`team-${team.id}`} className="text-sm cursor-pointer">
                      {team.nombre}
                    </label>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Setlist Selection */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Setlist Asignado
          </label>
          {isReadOnly ? (
            <input
              type="text"
              value={formData.setlistId ? getSetlistName(formData.setlistId) : 'Sin setlist asignado'}
              disabled
              className="w-full p-3 border-2 rounded-xl bg-gray-100"
              style={{ borderColor: '#93DA97' }}
            />
          ) : (
            <select
              name="setlistId"
              value={formData.setlistId}
              onChange={handleInputChange}
              className="w-full p-3 border-2 rounded-xl focus:outline-none bg-white"
              style={{ 
                borderColor: '#93DA97',
                focusBorderColor: '#5E936C'
              }}
            >
              <option value="">Sin setlist asignado</option>
              {setlists.map(setlist => (
                <option key={setlist.id} value={setlist.id}>{setlist.nombre}</option>
              ))}
            </select>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Notas adicionales
          </label>
          <textarea
            name="notas"
            value={formData.notas}
            onChange={handleInputChange}
            disabled={isReadOnly}
            rows={4}
            className={`w-full p-3 border-2 rounded-xl focus:outline-none resize-none ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
            style={{ 
              borderColor: '#93DA97',
              focusBorderColor: '#5E936C'
            }}
            onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
            onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
            placeholder="Instrucciones especiales, preparativos necesarios, etc..."
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 border-2 rounded-xl transition duration-200"
            style={{ 
              borderColor: '#93DA97',
              color: '#5E936C'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#E8FFD7';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            {isReadOnly ? 'Cerrar' : 'Cancelar'}
          </button>
          
          {!isReadOnly && (
            <button
              type="submit"
              className="px-6 py-2 text-white rounded-xl transition duration-200"
              style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
              onMouseEnter={(e) => e.target.style.opacity = '0.9'}
              onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              {mode === 'create' ? 'Crear Evento' : 'Guardar Cambios'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default EventModal;

