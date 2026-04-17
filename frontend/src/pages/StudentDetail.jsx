import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User } from 'lucide-react';
import SubjectGroup from '../components/SubjectGroup';
import NoteTimeline from '../components/NoteTimeline';
import Toast from '../components/Toast';
import { getStudent, getStudentAssessments, getStudentNotes, createStudentNote } from '../api/client';
import './StudentDetail.css';

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [studentInfo, setStudentInfo] = useState(null);
  const [assessmentsData, setAssessmentsData] = useState(null);
  const [notes, setNotes] = useState([]);
  
  const [loadingAssessments, setLoadingAssessments] = useState(true);
  const [loadingNotes, setLoadingNotes] = useState(true);
  
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [toastKey, setToastKey] = useState(0);

  // Fetch single student info via GET /students/{id}
  useEffect(() => {
    getStudent(id)
      .then(setStudentInfo)
      .catch(console.error);
  }, [id]);

  // Fetch assessments independently
  useEffect(() => {
    setLoadingAssessments(true);
    getStudentAssessments(id)
      .then(setAssessmentsData)
      .catch(console.error)
      .finally(() => setLoadingAssessments(false));
  }, [id]);

  // Fetch notes independently
  useEffect(() => {
    setLoadingNotes(true);
    getStudentNotes(id)
      .then(setNotes)
      .catch(console.error)
      .finally(() => setLoadingNotes(false));
  }, [id]);

  const handleAddNote = async (text) => {
    try {
      const newNote = await createStudentNote(id, text);
      // Prepend to list
      setNotes(prev => [newNote, ...prev]);
      setToast({ show: true, message: 'Note added successfully', type: 'success' });
      setToastKey(prev => prev + 1);
      return true;
    } catch (error) {
      if (error.response?.status === 409) {
        setToast({ show: true, message: 'Duplicate note submitted recently', type: 'error' });
      } else {
        setToast({ show: true, message: 'Failed to add note', type: 'error' });
      }
      setToastKey(prev => prev + 1);
      return false;
    }
  };

  // Stable reference for toast dismiss
  const dismissToast = useCallback(() => {
    setToast({ show: false, message: '', type: 'success' });
  }, []);

  return (
    <div className="student-detail">
      <div className="page-header detail-header">
        <button className="btn btn-outline back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
          Back
        </button>
        {studentInfo && (
          <div className="student-profile-summary">
            <div className="avatar"><User size={24} /></div>
            <div>
              <h2>{studentInfo.name}</h2>
              <span className="badge">{studentInfo.grade_level}</span>
            </div>
          </div>
        )}
      </div>

      <div className="detail-grid">
        <div className="assessments-column">
          <h2 className="section-title">Assessments</h2>
          {loadingAssessments ? (
             <div className="loading-state glass-panel">Loading assessments...</div>
          ) : assessmentsData && Object.keys(assessmentsData.subjects).length > 0 ? (
            Object.entries(assessmentsData.subjects).map(([subject, assessments]) => (
              <SubjectGroup key={subject} subject={subject} assessments={assessments} />
            ))
          ) : (
            <div className="empty-state glass-panel">No assessments found.</div>
          )}
        </div>

        <div className="notes-column">
          {loadingNotes ? (
            <div className="loading-state glass-panel">Loading notes...</div>
          ) : (
            <NoteTimeline notes={notes} onAddNote={handleAddNote} />
          )}
        </div>
      </div>

      {toast.show && (
        <Toast 
          key={toastKey}
          message={toast.message} 
          type={toast.type} 
          onClose={dismissToast} 
        />
      )}
    </div>
  );
};

export default StudentDetail;
