import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStudent = async (id) => {
  const response = await api.get(`/students/${id}`);
  return response.data;
};

export const getStudents = async (name = '', gradeLevel = '') => {
  const params = {};
  if (name) params.name = name;
  if (gradeLevel) params.grade_level = gradeLevel;
  
  const response = await api.get('/students', { params });
  return response.data;
};

export const getStudentAssessments = async (id) => {
  const response = await api.get(`/students/${id}/assessments`);
  return response.data;
};

export const getStudentNotes = async (id) => {
  const response = await api.get(`/students/${id}/notes`);
  return response.data;
};

export const createStudentNote = async (id, noteText) => {
  const response = await api.post(`/students/${id}/notes`, { note_text: noteText });
  return response.data;
};

export const getConfig = async () => {
  const response = await api.get('/config');
  return response.data;
};

export default api;
