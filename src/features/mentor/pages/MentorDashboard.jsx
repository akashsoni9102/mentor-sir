import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppProvider } from '../../student/context/AppContext';
import { DashboardShell } from '../../student/components/DashboardShell';
import { MentorOverview } from '../views/MentorOverview';
import { MyStudentsView } from '../views/MyStudentsView';
import { SessionRequestsView } from '../views/SessionRequestsView';
import { MentorAvailabilityView } from '../views/MentorAvailabilityView';
import { MentorProfileSettingsView } from '../views/MentorProfileSettingsView';
import { SupportView } from '../../student/views/SupportView';
import '../../student/styles/dashboard.css';

// The views switch tabs with ids like 'mentor_students'; the URL uses the short form (/mentor/students).
const VIEWS = {
  mentor_overview: MentorOverview,
  mentor_students: MyStudentsView,
  mentor_requests: SessionRequestsView,
  mentor_availability: MentorAvailabilityView,
  mentor_profile: MentorProfileSettingsView,
  mentor_support: SupportView
};

const toTab = slug => (VIEWS[`mentor_${slug}`] ? `mentor_${slug}` : 'mentor_overview');
const toPath = tab => (tab === 'mentor_overview' ? '/mentor' : `/mentor/${tab.replace('mentor_', '')}`);

// Mounted at /mentor/* — the part after /mentor/ picks the tab (e.g. /mentor/requests).
export default function MentorDashboardPage({ onSignOut }) {
  const { '*': slug } = useParams();
  const navigate = useNavigate();

  return (
    <AppProvider role="mentor" activeTab={toTab(slug)} onNavigate={tab => navigate(toPath(tab))}>
      <DashboardShell onSignOut={onSignOut} role="mentor" views={VIEWS} fallbackTab="mentor_overview" />
    </AppProvider>
  );
}
