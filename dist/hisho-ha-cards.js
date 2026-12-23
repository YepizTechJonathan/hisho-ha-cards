var P1=globalThis,T1=P1.ShadowRoot&&(P1.ShadyCSS===void 0||P1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,l2=Symbol(),L5=new WeakMap,v1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==l2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(T1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=L5.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&L5.set(C,H))}return H}toString(){return this.cssText}},F1=e=>new v1(typeof e=="string"?e:e+"",void 0,l2),k=(e,...H)=>{let C=e.length===1?e[0]:H.reduce((V,L,M)=>V+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+e[M+1],e[0]);return new v1(C,e,l2)},e5=(e,H)=>{if(T1)e.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=P1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,e.appendChild(V)}},v2=T1?e=>e:e=>e instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return F1(C)})(e):e;var{is:k3,defineProperty:w3,getOwnPropertyDescriptor:B3,getOwnPropertyNames:$3,getOwnPropertySymbols:P3,getPrototypeOf:T3}=Object,R1=globalThis,M5=R1.trustedTypes,F3=M5?M5.emptyScript:"",R3=R1.reactiveElementPolyfillSupport,x1=(e,H)=>e,x2={toAttribute(e,H){switch(H){case Boolean:e=e?F3:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,H){let C=e;switch(H){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},t5=(e,H)=>!k3(e,H),r5={attribute:!0,type:String,converter:x2,reflect:!1,useDefault:!1,hasChanged:t5};Symbol.metadata??=Symbol("metadata"),R1.litPropertyMetadata??=new WeakMap;var q=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=r5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&w3(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:M}=B3(this.prototype,H)??{get(){return this[C]},set(t){this[C]=t}};return{get:L,set(t){let i=L?.call(this);M?.call(this,t),this.requestUpdate(H,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??r5}static _$Ei(){if(this.hasOwnProperty(x1("elementProperties")))return;let H=T3(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(x1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(x1("properties"))){let C=this.properties,V=[...$3(C),...P3(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(v2(L))}else H!==void 0&&C.push(v2(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return e5(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let M=(V.converter?.toAttribute!==void 0?V.converter:x2).toAttribute(C,V.type);this._$Em=H,M==null?this.removeAttribute(L):this.setAttribute(L,M),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let M=V.getPropertyOptions(L),t=typeof M.converter=="function"?{fromAttribute:M.converter}:M.converter?.fromAttribute!==void 0?M.converter:x2;this._$Em=L;let i=t.fromAttribute(C,M.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(H,C,V,L=!1,M){if(H!==void 0){let t=this.constructor;if(L===!1&&(M=this[H]),V??=t.getPropertyOptions(H),!((V.hasChanged??t5)(M,C)||V.useDefault&&V.reflect&&M===this._$Ej?.get(H)&&!this.hasAttribute(t._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:M},t){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,t??C??this[H]),M!==!0||t!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,M]of this._$Ep)this[L]=M;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,M]of V){let{wrapped:t}=M,i=this[L];t!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,M,i)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};q.elementStyles=[],q.shadowRootOptions={mode:"open"},q[x1("elementProperties")]=new Map,q[x1("finalized")]=new Map,R3?.({ReactiveElement:q}),(R1.reactiveElementVersions??=[]).push("2.1.2");var f2=globalThis,i5=e=>e,D1=f2.trustedTypes,o5=D1?D1.createPolicy("lit-html",{createHTML:e=>e}):void 0,s5="$lit$",J=`lit$${Math.random().toFixed(9).slice(2)}$`,m5="?"+J,D3=`<${m5}>`,M1=document,u1=()=>M1.createComment(""),Z1=e=>e===null||typeof e!="object"&&typeof e!="function",O2=Array.isArray,_3=e=>O2(e)||typeof e?.[Symbol.iterator]=="function",c2=`[ 	
\f\r]`,c1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,a5=/-->/g,A5=/>/g,L1=RegExp(`>|${c2}(?:([^\\s"'>=/]+)(${c2}*=${c2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),n5=/'/g,d5=/"/g,l5=/^(?:script|style|textarea|title)$/i,b2=e=>(H,...C)=>({_$litType$:e,strings:H,values:C}),r=b2(1),g1=b2(2),W0=b2(3),r1=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),p5=new WeakMap,e1=M1.createTreeWalker(M1,129);function v5(e,H){if(!O2(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return o5!==void 0?o5.createHTML(H):H}var E3=(e,H)=>{let C=e.length-1,V=[],L,M=H===2?"<svg>":H===3?"<math>":"",t=c1;for(let i=0;i<C;i++){let o=e[i],d,n,a=-1,p=0;for(;p<o.length&&(t.lastIndex=p,n=t.exec(o),n!==null);)p=t.lastIndex,t===c1?n[1]==="!--"?t=a5:n[1]!==void 0?t=A5:n[2]!==void 0?(l5.test(n[2])&&(L=RegExp("</"+n[2],"g")),t=L1):n[3]!==void 0&&(t=L1):t===L1?n[0]===">"?(t=L??c1,a=-1):n[1]===void 0?a=-2:(a=t.lastIndex-n[2].length,d=n[1],t=n[3]===void 0?L1:n[3]==='"'?d5:n5):t===d5||t===n5?t=L1:t===a5||t===A5?t=c1:(t=L1,L=void 0);let x=t===L1&&e[i+1].startsWith("/>")?" ":"";M+=t===c1?o+D3:a>=0?(V.push(d),o.slice(0,a)+s5+o.slice(a)+J+x):o+J+(a===-2?i:x)}return[v5(e,M+(e[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},h1=class e{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let M=0,t=0,i=H.length-1,o=this.parts,[d,n]=E3(H,C);if(this.el=e.createElement(d,V),e1.currentNode=this.el.content,C===2||C===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(L=e1.nextNode())!==null&&o.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let a of L.getAttributeNames())if(a.endsWith(s5)){let p=n[t++],x=L.getAttribute(a).split(J),S=/([.?@])?(.*)/.exec(p);o.push({type:1,index:M,name:S[2],strings:x,ctor:S[1]==="."?Z2:S[1]==="?"?h2:S[1]==="@"?S2:d1}),L.removeAttribute(a)}else a.startsWith(J)&&(o.push({type:6,index:M}),L.removeAttribute(a));if(l5.test(L.tagName)){let a=L.textContent.split(J),p=a.length-1;if(p>0){L.textContent=D1?D1.emptyScript:"";for(let x=0;x<p;x++)L.append(a[x],u1()),e1.nextNode(),o.push({type:2,index:++M});L.append(a[p],u1())}}}else if(L.nodeType===8)if(L.data===m5)o.push({type:2,index:M});else{let a=-1;for(;(a=L.data.indexOf(J,a+1))!==-1;)o.push({type:7,index:M}),a+=J.length-1}M++}}static createElement(H,C){let V=M1.createElement("template");return V.innerHTML=H,V}};function n1(e,H,C=e,V){if(H===r1)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,M=Z1(H)?void 0:H._$litDirective$;return L?.constructor!==M&&(L?._$AO?.(!1),M===void 0?L=void 0:(L=new M(e),L._$AT(e,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=n1(e,L._$AS(e,H.values),L,V)),H}var u2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??M1).importNode(C,!0);e1.currentNode=L;let M=e1.nextNode(),t=0,i=0,o=V[0];for(;o!==void 0;){if(t===o.index){let d;o.type===2?d=new S1(M,M.nextSibling,this,H):o.type===1?d=new o.ctor(M,o.name,o.strings,this,H):o.type===6&&(d=new g2(M,this,H)),this._$AV.push(d),o=V[++i]}t!==o?.index&&(M=e1.nextNode(),t++)}return e1.currentNode=M1,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},S1=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=n1(this,H,C),Z1(H)?H===v||H==null||H===""?(this._$AH!==v&&this._$AR(),this._$AH=v):H!==this._$AH&&H!==r1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):_3(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==v&&Z1(this._$AH)?this._$AA.nextSibling.data=H:this.T(M1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=h1.createElement(v5(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let M=new u2(L,this),t=M.u(this.options);M.p(C),this.T(t),this._$AH=M}}_$AC(H){let C=p5.get(H.strings);return C===void 0&&p5.set(H.strings,C=new h1(H)),C}k(H){O2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let M of H)L===C.length?C.push(V=new e(this.O(u1()),this.O(u1()),this,this.options)):V=C[L],V._$AI(M),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=i5(H).nextSibling;i5(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},d1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,M){this.type=1,this._$AH=v,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=M,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=v}_$AI(H,C=this,V,L){let M=this.strings,t=!1;if(M===void 0)H=n1(this,H,C,0),t=!Z1(H)||H!==this._$AH&&H!==r1,t&&(this._$AH=H);else{let i=H,o,d;for(H=M[0],o=0;o<M.length-1;o++)d=n1(this,i[V+o],C,o),d===r1&&(d=this._$AH[o]),t||=!Z1(d)||d!==this._$AH[o],d===v?H=v:H!==v&&(H+=(d??"")+M[o+1]),this._$AH[o]=d}t&&!L&&this.j(H)}j(H){H===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},Z2=class extends d1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===v?void 0:H}},h2=class extends d1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==v)}},S2=class extends d1{constructor(H,C,V,L,M){super(H,C,V,L,M),this.type=5}_$AI(H,C=this){if((H=n1(this,H,C,0)??v)===r1)return;let V=this._$AH,L=H===v&&V!==v||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,M=H!==v&&(V===v||L);L&&this.element.removeEventListener(this.name,this,V),M&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},g2=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){n1(this,H)}};var N3=f2.litHtmlPolyfillSupport;N3?.(h1,S1),(f2.litHtmlVersions??=[]).push("3.3.3");var x5=(e,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let M=C?.renderBefore??null;V._$litPart$=L=new S1(H.insertBefore(u1(),M),M,void 0,C??{})}return L._$AI(e),L};var y2=globalThis,I=class extends q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=x5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return r1}};I._$litElement$=!0,I.finalized=!0,y2.litElementHydrateSupport?.({LitElement:I});var I3=y2.litElementPolyfillSupport;I3?.({LitElement:I});(y2.litElementVersions??=[]).push("4.2.2");function c5(e=""){return e?`linear-gradient(rgba(11, 10, 9, 0.6), rgba(11, 10, 9, 0.85)), url("${e}") center / cover no-repeat fixed, #0B0A09`:"#0B0A09"}var u5="ha-card { background: transparent; border: none; border-top: 1px solid #26231F; border-radius: 0; box-shadow: none; --primary-text-color: #ECE6DC; --secondary-text-color: #8C857B; --divider-color: #26231F; --primary-color: #DC143C; --card-background-color: transparent; --ha-card-background: transparent; }",W3=k`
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
`;function P(e){switch(e){case"up":case"on":case"ok":case"running":case"active":case"done":return"ok";case"warn":case"maintenance":case"away":case"needs_setup":case"blocked":case"queued":case"routed":return"warn";case"faulted":case"unreachable":case"problem":case"down":case"error":case"failed":case"critical":return"bad";case"decision":return"decide";default:return"off"}}function X(e){let H=e===void 0?NaN:parseFloat(e);return Number.isFinite(H)?Math.max(0,Math.min(100,H)):void 0}var G3=k`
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
`,B=[W3,G3];var z3=[["machines_online","hub"],["machine_state","machine"],["box_state","box"],["addon_status","addon"]],Z5=new WeakMap;function k2(e){let H=Z5.get(e.entities??{});if(H&&H.devices===e.devices)return H.list;let C=U3(e);return e.entities&&Z5.set(e.entities,{devices:e.devices,list:C}),C}function h5(e){return k2(e).flatMap(H=>Object.values(H.entities).flat())}function U3(e){let H=new Map;for(let V of Object.values(e.entities||{})){if(V.platform!=="hisho"||!V.device_id||!V.translation_key)continue;let L=H.get(V.device_id)??{};(L[V.translation_key]??=[]).push(V.entity_id),H.set(V.device_id,L)}let C=[];for(let[V,L]of H){let M=z3.find(([i])=>i in L)?.[1];if(!M)continue;let t=e.devices?.[V];C.push({id:V,name:t?.name_by_user||t?.name||V,kind:M,model:t?.model||"",entities:L})}return C.sort((V,L)=>V.name.localeCompare(L.name))}function R(e,H){return k2(e).filter(C=>C.kind===H)}function h(e){return R(e,"hub")[0]}function f1(e,H,C){if(!H)return;let V=H.toLowerCase();return k2(e).find(L=>(!C||L.kind===C)&&(L.id===H||L.name.toLowerCase()===V))}function u(e,H){return e?.entities[H]?.[0]}function s(e,H,C){let V=u(H,C);return V?e.states[V]:void 0}function t1(e,H,C){return(H?.entities[C]??[]).map(V=>e.states[V]).filter(V=>!!V)}function T(e){return!!e&&e.state!=="unavailable"&&e.state!=="unknown"}function D(e){let H=s(e,h(e),"actions_allowed");return new Set(H?.attributes.allowed??[])}function i1(e,H){let C=e?.attributes.friendly_name??"",V=H?H.name+" ":"";return C.startsWith(V)?C.slice(V.length):C}var O1=new Map,f5,S5="",g5;function O5(e=location.pathname){let H=e.split("/").filter(Boolean);return H.length?H[H.length-1]:"home"}function b5(e,H,C="",V=""){let L=JSON.stringify([e,H,C,V]);O1.set(L,(O1.get(L)??0)+1)}function _1(e){f5=e;let H=O5();H!==S5&&(S5=H,b5("view",H)),g5||(g5=setInterval(()=>{w2()},12e4),document.addEventListener("visibilitychange",()=>{document.hidden&&w2()}),window.addEventListener("pagehide",()=>{w2()}))}var Q3="button, a, summary, select, label, ha-button, ha-icon-button, mwc-button, ha-switch, [role=button], .tile, .pill, .chip";function y5(e,H){let C=e;if(C.hishoCounted)return;let V=e.composedPath().find(t=>t instanceof HTMLElement&&t.matches?.(Q3));if(!V)return;C.hishoCounted=!0;let L=[...V.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join(" ").replace(/\s+/g," ").trim(),M=V.getAttribute("aria-label")||V.getAttribute("label")||L||(V.textContent??"").trim().split(`
`)[0].trim()||V.getAttribute("title")||V.tagName.toLowerCase();b5("press",O5(),H,M.slice(0,80))}async function w2(){let e=f5;if(!O1.size||!e||!D(e).has("usage.record"))return 0;let H=[...O1].map(([C,V])=>{let[L,M,t,i]=JSON.parse(C);return{kind:L,page:M,card:t,control:i,n:V}});O1.clear();try{await e.callService("hisho","run_action",{action:"usage.record",target:"",args:{events:H}},void 0,!1)}catch{}return H.length}var Z=class extends I{static{this.properties={hass:{attribute:!1},config:{attribute:!1}}}static{this.styles=B}constructor(){super(),this.addEventListener("click",H=>y5(H,this.usageName()))}usageName(){return String(this.config?.title??this.localName.replace(/^hisho-/,"").replace(/-card$/,"").replace(/-/g," "))}setConfig(H){if(!H)throw new Error("Invalid configuration");this.config=H}shouldUpdate(H){if(!H.has("hass")||H.size>1)return!0;let C=H.get("hass");return!C||C.entities!==this.hass.entities||C.devices!==this.hass.devices||C.user!==this.hass.user?!0:h5(this.hass).some(V=>C.states[V]!==this.hass.states[V])}getCardSize(){return 4}getGridOptions(){return{columns:12,min_columns:6}}frame(H){return this.config.embedded?r`<div class="embedded">${H}</div>`:r`<ha-card>${H}</ha-card>`}render(){return!this.hass||!this.config?r``:this.hass.user&&!this.hass.user.is_admin?r`<ha-card><div class="empty">Hisho is for Home Assistant administrators.</div></ha-card>`:h(this.hass)?(_1(this.hass),this.body()):r`<ha-card><div class="empty">
        The Hisho integration is not set up: Settings › Devices &amp; services › Add integration › Hisho.
      </div></ha-card>`}heading(H){let C=this.config.title??H;return C?r`<div class="title">${C}</div>`:r``}};var B2=class extends I{static{this.properties={text:{},open:{type:Boolean,reflect:!0}}}static{this.styles=k`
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
  `}ask(H){return this.text=H,this.open=!0,new Promise(C=>this.resolve=C)}done(H){this.open=!1,this.resolve?.(H),this.resolve=void 0}render(){return r`<div class="box" role="alertdialog" aria-modal="true">
      <p>${this.text}</p>
      <div class="row">
        <button @click=${()=>this.done(!1)}>Cancel</button>
        <button class="yes" @click=${()=>this.done(!0)}>Yes</button>
      </div>
    </div>`}};customElements.get("hisho-confirm")||customElements.define("hisho-confirm",B2);function j(e,H){let C=e.shadowRoot??e,V=C.querySelector("hisho-confirm");return V||(V=document.createElement("hisho-confirm"),C.appendChild(V)),V.ask(H)}async function O(e,H,C,V="",L={},M){return M&&!await j(e,M)?!1:(await H.callService("hisho","run_action",{action:C,target:V,args:L,confirm:!!M}),!0)}async function E1(e,H,C,V){if(!await j(e,`Shut down ${V}? It closes its apps and shuts down properly (Windows warns for 1 minute first). Hisho tells you when it is off.`))return!1;let L=i=>H.callService("hisho","run_action",{action:"machine.shutdown",target:C,args:i,confirm:!0},void 0,!0,!0),t=(await L({}))?.response??{};return t.busy&&await j(e,`${t.error} Shut it down anyway?`)&&await L({anyway:!0}),!0}async function W(e,H,C,V,L){return L&&!await j(e,L)?!1:(await H.callService("switch",V?"turn_on":"turn_off",{},{entity_id:C}),!0)}async function N1(e,H,C,V){return V&&!await j(e,V)?!1:(await H.callService("button","press",{},{entity_id:C}),!0)}function $(e,H){e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:H},bubbles:!0,composed:!0}))}function b(e,H="i"){return r`<svg class=${H} viewBox="0 0 24 24" aria-hidden="true">${g1`<path d=${e}></path>`}</svg>`}function $2(e,H){let V=2*Math.PI*22,L=V*.75,M=H>=95?"var(--hisho-crit)":H>=85?"var(--hisho-warn)":"var(--hisho-accent-text)";return r`<div class="ring" title="${e} ${Math.round(H)}%">
    <svg viewBox="0 0 56 56">${g1`
      <circle class="track" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round"
        stroke-dasharray="${L} ${V}" transform="rotate(135 28 28)"></circle>
      <circle class="val" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round" style="color:${M}"
        stroke=${M} stroke-dasharray="${L} ${V}" stroke-dashoffset=${L*(1-H/100)}
        transform="rotate(135 28 28)"></circle>`}
    </svg>
    <span class="rv">${Math.round(H)}<small>%</small></span><span class="rl">${e}</span>
  </div>`}function o1(e,H=new Date){let C=e.config?.time_zone,V=L=>new Intl.DateTimeFormat("en-US",{...L,timeZone:C}).format(H);return{hour:Number(V({hour:"numeric",hourCycle:"h23"}))%24,time:V({hour:"numeric",minute:"2-digit"}),date:V({weekday:"long",month:"long",day:"numeric"})}}function I1(e,H=new Date){let{hour:C}=o1(e,H),V=C<5?"Good night":C<12?"Good morning":C<18?"Good afternoon":C<22?"Good evening":"Good night",L=e.user?.name?.split(" ")[0];return L?`${V}, ${L}.`:`${V}.`}function k5(e){let H=window.location.pathname.split("/")[1]??"";window.history.pushState(null,"",`/${H}/${e}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var B5=5*6e4,w5=new Map;function j3(e,H,C=24,V=48,L=Date.now()){let M=`${H}|${C}|${V}`,t=w5.get(M);if(t&&L-t.at<B5)return t.points;let i=L-C*36e5,o=e.callWS({type:"history/history_during_period",start_time:new Date(i).toISOString(),end_time:new Date(L).toISOString(),entity_ids:[H],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(d=>K3((d?.[H]??[]).map(n=>[n.lu*1e3,parseFloat(n.s)]).filter(([,n])=>Number.isFinite(n)),i,L,V)).catch(()=>[]);return w5.set(M,{at:L,points:o}),o}function K3(e,H,C,V){if(!e.length)return[];let L=[],M=0,t=e[0][1];for(let i=1;i<=V;i++){let o=H+(C-H)*i/V;for(;M<e.length&&e[M][0]<=o;)t=e[M++][1];L.push(t)}return L}function q3(e,H,C){let V=H??Math.min(...e),M=(C??Math.max(...e))-V||1,t=e.map((o,d)=>[d/Math.max(1,e.length-1)*100,30-(o-V)/M*24-2]),i=`M${t[0][0]},${t[0][1]}`;for(let o=0;o<t.length-1;o++){let d=t[o-1]??t[o],n=t[o],a=t[o+1],p=t[o+2]??a;i+=` C${n[0]+(a[0]-d[0])/6},${n[1]+(a[1]-d[1])/6} ${a[0]-(p[0]-n[0])/6},${a[1]-(p[1]-n[1])/6} ${a[0]},${a[1]}`}return{line:i,area:`${i} L100,30 L0,30 Z`}}var Y3=0,P2=class extends I{constructor(){super();this.gradId=`hs${++Y3}`;this.fetched=0;this.hours=24,this.points=[],this.tone="var(--hisho-accent-text, #8cc7a1)"}static{this.properties={hass:{attribute:!1},entity:{},hours:{type:Number},tone:{},min:{type:Number},max:{type:Number},points:{state:!0}}}static{this.styles=k`
    :host { display: block; height: 46px; pointer-events: none; }
    svg { width: 100%; height: 100%; display: block; }
  `}willUpdate(C){this.hass&&this.entity&&(C.has("entity")||Date.now()-this.fetched>B5)&&(this.fetched=Date.now(),j3(this.hass,this.entity,this.hours).then(V=>this.points=V))}render(){if(this.points.length<2)return r``;let{line:C,area:V}=q3(this.points,this.min,this.max);return r`<svg viewBox="0 0 100 30" preserveAspectRatio="none">${g1`
      <defs><linearGradient id=${this.gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.tone} stop-opacity="0.32"></stop>
        <stop offset="1" stop-color=${this.tone} stop-opacity="0"></stop></linearGradient></defs>
      <path d=${V} fill="url(#${this.gradId})"></path>
      <path d=${C} fill="none" stroke=${this.tone} stroke-width="1.6" vector-effect="non-scaling-stroke"
        stroke-linejoin="round" stroke-linecap="round"></path>`}</svg>`}};customElements.get("hisho-spark")||customElements.define("hisho-spark",P2);var $5="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var P5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var T5="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var F5="M12,3A9,9 0 0,0 3,12H0L4,16L8,12H5A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19C10.5,19 9.09,18.5 7.94,17.7L6.5,19.14C8.04,20.3 9.94,21 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M14,12A2,2 0 0,0 12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12Z";var R5="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var D5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var _5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var a1="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var E5="M23 12L20.6 9.2L20.9 5.5L17.3 4.7L15.4 1.5L12 3L8.6 1.5L6.7 4.7L3.1 5.5L3.4 9.2L1 12L3.4 14.8L3.1 18.5L6.7 19.3L8.6 22.5L12 21L15.4 22.5L17.3 19.3L20.9 18.5L20.6 14.8L23 12M18.7 16.9L16 17.5L14.6 19.9L12 18.8L9.4 19.9L8 17.5L5.3 16.9L5.5 14.1L3.7 12L5.5 9.9L5.3 7.1L8 6.5L9.4 4.1L12 5.2L14.6 4.1L16 6.5L18.7 7.1L18.5 9.9L20.3 12L18.5 14.1L18.7 16.9M16.6 7.6L18 9L10 17L6 13L7.4 11.6L10 14.2L16.6 7.6Z";var N5="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H9.18C9.6,1.84 10.7,1 12,1C13.3,1 14.4,1.84 14.82,3H19M12,3A1,1 0 0,0 11,4A1,1 0 0,0 12,5A1,1 0 0,0 13,4A1,1 0 0,0 12,3M7,7V5H5V19H19V5H17V7H7M11,9H13V13.5H11V9M11,15H13V17H11V15Z";var I5="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M7.5,13.5L9,12L11,14L15.5,9.5L17,11L11,17L7.5,13.5Z";var W5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var G5="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z";var z5="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var p1="M11.7 20H11.3L10.9 17.4C9.7 17.2 8.7 16.5 7.9 15.6L5.5 16.6L4.7 15.3L6.8 13.7C6.4 12.5 6.4 11.3 6.8 10.1L4.7 8.7L5.5 7.4L7.9 8.4C8.7 7.5 9.7 6.9 10.9 6.6L11.2 4H12.7L13.1 6.6C14.3 6.8 15.4 7.5 16.1 8.4L18.5 7.4L19.3 8.7L17.2 10.2C17.4 10.8 17.5 11.4 17.5 12H18C18.5 12 19 12.1 19.5 12.2V12L19.4 11L21.5 9.4C21.7 9.2 21.7 9 21.6 8.8L19.6 5.3C19.5 5 19.3 5 19 5L16.5 6C16 5.6 15.4 5.3 14.8 5L14.4 2.3C14.5 2.2 14.2 2 14 2H10C9.8 2 9.5 2.2 9.5 2.4L9.1 5.1C8.5 5.3 8 5.7 7.4 6L5 5C4.7 5 4.5 5 4.3 5.3L2.3 8.8C2.2 9 2.3 9.2 2.5 9.4L4.6 11L4.5 12L4.6 13L2.5 14.7C2.3 14.9 2.3 15.1 2.4 15.3L4.4 18.8C4.5 19 4.7 19 5 19L7.5 18C8 18.4 8.6 18.7 9.2 19L9.6 21.7C9.6 21.9 9.8 22.1 10.1 22.1H12.6C12.1 21.4 11.9 20.7 11.7 20M16 12.3V12C16 9.8 14.2 8 12 8S8 9.8 8 12C8 14.2 9.8 16 12 16C12.7 14.3 14.2 12.9 16 12.3M10 12C10 10.9 10.9 10 12 10S14 10.9 14 12 13.1 14 12 14 10 13.1 10 12M18 14.5V13L15.8 15.2L18 17.4V16C19.4 16 20.5 17.1 20.5 18.5C20.5 18.9 20.4 19.3 20.2 19.6L21.3 20.7C22.5 18.9 22 16.4 20.2 15.2C19.6 14.7 18.8 14.5 18 14.5M18 21C16.6 21 15.5 19.9 15.5 18.5C15.5 18.1 15.6 17.7 15.8 17.4L14.7 16.3C13.5 18.1 14 20.6 15.8 21.8C16.5 22.2 17.2 22.5 18 22.5V24L20.2 21.8L18 19.5V21Z";var U5="M22,18H17A1,1 0 0,1 16,17V7A1,1 0 0,1 17,6H22A1,1 0 0,1 23,7V17A1,1 0 0,1 22,18M22,8H17V9H22V8M22,10H17V11H22V10M9,15V17H10V18H5V17H6V15H2A1,1 0 0,1 1,14V7A1,1 0 0,1 2,6H13A1,1 0 0,1 14,7V14A1,1 0 0,1 13,15H9M12,8H3V13H12V8Z";var Q5="M2 7H4.5V17H3V8.5H2M22 7V16H14V17H7V16H6V7M10 9H8V12H10M13 9H11V12H13M20 9H15V14H20V9Z";var j5="M20 17H22V15H20V17M20 7V13H22V7M4 2C2.89 2 2 2.89 2 4V20C2 21.11 2.89 22 4 22H16C17.11 22 18 21.11 18 20V8L12 2M4 4H11V9H16V20H4Z";var W1="M15 14C16.33 14 19 14.67 19 16V17H11V16C11 14.67 13.67 14 15 14M15 13C16.11 13 17 12.11 17 11S16.11 9 15 9C13.9 9 13 9.89 13 11C13 12.11 13.9 13 15 13M22 8V18C22 19.11 21.11 20 20 20H4C2.9 20 2 19.11 2 18V6C2 4.89 2.9 4 4 4H10L12 6H20C21.11 6 22 6.9 22 8M20 8H4V18H20V8Z";var K5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var T2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var F2="M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z";var q5="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var R2="M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z";var G1="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var Y5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z";var J5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9";var X5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M12,6A3,3 0 0,1 15,9C15,10.31 14.17,11.42 13,11.83V14H15V16H13V18H11V11.83C9.83,11.42 9,10.31 9,9A3,3 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var C3="M21 11C21 16.5 17.2 21.7 12 23C6.8 21.7 3 16.5 3 11V5L12 1L21 5V11M12 21C15.8 20 19 15.5 19 11.2V6.3L12 3.2L5 6.3V11.2C5 15.5 8.2 20 12 21M14.8 11H10.5V8.5C10.5 7.7 11.2 7.2 12 7.2S13.5 7.7 13.5 8.5V9H14.8V8.5C14.8 7.1 13.4 6 12 6S9.2 7.1 9.2 8.5V11C8.6 11 8 11.6 8 12.2V15.7C8 16.4 8.6 17 9.2 17H14.7C15.4 17 16 16.4 16 15.8V12.3C16 11.6 15.4 11 14.8 11Z",H3="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M14.8,11V9.5C14.8,8.1 13.4,7 12,7C10.6,7 9.2,8.1 9.2,9.5V11C8.6,11 8,11.6 8,12.2V15.7C8,16.4 8.6,17 9.2,17H14.7C15.4,17 16,16.4 16,15.8V12.3C16,11.6 15.4,11 14.8,11M13.5,11H10.5V9.5C10.5,8.7 11.2,8.2 12,8.2C12.8,8.2 13.5,8.7 13.5,9.5V11Z";var V3="M12,3A3,3 0 0,0 9,6C9,9 14,13 6,13A2,2 0 0,0 4,15V17H20V15A2,2 0 0,0 18,13C10,13 15,9 15,6C15,4 13.66,3 12,3M6,19V21H18V19H6Z";var b1="M6,2V8H6V8L10,12L6,16V16H6V22H18V16H18V16L14,12L18,8V8H18V2H6M16,16.5V20H8V16.5L12,12.5L16,16.5M12,11.5L8,7.5V4H16V7.5L12,11.5Z";var y1="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z";var J3=[[/gpu/i,Q5],[/workstation|desktop/i,U5],[/control|core/i,G1],[/tools|nas|storage/i,R2]];function e3(e){return J3.find(([H])=>H.test(e.model))?.[1]??R2}function M3(e){let H=u(e,"gpu_usage"),C=u(e,"memory_usage");return/gpu/i.test(e.model)&&H?[H,"GPU"]:C?[C,"Memory"]:H?[H,"GPU"]:void 0}var r3=[["CPU","cpu_usage"],["Mem","memory_usage"],["Swap","swap_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]];function U1(e,H){let C=s(e,H,"memory_usage");return T(C)?C.attributes.warnings??[]:[]}var L3=e=>e>=1024?`${(e/1024).toFixed(1)} GB`:`${Math.round(e)} MB`;function D2(e,H){let C=s(e,H,"memory_usage"),L=(T(C)?C.attributes.top_apps??[]:[]).slice(0,4).map(o=>`${o.app}${o.count>1?` \xD7${o.count}`:""} ${L3(o.rss_mb)}`+(o.cpu>=5?` (${Math.round(o.cpu)}% CPU)`:"")).join(" \xB7 "),M=s(e,H,"claude_sessions"),t=T(M)?Number(M.state):0,i=t?`${t} session${t===1?"":"s"} \xB7 ${L3(Number(M.attributes.memory_mb??0))}`:"";return{apps:L,claude:i}}function X3(e,H){let C=e.hass.states[H]?.state==="on";return r`<label class="switch" title="Fleet maintenance">
    <input type="checkbox" .checked=${C}
      @change=${V=>{let L=V.target;W(e,e.hass,H,L.checked,L.checked?"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.":void 0).then(M=>{M||(L.checked=C)})}} />Fleet maintenance</label>`}function _2(e){return e.replace(/^Hashira (Kocho )?/,"")}function C0(e,H){let C=s(e,H,"machine_state"),V=s(e,H,"awake");if(!(s(e,H,"online")?.state==="on"))return T(V)?V.state:String(C?.attributes.reason??C?.state??"off");let M=U1(e,H),t=X(s(e,H,"memory_usage")?.state),i=X(s(e,H,"cpu_usage")?.state),o=T(V)?V.state:C?.attributes.role??H.model??"";return M.length?[o,`\u26A0 ${M.join(" \xB7 ")}`].filter(Boolean).join(" \xB7 "):[o,i!==void 0?`${Math.round(i)}% CPU`:"",t!==void 0?`${Math.round(t)}% memory`:""].filter(Boolean).join(" \xB7 ")}var z1=class extends Z{static{this.properties={...Z.properties,expanded:{state:!0}}}static{this.styles=[B,k`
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
  `]}static getStubConfig(){return{type:"custom:hisho-fleet-card"}}constructor(){super(),this.expanded=new Set}flip(H){let C=new Set(this.expanded);C.delete(H)||C.add(H),this.expanded=C}body(){let H=this.hass,C=R(H,"machine"),V=h(H),L=s(H,V,"machines_online"),M=u(V,"fleet_maintenance"),t=s(H,V,"core_reachable"),i=new Map;for(let n of C){let a=H.devices?.[n.id]?.area_id,p=a&&H.areas?.[a]?.name||"Machines";i.set(p,[...i.get(p)??[],n])}let o=n=>s(H,n,"online")?.state==="on",d=this.config.look==="lights";return this.frame(r`
      <div class="head">
        ${this.heading("Machines")}
        <div class="row">
          ${t?.state==="off"?r`<span class="chip bad">Hisho Core unreachable</span>`:""}
          ${L&&!d?r`<span class="muted num">${L.state} of ${C.length} up</span>`:""}
        </div>
      </div>
      ${d?r`<div class="lights">${[...C].sort((n,a)=>Number(o(a))-Number(o(n))).map(n=>this.row(n,!1))}</div>`:[...i].map(([n,a])=>r`${i.size>1?r`<div class="group">${n}</div>`:""}
        ${[...a].sort((p,x)=>Number(o(x))-Number(o(p))).map(p=>this.row(p,!0))}`)}
      ${M&&!d?r`<div style="margin-top:10px">${X3(this,M)}</div>`:""}
    `)}row(H,C){let V=this.hass,L=s(V,H,"machine_state"),M=u(H,"maintenance"),t=M?V.states[M]?.state==="on":!1,i=s(V,H,"online")?.state==="on",o=t?"warn":i?P(L?.state):P(L?.state)==="bad"?"bad":"off",d=this.expanded.has(H.id);return r`<div class="rack ${i?"":"asleep"}" @click=${()=>this.flip(H.id)}>
        <span class="dot ${o}"></span><span class="n">${_2(H.name)}</span>
        ${C?r`<span class="s ${o==="bad"?"bad":U1(V,H).length?"warn":""}">${t?"maintenance":C0(V,H)}</span>`:""}
      </div>
      ${d?r`<div class="open">${this.details(H)}</div>`:""}`}details(H){let C=this.hass,V=s(C,H,"machine_state"),L=V?.attributes.power??[],M=D(C),t=V?.attributes.machine??H.name,i=u(H,"maintenance"),o=i?C.states[i]?.state==="on":!1,d=[["CPU","cpu_usage"],["Memory","memory_usage"],["Swap","swap_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]].map(([a,p])=>[a,X(s(C,H,p)?.state)]).filter(a=>a[1]!==void 0),n=D2(C,H);return r`${d.length||n.claude||n.apps?r`<div class="kv">${d.map(([a,p])=>r`<span>${a}</span><span>${Math.round(p)}%</span>`)}
      ${n.claude?r`<span>Claude</span><span>${n.claude}</span>`:""}
      ${n.apps?r`<span>Most memory</span><span>${n.apps}</span>`:""}</div>`:""}
      <div class="row">
        ${L.includes("wake")&&M.has("machine.wake")?r`<button class="act primary" @click=${()=>O(this,C,"machine.wake",t)}>Wake</button>`:""}
        ${L.includes("park")&&M.has("machine.park")?r`<button class="act" @click=${()=>O(this,C,"machine.park",t,{},`Park ${H.name}? It powers off until something needs it.`)}>Park</button>`:""}
        ${L.includes("shutdown")&&M.has("machine.shutdown")?r`<button class="act" @click=${()=>E1(this,C,t,H.name)}>Shut down</button>`:""}
        ${i?r`<button class="act" @click=${()=>W(this,C,i,!o,o?void 0:`Put ${H.name} in maintenance? Its alerts are held and its VM shuts down.`)}>${o?"End maintenance":"Maintenance"}</button>`:""}
        ${V?r`<button class="act" @click=${()=>$(this,V.entity_id)}>History</button>`:""}
      </div>`}};var Q1="M12.11 3.1C13.79 4.04 15.71 5.53 16.58 6.6L18.46 4.66C17.5 3.56 15.48 2.2 13.86 1.33ZM19.33 2.43C18.55 6.24 17.32 9.74 15.46 12.74V6.17H12.78V16.32C11.43 17.81 9.85 19.12 8.04 20.22C8.68 20.63 9.59 21.61 9.98 22.16C11.01 21.5 11.95 20.79 12.82 20.03C13.03 21.89 13.81 22.48 15.78 22.48C16.26 22.48 17.87 22.48 18.37 22.48C20.46 22.48 21.12 21.32 21.4 17.81C20.66 17.6 19.59 17.14 18.99 16.69C18.9 19.39 18.76 19.99 18.12 19.99C17.77 19.99 16.51 19.99 16.24 19.99C15.57 19.99 15.46 19.85 15.46 18.84V17.37C17.02 15.52 18.28 13.43 19.31 11.14C19.93 12.97 20.41 15.04 20.5 16.48L23 15.79C22.82 13.91 22.06 11.14 21.05 9.01L20.07 9.28C20.8 7.34 21.4 5.25 21.9 3.03ZM8.1 1.47C6.41 2.23 3.66 2.89 1.21 3.26C1.5 3.83 1.85 4.75 1.96 5.34C2.83 5.23 3.73 5.09 4.64 4.93V7.61H1.39V10.13H4.14C3.38 12.36 2.19 14.81 1 16.32C1.41 17.01 2.05 18.18 2.28 18.96C3.13 17.79 3.96 16.09 4.64 14.3V22.67H7.26V13.39C7.69 14.1 8.08 14.83 8.29 15.33L9.64 13.66C9.39 14.62 9.09 15.49 8.68 16.21L10.81 17.19C11.89 15.36 12.25 12.38 12.46 9.7L10.26 9.26C10.17 10.59 10.01 11.92 9.75 13.16C9.23 12.52 7.78 10.98 7.26 10.52V10.13H9.66V7.61H7.26V4.38C8.22 4.13 9.14 3.85 9.96 3.53Z",t3={kanji:Q1};function i3(e,H=[]){for(let C of Array.from(e.querySelectorAll("*")))C.localName==="ha-icon"&&H.push(C),C.shadowRoot&&i3(C.shadowRoot,H);return H}async function H0(e=document){let H=i3(e).filter(C=>typeof C.icon=="string"&&C.icon.startsWith("hisho:"));for(let C of H){let V=C.icon;C._legacy=!1,C.icon=void 0,await C.updateComplete,C.icon=V}return H.length}function o3(e=window){if(e.customIcons=e.customIcons||{},e.customIcons.hisho={getIcon:async H=>({path:t3[H]??Q1,viewBox:"0 0 24 24"}),getIconList:async()=>Object.keys(t3).map(H=>({name:H}))},typeof document<"u")for(let H of[0,1500,5e3])setTimeout(()=>{H0().catch(()=>{})},H)}var V0={transcribe:"Transcribing",install:"Installing",build:"Building",deploy:"Deploying",investigate:"Looking into",backup:"Backing up",sync:"Syncing",test:"Testing",update:"Updating",upgrade:"Upgrading"},L0={transcribe:"Transcribed",install:"Installed",build:"Built",deploy:"Deployed",investigate:"Looked into",backup:"Backed up",sync:"Synced",test:"Tested",update:"Updated",upgrade:"Upgraded"};function e0(e,H){return(e?R(e,"machine").find(V=>s(e,V,"machine_state")?.attributes.machine===H||V.name.toLowerCase()===H.toLowerCase()):void 0)?.name??H.replace(/(^|-)(\w)/g,(V,L,M)=>(L?" ":"")+M.toUpperCase())}function a3(e,H=!1,C){let V=String(e.kind??"job"),L=(H?L0[V]??`Finished ${V}`:V0[V])??V.replace(/^\w/,M=>M.toUpperCase());return e.worker?`${L} on ${e0(C,String(e.worker))}`:L}function E2(e,H=Date.now()){let C=e?Date.parse(e):NaN;if(!Number.isFinite(C))return"";let V=Math.round((H-C)/6e4);if(V<2)return"just now";if(V<60)return`${V} min ago`;let L=Math.round(V/60);return L<24?`${L} h ago`:`${Math.round(L/24)} d ago`}function M0(e,H=new Date){let[C,V,L]=e.slice(0,10).split("-").map(Number),M=new Date(C,V-1,L),t=new Date(H.getFullYear(),H.getMonth(),H.getDate()),i=Math.round((M.getTime()-t.getTime())/864e5);return i<0?i===-1?"Yesterday":`${-i} days late`:i===0?"Today":i===1?"Tomorrow":M.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function A3(e){let H=h(e),C=s(e,H,"jobs_active")?.attributes.jobs??[],V=s(e,H,"projects_active")?.attributes.projects??[],L=C.filter(t=>["queued","routed","running"].includes(t.status)).map(t=>({what:a3(t,!1,e),sub:t.status==="running"?`started ${E2(t.updated_at)}`.trim():"waiting its turn",path:t.status==="running"?p1:b1,tone:t.status==="running"?"accent":"off"})),M=V.filter(t=>t.status==="active"&&["claude","hisho"].includes(String(t.waiting_on??"").toLowerCase())).map(t=>({what:t.title,sub:t.next?`Next: ${t.next}`:"In progress",path:W1,tone:"brown"}));return[...L,...M]}function n3(e,H=Date.now()){let C=s(e,h(e),"done_for_you");return C&&Array.isArray(C.attributes.items)?C.attributes.items.map(L=>({what:String(L.text),when:E2(L.at,H)})):(s(e,h(e),"jobs_active")?.attributes.jobs??[]).filter(L=>L.status==="done"&&H-Date.parse(L.updated_at??"")<864e5).sort((L,M)=>Date.parse(M.updated_at)-Date.parse(L.updated_at)).map(L=>({what:a3(L,!0,e),when:E2(L.updated_at,H)}))}function d3(e){return(s(e,h(e),"projects_active")?.attributes.projects??[]).filter(C=>C.status==="active"&&(C.asks?.length||!["","claude","hisho"].includes(String(C.waiting_on??"").toLowerCase())))}var N2=class extends I{static{this.properties={hass:{attribute:!1},items:{state:!0},due:{state:!0},adding:{state:!0}}}static{this.styles=B}constructor(){super(),this.items=[],this.due=[],this.adding=!1}ids(){let H=h(this.hass);return{todo:u(H,"today"),cal:u(H,"due_dates")}}updated(H){if(!H.has("hass")||!this.hass)return;let{todo:C,cal:V}=this.ids(),L=[C,V].map(M=>M?`${this.hass.states[M]?.last_changed}|${this.hass.states[M]?.state}`:"").join(";");if(L!==this.seen&&(this.seen=L,C&&this.hass.callWS({type:"todo/item/list",entity_id:C}).then(M=>this.items=M.items??[]).catch(()=>this.items=[]),V&&this.hass.callApi)){let M=new Date,t=new Date(Date.now()+14*864e5);this.hass.callApi("GET",`calendars/${V}?start=${M.toISOString()}&end=${t.toISOString()}`).then(i=>this.due=i??[]).catch(()=>this.due=[])}}tick(H){let{todo:C}=this.ids();C&&this.hass.callService("todo","update_item",{item:H.uid,status:"completed"},{entity_id:C})}add(H){H.preventDefault();let C=H.target.querySelector("input"),{todo:V}=this.ids();V&&C.value.trim()&&this.hass.callService("todo","add_item",{item:C.value.trim()},{entity_id:V}),C.value="",this.adding=!1}render(){let H=this.items.filter(V=>V.status==="needs_action"),{todo:C}=this.ids();return r`
      <div class="head"><span class="title">Your day</span>
        ${C?r`<button class="more" @click=${()=>this.adding=!this.adding}>${b(K5,"")}Add</button>`:""}</div>
      ${this.adding?r`<form class="addrow" @submit=${this.add}><input placeholder="A new to-do for Today" autofocus />
        <button class="act primary" type="submit">Add</button></form>`:""}
      ${H.length?r`<ul class="todos">${H.map(V=>r`<li>
          <button class="tick" title="Done" @click=${()=>this.tick(V)}></button><span>${V.summary}</span></li>`)}</ul>`:r`<div class="empty">${b(a1,"")}Nothing left on today's list.</div>`}
      ${this.due.length?r`<div class="eyebrow" style="margin-top:16px">Coming due</div>
        <ul class="dues">${this.due.slice(0,4).map(V=>{let L=M0(V.start.date??V.start.dateTime??"");return r`<li><span class="bubble sm ${/late|Today/.test(L)?"warn":"brown"}">${b(D5,"")}</span>
            <span class="grow ellipsis">${V.summary}</span><span class="when">${L}</span></li>`})}</ul>`:""}`}},I2=class extends I{static{this.properties={hass:{attribute:!1},asked:{state:!0},answer:{state:!0},busy:{state:!0}}}static{this.styles=B}constructor(){super(),this.asked="",this.answer="",this.busy=!1}async ask(H){H.preventDefault();let C=H.target.querySelector("input"),V=C.value.trim(),L=u(h(this.hass),"assistant");if(!(!V||!L||this.busy)){C.value="",this.asked=V,this.answer="",this.busy=!0;try{let M=await this.hass.callWS({type:"conversation/process",text:V,agent_id:L,conversation_id:this.conversation,language:"en"});this.conversation=M?.conversation_id??this.conversation,this.answer=M?.response?.speech?.plain?.speech??"Hisho didn't answer."}catch(M){this.answer=`I couldn't reach Hisho (${M?.message??"error"}).`}finally{this.busy=!1}}}render(){return u(h(this.hass),"assistant")?r`
      <form class="ask" @submit=${this.ask}>
        <span class="bubble sm accent">${b(Q1,"")}</span>
        <input placeholder="Ask Hisho anything…" aria-label="Ask Hisho" />
        <button class="send" type="submit" title="Ask" ?disabled=${this.busy}>${b(T5,"")}</button>
      </form>
      ${this.asked?r`<div class="answer"><div class="q">${this.asked}</div>
        <div class="a">${this.busy?r`<span class="thinking">${b(q5,"")}Thinking…</span>`:this.answer}</div></div>`:""}`:r``}},j1=class extends Z{getCardSize(){return 1}body(){return this.frame(r`<hisho-ask .hass=${this.hass}></hisho-ask>`)}};for(let[e,H]of[["hisho-day",N2],["hisho-ask",I2]])customElements.get(e)||customElements.define(e,H);function p3(e,H){let C=s(e,H,"addon_status")?.attributes.card;return C&&Array.isArray(C.rows)&&C.rows.length?C:void 0}function s3(e){return R(e,"addon").flatMap(H=>{let C=p3(e,H);return C?[[H,C]]:[]})}function q1(e,H){if(/^https?:\/\//.test(H))return H;if(H.startsWith("#/")){let C=h(e),V=C&&e.devices?.[C.id]?.configuration_url||"";return/^https?:\/\//.test(V)?V.replace(/\/+$/,"")+"/"+H:""}return""}function Y1(e,H){if(!H?.setup||!H?.form)return null;let C=q1(e,H.url||"");return C?r`<a class="act" href=${C} target="_blank" rel="noopener" title=${H.title||H.label}>${H.label} ↗</a>`:r`<span class="detail">${H.label}: on Hisho's dashboard</span>`}function W2(e,H,C){return r`<div class="acard">
    <div class="head"><span class="title">${C.title||H.name}</span></div>
    <ul class="arows">${C.rows.map(V=>{let L=q1(e,V.url),M=L?r`<a href=${L} target="_blank" rel="noopener">${V.label}</a>`:V.label;return r`<li class="arow ${V.indent?"indent":""}">
        <span class="dot ${V.state?P(V.state):"none"}"></span>
        <div class="acol"><span class="alabel">${M}</span>${V.detail?r`<span class="muted">${V.detail}</span>`:""}</div>
        <span class="avalue">${V.value}</span></li>`})}</ul></div>`}var G2=k`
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
`,K1=class extends Z{static{this.styles=[B,G2]}static getStubConfig(){return{type:"custom:hisho-addon-card",addon:"gov-bids"}}body(){let H=this.hass,C=String(this.config.addon??"").toLowerCase(),V=R(H,"addon").find(M=>{let t=s(H,M,"addon_status")?.attributes.addon;return String(t??"").toLowerCase()===C||M.name.toLowerCase()===C});if(!V)return this.frame(r`<div class="empty">No Hisho add-on named ${this.config.addon??"(addon: not set)"}.</div>`);let L=p3(H,V);return this.frame(L?W2(H,V,L):r`<div class="empty">${V.name} has no overview card (or needs Hisho integration 1.19.0).</div>`)}};var J1=class extends Z{static{this.properties={...Z.properties,selected:{state:!0}}}static{this.styles=[B,G2,k`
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
  `]}static getStubConfig(){return{type:"custom:hisho-control-center-card"}}connectedCallback(){super.connectedCallback(),this.clock=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.clock)}getGridOptions(){return{columns:"full",min_columns:12}}getCardSize(){return 12}body(){let H=this.hass,C=h(H),V=R(H,"machine"),L=s(H,C,"core_reachable"),M=s(H,C,"machines_online"),t=s(H,C,"machines_faulted"),o=s(H,C,"needs_you_count")?.attributes.alerts??[],d=o.filter(A=>A.severity==="critical").length,a=s(H,C,"jobs_active")?.attributes.jobs??[],p=a.filter(A=>["queued","routed","running"].includes(A.status)).length,x=a.filter(A=>A.status==="failed").length,S=s(H,C,"sync_problem"),w=s(H,C,"sync_conflicts"),y=u(C,"fleet_maintenance"),l=y?H.states[y]?.state==="on":!1,N=L?.state==="off",c=T(M)?Number(M.state):void 0,f=T(t)?Number(t.state):0,g=T(w)?Number(w.state)||0:void 0,_=o.length,F=S?.state==="on",{time:U,date:G}=o1(H),A1=A3(H),w1=n3(H),H1=d3(H),s1=Number(s(H,C,"today")?.state)||0,V1=s3(H);return this.frame(r`
      <div class="hero">
        <div class="hello">
          <div class="when">${G} · ${U}</div>
          <h1>${this.config.title??I1(H)}</h1>
          <p class="summary">${this.summary(N,_,d,s1,A1.length,H1.length)}</p>
        </div>
        <div class="askwrap glass"><hisho-ask .hass=${H}></hisho-ask></div>
      </div>

      ${this.system(V.length,c,f,N,F,g,p,y,l)}

      <div class="body">
        <div class="col">
          <section class="panel glass"><hisho-day .hass=${H}></hisho-day></section>
          <section class="panel glass">
            <div class="head"><span class="title">Hisho is working on</span>
              ${x?r`<span class="chip warn">${x} failed</span>`:""}</div>
            ${A1.length?r`<ul class="list">${A1.map(A=>r`<li class="item bubbled">
                <span class="bubble sm ${A.tone}">${b(A.path,"")}</span>
                <div class="bodycol"><span class="summary">${A.what}</span><span class="muted">${A.sub}</span></div></li>`)}</ul>`:r`<div class="empty">${b(G5,"")}Nothing running right now. Ask Hisho for something.</div>`}
            ${w1.length?r`<div class="eyebrow" style="margin-top:16px">Done for you · last 24 hours</div>
              <ul class="dones">${w1.slice(0,6).map(A=>r`<li>${b(_5,"")}<span class="grow">${A.what}</span>
                <span class="muted">${A.when}</span></li>`)}</ul>`:""}
          </section>
        </div>
        <div class="col">
          <section class="panel glass">
            <hisho-needs-you-card .hass=${H} .config=${{type:"custom:hisho-needs-you-card",embedded:!0,compact:!0,title:"Needs your decision",limit:this.config.needs_you_limit??6}}></hisho-needs-you-card>
            ${H1.length?r`<div class="eyebrow" style="margin-top:16px">Projects waiting on you</div>
              <ul class="list">${H1.slice(0,4).map(A=>r`<li class="item bubbled">
                <span class="bubble sm brown">${b(W1,"")}</span>
                <div class="bodycol"><span class="summary">${A.title}</span>
                  ${A.asks?.length?r`<span class="muted">${A.asks[0]}</span>`:A.next?r`<span class="muted">Next: ${A.next}</span>`:""}</div>
              </li>`)}</ul>`:""}
          </section>
        </div>
      </div>
      ${V1.length?r`<div class="addoncards">${V1.map(([A,m])=>r`<section class="panel glass">${W2(H,A,m)}</section>`)}</div>`:""}
    `)}system(H,C,V,L,M,t,i,o,d){let n=this.hass,a=H-(C??0),p=R(n,"machine"),x=R(n,"box"),S=R(n,"addon"),w=g=>{let _=u(g,"maintenance");if(_&&n.states[_]?.state==="on")return["brown","maintenance"];if(g.kind==="machine"){let G=s(n,g,"machine_state")?.state??"unknown";return[P(G),G]}if(g.kind==="addon"){let G=s(n,g,"addon_status")?.state??"unknown";return[P(G),G]}let F=s(n,g,"box_health")?.state,U=s(n,g,"box_state")?.state;return F&&P(F)!=="ok"&&P(F)!=="off"?[P(F),F]:[P(U??F),U??F??"unknown"]},y=[...p,...x,...S].filter(g=>["bad","warn"].includes(w(g)[0])).length,l=!L&&!V&&!M&&!y,N=g=>{let[_,F]=w(g);return r`<button class="pill ${_} ${this.selected===g.id?"sel":""}"
        @click=${()=>this.selected=this.selected===g.id?void 0:g.id}>
        <span class="dot ${_}"></span><span class="pn">${g.name}</span><span class="ps">${F}</span></button>`},c=[...p,...x,...S].find(g=>g.id===this.selected),f=(g,_)=>_.length?r`<div class="sysgroup"><div class="eyebrow">${g}</div><div class="pills">${_.map(N)}</div></div>`:"";return r`<section class="system glass">
      <div class="sysbar">
        <span class="bubble sm ${l?"accent":"bad"}">${b(l?J5:Y5,"")}</span>
        <span class="grow sysline">${L?r`<b class="bad">Hisho Core isn't answering</b>`:r`<b>${C??"\u2013"} of ${H}</b> machines up${a?r` <span class="muted">(${a} parked)</span>`:""}${V?r`, <b class="bad">${V} faulted</b>`:""} ·
          Sync ${M?r`<b class="bad">has a problem</b>`:"OK"}${t?` \xB7 ${t} conflict files`:""}${y?r` · <b class="warnc">${y} need${y===1?"s":""} a look</b>`:""}${i?` \xB7 ${i} job${i>1?"s":""} running`:""}`}</span>
        ${o?r`<button class="act ${d?"brown":""}" @click=${()=>W(this,n,o,!d,d?void 0:"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.")}>${b(y1,"")}${d?"End fleet maintenance":"Fleet maintenance"}</button>`:""}
        <button class="more" @click=${()=>k5("machines")}>Machines ${b(P5,"")}</button>
      </div>
      <div class="sysgrid">${f("Machines",p)}${f("Devices",x)}${f("Add-ons",S)}</div>
      ${c?r`<div class="drawer">
        <button class="close" title="Close" @click=${()=>this.selected=void 0}>${b(W5,"")}</button>
        ${c.kind==="machine"?r`<hisho-machine-card .hass=${n} .config=${{type:"custom:hisho-machine-card",machine:c.name,embedded:!0}}></hisho-machine-card>`:r`<hisho-device-card .hass=${n} .config=${{type:"custom:hisho-device-card",device:c.name,embedded:!0}}></hisho-device-card>`}
      </div>`:""}
    </section>`}summary(H,C,V,L,M,t){if(H)return"Hisho Core isn't answering Home Assistant, so what you see here may be out of date.";let i=(a,p,x=p+"s")=>`${a} ${a===1?p:x}`,o=[],d=C-V;V?o.push(d?`${i(V,"urgent thing")} and ${d} more need you`:`${i(V,"urgent thing")} needs you`):C&&o.push(`${i(C,"thing")} need${C===1?"s":""} your answer`),t&&o.push(`${i(t,"project")} waiting on you`),L&&o.push(`${i(L,"to-do")} left today`);let n=o.length?o.join(", ").replace(/^\w/,a=>a.toUpperCase())+".":"Nothing needs you right now.";return M?`${n} Hisho is working on ${i(M,"thing")} for you.`:n}};function r0(e,H){if(!T(e))return["off","no data"];let C=e.attributes.state??"";if(C==="probe-error")return["off","no data"];if(e.attributes.kind==="scheduled"){if(e.state==="on"){let V=e.attributes.last_run?new Date(e.attributes.last_run).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:H||void 0}):"";return["ok",V?`ok \xB7 ran ${V}`:C==="waiting-for-first-run"?"waiting for its first run":"ok"]}return C.startsWith("missed")?["bad","missed"]:C==="not-scheduled"?["warn","not scheduled"]:["bad","failed"]}return e.state==="on"?["ok","running"]:["bad",C||"stopped"]}var X1=class extends Z{static getStubConfig(H){return{type:"custom:hisho-machine-card",machine:(H?Object.values(H.devices??{}).find(V=>V.model&&V.via_device_id):void 0)?.name??""}}setConfig(H){if(!H?.machine)throw new Error("Say which machine: machine: <name>");super.setConfig(H)}body(){let H=this.hass,C=f1(H,this.config.machine,"machine");if(!C)return r`<ha-card><div class="empty">No Hisho machine named ${this.config.machine}.</div></ha-card>`;let V=s(H,C,"machine_state"),L=V?.attributes.machine??C.name,M=D(H),t=V?.attributes.power??[],i=V?.attributes.items??[],o=t1(H,C,"unit"),d=t1(H,C,"restart_unit"),n=t1(H,C,"service"),a=u(C,"maintenance"),p=(c,f)=>{let g=s(H,C,c);return T(g)?r`<div class="row spread kvrow"><span class="muted">${f}</span>
        <span>${g.state}${g.attributes.unit_of_measurement?" "+g.attributes.unit_of_measurement:""}</span></div>`:""},x=s(H,C,"online")?.state==="on",S=M3(C),w=P(V?.state),y=U1(H,C),l=D2(H,C),N=r3.map(([c,f])=>[c,X(s(H,C,f)?.state)]).filter(c=>c[1]!==void 0);return this.frame(r`<div class="mcard"><div class="mleft">
      <div class="mhead" style="margin-bottom:14px">
        <span class="bubble ${x?w==="ok"?"accent":w:"off"}">${b(e3(C),"")}</span>
        <span class="grow"><span class="name">${this.config.title??C.name}</span>
          ${V?.attributes.role?r`<span class="muted ellipsis sub">${V.attributes.role}</span>`:""}</span>
        <span class="chip ${w}">${V?.state??"unknown"}</span>
      </div>
      ${N.length?r`<div class="rings" style="margin-bottom:12px;max-width:420px">${N.map(([c,f])=>$2(c,f))}</div>`:""}
      ${y.length?r`<div class="detail" style="color:var(--hisho-warn);margin-bottom:8px">⚠ ${y.join(" \xB7 ")}</div>`:""}
      ${l.claude?r`<div class="row spread kvrow"><span class="muted">Claude</span><span>${l.claude}</span></div>`:""}
      ${l.apps?r`<div class="row spread kvrow"><span class="muted">Most memory</span><span style="text-align:right">${l.apps}</span></div>`:""}
      ${p("load","Load")}
      ${p("awake","Parking")} ${p("jobs_running","Jobs running")} ${p("jobs_queued","Jobs queued")}
      ${p("containers_running","Containers")} ${p("sync_connected","Sync")}
      <div class="row" style="margin-top:8px">
        ${t.includes("wake")&&M.has("machine.wake")?r`<button class="act" @click=${()=>O(this,H,"machine.wake",L)}>${b(T2,"")}Wake</button>`:""}
        ${t.includes("park")&&M.has("machine.park")?r`<button class="act danger" @click=${()=>O(this,H,"machine.park",L,{},`Park ${C.name}? It powers off until something needs it.`)}>${b(F2,"")}Park</button>`:""}
        ${a?r`<button class="act ${H.states[a]?.state==="on"?"brown":""}" @click=${()=>{let c=H.states[a]?.state==="on";W(this,H,a,!c,c?void 0:`Put ${C.name} in maintenance? Its alerts are held and its VM shuts down.`)}}>${b(y1,"")}${H.states[a]?.state==="on"?"End maintenance":"Maintenance"}</button>`:""}
      </div>
      ${S?r`<div class="eyebrow" style="margin-top:18px">${S[1]} · last 24 hours</div>
        <hisho-spark .hass=${H} .entity=${S[0]} .min=${0} .max=${100} style="height:56px"></hisho-spark>`:""}
      </div><div class="mright">
      ${n.length||o.length?r`<div class="eyebrow">Services</div>`:""}
      <ul class="list">
        ${n.map(c=>{let[f,g]=r0(c,H.config?.time_zone);return r`<li><div class="row spread"><span>${i1(c,C)}</span>
          <span class="chip ${f}" title=${c.attributes.state??""}>${g}</span></div></li>`})}
        ${o.map(c=>{let f=i1(c,C),g=d.find(F=>i1(F,C)===`Restart ${f}`),_=c.state;return r`<li><div class="row spread"><span>${f}</span><span class="row">
            ${T(c)?r`<button class="act ${c.state==="on"?"danger":""}" @click=${()=>W(this,H,c.entity_id,c.state!=="on",c.state==="on"?`Stop ${f} on ${C.name}?`:void 0)}>
              ${c.state==="on"?"Stop":"Start"}</button>`:r`<span class="muted">${_}</span>`}
            ${g?r`<button class="act" @click=${()=>N1(this,H,g.entity_id)}>Restart</button>`:""}
          </span></div></li>`})}
      </ul>
      ${i.length?r`<div class="eyebrow" style="margin-top:18px">From add-ons</div>`:""}
      <ul class="list">${i.map(c=>r`<li>
        <div class="row spread"><span>${c.name}</span><span class="chip ${P(c.state)}">${c.state}</span></div>
        ${c.facts?.length?r`<div class="detail">${c.facts.join(" \xB7 ")}</div>`:""}
        ${M.has("device.press")&&c.actions?.length?r`<div class="row">${c.actions.map(f=>Y1(H,f)??r`
          <button class="act ${f.danger?"danger":""}" @click=${()=>O(this,H,"device.press",c.addon,{entry:c.entry,item:c.id,action:f.id},f.danger?`${f.label}: ${c.name} on ${C.name}?`:f.setup?f.confirm:void 0)}>${f.label}</button>`)}</div>`:""}
      </li>`)}</ul>
    </div></div>
      <button class="link" style="margin-top:12px;font-size:0.86em" @click=${()=>V&&$(this,V.entity_id)}>History…</button>`)}};var t0={critical:"bad",decision:"decide",warn:"warn",info:"off"},i0=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94"];function o0(e){return i0[e-1]??String(e)}function a0(e){return!e||e.off||!/not answer|not responding|unreachable|offline|is down|stopped reporting|not reachable/i.test(e.title??"")?"":e.entry||(e.machine&&!String(e.machine).startsWith("addon:")?e.machine:"")}var C2=class extends Z{static{this.styles=[B,k`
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
  `]}static{this.properties={...Z.properties,items:{state:!0},showDone:{state:!0},expanded:{state:!0},showAll:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-needs-you-card"}}constructor(){super(),this.items=[],this.showDone=!1,this.expanded=new Set,this.showAll=!1}updated(H){super.updated(H);let C=u(h(this.hass),"needs_you"),V=C?this.hass.states[C]?.last_changed+"|"+this.hass.states[C]?.state:void 0;C&&V!==this.seen&&(this.seen=V,this.hass.callWS({type:"todo/item/list",entity_id:C}).then(L=>this.items=L.items??[]).catch(()=>this.items=[]))}autoFix(){let H=u(h(this.hass),"auto_fix"),C=H?this.hass.states[H]:void 0;if(!H||!C)return"";let V=C.state==="on";return r`<div class="tile" style="margin-bottom:8px"><span class="row spread">
        <span><b>Hisho fixes things on its own:</b> <b style="color:var(${V?"--hisho-ok":"--hisho-warn"})">${V?"On":"Paused"}</b>
          <div class="muted">${V?"Hisho starts a thread on each of its own items.":"Alerts and notifications still come in; nothing is fixed without you."}</div></span>
        <button class="act" @click=${()=>W(this,this.hass,H,!V)}>${V?"Pause":"Turn on"}</button></span></div>`}body(){let H=this.hass,C=h(H),V=s(H,C,"needs_you_count")?.attributes.alerts??[],L=new Map(V.map(p=>[p.id,p.severity])),M=new Map(V.map(p=>[p.id,p])),t=V.filter(p=>p.severity==="decision"&&/asks to connect/.test(p.title)),i=this.items.filter(p=>this.showDone||p.status==="needs_action"),o=this.items.filter(p=>p.status==="completed").length,d=this.config.limit??50,n=this.showAll?i:i.slice(0,d),a=D(H);return this.frame(r`
      <div class="head">${this.heading("Needs you")}
        <span class="row">${i.length?r`<span class="chip ${V.some(p=>p.severity==="critical")?"bad":"warn"} num">${i.filter(p=>p.status==="needs_action").length} open</span>`:""}
        ${o?r`<button class="act" @click=${()=>this.showDone=!this.showDone}>
          ${this.showDone?"Hide":"Show"} ${o} acknowledged</button>`:""}</span></div>
      ${this.autoFix()}
      ${t.map(p=>r`<div class="tile decide" style="margin-bottom:8px"><span class="row"><span class="chip decide">decide</span>
        <span>${p.title}</span></span><span class="muted">Approve it in Hisho's own Needs you (or the phone notification).</span></div>`)}
      ${i.length?"":r`<div class="empty">${b(a1,"")}Nothing needs you right now.</div>`}
      <ol class="brief">${n.map((p,x)=>{let S=L.get(p.uid)??(p.description?.split(":")[0]||"").toLowerCase(),w=p.status==="completed",y=!this.config.compact||this.expanded.has(p.uid),l=w?"off":t0[S]??P(S);return r`<li class="${l}">
          <span class="nth">${o0(x+1)}</span>
          <div class="bodycol">
          <div class="row spread" style="cursor:${this.config.compact?"pointer":"default"}" @click=${()=>this.flip(p.uid)}>
            <span class="grow"><span class="summary ${this.config.compact&&!y?"ellipsis":""}">${p.summary}</span></span>
            <span class="sev ${l}">${w?"acknowledged":S==="critical"?"urgent":""}</span></div>
          ${y&&p.description?r`<div class="detail">${p.description.replace(/^[A-Z]+:\s*/,"")}</div>`:""}
          ${y?this.handled(M.get(p.uid),p.description??""):""}
          ${y&&a.has("alert.ack")?r`<div class="row acts">
            ${!w&&a.has("alert.handle")?this.handleButton(p.uid,M.get(p.uid)):""}
            ${w?r`<button class="act" @click=${()=>this.alert(p.uid,"unack")}>Un-acknowledge</button>`:r`<button class="act primary" @click=${()=>this.alert(p.uid,"ack")}>Acknowledge</button>
                     <button class="act" @click=${()=>this.alert(p.uid,"snooze")}>Snooze 1 h</button>`}
            ${w?"":this.offButton(M.get(p.uid),a)}
            <button class="act" title="Hisho looks into it and tells you what it found. Changes nothing"
              @click=${()=>this.alert(p.uid,"investigate")}>Show me</button>
            <button class="act" @click=${()=>this.alert(p.uid,"notify")}>Send to phone</button>
          </div>`:""}
          </div>
        </li>`})}</ol>
      ${i.length>n.length||this.showAll?r`<button class="link" style="margin-top:6px;font-size:0.86em"
        @click=${()=>this.showAll=!this.showAll}>${this.showAll?"Show fewer":`Show all ${i.length}`}</button>`:""}
    `)}handleButton(H,C){if(!C?.handle||C.handled||C.handling?.thread)return"";let V=C.handling?.status==="running";return r`<button class="act primary" ?disabled=${V} @click=${()=>this.alert(H,"handle")}>${V?C.handling.busy||"Working\u2026":C.handle}</button>`}offButton(H,C){let V=a0(H);return!V||!C.has("maintenance.intentional")?"":r`<button class="act" title="You switched it off: no warning until it answers again"
      @click=${()=>O(this,this.hass,"maintenance.intentional",V,{},`Did you turn ${V} off on purpose? Hisho shows it as off, with no warning, until it answers again. If it stops answering after that, it warns as usual.`)}>I turned it off</button>`}handled(H,C){if(H?.handled){let L=q1(this.hass,"#/approvals"),M=L?r`<a href=${L} target="_blank" rel="noopener">Open in Approvals →</a>`:"";return C.includes(H.handled)?M?r`<div class="detail">${M}</div>`:"":r`<div class="detail" style="color:var(--hisho-warn)">✓ ${H.handled}${M?r` · ${M}`:""}</div>`}let V=H?.handling;return!V||C.includes(V.busy||"\0")||C.includes(V.message||"\0")?"":V.status==="running"?r`<div class="detail">${V.busy||"Working\u2026"} It shows here when it's ready.</div>`:V.status==="failed"?r`<div class="detail" style="color:var(--hisho-crit)">Hisho couldn't do it: ${V.error||"no answer"}</div>`:V.message?r`<div class="detail">${V.message}</div>`:""}flip(H){if(!this.config.compact)return;let C=new Set(this.expanded);C.delete(H)||C.add(H),this.expanded=C}alert(H,C){return O(this,this.hass,`alert.${C}`,H,C==="snooze"?{hours:1}:{})}};function U2(e,H){let C=H??{};return Object.entries(e??{}).map(([V,L])=>{let M=L.endsWith("?"),t=L.replace(/\?$/,""),i=/^list\((.*)\)$/.exec(t);return{key:V,type:i?"list":t,optional:M,choices:i?i[1].split("|").map(o=>o.trim()).filter(Boolean):[],label:C[V]??V.replace(/_/g," ")}})}var z2=e=>e.type==="password"||e.type==="secret",A0=/^[A-Z][A-Z0-9_]{2,127}$/;function Q2(e,H){let C=e.key;if(e.type==="bool")return r`<input type="checkbox" name=${C} .checked=${!!H} />`;if(e.type==="list")return r`<select name=${C}>${e.choices.map(M=>r`<option value=${M} ?selected=${M===H}>${M}</option>`)}</select>`;let V=e.type==="int"||e.type==="port"?"number":e.type==="url"?"url":"text",L=z2(e)?"secret's name, e.g. CLOUDFLARE_EXAMPLE_TOKEN":e.optional?"optional":"";return r`<input type=${V} name=${C} .value=${H??""} placeholder=${L}
    pattern=${z2(e)?"[A-Z][A-Z0-9_]{2,127}":".*"} />`}function j2(e,H,C={}){let V={};for(let L of H){let M=e.elements.namedItem(L.key);if(!M)continue;let t=M instanceof HTMLInputElement&&M.type==="checkbox"?M.checked:M.value.trim();if((L.type==="int"||L.type==="port")&&t!==""&&(t=Number(t)),z2(L)&&t&&!A0.test(t))return{values:V,error:`${L.label}: give the secret's name, not its value (paste values in Hisho's dashboard).`};t!==(C[L.key]??(L.type==="bool"?!1:""))&&(V[L.key]=t)}return{values:V}}var m3=`
  form.settings { display: grid; grid-template-columns: minmax(110px, 38%) 1fr; gap: 6px 10px; align-items: center; margin: 8px 0; }
  form.settings label { color: var(--secondary-text-color); font-size: 0.9em; overflow-wrap: anywhere; }
  form.settings input, form.settings select {
    font: inherit; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--divider-color);
    background: var(--card-background-color); color: var(--primary-text-color); min-width: 0;
  }
  form.settings input[type=checkbox] { justify-self: start; }
  form.settings .full { grid-column: 1 / -1; display: flex; gap: 8px; justify-content: flex-end; }
  .error { color: var(--error-color, #db4437); font-size: 0.9em; }
`;var n0=(e,H)=>D(e).has(H),H2=class extends Z{static{this.properties={...Z.properties,error:{state:!0}}}static{this.styles=[B,k`${F1(m3)}`]}static getStubConfig(){return{type:"custom:hisho-device-card",device:""}}setConfig(H){if(!H?.device)throw new Error("Say which device: device: <name>");super.setConfig(H)}body(){let H=f1(this.hass,this.config.device,"box")??f1(this.hass,this.config.device,"addon");return H?H.kind==="addon"?this.addon(H):this.box(H):r`<ha-card><div class="empty">No Hisho device named ${this.config.device}.</div></ha-card>`}maintenance(H,C){let V=u(H,"maintenance");if(!V)return"";let L=this.hass.states[V]?.state==="on";return r`<button class="act ${L?"":"danger"}" @click=${()=>W(this,this.hass,V,!L,L?void 0:`Put ${C} in maintenance? Its alerts are held.`)}>
      ${L?"End maintenance":"Maintenance"}</button>`}box(H){let C=this.hass,V=s(C,H,"box_state"),L=s(C,H,"box_health"),M=D(C);return this.frame(r`
      <div class="head"><div class="title">${this.config.title??H.name}</div>
        <span class="row"><span class="chip ${P(V?.state)}">${V?.state??"unknown"}</span>
          <span class="chip ${P(L?.state)}">${L?.state??"unknown"}</span></span></div>
      ${L?.attributes.summary?r`<div class="detail">${L.attributes.summary}</div>`:""}
      <ul class="list" style="margin-top:10px">${t1(C,H,"box_item").map(t=>{let i=t.attributes;return r`<li>
          <div class="row spread"><span class="name" @click=${()=>$(this,t.entity_id)}>${i1(t,H)}</span>
            <span class="chip ${P(t.state)}">${T(t)?t.state:"unavailable"}</span></div>
          ${i.facts?.length?r`<div class="detail">${i.facts.join(" \xB7 ")}</div>`:""}
          ${M.has("device.press")&&i.actions?.length?r`<div class="row">${i.actions.map(o=>Y1(C,o)??r`
            <button class="act ${o.danger?"danger":""}" @click=${()=>O(this,C,"device.press",i.addon,{entry:i.entry,item:i.item_id,action:o.id},o.danger?`${o.label}: ${i1(t,H)} on ${H.name}?`:o.setup?o.confirm:void 0)}>${o.label}</button>`)}</div>`:""}
        </li>`})}</ul>
      <div class="row" style="margin-top:8px">${this.maintenance(H,H.name)}</div>
    `)}addon(H){let C=this.hass,V=s(C,H,"addon_status"),L=u(H,"addon_enabled"),M=V?.attributes??{},t=D(C);return this.frame(r`
      <div class="head"><div class="title">${this.config.title??H.name}</div>
        <span class="chip ${P(V?.state)}">${V?.state??"unknown"}</span></div>
      <div class="muted">${[M.kind,M.version&&"v"+M.version,M.host&&"on "+M.host].filter(Boolean).join(" \xB7 ")}</div>
      ${M.problems?.length?r`<ul class="list" style="margin-top:8px">${M.problems.map(i=>r`<li><span class="detail">${i}</span></li>`)}</ul>`:""}
      ${M.resting?.length?r`<ul class="list" style="margin-top:8px">${M.resting.map(i=>r`<li><span class="muted">💤 ${i.entry}: ${i.kind==="asleep"?"asleep":"off on purpose"}${i.since?` since ${new Date(i.since).toLocaleTimeString([],{weekday:"short",hour:"numeric",minute:"2-digit"})}`:""}</span></li>`)}</ul>`:""}
      <div class="row" style="margin-top:10px">
        ${t.has("addon.run")?(M.actions??[]).map(i=>r`<button class="act ${i.danger?"danger":""}"
          @click=${()=>O(this,C,"addon.run",M.addon,{action:i.id},i.danger?`${i.label} (${H.name})?`:void 0)}>${i.label}</button>`):""}
        ${this.maintenance(H,H.name)}
        ${L?r`<button class="act ${C.states[L]?.state==="on"?"danger":""}" @click=${()=>{let i=C.states[L]?.state==="on";W(this,C,L,!i,i?`Turn ${H.name} off? Hisho stops running it.`:void 0)}}>${C.states[L]?.state==="on"?"Turn off":"Turn on"}</button>`:""}
      </div>
      ${t.has("addon.config")?this.settings(M):""}
    `)}settings(H){let C=this.hass,V=H.settings??{},L=U2(V.schema,{}),M=U2(V.entry_schema,V.entry_form),t=V.entries??[];if(!L.length&&!M.length)return"";let i=async d=>{d.preventDefault();let{values:n,error:a}=j2(d.target,L,V.options??{});this.error=a??"",!(a||!Object.keys(n).length)&&await O(this,C,"addon.config",H.addon,{settings:n})},o=async(d,n)=>{d.preventDefault();let a=d.target.closest("form"),p=a.elements.namedItem("__entry").value.trim(),{values:x,error:S}=j2(a,M);this.error=S??(p?"":"Give the entry a name."),!this.error&&await O(this,C,n?"addon.test":"addon.entry",H.addon,{entry:p,settings:x})};return r`<details style="margin-top:12px"><summary class="muted">Settings</summary>
      ${this.error?r`<div class="error">${this.error}</div>`:""}
      ${L.length?r`<form class="settings" @submit=${i}>
        ${L.map(d=>r`<label>${d.label}</label>${Q2(d,(V.options??{})[d.key])}`)}
        <div class="full"><button class="act" type="submit">Save</button>
          ${n0(C,"addon.apply")?r`<button class="act" type="button" @click=${()=>O(this,C,"addon.apply",H.addon)}>Apply on its machine</button>`:""}</div>
      </form>`:""}
      ${M.length?r`<div class="muted" style="margin-top:8px">${V.entry_label??"Entries"}</div>
        <ul class="list">${t.map(d=>r`<li><div class="row spread"><span>${d}</span>
          <button class="act danger" @click=${()=>O(this,C,"addon.entry",H.addon,{entry:d,settings:{_remove:!0}},`Remove ${d} from ${H.addon}?`)}>Remove</button></div></li>`)}</ul>
        <form class="settings" @submit=${d=>o(d,!1)}>
          <label>Name</label><input name="__entry" placeholder="a short name" />
          ${M.map(d=>r`<label>${d.label}</label>${Q2(d,void 0)}`)}
          <div class="full"><button class="act" type="button" @click=${d=>o(d,!0)}>Test</button>
            <button class="act" type="submit">Add or replace</button></div>
        </form>`:""}
    </details>`}};var d0={running:p1,queued:b1,routed:b1,failed:$5,done:a1},V2=class extends Z{static getStubConfig(){return{type:"custom:hisho-jobs-card"}}body(){let H=this.hass,C=s(H,h(H),"jobs_active")?.attributes.jobs??[],V=D(H),L=this.config.limit??10;return this.frame(r`
      <div class="head">${this.heading("Jobs")}
        ${V.has("jobs.reap")?r`<button class="act" @click=${()=>O(this,H,"jobs.reap")}>Fail stuck jobs</button>`:""}</div>
      ${C.length?"":r`<div class="empty">${b(a1,"")}No jobs.</div>`}
      <ul class="list">${C.slice(0,L).map(M=>{let t=["queued","routed","running"].includes(M.status),i=P(M.status);return r`<li class="item bubbled ${i}">
          <span class="bubble sm ${i==="ok"?"accent":i}">${b(d0[M.status]??z5,"")}</span>
          <div class="bodycol">
          <div class="row spread"><span class="ellipsis">${M.kind}${M.worker?r` <span class="muted">on ${M.worker}</span>`:""}</span>
            <span class="row" style="flex-wrap:nowrap">
            ${t&&V.has("job.cancel")?r`<button class="act danger" @click=${()=>O(this,H,"job.cancel",M.id,{},`Cancel this ${M.kind} job?`)}>Cancel</button>`:""}
            ${M.status==="failed"&&V.has("job.retry")?r`<button class="act" @click=${()=>O(this,H,"job.retry",M.id)}>Retry</button>`:""}
            ${!t&&V.has("job.clear")?r`<button class="act" @click=${()=>O(this,H,"job.clear",M.id)}>Clear</button>`:""}
            <span class="chip ${P(M.status)}">${M.status}</span></span></div>
          ${M.reason?r`<div class="detail">${M.reason}</div>`:""}
          </div>
        </li>`})}</ul>
      ${C.length>L?r`<div class="muted" style="margin-top:6px">${C.length-L} more on the Projects page</div>`:""}
    `)}},L2=class extends Z{static getStubConfig(){return{type:"custom:hisho-projects-card"}}body(){let H=this.hass,C=s(H,h(H),"projects_active")?.attributes.projects??[],V=D(H),L=t=>!!t.asks?.length||!["","claude","hisho"].includes(String(t.waiting_on??"").toLowerCase()),M=C.filter(t=>t.status==="active").sort((t,i)=>Number(L(i))-Number(L(t)));return this.frame(r`
      <div class="head">${this.heading("Projects")}<span class="muted">${M.length} active</span></div>
      <ul class="list">${M.slice(0,this.config.limit??20).map(t=>r`<li>
        <div class="row spread"><span class="ellipsis">${t.title}${t.company?r` <span class="muted">${t.company}</span>`:""}</span>
          ${L(t)?r`<span class="chip warn">waiting on you</span>`:""}</div>
        ${t.asks?.length?r`<div class="detail">${t.asks.join(`
`)}</div>`:t.next?r`<div class="detail">Next: ${t.next}</div>`:""}
        <div class="row">
          ${V.has("project.open")?r`<button class="act" @click=${()=>O(this,H,"project.open",t.name)}>Open</button>`:""}
          ${V.has("project.archive")?r`<button class="act danger" @click=${()=>O(this,H,"project.archive",t.name,{},`Archive ${t.title}? Nothing is deleted; it can be restored.`)}>Archive</button>`:""}
        </div>
      </li>`)}</ul>
    `)}};var e2=class extends Z{static getStubConfig(){return{type:"custom:hisho-store-card"}}body(){let H=this.hass,C=s(H,h(H),"addon_updates"),V=C?.attributes.store??[],L=C?.attributes.repositories??[],M=D(H);if(!M.has("store.install")&&!M.has("store.update"))return r`<ha-card><div class="head">${this.heading("Add-on store")}</div>
        <div class="empty">Hisho does not let this Home Assistant change its add-ons.</div></ha-card>`;let t=[...V].sort((i,o)=>+!!o.update_available-+!!i.update_available||+!!o.installed-+!!i.installed||String(i.title).localeCompare(String(o.title)));return r`<ha-card>
      <div class="head">${this.heading("Add-on store")}<span class="muted">${V.filter(i=>i.installed).length} installed</span></div>
      <ul class="list">${t.map(i=>r`<li>
        <div class="row spread"><span>${i.title}</span>
          <span class="chip ${i.update_available?"warn":i.installed?"ok":"off"}">${i.update_available?i.installed_version===i.version?`v${i.version} \xB7 update available`:`${i.installed_version} \u2192 ${i.version}`:i.installed?`v${i.installed_version}`:`v${i.version}`}</span></div>
        ${i.description?r`<div class="detail">${i.description}</div>`:""}
        <div class="row">
          ${!i.installed&&M.has("store.install")?r`<button class="act" @click=${()=>O(this,H,"store.install",i.name)}>Install</button>`:""}
          ${i.update_available&&M.has("store.update")?r`<button class="act" @click=${()=>O(this,H,"store.update",i.name,{host:i.host??""})}>Update</button>`:""}
          ${i.installed&&i.previous&&M.has("store.rollback")?r`<button class="act danger" @click=${()=>O(this,H,"store.rollback",i.name,{host:i.host??""},`Roll ${i.title} back to the version before? Its settings are kept.`)}>Roll back</button>`:""}
          ${i.installed&&M.has("store.remove")?r`<button class="act danger" @click=${()=>O(this,H,"store.remove",i.name,{host:i.host??""},`Remove ${i.title}? Its settings are kept; install it again any time.`)}>Remove</button>`:""}
        </div></li>`)}</ul>
      <div class="title" style="margin-top:14px;font-size:1em">Repositories</div>
      <ul class="list">${L.map(i=>r`<li><div class="row spread">
        <span>${i.name}${i.listed==="store"?r` <span class="muted">store</span>`:""}</span>
        <span class="row">
          ${M.has("repository.update")?r`<button class="act" @click=${()=>O(this,H,"repository.update",i.url)}>Update</button>`:""}
          ${i.listed!=="store"&&M.has("repository.remove")?r`<button class="act danger" @click=${()=>O(this,H,"repository.remove",i.url,{},`Remove the repository ${i.name}?`)}>Remove</button>`:""}
        </span></div></li>`)}</ul>
      ${M.has("repository.add")?r`<form class="row" style="margin-top:8px" @submit=${i=>{i.preventDefault();let o=i.target.elements.namedItem("url");o.value.trim()&&O(this,H,"repository.add",o.value.trim()).then(()=>o.value="")}}><input name="url" placeholder="https://github.com/you/hisho-addon-name" style="flex:1;font:inherit;padding:4px 6px;
        border-radius:6px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)" />
        <button class="act" type="submit">Add repository</button></form>`:""}
    </ha-card>`}};var M2=class extends Z{static{this.styles=[B,k`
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
  `]}static getStubConfig(){return{type:"custom:hisho-pulse-card"}}getGridOptions(){return{columns:"full",min_columns:6}}body(){let H=this.hass,C=h(H),V=R(H,"machine"),L=s(H,C,"machines_online"),M=s(H,C,"machines_faulted"),t=s(H,C,"needs_you_count"),i=t?.attributes.alerts??[],o=i.filter(l=>l.severity==="critical").length,d=s(H,C,"jobs_active")?.attributes.jobs??[],n=d.filter(l=>["queued","routed","running"].includes(l.status)).length,a=d.filter(l=>l.status==="failed").length,p=s(H,C,"sync_conflicts"),x=T(L)?Number(L.state):void 0,S=T(M)?Number(M.state):0,w=T(p)?Number(p.state)||0:void 0,y=(l,N,c,f,g,_,F,U="var(--hisho-accent-text)",G)=>r`
      <div class="lt ${l}" @click=${()=>F&&$(this,F)}>
        <div class="top"><div><div class="lv">${N}${c?r`<small>${c}</small>`:""}</div>
          <div class="ll">${f}</div><div class="ls">${g}</div></div>
          <span class="bubble ${l==="ok"?"accent":l||"brown"}">${b(_,"")}</span></div>
        ${F?r`<hisho-spark .hass=${H} .entity=${F} .min=${0} .max=${G}
          .tone=${l==="bad"?"var(--hisho-crit)":U}></hisho-spark>`:""}
      </div>`;return this.frame(r`<div class="live">
      ${y(S?"bad":x===V.length?"ok":"",x??"\u2013",`/${V.length}`,"Machines online",S?`${S} faulted`:V.length-(x??0)?`${V.length-(x??0)} parked or off`:"All up",G1,L?.entity_id,void 0,V.length)}
      ${y(o?"bad":i.length?"warn":"ok",i.length,"","Needs you",o?`${o} critical`:i.length?"Nothing critical":"All clear",R5,t?.entity_id,"var(--hisho-brown-text)")}
      ${y(a?"warn":"ok",n,"","Jobs running",a?`${a} failed`:`${d.length} recent`,p1,u(C,"jobs_active"))}
      ${y(w?"warn":"ok",w??"\u2013","","Sync conflicts",w?"Files to sort out":"None",w?j5:E5,p?.entity_id,"var(--hisho-brown-text)")}
    </div>`)}},r2=class extends Z{static{this.styles=[B,k`
    .ln { padding: 7px 0 0; cursor: pointer; }
    .ln .top { display: flex; justify-content: space-between; gap: 10px; font-size: 0.95em; color: var(--hisho-text-2); }
    .ln .v { font-family: var(--hisho-mono); color: var(--hisho-text); }
    .ln .bar { position: relative; height: 1px; margin: 8px 0 6px; background: var(--hisho-line); }
    .ln .bar span { position: absolute; left: 0; top: -1px; height: 2px; background: var(--hisho-text); }
    .ln.warn .bar span { background: var(--hisho-warn); } .ln.bad .bar span { background: var(--hisho-crit); }
  `]}static getStubConfig(){return{type:"custom:hisho-load-card"}}body(){let H=this.hass,C=[];for(let L of R(H,"machine"))if(s(H,L,"online")?.state==="on")for(let[M,t]of/gpu/i.test(L.model)?[["gpu_usage","GPU"],["memory_usage","memory"]]:[["memory_usage","memory"]]){let i=s(H,L,M),o=X(i?.state);if(i&&o!==void 0){C.push([L,t,o,i.entity_id]);break}}C.sort((L,M)=>M[2]-L[2]);let V=C.slice(0,this.config.limit??4);return this.frame(r`${this.heading("Load")}
      ${V.length?V.map(([L,M,t,i])=>r`<div class="ln ${t>=95?"bad":t>=80?"warn":""}"
          @click=${()=>$(this,i)}>
        <div class="top"><span>${_2(L.name)} ${M}</span><span class="v">${Math.round(t)}%</span></div>
        <div class="bar"><span style="width:${t}%"></span></div></div>`):r`<div class="empty">No running machine reports its load.</div>`}`)}};function K2(e,H=Date.now()){let C=e?Date.parse(e):NaN;if(Number.isNaN(C))return"";let V=Math.max(0,Math.round((H-C)/6e4));return V<60?`${V} min ago`:V<2880?`${Math.round(V/60)} h ago`:`${Math.round(V/1440)} days ago`}function v3(e,H){return H?o1(e,new Date(H)).time:""}function l3(e){return e?{dashboard:"the dashboard",timer:"its timer",cli:"the command line"}[e]??e:"something Hisho didn't record"}function p0(e,H,C=Date.now()){let V=Object.entries(H.open_on??{});if(V.length){let t=V.map(([i,o])=>`by ${l3(o.by)} on ${i}`).join("; ");return`${H.always?"Until you end it":`Claude acts without asking until ${v3(e,H.until)}`}, opened ${t}`}let L=(H.recent??[])[0];if(!L||!L.started)return"Claude asks first";let M=Number(L.commands_total)||0;return`Claude asks first. Last window: ${L.machine}, ${K2(L.started,C)} by ${l3(L.by)}, ${M} tool${M===1?"":"s"} run (listed on Hisho's dashboard)`}var t2=class extends Z{static{this.styles=[B,k`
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
  `]}static getStubConfig(){return{type:"custom:hisho-setup-card"}}getGridOptions(){return{columns:"full",min_columns:6}}async pressKey(H,C){H.stopPropagation();let V=u(h(this.hass),C);V&&await N1(this,this.hass,V)}body(){let H=this.hass,C=h(H),V=(n,a,p,x,S,w,y)=>r`
      <div class="lt ${n}" @click=${()=>w&&$(this,w)}>
        <div class="top"><div><div class="lv">${a}</div><div class="ll">${p}</div></div>
          <span class="bubble ${n==="ok"?"accent":n||"brown"}">${b(S,"")}</span></div>
        <div class="ls">${x}</div>${y??""}
      </div>`,L=[],M=s(H,C,"souko_check");if(M){let n=(M.attributes.checks??[]).filter(x=>x.ok===!1),a=M.state,p=u(C,"check_souko")?r`<button class="go" ?disabled=${a==="running"}
        @click=${x=>this.pressKey(x,"check_souko")}>Check now</button>`:"";L.push(V(a==="problems"?"bad":a==="passed"?"ok":"",a==="passed"?"All passed":a==="problems"?`${n.length} to look at`:a==="running"?"Checking\u2026":"Not run","Check my Souko",a==="problems"?n.map(x=>x.name).join(", "):K2(M.attributes.at),a==="problems"?N5:I5,M.entity_id,p))}let t=s(H,C,"backup_last_good");if(t){let n=T(t)?t.state:void 0,a=n?(Date.now()-Date.parse(n))/36e5:1/0;L.push(V(a>48?"bad":a>26?"warn":"ok",n?K2(n):"Never","Last good backup",t.attributes.ok===!1?`Last try failed: ${t.attributes.error??"see Hisho"}`:"Hisho's state, nightly",F5,t.entity_id))}let i=s(H,C,"approvals_waiting");if(T(i)){let n=Number(i.state)||0,a=(i.attributes.approvals??[])[0];L.push(V(n?"warn":"ok",n,"Approvals waiting",n?`${a?.title??""}${n>1?` and ${n-1} more`:""} (decide on Hisho's dashboard)`:"Nothing to decide",V3,i.entity_id))}let o=s(H,C,"logins_not_in_vault");if(T(o)){let n=Number(o.state)||0,a=(o.attributes.logins??[]).filter(p=>(p.waiting??[]).length);L.push(V(n?"warn":"ok",n,"Logins not in the vault",n?a.map(p=>p.title).join(", "):"Every login is saved",X5,o.entity_id))}let d=s(H,C,"trust_window");if(d){let n=d.state==="on",a=n&&u(C,"trust_end")?r`<button class="go" @click=${x=>this.pressKey(x,"trust_end")}>End now</button>`:"",p=n&&!d.attributes.open_on?d.attributes.always?"Until you end it":`Claude acts without asking until ${v3(H,d.attributes.until)}`:p0(H,d.attributes);L.push(V(n?"warn":"ok",n?"Open":"Closed","Trust window",p,n?C3:H3,d.entity_id,a))}return L.length?this.frame(r`<div class="live">${L}</div>`):r``}};function x3(e,H){if(!e)return"";let C={month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"};try{return new Date(e).toLocaleString("en-US",{...C,timeZone:H||void 0})}catch{return new Date(e).toLocaleString("en-US",C)}}var i2=class extends Z{constructor(){super();this.timezone=null;this.keepDays=30;this.loaded=!1;this.list=[],this.open=null,this.transcript=null,this.person="",this.error="",this.loading=!1,this.sending=null}static{this.properties={...Z.properties,list:{state:!0},open:{state:!0},transcript:{state:!0},person:{state:!0},error:{state:!0},loading:{state:!0},sending:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-conversations-card"}}updated(C){super.updated(C),!this.loaded&&this.hass&&h(this.hass)&&this.hass.user?.is_admin!==!1&&(this.loaded=!0,this.load())}ws(C){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...C,...V})}async load(){this.loading=!0;try{let C=await this.ws({type:"hisho/conversations/list",limit:this.config.limit??200});this.list=C.conversations??[],this.timezone=C.timezone??null,this.keepDays=C.keep_days??30,this.error=""}catch(C){this.error=C?.code==="unauthorized"?"Only Home Assistant administrators can see these.":`Couldn't load them: ${C?.message??C}`}finally{this.loading=!1}}async toggle(C){if(this.open===C){this.open=null;return}this.open=C,this.transcript=null;try{this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:C})}catch(V){this.open=null,this.error=`Couldn't open it: ${V?.message??V}`}}async forget(C){let V=C.person?`${C.person}'s`:"this";if(await j(this,`Delete ${V} conversation "${C.title??""}"? It can't be brought back.`))try{await this.ws({type:"hisho/conversations/delete",conversation_id:C.session_id}),this.list=this.list.filter(L=>L.session_id!==C.session_id),this.open===C.session_id&&(this.open=null)}catch(L){this.error=`Couldn't delete it: ${L?.message??L}`}}mine(C){return!!C.person_id&&C.person_id===this.hass.user?.id}async send(C,V){let L=V.elements.namedItem("text"),M=L.value.trim();if(!(!M||this.sending)){this.sending=M,this.error="";try{await this.ws({type:"hisho/conversations/continue",conversation_id:C.session_id,text:M}),L.value="",this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:C.session_id}),this.load()}catch(t){this.error=`Couldn't continue it: ${t?.message??t}`}finally{this.sending=null}}}continueBox(C){if(!this.transcript)return"";if(!this.mine(C))return r`<div class="muted">Only ${C.person??"the person who had it"} can continue this conversation.</div>`;let V=(this.transcript.messages??[]).filter(M=>M.role==="assistant"),L=String(V[V.length-1]?.text??"").trim().endsWith("?");return r`<form class="go-on" @submit=${M=>{M.preventDefault(),this.send(C,M.target)}}>
      <textarea name="text" rows="2" ?disabled=${!!this.sending} aria-label="Continue"
        placeholder=${L?"Hisho asked you something: answer it here":"Continue this conversation"}
        @keydown=${M=>{M.key==="Enter"&&!M.shiftKey&&(M.preventDefault(),this.send(C,M.target.form))}}></textarea>
      <button class="act" type="submit" ?disabled=${!!this.sending}>${this.sending?"Asking\u2026":"Continue"}</button>
    </form>`}source(C){return[C.person??"someone",C.area].filter(Boolean).join(" \xB7 ")+(C.via==="service"?" (automation)":"")}messages(){let C=this.transcript;return C?r`<div class="talk">${(C.messages??[]).map(V=>V.role==="user"?r`<div class="q"><span class="muted">${x3(V.at,this.timezone)}${V.area?` \xB7 ${V.area}`:""}</span>
          <div class="text">${V.text}</div></div>`:r`<div class="a ${V.ok===!1?"failed":""}"><div class="text">${V.text||V.error||"(no answer)"}</div>
          <span class="muted">${[V.model,V.seconds!==void 0?`${V.seconds} s`:"",V.ok===!1&&V.error?V.error:""].filter(Boolean).join(" \xB7 ")}</span></div>`)}
      ${this.sending?r`<div class="q"><div class="text">${this.sending}</div></div>
        <div class="a"><div class="text">Hisho is thinking…</div></div>`:""}</div>`:r`<div class="empty">Loading…</div>`}body(){let C=[...new Set(this.list.map(L=>L.person??"someone"))].sort(),V=this.person?this.list.filter(L=>(L.person??"someone")===this.person):this.list;return this.frame(r`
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
          ${C.length>1?r`<select aria-label="Person" @change=${L=>this.person=L.target.value}>
            <option value="">Everyone</option>
            ${C.map(L=>r`<option value=${L} ?selected=${L===this.person}>${L}</option>`)}</select>`:""}
          <button class="act" ?disabled=${this.loading} @click=${()=>this.load()}>Refresh</button></span></div>
      ${this.error?r`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>`:""}
      ${!V.length&&!this.loading&&!this.error?r`<div class="empty">
        No conversations with Hisho in the last ${this.keepDays} days.</div>`:""}
      <ul class="list">${V.map(L=>r`<li>
        <div class="row spread open" @click=${()=>this.toggle(L.session_id)}>
          <span class="grow ellipsis"><span class="chev ${this.open===L.session_id?"open":""}">▶</span>
            ${L.title||"(no question)"}</span>
          <span class="muted num" style="flex:none">${x3(L.updated,this.timezone)}</span></div>
        <div class="row spread"><span class="muted ellipsis">${this.source(L)} · ${(L.messages??0)/2|0} Q</span>
          <button class="act danger" @click=${()=>this.forget(L)}>Delete</button></div>
        ${this.open===L.session_id?r`${this.messages()}${this.continueBox(L)}`:""}
      </li>`)}</ul>
      <div class="muted" style="margin-top:8px">Everything people asked Hisho through Home Assistant, kept
        ${this.keepDays} days${this.timezone?r`; times in ${this.timezone.replace(/_/g," ")}`:""}.</div>
    `)}};var q2={working:"Working",waiting:"Answered","needs-ok":"Needs your OK",failed:"Stopped with an error",stopped:"Stopped",new:"Starting"},o2=class extends Z{constructor(){super();this.mainId=null;this.n=0;this.started=!1;this.stickToEnd=!0;this.chat=null,this.events=[],this.threads=[],this.open=null,this.search="",this.error="",this.busy=!1}static{this.properties={...Z.properties,chat:{state:!0},events:{state:!0},threads:{state:!0},open:{state:!0},search:{state:!0},error:{state:!0},busy:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-chat-card"}}shouldUpdate(C){return C.size>1||!C.has("hass")||super.shouldUpdate(C)}connectedCallback(){super.connectedCallback(),this.started&&this.poll()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timer)}updated(C){super.updated(C),!this.started&&this.hass&&h(this.hass)&&this.hass.user?.is_admin!==!1&&(this.started=!0,this.load())}ws(C){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...C,...V})}async load(){try{let[C,V]=await Promise.all([this.ws({type:"hisho/threads/list",kind:"main"}),this.ws({type:"hisho/threads/list",kind:"project"})]);this.threads=V.threads??[];let L=this.mainId===null&&!this.events.length;this.mainId=C.threads?.[0]?.id??null,this.error="",L&&!this.open&&this.show(this.mainId)}catch(C){this.error=`Couldn't reach Hisho: ${C?.message??C}`}}show(C){window.clearTimeout(this.timer),this.events=[],this.n=0,this.chat=null,this.stickToEnd=!0,C&&this.poll(C)}async poll(C=this.chat?.id??this.mainId??""){if(window.clearTimeout(this.timer),!(!C||!this.isConnected)){try{let V=await this.ws({type:"hisho/threads/get",thread_id:C,after:this.n}),{events:L,...M}=V;if((this.open?.id??this.mainId)!==C)return;let t=this.renderRoot?.querySelector(".chat-log");t&&(this.stickToEnd=t.scrollTop+t.clientHeight>=t.scrollHeight-8),this.chat=M,L?.length&&(this.events=[...this.events,...L],this.n=L[L.length-1].n,L.some(i=>i.type==="child")&&this.load())}catch(V){this.error=`Couldn't read it: ${V?.message??V}`}this.timer=window.setTimeout(()=>this.poll(C),this.chat?.status==="working"?2e3:8e3)}}updatedLog(){let C=this.renderRoot?.querySelector(".chat-log");C&&this.stickToEnd&&(C.scrollTop=C.scrollHeight)}firstUpdated(){this.updatedLog()}update(C){super.update(C),this.updatedLog()}async send(C,V=!1){let L=C.querySelector("textarea"),M=(L?.value??"").trim();if(!(!M&&!V)){this.busy=!0;try{let t=this.open?.id??this.mainId,i=await this.ws({type:"hisho/threads/send",...t?{thread_id:t}:{},text:M,approve:V});L&&(L.value=""),t?this.poll(t):(this.mainId=i.id,this.show(i.id)),this.error=""}catch(t){this.error=`Couldn't send it: ${t?.message??t}`}finally{this.busy=!1}}}async markDone(C,V){try{await this.ws({type:"hisho/threads/done",thread_id:C.id,done:V}),this.open={...C,done:V},this.load(),this.poll(C.id)}catch(L){this.error=`Couldn't change it: ${L?.message??L}`}}openThread(C){let V=this.threads.find(L=>L.id===C)??{id:C};this.open=V,this.search="",this.show(C)}back(){this.open=null,this.show(this.mainId)}plain(C){return String(C??"").replace(/\*\*|`/g,"")}state(C){let V=C.done?"\u2713 Done":q2[C.status??""]??C.status??"",L=C.needs_ok&&!C.done?C.needs_ok:C.last&&C.status!=="working"?C.last:"";return V+(L?`: ${this.plain(L)}`:"")}child(C){let V=this.events.filter(M=>M.type==="child"&&M.thread===C.thread),L=V[V.length-1];return V[0]===C?r`<div class="tcard" @click=${()=>this.openThread(C.thread)}>
        <span class="go">Open thread →</span>
        <div class="h">${C.project_title??C.project} · thread</div><div class="t">${C.title}</div>
        <div class="s ${L.done||L.status==="waiting"?"done":L.status}">${this.state(L)}</div></div>`:C.status==="working"||C.by!=="hisho-chat"||C.done?"":r`<div class="hisho"><span class="k">秘</span><div>${C.project_title??C.project}: ${this.state(C)}
      <a class="go" @click=${()=>this.openThread(C.thread)}>Open thread →</a></div></div>`}talk(){let C=[],V="",L=()=>{let M=V.replace(/^\s*NEEDS YOUR OK:.*$/m,"").trim();M&&C.push(r`<div class="hisho"><span class="k">秘</span><div class="text">${this.plain(M)}</div></div>`),V=""};for(let M of this.events)if(!(M.type==="you"&&M.hidden))if(M.type==="you")L(),C.push(r`<div class="you">${M.text}${M.queued?r`<div class="muted">sent while Hisho worked: it goes next</div>`:""}</div>`);else if(M.type==="text")V+=M.text??"";else if(M.type==="tool")L(),C.push(r`<div class="step">· ${M.name}</div>`);else if(M.type==="error")L(),C.push(r`<div class="err">${M.message}</div>`);else if(M.type==="child"){L();let t=this.child(M);t&&C.push(t)}else M.type==="done"&&L();return L(),C}side(){let C=this.search.toLowerCase(),V=o=>`${o.title} ${o.project_title??""} ${o.last??""}`.toLowerCase().includes(C),L=C?this.threads.filter(V).slice(0,12):[],M={"needs-ok":0,working:1,failed:2},t=this.threads.filter(o=>!o.done&&o.status!=="stopped").sort((o,d)=>(M[o.status??""]??3)-(M[d.status??""]??3)),i=this.threads.filter(o=>o.done).length;return r`<div class="side">
      <input class="search" type="search" .value=${this.search} placeholder=${`Search threads${i?`, ${i} done included`:""}\u2026`}
        @input=${o=>this.search=o.target.value}>
      ${C?r`<div class="sh">Found</div>${L.length?L.map(o=>r`<a class="found" @click=${()=>this.openThread(o.id)}>
        ${o.done?"\u2713 ":""}${o.title}<span class="muted">${o.project_title??o.project}</span></a>`):r`<div class="muted">No thread matches.</div>`}`:""}
      <div class="sh">Open threads · ${t.length}</div>
      ${t.length?t.map(o=>r`<a class="found" @click=${()=>this.openThread(o.id)}>
        <span class="dot ${o.status==="needs-ok"?"needs-ok":o.status==="working"?"working":""}"></span>${o.title}
        <span class="muted">${o.project_title??o.project} · ${q2[o.status??""]??o.status}</span></a>`):r`<div class="muted">None open.</div>`}</div>`}body(){let C=this.open,V=this.chat,L=V?.status==="working";return this.frame(r`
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
      <div class="head">${C?r`<span><a class="go" style="float:none;margin:0 10px 0 0" @click=${()=>this.back()}>← Hisho chat</a>
          ${C.project_title??C.project??""}: ${V?.title??C.title??""}</span>`:this.heading("Hisho chat")}
        ${C&&V&&V.status!=="working"?r`<button class="act" @click=${()=>this.markDone(V,!V.done)}>
          ${V.done?"Open it again":"\u2713 Mark done"}</button>`:""}</div>
      <div class="muted">${C?V?.done?"\u2713 Done":q2[V?.status??""]??"":"Talk to Hisho here. Work on a project opens a thread there, and it keeps you posted."}</div>
      ${this.error?r`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>`:""}
      <div class="wrap"><div>
        <div class="chat-log ${C?"thread":""}">${this.events.length?this.talk():r`<div class="empty">${this.chat||this.mainId?"Loading\u2026":"Ask anything, or tell Hisho what to do."}</div>`}
          ${L?r`<div class="step" style="color:var(--hisho-ok)">● working…</div>`:""}
          ${V?.status==="needs-ok"&&V.needs_ok?r`<div class="ok"><b>Needs your OK:</b> ${V.needs_ok}
            <button class="act" @click=${M=>this.send(M.target.closest(".wrap").querySelector("form"),!0)}>
            Approve</button></div>`:""}</div>
        <form @submit=${M=>{M.preventDefault(),this.send(M.target)}}>
          <textarea name="text" rows="2" ?disabled=${this.busy}
            placeholder=${L?"Hisho is working: what you send now goes next\u2026":C?"Tell Hisho what to do next\u2026":"Tell Hisho anything. Work on a project opens a thread there\u2026"}
            @keydown=${M=>{M.key==="Enter"&&!M.shiftKey&&(M.preventDefault(),this.send(M.target.form))}}></textarea>
          <button class="act" type="submit" ?disabled=${this.busy}>Send</button></form>
      </div>${this.side()}</div>
    `)}};var s0=864e5,m0="#8a8f98";function l0(e,H,C){let V=/(?:^|\n)Company: (.+)/.exec(e.description??"")?.[1]?.trim()??"",L=/^\S+\s+([^:]+):\s+(.*)$/u.exec(e.summary),M=V||(L&&L[1]in H?L[1]:""),t=L&&L[1]===M?L[2]:e.summary,i=!!e.start.date,o=i?new Date(`${e.start.date}T12:00:00`):new Date(e.start.dateTime??""),d=i?e.start.date:o.toLocaleDateString("en-CA"),n=i?"all day":o.toLocaleTimeString(C,{hour:"numeric",minute:"2-digit"});return{day:d,time:n,title:t,company:M,color:H[M]??m0,due:/Hisho due date/.test(e.description??""),place:e.location??""}}var a2=class extends Z{static{this.properties={...Z.properties,events:{state:!0}}}static{this.styles=[B,k`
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
  `]}constructor(){super(),this.events=null}static getStubConfig(){return{type:"custom:hisho-calendar-card"}}calId(){return this.config.entity??u(h(this.hass),"my_calendar")}updated(H){super.updated?.(H);let C=this.calId();if(!this.hass||!C||!this.hass.callApi)return;let V=this.hass.states[C],L=`${C}|${V?.last_changed}|${V?.state}|${JSON.stringify(V?.attributes?.companies??{})}`;if(L===this.seen)return;this.seen=L;let M=Number(this.config.days??14),t=new Date(new Date().setHours(0,0,0,0)),i=new Date(t.getTime()+M*s0);this.hass.callApi("GET",`calendars/${C}?start=${t.toISOString()}&end=${i.toISOString()}`).then(o=>this.events=o??[]).catch(()=>this.events=[])}body(){let H=this.calId(),C=H?this.hass.states[H]:s(this.hass,h(this.hass),"my_calendar");if(!H||!C)return this.frame(r`${this.heading("My calendar")}<div class="empty">No calendar yet: Hisho's
        System/Config/Calendar.yaml lists your accounts.</div>`);let V=C.attributes.companies??{},L=C.attributes.problems??[],M=(this.events??[]).map(d=>l0(d,V,this.hass.locale?.language)),t=new Date().toLocaleDateString("en-CA"),i=d=>d<=t?"Today":new Date(`${d}T12:00:00`).toLocaleDateString(this.hass.locale?.language,{weekday:"long",month:"short",day:"numeric"}),o=[];for(let d of M){let n=d.day<t?t:d.day,a=o[o.length-1];a&&a[0]===n?a[1].push(d):o.push([n,[d]])}return this.frame(r`${this.heading("My calendar")}
      <div class="legend">${Object.entries(V).map(([d,n])=>r`<span><i class="sw" style="background:${n}"></i>${d}</span>`)}</div>
      ${L.map(d=>r`<div class="warn">⚠ Can't read ${d}</div>`)}
      ${this.events===null?r`<div class="empty">Loading…</div>`:o.length?o.map(([d,n])=>r`<div class="day">${i(d)}</div>
          ${n.map(a=>r`<div class="ev" @click=${()=>$(this,H)}>
            <span class="bar" style="background:${a.color}"></span><span class="t">${a.time}</span>
            <div class="what"><div class="n">${a.title}</div>
              <div class="s">${[a.company,a.due?"Hisho due date":"",a.place].filter(Boolean).join(" \xB7 ")}</div></div>
          </div>`)}`):r`<div class="empty">Nothing on your calendar in the next ${this.config.days??14} days.</div>`}`)}};var v0={web:"Dashboard in a browser","web-app":"Phone web app","app-android":"Hisho app, Android","app-ios":"Hisho app, iPhone/iPad","app-windows":"Hisho app, Windows","app-mac":"Hisho app, Mac","app-linux":"Hisho app, Linux",app:"Hisho app","home-assistant":"Home Assistant cards"},A2=class extends Z{constructor(){super(...arguments);this.loadedAt=0}static{this.properties={...Z.properties,report:{state:!0},days:{state:!0}}}static{this.styles=[B,k`
    .bar { height: 3px; background: var(--divider-color); border-radius: 2px; margin: 3px 0 8px; }
    .bar i { display: block; height: 3px; border-radius: 2px; background: var(--primary-color); }
    .sub { margin-top: 10px; font-weight: 500; }
  `]}static getStubConfig(){return{type:"custom:hisho-usage-card"}}getCardSize(){return 8}async load(C=!1){if(!(!this.hass||!D(this.hass).has("usage.report"))&&!(!C&&Date.now()-this.loadedAt<6e5)){this.loadedAt=Date.now();try{let V=await this.hass.callService("hisho","run_action",{action:"usage.report",target:"",args:{days:this.days??30}},void 0,!1,!0);this.report=V?.response??V}catch{this.report={verdict:"Hisho couldn't be asked just now."}}}}body(){if(this.load(),!D(this.hass).has("usage.report"))return this.frame(r`${this.heading("What gets used")}<div class="empty">This Hisho doesn't count usage yet: update Hisho.</div>`);let C=this.report,V=this.days??30,L=(a,p,x,S="")=>r`
      <div class="row spread"><span class="ellipsis">${a}</span><span class="muted">${p}${S?` \xB7 ${S}`:""}</span></div>
      <div class="bar"><i style="width:${x?Math.max(2,Math.round(100*p/x)):0}%"></i></div>`,M=a=>r`<button class="act ${a===V?"on":""}" @click=${()=>{this.days=a,this.load(!0)}}>${a} days</button>`;if(!C)return this.frame(r`${this.heading("What gets used")}<div class="empty">Asking Hisho…</div>`);let t=Object.entries(C.surfaces??{}),i=C.pages??[],o=C.controls??[],d=C.least_used??[],n=a=>[a.page,a.card].filter(Boolean).join(" \xB7 ");return this.frame(r`
      <div class="head">${this.heading("What gets used")}<span class="row">${[7,30,90].map(M)}</span></div>
      <div class="detail"><span class="chip ${C.ready?"ok":""}">${C.ready?"ready":"gathering"}</span> ${C.verdict}</div>
      ${t.length?r`<div class="sub">Where from</div>
        ${t.map(([a,p])=>L(v0[a]??a,p,Math.max(...t.map(([,x])=>x))))}`:""}
      ${i.length?r`<div class="sub">Pages opened</div>
        ${i.map(a=>L(a.page,a.n,Math.max(1,...i.map(p=>p.n)),`${a.presses} presses`))}`:""}
      ${o.length?r`<div class="sub">Most pressed</div>
        ${o.map(a=>L(r`${a.control} <span class="muted">${n(a)}</span>`,a.n,Math.max(1,...o.map(p=>p.n))))}`:""}
      ${d.length?r`<div class="sub">Hardly used</div>
        <ul class="list">${d.map(a=>r`<li>${a.control} <span class="muted">${n(a)} · ${a.n}×</span></li>`)}</ul>`:""}
    `)}};var x0=new Set(["unavailable","unknown"]),c3=/\b(led|leds|backlight|screen|ring|flashlight|indicator|status light)\b/i,c0=/light|lamp|lights/i,Y2=/enable|input lock|flashlight|night mode|disable|moonlight/i,k1=/garage[-_ ]?door/i,u0=/webos|oled|shield|google mini|^\[/i,Z0=/vent|fan|power|plug|outlet|pump|heater|unused/i,h0=new Set(["shelly"]),S0=new Set(["shelly","mqtt","unfoldedcircle","ef_ble","tplink","tuya","zha","matter","sonoff","kasa","tasmota","wemo","smartthings","switchbot","meross","input_boolean"]),g0=/unused|maintenance|agent|screen|mic\b|mic |music assistant|read aloud|wake word|voice satellite|own sounds|dante|mode$|reserve|usb ports|dc 12v|now playing|screensaver|moonlight|gate|camera enabled|pikaraoke|hisho|finance|backup|permit join|leds?\b|night mode/i,f0=/ac ports|ecoflow|outlet|rack|server/i;function X2(e,H){let C=e.entities[H]?.device_id;return C?e.devices[C]:void 0}function n2(e,H){return e.entities[H]?.area_id??X2(e,H)?.area_id??void 0}function J2(e,H){let C=H?e.areas?.[H]:void 0,V=C?.floor_id?e.floors?.[C.floor_id]:void 0;return V?{name:V.name,level:V.level??0}:{name:"",level:99}}function u3(e,H,C){let V=e.states[H],L=X2(e,H),M=String(V?.attributes.friendly_name??L?.name_by_user??L?.name??H.split(".")[1]);if(H.startsWith("media_player.")){if(/webos|oled|\btv\b/i.test(M)&&C)return`${C} TV`;if(/shield/i.test(M)&&C)return`${C} SHIELD`;if(/google mini|nest|speaker/i.test(M)&&C)return`${C} speaker`}return H.startsWith("camera.")&&/channel|fluent|clear|balanced/i.test(M)&&(M=String(L?.name_by_user??L?.name??M).replace(/^Manufacturer\s+/i,""),/^(reolink|rlc|cx\d)/i.test(M)&&C&&(M=`${C} camera`)),M=M.replace(/\s*\+$/,"").replace(/\s+Media Player$/i,"").replace(/[_-]/g," ").replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\s+/g," ").trim(),H.startsWith("cover.")&&(M=M.replace(/window covering/i,"shade"),C&&M.toLowerCase().startsWith(C.toLowerCase()+" ")&&M.slice(C.length).trim().split(" ").length>1&&(M=M.slice(C.length).trim())),(H.startsWith("light.")||H.startsWith("switch."))&&!/light|lamp/i.test(M)&&!k1.test(M)&&!c3.test(M)&&(M+=" light"),M[0]?M[0].toUpperCase()+M.slice(1):M}function O0(e,H,C,V){let L=e.states[H],M=n2(e,H),t=M?e.areas?.[M]?.name??"":"";return{entity_id:H,name:C[H]??u3(e,H,t),room:t,floor:J2(e,M).name,state:L.state,on:V(L),out:x0.has(L.state),s:L}}function Z3(e,H={}){let C=new Set(H.hide??[]),V=new Set(H.show??[]),L=H.names??{},M=Object.keys(e.states).filter(A=>{if(C.has(A))return!1;if(V.has(A))return!0;let m=e.entities[A];return m?.hidden?!1:!m?.entity_category||A.startsWith("switch.")&&/\blight$/i.test(String(e.states[A].attributes.friendly_name??""))}),t=A=>M.filter(m=>m.startsWith(A+".")),i=(A,m)=>O0(e,A,L,m),o=A=>A.state==="on",d=A=>`${e.states[A].attributes.friendly_name??""} ${X2(e,A)?.name??""}`,n=A=>e.entities[A]?.platform??(A.startsWith("input_boolean.")?"input_boolean":""),a=A=>h0.has(n(A))&&!!n2(e,A)&&!Z0.test(d(A))&&!k1.test(d(A)),p=[...t("light").filter(A=>V.has(A)||!c3.test(d(A))),...t("switch").filter(A=>V.has(A)||(c0.test(d(A))||a(A))&&!Y2.test(String(e.states[A].attributes.friendly_name??A))&&!k1.test(d(A)))].map(A=>i(A,o)),x=p.filter(A=>V.has(A.entity_id)||!(A.out&&!A.room)),S=t("cover").map(A=>i(A,m=>m.state==="open"||m.state==="opening")),w=S.filter(A=>A.s.attributes.device_class==="garage"||k1.test(d(A.entity_id))),y=S.filter(A=>!w.includes(A)),l=[...w,...t("switch").filter(A=>k1.test(d(A))&&!Y2.test(String(e.states[A].attributes.friendly_name??""))).map(A=>i(A,o))],N=new Set([...p,...l].map(A=>A.entity_id)),c=[...t("switch"),...t("input_boolean"),...t("fan")].filter(A=>!N.has(A)&&(V.has(A)||(A.startsWith("fan.")?!e.states[`climate.${A.slice(4)}`]:S0.has(n(A)))&&!g0.test(d(A))&&!Y2.test(String(e.states[A].attributes.friendly_name??""))&&(n(A)!=="ef_ble"||/ac ports/i.test(d(A))))).map(A=>{let m=i(A,o);return/light|lamp/i.test(String(e.states[A].attributes.friendly_name??""))||(m.name=m.name.replace(/ light$/,"")),(/^ac ports$/i.test(m.name.replace(/^\S+\s+/,""))||/ac ports/i.test(m.name))&&(m.name=`${m.room?m.room+" ":""}EcoFlow AC outlets`),m}).filter(A=>V.has(A.entity_id)||!(A.out&&!A.room)&&!/server/i.test(A.room)),f=[];for(let[A,m]of Object.entries(e.entities)){if(m.platform!=="hisho"||m.translation_key!=="machine_state"||!e.states[A]||C.has(A)||H.skipMachine&&e.states[A].attributes.machine===H.skipMachine)continue;let Q=m.device_id?e.devices[m.device_id]:void 0,m1=String(Q?.name_by_user??Q?.name??A),B1=m1.match(/^Hashira Kocho (.+)$/),b3=!!B1||/souko|plex|pc\b/i.test(m1),$1=e.states[A],y3=Object.values(e.entities).find(l1=>l1.device_id===m.device_id&&l1.platform==="hisho"&&l1.translation_key==="wake"&&e.states[l1.entity_id]&&e.states[l1.entity_id].state!=="unavailable")?.entity_id,V5=Q?.area_id??void 0;f.push({entity_id:A,name:L[A]??(B1?B1[1]==="Main"?"Main PC":`${B1[1]}'s PC`:m1.replace(/^Hashira /,"")),room:V5?e.areas?.[V5]?.name??"":"",state:$1.state,on:$1.state==="up",pc:b3,wake:y3,machine:String($1.attributes.machine??""),shutdown:($1.attributes.power??[]).includes("shutdown")})}f.sort((A,m)=>Number(m.pc)-Number(A.pc)||A.name.localeCompare(m.name));let g=A=>String(e.states[A].attributes.friendly_name??A).toLowerCase().replace(/[^a-z0-9]/g,""),_=new Map;for(let A of t("media_player")){let m=n2(e,A);m&&e.areas?.[m]&&_.set(g(A),m)}let F=t("media_player").filter(A=>!/^media_player\.plex_/.test(A)&&e.entities[A]?.platform!=="plex").map(A=>{let m=i(A,m1=>["on","playing","paused","buffering"].includes(m1.state)),Q=m.room?void 0:_.get(g(A));return Q&&(m.room=e.areas[Q].name,m.floor=J2(e,Q).name,m.name=L[A]??u3(e,A,m.room)),m}).filter(A=>V.has(A.entity_id)||!/^remote\b/i.test(A.name)&&!(!A.room&&u0.test(A.name))),U=new Map,G=A=>(A.out?0:2)+(A.room?1:0)+(A.on?1:0);for(let A of F){let m=A.name.toLowerCase().replace(/[^a-z0-9]/g,""),Q=U.get(m);(!Q||G(A)>G(Q))&&U.set(m,A)}let A1=[...U.values()].filter(A=>V.has(A.entity_id)||!A.out),w1=t("camera").map(A=>i(A,m=>m.state==="recording"||m.state==="streaming")).filter(A=>V.has(A.entity_id)||!A.out&&!/screenshot/i.test(A.entity_id)),H1=new Map;for(let A of[...x,...y,...A1]){let m=J2(e,n2(e,A.entity_id)).level;H1.set(A.floor,Math.min(m,H1.get(A.floor)??99))}let s1=[...H1.entries()].sort((A,m)=>A[1]-m[1]).map(([A])=>A),V1=(A,m)=>s1.indexOf(A.floor)-s1.indexOf(m.floor)||(A.room||"~").localeCompare(m.room||"~")||A.name.localeCompare(m.name);return{lights:x.sort(V1),shades:y.sort(V1),climate:t("climate").map(A=>i(A,m=>m.state!=="off")),locks:t("lock").map(A=>i(A,m=>m.state==="locked")),garage:l,media:A1.sort((A,m)=>Number(m.on)-Number(A.on)||V1(A,m)),cameras:w1,scenes:t("scene").map(A=>i(A,()=>!1)).sort((A,m)=>A.name.localeCompare(m.name)),switches:c.sort(V1),computers:f,floors:s1}}function h3(e){let H=[],C=e.climate.find(M=>typeof M.s.attributes.current_temperature=="number");C&&H.push(`${Math.round(C.s.attributes.current_temperature)}\xB0 inside`);let V=e.lights.filter(M=>M.on).length;H.push(V?`${V} light${V===1?"":"s"} on`:"all lights off");let L=e.locks[0];return L&&H.push(L.out?"front door not answering":L.state==="locked"?"front door locked":"front door unlocked"),H.join(" \xB7 ")}function S3(e){return f0.test(e.name)}var b0=[["lights","Lights"],["shades","Shades"],["climate","Climate"],["doors","Doors"],["switches","Switches"],["media","Media"],["cameras","Cameras"],["computers","Computers"]],C5={off:"Off",heat:"Heat",cool:"Cool",heat_cool:"Auto",auto:"Auto",dry:"Dry",fan_only:"Fan"},p2=class extends Z{constructor(){super();this.watched=new Set;this.lists={};this.events=[];this.fetchedAt=0;this.fetchedKey="";this.tab="lights"}static{this.properties={...Z.properties,tab:{state:!0},dayTick:{state:!0}}}static{this.styles=[B,k`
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
    .door .big, .pc .big { padding: 9px 18px; border-radius: 8px; font-size: 0.9em; }
    .pc { display: flex; align-items: center; gap: 12px; margin: 22px 0 0; }
    .pc .n { flex: 1; } .pc .n b { display: block; font-family: var(--hisho-serif); font-weight: 600; font-size: 1.25em; }
    .cams { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
    .cam { position: relative; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: #1F1C19;
      border: 1px solid var(--hisho-line); cursor: pointer; padding: 0; }
    .cam img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .cam span { position: absolute; left: 8px; bottom: 6px; font-size: 0.74em; font-weight: 600; color: #fff;
      text-shadow: 0 1px 3px #000; }
    .hint { margin-top: 8px; font-size: 0.8em; color: var(--hisho-text-2); }
    .empty { color: var(--hisho-text-2); padding: 8px 0; }
    .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; }
    .clock { text-align: right; flex: none; }
    .clock b { font-family: var(--hisho-serif); font-weight: 500; font-size: clamp(2.6em, 5vw, 3.6em); line-height: 1; }
    .clock small { font-family: var(--hisho-mono); color: var(--hisho-text-2); margin-left: 4px; }
    .clock p { margin: 6px 0 0; color: var(--hisho-text-2); }
    .glance-label { margin: 18px 0 -10px; font-size: 0.72em; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--hisho-text-2); }
    .day { margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--hisho-line); }
    .day h2 { margin: 0; font-family: var(--hisho-serif); font-weight: 500; font-size: 1.8em; }
    .day > p { margin: 6px 0 0; color: var(--hisho-text-2); }
    .tick { width: 18px; height: 18px; border: 1.5px solid var(--hisho-text-2); border-radius: 4px; background: none; padding: 0;
      cursor: pointer; flex: none; }
    .tick:hover { border-color: var(--hisho-ok); }
    .money { background: #141210; border: 1px solid var(--hisho-line); border-radius: 12px; padding: 16px 18px; }
    .money b { font-family: var(--hisho-serif); font-weight: 600; font-size: 1.1em; }
    .money .mr { display: flex; justify-content: space-between; gap: 10px; padding: 6px 0; border-bottom: 1px solid var(--hisho-line); font-size: 0.9em; }
    .money .mr:last-child { border-bottom: none; } .money .mr.warn span:first-child::before { content: "● "; color: var(--hisho-warn); }
  `]}static getStubConfig(){return{type:"custom:hisho-home-card"}}getGridOptions(){return{columns:"full",min_columns:6}}getCardSize(){return 12}shouldUpdate(C){if(!C.has("hass")||C.size>1)return!0;let V=C.get("hass");if(!V||V.entities!==this.hass.entities||V.devices!==this.hass.devices||V.areas!==this.hass.areas)return!0;for(let L of this.watched)if(V.states[L]!==this.hass.states[L])return!0;return Object.keys(this.hass.states).length!==Object.keys(V.states).length}render(){return!this.hass||!this.config?r``:(this.hass.user?.is_admin&&h(this.hass)&&_1(this.hass),this.body())}call(C,V,L,M={}){return this.hass.callService(C,V,M,{entity_id:L})}async ask(C,V){await j(this,C)&&await V()}body(){let C=Z3(this.hass,{hide:this.config.hide,show:this.config.show,names:this.config.names,skipMachine:this.config.main_pc?.machine});this.watched=new Set([C.lights,C.shades,C.climate,C.locks,C.garage,C.media,C.cameras,C.scenes,C.switches,C.computers].flat().map(n=>n.entity_id));let V=this.config;for(let n of[V.weather,V.needs_you,V.today,V.calendar,V.money,V.money_switch,V.main_pc?.state,...(V.hisho??[]).map(a=>a.entity)])n&&this.watched.add(n);this.fetchDay();let{date:L,time:M}=o1(this.hass),t=V.weather?this.hass.states[V.weather]:void 0,i=this.tab,o=(n,a)=>a===v?v:r`<section class=${i===n?"shown":""}>${a}</section>`,d=b0.filter(([n])=>this.has(C,n));return this.frame(r`
      <div class="top">
        ${this.config.greeting===!1?r`<span></span>`:r`<div class="hello">
          <h1>${I1(this.hass).replace(/\.$/,"")}</h1>
          <p>${L} · ${h3(C)}</p>
        </div>`}
        ${V.clock?r`<div class="clock"><b>${M.replace(/\s?[AP]M$/i,"")}</b><small>${(M.match(/[AP]M$/i)??[""])[0]}</small>
          ${t?r`<p>${K(String(t.state).replace(/-/g," "))} · ${d2(t.attributes.temperature)} outside</p>`:v}</div>`:v}
      </div>
      ${V.hisho?.length?r`<div class="glance-label">House</div>`:v}
      ${this.glance(C)}
      ${this.hishoGlance()}
      ${this.mainPc()}
      ${C.scenes.length?r`<div class="eyebrow">Scenes</div>
        <div class="scenes">${C.scenes.map(n=>r`<button class="scene" @click=${()=>this.call("scene","turn_on",n.entity_id)}>
          <b>${n.name.replace(/!$/,"")}</b></button>`)}</div>`:v}
      <div class="tabs" role="tablist">${d.map(([n,a])=>r`<button role="tab" class=${i===n?"on":""}
        aria-selected=${i===n} @click=${()=>this.tab=n}>${a}</button>`)}</div>
      <div class="cols">
        <div>${o("lights",this.lights(C))}${o("shades",this.shades(C))}</div>
        <div>${o("climate",this.climate(C))}${o("doors",this.doors(C))}${o("switches",this.switches(C))}</div>
        <div>${o("media",this.media(C))}${o("cameras",this.cameras(C))}${o("computers",this.computers(C))}</div>
      </div>
      ${this.day()}
    `)}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearInterval(this.timer),this.timer=void 0}fetchDay(){let C=this.config;if(!this.timer&&(C.clock||C.needs_you||C.today||C.calendar)&&(this.timer=window.setInterval(()=>{this.fetchedAt=0,this.requestUpdate()},3e4)),!C.needs_you&&!C.today&&!C.calendar)return;let V=[C.needs_you,C.today].map(M=>M?this.hass.states[M]?.state:"").join("|");if(V===this.fetchedKey&&Date.now()-this.fetchedAt<6e4)return;this.fetchedKey=V,this.fetchedAt=Date.now();let L=()=>{this.dayTick=Date.now()};for(let M of[C.needs_you,C.today].filter(Boolean))this.hass.callWS({type:"todo/item/list",entity_id:M}).then(t=>{this.lists[M]=(t?.items??[]).filter(i=>i.status==="needs_action"),L()}).catch(()=>{});if(C.calendar&&this.hass.callApi){let M=new Date,t=new Date(Date.now()+7*864e5);this.hass.callApi("GET",`calendars/${C.calendar}?start=${M.toISOString()}&end=${t.toISOString()}`).then(i=>{this.events=i??[],L()}).catch(()=>{})}}mainPc(){let C=this.config.main_pc;if(!C?.power)return v;let V=C.name??"Main PC",L=C.state?this.hass.states[C.state]:void 0,M=L?.state==="on",t=(i,o)=>()=>o?this.ask(o,()=>this.call("button","press",i)):this.call("button","press",i);return r`<div class="glance-label">Your PC</div><div class="panel pc">
      <i class="dot ${M?"ok":""}"></i>
      <div class="n" @click=${()=>L&&$(this,C.state)}><b>${V}</b>
        <span class="sub">${!L||H5.has(L.state)?"power board not answering":M?"On":"Off"}</span></div>
      <button class="pill big" @click=${t(C.power,M?`Press ${V}'s power button? It is on, so it shuts down.`:void 0)}>
        ${M?"Power off":"Power on"}</button>
      ${C.reset?r`<button class="pill big" @click=${t(C.reset,`Reset ${V}? Anything unsaved on it is lost.`)}>Reset</button>`:v}
      ${C.force_off?r`<button class="pill big" @click=${t(C.force_off,`Force ${V} off? It cuts the power: anything unsaved is lost.`)}>Force off</button>`:v}
    </div>`}hishoGlance(){let C=this.config.hisho??[];return C.length?r`<div class="glance-label">Hisho</div><div class="glance">${C.map(V=>{let L=this.hass.states[V.entity],M=L?Number(L.state):NaN,t=!L||H5.has(L.state)?"":V.tone==="warn"&&M>0?"bad":M>0?"ok":"";return r`<button class="g" @click=${()=>$(this,V.entity)}><div class="k">${V.name}</div>
        <div class="v"><i class="dot ${t}"></i>${L?(H5.has(L.state)?"\u2013":L.state)+(V.unit?" "+V.unit:""):"\u2013"}</div></button>`})}</div>`:v}day(){let C=this.config;if(!C.needs_you&&!C.today&&!C.calendar&&!C.money)return v;let V=(t,i)=>{if(!t)return v;let o=this.lists[t]??[],d=o.slice(0,C.day_limit??5);return r`<section><div class="eyebrow"><span>${i} · ${o.length}</span>
          ${o.length>d.length?r`<button class="link" @click=${()=>$(this,t)}>All ${o.length} ›</button>`:v}</div>
        ${d.length?d.map(n=>{let a=String(n.summary).split(/:\s+/),p=a.length>1?a.slice(a.length>2?2:1).join(": "):String(n.summary),x=p[0]?p[0].toUpperCase()+p.slice(1):p,S=a.length>1?a.slice(0,a.length>2?2:1).join(" \xB7 "):"";return r`<div class="row"><button class="tick" aria-label="Done: ${n.summary}" @click=${()=>this.tickItem(t,n)}></button>
            <div class="n"><b>${x}</b><span>${S}</span></div></div>`}):r`<div class="empty">Nothing here.</div>`}</section>`},L=C.money?this.hass.states[C.money]:void 0,M=L&&L.state!=="off"&&L.attributes.on_tablet!==!1;return r`<div class="day"><h2>Your day</h2><p>From Hisho: what needs you, your list, your calendar and money</p>
      <div class="cols">
        <div>${V(C.needs_you,"Needs you")}</div>
        <div>${V(C.today,"Today")}</div>
        <div>
          ${C.calendar?r`<section><div class="eyebrow"><span>Calendar</span></div>
            ${this.events.length?this.events.slice(0,5).map(t=>r`<div class="row"><div class="n">
              <b>${String(t.summary).replace(/^\S+\s+\w+:\s*/u,"")}</b><span>${y0(this.hass,t)}</span></div></div>`):r`<div class="empty">Nothing in the next 7 days.</div>`}</section>`:v}
          ${C.money?r`<section><div class="eyebrow"><span>${L?.attributes.title??"Money"}</span>
              ${C.money_switch?r`<button class="link" @click=${()=>this.call("input_boolean","toggle",C.money_switch)}>
                ${this.hass.states[C.money_switch]?.state==="on"?"Hide on tablets":"Show on tablets"}</button>`:v}</div>
            ${M?r`<div class="money"><b>${L.state}</b>${(L.attributes.rows??[]).map(t=>r`<div class="mr ${t.state==="warn"?"warn":""}">
              <span>${t.label}</span><span class="sub">${t.value}${t.detail?" \xB7 "+t.detail:""}</span></div>`)}</div>`:r`<div class="empty">Money is hidden on the tablets.</div>`}</section>`:v}
        </div>
      </div></div>`}async tickItem(C,V){await this.hass.callService("todo","update_item",{item:V.uid,status:"completed"},{entity_id:C}),this.lists[C]=(this.lists[C]??[]).filter(L=>L.uid!==V.uid),this.dayTick=Date.now()}has(C,V){return V==="doors"?!!(C.locks.length||C.garage.length):!!C[V]?.length}glance(C){let V=[],L=(a,p,x,S)=>V.push(r`<button class="g"
      @click=${()=>S&&$(this,S)}><div class="k">${a}</div><div class="v"><i class="dot ${x}"></i>${p}</div></button>`),M=C.locks[0];M&&L("Front door",M.out?"Not answering":M.state==="locked"?"Locked":K(M.state),M.out?"bad":M.state==="locked"?"ok":"bad",M.entity_id);let t=C.garage.find(a=>a.entity_id.startsWith("cover."));t&&L("Garage door",K(t.state),t.state==="closed"?"ok":"bad",t.entity_id);let i=C.climate[0];i&&L("Thermostat",`${d2(i.s.attributes.current_temperature)} \xB7 ${C5[i.state]??K(i.state)}`,i.on?"lit":"",i.entity_id);let o=C.lights.filter(a=>a.on).length;C.lights.length&&L("Lights",o?`${o} on`:"All off",o?"lit":"");let d=C.shades.filter(a=>a.on).length;C.shades.length&&L("Shades",d?`${d} open`:"All closed","");let n=C.media.find(a=>a.state==="playing")??C.media.find(a=>a.on);return C.media.length&&L("Playing",n?n.name:"Nothing",n?"play":"",n?.entity_id),V.length?r`<div class="glance">${V}</div>`:v}lights(C){if(!C.lights.length)return v;let V=C.lights.filter(M=>M.on).map(M=>M.entity_id),L;return r`<div class="eyebrow"><span class="lbl">Lights</span>
        ${V.length?r`<button class="link" @click=${()=>this.call("homeassistant","turn_off",V)}>All off</button>`:v}</div>
      ${C.lights.map(M=>{let t=C.floors.length>1&&M.floor!==L?r`<div class="floor">${M.floor||"Other"}</div>`:v;return L=M.floor,r`${t}<div class="row ${M.out?"out":""}">
          <div class="n" @click=${()=>$(this,M.entity_id)}><b>${M.name}</b>
            <span>${[M.room,M.out?"not answering":M.on?"On":"Off"].filter(Boolean).join(" \xB7 ")}</span></div>
          <button class="sw ${M.on?"on":""}" ?disabled=${M.out} aria-label="${M.name} ${M.on?"off":"on"}"
            @click=${()=>this.call(M.entity_id.split(".")[0],"toggle",M.entity_id)}></button></div>`})}`}switches(C){return C.switches.length?r`<div class="eyebrow"><span class="lbl">Switches</span></div>
      ${C.switches.map(V=>{let L=V.entity_id.split(".")[0],M=()=>this.call(L==="input_boolean"?"input_boolean":L,"toggle",V.entity_id),t=S3(V)?`Turn ${V.on?"off":"on"} ${V.name}?`:"";return r`<div class="row ${V.out?"out":""}">
          <div class="n" @click=${()=>$(this,V.entity_id)}><b>${V.name}</b>
            <span>${[V.room,V.out?"not answering":V.on?"On":"Off",t?"asks first":""].filter(Boolean).join(" \xB7 ")}</span></div>
          <button class="sw ${V.on?"on":""}" ?disabled=${V.out} aria-label="${V.name} ${V.on?"off":"on"}"
            @click=${()=>t?this.ask(t,M):M()}></button></div>`})}`:v}computers(C){if(!C.computers.length)return v;let V=!!this.hass.user?.is_admin,L;return r`<div class="eyebrow"><span class="lbl">Computers</span></div>
      ${C.computers.map(M=>{let t=M.pc!==L?r`<div class="floor">${M.pc?"PCs":"Server room"}</div>`:v;L=M.pc;let i=!M.on&&M.wake?r`<button class="pill" @click=${()=>this.call("button","press",M.wake)}>Power on</button>`:v,o=M.on&&M.shutdown&&V&&M.machine?r`<button class="pill" @click=${()=>E1(this,this.hass,M.machine,M.name)}>Shut down</button>`:v;return r`${t}<div class="row ${M.state==="unavailable"?"out":""}">
          <i class="dot ${M.on?"ok":""}"></i>
          <div class="n"><b>${M.name}</b><span>${[M.room,M.state==="up"?"On":K(M.state)].filter(Boolean).join(" \xB7 ")}</span></div>
          ${i}${o}</div>`})}`}shades(C){if(!C.shades.length)return v;let V=C.shades.map(L=>L.entity_id);return r`<div class="eyebrow"><span class="lbl">Shades</span><span>
        <button class="link" @click=${()=>this.call("cover","open_cover",V)}>Open all</button> ·
        <button class="link" @click=${()=>this.call("cover","close_cover",V)}>Close all</button></span></div>
      ${C.shades.map(L=>r`<div class="row ${L.out?"out":""}">
        <div class="n" @click=${()=>$(this,L.entity_id)}><b>${L.name}</b>
          <span>${[L.room,L.out?"not answering":k0(L)].filter(Boolean).join(" \xB7 ")}</span></div>
        <button class="pill" @click=${()=>this.call("cover","open_cover",L.entity_id)}>Open</button>
        <button class="pill" @click=${()=>this.call("cover","stop_cover",L.entity_id)}>Stop</button>
        <button class="pill" @click=${()=>this.call("cover","close_cover",L.entity_id)}>Close</button></div>`)}`}climate(C){return C.climate.length?r`<div class="eyebrow"><span class="lbl">Climate</span></div>${C.climate.map(V=>{let L=V.s.attributes,M=L.temperature??void 0,t=L.target_temp_step??1,i=d=>this.call("climate","set_temperature",V.entity_id,{temperature:Math.min(L.max_temp??99,Math.max(L.min_temp??40,d))}),o=L.hvac_modes??[];return r`<div class="panel">
        ${C.climate.length>1?r`<div class="sub">${V.name}</div>`:v}
        <div class="thermo">
          <button class="round" ?disabled=${M===void 0} aria-label="Cooler" @click=${()=>M!==void 0&&i(M-t)}>−</button>
          <div class="dial ${L.hvac_action==="heating"?"heat":L.hvac_action==="cooling"?"cool":""}"
            @click=${()=>$(this,V.entity_id)}>
            <b>${d2(L.current_temperature)}</b>
            <span class="sub">${M!==void 0?`set to ${d2(M)} \xB7 `:""}${(C5[V.state]??V.state).toLowerCase()}</span>
            ${typeof L.current_humidity=="number"?r`<span class="sub">${Math.round(L.current_humidity)}% humidity</span>`:v}
          </div>
          <button class="round" ?disabled=${M===void 0} aria-label="Warmer" @click=${()=>M!==void 0&&i(M+t)}>+</button>
        </div>
        ${o.length?r`<div class="modes">${o.map(d=>r`<button class=${V.state===d?"on":""}
          @click=${()=>this.call("climate","set_hvac_mode",V.entity_id,{hvac_mode:d})}>${C5[d]??K(d)}</button>`)}</div>`:v}
      </div>`})}`:v}doors(C){if(!C.locks.length&&!C.garage.length)return v;let V=(L,M,t,i)=>r`<div class="panel door">
      <i class="dot ${M}"></i><div class="n" @click=${()=>$(this,L.entity_id)}><b>${L.name}</b>
      <span class="sub">${t}</span></div>${i}</div>`;return r`<div class="eyebrow"><span class="lbl">Doors</span></div>
      ${C.locks.map(L=>{let M=L.state==="locked";return V(L,L.out?"bad":M?"ok":"bad",L.out?"Not answering":K(L.state),L.out?v:M?r`<button class="pill big" @click=${()=>this.ask(`Unlock ${L.name}?`,()=>this.call("lock","unlock",L.entity_id))}>Unlock</button>`:r`<button class="pill big" @click=${()=>this.call("lock","lock",L.entity_id)}>Lock</button>`)})}
      ${C.garage.map(L=>L.entity_id.startsWith("cover.")?V(L,L.state==="closed"?"ok":"bad",K(L.state),L.state==="closed"?r`<button class="pill big" @click=${()=>this.ask(`Open ${L.name}?`,()=>this.call("cover","open_cover",L.entity_id))}>Open</button>`:r`<button class="pill big" @click=${()=>this.call("cover","close_cover",L.entity_id)}>Close</button>`):V(L,L.out?"bad":"",L.out?"Not answering":"Opens or closes it, like the wall button",r`<button class="pill big" ?disabled=${L.out} @click=${()=>this.ask(`Press the ${L.name} button? The door opens or closes.`,()=>this.call("switch","turn_on",L.entity_id))}>Press</button>`))}`}media(C){return C.media.length?r`<div class="eyebrow"><span class="lbl">Media</span></div>${C.media.map(V=>{let L=V.s.attributes,M=L.media_title?`${L.media_title}${L.media_artist?" \xB7 "+L.media_artist:""}`:"",t=typeof L.volume_level=="number"?`vol ${Math.round(L.volume_level*100)}`:"",i=V.state==="playing"||V.state==="paused";return r`<div class="row ${V.out?"out":""}">
        <i class="dot ${V.state==="playing"?"play":V.on?"lit":""}"></i>
        <div class="n" @click=${()=>$(this,V.entity_id)}><b>${V.name}</b>
          <span>${[V.room,M||K(V.state),t].filter(Boolean).join(" \xB7 ")}</span></div>
        ${i?r`<button class="pill" @click=${()=>this.call("media_player","media_play_pause",V.entity_id)}>
          ${V.state==="playing"?"Pause":"Play"}</button>`:v}
        <button class="pill" @click=${()=>this.call("media_player","toggle",V.entity_id)}>Power</button>
        <button class="pill" @click=${()=>$(this,V.entity_id)}>Vol</button></div>`})}`:v}cameras(C){return C.cameras.length?r`<div class="eyebrow"><span class="lbl">Cameras</span></div>
      <div class="cams">${C.cameras.map(V=>r`<button class="cam" @click=${()=>$(this,V.entity_id)}>
        ${V.s.attributes.entity_picture?r`<img loading="lazy" alt="" src=${V.s.attributes.entity_picture}>`:v}
        <span>${V.name}</span></button>`)}</div>
      <div class="hint">Tap a camera for live view</div>`:v}},H5=new Set(["unavailable","unknown"]);function y0(e,H){let C=e.config?.time_zone;return H.start?.date?new Date(H.start.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):new Date(H.start?.dateTime??H.start).toLocaleString("en-US",{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZone:C})}function K(e){return e&&e[0].toUpperCase()+e.slice(1).replace(/_/g," ")}function d2(e){return typeof e=="number"?`${Math.round(e)}\xB0`:"\u2013"}function k0(e){let H=e.s.attributes.current_position;return typeof H=="number"&&H>0&&H<100?`${H}% open`:K(e.state)}var g3="Hisho";function z(e){return{...e,card_mod:{style:u5}}}var E={grid_options:{columns:"full"}};function Y(e,H){return{...e,type:"sections",max_columns:4,dense_section_placement:!0,sections:H.filter(C=>(Array.isArray(C)?C:C.cards).length).map(C=>Array.isArray(C)?{type:"grid",cards:C}:C)}}function s2(e,H,C,V){let L={action:"perform-action",perform_action:"button.press",target:{entity_id:e},...V?{confirmation:{text:V}}:{}};return z({type:"tile",entity:e,name:H,icon:C,tap_action:L,icon_tap_action:L})}function w0(e,H){let C=d=>u(H,d),V=d=>{let n=C(d);return n&&e.states[n]?n:void 0},L=[{type:"heading",heading:H.name.replace(/^Hashira Kocho /,"")+"'s PC"}];for(let[d,n]of[["parental_time_left","Time left today"],["parental_played_today","Played today"],["parental_signed_in","Signed in"]]){let a=V(d);a&&L.push(z({type:"tile",entity:a,name:n}))}let M=V("parental_lock"),t=V("parental_more"),i=V("parental_stop"),o=V("parental_off");return M&&L.push(s2(M,"Lock screen","mdi:lock")),t&&L.push(s2(t,"30 more minutes","mdi:timer-plus")),i&&L.push(s2(i,"Time's up for today","mdi:timer-off",`End ${H.name.replace(/^Hashira Kocho /,"")}'s play for today?`)),o&&L.push(s2(o,"Shut down","mdi:power",`Shut down ${H.name}?`)),{type:"grid",cards:L}}function B0(e){let H=u(e,"game_cache_used"),C=u(e,"game_cache_share_24h");if(!H&&!C)return;let V=`{% set d = state_attr('${H??C}', 'last_download') %}{% if d %}Newest download: **{{ d.pc }}**, {{ d.gb_from_cache }} GB from the cache and {{ d.gb_from_internet }} GB from the internet ({{ d.percent_from_cache if d.percent_from_cache is not none else '\u2013' }}% from the cache).{% else %}No game has gone through the cache yet: the first PC to download a game fills it, every PC after that gets it from here.{% endif %}`;return{type:"grid",cards:[{type:"heading",heading:"Game cache"},...H?[z({type:"tile",entity:H,name:"Used"})]:[],...C?[z({type:"tile",entity:C,name:"From the cache, last 24 h"})]:[],z({type:"markdown",content:V})]}}function $0(e,H){let C=e?`states('${e}')|int(0)`:"0",V=H?`states('${H}')|int(0)`:"0";return{type:"markdown",text_only:!0,content:"{% set h = now().hour %}{% set n = "+C+" %}{% set a = "+V+` %}{% set w = ['Nothing', 'One thing', 'Two things', 'Three things', 'Four things', 'Five things', 'Six things', 'Seven things', 'Eight things', 'Nine things'] %}<p class="when">{{ now().strftime('%A %-d %B \xB7 %-I:%M %p') }}</p>

# Good {{ 'morning' if 5 <= h < 12 else 'afternoon' if 12 <= h < 18 else 'evening' if 18 <= h < 22 else 'night' }}{{ ', ' ~ user.split(' ')[0] if user else '' }}.

<p class="sum">{% if n == 0 %}Nothing needs you. Everything is handled.{% else %}{{ w[n] if n < 10 else n ~ ' things' }} need{{ 's' if n == 1 else '' }} you{{ ', one is an approval' if a == 1 else (', ' ~ a ~ ' are approvals') if a > 1 else '' }}. Everything else is handled.{% endif %}</p>`,card_mod:{style:{".":"ha-card { background: none; border: none !important; padding: 0; }","ha-markdown$":".when { margin: 0 0 6px; color: #8C857B; font-family: 'Inter Tight', system-ui, sans-serif; } h1 { margin: 0 0 6px; font-family: 'Shippori Mincho', Georgia, serif; font-weight: 600; font-size: clamp(2em, 4.4vw, 3.1em); line-height: 1.1; color: #ECE6DC; letter-spacing: 0; } .sum { margin: 0; font-family: 'Shippori Mincho', Georgia, serif; font-size: clamp(1.15em, 2vw, 1.4em); color: #8C857B; }"}}}}function P0(e){let H=(C,V)=>{let L=u(e,C);return L?[{type:"entity",entity:L,name:V,show_name:!0,show_state:!0,show_icon:!1,state_content:"state"}]:[]};return[...H("machines_online","machines up"),...H("needs_you_count","need you"),...H("approvals_waiting","approvals"),...H("jobs_active","jobs"),...H("sync_conflicts","sync conflicts")]}var T0="**No devices from Hisho right now.** Hisho's add-ons (Proxmox, TrueNAS, UniFi...) report the servers, VMs, storage and network gear shown here. If Hisho's own dashboard lists them, reload the Hisho integration (Settings \u203A Devices & services \u203A Hisho \u203A \u22EE \u203A Reload).",f3=["Server","Vm","Storage","Device","Network"],F0={Server:"Servers",Vm:"Virtual machines",Storage:"Storage",Device:"Devices",Network:"Network"};function R0(e,H={}){let C=h(e);if(!C)return{title:"Hisho",views:[{title:"Hisho",path:"hisho",icon:"mdi:server-network",cards:[{type:"markdown",content:"The **Hisho** integration is not set up yet: Settings \u203A Devices & services \u203A Add integration \u203A Hisho."}]}]};let V=R(e,"machine"),L=R(e,"box"),M=R(e,"addon"),t=u(C,"today"),i=u(C,"due_dates"),o=u(C,"my_calendar"),d=["phone","phone_alerts","clear_phone","hide_acked"].map(l=>u(C,l)).filter(l=>!!l),n=new Map;for(let l of L){let N=f3.includes(l.model)?l.model:"Device";n.set(N,[...n.get(N)??[],l.name])}let a=V.filter(l=>u(l,"parental_time_left")),p=B0(C),x=c5(H.background),S=M.find(l=>/invoic/i.test(l.name)||/invoic/i.test(String(e.states[u(l,"addon_status")??""]?.attributes.addon??""))),w=[{title:"Overview",path:"overview",icon:"mdi:view-dashboard",type:"sections",max_columns:3,header:{layout:"start",badges_position:"bottom",badges_wrap:"wrap",card:$0(u(C,"needs_you_count"),u(C,"approvals_waiting"))},badges:P0(C),sections:[{type:"grid",column_span:2,cards:[{type:"custom:hisho-needs-you-card",title:"Needs you",limit:5,...E},...t?[z({type:"todo-list",entity:t,title:"Today",hide_completed:!0,...E})]:[],{type:"custom:hisho-ask-card",...E}]},{type:"grid",cards:[{type:"custom:hisho-fleet-card",...E},{type:"custom:hisho-load-card",...E},...S?[{type:"custom:hisho-addon-card",addon:S.name,...E}]:[]]}]},Y({title:"Machines",path:"machines",icon:"mdi:server"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-pulse-card",...E}]},...["souko_check","backup_last_good","approvals_waiting","logins_not_in_vault","trust_window"].some(l=>u(C,l))?[{type:"grid",column_span:4,cards:[{type:"custom:hisho-setup-card",...E}]}]:[],...V.map(l=>[{type:"custom:hisho-machine-card",machine:l.name}])]),Y({title:"Devices",path:"devices",icon:"mdi:devices"},n.size?f3.filter(l=>n.has(l)).map(l=>({type:"grid",column_span:Math.min(4,n.get(l).length),cards:[{type:"heading",heading:F0[l]},...n.get(l).map(N=>({type:"custom:hisho-device-card",device:N}))]})):[{type:"grid",column_span:2,cards:[z({type:"markdown",...E,content:T0})]}]),Y({title:"Add-ons",path:"addons",icon:"mdi:puzzle"},[...u(C,"addon_updates")?[{type:"grid",column_span:2,cards:[{type:"custom:hisho-store-card",...E}]}]:[],...M.map(l=>[{type:"custom:hisho-device-card",device:l.name}])]),...t||i||o?[Y({title:"Today",path:"today",icon:"mdi:calendar-today"},[t?[z({type:"todo-list",entity:t,title:"Today"})]:[],o?{type:"grid",column_span:3,cards:[{type:"custom:hisho-calendar-card",...E}]}:i?{type:"grid",column_span:3,cards:[z({type:"calendar",entities:[i],initial_view:"dayGridMonth",title:"Due dates",...E})]}:[]])]:[],...a.length||p?[Y({title:"Kids' PCs",path:"kids",icon:"mdi:human-child"},[...a.map(l=>w0(e,l)),...p?[p]:[]])]:[],Y({title:"Projects",path:"projects",icon:"mdi:folder-multiple"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-chat-card",...E}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-projects-card",...E}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-jobs-card",title:"All jobs",limit:50,...E}]}]),Y({title:"Conversations",path:"conversations",icon:"mdi:message-text-clock"},[{type:"grid",column_span:3,cards:[{type:"custom:hisho-conversations-card",...E}]}]),Y({title:"Phone",path:"phone",icon:"mdi:cellphone-message"},[[z({type:"entities",title:"Hisho phone app",entities:d}),z({type:"markdown",content:"Send a message to the Hisho phone app from an automation or script with `notify.send_message` on the **Hisho Phone app** entity."})]]),Y({title:"Usage",path:"usage",icon:"mdi:chart-bar"},[{type:"grid",column_span:2,cards:[{type:"custom:hisho-usage-card",...E}]}])],y=e.themes?.themes?.[g3]?g3:void 0;return{title:"Hisho",views:w.map(l=>({...l,background:x,...y?{theme:y}:{}}))}}var m2=class extends HTMLElement{static async generate(H,C){return R0(C,H)}};var D0="0.21.0";o3();var O3=[["hisho-home-card",p2,"Hisho home","The house's controls on one page: at a glance, scenes, lights, shades, climate, doors, media and cameras (tabs on a phone). For everyone, not only admins."],["hisho-control-center-card",J1,"Hisho control center","Hisho's Overview in one wide card: your day, decisions, what Hisho is doing and did, Ask Hisho. Best in a panel view."],["hisho-pulse-card",M2,"Hisho pulse","Machines online, needs you, jobs, sync conflicts, with their last 24 hours."],["hisho-load-card",r2,"Hisho load","How loaded the running machines are: memory or GPU, as thin lines."],["hisho-setup-card",t2,"Hisho setup","Check my Souko, last good backup, approvals waiting, logins not in the vault, the trust window (End now)."],["hisho-ask-card",j1,"Ask Hisho","Ask Hisho anything, right on the dashboard (the same Hisho as Assist)."],["hisho-fleet-card",z1,"Hisho fleet","Every machine as a rack list (or `look: lights`): its light and what it does; tap for wake / park, maintenance."],["hisho-machine-card",X1,"Hisho machine","One machine in full: readings, services, its add-on buttons."],["hisho-needs-you-card",C2,"Hisho needs you","Hisho's needs-you list: acknowledge, snooze, investigate."],["hisho-device-card",H2,"Hisho device","A box an add-on knows (TrueNAS, a Proxmox host...) or an add-on."],["hisho-addon-card",K1,"Hisho add-on card","An add-on's own overview card (Gov bids, Invoicing's Money): its rows, each linking to its page."],["hisho-jobs-card",V2,"Hisho jobs","Hisho's jobs: cancel, retry, clear."],["hisho-projects-card",L2,"Hisho projects","Active projects, what waits on you, open or archive."],["hisho-store-card",e2,"Hisho add-on store","Install, update, roll back or remove add-ons; repositories."],["hisho-calendar-card",a2,"Hisho calendar","Your calendar: every company's events and Hisho's due dates in one agenda, each in its company's colour."],["hisho-chat-card",o2,"Hisho chat","The Hisho chat (as on Hisho's Projects page): ask anything; project work goes to a thread, shown as a card you can open, answer, approve and mark done. Admins only."],["hisho-conversations-card",i2,"Hisho conversations","What people asked Hisho through Home Assistant (30 days): who, where, when; open or delete one. Admins only."],["hisho-usage-card",A2,"Hisho what gets used","Which pages and buttons get used most and least, on Hisho's dashboard, the Hisho app and these cards, and when there is enough to clean up."]];for(let[e,H]of O3)customElements.get(e)||customElements.define(e,H);customElements.get("ll-strategy-dashboard-hisho")||customElements.define("ll-strategy-dashboard-hisho",m2);var C1=window;C1.customCards=C1.customCards||[];for(let[e,,H,C]of O3)C1.customCards.some(V=>V.type===e)||C1.customCards.push({type:e,name:H,description:C,preview:!1,documentationURL:"https://github.com/YepizTechJonathan/hisho-ha-cards"});C1.customStrategies=C1.customStrategies||[];C1.customStrategies.some(e=>e.type==="hisho")||C1.customStrategies.push({type:"hisho",strategyType:"dashboard",name:"Hisho",description:"A full Hisho dashboard: fleet, needs you, machines, devices, add-ons, projects, conversations."});console.info(`%c HISHO-HA-CARDS %c ${D0} `,"background:#151515;color:#eee","background:#444;color:#fff");export{D0 as VERSION};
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
