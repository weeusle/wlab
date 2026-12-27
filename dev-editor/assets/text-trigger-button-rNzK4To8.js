import{a,b as x}from"./lit-element-Cn7T8F1W.js";import{n as p}from"./state-DXFthFZC.js";import{W as s}from"./trigger-button-CXG8IFpP.js";var l=Object.defineProperty,d=(e,r,n,h)=>{for(var t=void 0,i=e.length-1,g;i>=0;i--)(g=e[i])&&(t=g(r,n,t)||t);return t&&l(r,n,t),t};class o extends s{constructor(){super(...arguments),this.label=""}static{this.styles=a`
    ${s.styles}
    :host {
      --text-trigger-height: 48px;
      --text-trigger-font-size: 16px;
      --text-trigger-line-height: 24px;
      --text-trigger-padding-x: 24px;
      --text-trigger-padding-y: 12px;
      box-sizing: border-box;
      width: max-content;
      max-width: calc(100vw - var(--btn-size) * 1.2);
      height: auto;
      min-height: var(--text-trigger-height);
    }
    /*noinspection CssUnusedSymbol*/
    :host(.sm) {
      --text-trigger-height: 40px;
      --text-trigger-font-size: 14px;
      --text-trigger-line-height: 20px;
      --text-trigger-padding-x: 21px;
      --text-trigger-padding-y: 10px;
    }
    /*noinspection CssUnusedSymbol*/
    :host(.md) {
      --text-trigger-height: 48px;
      --text-trigger-font-size: 16px;
      --text-trigger-line-height: 24px;
      --text-trigger-padding-x: 24px;
      --text-trigger-padding-y: 12px;
    }
    /*noinspection CssUnusedSymbol*/
    :host(.lg) {
      --text-trigger-height: 60px;
      --text-trigger-font-size: 20px;
      --text-trigger-line-height: 30px;
      --text-trigger-padding-x: 30px;
      --text-trigger-padding-y: 15px;
    }
    span {
      display: block;
      min-width: 0;
      padding: var(--text-trigger-padding-y) var(--text-trigger-padding-x);
      font-family: var(--wl-font-family, sans-serif), sans-serif;
      font-size: var(--text-trigger-font-size);
      font-weight: 500;
      font-style: normal;
      line-height: var(--text-trigger-line-height);
      letter-spacing: 0.01em;
      text-align: center;
      white-space: normal;
      overflow-wrap: anywhere;
      hyphens: none;
    }
    :host(.square) { border-radius: var(--text-trigger-radius, 40px); }
    :host(.animated) {
      animation: wl-pulse 1.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
      transform-origin: center;
      will-change: transform;
      backface-visibility: hidden;
    }
    :host(:focus-visible) { outline: 2px solid currentColor; outline-offset: 4px; }
    @keyframes wl-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.025); }
    }
    @media (prefers-reduced-motion: reduce) {
      :host { animation: none !important; transition: none; }
    }
  `}render(){return super.render(),x`<span>${this.label}</span>`}}d([p()],o.prototype,"label");customElements.get("wl-text-trigger-button")||customElements.define("wl-text-trigger-button",o);export{o as W};
