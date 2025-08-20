import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useData } from '../context/DataContext';

const MemberModal = ({ isOpen, onClose, mode, member }) => {
  const { addMember, updateMember, teams } = useData();
  
  const [formData, setFormData] = useState({
    nombre_completo: '',
    roles: [],
    equipoId: '',
    fecha_ingreso: '',
    contacto: {
      email: '',
      telefono: ''
    }
  });

  const [availableRoles] = useState([
    'Cantante',
    'Guitarrista',
    'Bajista',
    'Baterista',
    'Tecladista',
    'Violinista',
    'Saxofonista',
    'Trompetista',
    'Director Musical'
  ]);

  useEffect(() => {
    if (member && (mode === 'edit' || mode === 'view')) {
      setFormData(member);
    } else if (mode === 'create') {
      setFormData({
        nombre_completo: '',
        roles: [],
        equipoId: '',
        fecha_ingreso: new Date().toISOString().split('T')[0],
        contacto: {
          email: '',
          telefono: ''
        }
      });
    }
  }, [member, mode, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('contacto.')) {
      const contactField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        contacto: {
          ...prev.contacto,
          [contactField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleRoleToggle = (role) => {
    setFormData(prev => ({
      ...prev,
      roles: prev.roles.includes(role)
        ? prev.roles.filter(r => r !== role)
        : [...prev.roles, role]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'create') {
      addMember(formData);
    } else if (mode === 'edit') {
      updateMember(member.id, formData);
    }
    onClose();
  };

  const getModalTitle = () => {
    switch (mode) {
      case 'create': return '➕ Crear Nuevo Miembro';
      case 'edit': return '✏️ Editar Miembro';
      case 'view': return '👁️ Detalles del Miembro';
      default: return 'Miembro';
    }
  };

  const isReadOnly = mode === 'view';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getModalTitle()} size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nombre Completo */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Nombre Completo *
          </label>
          <input
            type="text"
            name="nombre_completo"
            value={formData.nombre_completo}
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

        {/* Roles */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Roles *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {availableRoles.map(role => (
              <label key={role} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.roles.includes(role)}
                  onChange={() => !isReadOnly && handleRoleToggle(role)}
                  disabled={isReadOnly}
                  className="rounded"
                  style={{ accentColor: '#5E936C' }}
                />
                <span className="text-sm">{role}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Equipo */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Equipo *
          </label>
          <select
            name="equipoId"
            value={formData.equipoId}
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
            <option value="">Seleccionar equipo...</option>
            {teams.map(team => (
              <option key={team.id} value={team.id}>{team.nombre}</option>
            ))}
          </select>
        </div>

        {/* Fecha de Ingreso */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
            Fecha de Ingreso *
          </label>
          <input
            type="date"
            name="fecha_ingreso"
            value={formData.fecha_ingreso}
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

        {/* Contacto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Email *
            </label>
            <input
              type="email"
              name="contacto.email"
              value={formData.contacto.email}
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
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#3E5F44' }}>
              Teléfono
            </label>
            <input
              type="tel"
              name="contacto.telefono"
              value={formData.contacto.telefono}
              onChange={handleInputChange}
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
              {mode === 'create' ? 'Crear Miembro' : 'Guardar Cambios'}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default MemberModal;

