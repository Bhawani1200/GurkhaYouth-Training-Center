import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { publicApi } from '../../services/api';
import { useScrollReveal } from '../../hooks/useAnimations';
import type { Instructor, MediaAsset, Notice, Program, SiteSettings } from '../../types';
import { NoticeCard, ProgramCard } from '../../components/ui/SharedCards';

export const ProgramsPage: React.FC = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [status, setStatus] = useState('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => { publicApi.getPrograms().then(setPrograms).catch(() => {}); }, []);
  useScrollReveal([programs]);

  const filtered = programs.filter((p) => {
    const okStatus = status === 'ALL' || p.batchStatus === status;
    const q = query.trim().toLowerCase();
    const okQuery = !q || `${p.title} ${p.category} ${p.shortDescription}`.toLowerCase().includes(q);
    return okStatus && okQuery;
  });

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">Training Catalog</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">All Pre-Recruitment Programs</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-base sm:text-lg">Choose from full 6-month British Army &amp; SPF tracks or specialized physical, academic, interview, and pre-medical bootcamps.</p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {['ALL', 'ONGOING', 'UPCOMING'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatus(st)}
                className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider ${
                  status === st ? 'bg-brand-surface text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {st === 'ALL' ? 'All Programs' : st}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs..."
            className="w-full lg:w-72 rounded-sm border border-slate-300 px-4 py-2.5 text-sm focus:border-brand-crimson focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p, idx) => (
            <ProgramCard key={p.id} program={p} delay={idx * 80} />
          ))}
        </div>
      </section>
    </>
  );
};

export const ProgramDetailPage: React.FC<{ onOpenInquiry: () => void }> = ({ onOpenInquiry }) => {
  const { slug } = useParams();
  const [program, setProgram] = useState<Program | null>(null);

  useEffect(() => {
    if (slug) publicApi.getProgram(slug).then(setProgram).catch(() => {});
  }, [slug]);

  if (!program) return <div className="p-16 text-center text-muted">Loading program...</div>;

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/programs" className="text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline">← All Programs</Link>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-3">{program.title}</h1>
          <p className="text-slate-300 mt-3 text-base sm:text-lg max-w-3xl">{program.shortDescription}</p>
        </div>
      </section>
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {program.thumbnailUrl && <img src={program.thumbnailUrl} alt={program.title} className="w-full h-72 object-cover rounded border border-slate-200 shadow-sm" />}
          <div className="bg-white rounded border border-slate-200 p-6 sm:p-8 prose-gy" dangerouslySetInnerHTML={{ __html: program.fullDescription }} />
        </div>
        <aside>
          <div className="bg-subtle border border-slate-200 rounded p-6 space-y-4 sticky top-24">
            <h3 className="font-heading font-bold text-lg text-ink">Batch Summary</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Track</dt><dd className="font-semibold">{program.track.replace('_', ' ')}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Duration</dt><dd className="font-semibold">{program.duration}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Fee</dt><dd className="font-bold text-brand-crimson">{program.feeLabel}</dd></div>
            </dl>
            <button type="button" onClick={onOpenInquiry} className="w-full py-3 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white font-bold text-xs uppercase tracking-wider transition">
              Inquire Now →
            </button>
          </div>
        </aside>
      </section>
    </>
  );
};

