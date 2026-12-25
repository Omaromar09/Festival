/**
 * Supabase Configuration for Festival Pastry (حلواني فيستيفال)
 * الأولوية للمفاتيح المحفوظة من لوحة التحكم، ثم الإعدادات الافتراضية.
 */

const DEFAULT_SUPABASE_URL = 'https://dcgwvgliyeogepcqcoqf.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_bhyEopLcAmAxa1FvI2ZYSw_nAJhwrD0';

const SUPABASE_CONFIG = {
  // استرجاع الرابط: أولاً من لوحة التحكم (localStorage) ثم الافتراضي
  getUrl: function() {
    try {
      const saved = (localStorage.getItem('festival_supabase_url') || '').trim();
      if (saved) return saved;
    } catch (e) {}
    return DEFAULT_SUPABASE_URL || '';
  },

  // استرجاع المفتاح: أولاً من لوحة التحكم (localStorage) ثم الافتراضي
  getAnonKey: function() {
    try {
      const saved = (localStorage.getItem('festival_supabase_anon_key') || '').trim();
      if (saved) return saved;
    } catch (e) {}
    return DEFAULT_SUPABASE_ANON_KEY || '';
  },

  // هل يستخدم المستخدم مفاتيح مخصصة محفوظة من لوحة التحكم؟
  hasCustomCredentials: function() {
    try {
      return Boolean(
        (localStorage.getItem('festival_supabase_url') || '').trim() &&
        (localStorage.getItem('festival_supabase_anon_key') || '').trim()
      );
    } catch (e) {
      return false;
    }
  },

  // فحص ما إذا كان الربط مهيئاً شكلياً
  isConfigured: function() {
    const url = this.getUrl().trim();
    const key = this.getAnonKey().trim();
    return Boolean(url && key && /^https?:\/\//i.test(url) && key.length > 20);
  },

  // حفظ الإعدادات يدوياً من لوحة التحكم
  saveCredentials: function(url, anonKey) {
    if (url) localStorage.setItem('festival_supabase_url', url.trim().replace(/\/+$/, ''));
    if (anonKey) localStorage.setItem('festival_supabase_anon_key', anonKey.trim());
    return true;
  },

  // مسح الإعدادات المخصصة والرجوع للافتراضي
  clearCredentials: function() {
    localStorage.removeItem('festival_supabase_url');
    localStorage.removeItem('festival_supabase_anon_key');
  }
};

if (typeof window !== 'undefined') {
  window.SUPABASE_CONFIG = SUPABASE_CONFIG;
}
