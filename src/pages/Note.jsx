import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiEdit2, FiCheck, FiX } from 'react-icons/fi';
import axios from 'axios';

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  // Edit State
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const API_URL = '/api/notes';
  const config = {
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
  };

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get(API_URL, config);
      setNotes(data.notes || []);
    } catch (err) {
      console.error("Error fetching notes", err);
    }
  };

  const viewDetails = async (id) => {
    const { data } = await axios.get(`${API_URL}/${id}`);
    console.log("Individual Note Detail fetched from API:", data.note);
    alert(`Note Details: \n ID: ${data.note.id} \ Title:${data.note.title} \n Content: ${data.note.content} \ CreatedAt: ${data.note.createdAt} \ UpdatedAt: ${data.note.updatedAt}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, { title, content }, config);
      setTitle(''); setContent('');
      fetchNotes();
    } catch (err) { alert("Error creating note"); }
  };

  const deleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, config);
      fetchNotes();
    } catch (err) { alert("Error deleting note"); }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveUpdate = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}`, { title: editTitle, content: editContent }, config);
      setEditingId(null);
      fetchNotes();
    } catch (err) { alert("Error updating note"); }
  };

  useEffect(() => { fetchNotes(); }, []);

  return (
    <div className="min-h-screen bg-secondary-50 py-12 px-4">
      <div className="container max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-12">
          <h1 className="text-4xl font-bold text-secondary-900 mb-2">In-Memory Notes</h1>
          <p className="text-secondary-600 font-medium italic">Full CRUD ready Notes • In-Memory Store</p>
        </motion.div>

        {/* Create Form */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-secondary-100 mb-10">
          <h2 className="text-lg font-semibold mb-4 text-secondary-800">Create New Note</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              className="w-full p-3 bg-secondary-50 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required
            />
            <textarea 
              className="w-full p-3 bg-secondary-50 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none h-28 transition-all"
              placeholder="Content..." value={content} onChange={(e) => setContent(e.target.value)} required
            />
            <button type="submit" className="w-full md:w-auto bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 shadow-lg shadow-primary-200 transition-all active:scale-95">
              Save Note
            </button>
          </form>
        </div>

        {/* Notes List */}
        <div className="space-y-4">
          <AnimatePresence>
            {notes.map((note) => (
              <motion.div 
                key={note.id} 
                layout
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-secondary-100 group"
              >
                {editingId === note.id ? (
                  // EDIT MODE
                  <div className="space-y-3">
                    <input 
                      className="w-full p-2 border-b-2 border-primary-400 outline-none text-lg font-bold"
                      value={editTitle} onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <textarea 
                      className="w-full p-2 border rounded-lg outline-none text-secondary-600"
                      value={editContent} onChange={(e) => setEditContent(e.target.value)}
                    />
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => saveUpdate(note.id)} className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"><FiCheck /> Save</button>
                      <button onClick={() => setEditingId(null)} className="flex items-center gap-1 bg-secondary-200 text-secondary-700 px-3 py-1 rounded-lg hover:bg-secondary-300"><FiX /> Cancel</button>
                    </div>
                  </div>
                ) : (
                  // DISPLAY MODE
                  <div className="flex justify-between items-start">
                    <div className="flex-grow">
                      <h3 className="font-bold text-xl text-secondary-900">{note.title}</h3>
                      <p className="text-secondary-600 mt-2 leading-relaxed">{note.content}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <span 
                          onClick={() => viewDetails(note.id)} 
                          className="cursor-pointer hover:text-primary-600 underline"
                        >
                          ID: {note.id}
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-primary-400 font-mono">Status: In-Memory</span>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(note)} className="p-2 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors"><FiEdit2 size={18} /></button>
                      <button onClick={() => deleteNote(note.id)} className="p-2 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"><FiTrash2 size={18} /></button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {notes.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-secondary-200 rounded-2xl text-secondary-400">
              No records found in memory store.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notes;