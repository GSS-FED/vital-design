const tt=Symbol.for("yaml.alias"),Re=Symbol.for("yaml.document"),G=Symbol.for("yaml.map"),xt=Symbol.for("yaml.pair"),M=Symbol.for("yaml.scalar"),oe=Symbol.for("yaml.seq"),V=Symbol.for("yaml.node.type"),re=s=>!!s&&typeof s=="object"&&s[V]===tt,Le=s=>!!s&&typeof s=="object"&&s[V]===Re,be=s=>!!s&&typeof s=="object"&&s[V]===G,D=s=>!!s&&typeof s=="object"&&s[V]===xt,I=s=>!!s&&typeof s=="object"&&s[V]===M,ye=s=>!!s&&typeof s=="object"&&s[V]===oe;function O(s){if(s&&typeof s=="object")switch(s[V]){case G:case oe:return!0}return!1}function C(s){if(s&&typeof s=="object")switch(s[V]){case tt:case G:case M:case oe:return!0}return!1}const pn=s=>(I(s)||O(s))&&!!s.anchor,J=Symbol("break visit"),gn=Symbol("skip children"),fe=Symbol("remove node");function W(s,e){const t=mn(e);Le(s)?Z(null,s.contents,t,Object.freeze([s]))===fe&&(s.contents=null):Z(null,s,t,Object.freeze([]))}W.BREAK=J;W.SKIP=gn;W.REMOVE=fe;function Z(s,e,t,n){const i=bn(s,e,t,n);if(C(i)||D(i))return yn(s,n,i),Z(s,i,t,n);if(typeof i!="symbol"){if(O(e)){n=Object.freeze(n.concat(e));for(let a=0;a<e.items.length;++a){const o=Z(a,e.items[a],t,n);if(typeof o=="number")a=o-1;else{if(o===J)return J;o===fe&&(e.items.splice(a,1),a-=1)}}}else if(D(e)){n=Object.freeze(n.concat(e));const a=Z("key",e.key,t,n);if(a===J)return J;a===fe&&(e.key=null);const o=Z("value",e.value,t,n);if(o===J)return J;o===fe&&(e.value=null)}}return i}function mn(s){return typeof s=="object"&&(s.Collection||s.Node||s.Value)?Object.assign({Alias:s.Node,Map:s.Node,Scalar:s.Node,Seq:s.Node},s.Value&&{Map:s.Value,Scalar:s.Value,Seq:s.Value},s.Collection&&{Map:s.Collection,Seq:s.Collection},s):s}function bn(s,e,t,n){var i,a,o,r,l;if(typeof t=="function")return t(s,e,n);if(be(e))return(i=t.Map)==null?void 0:i.call(t,s,e,n);if(ye(e))return(a=t.Seq)==null?void 0:a.call(t,s,e,n);if(D(e))return(o=t.Pair)==null?void 0:o.call(t,s,e,n);if(I(e))return(r=t.Scalar)==null?void 0:r.call(t,s,e,n);if(re(e))return(l=t.Alias)==null?void 0:l.call(t,s,e,n)}function yn(s,e,t){const n=e[e.length-1];if(O(n))n.items[s]=t;else if(D(n))s==="key"?n.key=t:n.value=t;else if(Le(n))n.contents=t;else{const i=re(n)?"alias":"scalar";throw new Error(`Cannot replace node with ${i} parent`)}}const wn={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},kn=s=>s.replace(/[!,[\]{}]/g,e=>wn[e]);class E{constructor(e,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},E.defaultYaml,e),this.tags=Object.assign({},E.defaultTags,t)}clone(){const e=new E(this.yaml,this.tags);return e.docStart=this.docStart,e}atDocument(){const e=new E(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:E.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},E.defaultTags);break}return e}add(e,t){this.atNextDocument&&(this.yaml={explicit:E.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},E.defaultTags),this.atNextDocument=!1);const n=e.trim().split(/[ \t]+/),i=n.shift();switch(i){case"%TAG":{if(n.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),n.length<2))return!1;const[a,o]=n;return this.tags[a]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,n.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;const[a]=n;if(a==="1.1"||a==="1.2")return this.yaml.version=a,!0;{const o=/^\d+\.\d+$/.test(a);return t(6,`Unsupported YAML version ${a}`,o),!1}}default:return t(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e==="!")return"!";if(e[0]!=="!")return t(`Not a valid tag: ${e}`),null;if(e[1]==="<"){const o=e.slice(2,-1);return o==="!"||o==="!!"?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==">"&&t("Verbatim tags must end with a >"),o)}const[,n,i]=e.match(/^(.*!)([^!]*)$/s);i||t(`The ${e} tag has no suffix`);const a=this.tags[n];if(a)try{return a+decodeURIComponent(i)}catch(o){return t(String(o)),null}return n==="!"?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(const[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+kn(e.substring(n.length));return e[0]==="!"?e:`!<${e}>`}toString(e){const t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],n=Object.entries(this.tags);let i;if(e&&n.length>0&&C(e.contents)){const a={};W(e.contents,(o,r)=>{C(r)&&r.tag&&(a[r.tag]=!0)}),i=Object.keys(a)}else i=[];for(const[a,o]of n)a==="!!"&&o==="tag:yaml.org,2002:"||(!e||i.some(r=>r.startsWith(o)))&&t.push(`%TAG ${a} ${o}`);return t.join(`
`)}}E.defaultYaml={explicit:!1,version:"1.2"};E.defaultTags={"!!":"tag:yaml.org,2002:"};function Et(s){if(/[\x00-\x19\s,[\]{}]/.test(s)){const t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(s)}`;throw new Error(t)}return!0}function $t(s){const e=new Set;return W(s,{Value(t,n){n.anchor&&e.add(n.anchor)}}),e}function Bt(s,e){for(let t=1;;++t){const n=`${s}${t}`;if(!e.has(n))return n}}function vn(s,e){const t=[],n=new Map;let i=null;return{onAnchor:a=>{t.push(a),i||(i=$t(s));const o=Bt(e,i);return i.add(o),o},setAnchors:()=>{for(const a of t){const o=n.get(a);if(typeof o=="object"&&o.anchor&&(I(o.node)||O(o.node)))o.node.anchor=o.anchor;else{const r=new Error("Failed to resolve repeated object (this should not happen)");throw r.source=a,r}}},sourceObjects:n}}function ee(s,e,t,n){if(n&&typeof n=="object")if(Array.isArray(n))for(let i=0,a=n.length;i<a;++i){const o=n[i],r=ee(s,n,String(i),o);r===void 0?delete n[i]:r!==o&&(n[i]=r)}else if(n instanceof Map)for(const i of Array.from(n.keys())){const a=n.get(i),o=ee(s,n,i,a);o===void 0?n.delete(i):o!==a&&n.set(i,o)}else if(n instanceof Set)for(const i of Array.from(n)){const a=ee(s,n,i,i);a===void 0?n.delete(i):a!==i&&(n.delete(i),n.add(a))}else for(const[i,a]of Object.entries(n)){const o=ee(s,n,i,a);o===void 0?delete n[i]:o!==a&&(n[i]=o)}return s.call(e,t,n)}function q(s,e,t){if(Array.isArray(s))return s.map((n,i)=>q(n,String(i),t));if(s&&typeof s.toJSON=="function"){if(!t||!pn(s))return s.toJSON(e,t);const n={aliasCount:0,count:1,res:void 0};t.anchors.set(s,n),t.onCreate=a=>{n.res=a,delete t.onCreate};const i=s.toJSON(e,t);return t.onCreate&&t.onCreate(i),i}return typeof s=="bigint"&&!(t!=null&&t.keep)?Number(s):s}class nt{constructor(e){Object.defineProperty(this,V,{value:e})}clone(){const e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:i,reviver:a}={}){if(!Le(e))throw new TypeError("A document argument is required");const o={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n=="number"?n:100},r=q(this,"",o);if(typeof i=="function")for(const{count:l,res:c}of o.anchors.values())i(c,l);return typeof a=="function"?ee(a,{"":r},"",r):r}}class st extends nt{constructor(e){super(tt),this.source=e,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(e){let t;return W(e,{Node:(n,i)=>{if(i===this)return W.BREAK;i.anchor===this.source&&(t=i)}}),t}toJSON(e,t){if(!t)return{source:this.source};const{anchors:n,doc:i,maxAliasCount:a}=t,o=this.resolve(i);if(!o){const l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let r=n.get(o);if(r||(q(o,null,t),r=n.get(o)),!r||r.res===void 0){const l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(a>=0&&(r.count+=1,r.aliasCount===0&&(r.aliasCount=Te(i,o,n)),r.count*r.aliasCount>a)){const l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return r.res}toString(e,t,n){const i=`*${this.source}`;if(e){if(Et(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){const a=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(a)}if(e.implicitKey)return`${i} `}return i}}function Te(s,e,t){if(re(e)){const n=e.resolve(s),i=t&&n&&t.get(n);return i?i.count*i.aliasCount:0}else if(O(e)){let n=0;for(const i of e.items){const a=Te(s,i,t);a>n&&(n=a)}return n}else if(D(e)){const n=Te(s,e.key,t),i=Te(s,e.value,t);return Math.max(n,i)}return 1}const qt=s=>!s||typeof s!="function"&&typeof s!="object";class N extends nt{constructor(e){super(M),this.value=e}toJSON(e,t){return t!=null&&t.keep?this.value:q(this.value,e,t)}toString(){return String(this.value)}}N.BLOCK_FOLDED="BLOCK_FOLDED";N.BLOCK_LITERAL="BLOCK_LITERAL";N.PLAIN="PLAIN";N.QUOTE_DOUBLE="QUOTE_DOUBLE";N.QUOTE_SINGLE="QUOTE_SINGLE";const Sn="tag:yaml.org,2002:";function Nn(s,e,t){if(e){const n=t.filter(a=>a.tag===e),i=n.find(a=>!a.format)??n[0];if(!i)throw new Error(`Tag ${e} not found`);return i}return t.find(n=>{var i;return((i=n.identify)==null?void 0:i.call(n,s))&&!n.format})}function ge(s,e,t){var d,f,h;if(Le(s)&&(s=s.contents),C(s))return s;if(D(s)){const m=(f=(d=t.schema[G]).createNode)==null?void 0:f.call(d,t.schema,null,t);return m.items.push(s),m}(s instanceof String||s instanceof Number||s instanceof Boolean||typeof BigInt<"u"&&s instanceof BigInt)&&(s=s.valueOf());const{aliasDuplicateObjects:n,onAnchor:i,onTagObj:a,schema:o,sourceObjects:r}=t;let l;if(n&&s&&typeof s=="object"){if(l=r.get(s),l)return l.anchor||(l.anchor=i(s)),new st(l.anchor);l={anchor:null,node:null},r.set(s,l)}e!=null&&e.startsWith("!!")&&(e=Sn+e.slice(2));let c=Nn(s,e,o.tags);if(!c){if(s&&typeof s.toJSON=="function"&&(s=s.toJSON()),!s||typeof s!="object"){const m=new N(s);return l&&(l.node=m),m}c=s instanceof Map?o[G]:Symbol.iterator in Object(s)?o[oe]:o[G]}a&&(a(c),delete t.onTagObj);const p=c!=null&&c.createNode?c.createNode(t.schema,s,t):typeof((h=c==null?void 0:c.nodeClass)==null?void 0:h.from)=="function"?c.nodeClass.from(t.schema,s,t):new N(s);return e?p.tag=e:c.default||(p.tag=c.tag),l&&(l.node=p),p}function Oe(s,e,t){let n=t;for(let i=e.length-1;i>=0;--i){const a=e[i];if(typeof a=="number"&&Number.isInteger(a)&&a>=0){const o=[];o[a]=n,n=o}else n=new Map([[a,n]])}return ge(n,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:s,sourceObjects:new Map})}const ue=s=>s==null||typeof s=="object"&&!!s[Symbol.iterator]().next().done;class Vt extends nt{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){const t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(n=>C(n)||D(n)?n.clone(e):n),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(ue(e))this.add(t);else{const[n,...i]=e,a=this.get(n,!0);if(O(a))a.addIn(i,t);else if(a===void 0&&this.schema)this.set(n,Oe(this.schema,i,t));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`)}}deleteIn(e){const[t,...n]=e;if(n.length===0)return this.delete(t);const i=this.get(t,!0);if(O(i))return i.deleteIn(n);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){const[n,...i]=e,a=this.get(n,!0);return i.length===0?!t&&I(a)?a.value:a:O(a)?a.getIn(i,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!D(t))return!1;const n=t.value;return n==null||e&&I(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){const[t,...n]=e;if(n.length===0)return this.has(t);const i=this.get(t,!0);return O(i)?i.hasIn(n):!1}setIn(e,t){const[n,...i]=e;if(i.length===0)this.set(n,t);else{const a=this.get(n,!0);if(O(a))a.setIn(i,t);else if(a===void 0&&this.schema)this.set(n,Oe(this.schema,i,t));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`)}}}const Pn=s=>s.replace(/^(?!$)(?: $)?/gm,"#");function K(s,e){return/^\n+$/.test(s)?s.substring(1):e?s.replace(/^(?! *$)/gm,e):s}const Y=(s,e,t)=>s.endsWith(`
`)?K(t,e):t.includes(`
`)?`
`+K(t,e):(s.endsWith(" ")?"":" ")+t,jt="flow",We="block",Ie="quoted";function xe(s,e,t="flow",{indentAtStart:n,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:r}={}){if(!i||i<0)return s;i<a&&(a=0);const l=Math.max(1+a,1+i-e.length);if(s.length<=l)return s;const c=[],p={};let d=i-e.length;typeof n=="number"&&(n>i-Math.max(2,a)?c.push(0):d=i-n);let f,h,m=!1,u=-1,g=-1,y=-1;t===We&&(u=bt(s,u,e.length),u!==-1&&(d=u+l));for(let S;S=s[u+=1];){if(t===Ie&&S==="\\"){switch(g=u,s[u+1]){case"x":u+=3;break;case"u":u+=5;break;case"U":u+=9;break;default:u+=1}y=u}if(S===`
`)t===We&&(u=bt(s,u,e.length)),d=u+e.length+l,f=void 0;else{if(S===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){const k=s[u+1];k&&k!==" "&&k!==`
`&&k!=="	"&&(f=u)}if(u>=d)if(f)c.push(f),d=f+l,f=void 0;else if(t===Ie){for(;h===" "||h==="	";)h=S,S=s[u+=1],m=!0;const k=u>y+1?u-2:g-1;if(p[k])return s;c.push(k),p[k]=!0,d=k+l,f=void 0}else m=!0}h=S}if(m&&r&&r(),c.length===0)return s;o&&o();let w=s.slice(0,c[0]);for(let S=0;S<c.length;++S){const k=c[S],P=c[S+1]||s.length;k===0?w=`
${e}${s.slice(0,P)}`:(t===Ie&&p[k]&&(w+=`${s[k]}\\`),w+=`
${e}${s.slice(k+1,P)}`)}return w}function bt(s,e,t){let n=e,i=e+1,a=s[i];for(;a===" "||a==="	";)if(e<i+t)a=s[++e];else{do a=s[++e];while(a&&a!==`
`);n=e,i=e+1,a=s[i]}return n}const Ee=(s,e)=>({indentAtStart:e?s.indent.length:s.indentAtStart,lineWidth:s.options.lineWidth,minContentWidth:s.options.minContentWidth}),$e=s=>/^(%|---|\.\.\.)/m.test(s);function Tn(s,e,t){if(!e||e<0)return!1;const n=e-t,i=s.length;if(i<=n)return!1;for(let a=0,o=0;a<i;++a)if(s[a]===`
`){if(a-o>n)return!0;if(o=a+1,i-o<=n)return!1}return!0}function pe(s,e){const t=JSON.stringify(s);if(e.options.doubleQuotedAsJSON)return t;const{implicitKey:n}=e,i=e.options.doubleQuotedMinMultiLineLength,a=e.indent||($e(s)?"  ":"");let o="",r=0;for(let l=0,c=t[l];c;c=t[++l])if(c===" "&&t[l+1]==="\\"&&t[l+2]==="n"&&(o+=t.slice(r,l)+"\\ ",l+=1,r=l,c="\\"),c==="\\")switch(t[l+1]){case"u":{o+=t.slice(r,l);const p=t.substr(l+2,4);switch(p){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:p.substr(0,2)==="00"?o+="\\x"+p.substr(2):o+=t.substr(l,6)}l+=5,r=l+1}break;case"n":if(n||t[l+2]==='"'||t.length<i)l+=1;else{for(o+=t.slice(r,l)+`

`;t[l+2]==="\\"&&t[l+3]==="n"&&t[l+4]!=='"';)o+=`
`,l+=2;o+=a,t[l+2]===" "&&(o+="\\"),l+=1,r=l+1}break;default:l+=1}return o=r?o+t.slice(r):t,n?o:xe(o,a,Ie,Ee(e,!1))}function ze(s,e){if(e.options.singleQuote===!1||e.implicitKey&&s.includes(`
`)||/[ \t]\n|\n[ \t]/.test(s))return pe(s,e);const t=e.indent||($e(s)?"  ":""),n="'"+s.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return e.implicitKey?n:xe(n,t,jt,Ee(e,!1))}function te(s,e){const{singleQuote:t}=e.options;let n;if(t===!1)n=pe;else{const i=s.includes('"'),a=s.includes("'");i&&!a?n=ze:a&&!i?n=pe:n=t?ze:pe}return n(s,e)}let He;try{He=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{He=/\n+(?!\n|$)/g}function Ae({comment:s,type:e,value:t},n,i,a){const{blockQuote:o,commentString:r,lineWidth:l}=n.options;if(!o||/\n[\t ]+$/.test(t)||/^\s*$/.test(t))return te(t,n);const c=n.indent||(n.forceBlockIndent||$e(t)?"  ":""),p=o==="literal"?!0:o==="folded"||e===N.BLOCK_FOLDED?!1:e===N.BLOCK_LITERAL?!0:!Tn(t,l,c.length);if(!t)return p?`|
`:`>
`;let d,f;for(f=t.length;f>0;--f){const v=t[f-1];if(v!==`
`&&v!=="	"&&v!==" ")break}let h=t.substring(f);const m=h.indexOf(`
`);m===-1?d="-":t===h||m!==h.length-1?(d="+",a&&a()):d="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(He,`$&${c}`));let u=!1,g,y=-1;for(g=0;g<t.length;++g){const v=t[g];if(v===" ")u=!0;else if(v===`
`)y=g;else break}let w=t.substring(0,y<g?y+1:g);w&&(t=t.substring(w.length),w=w.replace(/\n+/g,`$&${c}`));let k=(p?"|":">")+(u?c?"2":"1":"")+d;if(s&&(k+=" "+r(s.replace(/ ?[\r\n]+/g," ")),i&&i()),p)return t=t.replace(/\n+/g,`$&${c}`),`${k}
${c}${w}${t}${h}`;t=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`);const P=xe(`${w}${t}${h}`,c,We,Ee(n,!0));return`${k}
${c}${P}`}function In(s,e,t,n){const{type:i,value:a}=s,{actualString:o,implicitKey:r,indent:l,indentStep:c,inFlow:p}=e;if(r&&a.includes(`
`)||p&&/[[\]{},]/.test(a))return te(a,e);if(!a||/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return r||p||!a.includes(`
`)?te(a,e):Ae(s,e,t,n);if(!r&&!p&&i!==N.PLAIN&&a.includes(`
`))return Ae(s,e,t,n);if($e(a)){if(l==="")return e.forceBlockIndent=!0,Ae(s,e,t,n);if(r&&l===c)return te(a,e)}const d=a.replace(/\n+/g,`$&
${l}`);if(o){const f=u=>{var g;return u.default&&u.tag!=="tag:yaml.org,2002:str"&&((g=u.test)==null?void 0:g.test(d))},{compat:h,tags:m}=e.doc.schema;if(m.some(f)||h!=null&&h.some(f))return te(a,e)}return r?d:xe(d,l,jt,Ee(e,!1))}function it(s,e,t,n){const{implicitKey:i,inFlow:a}=e,o=typeof s.value=="string"?s:Object.assign({},s,{value:String(s.value)});let{type:r}=s;r!==N.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(r=N.QUOTE_DOUBLE);const l=p=>{switch(p){case N.BLOCK_FOLDED:case N.BLOCK_LITERAL:return i||a?te(o.value,e):Ae(o,e,t,n);case N.QUOTE_DOUBLE:return pe(o.value,e);case N.QUOTE_SINGLE:return ze(o.value,e);case N.PLAIN:return In(o,e,t,n);default:return null}};let c=l(r);if(c===null){const{defaultKeyType:p,defaultStringType:d}=e.options,f=i&&p||d;if(c=l(f),c===null)throw new Error(`Unsupported default string type ${f}`)}return c}function _t(s,e){const t=Object.assign({blockQuote:!0,commentString:Pn,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trueStr:"true",verifyAliasOrder:!0},s.schema.toStringOptions,e);let n;switch(t.collectionStyle){case"block":n=!1;break;case"flow":n=!0;break;default:n=null}return{anchors:new Set,doc:s,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:n,options:t}}function An(s,e){var i;if(e.tag){const a=s.filter(o=>o.tag===e.tag);if(a.length>0)return a.find(o=>o.format===e.format)??a[0]}let t,n;if(I(e)){n=e.value;const a=s.filter(o=>{var r;return(r=o.identify)==null?void 0:r.call(o,n)});t=a.find(o=>o.format===e.format)??a.find(o=>!o.format)}else n=e,t=s.find(a=>a.nodeClass&&n instanceof a.nodeClass);if(!t){const a=((i=n==null?void 0:n.constructor)==null?void 0:i.name)??typeof n;throw new Error(`Tag not resolved for ${a} value`)}return t}function On(s,e,{anchors:t,doc:n}){if(!n.directives)return"";const i=[],a=(I(s)||O(s))&&s.anchor;a&&Et(a)&&(t.add(a),i.push(`&${a}`));const o=s.tag?s.tag:e.default?null:e.tag;return o&&i.push(n.directives.tagString(o)),i.join(" ")}function ie(s,e,t,n){var l;if(D(s))return s.toString(e,t,n);if(re(s)){if(e.doc.directives)return s.toString(e);if((l=e.resolvedAliases)!=null&&l.has(s))throw new TypeError("Cannot stringify circular structure without alias nodes");e.resolvedAliases?e.resolvedAliases.add(s):e.resolvedAliases=new Set([s]),s=s.resolve(e.doc)}let i;const a=C(s)?s:e.doc.createNode(s,{onTagObj:c=>i=c});i||(i=An(e.doc.schema.tags,a));const o=On(a,i,e);o.length>0&&(e.indentAtStart=(e.indentAtStart??0)+o.length+1);const r=typeof i.stringify=="function"?i.stringify(a,e,t,n):I(a)?it(a,e,t,n):a.toString(e,t,n);return o?I(a)||r[0]==="{"||r[0]==="["?`${o} ${r}`:`${o}
${e.indent}${r}`:r}function Dn({key:s,value:e},t,n,i){const{allNullValues:a,doc:o,indent:r,indentStep:l,options:{commentString:c,indentSeq:p,simpleKeys:d}}=t;let f=C(s)&&s.comment||null;if(d){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(O(s)||!C(s)&&typeof s=="object"){const A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let h=!d&&(!s||f&&e==null&&!t.inFlow||O(s)||(I(s)?s.type===N.BLOCK_FOLDED||s.type===N.BLOCK_LITERAL:typeof s=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(d||!a),indent:r+l});let m=!1,u=!1,g=ie(s,t,()=>m=!0,()=>u=!0);if(!h&&!t.inFlow&&g.length>1024){if(d)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(a||e==null)return m&&n&&n(),g===""?"?":h?`? ${g}`:g}else if(a&&!d||e==null&&h)return g=`? ${g}`,f&&!m?g+=Y(g,t.indent,c(f)):u&&i&&i(),g;m&&(f=null),h?(f&&(g+=Y(g,t.indent,c(f))),g=`? ${g}
${r}:`):(g=`${g}:`,f&&(g+=Y(g,t.indent,c(f))));let y,w,S;C(e)?(y=!!e.spaceBefore,w=e.commentBefore,S=e.comment):(y=!1,w=null,S=null,e&&typeof e=="object"&&(e=o.createNode(e))),t.implicitKey=!1,!h&&!f&&I(e)&&(t.indentAtStart=g.length+1),u=!1,!p&&l.length>=2&&!t.inFlow&&!h&&ye(e)&&!e.flow&&!e.tag&&!e.anchor&&(t.indent=t.indent.substring(2));let k=!1;const P=ie(e,t,()=>k=!0,()=>u=!0);let v=" ";if(f||y||w){if(v=y?`
`:"",w){const A=c(w);v+=`
${K(A,t.indent)}`}P===""&&!t.inFlow?v===`
`&&(v=`

`):v+=`
${t.indent}`}else if(!h&&O(e)){const A=P[0],b=P.indexOf(`
`),L=b!==-1,F=t.inFlow??e.flow??e.items.length===0;if(L||!F){let H=!1;if(L&&(A==="&"||A==="!")){let x=P.indexOf(" ");A==="&"&&x!==-1&&x<b&&P[x+1]==="!"&&(x=P.indexOf(" ",x+1)),(x===-1||b<x)&&(H=!0)}H||(v=`
${t.indent}`)}}else(P===""||P[0]===`
`)&&(v="");return g+=v+P,t.inFlow?k&&n&&n():S&&!k?g+=Y(g,t.indent,c(S)):u&&i&&i(),g}function Kt(s,e){(s==="debug"||s==="warn")&&(typeof process<"u"&&process.emitWarning?process.emitWarning(e):console.warn(e))}const yt="<<";function Mt(s,e,{key:t,value:n}){if(s!=null&&s.doc.schema.merge&&Cn(t))if(n=re(n)?n.resolve(s.doc):n,ye(n))for(const i of n.items)Me(s,e,i);else if(Array.isArray(n))for(const i of n)Me(s,e,i);else Me(s,e,n);else{const i=q(t,"",s);if(e instanceof Map)e.set(i,q(n,i,s));else if(e instanceof Set)e.add(i);else{const a=Ln(t,i,s),o=q(n,a,s);a in e?Object.defineProperty(e,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):e[a]=o}}return e}const Cn=s=>s===yt||I(s)&&s.value===yt&&(!s.type||s.type===N.PLAIN);function Me(s,e,t){const n=s&&re(t)?t.resolve(s.doc):t;if(!be(n))throw new Error("Merge sources must be maps or map aliases");const i=n.toJSON(null,s,Map);for(const[a,o]of i)e instanceof Map?e.has(a)||e.set(a,o):e instanceof Set?e.add(a):Object.prototype.hasOwnProperty.call(e,a)||Object.defineProperty(e,a,{value:o,writable:!0,enumerable:!0,configurable:!0});return e}function Ln(s,e,t){if(e===null)return"";if(typeof e!="object")return String(e);if(C(s)&&(t!=null&&t.doc)){const n=_t(t.doc,{});n.anchors=new Set;for(const a of t.anchors.keys())n.anchors.add(a.anchor);n.inFlow=!0,n.inStringifyKey=!0;const i=s.toString(n);if(!t.mapKeyWarned){let a=JSON.stringify(i);a.length>40&&(a=a.substring(0,36)+'..."'),Kt(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return i}return JSON.stringify(e)}function at(s,e,t){const n=ge(s,void 0,t),i=ge(e,void 0,t);return new $(n,i)}class ${constructor(e,t=null){Object.defineProperty(this,V,{value:xt}),this.key=e,this.value=t}clone(e){let{key:t,value:n}=this;return C(t)&&(t=t.clone(e)),C(n)&&(n=n.clone(e)),new $(t,n)}toJSON(e,t){const n=t!=null&&t.mapAsMap?new Map:{};return Mt(t,n,this)}toString(e,t,n){return e!=null&&e.doc?Dn(this,e,t,n):JSON.stringify(this)}}function Ft(s,e,t){return(e.inFlow??s.flow?En:xn)(s,e,t)}function xn({comment:s,items:e},t,{blockItemPrefix:n,flowChars:i,itemIndent:a,onChompKeep:o,onComment:r}){const{indent:l,options:{commentString:c}}=t,p=Object.assign({},t,{indent:a,type:null});let d=!1;const f=[];for(let m=0;m<e.length;++m){const u=e[m];let g=null;if(C(u))!d&&u.spaceBefore&&f.push(""),De(t,f,u.commentBefore,d),u.comment&&(g=u.comment);else if(D(u)){const w=C(u.key)?u.key:null;w&&(!d&&w.spaceBefore&&f.push(""),De(t,f,w.commentBefore,d))}d=!1;let y=ie(u,p,()=>g=null,()=>d=!0);g&&(y+=Y(y,a,c(g))),d&&g&&(d=!1),f.push(n+y)}let h;if(f.length===0)h=i.start+i.end;else{h=f[0];for(let m=1;m<f.length;++m){const u=f[m];h+=u?`
${l}${u}`:`
`}}return s?(h+=`
`+K(c(s),l),r&&r()):d&&o&&o(),h}function En({items:s},e,{flowChars:t,itemIndent:n}){const{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:r}}=e;n+=a;const l=Object.assign({},e,{indent:n,inFlow:!0,type:null});let c=!1,p=0;const d=[];for(let m=0;m<s.length;++m){const u=s[m];let g=null;if(C(u))u.spaceBefore&&d.push(""),De(e,d,u.commentBefore,!1),u.comment&&(g=u.comment);else if(D(u)){const w=C(u.key)?u.key:null;w&&(w.spaceBefore&&d.push(""),De(e,d,w.commentBefore,!1),w.comment&&(c=!0));const S=C(u.value)?u.value:null;S?(S.comment&&(g=S.comment),S.commentBefore&&(c=!0)):u.value==null&&(w!=null&&w.comment)&&(g=w.comment)}g&&(c=!0);let y=ie(u,l,()=>g=null);m<s.length-1&&(y+=","),g&&(y+=Y(y,n,r(g))),!c&&(d.length>p||y.includes(`
`))&&(c=!0),d.push(y),p=d.length}const{start:f,end:h}=t;if(d.length===0)return f+h;if(!c){const m=d.reduce((u,g)=>u+g.length+2,2);c=e.options.lineWidth>0&&m>e.options.lineWidth}if(c){let m=f;for(const u of d)m+=u?`
${a}${i}${u}`:`
`;return`${m}
${i}${h}`}else return`${f}${o}${d.join(" ")}${o}${h}`}function De({indent:s,options:{commentString:e}},t,n,i){if(n&&i&&(n=n.replace(/^\n+/,"")),n){const a=K(e(n),s);t.push(a.trimStart())}}function R(s,e){const t=I(e)?e.value:e;for(const n of s)if(D(n)&&(n.key===e||n.key===t||I(n.key)&&n.key.value===t))return n}class B extends Vt{static get tagName(){return"tag:yaml.org,2002:map"}constructor(e){super(G,e),this.items=[]}static from(e,t,n){const{keepUndefined:i,replacer:a}=n,o=new this(e),r=(l,c)=>{if(typeof a=="function")c=a.call(t,l,c);else if(Array.isArray(a)&&!a.includes(l))return;(c!==void 0||i)&&o.items.push(at(l,c,n))};if(t instanceof Map)for(const[l,c]of t)r(l,c);else if(t&&typeof t=="object")for(const l of Object.keys(t))r(l,t[l]);return typeof e.sortMapEntries=="function"&&o.items.sort(e.sortMapEntries),o}add(e,t){var o;let n;D(e)?n=e:!e||typeof e!="object"||!("key"in e)?n=new $(e,e==null?void 0:e.value):n=new $(e.key,e.value);const i=R(this.items,n.key),a=(o=this.schema)==null?void 0:o.sortMapEntries;if(i){if(!t)throw new Error(`Key ${n.key} already set`);I(i.value)&&qt(n.value)?i.value.value=n.value:i.value=n.value}else if(a){const r=this.items.findIndex(l=>a(n,l)<0);r===-1?this.items.push(n):this.items.splice(r,0,n)}else this.items.push(n)}delete(e){const t=R(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){const n=R(this.items,e),i=n==null?void 0:n.value;return(!t&&I(i)?i.value:i)??void 0}has(e){return!!R(this.items,e)}set(e,t){this.add(new $(e,t),!0)}toJSON(e,t,n){const i=n?new n:t!=null&&t.mapAsMap?new Map:{};t!=null&&t.onCreate&&t.onCreate(i);for(const a of this.items)Mt(t,i,a);return i}toString(e,t,n){if(!e)return JSON.stringify(this);for(const i of this.items)if(!D(i))throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Ft(this,e,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:e.indent||"",onChompKeep:n,onComment:t})}}const le={collection:"map",default:!0,nodeClass:B,tag:"tag:yaml.org,2002:map",resolve(s,e){return be(s)||e("Expected a mapping for this tag"),s},createNode:(s,e,t)=>B.from(s,e,t)};class z extends Vt{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(e){super(oe,e),this.items=[]}add(e){this.items.push(e)}delete(e){const t=ve(e);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(e,t){const n=ve(e);if(typeof n!="number")return;const i=this.items[n];return!t&&I(i)?i.value:i}has(e){const t=ve(e);return typeof t=="number"&&t<this.items.length}set(e,t){const n=ve(e);if(typeof n!="number")throw new Error(`Expected a valid index, not ${e}.`);const i=this.items[n];I(i)&&qt(t)?i.value=t:this.items[n]=t}toJSON(e,t){const n=[];t!=null&&t.onCreate&&t.onCreate(n);let i=0;for(const a of this.items)n.push(q(a,String(i++),t));return n}toString(e,t,n){return e?Ft(this,e,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(e.indent||"")+"  ",onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){const{replacer:i}=n,a=new this(e);if(t&&Symbol.iterator in Object(t)){let o=0;for(let r of t){if(typeof i=="function"){const l=t instanceof Set?r:String(o++);r=i.call(t,l,r)}a.items.push(ge(r,void 0,n))}}return a}}function ve(s){let e=I(s)?s.value:s;return e&&typeof e=="string"&&(e=Number(e)),typeof e=="number"&&Number.isInteger(e)&&e>=0?e:null}const ce={collection:"seq",default:!0,nodeClass:z,tag:"tag:yaml.org,2002:seq",resolve(s,e){return ye(s)||e("Expected a sequence for this tag"),s},createNode:(s,e,t)=>z.from(s,e,t)},Be={identify:s=>typeof s=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:s=>s,stringify(s,e,t,n){return e=Object.assign({actualString:!0},e),it(s,e,t,n)}},qe={identify:s=>s==null,createNode:()=>new N(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new N(null),stringify:({source:s},e)=>typeof s=="string"&&qe.test.test(s)?s:e.options.nullStr},ot={identify:s=>typeof s=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:s=>new N(s[0]==="t"||s[0]==="T"),stringify({source:s,value:e},t){if(s&&ot.test.test(s)){const n=s[0]==="t"||s[0]==="T";if(e===n)return s}return e?t.options.trueStr:t.options.falseStr}};function _({format:s,minFractionDigits:e,tag:t,value:n}){if(typeof n=="bigint")return String(n);const i=typeof n=="number"?n:Number(n);if(!isFinite(i))return isNaN(i)?".nan":i<0?"-.inf":".inf";let a=JSON.stringify(n);if(!s&&e&&(!t||t==="tag:yaml.org,2002:float")&&/^\d/.test(a)){let o=a.indexOf(".");o<0&&(o=a.length,a+=".");let r=e-(a.length-o-1);for(;r-- >0;)a+="0"}return a}const Gt={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:s=>s.slice(-3).toLowerCase()==="nan"?NaN:s[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:_},Jt={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:s=>parseFloat(s),stringify(s){const e=Number(s.value);return isFinite(e)?e.toExponential():_(s)}},Ut={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(s){const e=new N(parseFloat(s)),t=s.indexOf(".");return t!==-1&&s[s.length-1]==="0"&&(e.minFractionDigits=s.length-t-1),e},stringify:_},Ve=s=>typeof s=="bigint"||Number.isInteger(s),rt=(s,e,t,{intAsBigInt:n})=>n?BigInt(s):parseInt(s.substring(e),t);function Yt(s,e,t){const{value:n}=s;return Ve(n)&&n>=0?t+n.toString(e):_(s)}const Rt={identify:s=>Ve(s)&&s>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(s,e,t)=>rt(s,2,8,t),stringify:s=>Yt(s,8,"0o")},Wt={identify:Ve,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(s,e,t)=>rt(s,0,10,t),stringify:_},zt={identify:s=>Ve(s)&&s>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(s,e,t)=>rt(s,2,16,t),stringify:s=>Yt(s,16,"0x")},$n=[le,ce,Be,qe,ot,Rt,Wt,zt,Gt,Jt,Ut];function wt(s){return typeof s=="bigint"||Number.isInteger(s)}const Se=({value:s})=>JSON.stringify(s),Bn=[{identify:s=>typeof s=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:s=>s,stringify:Se},{identify:s=>s==null,createNode:()=>new N(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Se},{identify:s=>typeof s=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true|false$/,resolve:s=>s==="true",stringify:Se},{identify:wt,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(s,e,{intAsBigInt:t})=>t?BigInt(s):parseInt(s,10),stringify:({value:s})=>wt(s)?s.toString():JSON.stringify(s)},{identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:s=>parseFloat(s),stringify:Se}],qn={default:!0,tag:"",test:/^/,resolve(s,e){return e(`Unresolved plain scalar ${JSON.stringify(s)}`),s}},Vn=[le,ce].concat(Bn,qn),lt={identify:s=>s instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(s,e){if(typeof Buffer=="function")return Buffer.from(s,"base64");if(typeof atob=="function"){const t=atob(s.replace(/[\n\r]/g,"")),n=new Uint8Array(t.length);for(let i=0;i<t.length;++i)n[i]=t.charCodeAt(i);return n}else return e("This environment does not support reading binary tags; either Buffer or atob is required"),s},stringify({comment:s,type:e,value:t},n,i,a){const o=t;let r;if(typeof Buffer=="function")r=o instanceof Buffer?o.toString("base64"):Buffer.from(o.buffer).toString("base64");else if(typeof btoa=="function"){let l="";for(let c=0;c<o.length;++c)l+=String.fromCharCode(o[c]);r=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(e||(e=N.BLOCK_LITERAL),e!==N.QUOTE_DOUBLE){const l=Math.max(n.options.lineWidth-n.indent.length,n.options.minContentWidth),c=Math.ceil(r.length/l),p=new Array(c);for(let d=0,f=0;d<c;++d,f+=l)p[d]=r.substr(f,l);r=p.join(e===N.BLOCK_LITERAL?`
`:" ")}return it({comment:s,type:e,value:r},n,i,a)}};function Ht(s,e){if(ye(s))for(let t=0;t<s.items.length;++t){let n=s.items[t];if(!D(n)){if(be(n)){n.items.length>1&&e("Each pair must have its own sequence indicator");const i=n.items[0]||new $(new N(null));if(n.commentBefore&&(i.key.commentBefore=i.key.commentBefore?`${n.commentBefore}
${i.key.commentBefore}`:n.commentBefore),n.comment){const a=i.value??i.key;a.comment=a.comment?`${n.comment}
${a.comment}`:n.comment}n=i}s.items[t]=D(n)?n:new $(n)}}else e("Expected a sequence for this tag");return s}function Qt(s,e,t){const{replacer:n}=t,i=new z(s);i.tag="tag:yaml.org,2002:pairs";let a=0;if(e&&Symbol.iterator in Object(e))for(let o of e){typeof n=="function"&&(o=n.call(e,String(a++),o));let r,l;if(Array.isArray(o))if(o.length===2)r=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){const c=Object.keys(o);if(c.length===1)r=c[0],l=o[r];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else r=o;i.items.push(at(r,l,t))}return i}const ct={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ht,createNode:Qt};class ne extends z{constructor(){super(),this.add=B.prototype.add.bind(this),this.delete=B.prototype.delete.bind(this),this.get=B.prototype.get.bind(this),this.has=B.prototype.has.bind(this),this.set=B.prototype.set.bind(this),this.tag=ne.tag}toJSON(e,t){if(!t)return super.toJSON(e);const n=new Map;t!=null&&t.onCreate&&t.onCreate(n);for(const i of this.items){let a,o;if(D(i)?(a=q(i.key,"",t),o=q(i.value,a,t)):a=q(i,"",t),n.has(a))throw new Error("Ordered maps must not include duplicate keys");n.set(a,o)}return n}static from(e,t,n){const i=Qt(e,t,n),a=new this;return a.items=i.items,a}}ne.tag="tag:yaml.org,2002:omap";const dt={collection:"seq",identify:s=>s instanceof Map,nodeClass:ne,default:!1,tag:"tag:yaml.org,2002:omap",resolve(s,e){const t=Ht(s,e),n=[];for(const{key:i}of t.items)I(i)&&(n.includes(i.value)?e(`Ordered maps must not include duplicate keys: ${i.value}`):n.push(i.value));return Object.assign(new ne,t)},createNode:(s,e,t)=>ne.from(s,e,t)};function Xt({value:s,source:e},t){return e&&(s?Zt:en).test.test(e)?e:s?t.options.trueStr:t.options.falseStr}const Zt={identify:s=>s===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new N(!0),stringify:Xt},en={identify:s=>s===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new N(!1),stringify:Xt},jn={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:s=>s.slice(-3).toLowerCase()==="nan"?NaN:s[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:_},_n={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:s=>parseFloat(s.replace(/_/g,"")),stringify(s){const e=Number(s.value);return isFinite(e)?e.toExponential():_(s)}},Kn={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(s){const e=new N(parseFloat(s.replace(/_/g,""))),t=s.indexOf(".");if(t!==-1){const n=s.substring(t+1).replace(/_/g,"");n[n.length-1]==="0"&&(e.minFractionDigits=n.length)}return e},stringify:_},we=s=>typeof s=="bigint"||Number.isInteger(s);function je(s,e,t,{intAsBigInt:n}){const i=s[0];if((i==="-"||i==="+")&&(e+=1),s=s.substring(e).replace(/_/g,""),n){switch(t){case 2:s=`0b${s}`;break;case 8:s=`0o${s}`;break;case 16:s=`0x${s}`;break}const o=BigInt(s);return i==="-"?BigInt(-1)*o:o}const a=parseInt(s,t);return i==="-"?-1*a:a}function ut(s,e,t){const{value:n}=s;if(we(n)){const i=n.toString(e);return n<0?"-"+t+i.substr(1):t+i}return _(s)}const Mn={identify:we,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(s,e,t)=>je(s,2,2,t),stringify:s=>ut(s,2,"0b")},Fn={identify:we,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(s,e,t)=>je(s,1,8,t),stringify:s=>ut(s,8,"0")},Gn={identify:we,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(s,e,t)=>je(s,0,10,t),stringify:_},Jn={identify:we,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(s,e,t)=>je(s,2,16,t),stringify:s=>ut(s,16,"0x")};class se extends B{constructor(e){super(e),this.tag=se.tag}add(e){let t;D(e)?t=e:e&&typeof e=="object"&&"key"in e&&"value"in e&&e.value===null?t=new $(e.key,null):t=new $(e,null),R(this.items,t.key)||this.items.push(t)}get(e,t){const n=R(this.items,e);return!t&&D(n)?I(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);const n=R(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new $(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw new Error("Set items must all have null values")}static from(e,t,n){const{replacer:i}=n,a=new this(e);if(t&&Symbol.iterator in Object(t))for(let o of t)typeof i=="function"&&(o=i.call(t,o,o)),a.items.push(at(o,null,n));return a}}se.tag="tag:yaml.org,2002:set";const ht={collection:"map",identify:s=>s instanceof Set,nodeClass:se,default:!1,tag:"tag:yaml.org,2002:set",createNode:(s,e,t)=>se.from(s,e,t),resolve(s,e){if(be(s)){if(s.hasAllNullValues(!0))return Object.assign(new se,s);e("Set items must all have null values")}else e("Expected a mapping for this tag");return s}};function ft(s,e){const t=s[0],n=t==="-"||t==="+"?s.substring(1):s,i=o=>e?BigInt(o):Number(o),a=n.replace(/_/g,"").split(":").reduce((o,r)=>o*i(60)+i(r),i(0));return t==="-"?i(-1)*a:a}function tn(s){let{value:e}=s,t=o=>o;if(typeof e=="bigint")t=o=>BigInt(o);else if(isNaN(e)||!isFinite(e))return _(s);let n="";e<0&&(n="-",e*=t(-1));const i=t(60),a=[e%i];return e<60?a.unshift(0):(e=(e-a[0])/i,a.unshift(e%i),e>=60&&(e=(e-a[0])/i,a.unshift(e))),n+a.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const nn={identify:s=>typeof s=="bigint"||Number.isInteger(s),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(s,e,{intAsBigInt:t})=>ft(s,t),stringify:tn},sn={identify:s=>typeof s=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:s=>ft(s,!1),stringify:tn},_e={identify:s=>s instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(s){const e=s.match(_e.test);if(!e)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,t,n,i,a,o,r]=e.map(Number),l=e[7]?Number((e[7]+"00").substr(1,3)):0;let c=Date.UTC(t,n-1,i,a||0,o||0,r||0,l);const p=e[8];if(p&&p!=="Z"){let d=ft(p,!1);Math.abs(d)<30&&(d*=60),c-=6e4*d}return new Date(c)},stringify:({value:s})=>s.toISOString().replace(/((T00:00)?:00)?\.000Z$/,"")},kt=[le,ce,Be,qe,Zt,en,Mn,Fn,Gn,Jn,jn,_n,Kn,lt,dt,ct,ht,nn,sn,_e],vt=new Map([["core",$n],["failsafe",[le,ce,Be]],["json",Vn],["yaml11",kt],["yaml-1.1",kt]]),St={binary:lt,bool:ot,float:Ut,floatExp:Jt,floatNaN:Gt,floatTime:sn,int:Wt,intHex:zt,intOct:Rt,intTime:nn,map:le,null:qe,omap:dt,pairs:ct,seq:ce,set:ht,timestamp:_e},Un={"tag:yaml.org,2002:binary":lt,"tag:yaml.org,2002:omap":dt,"tag:yaml.org,2002:pairs":ct,"tag:yaml.org,2002:set":ht,"tag:yaml.org,2002:timestamp":_e};function Fe(s,e){let t=vt.get(e);if(!t)if(Array.isArray(s))t=[];else{const n=Array.from(vt.keys()).filter(i=>i!=="yaml11").map(i=>JSON.stringify(i)).join(", ");throw new Error(`Unknown schema "${e}"; use one of ${n} or define customTags array`)}if(Array.isArray(s))for(const n of s)t=t.concat(n);else typeof s=="function"&&(t=s(t.slice()));return t.map(n=>{if(typeof n!="string")return n;const i=St[n];if(i)return i;const a=Object.keys(St).map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown custom tag "${n}"; use one of ${a}`)})}const Yn=(s,e)=>s.key<e.key?-1:s.key>e.key?1:0;class pt{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:i,schema:a,sortMapEntries:o,toStringDefaults:r}){this.compat=Array.isArray(e)?Fe(e,"compat"):e?Fe(null,e):null,this.merge=!!n,this.name=typeof a=="string"&&a||"core",this.knownTags=i?Un:{},this.tags=Fe(t,this.name),this.toStringOptions=r??null,Object.defineProperty(this,G,{value:le}),Object.defineProperty(this,M,{value:Be}),Object.defineProperty(this,oe,{value:ce}),this.sortMapEntries=typeof o=="function"?o:o===!0?Yn:null}clone(){const e=Object.create(pt.prototype,Object.getOwnPropertyDescriptors(this));return e.tags=this.tags.slice(),e}}function Rn(s,e){var l;const t=[];let n=e.directives===!0;if(e.directives!==!1&&s.directives){const c=s.directives.toString(s);c?(t.push(c),n=!0):s.directives.docStart&&(n=!0)}n&&t.push("---");const i=_t(s,e),{commentString:a}=i.options;if(s.commentBefore){t.length!==1&&t.unshift("");const c=a(s.commentBefore);t.unshift(K(c,""))}let o=!1,r=null;if(s.contents){if(C(s.contents)){if(s.contents.spaceBefore&&n&&t.push(""),s.contents.commentBefore){const d=a(s.contents.commentBefore);t.push(K(d,""))}i.forceBlockIndent=!!s.comment,r=s.contents.comment}const c=r?void 0:()=>o=!0;let p=ie(s.contents,i,()=>r=null,c);r&&(p+=Y(p,"",a(r))),(p[0]==="|"||p[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${p}`:t.push(p)}else t.push(ie(s.contents,i));if((l=s.directives)!=null&&l.docEnd)if(s.comment){const c=a(s.comment);c.includes(`
`)?(t.push("..."),t.push(K(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=s.comment;c&&o&&(c=c.replace(/^\n+/,"")),c&&((!o||r)&&t[t.length-1]!==""&&t.push(""),t.push(K(a(c),"")))}return t.join(`
`)+`
`}class Ke{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,V,{value:Re});let i=null;typeof t=="function"||Array.isArray(t)?i=t:n===void 0&&t&&(n=t,t=void 0);const a=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,uniqueKeys:!0,version:"1.2"},n);this.options=a;let{version:o}=a;n!=null&&n._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new E({version:o}),this.setSchema(o,n),this.contents=e===void 0?null:this.createNode(e,i,n)}clone(){const e=Object.create(Ke.prototype,{[V]:{value:Re}});return e.commentBefore=this.commentBefore,e.comment=this.comment,e.errors=this.errors.slice(),e.warnings=this.warnings.slice(),e.options=Object.assign({},this.options),this.directives&&(e.directives=this.directives.clone()),e.schema=this.schema.clone(),e.contents=C(this.contents)?this.contents.clone(e.schema):this.contents,this.range&&(e.range=this.range.slice()),e}add(e){Q(this.contents)&&this.contents.add(e)}addIn(e,t){Q(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){const n=$t(this);e.anchor=!t||n.has(t)?Bt(t||"a",n):t}return new st(e.anchor)}createNode(e,t,n){let i;if(typeof t=="function")e=t.call({"":e},"",e),i=t;else if(Array.isArray(t)){const g=w=>typeof w=="number"||w instanceof String||w instanceof Number,y=t.filter(g).map(String);y.length>0&&(t=t.concat(y)),i=t}else n===void 0&&t&&(n=t,t=void 0);const{aliasDuplicateObjects:a,anchorPrefix:o,flow:r,keepUndefined:l,onTagObj:c,tag:p}=n??{},{onAnchor:d,setAnchors:f,sourceObjects:h}=vn(this,o||"a"),m={aliasDuplicateObjects:a??!0,keepUndefined:l??!1,onAnchor:d,onTagObj:c,replacer:i,schema:this.schema,sourceObjects:h},u=ge(e,p,m);return r&&O(u)&&(u.flow=!0),f(),u}createPair(e,t,n={}){const i=this.createNode(e,null,n),a=this.createNode(t,null,n);return new $(i,a)}delete(e){return Q(this.contents)?this.contents.delete(e):!1}deleteIn(e){return ue(e)?this.contents==null?!1:(this.contents=null,!0):Q(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return O(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return ue(e)?!t&&I(this.contents)?this.contents.value:this.contents:O(this.contents)?this.contents.getIn(e,t):void 0}has(e){return O(this.contents)?this.contents.has(e):!1}hasIn(e){return ue(e)?this.contents!==void 0:O(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=Oe(this.schema,[e],t):Q(this.contents)&&this.contents.set(e,t)}setIn(e,t){ue(e)?this.contents=t:this.contents==null?this.contents=Oe(this.schema,Array.from(e),t):Q(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e=="number"&&(e=String(e));let n;switch(e){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new E({version:"1.1"}),n={merge:!0,resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=e:this.directives=new E({version:e}),n={merge:!1,resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,n=null;break;default:{const i=JSON.stringify(e);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new pt(Object.assign(n,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:i,onAnchor:a,reviver:o}={}){const r={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof i=="number"?i:100},l=q(this.contents,t??"",r);if(typeof a=="function")for(const{count:c,res:p}of r.anchors.values())a(p,c);return typeof o=="function"?ee(o,{"":l},"",l):l}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){const t=JSON.stringify(e.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return Rn(this,e)}}function Q(s){if(O(s))return!0;throw new Error("Expected a YAML collection as document contents")}class an extends Error{constructor(e,t,n,i){super(),this.name=e,this.code=n,this.message=i,this.pos=t}}class he extends an{constructor(e,t,n){super("YAMLParseError",e,t,n)}}class Wn extends an{constructor(e,t,n){super("YAMLWarning",e,t,n)}}const Nt=(s,e)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(r=>e.linePos(r));const{line:n,col:i}=t.linePos[0];t.message+=` at line ${n}, column ${i}`;let a=i-1,o=s.substring(e.lineStarts[n-1],e.lineStarts[n]).replace(/[\n\r]+$/,"");if(a>=60&&o.length>80){const r=Math.min(a-39,o.length-79);o="…"+o.substring(r),a-=r-1}if(o.length>80&&(o=o.substring(0,79)+"…"),n>1&&/^ *$/.test(o.substring(0,a))){let r=s.substring(e.lineStarts[n-2],e.lineStarts[n-1]);r.length>80&&(r=r.substring(0,79)+`…
`),o=r+o}if(/[^ ]/.test(o)){let r=1;const l=t.linePos[1];l&&l.line===n&&l.col>i&&(r=Math.max(1,Math.min(l.col-i,80-a)));const c=" ".repeat(a)+"^".repeat(r);t.message+=`:

${o}
${c}
`}};function ae(s,{flow:e,indicator:t,next:n,offset:i,onError:a,parentIndent:o,startOnNewline:r}){let l=!1,c=r,p=r,d="",f="",h=!1,m=!1,u=null,g=null,y=null,w=null,S=null,k=null,P=null;for(const b of s)switch(m&&(b.type!=="space"&&b.type!=="newline"&&b.type!=="comma"&&a(b.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m=!1),u&&(c&&b.type!=="comment"&&b.type!=="newline"&&a(u,"TAB_AS_INDENT","Tabs are not allowed as indentation"),u=null),b.type){case"space":!e&&(t!=="doc-start"||(n==null?void 0:n.type)!=="flow-collection")&&b.source.includes("	")&&(u=b),p=!0;break;case"comment":{p||a(b,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const L=b.source.substring(1)||" ";d?d+=f+L:d=L,f="",c=!1;break}case"newline":c?d?d+=b.source:l=!0:f+=b.source,c=!0,h=!0,(g||y)&&(w=b),p=!0;break;case"anchor":g&&a(b,"MULTIPLE_ANCHORS","A node can have at most one anchor"),b.source.endsWith(":")&&a(b.offset+b.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),g=b,P===null&&(P=b.offset),c=!1,p=!1,m=!0;break;case"tag":{y&&a(b,"MULTIPLE_TAGS","A node can have at most one tag"),y=b,P===null&&(P=b.offset),c=!1,p=!1,m=!0;break}case t:(g||y)&&a(b,"BAD_PROP_ORDER",`Anchors and tags must be after the ${b.source} indicator`),k&&a(b,"UNEXPECTED_TOKEN",`Unexpected ${b.source} in ${e??"collection"}`),k=b,c=t==="seq-item-ind"||t==="explicit-key-ind",p=!1;break;case"comma":if(e){S&&a(b,"UNEXPECTED_TOKEN",`Unexpected , in ${e}`),S=b,c=!1,p=!1;break}default:a(b,"UNEXPECTED_TOKEN",`Unexpected ${b.type} token`),c=!1,p=!1}const v=s[s.length-1],A=v?v.offset+v.source.length:i;return m&&n&&n.type!=="space"&&n.type!=="newline"&&n.type!=="comma"&&(n.type!=="scalar"||n.source!=="")&&a(n.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),u&&(c&&u.indent<=o||(n==null?void 0:n.type)==="block-map"||(n==null?void 0:n.type)==="block-seq")&&a(u,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:S,found:k,spaceBefore:l,comment:d,hasNewline:h,anchor:g,tag:y,newlineAfterProp:w,end:A,start:P??A}}function me(s){if(!s)return null;switch(s.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(s.source.includes(`
`))return!0;if(s.end){for(const e of s.end)if(e.type==="newline")return!0}return!1;case"flow-collection":for(const e of s.items){for(const t of e.start)if(t.type==="newline")return!0;if(e.sep){for(const t of e.sep)if(t.type==="newline")return!0}if(me(e.key)||me(e.value))return!0}return!1;default:return!0}}function Qe(s,e,t){if((e==null?void 0:e.type)==="flow-collection"){const n=e.end[0];n.indent===s&&(n.source==="]"||n.source==="}")&&me(e)&&t(n,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function on(s,e,t){const{uniqueKeys:n}=s.options;if(n===!1)return!1;const i=typeof n=="function"?n:(a,o)=>a===o||I(a)&&I(o)&&a.value===o.value&&!(a.value==="<<"&&s.schema.merge);return e.some(a=>i(a.key,t))}const Pt="All mapping items must start at the same column";function zn({composeNode:s,composeEmptyNode:e},t,n,i,a){var p;const o=(a==null?void 0:a.nodeClass)??B,r=new o(t.schema);t.atRoot&&(t.atRoot=!1);let l=n.offset,c=null;for(const d of n.items){const{start:f,key:h,sep:m,value:u}=d,g=ae(f,{indicator:"explicit-key-ind",next:h??(m==null?void 0:m[0]),offset:l,onError:i,parentIndent:n.indent,startOnNewline:!0}),y=!g.found;if(y){if(h&&(h.type==="block-seq"?i(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in h&&h.indent!==n.indent&&i(l,"BAD_INDENT",Pt)),!g.anchor&&!g.tag&&!m){c=g.end,g.comment&&(r.comment?r.comment+=`
`+g.comment:r.comment=g.comment);continue}(g.newlineAfterProp||me(h))&&i(h??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else((p=g.found)==null?void 0:p.indent)!==n.indent&&i(l,"BAD_INDENT",Pt);const w=g.end,S=h?s(t,h,g,i):e(t,w,f,null,g,i);t.schema.compat&&Qe(n.indent,h,i),on(t,r.items,S)&&i(w,"DUPLICATE_KEY","Map keys must be unique");const k=ae(m??[],{indicator:"map-value-ind",next:u,offset:S.range[2],onError:i,parentIndent:n.indent,startOnNewline:!h||h.type==="block-scalar"});if(l=k.end,k.found){y&&((u==null?void 0:u.type)==="block-map"&&!k.hasNewline&&i(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<k.found.offset-1024&&i(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const P=u?s(t,u,k,i):e(t,l,m,null,k,i);t.schema.compat&&Qe(n.indent,u,i),l=P.range[2];const v=new $(S,P);t.options.keepSourceTokens&&(v.srcToken=d),r.items.push(v)}else{y&&i(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),k.comment&&(S.comment?S.comment+=`
`+k.comment:S.comment=k.comment);const P=new $(S);t.options.keepSourceTokens&&(P.srcToken=d),r.items.push(P)}}return c&&c<l&&i(c,"IMPOSSIBLE","Map comment with trailing content"),r.range=[n.offset,l,c??l],r}function Hn({composeNode:s,composeEmptyNode:e},t,n,i,a){const o=(a==null?void 0:a.nodeClass)??z,r=new o(t.schema);t.atRoot&&(t.atRoot=!1);let l=n.offset,c=null;for(const{start:p,value:d}of n.items){const f=ae(p,{indicator:"seq-item-ind",next:d,offset:l,onError:i,parentIndent:n.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||d)d&&d.type==="block-seq"?i(f.end,"BAD_INDENT","All sequence items must start at the same column"):i(l,"MISSING_CHAR","Sequence item without - indicator");else{c=f.end,f.comment&&(r.comment=f.comment);continue}const h=d?s(t,d,f,i):e(t,f.end,p,null,f,i);t.schema.compat&&Qe(n.indent,d,i),l=h.range[2],r.items.push(h)}return r.range=[n.offset,l,c??l],r}function ke(s,e,t,n){let i="";if(s){let a=!1,o="";for(const r of s){const{source:l,type:c}=r;switch(c){case"space":a=!0;break;case"comment":{t&&!a&&n(r,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const p=l.substring(1)||" ";i?i+=o+p:i=p,o="";break}case"newline":i&&(o+=l),a=!0;break;default:n(r,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}e+=l.length}}return{comment:i,offset:e}}const Ge="Block collections are not allowed within flow collections",Je=s=>s&&(s.type==="block-map"||s.type==="block-seq");function Qn({composeNode:s,composeEmptyNode:e},t,n,i,a){const o=n.start.source==="{",r=o?"flow map":"flow sequence",l=(a==null?void 0:a.nodeClass)??(o?B:z),c=new l(t.schema);c.flow=!0;const p=t.atRoot;p&&(t.atRoot=!1);let d=n.offset+n.start.source.length;for(let g=0;g<n.items.length;++g){const y=n.items[g],{start:w,key:S,sep:k,value:P}=y,v=ae(w,{flow:r,indicator:"explicit-key-ind",next:S??(k==null?void 0:k[0]),offset:d,onError:i,parentIndent:n.indent,startOnNewline:!1});if(!v.found){if(!v.anchor&&!v.tag&&!k&&!P){g===0&&v.comma?i(v.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${r}`):g<n.items.length-1&&i(v.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${r}`),v.comment&&(c.comment?c.comment+=`
`+v.comment:c.comment=v.comment),d=v.end;continue}!o&&t.options.strict&&me(S)&&i(S,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(g===0)v.comma&&i(v.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${r}`);else if(v.comma||i(v.start,"MISSING_CHAR",`Missing , between ${r} items`),v.comment){let A="";e:for(const b of w)switch(b.type){case"comma":case"space":break;case"comment":A=b.source.substring(1);break e;default:break e}if(A){let b=c.items[c.items.length-1];D(b)&&(b=b.value??b.key),b.comment?b.comment+=`
`+A:b.comment=A,v.comment=v.comment.substring(A.length+1)}}if(!o&&!k&&!v.found){const A=P?s(t,P,v,i):e(t,v.end,k,null,v,i);c.items.push(A),d=A.range[2],Je(P)&&i(A.range,"BLOCK_IN_FLOW",Ge)}else{const A=v.end,b=S?s(t,S,v,i):e(t,A,w,null,v,i);Je(S)&&i(b.range,"BLOCK_IN_FLOW",Ge);const L=ae(k??[],{flow:r,indicator:"map-value-ind",next:P,offset:b.range[2],onError:i,parentIndent:n.indent,startOnNewline:!1});if(L.found){if(!o&&!v.found&&t.options.strict){if(k)for(const x of k){if(x===L.found)break;if(x.type==="newline"){i(x,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}v.start<L.found.offset-1024&&i(L.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else P&&("source"in P&&P.source&&P.source[0]===":"?i(P,"MISSING_CHAR",`Missing space after : in ${r}`):i(L.start,"MISSING_CHAR",`Missing , or : between ${r} items`));const F=P?s(t,P,L,i):L.found?e(t,L.end,k,null,L,i):null;F?Je(P)&&i(F.range,"BLOCK_IN_FLOW",Ge):L.comment&&(b.comment?b.comment+=`
`+L.comment:b.comment=L.comment);const H=new $(b,F);if(t.options.keepSourceTokens&&(H.srcToken=y),o){const x=c;on(t,x.items,b)&&i(A,"DUPLICATE_KEY","Map keys must be unique"),x.items.push(H)}else{const x=new B(t.schema);x.flow=!0,x.items.push(H);const mt=(F??b).range;x.range=[b.range[0],mt[1],mt[2]],c.items.push(x)}d=F?F.range[2]:L.end}}const f=o?"}":"]",[h,...m]=n.end;let u=d;if(h&&h.source===f)u=h.offset+h.source.length;else{const g=r[0].toUpperCase()+r.substring(1),y=p?`${g} must end with a ${f}`:`${g} in block collection must be sufficiently indented and end with a ${f}`;i(d,p?"MISSING_CHAR":"BAD_INDENT",y),h&&h.source.length!==1&&m.unshift(h)}if(m.length>0){const g=ke(m,u,t.options.strict,i);g.comment&&(c.comment?c.comment+=`
`+g.comment:c.comment=g.comment),c.range=[n.offset,u,g.offset]}else c.range=[n.offset,u,u];return c}function Ue(s,e,t,n,i,a){const o=t.type==="block-map"?zn(s,e,t,n,a):t.type==="block-seq"?Hn(s,e,t,n,a):Qn(s,e,t,n,a),r=o.constructor;return i==="!"||i===r.tagName?(o.tag=r.tagName,o):(i&&(o.tag=i),o)}function Xn(s,e,t,n,i){var f;const a=n.tag,o=a?e.directives.tagName(a.source,h=>i(a,"TAG_RESOLVE_FAILED",h)):null;if(t.type==="block-seq"){const{anchor:h,newlineAfterProp:m}=n,u=h&&a?h.offset>a.offset?h:a:h??a;u&&(!m||m.offset<u.offset)&&i(u,"MISSING_CHAR","Missing newline after block sequence props")}const r=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!a||!o||o==="!"||o===B.tagName&&r==="map"||o===z.tagName&&r==="seq")return Ue(s,e,t,i,o);let l=e.schema.tags.find(h=>h.tag===o&&h.collection===r);if(!l){const h=e.schema.knownTags[o];if(h&&h.collection===r)e.schema.tags.push(Object.assign({},h,{default:!1})),l=h;else return h!=null&&h.collection?i(a,"BAD_COLLECTION_TYPE",`${h.tag} used for ${r} collection, but expects ${h.collection}`,!0):i(a,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),Ue(s,e,t,i,o)}const c=Ue(s,e,t,i,o,l),p=((f=l.resolve)==null?void 0:f.call(l,c,h=>i(a,"TAG_RESOLVE_FAILED",h),e.options))??c,d=C(p)?p:new N(p);return d.range=c.range,d.tag=o,l!=null&&l.format&&(d.format=l.format),d}function Zn(s,e,t){const n=e.offset,i=es(e,s.options.strict,t);if(!i)return{value:"",type:null,comment:"",range:[n,n,n]};const a=i.mode===">"?N.BLOCK_FOLDED:N.BLOCK_LITERAL,o=e.source?ts(e.source):[];let r=o.length;for(let u=o.length-1;u>=0;--u){const g=o[u][1];if(g===""||g==="\r")r=u;else break}if(r===0){const u=i.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"";let g=n+i.length;return e.source&&(g+=e.source.length),{value:u,type:a,comment:i.comment,range:[n,g,g]}}let l=e.indent+i.indent,c=e.offset+i.length,p=0;for(let u=0;u<r;++u){const[g,y]=o[u];if(y===""||y==="\r")i.indent===0&&g.length>l&&(l=g.length);else{g.length<l&&t(c+g.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),i.indent===0&&(l=g.length),p=u,l===0&&!s.atRoot&&t(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=g.length+y.length+1}for(let u=o.length-1;u>=r;--u)o[u][0].length>l&&(r=u+1);let d="",f="",h=!1;for(let u=0;u<p;++u)d+=o[u][0].slice(l)+`
`;for(let u=p;u<r;++u){let[g,y]=o[u];c+=g.length+y.length+1;const w=y[y.length-1]==="\r";if(w&&(y=y.slice(0,-1)),y&&g.length<l){const k=`Block scalar lines must not be less indented than their ${i.indent?"explicit indentation indicator":"first line"}`;t(c-y.length-(w?2:1),"BAD_INDENT",k),g=""}a===N.BLOCK_LITERAL?(d+=f+g.slice(l)+y,f=`
`):g.length>l||y[0]==="	"?(f===" "?f=`
`:!h&&f===`
`&&(f=`

`),d+=f+g.slice(l)+y,f=`
`,h=!0):y===""?f===`
`?d+=`
`:f=`
`:(d+=f+y,f=" ",h=!1)}switch(i.chomp){case"-":break;case"+":for(let u=r;u<o.length;++u)d+=`
`+o[u][0].slice(l);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}const m=n+i.length+e.source.length;return{value:d,type:a,comment:i.comment,range:[n,m,m]}}function es({offset:s,props:e},t,n){if(e[0].type!=="block-scalar-header")return n(e[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:i}=e[0],a=i[0];let o=0,r="",l=-1;for(let f=1;f<i.length;++f){const h=i[f];if(!r&&(h==="-"||h==="+"))r=h;else{const m=Number(h);!o&&m?o=m:l===-1&&(l=s+f)}}l!==-1&&n(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${i}`);let c=!1,p="",d=i.length;for(let f=1;f<e.length;++f){const h=e[f];switch(h.type){case"space":c=!0;case"newline":d+=h.source.length;break;case"comment":t&&!c&&n(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),d+=h.source.length,p=h.source.substring(1);break;case"error":n(h,"UNEXPECTED_TOKEN",h.message),d+=h.source.length;break;default:{const m=`Unexpected token in block scalar header: ${h.type}`;n(h,"UNEXPECTED_TOKEN",m);const u=h.source;u&&typeof u=="string"&&(d+=u.length)}}}return{mode:a,indent:o,chomp:r,comment:p,length:d}}function ts(s){const e=s.split(/\n( *)/),t=e[0],n=t.match(/^( *)/),a=[n!=null&&n[1]?[n[1],t.slice(n[1].length)]:["",t]];for(let o=1;o<e.length;o+=2)a.push([e[o],e[o+1]]);return a}function ns(s,e,t){const{offset:n,type:i,source:a,end:o}=s;let r,l;const c=(f,h,m)=>t(n+f,h,m);switch(i){case"scalar":r=N.PLAIN,l=ss(a,c);break;case"single-quoted-scalar":r=N.QUOTE_SINGLE,l=is(a,c);break;case"double-quoted-scalar":r=N.QUOTE_DOUBLE,l=as(a,c);break;default:return t(s,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${i}`),{value:"",type:null,comment:"",range:[n,n+a.length,n+a.length]}}const p=n+a.length,d=ke(o,p,e,t);return{value:l,type:r,comment:d.comment,range:[n,p,d.offset]}}function ss(s,e){let t="";switch(s[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${s[0]}`;break}case"@":case"`":{t=`reserved character ${s[0]}`;break}}return t&&e(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),rn(s)}function is(s,e){return(s[s.length-1]!=="'"||s.length===1)&&e(s.length,"MISSING_CHAR","Missing closing 'quote"),rn(s.slice(1,-1)).replace(/''/g,"'")}function rn(s){let e,t;try{e=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),t=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{e=/(.*?)[ \t]*\r?\n/sy,t=/[ \t]*(.*?)[ \t]*\r?\n/sy}let n=e.exec(s);if(!n)return s;let i=n[1],a=" ",o=e.lastIndex;for(t.lastIndex=o;n=t.exec(s);)n[1]===""?a===`
`?i+=a:a=`
`:(i+=a+n[1],a=" "),o=t.lastIndex;const r=/[ \t]*(.*)/sy;return r.lastIndex=o,n=r.exec(s),i+a+((n==null?void 0:n[1])??"")}function as(s,e){let t="";for(let n=1;n<s.length-1;++n){const i=s[n];if(!(i==="\r"&&s[n+1]===`
`))if(i===`
`){const{fold:a,offset:o}=os(s,n);t+=a,n=o}else if(i==="\\"){let a=s[++n];const o=rs[a];if(o)t+=o;else if(a===`
`)for(a=s[n+1];a===" "||a==="	";)a=s[++n+1];else if(a==="\r"&&s[n+1]===`
`)for(a=s[++n+1];a===" "||a==="	";)a=s[++n+1];else if(a==="x"||a==="u"||a==="U"){const r={x:2,u:4,U:8}[a];t+=ls(s,n+1,r,e),n+=r}else{const r=s.substr(n-1,2);e(n-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${r}`),t+=r}}else if(i===" "||i==="	"){const a=n;let o=s[n+1];for(;o===" "||o==="	";)o=s[++n+1];o!==`
`&&!(o==="\r"&&s[n+2]===`
`)&&(t+=n>a?s.slice(a,n+1):i)}else t+=i}return(s[s.length-1]!=='"'||s.length===1)&&e(s.length,"MISSING_CHAR",'Missing closing "quote'),t}function os(s,e){let t="",n=s[e+1];for(;(n===" "||n==="	"||n===`
`||n==="\r")&&!(n==="\r"&&s[e+2]!==`
`);)n===`
`&&(t+=`
`),e+=1,n=s[e+1];return t||(t=" "),{fold:t,offset:e}}const rs={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function ls(s,e,t,n){const i=s.substr(e,t),o=i.length===t&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;if(isNaN(o)){const r=s.substr(e-2,t+2);return n(e-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${r}`),r}return String.fromCodePoint(o)}function ln(s,e,t,n){const{value:i,type:a,comment:o,range:r}=e.type==="block-scalar"?Zn(s,e,n):ns(e,s.options.strict,n),l=t?s.directives.tagName(t.source,d=>n(t,"TAG_RESOLVE_FAILED",d)):null,c=t&&l?cs(s.schema,i,l,t,n):e.type==="scalar"?ds(s,i,e,n):s.schema[M];let p;try{const d=c.resolve(i,f=>n(t??e,"TAG_RESOLVE_FAILED",f),s.options);p=I(d)?d:new N(d)}catch(d){const f=d instanceof Error?d.message:String(d);n(t??e,"TAG_RESOLVE_FAILED",f),p=new N(i)}return p.range=r,p.source=i,a&&(p.type=a),l&&(p.tag=l),c.format&&(p.format=c.format),o&&(p.comment=o),p}function cs(s,e,t,n,i){var r;if(t==="!")return s[M];const a=[];for(const l of s.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)a.push(l);else return l;for(const l of a)if((r=l.test)!=null&&r.test(e))return l;const o=s.knownTags[t];return o&&!o.collection?(s.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(n,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),s[M])}function ds({directives:s,schema:e},t,n,i){const a=e.tags.find(o=>{var r;return o.default&&((r=o.test)==null?void 0:r.test(t))})||e[M];if(e.compat){const o=e.compat.find(r=>{var l;return r.default&&((l=r.test)==null?void 0:l.test(t))})??e[M];if(a.tag!==o.tag){const r=s.tagString(a.tag),l=s.tagString(o.tag),c=`Value may be parsed as either ${r} or ${l}`;i(n,"TAG_RESOLVE_FAILED",c,!0)}}return a}function us(s,e,t){if(e){t===null&&(t=e.length);for(let n=t-1;n>=0;--n){let i=e[n];switch(i.type){case"space":case"comment":case"newline":s-=i.source.length;continue}for(i=e[++n];(i==null?void 0:i.type)==="space";)s+=i.source.length,i=e[++n];break}}return s}const hs={composeNode:cn,composeEmptyNode:gt};function cn(s,e,t,n){const{spaceBefore:i,comment:a,anchor:o,tag:r}=t;let l,c=!0;switch(e.type){case"alias":l=fs(s,e,n),(o||r)&&n(e,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":l=ln(s,e,r,n),o&&(l.anchor=o.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":l=Xn(hs,s,e,t,n),o&&(l.anchor=o.source.substring(1));break;default:{const p=e.type==="error"?e.message:`Unsupported token (type: ${e.type})`;n(e,"UNEXPECTED_TOKEN",p),l=gt(s,e.offset,void 0,null,t,n),c=!1}}return o&&l.anchor===""&&n(o,"BAD_ALIAS","Anchor cannot be an empty string"),i&&(l.spaceBefore=!0),a&&(e.type==="scalar"&&e.source===""?l.comment=a:l.commentBefore=a),s.options.keepSourceTokens&&c&&(l.srcToken=e),l}function gt(s,e,t,n,{spaceBefore:i,comment:a,anchor:o,tag:r,end:l},c){const p={type:"scalar",offset:us(e,t,n),indent:-1,source:""},d=ln(s,p,r,c);return o&&(d.anchor=o.source.substring(1),d.anchor===""&&c(o,"BAD_ALIAS","Anchor cannot be an empty string")),i&&(d.spaceBefore=!0),a&&(d.comment=a,d.range[2]=l),d}function fs({options:s},{offset:e,source:t,end:n},i){const a=new st(t.substring(1));a.source===""&&i(e,"BAD_ALIAS","Alias cannot be an empty string"),a.source.endsWith(":")&&i(e+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const o=e+t.length,r=ke(n,o,s.strict,i);return a.range=[e,o,r.offset],r.comment&&(a.comment=r.comment),a}function ps(s,e,{offset:t,start:n,value:i,end:a},o){const r=Object.assign({_directives:e},s),l=new Ke(void 0,r),c={atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},p=ae(n,{indicator:"doc-start",next:i??(a==null?void 0:a[0]),offset:t,onError:o,parentIndent:0,startOnNewline:!0});p.found&&(l.directives.docStart=!0,i&&(i.type==="block-map"||i.type==="block-seq")&&!p.hasNewline&&o(p.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=i?cn(c,i,p,o):gt(c,p.end,n,null,p,o);const d=l.contents.range[2],f=ke(a,d,!1,o);return f.comment&&(l.comment=f.comment),l.range=[t,d,f.offset],l}function de(s){if(typeof s=="number")return[s,s+1];if(Array.isArray(s))return s.length===2?s:[s[0],s[1]];const{offset:e,source:t}=s;return[e,e+(typeof t=="string"?t.length:1)]}function Tt(s){var i;let e="",t=!1,n=!1;for(let a=0;a<s.length;++a){const o=s[a];switch(o[0]){case"#":e+=(e===""?"":n?`

`:`
`)+(o.substring(1)||" "),t=!0,n=!1;break;case"%":((i=s[a+1])==null?void 0:i[0])!=="#"&&(a+=1),t=!1;break;default:t||(n=!0),t=!1}}return{comment:e,afterEmptyLine:n}}class gs{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,n,i,a)=>{const o=de(t);a?this.warnings.push(new Wn(o,n,i)):this.errors.push(new he(o,n,i))},this.directives=new E({version:e.version||"1.2"}),this.options=e}decorate(e,t){const{comment:n,afterEmptyLine:i}=Tt(this.prelude);if(n){const a=e.contents;if(t)e.comment=e.comment?`${e.comment}
${n}`:n;else if(i||e.directives.docStart||!a)e.commentBefore=n;else if(O(a)&&!a.flow&&a.items.length>0){let o=a.items[0];D(o)&&(o=o.key);const r=o.commentBefore;o.commentBefore=r?`${n}
${r}`:n}else{const o=a.commentBefore;a.commentBefore=o?`${n}
${o}`:n}}t?(Array.prototype.push.apply(e.errors,this.errors),Array.prototype.push.apply(e.warnings,this.warnings)):(e.errors=this.errors,e.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Tt(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(const i of e)yield*this.next(i);yield*this.end(t,n)}*next(e){switch(e.type){case"directive":this.directives.add(e.source,(t,n,i)=>{const a=de(e);a[0]+=t,this.onError(a,"BAD_DIRECTIVE",n,i)}),this.prelude.push(e.source),this.atDirectives=!0;break;case"document":{const t=ps(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(e.source);break;case"error":{const t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new he(de(e),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case"doc-end":{if(!this.doc){const n="Unexpected doc-end without preceding document";this.errors.push(new he(de(e),"UNEXPECTED_TOKEN",n));break}this.doc.directives.docEnd=!0;const t=ke(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){const n=this.doc.comment;this.doc.comment=n?`${n}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new he(de(e),"UNEXPECTED_TOKEN",`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){const n=Object.assign({_directives:this.directives},this.options),i=new Ke(void 0,n);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),i.range=[0,t,t],this.decorate(i,!1),yield i}}}const dn="\uFEFF",un="",hn="",Xe="";function ms(s){switch(s){case dn:return"byte-order-mark";case un:return"doc-mode";case hn:return"flow-error-end";case Xe:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(s[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function j(s){switch(s){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const It=new Set("0123456789ABCDEFabcdef"),bs=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Ne=new Set(",[]{}"),ys=new Set(` ,[]{}
\r	`),Ye=s=>!s||ys.has(s);class ws{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??"stream";for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===" "||t==="	";)t=this.buffer[++e];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[e+1]===`
`:!1}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===" ";)t=this.buffer[++n+e];if(t==="\r"){const i=this.buffer[n+e+1];if(i===`
`||!i&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t==="-"||t==="."){const n=this.buffer.substr(e,3);if((n==="---"||n==="...")&&j(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!="number"||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]==="\r"&&(e-=1),this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext("stream");if(e[0]===dn&&(yield*this.pushCount(1),e=e.substring(1)),e[0]==="%"){let t=e.length,n=e.indexOf("#");for(;n!==-1;){const a=e[n-1];if(a===" "||a==="	"){t=n-1;break}else n=e.indexOf("#",n+1)}for(;;){const a=e[t-1];if(a===" "||a==="	")t-=1;else break}const i=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-i),this.pushNewline(),"stream"}if(this.atLineEnd()){const t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),"stream"}return yield un,yield*this.parseLineStart()}*parseLineStart(){const e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext("line-start");if(e==="-"||e==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const t=this.peek(3);if((t==="---"||t==="...")&&j(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!j(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((e==="-"||e==="?"||e===":")&&j(t)){const n=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=n,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const e=this.getLine();if(e===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(e[t]){case"#":yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ye),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);const i=this.getLine();if(i===null)return this.setNext("flow");if((n!==-1&&n<this.indentNext&&i[0]!=="#"||n===0&&(i.startsWith("---")||i.startsWith("..."))&&j(i[3]))&&!(n===this.indentNext-1&&this.flowLevel===1&&(i[0]==="]"||i[0]==="}")))return this.flowLevel=0,yield hn,yield*this.parseLineStart();let a=0;for(;i[a]===",";)a+=yield*this.pushCount(1),a+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(a+=yield*this.pushIndicators(),i[a]){case void 0:return"flow";case"#":return yield*this.pushCount(i.length-a),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ye),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const o=this.charAt(1);if(this.flowKey||j(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const e=this.charAt(0);let t=this.buffer.indexOf(e,this.pos+1);if(e==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let a=0;for(;this.buffer[t-1-a]==="\\";)a+=1;if(a%2===0)break;t=this.buffer.indexOf('"',t+1)}const n=this.buffer.substring(0,t);let i=n.indexOf(`
`,this.pos);if(i!==-1){for(;i!==-1;){const a=this.continueScalar(i+1);if(a===-1)break;i=n.indexOf(`
`,a)}i!==-1&&(t=i-(n[i-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){const t=this.buffer[++e];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>j(t)||t==="#")}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let a=this.pos;n=this.buffer[a];++a)switch(n){case" ":t+=1;break;case`
`:e=a,t=0;break;case"\r":{const o=this.buffer[a+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const a=this.continueScalar(e+1);if(a===-1)break;e=this.buffer.indexOf(`
`,a)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext("block-scalar");e=this.buffer.length}}let i=e+1;for(n=this.buffer[i];n===" ";)n=this.buffer[++i];if(n==="	"){for(;n==="	"||n===" "||n==="\r"||n===`
`;)n=this.buffer[++i];e=i-1}else if(!this.blockScalarKeep)do{let a=e-1,o=this.buffer[a];o==="\r"&&(o=this.buffer[--a]);const r=a;for(;o===" ";)o=this.buffer[--a];if(o===`
`&&a>=this.pos&&a+1+t>r)e=a;else break}while(!0);return yield Xe,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const e=this.flowLevel>0;let t=this.pos-1,n=this.pos-1,i;for(;i=this.buffer[++n];)if(i===":"){const a=this.buffer[n+1];if(j(a)||e&&Ne.has(a))break;t=n}else if(j(i)){let a=this.buffer[n+1];if(i==="\r"&&(a===`
`?(n+=1,i=`
`,a=this.buffer[n+1]):t=n),a==="#"||e&&Ne.has(a))break;if(i===`
`){const o=this.continueScalar(n+1);if(o===-1)break;n=Math.max(n,o-2)}}else{if(e&&Ne.has(i))break;t=n}return!i&&!this.atEnd?this.setNext("plain-scalar"):(yield Xe,yield*this.pushToIndex(t+1,!0),e?"flow":"doc")}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){const n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(Ye))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{const e=this.flowLevel>0,t=this.charAt(1);if(j(t)||e&&Ne.has(t))return e?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let e=this.pos+2,t=this.buffer[e];for(;!j(t)&&t!==">";)t=this.buffer[++e];return yield*this.pushToIndex(t===">"?e+1:e,!1)}else{let e=this.pos+1,t=this.buffer[e];for(;t;)if(bs.has(t))t=this.buffer[++e];else if(t==="%"&&It.has(this.buffer[e+1])&&It.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){const e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===" "||e&&n==="	");const i=t-this.pos;return i>0&&(yield this.buffer.substr(this.pos,i),this.pos=t),i}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}}class ks{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){const a=t+n>>1;this.lineStarts[a]<e?t=a+1:n=a}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};const i=this.lineStarts[t-1];return{line:t,col:e-i+1}}}}function U(s,e){for(let t=0;t<s.length;++t)if(s[t].type===e)return!0;return!1}function At(s){for(let e=0;e<s.length;++e)switch(s[e].type){case"space":case"comment":case"newline":break;default:return e}return-1}function fn(s){switch(s==null?void 0:s.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Pe(s){switch(s.type){case"document":return s.start;case"block-map":{const e=s.items[s.items.length-1];return e.sep??e.start}case"block-seq":return s.items[s.items.length-1].start;default:return[]}}function X(s){var t;if(s.length===0)return[];let e=s.length;e:for(;--e>=0;)switch(s[e].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;((t=s[++e])==null?void 0:t.type)==="space";);return s.splice(e,s.length)}function Ot(s){if(s.start.type==="flow-seq-start")for(const e of s.items)e.sep&&!e.value&&!U(e.start,"explicit-key-ind")&&!U(e.sep,"map-value-ind")&&(e.key&&(e.value=e.key),delete e.key,fn(e.value)?e.value.end?Array.prototype.push.apply(e.value.end,e.sep):e.value.end=e.sep:Array.prototype.push.apply(e.start,e.sep),delete e.sep)}class vs{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new ws,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(const n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}const t=ms(e);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case"space":this.atNewLine&&e[0]===" "&&(this.indent+=e.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=e.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=e.length}else{const n=`Not a YAML token: ${e}`;yield*this.pop({type:"error",offset:this.offset,message:n,source:e}),this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){const e=this.peek(1);if(this.type==="doc-end"&&(!e||e.type!=="doc-end")){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!e)return yield*this.stream();switch(e.type){case"document":return yield*this.document(e);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(e);case"block-scalar":return yield*this.blockScalar(e);case"block-map":return yield*this.blockMap(e);case"block-seq":return yield*this.blockSequence(e);case"flow-collection":return yield*this.flowCollection(e);case"doc-end":return yield*this.documentEnd(e)}yield*this.pop()}peek(e){return this.stack[this.stack.length-e]}*pop(e){const t=e??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{const n=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in n?n.indent:0:t.type==="flow-collection"&&n.type==="document"&&(t.indent=0),t.type==="flow-collection"&&Ot(t),n.type){case"document":n.value=t;break;case"block-scalar":n.props.push(t);break;case"block-map":{const i=n.items[n.items.length-1];if(i.value){n.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(i.sep)i.value=t;else{Object.assign(i,{key:t,sep:[]}),this.onKeyLine=!i.explicitKey;return}break}case"block-seq":{const i=n.items[n.items.length-1];i.value?n.items.push({start:[],value:t}):i.value=t;break}case"flow-collection":{const i=n.items[n.items.length-1];!i||i.value?n.items.push({start:[],key:t,sep:[]}):i.sep?i.value=t:Object.assign(i,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((n.type==="document"||n.type==="block-map"||n.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){const i=t.items[t.items.length-1];i&&!i.sep&&!i.value&&i.start.length>0&&At(i.start)===-1&&(t.indent===0||i.start.every(a=>a.type!=="comment"||a.indent<t.indent))&&(n.type==="document"?n.end=i.start:n.items.push({start:i.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{const e={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case"doc-start":{At(e.start)!==-1?(yield*this.pop(),yield*this.step()):e.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":e.start.push(this.sourceToken);return}const t=this.startBlockValue(e);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type==="map-value-ind"){const t=Pe(this.peek(2)),n=X(t);let i;e.end?(i=e.end,i.push(this.sourceToken),delete e.end):i=[this.sourceToken];const a={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case"space":case"comment":case"newline":e.props.push(this.sourceToken);return;case"scalar":if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){var n;const t=e.items[e.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){const i="end"in t.value?t.value.end:void 0,a=Array.isArray(i)?i[i.length-1]:void 0;(a==null?void 0:a.type)==="comment"?i==null||i.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){const i=e.items[e.items.length-2],a=(n=i==null?void 0:i.value)==null?void 0:n.end;if(Array.isArray(a)){Array.prototype.push.apply(a,t.start),a.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){const i=!this.onKeyLine&&this.indent===e.indent,a=i&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind";let o=[];if(a&&t.sep&&!t.value){const r=[];for(let l=0;l<t.sep.length;++l){const c=t.sep[l];switch(c.type){case"newline":r.push(l);break;case"space":break;case"comment":c.indent>e.indent&&(r.length=0);break;default:r.length=0}}r.length>=2&&(o=t.sep.splice(r[1]))}switch(this.type){case"anchor":case"tag":a||t.value?(o.push(this.sourceToken),e.items.push({start:o}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):a||t.value?(o.push(this.sourceToken),e.items.push({start:o,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(U(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]});else if(fn(t.key)&&!U(t.sep,"newline")){const r=X(t.start),l=t.key,c=t.sep;c.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:l,sep:c}]})}else o.length>0?t.sep=t.sep.concat(o,this.sourceToken):t.sep.push(this.sourceToken);else if(U(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{const r=X(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||a?e.items.push({start:o,key:null,sep:[this.sourceToken]}):U(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const r=this.flowScalar(this.type);a||t.value?(e.items.push({start:o,key:r,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(r):(Object.assign(t,{key:r,sep:[]}),this.onKeyLine=!0);return}default:{const r=this.startBlockValue(e);if(r){i&&r.type!=="block-seq"&&e.items.push({start:o}),this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){var n;const t=e.items[e.items.length-1];switch(this.type){case"newline":if(t.value){const i="end"in t.value?t.value.end:void 0,a=Array.isArray(i)?i[i.length-1]:void 0;(a==null?void 0:a.type)==="comment"?i==null||i.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){const i=e.items[e.items.length-2],a=(n=i==null?void 0:i.value)==null?void 0:n.end;if(Array.isArray(a)){Array.prototype.push.apply(a,t.start),a.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==e.indent)break;t.value||U(t.start,"seq-item-ind")?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){const i=this.startBlockValue(e);if(i){this.stack.push(i);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){const t=e.items[e.items.length-1];if(this.type==="flow-error-end"){let n;do yield*this.pop(),n=this.peek(1);while(n&&n.type==="flow-collection")}else if(e.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const i=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:i,sep:[]}):t.sep?this.stack.push(i):Object.assign(t,{key:i,sep:[]});return}case"flow-map-end":case"flow-seq-end":e.end.push(this.sourceToken);return}const n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{const n=this.peek(2);if(n.type==="block-map"&&(this.type==="map-value-ind"&&n.indent===e.indent||this.type==="newline"&&!n.items[n.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&n.type!=="flow-collection"){const i=Pe(n),a=X(i);Ot(e);const o=e.end.splice(1,e.end.length);o.push(this.sourceToken);const r={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:a,key:e,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;const t=Pe(e),n=X(t);return n.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:n,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;const t=Pe(e),n=X(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:n,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!=="comment"||this.indent<=t?!1:e.every(n=>n.type==="newline"||n.type==="space")}*documentEnd(e){this.type!=="doc-mode"&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}}function Ss(s){const e=s.prettyErrors!==!1;return{lineCounter:s.lineCounter||e&&new ks||null,prettyErrors:e}}function Ns(s,e={}){const{lineCounter:t,prettyErrors:n}=Ss(e),i=new vs(t==null?void 0:t.addNewLine),a=new gs(e);let o=null;for(const r of a.compose(i.parse(s),!0,s.length))if(!o)o=r;else if(o.options.logLevel!=="silent"){o.errors.push(new he(r.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return n&&t&&(o.errors.forEach(Nt(s,t)),o.warnings.forEach(Nt(s,t))),o}function Ps(s,e,t){let n;const i=Ns(s,t);if(!i)return null;if(i.warnings.forEach(a=>Kt(i.options.logLevel,a)),i.errors.length>0){if(i.options.logLevel!=="silent")throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:n},t))}const Ts=["data-activation-direction","data-active","data-agent-confirm","data-agent-hidden","data-agent-secret","data-align","data-area-thumb","data-arrow-clamped","data-at-bound","data-at-end","data-at-start","data-at-x-end","data-at-x-start","data-at-y-end","data-at-y-start","data-branch","data-busy","data-capslock","data-channel","data-checked","data-closed","data-collapsed","data-color-scheme","data-complete","data-current","data-destructive","data-direction","data-disabled","data-drag-accept","data-drag-count","data-drag-preview","data-drag-reject","data-dragging","data-drawing","data-driver","data-empty","data-ending-style","data-error","data-expanded","data-failed","data-fake-caret","data-filled","data-findable-layer","data-first","data-focused","data-front","data-full","data-has-icon","data-has-icons","data-held","data-highlighted","data-holding","data-hovering","data-in-view","data-indeterminate","data-index","data-instant","data-interactive","data-invalid","data-keyboard","data-last","data-level","data-loading","data-loading-status","data-matched","data-mirror","data-modality","data-mode","data-motion","data-moving","data-nested","data-nested-open","data-open","data-orientation","data-out-of-gamut","data-outside","data-overflow-x","data-overflow-y","data-partial","data-paused","data-pending","data-placeholder","data-playing","data-position","data-presentation","data-pressed","data-preview","data-progressing","data-range-edge","data-range-end","data-range-middle","data-range-start","data-readonly","data-required","data-resize-handle","data-resizing","data-review-loc","data-scroll-guard","data-scrolling","data-scrubbing","data-selected","data-shape","data-side","data-snap-point","data-span-edge","data-span-id","data-starting-style","data-sticking","data-swipe","data-swipe-direction","data-swiping","data-today","data-token-id","data-token-index","data-token-type","data-trigger","data-type","data-ui-sdk-announcer","data-ui-sdk-testing","data-ui-sentinel","data-unavailable","data-unchecked","data-unresolved","data-unsupported","data-upcoming","data-valid","data-value","data-viewport-origin","data-visible"];function Is(s){const e=new Map;for(const[t,{slots:n}]of Object.entries(s))for(const i of n)e.set(i,[...e.get(i)??[],t]);return e}function As(s,e,{strict:t=!1}={}){var a,o;let n=0;const i=[];t&&i.push(...Os(s,e));for(const[r,{attributes:l={}}]of Object.entries(e))for(const[c,p]of Object.entries(l))if(c.startsWith("data-"))for(const d of s.querySelectorAll(`[data-slot="${p.on}"][${c}]`)){const f=d.getAttribute(c);n+=1;const h=(a=p.discouraged)!=null&&a.includes(f)?"discouraged":p.values.includes(f)||f===((o=p.default)==null?void 0:o.split(/[\s,(]/)[0])?null:"not-in-contract";h&&i.push({component:r,slot:p.on,attribute:c,value:f,reason:h})}return{checked:n,issues:i}}function Os(s,e){var a;const t=Is(e),n=new Set(["data-slot","data-icon",...Ts,...Object.values(e).flatMap(({attributes:o={}})=>Object.keys(o))]),i=[];for(const o of s.querySelectorAll("[data-slot]")){const r=o.getAttribute("data-slot"),l=((a=t.get(r))==null?void 0:a[0])??"";t.has(r)||i.push({component:l,slot:r,attribute:"data-slot",value:r,reason:"unknown-slot"});for(const{name:c,value:p}of o.attributes)c.startsWith("data-")&&!n.has(c)&&i.push({component:l,slot:r,attribute:c,value:p,reason:"unknown-attribute"})}return i}function Ds(s,{slots:e,attributes:t={}}){const n=e.filter(i=>!s.querySelector(`[data-slot="${i}"]`));for(const[i,a]of Object.entries(t))if(i.startsWith("data-"))for(const o of a.values){const r=`${a.on}[${i}="${o}"]`;s.querySelector(`[data-slot="${a.on}"][${i}="${CSS.escape(o)}"]`)||n.push(r)}return n}const Cs=`# Hand-written. The Vital UI contract: data-slot + data-* -> style. Components listed here must follow it; anything else may be generated freely but must be styled with Vittal Design tokens. Keep in step with src/styles/*.css.
version: 1
uiSdk: ^0.1.0-beta.23
setup:
  # Served by the docs site from dist/host; nothing to install.
  hosted: https://vittal.design/vital-ui/v0/
  css:
    - '@fed/vital-ui/tokens.css'
    - '@fed/vital-ui/styles.css'
  perComponentCss: '@fed/vital-ui/styles/<component>.css'
  darkMode: Add class="dark" to an ancestor (usually <html>).
  perComponentManifest: 'styles/manifest.json next to the hosted files: for each styles/<component>.css, the files inlined into it (includes) and the data-slot values its selectors mention (mentions). A mention may only align a child or test an ancestor; it does not prove that the file supplies the slot’s complete appearance. Link the stylesheet for each component you use.'
  layers: 'styles.css and styles/*.css declare @layer ui-sdk, theme, base, components, utilities;. tokens.css only defines variables, without a layer. Declare that same layer line before any CSS of your own that uses those layer names (such as a @layer base reset), so the layers keep this order. Unlayered CSS beats every layer.'
  attributePlacement: Put data-* attributes on the element that carries data-slot. @ui-sdk/web wraps native controls (<ui-button><button>), so put them on the inner element there.
foundation:
  # For anything not in components: use these tokens instead of literal values.
  color:
    text:
      - --grayscale-opacity-900
      - --grayscale-opacity-800
      - --grayscale-opacity-700
      - --grayscale-opacity-600
      - --grayscale-opacity-500
    border:
      - --grayscale-opacity-300
      - --grayscale-opacity-200
      - --border-overlap
    surface:
      - --background
      - --app-canvas # the gray content area behind white cards; light only for now
      - --grayscale-opacity-100
      - --grayscale-opacity-200
    brand:
      - --primary-500
      - --primary-400
      - --primary-600
      - --primary-50
      - --primary-100
    status:
      - --success-500
      - --info-500
      - --warning-500
      - --destructive-500
  radius:
    - --radius-sm
    - --radius-md
    - --radius-lg
    - --radius-xl
    - --radius-full
  shadow:
    - --shadow-accent
    - --shadow-base
    - --shadow-emphasis
    - --shadow-top-level
  font:
    - --font-sans
  type:
    # Figma text styles: font-size var(--text-<role>), line-height var(--text-<role>--line-height).
    h1: '--text-h1 (24/32), weight 700: page title'
    h2: '--text-h2 (20/32), weight 500: section title'
    h3: '--text-h3 (16/24), weight 500 or 400: card and dialog titles'
    body: '--text-body (14/20), weight 400; 500 for emphasis'
    caption-1: '--text-caption-1 (13/20), weight 400 or 500: helper text'
    caption-2: '--text-caption-2 (12/16), weight 400 or 500: labels, notes'
  spacing: 'Multiples of 4px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.'
  icons:
    # Vittal Design's own icon set (Font Awesome Regular style, 20px grid). Use its names; don't draw icons yourself.
    use: 'With icons.css loaded: <span data-slot="icon" data-name="bell" aria-hidden="true"></span>, any name from the icon component below. Hosted styles/<component>.css only defines the --vd-icon-* variables that component uses; load icons.css for custom icon use. In a single HTML page that can''t load images from another host, inline <svg> from icons/<name>.svg instead. React registry projects use the src-v2 icon components (BellIcon); bundlers can use icons.json (IconifyJSON, prefix vd).'
    color: fill or stroke currentColor, so the parent's color token applies
    size: 18px inside md buttons and inputs, 20px inside lg buttons, list rows and input-group addons, 16px inside tags
    stroke: 1.3px for outline (Regular) icons
    placement: Inside Button, mark the icon data-icon="inline-start" or "inline-end"; icon-only buttons need aria-label
    drawn: 'The styles already draw these icons when the slot has no <svg> or icon of its own, so leave them out: select-trigger (angle-down), select-item-indicator (check), checkbox-indicator (check, minus), split-button-trigger (angle-down), menu-trigger inside menu-content (angle-right), empty dialog-close / popover-close (xmark), tag-remove (xmark), number-input-increment / -decrement (carets), empty pagination-first / -previous / -next / -last and pagination-ellipsis, empty avatar-fallback (user), empty breadcrumb-separator / breadcrumb-ellipsis, the search-bar magnifying glass and empty input-clear, empty toast-icon / toast-close, progress status icons. Empty combobox-trigger / autocomplete-trigger in a group (angle), combobox-item-indicator (check), empty combobox-clear / autocomplete-clear, combobox-search-bar (magnifying glass), the empty close button and the More angle in a batch toolbar. Empty date-picker-trigger (calendar) and date-picker-clear, date-picker-separator (long arrow), calendar-previous / -next / -previous-year / -next-year (angles). Radio draws its own dot. The ellipsis (⋯) of an empty Button in the last table-cell, the sort arrow of data-table-column-header, the caret (angle-down, angle-right when aria-expanded="false") of the empty Button in a data-table-group-row, and the empty spinner.'
components:
  button:
    uiSdk: button
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=35-821
    slots:
      - button
    attributes:
      data-variant:
        on: button
        values:
          - ghost
          - text
        default: default
      data-theme:
        on: button
        values:
          - primary
          - default
          - success
          - info
          - warning
          - alarm
          - dangerous
        default: primary, or default when data-variant="text"
      data-size:
        on: button
        values:
          - lg
          - icon-md
          - icon-lg
        default: md
    rules:
      - Do not combine data-variant="ghost" or "text" with data-theme="dangerous"; use "alarm".
      - At most one primary button per button group.
      - Mark icons with data-icon="inline-start" or "inline-end" (see foundation.icons).
  split-button:
    uiSdk: null
    primitive: '@fed/vital-ui/primitives#splitButton'
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=35-821
    slots:
      - split-button
      - split-button-action
      - split-button-separator
      - split-button-trigger
    attributes:
      data-theme:
        on: split-button
        values:
          - primary
          - default
        discouraged:
          - success
          - info
          - warning
          - alarm
          - dangerous
        default: default
        set: theme option of the primitive
      data-size:
        on: split-button
        values:
          - lg
        default: md
        set: size option of the primitive
    rules:
      - 'The trigger segment opens a second-level menu of more actions: render SplitButtonTrigger as the trigger of a Menu.'
    binding: |-
      import { splitButton } from '@fed/vital-ui/primitives';
      import { createParts } from '@ui-sdk/svelte/primitive'; // or @ui-sdk/react/primitive

      const parts = createParts(splitButton, {
        root: 'div',
        action: 'button',
        separator: 'span',
        trigger: 'button',
      });

      export const SplitButton = parts.Root; // props: theme, size, disabled, onAction, onOpenChange
      export const SplitButtonAction = parts.Action;
      export const SplitButtonSeparator = parts.Separator;
      export const SplitButtonTrigger = parts.Trigger; // give it an aria-label
  button-group:
    uiSdk: null
    figma: none
    slots:
      - button-group
      - button-group-separator
    attributes: {}
    rules:
      - 'Only for joined controls, such as previous / today / next. Separate buttons sit side by side 8px apart instead (vd-rules button.md separate-actions).'
      - '<div role="group" aria-label="…" data-slot="button-group"> holding buttons with data-theme="default"; keep a primary action outside the group.'
    styled:
      - only the outer corners stay rounded and neighbors share one border
      - a focused button is drawn above its neighbors
    pending:
      - 'Separator color, and whether outlined buttons need button-group-separator at all: the contract uses --border-overlap between unbordered buttons only.'
      - Which button themes may go in a group; the contract assumes default only.
      - A group text part, vertical groups and a ButtonGroup component in Figma.
  field:
    uiSdk: field
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-464
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-466
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-467
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=8945-33165
    slots:
      - field-set
      - field-legend
      - field-group
      - field
      - field-label
      - field-title
      - field-content
      - field-description
      - field-error
    attributes:
      data-variant:
        on: field-legend
        values:
          - label
        default: legend
        note: legend is a 16px section title; label is 14px, for a legend that names one group of choices
      data-orientation:
        on: field
        values:
          - horizontal
        default: vertical
        note: horizontal puts a label that comes first in a fixed 100px column, 8px from the control; don't mix orientations in one form
      data-invalid:
        on: field
        values:
          - ''
          - 'true'
        set: '@ui-sdk sets it while the control is invalid'
      data-disabled:
        on: field
        values:
          - ''
          - 'true'
        set: '@ui-sdk sets it from the control''s disabled; the label dims with it'
      data-required:
        on: field-label
        values:
          - ''
          - 'true'
        set: '@ui-sdk sets it from the control''s required; draws the red dot'
    rules:
      - Stack the fields of a form in a field-group element (20px apart).
      - Split a long form into sections with field-set, each titled by a field-legend.
      - In a horizontal field, wrap the control with its description and error in field-content so they line up under the control.
      - The required dot appears from data-required, which @ui-sdk sets from the control's required.
  input:
    uiSdk: input
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-464
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-463
    slots:
      - input
    attributes:
      data-appearance:
        on: input
        values:
          - ghost
    rules:
      - Do not put important instructions only in the placeholder.
      - Native date, time and datetime-local inputs take data-slot="input" too; their picker is the browser's. Use date-picker for VD's calendar.
  number-input:
    uiSdk: number-input
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=6526-24937
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=6526-24882
    slots:
      - number-input
      - number-input-group
      - number-input-control
      - number-input-increment
      - number-input-decrement
    attributes: {}
    rules:
      - Put NumberInputIncrement then NumberInputDecrement after NumberInputControl inside NumberInputGroup; leave them empty to get VD's caret icons.
      - Numbers are right-aligned; never left-align them.
      - Don't add a character counter. Set the width to fit the value being read.
    styled:
      - 32px high, stepper column on the right, increase on top
      - hover, focus, error (aria-invalid on the control) and disabled borders
  textarea:
    uiSdk: textarea
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-464
    slots:
      - textarea
    attributes: {}
    rules: []
  select:
    uiSdk: select
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5743-28456
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5732-28194
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=531-2237
    slots:
      - select-trigger
      - select-value
      - select-content
      - select-item
      - select-item-text
      - select-item-indicator
      - select-label
      - select-list
      - select-separator
      - native-select-wrapper
      - native-select
    attributes: {}
    rules:
      - 'Open 8px from the trigger: sideOffset={8} on SelectContent.'
      - 'Without a runtime: <div data-slot="native-select-wrapper"><select data-slot="native-select">…</select></div>. The wrapper draws the angle-down; the open list is the browser''s. For a placeholder, start with <option value="" disabled selected>.'
    styled:
      - panel width follows the trigger, kept between 120 and 400px
      - panel max height 300px
  checkbox:
    uiSdk: checkbox
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=37-2264
    slots:
      - checkbox
      - checkbox-indicator
      - checkbox-group
      - choice
    attributes: {}
    rules:
      - Use for choosing several items.
      - Wrap each checkbox and its label in <label data-slot="choice">, control first. Put the choices directly inside checkbox-group; don't add your own wrapper or spacing.
      - Use CheckboxGroup (data-slot="checkbox-group") for a list; a single checkbox needs no group.
      - 'Without a runtime, <input type="checkbox" data-slot="checkbox"> works with no checkbox-indicator: the styles draw the check from :checked and the dash from :indeterminate.'
    styled:
      - 16px between choices in a group
      - the box lines up with the first line of its label
    pending:
      - 'Invalid: an invalid checkbox shows the red glow only on hover or focus (the CSS follows Figma, which draws only the border), while an invalid radio always shows it. Pick one for both.'
  radio:
    uiSdk: radio
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=37-2307
    slots:
      - radio-group
      - radio
      - radio-indicator
      - choice
    attributes: {}
    rules:
      - Use for choosing one item; with more than 5 options, use Select.
      - Wrap each radio and its label in <label data-slot="choice">, control first. Put the choices directly inside radio-group; don't add your own wrapper or spacing.
      - 'Without a runtime, <input type="radio" data-slot="radio"> works with no radio-indicator: the styles draw the dot from :checked.'
    styled:
      - 16px between choices in a group
      - the circle lines up with the first line of its label
    pending:
      - 'Invalid: an invalid radio always shows the red glow, while an invalid checkbox shows it only on hover or focus. Pick one for both.'
  switch:
    uiSdk: switch
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=37-2392
    slots:
      - switch
      - switch-thumb
    attributes: {}
    rules:
      - A switch's change applies at once; never make it wait for a Save button. Other fields on the same page may still have Save.
      - Its label does not change with the state.
  tabs:
    uiSdk: tabs
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5769-46952
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-901
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=2640-9424
    slots:
      - tabs
      - tabs-list
      - tabs-tab
      - tabs-panel
      - tabs-indicator
    attributes:
      data-variant:
        on: tabs
        values:
          - pill
        default: underline
        note: pill = Figma secondary tabs
      data-bordered:
        on: tabs-list
        values:
          - ''
        note: Figma Card style
    rules:
      - Vertical tabs use Card style (data-bordered); Figma has no vertical Basic.
    pending:
      - 'A badge in data-bordered tabs aligns to the top of the tab (align-items: flex-start), about 8px above the 24px-line text; underline tabs line up, vertical tabs center it.'
  dialog:
    uiSdk: dialog
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=537-2141
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=540-2160
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=540-2185
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=540-2204
    slots:
      - dialog-backdrop
      - dialog-content
      - dialog-header
      - dialog-title
      - dialog-description
      - dialog-body
      - dialog-footer
      - dialog-close
    attributes:
      data-size:
        on: dialog-content
        values:
          - small
          - large
          - max
        default: medium (600px)
        note: 'small 360: a message or 1–2 fields; medium 600: a form; large 800: a long form or form + small table; max 1200: multi-step or two columns. At least 40px from the left, right and top edges and 60px from the bottom'
    rules:
      - dialog-header, dialog-body and dialog-footer are plain elements you add inside dialog-content.
      - dialog-description, under dialog-title in dialog-header, is optional.
      - An empty DialogClose draws the ✕. Put it last in dialog-content, with an aria-label; it sits in the header's top-right corner, and opening focuses the first field instead of it. For Cancel/OK buttons in dialog-footer, render DialogClose as a Button.
      - For a confirmation that must be answered (delete, discard), use AlertDialog instead.
  alert-dialog:
    uiSdk: alert-dialog
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=11322-14001
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=537-2141
    slots:
      - alert-dialog-backdrop
      - alert-dialog-content
      - alert-dialog-title
      - alert-dialog-description
      - alert-dialog-close
    attributes: {}
    rules:
      - Use for confirmations that must be answered, such as deleting something. Screen readers announce it as an alert dialog.
      - 'Same layout as Dialog: add dialog-header, dialog-body and dialog-footer inside alert-dialog-content.'
      - Render AlertDialogClose as a Button for Cancel and the confirming action; the confirming action of a destructive question uses data-theme="dangerous".
      - 'No ✕: it must be answered with Cancel or the confirming action (vd-rules feedback.md), so an empty AlertDialogClose draws nothing.'
  sheet:
    uiSdk: drawer
    figma: none
    slots:
      - drawer-backdrop
      - drawer-viewport
      - drawer-content
      - drawer-title
      - drawer-description
      - drawer-close
      - sheet-header
      - sheet-body
      - sheet-footer
    attributes:
      data-side:
        on: drawer-content
        values:
          - left
        default: right
        set: side option; @ui-sdk defaults to bottom, so always pass side="right" (or "left")
    rules:
      - 'A side panel shows or edits one record while the list behind it stays visible (vd-rules side-panel.md): Drawer side="right" modal={false}, no DrawerBackdrop; clicking outside does not close it.'
      - 'Open it from the rows with one shared controller, each DrawerTrigger carrying its row as payload, so clicking another row switches the content.'
      - 'Focus the title when it opens (initialFocus) and return focus to the current row when it closes (finalFocus).'
      - 'Inside DrawerContent: <div data-slot="sheet-header"> with DrawerTitle (and DrawerDescription), <div data-slot="sheet-body">, an optional <div data-slot="sheet-footer">, then an empty DrawerClose with an aria-label last.'
      - No primary button in the footer; a destructive action goes at the bottom as a red text button that asks for confirmation.
      - 'Use side="left" only for the mobile navigation drawer, which is modal with a DrawerBackdrop.'
      - 'Escape closes a non-modal panel only while focus is inside it.'
      - 'Without @ui-sdk, wrap drawer-content in <div data-slot="drawer-viewport" data-side="right">; the styles place it from that.'
    styled:
      - full height against the window edge, 448px wide (set a width from 400 to 800 for wider content), Depth3 shadow
      - the empty DrawerClose draws the ✕ in the top-right corner
    pending:
      - Corner radius (0 against the window edge; vd-rules tokens.md says 4 for floating panels).
      - Title size (the contract uses 16/24/500 like dialog-title; src-v2 uses 18/24).
      - 'Whether dragging to close is allowed on desktop: @ui-sdk drawers can be dragged; data-drawer-no-drag on DrawerContent turns it off.'
      - A bottom sheet on mobile (vd-rules responsive.md).
  popover:
    uiSdk: popover
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=2842-10345
    slots:
      - popover-content
      - popover-arrow
      - popover-title
      - popover-description
      - popover-close
    attributes: {}
    rules:
      - 'Open 8px from the trigger and keep 16px from the viewport edge: sideOffset={8} collisionPadding={16}.'
      - For longer or interactive content; use Tooltip for short text.
      - 'An empty PopoverClose draws the ✕: put it last in popover-content with an aria-label; it sits in the top-right corner, level with popover-title.'
    styled:
      - max width 400px
      - arrow shape and shadow
  tooltip:
    uiSdk: tooltip
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=1634-3824
    slots:
      - tooltip-content
      - tooltip-arrow
      - tooltip-shortcut
    attributes: {}
    rules:
      - 'Open 8px from the trigger and keep 16px from the viewport edge: sideOffset={8} collisionPadding={16}.'
      - No interactive content.
      - 'A keyboard shortcut for the trigger''s action: the shortcut option; @ui-sdk renders it as tooltip-shortcut after the text, formatted for the platform.'
    styled:
      - max width 400px
      - arrow shape and shadow
  menu:
    uiSdk: menu
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=531-2237
    slots:
      - menu-content
      - menu-item
      - menu-group-label
      - menu-separator
      - menu-shortcut
      - menu-trigger
    attributes:
      data-destructive:
        on: menu-item
        values:
          - ''
        set: destructive prop
        note: src-v2 (and shadcn) write data-variant="destructive" for the same thing; src-v2.yaml records the mapping
    rules:
      - Do not use menu checkbox or radio items; choosing data belongs to Select.
      - Open 8px from the trigger (sideOffset={8}).
      - 'A submenu: a MenuTrigger inside menu-content opens another menu (@ui-sdk renders it as menu-trigger, and the styles draw its angle-right); the submenu is a second menu-content.'
    styled:
      - panel width 120-400px
      - 'destructive items: red label, neutral icon'
  separator:
    uiSdk: separator
    figma: none
    slots:
      - separator
    attributes:
      data-orientation:
        on: separator
        values:
          - vertical
        default: horizontal
    rules: []
  badge:
    uiSdk: null
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=11483-36837
    slots:
      - badge
    attributes:
      data-variant:
        on: badge
        values:
          - warning
        discouraged:
          - success
          - info
          - destructive
        default: Figma Default, the primary blue
        note: warning is Figma Highlight
      data-size:
        on: badge
        values:
          - md
          - sm
        default: lg
        note: sm is a 6px dot with no text
      data-type:
        on: badge
        values:
          - text
        default: number
    rules: []
  tag:
    uiSdk: null
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=1839-4796
    slots:
      - tag
      - tag-action
      - tag-icon
      - tag-label
      - tag-remove
    attributes:
      data-variant:
        on: tag
        values:
          - tint
        default: solid
      data-color:
        on: tag
        values:
          - teal
          - olive
          - brown
          - rose
          - indigo
          - blue
          - green
          - gold
          - red
          - purple
          - navy
        default: default
      data-size:
        on: tag
        values:
          - md
        default: sm
      data-selected:
        on: tag
        values:
          - ''
    rules:
      - Tags in one group use the same variant.
      - Tags used as filters have no remove button.
    pending:
      - 'tag-remove padding: the contract has 0 4px 0 0, so the ✕ sits close to the right edge; src-v2 has 4px left and 8px right. Check against Figma.'
  chips:
    uiSdk: toggle
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5405-28571
    slots:
      - toggle-group
      - toggle
      - toggle-icon
    attributes:
      data-variant:
        on: toggle-group
        values:
          - chips
        note: filter chips; use ToggleGroup with multiple
    rules:
      - Use chips to filter by data attributes; selected chips combine as OR. Never show a single chip.
      - Each chip has a text label; an optional icon goes before it in ToggleIcon.
      - To mark an object's status or attribute, use Tag, not chips.
    styled:
      - 8px apart, the group wraps, a chip never wraps
      - selected = pressed
    pending:
      - 'A disabled chip that is pressed: gray text on the pressed --primary-100 ground. Not in Figma.'
  card:
    uiSdk: null
    figma: none
    slots:
      - card
      - card-header
      - card-title
      - card-description
      - card-action
      - card-content
      - card-footer
    attributes: {}
    rules: []
  table:
    uiSdk: null
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/Uh6wS6dP1iMAgqxyxKXdmC/?node-id=207-9387
      - https://www.figma.com/design/Uh6wS6dP1iMAgqxyxKXdmC/?node-id=264-30874
    slots:
      - table-container
      - table
      - table-header
      - table-body
      - table-row
      - table-head
      - table-cell
    attributes:
      data-selected:
        on: table-row
        values:
          - ''
        note: a checked row
      data-align:
        on: table-cell
        values:
          - end
        default: start
        note: numbers and amounts; put the same on the column's table-head
      data-truncate:
        on: table-cell
        values:
          - ''
        note: one line with an ellipsis; give the column a width, and show the full text in a Tooltip
    rules:
      - 'Table is for reading and finding records (vd-rules table-grid.md). Editing in the list like a spreadsheet is Grid (data-table).'
      - 'Put it in a card: <div data-slot="card"> > optional toolbar > <div data-slot="table-container"><table data-slot="table"> … </table></div> > pagination.'
      - 'A checkbox column only when there are bulk actions: the first table-head / table-cell holding a Checkbox; check the header checkbox (indeterminate when some rows are checked).'
      - 'Row actions: the last cell holds one Button data-variant="text" data-size="icon-lg" (empty: draws ⋯) as a MenuTrigger; destructive items go last in red. Leave that column''s table-head empty with an aria-label (e.g. 操作): the 44px column width depends on it.'
    styled:
      - zebra rows, hover row --grayscale-opacity-200, checked row --primary-50
      - no row or column lines; the 34px header has its bottom line inside
      - the ⋯ cell has no top and bottom padding, so a one-line row stays 44px
      - first and last column paddings, including the checkbox column and the column after it
    pending:
      - 'Header height and cell padding: the contract follows the Vital Work table (34, 12px); vd-rules table-grid.md gives the Grid values (32, 8px) to both.'
      - 'Padding of the ⋯ column: vd-rules (2026-11-26) says 12 on both sides; Vital Work and the VD Figma example still use 12 / 24.'
      - 'Checked row: the contract uses --primary-50 only; the VD Figma example adds a --primary-100 bottom line.'
      - Which columns truncate to one line.
      - Whether Table also gets sorting, pinned columns, column resizing, grouping and expandable rows (Grid has them).
  data-table:
    uiSdk: null
    primitive: '@fed/vital-ui/primitives#dataTable'
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/Uh6wS6dP1iMAgqxyxKXdmC/?node-id=980-38647
    slots:
      - data-table-column-header
      - data-table-resize-handle
      - data-table-group-row
      - data-table-add-row
      - editable-display
      - editable-input
      - popover-edit-trigger
    attributes:
      data-variant:
        on: table
        values:
          - grid
        note: 'the Grid look on a table: column lines, 32px header, 8/12 cells, no zebra'
      data-editable:
        on: table-cell
        values:
          - ''
        note: a cell the user edits in place
      data-pinned:
        on: table-cell
        values:
          - left
          - right
        note: put the same on the column's table-head; the cell sticks to that side while the table scrolls sideways
      data-sort:
        on: data-table-column-header
        values:
          - asc
          - desc
        note: the column the table is sorted by; set aria-sort on its table-head too
      data-resizing:
        on: data-table-resize-handle
        values:
          - ''
        note: while the column is being dragged
      data-depth:
        on: data-table-group-row
        values:
          - '0'
        default: '0'
    rules:
      - 'Grid is for organizing records in the list like a spreadsheet: cells are edited in place (vd-rules table-grid.md). For reading and finding records use Table. It reuses the table slots: <table data-slot="table" data-variant="grid">.'
      - 'A sortable column: put <button data-slot="data-table-column-header"> in its table-head, holding the label; the styles draw the sort arrow, shown on hover and while the column is sorted (data-sort).'
      - 'A resizable column: put an empty <span data-slot="data-table-resize-handle"> last in its table-head; set data-resizing while dragging.'
      - 'An editable cell: table-cell data-editable holding an editable-display (text) or a popover-edit-trigger (a value picked in a popup); while editing, editable-input replaces editable-display.'
      - 'Pin the checkbox column with data-pinned="left" and the ⋯ column with data-pinned="right"; the ⋯ column is always pinned.'
      - 'Grouping: a <tr data-slot="data-table-group-row" data-depth="0"> with one cell spanning all columns, holding one <div>: an optional Checkbox for the whole group (first), an empty Button data-variant="text" with aria-expanded (draws the caret), the group name, and <span>共 N 筆</span>. The group''s rows follow. Groups stay in one card.'
      - 'Adding: the last row of the table (or of each group) is <tr data-slot="data-table-add-row"> with one cell holding a Button data-variant="text" with a plus icon and 新增項目.'
      - Bulk actions use toolbar data-variant="batch", as for Table.
      - 'With the dataTable primitive (behavior): one Tab stop for the body; arrow keys, Home / End and Page Up / Down move between cells; Enter, F2, typing or a double click edits an editable cell, Enter saves and moves down, Tab saves and moves right, Escape cancels, leaving the cell saves (text onCellCommit rejects is dropped); a column header press sorts ascending, descending, then not at all; Space or a press on a row checkbox selects the row, and the header checkbox selects or clears the rows in rowIds (selections on other pages stay); the resize handle drags, or Left / Right by 16px. Options: rowIds, cols, selectable, cellValue, onCellCommit, sort / onSortChange, selected / onSelectedChange, widths / onWidthsChange, minColumnWidth (80).'
      - 'Its parts write the slots above: Root is the table, Head (value = column key) holds ColumnHeader and ResizeHandle (same value), Row (value = row id), Cell (row, col, editable) shows Display or, while editing, Editor; a cell whose content takes focus (the row checkbox, a popup trigger, the ⋯ Button) is a Cell with control holding Select (value = row id, row, col) or Control (row, col). SelectAll goes in the checkbox column''s Head; SelectIndicator and SelectAllIndicator go inside the checkboxes. Group rows and the add row stay plain markup outside the grid.'
    binding: |-
      import { dataTable } from '@fed/vital-ui/primitives';
      import { createParts, usePart } from '@ui-sdk/react/primitive'; // Svelte: createParts, usePart, Part from @ui-sdk/svelte/primitive

      const parts = createParts(dataTable, {
        root: 'table', head: 'th', 'column-header': 'button', 'resize-handle': 'span', row: 'tr',
        display: 'span', editor: 'input', select: 'button', 'select-indicator': 'span',
        'select-all': 'button', 'select-all-indicator': 'span',
      });
      export const DataTable = parts.Root; // rowIds, cols, selectable, cellValue, onCellCommit, sort, onSortChange…
      export const DataTableHead = parts.Head; // value = column key
      // …and the other parts the same way. Cells and controls are keyed by row and column:
      export const DataTableCell = ({ row, col, editable, control, ...props }) =>
        usePart(dataTable, 'cell', { value: \`\${row}:\${col}\`, row, col, editable, control }, props, 'td');
      export const DataTableControl = ({ row, col, ...props }) =>
        usePart(dataTable, 'control', { value: \`\${row}:\${col}\`, row, col }, props, 'button');
    styled:
      - the focused cell (primitive) gets the editing box: white with a 1px --primary-500 box
      - column and row lines --border-overlap, none on the last column and the last row
      - row hover --grayscale-opacity-100, editable cell hover --grayscale-opacity-200, a 1px --primary-500 box while editing
      - checked row --primary-50 with --primary-200 lines
      - sort arrow --grayscale-opacity-400, --primary-500 on the sorted column
      - a 4px --primary-500 line on the resize handle while dragging
      - a group checkbox over the checkbox column; the group label and the add button stay in view while the table scrolls sideways
    pending:
      - 'The focused cell''s look: the contract reuses the editing box (white, 1px --primary-500); Figma has no focused-cell state.'
      - 'Keyboard reach of group rows and the add row: they are outside the grid''s arrow-key navigation for now.'
      - 'One card with group header rows (the contract, as Vital Work and src-v2) or one card per group (vd-rules table-grid.md:117).'
      - 'What a group header shows: the contract has caret, an optional group checkbox, name and 共 N 筆; avatar or color bar not yet.'
      - Two-level grouping and tree rows (indent 24 with a rail, to be drawn by design).
      - 'Checkbox and edge column paddings: the contract uses vd-rules (16/8, last column 24) as for Table; the Vital Work Grid centers the checkbox.'
      - 'Pinned column separator: the contract keeps the column line; a shadow while content scrolls under it is not done yet.'
      - The toolbar inside the card (30px borderless search, filters, grouping, column settings) and adding a column.
      - The open-detail button at the end of an editable text cell.
  alert:
    uiSdk: null
    figma: none
    slots:
      - alert
      - alert-title
      - alert-description
      - alert-action
    attributes: {}
    rules:
      - Inline alert inside the page. For a modal confirmation, use AlertDialog.
  avatar:
    uiSdk: avatar
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=4405-15073
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=4681-14920
    slots:
      - avatar
      - avatar-image
      - avatar-fallback
      - avatar-group
      - avatar-group-count
    attributes:
      data-size:
        on: avatar
        values:
          - xl
          - lg
          - sm
          - xs
          - 2xs
          - 3xs
        default: md (40px)
        note: 60, 48, 32, 24, 20, 16px
      data-color:
        on: avatar
        values:
          - tiffany
          - green
          - orange
          - pink
          - blue
          - sky
          - purple
          - light-gold
          - salmon
          - ice
          - lavender
        default: default
      data-disabled:
        on: avatar
        values:
          - ''
      data-variant:
        on: avatar-group
        values:
          - overlapping
        default: separate
    rules:
      - An avatar shows a photo or text standing for a person or thing. Leave AvatarFallback empty to show the user icon when there is no text.
      - 'Avatar group is markup only (no @ui-sdk module): avatars then avatar-group-count, all 32px.'
      - 'Fewer than 15 people: separate, show 3 then the count. 15 or more: overlapping, show 4 then the count.'
      - Make the group a button when it opens the full list.
    styled:
      - group avatars are sized to 32px
      - disabled draws the veil and ban icon
  pagination:
    uiSdk: pagination
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=617-2743
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=617-2177
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=617-2487
    slots:
      - pagination
      - pagination-list
      - pagination-item
      - pagination-link
      - pagination-first
      - pagination-previous
      - pagination-next
      - pagination-last
      - pagination-ellipsis
    attributes: {}
    rules:
      - Leave PaginationFirst, Previous, Next and Last empty to get VD's icons.
      - Show page numbers in groups of 5.
      - 'The ellipsis opens a menu of the hidden pages: put PaginationEllipsis inside a MenuTrigger in the PaginationItem, and list the pages as MenuItems.'
      - In a table card, use table-pagination around it.
    styled:
      - 30px round items, current page filled
      - the ellipsis inside a MenuTrigger looks like a page item
  table-pagination:
    uiSdk: null
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=617-3019
    slots:
      - table-pagination
      - table-pagination-jump
      - table-pagination-page-size
      - table-pagination-summary
    attributes: {}
    rules:
      - 'The footer of a table card, as its last child: <div data-slot="table-pagination"> holding a pagination (with first, previous, next and last), an optional go-to-page, the page size and the summary, in that order.'
      - 'Go-to-page: <form data-slot="table-pagination-jump"><label>前往第</label><Input inputmode="numeric" /><span>頁 / 共 10 頁</span></form>; leave it out when there are only a few pages.'
      - 'Page size: <div data-slot="table-pagination-page-size"><Select …>10 / 20 / 50</Select><span>筆資料 / 頁</span></div>; default 10, and changing it goes back to page 1.'
      - '<span data-slot="table-pagination-summary" aria-live="polite">第 1 - 10 筆，共 45 筆</span>.'
      - 'Don''t render it when the table is empty. With one page, show it with page 1 and every arrow disabled. A Grid that loads on scroll has no pagination; put 共 N 筆 in the card title instead.'
    styled:
      - 48px, gray, a top line and the card's bottom corners
      - page links and go-to-page on the left, page size and summary on the right, 24px apart
      - go-to-page hides when the footer's content is under 900px wide, page size under 600px
    pending:
      - The translucent blurred background of the Figma footer, for a footer that stays fixed while the table scrolls.
  breadcrumb:
    uiSdk: null
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=2879-9560
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=2465-8519
    slots:
      - breadcrumb
      - breadcrumb-list
      - breadcrumb-item
      - breadcrumb-link
      - breadcrumb-page
      - breadcrumb-separator
      - breadcrumb-ellipsis
    attributes:
      data-size:
        on: breadcrumb
        values:
          - lg
        default: sm (14/20)
        note: lg (20/32, 500) is for page titles; sm for pages and inner blocks
    rules:
      - 'Markup: <nav data-slot="breadcrumb" aria-label="Breadcrumb"><ol data-slot="breadcrumb-list"> with <li data-slot="breadcrumb-item"> holding <a data-slot="breadcrumb-link"> or, for the current page, <span data-slot="breadcrumb-page" aria-current="page">. Put an empty <li data-slot="breadcrumb-separator" aria-hidden="true"> between items.'
      - 'Collapsed levels: put an empty <span data-slot="breadcrumb-ellipsis"> inside a MenuTrigger (with an aria-label) in a breadcrumb-item, and list the hidden levels as MenuItems linking to them.'
    styled:
      - angle-right separators and the ellipsis icon
      - ancestors gray, current page dark, hover primary
  input-group:
    uiSdk: input
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-464
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=8945-33165
    slots:
      - input-group
      - input
      - input-clear
      - input-group-addon
      - input-group-text
      - input-count
    attributes:
      data-align:
        on: input-group-addon
        values:
          - inline-end
        default: inline-start
      data-invalid:
        on: input-count
        values:
          - ''
        note: set it when the text is over the limit
    rules:
      - 'Build it from InputGroup + Input (@ui-sdk input). A prefix icon is <span data-slot="input-group-addon"><svg …/></span> before the Input: a hint, not clickable.'
      - 'A suffix action is <span data-slot="input-group-addon" data-align="inline-end"> after the Input, holding a Button data-variant="text" data-size="icon-md" with an aria-label.'
      - 'A currency or unit is <span data-slot="input-group-text">$</span> before or after the Input.'
      - 'With a character limit, put <div data-slot="input-count">3/20</div> in the field right after the control and set data-invalid when over the limit, and mark the Field invalid so the group''s border turns red too. With a field-description too, put the description first and the count last; the styles show them on one row.'
      - 'An empty InputClear shows a clear button while the field has text.'
      - For a search field use search-bar (input-group with data-variant).
    styled:
      - 32px, outlined like Input; hover, focus and aria-invalid on the input change the group's border
      - 20px icons, 8px from the edge and from the text; unit text 12px from the edge
    pending:
      - 'The borderless 200x32 search of a filter bar (vd-rules filter-bar.md): vd-rules form.md keeps appearance="ghost" to tables and toolbars, so whether a filter bar counts as a toolbar is undecided.'
  search-bar:
    uiSdk: input
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=6534-24709
    slots:
      - input-group
      - input
      - input-clear
    attributes:
      data-variant:
        on: input-group
        values:
          - search-primary
          - search-secondary
        note: 'required; search-primary: 36px filled, the main search of a page; search-secondary: 30px outlined, inside blocks'
    rules:
      - 'Build it from InputGroup + Input + InputClear: <InputGroup data-variant="search-primary"><Input aria-label="Search" /><InputClear aria-label="Clear" /></InputGroup>. Leave InputClear empty.'
      - An advanced-search action goes last in the group as a Button with data-variant="text" data-theme="default".
    styled:
      - the magnifying glass in front, turning primary on focus
      - InputClear shows only while the field has text
      - parts 8px apart
  progress:
    uiSdk: progress
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=15832-25045
    slots:
      - progress
      - progress-track
      - progress-indicator
      - progress-label
      - progress-value
    attributes:
      data-status:
        on: progress
        values:
          - warning
          - success
        note: colors the fill and the message, and adds the status icon
    rules:
      - Put ProgressTrack (with ProgressIndicator) first and the message (ProgressLabel or ProgressValue) after it; the message sits under the bar.
      - 'Waiting to start or unknown progress: value={null}. It shows an empty track; write the message, e.g. "Waiting".'
    styled:
      - 4px bar, message 12/16 under it
  skeleton:
    uiSdk: null
    figma: none
    slots:
      - skeleton
    attributes:
      data-shape:
        on: skeleton
        values:
          - circle
        default: bar
    rules:
      - 'Keep the page frame and replace only the loading content with skeletons (vd-rules states.md); in a table, 3-5 rows. Prefer skeletons to spinners.'
      - Size each skeleton with width and height; mark the loading region aria-busy="true".
    styled:
      - gray, radius 8, a slow pulse that stops when the user prefers reduced motion
  spinner:
    uiSdk: null
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=52-467
    slots:
      - spinner
    attributes: {}
    rules:
      - '<span data-slot="spinner" role="status" aria-label="載入中"></span>, empty; the styles draw it.'
      - 'In a button that is sending: put the spinner in it with data-icon="inline-start", and make the button disabled with aria-busy="true". @ui-sdk Button sets data-pending and aria-busy itself while an async action runs.'
      - 'Loading a block whose layout is unknown: center a spinner with one line of text. Otherwise use skeleton; never a page with only a spinner (vd-rules states.md).'
    styled:
      - 16px; 18px and 20px inside md and lg buttons
      - gray by default; the button's text color inside a button (white in filled buttons); the message color inside field-description
      - one turn per second, half speed when the user prefers reduced motion
    pending:
      - 'Contrast of the gray spinner (--grayscale-opacity-300, from Figma) is low; the contract requires text or an aria-label with it.'
  icon:
    uiSdk: null
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=11894-15542
    slots:
      - icon
    attributes:
      data-name:
        on: icon
        values:
          - angle-down
          - angle-down-solid
          - angle-left
          - angle-left-solid
          - angle-left-to-line
          - angle-right
          - angle-right-solid
          - angle-right-to-line
          - angle-up
          - angle-up-solid
          - angles-left
          - angles-right
          - arrow-right-long
          - arrow-up-right-from-square
          - arrow-up-right-from-square-solid
          - ban
          - bars
          - bell
          - bell-slash
          - calendar-days
          - caret-down-solid
          - caret-left-solid
          - caret-right-solid
          - caret-up-solid
          - check
          - check-solid
          - circle-check
          - circle-check-solid
          - circle-dashed
          - circle-dot
          - circle-exclamation-solid
          - circle-info
          - circle-info-solid
          - circle-minus-solid
          - circle-question
          - circle-user
          - circle-xmark
          - circle-xmark-solid
          - clear
          - clock
          - clock-solid
          - ellipsis
          - ellipsis-vertical
          - exclamation-solid
          - eye
          - eye-slash
          - file-arrow-up-solid
          - file-lines
          - flag
          - gear
          - grip-dots-vertical
          - home
          - inbox
          - life-ring
          - magnifying-glass
          - minus
          - minus-solid
          - note
          - panel-left
          - placeholder
          - placeholder-solid
          - planet-ringed
          - plus
          - shield-check
          - sidebar
          - spinner
          - thumbtack
          - thumbtack-solid
          - user
          - xmark
        note: the icon set, kept in step with src-v2/icons/_source (Regular icons, and Solid ones ending in -solid)
    rules:
      - 'Opt-in: load icons.css (@fed/vital-ui/icons.css, or https://vittal.design/vital-ui/v0/icons.css) after styles.css. It draws each icon from icons/<name>.svg next to it, so a page downloads only the icons it shows.'
      - '<span data-slot="icon" data-name="bell" aria-hidden="true"></span>; an icon that is the only content of a button gets its name from the button''s aria-label.'
      - 'Inside Button (and the other components that size icons), add data-icon="inline-start" or "inline-end" as for an <svg>; elsewhere it is 1em, so set font-size to size it.'
      - 'Where images from another host are blocked (some sandboxed pages), inline the <svg> from icons/<name>.svg instead; it uses currentColor too.'
    styled:
      - one colour, the text colour (currentColor), drawn as a CSS mask

  slider:
    uiSdk: slider
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=1204-3224
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=1204-3113
    slots:
      - slider
      - slider-control
      - slider-track
      - slider-indicator
      - slider-thumb
      - slider-value
    attributes: {}
    rules:
      - 'Compose Slider > SliderControl > SliderTrack > SliderIndicator + SliderThumb. Horizontal only; range, vertical and tick marks are not designed yet.'
      - To show the number while dragging, use a Tooltip on the thumb.
    styled:
      - 4px track, 16px thumb ring, hover and press halos, disabled gray
  toast:
    uiSdk: toast
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=1107-2993
    slots:
      - toast-region
      - toast-list
      - toast
      - toast-icon
      - toast-title
      - toast-description
      - toast-action
      - toast-close
    attributes:
      data-type:
        on: toast
        values:
          - success
          - error
          - info
          - warning
        discouraged:
          - loading
        set: toast.success() / .error() / .info() / .warning()
        note: plain toast() and info are gray
    rules:
      - 'Use for short result feedback. Place ToastRegion once with side="top" align="center". Duration: 4s (createToaster({ duration: 4000 })), 6s for a toast with an action, and an error stays until closed (duration: Infinity).'
      - 'Each toast: an optional empty <span data-slot="toast-icon"> first (it draws the status icon), then ToastTitle, then either ToastAction (a short text action) or an empty ToastClose, not both.'
      - Keep it to one line; don't use ToastDescription.
    styled:
      - 32px, white text on the status color, top center, stacked 8px apart
  segmented:
    uiSdk: segmented-control
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5769-47046
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=2622-7518
    slots:
      - segmented-control
      - segmented-control-item
    attributes:
      data-fill:
        on: segmented-control
        values:
          - ''
        default: items as wide as their text (Figma Hug)
        note: full width with equal items (Figma Fill)
    rules:
      - Pick one of a few functions or views. To filter by data attributes, use Chips or secondary Tabs; to switch content areas, use Tabs.
      - SegmentedControlIndicator is optional; the styles hide it and frame the checked item instead.
    styled:
      - 32px items sharing one border line, checked item framed in primary
    pending:
      - 'A checked item that is disabled: gray text, but the primary border stays. Not in Figma.'
  combobox:
    uiSdk: combobox
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5743-28456
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=531-2237
    slots:
      - combobox-trigger
      - combobox-value
      - combobox-content
      - combobox-search-bar
      - combobox-input
      - combobox-list
      - combobox-item
      - combobox-item-text
      - combobox-item-indicator
      - combobox-empty
      - combobox-input-group
      - combobox-clear
    attributes: {}
    rules:
      - 'Select with search (over 20 options): ComboboxTrigger (with ComboboxValue) opens ComboboxContent sideOffset={8} anchored to it; its first child is <div data-slot="combobox-search-bar"> holding ComboboxInput (placeholder "輸入關鍵字"), then ComboboxEmpty and ComboboxList. Clear the query when it opens.'
      - 'Typing in the field, when the value must be an existing option (a customer, a person): <div data-slot="combobox-input-group"> holding ComboboxInput and an empty ComboboxTrigger. For free text, use Autocomplete instead.'
      - Leave ComboboxItemIndicator and ComboboxTrigger empty to get VD's icons.
      - 'Without a runtime (your own positioned list): set --anchor-width on combobox-content to the field''s width, as @ui-sdk does; the panel stays 120-400px. Rows show the highlight on hover until something sets data-highlighted.'
    styled:
      - field and rows match Select; the search header stays fixed and only the list scrolls
      - matched text in items turns primary
  autocomplete:
    uiSdk: autocomplete
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5743-28456
    slots:
      - autocomplete-input-group
      - autocomplete-input
      - autocomplete-trigger
      - autocomplete-clear
      - autocomplete-content
      - autocomplete-list
      - autocomplete-item
      - autocomplete-item-text
      - autocomplete-empty
    attributes: {}
    rules:
      - 'For huge data where the value is free text (a search query): <div data-slot="autocomplete-input-group"> holding AutocompleteInput and an empty AutocompleteTrigger; AutocompleteContent sideOffset={8} lists suggestions only. No second search box.'
      - If the value must be one of the options, use Combobox with combobox-input-group.
    styled:
      - 32px field like Select, angle up while open
  toolbar:
    uiSdk: toolbar
    figma: matched
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=22425-10187
    slots:
      - toolbar
      - toolbar-group
      - toolbar-count
      - toolbar-button
      - toolbar-separator
    attributes:
      data-variant:
        on: toolbar
        values:
          - batch
        note: 'required for the batch-actions bar; without it the toolbar is unstyled'
      data-theme:
        on: toolbar-button
        values:
          - primary
        note: the select-all button
    rules:
      - 'Batch bar for checked rows: <Toolbar data-variant="batch"> with two ToolbarGroups. First: <span data-slot="toolbar-count">已選擇 <strong>5</strong> 筆</span> and, when the whole page is checked, ToolbarButton data-theme="primary" 全選 N 筆. Second: the actions, a More menu if needed, ToolbarSeparator, and an empty ToolbarButton with aria-label for close.'
      - 'More: <ToolbarButton render={<MenuTrigger />}>更多</ToolbarButton> inside a Menu, with MenuContent side="top".'
    styled:
      - floats 12px from the bottom, centered, 280–800px, dark surface
      - the close xmark and the More angle
  date-picker:
    uiSdk: date-picker
    figma: partial
    figmaLinks:
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=3099-11640
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=5769-47150
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=3098-29752
      - https://www.figma.com/design/JYP7VpkGoqPdDqBeNPjK71/Vittal-Design?node-id=757-5661
    slots:
      - date-picker
      - date-picker-field
      - date-picker-input
      - date-picker-separator
      - date-picker-trigger
      - date-picker-clear
      - date-picker-content
      - date-picker-presets
      - date-picker-preset
      - calendar-header
      - calendar-nav
      - calendar-heading
      - calendar-previous
      - calendar-next
      - calendar-previous-year
      - calendar-next-year
      - calendar-months
      - calendar-grid
      - calendar-weekday
      - calendar-day
      - time-input
      - time-input-segment
      - time-picker
      - time-picker-column
      - time-picker-item
    attributes:
      data-current:
        on: time-picker-item
        values:
          - ''
        note: the time's current value in each column
    rules:
      - 'Field: <div data-slot="date-picker-field"> holding DatePickerInput, an empty DatePickerClear and an empty DatePickerTrigger (both with aria-label). The clear button replaces the calendar icon once there is a value, so also open the popup when the input is clicked: control open/onOpenChange and set it open on input click.'
      - 'Content: DatePickerContent sideOffset={8}, anchored to the field. Inside: <div data-slot="calendar-header"> with two <span data-slot="calendar-nav"> groups (a year button data-slot="calendar-previous-year" + CalendarPrevious; CalendarNext + data-slot="calendar-next-year") around CalendarHeading, then CalendarGrid. The year buttons are plain buttons that move the controlled month by 12.'
      - Render each day as its number (<CalendarDay value={cell.date}>{day}</CalendarDay>) and set weekdayFormat="narrow"; zh-TW otherwise shows 1日 and 週日.
      - 'Range: mode="range" months={2} pageBy="page"; two DatePickerInputs (the second with end) with an empty <span data-slot="date-picker-separator" aria-hidden="true"> between, and two CalendarGrids (offset 0 and 1) inside <div data-slot="calendar-months">. It closes once both ends are picked.'
      - 'Quick options: <div data-slot="date-picker-presets"> above the calendar header, holding DatePickerPresets; your app computes the dates. Choosing one closes the panel.'
      - 'Date+Time: one field with DatePickerInput then TimeInput (granularity="second", hourCycle={24}). The time panel is a separate Popover anchored to the TimeInput: <div data-slot="time-picker"> with three <div data-slot="time-picker-column" role="listbox"> (00–23, 00–59, 00–59) of <button data-slot="time-picker-item">. After a date is picked, move focus to the time. Never show both panels at once.'
    styled:
      - 32px field, calendar icon swapped for clear, the focused range end underlined
      - 34px day circles with 4px gaps; hover ring, selected fill, today dot
      - range bands (chosen /50, preview /100) rounded at row ends
      - time panel 56px columns, current value in primary text
`,Ce=Ps(Cs).components,Dt=new Set(Object.keys({"./alert-dialog.html":0,"./alert.html":0,"./autocomplete.html":0,"./avatar.html":0,"./badge.html":0,"./breadcrumb.html":0,"./button-group.html":0,"./button.html":0,"./card.html":0,"./checkbox.html":0,"./chips.html":0,"./combobox.html":0,"./data-table.html":0,"./date-picker.html":0,"./dialog.html":0,"./field.html":0,"./icon.html":0,"./index.html":0,"./input-group.html":0,"./input.html":0,"./menu.html":0,"./number-input.html":0,"./pagination.html":0,"./popover.html":0,"./progress.html":0,"./radio.html":0,"./search-bar.html":0,"./segmented.html":0,"./select.html":0,"./separator.html":0,"./sheet.html":0,"./skeleton.html":0,"./slider.html":0,"./spinner.html":0,"./split-button.html":0,"./switch.html":0,"./table-pagination.html":0,"./table.html":0,"./tabs.html":0,"./tag.html":0,"./textarea.html":0,"./toast.html":0,"./toolbar.html":0,"./tooltip.html":0}).map(s=>s.slice(2,-5)).filter(s=>s!=="index")),Ls={"not-in-contract":"不在 contract 裡",discouraged:"不建議","unknown-slot":"沒有元件宣告這個 slot（打錯字？）","unknown-attribute":"contract 和 @ui-sdk 都沒有這個屬性（打錯字？）"},xs={matched:"Figma 有原件，已比對",partial:"Figma 部分有，其他依 rules／src-v2",none:"Figma 沒有，依 rules／src-v2"},T=(s,e={},...t)=>{const n=Object.assign(document.createElement(s),e);return n.append(...t),n},Ze=s=>T("ul",{},...s.map(e=>T("li",{},e))),Ct=(s,e=[])=>e.length?T("details",{className:"cg-notes"},T("summary",{},`${s}（${e.length}）`),Ze(e)):"";function Es(s,e){var l;const t=Ce[e];if(!t){s.prepend(T("p",{},`support.yaml 裡沒有 ${e}`));return}document.title=`${e}：Vital UI`;const n=As(s,Ce,{strict:!0}),i=Ds(s,t),a=n.issues.length>0||i.length>0,o=T("div",{className:"cg-checks"},T("strong",{},a?"檢查沒通過":"檢查通過"),T("div",{},`data-* 值：檢查 ${n.checked} 個，${n.issues.length} 個問題`),n.issues.length?Ze(n.issues.map(c=>`${c.slot} ${c.attribute}="${c.value}"：${Ls[c.reason]}`)):"",T("div",{},i.length?`頁面還沒展示（${i.length}）：`:`覆蓋率：support.yaml 宣告的 ${t.slots.length} 個 slot 和所有 data-* 值都有展示`),i.length?Ze(i):"");a&&(o.dataset.failed="");const r=(l=t.figmaLinks)!=null&&l.length?T("span",{},"Figma：",...t.figmaLinks.flatMap((c,p)=>{var d;return[p?"、":"",T("a",{href:c,target:"_blank",rel:"noreferrer"},((d=c.match(/node-id=([\d-]+)/))==null?void 0:d[1])??c)]})):"";s.prepend(T("header",{className:"cg-head"},T("a",{className:"cg-back",href:"./index.html"},"← 全部元件"),T("h1",{},e),T("p",{className:"cg-meta"},T("span",{},xs[t.figma]),T("span",{},t.uiSdk?`@ui-sdk：${t.uiSdk}`:t.primitive?`VD primitive：${t.primitive}`:"純 markup，沒有 @ui-sdk 元件"),r),o,Ct("規則",t.rules),Ct("待決定",t.pending)))}function $s(s){const e=Object.keys(Ce);s.append(T("header",{className:"cg-head"},T("h1",{},"Vital UI 元件"),T("p",{className:"cg-meta"},`support.yaml 有 ${e.length} 個元件，${e.filter(t=>Dt.has(t)).length} 個有元件頁。每頁用 plain HTML 寫，打開時檢查 data-* 值和覆蓋率。`)),T("table",{className:"cg-index"},T("thead",{},T("tr",{},...["元件","Figma","行為","待決定"].map(t=>T("th",{},t)))),T("tbody",{},...e.map(t=>{var i;const n=Ce[t];return T("tr",{},T("td",{},Dt.has(t)?T("a",{href:`./${t}.html`},t):`${t}（還沒有頁面）`),T("td",{},n.figma),T("td",{},n.uiSdk?`@ui-sdk ${n.uiSdk}`:n.primitive??"markup"),T("td",{},String(((i=n.pending)==null?void 0:i.length)??0)))}))))}const et=document.querySelector("main.cg-page");for(const s of et.querySelectorAll('input[type="checkbox"][data-indeterminate]'))s.indeterminate=!0;const Lt=document.body.dataset.component;Lt?Es(et,Lt):$s(et);
