'use client';

import { useEffect, useState } from 'react';
import apiClient from '../src/lib/apiClient'; // Import middleware yang sudah dibuat

interface Article {
  id: number;
  title: string;
  content: string;
}

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  // Fungsi Fetch Data (GET)
  const fetchArticles = async () => {
    try {
      const res = await apiClient.get('/articles');
      setArticles(res.data.data);
    } catch (error) {
      console.error("Gagal ambil data", error);
    }
  };

  // Fungsi Submit Data (POST)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post('/articles', { title, content });
      setTitle('');
      setContent('');
      fetchArticles(); // Refresh list
    } catch (error) {
      alert('Gagal menyimpan data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return (
    <main className="min-h-screen p-8 bg-gray-50 text-black">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-blue-600">
          SQLite + Next.js Gateway
        </h1>

        {/* Form Input */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Tambah Artikel Baru</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Judul Artikel"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-3 rounded bg-white border-gray-300"
              required
            />
            <textarea
              placeholder="Isi Konten"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="border p-3 rounded bg-white border-gray-300 h-24"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Menyimpan...' : 'Simpan ke Database'}
            </button>
          </form>
        </div>

        {/* List Data */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Daftar Artikel ({articles.length})</h2>
          {articles.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-lg shadow border-l-4 border-green-500">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-gray-600 mt-1">{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

