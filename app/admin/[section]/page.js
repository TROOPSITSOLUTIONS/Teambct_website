'use client';
import { notFound } from 'next/navigation';
import CrudManager from '@/components/CrudManager';
import OrdersManager from '@/components/OrdersManager';
import MessagesManager from '@/components/MessagesManager';
import SettingsManager from '@/components/SettingsManager';
import { SECTIONS } from '@/lib/adminConfig';

export default function AdminSection({ params }) {
  const s = params.section;
  if (s === 'orders') return <OrdersManager />;
  if (s === 'messages') return <MessagesManager />;
  if (s === 'settings') return <SettingsManager />;
  if (SECTIONS[s]) return <CrudManager cfg={SECTIONS[s]} />;
  notFound();
}
