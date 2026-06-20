import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { auth, db } from '../config/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
  getDocs,
} from 'firebase/firestore';
import Link from 'next/link';

interface Message {
  id: string;
  text: string;
  sender: string;
  senderName: string;
  recipientId: string;
  timestamp: any;
}

interface User {
  uid: string;
  email: string;
  displayName: string;
}

export default function Chat() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        fetchAllUsers();
      } else {
        router.push('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const fetchAllUsers = async () => {
    try {
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const usersList: User[] = [];
      usersSnapshot.forEach((doc) => {
        if (doc.id !== auth.currentUser?.uid) {
          usersList.push({
            uid: doc.id,
            email: doc.data().email,
            displayName: doc.data().displayName,
          });
        }
      });
      setUsers(usersList);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    if (!user || !selectedUser) return;

    const q = query(
      collection(db, 'messages'),
      where('participants', 'array-contains', user.uid),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (
          (data.sender === user.uid && data.recipientId === selectedUser.uid) ||
          (data.sender === selectedUser.uid && data.recipientId === user.uid)
        ) {
          msgs.push({
            id: doc.id,
            ...data,
          } as Message);
        }
      });
      setMessages(msgs);
      scrollToBottom();
    });

    return () => unsubscribe();
  }, [user, selectedUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !selectedUser || !user) return;

    try {
      await addDoc(collection(db, 'messages'), {
        text: inputMessage,
        sender: user.uid,
        senderName: user.displayName || user.email,
        recipientId: selectedUser.uid,
        participants: [user.uid, selectedUser.uid].sort(),
        timestamp: serverTimestamp(),
      });
      setInputMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-slate-400 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-400">💼 InvestorChat</Link>
        <div className="flex items-center gap-4">
          <span className="text-slate-300">{user.displayName || user.email}</span>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-64 bg-slate-800/50 border-r border-slate-700/50 overflow-y-auto">
          <div className="p-4 border-b border-slate-700/50">
            <h2 className="text-lg font-semibold text-white">Investors & Founders</h2>
            <p className="text-sm text-slate-400">({users.length})</p>
          </div>
          <div className="space-y-2 p-4">
            {users.length === 0 ? (
              <p className="text-slate-400 text-sm">No users available</p>
            ) : (
              users.map((u) => (
                <button
                  key={u.uid}
                  onClick={() => setSelectedUser(u)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition ${
                    selectedUser?.uid === u.uid
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700/50'
                  }`}
                >
                  <p className="font-medium">{u.displayName}</p>
                  <p className="text-sm opacity-75">{u.email}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {selectedUser ? (
          <div className="flex-1 flex flex-col">
            <div className="bg-slate-800/50 border-b border-slate-700/50 px-6 py-4">
              <h3 className="text-lg font-semibold text-white">{selectedUser.displayName}</h3>
              <p className="text-sm text-slate-400">{selectedUser.email}</p>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-slate-400">
                  <p>No messages yet. Start a conversation!</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === user.uid ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-3 rounded-lg ${
                        msg.sender === user.uid
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-700 text-slate-100'
                      }`}
                    >
                      <p className="text-sm font-semibold">{msg.senderName}</p>
                      <p>{msg.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {msg.timestamp?.toDate().toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={sendMessage} className="border-t border-slate-700/50 p-6 bg-slate-900/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-medium"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            <p>Select a user to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}
