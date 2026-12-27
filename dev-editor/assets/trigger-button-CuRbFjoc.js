import{i as h,a as p,b as c}from"./lit-element-Cn7T8F1W.js";import{n as s}from"./state-DXFthFZC.js";import{t as b,a as m}from"./trigger-placement-B97QF76L.js";import{p as u}from"./message-bus-KbWaFWkL.js";var f=Object.defineProperty,e=(a,i,n,r)=>{for(var o=void 0,l=a.length-1,d;l>=0;l--)(d=a[l])&&(o=d(i,n,o)||o);return o&&f(i,n,o),o};function x(a,i=50){const n=Number(a??i),r=Number.isFinite(n)?Math.max(0,Math.min(100,n)):i;return Math.round(r*.4)}class t extends h{constructor(){super(...arguments),this.color=null,this.iconColor=null,this.shape="circle",this.size="md",this.icon=null,this.position="bottom-right",this.offsetX=null,this.offsetY=null,this.animated=!1,this.borderRadius=null,this.widgetCode="",this._onClick=()=>{u("trigger-click",{widgetCode:this.widgetCode})}}static{this.styles=p`
    :host {
      --btn-size: 75px;
      --btn-bg: #0047FF;
      /* BUG_FIX_CONTEXT: раньше цвет иконки был захардкожен #fff, потом
         вычислялся по WCAG-контрасту к фону кнопки. Оба варианта расходились с
         дизайном: иконка должна повторять background активной цветовой схемы
         виджета. Теперь это переменная, значение приходит извне (iconColor). */
      --btn-fg: #ffffff;
      position: fixed;
      z-index: 2147483646;
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      background-color: var(--btn-bg);
      color: var(--btn-fg);
      font-size: calc(var(--btn-size) * 0.4);
      line-height: 1;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    :host(:hover) {
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
    }

    /* Modifier classes (lg/md/sm, circle/square/rounded, animated, position)
       are applied dynamically in render() via this.classList — IDE cannot see
       that, hence the noinspection hint. */
    /*noinspection CssUnusedSymbol*/
    :host(.lg) { --btn-size: 100px; }
    /*noinspection CssUnusedSymbol*/
    :host(.md) { --btn-size: 75px; }
    /*noinspection CssUnusedSymbol*/
    :host(.sm) { --btn-size: 50px; }

    /*noinspection CssUnusedSymbol*/
    :host(.circle) { border-radius: 50%; }
    /*noinspection CssUnusedSymbol*/
    :host(.square) { border-radius: 0; }
    /*noinspection CssUnusedSymbol*/
    :host(.rounded) { border-radius: calc(var(--btn-size) / 3); }

    /*noinspection CssUnusedSymbol*/
    :host(.animated) { animation: wl-pulse 1s infinite ease; }

    /*noinspection CssUnusedSymbol*/
    :host(.bottom-right) {
      bottom: calc(var(--btn-size) * 0.6);
      right: calc(var(--btn-size) * 0.6);
    }
    /*noinspection CssUnusedSymbol*/
    :host(.bottom-left) {
      bottom: calc(var(--btn-size) * 0.6);
      left: calc(var(--btn-size) * 0.6);
    }
    /*noinspection CssUnusedSymbol*/
    :host(.bottom-center) {
      bottom: calc(var(--btn-size) * 0.6);
      left: 50%;
      /* BUG_FIX_CONTEXT: используем свойство translate (а не transform: translateX),
         чтобы центрирование не конфликтовало с transform: scale из wl-pulse. */
      translate: -50% 0;
    }
    /*noinspection CssUnusedSymbol*/
    :host(.top-right) {
      top: calc(var(--btn-size) * 0.6);
      right: calc(var(--btn-size) * 0.6);
    }
    /*noinspection CssUnusedSymbol*/
    :host(.top-left) {
      top: calc(var(--btn-size) * 0.6);
      left: calc(var(--btn-size) * 0.6);
    }

    img, svg {
      width: calc(var(--btn-size) * 0.4);
      height: calc(var(--btn-size) * 0.4);
    }

    /* BUG_FIX_CONTEXT: прежний wl-pulse качал только box-shadow, из-за чего
       кнопка перестала пульсировать размером (в оригинале pulse делал
       transform: scale3d 1 → 1.05). Возвращаем масштаб + тень в одном keyframe. */
    @keyframes wl-pulse {
      0% { transform: scale3d(1, 1, 1); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
      50% { transform: scale3d(1.05, 1.05, 1.05); box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3); }
      100% { transform: scale3d(1, 1, 1); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
    }
  `}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._onClick)}disconnectedCallback(){this.removeEventListener("click",this._onClick),super.disconnectedCallback()}render(){["sm","md","lg","circle","square","rounded",...b,"animated"].forEach(r=>this.classList.remove(r)),this.classList.add(this.size),this.classList.add(this.shape),this.classList.add(this.position),this.animated&&this.classList.add("animated");const n=m(this.position,this.offsetX,this.offsetY);for(const[r,o]of Object.entries(n))this.style.setProperty(r,o);return this.borderRadius!==null&&Number.isFinite(this.borderRadius)?this.style.borderRadius=`${Math.max(0,Math.min(40,this.borderRadius))}px`:this.style.removeProperty("border-radius"),this._applyColorProps(),c`
      ${this.icon?c`<img src=${this.icon} alt="" />`:c`<svg fill="none" viewBox="0 0 80 80">
            <path
              d="M40 23.334H25a8.333 8.333 0 010-16.667c11.666 0 15 16.667 15 16.667zm0 0h15a8.333 8.333 0 000-16.667c-11.667 0-15 16.667-15 16.667zm0 0v50M6.665 46.667h66.667M6.666 34v28.667c0 3.734 0 5.6.727 7.027a6.666 6.666 0 002.913 2.913c1.426.727 3.293.727 7.027.727h45.333c3.734 0 5.6 0 7.027-.727a6.667 6.667 0 002.913-2.913c.727-1.427.727-3.293.727-7.027V34c0-3.733 0-5.6-.727-7.026a6.667 6.667 0 00-2.913-2.914c-1.427-.726-3.293-.726-7.027-.726H17.333c-3.734 0-5.6 0-7.027.726a6.666 6.666 0 00-2.913 2.914C6.666 28.4 6.666 30.267 6.666 34z"
              stroke="currentColor"
              stroke-width="6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>`}
    `}_applyColorProps(){if(!!this.iconColor?this.style.setProperty("--btn-fg",this.iconColor):this.style.removeProperty("--btn-fg"),!this.color){this.style.removeProperty("--btn-bg");return}this.style.setProperty("--btn-bg",this.color)}}e([s()],t.prototype,"color");e([s()],t.prototype,"iconColor");e([s()],t.prototype,"shape");e([s()],t.prototype,"size");e([s()],t.prototype,"icon");e([s()],t.prototype,"position");e([s({type:Number})],t.prototype,"offsetX");e([s({type:Number})],t.prototype,"offsetY");e([s({type:Boolean})],t.prototype,"animated");e([s({type:Number})],t.prototype,"borderRadius");e([s({type:String,attribute:!1})],t.prototype,"widgetCode");customElements.get("wl-trigger-button")||customElements.define("wl-trigger-button",t);export{t as W,x as t};
