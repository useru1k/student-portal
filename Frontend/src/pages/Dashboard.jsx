import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SideNav from '../components/SideNav';
import TopNav from '../components/TopNav';
import Courses from './Courses';
import UpcomingEvents from './UpcomingEvents';
import LeaderBoard from './LeaderBoard';
import Profile from './Profile';
import SietHome from './SietHome';
import Modules from './Modules';
import TestAttempt from './TestAttempt';
import Editor from './Editor';
import Review from './Review';
import FinishAttempt from './FinishAttempt';

const SPECIAL_ROUTES = ['/editor', '/review', '/finishattempt'];

const Dashboard = () => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(true);
  const location = useLocation();

  const isSpecialRoute = SPECIAL_ROUTES.some((r) =>
    location.pathname.startsWith(r)
  );

  const toggleSideNav = () => setIsSideNavOpen((v) => !v);

  return (
    <>
      <style>{`
        .dashboard-shell {
          min-height: 100vh;
          background: #f5f6f8;
          font-family: 'Inter', sans-serif;
          color: #263445;
        }

        .dashboard-body {
          display: flex;
          padding-top: 60px;
          min-height: 100vh;
        }

        .dashboard-main {
          flex: 1;
          min-width: 0;
          padding: 24px 28px 48px;
          transition: margin-left 0.28s cubic-bezier(0.4,0,0.2,1);
          margin-left: 0;
        }

        .dashboard-main.sidebar-open {
          margin-left: 240px;
        }

        .dashboard-page {
          min-height: calc(100vh - 60px - 72px);
        }

        .sidenav-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(38,52,69,0.24);
          z-index: 35;
          backdrop-filter: blur(4px);
        }

        @media (max-width: 768px) {
          .sidenav-overlay.visible { display: block; }
          .dashboard-main.sidebar-open { margin-left: 0; }
          .dashboard-main { padding: 16px 14px 32px; }
        }
      `}</style>

      {/* Special routes: editor / review / finish — standalone fullscreen */}
      {isSpecialRoute ? (
        <div className="dashboard-shell">
          <Routes>
            <Route path="editor" element={<Editor />} />
            <Route path="review" element={<Review />} />
            <Route path="finishattempt" element={<FinishAttempt />} />
          </Routes>
        </div>
      ) : (
        <div className="dashboard-shell">
          <TopNav
            isSideNavOpen={isSideNavOpen}
            toggleSideNav={toggleSideNav}
            studentName="Bharathi"
            studentID="001"
          />

          <SideNav isOpen={isSideNavOpen} />

          {/* Mobile overlay */}
          {isSideNavOpen && (
            <div
              className="sidenav-overlay visible"
              onClick={toggleSideNav}
              aria-hidden="true"
            />
          )}

          <div className="dashboard-body">
            <main
              className={`dashboard-main${isSideNavOpen ? ' sidebar-open' : ''}`}
            >
              <div className="dashboard-page">
                <Routes>
                  <Route path="*" element={<Courses />} />
                  <Route path="courses" element={<Courses />} />
                  <Route path="upcomingevents" element={<UpcomingEvents />} />
                  <Route path="leaderboard" element={<LeaderBoard />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="siethome" element={<SietHome />} />
                  <Route path="courses/modules/:courseId" element={<Modules />} />
                  <Route path="courses/modules/test/:testId" element={<TestAttempt />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      )}
    </>
  );
};

export default Dashboard;
