import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getDatabase, onChildAdded, push, ref, serverTimestamp } from 'firebase/database';
import { app } from '../firebase.js';

export default function Chat() {
  const { productId } = useParams();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (!app) return; // fallback in firebase.js when env not set
    const db = getDatabase(app);
    const messagesRef = ref(db, `chats/${productId}`);
    const unsub = onChildAdded(messagesRef, snap => {
      setMessages(prev => [...prev, snap.val()]);
    });
    return () => unsub();
  }, [productId]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function sendMessage(e) {
    e.preventDefault();
    if (!text.trim()) return;
    if (!app) {
      setMessages(prev => [...prev, { text, createdAt: Date.now(), user: 'You (local mock)' }]);
      setText('');
      return;
    }
    const db = getDatabase(app);
    const messagesRef = ref(db, `chats/${productId}`);
    await push(messagesRef, { text, createdAt: serverTimestamp(), user: 'You' });
    setText('');
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold">Chat about product #{productId}</h1>
      <div className="mt-6 card p-4">
        <div className="h-80 overflow-y-auto space-y-2">
          {messages.map((m, idx) => (
            <div key={idx} className="rounded-lg bg-midnight-900 px-3 py-2">
              <p className="text-xs text-slate-400">{m.user || 'User'}</p>
              <p>{m.text}</p>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="mt-4 flex gap-2" onSubmit={sendMessage}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Type a message" className="flex-1 rounded bg-midnight-900 border border-midnight-700 px-3 py-2" />
          <button className="btn btn-primary" type="submit">Send</button>
        </form>
        {!app && <p className="mt-2 text-xs text-slate-400">Chat running in local mock mode (set Firebase env to enable realtime).</p>}
      </div>
    </div>
  );
}


