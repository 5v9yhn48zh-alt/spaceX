import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../config/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        router.push('/chat');
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">💼 InvestorChat</h1>
          <div className="space-x-4">
            <Link href="/login" className="px-4 py-2 text-slate-300 hover:text-white transition">
              Login
            </Link>
            <Link href="/signup" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6 text-white leading-tight">
              Connect with Investment Opportunities
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Real-time messaging platform designed for seamless investor-founder communication. Chat with potential partners instantly.
            </p>
            <div className="flex gap-4">
              <Link href="/signup" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
                Get Started
              </Link>
              <Link href="/login" className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition font-semibold">
                Login
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="bg-gradient-to-br from-blue-900/20 to-blue-900/5 border border-blue-500/20 rounded-xl p-6 hover:border-blue-500/50 transition">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-lg font-semibold text-white mb-2">Real-Time Messaging</h3>
              <p className="text-slate-400">Instant message delivery with live notifications</p>
            </div>
            <div className="bg-gradient-to-br from-green-900/20 to-green-900/5 border border-green-500/20 rounded-xl p-6 hover:border-green-500/50 transition">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="text-lg font-semibold text-white mb-2">Secure Authentication</h3>
              <p className="text-slate-400">Enterprise-grade security with Firebase</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/20 to-purple-900/5 border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/50 transition">
              <div className="text-3xl mb-3">📱</div>
              <h3 className="text-lg font-semibold text-white mb-2">Responsive Design</h3>
              <p className="text-slate-400">Works perfectly on desktop, tablet, and mobile</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-800/50 border-y border-slate-700/50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Why Choose InvestorChat?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Fast & Reliable', desc: 'Lightning-fast message delivery powered by Firebase' },
              { title: 'User Friendly', desc: 'Intuitive interface designed for investors and founders' },
              { title: 'Always Online', desc: 'Access your conversations 24/7 from anywhere' },
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900/50 border-t border-slate-700/50 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <p>&copy; 2024 InvestorChat. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
