// 기본 일정(places.js) 위에 이 브라우저에서 고친 내용만 덧씌웁니다.
{
  const KEY = 'gangneung-trip';
  let edits = {};
  try { edits = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  let notify = () => {};
  const emit = () => notify({ docs: Object.entries({ ...window.PLACES, ...edits }).filter(([, v]) => v).map(([id, v]) => ({ id, data: () => v })) });
  const put = (id, v) => { const next = { ...edits, [id]: v }; localStorage.setItem(KEY, JSON.stringify(next)); edits = next; emit(); };
  window.localDb = {
    doc: path => { const id = path.split('/')[1]; return { set: async v => put(id, v), delete: async () => put(id, null) }; },
    collection: () => ({ onSnapshot: fn => { notify = fn; emit(); } }),
    reset: () => { localStorage.removeItem(KEY); edits = {}; emit(); }
  };
}
