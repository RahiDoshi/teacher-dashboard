import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';
import StatCard from '../components/StatCard';
import SearchBar from '../components/SearchBar';
import { getStudents } from '../api/client';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { config } = useConfig();
  const [cacheStudents, setCacheStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');

  useEffect(() => {
    getStudents()
      .then(setCacheStudents)
      .catch((error) => console.error("Error fetching students", error))
      .finally(() => setLoading(false));
  }, []);

  // Compute stats
  const stats = useMemo(() => {
    if (!cacheStudents.length) return { total: 0, avg: 0 };
    const avg = cacheStudents.reduce((acc, curr) => acc + curr.avg_score, 0) / cacheStudents.length;
    return {
      total: cacheStudents.length,
      avg: avg.toFixed(1)
    };
  }, [cacheStudents]);

  // Client-side filtering
  const filteredStudents = useMemo(() => {
    return cacheStudents.filter(s => {
      const matchName = s.name.toLowerCase().includes(search.toLowerCase());
      const matchGrade = gradeFilter ? s.grade_level === gradeFilter : true;
      return matchName && matchGrade;
    });
  }, [cacheStudents, search, gradeFilter]);

  const uniqueGrades = useMemo(() => {
    return [...new Set(cacheStudents.map(s => s.grade_level))].sort();
  }, [cacheStudents]);

  if (loading) return <div className="loading-state">Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1>{config?.school_name || 'Kaksha Dashboard'}</h1>
          <p>Academic Year: {config?.academic_year || '-'}</p>
        </div>
      </div>

      <div className="stats-container">
        <StatCard title="Total Students" value={stats.total} icon={Users} />
        <StatCard title="Overall Avg Score" value={stats.avg + '%'} icon={GraduationCap} />
      </div>

      <div className="students-section glass-panel">
        <div className="section-header">
          <h2>Student Overview</h2>
          <div className="filters">
            <SearchBar value={search} onChange={setSearch} placeholder="Search by name..." />
            <select 
              className="input-control grade-select"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
            >
              <option value="">All Grades</option>
              {uniqueGrades.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Grade Level</th>
                <th>Avg. Score</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-table">No students found combining these filters.</td>
                </tr>
              ) : (
                filteredStudents.map(s => (
                  <tr key={s.id} onClick={() => navigate(`/students/${s.id}`)} className="clickable-row">
                    <td>#{s.id}</td>
                    <td className="student-name">{s.name}</td>
                    <td><span className="badge">{s.grade_level}</span></td>
                    <td>
                      <div className="score-wrapper">
                        <div className="score-bar-bg">
                          <div 
                            className={`score-bar-fill ${s.avg_score >= 85 ? 'high' : s.avg_score >= 70 ? 'medium' : 'low'}`} 
                            style={{ width: `${s.avg_score}%` }}
                          ></div>
                        </div>
                        <span className="score-text">{s.avg_score}</span>
                      </div>
                    </td>
                    <td>
                      <button className="btn btn-outline" onClick={(e) => { e.stopPropagation(); navigate(`/students/${s.id}`); }}>
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
