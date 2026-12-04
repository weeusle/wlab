import{r as g,A as r,b as d}from"./lit-element-Cn7T8F1W.js";import{r as u}from"./state-DXFthFZC.js";import{W as v}from"./base-widget-BVzhxHUJ.js";import c from"./defaultSettings-CRR4R1fe.js";import"./color-mode-g09DZzIV.js";import"./color-utils-CXJK6gtN.js";import"./api-client-zAEjJxvR.js";import"./asset-loader-BIDpFunI.js";import"./message-bus-KbWaFWkL.js";const x=".launcher{position:fixed;inset:auto auto 20px 20px;z-index:2147483000;display:inline-flex;justify-content:center;align-items:center;gap:8px;box-sizing:border-box;min-width:274px;min-height:52px;padding:0 15px;border:5px solid #ff99e1;border-radius:25px;background:#f111b0;color:#fff;font:500 14px/1.55 Inter,Arial,sans-serif;cursor:pointer}.launcher img{width:14px;height:14px}iframe,.status{position:fixed;inset:0;z-index:2147483001;width:100%;height:100%;border:0}iframe:not([data-ready]){visibility:hidden}.status{display:grid;place-items:center;background:#171717b3;color:#171717;font:16px/1.4 Inter,Arial,sans-serif}.status>div{max-width:min(320px,80vw);background:#fff;border-radius:12px;padding:16px 24px}.status button{font:inherit}@media(max-width:1439px){.launcher{inset:auto auto 15px 15px;min-width:60px;min-height:60px;border-width:4px;border-radius:50%}.launcher span{display:none}}@media(max-width:639px){.launcher{bottom:20px;min-width:70px;min-height:70px;border-width:6px}.launcher img{width:20px;height:20px}}",f=`<!doctype html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' https://static.tildacdn.com https://static.tildacdn.net; style-src 'unsafe-inline' https://static.tildacdn.com https://static.tildacdn.net https://fonts.googleapis.com; img-src data: https://static.tildacdn.com https://static.tildacdn.net https://thb.tildacdn.com; font-src https://static.tildacdn.com https://static.tildacdn.net https://fonts.gstatic.com; form-action 'none'; base-uri 'none'">
<link rel="stylesheet" href="https://static.tildacdn.com/css/tilda-grid-3.0.min.css">
<link rel="stylesheet" href="https://static.tildacdn.com/css/tilda-popup-1.1.min.css">
<link rel="stylesheet" href="https://static.tildacdn.com/ws/project10668993/tilda-blocks-page73475797.min.css?t=1796025003">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&subset=latin,cyrillic">
<style>html,body{margin:0}body{--t-text-font:Inter,Arial,sans-serif}.preview-booking-trigger{display:none}</style>
<script src="https://static.tildacdn.com/js/jquery-1.10.2.min.js"><\/script>
<!-- Tilda checks its parent synchronously for its own editor flag. It runs in an opaque sandbox here. -->
<script>
const hostWindowDescriptor = Object.getOwnPropertyDescriptor(window, 'parent');
Object.defineProperty(window, 'parent', { configurable: true, value: window });
<\/script>
<script src="https://static.tildacdn.com/js/tilda-scripts-3.0.min.js"><\/script>
<script>Object.defineProperty(window, 'parent', hostWindowDescriptor);<\/script>
<script src="https://static.tildacdn.com/ws/project10668993/tilda-blocks-page73475797.min.js?t=1796025003"><\/script>
<script src="https://static.tildacdn.com/js/tilda-lazyload-1.0.min.js"><\/script>
<script src="https://static.tildacdn.com/js/tilda-zero-1.2.min.js"><\/script>
<script src="https://static.tildacdn.com/js/tilda-popup-1.0.min.js"><\/script>
<script src="https://static.tildacdn.com/js/tilda-forms-1.0.min.js"><\/script>
<script src="https://static.tildacdn.com/js/tilda-zero-scale-1.0.min.js"><\/script>
<script src="https://static.tildacdn.com/js/tilda-phone-mask-1.1.min.js"><\/script>
<style>


/*-*-*-*-*-* Стили для виджета *-*-*-*-*-*/
.back-btn:hover{
    cursor: pointer;
}
* {
    box-sizing: border-box;
}
.custom-widget span,
.custom-widget div{
    font-family: "Inter" !important;
}
.custom-widget-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.custom-widget-header-left {
    display: flex;
    align-items: center;
}

.custom-widget-progressbar {
    width: 48px;
    height: 8px;
    border-radius: 24px;
    position: relative;
    background: rgba(255, 88, 196, 0.16);
    margin-right: 16px;
}

.custom-widget-progressbar::after {
    position: absolute;
    height: 100%;
    background: rgba(255, 88, 196, 1);
    left: 0;
    top: 0;
    content: '';
    border-radius: 24px;
}

.custom-widget-progressbar.step-1::after {
    width: 50%;
}

.custom-widget-progressbar.step-2::after {
    width: 100%;
}

.custom-widget-text {
    color: rgba(17, 17, 17, 1);
    font-family: Inter;
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
}

.custom-widget-steps-count {
    width: 113px;
    height: 32px;
    border-radius: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(255, 88, 197, 0.08);
}

.custom-widget-steps-text {
    color: rgba(255, 88, 196, 1);
    font-family: Inter;
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
}

.custom-widget-header {
    margin-bottom: 16px;
}

.custom-widget-step.hidden {
    display: none;
}

/*-*-*-*-*-*-* Шаг 1 *-*-*-*-*-*-*/

.calendar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255, 88, 196, 0.08);
    border-radius: 12px;
    padding: 8px;
    height: 56px;
    width: 100%;
    margin-bottom: 16px;
}

.calendar-header button {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    border-radius: 4px;
    height: 40px;
    width: 40px;
    background-repeat: no-repeat;
    background-position: center;
    background-image: url('https://static.tildacdn.com/tild6138-3563-4731-b335-343866613437/prev.svg');
}
.calendar-header-btn.prev{
  background-color: #FFFFFF;
}
.calendar-header-btn.next{
    transform: rotate(180deg);
    background-color: #FFFFFF;
}
.calendar-header-btn:hover{
  background-color: rgba(255, 88, 196, 0.12);
  transition: 0.3s all;
  cursor: pointer;
}

.calendar-weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    color: rgba(23, 23, 23, 0.4);
    margin-bottom: 8px;
}
.calendar-weekdays-day{
  font-weight: 500;
  min-height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.calendar-weekdays-day:nth-of-type(6),
.calendar-weekdays-day:last-of-type{
  color: rgba(255, 88, 196, 1);
}

.calendar-days {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 8px;
}

.day {
    padding: 12px 0;
    text-align: center;
    border-radius: 12px;
    cursor: pointer;
    color: rgba(23, 23, 23, 1);
    font-size: 16px;
    font-weight: 500;
}

.day:hover {
    background: rgba(255, 88, 196, 0.08);
    color: rgba(255, 88, 196, 1);
    transition: 0.3s all;
}

.day.disabled {
    opacity: 0.32;
    pointer-events: none;
}

.day.selected {
    background: rgba(255, 88, 196, 1);
    color: #FFFFFF;
    position: relative;
    padding-left: 18px;
}
.day.selected::before{
    background-image: url('https://static.tildacdn.com/tild3633-6134-4034-b733-303135383830/check-white.svg');
    content: '';
    position: absolute;
    background-repeat: none;
    background-position: center;
    height: 16px;
    width: 16px;
    left: 18px;
    top: 50%;
    transform: translateY(-50%);
}
.calendar{
  margin-bottom: 16px;
}
.divider{
  display: flex;
  align-items: center;
  justify-content: center;
}
.divider-inner-text{
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: rgba(17, 17, 17, 0.48);
  padding-right: 32px;
  position: relative;
}
.divider-inner-text::after{
    content: '';
    position: absolute;
    background-repeat: none;
    background-position: center;
    height: 24px;
    width: 24px;
    right: 0px;
    top: 50%;
    transform: translateY(-50%);
    background-image: url('https://static.tildacdn.com/tild3538-3433-4639-a539-626630386333/arrow.svg');
}
.divider-line{
  width: 100%;
  background-color: rgba(23, 23, 23, 0.16);
  height: 1px;
}
.divider-inner {
    text-align: center;
    min-width: 150px;
}
.divide-inner-data{
  color: rgba(255, 88, 196, 1);
  font-weight: 400;
  font-size: 16px;
}

.divider-inner.step-date{
  min-width: 240px;
}
.divider-inner.step-date .divider-inner-text::after{
   transform: scaleY(-1) translateY(50%);
}
.divider-inner.step-date #date-selected::after{
  content: "—";
  color: rgba(17, 17, 17, 0.48);
  margin-left: 4px;
}
.divider-inner.step-time #date-selected::after{
  color: rgba(255, 88, 196, 1);
}
.divider-inner.step-date.step-time{
  min-width: 130px;
}
.divider-inner{
  margin-left: 16px;
  margin-right: 16px;
}
.divider-line.pink{
  background: rgba(255, 88, 197, 0.32);
}
.divider{
  min-height: 24px;
}

.times {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
    margin-top: 15px;
}

.times.disabled {
    opacity: 0.32;
    pointer-events: none;
}

.time-btn {
    padding: 10px;
    background: rgba(23, 23, 23, 0.04);
    border-radius: 12px;
    text-align: center;
    cursor: pointer;
    font-size: 16px;
    color: rgba(23, 23, 23, 1);
    font-weight: 500;
}

.time-btn:hover {
    background: rgba(255, 88, 196, 0.08);
    color: rgba(255, 88, 196, 1);
    transition: 0.3s;
}

.time-btn.active {
    background: rgba(255, 88, 196, 1);
    color: #FFFFFF;
    position: relative;
    padding-left: 20px;
}
.time-btn.active::before{
    background-image: url('https://static.tildacdn.com/tild3633-6134-4034-b733-303135383830/check-white.svg');
    content: '';
    position: absolute;
    background-repeat: none;
    background-position: center;
    height: 16px;
    width: 16px;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
}
.time-btn.unavailable {
    pointer-events: none;
    color: rgba(23, 23, 23, 0.32);
    position: relative;
    background-color: transparent;
    padding-left: 20px;
}
.time-btn.unavailable::before{
  background-image: url('https://static.tildacdn.com/tild3337-3561-4837-a139-303261363735/x.svg');
  content: '';
  position: absolute;
  background-repeat: none;
  background-position: center;
  height: 16px;
  width: 16px;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
}

.time-btn.unavailable.disabled{
  opacity: 0.8;
}
.custom-widget-step{
  margin-bottom: 24px;
}
.widget-pink-btn{
  height: 72px;
  width: 100%;
  background: rgba(255, 88, 197, 1);
  border-radius: 16px;
  outline: none;
  border: none;
  color: rgba(255, 255, 255, 1);
  font-size: 18px;
}
.widget-pink-btn span{
  position: relative;
}
.widget-pink-btn span::before{
  content: '';
  position: absolute;
  left: -8px;
  background-image: url('https://static.tildacdn.com/tild3635-6261-4631-b963-646230343531/arrow-narrow-right.svg');
  height: 24px;
  width: 24px;
  top: 50%;
  transform: translate(-100%, -50%);
  background-repeat: no-repeat;
  background-position: center;
}
#book-btn{
  cursor: pointer;
}
#book-btn:disabled{
  opacity: 0.32;
  cursor: auto;
}


/*-*-*-*-*-*-* Шаг 2 *-*-*-*-*-*-*/

.step-2-title{
  font-family: Cygre!important;
  font-weight: 700;
  font-size: 48px;
  line-height: 48px;
  color: rgba(23, 23, 23, 1);
}
.step-2-header{
  margin-bottom: 32px;
}
.book-info{
  color: rgba(255, 88, 197, 1);
}
.form-group-label{
  font-family: Inter;
  font-weight: 400;
  font-size: 16px;
  margin-bottom: 16px;
  color: rgba(23, 23, 23, 0.72);
  display: block;
}
.form-group-input{
  background: rgba(23, 23, 23, 0.08);
  width: 100%;
  outline: none;
  border: none;
  height: 64px;
  border-radius: 16px;
  padding: 20px 24px;
  font-size: 18px;
  color: rgba(23, 23, 23, 1);
  border: 1px solid transparent;
}
.form-group-input.filled{
  background: rgba(255, 88, 197, 0.08);
  border: 1px solid rgba(255, 88, 197, 0.24);
}
.form-group-input::placeholder{
  color: rgba(23, 23, 23, 0.48);
}
.form-group{
  margin-bottom: 32px;
}
.contact-methods{
  background: rgba(23, 23, 23, 0.04);
  width: 100%;
  height: 64px;
  border-radius: 16px;
  padding: 4px;
  gap: 4px;
  display: flex;
  align-items: stretch;
}
.contact-btn{
  width: 33.3%;
  height: 100%;
  border-radius: 12px;
  font-size: 18px;
  color: rgba(23, 23, 23, 0.56);
  border: none;
  outline: none;
  cursor: pointer;
}
.contact-btn span{
  padding-left: 32px;
  position: relative;
}
.contact-btn span::before{
  width: 24px;
  height: 24px;
  background-repeat: no-repeat;
  background-position: center;
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
}
.contact-btn.phone span::before{
  background-image: url('https://static.tildacdn.com/tild6539-3837-4133-a364-396534323137/phone-dis.svg');
}
.contact-btn.tg span::before{
  background-image: url('https://static.tildacdn.com/tild3366-3233-4735-b239-626564323835/tg-dis.svg');
}
.contact-btn.max span::before{
  background-image: url('https://static.tildacdn.com/tild3161-6630-4263-b766-393133323566/max-dis.svg');
}
.contact-btn.active.phone span::before{
  background-image: url('https://static.tildacdn.com/tild6161-3137-4834-b331-396131623565/phone.svg');
}
.contact-btn.active.tg span::before{
  background-image: url('https://static.tildacdn.com/tild6537-6466-4733-b034-663065623137/tg.svg');
}
.contact-btn.active.max span::before{
  background-image: url('https://static.tildacdn.com/tild3930-3166-4237-a362-666430303934/max.svg');
}
.contact-btn.active.phone{
  color: rgba(23, 23, 23, 1);
  background-color: #FFFFFF;
  transition: 0.3s;
}
.contact-btn.active.tg{
  background: linear-gradient(180deg, #2AABEE 0%, #229ED9 100%);
  box-shadow: 0px 4px 8px 0px rgba(42, 171, 238, 0.32);
  color: #FFFFFF;
  transition: 0.3s;
}
.contact-btn.active.max{
  background: linear-gradient(73.55deg, #44CCFF 14.56%, #5533EE 63.57%, #9933DD 88.6%);
  color: #FFFFFF;
  box-shadow: 0px 0px 24px 0px rgba(49, 120, 255, 0.16);
  transition: 0.3s;
}
.step-2-actions{
  display: flex;
  align-items: stretch;
  gap: 16px;
  margin-bottom: 16px;
}
.back-btn{
  height: 72px;
  width: 72px;
  background: rgba(255, 88, 197, 0.08);
  border-radius: 12px;
  outline: none;
  border: none;
  background-repeat: no-repeat;
  background-position: center;
  background-image: url('https://static.tildacdn.com/tild6338-3237-4561-b037-613163356637/arrow-pink.svg');
}
.widget-policy-text{
  font-size: 13px;
  color: rgba(23, 23, 23, 0.64);
  text-align: center;
}
.widget-policy-link{
  color: rgba(23, 23, 23, 1)!important;
  text-decoration: none!important;
  border-bottom: 1px solid;!important
}
/*-*-*-*-*-*-* Шаг 3 *-*-*-*-*-*-*/

.confirmation-icon{
  background: rgba(255, 88, 197, 0.08);
  width: 144px;
  height: 144px;
  border-radius: 50%;
  margin-bottom: 40px;
  background-position: center;
  background-repeat: no-repeat;
  background-image: url('https://static.tildacdn.com/tild6461-3036-4766-b561-643837306336/check-pink.svg');
}

.booking-contact-data,
.booking-contacts-data{
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: rgba(23, 23, 23, 0.64);
}
.booking-contact-data-method,
.booking-contact-phone{
  color: rgba(23, 23, 23, 1);
}

.booking-confirmation{
  margin-bottom: 40px;
}

.gradient-bg{
  background: linear-gradient(171.21deg, #FFFFFF 41.02%, #EA6EBE 190%)!important;
}
.widget-pink-btn:hover{
  cursor: pointer;
}

.booking-confirmation .step-2-header {
    margin-bottom: 15px;
}
.book-info-address{
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: rgba(23, 23, 23, 0.64);
    display: flex;
    align-items: center;
    margin-bottom: 35px;
}
.book-info-address-highlight{
     color: rgba(23, 23, 23, 1);
     margin-left: 5px;
}
.booking-reminder-text{
     font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: rgba(23, 23, 23, 0.64);
    position: absolute;
    bottom: 0;
}


@media screen and (max-width: 640px){
  .step-2-title{
    font-size: 42px;
    line-height: 1;
  }
  .time-btn {
    padding: 5px;
 }
 .times {
    grid-template-columns: repeat(4, 1fr);
 }
}

@media screen and (max-width: 400px){
  .custom-widget-header-left{
    display: block;
  }
  .custom-widget-text{
    font-size: 14px;
  }
  .custom-widget-progressbar{
    margin-bottom: 4px;
  }
  .times{
    grid-template-columns: repeat(3, 1fr);
  }
  .day.selected::before{
    display: none;
  }
  .day {
    padding: 8px 0;
  }
  .day.selected{
    padding-left: 0;
  }
  .calendar-days{
    gap: 4px;
  }
  .times{
    gap: 6px;
  }
  .time-btn.active::before{
    left: 12px;
  }
  .time-btn.active{
    padding-left: 24px;
  }
  .contact-btn{
    font-size: 13px;
  }
  .contact-btn span::before{
    height: 20px;
    width: 20px;
    background-size: contain;
  }
  .step-2-title {
    font-size: 40px;
  }
  .contact-btn span {
    padding-left: 22px;
  }
  .contact-btn span::before{
      left: -5px;
  }
  .widget-pink-btn span{
      padding-left: 10px;
  }
  .widget-pink-btn span::before{
      left: 0;
  }
}
.booking-contact-data-method,
.booking-contacts-data.hidden{
    display: none;
}
.booking-contact-data-method.chosen{
    display: inline;
}

</style>
<style>

    .background-blur-shape .tn-atom{
        backdrop-filter: blur(12px)!important;
        filter: blur(12px)!important;
    }
    .uc-widget-booking{
        display: none!important;
        opacity: 0;
        height: 0;
        overflow: hidden;
        pointer-events: none;
        position: absolute;
        left: -9999px;
    }
    .day.disabled {
      opacity: 0.3;
      pointer-events: none;
    }
    .close-widget-popup.inverse {
        filter: none !important;
    }
    .close-widget-popup.inverse .tn-atom{
        background-color: rgba(245, 245, 245, 1)!important;
    }
    @media screen and (max-width: 450px){
        .t-popup__container-static:has(.uc-book-widget-popup) {
            margin: 0 !important;
        }
    }
    .widget-pink-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #FFFFFF !important;
    }


</style>
</head>
<body>
<!-- Refresh SPB · Tilda Footer · original Zero Block and popup layout -->
<div id="allrecords" class="t-records" data-hook="blocks-collection-content-node" data-tilda-lazy="yes">
<a class="preview-booking-trigger btn-booking-fix" href="#bookingpopup" tabindex="-1" aria-hidden="true"></a>
<div id="rec2142554021" class="r t-rec" style=" " data-animationappear="off" data-record-type="121" data-alias-record-type="396"> <!-- T396 --> <style>#rec2142554021 .t396__artboard{height:840px;}#rec2142554021 .t396__filter{height:840px;}#rec2142554021 .t396__carrier{height:840px;background-position:center center;background-attachment:scroll;background-size:cover;background-repeat:no-repeat;}@media screen and (max-width:1439px){#rec2142554021 .t396__artboard,#rec2142554021 .t396__filter,#rec2142554021 .t396__carrier{height:853px;}#rec2142554021 .t396__filter{}#rec2142554021 .t396__carrier{background-attachment:scroll;}}@media screen and (max-width:639px){#rec2142554021 .t396__artboard,#rec2142554021 .t396__filter,#rec2142554021 .t396__carrier{height:853px;}#rec2142554021 .t396__filter{}#rec2142554021 .t396__carrier{background-attachment:scroll;}}#rec2142554021 .tn-elem[data-elem-id="1775901175050"]{z-index:3;top:1126px;left:calc(50% - 720px + 528px);width:20px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775901175050"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775901175050"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775901175050"]{display:table;left:calc(50% - 320px + 528px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775901175050"]{display:table;left:calc(50% - 180px + 528px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633739"]{z-index:3;top:1123px;left:calc(50% - 720px + 737px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633739"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633739"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633739"]{display:table;left:calc(50% - 320px + 737px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633739"]{display:table;left:calc(50% - 180px + 737px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775913262491000001"]{z-index:3;top:1128px;left:calc(50% - 720px + 857px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775913262491000001"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775913262491000001"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775913262491000001"]{display:table;left:calc(50% - 320px + 857px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775913262491000001"]{display:table;left:calc(50% - 180px + 857px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633716"]{z-index:3;top:1129px;left:calc(50% - 720px + 893px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633716"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633716"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633716"]{display:table;top:1131px;left:calc(50% - 320px + 893px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633716"]{display:table;left:calc(50% - 180px + 893px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633694"]{z-index:3;top:1126px;left:calc(50% - 720px + 839px);width:8px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633694"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633694"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633694"]{display:table;left:calc(50% - 320px + 839px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633694"]{display:table;left:calc(50% - 180px + 839px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633673"]{z-index:3;top:1127px;left:calc(50% - 720px + 805px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633673"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633673"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633673"]{display:table;left:calc(50% - 320px + 805px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633673"]{display:table;left:calc(50% - 180px + 805px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633651"]{z-index:3;top:1126px;left:calc(50% - 720px + 771px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633651"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633651"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633651"]{display:table;left:calc(50% - 320px + 771px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633651"]{display:table;left:calc(50% - 180px + 771px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633630"]{z-index:3;top:1127px;left:calc(50% - 720px + 705px);width:22px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633630"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633630"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633630"]{display:table;left:calc(50% - 320px + 705px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633630"]{display:table;left:calc(50% - 180px + 705px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633609"]{z-index:3;top:1126px;left:calc(50% - 720px + 671px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633609"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633609"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633609"]{display:table;left:calc(50% - 320px + 671px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633609"]{display:table;left:calc(50% - 180px + 671px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633587"]{z-index:3;top:1120px;left:calc(50% - 720px + 626px);width:35px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633587"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633587"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633587"]{display:table;left:calc(50% - 320px + 626px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633587"]{display:table;left:calc(50% - 180px + 626px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633560"]{z-index:3;top:1125px;left:calc(50% - 720px + 592px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633560"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633560"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633560"]{display:table;left:calc(50% - 320px + 592px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633560"]{display:table;left:calc(50% - 180px + 592px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775899633533"]{z-index:3;top:1124px;left:calc(50% - 720px + 558px);width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775899633533"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775899633533"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775899633533"]{display:table;left:calc(50% - 320px + 558px);height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775899633533"]{display:table;left:calc(50% - 180px + 558px);height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775795260885"]{z-index:3;top:96px;left:calc(50% - 720px + 720px);width:720px;height:744px;}#rec2142554021 .tn-elem[data-elem-id="1775795260885"] .tn-atom{border-radius:0px 12px 0px 0px;background-color:#ffffff;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795260885"]{display:table;top:0px;left:calc(50% - 320px + 20px);width:600px;height:853px;border-radius:12px 12px 12px 12px;}#rec2142554021 .tn-elem[data-elem-id="1775795260885"] .tn-atom{background-size:cover;border-radius:12px 12px 12px 12px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795260885"]{display:table;top:0px;left:calc(50% - 50% + 0px);width:100%;height:853px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-elem[data-elem-id="1775795260885"] .tn-atom{background-position:center center;background-size:cover;border-radius:0px 0px 0px 0px;}}#rec2142554021 .tn-elem[data-elem-id="1775810180757"]{z-index:3;top:136px;left:calc(50% - 720px + 760px);width:640px;height:664px;}#rec2142554021 .tn-elem[data-elem-id="1775810180757"] .tn-atom{background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775810180757"]{display:table;top:85px;left:calc(50% - 320px + 44px);width:552px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775810180757"]{display:table;top:77px;left:calc(50% - 160px + 0px);width:320px;height:716px;}}#rec2142554021 .tn-elem[data-elem-id="1754347056695"]{z-index:3;top:96px;left:calc(50% - 720px + 0px);width:720px;height:744px;-webkit-filter:blur(0px);filter:blur(0px);border-radius:12px 0px 0px 0px;}#rec2142554021 .tn-elem[data-elem-id="1754347056695"] .tn-atom{border-radius:12px 0px 0px 0px;background-position:center center;background-size:cover;background-repeat:no-repeat;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1754347056695"]{display:table;top:0px;left:calc(50% - 320px + 20px);width:600px;height:853px;border-radius:12px 12px 12px 12px;}#rec2142554021 .tn-elem[data-elem-id="1754347056695"] .tn-atom{background-size:cover;border-radius:12px 12px 12px 12px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1754347056695"]{display:table;top:0px;left:calc(50% - 50% + 0px);width:100%;height:853px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-elem[data-elem-id="1754347056695"] .tn-atom{background-position:center center;background-size:cover;border-radius:0px 0px 0px 0px;}}#rec2142554021 .tn-group[data-group-id="1775810121321000005"]{z-index:3;position:absolute;top:916px;left:549px;width:342px;height:72px;}#rec2142554021 .tn-group[data-group-id="1775810121321000005"] #molecule-1775810121321000005{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775810121321000005"]{display:block;width:342px;height:72px;}#rec2142554021 .tn-group[data-group-id="1775810121321000005"] #molecule-1775810121321000005{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775810121321000005"]{display:block;width:312px;height:72px;}#rec2142554021 .tn-group[data-group-id="1775810121321000005"] #molecule-1775810121321000005{}}#rec2142554021 .tn-elem[data-elem-id="1775809997341"]{z-index:3;top:0px;left:0px;width:342px;height:72px;}#rec2142554021 .tn-elem[data-elem-id="1775809997341"] .tn-atom{border-radius:16px 16px 16px 16px;background-color:#ff58c5;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775809997341"]{display:table;top:0px;left:0px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775809997341"]{display:table;top:0px;left:0px;width:312px;height:72px;}}#rec2142554021 .tn-group[data-group-id="1775810117733000004"]{z-index:3;position:absolute;top:22px;left:76px;width:188px;height:28px;}#rec2142554021 .tn-group[data-group-id="1775810117733000004"] #molecule-1775810117733000004{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775810117733000004"]{display:block;top:22px;left:76px;width:188px;height:28px;}#rec2142554021 .tn-group[data-group-id="1775810117733000004"] #molecule-1775810117733000004{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775810117733000004"]{display:block;top:22px;left:61px;width:188px;height:28px;}#rec2142554021 .tn-group[data-group-id="1775810117733000004"] #molecule-1775810117733000004{}}#rec2142554021 .tn-elem[data-elem-id="1775810053656"]{color:#ffffff;z-index:3;top:0px;left:32px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775810053656"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:18px;font-family:var(--t-text-font,Arial);line-height:1.55;font-weight:400;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775810053656"]{display:table;top:0px;left:32px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775810053656"] .tn-atom{white-space:nowrap;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775810053656"]{display:table;top:0px;left:32px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775810053656"] .tn-atom{vertical-align:middle;white-space:nowrap;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775810095811"]{z-index:3;top:2px;left:0px;width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775810095811"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775810095811"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775810095811"]{display:table;top:2px;left:0px;height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775810095811"]{display:table;top:2px;left:0px;height:auto;}}#rec2142554021 .tn-group[data-group-id="1775801969974000006"]{z-index:3;position:absolute;top:2px;left:40px;width:640px;height:664px;}#rec2142554021 .tn-group[data-group-id="1775801969974000006"] #molecule-1775801969974000006{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775801969974000006"] #molecule-1775801969974000006{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775801969974000006"]{display:block;width:311px;height:672px;}#rec2142554021 .tn-group[data-group-id="1775801969974000006"] #molecule-1775801969974000006{}}#rec2142554021 .tn-group[data-group-id="1775801941279000004"]{z-index:3;position:absolute;top:592px;left:0px;width:640px;height:72px;}#rec2142554021 .tn-group[data-group-id="1775801941279000004"] #molecule-1775801941279000004{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775801941279000004"] #molecule-1775801941279000004{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775801941279000004"]{display:block;top:559px;left:0px;width:311px;height:113px;}#rec2142554021 .tn-group[data-group-id="1775801941279000004"] #molecule-1775801941279000004{}}#rec2142554021 .tn-group[data-group-id="1775801923481000003"]{z-index:3;position:absolute;top:0px;left:0px;width:640px;height:72px;}#rec2142554021 .tn-group[data-group-id="1775801923481000003"] #molecule-1775801923481000003{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775801923481000003"] #molecule-1775801923481000003{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775801923481000003"]{display:block;top:0px;left:0px;width:311px;height:113px;}#rec2142554021 .tn-group[data-group-id="1775801923481000003"] #molecule-1775801923481000003{}}#rec2142554021 .tn-elem[data-elem-id="1775795662474"]{z-index:3;top:0px;left:0px;width:640px;height:72px;}#rec2142554021 .tn-elem[data-elem-id="1775795662474"] .tn-atom{border-radius:12px 12px 12px 12px;background-position:center center;--t396-borderwidth:1px;--t396-bordercolor:#ff58c5;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795662474"]{display:table;width:552px;height:72px;border-radius:12px 12px 12px 12px;}#rec2142554021 .tn-elem[data-elem-id="1775795662474"] .tn-atom{background-size:cover;border-radius:12px 12px 12px 12px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795662474"]{display:table;top:0px;left:0px;width:311px;height:113px;}}#rec2142554021 .tn-group[data-group-id="1775801903455000002"]{z-index:3;position:absolute;top:8px;left:8px;width:56px;height:56px;}#rec2142554021 .tn-group[data-group-id="1775801903455000002"] #molecule-1775801903455000002{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775801903455000002"] #molecule-1775801903455000002{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775801903455000002"]{display:block;top:8px;left:8px;width:55px;height:97px;}#rec2142554021 .tn-group[data-group-id="1775801903455000002"] #molecule-1775801903455000002{}}#rec2142554021 .tn-elem[data-elem-id="1775801365212"]{z-index:3;top:16px;left:16px;width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775801365212"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775801365212"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775801365212"]{display:table;width:23px;height:auto;border-radius:0px 12px 0px 0px;}#rec2142554021 .tn-elem[data-elem-id="1775801365212"] .tn-atom{background-size:cover;border-radius:0px 12px 0px 0px;}#rec2142554021 .tn-elem[data-elem-id="1775801365212"] .tn-atom__img{border-radius:0px 12px 0px 0px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775801365212"]{display:table;top:36px;left:16px;width:23px;height:auto;}}#rec2142554021 .tn-elem[data-elem-id="1775801852584"]{z-index:3;top:0px;left:0px;width:56px;height:56px;}#rec2142554021 .tn-elem[data-elem-id="1775801852584"] .tn-atom{border-radius:4px 4px 4px 4px;opacity:0.16;background-color:#ffffff;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775801852584"]{display:table;width:55px;height:56px;border-radius:4px 12px 4px 4px;}#rec2142554021 .tn-elem[data-elem-id="1775801852584"] .tn-atom{background-size:cover;border-radius:4px 12px 4px 4px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775801852584"]{display:table;top:0px;left:0px;width:55px;height:97px;border-radius:4px 4px 4px 4px;}#rec2142554021 .tn-elem[data-elem-id="1775801852584"] .tn-atom{background-size:cover;border-radius:4px 4px 4px 4px;}}#rec2142554021 .tn-elem[data-elem-id="1775801346959"]{color:#ffffff;z-index:3;top:17px;left:80px;width:490px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775801346959"] .tn-atom{vertical-align:middle;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.2;font-weight:400;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775801346959"]{display:table;width:443px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775801346959"] .tn-atom{vertical-align:middle;white-space:normal;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775801346959"]{display:table;top:17px;left:79px;width:222px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775801346959"] .tn-atom{vertical-align:middle;white-space:normal;background-size:cover;}}#rec2142554021 .tn-group[data-group-id="1775802466323000007"]{z-index:3;position:absolute;top:257px;left:4px;width:571px;height:243px;}#rec2142554021 .tn-group[data-group-id="1775802466323000007"] #molecule-1775802466323000007{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775802466323000007"]{display:block;width:485px;height:268px;border-radius:0px 12px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775802466323000007"] #molecule-1775802466323000007{overflow:visible;border-radius:0px 12px 0px 0px;}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775802466323000007"]{display:block;top:247px;left:0px;width:286px;height:288px;}#rec2142554021 .tn-group[data-group-id="1775802466323000007"] #molecule-1775802466323000007{}}#rec2142554021 .tn-group[data-group-id="1775795499845000002"]{z-index:3;position:absolute;top:172px;left:0px;width:485px;height:71px;}#rec2142554021 .tn-group[data-group-id="1775795499845000002"] #molecule-1775795499845000002{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795499845000002"]{display:block;top:197px;left:0px;width:485px;height:71px;}#rec2142554021 .tn-group[data-group-id="1775795499845000002"] #molecule-1775795499845000002{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795499845000002"]{display:block;top:201px;left:0px;width:269px;height:87px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775795499845000002"] #molecule-1775795499845000002{overflow:visible;background-position:center center;border-radius:0px 0px 0px 0px;opacity:1;-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);transform:rotate(0deg);}}#rec2142554021 .tn-group[data-group-id="1775795491500000001"]{z-index:3;position:absolute;top:0px;left:32px;width:453px;height:71px;}#rec2142554021 .tn-group[data-group-id="1775795491500000001"] #molecule-1775795491500000001{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795491500000001"]{display:block;top:0px;left:32px;width:453px;height:71px;}#rec2142554021 .tn-group[data-group-id="1775795491500000001"] #molecule-1775795491500000001{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795491500000001"]{display:block;top:1px;left:32px;width:237px;height:86px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775795491500000001"] #molecule-1775795491500000001{overflow:visible;background-position:center center;border-radius:0px 0px 0px 0px;opacity:1;-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);transform:rotate(0deg);}}#rec2142554021 .tn-elem[data-elem-id="1775795311238"]{color:#ffffff;z-index:3;top:29px;left:0px;width:453px;height:42px;}#rec2142554021 .tn-elem[data-elem-id="1775795311238"] .tn-atom{vertical-align:top;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.2;font-weight:400;opacity:0.72;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795311238"]{display:table;top:29px;left:0px;width:453px;height:42px;}#rec2142554021 .tn-elem[data-elem-id="1775795311238"] .tn-atom{white-space:normal;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795311238"]{display:table;top:29px;left:0px;width:237px;height:57px;}#rec2142554021 .tn-elem[data-elem-id="1775795311238"] .tn-atom{white-space:normal;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775795321470000004"]{color:#ffffff;z-index:3;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795321470000004"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.55;font-weight:500;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795321470000004"]{display:table;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795321470000004"] .tn-atom{white-space:nowrap;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795321470000004"]{display:table;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795321470000004"] .tn-atom{white-space:nowrap;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775795390073"]{z-index:3;top:0px;left:0px;width:20px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795390073"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775795390073"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795390073"]{display:table;top:0px;left:0px;width:20px;height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795390073"]{display:table;top:0px;left:0px;height:auto;}}#rec2142554021 .tn-group[data-group-id="1775795531272000008"]{z-index:3;position:absolute;top:86px;left:0px;width:424px;height:54px;}#rec2142554021 .tn-group[data-group-id="1775795531272000008"] #molecule-1775795531272000008{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795531272000008"]{display:block;top:111px;left:0px;width:424px;height:54px;}#rec2142554021 .tn-group[data-group-id="1775795531272000008"] #molecule-1775795531272000008{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795531272000008"]{display:block;top:109px;left:0px;width:268px;height:67px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775795531272000008"] #molecule-1775795531272000008{overflow:visible;background-position:center center;border-radius:0px 0px 0px 0px;opacity:1;-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);transform:rotate(0deg);}}#rec2142554021 .tn-group[data-group-id="1775795531272000009"]{z-index:3;position:absolute;top:0px;left:32px;width:392px;height:54px;}#rec2142554021 .tn-group[data-group-id="1775795531272000009"] #molecule-1775795531272000009{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795531272000009"]{display:block;top:0px;left:32px;width:392px;height:54px;}#rec2142554021 .tn-group[data-group-id="1775795531272000009"] #molecule-1775795531272000009{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795531272000009"]{display:block;top:0px;left:32px;width:236px;height:67px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775795531272000009"] #molecule-1775795531272000009{overflow:visible;background-position:center center;border-radius:0px 0px 0px 0px;opacity:1;-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);transform:rotate(0deg);}}#rec2142554021 .tn-elem[data-elem-id="1775795531272000010"]{color:#ffffff;z-index:3;top:29px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795531272000010"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.55;font-weight:400;opacity:0.72;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795531272000010"]{display:table;top:29px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795531272000010"] .tn-atom{white-space:nowrap;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795531272000010"]{display:table;top:29px;left:0px;width:236px;height:38px;}#rec2142554021 .tn-elem[data-elem-id="1775795531272000010"] .tn-atom{vertical-align:middle;white-space:normal;line-height:1.2;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775795531272000011"]{color:#ffffff;z-index:3;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795531272000011"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.55;font-weight:500;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795531272000011"]{display:table;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795531272000011"] .tn-atom{white-space:nowrap;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795531272000011"]{display:table;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795531272000011"] .tn-atom{white-space:nowrap;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775795531273000012"]{z-index:3;top:0px;left:0px;width:20px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795531273000012"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775795531273000012"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795531273000012"]{display:table;top:0px;left:0px;width:20px;height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795531273000012"]{display:table;top:0px;left:0px;height:auto;}}#rec2142554021 .tn-group[data-group-id="1775795520080000003"]{z-index:3;position:absolute;top:0px;left:0px;width:571px;height:54px;}#rec2142554021 .tn-group[data-group-id="1775795520080000003"] #molecule-1775795520080000003{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795520080000003"]{display:block;top:0px;left:0px;width:448px;height:79px;}#rec2142554021 .tn-group[data-group-id="1775795520080000003"] #molecule-1775795520080000003{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795520080000003"]{display:block;top:0px;left:0px;width:286px;height:87px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775795520080000003"] #molecule-1775795520080000003{overflow:visible;background-position:center center;border-radius:0px 0px 0px 0px;opacity:1;-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);transform:rotate(0deg);}}#rec2142554021 .tn-group[data-group-id="1775795520080000004"]{z-index:3;position:absolute;top:0px;left:32px;width:539px;height:54px;}#rec2142554021 .tn-group[data-group-id="1775795520080000004"] #molecule-1775795520080000004{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795520080000004"]{display:block;top:0px;left:32px;width:416px;height:79px;}#rec2142554021 .tn-group[data-group-id="1775795520080000004"] #molecule-1775795520080000004{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795520080000004"]{display:block;top:1px;left:32px;width:254px;height:86px;border-radius:0px 0px 0px 0px;}#rec2142554021 .tn-group[data-group-id="1775795520080000004"] #molecule-1775795520080000004{overflow:visible;background-position:center center;border-radius:0px 0px 0px 0px;opacity:1;-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);transform:rotate(0deg);}}#rec2142554021 .tn-elem[data-elem-id="1775795520080000005"]{color:#ffffff;z-index:3;top:29px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000005"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.55;font-weight:400;opacity:0.72;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795520080000005"]{display:table;top:29px;left:0px;width:416px;height:50px;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000005"] .tn-atom{vertical-align:middle;white-space:normal;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795520080000005"]{display:table;top:29px;left:0px;width:254px;height:57px;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000005"] .tn-atom{white-space:normal;line-height:1.2;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775795520080000006"]{color:#ffffff;z-index:3;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000006"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:1.55;font-weight:500;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795520080000006"]{display:table;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000006"] .tn-atom{white-space:nowrap;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795520080000006"]{display:table;top:0px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000006"] .tn-atom{white-space:nowrap;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1775795520080000007"]{z-index:3;top:0px;left:0px;width:20px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000007"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775795520080000007"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775795520080000007"]{display:table;top:0px;left:0px;width:20px;height:auto;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775795520080000007"]{display:table;top:0px;left:0px;height:auto;}}#rec2142554021 .tn-group[data-group-id="1775795217097000003"]{z-index:3;position:absolute;top:56px;left:0px;width:599px;height:161px;}#rec2142554021 .tn-group[data-group-id="1775795217097000003"] #molecule-1775795217097000003{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775795217097000003"] #molecule-1775795217097000003{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775795217097000003"]{display:block;top:64px;left:0px;width:289px;height:159px;}#rec2142554021 .tn-group[data-group-id="1775795217097000003"] #molecule-1775795217097000003{}}#rec2142554021 .tn-elem[data-elem-id="1754347056794"]{color:#ffffff;z-index:3;top:129px;left:0px;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1754347056794"] .tn-atom{vertical-align:middle;white-space:nowrap;color:#ffffff;font-size:16px;font-family:var(--t-text-font,Arial);line-height:2;font-weight:300;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1754347056794"]{display:table;width:auto;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1754347056794"] .tn-atom{vertical-align:middle;white-space:nowrap;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1754347056794"]{display:table;top:120px;left:0px;width:263px;height:39px;}#rec2142554021 .tn-elem[data-elem-id="1754347056794"] .tn-atom{vertical-align:middle;white-space:normal;font-size:16px;line-height:1.2;background-size:cover;}}#rec2142554021 .tn-elem[data-elem-id="1754347056700"]{color:#ffffff;z-index:3;top:0px;left:0px;width:599px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1754347056700"] .tn-atom{vertical-align:middle;color:#ffffff;font-size:32px;font-family:'Cygre',Arial,sans-serif;line-height:1.1;font-weight:700;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;--t396-shadow-text-opacity:100%;text-shadow:var(--t396-shadow-text-x,0px) var(--t396-shadow-text-y,0px) var(--t396-shadow-text-blur,0px) rgba(var(--t396-shadow-text-color),var(--t396-shadow-text-opacity,100%));}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1754347056700"]{display:table;width:541px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1754347056700"] .tn-atom{vertical-align:middle;white-space:normal;font-size:30px;background-size:cover;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1754347056700"]{display:table;top:0px;left:0px;width:289px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1754347056700"] .tn-atom{vertical-align:middle;white-space:normal;font-size:24px;background-size:cover;}}#rec2142554021 .tn-group[data-group-id="1775808577321000003"]{z-index:3;position:absolute;top:0px;left:calc(50% - 720px + 684px);width:72px;height:72px;}#rec2142554021 .tn-group[data-group-id="1775808577321000003"] #molecule-1775808577321000003{width:100%;height:100%;position:relative;overflow:visible;border-color:transparent;border-style:solid;box-sizing:border-box;border-radius:0px 0px 0px 0px;transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-group[data-group-id="1775808577321000003"]{display:block;top:24px;left:calc(50% - 320px + 556px);width:40px;height:40px;}#rec2142554021 .tn-group[data-group-id="1775808577321000003"] #molecule-1775808577321000003{}}@media screen and (max-width:639px){#rec2142554021 .tn-group[data-group-id="1775808577321000003"]{display:block;top:24px;left:calc(50% - 180px + 296px);width:40px;height:40px;}#rec2142554021 .tn-group[data-group-id="1775808577321000003"] #molecule-1775808577321000003{}}#rec2142554021 .tn-elem[data-elem-id="1775808452483000002"]{z-index:3;top:0px;left:0px;width:72px;height:72px;}#rec2142554021 .tn-elem[data-elem-id="1775808452483000002"] .tn-atom{border-radius:16px 16px 16px 16px;background-color:#ffffff;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775808452483000002"]{display:table;top:0px;left:0px;width:40px;height:40px;border-radius:12px 12px 12px 12px;}#rec2142554021 .tn-elem[data-elem-id="1775808452483000002"] .tn-atom{background-color:#2a2a2a;background-size:cover;border-radius:12px 12px 12px 12px;opacity:1;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775808452483000002"]{display:table;top:0px;left:0px;width:40px;height:40px;}}#rec2142554021 .tn-elem[data-elem-id="1775808480280"]{z-index:3;top:24px;left:23px;width:24px;height:auto;}#rec2142554021 .tn-elem[data-elem-id="1775808480280"] .tn-atom{border-radius:0px 0px 0px 0px;background-position:center center;border-width:var(--t396-borderwidth,0);border-style:var(--t396-borderstyle,solid);border-color:var(--t396-bordercolor,transparent);transition:background-color var(--t396-speedhover,0s) ease-in-out,color var(--t396-speedhover,0s) ease-in-out,border-color var(--t396-speedhover,0s) ease-in-out,box-shadow var(--t396-shadowshoverspeed,0.2s) ease-in-out;}#rec2142554021 .tn-elem[data-elem-id="1775808480280"] .tn-atom__img{border-radius:0px 0px 0px 0px;object-position:center center;}@media screen and (max-width:1439px){#rec2142554021 .tn-elem[data-elem-id="1775808480280"]{display:table;top:7px;left:8px;height:auto;-webkit-filter:invert(100%);filter:invert(100%);border-radius:0px 0px 0px 0px;}}@media screen and (max-width:639px){#rec2142554021 .tn-elem[data-elem-id="1775808480280"]{display:table;top:7px;left:8px;width:24px;height:auto;}}</style> <div class='t396'> <div class="t396__artboard" data-artboard-recid="2142554021" data-artboard-screens="360,640,1440" data-artboard-height="840" data-artboard-valign="center" data-artboard-upscale="grid" data-artboard-height_vh-res-360="" data-artboard-upscale-res-360="grid" data-artboard-height-res-640="853" data-artboard-upscale-res-640="window"> <div class="t396__carrier" data-artboard-recid="2142554021"></div> <div class="t396__filter" data-artboard-recid="2142554021"></div> <div class='t396__elem tn-elem tn-elem__21425540211775901175050' data-elem-id='1775901175050' data-elem-type='image' data-field-top-value="1126" data-field-left-value="528" data-field-height-value="20" data-field-width-value="20" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="20" data-field-fileheight-value="20" data-field-heightmode-value="hug" data-field-height-res-360-value="20" data-field-height-res-640-value="20"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3633-6134-4034-b733-303135383830/check-white.svg'
src='https://static.tildacdn.com/tild3633-6134-4034-b733-303135383830/check-white.svg'
alt='' imgfield='tn_img_1775901175050'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633739' data-elem-id='1775899633739' data-elem-type='image' data-field-top-value="1123" data-field-left-value="737" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6537-6466-4733-b034-663065623137/tg.svg'
src='https://static.tildacdn.com/tild6537-6466-4733-b034-663065623137/tg.svg'
alt='' imgfield='tn_img_1775899633739'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775913262491000001' data-elem-id='1775913262491000001' data-elem-type='image' data-field-top-value="1128" data-field-left-value="857" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3366-3233-4735-b239-626564323835/tg-dis.svg'
src='https://static.tildacdn.com/tild3366-3233-4735-b239-626564323835/tg-dis.svg'
alt='' imgfield='tn_img_1775913262491000001'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633716' data-elem-id='1775899633716' data-elem-type='image' data-field-top-value="1129" data-field-left-value="893" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="20" data-field-fileheight-value="20" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-top-res-640-value="1131" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3337-3561-4837-a139-303261363735/x.svg'
src='https://static.tildacdn.com/tild3337-3561-4837-a139-303261363735/x.svg'
alt='' imgfield='tn_img_1775899633716'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633694' data-elem-id='1775899633694' data-elem-type='image' data-field-top-value="1126" data-field-left-value="839" data-field-height-value="14" data-field-width-value="8" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="8" data-field-fileheight-value="14" data-field-heightmode-value="hug" data-field-height-res-360-value="14" data-field-height-res-640-value="14"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6138-3563-4731-b335-343866613437/prev.svg'
src='https://static.tildacdn.com/tild6138-3563-4731-b335-343866613437/prev.svg'
alt='' imgfield='tn_img_1775899633694'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633673' data-elem-id='1775899633673' data-elem-type='image' data-field-top-value="1127" data-field-left-value="805" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6161-3137-4834-b331-396131623565/phone.svg'
src='https://static.tildacdn.com/tild6161-3137-4834-b331-396131623565/phone.svg'
alt='' imgfield='tn_img_1775899633673'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633651' data-elem-id='1775899633651' data-elem-type='image' data-field-top-value="1126" data-field-left-value="771" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6539-3837-4133-a364-396534323137/phone-dis.svg'
src='https://static.tildacdn.com/tild6539-3837-4133-a364-396534323137/phone-dis.svg'
alt='' imgfield='tn_img_1775899633651'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633630' data-elem-id='1775899633630' data-elem-type='image' data-field-top-value="1127" data-field-left-value="705" data-field-height-value="22" data-field-width-value="22" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="22" data-field-fileheight-value="22" data-field-heightmode-value="hug" data-field-height-res-360-value="22" data-field-height-res-640-value="22"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3930-3166-4237-a362-666430303934/max.svg'
src='https://static.tildacdn.com/tild3930-3166-4237-a362-666430303934/max.svg'
alt='' imgfield='tn_img_1775899633630'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633609' data-elem-id='1775899633609' data-elem-type='image' data-field-top-value="1126" data-field-left-value="671" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3161-6630-4263-b766-393133323566/max-dis.svg'
src='https://static.tildacdn.com/tild3161-6630-4263-b766-393133323566/max-dis.svg'
alt='' imgfield='tn_img_1775899633609'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633587' data-elem-id='1775899633587' data-elem-type='image' data-field-top-value="1120" data-field-left-value="626" data-field-height-value="25" data-field-width-value="35" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="35" data-field-fileheight-value="25" data-field-heightmode-value="hug" data-field-height-res-360-value="25" data-field-height-res-640-value="25"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6461-3036-4766-b561-643837306336/check-pink.svg'
src='https://static.tildacdn.com/tild6461-3036-4766-b561-643837306336/check-pink.svg'
alt='' imgfield='tn_img_1775899633587'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633560' data-elem-id='1775899633560' data-elem-type='image' data-field-top-value="1125" data-field-left-value="592" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3538-3433-4639-a539-626630386333/arrow.svg'
src='https://static.tildacdn.com/tild3538-3433-4639-a539-626630386333/arrow.svg'
alt='' imgfield='tn_img_1775899633560'
/> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775899633533' data-elem-id='1775899633533' data-elem-type='image' data-field-top-value="1124" data-field-left-value="558" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-height-res-360-value="24" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6338-3237-4561-b037-613163356637/arrow-pink.svg'
src='https://static.tildacdn.com/tild6338-3237-4561-b037-613163356637/arrow-pink.svg'
alt='' imgfield='tn_img_1775899633533'
/> </div> </div> <div class='t396__elem tn-elem booking-calendar-wrap tn-elem__21425540211775795260885' data-elem-id='1775795260885' data-elem-type='shape' data-field-top-value="96" data-field-left-value="720" data-field-height-value="744" data-field-width-value="720" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="0" data-field-left-res-360-value="0" data-field-height-res-360-value="853" data-field-width-res-360-value="100" data-field-axisx-res-360-value="center" data-field-container-res-360-value="window" data-field-heightunits-res-360-value="px" data-field-widthunits-res-360-value="%" data-field-heightmode-res-360-value="fixed" data-field-top-res-640-value="0" data-field-left-res-640-value="20" data-field-height-res-640-value="853" data-field-width-res-640-value="600"> <div class='tn-atom'> </div> </div> <div class='t396__elem tn-elem booking-calendar-widget tn-elem__21425540211775810180757' data-elem-id='1775810180757' data-elem-type='html' data-field-top-value="136" data-field-left-value="760" data-field-height-value="664" data-field-width-value="640" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="77" data-field-left-res-360-value="0" data-field-height-res-360-value="716" data-field-width-res-360-value="320" data-field-axisx-res-360-value="center" data-field-container-res-360-value="window" data-field-widthmode-res-360-value="fixed" data-field-top-res-640-value="85" data-field-left-res-640-value="44" data-field-width-res-640-value="552"> <div class='tn-atom tn-atom__html'> <div class="custom-widget">
<div class="custom-widget-header">
<div class="custom-widget-header-left">
<div class="custom-widget-progressbar step-1"></div>
<span class="custom-widget-text">Выберите дату и время</span>
</div>
<div class="custom-widget-steps-count">
<span class="custom-widget-steps-text">Шаг <span id="step-number"> 1 </span> из 2</span>
</div>
</div>
<!-- Шаг 1 -->
<div class="custom-widget-step booking-step-1">
<div class="custom-widget-date">
<div class="calendar">
<div class="calendar-header">
<button class="calendar-header-btn prev" id="prev"></button>
<div id="monthYear"></div>
<button class="calendar-header-btn next" id="next"></button>
</div>
<div class="calendar-weekdays">
<div class="calendar-weekdays-day">Пн</div>
<div class="calendar-weekdays-day">Вт</div>
<div class="calendar-weekdays-day">Ср</div>
<div class="calendar-weekdays-day">Чт</div>
<div class="calendar-weekdays-day">Пт</div>
<div class="calendar-weekdays-day">Сб</div>
<div class="calendar-weekdays-day">Вс</div>
</div>
<div id="calendar-days" class="calendar-days"></div>
</div>
<div class="divider">
<div class="divider-line"></div>
<div class="divider-inner">
<span class="divide-inner-data" id="date-selected"></span>
<span class="divide-inner-data" id="time-selected"></span>
<span class="divider-inner-text" id="divider-text">Выберите дату</span>
</div>
<div class="divider-line"></div>
</div>
<div id="time-slots" class="times disabled"></div>
</div>
</div>
<!-- Шаг 2 -->
<div class="custom-widget-step booking-step-2 hidden">
<!-- Заголовок -->
<div class="step-2-header">
<span class="step-2-title">
Запись на
<span class="book-info">
<span id="book-date"></span> в <span id="book-time"></span>
</span>
</span>
</div>
<!-- Телефон -->
<div class="form-group">
<label class="form-group-label">Телефон</label>
<input type="tel" id="client-phone" placeholder="+7 ___ ___ __ __" class="form-group-input">
</div>
<!-- Способ связи -->
<div class="form-group">
<label class="form-group-label">Способ связи</label>
<div class="contact-methods">
<button class="contact-btn phone active" data-type="phone">
<span>Телефон</span>
</button>
<button class="contact-btn tg" data-type="telegram">
<span>Telegram</span>
</button>
<button class="contact-btn max" data-type="max">
<span>MAX</span>
</button>
</div>
</div>
<!-- Кнопки -->
<div class="step-2-actions">
<button class="back-btn" id="back-step"></button>
<button class="submit-btn widget-pink-btn" id="submit-booking">
Записаться
</button>
</div>
<!-- Политика -->
<div class="widget-policy-text">
Нажимая на кнопку «Записаться» вы соглашаетесь с
<a href="#" class="widget-policy-link">политикой конфиденциальности</a>
</div>
</div>
<!-- Шаг 3-->
<div class="custom-widget-step booking-step-3 hidden">
<!-- Заголовок -->
<div class="booking-confirmation">
<div class="confirmation-icon"></div>
<div class="step-2-header">
<span class="step-2-title">
Ждём вас
<span class="book-info">
<span id="book-date"></span> в <span id="book-time"></span>
</span>
</span>
</div>
<span class="book-info-address">в клинике по адресу<span class="book-info-address-highlight">Санкт-Петербург, 1-я линия Васильевского острова, 34</span> </span>
<span class="booking-contacts-data hidden">Свяжемся через <span class="booking-contact-method"></span> по номеру — <span class="booking-contact-phone"></span></span>
<span class="booking-contact-data">Свяжемся в течение 10 минут для подтверждения записи <br>
<span class="booking-contact-data-method phone chosen">по номеру +7 (901) 634-97-26</span>
<span class="booking-contact-data-method telegram">в Telegram</span>
<span class="booking-contact-data-method max">в MAX</span>
</span>
</div>
<a class="widget-pink-btn" id="thanks-btn" href="#closepopup">Отлично, спасибо!</a>
<span class="booking-reminder-text">Пожалуйста, приходите за 15 минут до назначенного времени, <br> чтобы зарегистрироваться и подписать необходимые документы</span>
</div>
<button class="widget-pink-btn" id="book-btn" disabled><span>Забронировать время</span></button>
</div> </div> </div> <div class='t396__elem tn-elem widget-description-block tn-elem__21425540211754347056695' data-elem-id='1754347056695' data-elem-type='shape' data-field-top-value="96" data-field-left-value="0" data-field-height-value="744" data-field-width-value="720" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="0" data-field-left-res-360-value="0" data-field-height-res-360-value="853" data-field-width-res-360-value="100" data-field-axisx-res-360-value="center" data-field-container-res-360-value="window" data-field-heightunits-res-360-value="px" data-field-widthunits-res-360-value="%" data-field-widthmode-res-360-value="fixed" data-field-heightmode-res-360-value="fixed" data-field-top-res-640-value="0" data-field-left-res-640-value="20" data-field-height-res-640-value="853" data-field-width-res-640-value="600" data-field-container-res-640-value="grid" data-field-widthmode-res-640-value="fixed" data-field-heightmode-res-640-value="fixed"> <div class='tn-atom t-bgimg' data-original="https://static.tildacdn.com/tild3233-3338-4039-b339-303763386638/gradient.svg"
style="background-image:url('https://static.tildacdn.com/tild3233-3338-4039-b339-303763386638/gradient.svg');"
aria-label=''
role="img"> </div> </div> <div
class="t396__group tn-group show-booking-widget-btn tn-group__21425540211775810121321000005 " data-fields="top,left,container" data-group-id="1775810121321000005" data-group-type-value="physical" data-group-top-value="1012" data-group-left-value="549" data-group-height-value="72" data-group-width-value="342" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="720" data-group-left-res-360-value="24" data-group-height-res-360-value="72" data-group-width-res-360-value="312" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-top-res-640-value="749" data-group-left-res-640-value="149" data-group-height-res-640-value="72" data-group-width-res-640-value="342" data-group-container-res-640-value="grid"> <div
class="tn-molecule"
id="molecule-1775810121321000005"> <div class='t396__elem tn-elem btn-widget-fix tn-elem__21425540211775809997341' data-elem-id='1775809997341' data-elem-type='shape' data-field-top-value="1012" data-field-left-value="549" data-field-height-value="72" data-field-width-value="342" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="720" data-field-left-res-360-value="24" data-field-height-res-360-value="72" data-field-width-res-360-value="312" data-field-container-res-360-value="grid" data-field-widthmode-res-360-value="fixed" data-field-top-res-640-value="749" data-field-left-res-640-value="149"> <div class='tn-atom'> </div> </div> <div
class="t396__group tn-group tn-group__21425540211775810117733000004 " data-fields="top,left,container" data-group-id="1775810117733000004" data-group-type-value="physical" data-group-top-value="1034" data-group-left-value="625" data-group-height-value="28" data-group-width-value="188" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="742" data-group-left-res-360-value="85" data-group-height-res-360-value="28" data-group-width-res-360-value="188" data-group-container-res-360-value="grid" data-group-top-res-640-value="771" data-group-left-res-640-value="225" data-group-height-res-640-value="28" data-group-width-res-640-value="188"> <div
class="tn-molecule"
id="molecule-1775810117733000004"> <div class='t396__elem tn-elem btn-widget-fix tn-elem__21425540211775810053656' data-elem-id='1775810053656' data-elem-type='text' data-field-top-value="1034" data-field-left-value="657" data-field-height-value="28" data-field-width-value="156" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="18" data-field-top-res-360-value="742" data-field-left-res-360-value="117" data-field-height-res-360-value="28" data-field-width-res-360-value="156" data-field-container-res-360-value="grid" data-field-heightunits-res-360-value="px" data-field-widthunits-res-360-value="px" data-field-textfit-res-360-value="autowidth" data-field-top-res-640-value="771" data-field-left-res-640-value="257" data-field-width-res-640-value="156"> <div class='tn-atom'field='tn_text_1775810053656'>Перейти к записи</div> </div> <div class='t396__elem tn-elem btn-widget-fix tn-elem__21425540211775810095811' data-elem-id='1775810095811' data-elem-type='image' data-field-top-value="1036" data-field-left-value="625" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-top-res-360-value="744" data-field-left-res-360-value="85" data-field-height-res-360-value="24" data-field-container-res-360-value="grid" data-field-top-res-640-value="773" data-field-left-res-640-value="225" data-field-height-res-640-value="24"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3635-6261-4631-b963-646230343531/arrow-narrow-right.svg'
src='https://static.tildacdn.com/tild3635-6261-4631-b963-646230343531/arrow-narrow-right.svg'
alt='' imgfield='tn_img_1775810095811'
/> </div> </div> </div> </div> </div> </div> <div
class="t396__group tn-group gradient-content tn-group__21425540211775801969974000006 " data-fields="top,left,container" data-group-id="1775801969974000006" data-group-type-value="physical" data-group-top-value="98" data-group-left-value="40" data-group-padding="0 0 0 0" data-group-height-value="664" data-group-width-value="640" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="24" data-group-left-res-360-value="24" data-group-height-res-360-value="672" data-group-width-res-360-value="311"> <div
class="tn-molecule"
id="molecule-1775801969974000006"> <div
class="t396__group tn-group tn-group__21425540211775801941279000004 " data-fields="top,left,container" data-group-id="1775801941279000004" data-group-type-value="physical" data-group-top-value="690" data-group-left-value="40" data-group-height-value="72" data-group-width-value="640" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="583" data-group-left-res-360-value="24" data-group-height-res-360-value="113" data-group-width-res-360-value="311"> <div
class="tn-molecule"
id="molecule-1775801941279000004"> <div
class="t396__group tn-group tn-group__21425540211775801923481000003 " data-fields="top,left,container" data-group-id="1775801923481000003" data-group-type-value="physical" data-group-top-value="690" data-group-left-value="40" data-group-height-value="72" data-group-width-value="640" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="583" data-group-left-res-360-value="24" data-group-height-res-360-value="113" data-group-width-res-360-value="311"> <div
class="tn-molecule"
id="molecule-1775801923481000003"> <div class='t396__elem tn-elem booking-left-content tn-elem__21425540211775795662474' data-elem-id='1775795662474' data-elem-type='shape' data-field-top-value="690" data-field-left-value="40" data-field-height-value="72" data-field-width-value="640" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="583" data-field-left-res-360-value="24" data-field-height-res-360-value="113" data-field-width-res-360-value="311" data-field-container-res-360-value="grid" data-field-widthmode-res-360-value="fixed" data-field-top-res-640-value="632" data-field-left-res-640-value="44" data-field-height-res-640-value="72" data-field-width-res-640-value="552" data-field-container-res-640-value="grid" data-field-widthmode-res-640-value="fixed"> <div class='tn-atom'> </div> </div> <div
class="t396__group tn-group tn-group__21425540211775801903455000002 " data-fields="top,left,container" data-group-id="1775801903455000002" data-group-type-value="physical" data-group-top-value="698" data-group-left-value="48" data-group-height-value="56" data-group-width-value="56" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="591" data-group-left-res-360-value="32" data-group-height-res-360-value="97" data-group-width-res-360-value="55"> <div
class="tn-molecule"
id="molecule-1775801903455000002"> <div class='t396__elem tn-elem booking-left-content tn-elem__21425540211775801365212' data-elem-id='1775801365212' data-elem-type='image' data-field-top-value="714" data-field-left-value="64" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-widthmode-value="fixed" data-field-heightmode-value="hug" data-field-top-res-360-value="627" data-field-left-res-360-value="48" data-field-height-res-360-value="23" data-field-width-res-360-value="23" data-field-container-res-360-value="grid" data-field-top-res-640-value="656" data-field-left-res-640-value="68" data-field-height-res-640-value="23" data-field-width-res-640-value="23" data-field-container-res-640-value="grid"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6364-6263-4237-b665-323666636338/icon-5.svg'
src='https://static.tildacdn.com/tild6364-6263-4237-b665-323666636338/icon-5.svg'
alt='' imgfield='tn_img_1775801365212'
/> </div> </div> <div class='t396__elem tn-elem booking-left-content tn-elem__21425540211775801852584' data-elem-id='1775801852584' data-elem-type='shape' data-field-top-value="698" data-field-left-value="48" data-field-height-value="56" data-field-width-value="56" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="591" data-field-left-res-360-value="32" data-field-height-res-360-value="97" data-field-width-res-360-value="55" data-field-container-res-360-value="grid" data-field-heightmode-res-360-value="fixed" data-field-top-res-640-value="640" data-field-left-res-640-value="52" data-field-height-res-640-value="56" data-field-width-res-640-value="55" data-field-container-res-640-value="grid"> <div class='tn-atom'> </div> </div> </div> </div> <div class='t396__elem tn-elem booking-left-content tn-elem__21425540211775801346959' data-elem-id='1775801346959' data-elem-type='text' data-field-top-value="707" data-field-left-value="120" data-field-height-value="38" data-field-width-value="490" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autoheight" data-field-fontsize-value="16" data-field-top-res-360-value="600" data-field-left-res-360-value="103" data-field-height-res-360-value="76" data-field-width-res-360-value="222" data-field-container-res-360-value="grid" data-field-heightunits-res-360-value="px" data-field-textfit-res-360-value="autoheight" data-field-top-res-640-value="649" data-field-left-res-640-value="122" data-field-height-res-640-value="38" data-field-width-res-640-value="443" data-field-container-res-640-value="grid" data-field-heightunits-res-640-value="px" data-field-textfit-res-640-value="autoheight"> <div class='tn-atom'field='tn_text_1775801346959'><span style="color: rgba(255, 255, 255, 0.72);">При оплате программы стоимость консультации</span> <span style="font-weight: 500;">включается в программу — вы ничего не теряете.</span></div> </div> </div> </div> </div> </div> <div
class="t396__group tn-group tn-group__21425540211775802466323000007 " data-fields="top,left,container" data-group-id="1775802466323000007" data-group-type-value="physical" data-group-top-value="355" data-group-left-value="44" data-group-padding="0 0 0 0" data-group-flex="none" data-group-height-value="243" data-group-width-value="571" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="271" data-group-left-res-360-value="24" data-group-height-res-360-value="288" data-group-width-res-360-value="286" data-group-container-res-360-value="grid" data-group-top-res-640-value="297" data-group-left-res-640-value="44" data-group-height-res-640-value="268" data-group-width-res-640-value="485" data-group-leftunits-res-640-value="px" data-group-container-res-640-value="grid"> <div
class="tn-molecule"
id="molecule-1775802466323000007"> <div
class="t396__group tn-group booking-left-content tn-group__21425540211775795499845000002 " data-fields="top,left,container" data-group-id="1775795499845000002" data-group-type-value="physical" data-group-top-value="527" data-group-left-value="44" data-group-padding="0 0 0 0" data-group-height-value="71" data-group-width-value="485" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="472" data-group-left-res-360-value="24" data-group-height-res-360-value="87" data-group-width-res-360-value="269" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="494" data-group-left-res-640-value="44" data-group-height-res-640-value="71" data-group-width-res-640-value="485" data-group-container-res-640-value="grid"> <div
class="tn-molecule"
id="molecule-1775795499845000002"> <div
class="t396__group tn-group booking-left-content tn-group__21425540211775795491500000001 " data-fields="top,left,container" data-group-id="1775795491500000001" data-group-type-value="physical" data-group-top-value="527" data-group-left-value="76" data-group-height-value="71" data-group-width-value="453" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="473" data-group-left-res-360-value="56" data-group-height-res-360-value="86" data-group-width-res-360-value="237" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="494" data-group-left-res-640-value="76" data-group-height-res-640-value="71" data-group-width-res-640-value="453"> <div
class="tn-molecule"
id="molecule-1775795491500000001"> <div class='t396__elem tn-elem tn-elem__21425540211775795311238' data-elem-id='1775795311238' data-elem-type='text' data-field-top-value="556" data-field-left-value="76" data-field-height-value="42" data-field-width-value="453" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="fixedsize" data-field-fontsize-value="16" data-field-top-res-360-value="502" data-field-left-res-360-value="56" data-field-height-res-360-value="57" data-field-width-res-360-value="237" data-field-top-res-640-value="523" data-field-left-res-640-value="76" data-field-height-res-640-value="42" data-field-width-res-640-value="453"> <div class='tn-atom'field='tn_text_1775795311238'>Анализ крови на 12 ключевых маркеров здоровья прямо во время консультации</div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775795321470000004' data-elem-id='1775795321470000004' data-elem-type='text' data-field-top-value="527" data-field-left-value="76" data-field-height-value="25" data-field-width-value="145" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="16" data-field-top-res-360-value="473" data-field-left-res-360-value="56" data-field-width-res-360-value="145" data-field-top-res-640-value="494" data-field-left-res-640-value="76" data-field-height-res-640-value="25" data-field-width-res-640-value="145"> <div class='tn-atom'field='tn_text_1775795321470000004'>Базовый check-up</div> </div> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775795390073' data-elem-id='1775795390073' data-elem-type='image' data-field-top-value="527" data-field-left-value="44" data-field-height-value="24" data-field-width-value="20" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="20" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-top-res-360-value="472" data-field-left-res-360-value="24" data-field-height-res-360-value="24" data-field-top-res-640-value="494" data-field-left-res-640-value="44" data-field-height-res-640-value="24" data-field-width-res-640-value="20"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6664-6238-4466-b165-323762633631/icon-4.svg'
src='https://static.tildacdn.com/tild6664-6238-4466-b165-323762633631/icon-4.svg'
alt='' imgfield='tn_img_1775795390073'
/> </div> </div> </div> </div> <div
class="t396__group tn-group booking-left-content tn-group__21425540211775795531272000008 " data-fields="top,left,container" data-group-id="1775795531272000008" data-group-type-value="physical" data-group-top-value="441" data-group-left-value="44" data-group-padding="0 0 0 0" data-group-height-value="54" data-group-width-value="424" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="380" data-group-left-res-360-value="24" data-group-height-res-360-value="67" data-group-width-res-360-value="268" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="408" data-group-left-res-640-value="44" data-group-height-res-640-value="54" data-group-width-res-640-value="424" data-group-container-res-640-value="grid"> <div
class="tn-molecule"
id="molecule-1775795531272000008"> <div
class="t396__group tn-group booking-left-content tn-group__21425540211775795531272000009 " data-fields="top,left,container" data-group-id="1775795531272000009" data-group-type-value="physical" data-group-top-value="441" data-group-left-value="76" data-group-height-value="54" data-group-width-value="392" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="380" data-group-left-res-360-value="56" data-group-height-res-360-value="67" data-group-width-res-360-value="236" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="408" data-group-left-res-640-value="76" data-group-height-res-640-value="54" data-group-width-res-640-value="392"> <div
class="tn-molecule"
id="molecule-1775795531272000009"> <div class='t396__elem tn-elem tn-elem__21425540211775795531272000010' data-elem-id='1775795531272000010' data-elem-type='text' data-field-top-value="470" data-field-left-value="76" data-field-height-value="25" data-field-width-value="392" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="16" data-field-top-res-360-value="409" data-field-left-res-360-value="56" data-field-height-res-360-value="38" data-field-width-res-360-value="236" data-field-textfit-res-360-value="fixedsize" data-field-top-res-640-value="437" data-field-left-res-640-value="76" data-field-height-res-640-value="25" data-field-width-res-640-value="392"> <div class='tn-atom'field='tn_text_1775795531272000010'>Сделаем анализ состава тела на 30+ параметров</div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775795531272000011' data-elem-id='1775795531272000011' data-elem-type='text' data-field-top-value="441" data-field-left-value="76" data-field-height-value="25" data-field-width-value="210" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="16" data-field-top-res-360-value="380" data-field-left-res-360-value="56" data-field-width-res-360-value="210" data-field-top-res-640-value="408" data-field-left-res-640-value="76" data-field-height-res-640-value="25" data-field-width-res-640-value="210"> <div class='tn-atom'field='tn_text_1775795531272000011'>Диагностику состава тела</div> </div> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775795531273000012' data-elem-id='1775795531273000012' data-elem-type='image' data-field-top-value="441" data-field-left-value="44" data-field-height-value="24" data-field-width-value="20" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="20" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-top-res-360-value="380" data-field-left-res-360-value="24" data-field-height-res-360-value="24" data-field-top-res-640-value="408" data-field-left-res-640-value="44" data-field-height-res-640-value="24" data-field-width-res-640-value="20"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3637-6432-4161-b966-646665333434/icon-3.svg'
src='https://static.tildacdn.com/tild3637-6432-4161-b966-646665333434/icon-3.svg'
alt='' imgfield='tn_img_1775795531273000012'
/> </div> </div> </div> </div> <div
class="t396__group tn-group booking-left-content tn-group__21425540211775795520080000003 " data-fields="top,left,container" data-group-id="1775795520080000003" data-group-type-value="physical" data-group-top-value="355" data-group-left-value="44" data-group-padding="0 0 0 0" data-group-height-value="54" data-group-width-value="571" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="271" data-group-left-res-360-value="24" data-group-height-res-360-value="87" data-group-width-res-360-value="286" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="297" data-group-left-res-640-value="44" data-group-height-res-640-value="79" data-group-width-res-640-value="448" data-group-container-res-640-value="grid"> <div
class="tn-molecule"
id="molecule-1775795520080000003"> <div
class="t396__group tn-group booking-left-content tn-group__21425540211775795520080000004 " data-fields="top,left,container" data-group-id="1775795520080000004" data-group-type-value="physical" data-group-top-value="355" data-group-left-value="76" data-group-height-value="54" data-group-width-value="539" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="272" data-group-left-res-360-value="56" data-group-height-res-360-value="86" data-group-width-res-360-value="254" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="297" data-group-left-res-640-value="76" data-group-height-res-640-value="79" data-group-width-res-640-value="416"> <div
class="tn-molecule"
id="molecule-1775795520080000004"> <div class='t396__elem tn-elem tn-elem__21425540211775795520080000005' data-elem-id='1775795520080000005' data-elem-type='text' data-field-top-value="384" data-field-left-value="76" data-field-height-value="25" data-field-width-value="539" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="16" data-field-top-res-360-value="301" data-field-left-res-360-value="56" data-field-height-res-360-value="57" data-field-width-res-360-value="254" data-field-top-res-640-value="326" data-field-left-res-640-value="76" data-field-height-res-640-value="50" data-field-width-res-640-value="416" data-field-textfit-res-640-value="fixedsize"> <div class='tn-atom'field='tn_text_1775795520080000005'>За полтора часа сформируем полную картину состояния организма</div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775795520080000006' data-elem-id='1775795520080000006' data-elem-type='text' data-field-top-value="355" data-field-left-value="76" data-field-height-value="25" data-field-width-value="198" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="16" data-field-top-res-360-value="272" data-field-left-res-360-value="56" data-field-width-res-360-value="198" data-field-top-res-640-value="297" data-field-left-res-640-value="76" data-field-height-res-640-value="25" data-field-width-res-640-value="198"> <div class='tn-atom'field='tn_text_1775795520080000006'>Глубокий сбор анамнеза</div> </div> </div> </div> <div class='t396__elem tn-elem tn-elem__21425540211775795520080000007' data-elem-id='1775795520080000007' data-elem-type='image' data-field-top-value="355" data-field-left-value="44" data-field-height-value="24" data-field-width-value="20" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="20" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-top-res-360-value="271" data-field-left-res-360-value="24" data-field-height-res-360-value="24" data-field-top-res-640-value="297" data-field-left-res-640-value="44" data-field-height-res-640-value="24" data-field-width-res-640-value="20"> <div class='tn-atom'> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild6266-3162-4236-a535-353632363930/icon-2.svg'
src='https://static.tildacdn.com/tild6266-3162-4236-a535-353632363930/icon-2.svg'
alt='' imgfield='tn_img_1775795520080000007'
/> </div> </div> </div> </div> </div> </div> <div
class="t396__group tn-group tn-group__21425540211775795217097000003 " data-fields="top,left,container" data-group-id="1775795217097000003" data-group-type-value="physical" data-group-top-value="154" data-group-left-value="40" data-group-height-value="161" data-group-width-value="599" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="88" data-group-left-res-360-value="24" data-group-height-res-360-value="159" data-group-width-res-360-value="289"> <div
class="tn-molecule"
id="molecule-1775795217097000003"> <div class='t396__elem tn-elem booking-left-content tn-elem__21425540211754347056794' data-elem-id='1754347056794' data-elem-type='text' data-field-top-value="283" data-field-left-value="40" data-field-height-value="32" data-field-width-value="458" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autowidth" data-field-fontsize-value="16" data-field-top-res-360-value="208" data-field-left-res-360-value="24" data-field-height-res-360-value="39" data-field-width-res-360-value="263" data-field-container-res-360-value="grid" data-field-textfit-res-360-value="fixedsize" data-field-fontsize-res-360-value="16" data-field-top-res-640-value="216" data-field-left-res-640-value="44" data-field-height-res-640-value="32" data-field-width-res-640-value="458" data-field-container-res-640-value="grid" data-field-heightunits-res-640-value="px" data-field-widthunits-res-640-value="px" data-field-textfit-res-640-value="autowidth"> <div class='tn-atom'field='tn_text_1754347056794'><span style="color: rgba(255, 255, 255, 0.72);">Запишитесь на приём в клинике, </span><span style="font-weight: 500;">на котором вы получите:</span></div> </div> <div class='t396__elem tn-elem booking-left-content tn-elem__21425540211754347056700' data-elem-id='1754347056700' data-elem-type='text' data-field-top-value="154" data-field-left-value="40" data-field-height-value="105" data-field-width-value="599" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-textfit-value="autoheight" data-field-fontsize-value="32" data-field-top-res-360-value="88" data-field-left-res-360-value="24" data-field-height-res-360-value="104" data-field-width-res-360-value="289" data-field-container-res-360-value="grid" data-field-heightunits-res-360-value="px" data-field-textfit-res-360-value="autoheight" data-field-widthmode-res-360-value="fixed" data-field-fontsize-res-360-value="24" data-field-top-res-640-value="96" data-field-left-res-640-value="44" data-field-height-res-640-value="99" data-field-width-res-640-value="541" data-field-container-res-640-value="grid" data-field-heightunits-res-640-value="px" data-field-textfit-res-640-value="autoheight" data-field-fontsize-res-640-value="30"> <div class='tn-atom'field='tn_text_1754347056700'>Пройдите диагностику и получите дорожную карту восстановления организма</div> </div> </div> </div> </div> </div> <div
class="t396__group tn-group close-widget-popup tn-group__21425540211775808577321000003 " data-fields="top,left,container" data-group-id="1775808577321000003" data-group-type-value="physical" data-group-top-value="0" data-group-left-value="684" data-group-padding="0 0 0 0" data-group-height-value="72" data-group-width-value="72" data-group-topunits-value="px" data-group-leftunits-value="px" data-group-top-res-360-value="24" data-group-left-res-360-value="296" data-group-height-res-360-value="40" data-group-width-res-360-value="40" data-group-topunits-res-360-value="px" data-group-leftunits-res-360-value="px" data-group-container-res-360-value="grid" data-group-top-res-640-value="24" data-group-left-res-640-value="556" data-group-height-res-640-value="40" data-group-width-res-640-value="40"> <div
class="tn-molecule"
id="molecule-1775808577321000003"> <div class='t396__elem tn-elem close-widget-popup tn-elem__21425540211775808452483000002' data-elem-id='1775808452483000002' data-elem-type='shape' data-field-top-value="0" data-field-left-value="684" data-field-height-value="72" data-field-width-value="72" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-widthmode-value="fixed" data-field-heightmode-value="fixed" data-field-top-res-360-value="24" data-field-left-res-360-value="296" data-field-height-res-360-value="40" data-field-width-res-360-value="40" data-field-container-res-360-value="grid" data-field-top-res-640-value="24" data-field-left-res-640-value="556" data-field-height-res-640-value="40" data-field-width-res-640-value="40" data-field-widthmode-res-640-value="fixed" data-field-heightmode-res-640-value="fixed"> <a class='tn-atom'
href="#closepopup"> </a> </div> <div class='t396__elem tn-elem close-widget-popup tn-elem__21425540211775808480280' data-elem-id='1775808480280' data-elem-type='image' data-field-top-value="24" data-field-left-value="707" data-field-height-value="24" data-field-width-value="24" data-field-axisy-value="top" data-field-axisx-value="left" data-field-container-value="grid" data-field-topunits-value="px" data-field-leftunits-value="px" data-field-heightunits-value="px" data-field-widthunits-value="px" data-field-imagefit-value="auto" data-field-filewidth-value="24" data-field-fileheight-value="24" data-field-heightmode-value="hug" data-field-top-res-360-value="31" data-field-left-res-360-value="304" data-field-height-res-360-value="24" data-field-width-res-360-value="24" data-field-container-res-360-value="grid" data-field-top-res-640-value="31" data-field-left-res-640-value="564" data-field-height-res-640-value="24"> <a class='tn-atom'
href="#closepopup"> <img class='tn-atom__img t-img' data-original='https://static.tildacdn.com/tild3239-3561-4663-a362-336466613264/close.svg'
src='https://static.tildacdn.com/tild3239-3561-4663-a362-336466613264/close.svg'
alt='' imgfield='tn_img_1775808480280'
/> </a> </div> </div> </div> </div> </div> <script>t_onFuncLoad('t396_initialScale',function() {t396_initialScale('2142554021');});t_onReady(function() {t_onFuncLoad('t396_init',function() {t396_init('2142554021');});});<\/script> <!-- /T396 --> </div>
<div id="rec2149618131" class="r t-rec" style=" " data-animationappear="off" data-record-type="121" data-alias-record-type="1093"> <!-- t1093 --> <div class="t1093"> <div class="t-popup " data-anim="fadein" data-anim-timeout="0.3" data-tooltip-hook="#bookingpopup" data-popup-rec-ids="rec2142554021"
role="dialog"
aria-modal="true"
tabindex="-1"> <div class="t-popup__container t-width t-valign_middle"> </div> </div> <div class="t-popup__bg"></div></div> <style>#rec2142554021[data-record-type="396"]:not(.t1093__record-in-popup),#rec2142554021[data-parenttplid="396"]:not(.t1093__record-in-popup){display:none;}</style> <style>#rec2149618131 .t1093 .t-popup__bg{background-color:rgba(23,23,23,0.70);-webkit-backdrop-filter:blur(0px);backdrop-filter:blur(0px);}</style> <style>#rec2149618131 .t1093 .t-popup.t-popup-anim-fadein .t-popup__container{transition-timing-function:ease-in-out;}</style> <script>t_onReady(function() {t_onFuncLoad('t1093__init',function() {t1093__init('2149618131');});t_onFuncLoad('t1093__initPopup',function() {t1093__initPopup('2149618131');});});<\/script> </div>
</div>
<!-- WLAB_TILDA_PREVIEW_SCRIPT -->
</body>
</html>
`,m=`
(function () {
  if (window.__refreshBookingWidgetControllerReady) return;
  window.__refreshBookingWidgetControllerReady = true;

  const MONTHS = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
  const MONTHS_SHORT = ["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"];

  let availableSlotsByDate = {};
  let slotsLoaded = false;
  let slotsLoading = null;

  function todayLocal() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function isoDate(year, month, day) {
    return \`\${year}-\${String(month + 1).padStart(2, "0")}-\${String(day).padStart(2, "0")}\`;
  }

  function formatDateLabel(date) {
    const [year, month, day] = String(date).split("-").map(Number);
    return \`\${day} \${MONTHS_SHORT[month - 1]}\`;
  }

  function closestWidget(el) {
    return el?.closest?.(".custom-widget") || null;
  }

  async function loadSlots() {
    if (slotsLoaded) return;
    if (window.__refreshBookingSlotsData) {
      availableSlotsByDate = window.__refreshBookingSlotsData.dates || {};
      slotsLoaded = true;
      return;
    }
    if (slotsLoading) return slotsLoading;
    if (window.__refreshBookingSlotsPromise) {
      slotsLoading = window.__refreshBookingSlotsPromise.then(data => {
        availableSlotsByDate = data.dates || {};
        slotsLoaded = true;
        return data;
      });
      return slotsLoading;
    }
    // Widget Lab editor: deterministic sample availability. The calendar logic below is unchanged.
    const today = todayLocal();
    for (let offset = 1; offset <= 31; offset += 1) {
      const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
      availableSlotsByDate[isoDate(day.getFullYear(), day.getMonth(), day.getDate())] = {
        "Демонстрационные слоты": ["10:00", "11:00", "12:00", "14:00", "16:00", "17:00"]
      };
    }
    slotsLoaded = true;
  }

  function getFlatSlotsForDate(date) {
    const doctors = availableSlotsByDate[date] || {};
    const slots = [];
    Object.keys(doctors).forEach(doctor => {
      (doctors[doctor] || []).forEach(time => {
        const cleanTime = String(time).trim().slice(0, 5);
        if (cleanTime) slots.push({ doctor, time: cleanTime });
      });
    });
    const seen = new Set();
    return slots
      .sort((a, b) => a.time.localeCompare(b.time) || a.doctor.localeCompare(b.doctor, "ru"))
      .filter(slot => {
        const key = \`\${slot.time}|\${slot.doctor}\`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }

  function getWidgetMonth(widget) {
    const now = todayLocal();
    const year = Number(widget.dataset.bookingYear || now.getFullYear());
    const month = Number(widget.dataset.bookingMonth || now.getMonth());
    return { year, month };
  }

  function setWidgetMonth(widget, year, month) {
    widget.dataset.bookingYear = String(year);
    widget.dataset.bookingMonth = String(month);
  }

  function resetChoice(widget) {
    widget.dataset.bookingDate = "";
    widget.dataset.bookingTime = "";
    widget.dataset.bookingDoctor = "";
    widget.querySelector("#time-slots") && (widget.querySelector("#time-slots").innerHTML = "");
    const timeContainer = widget.querySelector("#time-slots");
    if (timeContainer) timeContainer.classList.add("disabled");
    const dateSelectedEl = widget.querySelector("#date-selected");
    const timeSelectedEl = widget.querySelector("#time-selected");
    const dividerTextEl = widget.querySelector("#divider-text");
    const bookBtn = widget.querySelector("#book-btn");
    if (dateSelectedEl) dateSelectedEl.textContent = "";
    if (timeSelectedEl) timeSelectedEl.textContent = "";
    if (dividerTextEl) {
      dividerTextEl.textContent = "Выберите дату";
      dividerTextEl.style.display = "inline";
    }
    if (bookBtn) {
      bookBtn.disabled = true;
      bookBtn.style.display = "";
    }
    widget.querySelectorAll(".divider-line").forEach(line => line.classList.remove("pink"));
  }

  function renderCalendar(widget) {
    const daysContainer = widget.querySelector("#calendar-days");
    const monthYear = widget.querySelector("#monthYear");
    if (!daysContainer || !monthYear) return;

    const { year, month } = getWidgetMonth(widget);
    daysContainer.innerHTML = "";
    monthYear.textContent = \`\${MONTHS[month]} \${year}\`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    let startDay = firstDay.getDay();
    if (startDay === 0) startDay = 7;

    for (let i = 1; i < startDay; i += 1) {
      daysContainer.appendChild(document.createElement("div"));
    }

    const today = todayLocal();
    for (let dayNum = 1; dayNum <= lastDay.getDate(); dayNum += 1) {
      const day = document.createElement("div");
      day.className = "day";
      day.textContent = String(dayNum);
      const fullDate = new Date(year, month, dayNum);
      fullDate.setHours(0, 0, 0, 0);
      const dateStr = isoDate(year, month, dayNum);
      if (fullDate < today || (slotsLoaded && getFlatSlotsForDate(dateStr).length === 0)) {
        day.classList.add("disabled");
      }
      if (widget.dataset.bookingDate === dateStr) {
        day.classList.add("selected");
      }
      daysContainer.appendChild(day);
    }

    const current = todayLocal();
    const prevBtn = widget.querySelector("#prev");
    if (prevBtn) {
      const isCurrentMonth = year === current.getFullYear() && month === current.getMonth();
      prevBtn.style.pointerEvents = isCurrentMonth ? "none" : "auto";
      prevBtn.style.opacity = isCurrentMonth ? ".35" : "1";
    }
  }

  function setSelectedDate(widget, date) {
    widget.dataset.bookingDate = date;
    widget.dataset.bookingTime = "";
    widget.dataset.bookingDoctor = "";
    const dateSelectedEl = widget.querySelector("#date-selected");
    const timeSelectedEl = widget.querySelector("#time-selected");
    const dividerTextEl = widget.querySelector("#divider-text");
    const bookBtn = widget.querySelector("#book-btn");
    if (dateSelectedEl) dateSelectedEl.textContent = formatDateLabel(date);
    if (timeSelectedEl) timeSelectedEl.textContent = "";
    if (dividerTextEl) {
      dividerTextEl.textContent = "Выберите время";
      dividerTextEl.style.display = "inline";
    }
    if (bookBtn) {
      bookBtn.disabled = true;
      bookBtn.style.display = "";
    }
    widget.querySelectorAll(".divider-line").forEach(line => line.classList.remove("pink"));
    const dividerInner = widget.querySelector(".divider-inner");
    if (dividerInner) {
      dividerInner.classList.add("step-date");
      dividerInner.classList.remove("step-time");
    }
  }

  function renderTimeSlots(widget) {
    const container = widget.querySelector("#time-slots");
    if (!container) return;
    container.innerHTML = "";
    container.classList.remove("disabled");

    const slots = getFlatSlotsForDate(widget.dataset.bookingDate);
    if (!slots.length) {
      const empty = document.createElement("div");
      empty.className = "time-empty";
      empty.textContent = "На эту дату свободных слотов нет";
      container.appendChild(empty);
      return;
    }

    slots.forEach(slot => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "time-btn";
      btn.dataset.time = slot.time;
      btn.dataset.doctor = slot.doctor;
      btn.textContent = slot.time;
      container.appendChild(btn);
    });
  }

  function updateDateTimeUI(widget) {
    const date = widget.dataset.bookingDate;
    const time = widget.dataset.bookingTime;
    if (!date || !time) return;
    widget.querySelectorAll("#book-date").forEach(el => { el.textContent = formatDateLabel(date); });
    widget.querySelectorAll("#book-time").forEach(el => { el.textContent = time; });
  }

  function goStep2(widget) {
    if (!widget?.dataset.bookingDate || !widget?.dataset.bookingTime) return;
    widget.querySelector(".booking-step-1")?.classList.add("hidden");
    widget.querySelector(".booking-step-2")?.classList.remove("hidden");
    widget.querySelector(".booking-step-3")?.classList.add("hidden");
    forcePhoneContact(widget);
    const headerText = widget.querySelector(".custom-widget-text");
    const stepNumber = widget.querySelector("#step-number");
    const progressBar = widget.querySelector(".custom-widget-progressbar");
    if (headerText) headerText.textContent = "Как с вами связаться?";
    if (stepNumber) stepNumber.textContent = "2";
    if (progressBar) {
      progressBar.classList.remove("step-1", "step-3");
      progressBar.classList.add("step-2");
    }
    updateDateTimeUI(widget);
    const bookBtn = widget.querySelector("#book-btn");
    if (bookBtn) bookBtn.style.display = "none";
  }

  function goStep1(widget) {
    widget.querySelector(".booking-step-2")?.classList.add("hidden");
    widget.querySelector(".booking-step-3")?.classList.add("hidden");
    widget.querySelector(".booking-step-1")?.classList.remove("hidden");
    const headerText = widget.querySelector(".custom-widget-text");
    const stepNumber = widget.querySelector("#step-number");
    const progressBar = widget.querySelector(".custom-widget-progressbar");
    if (headerText) headerText.textContent = "Выберите дату и время";
    if (stepNumber) stepNumber.textContent = "1";
    if (progressBar) {
      progressBar.classList.remove("step-2", "step-3");
      progressBar.classList.add("step-1");
    }
    const bookBtn = widget.querySelector("#book-btn");
    if (bookBtn) bookBtn.style.display = "";
  }

  function goStep3(widget) {
    widget.querySelector(".booking-step-1")?.classList.add("hidden");
    widget.querySelector(".booking-step-2")?.classList.add("hidden");
    widget.querySelector(".booking-step-3")?.classList.remove("hidden");
    const headerText = widget.querySelector(".custom-widget-text");
    const confirmation = widget.querySelector(".booking-step-3");
    const title = confirmation?.querySelector(".step-2-title");
    if (title) title.textContent = "Тестовая запись";
    const callback = confirmation?.querySelector(".booking-contact-data-method.phone");
    if (callback) callback.textContent = "Заявка не отправлена.";
    const stepNumber = widget.querySelector("#step-number");
    const progressBar = widget.querySelector(".custom-widget-progressbar");
    if (headerText) headerText.textContent = "Демо-запись • заявка не отправлена";
    if (stepNumber) stepNumber.textContent = "3";
    if (progressBar) {
      progressBar.classList.remove("step-1", "step-2");
      progressBar.classList.add("step-3");
    }
  }

  function phoneDigits(value) {
    let digits = String(value || "").replace(/\\D/g, "");
    if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) {
      digits = digits.slice(1);
    }
    return digits.slice(0, 10);
  }

  function initTildaPhoneMask(widget) {
    const input = widget?.querySelector("#client-phone");
    if (!input || input.dataset.crmTildaPhoneMaskReady === "1") return;
    input.dataset.crmTildaPhoneMaskReady = "1";
    input.type = "tel";
    input.inputMode = "tel";
    input.autocomplete = "tel";
    input.placeholder = "+7 (___) ___-__-__";
    input.classList.add("js-tilda-mask");
    input.setAttribute("data-tilda-mask", "+7 (999) 999-99-99");
    if (typeof window.t_customMask__unmask === "function") {
      try { window.t_customMask__unmask(input); } catch (e) {}
    }
    if (typeof window.t_customMask__mask === "function") {
      window.t_customMask__mask(input, input.getAttribute("data-tilda-mask"));
    } else if (typeof window.tildaForm_initMasks === "function") {
      window.tildaForm_initMasks();
    }
  }

  // Widget Lab editor: validate the original phone field without submitting the client's Tilda form.
  function validatePreviewContact(widget) {
    forcePhoneContact(widget);
    initTildaPhoneMask(widget);
    const phoneInput = widget.querySelector("#client-phone");
    if (phoneDigits(phoneInput?.value).length !== 10) {
      phoneInput?.focus();
      phoneInput?.classList.add("error");
      return false;
    }
    phoneInput.classList.remove("error");
    phoneInput.value = "";
    return true;
  }

  function injectCss() {
    if (document.getElementById("crm-booking-widget-css")) return;
    const style = document.createElement("style");
    style.id = "crm-booking-widget-css";
    style.textContent = \`
      .custom-widget #time-slots.times {
        max-height: min(230px, 26vh);
        overflow-y: auto;
        overscroll-behavior: contain;
        align-content: start;
        padding-right: 4px;
        scrollbar-width: thin;
      }
      .custom-widget #time-slots.times::-webkit-scrollbar { width: 6px; }
      .custom-widget #time-slots.times::-webkit-scrollbar-thumb {
        background: rgba(219, 88, 196, .35);
        border-radius: 20px;
      }
      .custom-widget #time-slots .time-btn {
        appearance: none;
        border: 0;
        cursor: pointer;
        min-width: 0;
        white-space: nowrap;
      }
      .custom-widget #book-btn {
        position: sticky;
        bottom: 0;
        z-index: 3;
      }
      .custom-widget .time-empty {
        grid-column: 1 / -1;
        padding: 14px 4px;
        color: rgba(23, 23, 23, .58);
        font-size: 14px;
      }
      .custom-widget #client-phone.error {
        outline: 2px solid #ff58c4 !important;
        outline-offset: 2px !important;
      }
      #rec2142554021 .booking-step-2 .form-group:has(.contact-methods),
      #rec2142554021 .booking-step-2 .contact-methods {
        display: none !important;
      }
      @media (max-width: 640px) {
        #rec2142554021 .booking-left-content,
        #rec2142554021 .show-booking-widget-btn,
        #rec2142554021 .fixed-btn-booking,
        #rec2142554021 .btn-booking-fix,
        #rec2142554021 .btn-widget-fix,
        #rec2142554021 .widget-description-block,
        #rec2142554021 .background-blur-shape {
          display: none !important;
          opacity: 0 !important;
          pointer-events: none !important;
          z-index: -100 !important;
        }
        #rec2142554021 .booking-calendar-wrap {
          display: block !important;
          opacity: 1 !important;
          pointer-events: auto !important;
          z-index: 101 !important;
          top: 0 !important;
          left: 0 !important;
          width: 100% !important;
          height: 100vh !important;
          background: #fff !important;
        }
        #rec2142554021 .booking-calendar-widget {
          display: block !important;
          opacity: 1 !important;
          pointer-events: auto !important;
          z-index: 102 !important;
          top: 76px !important;
          left: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
        }
        #rec2142554021 .booking-calendar-wrap .tn-atom,
        #rec2142554021 .booking-calendar-widget .tn-atom,
        #rec2142554021 .booking-calendar-widget .tn-atom__html,
        #rec2142554021 .booking-calendar-widget .custom-widget {
          display: block !important;
          width: 100% !important;
          min-width: 100% !important;
          max-width: 100% !important;
          background: #fff !important;
          opacity: 1 !important;
        }
        #rec2142554021 .booking-calendar-widget .custom-widget {
          border-radius: 0 !important;
          min-height: calc(100vh - 76px);
          box-shadow: none !important;
          padding: 0 14px 24px !important;
        }
        #rec2142554021 .close-widget-popup {
          z-index: 105 !important;
        }
        #rec2142554021 .close-widget-popup .tn-atom {
          background: #fff !important;
        }
        #rec2142554021 .custom-widget-header {
          display: flex !important;
          align-items: center !important;
          gap: 12px !important;
          margin-bottom: 22px !important;
        }
        #rec2142554021 .custom-widget-header-left {
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
          min-width: 0 !important;
        }
        #rec2142554021 .custom-widget-progressbar {
          flex: 0 0 42px !important;
          margin: 0 !important;
        }
        #rec2142554021 .custom-widget-text {
          font-size: 18px !important;
          line-height: 1.2 !important;
          white-space: nowrap !important;
        }
        #rec2142554021 .custom-widget-steps-count {
          flex: 0 0 auto !important;
          margin-left: auto !important;
          padding: 9px 14px !important;
          font-size: 17px !important;
          line-height: 1 !important;
          white-space: nowrap !important;
        }
        #rec2142554021 .calendar-header {
          margin-bottom: 22px !important;
        }
        #rec2142554021 .calendar-weekdays {
          margin-bottom: 18px !important;
        }
        #rec2142554021 .calendar-days {
          gap: 10px 8px !important;
        }
        #rec2142554021 .day {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          min-height: 46px !important;
          padding: 10px 0 !important;
        }
        #rec2142554021 .day.selected {
          padding-left: 0 !important;
        }
        #rec2142554021 .day.selected::before {
          content: none !important;
          display: none !important;
        }
        #rec2142554021 .divider {
          margin: 22px 0 18px !important;
        }
        #rec2142554021 .divider-inner-text {
          font-size: 20px !important;
          padding-right: 26px !important;
          white-space: nowrap !important;
        }
        #rec2142554021 .custom-widget #time-slots.times {
          max-height: 130px !important;
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          gap: 10px !important;
          margin-bottom: 20px !important;
          overflow-y: auto !important;
        }
        #rec2142554021 .time-btn {
          height: 48px !important;
          padding: 0 10px !important;
          border-radius: 14px !important;
          font-size: 20px !important;
        }
        #rec2142554021 .time-btn.active {
          padding-left: 10px !important;
        }
        #rec2142554021 .time-btn.active::before {
          content: none !important;
          display: none !important;
        }
        #rec2142554021 #book-btn {
          height: 72px !important;
          margin-top: 18px !important;
        }
        #rec2142554021 .booking-step-2 .custom-widget-header {
          margin-bottom: 28px !important;
        }
        #rec2142554021 .booking-step-2 .step-2-title {
          font-size: clamp(44px, 13vw, 58px) !important;
          line-height: .95 !important;
          margin-bottom: 36px !important;
        }
        #rec2142554021 .booking-step-2 .form-group {
          margin-bottom: 36px !important;
        }
        #rec2142554021 .booking-step-2 .form-group:has(.contact-methods),
        #rec2142554021 .booking-step-2 .contact-methods {
          display: none !important;
        }
        #rec2142554021 .booking-step-2 .step-2-actions {
          gap: 16px !important;
          margin-top: 22px !important;
          margin-bottom: 24px !important;
        }
        #rec2142554021 .booking-step-2 .back-btn {
          flex: 0 0 72px !important;
        }
        #rec2142554021 .booking-step-2 #submit-booking {
          flex: 1 1 auto !important;
        }
      }
    \`;
    document.head.appendChild(style);
  }

  function initWidget(widget) {
    if (!widget || widget.dataset.bookingReady === "1") return;
    widget.dataset.bookingReady = "1";
    const now = todayLocal();
    setWidgetMonth(widget, now.getFullYear(), now.getMonth());
    resetChoice(widget);
    initTildaPhoneMask(widget);

    widget.querySelectorAll(".contact-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        widget.querySelectorAll(".contact-btn").forEach(x => x.classList.remove("active"));
        btn.classList.add("active");
      });
    });
    forcePhoneContact(widget);
  }

  function forcePhoneContact(widget) {
    if (!widget) return;
    widget.querySelectorAll(".contact-btn").forEach(btn => btn.classList.remove("active"));
    widget.querySelector(".contact-btn.phone")?.classList.add("active");
    widget.querySelectorAll(".booking-contact-data-method").forEach(el => el.classList.remove("chosen"));
    widget.querySelector(".booking-contact-data-method.phone")?.classList.add("chosen");
    const contactMethods = widget.querySelector(".contact-methods");
    const formGroup = contactMethods?.closest(".form-group");
    if (formGroup) formGroup.style.setProperty("display", "none", "important");
    if (contactMethods) contactMethods.style.setProperty("display", "none", "important");
  }

  function refreshAll() {
    document.querySelectorAll(".custom-widget").forEach(widget => {
      initWidget(widget);
      renderCalendar(widget);
    });
  }

  function forceMobileCalendarOpen() {
    if (!(window.matchMedia && window.matchMedia("(max-width: 640px)").matches)) return;

    document.querySelectorAll(
      "#rec2142554021 .booking-left-content, " +
      "#rec2142554021 .show-booking-widget-btn, " +
      "#rec2142554021 .fixed-btn-booking, " +
      "#rec2142554021 .btn-booking-fix, " +
      "#rec2142554021 .btn-widget-fix, " +
      "#rec2142554021 .widget-description-block, " +
      "#rec2142554021 .background-blur-shape"
    ).forEach(el => {
      el.style.setProperty("display", "none", "important");
      el.style.setProperty("opacity", "0", "important");
      el.style.setProperty("pointer-events", "none", "important");
      el.style.setProperty("z-index", "-100", "important");
    });

    document.querySelectorAll("#rec2142554021 .booking-calendar-wrap").forEach(el => {
      el.style.setProperty("display", "block", "important");
      el.style.setProperty("opacity", "1", "important");
      el.style.setProperty("pointer-events", "auto", "important");
      el.style.setProperty("z-index", "101", "important");
      el.style.setProperty("background", "#fff", "important");
    });

    document.querySelectorAll("#rec2142554021 .booking-calendar-widget").forEach(el => {
      el.style.setProperty("display", "block", "important");
      el.style.setProperty("opacity", "1", "important");
      el.style.setProperty("pointer-events", "auto", "important");
      el.style.setProperty("z-index", "102", "important");
    });

    document.querySelectorAll(
      "#rec2142554021 .booking-calendar-wrap .tn-atom, " +
      "#rec2142554021 .booking-calendar-widget .tn-atom, " +
      "#rec2142554021 .booking-calendar-widget .tn-atom__html, " +
      "#rec2142554021 .booking-calendar-widget .custom-widget"
    ).forEach(el => {
      el.style.setProperty("display", "block", "important");
      el.style.setProperty("width", "100%", "important");
      el.style.setProperty("min-width", "100%", "important");
      el.style.setProperty("max-width", "100%", "important");
      el.style.setProperty("background", "#fff", "important");
      el.style.setProperty("opacity", "1", "important");
    });

    document.querySelectorAll("#rec2142554021 .close-widget-popup").forEach(el => {
      el.classList.add("inverse");
      el.style.setProperty("z-index", "105", "important");
    });
  }

  async function loadSlotsAndRefresh() {
    injectCss();
    forceMobileCalendarOpen();
    refreshAll();
    await loadSlots();
    forceMobileCalendarOpen();
    refreshAll();
    setTimeout(() => {
      forceMobileCalendarOpen();
      refreshAll();
    }, 50);
  }

  function handleClick(event) {
    const openTrigger = event.target.closest?.(".show-booking-widget-btn, .fixed-btn-booking, .btn-booking-fix, .btn-widget-fix");
    if (openTrigger && !slotsLoaded) {
      setTimeout(() => {
        loadSlotsAndRefresh().catch(err => console.error("CRM slots lazy load failed", err));
      }, 0);
    }

    const dayEl = event.target.closest?.(".calendar-days .day");
    if (dayEl) {
      const widget = closestWidget(dayEl);
      if (!widget || dayEl.classList.contains("disabled")) return;
      event.preventDefault();
      event.stopPropagation();
      const { year, month } = getWidgetMonth(widget);
      const day = Number((dayEl.textContent || "").trim());
      if (!day) return;
      widget.querySelectorAll(".calendar-days .day").forEach(d => d.classList.remove("selected"));
      dayEl.classList.add("selected");
      setSelectedDate(widget, isoDate(year, month, day));
      renderTimeSlots(widget);
      setTimeout(() => {
        widget.querySelector("#book-btn")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }, 50);
      return;
    }

    const timeBtn = event.target.closest?.("#time-slots .time-btn");
    if (timeBtn) {
      const widget = closestWidget(timeBtn);
      if (!widget) return;
      event.preventDefault();
      event.stopPropagation();
      widget.querySelectorAll("#time-slots .time-btn").forEach(btn => btn.classList.remove("active"));
      timeBtn.classList.add("active");
      widget.dataset.bookingTime = timeBtn.dataset.time || "";
      widget.dataset.bookingDoctor = timeBtn.dataset.doctor || "";
      const timeSelectedEl = widget.querySelector("#time-selected");
      const dividerTextEl = widget.querySelector("#divider-text");
      if (timeSelectedEl) timeSelectedEl.textContent = widget.dataset.bookingTime;
      if (dividerTextEl) dividerTextEl.style.display = "none";
      widget.querySelectorAll(".divider-line").forEach(line => line.classList.add("pink"));
      widget.querySelector(".divider-inner")?.classList.add("step-time");
      const bookBtn = widget.querySelector("#book-btn");
      if (bookBtn) bookBtn.disabled = false;
      setTimeout(() => goStep2(widget), 120);
      return;
    }

    const nextBtn = event.target.closest?.("#next");
    const prevBtn = event.target.closest?.("#prev");
    if (nextBtn || prevBtn) {
      const widget = closestWidget(nextBtn || prevBtn);
      if (!widget) return;
      event.preventDefault();
      event.stopPropagation();
      const ctx = getWidgetMonth(widget);
      const d = new Date(ctx.year, ctx.month + (nextBtn ? 1 : -1), 1);
      const now = todayLocal();
      if (d < new Date(now.getFullYear(), now.getMonth(), 1)) return;
      setWidgetMonth(widget, d.getFullYear(), d.getMonth());
      resetChoice(widget);
      renderCalendar(widget);
      return;
    }

    const bookBtn = event.target.closest?.("#book-btn");
    if (bookBtn) {
      const widget = closestWidget(bookBtn);
      if (widget?.dataset.bookingTime) {
        event.preventDefault();
        event.stopPropagation();
        goStep2(widget);
      }
      return;
    }

    const backBtn = event.target.closest?.("#back-step");
    if (backBtn) {
      const widget = closestWidget(backBtn);
      if (widget) {
        event.preventDefault();
        event.stopPropagation();
        goStep1(widget);
      }
      return;
    }

    const submitBtn = event.target.closest?.("#submit-booking");
    if (submitBtn) {
      const widget = closestWidget(submitBtn);
      if (widget?.dataset.bookingTime) {
        if (validatePreviewContact(widget)) {
          setTimeout(() => goStep3(widget), 250);
        }
      }
    }
  }

  function start() {
    injectCss();
    forceMobileCalendarOpen();
    refreshAll();
    if (window.matchMedia && window.matchMedia("(max-width: 640px)").matches) {
      setTimeout(() => {
        loadSlotsAndRefresh().catch(err => console.error("CRM slots mobile load failed", err));
      }, 0);
    }
    setTimeout(() => { forceMobileCalendarOpen(); refreshAll(); }, 500);
    setTimeout(() => { forceMobileCalendarOpen(); refreshAll(); }, 1500);
    setTimeout(() => { forceMobileCalendarOpen(); refreshAll(); }, 3000);
  }

  document.addEventListener("click", handleClick, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

})();
`,b=`
$(document).ready(function () {

  function openWidget() {

    // hide elements
    $('.show-booking-widget-btn, .background-blur-shape, .widget-description-block')
      .each(function () {
        this.style.setProperty('display', 'none', 'important');
        this.style.setProperty('z-index', '-100', 'important');
      });

    // calendar above everything
    $('.booking-calendar-wrap, .booking-calendar-widget').css('z-index', '101');

    // CLOSE BUTTON MUST BE ABOVE CALENDAR
    $('.close-widget-popup')
      .addClass('inverse')
      .css('z-index', '105');
  }

  function closeWidget() {

    // restore elements
    $('.show-booking-widget-btn, .background-blur-shape, .widget-description-block')
      .each(function () {
        this.style.removeProperty('display');
        this.style.removeProperty('z-index');
      });

    // reset calendar
    $('.booking-calendar-wrap, .booking-calendar-widget').css('z-index', '');

    // reset close button completely
    $('.close-widget-popup')
      .removeClass('inverse')
      .css('z-index', '');
  }

  $('.show-booking-widget-btn').on('click', function (e) {
    e.preventDefault();
    openWidget();
  });

  $('.close-widget-popup').on('click', function (e) {
    e.preventDefault();
    closeWidget();
  });

});
`,w=`// Runs inside the isolated Tilda preview document.
(() => {
  const popup = document.querySelector('[data-tooltip-hook="#bookingpopup"]');
  const notify = (state) => window.parent.postMessage({ type: 'wlab:onlineBooking', state }, '*');
  let opened = false;

  new MutationObserver(() => {
    const visible = popup.classList.contains('t-popup_show');
    if (visible && !opened) {
      opened = true;
      notify('ready');
    } else if (!visible && opened) {
      notify('closed');
    }
  }).observe(popup, { attributes: true, attributeFilter: ['class'] });

  const editableText = Object.entries({
    title: '[field="tn_text_1754347056700"]',
    subtitle: '[field="tn_text_1754347056794"]',
    buttonText: '#submit-booking',
    address: '.book-info-address-highlight',
  }).map(([field, selector]) => {
    const element = document.querySelector(selector);
    return { field, element, original: [...element.childNodes].map((node) => node.cloneNode(true)) };
  });

  window.addEventListener('message', (event) => {
    if (event.source !== window.parent || event.data?.type !== 'wlab:onlineBooking:texts') return;
    for (const { field, element, original } of editableText) {
      const text = event.data.texts[field];
      if (typeof text === 'string') element.textContent = text;
      else element.replaceChildren(...original.map((node) => node.cloneNode(true)));
    }
  });

  // Starting in the editor opens the very same Tilda hook as the floating calendar button.
  t_onReady(() => {
    t_onFuncLoad('t1093__initPopup', () => {
      requestAnimationFrame(() => document.querySelector('.preview-booking-trigger').click());
    });
  });
})();
`;var y=Object.defineProperty,h=(n,e,i,a)=>{for(var t=void 0,o=n.length-1,p;o>=0;o--)(p=n[o])&&(t=p(e,i,t)||t);return t&&y(e,i,t),t};const k="https://static.tildacdn.com/tild3665-3034-4763-b065-343237363834/calendar.svg",_=f.replace("<!-- WLAB_TILDA_PREVIEW_SCRIPT -->",()=>`<script>${m}<\/script><script>${b}<\/script><script>${w}<\/script>`);class s extends v{constructor(){super(...arguments),this.frameReady=!1,this.frameFailed=!1,this.onFrameMessage=e=>{e.source!==this.frame?.contentWindow||e.data?.type!=="wlab:onlineBooking"||(e.data.state==="ready"?(clearTimeout(this.loadingTimer),this.frameReady=!0,this.frameFailed=!1,this.applyTexts()):e.data.state==="closed"&&this.close())}}static{this.styles=[g(x)]}get frame(){return this.renderRoot.querySelector("iframe")}get launcherText(){return this.config?.texts?.launcherText??c.texts.launcherText}shouldLockBodyScroll(){return!0}connectedCallback(){super.connectedCallback(),window.addEventListener("message",this.onFrameMessage)}disconnectedCallback(){clearTimeout(this.loadingTimer),window.removeEventListener("message",this.onFrameMessage),super.disconnectedCallback()}async open(){this.isOpen||(await super.open(),!(!this.isOpen||this.config?.uid||this.loadingTimer)&&(this.loadingTimer=setTimeout(()=>{this.frameReady||(this.frameFailed=!0)},15e3)))}close(){this.isOpen&&(clearTimeout(this.loadingTimer),this.loadingTimer=void 0,this.frameReady=!1,this.frameFailed=!1,super.close(),this.renderRoot.querySelector(".launcher")?.focus())}updated(e){super.updated(e),e.has("config")&&this.frameReady&&this.applyTexts()}applyTexts(){const e=this.config?.texts??{},i=Object.fromEntries(Object.entries(c.texts).filter(([a,t])=>typeof e[a]=="string"&&e[a]!==t).map(([a])=>[a,e[a]]));this.frame?.contentWindow?.postMessage({type:"wlab:onlineBooking:texts",texts:i},"*")}render(){const e=!!this.config?.uid;return d`
      <button class="launcher" type="button" aria-label=${this.launcherText} aria-haspopup="dialog"
        @click=${()=>this.open()}><img src=${k} alt=""><span>${this.launcherText}</span></button>
      ${this.isOpen?d`
        ${e?r:d`<iframe title="Онлайн-запись" sandbox="allow-scripts" .srcdoc=${_}
          ?data-ready=${this.frameReady}></iframe>`}
        ${this.frameReady?r:d`<div class="status" role="dialog" aria-label="Онлайн-запись">
          <div>
            <p role="status">${e?"Онлайн-запись недоступна. Свяжитесь с клиникой, чтобы записаться.":this.frameFailed?"Не удалось загрузить попап Tilda. Закройте окно и откройте его снова.":"Загружаем форму записи…"}</p>
            <button type="button" @click=${()=>this.close()}>Закрыть</button>
          </div>
        </div>`}`:r}`}}h([u()],s.prototype,"frameReady");h([u()],s.prototype,"frameFailed");const l="wl-online-booking-skin1";customElements.get(l)||customElements.define(l,s);const D={tagName:l};export{s as OnlineBookingSkin1,D as skinRegistration};
