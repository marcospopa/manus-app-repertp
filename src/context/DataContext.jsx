import React, { createContext, useContext, useState } from 'react';
import { members as initialMembers, teams as initialTeams, songs as initialSongs, setlists as initialSetlists, rehearsals as initialRehearsals, events as initialEvents } from '../data';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [members, setMembers] = useState(initialMembers);
  const [teams, setTeams] = useState(initialTeams);
  const [songs, setSongs] = useState(initialSongs);
  const [setlists, setSetlists] = useState(initialSetlists);
  const [rehearsals, setRehearsals] = useState(initialRehearsals);
  const [events, setEvents] = useState(initialEvents);

  // Members CRUD operations
  const addMember = (member) => {
    const newMember = { ...member, id: `mem${Date.now()}` };
    setMembers(prev => [...prev, newMember]);
    return newMember;
  };

  const updateMember = (id, updatedMember) => {
    setMembers(prev => prev.map(member => 
      member.id === id ? { ...member, ...updatedMember } : member
    ));
  };

  const deleteMember = (id) => {
    setMembers(prev => prev.filter(member => member.id !== id));
  };

  const getMemberById = (id) => {
    return members.find(member => member.id === id);
  };

  // Teams CRUD operations
  const addTeam = (team) => {
    const newTeam = { ...team, id: `team${Date.now()}` };
    setTeams(prev => [...prev, newTeam]);
    return newTeam;
  };

  const updateTeam = (id, updatedTeam) => {
    setTeams(prev => prev.map(team => 
      team.id === id ? { ...team, ...updatedTeam } : team
    ));
  };

  const deleteTeam = (id) => {
    setTeams(prev => prev.filter(team => team.id !== id));
  };

  const getTeamById = (id) => {
    return teams.find(team => team.id === id);
  };

  // Songs CRUD operations
  const addSong = (song) => {
    const newSong = { ...song, id: `song${Date.now()}` };
    setSongs(prev => [...prev, newSong]);
    return newSong;
  };

  const updateSong = (id, updatedSong) => {
    setSongs(prev => prev.map(song => 
      song.id === id ? { ...song, ...updatedSong } : song
    ));
  };

  const deleteSong = (id) => {
    setSongs(prev => prev.filter(song => song.id !== id));
  };

  const getSongById = (id) => {
    return songs.find(song => song.id === id);
  };

  // Setlists CRUD operations
  const addSetlist = (setlist) => {
    const newSetlist = { ...setlist, id: `set${Date.now()}` };
    setSetlists(prev => [...prev, newSetlist]);
    return newSetlist;
  };

  const updateSetlist = (id, updatedSetlist) => {
    setSetlists(prev => prev.map(setlist => 
      setlist.id === id ? { ...setlist, ...updatedSetlist } : setlist
    ));
  };

  const deleteSetlist = (id) => {
    setSetlists(prev => prev.filter(setlist => setlist.id !== id));
  };

  // Rehearsals CRUD operations
  const addRehearsal = (rehearsal) => {
    const newRehearsal = { ...rehearsal, id: `rehearsal${Date.now()}` };
    setRehearsals(prev => [...prev, newRehearsal]);
    return newRehearsal;
  };

  const updateRehearsal = (id, updatedRehearsal) => {
    setRehearsals(prev => prev.map(rehearsal => 
      rehearsal.id === id ? { ...rehearsal, ...updatedRehearsal } : rehearsal
    ));
  };

  const deleteRehearsal = (id) => {
    setRehearsals(prev => prev.filter(rehearsal => rehearsal.id !== id));
  };

  // Events CRUD operations
  const addEvent = (event) => {
    const newEvent = { ...event, id: `event${Date.now()}` };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  };

  const updateEvent = (id, updatedEvent) => {
    setEvents(prev => prev.map(event => 
      event.id === id ? { ...event, ...updatedEvent } : event
    ));
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const value = {
    // Data
    members,
    teams,
    songs,
    setlists,
    rehearsals,
    events,
    
    // Members operations
    addMember,
    updateMember,
    deleteMember,
    getMemberById,
    
    // Teams operations
    addTeam,
    updateTeam,
    deleteTeam,
    getTeamById,
    
    // Songs operations
    addSong,
    updateSong,
    deleteSong,
    getSongById,
    
    // Setlists operations
    addSetlist,
    updateSetlist,
    deleteSetlist,
    
    // Rehearsals operations
    addRehearsal,
    updateRehearsal,
    deleteRehearsal,
    
    // Events operations
    addEvent,
    updateEvent,
    deleteEvent,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

