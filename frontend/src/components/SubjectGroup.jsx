import React, { useState } from 'react';
import { ChevronDown, ChevronRight, BookOpen } from 'lucide-react';
import './SubjectGroup.css';

const SubjectGroup = ({ subject, assessments }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const avgScore = assessments.reduce((acc, curr) => acc + curr.score, 0) / assessments.length;

  return (
    <div className="subject-group glass-panel">
      <div 
        className="subject-header" 
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="subject-title">
          {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          <div className="subject-icon-wrapper"><BookOpen size={16} /></div>
          <h3>{subject}</h3>
        </div>
        <div className="subject-stats">
          <span className="badge">{assessments.length} Tests</span>
          <span className="avg-score">Avg: {avgScore.toFixed(1)}</span>
        </div>
      </div>
      
      {isExpanded && (
        <div className="subject-content">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {assessments.map(a => (
                <tr key={a.id}>
                  <td>{a.date}</td>
                  <td>
                    <span className={`score ${a.score >= 85 ? 'high' : a.score >= 70 ? 'medium' : 'low'}`}>
                      {a.score}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SubjectGroup;
