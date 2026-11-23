import React, { useState, useEffect, useMemo } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import '../styles/GitHubContributions.css';

const USERNAME = 'KhanIsrakAhmed';
const CACHE_KEY = `gh-stats-${USERNAME}`;

// Shown whenever the live GitHub API call fails and nothing is cached.
// Set these to your real numbers so the section never looks empty.
const FALLBACK_STATS = { repos: 0, followers: 0, joinYear: null };

// Defined outside the component so the reference stays stable between renders.
const THEME = {
  dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#4ade80'],
};

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY));
  } catch {
    return null;
  }
};

const writeCache = (value) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode, blocked) - ignore */
  }
};

const GitHubContributions = () => {
  // Start from cached stats so the numbers still show if the API is
  // rate-limited (60 requests/hour per IP when unauthenticated).
  const [stats, setStats] = useState(() => readCache() ?? FALLBACK_STATS);
  const [joinYear, setJoinYear] = useState(() => readCache()?.joinYear ?? null);
  const [statsError, setStatsError] = useState(null);
  const [selectedYear, setSelectedYear] = useState('last');

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/users/${USERNAME}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const fresh = {
          repos: data.public_repos ?? 0,
          followers: data.followers ?? 0,
          joinYear: data.created_at ? new Date(data.created_at).getFullYear() : null,
        };
        setStats(fresh);
        setJoinYear(fresh.joinYear);
        setStatsError(null);
        writeCache(fresh);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        console.error('GitHub stats failed:', err);
        setStatsError(err.message);
      });

    return () => controller.abort();
  }, []);

  // One tab per calendar year, newest first, back to the join year.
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
            <span className="stat-value">{stats?.repos ?? '—'}</span>
            <span className="stat-label">Repositories</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats?.followers ?? '—'}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>

        {statsError && (
          <p style={{ fontSize: 12, opacity: 0.6, margin: '0 0 12px' }}>
            Live stats unavailable ({statsError}). Showing saved values.
          </p>
        )}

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

        {/* overflow-x: auto lets the wide calendar scroll instead of being clipped */}
        <div className="gh-graph-card" style={{ overflowX: 'auto' }}>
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
