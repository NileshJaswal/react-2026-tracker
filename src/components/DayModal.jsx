import React, { useState } from 'react';
import { X, Check, Copy, CheckCheck, Clock, BookOpen, Code, Terminal } from 'lucide-react';

export function DayModal({ dayData, isCompleted, onToggleComplete, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!dayData) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(dayData.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-day-tag">DAY {dayData.day} • {dayData.estimatedTime}</span>
          <h2 className="modal-title">{dayData.title}</h2>
        </div>

        <div className="section-block">
          <p style={{ fontSize: '1.05rem', color: '#d1d5db', marginBottom: '1rem' }}>
            {dayData.summary}
          </p>
        </div>

        <div className="section-block">
          <div className="section-title">
            <BookOpen size={16} style={{ display: 'inline', marginRight: '6px' }} />
            Core Topics & Knowledge Points
          </div>
          <div className="topics-tags">
            {dayData.topics.map((t, i) => (
              <span key={i} className="topic-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="section-block">
          <div className="section-title">
            <SparklesIcon /> Key React 2026 Concept
          </div>
          <div className="concept-box">
            {dayData.keyConcept}
          </div>
        </div>

        <div className="section-block">
          <div className="section-title">
            <Code size={16} style={{ display: 'inline', marginRight: '6px' }} />
            Modern React Code Snippet
          </div>
          <div className="code-box">
            <div className="code-header">
              <span>JavaScript / React 19</span>
              <button 
                onClick={handleCopyCode} 
                style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                {copied ? <CheckCheck size={14} color="#10b981" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
            </div>
            <pre>
              <code>{dayData.codeSnippet}</code>
            </pre>
          </div>
        </div>

        <div className="section-block">
          <div className="section-title">
            <Terminal size={16} style={{ display: 'inline', marginRight: '6px' }} />
            Daily Practice Coding Task
          </div>
          <div className="task-box">
            👉 {dayData.practiceTask}
          </div>
        </div>

        <div className="modal-actions">
          <button 
            className={`toggle-complete-btn ${isCompleted ? 'completed' : ''}`}
            onClick={() => onToggleComplete(dayData.day)}
          >
            <Check size={18} />
            {isCompleted ? 'Marked as Completed ✓' : 'Mark Day as Completed'}
          </button>

          <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
            Phase {dayData.phase} Curriculum
          </span>
        </div>
      </div>
    </div>
  );
}

function SparklesIcon() {
  return <span style={{ marginRight: '6px' }}>✨</span>;
}
