import{b as n,A as t}from"./lit-element-Cn7T8F1W.js";import{l as g}from"./live-xeR7lwO4.js";import{e as u}from"./class-map-Cz4dDfRf.js";import{f as w}from"./countdown-DSb2jEtO.js";import{w as p}from"./radius-CjztjB_A.js";import"./wlab-copyright-DTYIeDEb.js";import"./directive-DTH0hksN.js";import"./message-bus-KbWaFWkL.js";import"./state-DXFthFZC.js";function v(e){if(e.config.design.hideLogo)return t;const i={badge:!0,"badge--visible":e._badgeVisible};return n`
    <div
      class=${u(i)}
      @mouseenter=${()=>e._onBadgeEnter()}
      @mouseleave=${()=>e._onBadgeLeave()}
    >
      <wl-copyright></wl-copyright>
    </div>
  `}function L(e){if(!e.isOpen)return n`${c()}`;const i=["wheel-holder"];e.widgetState==="spinning"&&i.push("wheel-holder--centered"),e.widgetState==="win"&&i.push("wheel-holder--win");let a="";const r=window.innerWidth<576,l=8,o=r?45:0;e.widgetState==="spinning"&&e.isAnimating&&e.spinFinalAngleDeg===null?a="":e.spinFinalAngleDeg!==null&&e.spinSector!==null?a=`transform: rotate(${e.spinFinalAngleDeg+o}deg);`:e.spinSector!==null&&e.wheelLockedToSector?a=`transform: rotate(${360/l*e.spinSector+o}deg);`:e.wheelAngle!==null&&(a=`transform: rotate(${e.wheelAngle+o}deg); transition: transform 250ms ease-out;`);const d=p(e.config.settings.borderRadius,50,100);return n`
    <div class="widget widget--modal widget-fortune-2 widget-fortune-2--skin-2" style="--widget-radius: ${d}px;">
      <div class="widget-overlay"></div>
      <div
        class="widget-back"
        @mouseenter=${()=>e._onWidgetEnter()}
        @mouseleave=${()=>e._onWidgetLeave()}
      >
        ${e.orderData?.isTest&&e.widgetState==="win"&&!e.isEditMode?n`<div class="test-watermark" aria-hidden="true">
              <span class="test-watermark__text">Это тестовая версия виджета, призы недействительны</span>
            </div>`:t}
        <div class="animation-wrapper ${e.widgetState==="spinning"&&e.isAnimating?"animation-wrapper--active":""}">
          <div class="wheel-circle-animation"></div>
        </div>
        <div class="widget-content widget-content--${e.widgetState}">
          <a class="widget-close btn-square" @click=${s=>{s.preventDefault(),e.close()}}>
            <i class="icon-24"><svg><use href="#wl-icon-x-close"></use></svg></i>
          </a>

          ${v(e)}

          <div class="widget-container ${e.config.design.hideLogo?"no-logo":""} ${e.isContentFading?"widget-container--fading":""}">
            ${e.widgetState==="main"?f(e):t}
            ${e.widgetState==="spinning"?m():t}
            ${e.widgetState==="win"?$(e):t}
            ${e.widgetState==="deactivated"?b(e):t}
          </div>

          <div class="${i.join(" ")}">
            <div class="wheel-frame">
              <div class="wheel ${e.widgetState!=="spinning"&&!e.wheelIdleStopped&&!(e.widgetState==="win"&&e.spinSector!==null&&e.wheelLockedToSector)?"wheel--waiting":""}">
                <img
                  src="${e.builtWheelUrl??""}"
                  alt=""
                  style="${a}"
                >
              </div>
            </div>
            <div class="selector">
              <svg><use href="#wl-icon-selector"></use></svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    ${c()}
  `}function f(e){const i=e.config.texts,a=e.config.policy,r=String(a?.url||a?.customUrl||"").trim();return n`
    <div class="wlab-fortune__step-1">
      ${e.config.spinCountDown||e.config.countdownEndDate?n`<div class="wlab-fortune__tags">
            <span class="tags-string">
              ${e.config.spinCountDown?n`<span class="tag tag--primary">${e.config.spinCountDown}</span>`:t}
              ${e.config.countdownEndDate?n`<span class="tag">${w(e.config.countdownEndDate)}</span>`:t}
              ${e.config.countdownEndDate?n`<wl-countdown
                    target-time="${e.config.countdownEndDate}"
                    end-text="Акция закончилась"
                    tag-class="tag"
                  ></wl-countdown>`:t}
            </span>
          </div>`:t}

      <div class="h1">
        ${i.mainHeader||""}
        ${i.secondHeader?n`<span class="h2">${i.secondHeader}</span>`:t}
      </div>

      ${i.thirdHeader?n`<div class="h3">${i.thirdHeader}</div>`:t}

      <form @submit=${l=>l.preventDefault()}>
        <div class="form">
          ${e.config.settings.phone.enabled?n`<div class="input-row wl-validation-field">
                <input
                  type="tel"
                  inputmode="tel"
                  autocomplete="tel"
                  class="wl-validation-input form-control form-input js-phone ${e.phoneError?"error":""}"
                  placeholder=${e.phone.placeholder||"Номер телефона"}
                  .value=${g(e.phone.formatted)}
                  @input=${l=>e.handlePhoneInput(l)}
                >
                <label class="error wl-validation-message">${e.phoneError||"Обязательно для заполнения"}</label>
              </div>`:t}

          ${e.config.settings.email.enabled?n`<div class="input-row wl-validation-field">
                <input
                  type="email"
                  class="wl-validation-input form-control form-input ${e.emailError?"error":""}"
                  placeholder="Email"
                  .value=${e.formEmail}
                  @input=${l=>e.handleEmailInput(l.target.value)}
                >
                <label class="error wl-validation-message">${e.emailError||"Обязательно для заполнения"}</label>
              </div>`:t}

          ${e.builtWheelUrl?n`<a
                class="button button--accent button--lg button--full-width ${e.isSubmitting?"button--disabled":""}"
                @click=${()=>e.handleSpin()}
              >
                ${e.isSubmitting?n`<i class="icon-24 animation--rotate">
                  <svg><use href="#wl-icon-refresh"></use></svg>
                </i>`:t}
                ${i.buttonText||"Крутить колесо"}
              </a>`:t}
        </div>
      </form>

      <div class="agree">
        <div class="input-checkbox wl-validation-consent ${e.agreeError?"error":""}">
          <label class="error wl-validation-message">Согласие обязательно</label>
          <input
            type="checkbox"
            id="wl-rules-agree"
            .checked=${e.agreeChecked}
            @change=${l=>e.handleAgreeChange(l.target.checked)}
          >
          <label for="wl-rules-agree">
            <svg><use href="#wl-icon-check-2"></use></svg>
          </label>
          <label for="wl-rules-agree" class="input-checkbox__caption">
            Даю согласие на обработку моих персональных данных в соответствии с
            ${r?n`<a href=${r} class="underlined" target="_blank" rel="noopener noreferrer">политикой обработки персональных данных</a>`:n`<span>политикой обработки персональных данных</span>`}
          </label>
        </div>
      </div>
    </div>
  `}function m(e){return n`<div class="wlab-fortune__step-2"></div>`}function $(e){const i=e.orderData;if(!i)return n`${t}`;const a=i.closeButton?.text||e.config.texts.winCloseText||"Закрыть",r=i.closeButton?.link||"",l=!!r&&r!=="javascript:void(0);",o=i.winHeader||e.config.texts.winHeader||"";return n`
    <div class="step-3">
      <div class="h1">
        ${o} <span class="text-primary">${i.prize||""}</span>
      </div>

      ${i.promoCode||i.text||i.countDownDate||i.note?n`<div class="h3 instructions">
            ${i.promoCode?n`<p>
                  Ваш промокод: <span class="text-primary">${i.promoCode}</span>
                  ${i.promoCodeTimeout?n`<div class="promo-code-timeout">
                        <wl-countdown
                          target-time="${i.promoCodeTimeout}"
                          label-text="Промокод действителен"
                          end-text="промокод больше не действителен"
                          tag-class="tag"
                        ></wl-countdown>
                      </div>`:t}
                </p>`:t}

            ${i.text?n`<p>${i.text}</p>`:t}

            ${i.countDownDate?n`<div class="countdown-date">
                  <wl-countdown
                    target-time="${i.countDownDate}"
                    label-text="Следующая попытка через"
                    end-text="Обновите страницу"
                    tag-class="tag"
                  ></wl-countdown>
                </div>`:t}

            ${i.note?n`<p class="note">${i.note}</p>`:t}
          </div>`:e.config.texts.winText?n`<p class="h3">${e.config.texts.winText}</p>`:t}

      <div class="form">
        ${l?n`<a
              class="button button--ghost button--lg button--full-width"
              href="${r}"
              target="_blank"
              @click=${()=>e.handleFinish()}
            >${a}</a>`:n`<a
              class="button button--ghost button--lg button--full-width"
              @click=${d=>{d.preventDefault(),e.handleFinish()}}
            >${a}</a>`}
      </div>
    </div>
  `}function b(e){return n`
    <div class="wlab-fortune__deactivated">
      <div class="h1">${e.deactivationMessage}</div>
    </div>
  `}function c(){return n`
    <div style="height:0;overflow:hidden;position:absolute;">
      <svg xmlns="http://www.w3.org/2000/svg">
        <symbol fill="none" viewBox="0 0 24 24" id="wl-icon-refresh">
          <path d="M14 22s.85-.121 4.364-3.636A9 9 0 0014 3.224M14 22h6m-6 0v-6M10 2s-.85.122-4.364 3.636A9 9 0 0010 20.776M10 2H4m6 0v6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>
        <symbol viewBox="0 0 67 60" id="wl-icon-selector">
          <path d="M56.594 2.62L6.574 24.502C1.78 26.6 1.78 33.4 6.574 35.497l50.02 21.884C60.558 59.115 65 56.21 65 51.884V8.116c0-4.327-4.44-7.231-8.405-5.497z" stroke="#fff" stroke-width="4"/>
        </symbol>
        <symbol viewBox="0 0 24 24" id="wl-icon-x-close">
          <path d="M5.722 5.045a1.016 1.016 0 00-.616 1.388c.043.094 1.047 1.13 2.77 2.857L10.578 12l-2.702 2.71c-1.822 1.827-2.728 2.762-2.778 2.87-.1.212-.102.626-.004.826.091.187.313.409.5.5.2.098.614.096.826-.004.108-.05 1.043-.956 2.87-2.778L12 13.422l2.71 2.702c1.827 1.822 2.762 2.728 2.87 2.778.211.1.626.102.824.005.19-.093.382-.284.488-.485.112-.213.117-.615.01-.842-.05-.108-.956-1.043-2.778-2.87L13.422 12l2.685-2.69c1.853-1.856 2.713-2.746 2.777-2.87.118-.229.128-.629.022-.846a1.253 1.253 0 00-.5-.5c-.2-.098-.614-.096-.826.004-.108.05-1.043.956-2.87 2.778L12 10.578 9.29 7.876C7.494 6.085 6.528 5.149 6.427 5.103c-.19-.086-.522-.114-.705-.058" fill-rule="evenodd"/>
        </symbol>
        <symbol width="16" height="16" id="wl-icon-check-2">
          <path d="M 13.333984,3 A 1,1 0 0 0 12.626953,3.2929688 L 6,9.9199219 3.3730469,7.2929687 a 1,1 0 0 0 -1.4140625,0 1,1 0 0 0 0,1.4140626 l 3.3339843,3.3339847 a 1.0001,1.0001 0 0 0 1.4140625,0 L 14.041016,4.7070312 a 1,1 0 0 0 0,-1.4140624 A 1,1 0 0 0 13.333984,3 Z"/>
        </symbol>
        <symbol fill="none" viewBox="0 0 80 80" id="wl-icon-gift">
          <path d="M40 23.334H25a8.333 8.333 0 010-16.667c11.666 0 15 16.667 15 16.667zm0 0h15a8.333 8.333 0 000-16.667c-11.667 0-15 16.667-15 16.667zm0 0v50M6.665 46.667h66.667M6.666 34v28.667c0 3.734 0 5.6.727 7.027a6.666 6.666 0 002.913 2.913c1.426.727 3.293.727 7.027.727h45.333c3.734 0 5.6 0 7.027-.727a6.667 6.667 0 002.913-2.913c.727-1.427.727-3.293.727-7.027V34c0-3.733 0-5.6-.727-7.026a6.667 6.667 0 00-2.913-2.914c-1.427-.726-3.293-.726-7.027-.726H17.333c-3.734 0-5.6 0-7.027.726a6.666 6.666 0 00-2.913 2.914C6.666 28.4 6.666 30.267 6.666 34z" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>
      </svg>
    </div>
  `}export{b as renderDeactivated,f as renderMainScreen,L as renderRoot,m as renderSpinning,$ as renderWinScreen};
