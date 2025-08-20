import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useData } from '../context/DataContext';

const TeamModal = ({ isOpen, onClose, mode, team }) => {
  const { addTeam, updateTeam, members } = useData();

  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    liderId: '',
    miembrosId: [],
  });

  useEffect(() => {
    if (team && (mode === 'edit' || mode === 'view')) {
      setFormData({
        ...team,
        miembrosId: team.miembrosId || [],
      });
    } else if (mode === 'create') {
      setFormData({
        nombre: '',
        descripcion: '',
        liderId: '',
        miembrosId: [],
      });
    }
  }, [team, mode, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalFormData = {
      ...formData,
      miembrosId: formData.liderId ? [formData.liderId] : [],
    };

    if (mode === 'create') {
      addTeam(finalFormData);
    } else if (mode === 'edit') {
      updateTeam(team.id, finalFormData);
    }
    onClose();
  };

  const getModalTitle = () => {
    switch (mode) {
      case 'create': return '➕ Crear Nuevo Equipo';
      case 'edit': return '✏️ Editar Equipo';
      case 'view': return '👁️ Detalles del Equipo';
      default: return 'Equipo';
    }
  };

  const isReadOnly = mode === 'view';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getModalTitle()} size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nombre */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Nombre del Equipo *
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleInputChange}
            required
            readOnly={isReadOnly}
            className="w-full p-3 border-2 rounded-xl focus:outline-none"
            style={{
              borderColor: '#93DA97',
              backgroundColor: isReadOnly ? '#f9fafb' : 'white'
            }}
            onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
            onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
          />
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Descripción
          </label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleInputChange}
            readOnly={isReadOnly}
            rows="3"
            className="w-full p-3 border-2 rounded-xl focus:outline-none"
            style={{
              borderColor: '#93DA97',
              backgroundColor: isReadOnly ? '#f9fafb' : 'white'
            }}
            onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
            onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
          />
        </div>

        {/* Líder */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Líder del Equipo *
          </label>
          <select
            name="liderId"
            value={formData.liderId}
            onChange={handleInputChange}
            required
            disabled={isReadOnly}
            className="w-full p-3 border-2 rounded-xl focus:outline-none"
            style={{
              borderColor: '#93DA97',
              backgroundColor: isReadOnly ? '#f9fafb' : 'white'
            }}
            onFocus={(e) => !isReadOnly && (e.target.style.borderColor = '#5E936C')}
            onBlur={(e) => !isReadOnly && (e.target.style.borderColor = '#93DA97')}
          >
            <option value="">Seleccionar líder...</option>
            {members.map(member => (
              <option key={member.id} value={member.id}>{member.nombre_completo}</option>
            ))}
          </select>
        </div>

        {/* Botones */}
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
              className="px-6 py-2 text-white rounded-xl transition duration-200 hover:opacity-90"
              style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
            >
              {mode === 'create' ? 'Crear Equipo' : 'Guardar Cambios'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default TeamModal;
