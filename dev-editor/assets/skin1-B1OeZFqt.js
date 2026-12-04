import{r as b,b as e,A as u}from"./lit-element-Cn7T8F1W.js";import{r as p}from"./state-DXFthFZC.js";import{W as f}from"./base-widget-BVzhxHUJ.js";import{a as v,f as y,b as k}from"./phone-mask-D1QWCSWz.js";import w from"./defaultSettings-CRR4R1fe.js";import"./color-mode-g09DZzIV.js";import"./color-utils-CXJK6gtN.js";import"./api-client-zAEjJxvR.js";import"./asset-loader-BIDpFunI.js";import"./message-bus-KbWaFWkL.js";const $=':host{font:16px/1.45 var(--wl-font-family, Inter, Arial, sans-serif);color:var(--color-text, #171717);--accent: var(--color-primary, #ff58c4);--paper: var(--color-background, #fff);--tint: color-mix(in srgb, var(--accent) 10%, var(--paper));--line: color-mix(in srgb, currentColor 16%, transparent)}*,*:before,*:after{box-sizing:border-box}button,input{font:inherit}button{color:inherit;cursor:pointer;border:0}button:disabled{cursor:default;opacity:.38}button:focus-visible,input:focus-visible{outline:2px solid currentColor;outline-offset:3px}.launcher{position:fixed;inset:auto auto 20px 20px;z-index:2147483000;display:inline-flex;align-items:center;gap:9px;padding:0 20px;min-height:52px;border-radius:100px;background:var(--accent);font-size:14px;font-weight:600}.launcher svg{width:18px;height:18px;flex:none}dialog{width:min(1320px,100% - 48px);max-width:none;max-height:none;overflow:hidden;padding:0;border:0;border-radius:12px;color:inherit;background:var(--paper);overscroll-behavior:contain}dialog::backdrop{background:#140d1399}.popup{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));max-height:calc(100dvh - 48px);overflow:auto}.intro,.booking{padding:clamp(24px,3.2vw,48px)}.intro{color:#fff;background:linear-gradient(35deg,color-mix(in srgb,var(--accent) 45%,#171717),#171717 38%)}.booking{min-width:0;padding-top:max(47px,3.2vw)}h2,h3,p{margin:0;overflow-wrap:anywhere}h2{font-size:clamp(23px,2.45vw,36px);line-height:1.12;letter-spacing:-.025em;max-width:30ch}.intro>p{margin-top:26px}.intro .offer{margin-top:38px;border:1px solid var(--accent);border-radius:12px;padding:14px}ul{padding:0;list-style:none;display:grid;gap:20px;margin:36px 0 0}li{padding:0 0 0 22px;position:relative}li:before{content:"";position:absolute;inset:8px auto auto 0;width:8px;height:8px;border-radius:50%;background:var(--accent)}li span,li strong{display:block}li span{margin-top:2px;opacity:.8}.close{position:absolute;top:8px;right:8px;z-index:1;width:36px;height:36px;border-radius:50%;font-size:25px;line-height:1;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}.progress{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:14px}.meter{display:inline-block;flex:0 0 42px;height:7px;border-radius:8px;background:var(--tint)}.meter:before{content:"";display:block;width:50%;height:100%;border-radius:inherit;background:var(--accent)}.meter[data-complete]:before{width:100%}.step{margin-inline-start:auto;padding:4px 10px;white-space:nowrap;border-radius:20px;background:var(--tint)}.calendar{margin-top:24px}.month{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;padding:4px;background:var(--tint);border-radius:12px}.month strong{text-transform:capitalize}.month button,.actions button:first-child{border-radius:8px;min-height:42px;font-size:25px;line-height:1;background:var(--paper)}.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center;margin-top:12px}.days>span{padding:4px 0;font-size:13px;opacity:.65}.day,.times button{min-height:40px;border-radius:10px;padding:2px;background:var(--tint)}.day{background:var(--paper)}.day:disabled{background:transparent}.day[aria-pressed=true],.primary{background:var(--accent)}.day:not(:disabled):hover,.times button:hover{box-shadow:inset 0 0 0 1px var(--accent)}.divider{display:flex;align-items:center;justify-content:center;text-align:center;gap:8px;margin:18px 0;font-size:14px}.divider:before,.divider:after{content:"";flex:1;height:1px;background:var(--line)}.times{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.reserve{width:100%;margin-top:10px}.policy{margin-top:12px;font-size:13px}.policy a{color:inherit}.note{margin-top:14px;font-size:13px;opacity:.74}h3{margin-block:22px;font-size:clamp(24px,3vw,42px);line-height:1.12}h3 em{font-style:normal;text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:.15em}label,.contact-label{display:block;margin-block:12px 6px}input{width:100%;border-radius:12px;border:1px solid var(--line);color:inherit;background:var(--paper);padding:12px}input[aria-invalid=true]{border-color:#b3294f}.error{color:#b3294f;font-size:14px;margin-top:5px}.contact{display:inline-block;background:var(--tint);border-radius:12px;padding:8px 17px}.actions{display:grid;grid-template-columns:50px 1fr;gap:10px;margin-top:20px}.actions button:first-child{background:var(--tint)}.primary{display:inline-block;min-height:46px;border-radius:12px;padding:8px 18px;font-weight:600}.confirmation p+p{margin-top:6px}.confirmation .primary{margin-top:20px}.check{display:inline-grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--tint);font-size:24px}@media(max-width:700px){.launcher{inset:auto auto 15px 15px;padding:0;width:60px;height:60px;justify-content:center}.launcher svg{width:24px;height:24px}.launcher-text{display:none}dialog{width:calc(100% - 20px)}.popup{grid-template-columns:minmax(0,1fr);max-height:calc(100dvh - 20px)}.intro{display:none}.booking{padding:47px 16px 20px}.progress{gap:6px;font-size:13px}.meter{flex-basis:24px}}';var D=Object.defineProperty,l=(o,t,a,r)=>{for(var n=void 0,d=o.length-1,i;d>=0;d--)(i=o[d])&&(n=i(t,a,n)||n);return n&&D(t,a,n),n};const z=new Intl.DateTimeFormat("ru",{month:"long",year:"numeric"}),h=new Intl.DateTimeFormat("ru",{day:"numeric",month:"long"}),g=k("+7 (###) ###-##-##"),C=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],_=["10:00","11:30","13:00","14:30","16:00","17:30"];function c(o,t=0){return new Date(o.getFullYear(),o.getMonth()+t,1)}function M(o,t){const a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+31);return o>=t&&o<=a&&o.getDay()!==0}class s extends f{constructor(){super(...arguments),this.month=c(new Date),this.time="",this.phone="",this.submitted=!1,this.invalidPhone=!1,this.today=new Date}static{this.styles=[b($)]}text(t){return this.config?.texts?.[t]??w.texts[t]}get dialog(){return this.renderRoot.querySelector("dialog")}shouldLockBodyScroll(){return!0}async open(){this.isOpen||(this.today=new Date,this.today.setHours(0,0,0,0),this.month=c(this.today),await super.open(),await this.updateComplete,this.isOpen&&this.dialog&&!this.dialog.open&&this.dialog.showModal())}close(){this.isOpen&&(this.dialog?.close(),super.close(),this.date=void 0,this.time="",this.phone="",this.invalidPhone=!1,this.submitted=!1,this.renderRoot.querySelector(".launcher")?.focus())}moveMonth(t){this.month=c(this.month,t),this.date=void 0}async focusControl(t){await this.updateComplete,this.renderRoot.querySelector(t)?.focus()}async chooseTime(t){this.time=t,await this.focusControl("#contact-title")}updatePhone(t){const a=t.target,r=v({previousDigits:this.phone,rawValue:a.value,rawCaret:a.selectionStart??a.value.length,masks:[g]});this.phone=r.digits,a.value=r.formatted,a.setSelectionRange(r.caret,r.caret),this.invalidPhone=!1}async submit(t){if(t.preventDefault(),!(this.config?.uid||!this.date||!this.time)){if(this.phone.length!==11){this.invalidPhone=!0,await this.focusControl("#phone");return}this.submitted=!0,this.phone="",await this.focusControl("#confirmed")}}renderCalendar(){const t=this.month.getFullYear(),a=this.month.getMonth(),r=Array.from({length:new Date(t,a+1,0).getDate()},(i,x)=>new Date(t,a,x+1)),n=(this.month.getDay()+6)%7,d=new Date(this.today.getFullYear(),this.today.getMonth(),this.today.getDate()+31);return e`
      <div class="calendar">
        <div class="month">
          <button type="button" aria-label="Предыдущий месяц" ?disabled=${this.month<=c(this.today)}
            @click=${()=>this.moveMonth(-1)}>‹</button>
          <strong aria-live="polite">${z.format(this.month).replace(/ г\.$/,"")}</strong>
          <button type="button" aria-label="Следующий месяц" ?disabled=${this.month>=c(d)}
            @click=${()=>this.moveMonth(1)}>›</button>
        </div>
        <div class="days">
          ${C.map(i=>e`<span>${i}</span>`)}
          ${Array.from({length:n},()=>e`<span aria-hidden="true"></span>`)}
          ${r.map(i=>e`<button type="button" class="day" ?disabled=${!M(i,this.today)}
            aria-label=${h.format(i)} aria-pressed=${+i===Number(this.date)}
            @click=${()=>{this.date=i}}>${i.getDate()}</button>`)}
        </div>
      </div>
      <div class="divider" aria-live="polite">${this.date?e`<strong>${h.format(this.date)}</strong> · Выберите время`:"Выберите дату"}</div>
      ${this.date?e`<div class="times">${_.map(i=>e`
        <button type="button" @click=${()=>this.chooseTime(i)}>${i}</button>`)}</div>`:e`<button class="primary reserve" type="button" disabled>→ &nbsp; Забронировать время</button>`}`}renderContact(){return e`<h3 id="contact-title" tabindex="-1">Запись на <em>${h.format(this.date)} в ${this.time}</em></h3>
      <form novalidate @submit=${this.submit}>
        <label for="phone">Телефон</label>
        <input id="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7 (___) ___-__-__"
          .value=${y(this.phone,g)} aria-invalid=${this.invalidPhone}
          aria-describedby=${this.invalidPhone?"phone-error":u} @input=${this.updatePhone}>
        ${this.invalidPhone?e`<p id="phone-error" class="error" role="alert">Введите номер телефона полностью</p>`:u}
        <p class="contact-label">Способ связи</p>
        <span class="contact">Телефон</span>
        <div class="actions">
          <button type="button" aria-label="Вернуться к выбору времени"
            @click=${()=>{this.time="",this.focusControl(".times button")}}>‹</button>
          <button class="primary" type="submit">${this.text("buttonText")}</button>
        </div>
        <p class="policy">Нажимая на кнопку «${this.text("buttonText")}», вы соглашаетесь с
          <a href="https://refresh.spb.ru/policy" target="_blank" rel="noopener noreferrer">политикой конфиденциальности</a>.</p>
      </form>`}render(){return e`
      <button class="launcher" type="button" aria-label=${this.text("launcherText")} aria-haspopup="dialog"
        @click=${()=>this.open()}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
          <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18m-14 4h3m4 0h3m-10 3h3"/>
        </svg><span class="launcher-text">${this.text("launcherText")}</span>
      </button>
      ${this.isOpen?e`<dialog aria-label=${this.text("launcherText")}
        @cancel=${t=>{t.preventDefault(),this.close()}}
        @click=${t=>{t.target===this.dialog&&this.close()}}>
        <button class="close" type="button" aria-label="Закрыть" autofocus @click=${()=>this.close()}>×</button>
        <div class="popup">
          <section class="intro">
            <h2 id="booking-title">${this.text("title")}</h2>
            <p>${this.text("subtitle")}</p>
            <ul>
              <li><strong>Глубокий сбор анамнеза</strong><span>За полтора часа сформируем полную картину состояния организма</span></li>
              <li><strong>Диагностику состава тела</strong><span>Сделаем анализ состава тела на 30+ параметров</span></li>
              <li><strong>Базовый check-up</strong><span>Анализ крови на 12 ключевых маркеров здоровья прямо во время консультации</span></li>
            </ul>
            <p class="offer">При оплате программы стоимость консультации <strong>включается в программу</strong></p>
          </section>
          <section class="booking" tabindex="-1" aria-label="Запись на консультацию">
            ${this.config?.uid?e`<p role="status">Онлайн-запись недоступна. Свяжитесь с клиникой, чтобы записаться.</p>`:this.submitted?e`<div class="confirmation">
                <span class="check" aria-hidden="true">✓</span>
                <h3 id="confirmed" tabindex="-1">Демонстрационная запись</h3>
                <p>${h.format(this.date)} в ${this.time}</p><p>${this.text("address")}</p>
                <p class="note">Заявка не отправлена.</p>
                <button class="primary" type="button" @click=${()=>this.close()}>Отлично, спасибо!</button>
              </div>`:e`
                <header class="progress"><span class="meter" aria-hidden="true" ?data-complete=${!!this.time}></span>
                  <span>${this.time?"Оставьте контакт":"Выберите дату и время"}</span>
                  <span class="step">Шаг ${this.time?2:1} из 2</span>
                </header>
                ${this.time?this.renderContact():this.renderCalendar()}
                <p class="note">Демо · заявки не отправляются</p>`}
          </section>
        </div>
      </dialog>`:u}`}}l([p()],s.prototype,"month");l([p()],s.prototype,"date");l([p()],s.prototype,"time");l([p()],s.prototype,"phone");l([p()],s.prototype,"submitted");l([p()],s.prototype,"invalidPhone");const m="wl-online-booking-skin1";customElements.get(m)||customElements.define(m,s);const j={tagName:m};export{s as OnlineBookingSkin1,j as skinRegistration};
