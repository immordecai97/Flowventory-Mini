import { createRoot } from 'react-dom/client'
import './css/global.css';
import { BrowserRouter } from 'react-router';
import { RouterConfig } from './router/RouterConfig.jsx';
import { App } from './App.jsx';

const $div = document.getElementById('root');
const root = createRoot($div);
root.render(
	<BrowserRouter>
		<App router={<RouterConfig />} />
	</BrowserRouter>
);
