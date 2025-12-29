import { BrowserRouter, Route, Routes } from "react-router-dom";
import ContextProviders from "./ContextProviders";

import AuthGate from "./features/Auth/AuthGate";

import DefaultLayout from "./layouts/DefaultLayout";

import Dashboard from "./pages/Dashboard/Dashboard";
import LevelTestPage from "./pages/LevelTest/LevelTestPage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import PageNotFoundPage from "./pages/PageNotFoundPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegistrationPage from "./pages/RegistrationPage/RegistrationPage";
import ForgottenPasswordPage from "./pages/ForgottenPasswordPage/ForgottenPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage/ResetPasswordPage";

import "./assets/styles/styles.scss"
import CoursePage from "./pages/CoursePage/CoursePage";
import CourseLearnPage from "./pages/CourseLearnPage/CourseLearnPage";
import VerificationPage from "./pages/VerificationPage/VerificationPage";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <ContextProviders>
      <BrowserRouter>
      <Header />
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="*" element={<PageNotFoundPage />} />
            <Route path="/bejelentkezes" element={<LoginPage />} />
            <Route path="/regisztracio" element={<RegistrationPage />} />
            <Route path="/elfelejtett-jelszo" element={<ForgottenPasswordPage />} />
            <Route path="/jelszo-visszaallitasa" element={<ResetPasswordPage />} />
            <Route path="/szintfelmero-teszt" element={<LevelTestPage />} />
            <Route path="/regisztracio-megerositese" element={<VerificationPage />} />
          </Route>
          <Route element={<AuthGate />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profil" element={<ProfilePage />} />
            <Route path="/kurzus/:id?" element={<CoursePage />} />
            <Route path="/kurzus/:id?/learn" element={<CourseLearnPage />} />
          </Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </ContextProviders>
  );
}

export default App;
