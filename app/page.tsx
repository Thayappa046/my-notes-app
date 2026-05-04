'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, updateDoc, doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { FileText, Trash2, Edit2, Save } from 'lucide-react';

export default function HomePage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  // Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  
  const router = useRouter();

  const fetchNotes = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "notes"));
      const notesList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotes(notesList);
    } catch (error) { console.error("Error fetching:", error); }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    try {
      await addDoc(collection(db, "notes"), { title, content, createdAt: new Date().toISOString() });
      setTitle(''); setContent(''); fetchNotes();
    } catch (error) { console.error("Error adding:", error); }
  };

  const deleteNote = async (id: string) => {
    try { await deleteDoc(doc(db, "notes", id)); fetchNotes(); }
    catch (error) { console.error("Error deleting:", error); }
  };

  const startEdit = (note: any) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveEdit = async (id: string) => {
    try {
      await updateDoc(doc(db, "notes", id), { title: editTitle, content: editContent });
      setEditingId(null);
      fetchNotes();
    } catch (error) { console.error("Error updating:", error); }
  };

  const handleLogout = async () => {
    try { await signOut(auth); router.push('/login'); }
    catch (error) { console.error("Error signing out:", error); }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>My Notes</h1>
        <button onClick={handleLogout} style={{ background: '#666', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>Logout</button>
      </div>

      <form onSubmit={handleAddNote} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Note Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ padding: '15px', border: '2px solid black', borderRadius: '5px' }} />
        <textarea placeholder="Note Content" value={content} onChange={(e) => setContent(e.target.value)} style={{ padding: '15px', border: '2px solid black', borderRadius: '5px', height: '100px' }} />
        <button type="submit" style={{ padding: '15px', background: 'green', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>Add Note</button>
      </form>

      <div style={{ marginTop: '30px' }}>
        {notes.map((note) => (
          <div key={note.id} style={{ border: '2px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
            {editingId === note.id ? (
              // Edit Mode
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} style={{ padding: '10px' }} />
                <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} style={{ padding: '10px' }} />
                <button onClick={() => saveEdit(note.id)} style={{ background: '#0070f3', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>Save</button>
              </div>
            ) : (
              // View Mode
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <FileText size={30} color="blue" />
                  <div>
                    <h3 style={{ margin: '0' }}>{note.title}</h3>
                    <p style={{ margin: '5px 0 0 0' }}>{note.content}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <button onClick={() => startEdit(note)} style={{ background: '#f39c12', color: 'white', border: 'none', padding: '8px', borderRadius: '5px', cursor: 'pointer' }}><Edit2 size={18} /></button>
                  <button onClick={() => deleteNote(note.id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '8px', borderRadius: '5px', cursor: 'pointer' }}><Trash2 size={18} /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
