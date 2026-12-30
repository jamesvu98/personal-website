export function Item({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <li className={className ? `flex ${className}` : "flex"}>
      <span aria-hidden="true" className="mr-2 text-teal-400">
        ▹
      </span>
      {text}
    </li>
  );
}
