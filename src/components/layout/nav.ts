import { SECTIONS } from '@/data/sections';

export interface NavItem {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}

export const SECTION_NAV: NavItem[] = SECTIONS.map((s) => ({
  to: `/bolim/${s.slug}`,
  label: s.short,
  icon: s.icon,
}));

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/** Burger menyu va footer uchun yagona manba */
export const NAV_GROUPS: NavGroup[] = [
  { title: 'Bo‘limlar', items: SECTION_NAV },
  {
    title: 'Amaliyot',
    items: [
      { to: '/osi', label: 'OSI va TCP/IP', icon: 'chain' },
      { to: '/amaliyot', label: 'Vaziyatli mashqlar', icon: 'firewall' },
      { to: '/kripto', label: 'Kripto lablar', icon: 'key' },
      { to: '/hodisa', label: 'Hodisalar', icon: 'vuln' },
      { to: '/kod', label: 'Kod namunalari', icon: 'tools' },
    ],
  },
  {
    title: 'Mening o‘rnim',
    items: [
      { to: '/lugat', label: 'Lug‘at', icon: 'book' },
      { to: '/saqlangan', label: 'Saqlangan', icon: 'book' },
      { to: '/profil', label: 'Profil', icon: 'group' },
      { to: '/sertifikat', label: 'Yutuq varaqasi', icon: 'shield' },
    ],
  },
];
