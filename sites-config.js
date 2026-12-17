/* LP360 central site configuration
 * แก้ URL /exec หลักของทุกเว็บไซต์ และ Student Profile เฉพาะเว็บไซต์ที่ใช้งาน ที่ไฟล์นี้ไฟล์เดียว
 * โครงสร้างประกอบด้วยอำเภอ 1 แห่ง ตำบล 8 แห่ง ห้องสมุด 1 แห่ง และหน้า User 8 หน้า
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_5ae78aea1fb84b229232218de4efd668~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 2-25: ใส่ EXEC_URL เมื่อพร้อมใช้งาน; หากว่างจะแสดงข้อความแจ้งให้กำหนดค่า
  const USER_PAGES = Object.freeze({
      '5': Object.freeze({
    EXEC_URL: 'https://script.google.com/macros/s/AKfycbxvO6KPb3SFNGVwryBgsx9YtlbAFd4Rq0E9nJ6mhmpJtU1ra9_KYNLPH9YzMyly1nNo/exec',
    SEO_TITLE: 'ศกร.ระดับแขวงมหาพฤฒาราม',
    SEO_DESCRIPTION: 'เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย'
  }),
  '4': Object.freeze({
    EXEC_URL: 'https://script.google.com/macros/s/AKfycbyhblyH3SKcKWnbLiP1weR2U9tQJE714w3cOqFwqGjuHTpEVwzFEFz_x7GncSBzSbFE/exec',
    SEO_TITLE: 'ศกร.ระดับแขวงสี่พระยา',
    SEO_DESCRIPTION: 'เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย'
  }),
    '1': Object.freeze({
    EXEC_URL: 'https://script.google.com/macros/s/AKfycby1eReoywgp5IOvdgcSJvfBDd-J5QdnZtH8d_6_8FE_WpR7cO8L4nqDNJbbpLrt6Ezo/exec',
    SEO_TITLE: 'ศกร.ระดับแขวงสีลม',
    SEO_DESCRIPTION: 'เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย'
  }),
    '6': Object.freeze({
    EXEC_URL: 'https://script.google.com/macros/s/AKfycbzyDs_MccWV0690_NS9ZEJ2Qd0LrDrigxmyEFfaCDSWi5BdR4xKVvQAYB51lqhQ5179/exec',
    SEO_TITLE: 'ศกร.ระดับแขวงสุริยวงศ์',
    SEO_DESCRIPTION: 'เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย'
  }),
  '3': Object.freeze({
    EXEC_URL: 'https://script.google.com/macros/s/AKfycbz8qPIyUKeTX4T4mE7Bh5vF3qVOYtvG2NHf0RoVhIiGmLx4f-dZwnHoKJWtp7fcBqMy/exec',
    SEO_TITLE: 'ศกร.ระดับระดับแขวงบางรัก',
    SEO_DESCRIPTION: 'เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย'
  }),

  });

const SITES = Object.freeze({
    district: Object.freeze({
      SITE_TYPE: 'DISTRICT',
      SEO_TITLE: "สกร.ระดับเขตบางรัก",
      SEO_DESCRIPTION: "เรียนได้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbwM4gnlQXTPrFieSk7UyGnhtBM8mjXvkHuZPl1aHmI-tCyv-fW6rSNEPNcBhiJ6aXp_/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycbxSlbP62_ViE6bbM3lAbTyp6aFJB9ZMvNMoyZUmzaaVbNixajDDYrLq45cdbD6pmkHz/exec',
      CACHE_PREFIX: 'LP360:DISTRICT:ROOT:'
    }),
    silom: Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับแขวงสีลม",
      SEO_DESCRIPTION: "เรียนได้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbxGT4R5YWxozCm51SVqjRrc60TIyU288A2qmth9wvxTTVEDgcauyj_pfkj11TPOiAxX/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycby1eReoywgp5IOvdgcSJvfBDd-J5QdnZtH8d_6_8FE_WpR7cO8L4nqDNJbbpLrt6Ezo/exec',
      CACHE_PREFIX: 'LP360:TAMBOL:SILOM:'
    }),
   mahaphruettharam: Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับแขวงมหาพฤฒาราม",
      SEO_DESCRIPTION: "เรียนได้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbyFxtPE4UUJfjM_yk78fan6kEHR6itga9IEKvSYuiI_QuuL_tw4pRzP3OaCDSanbbcXfA/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycbxvO6KPb3SFNGVwryBgsx9YtlbAFd4Rq0E9nJ6mhmpJtU1ra9_KYNLPH9YzMyly1nNo/exec',
      CACHE_PREFIX: 'LP360:TAMBOL:MAHAPHRUETTHARAM:'
    }),
    suriyawong: Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับแขวงสุริยวงศ์",
      SEO_DESCRIPTION: "เรียนได้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbxkQ9ZwFSgd0ghv-tNIhcgjnuMv-iXrOQePzM9O3-NxbPjnQB2_o9uYAMqbzhDp86g/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycbzyDs_MccWV0690_NS9ZEJ2Qd0LrDrigxmyEFfaCDSWi5BdR4xKVvQAYB51lqhQ5179/exec',
      CACHE_PREFIX: 'LP360:TAMBOL:SURIYAWONG:'
    }),
    siphraya: Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับแขวงสี่พระยา",
      SEO_DESCRIPTION: "เรียนได้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbwIlXwwVKIm8e6T7K3b2NESGfVKWQ6iqGrwX4-UQm1FwFHmWZ4MuYJn-L0OJEpRvg4rYA/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycbyhblyH3SKcKWnbLiP1weR2U9tQJE714w3cOqFwqGjuHTpEVwzFEFz_x7GncSBzSbFE/exec',
      CACHE_PREFIX: 'LP360:TAMBOL:SIPHRAYA:'
    }),
      bangrak: Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับแขวงบางรัก",
      SEO_DESCRIPTION: "เรียนได้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbz3tNq0-c4QMPq7PPFKJX3SylOXlGtwI22L2nXXhTalXHIAfwlgpgpC3apjG72lLNQm/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycbz8qPIyUKeTX4T4mE7Bh5vF3qVOYtvG2NHf0RoVhIiGmLx4f-dZwnHoKJWtp7fcBqMy/exec',
      CACHE_PREFIX: 'LP360:TAMBOL:BANGRAK:'
    }),
    library: Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: "เว็บไซต์ห้องสมุด",
      SEO_DESCRIPTION: "เว็บไซต์ห้องสมุดประชาชน",
      MAIN_EXEC_URL: '',
      CACHE_PREFIX: 'LP360:LIBRARY:MAIN:'
    }),
  });


  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  const mainExecUrl = String(site.MAIN_EXEC_URL || '').trim();
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: mainExecUrl,
    API_URL: mainExecUrl,
    MAIN_EXEC_URL: mainExecUrl,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: site.CACHE_PREFIX || `LP360:${site.SITE_TYPE}:${SITE_KEY}:`,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();
