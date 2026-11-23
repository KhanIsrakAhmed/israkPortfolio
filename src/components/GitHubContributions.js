import React, { useState, useEffect, useMemo } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import '../styles/GitHubContributions.css';

const USERNAME = 'KhanIsrakAhmed';

// Defined outside the component so the object keeps a stable reference
// (a new object each render can make the calendar re-render needlessly).
const THEME = {
  dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#4ade80'],
};

const GitHubContributions = () => {
  const [stats, setStats] = useState({ repos: 0, followers: 0 });
  const [joinYear, setJoinYear] = useState(null);
  const [selectedYear, setSelectedYear] = useState('last');

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/users/${USERNAME}`, { signal: controller.signal })
      .then((res) => {
        // GitHub returns a JSON error body (e.g. rate limit) with a non-2xx status
        if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setStats({
          repos: data.public_repos ?? 0,
          followers: data.followers ?? 0,
        });
        if (data.created_at) {
          setJoinYear(new Date(data.created_at).getFullYear());
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') console.error('Error fetching stats:', err);
      });

    return () => controller.abort();
  }, []);

  // One tab per calendar year from the current year back to the join year.
  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const startYear = joinYear ?? currentYear;
    const list = [];
    for (let y = currentYear; y >= startYear; y--) list.push(y);
    return list;
  }, [joinYear]);

  return (
    <section id="github" className="gh-contrib-container">
      <div className="section-header">
        <span className="section-title">GitHub</span>
      </div>

      <div className="gh-content">
        <span className="gh-tag">Open Source</span>
        <p className="gh-subtitle">Only I can call my dream stupid.</p>

        <div className="gh-stats-row">
          <div className="stat-item">
            <span className="stat-value">{stats.repos}</span>
            <span className="stat-label">Repositories</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.followers}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>

        <div className="gh-year-selector">
          <button
            type="button"
            className={`gh-year-btn${selectedYear === 'last' ? ' active' : ''}`}
            onClick={() => setSelectedYear('last')}
          >
            Last 12 months
          </button>
          {years.map((y) => (
            <button
              type="button"
              key={y}
              className={`gh-year-btn${selectedYear === y ? ' active' : ''}`}
              onClick={() => setSelectedYear(y)}
            >
              {y}
            </button>
          ))}
        </div>

        <div className="gh-graph-card">
          <GitHubCalendar
            username={USERNAME}
            year={selectedYear}
            theme={THEME}
            colorScheme="dark"
            fontSize={12}
            blockSize={11}
            blockMargin={3}
            showWeekdayLabels
          />
        </div>

        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="gh-footer-link"
        >
          Follow @{USERNAME} on GitHub →
        </a>
      </div>
    </section>
  );
};

export default GitHubContributions;
