import React from "react";
import { Route, Redirect } from "react-router-dom";
import { hasToken } from "./services/userService";

export const ProtectedRoute = ({ component: Component, ...rest }) => {
  return (
    <Route
      {...rest}
      render={(props) => {
        if (hasToken()) {
          return <Component {...props} />;
        } else {
          const next = encodeURIComponent(rest.path || "/");
          return <Redirect to={{ pathname: "/", search: `?next=${next}` }} />;
        }
      }}
    />
  );
};
