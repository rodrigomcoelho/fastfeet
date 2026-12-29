import Reactotron from 'reactotron-react-js';
import { reactotronRedux } from 'reactotron-redux';
import reactotronReduxSaga from 'reactotron-redux-saga';

if (import.meta.env.DEV) {
  const tron = Reactotron.configure()
    .use(reactotronRedux())
    .use(reactotronReduxSaga())
    .connect();
  tron.clear();
  console.tron = tron;
}
