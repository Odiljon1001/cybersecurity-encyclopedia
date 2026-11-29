import { lazy } from 'react';
import { AppShell } from '@/components/layout/AppShell';

const HomePage = lazy(() => import('@/features/home/HomePage'));
const SectionPage = lazy(() => import('@/features/entries/SectionPage'));
const EntryPage = lazy(() => import('@/features/entries/EntryPage'));
const OsiPage = lazy(() => import('@/features/osi/OsiPage'));
const LabsPage = lazy(() => import('@/features/labs/LabsPage'));
const LabPlayPage = lazy(() => import('@/features/labs/LabPlayPage'));
const CryptoLabsPage = lazy(() => import('@/features/crypto/CryptoLabsPage'));
const CryptoLabPage = lazy(() => import('@/features/crypto/CryptoLabPage'));
const GlossaryPage = lazy(() => import('@/features/glossary/GlossaryPage'));
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage'));
const IncidentsPage = lazy(() => import('@/features/incidents/IncidentsPage'));
const IncidentPlayPage = lazy(() => import('@/features/incidents/IncidentPlayPage'));
const CodeLibraryPage = lazy(() => import('@/features/code/CodeLibraryPage'));
const SavedPage = lazy(() => import('@/features/saved/SavedPage'));
const CertificatePage = lazy(() => import('@/features/certificate/CertificatePage'));
const AdminPage = lazy(() => import('@/features/admin/AdminPage'));
const NotFoundPage = lazy(() => import('@/features/NotFoundPage'));

export const routes = [
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/bolim/:slug', element: <SectionPage /> },
      { path: '/mavzu/:id', element: <EntryPage /> },
      { path: '/osi', element: <OsiPage /> },
      { path: '/amaliyot', element: <LabsPage /> },
      { path: '/amaliyot/:id', element: <LabPlayPage /> },
      { path: '/kripto', element: <CryptoLabsPage /> },
      { path: '/kripto/:id', element: <CryptoLabPage /> },
      { path: '/hodisa', element: <IncidentsPage /> },
      { path: '/hodisa/:id', element: <IncidentPlayPage /> },
      { path: '/kod', element: <CodeLibraryPage /> },
      { path: '/saqlangan', element: <SavedPage /> },
      { path: '/admin', element: <AdminPage /> },
      { path: '/sertifikat', element: <CertificatePage /> },
      { path: '/lugat', element: <GlossaryPage /> },
      { path: '/profil', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

