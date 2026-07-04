import { useState, useRef } from 'react';

const colors = {
  primary: '#0EA5E9', primaryDark: '#2563EB', primaryLight: '#38BDF8',
  bg: '#F8FAFC', white: '#FFFFFF', text: '#0F172A', textMuted: '#64748B',
  border: '#E2E8F0', success: '#10B981', warning: '#F59E0B', danger: '#EF4444', purple: '#8B5CF6',
};

const c = (bg, color) => ({ background: bg, color });

// ── Sample Data ───────────────────────────────────────────────────────────────
const sampleQuestions = [
  { id: 1, subject: 'Science', question: 'What is the main function of the circulatory system in the human body?', choices: ['To digest food', 'To transport blood and nutrients', 'To filter air'], correct: 'B', difficulty: 'Medium', approved: true, edited: false },
  { id: 2, subject: 'Science', question: 'Which organ pumps blood throughout the human body?', choices: ['Brain', 'Lungs', 'Heart'], correct: 'C', difficulty: 'Easy', approved: true, edited: false },
  { id: 3, subject: 'Science', question: 'What do red blood cells carry throughout the body?', choices: ['Oxygen', 'Carbon dioxide', 'Water'], correct: 'A', difficulty: 'Easy', approved: false, edited: false },
  { id: 4, subject: 'Science', question: 'Which blood type is known as the universal donor?', choices: ['Type A', 'Type O', 'Type AB'], correct: 'B', difficulty: 'Hard', approved: false, edited: true },
  { id: 5, subject: 'Science', question: 'What is the smallest blood vessel in the human body called?', choices: ['Vein', 'Artery', 'Capillary'], correct: 'C', difficulty: 'Medium', approved: false, edited: false },
  { id: 6, subject: 'Science', question: 'How many chambers does the human heart have?', choices: ['2', '4', '6'], correct: 'B', difficulty: 'Easy', approved: true, edited: false },
  { id: 7, subject: 'Science', question: 'Which system works with the circulatory system to supply oxygen?', choices: ['Digestive system', 'Respiratory system', 'Nervous system'], correct: 'B', difficulty: 'Medium', approved: false, edited: false },
  { id: 8, subject: 'Science', question: 'What is the liquid component of blood called?', choices: ['Plasma', 'Serum', 'Hemoglobin'], correct: 'A', difficulty: 'Hard', approved: false, edited: false },
  { id: 9, subject: 'Science', question: 'What is the role of white blood cells in the body?', choices: ['Carry oxygen', 'Fight infections', 'Clot blood'], correct: 'B', difficulty: 'Medium', approved: true, edited: true },
  { id: 10, subject: 'Science', question: 'Which vitamin is essential for blood clotting?', choices: ['Vitamin A', 'Vitamin C', 'Vitamin K'], correct: 'C', difficulty: 'Hard', approved: false, edited: false },
];

const modules = ['Human Body Systems', 'Fractions and Decimals', 'Reading Comprehension', 'Pang-uri', 'Philippine Geography'];
const subjects = ['Science', 'Mathematics', 'English', 'Filipino', 'Araling Panlipunan'];

const aiActivity = [
  { icon: '🤖', time: '10 mins ago', text: 'AI generated 20 Science questions from Human Body Systems' },
  { icon: '✅', time: '1 hr ago', text: 'Teacher approved 15 questions' },
  { icon: '✏️', time: '2 hrs ago', text: 'Teacher edited 3 Mathematics questions' },
  { icon: '💾', time: '3 hrs ago', text: 'Questions saved successfully to the database' },
  { icon: '📄', time: '5 hrs ago', text: 'English module processed and ready for review' },
];

const steps = [
  { label: 'Module Loaded', done: true },
  { label: 'Content Extracted', done: true },
  { label: 'Learning Concepts Identified', done: true },
  { label: 'Questions Generated', done: true },
];

