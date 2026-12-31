var T=t=>{throw TypeError(t)};var I=(t,e,n)=>e.has(t)||T("Cannot "+n);var h=(t,e,n)=>(I(t,e,"read from private field"),n?n.call(t):e.get(t)),$=(t,e,n)=>e.has(t)?T("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,n);import{d as q,a as K,p as R}from"./popover-BcdDi8wj.js";import{a as D,c as j,t as F}from"./toast-CG0GB-0g.js";import{c as f,r as W,e as p,w as r,t as m,p as g,u as P,s as N,q as y,a as w,v as B}from"./popup-BUfNaepC.js";import"./field-CnKf_Joj.js";import"./textarea-BgmQyUY_.js";import"./modal-attribute-Dq5xoPP_.js";import"./preload-helper-mx-T7EKx.js";import"./popup-slots-DpsDltVi.js";import"./sheet-BbSMAxum.js";import"./velocity-AIKieXAh.js";import"./pointer-CiBJMgOh.js";import"./field-CkqLRVl0.js";var L=["backdrop","content"],z=()=>({container:void 0});function H(t,e){p(t,"trigger",{tag:`${e}-trigger`,display:"contents",target:r}),p(t,"close",{tag:`${e}-close`,display:"contents",target:r,context:n=>n.hasAttribute("action")?{action:m(n)}:{}}),p(t,"shortcut",{tag:`${e}-shortcut`,context:n=>{var a;return{shortcut:((a=n.closest(`${e}-trigger`))==null?void 0:a.getAttribute("shortcut"))??void 0}}}),p(t,"backdrop",`${e}-backdrop`),p(t,"content",{tag:`${e}-content`,kinds:g}),p(t,"title",{tag:`${e}-title`,display:"block",render:P}),p(t,"description",{tag:`${e}-description`,display:"block",render(n){!n.hasAttribute("as-child")&&!n.hasAttribute("role")&&n.setAttribute("role","paragraph")}})}function G(){f(q,{root:{tag:"ui-dialog",display:"contents",kinds:g,defaults:{modal:!0,dismissible:!0,closeOnOutsidePress:B},properties:["persistentElements"],options:z,state:w,api:y,portal:N("ui-dialog-viewport",L)}}),H(q,"ui-dialog")}function J(){f(D,{root:{tag:"ui-alert-dialog",display:"contents",kinds:g,defaults:{dismissible:!0},properties:["persistentElements"],options:z,state:w,api:y,portal:{...W,slots:L}}}),H(D,"ui-alert-dialog")}var E=new WeakMap,A=new WeakMap,k=new WeakSet,S=new WeakMap,x=new WeakMap,b=t=>document.createElement(t);function C(t){const e=b(t),n=b("button");return n.setAttribute("type","button"),e.append(n),e}function Q(){const t=b("ui-toast"),e=b("div");e.append(b("ui-toast-title"),b("ui-toast-description")),t.append(e);const n=C("ui-toast-close");return k.add(n),t.append(C("ui-toast-action"),n),t}function U(t){const e=t.content.cloneNode(!0).querySelector("ui-toast");for(const n of e.querySelectorAll("ui-toast-close")){const a=r(n)??n;!a.childNodes.length&&!["aria-label","aria-labelledby","title"].some(d=>a.hasAttribute(d))&&k.add(n)}return e}var V=t=>(e,n)=>{var d,o,l;const a=t.closest("ui-toast");return a?(l=(o=(d=S.get(a))==null?void 0:d.cancel)==null?void 0:o.onCancel)==null?void 0:l.call(o,e,n):void 0};function X(t,e){var a,d;S.set(t,e);const n=[["ui-toast-title",e.title],["ui-toast-description",e.description],["ui-toast-action",(a=e.action)==null?void 0:a.label],["ui-toast-close",(d=e.cancel)==null?void 0:d.label]];for(const[o,l]of n)for(const u of t.querySelectorAll(o)){if(o==="ui-toast-close"&&!k.has(u))continue;const c=o==="ui-toast-action"||o==="ui-toast-close"?r(u)??u:u;(A.has(c)?A.get(c)===l:c.childNodes.length)||(u.hidden=l==null,c.replaceChildren(...l==null?[]:[l]),A.set(c,l))}}function M(t,e,n=!1){var c;const a=E.get(t);if(!a)return;const d=t.querySelector(":scope > template"),o=e.get().items,l=new Set(o.map(i=>i.toast.id));for(const[i,s]of a.toasts)l.has(i)||(a.toasts.delete(i),s.remove());let u=null;for(const{toast:i}of o){let s=a.toasts.get(i.id);s||(s=d?U(d):Q(),s.setAttribute("toast",i.id),a.toasts.set(i.id,s)),(n||S.get(s)!==i)&&(X(s,i),(c=t.renderToast)==null||c.call(t,i,s)),e.api.internal.label(i.id);const O=u?u.nextElementSibling:a.list.firstElementChild;O!==s&&a.list.insertBefore(s,O),u=s}}function Y(t,e){if(!E.has(t)){const n=document.createElement("ol");n.setAttribute("data-slot","toast-list"),t.append(n),E.set(t,{list:n,toasts:new Map})}return M(t,e,!0),e.subscribe(()=>M(t,e))}function Z(){f(F,{root:{tag:"ui-toast-region",self:"region",display:"block",kinds:{placed:null,label:null},properties:["renderToast"],options:t=>(x.has(t)||x.set(t,t.getAttribute("aria-label")??void 0),{placed:!t.hosted,label:x.get(t)}),api:["focus","pause","resume"],render:(t,e)=>Y(t,e)},toast:{tag:"ui-toast",slot:"root",display:"block",context:t=>({id:t.getAttribute("toast")??void 0}),render:t=>t.setAttribute("role","listitem")},title:{tag:"ui-toast-title",display:"block"},description:{tag:"ui-toast-description",display:"block"},action:{tag:"ui-toast-action",defaults:{dismiss:!0},display:"contents",target:r,context:t=>({onAction:t.hasAttribute("action")?m(t):void 0})},close:{tag:"ui-toast-close",display:"contents",target:r,context:t=>({action:k.has(t)?V(t):t.hasAttribute("action")?m(t):void 0})}})}var _=j;J();G();var tt={...W,slots:["backdrop","viewport"]};function et(){f(K,{root:{tag:"ui-drawer",display:"contents",kinds:g,defaults:{modal:!0,dismissible:!0,closeOnOutsidePress:B,expandOnScroll:!0},properties:["persistentElements"],options:()=>({container:void 0}),state:{...w,snapPoint:{get:t=>t.getSnapPoint(),set:(t,e)=>t.setSnapPoint(e)}},api:[...y,"getSnapPoint","setSnapPoint"],portal:tt},trigger:{tag:"ui-drawer-trigger",display:"contents",target:r},close:{tag:"ui-drawer-close",display:"contents",target:r,context:t=>t.hasAttribute("action")?{action:m(t)}:{}},shortcut:{tag:"ui-drawer-shortcut",context:t=>{var e;return{shortcut:((e=t.closest("ui-drawer-trigger"))==null?void 0:e.getAttribute("shortcut"))??void 0}}},backdrop:"ui-drawer-backdrop",viewport:"ui-drawer-viewport",content:{tag:"ui-drawer-content",kinds:g,render(t){var n;if(((n=t.parentElement)==null?void 0:n.localName)==="ui-drawer-viewport")return;const e=t.ownerDocument.createElement("ui-drawer-viewport");t.before(e),e.append(t)}},handle:{tag:"ui-drawer-handle",display:"contents",target:r},outlet:{tag:"ui-drawer-outlet",display:"block"},title:{tag:"ui-drawer-title",display:"block",render:P},description:{tag:"ui-drawer-description",display:"block",render(t){!t.hasAttribute("as-child")&&!t.hasAttribute("role")&&t.setAttribute("role","paragraph")}}})}et();var nt="ui-popover";function at(){f(R,{root:{tag:nt,display:"contents",defaults:{dismissible:!0},kinds:g,options:()=>({container:void 0}),state:w,api:y,portal:N("ui-popover-viewport")},trigger:{tag:"ui-popover-trigger",display:"contents",target:r},close:{tag:"ui-popover-close",display:"contents",target:r},shortcut:{tag:"ui-popover-shortcut",context:t=>{var e;return{shortcut:((e=t.closest("ui-popover-trigger"))==null?void 0:e.getAttribute("shortcut"))??void 0}}},content:{tag:"ui-popover-content",kinds:g},title:{tag:"ui-popover-title",display:"block",render:P},description:{tag:"ui-popover-description",display:"block",render(t){!t.hasAttribute("as-child")&&!t.hasAttribute("role")&&t.setAttribute("role","paragraph")}},arrow:{tag:"ui-popover-arrow",display:"block"}})}at();Z();const mt=`<div class="sc-dialogs">
  <header class="sc-dialogs-header">
    <div>
      <h1 class="sc-dialogs-title">專案</h1>
      <p class="sc-dialogs-subtitle">
        4 個專案・團隊空間「產品設計部」
      </p>
    </div>
    <div class="sc-dialogs-actions">
      <ui-popover default-open>
        <ui-popover-trigger>
          <ui-button
            ><button type="button" data-theme="default">
              分享
            </button></ui-button
          >
        </ui-popover-trigger>
        <ui-popover-content
          side="bottom"
          align="end"
          side-offset="8"
          class="sc-dialogs-popover"
        >
          <ui-popover-arrow></ui-popover-arrow>
          <ui-popover-title>分享連結</ui-popover-title>
          <ui-popover-description
            >知道連結的團隊成員都能檢視這份專案清單。</ui-popover-description
          >
          <div class="sc-dialogs-share-row">
            <ui-input
              ><input
                readonly
                aria-label="專案清單連結"
                value="vital.design/p/8f3k2q"
            /></ui-input>
            <ui-button
              ><button type="button" data-theme="primary">
                複製連結
              </button></ui-button
            >
          </div>
        </ui-popover-content>
      </ui-popover>
      <ui-button
        ><button type="button" data-theme="primary">
          新增專案
        </button></ui-button
      >
    </div>
  </header>

  <table class="sc-dialogs-table">
    <thead>
      <tr>
        <th>專案名稱</th>
        <th>負責人</th>
        <th>狀態</th>
        <th>更新時間</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>官網改版</td>
        <td>林佳穎</td>
        <td>
          <span data-slot="tag" data-variant="tint" data-color="blue"
            >進行中</span
          >
        </td>
        <td>11 月 26 日</td>
      </tr>
      <tr>
        <td>行動 App</td>
        <td>陳冠宇</td>
        <td>
          <span data-slot="tag" data-variant="tint" data-color="gold"
            >測試中</span
          >
        </td>
        <td>11 月 25 日</td>
      </tr>
      <tr>
        <td>年度報告</td>
        <td>王怡君</td>
        <td>
          <span data-slot="tag" data-variant="tint">已封存</span>
        </td>
        <td>11 月 20 日</td>
      </tr>
      <tr>
        <td>客服中心</td>
        <td>張書豪</td>
        <td>
          <span data-slot="tag" data-variant="tint" data-color="blue"
            >進行中</span
          >
        </td>
        <td>11 月 18 日</td>
      </tr>
    </tbody>
  </table>

  <ui-dialog default-open>
    <ui-dialog-backdrop></ui-dialog-backdrop>
    <ui-dialog-content
      inline
      initial-focus="none"
      data-size="small"
      class="sc-dialogs-edit"
    >
      <div data-slot="dialog-header">
        <ui-dialog-title>編輯專案</ui-dialog-title>
      </div>
      <div data-slot="dialog-body">
        <div data-slot="field-group">
          <ui-field name="name">
            <ui-field-label>專案名稱</ui-field-label>
            <ui-input><input required value="官網改版" /></ui-input>
          </ui-field>
          <ui-field name="description">
            <ui-field-label>說明</ui-field-label>
            <ui-textarea>
              <textarea rows="3">
2027 年第一季上線，含品牌視覺與產品頁改版。</textarea
              >
            </ui-textarea>
          </ui-field>
        </div>
      </div>
      <div data-slot="dialog-footer">
        <ui-dialog-close
          ><ui-button
            ><button type="button" data-theme="default">
              取消
            </button></ui-button
          ></ui-dialog-close
        >
        <ui-button
          ><button type="button" data-theme="primary">
            儲存
          </button></ui-button
        >
      </div>
      <ui-dialog-close
        ><button type="button" aria-label="關閉"></button
      ></ui-dialog-close>
    </ui-dialog-content>
  </ui-dialog>

  <ui-alert-dialog default-open>
    <ui-alert-dialog-content
      inline
      initial-focus="none"
      class="sc-dialogs-delete"
    >
      <div data-slot="dialog-header">
        <ui-alert-dialog-title
          >刪除「行動 App」？</ui-alert-dialog-title
        >
      </div>
      <div data-slot="dialog-body">
        <ui-alert-dialog-description
          >專案與 12
          份文件會一起刪除，無法復原。</ui-alert-dialog-description
        >
      </div>
      <div data-slot="dialog-footer">
        <ui-alert-dialog-close
          ><ui-button
            ><button type="button" data-theme="default">
              取消
            </button></ui-button
          ></ui-alert-dialog-close
        >
        <ui-alert-dialog-close value="confirm"
          ><ui-button
            ><button type="button" data-theme="dangerous">
              刪除
            </button></ui-button
          ></ui-alert-dialog-close
        >
      </div>
    </ui-alert-dialog-content>
  </ui-alert-dialog>

  <!-- A side panel beside the list: non-modal, no backdrop. scene.css places
       it at the right of the scene, under the 分享 popover. -->
  <ui-drawer default-open side="right" modal="false">
    <ui-drawer-content initial-focus="none" class="sc-dialogs-sheet">
      <div data-slot="sheet-header">
        <ui-drawer-title>官網改版</ui-drawer-title>
        <ui-drawer-description
          >專案詳情・11 月 26 日更新</ui-drawer-description
        >
      </div>
      <div data-slot="sheet-body">
        <dl class="sc-dialogs-fields">
          <div>
            <dt>負責人</dt>
            <dd>林佳穎</dd>
          </div>
          <div>
            <dt>狀態</dt>
            <dd>
              <span
                data-slot="tag"
                data-variant="tint"
                data-color="blue"
                >進行中</span
              >
            </dd>
          </div>
          <div>
            <dt>預計上線</dt>
            <dd>2027 年第一季</dd>
          </div>
          <div>
            <dt>說明</dt>
            <dd>含品牌視覺與產品頁改版。</dd>
          </div>
        </dl>
      </div>
      <div data-slot="sheet-footer">
        <ui-button
          ><button
            type="button"
            data-variant="text"
            data-theme="alarm"
          >
            刪除專案
          </button></ui-button
        >
        <ui-button
          ><button type="button" data-theme="default">
            開啟完整頁面
          </button></ui-button
        >
      </div>
      <ui-drawer-close
        ><button type="button" aria-label="關閉"></button
      ></ui-drawer-close>
    </ui-drawer-content>
  </ui-drawer>

  <sc-dialogs-toaster>
    <ui-toast-region side="top" align="center" aria-label="通知">
      <template>
        <ui-toast
          ><span data-slot="toast-icon"></span
          ><ui-toast-title></ui-toast-title
        ></ui-toast>
      </template>
    </ui-toast-region>
  </sc-dialogs-toaster>
</div>
`;var v;class ot extends HTMLElement{constructor(){super(...arguments);$(this,v,_())}connectedCallback(){const n=this.querySelector("ui-toast-region");n&&(customElements.upgrade(n),n.toaster=h(this,v),h(this,v).success("已封存「年度報告」",{duration:1/0}))}disconnectedCallback(){h(this,v).dismiss()}}v=new WeakMap;customElements.get("sc-dialogs-toaster")||customElements.define("sc-dialogs-toaster",ot);export{mt as default};
