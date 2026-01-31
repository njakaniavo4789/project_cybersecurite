import React, { useState } from 'react';
import { Trash2, Edit2, Plus, Search, Mail, Phone, MapPin, Sparkles, User as UserIcon } from 'lucide-react';

export default function UserManagement() {
  const [users, setUsers] = useState([
    { id: 1, nom: 'Sophie Martin', email: 'sophie.martin@email.fr', telephone: '+33 6 12 34 56 78', ville: 'Paris', role: 'Admin', avatar: '👩‍💼' },
    { id: 2, nom: 'Thomas Dubois', email: 'thomas.dubois@email.fr', telephone: '+33 6 23 45 67 89', ville: 'Lyon', role: 'Développeur', avatar: '👨‍💻' },
    { id: 3, nom: 'Emma Lefebvre', email: 'emma.lefebvre@email.fr', telephone: '+33 6 34 56 78 90', ville: 'Marseille', role: 'Designer', avatar: '👩‍🎨' },
    { id: 4, nom: 'Lucas Bernard', email: 'lucas.bernard@email.fr', telephone: '+33 6 45 67 89 01', ville: 'Toulouse', role: 'Manager', avatar: '👨‍💼' },
    { id: 5, nom: 'Chloé Petit', email: 'chloe.petit@email.fr', telephone: '+33 6 56 78 90 12', ville: 'Nice', role: 'Marketing', avatar: '👩‍💼' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nom: '', email: '', telephone: '', ville: '', role: '', avatar: '👤'
  });

  const avatarOptions = ['👨‍💼', '👩‍💼', '👨‍💻', '👩‍💻', '👨‍🎨', '👩‍🎨', '🧑‍🔬', '👨‍🏫', '👩‍🏫', '🧑‍⚕️'];

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData(user);
    setShowModal(true);
  };

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({ nom: '', email: '', telephone: '', ville: '', role: '', avatar: '👤' });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(users.map(user => user.id === editingUser.id ? { ...formData, id: user.id } : user));
    } else {
      setUsers([...users, { ...formData, id: Date.now() }]);
    }
    setShowModal(false);
    setFormData({ nom: '', email: '', telephone: '', ville: '', role: '', avatar: '👤' });
  };

  const filteredUsers = users.filter(user =>
    user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.ville.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-6 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Outfit', sans-serif;
        }
        
        .glass {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .glass-strong {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }
        
        .glow {
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.4);
        }
        
        .glow-hover:hover {
          box-shadow: 0 0 40px rgba(168, 85, 247, 0.6);
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.3); }
          50% { box-shadow: 0 0 40px rgba(168, 85, 247, 0.6); }
        }
        
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .animate-slide-in {
          animation: slide-in 0.5s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-4px) scale(1.01);
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #a855f7, #ec4899, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .noise {
          position: relative;
          overflow: hidden;
        }
        
        .noise::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E");
          pointer-events: none;
        }
      `}</style>

      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8 animate-slide-in">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-10 h-10 text-purple-400 animate-pulse-glow" />
            <h1 className="text-5xl font-bold gradient-text" style={{fontFamily: 'Space Grotesk'}}>
              Gestion Utilisateurs
            </h1>
          </div>
          <p className="text-purple-200/60 text-lg ml-14">Interface moderne et intuitive pour gérer vos utilisateurs</p>
        </div>

        {/* Search and Add Section */}
        <div className="glass rounded-2xl p-6 mb-6 noise animate-slide-in" style={{animationDelay: '0.1s'}}>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un utilisateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 glass-strong rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>
            <button
              onClick={handleAdd}
              className="glass-strong rounded-xl px-6 py-3 text-white font-medium flex items-center gap-2 hover:bg-purple-600/30 transition-all glow-hover group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              Ajouter un utilisateur
            </button>
          </div>
        </div>

        {/* User Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user, index) => (
            <div
              key={user.id}
              className="glass rounded-2xl p-6 noise card-hover glow-hover animate-slide-in"
              style={{animationDelay: `${0.2 + index * 0.1}s`}}
            >
              {/* Avatar and Role Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 rounded-2xl glass-strong flex items-center justify-center text-3xl glow">
                  {user.avatar}
                </div>
                <span className="glass-strong px-3 py-1 rounded-full text-xs font-medium text-purple-300">
                  {user.role}
                </span>
              </div>

              {/* User Info */}
              <h3 className="text-xl font-bold text-white mb-4" style={{fontFamily: 'Space Grotesk'}}>
                {user.nom}
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-purple-200/80 text-sm">
                  <Mail className="w-4 h-4 text-purple-400" />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-purple-200/80 text-sm">
                  <Phone className="w-4 h-4 text-purple-400" />
                  <span>{user.telephone}</span>
                </div>
                <div className="flex items-center gap-3 text-purple-200/80 text-sm">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span>{user.ville}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(user)}
                  className="flex-1 glass-strong rounded-xl py-2 px-4 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-blue-600/30 transition-all group"
                >
                  <Edit2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  Modifier
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="flex-1 glass-strong rounded-xl py-2 px-4 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-red-600/30 transition-all group"
                >
                  <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="glass rounded-2xl p-12 text-center noise animate-fade-in">
            <UserIcon className="w-16 h-16 text-purple-400/50 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Aucun utilisateur trouvé</h3>
            <p className="text-purple-200/60">Essayez de modifier votre recherche</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="glass-strong rounded-3xl p-8 w-full max-w-lg noise animate-slide-in glow">
            <h2 className="text-3xl font-bold text-white mb-6 gradient-text" style={{fontFamily: 'Space Grotesk'}}>
              {editingUser ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Avatar Selector */}
              <div>
                <label className="block text-purple-200 text-sm font-medium mb-3">Avatar</label>
                <div className="flex gap-2 flex-wrap">
                  {avatarOptions.map(avatar => (
                    <button
                      key={avatar}
                      type="button"
                      onClick={() => setFormData({...formData, avatar})}
                      className={`w-12 h-12 rounded-xl glass-strong flex items-center justify-center text-2xl transition-all ${
                        formData.avatar === avatar ? 'ring-2 ring-purple-500 glow' : 'hover:scale-110'
                      }`}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-medium mb-2">Nom complet</label>
                <input
                  type="text"
                  required
                  value={formData.nom}
                  onChange={(e) => setFormData({...formData, nom: e.target.value})}
                  className="w-full px-4 py-3 glass rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 glass rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="jean.dupont@email.fr"
                />
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-medium mb-2">Téléphone</label>
                <input
                  type="tel"
                  required
                  value={formData.telephone}
                  onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                  className="w-full px-4 py-3 glass rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="+33 6 12 34 56 78"
                />
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-medium mb-2">Ville</label>
                <input
                  type="text"
                  required
                  value={formData.ville}
                  onChange={(e) => setFormData({...formData, ville: e.target.value})}
                  className="w-full px-4 py-3 glass rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Paris"
                />
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-medium mb-2">Rôle</label>
                <select
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Sélectionner un rôle</option>
                  <option value="Admin">Admin</option>
                  <option value="Développeur">Développeur</option>
                  <option value="Designer">Designer</option>
                  <option value="Manager">Manager</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 glass rounded-xl py-3 text-white font-medium hover:bg-white/10 transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl py-3 text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all glow-hover"
                >
                  {editingUser ? 'Enregistrer' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}