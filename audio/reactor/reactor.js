(()=>{var Nt=Object.defineProperty;var Ot=Object.getOwnPropertyDescriptor;var k=(n,t,e,s)=>{for(var i=s>1?void 0:s?Ot(t,e):t,r=n.length-1,o;r>=0;r--)(o=n[r])&&(i=(s?o(t,e,i):o(i))||i);return s&&i&&Nt(t,e,i),i};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Y=globalThis,K=Y.ShadowRoot&&(Y.ShadyCSS===void 0||Y.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,et=Symbol(),pt=new WeakMap,H=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(K&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=pt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&pt.set(e,t))}return t}toString(){return this.cssText}},ft=n=>new H(typeof n=="string"?n:n+"",void 0,et),st=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new H(e,n,et)},mt=(n,t)=>{if(K)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=Y.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},it=K?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return ft(e)})(n):n;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Ut,defineProperty:Bt,getOwnPropertyDescriptor:Lt,getOwnPropertyNames:kt,getOwnPropertySymbols:Ht,getPrototypeOf:Dt}=Object,C=globalThis,gt=C.trustedTypes,qt=gt?gt.emptyScript:"",zt=C.reactiveElementPolyfillSupport,D=(n,t)=>n,q={toAttribute(n,t){switch(t){case Boolean:n=n?qt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Z=(n,t)=>!Ut(n,t),yt={attribute:!0,type:String,converter:q,reflect:!1,useDefault:!1,hasChanged:Z};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),C.litPropertyMetadata??(C.litPropertyMetadata=new WeakMap);var E=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=yt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Bt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=Lt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let h=i?.call(this);r?.call(this,o),this.requestUpdate(t,h,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??yt}static _$Ei(){if(this.hasOwnProperty(D("elementProperties")))return;let t=Dt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(D("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(D("properties"))){let e=this.properties,s=[...kt(e),...Ht(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(it(i))}else t!==void 0&&e.push(it(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:q).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:q;this._$Em=i;let h=o.fromAttribute(e,r.type);this[i]=h??this._$Ej?.get(i)??h,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),s??(s=o.getPropertyOptions(t)),!((s.hasChanged??Z)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,h=this[i];o!==!0||this._$AL.has(i)||h===void 0||this.C(i,void 0,r,h)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[D("elementProperties")]=new Map,E[D("finalized")]=new Map,zt?.({ReactiveElement:E}),(C.reactiveElementVersions??(C.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var G=globalThis,$t=n=>n,J=G.trustedTypes,vt=J?J.createPolicy("lit-html",{createHTML:n=>n}):void 0,Et="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,wt="?"+T,Gt=`<${wt}>`,O=document,I=()=>O.createComment(""),F=n=>n===null||typeof n!="object"&&typeof n!="function",lt=Array.isArray,It=n=>lt(n)||typeof n?.[Symbol.iterator]=="function",rt=`[ 	
\f\r]`,z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xt=/-->/g,At=/>/g,R=RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_t=/'/g,bt=/"/g,Ct=/^(?:script|style|textarea|title)$/i,ut=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),Tt=ut(1),te=ut(2),ee=ut(3),U=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),St=new WeakMap,N=O.createTreeWalker(O,129);function Mt(n,t){if(!lt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return vt!==void 0?vt.createHTML(t):t}var Ft=(n,t)=>{let e=n.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=z;for(let h=0;h<e;h++){let a=n[h],d,p,u=-1,x=0;for(;x<a.length&&(o.lastIndex=x,p=o.exec(a),p!==null);)x=o.lastIndex,o===z?p[1]==="!--"?o=xt:p[1]!==void 0?o=At:p[2]!==void 0?(Ct.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=R):p[3]!==void 0&&(o=R):o===R?p[0]===">"?(o=i??z,u=-1):p[1]===void 0?u=-2:(u=o.lastIndex-p[2].length,d=p[1],o=p[3]===void 0?R:p[3]==='"'?bt:_t):o===bt||o===_t?o=R:o===xt||o===At?o=z:(o=R,i=void 0);let v=o===R&&n[h+1].startsWith("/>")?" ":"";r+=o===z?a+Gt:u>=0?(s.push(d),a.slice(0,u)+Et+a.slice(u)+T+v):a+T+(u===-2?h:v)}return[Mt(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},j=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0,h=t.length-1,a=this.parts,[d,p]=Ft(t,e);if(this.el=n.createElement(d,s),N.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=N.nextNode())!==null&&a.length<h;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Et)){let x=p[o++],v=i.getAttribute(u).split(T),$=/([.?@])?(.*)/.exec(x);a.push({type:1,index:r,name:$[2],strings:v,ctor:$[1]==="."?ot:$[1]==="?"?at:$[1]==="@"?ht:L}),i.removeAttribute(u)}else u.startsWith(T)&&(a.push({type:6,index:r}),i.removeAttribute(u));if(Ct.test(i.tagName)){let u=i.textContent.split(T),x=u.length-1;if(x>0){i.textContent=J?J.emptyScript:"";for(let v=0;v<x;v++)i.append(u[v],I()),N.nextNode(),a.push({type:2,index:++r});i.append(u[x],I())}}}else if(i.nodeType===8)if(i.data===wt)a.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(T,u+1))!==-1;)a.push({type:7,index:r}),u+=T.length-1}r++}}static createElement(t,e){let s=O.createElement("template");return s.innerHTML=t,s}};function B(n,t,e=n,s){if(t===U)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=F(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=B(n,i._$AS(n,t.values),i,s)),t}var nt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??O).importNode(e,!0);N.currentNode=i;let r=N.nextNode(),o=0,h=0,a=s[0];for(;a!==void 0;){if(o===a.index){let d;a.type===2?d=new V(r,r.nextSibling,this,t):a.type===1?d=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(d=new ct(r,this,t)),this._$AV.push(d),a=s[++h]}o!==a?.index&&(r=N.nextNode(),o++)}return N.currentNode=O,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},V=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=B(this,t,e),F(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==U&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):It(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&F(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=j.createElement(Mt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new nt(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=St.get(t.strings);return e===void 0&&St.set(t.strings,e=new j(t)),e}k(t){lt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new n(this.O(I()),this.O(I()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=$t(t).nextSibling;$t(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},L=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=m}_$AI(t,e=this,s,i){let r=this.strings,o=!1;if(r===void 0)t=B(this,t,e,0),o=!F(t)||t!==this._$AH&&t!==U,o&&(this._$AH=t);else{let h=t,a,d;for(t=r[0],a=0;a<r.length-1;a++)d=B(this,h[s+a],e,a),d===U&&(d=this._$AH[a]),o||(o=!F(d)||d!==this._$AH[a]),d===m?t=m:t!==m&&(t+=(d??"")+r[a+1]),this._$AH[a]=d}o&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ot=class extends L{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},at=class extends L{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},ht=class extends L{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=B(this,t,e,0)??m)===U)return;let s=this._$AH,i=t===m&&s!==m||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==m&&(s===m||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ct=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){B(this,t)}};var jt=G.litHtmlPolyfillSupport;jt?.(j,V),(G.litHtmlVersions??(G.litHtmlVersions=[])).push("3.3.3");var Pt=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new V(t.insertBefore(I(),r),r,void 0,e??{})}return i._$AI(n),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var W=globalThis,M=class extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};M._$litElement$=!0,M.finalized=!0,W.litElementHydrateSupport?.({LitElement:M});var Vt=W.litElementPolyfillSupport;Vt?.({LitElement:M});(W.litElementVersions??(W.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Rt=n=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,t)}):customElements.define(n,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wt={attribute:!0,type:String,converter:q,reflect:!1,hasChanged:Z},Xt=(n=Wt,t,e)=>{let{kind:s,metadata:i}=e,r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),s==="setter"&&((n=Object.create(n)).wrapped=!0),r.set(e.name,n),s==="accessor"){let{name:o}=e;return{set(h){let a=t.get.call(this);t.set.call(this,h),this.requestUpdate(o,a,n,!0,h)},init(h){return h!==void 0&&this.C(o,void 0,n,h),h}}}if(s==="setter"){let{name:o}=e;return function(h){let a=this[o];t.call(this,h),this.requestUpdate(o,a,n,!0,h)}}throw Error("Unsupported decorator location: "+s)};function X(n){return(t,e)=>typeof e=="object"?Xt(n,t,e):((s,i,r)=>{let o=i.hasOwnProperty(r);return i.constructor.createProperty(r,s),o?Object.getOwnPropertyDescriptor(i,r):void 0})(n,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Reject Reactor v3 / Phillip Jones. Modified performance edition. SPDX-License-Identifier: Apache-2.0. See credits.txt */var dt=class{constructor(){this.phaserFilters=[];this.recorderNode=null;this.recBuffersL=[];this.recBuffersR=[];this.recLength=0;this.isStuttering=!1;this.activeSources=new Set;this.nextStartTime=0;this.isPlaying=!1;this.currentDistType="TUBE";this.ctx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:48e3}),this.fxInput=this.ctx.createGain(),this.stutterGate=this.ctx.createGain(),this.hpf=this.ctx.createBiquadFilter(),this.bitCrush=this.ctx.createWaveShaper(),this.distortion=this.ctx.createWaveShaper(),this.lpf=this.ctx.createBiquadFilter(),this.masterOut=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.phaserInput=this.ctx.createGain(),this.phaserOutput=this.ctx.createGain(),this.phaserLfo=this.ctx.createOscillator(),this.phaserLfoGain=this.ctx.createGain(),this.setupPhaser(),this.delay=this.ctx.createDelay(2),this.delayGain=this.ctx.createGain(),this.convolver=this.ctx.createConvolver(),this.reverbGain=this.ctx.createGain(),this.lpf.type="lowpass",this.lpf.frequency.value=22e3,this.hpf.type="highpass",this.hpf.frequency.value=20,this.distortion.curve=this.makeDistortionCurve(0,"TUBE"),this.bitCrush.curve=this.makeBitCrushCurve(0),this.delay.delayTime.value=.3,this.delayGain.gain.value=0,this.reverbGain.gain.value=0,this.setReverbImpulse(1.5,3),this.analyser.fftSize=2048,this.fxInput.connect(this.stutterGate),this.stutterGate.connect(this.hpf),this.hpf.connect(this.bitCrush),this.bitCrush.connect(this.distortion),this.distortion.connect(this.phaserInput),this.phaserInput.connect(this.lpf),this.phaserInput.connect(this.phaserFilters[0]),this.phaserFilters[this.phaserFilters.length-1].connect(this.phaserOutput),this.phaserOutput.connect(this.lpf),this.lpf.connect(this.analyser),this.lpf.connect(this.delay),this.delay.connect(this.delayGain),this.delayGain.connect(this.analyser),this.lpf.connect(this.reverbGain),this.reverbGain.connect(this.convolver),this.convolver.connect(this.analyser),this.analyser.connect(this.masterOut);let t=this.ctx.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=5,t.ratio.value=16,t.attack.value=.003,t.release.value=.17,this.analyser.disconnect(this.masterOut),this.analyser.connect(t),t.connect(this.masterOut),this.masterOut.gain.value=.82,this.masterOut.connect(this.ctx.destination),this.phaserLfo.type="sine",this.phaserLfo.frequency.value=.5,this.phaserLfo.start()}setupPhaser(){for(let t=0;t<4;t++){let e=this.ctx.createBiquadFilter();e.type="allpass",e.frequency.value=1e3,this.phaserFilters.push(e),t>0&&this.phaserFilters[t-1].connect(e)}this.phaserLfo.connect(this.phaserLfoGain),this.phaserFilters.forEach(t=>{this.phaserLfoGain.connect(t.frequency)}),this.phaserOutput.gain.value=0}makeDistortionCurve(t,e){this.currentDistType=e;let s=44100,i=new Float32Array(s);for(let r=0;r<s;++r){let o=r*2/s-1;if(e==="CRUSH"){let h=2+(1-t)*16;i[r]=Math.round(o*h)/h}else if(e==="FUZZ")if(t<.05)i[r]=o;else{let h=1+t*50,a=o*h;a>.8&&(a=.8),a<-.8&&(a=-.8),i[r]=a}else{let h=t*12,a=Math.PI/180;t<.01?i[r]=o:i[r]=Math.tanh((1+h*.42)*o)/(1+h*.08)}}return i}makeBitCrushCurve(t){let s=new Float32Array(44100);if(t<=.01){for(let o=0;o<44100;o++)s[o]=o*2/44100-1;return s}let i=16-t*14,r=Math.pow(2,i);for(let o=0;o<44100;o++){let h=o*2/44100-1;s[o]=Math.round(h*r)/r}return s}setBitCrush(t){this.bitCrush.curve=this.makeBitCrushCurve(t)}setPhaser(t){this.phaserOutput.gain.setTargetAtTime(t,this.ctx.currentTime,.1),this.phaserLfoGain.gain.setTargetAtTime(t*1e3,this.ctx.currentTime,.1),this.phaserLfo.frequency.setTargetAtTime(.2+t*2,this.ctx.currentTime,.1)}setReverbImpulse(t,e){let s=this.ctx.sampleRate,i=s*t,r=this.ctx.createBuffer(2,i,s);for(let o=0;o<2;o++){let h=r.getChannelData(o);for(let a=0;a<i;a++)h[a]=(Math.random()*2-1)*Math.pow(1-a/i,e)}this.convolver.buffer=r}async playBuffer(t){if(!this.isPlaying)return;let e=this.ctx.createBufferSource();e.buffer=t,e.connect(this.fxInput),e.onended=()=>this.activeSources.delete(e),this.activeSources.add(e);let s=this.ctx.currentTime;this.nextStartTime<s&&(this.nextStartTime=s+.1),e.start(this.nextStartTime),this.nextStartTime+=t.duration}reset(){this.nextStartTime=0,this.activeSources.forEach(t=>t.stop()),this.activeSources.clear()}setLPF(t){this.lpf.frequency.setTargetAtTime(t,this.ctx.currentTime,.1)}setHPF(t){this.hpf.frequency.setTargetAtTime(t,this.ctx.currentTime,.1)}setDistortion(t,e){this.distortion.curve=this.makeDistortionCurve(t,e)}setDelayMix(t){this.delayGain.gain.setTargetAtTime(t,this.ctx.currentTime,.1)}setDelayTime(t){this.delay.delayTime.setTargetAtTime(t,this.ctx.currentTime,.1)}setReverbMix(t){this.reverbGain.gain.setTargetAtTime(t,this.ctx.currentTime,.1)}triggerStutter(t){if(t&&!this.isStuttering){this.isStuttering=!0;let e=()=>{if(!this.isStuttering){this.stutterGate.gain.value=1;return}let s=this.ctx.currentTime;this.stutterGate.gain.setTargetAtTime(0,s,.002),this.stutterGate.gain.setTargetAtTime(1,s+.08,.002),this.gateTimer=setTimeout(e,160)};e()}else t||(clearTimeout(this.gateTimer),this.isStuttering=!1,this.stutterGate.gain.cancelScheduledValues(this.ctx.currentTime),this.stutterGate.gain.setTargetAtTime(1,this.ctx.currentTime,.05))}triggerTapeStop(){let t=this.ctx.currentTime;this.activeSources.forEach(e=>{try{e.playbackRate.cancelScheduledValues(t),e.playbackRate.setValueAtTime(1,t),e.playbackRate.linearRampToValueAtTime(.01,t+.5)}catch{}}),setTimeout(()=>{this.activeSources.forEach(e=>{try{e.playbackRate.setValueAtTime(1,this.ctx.currentTime)}catch{}})},600)}startRecording(){this.recorderNode||(this.recBuffersL=[],this.recBuffersR=[],this.recLength=0,this.recorderNode=this.ctx.createScriptProcessor(4096,2,2),this.recorderNode.onaudioprocess=t=>{let e=t.inputBuffer.getChannelData(0),s=t.inputBuffer.getChannelData(1);this.recBuffersL.push(new Float32Array(e)),this.recBuffersR.push(new Float32Array(s)),this.recLength+=e.length,t.outputBuffer.getChannelData(0).fill(0),t.outputBuffer.getChannelData(1).fill(0)},this.masterOut.connect(this.recorderNode),this.recorderNode.connect(this.ctx.destination))}stopRecording(){if(!this.recorderNode)return;this.recorderNode.onaudioprocess=null,this.recorderNode.disconnect(),this.masterOut.disconnect(this.recorderNode),this.recorderNode=null;let t=this.mergeBuffers(this.recBuffersL,this.recLength),e=this.mergeBuffers(this.recBuffersR,this.recLength),s=this.interleave(t,e),i=this.encodeWAV(s),r=new Blob([i],{type:"audio/wav"});return this.recBuffersL=[],this.recBuffersR=[],r}mergeBuffers(t,e){let s=new Float32Array(e),i=0;for(let r=0;r<t.length;r++)s.set(t[r],i),i+=t[r].length;return s}interleave(t,e){let s=t.length+e.length,i=new Float32Array(s),r=0,o=0;for(;r<s;)i[r++]=t[o],i[r++]=e[o],o++;return i}writeString(t,e,s){for(let i=0;i<s.length;i++)t.setUint8(e+i,s.charCodeAt(i))}encodeWAV(t){let e=new ArrayBuffer(44+t.length*2),s=new DataView(e),i=this.ctx.sampleRate;this.writeString(s,0,"RIFF"),s.setUint32(4,36+t.length*2,!0),this.writeString(s,8,"WAVE"),this.writeString(s,12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,2,!0),s.setUint32(24,i,!0),s.setUint32(28,i*4,!0),s.setUint16(32,4,!0),s.setUint16(34,16,!0),this.writeString(s,36,"data"),s.setUint32(40,t.length*2,!0);let r=44;for(let o=0;o<t.length;o++,r+=2){let h=Math.max(-1,Math.min(1,t[o]));s.setInt16(r,h<0?h*32768:h*32767,!0)}return s}},P=class extends M{constructor(){super(...arguments);this.shape="icosahedron";this.noise=0;this.running=!0;this.rotX=.54;this.rotY=.75;this.loop=()=>{if(!this.running)return;requestAnimationFrame(this.loop);let e=performance.now(),s=matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.stamp&&e-this.stamp<(s?600:this.analyser?36:125)||(this.stamp=e,!this.canvas.clientWidth||!this.canvas.clientHeight))return;let i=this.canvas.width=Math.ceil(this.canvas.clientWidth*1.65),r=this.canvas.height=Math.ceil(this.canvas.clientHeight*1.65),o=i/2,h=r/2,a=new Uint8Array(12);this.analyser?.getByteFrequencyData(a);let d=0;for(let c=0;c<5;c++)d+=a[c];d/=5;let p=!1;this.ctx.fillStyle="#000",this.ctx.fillRect(0,0,i,r);let u=0,x=0;p&&(Math.random()>.8&&(this.ctx.fillStyle="#020",this.ctx.fillRect(0,0,i,r)),u=(Math.random()-.5)*4,x=(Math.random()-.5)*4),this.ctx.save(),this.ctx.translate(o+u,h+x),this.ctx.strokeStyle="#91ff55",this.ctx.lineWidth=1.55,s?(this.rotX=.77,this.rotY=.54):(this.rotX+=.007+d/255*.06,this.rotY+=.018);let v=Math.min(i,r)*(this.shape==="icosahedron"?.195:.263)*(1+d/1180),$=[],w=[];if(this.shape==="cube")$=[{x:-1,y:-1,z:-1},{x:1,y:-1,z:-1},{x:1,y:1,z:-1},{x:-1,y:1,z:-1},{x:-1,y:-1,z:1},{x:1,y:-1,z:1},{x:1,y:1,z:1},{x:-1,y:1,z:1}],w=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];else if(this.shape==="pyramid")$=[{x:0,y:-1,z:0},{x:-1,y:1,z:-1},{x:1,y:1,z:-1},{x:1,y:1,z:1},{x:-1,y:1,z:1}],w=[[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1]];else if(this.shape==="sphere"){for(let l=0;l<6;l++){let A=Math.PI*l/5-Math.PI/2,y=Math.cos(A),S=Math.sin(A);for(let _=0;_<12;_++){let b=Math.PI*2*_/12;$.push({x:Math.cos(b)*y,y:S,z:Math.sin(b)*y})}}for(let l=0;l<$.length;l++)l%12!==11?w.push([l,l+1]):w.push([l,l-12+1]),l+12<$.length&&w.push([l,l+12])}else if(this.shape==="donut"){for(let y=0;y<12;y++){let S=y*Math.PI*2/12;for(let _=0;_<8;_++){let b=_*Math.PI*2/8;$.push({x:(1+.4*Math.cos(b))*Math.cos(S),y:.4*Math.sin(b),z:(1+.4*Math.cos(b))*Math.sin(S)})}}for(let y=0;y<$.length;y++){let _=Math.floor(y/8)*8+(y+1)%8;w.push([y,_]);let b=(y+8)%$.length;w.push([y,b])}}else{let c=(1+Math.sqrt(5))/2;$=[[-1,c,0],[1,c,0],[-1,-c,0],[1,-c,0],[0,-1,c],[0,1,c],[0,-1,-c],[0,1,-c],[c,0,-1],[c,0,1],[-c,0,-1],[-c,0,1]].map(l=>({x:l[0],y:l[1],z:l[2]}))}let g=$.map(c=>{let f=c.x,l=c.y,A=c.z;if(p||this.noise>0){let tt=p?.8:this.noise*.1;f+=(Math.random()-.5)*tt,l+=(Math.random()-.5)*tt,A+=(Math.random()-.5)*tt}let y=l*Math.cos(this.rotX)-A*Math.sin(this.rotX),S=l*Math.sin(this.rotX)+A*Math.cos(this.rotX);l=y,A=S;let _=f*Math.cos(this.rotY)+A*Math.sin(this.rotY);S=-f*Math.sin(this.rotY)+A*Math.cos(this.rotY),f=_,A=S;let b=100/(100+A*v*.1);return{x:f*v*b,y:l*v*b}});if(this.ctx.beginPath(),this.shape==="icosahedron")for(let c=0;c<g.length;c++)for(let f=c+1;f<g.length;f++)Math.hypot(g[c].x-g[f].x,g[c].y-g[f].y)<v*1.5&&(this.ctx.moveTo(g[c].x,g[c].y),this.ctx.lineTo(g[f].x,g[f].y));else for(let[c,f]of w)c<g.length&&f<g.length&&(this.ctx.moveTo(g[c].x,g[c].y),this.ctx.lineTo(g[f].x,g[f].y));if(this.ctx.stroke(),p){this.ctx.fillStyle="#f00";for(let c=0;c<3;c++){let f=Math.random()*i,l=Math.random()*r;this.ctx.fillRect(f-i/2,l-r/2,Math.random()*15,1)}}this.ctx.restore()}}firstUpdated(){this.canvas=this.shadowRoot.querySelector("canvas"),this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.ctx.imageSmoothingEnabled=!0,this.loop()}disconnectedCallback(){this.running=!1,super.disconnectedCallback()}render(){return Tt`<canvas></canvas>`}};P.styles=st`:host { background: #000; display: block; width: 100%; height: 100%; overflow: hidden; box-sizing:border-box; } canvas { width: 100%; height: 100%; display: block; }`,k([X({attribute:!1})],P.prototype,"analyser",2),k([X({type:String})],P.prototype,"shape",2),k([X({type:Number})],P.prototype,"noise",2),P=k([Rt("future-gyro")],P);window.ReactorEngine=dt;})();

/*! Reject Reactor / browser transport. Original session 01. */
(() => {
'use strict';
const $=k=>document.getElementById(k), set=(k,x)=>{$(k).textContent=x}, pressed=(k,y)=>$(k).setAttribute('aria-pressed',String(y));
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v)), clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const take=window.take, secs=take.seconds, original={};
for (const k of ['tip','mixHelp','key','provenance']) original[k]=$(k).innerHTML;
let mode='replay', phase='idle', engine, decoded, pos=0, anchor=0, duration=secs, epoch=0, socket, msgTimer, lastStyle, limit=90;
let packets=[],received=0,started=false,done=false,gaps=0,segments=[],controlLog=[],livePeaks=[],liveMix=0;
let fileURL=null,gate=false,thin=false,shapes=['donut','icosahedron','cube','pyramid','sphere'],shape=0;
const gyro=document.querySelector('future-gyro'), wave=$('wave'), pad=$('pad'), trace=$('trace'), scope=wave.getContext('2d'), line=trace.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const active=()=>phase!=='idle', live=()=>mode==='live';
const fxKeys=['cut','echo','room','drive'], val=k=>Number($(k).value);
const getPair=()=>({a:$('a').value,b:$('b').value});
let phrases={a:take.prompts[0],b:take.prompts[1]};
const update=(phaseName,text)=>{
  phase=phaseName; const isOn=active();
  if(text!==undefined)set('feedback',text);
  document.body.classList.toggle('playing',phase==='play');
  $('record').disabled=phase!=='play';
  $('play').firstElementChild.textContent=isOn?(live()||phase!=='play'?'■':'Ⅱ'):'▶';
  $('play').lastElementChild.textContent=isOn?(phase==='play'&&!live()?'Pause':'Stop'):(live()?'Go live':(pos>0&&pos<secs?'Resume':'Play session'));
};
function audio(){
  if(!engine){
    engine=new window.ReactorEngine(); engine.lpf.Q.value=-3; engine.hpf.Q.value=-3;
    engine.setDelayTime(.242); applyFX('drive');engine.setHPF(thin?510:20);
  }
  return engine.ctx.resume();
}
function applyFX(key){
  const x=val('cut')/100, y=val('echo')/100, f=Math.round(140*Math.pow(20000/140,x));
  $('cursor').style.left='calc('+(100*x)+'% + '+(11-22*x)+'px)';
  $('cursor').style.top='calc('+(100*(1-y))+'% + '+(-11+22*y)+'px)';
  set('filterValue',f>=1000?+(f/1000).toFixed(1)+'k':f+'');
  $('cut').setAttribute('aria-valuetext',f+' Hz');
  for(const k of ['room','echo','drive'])set(k+'Value',val(k)+'%');
  pressed('gate',gate); pressed('thin',thin);
  const count=Number(x<1)+Number(y>0)+Number(val('drive')>0)+Number(val('room')>0)+Number(gate)+Number(thin);
  set('fxread',count?count+' FX ON':'DRY');
  if(engine){
    engine.setLPF(f);engine.setDelayMix(.68*y);engine.setReverbMix(val('room')/120);
    if(key==='drive')engine.setDistortion(val('drive')/100,'TUBE');
    engine.triggerStutter(gate&&phase==='play');engine.setHPF(thin?510:20);
  }
}
for (const k of fxKeys)$(k).oninput=()=>{if(k==='cut'||k==='echo')pad.classList.add('touched');applyFX(k)};
$('thin').onclick=()=>{thin=!thin;applyFX()};
$('gate').onclick=()=>{gate=!gate;applyFX()};
$('dry').onclick=()=>{
  gate=thin=false;for(const k of fxKeys)$(k).value=k==='cut'?100:0;
  pad.classList.remove('touched');applyFX('drive');
};
$('form').onclick=()=>{shape=(shape+1)%shapes.length;gyro.shape=shapes[shape];set('shape','0'+(shape+1))};
function touch(e){
 const b=pad.getBoundingClientRect();
 const v=(t,l)=>Math.round(100*clamp((t-11)/Math.max(1,l-22)));
 $('cut').value=v(e.clientX-b.left,b.width);$('echo').value=100-v(e.clientY-b.top,b.height);
 pad.classList.add('touched');applyFX();
}
pad.onpointerdown=e=>{if(e.isPrimary){pad.setPointerCapture(e.pointerId);touch(e)}};
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))touch(e)};
function endRecording(){
 if(!engine?.recorderNode)return;
 const out=engine.stopRecording();pressed('record',false);$('record').innerHTML='<span aria-hidden="true">●</span> Record';
 if(out.size>44){
   if(fileURL)URL.revokeObjectURL(fileURL);fileURL=URL.createObjectURL(out);$('save').href=fileURL;
   $('save').download='Reject Reactor - '+(live()?'Live':'Session 01')+'.wav';
   $('save').hidden=false;set('recstate','Your mix is ready · '+((out.size-44)/engine.ctx.sampleRate/4).toFixed(1)+' s');
 }else{set('recstate','Try a longer recording.')}
}
$('record').onclick=()=>{
 if(engine?.recorderNode){endRecording();return}
 if(!engine||phase!=='play')return;
 $('recordinfo').hidden=false;$('save').hidden=true;
 try{engine.startRecording();$('record').textContent='■ Finish';pressed('record',true);set('recstate','Recording your mix · Finish to save')}
 catch(err){set('recstate','WAV recording is unavailable in this browser.')}
};
function weights(x,follow=true){
 const b=Math.round(100*x),a=100-b;
 set('aPct',a+'%');set('bPct',b+'%');$('aBar').style.width=a+'%';$('bBar').style.width=b+'%';
 if(follow)$('mix').value=b;
 $('mix').setAttribute('aria-valuetext',a+'% A and '+b+'% B');
}
function size(c){
 const r=Math.min(devicePixelRatio||1,2);
 const w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);
 if(w>0&&h>0&&(w!==c.width||h!==c.height)){c.width=w;c.height=h}
}
const scopeData=new Uint8Array(2048);
function draw(){
 size(wave);size(trace);
 const w=wave.width,h=wave.height,t=w*pos/duration;
 scope.clearRect(0,0,w,h);
 const peaks=live()?livePeaks:take.peaks,step=w/(live()?duration*5:peaks.length);
 scope.fillStyle='#374936';scope.fillRect(2,h/2,w-4,1);
 for(let i=0;i<peaks.length;i++){
   let m=Math.min(.88*h,Math.max(2,h*peaks[i]/70));
   scope.fillStyle=i*step<=t?'#adff76':'#879d84';
   scope.fillRect(2+i*step,(h-m)/2,Math.max(1,step*.74),m);
 }
 for(const [a] of live()?controlLog:take.events) if(a>0){
   const x=a*w/duration;scope.fillStyle='#dcf7b5';scope.fillRect(x,1,2,h*.19);
 }
 scope.fillStyle='#c0ff80';scope.fillRect(clamp(t,2,w-4),1,2,h-2);
 if(!live())$('seek').value=pos;
 $('seek').setAttribute('aria-valuetext',clock(pos)+' of '+clock(duration));
 set('time',clock(pos));
 if(!live()){
   let event=take.events[0];for(const c of take.events)if(c[0]<=pos)event=c;
   if(lastStyle!==event[0]){
    weights(event[1]);lastStyle=event[0];
    if(phase==='play')set('feedback',((take.events.indexOf(event)===0)?'Opening':('Move '+take.events.indexOf(event)+' / 7'))+' · '+clock(event[0])+' · '+Math.round(100-100*event[1])+'% A  /  '+Math.round(100*event[1])+'% B');
   }
 }else if(phase==='play'){
  let style=controlLog[0];for(const e of controlLog)if(e[0]<=pos)style=e;
  if(style)set('buffer','Hearing '+Math.round(style[1]*100)+'% B · '+Math.max(0,received-pos).toFixed(1)+' s queued');
 }
 line.clearRect(0,0,trace.width,trace.height);
 if(phase!=='play'||reduce.matches||!engine)return;
 engine.analyser.getByteTimeDomainData(scopeData);
 line.lineWidth=1.6*(devicePixelRatio||1);line.strokeStyle=pad.classList.contains('touched')?'#9fff57':'#97ff5580';line.beginPath();
 for(let i=0;i<scopeData.length;i+=4){
   const x=(i/2044)*trace.width,y=trace.height*clamp(.50+(scopeData[i]-128)/160);
   if(i===0)line.moveTo(x,y);else line.lineTo(x,y);
 }
 line.stroke();
}
let raf=0,last=0;
function refresh(ts){
 raf=0;
 if(ts-last>(reduce.matches?200:40)){
   last=ts;
   if(phase==='play'&&engine){
    const now=engine.ctx.currentTime;
    if(!live()){
      pos=clamp(now-anchor,0,secs);
      if(pos>=secs){stop('End of session · Play again or jump to 0:14',true);return}
    }else{
      while(segments.length>1&&now>=segments[1].time)segments.shift();
      if(segments.length)pos=clamp(segments[0].at+Math.max(0,now-segments[0].time),0,received);
      if(done&&now>=engine.nextStartTime){stop('Live take complete · '+Math.round(received)+' seconds',true);return}
    }
   }
   draw();
 }
 if(active())animate();
}
function animate(){if(!raf)raf=requestAnimationFrame(refresh)}
window.addEventListener('resize',draw);
function stop(text,ended=false){
 epoch++;clearTimeout(msgTimer);
 if(socket){
  socket.onmessage=socket.onclose=socket.onerror=socket.onopen=null;
  if(socket.readyState===1)socket.send(JSON.stringify({type:'stop'}));
  socket.close();socket=null;
 }
 if(engine){
   endRecording();engine.isPlaying=false;engine.triggerStutter(false);engine.reset();
   engine.masterOut.gain.setTargetAtTime(0,engine.ctx.currentTime,.015);
 }
 gyro.analyser=null;
 if(live()&&!ended)pos=0;
 if(ended)pos=duration;
 update('idle',text);set('buffer','');draw();
}
function sounding(){
 engine.isPlaying=true;engine.masterOut.gain.setTargetAtTime(.82,engine.ctx.currentTime,.012);
 gyro.analyser=engine.analyser;applyFX('drive');animate();
}
async function loadTake(){
 if(!decoded){
  const res=await fetch('session.mp3');
  if(!res.ok)throw new Error('session');
  decoded=await engine.ctx.decodeAudioData(await res.arrayBuffer());
 }
 return decoded;
}
function cue(){
 engine.reset();const source=engine.ctx.createBufferSource();
 source.buffer=decoded;source.connect(engine.fxInput);
 engine.activeSources.add(source);source.onended=()=>engine.activeSources.delete(source);
 const time=engine.ctx.currentTime+.02;anchor=time-pos;source.start(time,pos);
 lastStyle=null;update('play','Playing the session');sounding();draw();
}
async function start(){
 const id=++epoch;
 update('loading',live()?'Opening the local stream…':'Loading the session…');
 try {
   await audio();if(id!==epoch)return;
   
   await loadTake();if(id!==epoch)return;
   if(pos>=secs-.03)pos=0;cue();
 }catch(err){if(id===epoch)stop('Audio could not start. Try again in Safari or Chrome.')}
}
function seek(where,play=false){
 if(live())return;
 pos=clamp(where,0,secs);lastStyle=null;
 if(pos>=secs-.02&&phase==='play'){stop('End of session',true);return}
 if(phase==='play'){cue();return}
 if(!active())update('idle',pos>0?'Ready at '+clock(pos):'One continuous take · Seven prompt changes');
 draw();if(play&&!active())start();
}
$('play').onclick=()=>{if(!active())start();else stop(live()?'Stream stopped · Ready for a new take':'Paused at '+clock(pos))};
$('reset').onclick=()=>{if(active())stop('Ready');seek(0)};
$('jump').onclick=()=>seek(14,true);
$('seek').oninput=()=>seek(val('seek'));
window.addEventListener('pagehide',()=>{if(active())stop('Session stopped')});


applyFX();update("idle");draw();if(document.fonts?.ready)document.fonts.ready.then(draw);
})();
