import React from 'react';
import { Sparkles, Trophy, CheckCircle, Clock } from 'lucide-react';

export function Header({ completedCount, totalDays, streakDays }) {
  const percent = Math.round((completedCount / totalDays) * 100);

  return (
    <header className="app-header">
      <div className="header-badge">
        <Sparkles size={16} />
        <span>React 2026 Master Curriculum</span>
      </div>

      <h1 className="header-title">70-Day React Mastery Roadmap</h1>
      <p className="header-subtitle">
        Your complete step-by-step path from core JavaScript to React 19, Server Components, Next.js 15, and full-stack production deployment.
      </p>

      <div className="overall-progress-card">
        <div className="progress-header">
          <span>Overall Course Progress</span>
          <span>{completedCount} / {totalDays} Days ({percent}%)</span>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>

        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-val">{completedCount}</div>
            <div className="stat-lbl">Days Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-val">{totalDays - completedCount}</div>
            <div className="stat-lbl">Days Remaining</div>
          </div>
          <div className="stat-item">
            <div className="stat-val">Phase 1 - 5</div>
            <div className="stat-lbl">Curriculum Scope</div>
          </div>
          <div className="stat-item">
            <div className="stat-val">React 19</div>
            <div className="stat-lbl">Target Version</div>
          </div>
        </div>
      </div>
    </header>
  );
}
