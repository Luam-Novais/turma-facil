import { Route } from 'react-router-dom';

import StudentsPage from './pages/StudentsPages';
import StudentDetailsPage from './pages/StudentDetailsPage';

export function StudentsRoutes() {
  return (
    <>
      <Route path="/alunos" element={<StudentsPage />} />
      <Route path="/alunos/:id" element={<StudentDetailsPage />} />
    </>
  );
}
