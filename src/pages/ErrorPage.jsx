import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  const isNotFound = error?.status === 404;

  return (
    <section className="message-section container">
      <h1 className="container-title">
        {isNotFound ? "This page does not exist" : "Something went wrong"}
      </h1>
      <NavLink to="/" className="btn-link">
        Go Home
      </NavLink>
    </section>
  );
};
