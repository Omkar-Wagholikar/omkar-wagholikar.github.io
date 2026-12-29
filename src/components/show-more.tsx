/** Native disclosure keeps the control before the new links in the tab order. */
export function ShowMore({
  label,
  hideLabel = "Show fewer",
  children,
}: {
  label: string;
  hideLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <details className="more group">
      <summary>
        <span className="group-open:hidden">{label}</span>
        <span className="hidden group-open:inline">{hideLabel}</span>
      </summary>
      {children}
    </details>
  );
}
