import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useData } from '../context/DataContext';

const RehearsalModal = ({ isOpen, onClose, mode, rehearsal }) => {
  const { addRehearsal, updateRehearsal, teams, songs } = useData();
  
  const [formData, setFormData] = useState({
    fecha: '',
    hora: '',
    lugar: '',
    equipoId: '',
    cancionesId: [],
    notas: '',
    duracion_estimada: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (rehearsal && (mode === 'edit' || mode === 'view')) {
      setFormData({
        fecha: rehearsal.fecha || '',
        hora: rehearsal.hora || '',
        lugar: rehearsal.lugar || '',
        equipoId: rehearsal.equipoId || '',
        cancionesId: rehearsal.cancionesId || [],
        notas: rehearsal.notas || '',
        duracion_estimada: rehearsal.duracion_estimada || ''
      });
    } else if (mode === 'create') {
      setFormData({
        fecha: '',
        hora: '',
        lugar: '',
        equipoId: '',
        cancionesId: [],
        notas: '',
        duracion_estimada: ''
      });
    }
    setErrors({});
  }, [rehearsal, mode, isOpen]);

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

  const handleSongSelection = (songId) => {
    setFormData(prev => ({
      ...prev,
      cancionesId: prev.cancionesId.includes(songId)
        ? prev.cancionesId.filter(id => id !== songId)
        : [...prev.cancionesId, songId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fecha.trim()) newErrors.fecha = 'La fecha es requerida';
    if (!formData.hora.trim()) newErrors.hora = 'La hora es requerida';
    if (!formData.lugar.trim()) newErrors.lugar = 'El lugar es requerido';
    if (!formData.equipoId) newErrors.equipoId = 'El equipo es requerido';
    
    // Validate date is not in the past (only for create mode)
    if (mode === 'create' && formData.fecha && formData.hora) {
      const rehearsalDateTime = new Date(`${formData.fecha}T${formData.hora}`);
      const now = new Date();
      if (rehearsalDateTime < now) {
        newErrors.fecha = 'La fecha y hora no pueden ser en el pasado';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const rehearsalData = {
      ...formData,
      id: rehearsal?.id || `rehearsal_${Date.now()}`
    };

    if (mode === 'create') {
      addRehearsal(rehearsalData);
    } else if (mode === 'edit') {
      updateRehearsal(rehearsal.id, rehearsalData);
    }

    onClose();
  };

  const getTitle = () => {
    switch (mode) {
      case 'create': return '🎤 Programar Nuevo Ensayo';
      case 'edit': return '✏️ Editar Ensayo';
      case 'view': return '👁️ Detalles del Ensayo';
      default: return 'Ensayo';
    }
  };

  const isReadOnly = mode === 'view';

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.nombre : 'Equipo no encontrado';
  };

  const getSongTitle = (songId) => {
    const song = songs.find(s => s.id === songId);
    return song ? song.titulo : 'Canción no encontrada';
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getTitle()} size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date and Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>

        {/* Location and Team */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              placeholder="Salón Principal, Auditorio, etc."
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

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Equipo *
            </label>
            {isReadOnly ? (
              <input
                type="text"
                value={getTeamName(formData.equipoId)}
                disabled
                className="w-full p-3 border-2 rounded-xl bg-gray-100"
                style={{ borderColor: '#93DA97' }}
              />
            ) : (
              <select
                name="equipoId"
                value={formData.equipoId}
                onChange={handleInputChange}
                className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                  errors.equipoId ? 'border-red-500' : 'border-gray-200'
                } bg-white`}
                style={{ 
                  borderColor: errors.equipoId ? '#ef4444' : '#93DA97',
                  focusBorderColor: '#5E936C'
                }}
              >
                <option value="">Seleccionar equipo...</option>
                {teams.map(team => (
                  <option key={team.id} value={team.id}>{team.nombre}</option>
                ))}
              </select>
            )}
            {errors.equipoId && <p className="text-red-500 text-sm mt-1">{errors.equipoId}</p>}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Duración Estimada
          </label>
          <input
            type="text"
            name="duracion_estimada"
            value={formData.duracion_estimada}
            onChange={handleInputChange}
            disabled={isReadOnly}
            placeholder="2 horas, 90 minutos, etc."
            className={`w-full p-3 border-2 rounded-xl focus:outline-none ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
            style={{ 
              borderColor: '#93DA97',
              focusBorderColor: '#5E936C'
            }}
            onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
            onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
          />
        </div>

        {/* Songs Selection */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Canciones a Ensayar
          </label>
          {isReadOnly ? (
            <div className="space-y-2">
              {formData.cancionesId.length === 0 ? (
                <p className="text-gray-500 italic">Sin canciones seleccionadas</p>
              ) : (
                formData.cancionesId.map(songId => (
                  <div key={songId} className="flex items-center p-2 bg-gray-100 rounded-lg">
                    <span className="text-sm">{getSongTitle(songId)}</span>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="max-h-40 overflow-y-auto border-2 rounded-xl p-3" style={{ borderColor: '#93DA97' }}>
              {songs.length === 0 ? (
                <p className="text-gray-500 italic">No hay canciones disponibles</p>
              ) : (
                songs.map(song => (
                  <div key={song.id} className="flex items-center mb-2">
                    <input
                      type="checkbox"
                      id={`song-${song.id}`}
                      checked={formData.cancionesId.includes(song.id)}
                      onChange={() => handleSongSelection(song.id)}
                      className="mr-3 w-4 h-4"
                      style={{ accentColor: '#5E936C' }}
                    />
                    <label htmlFor={`song-${song.id}`} className="text-sm cursor-pointer">
                      {song.titulo} - {song.artista}
                    </label>
                  </div>
                ))
              )}
            </div>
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
            placeholder="Objetivos del ensayo, aspectos a trabajar, etc..."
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
              {mode === 'create' ? 'Programar Ensayo' : 'Guardar Cambios'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default RehearsalModal;