export const AboutPage: React.FC = () => {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  useEffect(() => { publicApi.getInstructors().then(setInstructors).catch(() => {}); }, []);

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">About Us</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">Built by Veterans, Focused on Character</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-base sm:text-lg">GurkhaYouth Training Center in Pokhara combines retired military discipline with modern sports science and academic coaching.</p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="bg-subtle border border-slate-200 rounded p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-extrabold text-ink mb-5">Daily Residential Training Timetable</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="bg-white p-4 rounded border border-slate-200"><strong className="text-brand-crimson block">05:00 – 07:30 AM</strong>Morning Track, 2.4km &amp; Hill Doko Carry</div>
            <div className="bg-white p-4 rounded border border-slate-200"><strong className="text-brand-crimson block">09:30 – 01:00 PM</strong>English, Mathematics &amp; IQ Classroom</div>
            <div className="bg-white p-4 rounded border border-slate-200"><strong className="text-brand-crimson block">04:00 – 05:45 PM</strong>Strength, Heaves, Mobility &amp; Recovery</div>
            <div className="bg-white p-4 rounded border border-slate-200"><strong className="text-brand-crimson block">07:30 – 09:30 PM</strong>Supervised Study Hall &amp; Mock Interviews</div>
          </div>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-extrabold text-ink mb-6">Meet Our Instructors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instructors.map((ins) => (
              <div key={ins.id} className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm">
                <img src={ins.photoUrl} alt={ins.fullName} className="w-full h-56 object-cover" />
                <div className="p-5">
                  <h3 className="font-bold text-ink text-base">{ins.fullName}</h3>
                  <div className="text-xs font-semibold text-brand-crimson mt-0.5">{ins.rankOrRole}</div>
                  <p className="text-xs text-muted mt-2 leading-relaxed">{ins.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const GalleryPage: React.FC<{ onOpenLightbox: (item: { src: string; caption: string }) => void }> = ({ onOpenLightbox }) => {
  const [items, setItems] = useState<MediaAsset[]>([]);
  useEffect(() => { publicApi.getGallery().then(setItems).catch(() => {}); }, []);

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">Campus &amp; Ground</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">Training Photo Gallery</h1>
        </div>
      </section>
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => onOpenLightbox({ src: img.fileUrl, caption: `${img.captionTitle || img.title} — ${img.description || ''}` })}
            className="group rounded overflow-hidden border border-slate-200 shadow-sm text-left bg-white hover:shadow-lg transition"
          >
            <div className="h-[270px] overflow-hidden bg-slate-100">
              <img src={img.fileUrl} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <div className="font-heading font-bold text-ink text-lg min-h-[1.75rem] truncate">{img.captionTitle || img.title}</div>
              {img.description && <p className="text-sm text-muted mt-1 line-clamp-2 min-h-[2.5rem]">{img.description}</p>}
            </div>
          </button>
        ))}
      </section>
    </>
  );
};

export const NoticesPage: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  useEffect(() => { publicApi.getNotices().then(setNotices).catch(() => {}); }, []);
  useScrollReveal([notices]);

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">Updates &amp; Articles</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">Recruitment Notices &amp; Training Guides</h1>
        </div>
      </section>
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {notices.map((n, idx) => (
          <NoticeCard key={n.id} notice={n} delay={idx * 80} />
        ))}
      </section>
    </>
  );
};

export const NoticeDetailPage: React.FC = () => {
  const { slug } = useParams();
  const [notice, setNotice] = useState<Notice | null>(null);
  useEffect(() => { if (slug) publicApi.getNotice(slug).then(setNotice).catch(() => {}); }, [slug]);

  if (!notice) return <div className="p-16 text-center text-muted">Loading notice...</div>;
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/notices" className="text-sm font-bold text-brand-crimson hover:underline">← Back to Notices</Link>
      <div className="text-xs font-bold uppercase text-muted mt-4">{notice.category} • {new Date(notice.publishedAt).toDateString()}</div>
      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink mt-2">{notice.title}</h1>
      {notice.thumbnailUrl && <img src={notice.thumbnailUrl} alt={notice.title} className="w-full h-72 object-cover rounded border border-slate-200 my-6" />}
      <div className="prose-gy bg-white border border-slate-200 rounded p-6 sm:p-8" dangerouslySetInnerHTML={{ __html: notice.contentHtml }} />
    </article>
  );
};

export const ContactPage: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const [form, setForm] = useState({ fullName: '', age: '', phone: '', email: '', district: '', selectedProgram: 'British Army', message: '' });
  const [done, setDone] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await publicApi.submitInquiry({ ...form, age: form.age ? Number(form.age) : null, preferredTrack: form.selectedProgram });
    setDone(res.message);
    setForm({ fullName: '', age: '', phone: '', email: '', district: '', selectedProgram: 'British Army', message: '' });
  };

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">Get In Touch</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">Contact &amp; Student Inquiry</h1>
        </div>
      </section>
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4 bg-subtle border border-slate-200 rounded p-6">
          <h2 className="font-heading font-extrabold text-xl text-ink">Campus Details</h2>
          <p className="text-sm text-muted">📍 <strong>Address:</strong> {settings.address}</p>
          <p className="text-sm text-muted">📞 <strong>Phone:</strong> {settings.hotlinePhone || settings.phone}</p>
          <p className="text-sm text-muted">✉ <strong>Email:</strong> {settings.email}</p>
        </div>
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded p-6 sm:p-8 shadow-sm">
          {done && <div className="mb-4 p-4 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold">{done}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required placeholder="Full Name *" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm" />
              <input type="number" placeholder="Age (18–21)" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm" />
              <input placeholder="District" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm" />
            </div>
            <textarea rows={4} placeholder="Message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm" />
            <button type="submit" className="px-8 py-3.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white font-bold text-xs uppercase tracking-wider">
              Submit Inquiry →
            </button>
          </form>
        </div>
      </section>
    </>
  );
};
