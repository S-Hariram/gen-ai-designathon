import React, { useState } from 'react';
import { useItems } from '../../hooks/useItems';
import { PlusCircle, Trash2, Loader2, CheckCircle2 } from 'lucide-react';

export const ItemList: React.FC = () => {
  const { items, loading, error, addItem, removeItem } = useItems();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setSubmitting(true);
      await addItem({ title, description });
      setTitle('');
      setDescription('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Create Item Card */}
      <div className="lg:col-span-1">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-white mb-2 flex items-center space-x-2">
            <PlusCircle className="h-5 w-5 text-indigo-400" />
            <span>Create New Entity</span>
          </h2>
          <p className="text-xs text-slate-400 mb-6">
            Demonstrating end-to-end data flow: React Component &rarr; API Client &rarr; FastAPI Router &rarr; Service &rarr; Repository &rarr; SQLite DB.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Title <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. LLM Prompt Orchestrator"
                required
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional details or instructions..."
                rows={3}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !title.trim()}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium text-sm rounded-lg transition duration-150 flex items-center justify-center space-x-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Add Record</span>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Item List Display */}
      <div className="lg:col-span-2">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>Live Database Records</span>
            </h2>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full border border-slate-700">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {error && (
            <div className="p-3 mb-4 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400 mb-2" />
              <p className="text-xs">Fetching items from backend...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-lg">
              <p className="text-sm">No items in the database yet.</p>
              <p className="text-xs text-slate-600 mt-1">Create an item using the form on the left.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-lg flex items-start justify-between hover:border-slate-600 transition"
                >
                  <div>
                    <h3 className="text-sm font-medium text-white">{item.title}</h3>
                    {item.description && (
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-3 mt-2 text-[11px] text-slate-500">
                      <span>Status: <strong className="text-slate-300">{item.status}</strong></span>
                      <span>•</span>
                      <span>Created: {new Date(item.created_at).toLocaleTimeString()}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400 rounded-md transition"
                    title="Delete item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
