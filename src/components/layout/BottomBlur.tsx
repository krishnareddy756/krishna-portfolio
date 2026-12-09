import { useLocation } from "react-router-dom";

export function BottomBlur() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/experiments/")) {
    return null;
  }
  return <div className="bottom-blur" aria-hidden="true" />;
}
