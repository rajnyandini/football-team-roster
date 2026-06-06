import React, { useState } from 'react';
import './PlayerTable.css';

const PlayerTable = () => {
  // Initial player list
  const initialTeam = [
    { id: 1, name: 'Neuer', role: 'Goalkeeper', country: 'Germany' },
    { id: 2, name: 'Davies', role: 'Defender', country: 'Canada' },
    { id: 3, name: 'Kimmich', role: 'Midfielder', country: 'Germany' },
    { id: 4, name: 'Müller', role: 'Forward', country: 'Germany' },
    { id: 5, name: 'Gnabry', role: 'Forward', country: 'Germany' }
  ];

  const [team, setTeam] = useState(initialTeam);
  const [playerData, setPlayerData] = useState({ name: '', role: '', country: '' });
  const [editId, setEditId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPlayerData({ ...playerData, [name]: value });
  };

  const handleAddOrUpdatePlayer = (e) => {
    e.preventDefault();
    if (playerData.name && playerData.role && playerData.country) {
      if (editId) {
        setTeam(team.map(player => 
          player.id === editId 
            ? { ...player, ...playerData } 
            : player
        ));
        setEditId(null);
      } else {
        const newId = team.length ? Math.max(...team.map(p => p.id)) + 1 : 1;
        setTeam([...team, { id: newId, ...playerData }]);
      }
      setPlayerData({ name: '', role: '', country: '' });
    }
  };

  const handleDeletePlayer = (id) => {
    setTeam(team.filter(player => player.id !== id));
  };

  const handleEditPlayer = (player) => {
    setEditId(player.id);
    setPlayerData({
      name: player.name,
      role: player.role,
      country: player.country
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setPlayerData({ name: '', role: '', country: '' });
  };

  return (
    <div className="table-container">
      <h1>Football Team Roster</h1>
      
      <form className="player-form" onSubmit={handleAddOrUpdatePlayer}>
        <input
          type="text"
          name="name"
          placeholder="Player Name"
          value={playerData.name}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          name="role"
          placeholder="Position"
          value={playerData.role}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          name="country"
          placeholder="Nationality"
          value={playerData.country}
          onChange={handleInputChange}
          required
        />
        <div className="form-buttons">
          <button type="submit">
            {editId ? 'Update Player' : 'Add Player'}
          </button>
          {editId && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
      
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Position</th>
            <th>Country</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {team.map((player) => (
            <tr key={player.id}>
              <td>{player.name}</td>
              <td>{player.role}</td>
              <td>{player.country}</td>
              <td className="action-buttons">
                <button onClick={() => handleEditPlayer(player)}>Edit</button>
                <button onClick={() => handleDeletePlayer(player.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlayerTable;
