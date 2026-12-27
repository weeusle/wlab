import{a as x,b as a}from"./lit-element-Cn7T8F1W.js";import{n as p}from"./state-DXFthFZC.js";import{W as s}from"./trigger-button-DLv0VV4O.js";var d=Object.defineProperty,l=(e,i,g,h)=>{for(var t=void 0,r=e.length-1,n;r>=0;r--)(n=e[r])&&(t=n(i,g,t)||t);return t&&d(i,g,t),t};class o extends s{constructor(){super(...arguments),this.label=""}static{this.styles=x`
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
    :host(:focus-visible) { outline: 2px solid currentColor; outline-offset: 4px; }
    @keyframes wl-pulse {
      0%, 100% { transform: scale3d(1, 1, 1); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
      50% { transform: scale3d(1.025, 1.025, 1.025); box-shadow: 0 4px 18px rgba(0, 0, 0, 0.22); }
    }
    @media (prefers-reduced-motion: reduce) {
      :host { animation: none !important; transition: none; }
    }
  `}render(){return super.render(),a`<span>${this.label}</span>`}}l([p()],o.prototype,"label");customElements.get("wl-text-trigger-button")||customElements.define("wl-text-trigger-button",o);export{o as W};
