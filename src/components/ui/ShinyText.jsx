/** Text with a slow light sweep (React Bits "ShinyText" pattern). Styling lives in styles.css. */
export default function ShinyText({ children, className = "", style }) {
  return <span className={`shiny-text ${className}`} style={style}>{children}</span>;
}
