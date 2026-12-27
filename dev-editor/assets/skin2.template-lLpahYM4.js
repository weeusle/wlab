import{A as a,b as r}from"./lit-element-Cn7T8F1W.js";import{e as u}from"./class-map-Cz4dDfRf.js";import{w as f}from"./radius-DxTb01S1.js";import{renderMessengerGlyph as h,renderPhoneGlyph as x}from"./icons-CTu5bcYH.js";import{brandOf as v}from"./design-tokens-mD5NZJPQ.js";import w from"./defaultSettings-DRz-Ejr8.js";import"./wlab-copyright-DTYIeDEb.js";import"./directive-DTH0hksN.js";import"./color-utils-CXJK6gtN.js";function k(s){if(s.config?.design?.hideLogo)return a;const e={"wl-badge":!0,"wl-badge--visible":s._badgeVisible};return r`
    <div
      class=${u(e)}
      @mouseenter=${()=>s._onBadgeEnter()}
      @mouseleave=${()=>s._onBadgeLeave()}
    >
      <wl-copyright></wl-copyright>
    </div>
  `}function G(s){if(!s.isOpen)return r`${a}`;const e=s.resolved(),t=s.config?.texts??{},o=v(e.messenger).label,i=t.messengerText||`Написать в ${o}`,m=t.callText||"Позвонить",n=t.phone||"",l=t.customText||"Подробнее",c=n.replace(/[^\d+]/g,""),d=c.length>0,p=`--widget-radius:${f(e.borderRadius,w.settings.borderRadius)}px;--off-x:${e.offsetX}px;--off-y:${e.offsetY}px;`,g=r`
    <a
      class="item item--msg"
      href=${e.messengerUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label=${`${i} — ${o}`}
      @click=${()=>s.trackAction("messenger")}
    >
      <span class="disc disc--msg" aria-hidden="true">${h(e.messenger)}</span>
      <span class="label label--msg">${i}</span>
    </a>
  `,$=d?r`
        <a
          class="item item--call"
          href=${`tel:${c}`}
          aria-label=${`Позвонить по номеру ${n}`}
          @click=${()=>s.trackAction("call")}
        >
          <span class="disc disc--call" aria-hidden="true">${x()}</span>
          <span class="label label--number">${n}</span>
          <span class="label label--call">${m}</span>
        </a>
      `:a,b=r`
    <a
      class="item item--custom"
      href=${e.customUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label=${l}
      @click=${()=>s.trackAction("call")}
    >
      <span class="label label--custom">${l}</span>
    </a>
  `;return r`
    <div
      class="bar-wrap"
      data-position=${e.position}
      style=${p}
      @mouseenter=${()=>s._onWidgetEnter()}
      @mouseleave=${()=>s._onWidgetLeave()}
    >
      ${k(s)}
      <div
        class="bar"
        role="region"
        aria-label="Связаться с нами"
        data-messenger=${e.messenger}
        data-compact=${e.compact}
      >
        ${e.showCustom?b:a}
        ${e.showMessenger?g:a}
        ${e.showCall?$:a}
      </div>
    </div>
  `}export{k as renderBadge,G as renderRoot};