// ── Manual Question Modal ─────────────────────────────────────────────────────
function AddQuestionModal({ onClose, onSave }) {
  const [form, setForm] = useState({ question: '', a: '', b: '', c: '', correct: 'A', difficulty: 'Easy', subject: 'Science' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const input = { padding: '9px 12px', borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 13, outline: 'none', fontFamily: 'inherit', width: '100%', boxSizing: 'border-box' };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 18, padding: 28, width: '100%', maxWidth: 500, boxShadow: '0 25px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: colors.text }}>➕ Add Manual Question</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: colors.textMuted }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          {[['Question', 'question', 'e.g. What is the heart?'], ['Choice A', 'a', ''], ['Choice B', 'b', ''], ['Choice C', 'c', '']].map(([label, key, ph]) => (
            <div key={key}>
              <label style={{ fontSize: 12, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 5 }}>{label}</label>
              {key === 'question'
                ? <textarea rows={2} placeholder={ph} value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...input, resize: 'none' }} />
                : <input placeholder={ph || label} value={form[key]} onChange={e => set(key, e.target.value)} style={input} />}
            </div>
          ))}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[['Correct Answer', 'correct', ['A', 'B', 'C']], ['Difficulty', 'difficulty', ['Easy', 'Medium', 'Hard']], ['Subject', 'subject', subjects]].map(([label, key, opts]) => (
              <div key={key}>
                <label style={{ fontSize: 12, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 5 }}>{label}</label>
                <select value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...input, cursor: 'pointer', background: '#fff' }}>
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
            <button onClick={onClose} style={{ padding: '9px 18px', borderRadius: 10, border: `1px solid ${colors.border}`, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
            <button onClick={() => { onSave(form); onClose(); }} style={{ padding: '9px 18px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Save Question</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Edit Question Modal ───────────────────────────────────────────────────────
function EditModal({ q, onClose, onSave }) {
  const [form, setForm] = useState({ question: q.question, a: q.choices[0], b: q.choices[1], c: q.choices[2], correct: q.correct, difficulty: q.difficulty });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const input = { padding: '9px 12px', borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 13, outline: 'none', fontFamily: 'inherit', width: '100%', boxSizing: 'border-box' };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 18, padding: 28, width: '100%', maxWidth: 500, boxShadow: '0 25px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: colors.text }}>✏️ Edit Question</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: colors.textMuted }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          {[['Question', 'question'], ['Choice A', 'a'], ['Choice B', 'b'], ['Choice C', 'c']].map(([label, key]) => (
            <div key={key}>
              <label style={{ fontSize: 12, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 5 }}>{label}</label>
              {key === 'question'
                ? <textarea rows={2} value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...input, resize: 'none' }} />
                : <input value={form[key]} onChange={e => set(key, e.target.value)} style={input} />}
            </div>
          ))}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[['Correct Answer', 'correct', ['A', 'B', 'C']], ['Difficulty', 'difficulty', ['Easy', 'Medium', 'Hard']]].map(([label, key, opts]) => (
              <div key={key}>
                <label style={{ fontSize: 12, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 5 }}>{label}</label>
                <select value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...input, cursor: 'pointer', background: '#fff' }}>
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
            <button onClick={onClose} style={{ padding: '9px 18px', borderRadius: 10, border: `1px solid ${colors.border}`, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
            <button onClick={() => { onSave(form); onClose(); }} style={{ padding: '9px 18px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${colors.success}, #059669)`, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Question Card ─────────────────────────────────────────────────────────────
function QuestionCard({ q, index, onApprove, onDelete, onEdit }) {
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState(false);

  const diffColors = { Easy: { bg: '#D1FAE5', color: '#065F46' }, Medium: { bg: '#FEF3C7', color: '#92400E' }, Hard: { bg: '#FEE2E2', color: '#991B1B' } };
  const dc = diffColors[q.difficulty];
  const choiceLabels = ['A', 'B', 'C'];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 16,
        border: `1px solid ${selected ? colors.primary : hovered ? '#CBD5E1' : colors.border}`,
        padding: 18, transition: 'all 0.2s ease',
        boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.08)' : 'none',
        transform: hovered ? 'translateY(-2px)' : 'none',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
        <input type="checkbox" checked={selected} onChange={e => setSelected(e.target.checked)} style={{ marginTop: 3, flexShrink: 0, cursor: 'pointer' }} />
        <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
          {index}
        </div>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: colors.text, flex: 1, lineHeight: 1.5 }}>{q.question}</p>
        <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
          <span style={{ ...dc, fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6 }}>{q.difficulty}</span>
          {q.approved && <span style={{ background: '#D1FAE5', color: '#065F46', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6 }}>✅ Approved</span>}
          {q.edited && <span style={{ background: '#EDE9FE', color: '#5B21B6', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6 }}>✏️ Edited</span>}
        </div>
      </div>

      {/* Choices */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginLeft: 38, marginBottom: 14 }}>
        {q.choices.map((choice, i) => {
          const isCorrect = choiceLabels[i] === q.correct;
          return (
            <div key={i} style={{
              padding: '8px 12px', borderRadius: 10,
              background: isCorrect ? '#D1FAE5' : colors.bg,
              border: `1px solid ${isCorrect ? '#10B981' : colors.border}`,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 22, height: 22, borderRadius: 6, background: isCorrect ? '#10B981' : '#E2E8F0', color: isCorrect ? '#fff' : colors.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{choiceLabels[i]}</span>
              <span style={{ fontSize: 12, color: isCorrect ? '#065F46' : colors.text, fontWeight: isCorrect ? 600 : 400 }}>{choice}</span>
              {isCorrect && <span style={{ marginLeft: 'auto', fontSize: 11, color: '#10B981', fontWeight: 600 }}>✓ Correct</span>}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 6, marginLeft: 38 }}>
        <button onClick={() => onEdit(q)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#EDE9FE', color: '#5B21B6', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>✏️ Edit</button>
        <button onClick={() => onDelete(q.id)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#FEE2E2', color: '#991B1B', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>🗑 Delete</button>
        {!q.approved && <button onClick={() => onApprove(q.id)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#D1FAE5', color: '#065F46', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>✅ Approve</button>}
      </div>
    </div>
  );
}

// ── Main AI Generator Page ────────────────────────────────────────────────────
export default function AIQuestionGenerator() {
  const [questions, setQuestions] = useState(sampleQuestions);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterDiff, setFilterDiff] = useState('All');
  const [sort, setSort] = useState('Newest');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingQ, setEditingQ] = useState(null);
  const [selectedModule, setSelectedModule] = useState(modules[0]);
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [progress, setProgress] = useState(100);

  const approved = questions.filter(q => q.approved).length;
  const edited = questions.filter(q => q.edited).length;
  const pending = questions.filter(q => !q.approved).length;

  const stats = [
    { label: 'Total Modules', value: 12, icon: '📚', color: colors.primary, bg: '#E0F2FE' },
    { label: 'Questions Generated', value: questions.length, icon: '🤖', color: colors.purple, bg: '#EDE9FE' },
    { label: 'Pending Review', value: pending, icon: '⏳', color: colors.warning, bg: '#FEF3C7' },
    { label: 'Approved Questions', value: approved, icon: '✅', color: colors.success, bg: '#D1FAE5' },
  ];

  const filtered = questions
    .filter(q => filterStatus === 'All' || (filterStatus === 'Approved' ? q.approved : !q.approved))
    .filter(q => filterDiff === 'All' || q.difficulty === filterDiff)
    .filter(q => q.question.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === 'Alphabetical' ? a.question.localeCompare(b.question) : sort === 'Oldest' ? a.id - b.id : b.id - a.id);

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setProgress(0);
    let p = 0;
    const iv = setInterval(() => {
      p += 4;
      setProgress(Math.min(p, 100));
      if (p >= 100) { clearInterval(iv); setGenerating(false); setGenerated(true); }
    }, 60);
  };

  const handleApprove = (id) => setQuestions(qs => qs.map(q => q.id === id ? { ...q, approved: true } : q));
  const handleDelete = (id) => setQuestions(qs => qs.filter(q => q.id !== id));
  const handleApproveAll = () => setQuestions(qs => qs.map(q => ({ ...q, approved: true })));
  const handleSaveEdit = (form) => {
    setQuestions(qs => qs.map(q => q.id === editingQ.id ? { ...q, question: form.question, choices: [form.a, form.b, form.c], correct: form.correct, difficulty: form.difficulty, edited: true } : q));
    setEditingQ(null);
  };
  const handleAddQuestion = (form) => {
    const newQ = { id: Date.now(), subject: form.subject, question: form.question, choices: [form.a, form.b, form.c], correct: form.correct, difficulty: form.difficulty, approved: false, edited: false };
    setQuestions(qs => [newQ, ...qs]);
  };

  
const sel = { padding: '9px 12px', borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 13, outline: 'none', background: '#fff', fontFamily: 'inherit', cursor: 'pointer' };
  return (
    <div style={{ flex: 1, display: 'flex', minWidth: 0, background: colors.bg }}>
      {/* ── Main Content ── */}
      <div style={{ flex: 1, minWidth: 0, padding: 24, display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto' }}>

        {/* Header */}
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 700, color: colors.text }}>🤖 AI Question Generator</h1>
          <p style={{ margin: 0, fontSize: 13, color: colors.textMuted }}>Generate, review, edit, and manage AI-generated multiple-choice questions from Grade 5 learning modules.</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 14, padding: '18px 16px', border: `1px solid ${colors.border}`, transition: 'all 0.15s', cursor: 'default' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ margin: '0 0 3px', fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>{s.label}</p>
                  <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color: colors.text }}>{s.value}</p>
                </div>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{s.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Module Selection + AI Status */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* Module Selection */}
          <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
            <p style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 600, color: colors.text }}>📁 Select Learning Module</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: colors.textMuted, display: 'block', marginBottom: 5 }}>Subject</label>
                <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} style={{ ...sel, width: '100%' }}>
                  {subjects.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: colors.textMuted, display: 'block', marginBottom: 5 }}>Module</label>
                <select value={selectedModule} onChange={e => setSelectedModule(e.target.value)} style={{ ...sel, width: '100%' }}>
                  {modules.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div style={{ padding: '10px 12px', borderRadius: 10, background: colors.bg, border: `1px solid ${colors.border}` }}>
                  <p style={{ margin: '0 0 2px', fontSize: 10, color: colors.textMuted }}>File Type</p>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: colors.text }}>PDF</p>
                </div>
                <div style={{ padding: '10px 12px', borderRadius: 10, background: colors.bg, border: `1px solid ${colors.border}` }}>
                  <p style={{ margin: '0 0 2px', fontSize: 10, color: colors.textMuted }}>Upload Date</p>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: colors.text }}>Jun 25, 2026</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button onClick={handleGenerate} disabled={generating} style={{ flex: 1, padding: '10px', borderRadius: 10, border: 'none', background: generating ? '#CBD5E1' : `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, color: '#fff', fontSize: 13, fontWeight: 600, cursor: generating ? 'default' : 'pointer', fontFamily: 'inherit' }}>
                  {generating ? '⏳ Generating...' : '🤖 Generate AI Questions'}
                </button>
                <button style={{ padding: '10px 14px', borderRadius: 10, border: `1px solid ${colors.border}`, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}>👁 Preview</button>
              </div>
            </div>
          </div>

          {/* AI Processing Status */}
          <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
            <p style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 600, color: colors.text }}>⚡ AI Processing Status</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {steps.map((step, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: step.done ? '#D1FAE5' : colors.bg, border: `2px solid ${step.done ? colors.success : colors.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0 }}>
                    {step.done ? '✓' : ''}
                  </div>
                  <span style={{ fontSize: 13, color: step.done ? colors.text : colors.textMuted, fontWeight: step.done ? 500 : 400 }}>{step.label}</span>
                  {step.done && <span style={{ marginLeft: 'auto', fontSize: 10, color: colors.success, fontWeight: 600 }}>Done</span>}
                </div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: colors.textMuted, marginBottom: 6 }}>
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div style={{ height: 8, background: colors.bg, borderRadius: 4, border: `1px solid ${colors.border}`, overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: `linear-gradient(90deg, ${colors.primaryLight}, ${colors.primaryDark})`, borderRadius: 4, transition: 'width 0.1s linear' }} />
              </div>
              {generated && <p style={{ margin: '10px 0 0', fontSize: 12, color: colors.success, fontWeight: 600 }}>✅ {questions.length} questions generated successfully!</p>}
            </div>

            {/* Summary mini cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginTop: 16 }}>
              {[['Generated', questions.length, '🤖', '#EDE9FE', colors.purple], ['Approved', approved, '✅', '#D1FAE5', colors.success], ['Edited', edited, '✏️', '#FEF3C7', colors.warning], ['Pending', pending, '⏳', '#FEE2E2', colors.danger]].map(([label, val, icon, bg, color]) => (
                <div key={label} style={{ padding: '10px 12px', borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{icon}</span>
                  <div>
                    <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color }}>{val}</p>
                    <p style={{ margin: 0, fontSize: 10, color }}>{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters + Bulk Actions */}
        <div style={{ background: '#fff', borderRadius: 14, padding: '14px 18px', border: `1px solid ${colors.border}`, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 160 }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 13 }}>🔍</span>
            =
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={sel}>
            {['All', 'Approved', 'Pending'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={filterDiff} onChange={e => setFilterDiff(e.target.value)} style={sel}>
            {['All', 'Easy', 'Medium', 'Hard'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} style={sel}>
            {['Newest', 'Oldest', 'Alphabetical'].map(s => <option key={s}>{s}</option>)}
          </select>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { label: '✅ Approve All', color: colors.success, bg: '#D1FAE5', action: handleApproveAll },
              { label: '➕ Add Question', color: colors.purple, bg: '#EDE9FE', action: () => setShowAddModal(true) },
              { label: '🔄 Regenerate', color: colors.primary, bg: '#E0F2FE', action: handleGenerate },
              { label: '📤 Export', color: colors.warning, bg: '#FEF3C7', action: () => {} },
            ].map((btn, i) => (
              <button key={i} onClick={btn.action} style={{ padding: '8px 12px', borderRadius: 8, border: 'none', background: btn.bg, color: btn.color, fontSize: 11, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit', transition: 'opacity 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >{btn.label}</button>
            ))}
          </div>
        </div>

        {/* Questions List */}
        {filtered.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ margin: 0, fontSize: 13, color: colors.textMuted }}>Showing {filtered.length} question{filtered.length !== 1 ? 's' : ''}</p>
            {filtered.map((q, i) => (
              <QuestionCard
                key={q.id} q={q} index={i + 1}
                onApprove={handleApprove}
                onDelete={handleDelete}
                onEdit={q => setEditingQ(q)}
              />
            ))}
          </div>
        ) : (
          <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${colors.border}`, padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🤖</div>
            <h3 style={{ margin: '0 0 8px', color: colors.text }}>No AI-generated questions available.</h3>
            <p style={{ margin: '0 0 20px', color: colors.textMuted, fontSize: 13 }}>Select a module and generate your first set of questions.</p>
            <button onClick={handleGenerate} style={{ padding: '10px 24px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, color: '#fff', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              Generate Your First Questions
            </button>
          </div>
        )}
      </div>

      {/* ── Right Sidebar ── */}
      <aside style={{ width: 260, flexShrink: 0, borderLeft: `1px solid ${colors.border}`, background: '#fff', padding: 20, display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto' }}>

        {/* Teacher Info */}
        <div style={{ background: `linear-gradient(135deg, #0F172A, #1E3A5F)`, borderRadius: 14, padding: 16, color: '#fff', textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', fontSize: 20, fontWeight: 700 }}>T</div>
          <p style={{ margin: '0 0 2px', fontWeight: 700, fontSize: 14 }}>Your Teacher</p>
          <p style={{ margin: '0 0 10px', fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Grade 5 Science</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(16,185,129,0.2)', padding: '3px 10px', borderRadius: 20 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors.success }} />
            <span style={{ fontSize: 10, color: '#6EE7B7' }}>Online</span>
          </div>
        </div>

        {/* Upcoming Reviews */}
        <div>
          <p style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: colors.text }}>📋 Upcoming Reviews</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'Review Science Questions', due: 'Today', color: colors.danger },
              { label: 'Approve Math Module Qs', due: 'Tomorrow', color: colors.warning },
              { label: 'Edit English Questions', due: 'Friday', color: colors.primary },
            ].map((task, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 10, background: colors.bg, border: `1px solid ${colors.border}` }}>
                <div style={{ width: 4, height: 32, borderRadius: 2, background: task.color, flexShrink: 0 }} />
                <div>
                  <p style={{ margin: '0 0 1px', fontSize: 12, fontWeight: 500, color: colors.text }}>{task.label}</p>
                  <p style={{ margin: 0, fontSize: 10, color: colors.textMuted }}>Due: {task.due}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Processed */}
        <div>
          <p style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: colors.text }}>🕐 AI Activity</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {aiActivity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 15, flexShrink: 0 }}>{a.icon}</span>
                <div>
                  <p style={{ margin: '0 0 1px', fontSize: 11, color: colors.text, lineHeight: 1.4 }}>{a.text}</p>
                  <p style={{ margin: 0, fontSize: 10, color: colors.textMuted }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips */}
        <div style={{ background: '#EFF6FF', borderRadius: 14, padding: 16, border: `1px solid #BFDBFE` }}>
          <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: colors.primaryDark }}>💡 Quick Tips</p>
          {['Review questions before approving them for students.', 'Edit AI questions to match your teaching style.', 'Approve questions to push them to the OceanSurf game.', 'Use filters to quickly find pending questions.'].map((tip, i) => (
            <p key={i} style={{ margin: '0 0 6px', fontSize: 11, color: '#1E40AF', lineHeight: 1.5 }}>• {tip}</p>
          ))}
        </div>

      </aside>

      {/* Modals */}
      {showAddModal && <AddQuestionModal onClose={() => setShowAddModal(false)} onSave={handleAddQuestion} />}
      {editingQ && <EditModal q={editingQ} onClose={() => setEditingQ(null)} onSave={handleSaveEdit} />}
    </div>
  );
}