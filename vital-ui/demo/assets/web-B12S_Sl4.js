import{e as s,f as et,g as S,h as at,j as O,i as nt,k as W,o as y,c as p,p as P,a as it,s as lt,w as q,l as ot}from"./popup-BUfNaepC.js";import{s as G}from"./default-text-DzXHc4k3.js";import{d as $,n as rt,s as ut,a as dt,b as st}from"./slider-DVwETzOc.js";import{p as b,g as ct}from"./modal-attribute-Dq5xoPP_.js";import{e as r}from"./checkbox-D-vYerKX.js";import"./field-CnKf_Joj.js";import{r as bt,t as pt,s as gt}from"./split-button-CLsspYuD.js";import"./switch-DFVVH3zc.js";import"./textarea-BgmQyUY_.js";import"./pointer-CiBJMgOh.js";import"./hold-BJFPLBxK.js";import"./inline-style-BzaVAsu6.js";import"./preload-helper-mx-T7EKx.js";import"./switch-DC9VxQhz.js";import"./checkbox-DTh4un_c.js";import"./field-CkqLRVl0.js";var Z="ui-calendar, ui-date-picker";function ft(t,e){const n=[e];s(t,"heading",{tag:"ui-calendar-heading",owners:n,display:"block",render(a){a.hasAttribute("role")||a.setAttribute("role","heading"),a.hasAttribute("aria-level")||a.setAttribute("aria-level","2"),m(a)}}),s(t,"previous",{tag:"ui-calendar-previous",owners:n,display:"contents",target:D("‹")}),s(t,"next",{tag:"ui-calendar-next",owners:n,display:"contents",target:D("›")});for(const[a,i]of _)s(t,i,{tag:a,owners:n,display:"contents",target:yt,render:m});s(t,"grid",{tag:"ui-calendar-grid",owners:n,display:"table",context:a=>({id:String(h(a))}),render(a){a.firstElementChild||a.append(r("ui-calendar-weekdays"),r("ui-calendar-weeks"))},changed(a){for(const i of a.querySelectorAll("ui-calendar-weekdays, ui-calendar-weeks"))m(i)}}),s(t,"weekdays",{tag:"ui-calendar-weekdays",owners:n,display:"table-header-group",target:kt,context:a=>({id:String(h(a))}),render(a){a.setAttribute("role","rowgroup"),m(a)}}),s(t,"weekday",{tag:"ui-calendar-weekday",owners:n,display:"table-cell",context:a=>({id:`${h(a)}-${a.getAttribute("index")}`})}),ht(),s(t,"week",{tag:"ui-calendar-week",owners:n,display:"table-row"}),s(t,"day",{tag:"ui-calendar-day",owners:n,display:"table-cell",context:a=>({offset:h(a)})})}function ht(){et("ui-calendar-weeks")&&(S("ui-calendar-weeks","table-row-group"),S("ui-calendar-weekdays > :not(template)","table-row"),S("ui-calendar-week > [role=gridcell]","table-cell"),customElements.define("ui-calendar-weeks",class extends HTMLElement{connectedCallback(){at(this)||(this.setAttribute("role","rowgroup"),m(this))}}))}var U=new WeakMap,V=new WeakMap,w=new WeakMap,k=new WeakMap;function mt(t,e){U.set(e,t);const n=r("div");n.append(r("ui-calendar-previous"),r("ui-calendar-heading"),r("ui-calendar-next")),t.append(n)}function vt(t,e){const n=()=>Q(t);return n(),e.subscribe(n)}var D=t=>y(e=>e.textContent=t);function kt(t){const e=t.querySelector(":scope > :not(template)");if(e)return e;const n=r("div");return t.append(n),n}var _=[["ui-calendar-month-select","month-select"],["ui-calendar-year-select","year-select"]];function yt(t){const e=t.querySelector(":scope > select");if(e)return e;const n=r("select");return n.append(...t.childNodes),t.append(n),n}var h=t=>{var n;const e=W("number",((n=t.closest("ui-calendar-grid"))==null?void 0:n.getAttribute("offset"))??null);return typeof e=="number"?e:0},I=new WeakSet;function z(t,e){var a;if(!I.has(t)){if(t.firstElementChild||(a=t.textContent)!=null&&a.trim())return;I.add(t)}const n=e();t.textContent!==n&&(t.textContent=n)}function J(t,e,n){var l;const a=(l=t.querySelector(":scope > template"))==null?void 0:l.content.firstElementChild,i=(a==null?void 0:a.localName)===e?a.cloneNode(!0):r(e);for(const[u,o]of Object.entries(n))i.setAttribute(u,o);return i}function N(t,e,n){(n?n.nextElementSibling:t.firstElementChild)!==e&&(n?n.after(e):t.prepend(e))}var A=new WeakSet;function m(t){const e=O(t,Z);if(!e)return;let n=V.get(e);n||V.set(e,n=new Set),n.add(t),!A.has(e)&&(A.add(e),queueMicrotask(()=>{A.delete(e),Q(e)}))}function Q(t){const e=nt(t);if(!e)return;xt(t);const n=V.get(t);if(n)for(const a of n){if(!a.isConnected||O(a,Z)!==t){n.delete(a);continue}if(a.localName==="ui-calendar-heading"){z(a,()=>b(e.part("heading")).label);continue}const i=_.find(([o])=>o===a.localName);if(i){wt(a,e,i[1]);continue}const l=h(a),u=b(e.part("grid",{offset:l,id:String(l)}));a.localName==="ui-calendar-weeks"?At(a,e,l,u):St(a,t,e,l,u)}}var B=new WeakSet,L=new WeakMap;function wt(t,e,n){const a=t.querySelector(":scope > select"),i=b(e.part(n));if(!(!a||L.get(a)===i)){if(L.set(a,i),!B.has(a)){if(a.options.length)return;B.add(a)}a.replaceChildren(...i.options.map(l=>r("option",{value:String(l.value),disabled:l.disabled},l.label))),a.value=String(i.value)}}function xt(t){const e=U.get(t);if(!e)return;const n=W("number",t.getAttribute("months")),a=Number.isFinite(n)?Math.max(1,Math.floor(n)):1,i=e.querySelectorAll(":scope > ui-calendar-grid");for(let l=i.length;l<a;l++)e.append(r("ui-calendar-grid",{offset:String(l)}));for(let l=a;l<i.length;l++)i[l].remove()}var T=new WeakMap;function St(t,e,n,a,i){const l=t.querySelector(":scope > :not(template)"),u=e.getAttribute("weekday-format");if(!(!l||w.get(t)===i&&T.get(t)===u)){w.set(t,i),T.set(t,u),l.firstElementChild||l.append(...i.weekdays.map((o,d)=>J(t,"ui-calendar-weekday",{index:String(d)})));for(const o of l.querySelectorAll(":scope > ui-calendar-weekday")){const d=Number(o.getAttribute("index"));z(o,()=>b(n.part("weekday",{index:d,id:`${a}-${d}`})).label)}}}function At(t,e,n,a){if(w.get(t)===a)return;w.set(t,a);const i=new Map,l=new Map;for(const o of t.children){const d=k.get(o);if(d!==void 0){i.set(d,o);for(const c of o.children){const f=k.get(c);f!==void 0&&l.set(f,c)}}}let u=t.querySelector(":scope > template");for(const o of a.weeks){const d=o[0].date,c=i.get(d)??r("ui-calendar-week");i.delete(d),k.set(c,d),N(t,c,u),u=c;let f=null;for(const g of o){const x=g.hidden?`hidden ${g.date}`:g.date,v=l.get(x)??Mt(t,g);l.delete(x),k.set(v,x),N(c,v,f),f=v,g.hidden||z(v,()=>Ct(e,g.date,n))}}for(const o of l.values())o.remove();for(const o of i.values())o.remove()}function Mt(t,e){return e.hidden?r("span",{role:"gridcell"}):J(t,"ui-calendar-day",{value:e.date})}var Ct=(t,e,n)=>b(t.part("day",{value:e,offset:n})).label,j="ui-date-picker";function Et(){p($,{root:{tag:j,defaults:{showOutsideDays:!0,closeOnSelect:!0,dismissible:!0},display:"block",formAssociated:!0,kinds:P,properties:["unavailable"],options:t=>{var e;return{container:void 0,...((e=t.closest("ui-field"))==null?void 0:e.hasAttribute("disabled"))&&{disabled:!0}}},state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e)},month:{get:t=>t.getMonth(),set:(t,e)=>t.setMonth(e)},...it},api:["getValue","setValue","clear","getMonth","setMonth","previous","next","focus","isOpen","setOpen","open","close","toggle"],portal:lt("ui-date-picker-viewport"),render(t,e){F.has(t)||(F.add(t),t.firstElementChild||Vt(t));const n=[vt(t,e),G(t,e,"ui-date-picker-hint",()=>b(e.part("hint",{})).placeholder)];if(X.has(t)){const a=()=>Ot(t,e);a(),n.push(e.subscribe(a))}return()=>n.forEach(a=>a==null?void 0:a())}},input:{tag:"ui-date-picker-input",display:"contents",target:Wt,context:t=>({id:W("boolean",t.getAttribute("end"))?"end":"start"}),rebind:["end"]},trigger:{tag:"ui-date-picker-trigger",display:"contents",target:y(t=>t.innerHTML=qt)},content:{tag:"ui-date-picker-content",display:"block",kinds:P,render(t){const e=O(t,j);e&&!t.firstElementChild&&mt(t,e)}},hint:"ui-date-picker-hint",clear:{tag:"ui-date-picker-clear",display:"contents",target:y()},preset:{tag:"ui-date-picker-preset",display:"contents",target:y(),context:t=>({id:t.getAttribute("value")??""})}}),ft($,"ui-calendar")}var qt='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1.5" /><path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" /></svg>',F=new WeakSet,X=new WeakSet,H=new WeakMap;function Vt(t){X.add(t),t.append(r("ui-date-picker-input"),r("ui-date-picker-trigger"),r("ui-date-picker-content"))}function Ot(t,e){var i;const{mode:n}=e.get();if(H.get(t)===n)return;H.set(t,n);const a=t.querySelector(":scope > ui-date-picker-input[end]");if(n!=="range")return a==null?void 0:a.remove();a||(i=t.querySelector(":scope > ui-date-picker-input"))==null||i.after(r("ui-date-picker-input",{end:!0}))}function Wt(t){const e=t.querySelector("input");if(e)return e;const n=r("input");return t.append(n),n}Et();var zt="ui-number-input",M=new WeakMap;function K(t){const e=t.querySelector("button");return e?(M.has(e)||M.set(e,e.hasAttribute("disabled")),M.get(e)?{disabled:!0}:{}):{}}function Pt(){p(rt,{root:{tag:zt,display:"block",formAssociated:!0,kinds:{controlId:null},options:t=>{var e;return{...((e=t.closest("ui-field"))==null?void 0:e.hasAttribute("disabled"))&&{disabled:!0}}},state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e)}},api:["getValue","setValue","increment","decrement","focus"],portal:{slots:["scrub-area-cursor"],container:()=>document.body}},group:{tag:"ui-number-input-group",display:"block"},control:{tag:"ui-number-input-control",display:"contents",target:t=>t.querySelector("input")},increment:{tag:"ui-number-input-increment",display:"contents",target:t=>t.querySelector("button"),context:K},decrement:{tag:"ui-number-input-decrement",display:"contents",target:t=>t.querySelector("button"),context:K},"scrub-area":"ui-number-input-scrub-area","scrub-area-cursor":{tag:"ui-number-input-scrub-area-cursor",display:"block"}})}Pt();var $t="ui-radio-group";function Dt(){p(bt,{root:{tag:$t,defaults:{loop:!0},self:"group",display:"block",formAssociated:!0,state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e)}},api:["getValue","setValue","focus"]},radio:{tag:"ui-radio",slot:"root",formAssociated:!0},indicator:"ui-radio-indicator"})}Dt();function It(){p(ut,{root:{tag:"ui-segmented-control",defaults:{loop:!0},display:"block",formAssociated:!0,state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e)}},api:["getValue","setValue","focus"]},item:{tag:"ui-segmented-control-item",formAssociated:!0},indicator:"ui-segmented-control-indicator"})}It();function Nt(){p(dt,{root:{tag:"ui-separator",display:"block"}})}Nt();function Bt(t,e,n){const a=i=>{for(const l of n){const u=t.getAttribute(l);u!==null&&((!i||!e.hasAttribute(l))&&e.setAttribute(l,u),t.removeAttribute(l))}};a(!0),new MutationObserver(()=>a(!1)).observe(t,{attributeFilter:[...n]})}var Y="ui-slider";function C(t){const e=t.closest("ui-slider-thumb");if(!e)return{};const n=e.getAttribute("index"),a=e.closest(Y),i=a?Array.from(a.querySelectorAll("ui-slider-thumb")):[e],l=n===null?Math.max(0,i.indexOf(e)):Number(n);return{index:l,id:String(l)}}var Lt=["aria-label","aria-labelledby","aria-describedby"];function Tt(){p(st,{root:{tag:Y,display:"block",formAssociated:!0,kinds:{thumbInputId:null},state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e)}},api:["getValue","setValue","focus"],render(t,e){return G(t,e,"ui-slider-value",n=>n.closest("ui-slider-thumb")?String(ct(e.part("thumb-input",C(n)))["aria-valuetext"]):b(e.part("value",{})).text)}},control:{tag:"ui-slider-control",display:"block"},track:{tag:"ui-slider-track",display:"block"},indicator:{tag:"ui-slider-indicator",display:"block"},thumb:{tag:"ui-slider-thumb",display:"block",context:C,render(t){if(t.querySelector(":scope > ui-slider-thumb-input"))return;const e=document.createElement("ui-slider-thumb-input"),n=document.createElement("input");Bt(t,n,Lt),e.append(n),t.append(e)}},"thumb-input":{tag:"ui-slider-thumb-input",display:"contents",context:C,target:t=>t.querySelector("input")},value:{tag:"ui-slider-value",display:"block"}})}Tt();function jt(){p(pt,{root:{tag:"ui-tabs",display:"block",defaults:{loop:!0},state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e)}},api:["getValue","setValue","select","focus"]},list:{tag:"ui-tabs-list",display:"block"},tab:{tag:"ui-tabs-tab",display:"contents",target:q,render:t=>t.setAttribute("role","none")},"tab-icon":"ui-tabs-tab-icon",indicator:{tag:"ui-tabs-indicator",display:"block"},panel:{tag:"ui-tabs-panel",display:"block"}})}jt();function Ft(){return ot(gt,{root:{tag:"vd-split-button",state:{open:{get:t=>t.isOpen(),set:(t,e)=>t.setOpen(!!e)}},api:["isOpen","setOpen","open","close","toggle","triggerAction","focusAction","focusTrigger"]},action:{tag:"vd-split-button-action",display:"contents",target:q},separator:{tag:"vd-split-button-separator",display:"block"},trigger:{tag:"vd-split-button-trigger",display:"contents",target:q}})}Ft();const oe=`<div class="sc-settings">
  <header class="sc-settings-header">
    <div>
      <h1 class="sc-settings-title">帳號設定</h1>
      <p class="sc-settings-subtitle">管理你的個人資料、通知方式與介面偏好。</p>
    </div>
    <div class="sc-settings-actions">
      <ui-button><button type="button" data-theme="default" data-size="lg">取消</button></ui-button>
      <vd-split-button theme="primary" size="lg">
        <vd-split-button-action><button type="button">儲存</button></vd-split-button-action>
        <vd-split-button-separator></vd-split-button-separator>
        <vd-split-button-trigger><button type="button" aria-label="更多儲存選項"></button></vd-split-button-trigger>
      </vd-split-button>
    </div>
  </header>

  <ui-tabs default-value="profile">
    <ui-tabs-list aria-label="設定分類">
      <ui-tabs-tab value="profile"><button type="button">個人資料</button></ui-tabs-tab>
      <ui-tabs-tab value="notifications"><button type="button">通知</button></ui-tabs-tab>
      <ui-tabs-tab value="preferences"><button type="button">偏好</button></ui-tabs-tab>
    </ui-tabs-list>
    <ui-tabs-panel value="profile" class="sc-settings-grid">
      <section data-slot="card">
        <div data-slot="card-header">
          <h2 data-slot="card-title">基本資料</h2>
        </div>
        <div data-slot="card-content" class="sc-settings-profile">
          <ui-field-group>
            <ui-field name="displayName">
              <ui-field-label>顯示名稱</ui-field-label>
              <ui-input><input required value="林佳穎" /></ui-input>
            </ui-field>
            <ui-field name="region">
              <ui-field-label>地區</ui-field-label>
              <ui-select default-value="taipei">
                <ui-select-trigger>
                  <button type="button"><ui-select-value></ui-select-value></button>
                </ui-select-trigger>
                <ui-select-content side-offset="8">
                  <ui-select-item value="taipei"><ui-select-item-text>台北</ui-select-item-text></ui-select-item>
                  <ui-select-item value="taichung"><ui-select-item-text>台中</ui-select-item-text></ui-select-item>
                  <ui-select-item value="kaohsiung"><ui-select-item-text>高雄</ui-select-item-text></ui-select-item>
                </ui-select-content>
              </ui-select>
            </ui-field>
            <ui-field name="weeklyHours" class="sc-settings-hours">
              <ui-field-label>每週工時</ui-field-label>
              <ui-number-input default-value="40" min="0" max="60">
                <ui-number-input-group>
                  <ui-number-input-control><input /></ui-number-input-control>
                  <ui-number-input-increment><button type="button" aria-label="增加"></button></ui-number-input-increment>
                  <ui-number-input-decrement><button type="button" aria-label="減少"></button></ui-number-input-decrement>
                </ui-number-input-group>
              </ui-number-input>
            </ui-field>
            <ui-field name="bio">
              <ui-field-label>自我介紹</ui-field-label>
              <ui-textarea><textarea rows="3">前端工程師，負責設計系統與元件庫。</textarea></ui-textarea>
            </ui-field>
          </ui-field-group>

          <ui-field name="startDate">
            <ui-field-label>到職日</ui-field-label>
            <!-- Starts open; web.ts keeps it open when focus or the window leaves. -->
            <ui-date-picker
              class="sc-settings-date"
              default-value="2026-11-02"
              default-open
              today="2026-11-27"
              locale="zh-TW"
              week-starts-on="0"
              weekday-format="narrow"
            >
              <div data-slot="date-picker-field">
                <ui-date-picker-input><input /></ui-date-picker-input>
                <ui-date-picker-clear><button type="button" aria-label="清除日期"></button></ui-date-picker-clear>
                <ui-date-picker-trigger><button type="button" aria-label="選擇日期"></button></ui-date-picker-trigger>
              </div>
              <ui-date-picker-content
                hidden
                anchor=".sc-settings [data-slot='date-picker-field']"
                side-offset="8"
                align="end"
                aria-label="選擇到職日"
              >
                <div data-slot="calendar-header">
                  <span data-slot="calendar-nav"
                    ><button type="button" data-slot="calendar-previous-year" aria-label="上一年"></button
                    ><ui-calendar-previous><button type="button" aria-label="上個月"></button></ui-calendar-previous
                  ></span>
                  <ui-calendar-heading></ui-calendar-heading>
                  <span data-slot="calendar-nav"
                    ><ui-calendar-next><button type="button" aria-label="下個月"></button></ui-calendar-next
                    ><button type="button" data-slot="calendar-next-year" aria-label="下一年"></button
                  ></span>
                </div>
                <ui-calendar-grid>
                  <ui-calendar-weekdays>
                    <template><ui-calendar-weekday></ui-calendar-weekday></template>
                  </ui-calendar-weekdays>
                  <ui-calendar-weeks>
                    <template><ui-calendar-day><span data-day></span></ui-calendar-day></template>
                  </ui-calendar-weeks>
                </ui-calendar-grid>
              </ui-date-picker-content>
            </ui-date-picker>
          </ui-field>
        </div>
      </section>

      <div class="sc-settings-side">
        <div data-slot="alert" role="status" class="sc-settings-alert">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="8.35" fill="none" stroke="currentColor" stroke-width="1.3" />
            <path d="M10 5.5v5.25" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
            <circle cx="10" cy="13.75" r="0.9" fill="currentColor" />
          </svg>
          <p data-slot="alert-description">信箱尚未驗證，部分通知可能收不到。</p>
        </div>

        <section data-slot="card" class="sc-settings-card">
          <div data-slot="card-header">
            <h2 data-slot="card-title">通知與偏好</h2>
          </div>
          <div data-slot="card-content">
            <ui-field-group>
              <ui-field data-orientation="horizontal">
                <ui-field-label>每週摘要</ui-field-label>
                <ui-switch default-checked><ui-switch-thumb></ui-switch-thumb></ui-switch>
              </ui-field>
              <ui-field>
                <ui-field-label>通知管道</ui-field-label>
                <ui-checkbox-group default-value="email,push" class="sc-settings-row">
                  <label data-slot="choice">
                    <ui-checkbox value="email"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
                    電子郵件
                  </label>
                  <label data-slot="choice">
                    <ui-checkbox value="sms"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
                    簡訊
                  </label>
                  <label data-slot="choice">
                    <ui-checkbox value="push"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
                    推播
                  </label>
                </ui-checkbox-group>
              </ui-field>
              <ui-field>
                <ui-field-label>摘要頻率</ui-field-label>
                <ui-radio-group default-value="weekly" class="sc-settings-row">
                  <label data-slot="choice">
                    <ui-radio value="daily"><ui-radio-indicator></ui-radio-indicator></ui-radio>
                    每天
                  </label>
                  <label data-slot="choice">
                    <ui-radio value="weekly"><ui-radio-indicator></ui-radio-indicator></ui-radio>
                    每週
                  </label>
                  <label data-slot="choice">
                    <ui-radio value="monthly"><ui-radio-indicator></ui-radio-indicator></ui-radio>
                    每月
                  </label>
                </ui-radio-group>
              </ui-field>
              <ui-separator></ui-separator>
              <ui-field data-orientation="horizontal">
                <ui-field-label>主題</ui-field-label>
                <ui-segmented-control aria-label="主題" default-value="light">
                  <ui-segmented-control-item value="light">淺色</ui-segmented-control-item>
                  <ui-segmented-control-item value="dark">深色</ui-segmented-control-item>
                  <ui-segmented-control-item value="system">跟隨系統</ui-segmented-control-item>
                </ui-segmented-control>
              </ui-field>
              <ui-field data-orientation="horizontal" class="sc-settings-font">
                <ui-field-label>字級</ui-field-label>
                <ui-slider default-value="14" min="12" max="20" aria-label="字級">
                  <ui-slider-control>
                    <ui-slider-track><ui-slider-indicator></ui-slider-indicator><ui-slider-thumb></ui-slider-thumb></ui-slider-track>
                  </ui-slider-control>
                </ui-slider>
              </ui-field>
            </ui-field-group>
          </div>
        </section>
      </div>
      <section data-slot="card" class="sc-settings-account">
        <div data-slot="card-header">
          <h2 data-slot="card-title">帳號與聯絡</h2>
        </div>
        <div data-slot="card-content">
          <ui-field-group class="sc-settings-account-fields">
            <ui-field name="email">
              <ui-field-label>公司信箱</ui-field-label>
              <ui-input-group>
                <span data-slot="input-group-addon">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4.65 4.65h10.7a1.5 1.5 0 0 1 1.5 1.5v7.7a1.5 1.5 0 0 1-1.5 1.5H4.65a1.5 1.5 0 0 1-1.5-1.5v-7.7a1.5 1.5 0 0 1 1.5-1.5ZM3.5 5.75 10 10.6l6.5-4.85" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <ui-input><input type="email" value="jiaying.lin@vittal.design" /></ui-input>
              </ui-input-group>
              <ui-field-description>
                <span data-slot="spinner" role="status" aria-label="檢查中"></span>
                正在檢查信箱是否可用…
              </ui-field-description>
            </ui-field>
            <ui-field name="profileUrl">
              <ui-field-label>個人頁面</ui-field-label>
              <ui-input-group>
                <ui-input><input readonly value="vittal.design/u/jiaying" /></ui-input>
                <span data-slot="input-group-addon" data-align="inline-end">
                  <ui-button
                    ><button type="button" data-variant="text" data-size="icon-md" aria-label="複製連結">
                      <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="inline-start">
                        <path d="M8.65 7.15h6.7a1.5 1.5 0 0 1 1.5 1.5v6.7a1.5 1.5 0 0 1-1.5 1.5h-6.7a1.5 1.5 0 0 1-1.5-1.5v-6.7a1.5 1.5 0 0 1 1.5-1.5ZM12.85 7.15v-2.5a1.5 1.5 0 0 0-1.5-1.5h-6.7a1.5 1.5 0 0 0-1.5 1.5v6.7a1.5 1.5 0 0 0 1.5 1.5h2.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
                      </svg></button
                  ></ui-button>
                </span>
              </ui-input-group>
            </ui-field>
            <!-- web.ts keeps the counts and the invalid state in step with the text. -->
            <ui-field name="nickname" class="sc-settings-counted">
              <ui-field-label>暱稱</ui-field-label>
              <ui-input-group>
                <ui-input><input value="林小穎" /></ui-input>
              </ui-input-group>
              <ui-field-description>顯示在留言與提及中。</ui-field-description>
              <div data-slot="input-count">3/20</div>
            </ui-field>
            <ui-field name="status" class="sc-settings-counted" invalid>
              <ui-field-label>狀態訊息</ui-field-label>
              <ui-input-group>
                <ui-input><input value="本週出差，訊息會晚點回覆，急事請直接撥我的手機" /></ui-input>
                <ui-input-clear><button type="button" aria-label="清除狀態訊息"></button></ui-input-clear>
              </ui-input-group>
              <div data-slot="input-count" data-invalid>23/20</div>
            </ui-field>
            <ui-field name="commuteAllowance">
              <ui-field-label>每月交通補助</ui-field-label>
              <ui-input-group>
                <ui-input><input inputmode="numeric" value="2000" /></ui-input>
                <span data-slot="input-group-text">元</span>
              </ui-input-group>
            </ui-field>
          </ui-field-group>
        </div>
        <div data-slot="card-footer">
          <ui-button
            ><button type="button" data-theme="default" disabled aria-busy="true">
              <span data-slot="spinner" data-icon="inline-start" role="status" aria-label="寄送中"></span>
              寄送驗證信
            </button></ui-button
          >
        </div>
      </section>
      <section data-slot="card" class="sc-settings-members">
        <div data-slot="card-header">
          <h2 data-slot="card-title">團隊成員</h2>
        </div>
        <div data-slot="table-container">
          <table data-slot="table" data-variant="grid" class="sc-settings-members-table">
            <thead data-slot="table-header">
              <tr data-slot="table-row">
                <th data-slot="table-head" data-pinned="left">
                  <ui-checkbox default-checked="indeterminate" aria-label="全選成員"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
                </th>
                <th data-slot="table-head" aria-sort="ascending">
                  <button type="button" data-slot="data-table-column-header" data-sort="asc">姓名</button>
                  <span data-slot="data-table-resize-handle" role="separator" aria-orientation="vertical" aria-label="調整姓名欄寬"></span>
                </th>
                <th data-slot="table-head" class="sc-settings-col-role">角色</th>
                <th data-slot="table-head" class="sc-settings-col-date">
                  <button type="button" data-slot="data-table-column-header">加入日期</button>
                </th>
                <th data-slot="table-head" class="sc-settings-col-access">管理權限</th>
                <th data-slot="table-head" data-pinned="right" aria-label="操作"></th>
              </tr>
            </thead>
            <tbody data-slot="table-body">
          <tr data-slot="data-table-group-row" data-depth="0">
            <td data-slot="table-cell" colspan="6">
              <div>
                <ui-checkbox aria-label="選取 管理員"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
                <ui-button><button type="button" data-variant="text" aria-expanded="true" aria-label="收合 管理員"></button></ui-button>
                管理員
                <span>共 2 筆</span>
              </div>
            </td>
          </tr>
          <tr data-slot="table-row">
            <td data-slot="table-cell" data-pinned="left">
              <ui-checkbox aria-label="選取 林佳穎"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell" data-editable>
              <input data-slot="editable-input" aria-label="姓名" value="林佳穎" />
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="popover-edit-trigger" aria-label="角色 擁有者" aria-haspopup="dialog" aria-expanded="false">
                <span data-slot="tag" data-variant="tint" data-color="indigo"><span data-slot="tag-action"><span data-slot="tag-label">擁有者</span></span></span>
              </button>
            </td>
            <td data-slot="table-cell">2024/03/18</td>
            <td data-slot="table-cell">
              <ui-switch default-checked aria-label="林佳穎 的管理權限"><ui-switch-thumb></ui-switch-thumb></ui-switch>
            </td>
            <td data-slot="table-cell" data-pinned="right">
              <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="林佳穎 的更多操作"></button></ui-button>
            </td>
          </tr>
          <tr data-slot="table-row">
            <td data-slot="table-cell" data-pinned="left">
              <ui-checkbox aria-label="選取 王大明"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="editable-display">王大明</button>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="popover-edit-trigger" aria-label="角色 管理員" aria-haspopup="dialog" aria-expanded="false">
                <span data-slot="tag" data-variant="tint" data-color="blue"><span data-slot="tag-action"><span data-slot="tag-label">管理員</span></span></span>
              </button>
            </td>
            <td data-slot="table-cell">2025/01/06</td>
            <td data-slot="table-cell">
              <ui-switch default-checked aria-label="王大明 的管理權限"><ui-switch-thumb></ui-switch-thumb></ui-switch>
            </td>
            <td data-slot="table-cell" data-pinned="right">
              <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="王大明 的更多操作"></button></ui-button>
            </td>
          </tr>
          <tr data-slot="data-table-group-row" data-depth="0">
            <td data-slot="table-cell" colspan="6">
              <div>
                <ui-checkbox default-checked="indeterminate" aria-label="選取 一般成員"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
                <ui-button><button type="button" data-variant="text" aria-expanded="true" aria-label="收合 一般成員"></button></ui-button>
                一般成員
                <span>共 3 筆</span>
              </div>
            </td>
          </tr>
          <tr data-slot="table-row" data-selected>
            <td data-slot="table-cell" data-pinned="left">
              <ui-checkbox default-checked aria-label="選取 陳怡君"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="editable-display">陳怡君</button>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="popover-edit-trigger" aria-label="角色 編輯者" aria-haspopup="dialog" aria-expanded="false">
                <span data-slot="tag" data-variant="tint" data-color="teal"><span data-slot="tag-action"><span data-slot="tag-label">編輯者</span></span></span>
              </button>
            </td>
            <td data-slot="table-cell">2025/06/23</td>
            <td data-slot="table-cell">
              <ui-switch aria-label="陳怡君 的管理權限"><ui-switch-thumb></ui-switch-thumb></ui-switch>
            </td>
            <td data-slot="table-cell" data-pinned="right">
              <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="陳怡君 的更多操作"></button></ui-button>
            </td>
          </tr>
          <tr data-slot="table-row">
            <td data-slot="table-cell" data-pinned="left">
              <ui-checkbox aria-label="選取 張志豪"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="editable-display">張志豪</button>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="popover-edit-trigger" aria-label="角色 檢視者" aria-haspopup="dialog" aria-expanded="false">
                <span data-slot="tag" data-variant="tint"><span data-slot="tag-action"><span data-slot="tag-label">檢視者</span></span></span>
              </button>
            </td>
            <td data-slot="table-cell">2025/09/01</td>
            <td data-slot="table-cell">
              <ui-switch aria-label="張志豪 的管理權限"><ui-switch-thumb></ui-switch-thumb></ui-switch>
            </td>
            <td data-slot="table-cell" data-pinned="right">
              <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="張志豪 的更多操作"></button></ui-button>
            </td>
          </tr>
          <tr data-slot="table-row">
            <td data-slot="table-cell" data-pinned="left">
              <ui-checkbox aria-label="選取 李美玲"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="editable-display">李美玲</button>
            </td>
            <td data-slot="table-cell" data-editable>
              <button type="button" data-slot="popover-edit-trigger" aria-label="角色 編輯者" aria-haspopup="dialog" aria-expanded="false">
                <span data-slot="tag" data-variant="tint" data-color="teal"><span data-slot="tag-action"><span data-slot="tag-label">編輯者</span></span></span>
              </button>
            </td>
            <td data-slot="table-cell">2026/02/14</td>
            <td data-slot="table-cell">
              <ui-switch aria-label="李美玲 的管理權限"><ui-switch-thumb></ui-switch-thumb></ui-switch>
            </td>
            <td data-slot="table-cell" data-pinned="right">
              <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="李美玲 的更多操作"></button></ui-button>
            </td>
          </tr>
              <tr data-slot="data-table-add-row">
                <td data-slot="table-cell" colspan="6">
                  <ui-button
                    ><button type="button" data-variant="text">
                      <span data-slot="icon" data-name="plus" data-icon="inline-start" aria-hidden="true"></span>
                      新增項目
                    </button></ui-button
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </ui-tabs-panel>
  </ui-tabs>
</div>
`,R=(t,e)=>{const[n,a]=t.split("-").map(Number),i=n*12+(a-1)+e;return`${Math.floor(i/12)}-${String(i%12+1).padStart(2,"0")}`},tt=t=>t instanceof Element?t.closest(".sc-settings-date"):null;document.addEventListener("openchange",t=>{const{detail:e}=t;tt(t.target)&&!e.value&&(e.reason==="focus-out"||e.reason==="window-blur")&&t.preventDefault()},!0);document.addEventListener("click",t=>{var a;const e=tt(t.target);if(!e||!(t.target instanceof Element))return;const n=(a=t.target.closest("[data-slot]"))==null?void 0:a.getAttribute("data-slot");n==="date-picker-input"&&(e.open=!0),n==="calendar-previous-year"&&(e.month=R(e.month,-12)),n==="calendar-next-year"&&(e.month=R(e.month,12))});const E=20;document.addEventListener("input",t=>{if(!(t.target instanceof HTMLInputElement))return;const e=t.target.closest(".sc-settings-counted"),n=e==null?void 0:e.querySelector('[data-slot="input-count"]');if(!e||!n)return;const a=t.target.value.length;n.textContent=`${a}/${E}`,n.toggleAttribute("data-invalid",a>E),e.toggleAttribute("invalid",a>E)});const Ht=()=>{var t;for(const e of document.querySelectorAll('.sc-settings-date [data-slot="calendar-day"]')){const n=e.querySelector("[data-day]"),a=String(Number((t=e.getAttribute("data-value"))==null?void 0:t.slice(8)));n&&n.textContent!==a&&(n.textContent=a)}};new MutationObserver(Ht).observe(document.documentElement,{childList:!0,subtree:!0,attributeFilter:["data-value"]});export{oe as default};
