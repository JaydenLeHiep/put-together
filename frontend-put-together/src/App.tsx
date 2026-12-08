import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { AdminRoute } from "./components/auth/AdminRoute";
import { StudentRoute } from "./components/auth/StudentRoute";
import { TeacherRoute } from "./components/auth/TeacherRoute";

// Keep the public website immediately available.
import GermanLearningWebsite from "./pages/website/GermanLearning";

// Application layout
const MainLayout = lazy(() => import("./layout/MainLayout"));

// Public application pages
const HomePage = lazy(() => import("./pages/HomePage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const ResendVerifyPage = lazy(() => import("./pages/ResendVerifyPage"));
const PublicCoursesPage = lazy(
  () => import("./pages/publicCourses/PublicCoursesPage"),
);

// These files use named exports.
const EmailVerifyPage = lazy(() =>
  import("./pages/EmailVerifyPage").then((module) => ({
    default: module.EmailVerifyPage,
  })),
);

const ResetPasswordPage = lazy(() =>
  import("./pages/ResetPasswordPage").then((module) => ({
    default: module.ResetPasswordPage,
  })),
);

const ForgotPasswordPage = lazy(() =>
  import("./pages/ForgotPasswordPage").then((module) => ({
    default: module.ForgotPasswordPage,
  })),
);

// Admin
const AdminDashboard = lazy(
  () => import("./pages/admin/dashboard/AdminDashboard"),
);

const AdminPostLessonPage = lazy(
  () => import("./pages/admin/postLesson/AdminPostLessonPage"),
);

const AdminCoursesPage = lazy(
  () => import("./pages/admin/courses/AdminCoursesPage"),
);

const ManageStructurePage = lazy(
  () => import("./pages/admin/manageStructure/ManageStructurePage"),
);

const UserManagement = lazy(
  () => import("./pages/admin/userManagement/UserManagement"),
);

const AdminEditLesson = lazy(() =>
  import("./pages/admin/editLesson/AdminEditLesson").then((module) => ({
    default: module.AdminEditLesson,
  })),
);

// Student
const StudentDashboard = lazy(
  () => import("./pages/student/dashboard/StudentDashboard"),
);

const StudentMyCoursesPage = lazy(() =>
  import("./pages/student/StudentMyCoursesPage").then((module) => ({
    default: module.StudentMyCoursesPage,
  })),
);

// Teacher
const TeacherDashboard = lazy(
  () => import("./pages/teacher/dashboard/TeacherDashboard"),
);

export default function App() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[50vh] items-center justify-center p-8 text-sm text-slate-600"
        >
          Loading…
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<GermanLearningWebsite />} />

        <Route element={<MainLayout />}>
          {/* Public */}
          <Route path="/german-learning" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email" element={<EmailVerifyPage />} />
          <Route path="/resend-verify" element={<ResendVerifyPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/alle-kurse" element={<PublicCoursesPage />} />

          {/* Authenticated */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/admin"
              element={<Navigate to="/admin/dashboard" replace />}
            />
            <Route
              path="/teacher"
              element={<Navigate to="/teacher/dashboard" replace />}
            />
            <Route
              path="/student"
              element={<Navigate to="/student/dashboard" replace />}
            />

            {/* Admin */}
            <Route element={<AdminRoute />}>
              <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
              />
              <Route
                path="/admin/post-lesson"
                element={<AdminPostLessonPage />}
              />
              <Route
                path="/admin/courses"
                element={<AdminCoursesPage />}
              />
              <Route
                path="/admin/manage-structure"
                element={<ManageStructurePage />}
              />
              <Route
                path="/admin/accounts"
                element={<UserManagement />}
              />
              <Route
                path="/admin/lessons/:lessonId/edit"
                element={<AdminEditLesson />}
              />
            </Route>

            {/* Student */}
            <Route element={<StudentRoute />}>
              <Route
                path="/student/dashboard"
                element={<StudentDashboard />}
              />
              <Route
                path="/student/my-courses"
                element={<StudentMyCoursesPage />}
              />
              <Route
                path="/student/buy-courses"
                element={<PublicCoursesPage />}
              />
            </Route>

            {/* Teacher */}
            <Route element={<TeacherRoute />}>
              <Route
                path="/teacher/dashboard"
                element={<TeacherDashboard />}
              />
              <Route
                path="/teacher/post-lesson"
                element={<AdminPostLessonPage />}
              />
              <Route
                path="/teacher/courses"
                element={<AdminCoursesPage />}
              />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}