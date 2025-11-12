import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import DashboardPage from "@/pages/DashboardPage";
import GamesPage from "@/pages/games/GamesPage";
import LearningPage from "@/pages/learning/LearningPage";
import LatihanPage from "@/pages/learning/LatihanPage";
import Latihan2Page from "@/pages/learning/Latihan2Page";
import ProfilePage from "@/pages/ProfilePage";
import AdminPage from "@/pages/admin/AdminPage";
import Level1Huruf from "@/components/games/huruf/Level1Huruf";
import Level2Huruf from "@/components/games/huruf/Level2Huruf";
import Level3Huruf from "@/components/games/huruf/Level3Huruf";
import Level4Huruf from "@/components/games/huruf/Level4Huruf";
import Level5Huruf from "@/components/games/huruf/Level5Huruf";
import Level6Kata from "@/components/games/kata/Level6Kata";
import Level7Kata from "@/components/games/kata/Level7Kata";
import Level8Kata from "@/components/games/kata/Level8Kata";
import Level9Kata from "@/components/games/kata/Level9Kata";
import Level10Kata from "@/components/games/kata/Level10Kata";
import Level11Kalimat from "@/components/games/kalimat/Level11Kalimat";
import Level12Kalimat from "@/components/games/kalimat/Level12Kalimat";
import Level13Kalimat from "@/components/games/kalimat/Level13Kalimat";
import Level14Kalimat from "@/components/games/kalimat/Level14Kalimat";
import Level15Kalimat from "@/components/games/kalimat/Level15Kalimat";
import Level16Cerita from "@/components/games/cerita/Level16Cerita";
import Level17Cerita from "@/components/games/cerita/Level17Cerita";
import Level18Cerita from "@/components/games/cerita/Level18Cerita";
import Level19Cerita from "@/components/games/cerita/Level19Cerita";
import Level20Cerita from "@/components/games/cerita/Level20Cerita";
import StoryBookPage from "@/pages/StoryBookPage";
import FlipbookViewerPage from "@/pages/FlipbookViewerPage";

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      {/* Protected routes */}
      <Route
        path="/"
        element={
          isAuthenticated ? <Layout /> : <Navigate to="/login" replace />
        }
      >
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="games" element={<GamesPage />} />
        <Route path="games/:levelId" element={<GamesPage />} />
        <Route path="learning" element={<LearningPage />} />
        <Route path="learning/:moduleId" element={<LearningPage />} />
        <Route path="learning/latihan/:moduleId" element={<LatihanPage />} />
        <Route path="learning/latihan2" element={<Latihan2Page />} />
        <Route path="story-book" element={<StoryBookPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="admin/*" element={<AdminPage />} />
      </Route>

      {/* Flipbook Viewer (no layout, protected) */}
      <Route
        path="/flipbook-viewer"
        element={
          isAuthenticated ? (
            <FlipbookViewerPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Game routes (no layout) */}
      <Route
        path="/play/level-1-huruf"
        element={
          isAuthenticated ? <Level1Huruf /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-2-huruf"
        element={
          isAuthenticated ? <Level2Huruf /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-3-huruf"
        element={
          isAuthenticated ? <Level3Huruf /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-4-huruf"
        element={
          isAuthenticated ? <Level4Huruf /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-5-huruf"
        element={
          isAuthenticated ? <Level5Huruf /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-6-kata"
        element={
          isAuthenticated ? <Level6Kata /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-7-kata"
        element={
          isAuthenticated ? <Level7Kata /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-8-kata"
        element={
          isAuthenticated ? <Level8Kata /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-9-kata"
        element={
          isAuthenticated ? <Level9Kata /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-10-kata"
        element={
          isAuthenticated ? <Level10Kata /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-11-kalimat"
        element={
          isAuthenticated ? (
            <Level11Kalimat />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/play/level-12-kalimat"
        element={
          isAuthenticated ? (
            <Level12Kalimat />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/play/level-13-kalimat"
        element={
          isAuthenticated ? (
            <Level13Kalimat />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/play/level-14-kalimat"
        element={
          isAuthenticated ? (
            <Level14Kalimat />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/play/level-15-kalimat"
        element={
          isAuthenticated ? (
            <Level15Kalimat />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/play/level-16-cerita"
        element={
          isAuthenticated ? <Level16Cerita /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-17-cerita"
        element={
          isAuthenticated ? <Level17Cerita /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-18-cerita"
        element={
          isAuthenticated ? <Level18Cerita /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-19-cerita"
        element={
          isAuthenticated ? <Level19Cerita /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/play/level-20-cerita"
        element={
          isAuthenticated ? <Level20Cerita /> : <Navigate to="/login" replace />
        }
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
