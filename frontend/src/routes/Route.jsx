import React from 'react';
import { Navigate, useParams } from 'react-router';
import PropTypes from 'prop-types';

import { store } from '../store';
import DefaultLayout from '../pages/_layouts/default';
import AuthLayout from '../pages/_layouts/auth';

function RouteWrapper({ component: Component, isPrivate = false }) {
  const params = useParams();
  const { signed } = store.getState().auth;

  if (!signed && isPrivate) return <Navigate to="/" replace />;

  if (signed && !isPrivate) return <Navigate to="/deliveries" replace />;

  const Layout = signed ? DefaultLayout : AuthLayout;

  return (
    <Layout>
      <Component match={{ params }} />
    </Layout>
  );
}

RouteWrapper.propTypes = {
  isPrivate: PropTypes.bool,
  component: PropTypes.oneOfType([PropTypes.element, PropTypes.func])
    .isRequired,
};

export default RouteWrapper;
