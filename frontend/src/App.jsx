import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { unstable_HistoryRouter as HistoryRouter } from 'react-router';
import { ToastContainer } from 'react-toastify';

import './config/ReactotronConfig';

import { store, persistor } from './store';
import history from './services/history';
import Routes from './routes';
import GlobalStyles from './styles/global';

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <HistoryRouter history={history}>
          <Routes />
          <GlobalStyles />
          <ToastContainer autoClose={3000} />
        </HistoryRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
