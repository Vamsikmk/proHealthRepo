import { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    font-size: 16px;
  }

  ::-webkit-scrollbar{
    width: 7px; 
    height: 7px;
  }

  ::-webkit-scrollbar-track, ::-webkit-scrollbar-corner{
    background-color: transparent;
  }

  ::-webkit-scrollbar-thumb{
    background-color: ${({theme}) => theme.COLORS.DARKPURPLE};
    border-radius: 50px;
  }

  body {
    background-color: #fff;
    color: ${({ theme }) => theme.COLORS.DARKPURPLE};
    -webkit-font-smoothing: antialiased;
    font-family: "Poppins", sans-serif;
    height: 100vh;
  }

  body, input, button, textarea {
    font-size: 16px;
    outline: none;
  }

  a {
    text-decoration: none;
  }

  button, a {
    cursor: pointer;
    transition: filter .2s;
  }
  
  button:hover, a:hover {
    filter: brightness(0.9);
  }

  @keyframes fill {
    0% {
      width: 0%;
      height: 1px;
    }
    50% {
      width: 100%;
      height: 1px;
    }
    100% {
      width: 100%;
      height: 100%;
    }
  }
`;