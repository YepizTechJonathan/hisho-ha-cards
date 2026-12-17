var g1=globalThis,f1=g1.ShadowRoot&&(g1.ShadyCSS===void 0||g1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,t2=Symbol(),Q2=new WeakMap,d1=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==t2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(f1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=Q2.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&Q2.set(H,C))}return C}toString(){return this.cssText}},O1=M=>new d1(typeof M=="string"?M:M+"",void 0,t2),k=(M,...C)=>{let H=M.length===1?M[0]:C.reduce((V,L,e)=>V+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[e+1],M[0]);return new d1(H,M,t2)},j2=(M,C)=>{if(f1)M.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),L=g1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=H.cssText,M.appendChild(V)}},i2=f1?M=>M:M=>M instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return O1(H)})(M):M;var{is:c3,defineProperty:u3,getOwnPropertyDescriptor:Z3,getOwnPropertyNames:S3,getOwnPropertySymbols:h3,getPrototypeOf:g3}=Object,b1=globalThis,K2=b1.trustedTypes,f3=K2?K2.emptyScript:"",O3=b1.reactiveElementPolyfillSupport,p1=(M,C)=>M,o2={toAttribute(M,C){switch(C){case Boolean:M=M?f3:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,C){let H=M;switch(C){case Boolean:H=M!==null;break;case Number:H=M===null?null:Number(M);break;case Object:case Array:try{H=JSON.parse(M)}catch{H=null}}return H}},Y2=(M,C)=>!c3(M,C),q2={attribute:!0,type:String,converter:o2,reflect:!1,useDefault:!1,hasChanged:Y2};Symbol.metadata??=Symbol("metadata"),b1.litPropertyMetadata??=new WeakMap;var q=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=q2){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(C,V,H);L!==void 0&&u3(this.prototype,C,L)}}static getPropertyDescriptor(C,H,V){let{get:L,set:e}=Z3(this.prototype,C)??{get(){return this[H]},set(t){this[H]=t}};return{get:L,set(t){let i=L?.call(this);e?.call(this,t),this.requestUpdate(C,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??q2}static _$Ei(){if(this.hasOwnProperty(p1("elementProperties")))return;let C=g3(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(p1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(p1("properties"))){let H=this.properties,V=[...S3(H),...h3(H)];for(let L of V)this.createProperty(L,H[L])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,L]of H)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let L=this._$Eu(H,V);L!==void 0&&this._$Eh.set(L,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let L of V)H.unshift(i2(L))}else C!==void 0&&H.push(i2(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return j2(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),L=this.constructor._$Eu(C,V);if(L!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:o2).toAttribute(H,V.type);this._$Em=C,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(C,H){let V=this.constructor,L=V._$Eh.get(C);if(L!==void 0&&this._$Em!==L){let e=V.getPropertyOptions(L),t=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:o2;this._$Em=L;let i=t.fromAttribute(H,e.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(C,H,V,L=!1,e){if(C!==void 0){let t=this.constructor;if(L===!1&&(e=this[C]),V??=t.getPropertyOptions(C),!((V.hasChanged??Y2)(e,H)||V.useDefault&&V.reflect&&e===this._$Ej?.get(C)&&!this.hasAttribute(t._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:L,wrapped:e},t){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,t??H??this[C]),e!==!0||t!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),L===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,e]of V){let{wrapped:t}=e,i=this[L];t!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,e,i)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};q.elementStyles=[],q.shadowRootOptions={mode:"open"},q[p1("elementProperties")]=new Map,q[p1("finalized")]=new Map,O3?.({ReactiveElement:q}),(b1.reactiveElementVersions??=[]).push("2.1.2");var m2=globalThis,J2=M=>M,y1=m2.trustedTypes,X2=y1?y1.createPolicy("lit-html",{createHTML:M=>M}):void 0,e5="$lit$",J=`lit$${Math.random().toFixed(9).slice(2)}$`,r5="?"+J,b3=`<${r5}>`,M1=document,m1=()=>M1.createComment(""),l1=M=>M===null||typeof M!="object"&&typeof M!="function",l2=Array.isArray,y3=M=>l2(M)||typeof M?.[Symbol.iterator]=="function",a2=`[ 	
\f\r]`,s1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,C5=/-->/g,H5=/>/g,V1=RegExp(`>|${a2}(?:([^\\s"'>=/]+)(${a2}*=${a2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),V5=/'/g,L5=/"/g,t5=/^(?:script|style|textarea|title)$/i,v2=M=>(C,...H)=>({_$litType$:M,strings:C,values:H}),r=v2(1),c1=v2(2),O0=v2(3),e1=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),M5=new WeakMap,L1=M1.createTreeWalker(M1,129);function i5(M,C){if(!l2(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return X2!==void 0?X2.createHTML(C):C}var k3=(M,C)=>{let H=M.length-1,V=[],L,e=C===2?"<svg>":C===3?"<math>":"",t=s1;for(let i=0;i<H;i++){let o=M[i],n,A,a=-1,d=0;for(;d<o.length&&(t.lastIndex=d,A=t.exec(o),A!==null);)d=t.lastIndex,t===s1?A[1]==="!--"?t=C5:A[1]!==void 0?t=H5:A[2]!==void 0?(t5.test(A[2])&&(L=RegExp("</"+A[2],"g")),t=V1):A[3]!==void 0&&(t=V1):t===V1?A[0]===">"?(t=L??s1,a=-1):A[1]===void 0?a=-2:(a=t.lastIndex-A[2].length,n=A[1],t=A[3]===void 0?V1:A[3]==='"'?L5:V5):t===L5||t===V5?t=V1:t===C5||t===H5?t=s1:(t=V1,L=void 0);let l=t===V1&&M[i+1].startsWith("/>")?" ":"";e+=t===s1?o+b3:a>=0?(V.push(n),o.slice(0,a)+e5+o.slice(a)+J+l):o+J+(a===-2?i:l)}return[i5(M,e+(M[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},v1=class M{constructor({strings:C,_$litType$:H},V){let L;this.parts=[];let e=0,t=0,i=C.length-1,o=this.parts,[n,A]=k3(C,H);if(this.el=M.createElement(n,V),L1.currentNode=this.el.content,H===2||H===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(L=L1.nextNode())!==null&&o.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let a of L.getAttributeNames())if(a.endsWith(e5)){let d=A[t++],l=L.getAttribute(a).split(J),S=/([.?@])?(.*)/.exec(d);o.push({type:1,index:e,name:S[2],strings:l,ctor:S[1]==="."?n2:S[1]==="?"?d2:S[1]==="@"?p2:A1}),L.removeAttribute(a)}else a.startsWith(J)&&(o.push({type:6,index:e}),L.removeAttribute(a));if(t5.test(L.tagName)){let a=L.textContent.split(J),d=a.length-1;if(d>0){L.textContent=y1?y1.emptyScript:"";for(let l=0;l<d;l++)L.append(a[l],m1()),L1.nextNode(),o.push({type:2,index:++e});L.append(a[d],m1())}}}else if(L.nodeType===8)if(L.data===r5)o.push({type:2,index:e});else{let a=-1;for(;(a=L.data.indexOf(J,a+1))!==-1;)o.push({type:7,index:e}),a+=J.length-1}e++}}static createElement(C,H){let V=M1.createElement("template");return V.innerHTML=C,V}};function a1(M,C,H=M,V){if(C===e1)return C;let L=V!==void 0?H._$Co?.[V]:H._$Cl,e=l1(C)?void 0:C._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(M),L._$AT(M,H,V)),V!==void 0?(H._$Co??=[])[V]=L:H._$Cl=L),L!==void 0&&(C=a1(M,L._$AS(M,C.values),L,V)),C}var A2=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,L=(C?.creationScope??M1).importNode(H,!0);L1.currentNode=L;let e=L1.nextNode(),t=0,i=0,o=V[0];for(;o!==void 0;){if(t===o.index){let n;o.type===2?n=new x1(e,e.nextSibling,this,C):o.type===1?n=new o.ctor(e,o.name,o.strings,this,C):o.type===6&&(n=new s2(e,this,C)),this._$AV.push(n),o=V[++i]}t!==o?.index&&(e=L1.nextNode(),t++)}return L1.currentNode=M1,L}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},x1=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,L){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=a1(this,C,H),l1(C)?C===h||C==null||C===""?(this._$AH!==h&&this._$AR(),this._$AH=h):C!==this._$AH&&C!==e1&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):y3(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==h&&l1(this._$AH)?this._$AA.nextSibling.data=C:this.T(M1.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,L=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=v1.createElement(i5(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(H);else{let e=new A2(L,this),t=e.u(this.options);e.p(H),this.T(t),this._$AH=e}}_$AC(C){let H=M5.get(C.strings);return H===void 0&&M5.set(C.strings,H=new v1(C)),H}k(C){l2(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,L=0;for(let e of C)L===H.length?H.push(V=new M(this.O(m1()),this.O(m1()),this,this.options)):V=H[L],V._$AI(e),L++;L<H.length&&(this._$AR(V&&V._$AB.nextSibling,L),H.length=L)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=J2(C).nextSibling;J2(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},A1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,L,e){this.type=1,this._$AH=h,this._$AN=void 0,this.element=C,this.name=H,this._$AM=L,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=h}_$AI(C,H=this,V,L){let e=this.strings,t=!1;if(e===void 0)C=a1(this,C,H,0),t=!l1(C)||C!==this._$AH&&C!==e1,t&&(this._$AH=C);else{let i=C,o,n;for(C=e[0],o=0;o<e.length-1;o++)n=a1(this,i[V+o],H,o),n===e1&&(n=this._$AH[o]),t||=!l1(n)||n!==this._$AH[o],n===h?C=h:C!==h&&(C+=(n??"")+e[o+1]),this._$AH[o]=n}t&&!L&&this.j(C)}j(C){C===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},n2=class extends A1{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===h?void 0:C}},d2=class extends A1{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==h)}},p2=class extends A1{constructor(C,H,V,L,e){super(C,H,V,L,e),this.type=5}_$AI(C,H=this){if((C=a1(this,C,H,0)??h)===e1)return;let V=this._$AH,L=C===h&&V!==h||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,e=C!==h&&(V===h||L);L&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},s2=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){a1(this,C)}};var w3=m2.litHtmlPolyfillSupport;w3?.(v1,x1),(m2.litHtmlVersions??=[]).push("3.3.3");var o5=(M,C,H)=>{let V=H?.renderBefore??C,L=V._$litPart$;if(L===void 0){let e=H?.renderBefore??null;V._$litPart$=L=new x1(C.insertBefore(m1(),e),e,void 0,H??{})}return L._$AI(M),L};var x2=globalThis,W=class extends q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=o5(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return e1}};W._$litElement$=!0,W.finalized=!0,x2.litElementHydrateSupport?.({LitElement:W});var B3=x2.litElementPolyfillSupport;B3?.({LitElement:W});(x2.litElementVersions??=[]).push("4.2.2");function a5(M=""){return M?`linear-gradient(rgba(11, 10, 9, 0.6), rgba(11, 10, 9, 0.85)), url("${M}") center / cover no-repeat fixed, #0B0A09`:"#0B0A09"}var A5="ha-card { background: transparent; border: none; border-top: 1px solid #26231F; border-radius: 0; box-shadow: none; --primary-text-color: #ECE6DC; --secondary-text-color: #8C857B; --divider-color: #26231F; --primary-color: #DC143C; --card-background-color: transparent; --ha-card-background: transparent; }",P3=k`
  :host {
    display: block;
    --hisho-accent: var(--hisho-theme-accent, #DC143C);
    --hisho-accent-text: var(--hisho-theme-accent-text, #DC143C);
    --hisho-brown: var(--hisho-theme-brown, #8C857B);
    --hisho-brown-text: var(--hisho-theme-brown-text, #8C857B);
    --hisho-accent-2: var(--hisho-brown);
    --hisho-ok: #3FB97A;
    --hisho-warn: #E0A030;
    --hisho-crit: #E8364F;
    --hisho-decide: #DC143C;
    --hisho-off: #4A4640;
    --hisho-glass: var(--hisho-theme-glass, transparent);
    --hisho-inset: transparent;
    --hisho-inset-hi: rgba(236, 230, 220, 0.04);
    --hisho-edge: #26231F;
    --hisho-line: #26231F;
    --hisho-soft: transparent;
    --hisho-text: #ECE6DC;
    --hisho-text-2: #8C857B;
    --hisho-faint: #4A4640;
    --hisho-radius: 0;
    --hisho-radius-lg: 0;
    --hisho-serif: "Shippori Mincho", "Noto Serif JP", Georgia, serif;
    --hisho-ui: "Inter Tight", system-ui, sans-serif;
    --hisho-mono: "IBM Plex Mono", ui-monospace, monospace;
    color: var(--hisho-text);
    font-family: var(--hisho-ui);
    /* HA's own elements inside a card (dialogs aside) read these. */
    --primary-text-color: var(--hisho-text);
    --secondary-text-color: var(--hisho-text-2);
  }
  ha-card {
    padding: 4px 0 8px; container-type: inline-size; color: var(--hisho-text);
    background: transparent; border: none; border-radius: 0; box-shadow: none;
  }
  .embedded { container-type: inline-size; }
  /* One machine in full: side by side when there's room (readings | services), stacked when not. */
  .mcard { display: grid; grid-template-columns: 1fr; gap: 18px; }
  .mright:empty { display: none; }
  .kvrow { font-size: 0.9em; padding: 3px 0; max-width: 420px; }
  @container (min-width: 760px) { .mcard { grid-template-columns: minmax(300px, 420px) 1fr; gap: 28px; } }
  @container (max-width: 400px) { ul.list .row.spread { flex-wrap: wrap; } }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; min-height: 28px; }
  .title { font-size: 0.8em; font-weight: 600; color: var(--hisho-brown-text); letter-spacing: 0.12em; text-transform: uppercase; }
  .eyebrow {
    font-size: 0.74em; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--hisho-text-2); margin: 0 0 10px;
  }
  .muted { color: var(--hisho-text-2); font-size: 0.88em; }
  .num { font-variant-numeric: tabular-nums; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }

  /* An inset panel inside a card: a machine, a box, a store entry. A thin gradient along its top says its state. */
  .tile {
    --stripe: var(--hisho-off);
    position: relative; overflow: hidden; background: var(--hisho-inset); border: 1px solid var(--hisho-line);
    border-radius: var(--hisho-radius); padding: 12px 13px; display: flex; flex-direction: column; gap: 8px; min-width: 0;
    transition: background 0.2s, border-color 0.2s;
  }
  .tile::before {
    content: ""; position: absolute; inset: 0 0 auto 0; height: 2px;
    background: linear-gradient(90deg, var(--stripe), transparent 75%); opacity: 0.9;
  }
  .tile:hover { background: var(--hisho-inset-hi); }
  .tile.ok { --stripe: var(--hisho-ok); } .tile.warn { --stripe: var(--hisho-warn); }
  .tile.bad { --stripe: var(--hisho-crit); } .tile.decide { --stripe: var(--hisho-decide); }
  .tile.off { --stripe: var(--hisho-off); } .tile.brown { --stripe: var(--hisho-brown-text); }
  .tile.mtile { padding-bottom: 0; gap: 10px; }
  .tile.mtile.asleep .rings { opacity: 0.45; }
  .mhead { display: flex; align-items: center; gap: 10px; cursor: pointer; min-width: 0; }
  .mhead .grow { display: flex; flex-direction: column; gap: 1px; }
  .mhead .name { font-size: 1.02em; font-weight: 600; }
  .mhead .sub { font-size: 0.8em; }
  .tile .acts:empty { display: none; }
  .sparkwrap { position: relative; margin: 0 -13px; height: 46px; }
  .sparkwrap .sparkl { position: absolute; right: 13px; top: 0; font-size: 0.66em; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--hisho-text-2); z-index: 1; }
  .tile.mtile > .acts:last-child { padding-bottom: 12px; }
  .tile .name { font-weight: 600; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0; }
  .spread { justify-content: space-between; flex-wrap: nowrap; }
  .grow { flex: 1; min-width: 0; }
  .ellipsis { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* A state word in its colour, with a dot. */
  .chip {
    --c: var(--hisho-off);
    display: inline-flex; align-items: center; gap: 5px; border-radius: 999px; padding: 2px 9px 2px 8px;
    font-size: 0.74em; font-weight: 600; letter-spacing: 0.02em; white-space: nowrap; flex: none;
    color: color-mix(in srgb, var(--c) 85%, white); background: color-mix(in srgb, var(--c) 16%, transparent);
  }
  .chip::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--c); flex: none; }
  .chip.ok { --c: var(--hisho-ok); } .chip.warn { --c: var(--hisho-warn); } .chip.bad { --c: var(--hisho-crit); }
  .chip.decide { --c: var(--hisho-decide); } .chip.off { --c: var(--hisho-off); color: var(--hisho-text-2); }
  .chip.brown { --c: var(--hisho-brown-text); }
  .chip.plain::before { display: none; }

  /* A round icon in a soft circle of its state's colour (examples: the machine, a needs-you severity). */
  .bubble {
    --c: var(--hisho-off);
    width: 38px; height: 38px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
    flex: none; color: var(--c); background: color-mix(in srgb, var(--c) 18%, transparent);
  }
  .bubble svg { width: 21px; height: 21px; fill: currentColor; }
  .bubble.sm { width: 30px; height: 30px; } .bubble.sm svg { width: 17px; height: 17px; }
  .bubble.ok { --c: var(--hisho-ok); } .bubble.warn { --c: var(--hisho-warn); } .bubble.bad { --c: var(--hisho-crit); }
  .bubble.decide { --c: var(--hisho-decide); } .bubble.accent { --c: var(--hisho-accent-text); }
  .bubble.brown { --c: var(--hisho-brown-text); } .bubble.off { --c: var(--hisho-off); }
  .bubble.pulse { animation: hisho-pulse 2.4s ease-in-out infinite; }
  @keyframes hisho-pulse {
    0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 45%, transparent); }
    50% { box-shadow: 0 0 0 7px color-mix(in srgb, var(--c) 0%, transparent); }
  }
  svg.i { width: 16px; height: 16px; fill: currentColor; flex: none; }

  .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex: none; background: var(--hisho-off); }
  .dot.on { background: var(--hisho-ok); box-shadow: 0 0 8px var(--hisho-ok); }
  .dot.offline { background: var(--hisho-off); }

  /* Readings as rings. */
  .rings { display: flex; gap: 6px; justify-content: space-between; }
  .ring { position: relative; width: 62px; height: 56px; flex: 1; display: flex; justify-content: center; }
  .ring svg { width: 62px; height: 56px; overflow: visible; }
  .ring .track { stroke: rgba(255, 255, 255, 0.08); }
  .ring .val { transition: stroke-dashoffset 0.8s ease; filter: drop-shadow(0 0 3px color-mix(in srgb, currentColor 60%, transparent)); }
  .ring .rv { position: absolute; top: 17px; left: 0; right: 0; text-align: center; font-size: 1em; font-weight: 300;
    font-variant-numeric: tabular-nums; line-height: 1; }
  .ring .rv small { font-size: 0.6em; color: var(--hisho-text-2); }
  .ring .rl { position: absolute; bottom: -2px; left: 0; right: 0; text-align: center; font-size: 0.66em; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--hisho-text-2); }

  /* Buttons: glass pills; the risky ones in red, an active toggle in the accent. */
  button.act, a.act {
    font: inherit; text-decoration: none; font-size: 0.8em; font-weight: 500; border: 1px solid var(--hisho-edge); background: var(--hisho-soft);
    color: var(--hisho-text); border-radius: 999px; padding: 4px 12px; cursor: pointer; line-height: 1.5;
    display: inline-flex; align-items: center; gap: 5px; transition: background 0.15s, border-color 0.15s, transform 0.1s;
  }
  button.act svg { width: 14px; height: 14px; fill: currentColor; }
  button.act:hover { background: var(--hisho-inset-hi); border-color: rgba(255, 255, 255, 0.16); }
  button.act:active { transform: scale(0.97); }
  button.act.danger { color: #f0968c; }
  button.act.brown { background: color-mix(in srgb, var(--hisho-brown) 55%, transparent); border-color: transparent; }
  button.act.on, button.act.primary { background: var(--hisho-accent); border-color: transparent; color: #fff;
    box-shadow: 0 4px 14px color-mix(in srgb, var(--hisho-accent) 40%, transparent); }
  button.act[disabled] { opacity: 0.5; cursor: default; }
  button.link { font: inherit; border: none; background: none; color: var(--hisho-accent-text); cursor: pointer; padding: 0; }
  /* "All machines →" beside a section's name, like a tile dashboard's "More". */
  button.more {
    font: inherit; font-size: 0.74em; font-weight: 500; border: none; border-radius: 8px; padding: 4px 9px; cursor: pointer;
    background: var(--hisho-soft); color: var(--hisho-text); display: inline-flex; align-items: center; gap: 4px;
  }
  button.more:hover { background: var(--hisho-inset-hi); }
  button.more svg { width: 14px; height: 14px; fill: currentColor; }

  ul.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  ul.list > li {
    padding: 10px 12px; border-radius: 14px; background: var(--hisho-inset); border: 1px solid var(--hisho-line);
    display: flex; flex-direction: column; gap: 7px; position: relative;
  }
  ul.list > li.item { --stripe: transparent; padding-left: 16px; }
  ul.list > li.item::before {
    content: ""; position: absolute; left: 6px; top: 10px; bottom: 10px; width: 3px; border-radius: 2px; background: var(--stripe);
  }
  ul.list > li.item.ok { --stripe: var(--hisho-ok); } ul.list > li.item.warn { --stripe: var(--hisho-warn); }
  ul.list > li.item.bad { --stripe: var(--hisho-crit); } ul.list > li.item.decide { --stripe: var(--hisho-decide); }
  ul.list > li.item.off { --stripe: var(--hisho-off); }
  ul.list > li.bubbled { padding-left: 12px; flex-direction: row; align-items: flex-start; gap: 11px; }
  ul.list > li.bubbled::before { display: none; }
  ul.list > li.bubbled > .bodycol { display: flex; flex-direction: column; gap: 7px; flex: 1; min-width: 0; }
  li .summary { font-weight: 500; line-height: 1.35; margin-right: 6px; }
  li .summary.ellipsis { display: block; }
  li .sev { margin-top: 4px; padding-left: 0; background: none; font-size: 0.68em; text-transform: uppercase; letter-spacing: 0.1em; }
  .detail { color: var(--hisho-text-2); font-size: 0.86em; white-space: pre-wrap; line-height: 1.45; }
  .empty { color: var(--hisho-text-2); padding: 10px 2px; font-size: 0.92em; display: flex; align-items: center; gap: 8px; }
  .empty svg { width: 18px; height: 18px; fill: var(--hisho-ok); }
  /* Your day: to-dos with a round tick, and dates coming due. */
  ul.todos, ul.dues { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
  ul.todos li { display: flex; align-items: flex-start; gap: 11px; padding: 9px 2px; border-top: 1px solid var(--hisho-line); line-height: 1.4; }
  ul.todos li:first-child { border-top: none; }
  button.tick { flex: none; width: 20px; height: 20px; margin-top: 1px; border-radius: 50%; cursor: pointer; padding: 0;
    border: 1.5px solid var(--hisho-accent-text); background: transparent; transition: background 0.15s; }
  button.tick:hover { background: color-mix(in srgb, var(--hisho-accent) 45%, transparent); }
  ul.dues li { display: flex; align-items: center; gap: 10px; padding: 6px 0; min-width: 0; }
  ul.dues .when { font-size: 0.8em; color: var(--hisho-brown-text); white-space: nowrap; font-weight: 500; }
  form.addrow { display: flex; gap: 8px; margin-bottom: 10px; }
  form.addrow input, form.ask input {
    flex: 1; min-width: 0; font: inherit; color: var(--hisho-text); background: var(--hisho-inset); border: 1px solid var(--hisho-edge);
    border-radius: 999px; padding: 8px 14px; outline: none;
  }
  form.addrow input:focus, form.ask input:focus { border-color: color-mix(in srgb, var(--hisho-accent-text) 60%, transparent); }
  /* Ask Hisho: one line to type in, the answer under it. */
  form.ask { display: flex; align-items: center; gap: 10px; }
  form.ask input { padding: 11px 16px; font-size: 1em; background: rgba(0, 0, 0, 0.25); }
  form.ask input::placeholder, form.addrow input::placeholder { color: var(--hisho-text-2); }
  button.send { flex: none; width: 40px; height: 40px; border-radius: 50%; border: none; cursor: pointer; color: #fff;
    background: var(--hisho-accent); display: inline-flex; align-items: center; justify-content: center; }
  button.send svg { width: 20px; height: 20px; fill: currentColor; }
  button.send[disabled] { opacity: 0.5; }
  .answer { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
  .answer .q { align-self: flex-end; background: color-mix(in srgb, var(--hisho-accent) 35%, transparent); padding: 6px 12px;
    border-radius: 14px 14px 4px 14px; font-size: 0.9em; max-width: 85%; }
  .answer .a { background: var(--hisho-inset); padding: 9px 13px; border-radius: 14px 14px 14px 4px; font-size: 0.92em;
    line-height: 1.45; white-space: pre-wrap; max-width: 92%; }
  .thinking { display: inline-flex; align-items: center; gap: 6px; color: var(--hisho-text-2); }
  .thinking svg { width: 16px; height: 16px; fill: currentColor; animation: hisho-spin 1.4s linear infinite; }
  @keyframes hisho-spin { to { transform: rotate(360deg); } }
  .switch { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.86em; }
  .switch input { accent-color: var(--hisho-accent); width: 15px; height: 15px; }
  .kv { display: grid; grid-template-columns: auto 1fr; gap: 3px 12px; font-size: 0.84em; }
  .kv > span:nth-child(odd) { color: var(--hisho-text-2); }
  .kv > span:nth-child(even) { text-align: right; font-variant-numeric: tabular-nums; }
  .chev { transition: transform 0.2s; color: var(--hisho-text-2); flex: none; display: inline-flex; }
  .chev svg { width: 18px; height: 18px; fill: currentColor; }
  .chev.open { transform: rotate(90deg); }
`;function P(M){switch(M){case"up":case"on":case"ok":case"running":case"active":case"done":return"ok";case"warn":case"maintenance":case"away":case"needs_setup":case"blocked":case"queued":case"routed":return"warn";case"faulted":case"unreachable":case"problem":case"down":case"error":case"failed":case"critical":return"bad";case"decision":return"decide";default:return"off"}}function X(M){let C=M===void 0?NaN:parseFloat(M);return Number.isFinite(C)?Math.max(0,Math.min(100,C)):void 0}var T3=k`
  .title, .eyebrow { font-family: var(--hisho-ui); font-size: 0.78em; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--hisho-faint); }
  .head { margin-bottom: 6px; }
  .num, .kv > span:nth-child(even) { font-family: var(--hisho-mono); }
  .tile { background: none; border: none; border-top: 1px solid var(--hisho-line); border-radius: 0; padding: 12px 0; }
  .tile::before { display: none; }
  .tile:hover { background: none; }
  ul.list { gap: 0; }
  ul.list > li { background: none; border: none; border-top: 1px solid var(--hisho-line); border-radius: 0; padding: 14px 0; }
  ul.list > li.item::before { display: none; }
  ul.list > li.item, ul.list > li.bubbled { padding-left: 0; }
  .chip { background: none; padding: 0; font-weight: 500; letter-spacing: 0; color: var(--c); }
  .chip.off { color: var(--hisho-text-2); }
  .chip::before { width: 8px; height: 8px; }
  .chip.plain { color: var(--hisho-text-2); }
  .bubble { background: none; width: 26px; height: 26px; }
  .bubble.pulse { animation: none; }
  .dot.on { box-shadow: none; }
  button.act, button.more { background: none; border: none; border-radius: 0; box-shadow: none; padding: 6px 0; margin-right: 22px;
    font-size: 1em; font-weight: 400; color: var(--hisho-text-2); }
  button.act svg, button.more svg { display: none; }
  button.act:hover, button.more:hover { background: none; border: none; color: var(--hisho-text); }
  button.act.on, button.act.primary { background: none; box-shadow: none; color: var(--hisho-accent); font-weight: 500; }
  button.act.danger { color: var(--hisho-crit); }
  button.act.brown { background: none; color: var(--hisho-warn); }
  button.link { color: var(--hisho-text-2); }
  button.link:hover { color: var(--hisho-text); }
  form.addrow input, form.ask input { background: none; border: none; border-bottom: 1px solid var(--hisho-faint); border-radius: 0;
    padding: 10px 0; }
  form.ask .bubble { display: none; }
  form.ask input { font-family: var(--hisho-serif); font-size: 1.35em; }
  form.ask input::placeholder { color: var(--hisho-faint); }
  button.send { background: none; color: var(--hisho-text-2); }
  .answer .q { background: none; border-right: 2px solid var(--hisho-accent); border-radius: 0; }
  .answer .a { background: none; border-left: 1px solid var(--hisho-line); border-radius: 0; font-family: var(--hisho-serif); font-size: 1.05em; }
  button.tick { border-color: var(--hisho-text-2); border-radius: 3px; width: 18px; height: 18px; }
  button.tick:hover { background: none; border-color: var(--hisho-accent); }
  ul.dues .when { color: var(--hisho-text-2); font-family: var(--hisho-mono); }
  .ring .track { stroke: var(--hisho-line); }
  .ring .val { filter: none; }
  .ring .rv { font-family: var(--hisho-mono); font-size: 0.9em; }
  .empty svg { fill: var(--hisho-ok); }
`,B=[P3,T3];var $3=[["machines_online","hub"],["machine_state","machine"],["box_state","box"],["addon_status","addon"]],n5=new WeakMap;function c2(M){let C=n5.get(M.entities??{});if(C&&C.devices===M.devices)return C.list;let H=R3(M);return M.entities&&n5.set(M.entities,{devices:M.devices,list:H}),H}function d5(M){return c2(M).flatMap(C=>Object.values(C.entities).flat())}function R3(M){let C=new Map;for(let V of Object.values(M.entities||{})){if(V.platform!=="hisho"||!V.device_id||!V.translation_key)continue;let L=C.get(V.device_id)??{};(L[V.translation_key]??=[]).push(V.entity_id),C.set(V.device_id,L)}let H=[];for(let[V,L]of C){let e=$3.find(([i])=>i in L)?.[1];if(!e)continue;let t=M.devices?.[V];H.push({id:V,name:t?.name_by_user||t?.name||V,kind:e,model:t?.model||"",entities:L})}return H.sort((V,L)=>V.name.localeCompare(L.name))}function D(M,C){return c2(M).filter(H=>H.kind===C)}function Z(M){return D(M,"hub")[0]}function u1(M,C,H){if(!C)return;let V=C.toLowerCase();return c2(M).find(L=>(!H||L.kind===H)&&(L.id===C||L.name.toLowerCase()===V))}function c(M,C){return M?.entities[C]?.[0]}function s(M,C,H){let V=c(C,H);return V?M.states[V]:void 0}function r1(M,C,H){return(C?.entities[H]??[]).map(V=>M.states[V]).filter(V=>!!V)}function T(M){return!!M&&M.state!=="unavailable"&&M.state!=="unknown"}function E(M){let C=s(M,Z(M),"actions_allowed");return new Set(C?.attributes.allowed??[])}function t1(M,C){let H=M?.attributes.friendly_name??"",V=C?C.name+" ":"";return H.startsWith(V)?H.slice(V.length):H}var Z1=new Map,m5,p5="",s5;function l5(M=location.pathname){let C=M.split("/").filter(Boolean);return C.length?C[C.length-1]:"home"}function v5(M,C,H="",V=""){let L=JSON.stringify([M,C,H,V]);Z1.set(L,(Z1.get(L)??0)+1)}function k1(M){m5=M;let C=l5();C!==p5&&(p5=C,v5("view",C)),s5||(s5=setInterval(()=>{u2()},12e4),document.addEventListener("visibilitychange",()=>{document.hidden&&u2()}),window.addEventListener("pagehide",()=>{u2()}))}var F3="button, a, summary, select, label, ha-button, ha-icon-button, mwc-button, ha-switch, [role=button], .tile, .pill, .chip";function x5(M,C){let H=M;if(H.hishoCounted)return;let V=M.composedPath().find(t=>t instanceof HTMLElement&&t.matches?.(F3));if(!V)return;H.hishoCounted=!0;let L=[...V.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join(" ").replace(/\s+/g," ").trim(),e=V.getAttribute("aria-label")||V.getAttribute("label")||L||(V.textContent??"").trim().split(`
`)[0].trim()||V.getAttribute("title")||V.tagName.toLowerCase();v5("press",l5(),C,e.slice(0,80))}async function u2(){let M=m5;if(!Z1.size||!M||!E(M).has("usage.record"))return 0;let C=[...Z1].map(([H,V])=>{let[L,e,t,i]=JSON.parse(H);return{kind:L,page:e,card:t,control:i,n:V}});Z1.clear();try{await M.callService("hisho","run_action",{action:"usage.record",target:"",args:{events:C}},void 0,!1)}catch{}return C.length}var u=class extends W{static{this.properties={hass:{attribute:!1},config:{attribute:!1}}}static{this.styles=B}constructor(){super(),this.addEventListener("click",C=>x5(C,this.usageName()))}usageName(){return String(this.config?.title??this.localName.replace(/^hisho-/,"").replace(/-card$/,"").replace(/-/g," "))}setConfig(C){if(!C)throw new Error("Invalid configuration");this.config=C}shouldUpdate(C){if(!C.has("hass")||C.size>1)return!0;let H=C.get("hass");return!H||H.entities!==this.hass.entities||H.devices!==this.hass.devices||H.user!==this.hass.user?!0:d5(this.hass).some(V=>H.states[V]!==this.hass.states[V])}getCardSize(){return 4}getGridOptions(){return{columns:12,min_columns:6}}frame(C){return this.config.embedded?r`<div class="embedded">${C}</div>`:r`<ha-card>${C}</ha-card>`}render(){return!this.hass||!this.config?r``:this.hass.user&&!this.hass.user.is_admin?r`<ha-card><div class="empty">Hisho is for Home Assistant administrators.</div></ha-card>`:Z(this.hass)?(k1(this.hass),this.body()):r`<ha-card><div class="empty">
        The Hisho integration is not set up: Settings › Devices &amp; services › Add integration › Hisho.
      </div></ha-card>`}heading(C){let H=this.config.title??C;return H?r`<div class="title">${H}</div>`:r``}};var Z2=class extends W{static{this.properties={text:{},open:{type:Boolean,reflect:!0}}}static{this.styles=k`
    :host { display: none; }
    :host([open]) {
      display: flex; position: fixed; inset: 0; z-index: 1000; align-items: center; justify-content: center;
      background: rgba(0, 0, 0, 0.45);
    }
    .box {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color); border-radius: var(--ha-card-border-radius, 12px);
      padding: 20px 24px 12px; max-width: min(420px, 90vw); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
    }
    p { margin: 0 0 16px; line-height: 1.45; }
    .row { display: flex; justify-content: flex-end; gap: 8px; }
    button {
      font: inherit; border: none; border-radius: 18px; padding: 8px 16px; cursor: pointer;
      background: transparent; color: var(--primary-color);
    }
    button.yes { background: var(--error-color, #db4437); color: var(--text-primary-color, #fff); }
  `}ask(C){return this.text=C,this.open=!0,new Promise(H=>this.resolve=H)}done(C){this.open=!1,this.resolve?.(C),this.resolve=void 0}render(){return r`<div class="box" role="alertdialog" aria-modal="true">
      <p>${this.text}</p>
      <div class="row">
        <button @click=${()=>this.done(!1)}>Cancel</button>
        <button class="yes" @click=${()=>this.done(!0)}>Yes</button>
      </div>
    </div>`}};customElements.get("hisho-confirm")||customElements.define("hisho-confirm",Z2);function K(M,C){let H=M.shadowRoot??M,V=H.querySelector("hisho-confirm");return V||(V=document.createElement("hisho-confirm"),H.appendChild(V)),V.ask(C)}async function f(M,C,H,V="",L={},e){return e&&!await K(M,e)?!1:(await C.callService("hisho","run_action",{action:H,target:V,args:L,confirm:!!e}),!0)}async function c5(M,C,H,V){if(!await K(M,`Shut down ${V}? It closes its apps and shuts down properly (Windows warns for 1 minute first). Hisho tells you when it is off.`))return!1;let L=i=>C.callService("hisho","run_action",{action:"machine.shutdown",target:H,args:i,confirm:!0},void 0,!0,!0),t=(await L({}))?.response??{};return t.busy&&await K(M,`${t.error} Shut it down anyway?`)&&await L({anyway:!0}),!0}async function U(M,C,H,V,L){return L&&!await K(M,L)?!1:(await C.callService("switch",V?"turn_on":"turn_off",{},{entity_id:H}),!0)}async function w1(M,C,H,V){return V&&!await K(M,V)?!1:(await C.callService("button","press",{},{entity_id:H}),!0)}function R(M,C){M.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}function b(M,C="i"){return r`<svg class=${C} viewBox="0 0 24 24" aria-hidden="true">${c1`<path d=${M}></path>`}</svg>`}function S2(M,C){let V=2*Math.PI*22,L=V*.75,e=C>=95?"var(--hisho-crit)":C>=85?"var(--hisho-warn)":"var(--hisho-accent-text)";return r`<div class="ring" title="${M} ${Math.round(C)}%">
    <svg viewBox="0 0 56 56">${c1`
      <circle class="track" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round"
        stroke-dasharray="${L} ${V}" transform="rotate(135 28 28)"></circle>
      <circle class="val" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round" style="color:${e}"
        stroke=${e} stroke-dasharray="${L} ${V}" stroke-dashoffset=${L*(1-C/100)}
        transform="rotate(135 28 28)"></circle>`}
    </svg>
    <span class="rv">${Math.round(C)}<small>%</small></span><span class="rl">${M}</span>
  </div>`}function i1(M,C=new Date){let H=M.config?.time_zone,V=L=>new Intl.DateTimeFormat("en-US",{...L,timeZone:H}).format(C);return{hour:Number(V({hour:"numeric",hourCycle:"h23"}))%24,time:V({hour:"numeric",minute:"2-digit"}),date:V({weekday:"long",month:"long",day:"numeric"})}}function B1(M,C=new Date){let{hour:H}=i1(M,C),V=H<5?"Good night":H<12?"Good morning":H<18?"Good afternoon":H<22?"Good evening":"Good night",L=M.user?.name?.split(" ")[0];return L?`${V}, ${L}.`:`${V}.`}function u5(M){let C=window.location.pathname.split("/")[1]??"";window.history.pushState(null,"",`/${C}/${M}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var S5=5*6e4,Z5=new Map;function D3(M,C,H=24,V=48,L=Date.now()){let e=`${C}|${H}|${V}`,t=Z5.get(e);if(t&&L-t.at<S5)return t.points;let i=L-H*36e5,o=M.callWS({type:"history/history_during_period",start_time:new Date(i).toISOString(),end_time:new Date(L).toISOString(),entity_ids:[C],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(n=>E3((n?.[C]??[]).map(A=>[A.lu*1e3,parseFloat(A.s)]).filter(([,A])=>Number.isFinite(A)),i,L,V)).catch(()=>[]);return Z5.set(e,{at:L,points:o}),o}function E3(M,C,H,V){if(!M.length)return[];let L=[],e=0,t=M[0][1];for(let i=1;i<=V;i++){let o=C+(H-C)*i/V;for(;e<M.length&&M[e][0]<=o;)t=M[e++][1];L.push(t)}return L}function _3(M,C,H){let V=C??Math.min(...M),e=(H??Math.max(...M))-V||1,t=M.map((o,n)=>[n/Math.max(1,M.length-1)*100,30-(o-V)/e*24-2]),i=`M${t[0][0]},${t[0][1]}`;for(let o=0;o<t.length-1;o++){let n=t[o-1]??t[o],A=t[o],a=t[o+1],d=t[o+2]??a;i+=` C${A[0]+(a[0]-n[0])/6},${A[1]+(a[1]-n[1])/6} ${a[0]-(d[0]-A[0])/6},${a[1]-(d[1]-A[1])/6} ${a[0]},${a[1]}`}return{line:i,area:`${i} L100,30 L0,30 Z`}}var N3=0,h2=class extends W{constructor(){super();this.gradId=`hs${++N3}`;this.fetched=0;this.hours=24,this.points=[],this.tone="var(--hisho-accent-text, #8cc7a1)"}static{this.properties={hass:{attribute:!1},entity:{},hours:{type:Number},tone:{},min:{type:Number},max:{type:Number},points:{state:!0}}}static{this.styles=k`
    :host { display: block; height: 46px; pointer-events: none; }
    svg { width: 100%; height: 100%; display: block; }
  `}willUpdate(H){this.hass&&this.entity&&(H.has("entity")||Date.now()-this.fetched>S5)&&(this.fetched=Date.now(),D3(this.hass,this.entity,this.hours).then(V=>this.points=V))}render(){if(this.points.length<2)return r``;let{line:H,area:V}=_3(this.points,this.min,this.max);return r`<svg viewBox="0 0 100 30" preserveAspectRatio="none">${c1`
      <defs><linearGradient id=${this.gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.tone} stop-opacity="0.32"></stop>
        <stop offset="1" stop-color=${this.tone} stop-opacity="0"></stop></linearGradient></defs>
      <path d=${V} fill="url(#${this.gradId})"></path>
      <path d=${H} fill="none" stroke=${this.tone} stroke-width="1.6" vector-effect="non-scaling-stroke"
        stroke-linejoin="round" stroke-linecap="round"></path>`}</svg>`}};customElements.get("hisho-spark")||customElements.define("hisho-spark",h2);var h5="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var g5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var f5="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var O5="M12,3A9,9 0 0,0 3,12H0L4,16L8,12H5A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19C10.5,19 9.09,18.5 7.94,17.7L6.5,19.14C8.04,20.3 9.94,21 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M14,12A2,2 0 0,0 12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12Z";var b5="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var y5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var k5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var o1="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var w5="M23 12L20.6 9.2L20.9 5.5L17.3 4.7L15.4 1.5L12 3L8.6 1.5L6.7 4.7L3.1 5.5L3.4 9.2L1 12L3.4 14.8L3.1 18.5L6.7 19.3L8.6 22.5L12 21L15.4 22.5L17.3 19.3L20.9 18.5L20.6 14.8L23 12M18.7 16.9L16 17.5L14.6 19.9L12 18.8L9.4 19.9L8 17.5L5.3 16.9L5.5 14.1L3.7 12L5.5 9.9L5.3 7.1L8 6.5L9.4 4.1L12 5.2L14.6 4.1L16 6.5L18.7 7.1L18.5 9.9L20.3 12L18.5 14.1L18.7 16.9M16.6 7.6L18 9L10 17L6 13L7.4 11.6L10 14.2L16.6 7.6Z";var B5="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H9.18C9.6,1.84 10.7,1 12,1C13.3,1 14.4,1.84 14.82,3H19M12,3A1,1 0 0,0 11,4A1,1 0 0,0 12,5A1,1 0 0,0 13,4A1,1 0 0,0 12,3M7,7V5H5V19H19V5H17V7H7M11,9H13V13.5H11V9M11,15H13V17H11V15Z";var P5="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M7.5,13.5L9,12L11,14L15.5,9.5L17,11L11,17L7.5,13.5Z";var T5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var $5="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z";var R5="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var n1="M11.7 20H11.3L10.9 17.4C9.7 17.2 8.7 16.5 7.9 15.6L5.5 16.6L4.7 15.3L6.8 13.7C6.4 12.5 6.4 11.3 6.8 10.1L4.7 8.7L5.5 7.4L7.9 8.4C8.7 7.5 9.7 6.9 10.9 6.6L11.2 4H12.7L13.1 6.6C14.3 6.8 15.4 7.5 16.1 8.4L18.5 7.4L19.3 8.7L17.2 10.2C17.4 10.8 17.5 11.4 17.5 12H18C18.5 12 19 12.1 19.5 12.2V12L19.4 11L21.5 9.4C21.7 9.2 21.7 9 21.6 8.8L19.6 5.3C19.5 5 19.3 5 19 5L16.5 6C16 5.6 15.4 5.3 14.8 5L14.4 2.3C14.5 2.2 14.2 2 14 2H10C9.8 2 9.5 2.2 9.5 2.4L9.1 5.1C8.5 5.3 8 5.7 7.4 6L5 5C4.7 5 4.5 5 4.3 5.3L2.3 8.8C2.2 9 2.3 9.2 2.5 9.4L4.6 11L4.5 12L4.6 13L2.5 14.7C2.3 14.9 2.3 15.1 2.4 15.3L4.4 18.8C4.5 19 4.7 19 5 19L7.5 18C8 18.4 8.6 18.7 9.2 19L9.6 21.7C9.6 21.9 9.8 22.1 10.1 22.1H12.6C12.1 21.4 11.9 20.7 11.7 20M16 12.3V12C16 9.8 14.2 8 12 8S8 9.8 8 12C8 14.2 9.8 16 12 16C12.7 14.3 14.2 12.9 16 12.3M10 12C10 10.9 10.9 10 12 10S14 10.9 14 12 13.1 14 12 14 10 13.1 10 12M18 14.5V13L15.8 15.2L18 17.4V16C19.4 16 20.5 17.1 20.5 18.5C20.5 18.9 20.4 19.3 20.2 19.6L21.3 20.7C22.5 18.9 22 16.4 20.2 15.2C19.6 14.7 18.8 14.5 18 14.5M18 21C16.6 21 15.5 19.9 15.5 18.5C15.5 18.1 15.6 17.7 15.8 17.4L14.7 16.3C13.5 18.1 14 20.6 15.8 21.8C16.5 22.2 17.2 22.5 18 22.5V24L20.2 21.8L18 19.5V21Z";var F5="M22,18H17A1,1 0 0,1 16,17V7A1,1 0 0,1 17,6H22A1,1 0 0,1 23,7V17A1,1 0 0,1 22,18M22,8H17V9H22V8M22,10H17V11H22V10M9,15V17H10V18H5V17H6V15H2A1,1 0 0,1 1,14V7A1,1 0 0,1 2,6H13A1,1 0 0,1 14,7V14A1,1 0 0,1 13,15H9M12,8H3V13H12V8Z";var D5="M2 7H4.5V17H3V8.5H2M22 7V16H14V17H7V16H6V7M10 9H8V12H10M13 9H11V12H13M20 9H15V14H20V9Z";var E5="M20 17H22V15H20V17M20 7V13H22V7M4 2C2.89 2 2 2.89 2 4V20C2 21.11 2.89 22 4 22H16C17.11 22 18 21.11 18 20V8L12 2M4 4H11V9H16V20H4Z";var P1="M15 14C16.33 14 19 14.67 19 16V17H11V16C11 14.67 13.67 14 15 14M15 13C16.11 13 17 12.11 17 11S16.11 9 15 9C13.9 9 13 9.89 13 11C13 12.11 13.9 13 15 13M22 8V18C22 19.11 21.11 20 20 20H4C2.9 20 2 19.11 2 18V6C2 4.89 2.9 4 4 4H10L12 6H20C21.11 6 22 6.9 22 8M20 8H4V18H20V8Z";var _5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var g2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var f2="M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z";var N5="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var O2="M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z";var T1="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var I5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z";var W5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9";var G5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M12,6A3,3 0 0,1 15,9C15,10.31 14.17,11.42 13,11.83V14H15V16H13V18H11V11.83C9.83,11.42 9,10.31 9,9A3,3 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var U5="M21 11C21 16.5 17.2 21.7 12 23C6.8 21.7 3 16.5 3 11V5L12 1L21 5V11M12 21C15.8 20 19 15.5 19 11.2V6.3L12 3.2L5 6.3V11.2C5 15.5 8.2 20 12 21M14.8 11H10.5V8.5C10.5 7.7 11.2 7.2 12 7.2S13.5 7.7 13.5 8.5V9H14.8V8.5C14.8 7.1 13.4 6 12 6S9.2 7.1 9.2 8.5V11C8.6 11 8 11.6 8 12.2V15.7C8 16.4 8.6 17 9.2 17H14.7C15.4 17 16 16.4 16 15.8V12.3C16 11.6 15.4 11 14.8 11Z",z5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M14.8,11V9.5C14.8,8.1 13.4,7 12,7C10.6,7 9.2,8.1 9.2,9.5V11C8.6,11 8,11.6 8,12.2V15.7C8,16.4 8.6,17 9.2,17H14.7C15.4,17 16,16.4 16,15.8V12.3C16,11.6 15.4,11 14.8,11M13.5,11H10.5V9.5C10.5,8.7 11.2,8.2 12,8.2C12.8,8.2 13.5,8.7 13.5,9.5V11Z";var Q5="M12,3A3,3 0 0,0 9,6C9,9 14,13 6,13A2,2 0 0,0 4,15V17H20V15A2,2 0 0,0 18,13C10,13 15,9 15,6C15,4 13.66,3 12,3M6,19V21H18V19H6Z";var S1="M6,2V8H6V8L10,12L6,16V16H6V22H18V16H18V16L14,12L18,8V8H18V2H6M16,16.5V20H8V16.5L12,12.5L16,16.5M12,11.5L8,7.5V4H16V7.5L12,11.5Z";var h1="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z";var I3=[[/gpu/i,D5],[/workstation|desktop/i,F5],[/control|core/i,T1],[/tools|nas|storage/i,O2]];function K5(M){return I3.find(([C])=>C.test(M.model))?.[1]??O2}function q5(M){let C=c(M,"gpu_usage"),H=c(M,"memory_usage");return/gpu/i.test(M.model)&&C?[C,"GPU"]:H?[H,"Memory"]:C?[C,"GPU"]:void 0}var Y5=[["CPU","cpu_usage"],["Mem","memory_usage"],["Swap","swap_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]];function R1(M,C){let H=s(M,C,"memory_usage");return T(H)?H.attributes.warnings??[]:[]}var j5=M=>M>=1024?`${(M/1024).toFixed(1)} GB`:`${Math.round(M)} MB`;function b2(M,C){let H=s(M,C,"memory_usage"),L=(T(H)?H.attributes.top_apps??[]:[]).slice(0,4).map(o=>`${o.app}${o.count>1?` \xD7${o.count}`:""} ${j5(o.rss_mb)}`+(o.cpu>=5?` (${Math.round(o.cpu)}% CPU)`:"")).join(" \xB7 "),e=s(M,C,"claude_sessions"),t=T(e)?Number(e.state):0,i=t?`${t} session${t===1?"":"s"} \xB7 ${j5(Number(e.attributes.memory_mb??0))}`:"";return{apps:L,claude:i}}function W3(M,C){let H=M.hass.states[C]?.state==="on";return r`<label class="switch" title="Fleet maintenance">
    <input type="checkbox" .checked=${H}
      @change=${V=>{let L=V.target;U(M,M.hass,C,L.checked,L.checked?"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.":void 0).then(e=>{e||(L.checked=H)})}} />Fleet maintenance</label>`}function y2(M){return M.replace(/^Hashira (Kocho )?/,"")}function G3(M,C){let H=s(M,C,"machine_state"),V=s(M,C,"awake");if(!(s(M,C,"online")?.state==="on"))return T(V)?V.state:String(H?.attributes.reason??H?.state??"off");let e=R1(M,C),t=X(s(M,C,"memory_usage")?.state),i=X(s(M,C,"cpu_usage")?.state),o=T(V)?V.state:H?.attributes.role??C.model??"";return e.length?[o,`\u26A0 ${e.join(" \xB7 ")}`].filter(Boolean).join(" \xB7 "):[o,i!==void 0?`${Math.round(i)}% CPU`:"",t!==void 0?`${Math.round(t)}% memory`:""].filter(Boolean).join(" \xB7 ")}var $1=class extends u{static{this.properties={...u.properties,expanded:{state:!0}}}static{this.styles=[B,k`
    .group { font-family: var(--hisho-serif); font-size: 1.05em; color: var(--hisho-text-2); margin: 14px 0 4px; }
    .group:first-of-type { margin-top: 2px; }
    .rack { display: grid; grid-template-columns: 14px minmax(110px, auto) 1fr; column-gap: 10px; align-items: baseline;
      padding: 6px 0; cursor: pointer; }
    .rack .dot { width: 9px; height: 9px; align-self: center; }
    .rack .dot.ok { background: var(--hisho-ok); } .rack .dot.bad { background: var(--hisho-crit); }
    .rack .dot.warn, .rack .dot.brown { background: var(--hisho-warn); }
    .rack .n { font-family: var(--hisho-mono); font-size: 1em; white-space: nowrap; }
    .rack.asleep .n { color: var(--hisho-text-2); }
    .rack .s { font-size: 0.92em; color: var(--hisho-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .rack .s.bad { color: var(--hisho-crit); } .rack .s.warn { color: var(--hisho-warn); }
    .open { padding: 2px 0 10px 24px; }
    .open .kv { max-width: 360px; margin-bottom: 4px; }
    .lights { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 2px 16px; }
    .lights .rack { grid-template-columns: 14px 1fr; }
  `]}static getStubConfig(){return{type:"custom:hisho-fleet-card"}}constructor(){super(),this.expanded=new Set}flip(C){let H=new Set(this.expanded);H.delete(C)||H.add(C),this.expanded=H}body(){let C=this.hass,H=D(C,"machine"),V=Z(C),L=s(C,V,"machines_online"),e=c(V,"fleet_maintenance"),t=s(C,V,"core_reachable"),i=new Map;for(let A of H){let a=C.devices?.[A.id]?.area_id,d=a&&C.areas?.[a]?.name||"Machines";i.set(d,[...i.get(d)??[],A])}let o=A=>s(C,A,"online")?.state==="on",n=this.config.look==="lights";return this.frame(r`
      <div class="head">
        ${this.heading("Machines")}
        <div class="row">
          ${t?.state==="off"?r`<span class="chip bad">Hisho Core unreachable</span>`:""}
          ${L&&!n?r`<span class="muted num">${L.state} of ${H.length} up</span>`:""}
        </div>
      </div>
      ${n?r`<div class="lights">${[...H].sort((A,a)=>Number(o(a))-Number(o(A))).map(A=>this.row(A,!1))}</div>`:[...i].map(([A,a])=>r`${i.size>1?r`<div class="group">${A}</div>`:""}
        ${[...a].sort((d,l)=>Number(o(l))-Number(o(d))).map(d=>this.row(d,!0))}`)}
      ${e&&!n?r`<div style="margin-top:10px">${W3(this,e)}</div>`:""}
    `)}row(C,H){let V=this.hass,L=s(V,C,"machine_state"),e=c(C,"maintenance"),t=e?V.states[e]?.state==="on":!1,i=s(V,C,"online")?.state==="on",o=t?"warn":i?P(L?.state):P(L?.state)==="bad"?"bad":"off",n=this.expanded.has(C.id);return r`<div class="rack ${i?"":"asleep"}" @click=${()=>this.flip(C.id)}>
        <span class="dot ${o}"></span><span class="n">${y2(C.name)}</span>
        ${H?r`<span class="s ${o==="bad"?"bad":R1(V,C).length?"warn":""}">${t?"maintenance":G3(V,C)}</span>`:""}
      </div>
      ${n?r`<div class="open">${this.details(C)}</div>`:""}`}details(C){let H=this.hass,V=s(H,C,"machine_state"),L=V?.attributes.power??[],e=E(H),t=V?.attributes.machine??C.name,i=c(C,"maintenance"),o=i?H.states[i]?.state==="on":!1,n=[["CPU","cpu_usage"],["Memory","memory_usage"],["Swap","swap_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]].map(([a,d])=>[a,X(s(H,C,d)?.state)]).filter(a=>a[1]!==void 0),A=b2(H,C);return r`${n.length||A.claude||A.apps?r`<div class="kv">${n.map(([a,d])=>r`<span>${a}</span><span>${Math.round(d)}%</span>`)}
      ${A.claude?r`<span>Claude</span><span>${A.claude}</span>`:""}
      ${A.apps?r`<span>Most memory</span><span>${A.apps}</span>`:""}</div>`:""}
      <div class="row">
        ${L.includes("wake")&&e.has("machine.wake")?r`<button class="act primary" @click=${()=>f(this,H,"machine.wake",t)}>Wake</button>`:""}
        ${L.includes("park")&&e.has("machine.park")?r`<button class="act" @click=${()=>f(this,H,"machine.park",t,{},`Park ${C.name}? It powers off until something needs it.`)}>Park</button>`:""}
        ${L.includes("shutdown")&&e.has("machine.shutdown")?r`<button class="act" @click=${()=>c5(this,H,t,C.name)}>Shut down</button>`:""}
        ${i?r`<button class="act" @click=${()=>U(this,H,i,!o,o?void 0:`Put ${C.name} in maintenance? Its alerts are held and its VM shuts down.`)}>${o?"End maintenance":"Maintenance"}</button>`:""}
        ${V?r`<button class="act" @click=${()=>R(this,V.entity_id)}>History</button>`:""}
      </div>`}};var F1="M12.11 3.1C13.79 4.04 15.71 5.53 16.58 6.6L18.46 4.66C17.5 3.56 15.48 2.2 13.86 1.33ZM19.33 2.43C18.55 6.24 17.32 9.74 15.46 12.74V6.17H12.78V16.32C11.43 17.81 9.85 19.12 8.04 20.22C8.68 20.63 9.59 21.61 9.98 22.16C11.01 21.5 11.95 20.79 12.82 20.03C13.03 21.89 13.81 22.48 15.78 22.48C16.26 22.48 17.87 22.48 18.37 22.48C20.46 22.48 21.12 21.32 21.4 17.81C20.66 17.6 19.59 17.14 18.99 16.69C18.9 19.39 18.76 19.99 18.12 19.99C17.77 19.99 16.51 19.99 16.24 19.99C15.57 19.99 15.46 19.85 15.46 18.84V17.37C17.02 15.52 18.28 13.43 19.31 11.14C19.93 12.97 20.41 15.04 20.5 16.48L23 15.79C22.82 13.91 22.06 11.14 21.05 9.01L20.07 9.28C20.8 7.34 21.4 5.25 21.9 3.03ZM8.1 1.47C6.41 2.23 3.66 2.89 1.21 3.26C1.5 3.83 1.85 4.75 1.96 5.34C2.83 5.23 3.73 5.09 4.64 4.93V7.61H1.39V10.13H4.14C3.38 12.36 2.19 14.81 1 16.32C1.41 17.01 2.05 18.18 2.28 18.96C3.13 17.79 3.96 16.09 4.64 14.3V22.67H7.26V13.39C7.69 14.1 8.08 14.83 8.29 15.33L9.64 13.66C9.39 14.62 9.09 15.49 8.68 16.21L10.81 17.19C11.89 15.36 12.25 12.38 12.46 9.7L10.26 9.26C10.17 10.59 10.01 11.92 9.75 13.16C9.23 12.52 7.78 10.98 7.26 10.52V10.13H9.66V7.61H7.26V4.38C8.22 4.13 9.14 3.85 9.96 3.53Z",J5={kanji:F1};function X5(M,C=[]){for(let H of Array.from(M.querySelectorAll("*")))H.localName==="ha-icon"&&C.push(H),H.shadowRoot&&X5(H.shadowRoot,C);return C}async function U3(M=document){let C=X5(M).filter(H=>typeof H.icon=="string"&&H.icon.startsWith("hisho:"));for(let H of C){let V=H.icon;H._legacy=!1,H.icon=void 0,await H.updateComplete,H.icon=V}return C.length}function C3(M=window){if(M.customIcons=M.customIcons||{},M.customIcons.hisho={getIcon:async C=>({path:J5[C]??F1,viewBox:"0 0 24 24"}),getIconList:async()=>Object.keys(J5).map(C=>({name:C}))},typeof document<"u")for(let C of[0,1500,5e3])setTimeout(()=>{U3().catch(()=>{})},C)}var z3={transcribe:"Transcribing",install:"Installing",build:"Building",deploy:"Deploying",investigate:"Looking into",backup:"Backing up",sync:"Syncing",test:"Testing",update:"Updating",upgrade:"Upgrading"},Q3={transcribe:"Transcribed",install:"Installed",build:"Built",deploy:"Deployed",investigate:"Looked into",backup:"Backed up",sync:"Synced",test:"Tested",update:"Updated",upgrade:"Upgraded"};function j3(M,C){return(M?D(M,"machine").find(V=>s(M,V,"machine_state")?.attributes.machine===C||V.name.toLowerCase()===C.toLowerCase()):void 0)?.name??C.replace(/(^|-)(\w)/g,(V,L,e)=>(L?" ":"")+e.toUpperCase())}function H3(M,C=!1,H){let V=String(M.kind??"job"),L=(C?Q3[V]??`Finished ${V}`:z3[V])??V.replace(/^\w/,e=>e.toUpperCase());return M.worker?`${L} on ${j3(H,String(M.worker))}`:L}function k2(M,C=Date.now()){let H=M?Date.parse(M):NaN;if(!Number.isFinite(H))return"";let V=Math.round((C-H)/6e4);if(V<2)return"just now";if(V<60)return`${V} min ago`;let L=Math.round(V/60);return L<24?`${L} h ago`:`${Math.round(L/24)} d ago`}function K3(M,C=new Date){let[H,V,L]=M.slice(0,10).split("-").map(Number),e=new Date(H,V-1,L),t=new Date(C.getFullYear(),C.getMonth(),C.getDate()),i=Math.round((e.getTime()-t.getTime())/864e5);return i<0?i===-1?"Yesterday":`${-i} days late`:i===0?"Today":i===1?"Tomorrow":e.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function V3(M){let C=Z(M),H=s(M,C,"jobs_active")?.attributes.jobs??[],V=s(M,C,"projects_active")?.attributes.projects??[],L=H.filter(t=>["queued","routed","running"].includes(t.status)).map(t=>({what:H3(t,!1,M),sub:t.status==="running"?`started ${k2(t.updated_at)}`.trim():"waiting its turn",path:t.status==="running"?n1:S1,tone:t.status==="running"?"accent":"off"})),e=V.filter(t=>t.status==="active"&&["claude","hisho"].includes(String(t.waiting_on??"").toLowerCase())).map(t=>({what:t.title,sub:t.next?`Next: ${t.next}`:"In progress",path:P1,tone:"brown"}));return[...L,...e]}function L3(M,C=Date.now()){let H=s(M,Z(M),"done_for_you");return H&&Array.isArray(H.attributes.items)?H.attributes.items.map(L=>({what:String(L.text),when:k2(L.at,C)})):(s(M,Z(M),"jobs_active")?.attributes.jobs??[]).filter(L=>L.status==="done"&&C-Date.parse(L.updated_at??"")<864e5).sort((L,e)=>Date.parse(e.updated_at)-Date.parse(L.updated_at)).map(L=>({what:H3(L,!0,M),when:k2(L.updated_at,C)}))}function M3(M){return(s(M,Z(M),"projects_active")?.attributes.projects??[]).filter(H=>H.status==="active"&&(H.asks?.length||!["","claude","hisho"].includes(String(H.waiting_on??"").toLowerCase())))}var w2=class extends W{static{this.properties={hass:{attribute:!1},items:{state:!0},due:{state:!0},adding:{state:!0}}}static{this.styles=B}constructor(){super(),this.items=[],this.due=[],this.adding=!1}ids(){let C=Z(this.hass);return{todo:c(C,"today"),cal:c(C,"due_dates")}}updated(C){if(!C.has("hass")||!this.hass)return;let{todo:H,cal:V}=this.ids(),L=[H,V].map(e=>e?`${this.hass.states[e]?.last_changed}|${this.hass.states[e]?.state}`:"").join(";");if(L!==this.seen&&(this.seen=L,H&&this.hass.callWS({type:"todo/item/list",entity_id:H}).then(e=>this.items=e.items??[]).catch(()=>this.items=[]),V&&this.hass.callApi)){let e=new Date,t=new Date(Date.now()+14*864e5);this.hass.callApi("GET",`calendars/${V}?start=${e.toISOString()}&end=${t.toISOString()}`).then(i=>this.due=i??[]).catch(()=>this.due=[])}}tick(C){let{todo:H}=this.ids();H&&this.hass.callService("todo","update_item",{item:C.uid,status:"completed"},{entity_id:H})}add(C){C.preventDefault();let H=C.target.querySelector("input"),{todo:V}=this.ids();V&&H.value.trim()&&this.hass.callService("todo","add_item",{item:H.value.trim()},{entity_id:V}),H.value="",this.adding=!1}render(){let C=this.items.filter(V=>V.status==="needs_action"),{todo:H}=this.ids();return r`
      <div class="head"><span class="title">Your day</span>
        ${H?r`<button class="more" @click=${()=>this.adding=!this.adding}>${b(_5,"")}Add</button>`:""}</div>
      ${this.adding?r`<form class="addrow" @submit=${this.add}><input placeholder="A new to-do for Today" autofocus />
        <button class="act primary" type="submit">Add</button></form>`:""}
      ${C.length?r`<ul class="todos">${C.map(V=>r`<li>
          <button class="tick" title="Done" @click=${()=>this.tick(V)}></button><span>${V.summary}</span></li>`)}</ul>`:r`<div class="empty">${b(o1,"")}Nothing left on today's list.</div>`}
      ${this.due.length?r`<div class="eyebrow" style="margin-top:16px">Coming due</div>
        <ul class="dues">${this.due.slice(0,4).map(V=>{let L=K3(V.start.date??V.start.dateTime??"");return r`<li><span class="bubble sm ${/late|Today/.test(L)?"warn":"brown"}">${b(y5,"")}</span>
            <span class="grow ellipsis">${V.summary}</span><span class="when">${L}</span></li>`})}</ul>`:""}`}},B2=class extends W{static{this.properties={hass:{attribute:!1},asked:{state:!0},answer:{state:!0},busy:{state:!0}}}static{this.styles=B}constructor(){super(),this.asked="",this.answer="",this.busy=!1}async ask(C){C.preventDefault();let H=C.target.querySelector("input"),V=H.value.trim(),L=c(Z(this.hass),"assistant");if(!(!V||!L||this.busy)){H.value="",this.asked=V,this.answer="",this.busy=!0;try{let e=await this.hass.callWS({type:"conversation/process",text:V,agent_id:L,conversation_id:this.conversation,language:"en"});this.conversation=e?.conversation_id??this.conversation,this.answer=e?.response?.speech?.plain?.speech??"Hisho didn't answer."}catch(e){this.answer=`I couldn't reach Hisho (${e?.message??"error"}).`}finally{this.busy=!1}}}render(){return c(Z(this.hass),"assistant")?r`
      <form class="ask" @submit=${this.ask}>
        <span class="bubble sm accent">${b(F1,"")}</span>
        <input placeholder="Ask Hisho anything…" aria-label="Ask Hisho" />
        <button class="send" type="submit" title="Ask" ?disabled=${this.busy}>${b(f5,"")}</button>
      </form>
      ${this.asked?r`<div class="answer"><div class="q">${this.asked}</div>
        <div class="a">${this.busy?r`<span class="thinking">${b(N5,"")}Thinking…</span>`:this.answer}</div></div>`:""}`:r``}},D1=class extends u{getCardSize(){return 1}body(){return this.frame(r`<hisho-ask .hass=${this.hass}></hisho-ask>`)}};for(let[M,C]of[["hisho-day",w2],["hisho-ask",B2]])customElements.get(M)||customElements.define(M,C);function e3(M,C){let H=s(M,C,"addon_status")?.attributes.card;return H&&Array.isArray(H.rows)&&H.rows.length?H:void 0}function r3(M){return D(M,"addon").flatMap(C=>{let H=e3(M,C);return H?[[C,H]]:[]})}function _1(M,C){if(/^https?:\/\//.test(C))return C;if(C.startsWith("#/")){let H=Z(M),V=H&&M.devices?.[H.id]?.configuration_url||"";return/^https?:\/\//.test(V)?V.replace(/\/+$/,"")+"/"+C:""}return""}function N1(M,C){if(!C?.setup||!C?.form)return null;let H=_1(M,C.url||"");return H?r`<a class="act" href=${H} target="_blank" rel="noopener" title=${C.title||C.label}>${C.label} ↗</a>`:r`<span class="detail">${C.label}: on Hisho's dashboard</span>`}function P2(M,C,H){return r`<div class="acard">
    <div class="head"><span class="title">${H.title||C.name}</span></div>
    <ul class="arows">${H.rows.map(V=>{let L=_1(M,V.url),e=L?r`<a href=${L} target="_blank" rel="noopener">${V.label}</a>`:V.label;return r`<li class="arow ${V.indent?"indent":""}">
        <span class="dot ${V.state?P(V.state):"none"}"></span>
        <div class="acol"><span class="alabel">${e}</span>${V.detail?r`<span class="muted">${V.detail}</span>`:""}</div>
        <span class="avalue">${V.value}</span></li>`})}</ul></div>`}var T2=k`
  .acard .head { display: flex; align-items: center; margin-bottom: 8px; }
  .arows { list-style: none; margin: 0; padding: 0; }
  .arow { display: flex; align-items: flex-start; gap: 10px; padding: 7px 0; border-top: 1px solid var(--hisho-line, rgba(255,255,255,0.08)); }
  .arow:first-child { border-top: 0; }
  .arow.indent { padding-left: 18px; }
  .arow .dot { margin-top: 6px; flex: none; }
  .arow .dot.none { visibility: hidden; }
  .arow .dot.ok { background: var(--hisho-ok); } .arow .dot.warn { background: var(--hisho-warn); }
  .arow .dot.bad { background: var(--hisho-crit); }
  .acol { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .alabel a { color: inherit; text-decoration: none; border-bottom: 1px dotted currentColor; }
  .acol .muted { font-size: 0.82em; overflow-wrap: anywhere; }
  .avalue { font-family: var(--hisho-serif, Georgia, serif); font-size: 1.45em; font-weight: 600; line-height: 1.1;
    font-variant-numeric: tabular-nums; white-space: nowrap; }
`,E1=class extends u{static{this.styles=[B,T2]}static getStubConfig(){return{type:"custom:hisho-addon-card",addon:"gov-bids"}}body(){let C=this.hass,H=String(this.config.addon??"").toLowerCase(),V=D(C,"addon").find(e=>{let t=s(C,e,"addon_status")?.attributes.addon;return String(t??"").toLowerCase()===H||e.name.toLowerCase()===H});if(!V)return this.frame(r`<div class="empty">No Hisho add-on named ${this.config.addon??"(addon: not set)"}.</div>`);let L=e3(C,V);return this.frame(L?P2(C,V,L):r`<div class="empty">${V.name} has no overview card (or needs Hisho integration 1.19.0).</div>`)}};var I1=class extends u{static{this.properties={...u.properties,selected:{state:!0}}}static{this.styles=[B,T2,k`
    ha-card {
      background: none; border: none; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none;
      padding: clamp(14px, 3vw, 36px) clamp(12px, 3vw, 40px) 32px; max-width: 1680px; margin: 0 auto;
    }
    .glass {
      background: var(--hisho-glass); border: none; border-top: 1px solid var(--hisho-line); border-radius: 0;
      backdrop-filter: none;
      box-shadow: none;
    }

    .hero { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(320px, 1fr); align-items: end; gap: 24px; margin: 4px 0 22px; }
    .when { font-size: 0.8em; letter-spacing: 0.14em; text-transform: uppercase; color: var(--hisho-brown-text); font-weight: 600; }
    h1 { margin: 6px 0 8px; font-size: clamp(1.7em, 4.2vw, 2.9em); font-weight: 300; letter-spacing: -0.01em; line-height: 1.1;
      text-shadow: 0 2px 18px rgba(0, 0, 0, 0.45); }
    .summary { margin: 0; color: var(--hisho-text); opacity: 0.9; font-size: 1.05em; max-width: 62ch; line-height: 1.5; }
    .askwrap { padding: 12px; }

    .body { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; align-items: start; }
    .col { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
    .panel { padding: 16px 18px 18px; min-width: 0; }
    .addoncards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; margin-top: 18px; }
    ul.dones { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
    ul.dones li { display: flex; align-items: center; gap: 9px; padding: 5px 0; font-size: 0.92em; }
    ul.dones li > svg { width: 16px; height: 16px; fill: var(--hisho-accent-text); flex: none; }

    /* The system: one line, every part as a status pill, the full card of one a tap away. */
    .system { margin-bottom: 18px; padding: 12px 16px 14px; }
    .sysbar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .sysline { font-size: 0.92em; color: var(--hisho-text); }
    .sysline b { font-weight: 600; } .sysline b.bad { color: var(--hisho-crit); } .sysline b.warnc { color: var(--hisho-warn); }
    .sysgrid { display: flex; flex-wrap: wrap; gap: 6px 26px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--hisho-line); }
    .sysgroup .eyebrow { margin-bottom: 7px; font-size: 0.68em; }
    .pills { display: flex; flex-wrap: wrap; gap: 6px; }
    button.pill {
      font: inherit; color: var(--hisho-text); display: inline-flex; align-items: center; gap: 7px; cursor: pointer;
      background: var(--hisho-inset); border: 1px solid var(--hisho-line); border-radius: 10px; padding: 5px 10px 5px 9px;
      transition: background 0.15s, border-color 0.15s;
    }
    button.pill:hover { background: var(--hisho-inset-hi); }
    button.pill.sel { border-color: color-mix(in srgb, var(--hisho-accent-text) 70%, transparent); background: var(--hisho-inset-hi); }
    button.pill.bad { border-color: color-mix(in srgb, var(--hisho-crit) 45%, transparent); }
    button.pill.warn { border-color: color-mix(in srgb, var(--hisho-warn) 40%, transparent); }
    .pill .pn { font-size: 0.86em; font-weight: 500; white-space: nowrap; }
    .pill .ps { font-size: 0.72em; color: var(--hisho-text-2); white-space: nowrap; }
    .dot.ok { background: var(--hisho-ok); box-shadow: 0 0 7px var(--hisho-ok); } .dot.warn { background: var(--hisho-warn); }
    .dot.bad { background: var(--hisho-crit); box-shadow: 0 0 7px var(--hisho-crit); } .dot.decide { background: var(--hisho-decide); }
    .dot.brown { background: var(--hisho-brown-text); }
    .drawer { position: relative; margin-top: 14px; padding: 14px 52px 14px 16px; border-radius: var(--hisho-radius);
      background: var(--hisho-inset); border: 1px solid var(--hisho-line); animation: hisho-open 0.18s ease-out; }
    @keyframes hisho-open { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
    .drawer .close { position: absolute; top: 10px; right: 10px; border: none; background: var(--hisho-soft); color: var(--hisho-text);
      width: 28px; height: 28px; border-radius: 50%; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; z-index: 1; }
    .drawer .close svg { width: 16px; height: 16px; fill: currentColor; }

    @container (max-width: 860px) {
      .hero { grid-template-columns: 1fr; }
      .body { grid-template-columns: 1fr; }
      .body > .col:last-child { order: -1; }
    }
    @container (max-width: 560px) {
      .sysline { flex: 1 1 calc(100% - 52px); }
      .sysbar > button { flex: 1 1 auto; justify-content: center; }
    }
  `]}static getStubConfig(){return{type:"custom:hisho-control-center-card"}}connectedCallback(){super.connectedCallback(),this.clock=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.clock)}getGridOptions(){return{columns:"full",min_columns:12}}getCardSize(){return 12}body(){let C=this.hass,H=Z(C),V=D(C,"machine"),L=s(C,H,"core_reachable"),e=s(C,H,"machines_online"),t=s(C,H,"machines_faulted"),o=s(C,H,"needs_you_count")?.attributes.alerts??[],n=o.filter(F=>F.severity==="critical").length,a=s(C,H,"jobs_active")?.attributes.jobs??[],d=a.filter(F=>["queued","routed","running"].includes(F.status)).length,l=a.filter(F=>F.status==="failed").length,S=s(C,H,"sync_problem"),w=s(C,H,"sync_conflicts"),y=c(H,"fleet_maintenance"),m=y?C.states[y]?.state==="on":!1,N=L?.state==="off",v=T(e)?Number(e.state):void 0,O=T(t)?Number(t.state):0,g=T(w)?Number(w.state)||0:void 0,I=o.length,$=S?.state==="on",{time:Q,date:G}=i1(C),p=V3(C),x=L3(C),j=M3(C),r2=Number(s(C,H,"today")?.state)||0,z2=r3(C);return this.frame(r`
      <div class="hero">
        <div class="hello">
          <div class="when">${G} · ${Q}</div>
          <h1>${this.config.title??B1(C)}</h1>
          <p class="summary">${this.summary(N,I,n,r2,p.length,j.length)}</p>
        </div>
        <div class="askwrap glass"><hisho-ask .hass=${C}></hisho-ask></div>
      </div>

      ${this.system(V.length,v,O,N,$,g,d,y,m)}

      <div class="body">
        <div class="col">
          <section class="panel glass"><hisho-day .hass=${C}></hisho-day></section>
          <section class="panel glass">
            <div class="head"><span class="title">Hisho is working on</span>
              ${l?r`<span class="chip warn">${l} failed</span>`:""}</div>
            ${p.length?r`<ul class="list">${p.map(F=>r`<li class="item bubbled">
                <span class="bubble sm ${F.tone}">${b(F.path,"")}</span>
                <div class="bodycol"><span class="summary">${F.what}</span><span class="muted">${F.sub}</span></div></li>`)}</ul>`:r`<div class="empty">${b($5,"")}Nothing running right now. Ask Hisho for something.</div>`}
            ${x.length?r`<div class="eyebrow" style="margin-top:16px">Done for you · last 24 hours</div>
              <ul class="dones">${x.slice(0,6).map(F=>r`<li>${b(k5,"")}<span class="grow">${F.what}</span>
                <span class="muted">${F.when}</span></li>`)}</ul>`:""}
          </section>
        </div>
        <div class="col">
          <section class="panel glass">
            <hisho-needs-you-card .hass=${C} .config=${{type:"custom:hisho-needs-you-card",embedded:!0,compact:!0,title:"Needs your decision",limit:this.config.needs_you_limit??6}}></hisho-needs-you-card>
            ${j.length?r`<div class="eyebrow" style="margin-top:16px">Projects waiting on you</div>
              <ul class="list">${j.slice(0,4).map(F=>r`<li class="item bubbled">
                <span class="bubble sm brown">${b(P1,"")}</span>
                <div class="bodycol"><span class="summary">${F.title}</span>
                  ${F.asks?.length?r`<span class="muted">${F.asks[0]}</span>`:F.next?r`<span class="muted">Next: ${F.next}</span>`:""}</div>
              </li>`)}</ul>`:""}
          </section>
        </div>
      </div>
      ${z2.length?r`<div class="addoncards">${z2.map(([F,x3])=>r`<section class="panel glass">${P2(C,F,x3)}</section>`)}</div>`:""}
    `)}system(C,H,V,L,e,t,i,o,n){let A=this.hass,a=C-(H??0),d=D(A,"machine"),l=D(A,"box"),S=D(A,"addon"),w=g=>{let I=c(g,"maintenance");if(I&&A.states[I]?.state==="on")return["brown","maintenance"];if(g.kind==="machine"){let G=s(A,g,"machine_state")?.state??"unknown";return[P(G),G]}if(g.kind==="addon"){let G=s(A,g,"addon_status")?.state??"unknown";return[P(G),G]}let $=s(A,g,"box_health")?.state,Q=s(A,g,"box_state")?.state;return $&&P($)!=="ok"&&P($)!=="off"?[P($),$]:[P(Q??$),Q??$??"unknown"]},y=[...d,...l,...S].filter(g=>["bad","warn"].includes(w(g)[0])).length,m=!L&&!V&&!e&&!y,N=g=>{let[I,$]=w(g);return r`<button class="pill ${I} ${this.selected===g.id?"sel":""}"
        @click=${()=>this.selected=this.selected===g.id?void 0:g.id}>
        <span class="dot ${I}"></span><span class="pn">${g.name}</span><span class="ps">${$}</span></button>`},v=[...d,...l,...S].find(g=>g.id===this.selected),O=(g,I)=>I.length?r`<div class="sysgroup"><div class="eyebrow">${g}</div><div class="pills">${I.map(N)}</div></div>`:"";return r`<section class="system glass">
      <div class="sysbar">
        <span class="bubble sm ${m?"accent":"bad"}">${b(m?W5:I5,"")}</span>
        <span class="grow sysline">${L?r`<b class="bad">Hisho Core isn't answering</b>`:r`<b>${H??"\u2013"} of ${C}</b> machines up${a?r` <span class="muted">(${a} parked)</span>`:""}${V?r`, <b class="bad">${V} faulted</b>`:""} ·
          Sync ${e?r`<b class="bad">has a problem</b>`:"OK"}${t?` \xB7 ${t} conflict files`:""}${y?r` · <b class="warnc">${y} need${y===1?"s":""} a look</b>`:""}${i?` \xB7 ${i} job${i>1?"s":""} running`:""}`}</span>
        ${o?r`<button class="act ${n?"brown":""}" @click=${()=>U(this,A,o,!n,n?void 0:"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.")}>${b(h1,"")}${n?"End fleet maintenance":"Fleet maintenance"}</button>`:""}
        <button class="more" @click=${()=>u5("machines")}>Machines ${b(g5,"")}</button>
      </div>
      <div class="sysgrid">${O("Machines",d)}${O("Devices",l)}${O("Add-ons",S)}</div>
      ${v?r`<div class="drawer">
        <button class="close" title="Close" @click=${()=>this.selected=void 0}>${b(T5,"")}</button>
        ${v.kind==="machine"?r`<hisho-machine-card .hass=${A} .config=${{type:"custom:hisho-machine-card",machine:v.name,embedded:!0}}></hisho-machine-card>`:r`<hisho-device-card .hass=${A} .config=${{type:"custom:hisho-device-card",device:v.name,embedded:!0}}></hisho-device-card>`}
      </div>`:""}
    </section>`}summary(C,H,V,L,e,t){if(C)return"Hisho Core isn't answering Home Assistant, so what you see here may be out of date.";let i=(a,d,l=d+"s")=>`${a} ${a===1?d:l}`,o=[],n=H-V;V?o.push(n?`${i(V,"urgent thing")} and ${n} more need you`:`${i(V,"urgent thing")} needs you`):H&&o.push(`${i(H,"thing")} need${H===1?"s":""} your answer`),t&&o.push(`${i(t,"project")} waiting on you`),L&&o.push(`${i(L,"to-do")} left today`);let A=o.length?o.join(", ").replace(/^\w/,a=>a.toUpperCase())+".":"Nothing needs you right now.";return e?`${A} Hisho is working on ${i(e,"thing")} for you.`:A}};function q3(M,C){if(!T(M))return["off","no data"];let H=M.attributes.state??"";if(H==="probe-error")return["off","no data"];if(M.attributes.kind==="scheduled"){if(M.state==="on"){let V=M.attributes.last_run?new Date(M.attributes.last_run).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:C||void 0}):"";return["ok",V?`ok \xB7 ran ${V}`:H==="waiting-for-first-run"?"waiting for its first run":"ok"]}return H.startsWith("missed")?["bad","missed"]:H==="not-scheduled"?["warn","not scheduled"]:["bad","failed"]}return M.state==="on"?["ok","running"]:["bad",H||"stopped"]}var W1=class extends u{static getStubConfig(C){return{type:"custom:hisho-machine-card",machine:(C?Object.values(C.devices??{}).find(V=>V.model&&V.via_device_id):void 0)?.name??""}}setConfig(C){if(!C?.machine)throw new Error("Say which machine: machine: <name>");super.setConfig(C)}body(){let C=this.hass,H=u1(C,this.config.machine,"machine");if(!H)return r`<ha-card><div class="empty">No Hisho machine named ${this.config.machine}.</div></ha-card>`;let V=s(C,H,"machine_state"),L=V?.attributes.machine??H.name,e=E(C),t=V?.attributes.power??[],i=V?.attributes.items??[],o=r1(C,H,"unit"),n=r1(C,H,"restart_unit"),A=r1(C,H,"service"),a=c(H,"maintenance"),d=(v,O)=>{let g=s(C,H,v);return T(g)?r`<div class="row spread kvrow"><span class="muted">${O}</span>
        <span>${g.state}${g.attributes.unit_of_measurement?" "+g.attributes.unit_of_measurement:""}</span></div>`:""},l=s(C,H,"online")?.state==="on",S=q5(H),w=P(V?.state),y=R1(C,H),m=b2(C,H),N=Y5.map(([v,O])=>[v,X(s(C,H,O)?.state)]).filter(v=>v[1]!==void 0);return this.frame(r`<div class="mcard"><div class="mleft">
      <div class="mhead" style="margin-bottom:14px">
        <span class="bubble ${l?w==="ok"?"accent":w:"off"}">${b(K5(H),"")}</span>
        <span class="grow"><span class="name">${this.config.title??H.name}</span>
          ${V?.attributes.role?r`<span class="muted ellipsis sub">${V.attributes.role}</span>`:""}</span>
        <span class="chip ${w}">${V?.state??"unknown"}</span>
      </div>
      ${N.length?r`<div class="rings" style="margin-bottom:12px;max-width:420px">${N.map(([v,O])=>S2(v,O))}</div>`:""}
      ${y.length?r`<div class="detail" style="color:var(--hisho-warn);margin-bottom:8px">⚠ ${y.join(" \xB7 ")}</div>`:""}
      ${m.claude?r`<div class="row spread kvrow"><span class="muted">Claude</span><span>${m.claude}</span></div>`:""}
      ${m.apps?r`<div class="row spread kvrow"><span class="muted">Most memory</span><span style="text-align:right">${m.apps}</span></div>`:""}
      ${d("load","Load")}
      ${d("awake","Parking")} ${d("jobs_running","Jobs running")} ${d("jobs_queued","Jobs queued")}
      ${d("containers_running","Containers")} ${d("sync_connected","Sync")}
      <div class="row" style="margin-top:8px">
        ${t.includes("wake")&&e.has("machine.wake")?r`<button class="act" @click=${()=>f(this,C,"machine.wake",L)}>${b(g2,"")}Wake</button>`:""}
        ${t.includes("park")&&e.has("machine.park")?r`<button class="act danger" @click=${()=>f(this,C,"machine.park",L,{},`Park ${H.name}? It powers off until something needs it.`)}>${b(f2,"")}Park</button>`:""}
        ${a?r`<button class="act ${C.states[a]?.state==="on"?"brown":""}" @click=${()=>{let v=C.states[a]?.state==="on";U(this,C,a,!v,v?void 0:`Put ${H.name} in maintenance? Its alerts are held and its VM shuts down.`)}}>${b(h1,"")}${C.states[a]?.state==="on"?"End maintenance":"Maintenance"}</button>`:""}
      </div>
      ${S?r`<div class="eyebrow" style="margin-top:18px">${S[1]} · last 24 hours</div>
        <hisho-spark .hass=${C} .entity=${S[0]} .min=${0} .max=${100} style="height:56px"></hisho-spark>`:""}
      </div><div class="mright">
      ${A.length||o.length?r`<div class="eyebrow">Services</div>`:""}
      <ul class="list">
        ${A.map(v=>{let[O,g]=q3(v,C.config?.time_zone);return r`<li><div class="row spread"><span>${t1(v,H)}</span>
          <span class="chip ${O}" title=${v.attributes.state??""}>${g}</span></div></li>`})}
        ${o.map(v=>{let O=t1(v,H),g=n.find($=>t1($,H)===`Restart ${O}`),I=v.state;return r`<li><div class="row spread"><span>${O}</span><span class="row">
            ${T(v)?r`<button class="act ${v.state==="on"?"danger":""}" @click=${()=>U(this,C,v.entity_id,v.state!=="on",v.state==="on"?`Stop ${O} on ${H.name}?`:void 0)}>
              ${v.state==="on"?"Stop":"Start"}</button>`:r`<span class="muted">${I}</span>`}
            ${g?r`<button class="act" @click=${()=>w1(this,C,g.entity_id)}>Restart</button>`:""}
          </span></div></li>`})}
      </ul>
      ${i.length?r`<div class="eyebrow" style="margin-top:18px">From add-ons</div>`:""}
      <ul class="list">${i.map(v=>r`<li>
        <div class="row spread"><span>${v.name}</span><span class="chip ${P(v.state)}">${v.state}</span></div>
        ${v.facts?.length?r`<div class="detail">${v.facts.join(" \xB7 ")}</div>`:""}
        ${e.has("device.press")&&v.actions?.length?r`<div class="row">${v.actions.map(O=>N1(C,O)??r`
          <button class="act ${O.danger?"danger":""}" @click=${()=>f(this,C,"device.press",v.addon,{entry:v.entry,item:v.id,action:O.id},O.danger?`${O.label}: ${v.name} on ${H.name}?`:O.setup?O.confirm:void 0)}>${O.label}</button>`)}</div>`:""}
      </li>`)}</ul>
    </div></div>
      <button class="link" style="margin-top:12px;font-size:0.86em" @click=${()=>V&&R(this,V.entity_id)}>History…</button>`)}};var Y3={critical:"bad",decision:"decide",warn:"warn",info:"off"},J3=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94"];function X3(M){return J3[M-1]??String(M)}function C0(M){return!M||M.off||!/not answer|not responding|unreachable|offline|is down|stopped reporting|not reachable/i.test(M.title??"")?"":M.entry||(M.machine&&!String(M.machine).startsWith("addon:")?M.machine:"")}var G1=class extends u{static{this.styles=[B,k`
    ol.brief { list-style: none; margin: 0; padding: 0; }
    ol.brief > li { display: flex; gap: 22px; align-items: flex-start; padding: 20px 0 16px; border-top: 1px solid var(--hisho-line); }
    ol.brief > li:last-child { border-bottom: 1px solid var(--hisho-line); }
    .nth { flex: none; width: 44px; font-family: var(--hisho-serif); font-weight: 700; font-size: 2.1em; line-height: 1;
      color: var(--hisho-accent); text-align: center; }
    li.off .nth { color: var(--hisho-faint); }
    .bodycol { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0; }
    .summary { font-size: 1.32em; font-weight: 500; line-height: 1.3; }
    li.off .summary { color: var(--hisho-text-2); }
    .detail { font-size: 1em; color: var(--hisho-text-2); }
    .sev { font-size: 0.78em; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600; color: var(--hisho-text-2); }
    .sev.bad { color: var(--hisho-crit); }
    .acts { margin-top: 4px; }
    .acts button.act { font-size: 1.05em; padding: 8px 0; }
    @container (max-width: 480px) {
      ol.brief > li { gap: 14px; }
      .nth { width: 32px; font-size: 1.7em; }
      .summary { font-size: 1.15em; }
    }
  `]}static{this.properties={...u.properties,items:{state:!0},showDone:{state:!0},expanded:{state:!0},showAll:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-needs-you-card"}}constructor(){super(),this.items=[],this.showDone=!1,this.expanded=new Set,this.showAll=!1}updated(C){super.updated(C);let H=c(Z(this.hass),"needs_you"),V=H?this.hass.states[H]?.last_changed+"|"+this.hass.states[H]?.state:void 0;H&&V!==this.seen&&(this.seen=V,this.hass.callWS({type:"todo/item/list",entity_id:H}).then(L=>this.items=L.items??[]).catch(()=>this.items=[]))}body(){let C=this.hass,H=Z(C),V=s(C,H,"needs_you_count")?.attributes.alerts??[],L=new Map(V.map(d=>[d.id,d.severity])),e=new Map(V.map(d=>[d.id,d])),t=V.filter(d=>d.severity==="decision"&&/asks to connect/.test(d.title)),i=this.items.filter(d=>this.showDone||d.status==="needs_action"),o=this.items.filter(d=>d.status==="completed").length,n=this.config.limit??50,A=this.showAll?i:i.slice(0,n),a=E(C);return this.frame(r`
      <div class="head">${this.heading("Needs you")}
        <span class="row">${i.length?r`<span class="chip ${V.some(d=>d.severity==="critical")?"bad":"warn"} num">${i.filter(d=>d.status==="needs_action").length} open</span>`:""}
        ${o?r`<button class="act" @click=${()=>this.showDone=!this.showDone}>
          ${this.showDone?"Hide":"Show"} ${o} acknowledged</button>`:""}</span></div>
      ${t.map(d=>r`<div class="tile decide" style="margin-bottom:8px"><span class="row"><span class="chip decide">decide</span>
        <span>${d.title}</span></span><span class="muted">Approve it in Hisho's own Needs you (or the phone notification).</span></div>`)}
      ${i.length?"":r`<div class="empty">${b(o1,"")}Nothing needs you right now.</div>`}
      <ol class="brief">${A.map((d,l)=>{let S=L.get(d.uid)??(d.description?.split(":")[0]||"").toLowerCase(),w=d.status==="completed",y=!this.config.compact||this.expanded.has(d.uid),m=w?"off":Y3[S]??P(S);return r`<li class="${m}">
          <span class="nth">${X3(l+1)}</span>
          <div class="bodycol">
          <div class="row spread" style="cursor:${this.config.compact?"pointer":"default"}" @click=${()=>this.flip(d.uid)}>
            <span class="grow"><span class="summary ${this.config.compact&&!y?"ellipsis":""}">${d.summary}</span></span>
            <span class="sev ${m}">${w?"acknowledged":S==="critical"?"urgent":""}</span></div>
          ${y&&d.description?r`<div class="detail">${d.description.replace(/^[A-Z]+:\s*/,"")}</div>`:""}
          ${y?this.handled(e.get(d.uid),d.description??""):""}
          ${y&&a.has("alert.ack")?r`<div class="row acts">
            ${!w&&a.has("alert.handle")?this.handleButton(d.uid,e.get(d.uid)):""}
            ${w?r`<button class="act" @click=${()=>this.alert(d.uid,"unack")}>Un-acknowledge</button>`:r`<button class="act primary" @click=${()=>this.alert(d.uid,"ack")}>Acknowledge</button>
                     <button class="act" @click=${()=>this.alert(d.uid,"snooze")}>Snooze 1 h</button>`}
            ${w?"":this.offButton(e.get(d.uid),a)}
            <button class="act" title="Hisho looks into it and tells you what it found. Changes nothing"
              @click=${()=>this.alert(d.uid,"investigate")}>Show me</button>
            <button class="act" @click=${()=>this.alert(d.uid,"notify")}>Send to phone</button>
          </div>`:""}
          </div>
        </li>`})}</ol>
      ${i.length>A.length||this.showAll?r`<button class="link" style="margin-top:6px;font-size:0.86em"
        @click=${()=>this.showAll=!this.showAll}>${this.showAll?"Show fewer":`Show all ${i.length}`}</button>`:""}
    `)}handleButton(C,H){if(!H?.handle||H.handled||H.handling?.thread)return"";let V=H.handling?.status==="running";return r`<button class="act primary" ?disabled=${V} @click=${()=>this.alert(C,"handle")}>${V?H.handling.busy||"Working\u2026":H.handle}</button>`}offButton(C,H){let V=C0(C);return!V||!H.has("maintenance.intentional")?"":r`<button class="act" title="You switched it off: no warning until it answers again"
      @click=${()=>f(this,this.hass,"maintenance.intentional",V,{},`Did you turn ${V} off on purpose? Hisho shows it as off, with no warning, until it answers again. If it stops answering after that, it warns as usual.`)}>I turned it off</button>`}handled(C,H){if(C?.handled){let L=_1(this.hass,"#/approvals"),e=L?r`<a href=${L} target="_blank" rel="noopener">Open in Approvals →</a>`:"";return H.includes(C.handled)?e?r`<div class="detail">${e}</div>`:"":r`<div class="detail" style="color:var(--hisho-warn)">✓ ${C.handled}${e?r` · ${e}`:""}</div>`}let V=C?.handling;return!V||H.includes(V.busy||"\0")||H.includes(V.message||"\0")?"":V.status==="running"?r`<div class="detail">${V.busy||"Working\u2026"} It shows here when it's ready.</div>`:V.status==="failed"?r`<div class="detail" style="color:var(--hisho-crit)">Hisho couldn't do it: ${V.error||"no answer"}</div>`:V.message?r`<div class="detail">${V.message}</div>`:""}flip(C){if(!this.config.compact)return;let H=new Set(this.expanded);H.delete(C)||H.add(C),this.expanded=H}alert(C,H){return f(this,this.hass,`alert.${H}`,C,H==="snooze"?{hours:1}:{})}};function R2(M,C){let H=C??{};return Object.entries(M??{}).map(([V,L])=>{let e=L.endsWith("?"),t=L.replace(/\?$/,""),i=/^list\((.*)\)$/.exec(t);return{key:V,type:i?"list":t,optional:e,choices:i?i[1].split("|").map(o=>o.trim()).filter(Boolean):[],label:H[V]??V.replace(/_/g," ")}})}var $2=M=>M.type==="password"||M.type==="secret",H0=/^[A-Z][A-Z0-9_]{2,127}$/;function F2(M,C){let H=M.key;if(M.type==="bool")return r`<input type="checkbox" name=${H} .checked=${!!C} />`;if(M.type==="list")return r`<select name=${H}>${M.choices.map(e=>r`<option value=${e} ?selected=${e===C}>${e}</option>`)}</select>`;let V=M.type==="int"||M.type==="port"?"number":M.type==="url"?"url":"text",L=$2(M)?"secret's name, e.g. CLOUDFLARE_EXAMPLE_TOKEN":M.optional?"optional":"";return r`<input type=${V} name=${H} .value=${C??""} placeholder=${L}
    pattern=${$2(M)?"[A-Z][A-Z0-9_]{2,127}":".*"} />`}function D2(M,C,H={}){let V={};for(let L of C){let e=M.elements.namedItem(L.key);if(!e)continue;let t=e instanceof HTMLInputElement&&e.type==="checkbox"?e.checked:e.value.trim();if((L.type==="int"||L.type==="port")&&t!==""&&(t=Number(t)),$2(L)&&t&&!H0.test(t))return{values:V,error:`${L.label}: give the secret's name, not its value (paste values in Hisho's dashboard).`};t!==(H[L.key]??(L.type==="bool"?!1:""))&&(V[L.key]=t)}return{values:V}}var t3=`
  form.settings { display: grid; grid-template-columns: minmax(110px, 38%) 1fr; gap: 6px 10px; align-items: center; margin: 8px 0; }
  form.settings label { color: var(--secondary-text-color); font-size: 0.9em; overflow-wrap: anywhere; }
  form.settings input, form.settings select {
    font: inherit; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--divider-color);
    background: var(--card-background-color); color: var(--primary-text-color); min-width: 0;
  }
  form.settings input[type=checkbox] { justify-self: start; }
  form.settings .full { grid-column: 1 / -1; display: flex; gap: 8px; justify-content: flex-end; }
  .error { color: var(--error-color, #db4437); font-size: 0.9em; }
`;var V0=(M,C)=>E(M).has(C),U1=class extends u{static{this.properties={...u.properties,error:{state:!0}}}static{this.styles=[B,k`${O1(t3)}`]}static getStubConfig(){return{type:"custom:hisho-device-card",device:""}}setConfig(C){if(!C?.device)throw new Error("Say which device: device: <name>");super.setConfig(C)}body(){let C=u1(this.hass,this.config.device,"box")??u1(this.hass,this.config.device,"addon");return C?C.kind==="addon"?this.addon(C):this.box(C):r`<ha-card><div class="empty">No Hisho device named ${this.config.device}.</div></ha-card>`}maintenance(C,H){let V=c(C,"maintenance");if(!V)return"";let L=this.hass.states[V]?.state==="on";return r`<button class="act ${L?"":"danger"}" @click=${()=>U(this,this.hass,V,!L,L?void 0:`Put ${H} in maintenance? Its alerts are held.`)}>
      ${L?"End maintenance":"Maintenance"}</button>`}box(C){let H=this.hass,V=s(H,C,"box_state"),L=s(H,C,"box_health"),e=E(H);return this.frame(r`
      <div class="head"><div class="title">${this.config.title??C.name}</div>
        <span class="row"><span class="chip ${P(V?.state)}">${V?.state??"unknown"}</span>
          <span class="chip ${P(L?.state)}">${L?.state??"unknown"}</span></span></div>
      ${L?.attributes.summary?r`<div class="detail">${L.attributes.summary}</div>`:""}
      <ul class="list" style="margin-top:10px">${r1(H,C,"box_item").map(t=>{let i=t.attributes;return r`<li>
          <div class="row spread"><span class="name" @click=${()=>R(this,t.entity_id)}>${t1(t,C)}</span>
            <span class="chip ${P(t.state)}">${T(t)?t.state:"unavailable"}</span></div>
          ${i.facts?.length?r`<div class="detail">${i.facts.join(" \xB7 ")}</div>`:""}
          ${e.has("device.press")&&i.actions?.length?r`<div class="row">${i.actions.map(o=>N1(H,o)??r`
            <button class="act ${o.danger?"danger":""}" @click=${()=>f(this,H,"device.press",i.addon,{entry:i.entry,item:i.item_id,action:o.id},o.danger?`${o.label}: ${t1(t,C)} on ${C.name}?`:o.setup?o.confirm:void 0)}>${o.label}</button>`)}</div>`:""}
        </li>`})}</ul>
      <div class="row" style="margin-top:8px">${this.maintenance(C,C.name)}</div>
    `)}addon(C){let H=this.hass,V=s(H,C,"addon_status"),L=c(C,"addon_enabled"),e=V?.attributes??{},t=E(H);return this.frame(r`
      <div class="head"><div class="title">${this.config.title??C.name}</div>
        <span class="chip ${P(V?.state)}">${V?.state??"unknown"}</span></div>
      <div class="muted">${[e.kind,e.version&&"v"+e.version,e.host&&"on "+e.host].filter(Boolean).join(" \xB7 ")}</div>
      ${e.problems?.length?r`<ul class="list" style="margin-top:8px">${e.problems.map(i=>r`<li><span class="detail">${i}</span></li>`)}</ul>`:""}
      ${e.resting?.length?r`<ul class="list" style="margin-top:8px">${e.resting.map(i=>r`<li><span class="muted">💤 ${i.entry}: ${i.kind==="asleep"?"asleep":"off on purpose"}${i.since?` since ${new Date(i.since).toLocaleTimeString([],{weekday:"short",hour:"numeric",minute:"2-digit"})}`:""}</span></li>`)}</ul>`:""}
      <div class="row" style="margin-top:10px">
        ${t.has("addon.run")?(e.actions??[]).map(i=>r`<button class="act ${i.danger?"danger":""}"
          @click=${()=>f(this,H,"addon.run",e.addon,{action:i.id},i.danger?`${i.label} (${C.name})?`:void 0)}>${i.label}</button>`):""}
        ${this.maintenance(C,C.name)}
        ${L?r`<button class="act ${H.states[L]?.state==="on"?"danger":""}" @click=${()=>{let i=H.states[L]?.state==="on";U(this,H,L,!i,i?`Turn ${C.name} off? Hisho stops running it.`:void 0)}}>${H.states[L]?.state==="on"?"Turn off":"Turn on"}</button>`:""}
      </div>
      ${t.has("addon.config")?this.settings(e):""}
    `)}settings(C){let H=this.hass,V=C.settings??{},L=R2(V.schema,{}),e=R2(V.entry_schema,V.entry_form),t=V.entries??[];if(!L.length&&!e.length)return"";let i=async n=>{n.preventDefault();let{values:A,error:a}=D2(n.target,L,V.options??{});this.error=a??"",!(a||!Object.keys(A).length)&&await f(this,H,"addon.config",C.addon,{settings:A})},o=async(n,A)=>{n.preventDefault();let a=n.target.closest("form"),d=a.elements.namedItem("__entry").value.trim(),{values:l,error:S}=D2(a,e);this.error=S??(d?"":"Give the entry a name."),!this.error&&await f(this,H,A?"addon.test":"addon.entry",C.addon,{entry:d,settings:l})};return r`<details style="margin-top:12px"><summary class="muted">Settings</summary>
      ${this.error?r`<div class="error">${this.error}</div>`:""}
      ${L.length?r`<form class="settings" @submit=${i}>
        ${L.map(n=>r`<label>${n.label}</label>${F2(n,(V.options??{})[n.key])}`)}
        <div class="full"><button class="act" type="submit">Save</button>
          ${V0(H,"addon.apply")?r`<button class="act" type="button" @click=${()=>f(this,H,"addon.apply",C.addon)}>Apply on its machine</button>`:""}</div>
      </form>`:""}
      ${e.length?r`<div class="muted" style="margin-top:8px">${V.entry_label??"Entries"}</div>
        <ul class="list">${t.map(n=>r`<li><div class="row spread"><span>${n}</span>
          <button class="act danger" @click=${()=>f(this,H,"addon.entry",C.addon,{entry:n,settings:{_remove:!0}},`Remove ${n} from ${C.addon}?`)}>Remove</button></div></li>`)}</ul>
        <form class="settings" @submit=${n=>o(n,!1)}>
          <label>Name</label><input name="__entry" placeholder="a short name" />
          ${e.map(n=>r`<label>${n.label}</label>${F2(n,void 0)}`)}
          <div class="full"><button class="act" type="button" @click=${n=>o(n,!0)}>Test</button>
            <button class="act" type="submit">Add or replace</button></div>
        </form>`:""}
    </details>`}};var L0={running:n1,queued:S1,routed:S1,failed:h5,done:o1},z1=class extends u{static getStubConfig(){return{type:"custom:hisho-jobs-card"}}body(){let C=this.hass,H=s(C,Z(C),"jobs_active")?.attributes.jobs??[],V=E(C),L=this.config.limit??10;return this.frame(r`
      <div class="head">${this.heading("Jobs")}
        ${V.has("jobs.reap")?r`<button class="act" @click=${()=>f(this,C,"jobs.reap")}>Fail stuck jobs</button>`:""}</div>
      ${H.length?"":r`<div class="empty">${b(o1,"")}No jobs.</div>`}
      <ul class="list">${H.slice(0,L).map(e=>{let t=["queued","routed","running"].includes(e.status),i=P(e.status);return r`<li class="item bubbled ${i}">
          <span class="bubble sm ${i==="ok"?"accent":i}">${b(L0[e.status]??R5,"")}</span>
          <div class="bodycol">
          <div class="row spread"><span class="ellipsis">${e.kind}${e.worker?r` <span class="muted">on ${e.worker}</span>`:""}</span>
            <span class="row" style="flex-wrap:nowrap">
            ${t&&V.has("job.cancel")?r`<button class="act danger" @click=${()=>f(this,C,"job.cancel",e.id,{},`Cancel this ${e.kind} job?`)}>Cancel</button>`:""}
            ${e.status==="failed"&&V.has("job.retry")?r`<button class="act" @click=${()=>f(this,C,"job.retry",e.id)}>Retry</button>`:""}
            ${!t&&V.has("job.clear")?r`<button class="act" @click=${()=>f(this,C,"job.clear",e.id)}>Clear</button>`:""}
            <span class="chip ${P(e.status)}">${e.status}</span></span></div>
          ${e.reason?r`<div class="detail">${e.reason}</div>`:""}
          </div>
        </li>`})}</ul>
      ${H.length>L?r`<div class="muted" style="margin-top:6px">${H.length-L} more on the Projects page</div>`:""}
    `)}},Q1=class extends u{static getStubConfig(){return{type:"custom:hisho-projects-card"}}body(){let C=this.hass,H=s(C,Z(C),"projects_active")?.attributes.projects??[],V=E(C),L=t=>!!t.asks?.length||!["","claude","hisho"].includes(String(t.waiting_on??"").toLowerCase()),e=H.filter(t=>t.status==="active").sort((t,i)=>Number(L(i))-Number(L(t)));return this.frame(r`
      <div class="head">${this.heading("Projects")}<span class="muted">${e.length} active</span></div>
      <ul class="list">${e.slice(0,this.config.limit??20).map(t=>r`<li>
        <div class="row spread"><span class="ellipsis">${t.title}${t.company?r` <span class="muted">${t.company}</span>`:""}</span>
          ${L(t)?r`<span class="chip warn">waiting on you</span>`:""}</div>
        ${t.asks?.length?r`<div class="detail">${t.asks.join(`
`)}</div>`:t.next?r`<div class="detail">Next: ${t.next}</div>`:""}
        <div class="row">
          ${V.has("project.open")?r`<button class="act" @click=${()=>f(this,C,"project.open",t.name)}>Open</button>`:""}
          ${V.has("project.archive")?r`<button class="act danger" @click=${()=>f(this,C,"project.archive",t.name,{},`Archive ${t.title}? Nothing is deleted; it can be restored.`)}>Archive</button>`:""}
        </div>
      </li>`)}</ul>
    `)}};var j1=class extends u{static getStubConfig(){return{type:"custom:hisho-store-card"}}body(){let C=this.hass,H=s(C,Z(C),"addon_updates"),V=H?.attributes.store??[],L=H?.attributes.repositories??[],e=E(C);if(!e.has("store.install")&&!e.has("store.update"))return r`<ha-card><div class="head">${this.heading("Add-on store")}</div>
        <div class="empty">Hisho does not let this Home Assistant change its add-ons.</div></ha-card>`;let t=[...V].sort((i,o)=>+!!o.update_available-+!!i.update_available||+!!o.installed-+!!i.installed||String(i.title).localeCompare(String(o.title)));return r`<ha-card>
      <div class="head">${this.heading("Add-on store")}<span class="muted">${V.filter(i=>i.installed).length} installed</span></div>
      <ul class="list">${t.map(i=>r`<li>
        <div class="row spread"><span>${i.title}</span>
          <span class="chip ${i.update_available?"warn":i.installed?"ok":"off"}">${i.update_available?i.installed_version===i.version?`v${i.version} \xB7 update available`:`${i.installed_version} \u2192 ${i.version}`:i.installed?`v${i.installed_version}`:`v${i.version}`}</span></div>
        ${i.description?r`<div class="detail">${i.description}</div>`:""}
        <div class="row">
          ${!i.installed&&e.has("store.install")?r`<button class="act" @click=${()=>f(this,C,"store.install",i.name)}>Install</button>`:""}
          ${i.update_available&&e.has("store.update")?r`<button class="act" @click=${()=>f(this,C,"store.update",i.name,{host:i.host??""})}>Update</button>`:""}
          ${i.installed&&i.previous&&e.has("store.rollback")?r`<button class="act danger" @click=${()=>f(this,C,"store.rollback",i.name,{host:i.host??""},`Roll ${i.title} back to the version before? Its settings are kept.`)}>Roll back</button>`:""}
          ${i.installed&&e.has("store.remove")?r`<button class="act danger" @click=${()=>f(this,C,"store.remove",i.name,{host:i.host??""},`Remove ${i.title}? Its settings are kept; install it again any time.`)}>Remove</button>`:""}
        </div></li>`)}</ul>
      <div class="title" style="margin-top:14px;font-size:1em">Repositories</div>
      <ul class="list">${L.map(i=>r`<li><div class="row spread">
        <span>${i.name}${i.listed==="store"?r` <span class="muted">store</span>`:""}</span>
        <span class="row">
          ${e.has("repository.update")?r`<button class="act" @click=${()=>f(this,C,"repository.update",i.url)}>Update</button>`:""}
          ${i.listed!=="store"&&e.has("repository.remove")?r`<button class="act danger" @click=${()=>f(this,C,"repository.remove",i.url,{},`Remove the repository ${i.name}?`)}>Remove</button>`:""}
        </span></div></li>`)}</ul>
      ${e.has("repository.add")?r`<form class="row" style="margin-top:8px" @submit=${i=>{i.preventDefault();let o=i.target.elements.namedItem("url");o.value.trim()&&f(this,C,"repository.add",o.value.trim()).then(()=>o.value="")}}><input name="url" placeholder="https://github.com/you/hisho-addon-name" style="flex:1;font:inherit;padding:4px 6px;
        border-radius:6px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)" />
        <button class="act" type="submit">Add repository</button></form>`:""}
    </ha-card>`}};var K1=class extends u{static{this.styles=[B,k`
    ha-card { background: none; border: none; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; padding: 0; }
    .live { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .lt { position: relative; overflow: hidden; padding: 16px 18px 0; cursor: pointer; display: flex; flex-direction: column;
      min-height: 132px; transition: transform 0.15s, border-color 0.15s;
      background: var(--hisho-glass); border: none; border-top: 1px solid var(--hisho-line); border-radius: 0;
      backdrop-filter: none;
      box-shadow: none; }
    .lt:hover { transform: translateY(-1px); border-color: rgba(255, 255, 255, 0.16); }
    .lt .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .lt .lv { font-family: var(--hisho-serif); font-size: 2.6em; font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; }
    .lt .lv small { font-size: 0.42em; color: var(--hisho-text-2); margin-left: 3px; font-weight: 400; }
    .lt .ll { margin-top: 6px; font-size: 0.86em; font-weight: 500; }
    .lt .ls { font-size: 0.76em; color: var(--hisho-text-2); }
    .lt .bubble { width: 34px; height: 34px; } .lt .bubble svg { width: 19px; height: 19px; }
    .lt hisho-spark { margin: auto -18px 0; height: 44px; }
    .lt.bad { border-color: color-mix(in srgb, var(--hisho-crit) 45%, transparent); }
    @container (max-width: 760px) { .live { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  `]}static getStubConfig(){return{type:"custom:hisho-pulse-card"}}getGridOptions(){return{columns:"full",min_columns:6}}body(){let C=this.hass,H=Z(C),V=D(C,"machine"),L=s(C,H,"machines_online"),e=s(C,H,"machines_faulted"),t=s(C,H,"needs_you_count"),i=t?.attributes.alerts??[],o=i.filter(m=>m.severity==="critical").length,n=s(C,H,"jobs_active")?.attributes.jobs??[],A=n.filter(m=>["queued","routed","running"].includes(m.status)).length,a=n.filter(m=>m.status==="failed").length,d=s(C,H,"sync_conflicts"),l=T(L)?Number(L.state):void 0,S=T(e)?Number(e.state):0,w=T(d)?Number(d.state)||0:void 0,y=(m,N,v,O,g,I,$,Q="var(--hisho-accent-text)",G)=>r`
      <div class="lt ${m}" @click=${()=>$&&R(this,$)}>
        <div class="top"><div><div class="lv">${N}${v?r`<small>${v}</small>`:""}</div>
          <div class="ll">${O}</div><div class="ls">${g}</div></div>
          <span class="bubble ${m==="ok"?"accent":m||"brown"}">${b(I,"")}</span></div>
        ${$?r`<hisho-spark .hass=${C} .entity=${$} .min=${0} .max=${G}
          .tone=${m==="bad"?"var(--hisho-crit)":Q}></hisho-spark>`:""}
      </div>`;return this.frame(r`<div class="live">
      ${y(S?"bad":l===V.length?"ok":"",l??"\u2013",`/${V.length}`,"Machines online",S?`${S} faulted`:V.length-(l??0)?`${V.length-(l??0)} parked or off`:"All up",T1,L?.entity_id,void 0,V.length)}
      ${y(o?"bad":i.length?"warn":"ok",i.length,"","Needs you",o?`${o} critical`:i.length?"Nothing critical":"All clear",b5,t?.entity_id,"var(--hisho-brown-text)")}
      ${y(a?"warn":"ok",A,"","Jobs running",a?`${a} failed`:`${n.length} recent`,n1,c(H,"jobs_active"))}
      ${y(w?"warn":"ok",w??"\u2013","","Sync conflicts",w?"Files to sort out":"None",w?E5:w5,d?.entity_id,"var(--hisho-brown-text)")}
    </div>`)}},q1=class extends u{static{this.styles=[B,k`
    .ln { padding: 7px 0 0; cursor: pointer; }
    .ln .top { display: flex; justify-content: space-between; gap: 10px; font-size: 0.95em; color: var(--hisho-text-2); }
    .ln .v { font-family: var(--hisho-mono); color: var(--hisho-text); }
    .ln .bar { position: relative; height: 1px; margin: 8px 0 6px; background: var(--hisho-line); }
    .ln .bar span { position: absolute; left: 0; top: -1px; height: 2px; background: var(--hisho-text); }
    .ln.warn .bar span { background: var(--hisho-warn); } .ln.bad .bar span { background: var(--hisho-crit); }
  `]}static getStubConfig(){return{type:"custom:hisho-load-card"}}body(){let C=this.hass,H=[];for(let L of D(C,"machine"))if(s(C,L,"online")?.state==="on")for(let[e,t]of/gpu/i.test(L.model)?[["gpu_usage","GPU"],["memory_usage","memory"]]:[["memory_usage","memory"]]){let i=s(C,L,e),o=X(i?.state);if(i&&o!==void 0){H.push([L,t,o,i.entity_id]);break}}H.sort((L,e)=>e[2]-L[2]);let V=H.slice(0,this.config.limit??4);return this.frame(r`${this.heading("Load")}
      ${V.length?V.map(([L,e,t,i])=>r`<div class="ln ${t>=95?"bad":t>=80?"warn":""}"
          @click=${()=>R(this,i)}>
        <div class="top"><span>${y2(L.name)} ${e}</span><span class="v">${Math.round(t)}%</span></div>
        <div class="bar"><span style="width:${t}%"></span></div></div>`):r`<div class="empty">No running machine reports its load.</div>`}`)}};function E2(M,C=Date.now()){let H=M?Date.parse(M):NaN;if(Number.isNaN(H))return"";let V=Math.max(0,Math.round((C-H)/6e4));return V<60?`${V} min ago`:V<2880?`${Math.round(V/60)} h ago`:`${Math.round(V/1440)} days ago`}function o3(M,C){return C?i1(M,new Date(C)).time:""}function i3(M){return M?{dashboard:"the dashboard",timer:"its timer",cli:"the command line"}[M]??M:"something Hisho didn't record"}function M0(M,C,H=Date.now()){let V=Object.entries(C.open_on??{});if(V.length){let t=V.map(([i,o])=>`by ${i3(o.by)} on ${i}`).join("; ");return`${C.always?"Until you end it":`Claude acts without asking until ${o3(M,C.until)}`}, opened ${t}`}let L=(C.recent??[])[0];if(!L||!L.started)return"Claude asks first";let e=Number(L.commands_total)||0;return`Claude asks first. Last window: ${L.machine}, ${E2(L.started,H)} by ${i3(L.by)}, ${e} tool${e===1?"":"s"} run (listed on Hisho's dashboard)`}var Y1=class extends u{static{this.styles=[B,k`
    ha-card { background: none; border: none; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; padding: 0; }
    .live { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
    .lt { position: relative; padding: 16px 18px; cursor: pointer; display: flex; flex-direction: column; gap: 4px;
      min-height: 112px; transition: transform 0.15s, border-color 0.15s;
      background: var(--hisho-glass); border: none; border-top: 1px solid var(--hisho-line); border-radius: 0;
      backdrop-filter: none;
      box-shadow: none; }
    .lt:hover { transform: translateY(-1px); border-color: rgba(255, 255, 255, 0.16); }
    .lt .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .lt .lv { font-size: 1.7em; font-weight: 300; line-height: 1.1; }
    .lt .ll { font-size: 0.86em; font-weight: 500; }
    .lt .ls { font-size: 0.76em; color: var(--hisho-text-2); }
    .lt .bubble { width: 34px; height: 34px; } .lt .bubble svg { width: 19px; height: 19px; }
    .lt .go { margin-top: auto; align-self: flex-start; }
    .lt.bad { border-color: color-mix(in srgb, var(--hisho-crit) 45%, transparent); }
    .lt.warn { border-color: color-mix(in srgb, var(--hisho-warn) 45%, transparent); }
  `]}static getStubConfig(){return{type:"custom:hisho-setup-card"}}getGridOptions(){return{columns:"full",min_columns:6}}async pressKey(C,H){C.stopPropagation();let V=c(Z(this.hass),H);V&&await w1(this,this.hass,V)}body(){let C=this.hass,H=Z(C),V=(A,a,d,l,S,w,y)=>r`
      <div class="lt ${A}" @click=${()=>w&&R(this,w)}>
        <div class="top"><div><div class="lv">${a}</div><div class="ll">${d}</div></div>
          <span class="bubble ${A==="ok"?"accent":A||"brown"}">${b(S,"")}</span></div>
        <div class="ls">${l}</div>${y??""}
      </div>`,L=[],e=s(C,H,"souko_check");if(e){let A=(e.attributes.checks??[]).filter(l=>l.ok===!1),a=e.state,d=c(H,"check_souko")?r`<button class="go" ?disabled=${a==="running"}
        @click=${l=>this.pressKey(l,"check_souko")}>Check now</button>`:"";L.push(V(a==="problems"?"bad":a==="passed"?"ok":"",a==="passed"?"All passed":a==="problems"?`${A.length} to look at`:a==="running"?"Checking\u2026":"Not run","Check my Souko",a==="problems"?A.map(l=>l.name).join(", "):E2(e.attributes.at),a==="problems"?B5:P5,e.entity_id,d))}let t=s(C,H,"backup_last_good");if(t){let A=T(t)?t.state:void 0,a=A?(Date.now()-Date.parse(A))/36e5:1/0;L.push(V(a>48?"bad":a>26?"warn":"ok",A?E2(A):"Never","Last good backup",t.attributes.ok===!1?`Last try failed: ${t.attributes.error??"see Hisho"}`:"Hisho's state, nightly",O5,t.entity_id))}let i=s(C,H,"approvals_waiting");if(T(i)){let A=Number(i.state)||0,a=(i.attributes.approvals??[])[0];L.push(V(A?"warn":"ok",A,"Approvals waiting",A?`${a?.title??""}${A>1?` and ${A-1} more`:""} (decide on Hisho's dashboard)`:"Nothing to decide",Q5,i.entity_id))}let o=s(C,H,"logins_not_in_vault");if(T(o)){let A=Number(o.state)||0,a=(o.attributes.logins??[]).filter(d=>(d.waiting??[]).length);L.push(V(A?"warn":"ok",A,"Logins not in the vault",A?a.map(d=>d.title).join(", "):"Every login is saved",G5,o.entity_id))}let n=s(C,H,"trust_window");if(n){let A=n.state==="on",a=A&&c(H,"trust_end")?r`<button class="go" @click=${l=>this.pressKey(l,"trust_end")}>End now</button>`:"",d=A&&!n.attributes.open_on?n.attributes.always?"Until you end it":`Claude acts without asking until ${o3(C,n.attributes.until)}`:M0(C,n.attributes);L.push(V(A?"warn":"ok",A?"Open":"Closed","Trust window",d,A?U5:z5,n.entity_id,a))}return L.length?this.frame(r`<div class="live">${L}</div>`):r``}};function a3(M,C){if(!M)return"";let H={month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"};try{return new Date(M).toLocaleString("en-US",{...H,timeZone:C||void 0})}catch{return new Date(M).toLocaleString("en-US",H)}}var J1=class extends u{constructor(){super();this.timezone=null;this.keepDays=30;this.loaded=!1;this.list=[],this.open=null,this.transcript=null,this.person="",this.error="",this.loading=!1,this.sending=null}static{this.properties={...u.properties,list:{state:!0},open:{state:!0},transcript:{state:!0},person:{state:!0},error:{state:!0},loading:{state:!0},sending:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-conversations-card"}}updated(H){super.updated(H),!this.loaded&&this.hass&&Z(this.hass)&&this.hass.user?.is_admin!==!1&&(this.loaded=!0,this.load())}ws(H){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...H,...V})}async load(){this.loading=!0;try{let H=await this.ws({type:"hisho/conversations/list",limit:this.config.limit??200});this.list=H.conversations??[],this.timezone=H.timezone??null,this.keepDays=H.keep_days??30,this.error=""}catch(H){this.error=H?.code==="unauthorized"?"Only Home Assistant administrators can see these.":`Couldn't load them: ${H?.message??H}`}finally{this.loading=!1}}async toggle(H){if(this.open===H){this.open=null;return}this.open=H,this.transcript=null;try{this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:H})}catch(V){this.open=null,this.error=`Couldn't open it: ${V?.message??V}`}}async forget(H){let V=H.person?`${H.person}'s`:"this";if(await K(this,`Delete ${V} conversation "${H.title??""}"? It can't be brought back.`))try{await this.ws({type:"hisho/conversations/delete",conversation_id:H.session_id}),this.list=this.list.filter(L=>L.session_id!==H.session_id),this.open===H.session_id&&(this.open=null)}catch(L){this.error=`Couldn't delete it: ${L?.message??L}`}}mine(H){return!!H.person_id&&H.person_id===this.hass.user?.id}async send(H,V){let L=V.elements.namedItem("text"),e=L.value.trim();if(!(!e||this.sending)){this.sending=e,this.error="";try{await this.ws({type:"hisho/conversations/continue",conversation_id:H.session_id,text:e}),L.value="",this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:H.session_id}),this.load()}catch(t){this.error=`Couldn't continue it: ${t?.message??t}`}finally{this.sending=null}}}continueBox(H){if(!this.transcript)return"";if(!this.mine(H))return r`<div class="muted">Only ${H.person??"the person who had it"} can continue this conversation.</div>`;let V=(this.transcript.messages??[]).filter(e=>e.role==="assistant"),L=String(V[V.length-1]?.text??"").trim().endsWith("?");return r`<form class="go-on" @submit=${e=>{e.preventDefault(),this.send(H,e.target)}}>
      <textarea name="text" rows="2" ?disabled=${!!this.sending} aria-label="Continue"
        placeholder=${L?"Hisho asked you something: answer it here":"Continue this conversation"}
        @keydown=${e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send(H,e.target.form))}}></textarea>
      <button class="act" type="submit" ?disabled=${!!this.sending}>${this.sending?"Asking\u2026":"Continue"}</button>
    </form>`}source(H){return[H.person??"someone",H.area].filter(Boolean).join(" \xB7 ")+(H.via==="service"?" (automation)":"")}messages(){let H=this.transcript;return H?r`<div class="talk">${(H.messages??[]).map(V=>V.role==="user"?r`<div class="q"><span class="muted">${a3(V.at,this.timezone)}${V.area?` \xB7 ${V.area}`:""}</span>
          <div class="text">${V.text}</div></div>`:r`<div class="a ${V.ok===!1?"failed":""}"><div class="text">${V.text||V.error||"(no answer)"}</div>
          <span class="muted">${[V.model,V.seconds!==void 0?`${V.seconds} s`:"",V.ok===!1&&V.error?V.error:""].filter(Boolean).join(" \xB7 ")}</span></div>`)}
      ${this.sending?r`<div class="q"><div class="text">${this.sending}</div></div>
        <div class="a"><div class="text">Hisho is thinking…</div></div>`:""}</div>`:r`<div class="empty">Loading…</div>`}body(){let H=[...new Set(this.list.map(L=>L.person??"someone"))].sort(),V=this.person?this.list.filter(L=>(L.person??"someone")===this.person):this.list;return this.frame(r`
      <style>
        .talk { display: flex; flex-direction: column; gap: 6px; padding: 4px 0 2px; }
        .talk .q, .talk .a { border-radius: var(--hisho-radius); padding: 6px 9px; max-width: 85%; }
        .talk .text { white-space: pre-wrap; }
        .talk .q { align-self: flex-end; background: color-mix(in srgb, var(--hisho-decide) 14%, transparent); }
        .talk .a { align-self: flex-start; background: var(--hisho-soft); }
        .talk .a.failed { border-left: 3px solid var(--hisho-crit); }
        .talk .muted { display: block; font-size: 0.76em; margin-top: 2px; }
        select { font: inherit; font-size: 0.86em; padding: 2px 6px; border-radius: 6px; border: 1px solid var(--hisho-line);
          background: var(--hisho-glass, transparent); color: var(--primary-text-color); }
        li .open { cursor: pointer; }
        .go-on { display: flex; gap: 8px; align-items: flex-end; margin-top: 4px; }
        .go-on textarea { flex: 1; font: inherit; padding: 6px 9px; border-radius: var(--hisho-radius); resize: vertical;
          border: 1px solid var(--hisho-line); background: var(--hisho-glass, transparent); color: var(--primary-text-color); }
      </style>
      <div class="head">${this.heading("Conversations")}
        <span class="row" style="flex-wrap:nowrap">
          ${H.length>1?r`<select aria-label="Person" @change=${L=>this.person=L.target.value}>
            <option value="">Everyone</option>
            ${H.map(L=>r`<option value=${L} ?selected=${L===this.person}>${L}</option>`)}</select>`:""}
          <button class="act" ?disabled=${this.loading} @click=${()=>this.load()}>Refresh</button></span></div>
      ${this.error?r`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>`:""}
      ${!V.length&&!this.loading&&!this.error?r`<div class="empty">
        No conversations with Hisho in the last ${this.keepDays} days.</div>`:""}
      <ul class="list">${V.map(L=>r`<li>
        <div class="row spread open" @click=${()=>this.toggle(L.session_id)}>
          <span class="grow ellipsis"><span class="chev ${this.open===L.session_id?"open":""}">▶</span>
            ${L.title||"(no question)"}</span>
          <span class="muted num" style="flex:none">${a3(L.updated,this.timezone)}</span></div>
        <div class="row spread"><span class="muted ellipsis">${this.source(L)} · ${(L.messages??0)/2|0} Q</span>
          <button class="act danger" @click=${()=>this.forget(L)}>Delete</button></div>
        ${this.open===L.session_id?r`${this.messages()}${this.continueBox(L)}`:""}
      </li>`)}</ul>
      <div class="muted" style="margin-top:8px">Everything people asked Hisho through Home Assistant, kept
        ${this.keepDays} days${this.timezone?r`; times in ${this.timezone.replace(/_/g," ")}`:""}.</div>
    `)}};var _2={working:"Working",waiting:"Answered","needs-ok":"Needs your OK",failed:"Stopped with an error",stopped:"Stopped",new:"Starting"},X1=class extends u{constructor(){super();this.mainId=null;this.n=0;this.started=!1;this.stickToEnd=!0;this.chat=null,this.events=[],this.threads=[],this.open=null,this.search="",this.error="",this.busy=!1}static{this.properties={...u.properties,chat:{state:!0},events:{state:!0},threads:{state:!0},open:{state:!0},search:{state:!0},error:{state:!0},busy:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-chat-card"}}shouldUpdate(H){return H.size>1||!H.has("hass")||super.shouldUpdate(H)}connectedCallback(){super.connectedCallback(),this.started&&this.poll()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timer)}updated(H){super.updated(H),!this.started&&this.hass&&Z(this.hass)&&this.hass.user?.is_admin!==!1&&(this.started=!0,this.load())}ws(H){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...H,...V})}async load(){try{let[H,V]=await Promise.all([this.ws({type:"hisho/threads/list",kind:"main"}),this.ws({type:"hisho/threads/list",kind:"project"})]);this.threads=V.threads??[];let L=this.mainId===null&&!this.events.length;this.mainId=H.threads?.[0]?.id??null,this.error="",L&&!this.open&&this.show(this.mainId)}catch(H){this.error=`Couldn't reach Hisho: ${H?.message??H}`}}show(H){window.clearTimeout(this.timer),this.events=[],this.n=0,this.chat=null,this.stickToEnd=!0,H&&this.poll(H)}async poll(H=this.chat?.id??this.mainId??""){if(window.clearTimeout(this.timer),!(!H||!this.isConnected)){try{let V=await this.ws({type:"hisho/threads/get",thread_id:H,after:this.n}),{events:L,...e}=V;if((this.open?.id??this.mainId)!==H)return;let t=this.renderRoot?.querySelector(".chat-log");t&&(this.stickToEnd=t.scrollTop+t.clientHeight>=t.scrollHeight-8),this.chat=e,L?.length&&(this.events=[...this.events,...L],this.n=L[L.length-1].n,L.some(i=>i.type==="child")&&this.load())}catch(V){this.error=`Couldn't read it: ${V?.message??V}`}this.timer=window.setTimeout(()=>this.poll(H),this.chat?.status==="working"?2e3:8e3)}}updatedLog(){let H=this.renderRoot?.querySelector(".chat-log");H&&this.stickToEnd&&(H.scrollTop=H.scrollHeight)}firstUpdated(){this.updatedLog()}update(H){super.update(H),this.updatedLog()}async send(H,V=!1){let L=H.querySelector("textarea"),e=(L?.value??"").trim();if(!(!e&&!V)){this.busy=!0;try{let t=this.open?.id??this.mainId,i=await this.ws({type:"hisho/threads/send",...t?{thread_id:t}:{},text:e,approve:V});L&&(L.value=""),t?this.poll(t):(this.mainId=i.id,this.show(i.id)),this.error=""}catch(t){this.error=`Couldn't send it: ${t?.message??t}`}finally{this.busy=!1}}}async markDone(H,V){try{await this.ws({type:"hisho/threads/done",thread_id:H.id,done:V}),this.open={...H,done:V},this.load(),this.poll(H.id)}catch(L){this.error=`Couldn't change it: ${L?.message??L}`}}openThread(H){let V=this.threads.find(L=>L.id===H)??{id:H};this.open=V,this.search="",this.show(H)}back(){this.open=null,this.show(this.mainId)}plain(H){return String(H??"").replace(/\*\*|`/g,"")}state(H){let V=H.done?"\u2713 Done":_2[H.status??""]??H.status??"",L=H.needs_ok&&!H.done?H.needs_ok:H.last&&H.status!=="working"?H.last:"";return V+(L?`: ${this.plain(L)}`:"")}child(H){let V=this.events.filter(e=>e.type==="child"&&e.thread===H.thread),L=V[V.length-1];return V[0]===H?r`<div class="tcard" @click=${()=>this.openThread(H.thread)}>
        <span class="go">Open thread →</span>
        <div class="h">${H.project_title??H.project} · thread</div><div class="t">${H.title}</div>
        <div class="s ${L.done||L.status==="waiting"?"done":L.status}">${this.state(L)}</div></div>`:H.status==="working"||H.by!=="hisho-chat"||H.done?"":r`<div class="hisho"><span class="k">秘</span><div>${H.project_title??H.project}: ${this.state(H)}
      <a class="go" @click=${()=>this.openThread(H.thread)}>Open thread →</a></div></div>`}talk(){let H=[],V="",L=()=>{let e=V.replace(/^\s*NEEDS YOUR OK:.*$/m,"").trim();e&&H.push(r`<div class="hisho"><span class="k">秘</span><div class="text">${this.plain(e)}</div></div>`),V=""};for(let e of this.events)if(!(e.type==="you"&&e.hidden))if(e.type==="you")L(),H.push(r`<div class="you">${e.text}${e.queued?r`<div class="muted">sent while Hisho worked: it goes next</div>`:""}</div>`);else if(e.type==="text")V+=e.text??"";else if(e.type==="tool")L(),H.push(r`<div class="step">· ${e.name}</div>`);else if(e.type==="error")L(),H.push(r`<div class="err">${e.message}</div>`);else if(e.type==="child"){L();let t=this.child(e);t&&H.push(t)}else e.type==="done"&&L();return L(),H}side(){let H=this.search.toLowerCase(),V=o=>`${o.title} ${o.project_title??""} ${o.last??""}`.toLowerCase().includes(H),L=H?this.threads.filter(V).slice(0,12):[],e={"needs-ok":0,working:1,failed:2},t=this.threads.filter(o=>!o.done&&o.status!=="stopped").sort((o,n)=>(e[o.status??""]??3)-(e[n.status??""]??3)),i=this.threads.filter(o=>o.done).length;return r`<div class="side">
      <input class="search" type="search" .value=${this.search} placeholder=${`Search threads${i?`, ${i} done included`:""}\u2026`}
        @input=${o=>this.search=o.target.value}>
      ${H?r`<div class="sh">Found</div>${L.length?L.map(o=>r`<a class="found" @click=${()=>this.openThread(o.id)}>
        ${o.done?"\u2713 ":""}${o.title}<span class="muted">${o.project_title??o.project}</span></a>`):r`<div class="muted">No thread matches.</div>`}`:""}
      <div class="sh">Open threads · ${t.length}</div>
      ${t.length?t.map(o=>r`<a class="found" @click=${()=>this.openThread(o.id)}>
        <span class="dot ${o.status==="needs-ok"?"needs-ok":o.status==="working"?"working":""}"></span>${o.title}
        <span class="muted">${o.project_title??o.project} · ${_2[o.status??""]??o.status}</span></a>`):r`<div class="muted">None open.</div>`}</div>`}body(){let H=this.open,V=this.chat,L=V?.status==="working";return this.frame(r`
      <style>
        .wrap { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 18px; }
        @media (max-width: 700px) { .wrap { grid-template-columns: minmax(0, 1fr); } }
        .chat-log.thread { max-height: 72vh; }   /* a thread: a taller section of its own, as on Hisho's thread page */
        .chat-log { max-height: 60vh; overflow-y: auto; padding-right: 6px; display: flex; flex-direction: column; gap: 6px; }
        .you { align-self: flex-end; max-width: 80%; background: var(--hisho-soft); border-radius: var(--hisho-radius);
          padding: 7px 11px; white-space: pre-wrap; }
        .hisho { display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 4px; }
        .hisho .k { color: var(--hisho-crit); font-weight: 700; }
        .hisho .text { white-space: pre-wrap; }
        .step { font-family: var(--hisho-mono, monospace); font-size: 0.8em; color: var(--secondary-text-color); margin-left: 22px; }
        .err { color: var(--hisho-crit); margin-left: 22px; }
        .tcard { border: 1px solid var(--hisho-line); border-radius: var(--hisho-radius); padding: 8px 12px; margin-left: 22px; cursor: pointer; }
        .tcard .h { font-size: 0.72em; letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); }
        .tcard .s { font-family: var(--hisho-mono, monospace); font-size: 0.82em; color: var(--secondary-text-color); }
        .tcard .s.working { color: var(--hisho-ok); } .tcard .s.needs-ok { color: var(--hisho-decide); }
        .go { float: right; color: var(--hisho-crit); cursor: pointer; margin-left: 10px; }
        .ok { border: 1px solid var(--hisho-decide); border-radius: var(--hisho-radius); padding: 8px 12px; margin-left: 22px; }
        form { display: flex; gap: 8px; align-items: flex-end; margin-top: 10px; }
        textarea, .search { flex: 1; width: 100%; font: inherit; padding: 8px 10px; border-radius: var(--hisho-radius);
          border: 1px solid var(--hisho-line); background: var(--hisho-glass, transparent); color: var(--primary-text-color); box-sizing: border-box; }
        .side .sh { font-size: 0.72em; letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); margin: 12px 0 4px; }
        .side .found { display: block; cursor: pointer; padding: 3px 0; }
        .side .found .muted { display: block; font-size: 0.78em; }
        .dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--secondary-text-color); margin-right: 6px; }
        .dot.working { background: var(--hisho-ok); } .dot.needs-ok { background: var(--hisho-decide); }
      </style>
      <div class="head">${H?r`<span><a class="go" style="float:none;margin:0 10px 0 0" @click=${()=>this.back()}>← Hisho chat</a>
          ${H.project_title??H.project??""}: ${V?.title??H.title??""}</span>`:this.heading("Hisho chat")}
        ${H&&V&&V.status!=="working"?r`<button class="act" @click=${()=>this.markDone(V,!V.done)}>
          ${V.done?"Open it again":"\u2713 Mark done"}</button>`:""}</div>
      <div class="muted">${H?V?.done?"\u2713 Done":_2[V?.status??""]??"":"Talk to Hisho here. Work on a project opens a thread there, and it keeps you posted."}</div>
      ${this.error?r`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>`:""}
      <div class="wrap"><div>
        <div class="chat-log ${H?"thread":""}">${this.events.length?this.talk():r`<div class="empty">${this.chat||this.mainId?"Loading\u2026":"Ask anything, or tell Hisho what to do."}</div>`}
          ${L?r`<div class="step" style="color:var(--hisho-ok)">● working…</div>`:""}
          ${V?.status==="needs-ok"&&V.needs_ok?r`<div class="ok"><b>Needs your OK:</b> ${V.needs_ok}
            <button class="act" @click=${e=>this.send(e.target.closest(".wrap").querySelector("form"),!0)}>
            Approve</button></div>`:""}</div>
        <form @submit=${e=>{e.preventDefault(),this.send(e.target)}}>
          <textarea name="text" rows="2" ?disabled=${this.busy}
            placeholder=${L?"Hisho is working: what you send now goes next\u2026":H?"Tell Hisho what to do next\u2026":"Tell Hisho anything. Work on a project opens a thread there\u2026"}
            @keydown=${e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send(e.target.form))}}></textarea>
          <button class="act" type="submit" ?disabled=${this.busy}>Send</button></form>
      </div>${this.side()}</div>
    `)}};var e0=864e5,r0="#8a8f98";function t0(M,C,H){let V=/(?:^|\n)Company: (.+)/.exec(M.description??"")?.[1]?.trim()??"",L=/^\S+\s+([^:]+):\s+(.*)$/u.exec(M.summary),e=V||(L&&L[1]in C?L[1]:""),t=L&&L[1]===e?L[2]:M.summary,i=!!M.start.date,o=i?new Date(`${M.start.date}T12:00:00`):new Date(M.start.dateTime??""),n=i?M.start.date:o.toLocaleDateString("en-CA"),A=i?"all day":o.toLocaleTimeString(H,{hour:"numeric",minute:"2-digit"});return{day:n,time:A,title:t,company:e,color:C[e]??r0,due:/Hisho due date/.test(M.description??""),place:M.location??""}}var C2=class extends u{static{this.properties={...u.properties,events:{state:!0}}}static{this.styles=[B,k`
    .legend { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 2px 0 10px; font-size: 0.82em; color: var(--hisho-text-2); }
    .legend span { display: inline-flex; align-items: center; gap: 6px; }
    .sw { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
    .day { margin: 12px 0 4px; font-size: 0.78em; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
      color: var(--hisho-text-2); }
    .ev { display: grid; grid-template-columns: 4px 72px 1fr; gap: 10px; align-items: center; padding: 6px 0; cursor: pointer; }
    .bar { align-self: stretch; border-radius: 2px; }
    .t { font-size: 0.86em; color: var(--hisho-text-2); font-variant-numeric: tabular-nums; }
    .what { min-width: 0; }
    .what .n { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .what .s { font-size: 0.78em; color: var(--hisho-text-2); }
    .warn { color: var(--hisho-warn, #f0a020); font-size: 0.86em; margin: 4px 0; }
  `]}constructor(){super(),this.events=null}static getStubConfig(){return{type:"custom:hisho-calendar-card"}}calId(){return this.config.entity??c(Z(this.hass),"my_calendar")}updated(C){super.updated?.(C);let H=this.calId();if(!this.hass||!H||!this.hass.callApi)return;let V=this.hass.states[H],L=`${H}|${V?.last_changed}|${V?.state}|${JSON.stringify(V?.attributes?.companies??{})}`;if(L===this.seen)return;this.seen=L;let e=Number(this.config.days??14),t=new Date(new Date().setHours(0,0,0,0)),i=new Date(t.getTime()+e*e0);this.hass.callApi("GET",`calendars/${H}?start=${t.toISOString()}&end=${i.toISOString()}`).then(o=>this.events=o??[]).catch(()=>this.events=[])}body(){let C=this.calId(),H=C?this.hass.states[C]:s(this.hass,Z(this.hass),"my_calendar");if(!C||!H)return this.frame(r`${this.heading("My calendar")}<div class="empty">No calendar yet: Hisho's
        System/Config/Calendar.yaml lists your accounts.</div>`);let V=H.attributes.companies??{},L=H.attributes.problems??[],e=(this.events??[]).map(n=>t0(n,V,this.hass.locale?.language)),t=new Date().toLocaleDateString("en-CA"),i=n=>n<=t?"Today":new Date(`${n}T12:00:00`).toLocaleDateString(this.hass.locale?.language,{weekday:"long",month:"short",day:"numeric"}),o=[];for(let n of e){let A=n.day<t?t:n.day,a=o[o.length-1];a&&a[0]===A?a[1].push(n):o.push([A,[n]])}return this.frame(r`${this.heading("My calendar")}
      <div class="legend">${Object.entries(V).map(([n,A])=>r`<span><i class="sw" style="background:${A}"></i>${n}</span>`)}</div>
      ${L.map(n=>r`<div class="warn">⚠ Can't read ${n}</div>`)}
      ${this.events===null?r`<div class="empty">Loading…</div>`:o.length?o.map(([n,A])=>r`<div class="day">${i(n)}</div>
          ${A.map(a=>r`<div class="ev" @click=${()=>R(this,C)}>
            <span class="bar" style="background:${a.color}"></span><span class="t">${a.time}</span>
            <div class="what"><div class="n">${a.title}</div>
              <div class="s">${[a.company,a.due?"Hisho due date":"",a.place].filter(Boolean).join(" \xB7 ")}</div></div>
          </div>`)}`):r`<div class="empty">Nothing on your calendar in the next ${this.config.days??14} days.</div>`}`)}};var i0={web:"Dashboard in a browser","web-app":"Phone web app","app-android":"Hisho app, Android","app-ios":"Hisho app, iPhone/iPad","app-windows":"Hisho app, Windows","app-mac":"Hisho app, Mac","app-linux":"Hisho app, Linux",app:"Hisho app","home-assistant":"Home Assistant cards"},H2=class extends u{constructor(){super(...arguments);this.loadedAt=0}static{this.properties={...u.properties,report:{state:!0},days:{state:!0}}}static{this.styles=[B,k`
    .bar { height: 3px; background: var(--divider-color); border-radius: 2px; margin: 3px 0 8px; }
    .bar i { display: block; height: 3px; border-radius: 2px; background: var(--primary-color); }
    .sub { margin-top: 10px; font-weight: 500; }
  `]}static getStubConfig(){return{type:"custom:hisho-usage-card"}}getCardSize(){return 8}async load(H=!1){if(!(!this.hass||!E(this.hass).has("usage.report"))&&!(!H&&Date.now()-this.loadedAt<6e5)){this.loadedAt=Date.now();try{let V=await this.hass.callService("hisho","run_action",{action:"usage.report",target:"",args:{days:this.days??30}},void 0,!1,!0);this.report=V?.response??V}catch{this.report={verdict:"Hisho couldn't be asked just now."}}}}body(){if(this.load(),!E(this.hass).has("usage.report"))return this.frame(r`${this.heading("What gets used")}<div class="empty">This Hisho doesn't count usage yet: update Hisho.</div>`);let H=this.report,V=this.days??30,L=(a,d,l,S="")=>r`
      <div class="row spread"><span class="ellipsis">${a}</span><span class="muted">${d}${S?` \xB7 ${S}`:""}</span></div>
      <div class="bar"><i style="width:${l?Math.max(2,Math.round(100*d/l)):0}%"></i></div>`,e=a=>r`<button class="act ${a===V?"on":""}" @click=${()=>{this.days=a,this.load(!0)}}>${a} days</button>`;if(!H)return this.frame(r`${this.heading("What gets used")}<div class="empty">Asking Hisho…</div>`);let t=Object.entries(H.surfaces??{}),i=H.pages??[],o=H.controls??[],n=H.least_used??[],A=a=>[a.page,a.card].filter(Boolean).join(" \xB7 ");return this.frame(r`
      <div class="head">${this.heading("What gets used")}<span class="row">${[7,30,90].map(e)}</span></div>
      <div class="detail"><span class="chip ${H.ready?"ok":""}">${H.ready?"ready":"gathering"}</span> ${H.verdict}</div>
      ${t.length?r`<div class="sub">Where from</div>
        ${t.map(([a,d])=>L(i0[a]??a,d,Math.max(...t.map(([,l])=>l))))}`:""}
      ${i.length?r`<div class="sub">Pages opened</div>
        ${i.map(a=>L(a.page,a.n,Math.max(1,...i.map(d=>d.n)),`${a.presses} presses`))}`:""}
      ${o.length?r`<div class="sub">Most pressed</div>
        ${o.map(a=>L(r`${a.control} <span class="muted">${A(a)}</span>`,a.n,Math.max(1,...o.map(d=>d.n))))}`:""}
      ${n.length?r`<div class="sub">Hardly used</div>
        <ul class="list">${n.map(a=>r`<li>${a.control} <span class="muted">${A(a)} · ${a.n}×</span></li>`)}</ul>`:""}
    `)}};var o0=new Set(["unavailable","unknown"]),n3=/\b(led|leds|backlight|screen|ring|flashlight|indicator|status light)\b/i,a0=/light|lamp|lights/i,A3=/enable|input lock|flashlight|night mode|disable|moonlight/i,V2=/garage[-_ ]?door/i,A0=/webos|oled|shield|google mini|^\[/i;function W2(M,C){let H=M.entities[C]?.device_id;return H?M.devices[H]:void 0}function N2(M,C){return M.entities[C]?.area_id??W2(M,C)?.area_id??void 0}function I2(M,C){let H=C?M.areas?.[C]:void 0,V=H?.floor_id?M.floors?.[H.floor_id]:void 0;return V?{name:V.name,level:V.level??0}:{name:"",level:99}}function d3(M,C,H){let V=M.states[C],L=W2(M,C),e=String(V?.attributes.friendly_name??L?.name_by_user??L?.name??C.split(".")[1]);if(C.startsWith("media_player.")){if(/webos|oled|\btv\b/i.test(e)&&H)return`${H} TV`;if(/shield/i.test(e)&&H)return`${H} SHIELD`;if(/google mini|nest|speaker/i.test(e)&&H)return`${H} speaker`}return C.startsWith("camera.")&&/channel|fluent|clear|balanced/i.test(e)&&(e=String(L?.name_by_user??L?.name??e).replace(/^Manufacturer\s+/i,""),/^(reolink|rlc|cx\d)/i.test(e)&&H&&(e=`${H} camera`)),e=e.replace(/\s*\+$/,"").replace(/\s+Media Player$/i,"").replace(/[_-]/g," ").replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\s+/g," ").trim(),C.startsWith("cover.")&&(e=e.replace(/window covering/i,"shade"),H&&e.toLowerCase().startsWith(H.toLowerCase()+" ")&&e.slice(H.length).trim().split(" ").length>1&&(e=e.slice(H.length).trim())),(C.startsWith("light.")||C.startsWith("switch."))&&!/light|lamp/i.test(e)&&!V2.test(e)&&!n3.test(e)&&(e+=" light"),e[0]?e[0].toUpperCase()+e.slice(1):e}function n0(M,C,H,V){let L=M.states[C],e=N2(M,C),t=e?M.areas?.[e]?.name??"":"";return{entity_id:C,name:H[C]??d3(M,C,t),room:t,floor:I2(M,e).name,state:L.state,on:V(L),out:o0.has(L.state),s:L}}function p3(M,C={}){let H=new Set(C.hide??[]),V=new Set(C.show??[]),L=C.names??{},e=Object.keys(M.states).filter(p=>{if(H.has(p))return!1;if(V.has(p))return!0;let x=M.entities[p];return x?.hidden?!1:!x?.entity_category||p.startsWith("switch.")&&/\blight$/i.test(String(M.states[p].attributes.friendly_name??""))}),t=p=>e.filter(x=>x.startsWith(p+".")),i=(p,x)=>n0(M,p,L,x),o=p=>p.state==="on",n=p=>`${M.states[p].attributes.friendly_name??""} ${W2(M,p)?.name??""}`,a=[...t("light").filter(p=>V.has(p)||!n3.test(n(p))),...t("switch").filter(p=>V.has(p)||a0.test(n(p))&&!A3.test(String(M.states[p].attributes.friendly_name??p))&&!V2.test(n(p)))].map(p=>i(p,o)).filter(p=>V.has(p.entity_id)||!(p.out&&!p.room)),d=t("cover").map(p=>i(p,x=>x.state==="open"||x.state==="opening")),l=d.filter(p=>p.s.attributes.device_class==="garage"||V2.test(n(p.entity_id))),S=d.filter(p=>!l.includes(p)),w=[...l,...t("switch").filter(p=>V2.test(n(p))&&!A3.test(String(M.states[p].attributes.friendly_name??""))).map(p=>i(p,o))],y=p=>String(M.states[p].attributes.friendly_name??p).toLowerCase().replace(/[^a-z0-9]/g,""),m=new Map;for(let p of t("media_player")){let x=N2(M,p);x&&M.areas?.[x]&&m.set(y(p),x)}let N=t("media_player").filter(p=>!/^media_player\.plex_/.test(p)&&M.entities[p]?.platform!=="plex").map(p=>{let x=i(p,r2=>["on","playing","paused","buffering"].includes(r2.state)),j=x.room?void 0:m.get(y(p));return j&&(x.room=M.areas[j].name,x.floor=I2(M,j).name,x.name=L[p]??d3(M,p,x.room)),x}).filter(p=>V.has(p.entity_id)||!/^remote\b/i.test(p.name)&&!(!p.room&&A0.test(p.name))),v=new Map,O=p=>(p.out?0:2)+(p.room?1:0)+(p.on?1:0);for(let p of N){let x=p.name.toLowerCase().replace(/[^a-z0-9]/g,""),j=v.get(x);(!j||O(p)>O(j))&&v.set(x,p)}let g=[...v.values()].filter(p=>V.has(p.entity_id)||!p.out),I=t("camera").map(p=>i(p,x=>x.state==="recording"||x.state==="streaming")).filter(p=>V.has(p.entity_id)||!p.out&&!/screenshot/i.test(p.entity_id)),$=new Map;for(let p of[...a,...S,...g]){let x=I2(M,N2(M,p.entity_id)).level;$.set(p.floor,Math.min(x,$.get(p.floor)??99))}let Q=[...$.entries()].sort((p,x)=>p[1]-x[1]).map(([p])=>p),G=(p,x)=>Q.indexOf(p.floor)-Q.indexOf(x.floor)||(p.room||"~").localeCompare(x.room||"~")||p.name.localeCompare(x.name);return{lights:a.sort(G),shades:S.sort(G),climate:t("climate").map(p=>i(p,x=>x.state!=="off")),locks:t("lock").map(p=>i(p,x=>x.state==="locked")),garage:w,media:g.sort((p,x)=>Number(x.on)-Number(p.on)||G(p,x)),cameras:I,scenes:t("scene").map(p=>i(p,()=>!1)).sort((p,x)=>p.name.localeCompare(x.name)),floors:Q}}function s3(M){let C=[],H=M.climate.find(e=>typeof e.s.attributes.current_temperature=="number");H&&C.push(`${Math.round(H.s.attributes.current_temperature)}\xB0 inside`);let V=M.lights.filter(e=>e.on).length;C.push(V?`${V} light${V===1?"":"s"} on`:"all lights off");let L=M.locks[0];return L&&C.push(L.out?"front door not answering":L.state==="locked"?"front door locked":"front door unlocked"),C.join(" \xB7 ")}var d0=[["lights","Lights"],["shades","Shades"],["climate","Climate"],["doors","Doors"],["media","Media"],["cameras","Cameras"]],G2={off:"Off",heat:"Heat",cool:"Cool",heat_cool:"Auto",auto:"Auto",dry:"Dry",fan_only:"Fan"},L2=class extends u{constructor(){super();this.watched=new Set;this.tab="lights"}static{this.properties={...u.properties,tab:{state:!0}}}static{this.styles=[B,k`
    ha-card { padding: 0; }
    .hello h1 { margin: 0; font-family: var(--hisho-serif); font-weight: 500; font-size: clamp(1.9em, 4vw, 2.6em); line-height: 1.15; }
    .hello p { margin: 6px 0 0; color: var(--hisho-text-2); }
    .eyebrow { display: flex; justify-content: space-between; align-items: baseline; margin: 26px 0 10px;
      font-size: 0.72em; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--hisho-text-2); }
    .eyebrow button { letter-spacing: 0; text-transform: none; font-size: 1.3em; }
    .glance { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-top: 22px; }
    .g, .scene, .panel { background: #141210; border: 1px solid var(--hisho-line); border-radius: 12px; }
    .g { padding: 12px 16px; cursor: pointer; text-align: left; font: inherit; color: inherit; }
    .g .k { font-size: 0.7em; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--hisho-text-2); }
    .g .v { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--hisho-off); flex: none; }
    .dot.ok { background: var(--hisho-ok); } .dot.lit { background: #F2C46D; } .dot.play { background: var(--hisho-accent); }
    .dot.bad { background: var(--hisho-warn); }
    .scenes { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
    .scene { padding: 14px 18px; border-left: 3px solid var(--hisho-faint); cursor: pointer; text-align: left;
      font: inherit; color: inherit; }
    .scene:hover, .g:hover { border-color: #3A352F; }
    .scene b { display: block; font-family: var(--hisho-serif); font-weight: 600; font-size: 1.15em; }
    .scene.ran { border-left-color: var(--hisho-accent); }
    .cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
    .tabs { display: none; gap: 8px; overflow-x: auto; margin-top: 24px; padding-bottom: 2px; }
    .tabs button { flex: none; padding: 7px 14px; border-radius: 16px; border: 1px solid var(--hisho-line);
      background: #141210; color: var(--hisho-text-2); font: inherit; font-size: 0.86em; cursor: pointer; }
    .tabs button.on { border-color: var(--hisho-accent); background: #2A1418; color: var(--hisho-text); }
    @container (max-width: 860px) {
      .tabs { display: flex; }
      .cols { grid-template-columns: 1fr; }
      .cols > div > section:not(.shown) { display: none; }
      .cols > div > section .eyebrow .lbl { visibility: hidden; }
    }
    .floor { margin: 14px 0 2px; font-size: 0.66em; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--hisho-faint); }
    .row { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 0; border-bottom: 1px solid var(--hisho-line); }
    .row .n { flex: 1; min-width: 0; }
    .row .n b { display: block; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .row .n span, .sub { font-family: var(--hisho-mono); font-size: 0.74em; color: var(--hisho-text-2); }
    .row.out { opacity: 0.55; }
    .sw { width: 40px; height: 22px; border-radius: 11px; border: 1px solid var(--hisho-line); background: #1A1816;
      position: relative; cursor: pointer; flex: none; padding: 0; }
    .sw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
      background: var(--hisho-text-2); transition: left 0.15s; }
    .sw.on { background: #F2C46D; border-color: #F2C46D; } .sw.on::after { left: 20px; background: #0B0A09; }
    .sw:disabled { cursor: default; }
    .pill { padding: 5px 12px; border-radius: 13px; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text); font: inherit; font-size: 0.78em; cursor: pointer; flex: none; }
    .pill:hover { border-color: #3A352F; }
    .eyebrow .link, .link { background: none; border: none; padding: 0; color: var(--hisho-accent-text) !important; font: inherit; font-weight: 600; cursor: pointer; }
    .panel { padding: 20px; margin-bottom: 12px; }
    .thermo { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .dial { width: 168px; height: 168px; border-radius: 50%; border: 10px solid var(--hisho-line); display: flex;
      flex-direction: column; align-items: center; justify-content: center; cursor: pointer; }
    .dial.heat { border-color: color-mix(in srgb, #E0703A 55%, var(--hisho-line)); }
    .dial.cool { border-color: color-mix(in srgb, #4A90D9 55%, var(--hisho-line)); }
    .dial b { font-family: var(--hisho-serif); font-weight: 500; font-size: 3.4em; line-height: 1; }
    .round { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text); font-size: 1.3em; cursor: pointer; }
    .modes { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; margin-top: 18px; }
    .modes button { padding: 10px 0; border-radius: 8px; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text-2); font: inherit; font-size: 0.86em; cursor: pointer; }
    .modes button.on { border-color: var(--hisho-accent); background: #2A1418; color: var(--hisho-text); }
    .door { display: flex; align-items: center; gap: 12px; }
    .door .n { flex: 1; } .door .n b { display: block; font-family: var(--hisho-serif); font-weight: 600; font-size: 1.1em; }
    .door .big { padding: 9px 18px; border-radius: 8px; font-size: 0.9em; }
    .cams { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
    .cam { position: relative; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: #1F1C19;
      border: 1px solid var(--hisho-line); cursor: pointer; padding: 0; }
    .cam img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .cam span { position: absolute; left: 8px; bottom: 6px; font-size: 0.74em; font-weight: 600; color: #fff;
      text-shadow: 0 1px 3px #000; }
    .hint { margin-top: 8px; font-size: 0.8em; color: var(--hisho-text-2); }
    .empty { color: var(--hisho-text-2); padding: 8px 0; }
  `]}static getStubConfig(){return{type:"custom:hisho-home-card"}}getGridOptions(){return{columns:"full",min_columns:6}}getCardSize(){return 12}shouldUpdate(H){if(!H.has("hass")||H.size>1)return!0;let V=H.get("hass");if(!V||V.entities!==this.hass.entities||V.devices!==this.hass.devices||V.areas!==this.hass.areas)return!0;for(let L of this.watched)if(V.states[L]!==this.hass.states[L])return!0;return Object.keys(this.hass.states).length!==Object.keys(V.states).length}render(){return!this.hass||!this.config?r``:(this.hass.user?.is_admin&&Z(this.hass)&&k1(this.hass),this.body())}call(H,V,L,e={}){return this.hass.callService(H,V,e,{entity_id:L})}async ask(H,V){await K(this,H)&&await V()}body(){let H=p3(this.hass,{hide:this.config.hide,show:this.config.show,names:this.config.names});this.watched=new Set([H.lights,H.shades,H.climate,H.locks,H.garage,H.media,H.cameras,H.scenes].flat().map(i=>i.entity_id));let{date:V}=i1(this.hass),L=this.tab,e=(i,o)=>o===h?h:r`<section class=${L===i?"shown":""}>${o}</section>`,t=d0.filter(([i])=>this.has(H,i));return this.frame(r`
      ${this.config.greeting===!1?h:r`<div class="hello">
        <h1>${B1(this.hass).replace(/\.$/,"")}</h1>
        <p>${V} · ${s3(H)}</p>
      </div>`}
      ${this.glance(H)}
      ${H.scenes.length?r`<div class="eyebrow">Scenes</div>
        <div class="scenes">${H.scenes.map(i=>r`<button class="scene" @click=${()=>this.call("scene","turn_on",i.entity_id)}>
          <b>${i.name.replace(/!$/,"")}</b></button>`)}</div>`:h}
      <div class="tabs" role="tablist">${t.map(([i,o])=>r`<button role="tab" class=${L===i?"on":""}
        aria-selected=${L===i} @click=${()=>this.tab=i}>${o}</button>`)}</div>
      <div class="cols">
        <div>${e("lights",this.lights(H))}${e("shades",this.shades(H))}</div>
        <div>${e("climate",this.climate(H))}${e("doors",this.doors(H))}</div>
        <div>${e("media",this.media(H))}${e("cameras",this.cameras(H))}</div>
      </div>
    `)}has(H,V){return V==="doors"?!!(H.locks.length||H.garage.length):!!H[V]?.length}glance(H){let V=[],L=(a,d,l,S)=>V.push(r`<button class="g"
      @click=${()=>S&&R(this,S)}><div class="k">${a}</div><div class="v"><i class="dot ${l}"></i>${d}</div></button>`),e=H.locks[0];e&&L("Front door",e.out?"Not answering":e.state==="locked"?"Locked":C1(e.state),e.out?"bad":e.state==="locked"?"ok":"bad",e.entity_id);let t=H.garage.find(a=>a.entity_id.startsWith("cover."));t&&L("Garage door",C1(t.state),t.state==="closed"?"ok":"bad",t.entity_id);let i=H.climate[0];i&&L("Thermostat",`${U2(i.s.attributes.current_temperature)} \xB7 ${G2[i.state]??C1(i.state)}`,i.on?"lit":"",i.entity_id);let o=H.lights.filter(a=>a.on).length;H.lights.length&&L("Lights",o?`${o} on`:"All off",o?"lit":"");let n=H.shades.filter(a=>a.on).length;H.shades.length&&L("Shades",n?`${n} open`:"All closed","");let A=H.media.find(a=>a.state==="playing")??H.media.find(a=>a.on);return H.media.length&&L("Playing",A?A.name:"Nothing",A?"play":"",A?.entity_id),V.length?r`<div class="glance">${V}</div>`:h}lights(H){if(!H.lights.length)return h;let V=H.lights.filter(e=>e.on).map(e=>e.entity_id),L;return r`<div class="eyebrow"><span class="lbl">Lights</span>
        ${V.length?r`<button class="link" @click=${()=>this.call("homeassistant","turn_off",V)}>All off</button>`:h}</div>
      ${H.lights.map(e=>{let t=H.floors.length>1&&e.floor!==L?r`<div class="floor">${e.floor||"Other"}</div>`:h;return L=e.floor,r`${t}<div class="row ${e.out?"out":""}">
          <div class="n" @click=${()=>R(this,e.entity_id)}><b>${e.name}</b>
            <span>${[e.room,e.out?"not answering":e.on?"On":"Off"].filter(Boolean).join(" \xB7 ")}</span></div>
          <button class="sw ${e.on?"on":""}" ?disabled=${e.out} aria-label="${e.name} ${e.on?"off":"on"}"
            @click=${()=>this.call(e.entity_id.split(".")[0],"toggle",e.entity_id)}></button></div>`})}`}shades(H){if(!H.shades.length)return h;let V=H.shades.map(L=>L.entity_id);return r`<div class="eyebrow"><span class="lbl">Shades</span><span>
        <button class="link" @click=${()=>this.call("cover","open_cover",V)}>Open all</button> ·
        <button class="link" @click=${()=>this.call("cover","close_cover",V)}>Close all</button></span></div>
      ${H.shades.map(L=>r`<div class="row ${L.out?"out":""}">
        <div class="n" @click=${()=>R(this,L.entity_id)}><b>${L.name}</b>
          <span>${[L.room,L.out?"not answering":p0(L)].filter(Boolean).join(" \xB7 ")}</span></div>
        <button class="pill" @click=${()=>this.call("cover","open_cover",L.entity_id)}>Open</button>
        <button class="pill" @click=${()=>this.call("cover","stop_cover",L.entity_id)}>Stop</button>
        <button class="pill" @click=${()=>this.call("cover","close_cover",L.entity_id)}>Close</button></div>`)}`}climate(H){return H.climate.length?r`<div class="eyebrow"><span class="lbl">Climate</span></div>${H.climate.map(V=>{let L=V.s.attributes,e=L.temperature??void 0,t=L.target_temp_step??1,i=n=>this.call("climate","set_temperature",V.entity_id,{temperature:Math.min(L.max_temp??99,Math.max(L.min_temp??40,n))}),o=L.hvac_modes??[];return r`<div class="panel">
        ${H.climate.length>1?r`<div class="sub">${V.name}</div>`:h}
        <div class="thermo">
          <button class="round" ?disabled=${e===void 0} aria-label="Cooler" @click=${()=>e!==void 0&&i(e-t)}>−</button>
          <div class="dial ${L.hvac_action==="heating"?"heat":L.hvac_action==="cooling"?"cool":""}"
            @click=${()=>R(this,V.entity_id)}>
            <b>${U2(L.current_temperature)}</b>
            <span class="sub">${e!==void 0?`set to ${U2(e)} \xB7 `:""}${(G2[V.state]??V.state).toLowerCase()}</span>
            ${typeof L.current_humidity=="number"?r`<span class="sub">${Math.round(L.current_humidity)}% humidity</span>`:h}
          </div>
          <button class="round" ?disabled=${e===void 0} aria-label="Warmer" @click=${()=>e!==void 0&&i(e+t)}>+</button>
        </div>
        ${o.length?r`<div class="modes">${o.map(n=>r`<button class=${V.state===n?"on":""}
          @click=${()=>this.call("climate","set_hvac_mode",V.entity_id,{hvac_mode:n})}>${G2[n]??C1(n)}</button>`)}</div>`:h}
      </div>`})}`:h}doors(H){if(!H.locks.length&&!H.garage.length)return h;let V=(L,e,t,i)=>r`<div class="panel door">
      <i class="dot ${e}"></i><div class="n" @click=${()=>R(this,L.entity_id)}><b>${L.name}</b>
      <span class="sub">${t}</span></div>${i}</div>`;return r`<div class="eyebrow"><span class="lbl">Doors</span></div>
      ${H.locks.map(L=>{let e=L.state==="locked";return V(L,L.out?"bad":e?"ok":"bad",L.out?"Not answering":C1(L.state),L.out?h:e?r`<button class="pill big" @click=${()=>this.ask(`Unlock ${L.name}?`,()=>this.call("lock","unlock",L.entity_id))}>Unlock</button>`:r`<button class="pill big" @click=${()=>this.call("lock","lock",L.entity_id)}>Lock</button>`)})}
      ${H.garage.map(L=>L.entity_id.startsWith("cover.")?V(L,L.state==="closed"?"ok":"bad",C1(L.state),L.state==="closed"?r`<button class="pill big" @click=${()=>this.ask(`Open ${L.name}?`,()=>this.call("cover","open_cover",L.entity_id))}>Open</button>`:r`<button class="pill big" @click=${()=>this.call("cover","close_cover",L.entity_id)}>Close</button>`):V(L,L.out?"bad":"",L.out?"Not answering":"Opens or closes it, like the wall button",r`<button class="pill big" ?disabled=${L.out} @click=${()=>this.ask(`Press the ${L.name} button? The door opens or closes.`,()=>this.call("switch","turn_on",L.entity_id))}>Press</button>`))}`}media(H){return H.media.length?r`<div class="eyebrow"><span class="lbl">Media</span></div>${H.media.map(V=>{let L=V.s.attributes,e=L.media_title?`${L.media_title}${L.media_artist?" \xB7 "+L.media_artist:""}`:"",t=typeof L.volume_level=="number"?`vol ${Math.round(L.volume_level*100)}`:"",i=V.state==="playing"||V.state==="paused";return r`<div class="row ${V.out?"out":""}">
        <i class="dot ${V.state==="playing"?"play":V.on?"lit":""}"></i>
        <div class="n" @click=${()=>R(this,V.entity_id)}><b>${V.name}</b>
          <span>${[V.room,e||C1(V.state),t].filter(Boolean).join(" \xB7 ")}</span></div>
        ${i?r`<button class="pill" @click=${()=>this.call("media_player","media_play_pause",V.entity_id)}>
          ${V.state==="playing"?"Pause":"Play"}</button>`:h}
        <button class="pill" @click=${()=>this.call("media_player","toggle",V.entity_id)}>Power</button>
        <button class="pill" @click=${()=>R(this,V.entity_id)}>Vol</button></div>`})}`:h}cameras(H){return H.cameras.length?r`<div class="eyebrow"><span class="lbl">Cameras</span></div>
      <div class="cams">${H.cameras.map(V=>r`<button class="cam" @click=${()=>R(this,V.entity_id)}>
        ${V.s.attributes.entity_picture?r`<img loading="lazy" alt="" src=${V.s.attributes.entity_picture}>`:h}
        <span>${V.name}</span></button>`)}</div>
      <div class="hint">Tap a camera for live view</div>`:h}};function C1(M){return M&&M[0].toUpperCase()+M.slice(1).replace(/_/g," ")}function U2(M){return typeof M=="number"?`${Math.round(M)}\xB0`:"\u2013"}function p0(M){let C=M.s.attributes.current_position;return typeof C=="number"&&C>0&&C<100?`${C}% open`:C1(M.state)}var m3="Hisho";function z(M){return{...M,card_mod:{style:A5}}}var _={grid_options:{columns:"full"}};function Y(M,C){return{...M,type:"sections",max_columns:4,dense_section_placement:!0,sections:C.filter(H=>(Array.isArray(H)?H:H.cards).length).map(H=>Array.isArray(H)?{type:"grid",cards:H}:H)}}function M2(M,C,H,V){let L={action:"perform-action",perform_action:"button.press",target:{entity_id:M},...V?{confirmation:{text:V}}:{}};return z({type:"tile",entity:M,name:C,icon:H,tap_action:L,icon_tap_action:L})}function s0(M,C){let H=n=>c(C,n),V=n=>{let A=H(n);return A&&M.states[A]?A:void 0},L=[{type:"heading",heading:C.name.replace(/^Hashira Kocho /,"")+"'s PC"}];for(let[n,A]of[["parental_time_left","Time left today"],["parental_played_today","Played today"],["parental_signed_in","Signed in"]]){let a=V(n);a&&L.push(z({type:"tile",entity:a,name:A}))}let e=V("parental_lock"),t=V("parental_more"),i=V("parental_stop"),o=V("parental_off");return e&&L.push(M2(e,"Lock screen","mdi:lock")),t&&L.push(M2(t,"30 more minutes","mdi:timer-plus")),i&&L.push(M2(i,"Time's up for today","mdi:timer-off",`End ${C.name.replace(/^Hashira Kocho /,"")}'s play for today?`)),o&&L.push(M2(o,"Shut down","mdi:power",`Shut down ${C.name}?`)),{type:"grid",cards:L}}function m0(M){let C=c(M,"game_cache_used"),H=c(M,"game_cache_share_24h");if(!C&&!H)return;let V=`{% set d = state_attr('${C??H}', 'last_download') %}{% if d %}Newest download: **{{ d.pc }}**, {{ d.gb_from_cache }} GB from the cache and {{ d.gb_from_internet }} GB from the internet ({{ d.percent_from_cache if d.percent_from_cache is not none else '\u2013' }}% from the cache).{% else %}No game has gone through the cache yet: the first PC to download a game fills it, every PC after that gets it from here.{% endif %}`;return{type:"grid",cards:[{type:"heading",heading:"Game cache"},...C?[z({type:"tile",entity:C,name:"Used"})]:[],...H?[z({type:"tile",entity:H,name:"From the cache, last 24 h"})]:[],z({type:"markdown",content:V})]}}function l0(M,C){let H=M?`states('${M}')|int(0)`:"0",V=C?`states('${C}')|int(0)`:"0";return{type:"markdown",text_only:!0,content:"{% set h = now().hour %}{% set n = "+H+" %}{% set a = "+V+` %}{% set w = ['Nothing', 'One thing', 'Two things', 'Three things', 'Four things', 'Five things', 'Six things', 'Seven things', 'Eight things', 'Nine things'] %}<p class="when">{{ now().strftime('%A %-d %B \xB7 %-I:%M %p') }}</p>

# Good {{ 'morning' if 5 <= h < 12 else 'afternoon' if 12 <= h < 18 else 'evening' if 18 <= h < 22 else 'night' }}{{ ', ' ~ user.split(' ')[0] if user else '' }}.

<p class="sum">{% if n == 0 %}Nothing needs you. Everything is handled.{% else %}{{ w[n] if n < 10 else n ~ ' things' }} need{{ 's' if n == 1 else '' }} you{{ ', one is an approval' if a == 1 else (', ' ~ a ~ ' are approvals') if a > 1 else '' }}. Everything else is handled.{% endif %}</p>`,card_mod:{style:{".":"ha-card { background: none; border: none !important; padding: 0; }","ha-markdown$":".when { margin: 0 0 6px; color: #8C857B; font-family: 'Inter Tight', system-ui, sans-serif; } h1 { margin: 0 0 6px; font-family: 'Shippori Mincho', Georgia, serif; font-weight: 600; font-size: clamp(2em, 4.4vw, 3.1em); line-height: 1.1; color: #ECE6DC; letter-spacing: 0; } .sum { margin: 0; font-family: 'Shippori Mincho', Georgia, serif; font-size: clamp(1.15em, 2vw, 1.4em); color: #8C857B; }"}}}}function v0(M){let C=(H,V)=>{let L=c(M,H);return L?[{type:"entity",entity:L,name:V,show_name:!0,show_state:!0,show_icon:!1,state_content:"state"}]:[]};return[...C("machines_online","machines up"),...C("needs_you_count","need you"),...C("approvals_waiting","approvals"),...C("jobs_active","jobs"),...C("sync_conflicts","sync conflicts")]}var x0="**No devices from Hisho right now.** Hisho's add-ons (Proxmox, TrueNAS, UniFi...) report the servers, VMs, storage and network gear shown here. If Hisho's own dashboard lists them, reload the Hisho integration (Settings \u203A Devices & services \u203A Hisho \u203A \u22EE \u203A Reload).",l3=["Server","Vm","Storage","Device","Network"],c0={Server:"Servers",Vm:"Virtual machines",Storage:"Storage",Device:"Devices",Network:"Network"};function u0(M,C={}){let H=Z(M);if(!H)return{title:"Hisho",views:[{title:"Hisho",path:"hisho",icon:"mdi:server-network",cards:[{type:"markdown",content:"The **Hisho** integration is not set up yet: Settings \u203A Devices & services \u203A Add integration \u203A Hisho."}]}]};let V=D(M,"machine"),L=D(M,"box"),e=D(M,"addon"),t=c(H,"today"),i=c(H,"due_dates"),o=c(H,"my_calendar"),n=["phone","phone_alerts","clear_phone","hide_acked"].map(m=>c(H,m)).filter(m=>!!m),A=new Map;for(let m of L){let N=l3.includes(m.model)?m.model:"Device";A.set(N,[...A.get(N)??[],m.name])}let a=V.filter(m=>c(m,"parental_time_left")),d=m0(H),l=a5(C.background),S=e.find(m=>/invoic/i.test(m.name)||/invoic/i.test(String(M.states[c(m,"addon_status")??""]?.attributes.addon??""))),w=[{title:"Home",path:"home",icon:"mdi:home",type:"sections",max_columns:4,sections:[{type:"grid",column_span:4,cards:[{type:"custom:hisho-home-card",...C.home??{},..._}]}]},{title:"Overview",path:"overview",icon:"mdi:view-dashboard",type:"sections",max_columns:3,header:{layout:"start",badges_position:"bottom",badges_wrap:"wrap",card:l0(c(H,"needs_you_count"),c(H,"approvals_waiting"))},badges:v0(H),sections:[{type:"grid",column_span:2,cards:[{type:"custom:hisho-needs-you-card",title:"Needs you",limit:5,..._},...t?[z({type:"todo-list",entity:t,title:"Today",hide_completed:!0,..._})]:[],{type:"custom:hisho-ask-card",..._}]},{type:"grid",cards:[{type:"custom:hisho-fleet-card",..._},{type:"custom:hisho-load-card",..._},...S?[{type:"custom:hisho-addon-card",addon:S.name,..._}]:[]]}]},Y({title:"Machines",path:"machines",icon:"mdi:server"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-pulse-card",..._}]},...["souko_check","backup_last_good","approvals_waiting","logins_not_in_vault","trust_window"].some(m=>c(H,m))?[{type:"grid",column_span:4,cards:[{type:"custom:hisho-setup-card",..._}]}]:[],...V.map(m=>[{type:"custom:hisho-machine-card",machine:m.name}])]),Y({title:"Devices",path:"devices",icon:"mdi:devices"},A.size?l3.filter(m=>A.has(m)).map(m=>({type:"grid",column_span:Math.min(4,A.get(m).length),cards:[{type:"heading",heading:c0[m]},...A.get(m).map(N=>({type:"custom:hisho-device-card",device:N}))]})):[{type:"grid",column_span:2,cards:[z({type:"markdown",..._,content:x0})]}]),Y({title:"Add-ons",path:"addons",icon:"mdi:puzzle"},[...c(H,"addon_updates")?[{type:"grid",column_span:2,cards:[{type:"custom:hisho-store-card",..._}]}]:[],...e.map(m=>[{type:"custom:hisho-device-card",device:m.name}])]),...t||i||o?[Y({title:"Today",path:"today",icon:"mdi:calendar-today"},[t?[z({type:"todo-list",entity:t,title:"Today"})]:[],o?{type:"grid",column_span:3,cards:[{type:"custom:hisho-calendar-card",..._}]}:i?{type:"grid",column_span:3,cards:[z({type:"calendar",entities:[i],initial_view:"dayGridMonth",title:"Due dates",..._})]}:[]])]:[],...a.length||d?[Y({title:"Kids' PCs",path:"kids",icon:"mdi:human-child"},[...a.map(m=>s0(M,m)),...d?[d]:[]])]:[],Y({title:"Projects",path:"projects",icon:"mdi:folder-multiple"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-chat-card",..._}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-projects-card",..._}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-jobs-card",title:"All jobs",limit:50,..._}]}]),Y({title:"Conversations",path:"conversations",icon:"mdi:message-text-clock"},[{type:"grid",column_span:3,cards:[{type:"custom:hisho-conversations-card",..._}]}]),Y({title:"Phone",path:"phone",icon:"mdi:cellphone-message"},[[z({type:"entities",title:"Hisho phone app",entities:n}),z({type:"markdown",content:"Send a message to the Hisho phone app from an automation or script with `notify.send_message` on the **Hisho Phone app** entity."})]]),Y({title:"Usage",path:"usage",icon:"mdi:chart-bar"},[{type:"grid",column_span:2,cards:[{type:"custom:hisho-usage-card",..._}]}])],y=M.themes?.themes?.[m3]?m3:void 0;return{title:"Hisho",views:w.map(m=>({...m,background:l,...y?{theme:y}:{}}))}}var e2=class extends HTMLElement{static async generate(C,H){return u0(H,C)}};var Z0="0.19.0";C3();var v3=[["hisho-home-card",L2,"Hisho home","The house's controls on one page: at a glance, scenes, lights, shades, climate, doors, media and cameras (tabs on a phone). For everyone, not only admins."],["hisho-control-center-card",I1,"Hisho control center","Hisho's Overview in one wide card: your day, decisions, what Hisho is doing and did, Ask Hisho. Best in a panel view."],["hisho-pulse-card",K1,"Hisho pulse","Machines online, needs you, jobs, sync conflicts, with their last 24 hours."],["hisho-load-card",q1,"Hisho load","How loaded the running machines are: memory or GPU, as thin lines."],["hisho-setup-card",Y1,"Hisho setup","Check my Souko, last good backup, approvals waiting, logins not in the vault, the trust window (End now)."],["hisho-ask-card",D1,"Ask Hisho","Ask Hisho anything, right on the dashboard (the same Hisho as Assist)."],["hisho-fleet-card",$1,"Hisho fleet","Every machine as a rack list (or `look: lights`): its light and what it does; tap for wake / park, maintenance."],["hisho-machine-card",W1,"Hisho machine","One machine in full: readings, services, its add-on buttons."],["hisho-needs-you-card",G1,"Hisho needs you","Hisho's needs-you list: acknowledge, snooze, investigate."],["hisho-device-card",U1,"Hisho device","A box an add-on knows (TrueNAS, a Proxmox host...) or an add-on."],["hisho-addon-card",E1,"Hisho add-on card","An add-on's own overview card (Gov bids, Invoicing's Money): its rows, each linking to its page."],["hisho-jobs-card",z1,"Hisho jobs","Hisho's jobs: cancel, retry, clear."],["hisho-projects-card",Q1,"Hisho projects","Active projects, what waits on you, open or archive."],["hisho-store-card",j1,"Hisho add-on store","Install, update, roll back or remove add-ons; repositories."],["hisho-calendar-card",C2,"Hisho calendar","Your calendar: every company's events and Hisho's due dates in one agenda, each in its company's colour."],["hisho-chat-card",X1,"Hisho chat","The Hisho chat (as on Hisho's Projects page): ask anything; project work goes to a thread, shown as a card you can open, answer, approve and mark done. Admins only."],["hisho-conversations-card",J1,"Hisho conversations","What people asked Hisho through Home Assistant (30 days): who, where, when; open or delete one. Admins only."],["hisho-usage-card",H2,"Hisho what gets used","Which pages and buttons get used most and least, on Hisho's dashboard, the Hisho app and these cards, and when there is enough to clean up."]];for(let[M,C]of v3)customElements.get(M)||customElements.define(M,C);customElements.get("ll-strategy-dashboard-hisho")||customElements.define("ll-strategy-dashboard-hisho",e2);var H1=window;H1.customCards=H1.customCards||[];for(let[M,,C,H]of v3)H1.customCards.some(V=>V.type===M)||H1.customCards.push({type:M,name:C,description:H,preview:!1,documentationURL:"https://github.com/YepizTechJonathan/hisho-ha-cards"});H1.customStrategies=H1.customStrategies||[];H1.customStrategies.some(M=>M.type==="hisho")||H1.customStrategies.push({type:"hisho",strategyType:"dashboard",name:"Hisho",description:"A full Hisho dashboard: the house's controls first, then fleet, needs you, machines, devices, add-ons, projects, conversations."});console.info(`%c HISHO-HA-CARDS %c ${Z0} `,"background:#151515;color:#eee","background:#444;color:#fff");export{Z0 as VERSION};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
