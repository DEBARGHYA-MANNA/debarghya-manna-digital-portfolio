// "Behind the build" — the engineering habits behind the interfaces.
// Snippets are short, simplified patterns written for this page. They show how
// I approach each problem; they are not excerpts from any employer's code.

export const buildNotes = [
  {
    id: "permissions",
    n: "01",
    topic: "State management",
    title: "Say the rule once, read it everywhere",
    text: "In a multi-level admin system the same question — may this role do that? — comes up on every screen. I keep permissions as data in one place and expose a hook and a wrapper, so components ask the question instead of answering it themselves.",
    file: "permissions.js",
    code: `// one source of truth
const PERMISSIONS = {
  admin:   ["users:read", "users:write", "reports:read"],
  manager: ["users:read", "reports:read"],
  staff:   ["reports:read"],
};

export function useCan() {
  const role = useSelector(selectRole);
  return (permission) => PERMISSIONS[role]?.includes(permission);
}

// in a component
<Can perform="users:write">
  <DeleteUserButton />
</Can>`,
  },
  {
    id: "realtime",
    n: "02",
    topic: "Real-time workflows",
    title: "Subscribe like you mean to unsubscribe",
    text: "Live features leak when listeners outlive the screen they belong to. I wrap every subscription in an effect that cleans up after itself, and keep server events separate from the UI state they update.",
    file: "useRoomEvents.js",
    code: `useEffect(() => {
  const onJoin  = (user) => dispatch(participantJoined(user));
  const onLeave = (id)   => dispatch(participantLeft(id));

  socket.on("participant:joined", onJoin);
  socket.on("participant:left",  onLeave);

  return () => {
    socket.off("participant:joined", onJoin);
    socket.off("participant:left",  onLeave);
  };
}, [socket, dispatch]);`,
  },
  {
    id: "api",
    n: "03",
    topic: "API integration",
    title: "Every request has four faces",
    text: "Loading, empty, error and success. I design all four before wiring the endpoint, so the interface never shows a blank screen while it waits or a raw error when something fails.",
    file: "useResource.js",
    code: `function useResource(fetcher) {
  const [state, set] = useState({ status: "loading" });

  useEffect(() => {
    const ctrl = new AbortController();
    fetcher(ctrl.signal)
      .then((data) =>
        set(data.length ? { status: "ready", data } : { status: "empty" })
      )
      .catch((error) => {
        if (!ctrl.signal.aborted) set({ status: "error", error });
      });
    return () => ctrl.abort();
  }, [fetcher]);

  return state;
}`,
  },
  {
    id: "components",
    n: "04",
    topic: "Component architecture",
    title: "Small parts, honest names",
    text: "Presentation components take props and render. Hooks own the behaviour. Content lives in data files. It makes a screen easy to restyle and a feature easy to move.",
  },
  {
    id: "performance",
    n: "05",
    topic: "Performance",
    title: "Don't render what hasn't changed",
    text: "Memoised selectors for derived data, stable keys and callbacks where lists get long, and motion that sticks to transform and opacity so animations stay off the main thread's critical path.",
  },
  {
    id: "responsive",
    n: "06",
    topic: "Responsive decisions",
    title: "Design the phone, then the desktop",
    text: "Small screens are a layout of their own, not a squeezed desktop. Touch targets, reachable controls and content order are decided first; extra width is a bonus to be used well.",
  },
];
