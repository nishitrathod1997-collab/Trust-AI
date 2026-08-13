import React, { useState } from 'react';
import { Upload, Link as LinkIcon, FileText, ChevronDown, ChevronUp, Plus, Trash2, CheckCircle, Info } from 'lucide-react';
import { UserEvidenceItem } from '../types/trustai';

interface OptionalEvidenceProps {
  userEvidence: UserEvidenceItem[];
  setUserEvidence: React.Dispatch<React.SetStateAction<UserEvidenceItem[]>>;
}

export const OptionalEvidence: React.FC<OptionalEvidenceProps> = ({
  userEvidence,
  setUserEvidence,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'pdf' | 'url' | 'text'>('pdf');

  // Input states
  const [urlInput, setUrlInput] = useState('');
  const [textTitle, setTextTitle] = useState('');
  const [textBody, setTextBody] = useState('');
  const [fileNotice, setFileNotice] = useState<string | null>(null);

  // File Upload Handler (PDF)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setFileNotice('Please select a PDF document.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      const newItem: UserEvidenceItem = {
        id: `pdf-${Date.now()}`,
        type: 'pdf',
        title: file.name,
        fileName: file.name,
        content: base64,
      };
      setUserEvidence((prev) => [...prev, newItem]);
      setFileNotice(`Added "${file.name}" as user evidence.`);
      setTimeout(() => setFileNotice(null), 3000);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // URL Add Handler
  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    let formattedUrl = urlInput.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }

    const newItem: UserEvidenceItem = {
      id: `url-${Date.now()}`,
      type: 'url',
      title: formattedUrl.replace(/^https?:\/\//, '').split('/')[0] || 'User URL',
      content: formattedUrl,
    };

    setUserEvidence((prev) => [...prev, newItem]);
    setUrlInput('');
  };

  // Text Add Handler
  const handleAddText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textBody.trim()) return;

    const newItem: UserEvidenceItem = {
      id: `text-${Date.now()}`,
      type: 'text',
      title: textTitle.trim() || 'User Pasted Reference Text',
      content: textBody.trim(),
    };

    setUserEvidence((prev) => [...prev, newItem]);
    setTextTitle('');
    setTextBody('');
  };

  const handleRemoveItem = (id: string) => {
    setUserEvidence((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-6">
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden transition-all">
        {/* Accordion Toggle Header */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#1a1a1a] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center">
              <Upload className="w-4 h-4 text-[#c5a368]" />
            </div>
            <div>
              <span className="text-sm font-semibold text-slate-200">
                Add your own evidence
              </span>
              <span className="ml-2.5 text-[9px] uppercase font-bold tracking-widest text-[#c5a368] px-2 py-0.5 rounded bg-[#c5a368]/10 border border-[#c5a368]/30">
                OPTIONAL
              </span>
              <p className="text-xs text-slate-400 font-normal">
                PDFs, web links, or text snippets to combine with automatic search
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {userEvidence.length > 0 && (
              <span className="text-xs font-semibold px-2.5 py-1 bg-[#c5a368]/20 text-[#c5a368] border border-[#c5a368]/30 rounded-full flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                {userEvidence.length} source{userEvidence.length > 1 ? 's' : ''} added
              </span>
            )}
            {isOpen ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </div>
        </button>

        {/* Accordion Content */}
        {isOpen && (
          <div className="px-5 pb-5 pt-2 border-t border-white/5 bg-[#0e0e0e]">
            {/* Tabs */}
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('pdf')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'pdf'
                    ? 'bg-[#c5a368] text-black shadow-sm'
                    : 'bg-[#181818] text-slate-400 hover:text-white hover:bg-[#202020]'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('url')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'url'
                    ? 'bg-[#c5a368] text-black shadow-sm'
                    : 'bg-[#181818] text-slate-400 hover:text-white hover:bg-[#202020]'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                <span>Add URL</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('text')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'text'
                    ? 'bg-[#c5a368] text-black shadow-sm'
                    : 'bg-[#181818] text-slate-400 hover:text-white hover:bg-[#202020]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Paste Text</span>
              </button>
            </div>

            {/* PDF Upload Tab */}
            {activeTab === 'pdf' && (
              <div className="p-4 rounded-xl border border-dashed border-white/10 bg-[#141414] text-center">
                <Upload className="w-8 h-8 text-[#c5a368] mx-auto mb-2" />
                <p className="text-xs font-medium text-slate-300 mb-1">
                  Upload research papers, reports, academic PDFs, or company documents
                </p>
                <p className="text-[11px] text-slate-500 mb-3">
                  PDF contents will be extracted and analyzed as a "User-provided source"
                </p>

                <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#c5a368] hover:bg-white text-black rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow transition-all">
                  <span>Choose PDF File</span>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {fileNotice && (
                  <p className="text-xs text-[#c5a368] font-medium mt-2.5">
                    {fileNotice}
                  </p>
                )}
              </div>
            )}

            {/* Add URL Tab */}
            {activeTab === 'url' && (
              <form onSubmit={handleAddUrl} className="flex gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/research-article"
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#c5a368]"
                />
                <button
                  type="submit"
                  disabled={!urlInput.trim()}
                  className="px-4 py-2 bg-[#c5a368] hover:bg-white text-black rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 whitespace-nowrap flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Link</span>
                </button>
              </form>
            )}

            {/* Paste Text Tab */}
            {activeTab === 'text' && (
              <form onSubmit={handleAddText} className="space-y-2.5">
                <input
                  type="text"
                  value={textTitle}
                  onChange={(e) => setTextTitle(e.target.value)}
                  placeholder="Document Title or Source Name (optional)"
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#c5a368]"
                />
                <textarea
                  value={textBody}
                  onChange={(e) => setTextBody(e.target.value)}
                  placeholder="Paste article, abstract, or raw reference text here..."
                  rows={3}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#c5a368] resize-none"
                />
                <button
                  type="submit"
                  disabled={!textBody.trim()}
                  className="px-4 py-2 bg-[#c5a368] hover:bg-white text-black rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Attach Text Snippet</span>
                </button>
              </form>
            )}

            {/* Added Items List */}
            {userEvidence.length > 0 && (
              <div className="mt-4 pt-3 border-t border-white/5">
                <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.2em] block mb-2">
                  Attached User Evidence ({userEvidence.length})
                </span>
                <div className="space-y-2">
                  {userEvidence.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-lg bg-[#141414] border border-white/5 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        {item.type === 'pdf' && <FileText className="w-4 h-4 text-[#c5a368] shrink-0" />}
                        {item.type === 'url' && <LinkIcon className="w-4 h-4 text-cyan-400 shrink-0" />}
                        {item.type === 'text' && <FileText className="w-4 h-4 text-amber-400 shrink-0" />}
                        <span className="font-medium text-slate-200 truncate">{item.title}</span>
                        <span className="text-[9px] bg-[#0a0a0a] text-[#c5a368] px-1.5 py-0.5 rounded border border-[#c5a368]/20 font-mono uppercase shrink-0">
                          {item.type}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-[#202020] transition-colors"
                        title="Remove evidence item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
