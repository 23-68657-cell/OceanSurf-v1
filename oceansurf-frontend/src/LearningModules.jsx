import { useState, useRef } from 'react';

const colors = {
  primary: '#0EA5E9', primaryDark: '#2563EB', primaryLight: '#38BDF8',
  bg: '#F8FAFC', white: '#FFFFFF', text: '#0F172A', textMuted: '#64748B',
  border: '#E2E8F0', success: '#10B981', warning: '#F59E0B', danger: '#EF4444', purple: '#8B5CF6',
};

const allModules = [
  { id: 1, title: 'Human Body Systems', subject: 'Science', icon: '🔬', desc: 'Explore the major systems of the human body including circulatory, respiratory, and digestive systems.', date: 'Jun 25, 2026', fileType: 'PDF', grade: 5, color: '#10B981', bg: '#D1FAE5' },
  { id: 2, title: 'Fractions and Decimals', subject: 'Mathematics', icon: '➗', desc: 'Understanding fractions, decimals, and their relationships through real-world applications.', date: 'Jun 24, 2026', fileType: 'DOCX', grade: 5, color: '#0EA5E9', bg: '#E0F2FE' },
  { id: 3, title: 'Reading Comprehension', subject: 'English', icon: '📖', desc: 'Develop reading skills through guided comprehension strategies and critical thinking exercises.', date: 'Jun 23, 2026', fileType: 'PDF', grade: 5, color: '#8B5CF6', bg: '#EDE9FE' },
  { id: 4, title: 'Pang-uri', subject: 'Filipino', icon: '🇵🇭', desc: 'Pag-aaral ng mga pang-uri at kung paano gamitin ang mga ito nang wasto sa pangungusap.', date: 'Jun 22, 2026', fileType: 'DOCX', grade: 5, color: '#F59E0B', bg: '#FEF3C7' },
  { id: 5, title: 'Philippine Geography', subject: 'Araling Panlipunan', icon: '🗺️', desc: 'Study of Philippine geography including landforms, bodies of water, and regional characteristics.', date: 'Jun 21, 2026', fileType: 'PDF', grade: 5, color: '#EF4444', bg: '#FEE2E2' },
  { id: 6, title: 'Ecosystems and Biodiversity', subject: 'Science', icon: '🌿', desc: 'Learn about different ecosystems, food chains, and the importance of biodiversity in nature.', date: 'Jun 20, 2026', fileType: 'PDF', grade: 5, color: '#10B981', bg: '#D1FAE5' },
  { id: 7, title: 'Geometry Basics', subject: 'Mathematics', icon: '📐', desc: 'Introduction to geometric shapes, angles, perimeter, area, and spatial reasoning concepts.', date: 'Jun 19, 2026', fileType: 'DOCX', grade: 5, color: '#0EA5E9', bg: '#E0F2FE' },
  { id: 8, title: 'Creative Writing', subject: 'English', icon: '✍️', desc: 'Develop writing skills through narrative, descriptive, and expository writing exercises.', date: 'Jun 18, 2026', fileType: 'DOCX', grade: 5, color: '#8B5CF6', bg: '#EDE9FE' },
  { id: 9, title: 'Pang-abay', subject: 'Filipino', icon: '📝', desc: 'Pag-unawa sa pang-abay at kung paano nito binabago ang kahulugan ng pandiwa sa pangungusap.', date: 'Jun 17, 2026', fileType: 'PDF', grade: 5, color: '#F59E0B', bg: '#FEF3C7' },
  { id: 10, title: 'Philippine History', subject: 'Araling Panlipunan', icon: '🏛️', desc: 'Overview of Philippine history from pre-colonial era to the present day independence.', date: 'Jun 16, 2026', fileType: 'PDF', grade: 5, color: '#EF4444', bg: '#FEE2E2' },
  { id: 11, title: 'Matter and Its Properties', subject: 'Science', icon: '⚗️', desc: 'Understanding the states of matter, physical and chemical properties, and changes in matter.', date: 'Jun 15, 2026', fileType: 'PDF', grade: 5, color: '#10B981', bg: '#D1FAE5' },
  { id: 12, title: 'Data and Graphs', subject: 'Mathematics', icon: '📊', desc: 'Collecting, organizing, and interpreting data using bar graphs, line graphs, and pie charts.', date: 'Jun 14, 2026', fileType: 'DOCX', grade: 5, color: '#0EA5E9', bg: '#E0F2FE' },
];

