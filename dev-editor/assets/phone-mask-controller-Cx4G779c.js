import{i as u,a as m,b as c}from"./lit-element-Cn7T8F1W.js";import{n}from"./state-DXFthFZC.js";import{a as g,t as f}from"./trigger-placement-12sUEe1H.js";import{p as b}from"./message-bus-KbWaFWkL.js";import{a as d,p as y,m as C}from"./phone-mask-D1QWCSWz.js";var _=Object.defineProperty,r=(a,t,s,i)=>{for(var e=void 0,l=a.length-1,h;l>=0;l--)(h=a[l])&&(e=h(t,s,e)||e);return e&&_(t,s,e),e};class o extends u{constructor(){super(...arguments),this.color=null,this.iconColor=null,this.shape="circle",this.size="md",this.icon=null,this.position="bottom-right",this.offsetX=null,this.offsetY=null,this.animated=!1,this.widgetCode="",this._onClick=()=>{b("trigger-click",{widgetCode:this.widgetCode})}}static{this.styles=m`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._onClick)}disconnectedCallback(){this.removeEventListener("click",this._onClick),super.disconnectedCallback()}render(){["sm","md","lg","circle","square","rounded",...g,"animated"].forEach(i=>this.classList.remove(i)),this.classList.add(this.size),this.classList.add(this.shape),this.classList.add(this.position),this.animated&&this.classList.add("animated");const s=f(this.position,this.offsetX,this.offsetY);for(const[i,e]of Object.entries(s))this.style.setProperty(i,e);return this._applyColorProps(),c`
      ${this.icon?c`<img src=${this.icon} alt="" />`:c`<svg fill="none" viewBox="0 0 80 80">
            <path
              d="M40 23.334H25a8.333 8.333 0 010-16.667c11.666 0 15 16.667 15 16.667zm0 0h15a8.333 8.333 0 000-16.667c-11.667 0-15 16.667-15 16.667zm0 0v50M6.665 46.667h66.667M6.666 34v28.667c0 3.734 0 5.6.727 7.027a6.666 6.666 0 002.913 2.913c1.426.727 3.293.727 7.027.727h45.333c3.734 0 5.6 0 7.027-.727a6.667 6.667 0 002.913-2.913c.727-1.427.727-3.293.727-7.027V34c0-3.733 0-5.6-.727-7.026a6.667 6.667 0 00-2.913-2.914c-1.427-.726-3.293-.726-7.027-.726H17.333c-3.734 0-5.6 0-7.027.726a6.666 6.666 0 00-2.913 2.914C6.666 28.4 6.666 30.267 6.666 34z"
              stroke="currentColor"
              stroke-width="6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>`}
    `}_applyColorProps(){if(!!this.iconColor?this.style.setProperty("--btn-fg",this.iconColor):this.style.removeProperty("--btn-fg"),!this.color){this.style.removeProperty("--btn-bg");return}this.style.setProperty("--btn-bg",this.color)}}r([n()],o.prototype,"color");r([n()],o.prototype,"iconColor");r([n()],o.prototype,"shape");r([n()],o.prototype,"size");r([n()],o.prototype,"icon");r([n()],o.prototype,"position");r([n({type:Number})],o.prototype,"offsetX");r([n({type:Number})],o.prototype,"offsetY");r([n({type:Boolean})],o.prototype,"animated");r([n({type:String,attribute:!1})],o.prototype,"widgetCode");customElements.get("wl-trigger-button")||customElements.define("wl-trigger-button",o);function p(a){return a.replace(/[^+\d()\-\s]/g,"")}class M{constructor(t,s){this.formatted="",this.digits="",this.mask=null,this.placeholder="",this._pendingCaret=null,this._parsedMasks=[],this._lastMasksSource=void 0,this._host=t,this._options=s,t.addController(this)}hostConnected(){this._syncMasks()}_syncMasks(){const t=this.placeholder;this._getMasks(),this.placeholder!==t&&this._host.requestUpdate()}hostUpdated(){if(this._syncMasks(),this._pendingCaret===null)return;const t=this._options.getInput();if(!t){this._pendingCaret=null;return}const s=this._pendingCaret;this._pendingCaret=null;try{t.setSelectionRange(s,s)}catch{}}onInput(t){const s=t.target;if(!s)return;const i=this._getMasks();if(i.length===0){const l=p(s.value);this.digits=l.replace(/\D+/g,""),this.formatted=l,this.mask=null,this._host.requestUpdate();return}const e=d({previousDigits:this.digits,rawValue:s.value,rawCaret:s.selectionStart??s.value.length,masks:i});this.digits=e.digits,this.formatted=e.formatted,this.mask=e.mask,this._pendingCaret=e.caret,this._host.requestUpdate()}seed(t){const s=this._getMasks();if(s.length===0){const e=p(t);this.digits=e.replace(/\D+/g,""),this.formatted=e,this.mask=null,this._host.requestUpdate();return}const i=d({previousDigits:"",rawValue:t,rawCaret:t.length,masks:s});this.digits=i.digits,this.formatted=i.formatted,this.mask=i.mask,this._host.requestUpdate()}reset(){this.digits="",this.formatted="",this.mask=null,this._pendingCaret=null,this._host.requestUpdate()}_getMasks(){const t=this._options.getMasks();return t!==this._lastMasksSource&&(this._lastMasksSource=t,this._parsedMasks=y(t),this._refreshPlaceholder()),this._parsedMasks}_refreshPlaceholder(){if(this._parsedMasks.length===0){this.placeholder="";return}this.placeholder=C(this._parsedMasks[0])}}export{M as P,o as W};
