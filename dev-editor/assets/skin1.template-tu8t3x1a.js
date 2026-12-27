import{A as n,b as a}from"./lit-element-Cn7T8F1W.js";import{e as k}from"./class-map-Cz4dDfRf.js";import{w as v}from"./radius-CjztjB_A.js";import{renderMessengerGlyph as y,renderPhoneGlyph as T}from"./icons-HRsI-AR5.js";import{brandOf as $}from"./design-tokens-CtanWdF9.js";import C from"./defaultSettings-BgyOCm0m.js";import"./wlab-copyright-DTYIeDEb.js";import"./directive-DTH0hksN.js";import"./color-utils-CXJK6gtN.js";function L(s){if(s.config?.design?.hideLogo)return n;const e={"wl-badge":!0,"wl-badge--visible":s._badgeVisible};return a`
    <div
      class=${k(e)}
      @mouseenter=${()=>s._onBadgeEnter()}
      @mouseleave=${()=>s._onBadgeLeave()}
    >
      <wl-copyright></wl-copyright>
    </div>
  `}function W(s){if(!s.isOpen)return a`${n}`;const e=s.resolved(),t=s.config?.texts??{},p=t.messengerText||`Написать в ${$(e.messenger).label}`,u=t.callText||"Позвонить",r=t.phone||"",d=t.customText||"Подробнее",g=t.badgeText||"",m=r.replace(/[^\d+]/g,""),b=m.length>0,h=`${p} — ${$(e.messenger).label}`,l=e.showBadge&&!!g,o=[];e.showCustom&&o.push("custom"),e.showMessenger&&o.push("messenger"),e.showCall&&b&&o.push("call");const c=o[0],i=a`<span class="badge">${g}</span>`,f=`--widget-radius:${v(e.borderRadius,C.settings.borderRadius)}px;--off-x:${e.offsetX}px;--off-y:${e.offsetY}px;`,_=a`
    <a
      class="btn btn--msg"
      href=${e.messengerUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label=${h}
      @click=${()=>s._trackMessengerClick()}
    >
      <span class="btn__icon" aria-hidden="true">${y(e.messenger)}</span>
      <span class="btn__label">${p}</span>
      ${l&&c==="messenger"?i:n}
    </a>
  `,w=b?a`
        <a
          class="btn btn--phone"
          href=${`tel:${m}`}
          aria-label=${`Позвонить по номеру ${r}`}
          @click=${()=>s._trackPhoneClick()}
        >
          <span class="btn__icon" aria-hidden="true">${T()}</span>
          <span class="btn__label btn__label--number">${r}</span>
          <span class="btn__label btn__label--call">${u}</span>
          ${l&&c==="call"?i:n}
        </a>
      `:n,x=a`
    <a
      class="btn btn--custom"
      href=${e.customUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label=${d}
      @click=${()=>s._trackPhoneClick()}
    >
      <span class="btn__label">${d}</span>
      ${l&&c==="custom"?i:n}
    </a>
  `;return a`
    <div class="bar-wrap" data-position=${e.position} style=${f}>
      ${L(s)}
      <div
        class="bar"
        role="region"
        aria-label="Связаться с нами"
        data-messenger=${e.messenger}
        data-phone=${e.phoneStyle}
        data-compact=${e.compact}
        @mouseenter=${()=>s._onWidgetEnter()}
        @mouseleave=${()=>s._onWidgetLeave()}
      >
        ${e.showCustom?x:n}
        ${e.showMessenger?_:n}
        ${e.showCall?w:n}
      </div>
    </div>
  `}export{L as renderBadge,W as renderRoot};
