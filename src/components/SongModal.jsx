import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useData } from '../context/DataContext';

const SongModal = ({ isOpen, onClose, mode, song }) => {
  const { addSong, updateSong } = useData();
  
  const [formData, setFormData] = useState({
    titulo: '',
    artista: '',
    genero: '',
    duracion: '',
    dificultad: 'Fácil',
    tono: '',
    letra_disponible: false,
    letra: '',
    acordes: '',
    notas: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (song && (mode === 'edit' || mode === 'view')) {
      setFormData({
        titulo: song.titulo || '',
        artista: song.artista || '',
        genero: song.genero || '',
        duracion: song.duracion || '',
        dificultad: song.dificultad || 'Fácil',
        tono: song.tono || '',
        letra_disponible: song.letra_disponible || false,
        letra: song.letra || '',
        acordes: song.acordes || '',
        notas: song.notas || ''
      });
    } else if (mode === 'create') {
      setFormData({
        titulo: '',
        artista: '',
        genero: '',
        duracion: '',
        dificultad: 'Fácil',
        tono: '',
        letra_disponible: false,
        letra: '',
        acordes: '',
        notas: ''
      });
    }
    setErrors({});
  }, [song, mode, isOpen]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.titulo.trim()) newErrors.titulo = 'El título es requerido';
    if (!formData.artista.trim()) newErrors.artista = 'El artista es requerido';
    if (!formData.genero.trim()) newErrors.genero = 'El género es requerido';
    if (!formData.duracion.trim()) newErrors.duracion = 'La duración es requerida';
    if (!formData.tono.trim()) newErrors.tono = 'El tono es requerido';
    
    // Validate duration format (MM:SS)
    if (formData.duracion && !/^\d{1,2}:\d{2}$/.test(formData.duracion)) {
      newErrors.duracion = 'Formato inválido (MM:SS)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const songData = {
      ...formData,
      id: song?.id || `song_${Date.now()}`
    };

    if (mode === 'create') {
      addSong(songData);
    } else if (mode === 'edit') {
      updateSong(song.id, songData);
    }

    onClose();
  };

  const getTitle = () => {
    switch (mode) {
      case 'create': return '🎵 Crear Nueva Canción';
      case 'edit': return '✏️ Editar Canción';
      case 'view': return '👁️ Detalles de la Canción';
      default: return 'Canción';
    }
  };

  const isReadOnly = mode === 'view';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getTitle()} size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Título *
            </label>
            <input
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.titulo ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.titulo ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.titulo ? '#ef4444' : '#93DA97')}
            />
            {errors.titulo && <p className="text-red-500 text-sm mt-1">{errors.titulo}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Artista *
            </label>
            <input
              type="text"
              name="artista"
              value={formData.artista}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.artista ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.artista ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.artista ? '#ef4444' : '#93DA97')}
            />
            {errors.artista && <p className="text-red-500 text-sm mt-1">{errors.artista}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Género *
            </label>
            <select
              name="genero"
              value={formData.genero}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.genero ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.genero ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
            >
              <option value="">Seleccionar género...</option>
              <option value="Adoración">Adoración</option>
              <option value="Alabanza">Alabanza</option>
              <option value="Contemporáneo">Contemporáneo</option>
              <option value="Tradicional">Tradicional</option>
              <option value="Gospel">Gospel</option>
              <option value="Rock Cristiano">Rock Cristiano</option>
              <option value="Balada">Balada</option>
            </select>
            {errors.genero && <p className="text-red-500 text-sm mt-1">{errors.genero}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Duración * (MM:SS)
            </label>
            <input
              type="text"
              name="duracion"
              value={formData.duracion}
              onChange={handleInputChange}
              disabled={isReadOnly}
              placeholder="4:30"
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.duracion ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.duracion ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.duracion ? '#ef4444' : '#93DA97')}
            />
            {errors.duracion && <p className="text-red-500 text-sm mt-1">{errors.duracion}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Dificultad *
            </label>
            <select
              name="dificultad"
              value={formData.dificultad}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: '#93DA97',
                focusBorderColor: '#5E936C'
              }}
            >
              <option value="Fácil">Fácil</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Difícil">Difícil</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Tono *
            </label>
            <input
              type="text"
              name="tono"
              value={formData.tono}
              onChange={handleInputChange}
              disabled={isReadOnly}
              placeholder="C, G, Am, etc."
              className={`w-full p-3 border-2 rounded-xl focus:outline-none ${
                errors.tono ? 'border-red-500' : 'border-gray-200'
              } ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
              style={{ 
                borderColor: errors.tono ? '#ef4444' : '#93DA97',
                focusBorderColor: '#5E936C'
              }}
              onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
              onBlur={(e) => !isReadOnly && (e.target.style.borderColor = errors.tono ? '#ef4444' : '#93DA97')}
            />
            {errors.tono && <p className="text-red-500 text-sm mt-1">{errors.tono}</p>}
          </div>

          <div className="flex items-center pt-8">
            <input
              type="checkbox"
              name="letra_disponible"
              checked={formData.letra_disponible}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className="mr-3 w-4 h-4"
              style={{ accentColor: '#5E936C' }}
            />
            <label className="text-sm font-medium" style={{ color: '#3E5F44' }}>
              📄 Letra disponible
            </label>
          </div>
        </div>

        {/* Letra */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Letra
          </label>
          <textarea
            name="letra"
            value={formData.letra}
            onChange={handleInputChange}
            disabled={isReadOnly}
            rows={6}
            className={`w-full p-3 border-2 rounded-xl focus:outline-none resize-none ${isReadOnly ? 'bg-gray-100' : 'bg-white'}`}
            style={{ 
              borderColor: '#93DA97',
              focusBorderColor: '#5E936C'
            }}
            onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
            onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
            placeholder="Ingresa la letra de la canción..."
          />
        </div>

        {/* Acordes */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Acordes
          </label>
          <textarea
            name="acordes"
            value={formData.acordes}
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
            placeholder="Progresión de acordes: C - G - Am - F..."
          />
        </div>

        {/* Notas */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Notas adicionales
          </label>
          <textarea
            name="notas"
            value={formData.notas}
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
            placeholder="Notas sobre arreglos, tempo, etc..."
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
              {mode === 'create' ? 'Crear Canción' : 'Guardar Cambios'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default SongModal;

