import{a as vt,b as ft,c as kt,h as M,i as ht,j as xt,k as X,p as yt,d as wt,e as St,t as jt,f as At}from"./toolbar-LzV02yTS.js";import{c as v,n as lt,p as k,a as O,d as x,b as H,j as rt,i as N,e as c,q as Q,s as Et,w as f,r as Ct}from"./popup-BUfNaepC.js";import{s as st,i as ct,t as P,c as g,r as qt,f as Vt,l as Y,v as Ot,e as m,g as Pt,p as Tt}from"./checkbox-D-vYerKX.js";import{s as Dt}from"./default-text-DzXHc4k3.js";import{a8 as Mt}from"./switch-DC9VxQhz.js";import{aY as Z,p as Wt}from"./modal-attribute-Dq5xoPP_.js";import{m as p,b as It,a as W,c as Nt,t as zt}from"./tooltip-oLcgGz0x.js";import"./inline-style-BzaVAsu6.js";import"./checkbox-DTh4un_c.js";import"./preload-helper-mx-T7EKx.js";import"./popup-slots-DpsDltVi.js";import"./hold-BJFPLBxK.js";import"./pointer-CiBJMgOh.js";var Lt="ui-autocomplete",tt=new WeakMap;function $t(){v(vt,{root:{tag:Lt,defaults:{loop:!0,dismissible:!0},display:"contents",kinds:k,properties:["filter"],options:t=>{const e=t;return{items:e.items,...(typeof e.filter=="function"||e.filter===!1)&&{filter:e.filter},container:void 0,onSubmit:(i,{event:a})=>Kt(t,i,a)}},state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e??"")},...O},api:["isOpen","setOpen","open","close","toggle","getValue","setValue","clear","getHighlighted","highlight","focus"],portal:lt("ui-autocomplete-viewport"),render(t,e){const i=t;return et(i,e.api),e.subscribe(()=>et(i,e.api))}},label:{tag:"ui-autocomplete-label",display:"block"},input:{tag:"ui-autocomplete-input",display:"contents",target:x("input")},trigger:{tag:"ui-autocomplete-trigger",display:"contents",target:x("button")},clear:{tag:"ui-autocomplete-clear",display:"contents",target:x("button")},content:{tag:"ui-autocomplete-content",kinds:k},list:{tag:"ui-autocomplete-list",display:"block"},item:{tag:"ui-autocomplete-item",display:"block"},"item-text":{tag:"ui-autocomplete-item-text",...ct},"item-icon":"ui-autocomplete-item-icon",group:{tag:"ui-autocomplete-group",display:"block"},"group-label":{tag:"ui-autocomplete-group-label",display:"block"},separator:{tag:"ui-autocomplete-separator",display:"block"},empty:{tag:"ui-autocomplete-empty",...st},status:{tag:"ui-autocomplete-status",display:"block"},arrow:{tag:"ui-autocomplete-arrow",display:"block"}})}function Kt(t,e,i){const a=new CustomEvent("submit",{cancelable:!0,composed:!0,detail:{value:e}});t.dispatchEvent(a)||i==null||i.preventDefault()}function et(t,e){var o;if(!t.items)return;const i=P(t);let a=tt.get(t)??[...t.querySelectorAll("ui-autocomplete-content ui-autocomplete-list")].find(u=>u.closest("ui-autocomplete")===t);if(!a){const u=g(i,"ui-autocomplete-content",!1);a=g(i,"ui-autocomplete-list",!1),u.append(a),t.append(u)}tt.set(t,a);const n=((o=e.internal.listbox.visibleData())==null?void 0:o.list)??t.items;qt(a,"ui-autocomplete",n,i)}$t();function Rt(){v(ft,{root:{tag:"ui-avatar",children:{image:t=>t.querySelector(":scope > img")},options:t=>{var e;return{fallbackDelay:Number((e=t.querySelector(":scope > ui-avatar-fallback"))==null?void 0:e.getAttribute("delay"))||0}},optionalChildren:["image"],kinds:{fallbackDelay:null}},fallback:{tag:"ui-avatar-fallback",display:"block"}})}Rt();var pt="ui-combobox",V=new WeakMap,L=new WeakSet,at=new WeakSet,it=new WeakSet;function Jt(){v(kt,{root:{tag:pt,defaults:{loop:!0,dismissible:!0},formAssociated:!0,display:"contents",kinds:k,properties:["filter"],options:t=>{const e=t,i=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",a=t.getAttribute("default-value")??t.getAttribute("value"),n=e.items,o=u=>Ot(u,n,e.itemToValue);return{items:n,...(typeof e.filter=="function"||e.filter===!1)&&{filter:e.filter},itemToValue:e.itemToValue,itemToLabel:e.itemToLabel,isItemEqualToValue:e.isItemEqualToValue,container:void 0,...a!==null&&{defaultValue:i?o(Y(a)):o([a])[0]}}},state:{value:{get:t=>t.getValue(),set:(t,e)=>{if(typeof e!="string")return t.setValue(e);const a=(t.internal.options().multiple?Y(e):[e]).map(n=>t.internal.listbox.valueOf(n)??n);t.setValue(t.internal.options().multiple?a:a[0]??null)}},query:{get:t=>t.getQuery(),set:(t,e)=>t.setQuery(e??"")},...O},api:["isOpen","setOpen","open","close","toggle","getValue","setValue","clear","getQuery","setQuery","focus"],portal:lt("ui-combobox-viewport"),render(t,{api:e,subscribe:i}){const a=t;return Vt(t,a.items,e),B(a,e,{force:!0}),(a.items||V.has(t))&&F(a,e),i(()=>{B(a,e),(a.items||V.has(t))&&F(a,e)})}},label:{tag:"ui-combobox-label",display:"block"},input:{tag:"ui-combobox-input",display:"contents",target:x("input")},trigger:{tag:"ui-combobox-trigger",display:"contents",target:x("button")},clear:{tag:"ui-combobox-clear",display:"contents",target:x("button")},content:{tag:"ui-combobox-content",kinds:k},list:{tag:"ui-combobox-list",display:"block"},item:{tag:"ui-combobox-item",display:"block",properties:["value"]},"item-indicator":"ui-combobox-item-indicator","item-icon":{tag:"ui-combobox-item-icon",feature:X},"value-icon":{tag:"ui-combobox-value-icon",feature:X},group:{tag:"ui-combobox-group",display:"block"},"group-label":{tag:"ui-combobox-group-label",display:"block"},separator:{tag:"ui-combobox-separator",display:"block"},create:{tag:"ui-combobox-create",display:"block",feature:xt,render(t){t.childNodes.length||at.add(t)},kinds:{text:null},context:t=>({onCreate:e=>Qt(t,e),text:at.has(t)})},empty:{tag:"ui-combobox-empty",...st},status:{tag:"ui-combobox-status",display:"block"},chips:{tag:"ui-combobox-chips",feature:M,display:"block"},chip:{tag:"ui-combobox-chip",feature:M,display:"block"},"chips-overflow":{tag:"ui-combobox-chips-overflow",feature:M,render(t){t.childNodes.length||it.add(t)},context:t=>({text:it.has(t)}),kinds:{text:null}},"item-text":{tag:"ui-combobox-item-text",...ct},"select-all":{tag:"ui-combobox-select-all",display:"block",feature:ht,context:t=>{const e=t.closest("ui-combobox-group");return{id:Mt(e?H(e):void 0)}}},"chip-remove":{tag:"ui-combobox-chip-remove",feature:M,display:"contents",target:x("button"),context:t=>{var e;return{value:((e=t.closest("ui-combobox-chip"))==null?void 0:e.getAttribute("value"))??""}}},arrow:{tag:"ui-combobox-arrow",display:"block"}})}function Qt(t,e){let i;return(rt(t,pt)??t).dispatchEvent(new CustomEvent("create",{composed:!0,detail:{value:e,waitUntil:a=>i=a}})),i}var $=new WeakMap;function B(t,e,{force:i=!1,settled:a=!1}={}){var _;const n=t.querySelector("ui-combobox-chips");if(!n)return;const o=Array.from(n.querySelectorAll("ui-combobox-chip"));if(o.some(s=>!L.has(s))){for(const s of o)L.has(s)&&s.remove();$.delete(n);return}const u=o.filter(s=>s.parentElement===n),l=e.getValue(),{selection:r}=e.internal,T=r.values().map(s=>e.internal.labelOf(s)),y=$.get(n),w=T.join(`
`);if(!i&&y&&y.value===l&&y.labels===w)return;const S=r.keys(),d=new Set(S),j=new Map(u.map(s=>[s.getAttribute("value"),s]));if(!a&&S.some(s=>!j.has(s)))return void queueMicrotask(()=>B(t,e,{force:i,settled:!0}));$.set(n,{value:l,labels:w});for(const[s,D]of j)d.has(s??"")||D.remove();const gt=n.querySelector(":scope > ui-combobox-chips-overflow")??n.querySelector("ui-combobox-input");for(const[s,D]of S.entries()){let b=j.get(D);if(!b){if(b=g(P(t),"ui-combobox-chip"),L.add(b),b.setAttribute("value",D),!b.querySelector(":scope > ui-combobox-chip-remove")){const U=m("ui-combobox-chip-remove");U.append(m("button",{type:"button"},"×")),b.append(U)}b.prepend(document.createTextNode(""))}const z=T[s],A=b.firstChild;(A==null?void 0:A.nodeType)===Node.TEXT_NODE&&A.textContent!==z&&(A.textContent=z),(_=b.querySelector(":scope > ui-combobox-chip-remove > button"))==null||_.setAttribute("aria-label",`Remove ${z}`),n.insertBefore(b,gt)}}var E=new WeakSet,C=new WeakMap,K=new WeakMap;function F(t,e){var y;const{items:i}=t,a=V.get(t);if(!i){a==null||a.remove(),V.delete(t);return}const n=((y=e.internal.listbox.visibleData())==null?void 0:y.list)??i,o=e.internal.keyOf,u=[...t.querySelectorAll("ui-combobox-content")].find(w=>w!==a&&w.closest("ui-combobox")===t);u&&!C.has(t)&&C.set(t,u.querySelector("ui-combobox-list"));const l=C.has(t)?C.get(t)??null:(a==null?void 0:a.querySelector("ui-combobox-list"))??null;if(C.has(t)&&!l)return;if(l){if(!u&&!a&&!l.isConnected)return;if(Array.from(l.querySelectorAll("ui-combobox-item")).some(d=>!E.has(d))){for(const d of Array.from(l.children))E.has(d)&&d.remove();K.delete(l);return}if(K.get(l)===n)return;K.set(l,n);const S=Pt("ui-combobox",n,o,P(t));for(const d of S)E.add(d),d.querySelectorAll("ui-combobox-item").forEach(j=>E.add(j));Tt(l,S,d=>E.has(d),"ui-combobox-select-all");return}const r=P(t),h=g(r,"ui-combobox-content",!1),T=g(r,"ui-combobox-list",!1);h.append(T),V.set(t,h),t.append(h),F(t,e)}Jt();function Bt(t){var i,a;const e=(i=t.parentElement)==null?void 0:i.closest("ui-menubar, ui-menu");return(e==null?void 0:e.localName)==="ui-menubar"?(a=N(e))==null?void 0:a.api:void 0}var Ft="ui-menu, ui-menu-sub",R=new WeakMap;function Gt(){c(p,"root",{tag:"ui-menu",display:"contents",kinds:{...k,parent:null,menubar:null},defaults:{loop:!0,itemShortcuts:!0,dismissible:!0},options:t=>({container:void 0,menubar:t.closest("ui-menubar")?()=>Bt(t):void 0}),host:{role:"none"},state:O,api:Q,silent:["onCheckedChange","onValueChange"],portal:Et("ui-menu-viewport"),render(t){const{items:e}=t,i=R.get(t);if(!e){i==null||i.remove(),R.delete(t);return}const a=P(t);if(i){i.replaceChildren(...I(e,a));return}if(t.querySelector(":scope > ui-menu-content"))return;const n=g(a,"ui-menu-content",!1);n.append(...I(e,a)),R.set(t,n),t.append(n)}}),c(p,"root",{tag:"ui-menu-sub",defaults:{loop:!0},host:{role:"none"},display:"contents",kinds:{itemShortcuts:null,presentation:null,modal:null,dismissible:null,container:null,items:null,controller:null,parent:null,menubar:null},options:t=>{var e;return{parent:(e=N(rt(t,Ft)))==null?void 0:e.api}},state:O,api:Q}),c(p,"trigger",{tag:"ui-menu-trigger",display:"contents",target:f,render:t=>t.setAttribute("role","none")}),c(p,"context-trigger",{tag:"ui-menu-context-trigger",feature:It,display:"block"}),c(p,"content",{tag:"ui-menu-content",kinds:k}),c(p,"content",{tag:"ui-menu-sub-content",kinds:{container:null}}),c(p,"trigger",{tag:"ui-menu-sub-trigger",display:"block"}),c(p,"item",{tag:"ui-menu-item",display:"block",defaults:{closeOnSelect:!0},render:ot,changed:ot}),c(p,"checkbox-item",{tag:"ui-menu-checkbox-item",feature:W,display:"block"}),c(p,"radio-group",{tag:"ui-menu-radio-group",feature:W,display:"block",properties:["value"],kinds:{name:null,unnamed:null},context:t=>({id:q(t),name:q(t)})}),c(p,"radio-item",{tag:"ui-menu-radio-item",feature:W,display:"block",context:t=>({group:q(t.closest("ui-menu-radio-group")??t)})}),c(p,"item-indicator",{tag:"ui-menu-item-indicator",feature:W,kinds:{item:null,itemKey:null,group:null},context:t=>{const e=t.closest("ui-menu-checkbox-item, ui-menu-radio-item");if(!e)return{};const i=e.localName==="ui-menu-radio-item",a=e.closest("ui-menu-radio-group");return{item:i?"radio-item":"checkbox-item",itemKey:e.getAttribute("value")??"",group:i&&a?q(a):void 0}}}),c(p,"group",{tag:"ui-menu-group",display:"block"}),c(p,"group-label",{tag:"ui-menu-group-label",display:"block",kinds:{group:null},context:t=>{const e=t.closest("ui-menu-group, ui-menu-radio-group")??t;return{group:e.localName==="ui-menu-radio-group"?q(e):H(e)}}}),c(p,"separator",{tag:"ui-menu-separator",display:"block"}),c(p,"shortcut","ui-menu-shortcut"),c(p,"item-icon",{tag:"ui-menu-item-icon",feature:Nt})}var G=new WeakSet;function ot(t){const e=t.getAttribute("shortcut");if(!e&&!t.childElementCount)return;const i=t.querySelector(":scope > ui-menu-shortcut");if(!i){if(!e||t.querySelector("ui-menu-shortcut"))return;const a=m("ui-menu-shortcut",{},Z(e));G.add(a),t.append(a);return}G.has(i)&&(e?i.textContent=Z(e):i.remove())}function q(t){return t.getAttribute("name")??H(t)}function I(t,e){const i=(n,o,u)=>{const l=m(n,o,u,e),r=l.querySelector(":scope > ui-menu-shortcut");return r&&G.add(r),l},a=n=>n===void 0?void 0:String(n);return t.map(n=>{const o=typeof n=="string"?{value:n,label:n}:n;switch(o.type){case void 0:case"item":return i("ui-menu-item",{value:o.value,disabled:o.disabled,shortcut:o.shortcut,destructive:o.destructive,"close-on-select":a(o.closeOnSelect)},o.label);case"separator":return m("ui-menu-separator",{},"",e);case"group":{const u=g(e,"ui-menu-group",!1);return o.label&&u.append(m("ui-menu-group-label",{},o.label,e)),u.append(...I(o.items,e)),u}case"checkbox":return i("ui-menu-checkbox-item",{value:o.value,disabled:o.disabled,checked:o.checked===void 0?void 0:String(o.checked),"default-checked":o.defaultChecked,"close-on-select":a(o.closeOnSelect)},o.label);case"radio-group":{const u=g(e,"ui-menu-radio-group",!1);return o.name&&u.setAttribute("name",o.name),o.value!=null&&u.setAttribute("value",o.value),o.defaultValue!=null&&u.setAttribute("default-value",o.defaultValue),o.value===null&&Object.assign(u,{value:null}),o.label&&u.append(m("ui-menu-group-label",{},o.label,e)),u.append(...o.items.map(l=>i("ui-menu-radio-item",{value:l.value,disabled:l.disabled},l.label))),u}case"submenu":{const u=g(e,"ui-menu-sub",!1),l=m("ui-menu-sub-trigger",{disabled:o.disabled},o.label,e),r=g(e,"ui-menu-sub-content",!1);return r.append(...I(o.items,e)),u.append(l,r),u}}})}Gt();var dt="ui-pagination";function Ht(){v(yt,{root:{tag:dt,display:"block",state:{page:{get:t=>t.getPage(),set:(t,e)=>t.setPage(Number(e))}},api:["getPage","getPageCount","setPage","next","previous","first","last"],render(t,{api:e,subscribe:i}){const a=()=>Ut(t,e);return a(),queueMicrotask(a),i(a)}},list:{tag:"ui-pagination-list",display:"block"},item:{tag:"ui-pagination-item",display:"block"},link:{tag:"ui-pagination-link",display:"contents",target:f},previous:{tag:"ui-pagination-previous",display:"contents",target:f},next:{tag:"ui-pagination-next",display:"contents",target:f},first:{tag:"ui-pagination-first",display:"contents",target:f},last:{tag:"ui-pagination-last",display:"contents",target:f},ellipsis:{tag:"ui-pagination-ellipsis",display:"block"}})}var nt=new WeakMap,ut=new WeakMap;function _t(t,e){var l,r;const i=typeof e=="number",a=t.querySelector(i?":scope > template:not([data-ellipsis])":":scope > template[data-ellipsis]"),n=(l=a==null?void 0:a.content.firstElementChild)==null?void 0:l.cloneNode(!0);if(!i){if(n)return n;const h=m("ui-pagination-item");return h.append(m("ui-pagination-ellipsis",{},"…")),h}if(!n)return;const o=n.localName==="ui-pagination-link"?n:n.querySelector("ui-pagination-link");o==null||o.setAttribute("page",String(e));const u=o&&f(o);return u&&!((r=u.textContent)!=null&&r.trim())&&(u.textContent=String(e)),n}function Ut(t,e){const i=e.internal.items();for(const a of t.querySelectorAll("ui-pagination-list")){const n=a.querySelectorAll(":scope > template");if(a.closest(dt)!==t||!n.length||nt.get(a)===i)continue;nt.set(a,i);const o=new Map;for(const l of[...a.children]){const r=ut.get(l);r!==void 0&&(i.includes(r)?o.set(r,l):l.remove())}let u=n[n.length-1];for(const l of i){const r=o.get(l)??_t(a,l);r&&(ut.set(r,l),u.nextElementSibling!==r&&u.after(r),u=r)}}}Ht();var Xt=(t,e)=>Wt(e.part("value")).text;function Yt(){v(wt,{root:{tag:"ui-progress",display:"block",render:(t,e)=>Dt(t,e,"ui-progress-value",Xt)},track:{tag:"ui-progress-track",display:"block"},indicator:{tag:"ui-progress-indicator",display:"block"},label:"ui-progress-label",value:"ui-progress-value"})}Yt();var bt=t=>()=>{var e,i,a;return(a=N((e=t.parentElement)==null?void 0:e.closest("ui-toolbar")))==null?void 0:a.api.internal.scopeIn(!!((i=t.parentElement)!=null&&i.closest('ui-toolbar-group[disabled]:not([disabled="false"])')))};function mt(){v(St,{root:{tag:"ui-toggle",target:f,display:"contents",kinds:{group:null,toolbar:null},options:t=>({group:()=>{var e,i;return(i=N((e=t.parentElement)==null?void 0:e.closest("ui-toggle-group")))==null?void 0:i.api},toolbar:bt(t)}),state:{pressed:{get:t=>t.isPressed(),set:(t,e)=>t.internal.write(!!e)}},api:["isPressed","setPressed","toggle","focus"]},icon:"ui-toggle-icon"})}function Zt(){v(jt,{root:{tag:"ui-toggle-group",self:"group",display:"block",defaults:{deselectable:!0,loop:!0},kinds:{toolbar:null},options:t=>({toolbar:bt(t)}),state:{value:{get:t=>t.getValue(),set:(t,e)=>t.setValue(e??[])}},api:["getValue","setValue","isPressed","toggle","focus"]}}),mt()}mt();Zt();var J=t=>t.querySelector("button, a[href], input, textarea")??t.firstElementChild;function te(){v(At,{root:{tag:"ui-toolbar",display:"block",defaults:{loop:!0},api:["focus"]},button:{tag:"ui-toolbar-button",display:"contents",target:J,defaults:{focusableWhenDisabled:!0}},input:{tag:"ui-toolbar-input",display:"contents",target:J,defaults:{focusableWhenDisabled:!0}},link:{tag:"ui-toolbar-link",display:"contents",target:J},group:{tag:"ui-toolbar-group",display:"block"},separator:{tag:"ui-toolbar-separator",display:"block"}})}te();var ee="ui-tooltip";function ae(){v(zt,{root:{tag:ee,display:"contents",defaults:{closeOnPress:!0},kinds:k,options:()=>({container:void 0}),state:O,api:Q,portal:Ct},trigger:{tag:"ui-tooltip-trigger",display:"contents",target:t=>t.querySelector("button, a[href]")??t.firstElementChild},content:{tag:"ui-tooltip-content",kinds:k},arrow:{tag:"ui-tooltip-arrow",display:"block"},shortcut:"ui-tooltip-shortcut"})}ae();const ve=`<div class="sc-projects">
  <header class="sc-projects-head">
    <nav data-slot="breadcrumb" aria-label="Breadcrumb">
      <ol data-slot="breadcrumb-list"
        ><li data-slot="breadcrumb-item"><a data-slot="breadcrumb-link" href="#workspace">工作區</a></li
        ><li data-slot="breadcrumb-separator" aria-hidden="true"></li
        ><li data-slot="breadcrumb-item"><a data-slot="breadcrumb-link" href="#projects">專案</a></li
        ><li data-slot="breadcrumb-separator" aria-hidden="true"></li
        ><li data-slot="breadcrumb-item"><span data-slot="breadcrumb-page" aria-current="page">全部專案</span></li
      ></ol>
    </nav>
    <div class="sc-projects-title-row">
      <div class="sc-projects-heading">
        <h1 class="sc-projects-title">專案列表</h1>
        <span class="sc-projects-total">共 128 個專案</span>
      </div>
      <ui-button><button type="button" data-theme="primary">新增專案</button></ui-button>
    </div>
  </header>

  <div class="sc-projects-filters">
    <div class="sc-projects-search">
      <ui-input-group data-variant="search-primary">
        <ui-input><input aria-label="搜尋專案" placeholder="搜尋專案名稱或代號" /></ui-input>
        <ui-input-clear><button type="button" aria-label="清除搜尋"></button></ui-input-clear>
      </ui-input-group>
    </div>
    <ui-toggle-group multiple default-value="mine" data-variant="chips" aria-label="快速篩選">
      <ui-toggle value="mine"><button type="button">我負責的</button></ui-toggle>
      <ui-toggle value="active"><button type="button">進行中</button></ui-toggle>
    </ui-toggle-group>
    <div class="sc-projects-fields">
      <div class="sc-projects-field">
        <ui-combobox>
          <div data-slot="combobox-input-group">
            <ui-combobox-input><input aria-label="負責人" placeholder="負責人" /></ui-combobox-input>
            <ui-combobox-trigger><button type="button" aria-label="選擇負責人"></button></ui-combobox-trigger>
          </div>
          <ui-combobox-content side-offset="8">
            <ui-combobox-list>
              <ui-combobox-item value="王小明"><ui-combobox-item-text>王小明</ui-combobox-item-text><ui-combobox-item-indicator></ui-combobox-item-indicator></ui-combobox-item>
              <ui-combobox-item value="林佳穎"><ui-combobox-item-text>林佳穎</ui-combobox-item-text><ui-combobox-item-indicator></ui-combobox-item-indicator></ui-combobox-item>
              <ui-combobox-item value="陳志豪"><ui-combobox-item-text>陳志豪</ui-combobox-item-text><ui-combobox-item-indicator></ui-combobox-item-indicator></ui-combobox-item>
              <ui-combobox-item value="張雅婷"><ui-combobox-item-text>張雅婷</ui-combobox-item-text><ui-combobox-item-indicator></ui-combobox-item-indicator></ui-combobox-item>
            </ui-combobox-list>
          </ui-combobox-content>
        </ui-combobox>
      </div>
      <div class="sc-projects-field">
        <ui-autocomplete>
          <div data-slot="autocomplete-input-group">
            <ui-autocomplete-input><input aria-label="標籤" placeholder="標籤" /></ui-autocomplete-input>
            <ui-autocomplete-trigger><button type="button" aria-label="顯示標籤建議"></button></ui-autocomplete-trigger>
          </div>
          <ui-autocomplete-content side-offset="8">
            <ui-autocomplete-list>
              <ui-autocomplete-item value="設計系統"><ui-autocomplete-item-text>設計系統</ui-autocomplete-item-text></ui-autocomplete-item>
              <ui-autocomplete-item value="行動版"><ui-autocomplete-item-text>行動版</ui-autocomplete-item-text></ui-autocomplete-item>
              <ui-autocomplete-item value="第四季"><ui-autocomplete-item-text>第四季</ui-autocomplete-item-text></ui-autocomplete-item>
            </ui-autocomplete-list>
          </ui-autocomplete-content>
        </ui-autocomplete>
      </div>
    </div>
  </div>

  <section data-slot="card">
    <div data-slot="table-container">
      <table data-slot="table" class="sc-projects-table">
        <thead data-slot="table-header">
          <tr data-slot="table-row">
            <th data-slot="table-head">
              <ui-checkbox default-checked="indeterminate" aria-label="全選本頁"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </th>
            <th data-slot="table-head">專案名稱</th>
            <th data-slot="table-head" class="sc-projects-col-category">類別</th>
            <th data-slot="table-head" class="sc-projects-col-members">成員</th>
            <th data-slot="table-head" class="sc-projects-col-progress">進度</th>
            <th data-slot="table-head" aria-label="操作"></th>
          </tr>
        </thead>
        <tbody data-slot="table-body">
          <tr data-slot="table-row" data-selected>
            <td data-slot="table-cell">
              <ui-checkbox default-checked aria-label="選取 官網改版 2027"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell">
              <div class="sc-projects-name">官網改版 2027</div>
              <div class="sc-projects-meta">PRJ-2041 · 截止 12/20</div>
            </td>
            <td data-slot="table-cell">
              <span data-slot="tag" data-variant="tint" data-color="indigo"><span data-slot="tag-action"><span data-slot="tag-label">產品設計</span></span></span>
            </td>
            <td data-slot="table-cell">
              <div data-slot="avatar-group" data-variant="overlapping" aria-label="18 位成員">
                <ui-avatar data-color="blue"><ui-avatar-fallback>王</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="orange"><ui-avatar-fallback>林</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="green"><ui-avatar-fallback>陳</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="purple"><ui-avatar-fallback>張</ui-avatar-fallback></ui-avatar>
                <span data-slot="avatar-group-count">+14</span>
              </div>
            </td>
            <td data-slot="table-cell">
              <ui-progress value="68">
                <ui-progress-track><ui-progress-indicator></ui-progress-indicator></ui-progress-track>
                <ui-progress-label>68%</ui-progress-label>
              </ui-progress>
            </td>
            <td data-slot="table-cell">
              <ui-menu default-open modal="false" dismissible="false">
                <ui-menu-trigger>
                  <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="官網改版 2027 的更多操作"></button></ui-button>
                </ui-menu-trigger>
                <ui-menu-content side="bottom" align="end" side-offset="8">
                  <ui-menu-item value="edit">編輯</ui-menu-item>
                  <ui-menu-item value="copy-link">複製連結</ui-menu-item>
                  <ui-menu-item value="archive">封存</ui-menu-item>
                  <ui-menu-separator></ui-menu-separator>
                  <ui-menu-item value="delete" destructive>刪除</ui-menu-item>
                </ui-menu-content>
              </ui-menu>
            </td>
          </tr>
          <tr data-slot="table-row" data-selected>
            <td data-slot="table-cell">
              <ui-checkbox default-checked aria-label="選取 行動 App 2.0"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell">
              <div class="sc-projects-name">
                行動 App 2.0
                <ui-tooltip default-open>
                  <ui-tooltip-trigger>
                    <button type="button" class="sc-projects-unread" aria-label="3 則未讀留言"><span data-slot="badge" data-size="md">3</span></button>
                  </ui-tooltip-trigger>
                  <ui-tooltip-content side="right" side-offset="8"><ui-tooltip-arrow></ui-tooltip-arrow>3 則未讀留言</ui-tooltip-content>
                </ui-tooltip>
              </div>
              <div class="sc-projects-meta">PRJ-2057 · 截止 01/15</div>
            </td>
            <td data-slot="table-cell">
              <span data-slot="tag" data-variant="tint" data-color="blue"><span data-slot="tag-action"><span data-slot="tag-label">行動應用</span></span></span>
            </td>
            <td data-slot="table-cell">
              <div data-slot="avatar-group" data-variant="overlapping" aria-label="15 位成員">
                <ui-avatar data-color="pink"><ui-avatar-fallback>李</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="tiffany"><ui-avatar-fallback>黃</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="sky"><ui-avatar-fallback>吳</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="salmon"><ui-avatar-fallback>劉</ui-avatar-fallback></ui-avatar>
                <span data-slot="avatar-group-count">+11</span>
              </div>
            </td>
            <td data-slot="table-cell">
              <ui-progress value="35" data-status="warning">
                <ui-progress-track><ui-progress-indicator></ui-progress-indicator></ui-progress-track>
                <ui-progress-label>落後 3 天</ui-progress-label>
              </ui-progress>
            </td>
            <td data-slot="table-cell">
              <ui-menu modal="false">
                <ui-menu-trigger>
                  <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="行動 App 2.0 的更多操作"></button></ui-button>
                </ui-menu-trigger>
                <ui-menu-content side="bottom" align="end" side-offset="8">
                  <ui-menu-item value="edit">編輯</ui-menu-item>
                  <ui-menu-item value="copy-link">複製連結</ui-menu-item>
                  <ui-menu-item value="archive">封存</ui-menu-item>
                  <ui-menu-separator></ui-menu-separator>
                  <ui-menu-item value="delete" destructive>刪除</ui-menu-item>
                </ui-menu-content>
              </ui-menu>
            </td>
          </tr>
          <tr data-slot="table-row">
            <td data-slot="table-cell">
              <ui-checkbox aria-label="選取 會員資料平台"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell">
              <div class="sc-projects-name">會員資料平台</div>
              <div class="sc-projects-meta">PRJ-1988 · 截止 11/30</div>
            </td>
            <td data-slot="table-cell">
              <span data-slot="tag" data-variant="tint" data-color="teal"><span data-slot="tag-action"><span data-slot="tag-label">基礎建設</span></span></span>
            </td>
            <td data-slot="table-cell">
              <div data-slot="avatar-group" data-variant="overlapping" aria-label="23 位成員">
                <ui-avatar data-color="lavender"><ui-avatar-fallback>蔡</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="light-gold"><ui-avatar-fallback>楊</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="ice"><ui-avatar-fallback>許</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="green"><ui-avatar-fallback>鄭</ui-avatar-fallback></ui-avatar>
                <span data-slot="avatar-group-count">+19</span>
              </div>
            </td>
            <td data-slot="table-cell">
              <ui-progress value="100" data-status="success">
                <ui-progress-track><ui-progress-indicator></ui-progress-indicator></ui-progress-track>
                <ui-progress-label>已完成</ui-progress-label>
              </ui-progress>
            </td>
            <td data-slot="table-cell">
              <ui-menu modal="false">
                <ui-menu-trigger>
                  <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="會員資料平台 的更多操作"></button></ui-button>
                </ui-menu-trigger>
                <ui-menu-content side="bottom" align="end" side-offset="8">
                  <ui-menu-item value="edit">編輯</ui-menu-item>
                  <ui-menu-item value="copy-link">複製連結</ui-menu-item>
                  <ui-menu-item value="archive">封存</ui-menu-item>
                  <ui-menu-separator></ui-menu-separator>
                  <ui-menu-item value="delete" destructive>刪除</ui-menu-item>
                </ui-menu-content>
              </ui-menu>
            </td>
          </tr>
          <tr data-slot="table-row">
            <td data-slot="table-cell">
              <ui-checkbox aria-label="選取 春季行銷活動"><ui-checkbox-indicator></ui-checkbox-indicator></ui-checkbox>
            </td>
            <td data-slot="table-cell">
              <div class="sc-projects-name">春季行銷活動<span data-slot="badge" data-size="md">12</span></div>
              <div class="sc-projects-meta">PRJ-2063 · 截止 03/01</div>
            </td>
            <td data-slot="table-cell">
              <span data-slot="tag" data-variant="tint" data-color="rose"><span data-slot="tag-action"><span data-slot="tag-label">行銷活動</span></span></span>
            </td>
            <td data-slot="table-cell">
              <div data-slot="avatar-group" data-variant="overlapping" aria-label="16 位成員">
                <ui-avatar data-color="orange"><ui-avatar-fallback>周</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="blue"><ui-avatar-fallback>謝</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="pink"><ui-avatar-fallback>郭</ui-avatar-fallback></ui-avatar>
                <ui-avatar data-color="purple"><ui-avatar-fallback>洪</ui-avatar-fallback></ui-avatar>
                <span data-slot="avatar-group-count">+12</span>
              </div>
            </td>
            <td data-slot="table-cell">
              <ui-progress>
                <ui-progress-track><ui-progress-indicator></ui-progress-indicator></ui-progress-track>
                <ui-progress-label>等待開始</ui-progress-label>
              </ui-progress>
            </td>
            <td data-slot="table-cell">
              <ui-menu modal="false">
                <ui-menu-trigger>
                  <ui-button><button type="button" data-variant="text" data-size="icon-lg" aria-label="春季行銷活動 的更多操作"></button></ui-button>
                </ui-menu-trigger>
                <ui-menu-content side="bottom" align="end" side-offset="8">
                  <ui-menu-item value="edit">編輯</ui-menu-item>
                  <ui-menu-item value="copy-link">複製連結</ui-menu-item>
                  <ui-menu-item value="archive">封存</ui-menu-item>
                  <ui-menu-separator></ui-menu-separator>
                  <ui-menu-item value="delete" destructive>刪除</ui-menu-item>
                </ui-menu-content>
              </ui-menu>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- 128 projects, 10 a page: 13 pages. -->
    <div data-slot="table-pagination">
      <ui-pagination page-count="13" default-page="1" aria-label="專案分頁">
        <ui-pagination-list
          ><ui-pagination-item><ui-pagination-first><button type="button" aria-label="第一頁"></button></ui-pagination-first></ui-pagination-item
          ><ui-pagination-item><ui-pagination-previous><button type="button" aria-label="上一頁"></button></ui-pagination-previous></ui-pagination-item
          ><ui-pagination-item><ui-pagination-link page="1"><button type="button">1</button></ui-pagination-link></ui-pagination-item
          ><ui-pagination-item><ui-pagination-link page="2"><button type="button">2</button></ui-pagination-link></ui-pagination-item
          ><ui-pagination-item><ui-pagination-link page="3"><button type="button">3</button></ui-pagination-link></ui-pagination-item
          ><ui-pagination-item><ui-pagination-link page="4"><button type="button">4</button></ui-pagination-link></ui-pagination-item
          ><ui-pagination-item><ui-pagination-link page="5"><button type="button">5</button></ui-pagination-link></ui-pagination-item
          ><ui-pagination-item><ui-pagination-ellipsis>…</ui-pagination-ellipsis></ui-pagination-item
          ><ui-pagination-item><ui-pagination-next><button type="button" aria-label="下一頁"></button></ui-pagination-next></ui-pagination-item
          ><ui-pagination-item><ui-pagination-last><button type="button" aria-label="最後一頁"></button></ui-pagination-last></ui-pagination-item
        ></ui-pagination-list>
      </ui-pagination>
      <form data-slot="table-pagination-jump">
        <label for="sc-projects-jump">前往第</label>
        <ui-input><input id="sc-projects-jump" name="page" inputmode="numeric" /></ui-input>
        <span>頁 / 共 13 頁</span>
      </form>
      <div data-slot="table-pagination-page-size">
        <ui-select default-value="10">
          <ui-select-trigger>
            <button type="button" aria-label="每頁筆數"><ui-select-value></ui-select-value></button>
          </ui-select-trigger>
          <ui-select-content side-offset="8">
            <ui-select-item value="10"><ui-select-item-text>10</ui-select-item-text></ui-select-item>
            <ui-select-item value="20"><ui-select-item-text>20</ui-select-item-text></ui-select-item>
            <ui-select-item value="50"><ui-select-item-text>50</ui-select-item-text></ui-select-item>
          </ui-select-content>
        </ui-select>
        <span>筆資料 / 頁</span>
      </div>
      <span data-slot="table-pagination-summary" aria-live="polite">第 1 - 10 筆，共 128 筆</span>
    </div>
  </section>

  <section data-slot="card">
    <div data-slot="card-header">
      <h2 data-slot="card-title">近期活動</h2>
      <div data-slot="card-action">
        <div data-slot="button-group" role="group" aria-label="切換週次">
          <ui-button><button type="button" data-theme="default">上一週</button></ui-button>
          <ui-button><button type="button" data-theme="default">本週</button></ui-button>
          <ui-button><button type="button" data-theme="default">下一週</button></ui-button>
        </div>
      </div>
    </div>
    <div data-slot="card-content" class="sc-projects-activity" aria-busy="true" aria-label="載入近期活動">
      <div data-slot="skeleton" data-shape="circle" class="sc-projects-activity-avatar"></div>
      <div class="sc-projects-activity-lines">
        <div data-slot="skeleton" class="sc-projects-activity-title"></div>
        <div data-slot="skeleton" class="sc-projects-activity-text"></div>
        <div data-slot="skeleton" class="sc-projects-activity-time"></div>
      </div>
    </div>
  </section>

  <ui-toolbar data-variant="batch" aria-label="批次操作">
    <ui-toolbar-group>
      <span data-slot="toolbar-count">已選 <strong>2</strong> 個</span>
    </ui-toolbar-group>
    <ui-toolbar-group
      ><ui-toolbar-button><button type="button">封存</button></ui-toolbar-button
      ><ui-toolbar-button><button type="button">移動</button></ui-toolbar-button
      ><ui-toolbar-button><button type="button">刪除</button></ui-toolbar-button
      ><ui-toolbar-separator></ui-toolbar-separator
      ><ui-toolbar-button><button type="button" aria-label="取消選取"></button></ui-toolbar-button
    ></ui-toolbar-group>
  </ui-toolbar>
</div>
`;document.addEventListener("submit",t=>{var n;const e=t.target;if(!(e instanceof HTMLFormElement)||!e.matches('.sc-projects [data-slot="table-pagination-jump"]'))return;t.preventDefault();const i=Number(new FormData(e).get("page")),a=(n=e.closest('[data-slot="table-pagination"]'))==null?void 0:n.querySelector("ui-pagination");i&&a&&(a.page=i)});export{ve as default};
