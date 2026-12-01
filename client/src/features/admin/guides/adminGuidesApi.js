import { api } from '../../../api/api';

// Admin guide endpoints (all require an admin token; the api wrapper attaches it).
export const listGuides = () => api('/admin/guides');
export const getGuide = (id) => api(`/admin/guides/${id}`);
export const createGuide = (body) => api('/admin/guides', { method: 'POST', body });
export const updateGuide = (id, body) => api(`/admin/guides/${id}`, { method: 'PUT', body });
export const setPublished = (id, published) =>
  api(`/admin/guides/${id}/publish`, { method: 'PATCH', body: { published } });

// Section keys + fixed titles for each category (SCREENS.md §6).
export const SECTION_TEMPLATES = {
  natural: [
    { key: 'before', title: 'Before' },
    { key: 'during', title: 'During' },
    { key: 'after', title: 'After' },
    { key: 'doNot', title: "Don't" },
  ],
  medical: [
    { key: 'recognize', title: 'Signs' },
    { key: 'whatToDo', title: 'What to do' },
    { key: 'whatNotToDo', title: "Don't" },
    { key: 'whenToSeekHelp', title: 'When to call 1122' },
  ],
};
