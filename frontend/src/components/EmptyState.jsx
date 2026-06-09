import Icon from "./Icon.jsx";

export default function EmptyState({ icon = "ph:sparkle", title, body, action }) {
  return (
    <div className="card flex flex-col items-center justify-center py-16 text-center">
      <span
        className="grid h-14 w-14 place-items-center rounded-full"
        style={{ background: "var(--surface-2)", color: "var(--brand)" }}
      >
        <Icon name={icon} width={26} />
      </span>
      <h3 className="display mt-5 text-xl">{title}</h3>
      {body && (
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[color:var(--text-2)]">{body}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}