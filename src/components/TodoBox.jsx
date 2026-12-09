// Marks the work attendees have to do. Remove the box once the task is done.
export default function TodoBox({ level, children }) {
  return (
    <div className="todo">
      <strong>TODO Level {level}</strong>
      <div>{children}</div>
    </div>
  );
}
