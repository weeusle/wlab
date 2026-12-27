import{A as y,b as w}from"./lit-element-Cn7T8F1W.js";import{e as P}from"./class-map-Cz4dDfRf.js";import{o as E}from"./style-map-Dtks8l3O.js";import{w as T}from"./radius-CjztjB_A.js";import X from"./defaultSettings-M6JuYlUG.js";import"./wlab-copyright-DTYIeDEb.js";import"./directive-DTH0hksN.js";let $=null;function R(){if($)return $;try{const o=document.createElement("canvas").getContext("2d");return o&&($=o),$}catch{return null}}function Y(t,o){const e=R();return e?(e.font=`400 16px ${o}, system-ui, sans-serif`,e.measureText(t).width):t.length*9}function v(t,o,e,f=!1){const r=t.split(" ");if(r.length===0)return t;const s=[];for(let i=0;i<r.length-1;i++){const p=r[i],l=r[i+1]??"",n=p.length<=3,a=n?Y(p+" "+l,o):1/0,h=n&&a<=e?" ":" ";s.push(p+h)}const u=r[r.length-1]??"",d=f&&u.length<=3?" ":"";return s.push(u+d),s.join("")}function k(t,o,e,f,x){const r=o.split("-"),s=r[0]??"bottom",u=r[1]??"right";if(t==="fullwidth")return s==="top"?{top:"0"}:{bottom:"0"};const d=document.documentElement.clientWidth,i=Math.max(288,Math.min(Math.floor(d*.5),670)),l=(d-i)/3,n={},a=[];if(l<=0)n.left="50%",a.push("translateX(-50%)");else if(u==="center"){const c=l/2,b=Math.max(-c,Math.min(e,c));n.left="50%",a.push(`translateX(calc(-50% + ${Math.round(b)}px))`)}else if(u==="left"){const c=Math.max(0,Math.min(e,l));n.left=`${Math.round(c)}px`}else{const c=Math.max(0,Math.min(e,l));n.right=`${Math.round(c)}px`}const h=document.documentElement.clientHeight,g=s==="center"?0:16,M=s==="center"?Math.floor(h/6):Math.floor(h/3)-x,m=Math.max(g,Math.min(f,Math.max(g,M)));return s==="top"?n.top=`${m}px`:s==="center"?(n.top="50%",a.push(`translateY(calc(-50% + ${m}px))`)):n.bottom=`${m}px`,a.length>0&&(n.transform=a.join(" ")),n}function H(t){if(t.config.design.hideLogo)return y;const o={badge:!0,"badge--visible":t._badgeVisible};return w`
    <div
      class=${P(o)}
      @mouseenter=${()=>t._onBadgeEnter()}
      @mouseleave=${()=>t._onBadgeLeave()}
    >
      <wl-copyright></wl-copyright>
    </div>
  `}function A(t){if(!t.isOpen)return w`${y}`;const o=t.config.settings.layout,e=o?.mode??"compact",f=o?.position??"bottom-right",x=o?.offsetX??16,r=o?.offsetY??16,s=t.renderRoot?.querySelector(".bar"),u=s?Math.ceil(s.offsetHeight/2):40,d=k(e,f,x,r,u),i=f.startsWith("top")||f.startsWith("center"),p=T(t.config.settings?.borderRadius,X.settings.borderRadius),l=t.config.design.shadow!==!1,a=(t.config.design.colorMode??"light")==="dark"?"#000000B8":"#11111152",h=l?`0px 8px 32px -16px ${a}`:"none",g=t.config.design.icon?.url,M=t.config.policy?.url||t.config.policy?.customUrl||"",m=t.renderRoot?.querySelector(".bar__text"),c=m?m.clientWidth:9999,b=t.config.design.font?.family??"system-ui",_=t.config.texts.mainText??t.config.texts.text??"",B=v(_,b,c,!0),S=v(t.config.texts.policy,b,c),W={"--widget-radius":`${p}px`,"--wl-bar-shadow":h};return w`
    <div class="wrapper wrapper--${e} ${i?"wrapper--badge-below":""}" style=${E({...d,...W})}>
      ${H(t)}
      <div
        class="bar"
        @mouseenter=${()=>t._onBarEnter()}
        @mouseleave=${()=>t._onBarLeave()}
      >
        ${g?w`<img class="bar__image" src="${g}" alt="" />`:y}
        <div class="bar__text">${B}<a class="bar__link" href="${M}" target="_blank" rel="noopener">${S}</a></div>
        <button class="bar__button" @click=${()=>t.close()}>
          ${t.config.texts.buttonText}
        </button>
      </div>
    </div>
  `}export{H as renderBadge,A as renderRoot};
