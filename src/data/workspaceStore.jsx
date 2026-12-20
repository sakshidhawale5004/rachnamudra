import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  SEED_PROJECTS,
  SEED_RENDERS,
  INITIAL_EXPORTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_FLOOR_ITEMS,
} from './projectsData.js';
import { CATALOG_ITEMS } from './catalogData.js';

const STORAGE_KEY = 'rachnamudra_state_v1';

const defaultCart = [
  { catalogId: 'cat-01', qty: 1, room: 'Living Pavilion', status: 'Approved' },
  { catalogId: 'cat-03', qty: 1, room: 'Living Pavilion', status: 'Pending' },
  { catalogId: 'cat-05', qty: 2, room: 'Living Pavilion', status: 'Approved' },
  { catalogId: 'cat-09', qty: 1, room: 'Living Pavilion', status: 'Pending' },
  { catalogId: 'cat-11', qty: 1, room: 'Living Pavilion', status: 'Approved' },
  { catalogId: 'cat-07', qty: 1, room: 'Dining Courtyard', status: 'Pending' },
];

const defaultPersisted = {
  projects: SEED_PROJECTS,
  activeProjectId: 'prj-horizon',
  renders: SEED_RENDERS,
  cart: defaultCart,
  exports: INITIAL_EXPORTS,
  floorItems: INITIAL_FLOOR_ITEMS,
  notifications: INITIAL_NOTIFICATIONS,
  credits: 248,
  creditsTotal: 400,
  units: 'ft',
  studioPreset: {
    image: '/rooms/room-1-living.jpg',
    beforeImage: '/generated/before-empty-room.jpg',
    style: 'Minimalist',
    roomType: 'Living Room',
    prompt: 'Warm board-formed concrete living pavilion with curved ivory bouclé seating, honed travertine monolith table, and diffused afternoon light.',
  },
  user: {
    name: 'Er. Rushikesh Shitole',
    initials: 'RS',
    role: 'Founder & Lead Structural Engineer',
    email: 'rachnamudradesigns@gmail.com',
    workspace: 'Rachnamudra Architectural',
    plan: 'Design & Build',
  },
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersisted;
    const parsed = JSON.parse(raw);
    return { ...defaultPersisted, ...parsed };
  } catch {
    return defaultPersisted;
  }
}

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toasts, setToasts] = useState([]);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toast = useCallback((message, tone = 'default') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const setActiveProjectId = useCallback((id) => {
    setState((s) => ({ ...s, activeProjectId: id }));
  }, []);

  const addProject = useCallback(
    (projectInput) => {
      const id = `prj-${Date.now().toString(36)}`;
      const created = {
        id,
        name: projectInput.name || 'Untitled Residence',
        client: projectInput.client || 'Private Client',
        location: projectInput.location || 'San Francisco, CA',
        type: projectInput.type || 'Residential',
        style: projectInput.style || 'Minimalist',
        status: 'Drafting',
        progress: 12,
        sqft: Number(projectInput.sqft) || 1600,
        budget: Number(projectInput.budget) || 42000,
        spent: 0,
        updatedAt: 'Just now',
        cover: projectInput.cover || '/rooms/room-1-living.jpg',
        beforeImage: '/generated/before-empty-room.jpg',
        rooms: [
          {
            id: `rm-${Date.now()}`,
            name: 'Main Living Space',
            sqft: Math.round((Number(projectInput.sqft) || 1600) * 0.4),
            style: projectInput.style || 'Minimalist',
            status: 'Drafting',
            image: projectInput.cover || '/rooms/room-1-living.jpg',
            budget: Math.round((Number(projectInput.budget) || 42000) * 0.4),
          },
        ],
        milestones: [
          { title: 'Baseline Input Uploaded', date: 'Today', done: true },
          { title: 'AI Concept Round 1', date: 'TBD', done: false },
          { title: 'Floor Plan Sign-off', date: 'TBD', done: false },
        ],
        collaborators: ['EL'],
      };
      setState((s) => ({
        ...s,
        projects: [created, ...s.projects],
        activeProjectId: id,
      }));
      toast(`Created project "${created.name}"`);
      return created;
    },
    [toast]
  );

  const addRender = useCallback(
    (render) => {
      const entry = {
        id: `rnd-${Date.now().toString(36)}`,
        time: 'Just now',
        liked: false,
        version: `v${Math.floor(Math.random() * 4) + 1}`,
        resolution: '4K',
        ...render,
      };
      setState((s) => ({
        ...s,
        renders: [entry, ...s.renders],
        credits: Math.max(0, s.credits - 2),
      }));
      return entry;
    },
    []
  );

  const toggleRenderLike = useCallback((id) => {
    setState((s) => ({
      ...s,
      renders: s.renders.map((r) => (r.id === id ? { ...r, liked: !r.liked } : r)),
    }));
  }, []);

  const deleteRender = useCallback(
    (id) => {
      setState((s) => ({ ...s, renders: s.renders.filter((r) => r.id !== id) }));
      toast('Removed render from gallery');
    },
    [toast]
  );

  const addToCart = useCallback(
    (catalogId, room = 'Living Pavilion') => {
      const item = CATALOG_ITEMS.find((c) => c.id === catalogId);
      setState((s) => {
        const exists = s.cart.find((c) => c.catalogId === catalogId);
        if (exists) {
          return {
            ...s,
            cart: s.cart.map((c) => (c.catalogId === catalogId ? { ...c, qty: c.qty + 1 } : c)),
          };
        }
        return { ...s, cart: [...s.cart, { catalogId, qty: 1, room, status: 'Pending' }] };
      });
      if (item) toast(`Added ${item.name} to spec sheet`);
    },
    [toast]
  );

  const swapCartItem = useCallback(
    (oldCatalogId, newCatalogId) => {
      const next = CATALOG_ITEMS.find((c) => c.id === newCatalogId);
      setState((s) => {
        const exists = s.cart.some((c) => c.catalogId === oldCatalogId);
        if (!exists) {
          return {
            ...s,
            cart: [...s.cart, { catalogId: newCatalogId, qty: 1, room: 'Living Pavilion', status: 'Pending' }],
          };
        }
        return {
          ...s,
          cart: s.cart.map((c) => (c.catalogId === oldCatalogId ? { ...c, catalogId: newCatalogId } : c)),
        };
      });
      if (next) toast(`Swapped with ${next.name}`);
    },
    [toast]
  );

  const updateCartQty = useCallback((catalogId, delta) => {
    setState((s) => ({
      ...s,
      cart: s.cart
        .map((c) => (c.catalogId === catalogId ? { ...c, qty: Math.max(0, c.qty + delta) } : c))
        .filter((c) => c.qty > 0),
    }));
  }, []);

  const updateCartStatus = useCallback((catalogId, status) => {
    setState((s) => ({
      ...s,
      cart: s.cart.map((c) => (c.catalogId === catalogId ? { ...c, status } : c)),
    }));
  }, []);

  const removeCartItem = useCallback((catalogId) => {
    setState((s) => ({ ...s, cart: s.cart.filter((c) => c.catalogId !== catalogId) }));
  }, []);

  const addExport = useCallback(
    (exp) => {
      const entry = {
        id: `exp-${Date.now().toString(36)}`,
        date: 'Just now',
        status: 'Ready',
        ...exp,
      };
      setState((s) => ({ ...s, exports: [entry, ...s.exports] }));
      toast(`Exported ${entry.name}`);
      return entry;
    },
    [toast]
  );

  const setFloorItems = useCallback((updater) => {
    setState((s) => ({
      ...s,
      floorItems: typeof updater === 'function' ? updater(s.floorItems) : updater,
    }));
  }, []);

  const markNotificationsRead = useCallback(() => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => ({ ...n, unread: false })),
    }));
  }, []);

  const setUnits = useCallback((units) => {
    setState((s) => ({ ...s, units }));
  }, []);

  const setStudioPreset = useCallback((patch) => {
    setState((s) => ({ ...s, studioPreset: { ...s.studioPreset, ...patch } }));
  }, []);

  const updateUser = useCallback(
    (patch) => {
      setState((s) => ({ ...s, user: { ...s.user, ...patch } }));
      toast('Workspace settings saved');
    },
    [toast]
  );

  const resetDemoData = useCallback(() => {
    setState(defaultPersisted);
    toast('Demo workspace reset');
  }, [toast]);

  const activeProject = useMemo(
    () => state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0],
    [state.projects, state.activeProjectId]
  );

  const cartTotal = useMemo(
    () =>
      state.cart.reduce((sum, entry) => {
        const item = CATALOG_ITEMS.find((c) => c.id === entry.catalogId);
        return sum + (item ? item.price * entry.qty : 0);
      }, 0),
    [state.cart]
  );

  const value = {
    ...state,
    activeProject,
    cartTotal,
    cmdOpen,
    setCmdOpen,
    toasts,
    toast,
    setActiveProjectId,
    addProject,
    addRender,
    toggleRenderLike,
    deleteRender,
    addToCart,
    swapCartItem,
    updateCartQty,
    updateCartStatus,
    removeCartItem,
    addExport,
    setFloorItems,
    markNotificationsRead,
    setUnits,
    setStudioPreset,
    updateUser,
    resetDemoData,
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  return useContext(WorkspaceContext);
}
