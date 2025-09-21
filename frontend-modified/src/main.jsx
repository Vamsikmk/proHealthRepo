import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from 'styled-components'
import theme from './styles/theme.js'
import GlobalStyle from './styles/global.js'
import { Auth0Provider } from '@auth0/auth0-react'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Auth0Provider
      domain="dev-5n7c70icgitjmxpc.us.auth0.com"
      clientId="zikXEHb3sDpECDG4F2XXq9zwPCzbGHjD"
      authorizationParams={{
        redirect_uri: window.location.origin + '/dashboard',
      }}
    >
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <App />
      </ThemeProvider>
    </Auth0Provider>
  </StrictMode>,
)
