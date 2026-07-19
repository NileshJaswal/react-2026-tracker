import React, { useState, useEffect } from 'react';
import { PHASES, ROADMAP_DAYS } from './data/roadmapData';
import { Header } from './components/Header';
import { DayModal } from './components/DayModal';
import { Check, Search, Filter, BookOpen } from 'lucide-react';

export default function App() {
  const [completedDays, setCompletedDays] = useState(() => {
    try {
      const saved = localStorage.getItem('react_2026_completed_days');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activePhase, setActivePhase] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('react_2026_completed_days', JSON.stringify(completedDays));
    } catch (err) {
      console.error('Failed to save state to localStorage:', err);
    }
  }, [completedDays]);

  const toggleDayCompletion = (dayNum) => {
    setCompletedDays(prev => 
      prev.includes(dayNum) ? prev.filter(d => d !== dayNum) : [...prev, dayNum]
    );
  };

  const filteredDays = ROADMAP_DAYS.filter(item => {
    const matchesPhase = activePhase === 'all' || item.phase === Number(activePhase);
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesPhase && matchesSearch;
  });

  return (
    <div className="app-container">
      <Header 
        completedCount={completedDays.length}
        totalDays={ROADMAP_DAYS.length}
      />

      <div className="controls-bar">
        <div className="phase-tabs">
          <button 
            className={`tab-btn ${activePhase === 'all' ? 'active' : ''}`}
            onClick={() => setActivePhase('all')}
          >
            All {ROADMAP_DAYS.length} Days
          </button>
          {PHASES.map(phase => (
            <button
              key={phase.id}
              className={`tab-btn ${activePhase === String(phase.id) ? 'active' : ''}`}
              onClick={() => setActivePhase(String(phase.id))}
            >
              Phase {phase.id}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative' }}>
          <input 
            type="text"
            className="search-input"
            placeholder="Search topics, hooks, RSC..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {PHASES.map(phase => {
        if (activePhase !== 'all' && activePhase !== String(phase.id)) return null;

        const phaseDays = filteredDays.filter(d => d.phase === phase.id);
        if (phaseDays.length === 0) return null;

        const phaseCompletedCount = phaseDays.filter(d => completedDays.includes(d.day)).length;

        return (
          <section key={phase.id} className="phase-section">
            <div className="phase-header">
              <div className="phase-number-badge" style={{ backgroundColor: phase.color }}>
                {phase.id}
              </div>
              <div>
                <h2 className="phase-title-text">{phase.title}</h2>
                <p style={{ fontSize: '0.9rem', color: '#9ca3af' }}>
                  {phase.description} ({phaseCompletedCount}/{phaseDays.length} done)
                </p>
              </div>
            </div>

            <div className="days-grid">
              {phaseDays.map(item => {
                const isDone = completedDays.includes(item.day);
                return (
                  <div 
                    key={item.day}
                    className={`day-card ${isDone ? 'completed' : ''}`}
                    onClick={() => setSelectedDay(item)}
                  >
                    <div>
                      <div className="day-card-top">
                        <span className="day-number">DAY {item.day}</span>
                        <div 
                          className={`status-checkbox ${isDone ? 'checked' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleDayCompletion(item.day);
                          }}
                        >
                          {isDone && <Check size={14} />}
                        </div>
                      </div>

                      <h3 className="day-card-title">{item.title}</h3>
                      <p className="day-card-summary">{item.summary}</p>
                    </div>

                    <div className="day-card-footer">
                      <span>⏱️ {item.estimatedTime}</span>
                      <span style={{ color: '#60a5fa' }}>View Lesson →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {selectedDay && (
        <DayModal 
          dayData={selectedDay}
          isCompleted={completedDays.includes(selectedDay.day)}
          onToggleComplete={toggleDayCompletion}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </div>
  );
}
