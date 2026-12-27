import{A as r,b as e}from"./lit-element-Cn7T8F1W.js";import{e as p}from"./class-map-Cz4dDfRf.js";import{o as l}from"./style-map-Dtks8l3O.js";import{w as m}from"./radius-DxTb01S1.js";import f from"./defaultSettings-Dnygxwvl.js";import"./wlab-copyright-DTYIeDEb.js";import"./directive-DTH0hksN.js";function g(o){if(o.config?.design?.hideLogo)return r;const t={badge:!0,"badge--visible":o._badgeVisible};return e`
    <div
      class=${p(t)}
      @mouseenter=${()=>o._onBadgeEnter()}
      @mouseleave=${()=>o._onBadgeLeave()}
    >
      <wl-copyright></wl-copyright>
    </div>
  `}function w(o){if(!o.isOpen)return e`${r}`;const t=o.resolveSettings(),s=o.currentMode(),n=o.config?.settings?.borderRadius,c=m(n,f.settings.borderRadius),d={...o.wlVars(t),"--wl-offset-x":`${t.offsetX}px`,"--wl-offset-y":`${t.offsetY}px`,"--widget-radius":`${c}px`},a=o.compactAttr(t),i=o.config,u=i?.policy?.url||i?.policy?.customUrl||"#";return e`
    <div
      class="cookie-wrap"
      style=${l(d)}
      data-layout=${t.layout}
      data-mode=${s}
      data-position=${t.position}
      data-compact=${a}
      ?data-closing=${o._closing}
    >
      ${g(o)}
      <div
        class="cookie"
        role="region"
        aria-label="Согласие на использование cookie"
        data-layout=${t.layout}
        data-compact=${a}
        @mouseenter=${()=>o._onBarEnter()}
        @mouseleave=${()=>o._onBarLeave()}
      >
        <a
          class="cookie__text cookie__text--link"
          href=${u}
          target="_blank"
          rel="noopener"
          >${t.mainText}</a
        >
        <button
          class="cookie__btn"
          type="button"
          @click=${()=>o.onAccept()}
          aria-label=${t.buttonText}
        >
          <span class="cookie__btn-label">${t.buttonText}</span>
        </button>
      </div>
    </div>
  `}export{g as renderBadge,w as renderRoot};
