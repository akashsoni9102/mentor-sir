// import { useEffect, useMemo, useState } from "react";
// import { mentorProfileApi } from "../../../services/api/mentorProfile";

// /** Walks the tree once: [{ key, label, depth, groupKey, groupLabel, isGroup, parentLabel, childCount }] in display order. */
// export const flattenTree = (tree) => {
//   const out = [];
//   const walk = (nodes, depth, group, parent) => {
//     nodes.forEach((node) => {
//       const g = group || node;
//       out.push({
//         key: node.key,
//         label: node.label,
//         depth,
//         isGroup: depth === 0,
//         groupKey: g.key,
//         groupLabel: g.label,
//         parentLabel: parent?.label || null,
//         childCount: node.children?.length || 0,
//       });
//       if (node.children) walk(node.children, depth + 1, g, node);
//     });
//   };
//   walk(tree, 0, null, null);
//   return out;
// };

// /** Loads the central category tree (cached for the page session). */
// export function useMentorCategories() {
//   const [tree, setTree] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let alive = true;
//     mentorProfileApi
//       .getCategoryTree()
//       .then((t) => alive && setTree(Array.isArray(t) ? t : []))
//       .catch(() => alive && setError("Could not load categories."))
//       .finally(() => alive && setLoading(false));
//     return () => {
//       alive = false;
//     };
//   }, []);

//   const flat = useMemo(() => flattenTree(tree), [tree]);
//   const byKey = useMemo(() => new Map(flat.map((n) => [n.key, n])), [flat]);
//   return { tree, flat, byKey, loading, error };
// }


import { useEffect, useMemo, useState } from "react";
import {
  mentorProfileApi,
  apiErrorMessage,
} from "../../../services/api/mentorProfile";

/** Walks the tree once: [{ key, label, depth, groupKey, groupLabel, isGroup, parentLabel, childCount }] in display order. */
export const flattenTree = (tree) => {
  const out = [];
  const walk = (nodes, depth, group, parent) => {
    nodes.forEach((node) => {
      const g = group || node;
      out.push({
        key: node.key,
        label: node.label,
        depth,
        isGroup: depth === 0,
        groupKey: g.key,
        groupLabel: g.label,
        parentLabel: parent?.label || null,
        childCount: node.children?.length || 0,
      });
      if (node.children) walk(node.children, depth + 1, g, node);
    });
  };
  walk(tree, 0, null, null);
  return out;
};

// Accept the tree whether the API returns it bare or wrapped ({ data }, { tree }, { categories }).
const unwrapTree = (t) => {
  if (Array.isArray(t)) return t;
  if (Array.isArray(t?.data)) return t.data;
  if (Array.isArray(t?.tree)) return t.tree;
  if (Array.isArray(t?.categories)) return t.categories;
  return [];
};

/** Loads the central category tree (cached for the page session). */
export function useMentorCategories() {
  const [tree, setTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    mentorProfileApi
      .getCategoryTree()
      .then((t) => {
        if (!alive) return;
        const list = unwrapTree(t);
        if (!list.length) {
          // eslint-disable-next-line no-console
          console.warn("[useMentorCategories] empty category tree. Raw response:", t);
        }
        setTree(list);
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.error("[useMentorCategories] failed to load categories:", err);
        if (alive) setError(apiErrorMessage(err, "Could not load categories."));
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const flat = useMemo(() => flattenTree(tree), [tree]);
  const byKey = useMemo(() => new Map(flat.map((n) => [n.key, n])), [flat]);
  return { tree, flat, byKey, loading, error };
}