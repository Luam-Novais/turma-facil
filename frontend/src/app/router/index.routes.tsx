import { Routes } from 'react-router-dom';
import { StudentsRoutes } from '../../features/students/student.router';
import { Navbar } from '../../components/layout/Navbar';
const AppRoutes = () => {
  return (
    <>
      <Routes>{StudentsRoutes()}</Routes>
      <Navbar />
    </>
  );
};

export default AppRoutes;
