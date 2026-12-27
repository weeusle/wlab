import{A as a,b as e}from"./lit-element-Cn7T8F1W.js";import{e as $}from"./class-map-Cz4dDfRf.js";import{o as u}from"./style-map-Dtks8l3O.js";import{w as v}from"./radius-DxTb01S1.js";import f from"./defaultSettings-CxsaSatE.js";import"./wlab-copyright-DTYIeDEb.js";import"./directive-DTH0hksN.js";function _(){return e`<svg
    class="banner__arrow"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`}function C(n){if(!n.isOpen)return e`${a}`;const o=n.config?.texts??{},r=n.config?.settings??{},c=n.anchorEdge,t=r.linkEnabled!==!1?(r.link??"").trim():"",s=(o.badgeText??"").trim(),i=o.mainText??"",l=!s&&!t?"textOnly":"default",g=v(r.borderRadius,f.settings.borderRadius),b=u({"--widget-radius":`${g}px`}),d=e`
    ${t?e`<span class="banner__overlay"></span>`:a}
    ${s?e`
          <span class="banner__badge">
            <span class="banner__badge-text">${s}</span>
          </span>
        `:a}
    <span class="banner__message">${i}</span>
    ${t?_():a}
  `,p=t?e`
        <a
          class="banner"
          href=${t}
          target="_blank"
          rel="noopener noreferrer"
          aria-label=${i}
          @click=${()=>n._onBannerClick()}
        >${d}</a>
      `:e`<div class="banner">${d}</div>`,m={badge:!0,"badge--visible":n._badgeVisible};return e`
    <div
      class="banner-root"
      data-position=${c}
      data-variant=${l}
      style=${b}
      @mouseenter=${()=>n._onWidgetEnter()}
      @mouseleave=${()=>n._onWidgetLeave()}
    >
      ${p}

      ${n.config?.design?.hideLogo?a:e`
            <div
              class=${$(m)}
              @mouseenter=${()=>n._onBadgeEnter()}
              @mouseleave=${()=>n._onBadgeLeave()}
            >
              <wl-copyright></wl-copyright>
            </div>
          `}
    </div>
  `}export{C as renderRoot};
