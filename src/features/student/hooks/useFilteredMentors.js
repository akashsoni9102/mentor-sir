import { useCallback, useEffect, useRef, useState } from 'react';
import { mentorProfileApi } from '../../../services/api/mentorProfile';
import { avatarOf } from '../components/SessionParts';

const PAGE_SIZE = 12;

// Same shape AppContext.mapMentor gives the Mentorship screen, so the existing cards and booking panel work unchanged.
export const toMentorCard = m => {
  const name = [m.firstName, m.lastName].filter(Boolean).join(' ') || 'Mentor';
  return {
    id: m.id,
    userId: m.id, // the directory's `id` is the mentor's USER id
    name,
    avatar: avatarOf(name, m.profilePhotoUrl),
    title: m.headline || 'Mentor',
    rankOrService: m.designation || '',
    bio: m.bio || '',
    approach: '',
    subjects: m.subjects || [],
    languages: m.languages || [],
    experienceYears: m.experienceYears ?? 0,
    totalSessionsConducted: 0,
    rating: Number(m.rating) || 0,
    reviewCount: m.reviewCount ?? 0,
    availableDays: m.availableDays || [],
    availableSlots: m.availableSlots || [],
    hourlyRate: m.hourlyRate ?? 0,
    categories: m.categories || [],
  };
};

/**
 * Server-side category filtering with pagination ("Load more").
 * Inactive (and makes no request) when `keys` is empty. A new filter aborts the previous request and resets to
 * page 1, so a slow old response can never overwrite a newer one.
 */
export function useFilteredMentors(keys) {
  const active = keys.length > 0;
  const keyId = keys.join(',');
  const [state, setState] = useState({ items: [], total: 0, page: 0, totalPages: 0, loading: false, loadingMore: false, error: '' });
  const ctrl = useRef(null);

  useEffect(() => {
    if (!active) {
      ctrl.current?.abort();
      setState(s => (s.items.length || s.total ? { items: [], total: 0, page: 0, totalPages: 0, loading: false, loadingMore: false, error: '' } : s));
      return undefined;
    }
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setState({ items: [], total: 0, page: 0, totalPages: 0, loading: true, loadingMore: false, error: '' });
    mentorProfileApi
      .listDirectory({ page: 1, limit: PAGE_SIZE, categories: keys, signal: c.signal })
      .then(({ data, meta }) => {
        if (c.signal.aborted) return;
        setState({ items: data.map(toMentorCard), total: meta.total, page: 1, totalPages: meta.totalPages, loading: false, loadingMore: false, error: '' });
      })
      .catch(err => {
        if (c.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setState(s => ({ ...s, loading: false, error: 'Could not load mentors. Please try again.' }));
      });
    return () => c.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyId]);

  // Latest state without re-creating loadMore (and without side effects inside a state updater).
  const stateRef = useRef(state);
  stateRef.current = state;

  const loadMore = useCallback(() => {
    const s = stateRef.current;
    if (!active || s.loadingMore || s.page === 0 || s.page >= s.totalPages) return;
    const c = ctrl.current;
    setState(cur => ({ ...cur, loadingMore: true, error: '' }));
    mentorProfileApi
      .listDirectory({ page: s.page + 1, limit: PAGE_SIZE, categories: keys, signal: c?.signal })
      .then(({ data, meta }) => {
        if (c?.signal.aborted) return;
        setState(cur => {
          const seen = new Set(cur.items.map(i => i.userId));
          const more = data.map(toMentorCard).filter(i => !seen.has(i.userId));
          return { ...cur, items: [...cur.items, ...more], page: s.page + 1, totalPages: meta.totalPages, total: meta.total, loadingMore: false };
        });
      })
      .catch(err => {
        if (c?.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setState(cur => ({ ...cur, loadingMore: false, error: 'Could not load more mentors.' }));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, keyId]);

  return { ...state, active, hasMore: state.page > 0 && state.page < state.totalPages, loadMore };
}
