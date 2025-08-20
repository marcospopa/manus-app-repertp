
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import MemberModal from '../components/MemberModal';
import ConfirmModal from '../components/ConfirmModal';

const Members = () => {
  const { members, deleteMember, teams } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [memberModal, setMemberModal] = useState({ isOpen: false, mode: 'create', member: null });
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, member: null });

  const filteredMembers = members.filter(member =>
    member.nombre_completo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.nombre : teamId;
  };

  const handleCreateMember = () => {
    setMemberModal({ isOpen: true, mode: 'create', member: null });
  };

  const handleViewMember = (member) => {
    setMemberModal({ isOpen: true, mode: 'view', member });
  };

  const handleEditMember = (member) => {
    setMemberModal({ isOpen: true, mode: 'edit', member });
  };

  const handleDeleteMember = (member) => {
    setConfirmModal({ isOpen: true, member });
  };

  const confirmDelete = () => {
    if (confirmModal.member) {
      deleteMember(confirmModal.member.id);
      setConfirmModal({ isOpen: false, member: null });
    }
  };

  const closeMemberModal = () => {
    setMemberModal({ isOpen: false, mode: 'create', member: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, member: null });
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#3E5F44' }}>👥 Gestión de Miembros</h1>
        <p className="text-gray-600">Administra los miembros del ministerio de alabanza</p>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Buscar miembro..."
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
          onClick={handleCreateMember}
          className="text-white px-6 py-3 rounded-xl transition duration-200 shadow-md font-medium hover:opacity-90"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          ➕ Crear Nuevo Miembro
        </button>
      </div>

      {/* Members Table */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden" style={{ borderColor: '#93DA97', borderWidth: '1px' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}>
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Nombre Completo
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Roles
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Equipo
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Fecha de Ingreso
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Contacto
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider" style={{ color: '#3E5F44' }}>
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-500">
                    {searchTerm ? 'No se encontraron miembros que coincidan con la búsqueda.' : 'No hay miembros registrados.'}
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member, index) => (
                  <tr key={member.id} className={`transition duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E8FFD7'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f9fafb'}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3"
                          style={{ background: 'linear-gradient(to right, #5E936C, #93DA97)' }}
                        >
                          {member.nombre_completo.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-900">{member.nombre_completo}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {member.roles.map((role, idx) => (
                          <span 
                            key={idx} 
                            className="inline-block text-xs px-2 py-1 rounded-full font-medium"
                            style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{getTeamName(member.equipoId)}</td>
                    <td className="py-4 px-6 text-gray-700">{member.fecha_ingreso}</td>
                    <td className="py-4 px-6 text-gray-700">{member.contacto.email}</td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center space-x-2">
                        <button 
                          onClick={() => handleViewMember(member)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                        >
                          👁️ Ver
                        </button>
                        <button 
                          onClick={() => handleEditMember(member)}
                          className="px-3 py-1 rounded-lg text-sm transition duration-150"
                          style={{ backgroundColor: '#93DA97', color: '#3E5F44' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
                        >
                          ✏️ Editar
                        </button>
                        <button 
                          onClick={() => handleDeleteMember(member)}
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">👥</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#3E5F44' }}>Total Miembros</p>
              <p className="text-2xl font-bold" style={{ color: '#3E5F44' }}>{members.length}</p>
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
              <p className="text-sm font-medium text-white">Cantantes</p>
              <p className="text-2xl font-bold text-white">
                {members.filter(m => m.roles.includes('Cantante')).length}
              </p>
            </div>
          </div>
        </div>
        
        <div 
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🎸</div>
            <div>
              <p className="text-sm font-medium text-white">Músicos</p>
              <p className="text-2xl font-bold text-white">
                {members.filter(m => m.roles.some(role => role !== 'Cantante')).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <MemberModal
        isOpen={memberModal.isOpen}
        onClose={closeMemberModal}
        mode={memberModal.mode}
        member={memberModal.member}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmDelete}
        title="🗑️ Eliminar Miembro"
        message={`¿Estás seguro de que deseas eliminar a ${confirmModal.member?.nombre_completo}? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default Members;


