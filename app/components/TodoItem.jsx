export default function TodoItem({ text, done, onToggle, onDelete }) {
  return (
    <li className="group flex items-center gap-3 rounded-xl border border-white/5 bg-zinc-950/60 px-4 py-3 transition hover:border-white/15">
      <input
        type="checkbox"
        className="h-5 w-5 accent-indigo-500"
        checked={done}
        onChange={onToggle}
      />
      <span className={done ? "flex-1 text-zinc-500 line-through" : "flex-1 text-white"}>
        {text}
      </span>
      <button
        className="rounded-lg px-2 py-1 text-sm text-zinc-500 opacity-0 transition group-hover:opacity-100 hover:bg-red-500/10 hover:text-red-400"
        onClick={onDelete}
      >
        Delete
      </button>
    </li>
  );
}