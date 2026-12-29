import React from 'react';
import { Routes as Switch, Route } from 'react-router';

import RouteWrapper from './Route';
import SignIn from '../pages/SignIn';

import Deliveries from '../pages/Deliveries';
import DeliveryRegister from '../pages/Deliveries/Register';
import DeliveryEdit from '../pages/Deliveries/Edit';

import Deliverymen from '../pages/Deliverymen';
import DeliverymanRegister from '../pages/Deliverymen/Register';
import DeliverymanEdit from '../pages/Deliverymen/Edit';

import Recipients from '../pages/Recipients';
import RecipientRegister from '../pages/Recipients/Register';
import RecipientEdit from '../pages/Recipients/Edit';

import Problems from '../pages/Problems';

export default function Routes() {
  return (
    <Switch>
      <Route path="/" element={<RouteWrapper component={SignIn} />} />
      <Route
        path="/deliverymen"
        element={<RouteWrapper component={Deliverymen} isPrivate />}
      />
      <Route
        path="/deliveries"
        element={<RouteWrapper component={Deliveries} isPrivate />}
      />
      <Route
        path="/recipients"
        element={<RouteWrapper component={Recipients} isPrivate />}
      />
      <Route
        path="/problems"
        element={<RouteWrapper component={Problems} isPrivate />}
      />

      <Route
        path="/deliveries/register"
        element={<RouteWrapper component={DeliveryRegister} isPrivate />}
      />
      <Route
        path="/deliveries/:id/edit"
        element={<RouteWrapper component={DeliveryEdit} isPrivate />}
      />

      <Route
        path="/deliverymen/register"
        element={<RouteWrapper component={DeliverymanRegister} isPrivate />}
      />
      <Route
        path="/deliverymen/:id/edit"
        element={<RouteWrapper component={DeliverymanEdit} isPrivate />}
      />

      <Route
        path="/recipients/register"
        element={<RouteWrapper component={RecipientRegister} isPrivate />}
      />
      <Route
        path="/recipients/:id/edit"
        element={<RouteWrapper component={RecipientEdit} isPrivate />}
      />
    </Switch>
  );
}
