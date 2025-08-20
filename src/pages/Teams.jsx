import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import TeamModal from '../components/TeamModal';
import ConfirmModal from '../components/ConfirmModal';

const Teams = () => {
  const { teams, members, deleteTeam, getMemberById } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [teamModal, setTeamModal] = useState({ isOpen: false, mode: 'create', team: null });
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, team: null });

  const filteredTeams = useMemo(() =>
    teams.filter(team => {
      const leader = getMemberById(team.liderId);
      const leaderName = leader ? leader.nombre_completo : '';
      return (
        team.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        leaderName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }),
    [teams, searchTerm, getMemberById]
  );

  const handleCreateTeam = () => {
    setTeamModal({ isOpen: true, mode: 'create', team: null });
  };

  const handleViewTeam = (team) => {
    setTeamModal({ isOpen: true, mode: 'view', team });
  };

  const handleEditTeam = (team) => {
    setTeamModal({ isOpen: true, mode: 'edit', team });
  };

  const handleDeleteTeam = (team) => {
    setConfirmModal({ isOpen: true, team });
  };

  const confirmDelete = () => {
    if (confirmModal.team) {
      deleteTeam(confirmModal.team.id);
      setConfirmModal({ isOpen: false, team: null });
    }
  };

  const closeTeamModal = () => {
    setTeamModal({ isOpen: false, mode: 'create', team: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, team: null });
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#3E5F44' }}>🎶 Gestión de Equipos</h1>
        <p className="text-gray-600">Organiza los equipos de alabanza y adoración</p>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Buscar equipo o líder..."
            className="w-full p-3 pl-4 pr-10 border-2 rounded-xl focus:outline-none bg-white shadow-sm"
            style={{
              borderColor: '#93DA97',
            }}
            onFocus={(e) => e.target.style.borderColor = '#5E936C'}
            onBlur={(e) => e.target.style.borderColor = '#93DA97'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={handleCreateTeam}
          className="text-white px-6 py-3 rounded-xl transition duration-200 shadow-md font-medium hover:opacity-90"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          ➕ Crear Nuevo Equipo
        </button>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeams.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            {searchTerm ? 'No se encontraron equipos que coincidan con la búsqueda.' : 'No hay equipos registrados.'}
          </div>
        ) : (
          filteredTeams.map(team => {
            const leader = getMemberById(team.liderId);
            const teamMembers = members.filter(m => m.equipoId === team.id);

            return (
              <div
                key={team.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-200 hover:scale-105 flex flex-col"
                style={{ borderColor: '#93DA97', borderWidth: '1px' }}
              >
                <div
                  className="p-4 text-white"
                  style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
                >
                  <h3 className="text-xl font-bold">{team.nombre}</h3>
                  <p className="text-sm opacity-90">{team.descripcion}</p>
                </div>

                <div className="p-5 flex-grow space-y-4">
                  <div>
                    <span className="font-semibold" style={{ color: '#3E5F44' }}>Líder:</span>
                    <p className="text-gray-700">{leader ? leader.nombre_completo : 'No asignado'}</p>
                  </div>
                  <div>
                    <span className="font-semibold" style={{ color: '#3E5F44' }}>Miembros:</span>
                    <p className="text-gray-700">{teamMembers.length} miembro(s)</p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 flex justify-end space-x-2">
                  <button
                    onClick={() => handleViewTeam(team)}
                    className="px-3 py-1 rounded-lg text-sm transition duration-150"
                    style={{ backgroundColor: '#E8FFD7', color: '#3E5F44' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#93DA97'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#E8FFD7'}
                  >
                    👁️ Ver
                  </button>
                  <button
                    onClick={() => handleEditTeam(team)}
                    className="px-3 py-1 rounded-lg text-sm transition duration-150"
                    style={{ backgroundColor: '#93DA97', color: '#3E5F44' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
                  >
                    ✏️ Editar
                  </button>
                  <button
                    onClick={() => handleDeleteTeam(team)}
                    className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition duration-150"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #E8FFD7, #93DA97)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">🎶</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#3E5F44' }}>Total Equipos</p>
              <p className="text-2xl font-bold" style={{ color: '#3E5F44' }}>{teams.length}</p>
            </div>
          </div>
        </div>

        <div
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #93DA97, #5E936C)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">👥</div>
            <div>
              <p className="text-sm font-medium text-white">Total Miembros</p>
              <p className="text-2xl font-bold text-white">{members.length}</p>
            </div>
          </div>
        </div>

        <div
          className="p-6 rounded-xl shadow-md"
          style={{ background: 'linear-gradient(to right, #5E936C, #3E5F44)' }}
        >
          <div className="flex items-center">
            <div className="text-3xl mr-4">⭐</div>
            <div>
              <p className="text-sm font-medium text-white">Equipos Activos</p>
              <p className="text-2xl font-bold text-white">{teams.filter(t => t.miembrosId.length > 0).length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <TeamModal
        isOpen={teamModal.isOpen}
        onClose={closeTeamModal}
        mode={teamModal.mode}
        team={teamModal.team}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmDelete}
        title="🗑️ Eliminar Equipo"
        message={`¿Estás seguro de que deseas eliminar el equipo "${confirmModal.team?.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default Teams;
