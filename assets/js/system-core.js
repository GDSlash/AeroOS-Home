/* aeroOS shared system services — browser sandbox implementation */
(() => {
  'use strict';
  const STATE_KEY = 'aeroos-system-state';
  const PROFILE_KEY = 'aeroos-profiles';
  const safeParse = (value, fallback) => { try { return value == null ? fallback : JSON.parse(value); } catch { return fallback; } };
  const cleanName = value => String(value || '').trim().replace(/[<>]/g, '').slice(0, 32);
  const readState = () => safeParse(localStorage.getItem(STATE_KEY), { version: 1, currentUser: 'user', recentApps: [] });
  let state = readState();
  if (!state || typeof state !== 'object' || Array.isArray(state)) state = { version: 1, currentUser: 'user', recentApps: [] };
  const defaultProfiles = [
    { id: 'administrator', username: 'Administrator', avatar: 'assets/img/avatars/Flower1.png' },
    { id: 'example', username: 'user', avatar: 'assets/img/avatars/Sailboat.png' }
  ];
  let profiles = safeParse(localStorage.getItem(PROFILE_KEY), defaultProfiles);
  if (!Array.isArray(profiles)) profiles = defaultProfiles.slice();
  profiles = profiles.filter(p => p && typeof p === 'object' && typeof p.id === 'string' && typeof p.username === 'string' && p.username.trim());
  const seenProfileIds = new Set(), seenProfileNames = new Set();
  profiles = profiles.filter(p => { const id=p.id.toLowerCase(), name=p.username.toLowerCase(); if(seenProfileIds.has(id)||seenProfileNames.has(name))return false; seenProfileIds.add(id);seenProfileNames.add(name);return true; });
  const removedProfiles = profiles.filter(p => ['gdslash','guest'].includes(String(p.id).toLowerCase()) || ['gdslash','guest'].includes(String(p.username).toLowerCase()));
  removedProfiles.forEach(p => {
    for (let i=localStorage.length-1;i>=0;i--) {
      const key=localStorage.key(i);
      if (key?.startsWith('aeroos-profile:'+p.id+':')) localStorage.removeItem(key);
    }
    try { indexedDB.deleteDatabase(String(p.id).toLowerCase()==='gdslash'?'aeroOS-files':'aeroOS-files-'+p.id); } catch {}
  });
  profiles = profiles.filter(p => !removedProfiles.includes(p));
  profiles.forEach(p => { if (['example','user'].includes(String(p.username).toLowerCase())) p.username='user'; });
  for (const p of defaultProfiles) {
    if (!profiles.some(x => x.id===p.id || String(x.username).toLowerCase()===p.username.toLowerCase())) profiles.push({ ...p });
  }
  const idFor = name => cleanName(name).toLowerCase().replace(/[^\\p{L}\\p{N}_-]+/gu, '-') || 'user';
  const params = new URLSearchParams(location.search);
  const queryUser = params.get('user');
  const sessionName = cleanName(params.get('session') || '');
  const sessionToken = sessionName ? (sessionStorage.getItem('aeroos-temporary-session-id') || (Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10))) : null;
  if (sessionName && !sessionStorage.getItem('aeroos-temporary-session-id')) sessionStorage.setItem('aeroos-temporary-session-id', sessionToken);
  const sessionProfile = sessionName ? { id:'session-'+idFor(sessionName)+'-'+sessionToken, username:sessionName, avatar:'assets/img/avatars/Flower1.png', temporary:true } : null;
  if (sessionProfile) state.currentUser = sessionProfile.username;
  else if (queryUser) {
    const matched = profiles.find(p => p.username.toLowerCase()===cleanName(queryUser).toLowerCase());
    state.currentUser = matched?.username || 'user';
  } else {
    const matched = profiles.find(p => p.username.toLowerCase()===String(state.currentUser||'').toLowerCase());
    state.currentUser = matched?.username || 'user';
  }
  const persist = () => {
    if (!sessionProfile) localStorage.setItem(STATE_KEY, JSON.stringify(state));
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  };
  const currentProfile = () => sessionProfile || profiles.find(p => p.username.toLowerCase()===String(state.currentUser).toLowerCase() || p.id===idFor(state.currentUser)) || profiles[0];
  const scopedKey = key => 'aeroos-profile:' + (currentProfile()?.id || 'guest') + ':' + String(key);
  const scopedStorage = () => sessionProfile ? sessionStorage : localStorage;
  function clearTemporarySession() {
    if (!sessionProfile) return;
    try { for (let i=sessionStorage.length-1;i>=0;i--) { const key=sessionStorage.key(i); if (key?.startsWith('aeroos-profile:'+sessionProfile.id+':')) sessionStorage.removeItem(key); } sessionStorage.removeItem('aeroos-temporary-session-id'); } catch {}
    try { indexedDB.deleteDatabase('aeroOS-files-'+sessionProfile.id); } catch {}
  }
  const listeners = new Map();
  function emit(type, detail = {}) {
    window.dispatchEvent(new CustomEvent('aeroos:' + type, { detail }));
    (listeners.get(type) || []).forEach(fn => { try { fn(detail); } catch (error) { console.error(error); } });
  }
  const associations = {
    canvas:'Pixelmator',jpg:'Preview',jpeg:'Preview',png:'Preview',gif:'Preview',webp:'Preview',svg:'Preview',bmp:'Preview',
    pdf:'Preview',txt:'Preview',md:'Pages',csv:'Preview',json:'Preview',js:'Preview',css:'Preview',html:'Preview',
    htm:'Preview',xml:'Preview',mp3:'QuickTime',wav:'QuickTime',ogg:'QuickTime',m4a:'QuickTime',
    mp4:'QuickTime',mov:'QuickTime',webm:'QuickTime',mkv:'QuickTime'
  };
  const api = {
    version: '1.4',
    get currentUser() { return sessionProfile?.username || state.currentUser; },
    get profile() { return { ...currentProfile() }; },
    profiles: {
      list: () => profiles.map(p => ({ ...p })),
      create(name, avatar) {
        const username = cleanName(name), id = idFor(username);
        if (!username) throw new Error('Enter a profile name.');
        if (profiles.some(p => p.id === id || p.username.toLowerCase() === username.toLowerCase())) throw new Error('That profile already exists.');
        const profile = { id, username, avatar: avatar || 'assets/img/avatars/Flower1.png', created: Date.now() };
        profiles.push(profile); persist(); emit('profiles-changed', { profiles: api.profiles.list() }); return { ...profile };
      },
      remove(id) {
        if (id === currentProfile()?.id) throw new Error('You cannot delete the active profile.');
        if (profiles.length <= 1) throw new Error('At least one profile must remain.');
        profiles = profiles.filter(p => p.id !== id); for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key?.startsWith('aeroos-profile:'+id+':'))localStorage.removeItem(key)} try{indexedDB.deleteDatabase(id==='gdslash'?'aeroOS-files':'aeroOS-files-'+id)}catch{} persist();
        emit('profiles-changed', { profiles: api.profiles.list() });
      },
      activate(name) {
        const profile = profiles.find(p => p.id === idFor(name) || p.username === name);
        if (!profile) throw new Error('Profile not found.');
        state.currentUser = profile.username; persist(); emit('session-changed', { user: profile.username });
        return { ...profile };
      },
      switch(name) {
        const profile = profiles.find(p => p.id === idFor(name) || p.username === name);
        if (!profile) throw new Error('Profile not found.');
        state.currentUser = profile.username; persist(); emit('session-changed', { user: profile.username });
        location.href = 'desktop.html?user=' + encodeURIComponent(profile.username);
      }
    },
    session: {
      logout() { emit('session-ending', { reason: 'logout' }); setTimeout(() => { clearTemporarySession(); location.href = 'index.html'; }, 360); },
      restart() { emit('session-ending', { reason: 'restart' }); setTimeout(() => location.reload(), 360); },
      shutdown() { emit('session-ending', { reason: 'shutdown' }); setTimeout(() => { clearTemporarySession(); location.href = 'index.html?shutdown=1'; }, 360); }
    },
    storage: {
      get(key, fallback = null) {
        const k = scopedKey(key), area = scopedStorage(), value = area.getItem(k);
        if (value !== null) return safeParse(value, fallback);
        const legacy = !sessionProfile && currentProfile()?.id === 'gdslash' ? localStorage.getItem('aeroos-' + key) : null;
        if (legacy !== null) { area.setItem(k, legacy); return safeParse(legacy, fallback); }
        return fallback;
      },
      set(key, value) { scopedStorage().setItem(scopedKey(key), JSON.stringify(value)); emit('storage-changed', { key }); },
      remove(key) { scopedStorage().removeItem(scopedKey(key)); emit('storage-changed', { key }); }
    },
    preferences: {
      get(key, fallback = null) { return api.storage.get(key, fallback); },
      set(key, value) { api.storage.set(key, value); emit('preferences-changed', { key, value }); }
    },
    subscribe(type, callback) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(callback); return () => listeners.get(type)?.delete(callback);
    },
    notify(title, message, duration) { emit('notify', { title: String(title), message: String(message), duration }); },
    recent: {
      add(name) { const saved = api.storage.get('recentApps', []), items = Array.isArray(saved) ? saved : []; const next = [name, ...items.filter(x => x !== name)].slice(0, 12); api.storage.set('recentApps', next); emit('recent-changed', { items: next.slice() }); },
      list() { const saved = api.storage.get('recentApps', []); return Array.isArray(saved) ? saved.slice() : []; }
    },
    files: {
      appFor(fileOrName) {
        const name = typeof fileOrName === 'string' ? fileOrName : fileOrName?.name || '';
        const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : '';
        const saved=api.preferences.get('fileAssociations',{}),custom=saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{}; return custom[ext] || associations[ext] || 'Preview';
      },
      associations: { ...associations },
      open(file) { emit('open-file', { file, app: api.files.appFor(file) }); }
    },
  };
  api.clipboard = {
    async write(text) {
      const value = String(text ?? '');
      try { await navigator.clipboard.writeText(value); }
      catch {
        const area = document.createElement('textarea'); area.value = value; area.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.append(area); area.select(); const ok = document.execCommand('copy'); area.remove();
        if (!ok) throw new Error('Clipboard access was denied by the browser.');
      }
      emit('clipboard-changed', { value });
      return true;
    },
    async read() {
      try { return await navigator.clipboard.readText(); }
      catch { throw new Error('Reading the system clipboard requires browser permission.'); }
    }
  };
  api.pickFile = ({ accept = '*/*', multiple = false } = {}) => new Promise((resolve, reject) => {
    const input = document.createElement('input'); input.type = 'file'; input.accept = accept; input.multiple = !!multiple;
    input.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.append(input);
    input.addEventListener('change', () => { const files = Array.from(input.files || []); input.remove(); resolve(multiple ? files : (files[0] || null)); }, { once: true });
    input.addEventListener('cancel', () => { input.remove(); resolve(multiple ? [] : null); }, { once: true });
    input.click();
  });
  window.AeroOS = api;
  window.addEventListener('storage', event => {
    if (event.key === PROFILE_KEY) { profiles = safeParse(event.newValue, profiles); emit('profiles-changed', { profiles: api.profiles.list() }); }
    if (event.key === STATE_KEY) { state = readState(); emit('session-changed', { user: state.currentUser }); }
  });
})();