import { useId } from "react";

function ChartCard({
  title,
  subtitle,
  action,
  className = "",
  children,
  ...rest
}) {
  const titleId = useId();
  const hasTitle =
    typeof title === "string" ? title.trim().length > 0 : Boolean(title);
  const hasSubtitle =
    typeof subtitle === "string"
      ? subtitle.trim().length > 0
      : Boolean(subtitle);
  const trimmedClassName =
    typeof className === "string" ? className.trim() : "";
  const cardClassName = ["chart-card", trimmedClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={cardClassName}
      aria-labelledby={hasTitle && !rest["aria-label"] ? titleId : undefined}
      {...rest}
    >
      {hasTitle && <h3 id={titleId}>{title}</h3>}
      {hasSubtitle && <p className="chart-card-subtitle">{subtitle}</p>}
      {action && <div className="chart-card-action">{action}</div>}
      {children}
    </section>
  );
}

export default ChartCard;
