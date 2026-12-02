import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Code2, Cpu, FlaskConical, Users, Sparkles } from 'lucide-react';
import { useRealtimeCollection, useRealtimeStats } from '../lib/hooks';
import { EventCard } from '../components/EventCard';
import { ImageModal } from '../components/ImageModal';
import type { EventItem, PaperItem, ProjectItem, UpdateItem } from '../lib/types';

const pillars = [
  { icon: BookOpen, title: 'Learn', copy: 'Build a strong foundation in computational intelligence through shared learning and hands-on workshops.' },
  { icon: Code2, title: 'Build', copy: 'Turn ideas into useful projects, experiment with emerging tools, and learn by making.' },
  { icon: FlaskConical, title: 'Research', copy: 'Explore open questions in intelligent systems and share your work with the wider community.' },
  { icon: Users, title: 'Connect', copy: 'Meet curious peers, faculty, researchers, and practitioners who care about what comes next.' },
];

export const HomePage: React.FC = () => {
  const { stats } = useRealtimeStats();
  const [modalImg, setModalImg] = useState<string | null>(null);
  const { data: events, loading: eventsLoading } = useRealtimeCollection<EventItem>({ table: 'events', orderColumn: 'event_date', ascending: true });
  const { data: projects } = useRealtimeCollection<ProjectItem>({ table: 'projects', orderColumn: 'created_at', ascending: false });
  const { data: papers } = useRealtimeCollection<PaperItem>({ table: 'papers', orderColumn: 'created_at', ascending: false });
  const { data: updates, loading: updatesLoading } = useRealtimeCollection<UpdateItem>({ table: 'updates', orderColumn: 'created_at', ascending: false });
  const upcomingEvents = events.filter((event) => (event.lifecycle_stage || 'upcoming') === 'upcoming').slice(0, 3);

  return <div className="home-page">
    <section className="home-hero">
      <div className="home-hero-inner max-w-7xl mx-auto px-6">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-dot" /> IEEE Computational Intelligence Society · VVCE</div>
          <h1>Intelligence meets <span>imagination.</span></h1>
          <p>A community of curious minds exploring computational intelligence, artificial intelligence, and the future of technology.</p>
          <div className="hero-actions"><Link to="/committee" className="primary-action">Explore our chapter <ArrowRight size={17} /></Link><Link to="/events" className="secondary-action">Discover events <ArrowUpRight size={16} /></Link></div>
          <div className="hero-location"><span>VVCE</span> Vidyavardhaka College of Engineering · Mysuru</div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85" alt="Illustration of an artificial intelligence neural network" loading="eager" />
          <div className="visual-caption"><span>01 / COMPUTATIONAL INTELLIGENCE</span><Cpu size={17} /></div>
        </div>
      </div>
      <div className="hero-bottom max-w-7xl mx-auto px-6"><span>Curiosity, put into practice.</span><span>Scroll to explore ↓</span></div>
    </section>

    <section className="intro-section content-width" id="about">
      <div className="section-kicker">A chapter for the curious</div>
      <div className="intro-grid"><h2>Technology is shaped by the questions we ask.</h2><div><p>IEEE CIS VVCE brings students together to understand and create intelligent systems. Through chapter activities, collaboration, and experimentation, we make space to learn the ideas behind the technology—and build with purpose.</p><Link className="text-link" to="/committee">Meet the chapter <ArrowRight size={16} /></Link></div></div>
    </section>

    <section className="pillars-section"><div className="content-width"><div className="section-kicker">How we explore</div><div className="pillars-grid">{pillars.map(({ icon: Icon, title, copy }, i) => <article className="pillar" key={title}><div className="pillar-index">0{i + 1}</div><Icon size={22} strokeWidth={1.7} /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

    {(eventsLoading || upcomingEvents.length > 0) && <section className="content-width showcase-section"><div className="section-heading-row"><div><div className="section-kicker">On the calendar</div><h2>Meet us at the next one.</h2></div><Link className="text-link" to="/events">All events <ArrowRight size={16} /></Link></div>{eventsLoading ? <div className="loading-row" aria-label="Loading events"><span /><span /><span /></div> : <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{upcomingEvents.map((event) => <EventCard key={event.id} event={event} onImageClick={setModalImg} />)}</div>}</section>}

    <section className="chapter-note"><div className="content-width note-grid"><div><div className="section-kicker">Rooted in Mysuru. Connected worldwide.</div><h2>Local community.<br /><span>Global ideas.</span></h2></div><div className="note-copy"><p>As a student chapter of the IEEE Computational Intelligence Society at VVCE, we connect our campus community with a global field spanning neural networks, evolutionary computation, fuzzy systems, and intelligent applications.</p><Link to="/resources" className="text-link">Explore learning resources <ArrowRight size={16} /></Link></div></div></section>

    {projects.length > 0 && <section className="content-width showcase-section"><div className="section-heading-row"><div><div className="section-kicker">Made by our community</div><h2>Ideas in the making.</h2></div><Link className="text-link" to="/projects">Explore projects <ArrowRight size={16} /></Link></div><div className="home-project-grid">{projects.slice(0, 3).map((project, i) => <Link to="/projects" className="home-project" key={project.id}><span className="project-index">PROJECT / 0{i + 1}</span><Code2 size={22} /><h3>{project.title}</h3><p>{project.description}</p><ArrowUpRight className="project-arrow" size={19} /></Link>)}</div></section>}

    {papers.length > 0 && <section className="research-strip"><div className="content-width research-strip-inner"><div><div className="section-kicker">Questions worth pursuing</div><h2>Research, made visible.</h2><p>Explore publications and research shared by our community.</p></div><div className="research-list">{papers.slice(0, 2).map((paper, i) => <Link to="/research" className="research-row" key={paper.id ?? i}><span>{paper.author}</span><strong>{paper.title}</strong><ArrowUpRight size={17} /></Link>)}<Link className="text-link" to="/research">Browse research <ArrowRight size={16} /></Link></div></div></section>}

    {updates.length > 0 && <section className="content-width updates-section"><div className="section-heading-row"><div><div className="section-kicker">From the chapter</div><h2>Recent notes.</h2></div><Sparkles size={21} color="#00629b" /></div>{updatesLoading ? <p>Loading chapter updates…</p> : <div className="updates-grid">{updates.slice(0, 3).map((item) => <article className="update-item" key={item.id}><time>{new Date(item.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time><h3>{item.title}</h3><p>{item.content || item.description || ''}</p></article>)}</div>}</section>}

    <section className="stats-section"><div className="content-width"><div className="section-kicker">A growing community</div><div className="stats-grid"><div><CalendarDays size={19} /><strong>{stats.events.toLocaleString()}</strong><span>Events</span></div><div><Users size={19} /><strong>{stats.participants.toLocaleString()}</strong><span>Participants</span></div><div><BookOpen size={19} /><strong>{stats.resources.toLocaleString()}</strong><span>Resources</span></div><div><Code2 size={19} /><strong>{stats.projects.toLocaleString()}</strong><span>Projects</span></div></div></div></section>

    <section className="community-cta"><div className="content-width cta-inner"><div className="section-kicker">Your next idea belongs here</div><h2>Build what comes next.</h2><p>Bring your questions, curiosity, and perspective. There is room to explore together.</p><Link to="/contact" className="cta-button">Connect with the chapter <ArrowRight size={17} /></Link></div></section>
    <ImageModal src={modalImg} onClose={() => setModalImg(null)} />
  </div>;
};
