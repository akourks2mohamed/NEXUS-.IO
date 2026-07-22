import React, { useState, useEffect } from 'react';
import { getApiToken, updateApiToken } from '../../services/api';
import { Cpu, Copy, Check, Send, Key, Terminal, Code, Sparkles, RefreshCw } from 'lucide-react';

export const N8nWebhookDoc: React.FC = () => {
  const [token, setToken] = useState('n8n_secret_token_12345');
  const [copied, setCopied] = useState(false);
  const [testTitle, setTestTitle] = useState('Genshin Impact 5.3 Character Leaks & Free Primogems');
  const [testCategory, setTestCategory] = useState('Guides & Codes');
  const [testContent, setTestContent] = useState('## New Natlan Pyro Archon Abilities\n\nAccording to recent beta data, the Pyro Archon introduces revolutionary elemental resonance buffs.\n\n### Active Redeem Codes\n- `NATLAN53SPECIAL` - 100 Primogems');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getApiToken().then(t => setToken(t));
  }, []);

  const handleCopyCurl = () => {
    const curl = `curl -X POST "${window.location.origin}/api/v1/articles" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${token}" \\
  -d '{
    "title": "Top Mobile Game Release 2026",
    "content": "## UE5 Performance\\n\\nMobile graphics benchmark review.",
    "meta_description": "Comprehensive mobile gaming analysis",
    "category": "Mobile Games",
    "tags": ["n8n", "AI-Generated"],
    "status": "draft"
  }'`;

    navigator.clipboard.writeText(curl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendTestWebhook = async () => {
    try {
      setIsLoading(true);
      setTestResponse(null);

      const res = await fetch('/api/v1/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: testTitle,
          content: testContent,
          meta_description: 'Auto-generated article created via n8n integration test.',
          category: testCategory,
          tags: ['n8n-Workflow', 'ChatGPT-Draft', 'Automated'],
          status: 'draft'
        })
      });

      const data = await res.json();
      setTestResponse(JSON.stringify(data, null, 2));
    } catch (err: unknown) {
      setTestResponse(`Error sending webhook: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerateToken = async () => {
    const newToken = `n8n_${Math.random().toString(36).substring(2, 10)}_${Date.now()}`;
    try {
      const updated = await updateApiToken(newToken);
      setToken(updated);
      alert('New API Token saved successfully!');
    } catch (err: unknown) {
      alert(`Failed to update token: ${(err as Error).message}`);
    }
  };

  return (
    <div id="n8n-webhook-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-purple-500/30 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-xl">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">
              n8n & ChatGPT Automated Content Pipeline API
            </h2>
            <p className="text-xs text-slate-300">
              POST endpoint for external n8n workflows to push AI-generated SEO articles directly into Drafts.
            </p>
          </div>
        </div>
      </div>

      {/* Token Config Box */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Key className="w-4 h-4 text-amber-500" /> Webhook Authentication Bearer Token
          </h3>
          <button
            onClick={handleRegenerateToken}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Regenerate Token
          </button>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-3 rounded-xl border border-slate-700 text-xs font-mono text-amber-300">
          <span className="text-slate-500">Authorization: Bearer</span>
          <span className="flex-1 font-bold select-all">{token}</span>
          <button
            onClick={handleCopyCurl}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors flex items-center gap-1 font-sans text-[10px] font-bold"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied cURL' : 'Copy cURL'}
          </button>
        </div>
      </div>

      {/* Payload Specification */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Endpoint Specification */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="w-4 h-4 text-indigo-500" /> Webhook Request Schema
          </h3>

          <div className="p-3 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono space-y-1 border border-slate-700">
            <div><span className="text-emerald-400 font-bold">POST</span> /api/v1/articles</div>
            <div className="text-slate-400">Content-Type: application/json</div>
            <div className="text-slate-400">Authorization: Bearer {token}</div>
          </div>

          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-slate-700 dark:text-slate-300">Accepted JSON Fields:</h4>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc pl-4 font-mono text-[11px]">
              <li><strong className="text-indigo-400">title</strong> (string, required) - Article headline</li>
              <li><strong className="text-indigo-400">content</strong> (string, required) - Markdown / HTML body</li>
              <li><strong className="text-indigo-400">meta_description</strong> (string) - SEO snippet</li>
              <li><strong className="text-indigo-400">category</strong> (string) - Mobile Games, App Reviews, etc.</li>
              <li><strong className="text-indigo-400">status</strong> (string) - "draft" (default) or "published"</li>
              <li><strong className="text-indigo-400">cpa_offer_id</strong> (string) - ID of CPA offer to attach</li>
            </ul>
          </div>
        </div>

        {/* Live Test Console */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-amber-500" /> Interactive n8n Webhook Simulator
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Simulated Title</label>
              <input 
                type="text"
                value={testTitle}
                onChange={(e) => setTestTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Content Markdown</label>
              <textarea 
                rows={3}
                value={testContent}
                onChange={(e) => setTestContent(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 font-mono text-[11px] text-slate-900 dark:text-slate-100"
              />
            </div>

            <button
              onClick={handleSendTestWebhook}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black py-2.5 rounded-xl shadow transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              {isLoading ? 'Executing POST Request...' : 'Send Live POST /api/v1/articles'}
            </button>
          </div>

          {testResponse && (
            <div className="mt-3 p-3 bg-slate-950 text-emerald-400 border border-emerald-500/30 rounded-xl font-mono text-[11px] max-h-48 overflow-y-auto">
              <pre>{testResponse}</pre>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
