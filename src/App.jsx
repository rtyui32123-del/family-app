import React, { useState, useEffect } from 'react';
import { Heart, Cake, Users, BookHeart, Plus, X, Calendar, Phone, Droplet, Trash2, Edit3, Sparkles } from 'lucide-react';

// localStorage 헬퍼
const STORAGE_KEY = 'family-app-data';
const loadData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) { return null; }
};
const saveData = (data) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [anniversaries, setAnniversaries] = useState([]);
  const [members, setMembers] = useState([]);
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  // 초기 로드 + 시드
  useEffect(() => {
    const existing = loadData();
    if (existing) {
      setAnniversaries(existing.anniversaries || []);
      setMembers(existing.members || []);
      setMemories(existing.memories || []);
    } else {
      const currentYear = new Date().getFullYear();
      const seedAnn = [
        { id: 'a1', type: '생일', title: '아버지 생신', date: `${currentYear}-09-09`, note: '' },
        { id: 'a2', type: '생일', title: '어머니 생신', date: `${currentYear}-03-30`, note: '' },
        { id: 'a3', type: '생일', title: '장모님 생신', date: `${currentYear}-11-08`, note: '' },
        { id: 'a4', type: '생일', title: '내 생일', date: `${currentYear}-10-08`, note: '' },
        { id: 'a5', type: '생일', title: '세현(아내) 생일', date: `${currentYear}-10-07`, note: '하루 차이 🥰' },
        { id: 'a6', type: '결혼기념일', title: '결혼기념일', date: '2025-01-05', note: '' },
        { id: 'a7', type: '연인이 된 날', title: '처음 교제한 날', date: '2023-11-04', note: '우리의 시작' },
      ];
      const seedMem = [
        { id: 'm1', name: '아버지', relation: '아버지', emoji: '👨', birthday: '9월 9일', phone: '', blood: '', note: '' },
        { id: 'm2', name: '어머니', relation: '어머니', emoji: '👩', birthday: '3월 30일', phone: '', blood: '', note: '' },
        { id: 'm3', name: '장모님', relation: '장모님', emoji: '🌸', birthday: '11월 8일', phone: '', blood: '', note: '' },
        { id: 'm4', name: '세현', relation: '아내', emoji: '💕', birthday: '10월 7일', phone: '', blood: '', note: '' },
      ];
      setAnniversaries(seedAnn);
      setMembers(seedMem);
      setMemories([]);
      saveData({ anniversaries: seedAnn, members: seedMem, memories: [] });
    }
    setLoading(false);
  }, []);

  // 자동 저장
  useEffect(() => {
    if (!loading) saveData({ anniversaries, members, memories });
  }, [anniversaries, members, memories, loading]);

  const getDday = (dateStr, isAnnual = true) => {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr);
    if (isAnnual) {
      const thisYear = new Date(today.getFullYear(), target.getMonth(), target.getDate());
      if (thisYear < today) thisYear.setFullYear(today.getFullYear() + 1);
      return Math.round((thisYear - today) / (1000 * 60 * 60 * 24));
    } else {
      return Math.round((today - target) / (1000 * 60 * 60 * 24));
    }
  };

  const newId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const saveItem = (type, item) => {
    const withId = item.id ? item : { ...item, id: newId() };
    if (type === 'anniversary') {
      setAnniversaries(prev => {
        const idx = prev.findIndex(p => p.id === withId.id);
        if (idx >= 0) { const copy = [...prev]; copy[idx] = withId; return copy; }
        return [...prev, withId];
      });
    } else if (type === 'member') {
      setMembers(prev => {
        const idx = prev.findIndex(p => p.id === withId.id);
        if (idx >= 0) { const copy = [...prev]; copy[idx] = withId; return copy; }
        return [...prev, withId];
      });
    } else {
      setMemories(prev => {
        const idx = prev.findIndex(p => p.id === withId.id);
        if (idx >= 0) { const copy = [...prev]; copy[idx] = withId; return copy; }
        return [...prev, withId];
      });
    }
  };

  const deleteItem = (type, id) => {
    if (!confirm('정말 삭제하시겠어요?')) return;
    if (type === 'anniversary') setAnniversaries(prev => prev.filter(p => p.id !== id));
    else if (type === 'member') setMembers(prev => prev.filter(p => p.id !== id));
    else setMemories(prev => prev.filter(p => p.id !== id));
  };

  const upcomingAnniversaries = [...anniversaries]
    .map(a => ({ ...a, dday: getDday(a.date, true) }))
    .sort((a, b) => (a.dday ?? 999) - (b.dday ?? 999));

  const typeColors = {
    '생일': { bg: 'bg-rose-100', text: 'text-rose-700', emoji: '🎂' },
    '결혼기념일': { bg: 'bg-amber-100', text: 'text-amber-800', emoji: '💍' },
    '연인이 된 날': { bg: 'bg-pink-100', text: 'text-pink-700', emoji: '💕' },
    '기타 기념일': { bg: 'bg-orange-100', text: 'text-orange-700', emoji: '✨' },
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #fdf6f0 0%, #fce8e6 100%)' }} className="flex items-center justify-center">
        <Heart className="w-12 h-12 text-rose-400 animate-pulse" fill="currentColor" />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #fdf6f0 0%, #fce8e6 50%, #fdf6f0 100%)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <header className="grain relative pt-10 pb-6 px-6" style={{ paddingTop: 'calc(2.5rem + env(safe-area-inset-top))' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300"></div>
            <Heart className="w-4 h-4 text-rose-400" fill="currentColor" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300"></div>
          </div>
          <h1 className="display-font text-4xl md:text-5xl font-bold text-stone-800 mb-2 tracking-tight">
            우리 가족 이야기
          </h1>
          <p className="text-stone-500 text-sm ornament inline-block">소중한 순간을 담는 작은 공간</p>
        </div>
      </header>

      <nav className="sticky top-0 z-20 backdrop-blur-md bg-[#fdf6f0]/80 border-b border-stone-200/60">
        <div className="max-w-4xl mx-auto px-4 flex justify-center gap-1 md:gap-2 py-2 overflow-x-auto">
          {[
            { id: 'dashboard', label: '홈', icon: Heart },
            { id: 'anniversary', label: '기념일', icon: Cake },
            { id: 'members', label: '가족', icon: Users },
            { id: 'memories', label: '추억', icon: BookHeart },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all whitespace-nowrap ${
                  active ? 'bg-stone-800 text-amber-50 shadow-md' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Icon className="w-4 h-4" fill={active && tab.id === 'dashboard' ? 'currentColor' : 'none'} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="fade-up space-y-8">
            <section>
              <h2 className="display-font text-2xl font-bold text-stone-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                다가오는 날들
              </h2>
              {upcomingAnniversaries.length === 0 ? (
                <div className="paper-card rounded-2xl p-10 text-center">
                  <Cake className="w-12 h-12 mx-auto mb-3 text-stone-300" />
                  <p className="text-stone-500 mb-4">아직 등록된 기념일이 없어요</p>
                  <button onClick={() => { setActiveTab('anniversary'); setShowModal('anniversary'); }}
                    className="px-5 py-2 bg-stone-800 text-amber-50 rounded-full text-sm">
                    첫 기념일 추가하기
                  </button>
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {upcomingAnniversaries.slice(0, 4).map((ann, i) => {
                    const color = typeColors[ann.type] || typeColors['기타 기념일'];
                    return (
                      <div key={ann.id} className="paper-card rounded-2xl p-5 fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                        <div className="flex items-start justify-between mb-2">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs ${color.bg} ${color.text}`}>
                            <span>{color.emoji}</span>{ann.type}
                          </span>
                          <div className="display-font text-2xl font-bold text-stone-800">
                            {ann.dday === 0 ? 'D-DAY' : `D-${ann.dday}`}
                          </div>
                        </div>
                        <h3 className="text-lg text-stone-800 mb-1">{ann.title}</h3>
                        <p className="text-xs text-stone-500">
                          {new Date(ann.date).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })}
                          {ann.note && ` · ${ann.note}`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {members.length > 0 && (
              <section>
                <h2 className="display-font text-2xl font-bold text-stone-800 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-rose-500" />우리 가족
                </h2>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {members.map((m, i) => (
                    <div key={m.id} className="paper-card rounded-2xl p-4 min-w-[140px] text-center fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                      <div className="w-14 h-14 mx-auto mb-2 rounded-full bg-gradient-to-br from-rose-200 to-amber-200 flex items-center justify-center text-2xl">
                        {m.emoji || '🌸'}
                      </div>
                      <div className="text-sm text-stone-800">{m.name}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{m.relation}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {memories.length > 0 && (
              <section>
                <h2 className="display-font text-2xl font-bold text-stone-800 mb-4 flex items-center gap-2">
                  <BookHeart className="w-5 h-5 text-pink-500" />간직한 추억
                </h2>
                <div className="space-y-3">
                  {memories.slice(0, 3).map((memo, i) => (
                    <div key={memo.id} className="paper-card rounded-2xl p-5 fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                      <div className="flex items-baseline gap-3 mb-1">
                        <h3 className="display-font text-lg text-stone-800">{memo.title}</h3>
                        <span className="text-xs text-stone-500">
                          {memo.date && new Date(memo.date).toLocaleDateString('ko-KR')}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">{memo.content}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {activeTab === 'anniversary' && (
          <div className="fade-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="display-font text-2xl font-bold text-stone-800">기념일</h2>
              <button onClick={() => { setEditingItem(null); setShowModal('anniversary'); }}
                className="flex items-center gap-1.5 px-4 py-2 bg-stone-800 text-amber-50 rounded-full text-sm">
                <Plus className="w-4 h-4" /> 추가
              </button>
            </div>
            {upcomingAnniversaries.length === 0 ? (
              <div className="paper-card rounded-2xl p-12 text-center">
                <Cake className="w-12 h-12 mx-auto mb-3 text-stone-300" />
                <p className="text-stone-500">아직 등록된 기념일이 없어요</p>
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {upcomingAnniversaries.map((ann, i) => {
                  const color = typeColors[ann.type] || typeColors['기타 기념일'];
                  return (
                    <div key={ann.id} className="paper-card rounded-2xl p-5 fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                      <div className="flex items-start justify-between mb-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs ${color.bg} ${color.text}`}>
                          <span>{color.emoji}</span>{ann.type}
                        </span>
                        <div className="flex gap-1">
                          <button onClick={() => { setEditingItem(ann); setShowModal('anniversary'); }} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => deleteItem('anniversary', ann.id)} className="p-1.5 rounded-full hover:bg-rose-50 text-rose-400">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <h3 className="text-lg text-stone-800 mb-1">{ann.title}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs text-stone-500">
                          {new Date(ann.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                        <span className="display-font text-sm text-stone-700 font-bold">
                          {ann.dday === 0 ? 'D-DAY' : `D-${ann.dday}`}
                        </span>
                      </div>
                      {ann.note && <p className="text-xs text-stone-500 mt-2 italic">"{ann.note}"</p>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'members' && (
          <div className="fade-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="display-font text-2xl font-bold text-stone-800">가족 구성원</h2>
              <button onClick={() => { setEditingItem(null); setShowModal('member'); }}
                className="flex items-center gap-1.5 px-4 py-2 bg-stone-800 text-amber-50 rounded-full text-sm">
                <Plus className="w-4 h-4" /> 추가
              </button>
            </div>
            {members.length === 0 ? (
              <div className="paper-card rounded-2xl p-12 text-center">
                <Users className="w-12 h-12 mx-auto mb-3 text-stone-300" />
                <p className="text-stone-500">가족을 추가해보세요</p>
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {members.map((m, i) => (
                  <div key={m.id} className="paper-card rounded-2xl p-5 fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-rose-200 to-amber-200 flex items-center justify-center text-3xl">
                        {m.emoji || '🌸'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg text-stone-800">{m.name}</h3>
                            <p className="text-xs text-rose-600 mb-2">{m.relation}</p>
                          </div>
                          <div className="flex gap-1">
                            <button onClick={() => { setEditingItem(m); setShowModal('member'); }} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => deleteItem('member', m.id)} className="p-1.5 rounded-full hover:bg-rose-50 text-rose-400">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-1 text-xs text-stone-600">
                          {m.birthday && <div className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {m.birthday}</div>}
                          {m.phone && <div className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> <a href={`tel:${m.phone}`} className="text-stone-700">{m.phone}</a></div>}
                          {m.blood && <div className="flex items-center gap-1.5"><Droplet className="w-3 h-3" /> {m.blood}형</div>}
                          {m.note && <div className="text-stone-500 italic mt-1">"{m.note}"</div>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'memories' && (
          <div className="fade-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="display-font text-2xl font-bold text-stone-800">추억 메모</h2>
              <button onClick={() => { setEditingItem(null); setShowModal('memory'); }}
                className="flex items-center gap-1.5 px-4 py-2 bg-stone-800 text-amber-50 rounded-full text-sm">
                <Plus className="w-4 h-4" /> 추가
              </button>
            </div>
            {memories.length === 0 ? (
              <div className="paper-card rounded-2xl p-12 text-center">
                <BookHeart className="w-12 h-12 mx-auto mb-3 text-stone-300" />
                <p className="text-stone-500">소중한 추억을 기록해보세요</p>
              </div>
            ) : (
              <div className="space-y-3">
                {[...memories].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).map((memo, i) => (
                  <div key={memo.id} className="paper-card rounded-2xl p-6 fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="display-font text-xl text-stone-800 mb-1">{memo.title}</h3>
                        {memo.date && (
                          <p className="text-xs text-rose-600 mb-3">
                            {new Date(memo.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
                            {(() => {
                              const d = getDday(memo.date, false);
                              return d > 0 ? ` · ${d.toLocaleString()}일째` : '';
                            })()}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => { setEditingItem(memo); setShowModal('memory'); }} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteItem('memory', memo.id)} className="p-1.5 rounded-full hover:bg-rose-50 text-rose-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-stone-600 leading-relaxed whitespace-pre-wrap">{memo.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-center text-xs text-stone-400">
        <div className="ornament inline-block">made with love</div>
      </footer>

      {showModal && (
        <Modal
          type={showModal}
          item={editingItem}
          onClose={() => { setShowModal(null); setEditingItem(null); }}
          onSave={(data) => {
            saveItem(showModal, data);
            setShowModal(null);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}

function Modal({ type, item, onClose, onSave }) {
  const [form, setForm] = useState(() => {
    if (item) return { ...item };
    if (type === 'anniversary') return { type: '생일', title: '', date: '', note: '' };
    if (type === 'member') return { name: '', relation: '', emoji: '🌸', birthday: '', phone: '', blood: '', note: '' };
    return { title: '', date: '', content: '' };
  });

  const titles = {
    anniversary: item ? '기념일 수정' : '새 기념일',
    member: item ? '가족 정보 수정' : '가족 구성원 추가',
    memory: item ? '추억 수정' : '새 추억',
  };

  const emojis = ['🌸', '🌿', '☀️', '🌙', '⭐', '🦋', '🐻', '🐰', '🐱', '🐶', '🌺', '🍀', '👨', '👩', '👦', '👧'];

  const handleSubmit = () => {
    if (type === 'anniversary' && (!form.title || !form.date)) { alert('제목과 날짜를 입력해주세요'); return; }
    if (type === 'member' && (!form.name || !form.relation)) { alert('이름과 관계를 입력해주세요'); return; }
    if (type === 'memory' && (!form.title || !form.content)) { alert('제목과 내용을 입력해주세요'); return; }
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-stone-900/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[#fdf6f0] w-full md:max-w-lg md:rounded-3xl rounded-t-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
        style={{ boxShadow: '0 -10px 40px rgba(0,0,0,0.15)', paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="display-font text-2xl font-bold text-stone-800">{titles[type]}</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full">
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>

        <div className="space-y-4">
          {type === 'anniversary' && (
            <>
              <Field label="종류">
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="input-style">
                  <option>생일</option><option>결혼기념일</option><option>연인이 된 날</option><option>기타 기념일</option>
                </select>
              </Field>
              <Field label="제목">
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-style" placeholder="예: 엄마 생신" />
              </Field>
              <Field label="날짜">
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="input-style" />
              </Field>
              <Field label="메모 (선택)">
                <input value={form.note || ''} onChange={e => setForm({ ...form, note: e.target.value })} className="input-style" placeholder="한 줄 메모" />
              </Field>
            </>
          )}

          {type === 'member' && (
            <>
              <Field label="이모지">
                <div className="flex flex-wrap gap-2">
                  {emojis.map(e => (
                    <button key={e} type="button" onClick={() => setForm({ ...form, emoji: e })}
                      className={`w-10 h-10 rounded-full text-xl flex items-center justify-center transition ${
                        form.emoji === e ? 'bg-rose-200 scale-110' : 'bg-stone-100'
                      }`}>{e}</button>
                  ))}
                </div>
              </Field>
              <Field label="이름">
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-style" />
              </Field>
              <Field label="관계">
                <input value={form.relation} onChange={e => setForm({ ...form, relation: e.target.value })} className="input-style" placeholder="예: 아버지, 배우자, 첫째" />
              </Field>
              <Field label="생일 (선택)">
                <input value={form.birthday || ''} onChange={e => setForm({ ...form, birthday: e.target.value })} className="input-style" placeholder="예: 9월 9일" />
              </Field>
              <Field label="연락처 (선택)">
                <input type="tel" value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} className="input-style" placeholder="010-0000-0000" />
              </Field>
              <Field label="혈액형 (선택)">
                <select value={form.blood || ''} onChange={e => setForm({ ...form, blood: e.target.value })} className="input-style">
                  <option value="">선택 안 함</option><option>A</option><option>B</option><option>O</option><option>AB</option>
                </select>
              </Field>
              <Field label="특이사항 (선택)">
                <input value={form.note || ''} onChange={e => setForm({ ...form, note: e.target.value })} className="input-style" placeholder="알레르기, 좋아하는 것 등" />
              </Field>
            </>
          )}

          {type === 'memory' && (
            <>
              <Field label="제목">
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-style" placeholder="예: 처음 만난 날" />
              </Field>
              <Field label="날짜">
                <input type="date" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} className="input-style" />
              </Field>
              <Field label="내용">
                <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={5} className="input-style resize-none" placeholder="그날의 이야기를 적어보세요..." />
              </Field>
            </>
          )}
        </div>

        <div className="flex gap-2 mt-6">
          <button onClick={onClose} className="flex-1 py-3 rounded-full border border-stone-300 text-stone-600">취소</button>
          <button onClick={handleSubmit} className="flex-1 py-3 rounded-full bg-stone-800 text-amber-50">저장</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs text-stone-600 mb-1.5 ml-1">{label}</label>
      {children}
    </div>
  );
}
