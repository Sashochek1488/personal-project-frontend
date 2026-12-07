import { Link } from "react-router-dom";

export default function EmptyMessage({ text, linkTo, linkText }) {
  return (
    <div className="status">
      <p>{text}</p>
      {linkTo && (
        <Link to={linkTo} className="btn">
          {linkText}
        </Link>
      )}
    </div>
  );
}
