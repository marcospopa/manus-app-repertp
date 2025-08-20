import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useData } from '../context/DataContext';

const SetlistModal = ({ isOpen, onClose, mode, setlist }) => {
  const { addSetlist, updateSetlist, songs } = useData();
  
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    ocasion: '',
    cancionesId: [],
    notas: '',
    fecha_creacion: ''
  });

  const [errors, setErrors] = useState({});
  const [draggedIndex, setDraggedIndex] = useState(null);

  const occasions = [
    'Servicio Regular',
    'Evento Especial',
    'Navidad',
    'Pascua',
    'Bautismo',
    'Matrimonio',
    'Funeral',
    'Conferencia',
    'Retiro',
    'Evangelismo'
  ];

  useEffect(() => {
    if (setlist && (mode === 'edit' || mode === 'view')) {
      setFormData({
        nombre: setlist.nombre || '',
        descripcion: setlist.descripcion || '',
        ocasion: setlist.ocasion || '',
        cancionesId: setlist.cancionesId || [],
        notas: setlist.notas || '',
        fecha_creacion: setlist.fecha_creacion || ''
      });
    } else if (mode === 'create') {
      setFormData({
        nombre: '',
        descripcion: '',
        ocasion: '',
        cancionesId: [],
        notas: '',
        fecha_creacion: new Date().toISOString().split('T')[0]
      });
    }
    setErrors({});
  }, [setlist, mode, isOpen]);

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
    if (formData.cancionesId.includes(songId)) {
      // Remove song
      setFormData(prev => ({
        ...prev,
        cancionesId: prev.cancionesId.filter(id => id !== songId)
      }));
    } else {
      // Add song
      setFormData(prev => ({
        ...prev,
        cancionesId: [...prev.cancionesId, songId]
      }));
    }
  };

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newCancionesId = [...formData.cancionesId];
    const draggedItem = newCancionesId[draggedIndex];
    
    // Remove dragged item
    newCancionesId.splice(draggedIndex, 1);
    
    // Insert at new position
    const insertIndex = draggedIndex < dropIndex ? dropIndex - 1 : dropIndex;
    newCancionesId.splice(insertIndex, 0, draggedItem);
    
    setFormData(prev => ({
      ...prev,
      cancionesId: newCancionesId
    }));
    
    setDraggedIndex(null);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre del setlist es requerido';
    if (formData.cancionesId.length === 0) newErrors.cancionesId = 'Debe seleccionar al menos una canción';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const setlistData = {
      ...formData,
      id: setlist?.id || `setlist_${Date.now()}`
    };

    if (mode === 'create') {
      addSetlist(setlistData);
    } else if (mode === 'edit') {
      updateSetlist(setlist.id, setlistData);
    }

    onClose();
  };

  const getTitle = () => {
    switch (mode) {
      case 'create': return '📋 Crear Nuevo Setlist';
      case 'edit': return '✏️ Editar Setlist';
      case 'view': return '👁️ Detalles del Setlist';
      default: return 'Setlist';
    }
  };

  const isReadOnly = mode === 'view';

  const getSongTitle = (songId) => {
    const song = songs.find(s => s.id === songId);
    return song ? song.titulo : 'Canción no encontrada';
  };

  const getSongArtist = (songId) => {
    const song = songs.find(s => s.id === songId);
    return song ? song.artista : '';
  };

  const getSongDuration = (songId) => {
    const song = songs.find(s => s.id === songId);
    return song ? song.duracion : '';
  };

  const calculateTotalDuration = () => {
    let totalMinutes = 0;
    formData.cancionesId.forEach(id => {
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

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getTitle()} size="xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Setlist Name and Description */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Nombre del Setlist *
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
              placeholder="Descripción del setlist..."
            />
          </div>
        </div>

        {/* Occasion and Creation Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Ocasión
            </label>
            {isReadOnly ? (
              <input
                type="text"
                value={formData.ocasion || 'Sin ocasión especificada'}
                disabled
                className="w-full p-3 border-2 rounded-xl bg-gray-100"
                style={{ borderColor: '#93DA97' }}
              />
            ) : (
              <select
                name="ocasion"
                value={formData.ocasion}
                onChange={handleInputChange}
                className="w-full p-3 border-2 rounded-xl focus:outline-none bg-white"
                style={{ 
                  borderColor: '#93DA97',
                  focusBorderColor: '#5E936C'
                }}
              >
                <option value="">Seleccionar ocasión...</option>
                {occasions.map(occasion => (
                  <option key={occasion} value={occasion}>{occasion}</option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Fecha de Creación
            </label>
            <input
              type="date"
              name="fecha_creacion"
              value={formData.fecha_creacion}
              onChange={handleInputChange}
              disabled={isReadOnly}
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

        {/* Songs Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Songs */}
          {!isReadOnly && (
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
                Canciones Disponibles
              </label>
              <div className="max-h-80 overflow-y-auto border-2 rounded-xl p-3" style={{ borderColor: '#93DA97' }}>
                {songs.length === 0 ? (
                  <p className="text-gray-500 italic">No hay canciones disponibles</p>
                ) : (
                  songs
                    .filter(song => !formData.cancionesId.includes(song.id))
                    .map(song => (
                      <div 
                        key={song.id} 
                        className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                        onClick={() => handleSongSelection(song.id)}
                      >
                        <div className="flex-1">
                          <div className="font-medium text-sm">{song.titulo}</div>
                          <div className="text-xs text-gray-500">{song.artista} • {song.duracion}</div>
                        </div>
                        <button
                          type="button"
                          className="ml-2 px-2 py-1 rounded text-xs transition duration-150"
                          style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                        >
                          ➕ Agregar
                        </button>
                      </div>
                    ))
                )}
              </div>
            </div>
          )}

          {/* Selected Songs */}
          <div className={!isReadOnly ? '' : 'lg:col-span-2'}>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium" style={{ color: '#3E5F44' }}>
                Canciones Seleccionadas {formData.cancionesId.length > 0 && `(${formData.cancionesId.length})`}
              </label>
              {formData.cancionesId.length > 0 && (
                <span className="text-sm text-gray-500">
                  Duración total: {calculateTotalDuration()}
                </span>
              )}
            </div>
            
            <div className="max-h-80 overflow-y-auto border-2 rounded-xl p-3" style={{ borderColor: '#93DA97' }}>
              {formData.cancionesId.length === 0 ? (
                <p className="text-gray-500 italic text-center py-8">
                  {isReadOnly ? 'Sin canciones en este setlist' : 'Selecciona canciones para agregar al setlist'}
                </p>
              ) : (
                <div className="space-y-2">
                  {formData.cancionesId.map((songId, index) => (
                    <div 
                      key={`${songId}-${index}`}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      draggable={!isReadOnly}
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, index)}
                      style={{ cursor: isReadOnly ? 'default' : 'move' }}
                    >
                      <div className="flex items-center flex-1">
                        <span className="text-sm font-medium text-gray-400 mr-3 w-6">
                          {index + 1}.
                        </span>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{getSongTitle(songId)}</div>
                          <div className="text-xs text-gray-500">
                            {getSongArtist(songId)} • {getSongDuration(songId)}
                          </div>
                        </div>
                      </div>
                      
                      {!isReadOnly && (
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400 text-sm">⋮⋮</span>
                          <button
                            type="button"
                            onClick={() => handleSongSelection(songId)}
                            className="ml-2 px-2 py-1 bg-red-100 text-red-600 rounded text-xs hover:bg-red-200 transition duration-150"
                          >
                            ✕ Quitar
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {errors.cancionesId && <p className="text-red-500 text-sm mt-1">{errors.cancionesId}</p>}
          </div>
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
            placeholder="Instrucciones especiales, orden de presentación, etc..."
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
              {mode === 'create' ? 'Crear Setlist' : 'Guardar Cambios'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default SetlistModal;

