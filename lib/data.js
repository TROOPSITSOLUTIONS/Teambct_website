import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_KEY } from './config';

function db() {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (u, o = {}) => fetch(u, { ...o, cache: 'no-store' }) },
  });
}

async function rows(q) {
  try {
    const { data, error } = await q;
    if (error) return [];
    return data || [];
  } catch (e) {
    return [];
  }
}

export async function getSettings() {
  const list = await rows(db().from('site_settings').select('key,value'));
  const out = {};
  list.forEach((r) => (out[r.key] = r.value));
  return out;
}
export const getBanners = () =>
  rows(db().from('banners').select('*').eq('is_active', true).order('sort_order'));
export const getServices = () =>
  rows(db().from('services').select('*').eq('is_active', true).order('sort_order'));
export async function getService(slug) {
  const r = await rows(db().from('services').select('*').eq('slug', slug).eq('is_active', true).limit(1));
  return r[0] || null;
}
export const getTools = () =>
  rows(db().from('tools').select('*').eq('is_active', true).order('sort_order'));
export async function getTool(slug) {
  const r = await rows(db().from('tools').select('*').eq('slug', slug).eq('is_active', true).limit(1));
  return r[0] || null;
}
export const getFaqs = () =>
  rows(db().from('faqs').select('*').eq('is_active', true).order('sort_order'));
export const getTestimonials = () =>
  rows(db().from('testimonials').select('*').eq('is_active', true).order('sort_order'));

export const taka = (n) => (n == null ? '' : '৳' + Number(n).toLocaleString('en-IN'));

export const getCourses = () =>
  rows(db().from('courses').select('*').eq('is_active', true).order('sort_order'));
export async function getCourse(slug) {
  const r = await rows(db().from('courses').select('*').eq('slug', slug).eq('is_active', true).limit(1));
  return r[0] || null;
}
export const getProducts = () =>
  rows(db().from('products').select('*').eq('is_active', true).order('sort_order'));
export async function getProduct(slug) {
  const r = await rows(db().from('products').select('*').eq('slug', slug).eq('is_active', true).limit(1));
  return r[0] || null;
}
export const getNotices = () =>
  rows(db().from('notices').select('*').eq('is_active', true).order('is_pinned', { ascending: false }).order('created_at', { ascending: false }));
