
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`}>
              {index > 0 && (
                <FiChevronRight aria-hidden="true" />
              )}

              {item.path && !isLast ? (
                <Link to={item.path}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
