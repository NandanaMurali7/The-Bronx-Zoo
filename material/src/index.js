import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import App from './App';
import Content from './Content';
import Gallery from './Gallery';
import Highlight from './Highlight';
import RecipeReviewCard from './Contact';
import Mail from './Mail';
import FluidExample from './Img';
import DarkVariantExample from './Pic';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <DarkVariantExample />
    <Content />
    <Gallery />
    <Highlight />
    <FluidExample />
    <RecipeReviewCard />
    <Mail />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