const recentUploads = [
  { title: 'Fractions', subject: 'Mathematics', time: '2 hrs ago', icon: '➗', color: '#0EA5E9' },
  { title: 'Ecosystems', subject: 'Science', time: '5 hrs ago', icon: '🌿', color: '#10B981' },
  { title: 'Reading Skills', subject: 'English', time: '1 day ago', icon: '📖', color: '#8B5CF6' },
  { title: 'Pang-abay', subject: 'Filipino', time: '2 days ago', icon: '📝', color: '#F59E0B' },
  { title: 'PH History', subject: 'Araling Panlipunan', time: '3 days ago', icon: '🏛️', color: '#EF4444' },
];

const subjects = ['All Subjects', 'Mathematics', 'Science', 'English', 'Filipino', 'Araling Panlipunan'];
const subjectCounts = { Mathematics: 3, Science: 3, English: 2, Filipino: 2, 'Araling Panlipunan': 2 };

function UploadModal({ onClose }) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileRef = useRef(null);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 18, padding: 32, width: '100%', maxWidth: 520, boxShadow: '0 25px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: colors.text }}>📤 Upload Learning Module</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: colors.textMuted }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 6 }}>Module Title</label>
            <input placeholder="e.g. Human Body Systems" style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 13, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', color: colors.text }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 6 }}>Subject</label>
            <select style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 13, outline: 'none', background: '#fff', fontFamily: 'inherit', color: colors.text }}>
              {subjects.filter(s => s !== 'All Subjects').map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: colors.text, display: 'block', marginBottom: 6 }}>Description</label>
            <textarea placeholder="Brief description of the module..." rows={3} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 13, outline: 'none', resize: 'none', fontFamily: 'inherit', boxSizing: 'border-box', color: colors.text }} />
          </div>
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) setFileName(f.name); }}
            onClick={() => fileRef.current.click()}
            style={{ border: `2px dashed ${dragOver ? colors.primary : colors.border}`, borderRadius: 12, padding: '28px 20px', textAlign: 'center', background: dragOver ? '#EFF6FF' : colors.bg, cursor: 'pointer', transition: 'all 0.15s ease' }}
          >
            <input ref={fileRef} type="file" accept=".pdf,.docx,.jpg,.png" style={{ display: 'none' }} onChange={e => { if (e.target.files[0]) setFileName(e.target.files[0].name); }} />
            <div style={{ fontSize: 32, marginBottom: 8 }}>☁️</div>
            <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: colors.text }}>{fileName || 'Drag & drop your file here'}</p>
            <p style={{ margin: 0, fontSize: 11, color: colors.textMuted }}>Supports PDF, DOCX, JPG, PNG</p>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
            <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: 10, border: `1px solid ${colors.border}`, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', color: colors.text }}>Cancel</button>
            <button style={{ padding: '10px 20px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Upload Module</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ mod, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const fileColors = { PDF: { bg: '#FEE2E2', color: '#991B1B' }, DOCX: { bg: '#DBEAFE', color: '#1E40AF' }, JPG: { bg: '#FEF3C7', color: '#92400E' }, PNG: { bg: '#D1FAE5', color: '#065F46' } };
  const fc = fileColors[mod.fileType] || fileColors.PDF;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: '#fff', borderRadius: 16, border: `1px solid ${hovered ? colors.primary : colors.border}`, overflow: 'hidden', transition: 'all 0.2s ease', transform: hovered ? 'translateY(-4px)' : 'none', boxShadow: hovered ? '0 12px 32px rgba(14,165,233,0.15)' : '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column' }}
    >
      <div style={{ height: 4, background: `linear-gradient(90deg, ${mod.color}, ${colors.primaryLight})` }} />
      <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: mod.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{mod.icon}</div>
            <div>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: colors.text, lineHeight: 1.3 }}>{mod.title}</p>
              <p style={{ margin: '2px 0 0', fontSize: 11, color: mod.color, fontWeight: 600 }}>{mod.subject}</p>
            </div>
          </div>
          <span style={{ background: fc.bg, color: fc.color, fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6, flexShrink: 0 }}>{mod.fileType}</span>
        </div>
        <p style={{ margin: 0, fontSize: 12, color: colors.textMuted, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{mod.desc}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 'auto' }}>
          <span style={{ fontSize: 10, background: '#DBEAFE', color: '#1E40AF', padding: '3px 8px', borderRadius: 6, fontWeight: 600 }}>Grade {mod.grade}</span>
          <span style={{ fontSize: 10, color: colors.textMuted, marginLeft: 'auto' }}>📅 {mod.date}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {[
            { label: '👁 View', color: colors.primary, bg: '#E0F2FE' },
            { label: '✏️ Edit', color: '#10B981', bg: '#D1FAE5' },
            { label: '🤖 AI Questions', color: '#8B5CF6', bg: '#EDE9FE' },
            { label: '🗑 Delete', color: '#EF4444', bg: '#FEE2E2', action: onDelete },
          ].map((btn, i) => (
            <button key={i} onClick={btn.action} style={{ padding: '7px 4px', borderRadius: 8, border: 'none', background: btn.bg, color: btn.color, fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'opacity 0.15s', fontFamily: 'inherit' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >{btn.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Quick Action Button — uses React state instead of DOM mutation ─────────────
function QuickActionButton({ icon, label, color, action }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={action}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', borderRadius: 10,
        border: `1px solid ${hovered ? color : colors.border}`,
        background: hovered ? color : '#fff',
        color: hovered ? '#fff' : colors.text,
        cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
        transition: 'all 0.15s', width: '100%',
      }}
    >
      <span style={{ fontSize: 18 }}>{icon}</span>
      <span style={{ fontSize: 12, fontWeight: 500 }}>{label}</span>
    </button>
  );
}

export default function LearningModules() {
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('All Subjects');
  const [sort, setSort] = useState('Newest');
  const [showModal, setShowModal] = useState(false);
  const [modules, setModules] = useState(allModules);
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = modules
    .filter(m => subject === 'All Subjects' || m.subject === subject)
    .filter(m => m.title.toLowerCase().includes(search.toLowerCase()) || m.subject.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'Alphabetical') return a.title.localeCompare(b.title);
      if (sort === 'Oldest') return a.id - b.id;
      return b.id - a.id;
    });

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const stats = [
    { label: 'Total Modules', value: modules.length, icon: '📚', color: '#0EA5E9', bg: '#E0F2FE' },
    { label: 'Mathematics', value: subjectCounts.Mathematics, icon: '➗', color: '#2563EB', bg: '#DBEAFE' },
    { label: 'Science', value: subjectCounts.Science, icon: '🔬', color: '#10B981', bg: '#D1FAE5' },
    { label: 'Recently Uploaded', value: 3, icon: '🆕', color: '#F59E0B', bg: '#FEF3C7' },
  ];

  const storageUsed = 4.8, storageTotal = 20;
  const storagePct = (storageUsed / storageTotal) * 100;

  const input = {
    padding: '9px 14px', borderRadius: 10, border: `1px solid ${colors.border}`,
    fontSize: 13, outline: 'none', background: '#fff', fontFamily: 'inherit', color: colors.text,
  };

  return (
    <div style={{ flex: 1, display: 'flex', gap: 0, minWidth: 0, background: colors.bg }}>
      <div style={{ flex: 1, minWidth: 0, padding: 24, display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto' }}>

        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 700, color: colors.text }}>📚 Learning Modules</h1>
          <p style={{ margin: 0, fontSize: 13, color: colors.textMuted }}>Manage, upload, and organize instructional learning materials for Grade 5 students.</p>
        </div>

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

        <div style={{ background: '#fff', borderRadius: 14, padding: '16px 20px', border: `1px solid ${colors.border}`, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14 }}>🔍</span>
            <input placeholder="Search modules..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} style={{ ...input, paddingLeft: 36, width: '100%', boxSizing: 'border-box' }} />
          </div>
          <select value={subject} onChange={e => { setSubject(e.target.value); setPage(1); }} style={{ ...input, cursor: 'pointer' }}>
            {subjects.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ ...input, cursor: 'pointer' }}>
            {['Newest', 'Oldest', 'Alphabetical'].map(s => <option key={s}>{s}</option>)}
          </select>
          <button onClick={() => setShowModal(true)} style={{ padding: '9px 20px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit' }}>+ Upload Module</button>
        </div>

        {paginated.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {paginated.map(mod => (
              <ModuleCard key={mod.id} mod={mod} onDelete={() => setModules(prev => prev.filter(m => m.id !== mod.id))} />
            ))}
          </div>
        ) : (
          <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${colors.border}`, padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📭</div>
            <h3 style={{ margin: '0 0 8px', color: colors.text }}>No learning modules found.</h3>
            <p style={{ margin: '0 0 20px', color: colors.textMuted, fontSize: 13 }}>Try adjusting your search or upload your first module.</p>
            <button onClick={() => setShowModal(true)} style={{ padding: '10px 24px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, color: '#fff', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Upload First Module</button>
          </div>
        )}

        {totalPages > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13, color: colors.textMuted }}>
            <span>Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length} modules</span>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${colors.border}`, background: '#fff', cursor: page === 1 ? 'default' : 'pointer', color: page === 1 ? colors.border : colors.textMuted, fontFamily: 'inherit' }}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${p === page ? colors.primary : colors.border}`, background: p === page ? colors.primary : '#fff', color: p === page ? '#fff' : colors.textMuted, cursor: 'pointer', fontWeight: p === page ? 700 : 400, fontFamily: 'inherit' }}>{p}</button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${colors.border}`, background: '#fff', cursor: page === totalPages ? 'default' : 'pointer', color: page === totalPages ? colors.border : colors.textMuted, fontFamily: 'inherit' }}>›</button>
            </div>
          </div>
        )}
      </div>

      <aside style={{ width: 260, flexShrink: 0, borderLeft: `1px solid ${colors.border}`, background: '#fff', padding: 20, display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto' }}>

        <div style={{ background: `linear-gradient(135deg, #0F172A, #1E3A5F)`, borderRadius: 14, padding: 18, color: '#fff' }}>
          <p style={{ margin: '0 0 4px', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Storage Used</p>
          <p style={{ margin: '0 0 12px', fontSize: 22, fontWeight: 700 }}>{storageUsed} GB <span style={{ fontSize: 13, fontWeight: 400, color: 'rgba(255,255,255,0.5)' }}>/ {storageTotal} GB</span></p>
          <div style={{ height: 6, background: 'rgba(255,255,255,0.15)', borderRadius: 3, marginBottom: 10 }}>
            <div style={{ width: `${storagePct}%`, height: '100%', background: `linear-gradient(90deg, ${colors.primaryLight}, ${colors.primary})`, borderRadius: 3 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
            <span>{storagePct.toFixed(0)}% used</span>
            <span>152 Files</span>
          </div>
        </div>

        <div>
          <p style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: colors.text }}>🕐 Recent Uploads</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recentUploads.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, border: `1px solid ${colors.border}`, background: colors.bg, cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = colors.primary; }}
                onMouseLeave={e => { e.currentTarget.style.background = colors.bg; e.currentTarget.style.borderColor = colors.border; }}
              >
                <div style={{ width: 34, height: 34, borderRadius: 10, background: item.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{item.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 1px', fontSize: 12, fontWeight: 600, color: colors.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</p>
                  <p style={{ margin: 0, fontSize: 10, color: colors.textMuted }}>{item.subject} · {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: colors.text }}>⚡ Quick Actions</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <QuickActionButton icon="📤" label="Upload Module" color={colors.primary} action={() => setShowModal(true)} />
            <QuickActionButton icon="🤖" label="Generate AI Questions" color="#8B5CF6" action={() => {}} />
            <QuickActionButton icon="📁" label="Organize Modules" color="#10B981" action={() => {}} />
            <QuickActionButton icon="📊" label="View Reports" color="#F59E0B" action={() => {}} />
          </div>
        </div>

      </aside>

      {showModal && <UploadModal onClose={() => setShowModal(false)} />}
    </div>
  );
}