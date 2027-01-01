var T1=globalThis,R1=T1.ShadowRoot&&(T1.ShadyCSS===void 0||T1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Z2=Symbol(),r5=new WeakMap,v1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==Z2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(R1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=r5.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&r5.set(C,H))}return H}toString(){return this.cssText}},F1=r=>new v1(typeof r=="string"?r:r+"",void 0,Z2),O=(r,...H)=>{let C=r.length===1?r[0]:H.reduce((V,L,e)=>V+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+r[e+1],r[0]);return new v1(C,r,Z2)},M5=(r,H)=>{if(R1)r.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=T1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,r.appendChild(V)}},h2=R1?r=>r:r=>r instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return F1(C)})(r):r;var{is:T3,defineProperty:R3,getOwnPropertyDescriptor:F3,getOwnPropertyNames:D3,getOwnPropertySymbols:_3,getPrototypeOf:E3}=Object,D1=globalThis,t5=D1.trustedTypes,N3=t5?t5.emptyScript:"",I3=D1.reactiveElementPolyfillSupport,x1=(r,H)=>r,S2={toAttribute(r,H){switch(H){case Boolean:r=r?N3:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,H){let C=r;switch(H){case Boolean:C=r!==null;break;case Number:C=r===null?null:Number(r);break;case Object:case Array:try{C=JSON.parse(r)}catch{C=null}}return C}},o5=(r,H)=>!T3(r,H),i5={attribute:!0,type:String,converter:S2,reflect:!1,useDefault:!1,hasChanged:o5};Symbol.metadata??=Symbol("metadata"),D1.litPropertyMetadata??=new WeakMap;var q=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=i5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&R3(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:e}=F3(this.prototype,H)??{get(){return this[C]},set(t){this[C]=t}};return{get:L,set(t){let i=L?.call(this);e?.call(this,t),this.requestUpdate(H,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??i5}static _$Ei(){if(this.hasOwnProperty(x1("elementProperties")))return;let H=E3(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(x1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(x1("properties"))){let C=this.properties,V=[...D3(C),..._3(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(h2(L))}else H!==void 0&&C.push(h2(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return M5(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:S2).toAttribute(C,V.type);this._$Em=H,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let e=V.getPropertyOptions(L),t=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:S2;this._$Em=L;let i=t.fromAttribute(C,e.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(H,C,V,L=!1,e){if(H!==void 0){let t=this.constructor;if(L===!1&&(e=this[H]),V??=t.getPropertyOptions(H),!((V.hasChanged??o5)(e,C)||V.useDefault&&V.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(t._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:e},t){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,t??C??this[H]),e!==!0||t!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,e]of V){let{wrapped:t}=e,i=this[L];t!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,e,i)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};q.elementStyles=[],q.shadowRootOptions={mode:"open"},q[x1("elementProperties")]=new Map,q[x1("finalized")]=new Map,I3?.({ReactiveElement:q}),(D1.reactiveElementVersions??=[]).push("2.1.2");var w2=globalThis,a5=r=>r,_1=w2.trustedTypes,A5=_1?_1.createPolicy("lit-html",{createHTML:r=>r}):void 0,m5="$lit$",J=`lit$${Math.random().toFixed(9).slice(2)}$`,v5="?"+J,W3=`<${v5}>`,M1=document,u1=()=>M1.createComment(""),Z1=r=>r===null||typeof r!="object"&&typeof r!="function",$2=Array.isArray,z3=r=>$2(r)||typeof r?.[Symbol.iterator]=="function",g2=`[ 	
\f\r]`,c1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,n5=/-->/g,d5=/>/g,e1=RegExp(`>|${g2}(?:([^\\s"'>=/]+)(${g2}*=${g2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),s5=/'/g,p5=/"/g,x5=/^(?:script|style|textarea|title)$/i,B2=r=>(H,...C)=>({_$litType$:r,strings:H,values:C}),M=B2(1),g1=B2(2),K0=B2(3),t1=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),l5=new WeakMap,r1=M1.createTreeWalker(M1,129);function c5(r,H){if(!$2(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return A5!==void 0?A5.createHTML(H):H}var U3=(r,H)=>{let C=r.length-1,V=[],L,e=H===2?"<svg>":H===3?"<math>":"",t=c1;for(let i=0;i<C;i++){let o=r[i],a,A,n=-1,s=0;for(;s<o.length&&(t.lastIndex=s,A=t.exec(o),A!==null);)s=t.lastIndex,t===c1?A[1]==="!--"?t=n5:A[1]!==void 0?t=d5:A[2]!==void 0?(x5.test(A[2])&&(L=RegExp("</"+A[2],"g")),t=e1):A[3]!==void 0&&(t=e1):t===e1?A[0]===">"?(t=L??c1,n=-1):A[1]===void 0?n=-2:(n=t.lastIndex-A[2].length,a=A[1],t=A[3]===void 0?e1:A[3]==='"'?p5:s5):t===p5||t===s5?t=e1:t===n5||t===d5?t=c1:(t=e1,L=void 0);let v=t===e1&&r[i+1].startsWith("/>")?" ":"";e+=t===c1?o+W3:n>=0?(V.push(a),o.slice(0,n)+m5+o.slice(n)+J+v):o+J+(n===-2?i:v)}return[c5(r,e+(r[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},h1=class r{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let e=0,t=0,i=H.length-1,o=this.parts,[a,A]=U3(H,C);if(this.el=r.createElement(a,V),r1.currentNode=this.el.content,C===2||C===3){let n=this.el.content.firstChild;n.replaceWith(...n.childNodes)}for(;(L=r1.nextNode())!==null&&o.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let n of L.getAttributeNames())if(n.endsWith(m5)){let s=A[t++],v=L.getAttribute(n).split(J),u=/([.?@])?(.*)/.exec(s);o.push({type:1,index:e,name:u[2],strings:v,ctor:u[1]==="."?b2:u[1]==="?"?O2:u[1]==="@"?y2:d1}),L.removeAttribute(n)}else n.startsWith(J)&&(o.push({type:6,index:e}),L.removeAttribute(n));if(x5.test(L.tagName)){let n=L.textContent.split(J),s=n.length-1;if(s>0){L.textContent=_1?_1.emptyScript:"";for(let v=0;v<s;v++)L.append(n[v],u1()),r1.nextNode(),o.push({type:2,index:++e});L.append(n[s],u1())}}}else if(L.nodeType===8)if(L.data===v5)o.push({type:2,index:e});else{let n=-1;for(;(n=L.data.indexOf(J,n+1))!==-1;)o.push({type:7,index:e}),n+=J.length-1}e++}}static createElement(H,C){let V=M1.createElement("template");return V.innerHTML=H,V}};function n1(r,H,C=r,V){if(H===t1)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,e=Z1(H)?void 0:H._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(r),L._$AT(r,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=n1(r,L._$AS(r,H.values),L,V)),H}var f2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??M1).importNode(C,!0);r1.currentNode=L;let e=r1.nextNode(),t=0,i=0,o=V[0];for(;o!==void 0;){if(t===o.index){let a;o.type===2?a=new S1(e,e.nextSibling,this,H):o.type===1?a=new o.ctor(e,o.name,o.strings,this,H):o.type===6&&(a=new k2(e,this,H)),this._$AV.push(a),o=V[++i]}t!==o?.index&&(e=r1.nextNode(),t++)}return r1.currentNode=M1,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},S1=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=n1(this,H,C),Z1(H)?H===p||H==null||H===""?(this._$AH!==p&&this._$AR(),this._$AH=p):H!==this._$AH&&H!==t1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):z3(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==p&&Z1(this._$AH)?this._$AA.nextSibling.data=H:this.T(M1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=h1.createElement(c5(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let e=new f2(L,this),t=e.u(this.options);e.p(C),this.T(t),this._$AH=e}}_$AC(H){let C=l5.get(H.strings);return C===void 0&&l5.set(H.strings,C=new h1(H)),C}k(H){$2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let e of H)L===C.length?C.push(V=new r(this.O(u1()),this.O(u1()),this,this.options)):V=C[L],V._$AI(e),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=a5(H).nextSibling;a5(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},d1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,e){this.type=1,this._$AH=p,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=p}_$AI(H,C=this,V,L){let e=this.strings,t=!1;if(e===void 0)H=n1(this,H,C,0),t=!Z1(H)||H!==this._$AH&&H!==t1,t&&(this._$AH=H);else{let i=H,o,a;for(H=e[0],o=0;o<e.length-1;o++)a=n1(this,i[V+o],C,o),a===t1&&(a=this._$AH[o]),t||=!Z1(a)||a!==this._$AH[o],a===p?H=p:H!==p&&(H+=(a??"")+e[o+1]),this._$AH[o]=a}t&&!L&&this.j(H)}j(H){H===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},b2=class extends d1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===p?void 0:H}},O2=class extends d1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==p)}},y2=class extends d1{constructor(H,C,V,L,e){super(H,C,V,L,e),this.type=5}_$AI(H,C=this){if((H=n1(this,H,C,0)??p)===t1)return;let V=this._$AH,L=H===p&&V!==p||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,e=H!==p&&(V===p||L);L&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},k2=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){n1(this,H)}};var G3=w2.litHtmlPolyfillSupport;G3?.(h1,S1),(w2.litHtmlVersions??=[]).push("3.3.3");var u5=(r,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let e=C?.renderBefore??null;V._$litPart$=L=new S1(H.insertBefore(u1(),e),e,void 0,C??{})}return L._$AI(r),L};var P2=globalThis,D=class extends q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=u5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return t1}};D._$litElement$=!0,D.finalized=!0,P2.litElementHydrateSupport?.({LitElement:D});var Q3=P2.litElementPolyfillSupport;Q3?.({LitElement:D});(P2.litElementVersions??=[]).push("4.2.2");function Z5(r=""){return r?`linear-gradient(rgba(11, 10, 9, 0.6), rgba(11, 10, 9, 0.85)), url("${r}") center / cover no-repeat fixed, #0B0A09`:"#0B0A09"}var h5="ha-card { background: transparent; border: none; border-top: 1px solid #26231F; border-radius: 0; box-shadow: none; --primary-text-color: #ECE6DC; --secondary-text-color: #8C857B; --divider-color: #26231F; --primary-color: #DC143C; --card-background-color: transparent; --ha-card-background: transparent; }",j3=O`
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
  /* a routing grid (the Wireless Hub: devices x machines): lit = in use there, dashed = home, a button sends it there */
  .rg { overflow-x: auto; margin-top: 8px; }
  .rg-row { display: grid; grid-template-columns: minmax(120px, 1.3fr) repeat(var(--rg-cols), minmax(72px, 1fr)); gap: 6px; align-items: center; padding: 3px 0; }
  .rg-head { border-bottom: 1px solid var(--hisho-line, rgba(255, 255, 255, 0.08)); padding-bottom: 6px; font-size: 0.9em; }
  .rg-group { margin: 10px 0 2px; color: var(--hisho-brown-text); font-size: 0.85em; }
  .rg-cell { display: flex; align-items: center; justify-content: center; min-height: 36px; border-radius: 10px; font: inherit; font-size: 0.85em;
             border: 1px solid var(--hisho-line, rgba(255, 255, 255, 0.1)); background: var(--hisho-inset, rgba(255, 255, 255, 0.03)); color: var(--hisho-brown-text); }
  button.rg-cell { cursor: pointer; } button.rg-cell:hover { border-color: rgba(255, 255, 255, 0.3); color: var(--primary-text-color); }
  .rg-cell.rg-home { border-style: dashed; border-color: var(--hisho-brown); }
  .rg-cell.rg-here { background: var(--hisho-warn); border-color: var(--hisho-warn); color: #1a1816; font-weight: 700; }
  .rg-cell.rg-off { opacity: 0.45; }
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
`;function B(r){switch(r){case"up":case"on":case"ok":case"running":case"active":case"done":return"ok";case"warn":case"maintenance":case"away":case"needs_setup":case"blocked":case"queued":case"routed":return"warn";case"faulted":case"unreachable":case"problem":case"down":case"error":case"failed":case"critical":return"bad";case"decision":return"decide";default:return"off"}}function C1(r){let H=r===void 0?NaN:parseFloat(r);return Number.isFinite(H)?Math.max(0,Math.min(100,H)):void 0}var K3=O`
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
`,P=[j3,K3];var q3=[["machines_online","hub"],["machine_state","machine"],["box_state","box"],["addon_status","addon"]],S5=new WeakMap;function T2(r){let H=S5.get(r.entities??{});if(H&&H.devices===r.devices)return H.list;let C=Y3(r);return r.entities&&S5.set(r.entities,{devices:r.devices,list:C}),C}function g5(r){return T2(r).flatMap(H=>Object.values(H.entities).flat())}function Y3(r){let H=new Map;for(let V of Object.values(r.entities||{})){if(V.platform!=="hisho"||!V.device_id||!V.translation_key)continue;let L=H.get(V.device_id)??{};(L[V.translation_key]??=[]).push(V.entity_id),H.set(V.device_id,L)}let C=[];for(let[V,L]of H){let e=q3.find(([i])=>i in L)?.[1];if(!e)continue;let t=r.devices?.[V];C.push({id:V,name:t?.name_by_user||t?.name||V,kind:e,model:t?.model||"",entities:L})}return C.sort((V,L)=>V.name.localeCompare(L.name))}function R(r,H){return T2(r).filter(C=>C.kind===H)}function S(r){return R(r,"hub")[0]}function f1(r,H,C){if(!H)return;let V=H.toLowerCase();return T2(r).find(L=>(!C||L.kind===C)&&(L.id===H||L.name.toLowerCase()===V))}function Z(r,H){return r?.entities[H]?.[0]}function l(r,H,C){let V=Z(H,C);return V?r.states[V]:void 0}function i1(r,H,C){return(H?.entities[C]??[]).map(V=>r.states[V]).filter(V=>!!V)}function T(r){return!!r&&r.state!=="unavailable"&&r.state!=="unknown"}function F(r){let H=l(r,S(r),"actions_allowed");return new Set(H?.attributes.allowed??[])}function o1(r,H){let C=r?.attributes.friendly_name??"",V=H?H.name+" ":"";return C.startsWith(V)?C.slice(V.length):C}var b1=new Map,O5,f5="",b5;function y5(r=location.pathname){let H=r.split("/").filter(Boolean);return H.length?H[H.length-1]:"home"}function k5(r,H,C="",V=""){let L=JSON.stringify([r,H,C,V]);b1.set(L,(b1.get(L)??0)+1)}function E1(r){O5=r;let H=y5();H!==f5&&(f5=H,k5("view",H)),b5||(b5=setInterval(()=>{R2()},12e4),document.addEventListener("visibilitychange",()=>{document.hidden&&R2()}),window.addEventListener("pagehide",()=>{R2()}))}var X3="button, a, summary, select, label, ha-button, ha-icon-button, mwc-button, ha-switch, [role=button], .tile, .pill, .chip";function w5(r,H){let C=r;if(C.hishoCounted)return;let V=r.composedPath().find(t=>t instanceof HTMLElement&&t.matches?.(X3));if(!V)return;C.hishoCounted=!0;let L=[...V.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join(" ").replace(/\s+/g," ").trim(),e=V.getAttribute("aria-label")||V.getAttribute("label")||L||(V.textContent??"").trim().split(`
`)[0].trim()||V.getAttribute("title")||V.tagName.toLowerCase();k5("press",y5(),H,e.slice(0,80))}async function R2(){let r=O5;if(!b1.size||!r||!F(r).has("usage.record"))return 0;let H=[...b1].map(([C,V])=>{let[L,e,t,i]=JSON.parse(C);return{kind:L,page:e,card:t,control:i,n:V}});b1.clear();try{await r.callService("hisho","run_action",{action:"usage.record",target:"",args:{events:H}},void 0,!1)}catch{}return H.length}var h=class extends D{static{this.properties={hass:{attribute:!1},config:{attribute:!1}}}static{this.styles=P}constructor(){super(),this.addEventListener("click",H=>w5(H,this.usageName()))}usageName(){return String(this.config?.title??this.localName.replace(/^hisho-/,"").replace(/-card$/,"").replace(/-/g," "))}setConfig(H){if(!H)throw new Error("Invalid configuration");this.config=H}shouldUpdate(H){if(!H.has("hass")||H.size>1)return!0;let C=H.get("hass");return!C||C.entities!==this.hass.entities||C.devices!==this.hass.devices||C.user!==this.hass.user?!0:g5(this.hass).some(V=>C.states[V]!==this.hass.states[V])}getCardSize(){return 4}getGridOptions(){return{columns:12,min_columns:6}}frame(H){return this.config.embedded?M`<div class="embedded">${H}</div>`:M`<ha-card>${H}</ha-card>`}render(){return!this.hass||!this.config?M``:this.hass.user&&!this.hass.user.is_admin?M`<ha-card><div class="empty">Hisho is for Home Assistant administrators.</div></ha-card>`:S(this.hass)?(E1(this.hass),this.body()):M`<ha-card><div class="empty">
        The Hisho integration is not set up: Settings › Devices &amp; services › Add integration › Hisho.
      </div></ha-card>`}heading(H){let C=this.config.title??H;return C?M`<div class="title">${C}</div>`:M``}};var F2=class extends D{static{this.properties={text:{},open:{type:Boolean,reflect:!0}}}static{this.styles=O`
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
  `}ask(H){return this.text=H,this.open=!0,new Promise(C=>this.resolve=C)}done(H){this.open=!1,this.resolve?.(H),this.resolve=void 0}render(){return M`<div class="box" role="alertdialog" aria-modal="true">
      <p>${this.text}</p>
      <div class="row">
        <button @click=${()=>this.done(!1)}>Cancel</button>
        <button class="yes" @click=${()=>this.done(!0)}>Yes</button>
      </div>
    </div>`}};customElements.get("hisho-confirm")||customElements.define("hisho-confirm",F2);function G(r,H){let C=r.shadowRoot??r,V=C.querySelector("hisho-confirm");return V||(V=document.createElement("hisho-confirm"),C.appendChild(V)),V.ask(H)}async function f(r,H,C,V="",L={},e){return e&&!await G(r,e)?!1:(await H.callService("hisho","run_action",{action:C,target:V,args:L,confirm:!!e}),!0)}async function N1(r,H,C,V){if(!await G(r,`Shut down ${V}? It closes its apps and shuts down properly (Windows warns for 1 minute first). Hisho tells you when it is off.`))return!1;let L=i=>H.callService("hisho","run_action",{action:"machine.shutdown",target:C,args:i,confirm:!0},void 0,!0,!0),t=(await L({}))?.response??{};return t.busy&&await G(r,`${t.error} Shut it down anyway?`)&&await L({anyway:!0}),!0}async function z(r,H,C,V,L){return L&&!await G(r,L)?!1:(await H.callService("switch",V?"turn_on":"turn_off",{},{entity_id:C}),!0)}async function I1(r,H,C,V){return V&&!await G(r,V)?!1:(await H.callService("button","press",{},{entity_id:C}),!0)}function k(r,H){r.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:H},bubbles:!0,composed:!0}))}function b(r,H="i"){return M`<svg class=${H} viewBox="0 0 24 24" aria-hidden="true">${g1`<path d=${r}></path>`}</svg>`}function D2(r,H){let V=2*Math.PI*22,L=V*.75,e=H>=95?"var(--hisho-crit)":H>=85?"var(--hisho-warn)":"var(--hisho-accent-text)";return M`<div class="ring" title="${r} ${Math.round(H)}%">
    <svg viewBox="0 0 56 56">${g1`
      <circle class="track" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round"
        stroke-dasharray="${L} ${V}" transform="rotate(135 28 28)"></circle>
      <circle class="val" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round" style="color:${e}"
        stroke=${e} stroke-dasharray="${L} ${V}" stroke-dashoffset=${L*(1-H/100)}
        transform="rotate(135 28 28)"></circle>`}
    </svg>
    <span class="rv">${Math.round(H)}<small>%</small></span><span class="rl">${r}</span>
  </div>`}function Y(r,H=new Date){let C=r.config?.time_zone,V=L=>new Intl.DateTimeFormat("en-US",{...L,timeZone:C}).format(H);return{hour:Number(V({hour:"numeric",hourCycle:"h23"}))%24,time:V({hour:"numeric",minute:"2-digit"}),date:V({weekday:"long",month:"long",day:"numeric"})}}function W1(r,H=new Date){let{hour:C}=Y(r,H),V=C<5?"Good night":C<12?"Good morning":C<18?"Good afternoon":C<22?"Good evening":"Good night",L=r.user?.name?.split(" ")[0];return L?`${V}, ${L}.`:`${V}.`}function $5(r){let H=window.location.pathname.split("/")[1]??"";window.history.pushState(null,"",`/${H}/${r}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var P5=5*6e4,B5=new Map;function J3(r,H,C=24,V=48,L=Date.now()){let e=`${H}|${C}|${V}`,t=B5.get(e);if(t&&L-t.at<P5)return t.points;let i=L-C*36e5,o=r.callWS({type:"history/history_during_period",start_time:new Date(i).toISOString(),end_time:new Date(L).toISOString(),entity_ids:[H],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(a=>C0((a?.[H]??[]).map(A=>[A.lu*1e3,parseFloat(A.s)]).filter(([,A])=>Number.isFinite(A)),i,L,V)).catch(()=>[]);return B5.set(e,{at:L,points:o}),o}function C0(r,H,C,V){if(!r.length)return[];let L=[],e=0,t=r[0][1];for(let i=1;i<=V;i++){let o=H+(C-H)*i/V;for(;e<r.length&&r[e][0]<=o;)t=r[e++][1];L.push(t)}return L}function H0(r,H,C){let V=H??Math.min(...r),e=(C??Math.max(...r))-V||1,t=r.map((o,a)=>[a/Math.max(1,r.length-1)*100,30-(o-V)/e*24-2]),i=`M${t[0][0]},${t[0][1]}`;for(let o=0;o<t.length-1;o++){let a=t[o-1]??t[o],A=t[o],n=t[o+1],s=t[o+2]??n;i+=` C${A[0]+(n[0]-a[0])/6},${A[1]+(n[1]-a[1])/6} ${n[0]-(s[0]-A[0])/6},${n[1]-(s[1]-A[1])/6} ${n[0]},${n[1]}`}return{line:i,area:`${i} L100,30 L0,30 Z`}}var V0=0,_2=class extends D{constructor(){super();this.gradId=`hs${++V0}`;this.fetched=0;this.hours=24,this.points=[],this.tone="var(--hisho-accent-text, #8cc7a1)"}static{this.properties={hass:{attribute:!1},entity:{},hours:{type:Number},tone:{},min:{type:Number},max:{type:Number},points:{state:!0}}}static{this.styles=O`
    :host { display: block; height: 46px; pointer-events: none; }
    svg { width: 100%; height: 100%; display: block; }
  `}willUpdate(C){this.hass&&this.entity&&(C.has("entity")||Date.now()-this.fetched>P5)&&(this.fetched=Date.now(),J3(this.hass,this.entity,this.hours).then(V=>this.points=V))}render(){if(this.points.length<2)return M``;let{line:C,area:V}=H0(this.points,this.min,this.max);return M`<svg viewBox="0 0 100 30" preserveAspectRatio="none">${g1`
      <defs><linearGradient id=${this.gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.tone} stop-opacity="0.32"></stop>
        <stop offset="1" stop-color=${this.tone} stop-opacity="0"></stop></linearGradient></defs>
      <path d=${V} fill="url(#${this.gradId})"></path>
      <path d=${C} fill="none" stroke=${this.tone} stroke-width="1.6" vector-effect="non-scaling-stroke"
        stroke-linejoin="round" stroke-linecap="round"></path>`}</svg>`}};customElements.get("hisho-spark")||customElements.define("hisho-spark",_2);var T5="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var R5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var F5="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var D5="M12,3A9,9 0 0,0 3,12H0L4,16L8,12H5A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19C10.5,19 9.09,18.5 7.94,17.7L6.5,19.14C8.04,20.3 9.94,21 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M14,12A2,2 0 0,0 12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12Z";var _5="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var E5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var N5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var a1="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var I5="M23 12L20.6 9.2L20.9 5.5L17.3 4.7L15.4 1.5L12 3L8.6 1.5L6.7 4.7L3.1 5.5L3.4 9.2L1 12L3.4 14.8L3.1 18.5L6.7 19.3L8.6 22.5L12 21L15.4 22.5L17.3 19.3L20.9 18.5L20.6 14.8L23 12M18.7 16.9L16 17.5L14.6 19.9L12 18.8L9.4 19.9L8 17.5L5.3 16.9L5.5 14.1L3.7 12L5.5 9.9L5.3 7.1L8 6.5L9.4 4.1L12 5.2L14.6 4.1L16 6.5L18.7 7.1L18.5 9.9L20.3 12L18.5 14.1L18.7 16.9M16.6 7.6L18 9L10 17L6 13L7.4 11.6L10 14.2L16.6 7.6Z";var W5="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H9.18C9.6,1.84 10.7,1 12,1C13.3,1 14.4,1.84 14.82,3H19M12,3A1,1 0 0,0 11,4A1,1 0 0,0 12,5A1,1 0 0,0 13,4A1,1 0 0,0 12,3M7,7V5H5V19H19V5H17V7H7M11,9H13V13.5H11V9M11,15H13V17H11V15Z";var z5="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M7.5,13.5L9,12L11,14L15.5,9.5L17,11L11,17L7.5,13.5Z";var U5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var G5="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z";var Q5="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var s1="M11.7 20H11.3L10.9 17.4C9.7 17.2 8.7 16.5 7.9 15.6L5.5 16.6L4.7 15.3L6.8 13.7C6.4 12.5 6.4 11.3 6.8 10.1L4.7 8.7L5.5 7.4L7.9 8.4C8.7 7.5 9.7 6.9 10.9 6.6L11.2 4H12.7L13.1 6.6C14.3 6.8 15.4 7.5 16.1 8.4L18.5 7.4L19.3 8.7L17.2 10.2C17.4 10.8 17.5 11.4 17.5 12H18C18.5 12 19 12.1 19.5 12.2V12L19.4 11L21.5 9.4C21.7 9.2 21.7 9 21.6 8.8L19.6 5.3C19.5 5 19.3 5 19 5L16.5 6C16 5.6 15.4 5.3 14.8 5L14.4 2.3C14.5 2.2 14.2 2 14 2H10C9.8 2 9.5 2.2 9.5 2.4L9.1 5.1C8.5 5.3 8 5.7 7.4 6L5 5C4.7 5 4.5 5 4.3 5.3L2.3 8.8C2.2 9 2.3 9.2 2.5 9.4L4.6 11L4.5 12L4.6 13L2.5 14.7C2.3 14.9 2.3 15.1 2.4 15.3L4.4 18.8C4.5 19 4.7 19 5 19L7.5 18C8 18.4 8.6 18.7 9.2 19L9.6 21.7C9.6 21.9 9.8 22.1 10.1 22.1H12.6C12.1 21.4 11.9 20.7 11.7 20M16 12.3V12C16 9.8 14.2 8 12 8S8 9.8 8 12C8 14.2 9.8 16 12 16C12.7 14.3 14.2 12.9 16 12.3M10 12C10 10.9 10.9 10 12 10S14 10.9 14 12 13.1 14 12 14 10 13.1 10 12M18 14.5V13L15.8 15.2L18 17.4V16C19.4 16 20.5 17.1 20.5 18.5C20.5 18.9 20.4 19.3 20.2 19.6L21.3 20.7C22.5 18.9 22 16.4 20.2 15.2C19.6 14.7 18.8 14.5 18 14.5M18 21C16.6 21 15.5 19.9 15.5 18.5C15.5 18.1 15.6 17.7 15.8 17.4L14.7 16.3C13.5 18.1 14 20.6 15.8 21.8C16.5 22.2 17.2 22.5 18 22.5V24L20.2 21.8L18 19.5V21Z";var j5="M22,18H17A1,1 0 0,1 16,17V7A1,1 0 0,1 17,6H22A1,1 0 0,1 23,7V17A1,1 0 0,1 22,18M22,8H17V9H22V8M22,10H17V11H22V10M9,15V17H10V18H5V17H6V15H2A1,1 0 0,1 1,14V7A1,1 0 0,1 2,6H13A1,1 0 0,1 14,7V14A1,1 0 0,1 13,15H9M12,8H3V13H12V8Z";var K5="M2 7H4.5V17H3V8.5H2M22 7V16H14V17H7V16H6V7M10 9H8V12H10M13 9H11V12H13M20 9H15V14H20V9Z";var q5="M20 17H22V15H20V17M20 7V13H22V7M4 2C2.89 2 2 2.89 2 4V20C2 21.11 2.89 22 4 22H16C17.11 22 18 21.11 18 20V8L12 2M4 4H11V9H16V20H4Z";var z1="M15 14C16.33 14 19 14.67 19 16V17H11V16C11 14.67 13.67 14 15 14M15 13C16.11 13 17 12.11 17 11S16.11 9 15 9C13.9 9 13 9.89 13 11C13 12.11 13.9 13 15 13M22 8V18C22 19.11 21.11 20 20 20H4C2.9 20 2 19.11 2 18V6C2 4.89 2.9 4 4 4H10L12 6H20C21.11 6 22 6.9 22 8M20 8H4V18H20V8Z";var Y5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var U1="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var E2="M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z";var X5="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var N2="M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z";var G1="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var J5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z";var C3="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9";var H3="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M12,6A3,3 0 0,1 15,9C15,10.31 14.17,11.42 13,11.83V14H15V16H13V18H11V11.83C9.83,11.42 9,10.31 9,9A3,3 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var V3="M21 11C21 16.5 17.2 21.7 12 23C6.8 21.7 3 16.5 3 11V5L12 1L21 5V11M12 21C15.8 20 19 15.5 19 11.2V6.3L12 3.2L5 6.3V11.2C5 15.5 8.2 20 12 21M14.8 11H10.5V8.5C10.5 7.7 11.2 7.2 12 7.2S13.5 7.7 13.5 8.5V9H14.8V8.5C14.8 7.1 13.4 6 12 6S9.2 7.1 9.2 8.5V11C8.6 11 8 11.6 8 12.2V15.7C8 16.4 8.6 17 9.2 17H14.7C15.4 17 16 16.4 16 15.8V12.3C16 11.6 15.4 11 14.8 11Z",L3="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M14.8,11V9.5C14.8,8.1 13.4,7 12,7C10.6,7 9.2,8.1 9.2,9.5V11C8.6,11 8,11.6 8,12.2V15.7C8,16.4 8.6,17 9.2,17H14.7C15.4,17 16,16.4 16,15.8V12.3C16,11.6 15.4,11 14.8,11M13.5,11H10.5V9.5C10.5,8.7 11.2,8.2 12,8.2C12.8,8.2 13.5,8.7 13.5,9.5V11Z";var e3="M12,3A3,3 0 0,0 9,6C9,9 14,13 6,13A2,2 0 0,0 4,15V17H20V15A2,2 0 0,0 18,13C10,13 15,9 15,6C15,4 13.66,3 12,3M6,19V21H18V19H6Z";var O1="M6,2V8H6V8L10,12L6,16V16H6V22H18V16H18V16L14,12L18,8V8H18V2H6M16,16.5V20H8V16.5L12,12.5L16,16.5M12,11.5L8,7.5V4H16V7.5L12,11.5Z";var y1="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z";var L0=[[/gpu/i,K5],[/workstation|desktop/i,j5],[/control|core/i,G1],[/tools|nas|storage/i,N2]];function M3(r){return L0.find(([H])=>H.test(r.model))?.[1]??N2}function t3(r){let H=Z(r,"gpu_usage"),C=Z(r,"memory_usage");return/gpu/i.test(r.model)&&H?[H,"GPU"]:C?[C,"Memory"]:H?[H,"GPU"]:void 0}var i3=[["CPU","cpu_usage"],["Mem","memory_usage"],["Swap","swap_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]];function j1(r,H){let C=l(r,H,"memory_usage");return T(C)?C.attributes.warnings??[]:[]}var r3=r=>r>=1024?`${(r/1024).toFixed(1)} GB`:`${Math.round(r)} MB`;function I2(r,H){let C=l(r,H,"memory_usage"),L=(T(C)?C.attributes.top_apps??[]:[]).slice(0,4).map(o=>`${o.app}${o.count>1?` \xD7${o.count}`:""} ${r3(o.rss_mb)}`+(o.cpu>=5?` (${Math.round(o.cpu)}% CPU)`:"")).join(" \xB7 "),e=l(r,H,"claude_sessions"),t=T(e)?Number(e.state):0,i=t?`${t} session${t===1?"":"s"} \xB7 ${r3(Number(e.attributes.memory_mb??0))}`:"";return{apps:L,claude:i}}function e0(r,H){let C=r.hass.states[H]?.state==="on";return M`<label class="switch" title="Fleet maintenance">
    <input type="checkbox" .checked=${C}
      @change=${V=>{let L=V.target;z(r,r.hass,H,L.checked,L.checked?"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.":void 0).then(e=>{e||(L.checked=C)})}} />Fleet maintenance</label>`}function W2(r){return r.replace(/^Hashira (Kocho )?/,"")}function r0(r,H){let C=l(r,H,"machine_state"),V=l(r,H,"awake");if(!(l(r,H,"online")?.state==="on"))return T(V)?V.state:String(C?.attributes.reason??C?.state??"off");let e=j1(r,H),t=C1(l(r,H,"memory_usage")?.state),i=C1(l(r,H,"cpu_usage")?.state),o=T(V)?V.state:C?.attributes.role??H.model??"";return e.length?[o,`\u26A0 ${e.join(" \xB7 ")}`].filter(Boolean).join(" \xB7 "):[o,i!==void 0?`${Math.round(i)}% CPU`:"",t!==void 0?`${Math.round(t)}% memory`:""].filter(Boolean).join(" \xB7 ")}var Q1=class extends h{static{this.properties={...h.properties,expanded:{state:!0}}}static{this.styles=[P,O`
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
  `]}static getStubConfig(){return{type:"custom:hisho-fleet-card"}}constructor(){super(),this.expanded=new Set}flip(H){let C=new Set(this.expanded);C.delete(H)||C.add(H),this.expanded=C}body(){let H=this.hass,C=R(H,"machine"),V=S(H),L=l(H,V,"machines_online"),e=Z(V,"fleet_maintenance"),t=l(H,V,"core_reachable"),i=new Map;for(let A of C){let n=H.devices?.[A.id]?.area_id,s=n&&H.areas?.[n]?.name||"Machines";i.set(s,[...i.get(s)??[],A])}let o=A=>l(H,A,"online")?.state==="on",a=this.config.look==="lights";return this.frame(M`
      <div class="head">
        ${this.heading("Machines")}
        <div class="row">
          ${t?.state==="off"?M`<span class="chip bad">Hisho Core unreachable</span>`:""}
          ${L&&!a?M`<span class="muted num">${L.state} of ${C.length} up</span>`:""}
        </div>
      </div>
      ${a?M`<div class="lights">${[...C].sort((A,n)=>Number(o(n))-Number(o(A))).map(A=>this.row(A,!1))}</div>`:[...i].map(([A,n])=>M`${i.size>1?M`<div class="group">${A}</div>`:""}
        ${[...n].sort((s,v)=>Number(o(v))-Number(o(s))).map(s=>this.row(s,!0))}`)}
      ${e&&!a?M`<div style="margin-top:10px">${e0(this,e)}</div>`:""}
    `)}row(H,C){let V=this.hass,L=l(V,H,"machine_state"),e=Z(H,"maintenance"),t=e?V.states[e]?.state==="on":!1,i=l(V,H,"online")?.state==="on",o=t?"warn":i?B(L?.state):B(L?.state)==="bad"?"bad":"off",a=this.expanded.has(H.id);return M`<div class="rack ${i?"":"asleep"}" @click=${()=>this.flip(H.id)}>
        <span class="dot ${o}"></span><span class="n">${W2(H.name)}</span>
        ${C?M`<span class="s ${o==="bad"?"bad":j1(V,H).length?"warn":""}">${t?"maintenance":r0(V,H)}</span>`:""}
      </div>
      ${a?M`<div class="open">${this.details(H)}</div>`:""}`}details(H){let C=this.hass,V=l(C,H,"machine_state"),L=V?.attributes.power??[],e=F(C),t=V?.attributes.machine??H.name,i=Z(H,"maintenance"),o=i?C.states[i]?.state==="on":!1,a=[["CPU","cpu_usage"],["Memory","memory_usage"],["Swap","swap_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]].map(([n,s])=>[n,C1(l(C,H,s)?.state)]).filter(n=>n[1]!==void 0),A=I2(C,H);return M`${a.length||A.claude||A.apps?M`<div class="kv">${a.map(([n,s])=>M`<span>${n}</span><span>${Math.round(s)}%</span>`)}
      ${A.claude?M`<span>Claude</span><span>${A.claude}</span>`:""}
      ${A.apps?M`<span>Most memory</span><span>${A.apps}</span>`:""}</div>`:""}
      <div class="row">
        ${L.includes("wake")&&e.has("machine.wake")?M`<button class="act primary" @click=${()=>f(this,C,"machine.wake",t)}>Wake</button>`:""}
        ${L.includes("park")&&e.has("machine.park")?M`<button class="act" @click=${()=>f(this,C,"machine.park",t,{},`Park ${H.name}? It powers off until something needs it.`)}>Park</button>`:""}
        ${L.includes("shutdown")&&e.has("machine.shutdown")?M`<button class="act" @click=${()=>N1(this,C,t,H.name)}>Shut down</button>`:""}
        ${i?M`<button class="act" @click=${()=>z(this,C,i,!o,o?void 0:`Put ${H.name} in maintenance? Its alerts are held and its VM shuts down.`)}>${o?"End maintenance":"Maintenance"}</button>`:""}
        ${V?M`<button class="act" @click=${()=>k(this,V.entity_id)}>History</button>`:""}
      </div>`}};var K1="M12.11 3.1C13.79 4.04 15.71 5.53 16.58 6.6L18.46 4.66C17.5 3.56 15.48 2.2 13.86 1.33ZM19.33 2.43C18.55 6.24 17.32 9.74 15.46 12.74V6.17H12.78V16.32C11.43 17.81 9.85 19.12 8.04 20.22C8.68 20.63 9.59 21.61 9.98 22.16C11.01 21.5 11.95 20.79 12.82 20.03C13.03 21.89 13.81 22.48 15.78 22.48C16.26 22.48 17.87 22.48 18.37 22.48C20.46 22.48 21.12 21.32 21.4 17.81C20.66 17.6 19.59 17.14 18.99 16.69C18.9 19.39 18.76 19.99 18.12 19.99C17.77 19.99 16.51 19.99 16.24 19.99C15.57 19.99 15.46 19.85 15.46 18.84V17.37C17.02 15.52 18.28 13.43 19.31 11.14C19.93 12.97 20.41 15.04 20.5 16.48L23 15.79C22.82 13.91 22.06 11.14 21.05 9.01L20.07 9.28C20.8 7.34 21.4 5.25 21.9 3.03ZM8.1 1.47C6.41 2.23 3.66 2.89 1.21 3.26C1.5 3.83 1.85 4.75 1.96 5.34C2.83 5.23 3.73 5.09 4.64 4.93V7.61H1.39V10.13H4.14C3.38 12.36 2.19 14.81 1 16.32C1.41 17.01 2.05 18.18 2.28 18.96C3.13 17.79 3.96 16.09 4.64 14.3V22.67H7.26V13.39C7.69 14.1 8.08 14.83 8.29 15.33L9.64 13.66C9.39 14.62 9.09 15.49 8.68 16.21L10.81 17.19C11.89 15.36 12.25 12.38 12.46 9.7L10.26 9.26C10.17 10.59 10.01 11.92 9.75 13.16C9.23 12.52 7.78 10.98 7.26 10.52V10.13H9.66V7.61H7.26V4.38C8.22 4.13 9.14 3.85 9.96 3.53Z",o3={kanji:K1};function a3(r,H=[]){for(let C of Array.from(r.querySelectorAll("*")))C.localName==="ha-icon"&&H.push(C),C.shadowRoot&&a3(C.shadowRoot,H);return H}async function M0(r=document){let H=a3(r).filter(C=>typeof C.icon=="string"&&C.icon.startsWith("hisho:"));for(let C of H){let V=C.icon;C._legacy=!1,C.icon=void 0,await C.updateComplete,C.icon=V}return H.length}function A3(r=window){if(r.customIcons=r.customIcons||{},r.customIcons.hisho={getIcon:async H=>({path:o3[H]??K1,viewBox:"0 0 24 24"}),getIconList:async()=>Object.keys(o3).map(H=>({name:H}))},typeof document<"u")for(let H of[0,1500,5e3])setTimeout(()=>{M0().catch(()=>{})},H)}var t0={transcribe:"Transcribing",install:"Installing",build:"Building",deploy:"Deploying",investigate:"Looking into",backup:"Backing up",sync:"Syncing",test:"Testing",update:"Updating",upgrade:"Upgrading"},i0={transcribe:"Transcribed",install:"Installed",build:"Built",deploy:"Deployed",investigate:"Looked into",backup:"Backed up",sync:"Synced",test:"Tested",update:"Updated",upgrade:"Upgraded"};function o0(r,H){return(r?R(r,"machine").find(V=>l(r,V,"machine_state")?.attributes.machine===H||V.name.toLowerCase()===H.toLowerCase()):void 0)?.name??H.replace(/(^|-)(\w)/g,(V,L,e)=>(L?" ":"")+e.toUpperCase())}function n3(r,H=!1,C){let V=String(r.kind??"job"),L=(H?i0[V]??`Finished ${V}`:t0[V])??V.replace(/^\w/,e=>e.toUpperCase());return r.worker?`${L} on ${o0(C,String(r.worker))}`:L}function z2(r,H=Date.now()){let C=r?Date.parse(r):NaN;if(!Number.isFinite(C))return"";let V=Math.round((H-C)/6e4);if(V<2)return"just now";if(V<60)return`${V} min ago`;let L=Math.round(V/60);return L<24?`${L} h ago`:`${Math.round(L/24)} d ago`}function a0(r,H=new Date){let[C,V,L]=r.slice(0,10).split("-").map(Number),e=new Date(C,V-1,L),t=new Date(H.getFullYear(),H.getMonth(),H.getDate()),i=Math.round((e.getTime()-t.getTime())/864e5);return i<0?i===-1?"Yesterday":`${-i} days late`:i===0?"Today":i===1?"Tomorrow":e.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function d3(r){let H=S(r),C=l(r,H,"jobs_active")?.attributes.jobs??[],V=l(r,H,"projects_active")?.attributes.projects??[],L=C.filter(t=>["queued","routed","running"].includes(t.status)).map(t=>({what:n3(t,!1,r),sub:t.status==="running"?`started ${z2(t.updated_at)}`.trim():"waiting its turn",path:t.status==="running"?s1:O1,tone:t.status==="running"?"accent":"off"})),e=V.filter(t=>t.status==="active"&&["claude","hisho"].includes(String(t.waiting_on??"").toLowerCase())).map(t=>({what:t.title,sub:t.next?`Next: ${t.next}`:"In progress",path:z1,tone:"brown"}));return[...L,...e]}function s3(r,H=Date.now()){let C=l(r,S(r),"done_for_you");return C&&Array.isArray(C.attributes.items)?C.attributes.items.map(L=>({what:String(L.text),when:z2(L.at,H)})):(l(r,S(r),"jobs_active")?.attributes.jobs??[]).filter(L=>L.status==="done"&&H-Date.parse(L.updated_at??"")<864e5).sort((L,e)=>Date.parse(e.updated_at)-Date.parse(L.updated_at)).map(L=>({what:n3(L,!0,r),when:z2(L.updated_at,H)}))}function p3(r){return(l(r,S(r),"projects_active")?.attributes.projects??[]).filter(C=>C.status==="active"&&(C.asks?.length||!["","claude","hisho"].includes(String(C.waiting_on??"").toLowerCase())))}var U2=class extends D{static{this.properties={hass:{attribute:!1},items:{state:!0},due:{state:!0},adding:{state:!0}}}static{this.styles=P}constructor(){super(),this.items=[],this.due=[],this.adding=!1}ids(){let H=S(this.hass);return{todo:Z(H,"today"),cal:Z(H,"due_dates")}}updated(H){if(!H.has("hass")||!this.hass)return;let{todo:C,cal:V}=this.ids(),L=[C,V].map(e=>e?`${this.hass.states[e]?.last_changed}|${this.hass.states[e]?.state}`:"").join(";");if(L!==this.seen&&(this.seen=L,C&&this.hass.callWS({type:"todo/item/list",entity_id:C}).then(e=>this.items=e.items??[]).catch(()=>this.items=[]),V&&this.hass.callApi)){let e=new Date,t=new Date(Date.now()+14*864e5);this.hass.callApi("GET",`calendars/${V}?start=${e.toISOString()}&end=${t.toISOString()}`).then(i=>this.due=i??[]).catch(()=>this.due=[])}}tick(H){let{todo:C}=this.ids();C&&this.hass.callService("todo","update_item",{item:H.uid,status:"completed"},{entity_id:C})}add(H){H.preventDefault();let C=H.target.querySelector("input"),{todo:V}=this.ids();V&&C.value.trim()&&this.hass.callService("todo","add_item",{item:C.value.trim()},{entity_id:V}),C.value="",this.adding=!1}render(){let H=this.items.filter(V=>V.status==="needs_action"),{todo:C}=this.ids();return M`
      <div class="head"><span class="title">Your day</span>
        ${C?M`<button class="more" @click=${()=>this.adding=!this.adding}>${b(Y5,"")}Add</button>`:""}</div>
      ${this.adding?M`<form class="addrow" @submit=${this.add}><input placeholder="A new to-do for Today" autofocus />
        <button class="act primary" type="submit">Add</button></form>`:""}
      ${H.length?M`<ul class="todos">${H.map(V=>M`<li>
          <button class="tick" title="Done" @click=${()=>this.tick(V)}></button><span>${V.summary}</span></li>`)}</ul>`:M`<div class="empty">${b(a1,"")}Nothing left on today's list.</div>`}
      ${this.due.length?M`<div class="eyebrow" style="margin-top:16px">Coming due</div>
        <ul class="dues">${this.due.slice(0,4).map(V=>{let L=a0(V.start.date??V.start.dateTime??"");return M`<li><span class="bubble sm ${/late|Today/.test(L)?"warn":"brown"}">${b(E5,"")}</span>
            <span class="grow ellipsis">${V.summary}</span><span class="when">${L}</span></li>`})}</ul>`:""}`}},G2=class extends D{static{this.properties={hass:{attribute:!1},asked:{state:!0},answer:{state:!0},busy:{state:!0}}}static{this.styles=P}constructor(){super(),this.asked="",this.answer="",this.busy=!1}async ask(H){H.preventDefault();let C=H.target.querySelector("input"),V=C.value.trim(),L=Z(S(this.hass),"assistant");if(!(!V||!L||this.busy)){C.value="",this.asked=V,this.answer="",this.busy=!0;try{let e=await this.hass.callWS({type:"conversation/process",text:V,agent_id:L,conversation_id:this.conversation,language:"en"});this.conversation=e?.conversation_id??this.conversation,this.answer=e?.response?.speech?.plain?.speech??"Hisho didn't answer."}catch(e){this.answer=`I couldn't reach Hisho (${e?.message??"error"}).`}finally{this.busy=!1}}}render(){return Z(S(this.hass),"assistant")?M`
      <form class="ask" @submit=${this.ask}>
        <span class="bubble sm accent">${b(K1,"")}</span>
        <input placeholder="Ask Hisho anything…" aria-label="Ask Hisho" />
        <button class="send" type="submit" title="Ask" ?disabled=${this.busy}>${b(F5,"")}</button>
      </form>
      ${this.asked?M`<div class="answer"><div class="q">${this.asked}</div>
        <div class="a">${this.busy?M`<span class="thinking">${b(X5,"")}Thinking…</span>`:this.answer}</div></div>`:""}`:M``}},q1=class extends h{getCardSize(){return 1}body(){return this.frame(M`<hisho-ask .hass=${this.hass}></hisho-ask>`)}};for(let[r,H]of[["hisho-day",U2],["hisho-ask",G2]])customElements.get(r)||customElements.define(r,H);function l3(r,H){let C=l(r,H,"addon_status")?.attributes.card;return C&&Array.isArray(C.rows)&&C.rows.length?C:void 0}function m3(r){return R(r,"addon").flatMap(H=>{let C=l3(r,H);return C?[[H,C]]:[]})}function X1(r,H){if(/^https?:\/\//.test(H))return H;if(H.startsWith("#/")){let C=S(r),V=C&&r.devices?.[C.id]?.configuration_url||"";return/^https?:\/\//.test(V)?V.replace(/\/+$/,"")+"/"+H:""}return""}function J1(r,H){if(!H?.setup||!H?.form)return null;let C=X1(r,H.url||"");return C?M`<a class="act" href=${C} target="_blank" rel="noopener" title=${H.title||H.label}>${H.label} ↗</a>`:M`<span class="detail">${H.label}: on Hisho's dashboard</span>`}function Q2(r,H,C){return M`<div class="acard">
    <div class="head"><span class="title">${C.title||H.name}</span></div>
    <ul class="arows">${C.rows.map(V=>{let L=X1(r,V.url),e=L?M`<a href=${L} target="_blank" rel="noopener">${V.label}</a>`:V.label;return M`<li class="arow ${V.indent?"indent":""}">
        <span class="dot ${V.state?B(V.state):"none"}"></span>
        <div class="acol"><span class="alabel">${e}</span>${V.detail?M`<span class="muted">${V.detail}</span>`:""}</div>
        <span class="avalue">${V.value}</span></li>`})}</ul></div>`}var j2=O`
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
`,Y1=class extends h{static{this.styles=[P,j2]}static getStubConfig(){return{type:"custom:hisho-addon-card",addon:"gov-bids"}}body(){let H=this.hass,C=String(this.config.addon??"").toLowerCase(),V=R(H,"addon").find(e=>{let t=l(H,e,"addon_status")?.attributes.addon;return String(t??"").toLowerCase()===C||e.name.toLowerCase()===C});if(!V)return this.frame(M`<div class="empty">No Hisho add-on named ${this.config.addon??"(addon: not set)"}.</div>`);let L=l3(H,V);return this.frame(L?Q2(H,V,L):M`<div class="empty">${V.name} has no overview card (or needs Hisho integration 1.19.0).</div>`)}};var C2=class extends h{static{this.properties={...h.properties,selected:{state:!0}}}static{this.styles=[P,j2,O`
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
  `]}static getStubConfig(){return{type:"custom:hisho-control-center-card"}}connectedCallback(){super.connectedCallback(),this.clock=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.clock)}getGridOptions(){return{columns:"full",min_columns:12}}getCardSize(){return 12}body(){let H=this.hass,C=S(H),V=R(H,"machine"),L=l(H,C,"core_reachable"),e=l(H,C,"machines_online"),t=l(H,C,"machines_faulted"),o=l(H,C,"needs_you_count")?.attributes.alerts??[],a=o.filter(d=>d.severity==="critical").length,n=l(H,C,"jobs_active")?.attributes.jobs??[],s=n.filter(d=>["queued","routed","running"].includes(d.status)).length,v=n.filter(d=>d.status==="failed").length,u=l(H,C,"sync_problem"),w=l(H,C,"sync_conflicts"),y=Z(C,"fleet_maintenance"),c=y?H.states[y]?.state==="on":!1,E=L?.state==="off",N=T(e)?Number(e.state):void 0,I=T(t)?Number(t.state):0,m=T(w)?Number(w.state)||0:void 0,g=o.length,$=u?.state==="on",{time:U,date:W}=Y(H),A1=d3(H),$1=s3(H),V1=p3(H),p1=Number(l(H,C,"today")?.state)||0,L1=m3(H);return this.frame(M`
      <div class="hero">
        <div class="hello">
          <div class="when">${W} · ${U}</div>
          <h1>${this.config.title??W1(H)}</h1>
          <p class="summary">${this.summary(E,g,a,p1,A1.length,V1.length)}</p>
        </div>
        <div class="askwrap glass"><hisho-ask .hass=${H}></hisho-ask></div>
      </div>

      ${this.system(V.length,N,I,E,$,m,s,y,c)}

      <div class="body">
        <div class="col">
          <section class="panel glass"><hisho-day .hass=${H}></hisho-day></section>
          <section class="panel glass">
            <div class="head"><span class="title">Hisho is working on</span>
              ${v?M`<span class="chip warn">${v} failed</span>`:""}</div>
            ${A1.length?M`<ul class="list">${A1.map(d=>M`<li class="item bubbled">
                <span class="bubble sm ${d.tone}">${b(d.path,"")}</span>
                <div class="bodycol"><span class="summary">${d.what}</span><span class="muted">${d.sub}</span></div></li>`)}</ul>`:M`<div class="empty">${b(G5,"")}Nothing running right now. Ask Hisho for something.</div>`}
            ${$1.length?M`<div class="eyebrow" style="margin-top:16px">Done for you · last 24 hours</div>
              <ul class="dones">${$1.slice(0,6).map(d=>M`<li>${b(N5,"")}<span class="grow">${d.what}</span>
                <span class="muted">${d.when}</span></li>`)}</ul>`:""}
          </section>
        </div>
        <div class="col">
          <section class="panel glass">
            <hisho-needs-you-card .hass=${H} .config=${{type:"custom:hisho-needs-you-card",embedded:!0,compact:!0,title:"Needs your decision",limit:this.config.needs_you_limit??6}}></hisho-needs-you-card>
            ${V1.length?M`<div class="eyebrow" style="margin-top:16px">Projects waiting on you</div>
              <ul class="list">${V1.slice(0,4).map(d=>M`<li class="item bubbled">
                <span class="bubble sm brown">${b(z1,"")}</span>
                <div class="bodycol"><span class="summary">${d.title}</span>
                  ${d.asks?.length?M`<span class="muted">${d.asks[0]}</span>`:d.next?M`<span class="muted">Next: ${d.next}</span>`:""}</div>
              </li>`)}</ul>`:""}
          </section>
        </div>
      </div>
      ${L1.length?M`<div class="addoncards">${L1.map(([d,x])=>M`<section class="panel glass">${Q2(H,d,x)}</section>`)}</div>`:""}
    `)}system(H,C,V,L,e,t,i,o,a){let A=this.hass,n=H-(C??0),s=R(A,"machine"),v=R(A,"box"),u=R(A,"addon"),w=m=>{let g=Z(m,"maintenance");if(g&&A.states[g]?.state==="on")return["brown","maintenance"];if(m.kind==="machine"){let W=l(A,m,"machine_state")?.state??"unknown";return[B(W),W]}if(m.kind==="addon"){let W=l(A,m,"addon_status")?.state??"unknown";return[B(W),W]}let $=l(A,m,"box_health")?.state,U=l(A,m,"box_state")?.state;return $&&B($)!=="ok"&&B($)!=="off"?[B($),$]:[B(U??$),U??$??"unknown"]},y=[...s,...v,...u].filter(m=>["bad","warn"].includes(w(m)[0])).length,c=!L&&!V&&!e&&!y,E=m=>{let[g,$]=w(m);return M`<button class="pill ${g} ${this.selected===m.id?"sel":""}"
        @click=${()=>this.selected=this.selected===m.id?void 0:m.id}>
        <span class="dot ${g}"></span><span class="pn">${m.name}</span><span class="ps">${$}</span></button>`},N=[...s,...v,...u].find(m=>m.id===this.selected),I=(m,g)=>g.length?M`<div class="sysgroup"><div class="eyebrow">${m}</div><div class="pills">${g.map(E)}</div></div>`:"";return M`<section class="system glass">
      <div class="sysbar">
        <span class="bubble sm ${c?"accent":"bad"}">${b(c?C3:J5,"")}</span>
        <span class="grow sysline">${L?M`<b class="bad">Hisho Core isn't answering</b>`:M`<b>${C??"\u2013"} of ${H}</b> machines up${n?M` <span class="muted">(${n} parked)</span>`:""}${V?M`, <b class="bad">${V} faulted</b>`:""} ·
          Sync ${e?M`<b class="bad">has a problem</b>`:"OK"}${t?` \xB7 ${t} conflict files`:""}${y?M` · <b class="warnc">${y} need${y===1?"s":""} a look</b>`:""}${i?` \xB7 ${i} job${i>1?"s":""} running`:""}`}</span>
        ${o?M`<button class="act ${a?"brown":""}" @click=${()=>z(this,A,o,!a,a?void 0:"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.")}>${b(y1,"")}${a?"End fleet maintenance":"Fleet maintenance"}</button>`:""}
        <button class="more" @click=${()=>$5("machines")}>Machines ${b(R5,"")}</button>
      </div>
      <div class="sysgrid">${I("Machines",s)}${I("Devices",v)}${I("Add-ons",u)}</div>
      ${N?M`<div class="drawer">
        <button class="close" title="Close" @click=${()=>this.selected=void 0}>${b(U5,"")}</button>
        ${N.kind==="machine"?M`<hisho-machine-card .hass=${A} .config=${{type:"custom:hisho-machine-card",machine:N.name,embedded:!0}}></hisho-machine-card>`:M`<hisho-device-card .hass=${A} .config=${{type:"custom:hisho-device-card",device:N.name,embedded:!0}}></hisho-device-card>`}
      </div>`:""}
    </section>`}summary(H,C,V,L,e,t){if(H)return"Hisho Core isn't answering Home Assistant, so what you see here may be out of date.";let i=(n,s,v=s+"s")=>`${n} ${n===1?s:v}`,o=[],a=C-V;V?o.push(a?`${i(V,"urgent thing")} and ${a} more need you`:`${i(V,"urgent thing")} needs you`):C&&o.push(`${i(C,"thing")} need${C===1?"s":""} your answer`),t&&o.push(`${i(t,"project")} waiting on you`),L&&o.push(`${i(L,"to-do")} left today`);let A=o.length?o.join(", ").replace(/^\w/,n=>n.toUpperCase())+".":"Nothing needs you right now.";return e?`${A} Hisho is working on ${i(e,"thing")} for you.`:A}};function A0(r,H){if(!T(r))return["off","no data"];let C=r.attributes.state??"";if(C==="probe-error")return["off","no data"];if(r.attributes.kind==="scheduled"){if(r.state==="on"){let V=r.attributes.last_run?new Date(r.attributes.last_run).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:H||void 0}):"";return["ok",V?`ok \xB7 ran ${V}`:C==="waiting-for-first-run"?"waiting for its first run":"ok"]}return C.startsWith("missed")?["bad","missed"]:C==="not-scheduled"?["warn","not scheduled"]:["bad","failed"]}return r.state==="on"?["ok","running"]:["bad",C||"stopped"]}var H2=class extends h{static getStubConfig(H){return{type:"custom:hisho-machine-card",machine:(H?Object.values(H.devices??{}).find(V=>V.model&&V.via_device_id):void 0)?.name??""}}setConfig(H){if(!H?.machine)throw new Error("Say which machine: machine: <name>");super.setConfig(H)}body(){let H=this.hass,C=f1(H,this.config.machine,"machine");if(!C)return M`<ha-card><div class="empty">No Hisho machine named ${this.config.machine}.</div></ha-card>`;let V=l(H,C,"machine_state"),L=V?.attributes.machine??C.name,e=F(H),t=V?.attributes.power??[],i=V?.attributes.grids??[],o=new Set(i.map(m=>`${m.addon}|${m.entry}`)),a=(V?.attributes.items??[]).filter(m=>!o.has(`${m.addon}|${m.entry}`)),A=i1(H,C,"unit"),n=i1(H,C,"restart_unit"),s=i1(H,C,"service"),v=Z(C,"maintenance"),u=(m,g)=>{let $=l(H,C,m);return T($)?M`<div class="row spread kvrow"><span class="muted">${g}</span>
        <span>${$.state}${$.attributes.unit_of_measurement?" "+$.attributes.unit_of_measurement:""}</span></div>`:""},w=l(H,C,"online")?.state==="on",y=t3(C),c=B(V?.state),E=j1(H,C),N=I2(H,C),I=i3.map(([m,g])=>[m,C1(l(H,C,g)?.state)]).filter(m=>m[1]!==void 0);return this.frame(M`<div class="mcard"><div class="mleft">
      <div class="mhead" style="margin-bottom:14px">
        <span class="bubble ${w?c==="ok"?"accent":c:"off"}">${b(M3(C),"")}</span>
        <span class="grow"><span class="name">${this.config.title??C.name}</span>
          ${V?.attributes.role?M`<span class="muted ellipsis sub">${V.attributes.role}</span>`:""}</span>
        <span class="chip ${c}">${V?.state??"unknown"}${V?.state==="up"&&V.attributes.running?` \xB7 ${V.attributes.running}`:""}</span>
      </div>
      ${I.length?M`<div class="rings" style="margin-bottom:12px;max-width:420px">${I.map(([m,g])=>D2(m,g))}</div>`:""}
      ${E.length?M`<div class="detail" style="color:var(--hisho-warn);margin-bottom:8px">⚠ ${E.join(" \xB7 ")}</div>`:""}
      ${N.claude?M`<div class="row spread kvrow"><span class="muted">Claude</span><span>${N.claude}</span></div>`:""}
      ${N.apps?M`<div class="row spread kvrow"><span class="muted">Most memory</span><span style="text-align:right">${N.apps}</span></div>`:""}
      ${u("load","Load")}
      ${u("awake","Parking")} ${u("jobs_running","Jobs running")} ${u("jobs_queued","Jobs queued")}
      ${u("containers_running","Containers")} ${u("sync_connected","Sync")}
      <div class="row" style="margin-top:8px">
        ${t.includes("wake")&&e.has("machine.wake")?M`<button class="act" @click=${()=>f(this,H,"machine.wake",L)}>${b(U1,"")}Wake</button>`:""}
        ${t.includes("park")&&e.has("machine.park")?M`<button class="act danger" @click=${()=>f(this,H,"machine.park",L,{},`Park ${C.name}? It powers off until something needs it.`)}>${b(E2,"")}Park</button>`:""}
        ${t.includes("linux")&&V?.attributes.running==="Windows"&&e.has("machine.linux")?M`<button class="act" @click=${()=>f(this,H,"machine.linux",L,{},`Restart ${C.name} into Linux? Windows closes in 1 minute: save your work first.`)}>${b(U1,"")}Restart to Linux</button>`:""}
        ${v?M`<button class="act ${H.states[v]?.state==="on"?"brown":""}" @click=${()=>{let m=H.states[v]?.state==="on";z(this,H,v,!m,m?void 0:`Put ${C.name} in maintenance? Its alerts are held and its VM shuts down.`)}}>${b(y1,"")}${H.states[v]?.state==="on"?"End maintenance":"Maintenance"}</button>`:""}
      </div>
      ${y?M`<div class="eyebrow" style="margin-top:18px">${y[1]} · last 24 hours</div>
        <hisho-spark .hass=${H} .entity=${y[0]} .min=${0} .max=${100} style="height:56px"></hisho-spark>`:""}
      </div><div class="mright">
      ${s.length||A.length?M`<div class="eyebrow">Services</div>`:""}
      <ul class="list">
        ${s.map(m=>{let[g,$]=A0(m,H.config?.time_zone);return M`<li><div class="row spread"><span>${o1(m,C)}</span>
          <span class="chip ${g}" title=${m.attributes.state??""}>${$}</span></div></li>`})}
        ${A.map(m=>{let g=o1(m,C),$=n.find(W=>o1(W,C)===`Restart ${g}`),U=m.state;return M`<li><div class="row spread"><span>${g}</span><span class="row">
            ${T(m)?M`<button class="act ${m.state==="on"?"danger":""}" @click=${()=>z(this,H,m.entity_id,m.state!=="on",m.state==="on"?`Stop ${g} on ${C.name}?`:void 0)}>
              ${m.state==="on"?"Stop":"Start"}</button>`:M`<span class="muted">${U}</span>`}
            ${$?M`<button class="act" @click=${()=>I1(this,H,$.entity_id)}>Restart</button>`:""}
          </span></div></li>`})}
      </ul>
      ${i.map(m=>this.routeGrid(m,e.has("device.press")))}
      ${a.length?M`<div class="eyebrow" style="margin-top:18px">From add-ons</div>`:""}
      <ul class="list">${a.map(m=>M`<li>
        <div class="row spread"><span>${m.name}</span><span class="chip ${B(m.state)}">${m.state}</span></div>
        ${m.facts?.length?M`<div class="detail">${m.facts.join(" \xB7 ")}</div>`:""}
        ${e.has("device.press")&&m.actions?.length?M`<div class="row">${m.actions.map(g=>J1(H,g)??M`
          <button class="act ${g.danger?"danger":""}" @click=${()=>f(this,H,"device.press",m.addon,{entry:m.entry,item:m.id,action:g.id},g.danger?`${g.label}: ${m.name} on ${C.name}?`:g.setup?g.confirm:void 0)}>${g.label}</button>`)}</div>`:""}
      </li>`)}</ul>
    </div></div>
      <button class="link" style="margin-top:12px;font-size:0.86em" @click=${()=>V&&k(this,V.entity_id)}>History…</button>`)}routeGrid(H,C){let V=this.hass,L=H.columns??[],e=(t,i)=>f(this,V,"device.press",H.addon,{entry:H.entry,item:t,action:i});return M`<div class="eyebrow" style="margin-top:18px">${H.title??"Routing"}</div>
      <div class="rg" style="--rg-cols:${L.length}">
        <div class="rg-row rg-head"><span></span>${L.map(t=>M`<span>
          <span class="chip ${B(t.state)}">${t.name}</span>
          ${C&&t.state==="up"&&t.action?M`<button class="act" @click=${()=>e(t.item,t.action)}>all here</button>`:""}</span>`)}</div>
        ${(H.groups??[]).map(t=>M`<div class="rg-group">${t.title}${t.sub?M` · ${t.sub}`:""}</div>
          ${(t.rows??[]).map(i=>M`<div class="rg-row"><span>${i.name}<br><span class="muted">${i.kind??""}</span></span>
            ${L.map(o=>{let a=(i.cells??{})[o.id]??{},A=`rg-cell${a.here?" rg-here":""}${a.home?" rg-home":""}`;return a.action&&C?M`<button class=${A} @click=${()=>e(i.item,a.action)}>${a.home?"home":"send"}</button>`:M`<span class="${A}${a.here?"":" rg-off"}">${a.here?"\u25CF here":a.home?"home":"\u2014"}</span>`})}</div>`)}`)}
      </div>`}};var n0={critical:"bad",decision:"decide",warn:"warn",info:"off"},d0=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94"];function s0(r){return d0[r-1]??String(r)}function p0(r){return!r||r.off||!/not answer|not responding|unreachable|offline|is down|stopped reporting|not reachable/i.test(r.title??"")?"":r.entry||(r.machine&&!String(r.machine).startsWith("addon:")?r.machine:"")}var V2=class extends h{static{this.styles=[P,O`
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
  `]}static{this.properties={...h.properties,items:{state:!0},showDone:{state:!0},expanded:{state:!0},showAll:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-needs-you-card"}}constructor(){super(),this.items=[],this.showDone=!1,this.expanded=new Set,this.showAll=!1}updated(H){super.updated(H);let C=Z(S(this.hass),"needs_you"),V=C?this.hass.states[C]?.last_changed+"|"+this.hass.states[C]?.state:void 0;C&&V!==this.seen&&(this.seen=V,this.hass.callWS({type:"todo/item/list",entity_id:C}).then(L=>this.items=L.items??[]).catch(()=>this.items=[]))}autoFix(){let H=Z(S(this.hass),"auto_fix"),C=H?this.hass.states[H]:void 0;if(!H||!C)return"";let V=C.state==="on";return M`<div class="tile" style="margin-bottom:8px"><span class="row spread">
        <span><b>Hisho fixes things on its own:</b> <b style="color:var(${V?"--hisho-ok":"--hisho-warn"})">${V?"On":"Paused"}</b>
          <div class="muted">${V?"Hisho starts a thread on each of its own items.":"Alerts and notifications still come in; nothing is fixed without you."}</div></span>
        <button class="act" @click=${()=>z(this,this.hass,H,!V)}>${V?"Pause":"Turn on"}</button></span></div>`}body(){let H=this.hass,C=S(H),V=l(H,C,"needs_you_count")?.attributes.alerts??[],L=new Map(V.map(s=>[s.id,s.severity])),e=new Map(V.map(s=>[s.id,s])),t=V.filter(s=>s.severity==="decision"&&/asks to connect/.test(s.title)),i=this.items.filter(s=>this.showDone||s.status==="needs_action"),o=this.items.filter(s=>s.status==="completed").length,a=this.config.limit??50,A=this.showAll?i:i.slice(0,a),n=F(H);return this.frame(M`
      <div class="head">${this.heading("Needs you")}
        <span class="row">${i.length?M`<span class="chip ${V.some(s=>s.severity==="critical")?"bad":"warn"} num">${i.filter(s=>s.status==="needs_action").length} open</span>`:""}
        ${o?M`<button class="act" @click=${()=>this.showDone=!this.showDone}>
          ${this.showDone?"Hide":"Show"} ${o} acknowledged</button>`:""}</span></div>
      ${this.autoFix()}
      ${t.map(s=>M`<div class="tile decide" style="margin-bottom:8px"><span class="row"><span class="chip decide">decide</span>
        <span>${s.title}</span></span><span class="muted">Approve it in Hisho's own Needs you (or the phone notification).</span></div>`)}
      ${i.length?"":M`<div class="empty">${b(a1,"")}Nothing needs you right now.</div>`}
      <ol class="brief">${A.map((s,v)=>{let u=L.get(s.uid)??(s.description?.split(":")[0]||"").toLowerCase(),w=s.status==="completed",y=!this.config.compact||this.expanded.has(s.uid),c=w?"off":n0[u]??B(u);return M`<li class="${c}">
          <span class="nth">${s0(v+1)}</span>
          <div class="bodycol">
          <div class="row spread" style="cursor:${this.config.compact?"pointer":"default"}" @click=${()=>this.flip(s.uid)}>
            <span class="grow"><span class="summary ${this.config.compact&&!y?"ellipsis":""}">${s.summary}</span></span>
            <span class="sev ${c}">${w?"acknowledged":u==="critical"?"urgent":""}</span></div>
          ${y&&s.description?M`<div class="detail">${s.description.replace(/^[A-Z]+:\s*/,"")}</div>`:""}
          ${y?this.handled(e.get(s.uid),s.description??""):""}
          ${y&&n.has("alert.ack")?M`<div class="row acts">
            ${!w&&n.has("alert.handle")?this.handleButton(s.uid,e.get(s.uid)):""}
            ${w?M`<button class="act" @click=${()=>this.alert(s.uid,"unack")}>Un-acknowledge</button>`:M`<button class="act primary" @click=${()=>this.alert(s.uid,"ack")}>Acknowledge</button>
                     <button class="act" @click=${()=>this.alert(s.uid,"snooze")}>Snooze 1 h</button>`}
            ${w?"":this.offButton(e.get(s.uid),n)}
            <button class="act" title="Hisho looks into it and tells you what it found. Changes nothing"
              @click=${()=>this.alert(s.uid,"investigate")}>Show me</button>
            <button class="act" @click=${()=>this.alert(s.uid,"notify")}>Send to phone</button>
          </div>`:""}
          </div>
        </li>`})}</ol>
      ${i.length>A.length||this.showAll?M`<button class="link" style="margin-top:6px;font-size:0.86em"
        @click=${()=>this.showAll=!this.showAll}>${this.showAll?"Show fewer":`Show all ${i.length}`}</button>`:""}
    `)}handleButton(H,C){if(!C?.handle||C.handled||C.handling?.thread)return"";let V=C.handling?.status==="running";return M`<button class="act primary" ?disabled=${V} @click=${()=>this.alert(H,"handle")}>${V?C.handling.busy||"Working\u2026":C.handle}</button>`}offButton(H,C){let V=p0(H);return!V||!C.has("maintenance.intentional")?"":M`<button class="act" title="You switched it off: no warning until it answers again"
      @click=${()=>f(this,this.hass,"maintenance.intentional",V,{},`Did you turn ${V} off on purpose? Hisho shows it as off, with no warning, until it answers again. If it stops answering after that, it warns as usual.`)}>I turned it off</button>`}handled(H,C){if(H?.handled){let L=X1(this.hass,"#/approvals"),e=L?M`<a href=${L} target="_blank" rel="noopener">Open in Approvals →</a>`:"";return C.includes(H.handled)?e?M`<div class="detail">${e}</div>`:"":M`<div class="detail" style="color:var(--hisho-warn)">✓ ${H.handled}${e?M` · ${e}`:""}</div>`}let V=H?.handling;return!V||C.includes(V.busy||"\0")||C.includes(V.message||"\0")?"":V.status==="running"?M`<div class="detail">${V.busy||"Working\u2026"} It shows here when it's ready.</div>`:V.status==="failed"?M`<div class="detail" style="color:var(--hisho-crit)">Hisho couldn't do it: ${V.error||"no answer"}</div>`:V.message?M`<div class="detail">${V.message}</div>`:""}flip(H){if(!this.config.compact)return;let C=new Set(this.expanded);C.delete(H)||C.add(H),this.expanded=C}alert(H,C){return f(this,this.hass,`alert.${C}`,H,C==="snooze"?{hours:1}:{})}};function q2(r,H){let C=H??{};return Object.entries(r??{}).map(([V,L])=>{let e=L.endsWith("?"),t=L.replace(/\?$/,""),i=/^list\((.*)\)$/.exec(t);return{key:V,type:i?"list":t,optional:e,choices:i?i[1].split("|").map(o=>o.trim()).filter(Boolean):[],label:C[V]??V.replace(/_/g," ")}})}var K2=r=>r.type==="password"||r.type==="secret",l0=/^[A-Z][A-Z0-9_]{2,127}$/;function Y2(r,H){let C=r.key;if(r.type==="bool")return M`<input type="checkbox" name=${C} .checked=${!!H} />`;if(r.type==="list")return M`<select name=${C}>${r.choices.map(e=>M`<option value=${e} ?selected=${e===H}>${e}</option>`)}</select>`;let V=r.type==="int"||r.type==="port"?"number":r.type==="url"?"url":"text",L=K2(r)?"secret's name, e.g. CLOUDFLARE_EXAMPLE_TOKEN":r.optional?"optional":"";return M`<input type=${V} name=${C} .value=${H??""} placeholder=${L}
    pattern=${K2(r)?"[A-Z][A-Z0-9_]{2,127}":".*"} />`}function X2(r,H,C={}){let V={};for(let L of H){let e=r.elements.namedItem(L.key);if(!e)continue;let t=e instanceof HTMLInputElement&&e.type==="checkbox"?e.checked:e.value.trim();if((L.type==="int"||L.type==="port")&&t!==""&&(t=Number(t)),K2(L)&&t&&!l0.test(t))return{values:V,error:`${L.label}: give the secret's name, not its value (paste values in Hisho's dashboard).`};t!==(C[L.key]??(L.type==="bool"?!1:""))&&(V[L.key]=t)}return{values:V}}var v3=`
  form.settings { display: grid; grid-template-columns: minmax(110px, 38%) 1fr; gap: 6px 10px; align-items: center; margin: 8px 0; }
  form.settings label { color: var(--secondary-text-color); font-size: 0.9em; overflow-wrap: anywhere; }
  form.settings input, form.settings select {
    font: inherit; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--divider-color);
    background: var(--card-background-color); color: var(--primary-text-color); min-width: 0;
  }
  form.settings input[type=checkbox] { justify-self: start; }
  form.settings .full { grid-column: 1 / -1; display: flex; gap: 8px; justify-content: flex-end; }
  .error { color: var(--error-color, #db4437); font-size: 0.9em; }
`;var m0=(r,H)=>F(r).has(H),L2=class extends h{static{this.properties={...h.properties,error:{state:!0}}}static{this.styles=[P,O`${F1(v3)}`]}static getStubConfig(){return{type:"custom:hisho-device-card",device:""}}setConfig(H){if(!H?.device)throw new Error("Say which device: device: <name>");super.setConfig(H)}body(){let H=f1(this.hass,this.config.device,"box")??f1(this.hass,this.config.device,"addon");return H?H.kind==="addon"?this.addon(H):this.box(H):M`<ha-card><div class="empty">No Hisho device named ${this.config.device}.</div></ha-card>`}maintenance(H,C){let V=Z(H,"maintenance");if(!V)return"";let L=this.hass.states[V]?.state==="on";return M`<button class="act ${L?"":"danger"}" @click=${()=>z(this,this.hass,V,!L,L?void 0:`Put ${C} in maintenance? Its alerts are held.`)}>
      ${L?"End maintenance":"Maintenance"}</button>`}box(H){let C=this.hass,V=l(C,H,"box_state"),L=l(C,H,"box_health"),e=F(C);return this.frame(M`
      <div class="head"><div class="title">${this.config.title??H.name}</div>
        <span class="row"><span class="chip ${B(V?.state)}">${V?.state??"unknown"}</span>
          <span class="chip ${B(L?.state)}">${L?.state??"unknown"}</span></span></div>
      ${L?.attributes.summary?M`<div class="detail">${L.attributes.summary}</div>`:""}
      <ul class="list" style="margin-top:10px">${i1(C,H,"box_item").map(t=>{let i=t.attributes;return M`<li>
          <div class="row spread"><span class="name" @click=${()=>k(this,t.entity_id)}>${o1(t,H)}</span>
            <span class="chip ${B(t.state)}">${T(t)?t.state:"unavailable"}</span></div>
          ${i.facts?.length?M`<div class="detail">${i.facts.join(" \xB7 ")}</div>`:""}
          ${e.has("device.press")&&i.actions?.length?M`<div class="row">${i.actions.map(o=>J1(C,o)??M`
            <button class="act ${o.danger?"danger":""}" @click=${()=>f(this,C,"device.press",i.addon,{entry:i.entry,item:i.item_id,action:o.id},o.danger?`${o.label}: ${o1(t,H)} on ${H.name}?`:o.setup?o.confirm:void 0)}>${o.label}</button>`)}</div>`:""}
        </li>`})}</ul>
      <div class="row" style="margin-top:8px">${this.maintenance(H,H.name)}</div>
    `)}addon(H){let C=this.hass,V=l(C,H,"addon_status"),L=Z(H,"addon_enabled"),e=V?.attributes??{},t=F(C);return this.frame(M`
      <div class="head"><div class="title">${this.config.title??H.name}</div>
        <span class="chip ${B(V?.state)}">${V?.state??"unknown"}</span></div>
      <div class="muted">${[e.kind,e.version&&"v"+e.version,e.host&&"on "+e.host].filter(Boolean).join(" \xB7 ")}</div>
      ${e.problems?.length?M`<ul class="list" style="margin-top:8px">${e.problems.map(i=>M`<li><span class="detail">${i}</span></li>`)}</ul>`:""}
      ${e.resting?.length?M`<ul class="list" style="margin-top:8px">${e.resting.map(i=>M`<li><span class="muted">💤 ${i.entry}: ${i.kind==="asleep"?"asleep":"off on purpose"}${i.since?` since ${new Date(i.since).toLocaleTimeString([],{weekday:"short",hour:"numeric",minute:"2-digit"})}`:""}</span></li>`)}</ul>`:""}
      <div class="row" style="margin-top:10px">
        ${t.has("addon.run")?(e.actions??[]).map(i=>M`<button class="act ${i.danger?"danger":""}"
          @click=${()=>f(this,C,"addon.run",e.addon,{action:i.id},i.danger?`${i.label} (${H.name})?`:void 0)}>${i.label}</button>`):""}
        ${this.maintenance(H,H.name)}
        ${L?M`<button class="act ${C.states[L]?.state==="on"?"danger":""}" @click=${()=>{let i=C.states[L]?.state==="on";z(this,C,L,!i,i?`Turn ${H.name} off? Hisho stops running it.`:void 0)}}>${C.states[L]?.state==="on"?"Turn off":"Turn on"}</button>`:""}
      </div>
      ${t.has("addon.config")?this.settings(e):""}
    `)}settings(H){let C=this.hass,V=H.settings??{},L=q2(V.schema,{}),e=q2(V.entry_schema,V.entry_form),t=V.entries??[];if(!L.length&&!e.length)return"";let i=async a=>{a.preventDefault();let{values:A,error:n}=X2(a.target,L,V.options??{});this.error=n??"",!(n||!Object.keys(A).length)&&await f(this,C,"addon.config",H.addon,{settings:A})},o=async(a,A)=>{a.preventDefault();let n=a.target.closest("form"),s=n.elements.namedItem("__entry").value.trim(),{values:v,error:u}=X2(n,e);this.error=u??(s?"":"Give the entry a name."),!this.error&&await f(this,C,A?"addon.test":"addon.entry",H.addon,{entry:s,settings:v})};return M`<details style="margin-top:12px"><summary class="muted">Settings</summary>
      ${this.error?M`<div class="error">${this.error}</div>`:""}
      ${L.length?M`<form class="settings" @submit=${i}>
        ${L.map(a=>M`<label>${a.label}</label>${Y2(a,(V.options??{})[a.key])}`)}
        <div class="full"><button class="act" type="submit">Save</button>
          ${m0(C,"addon.apply")?M`<button class="act" type="button" @click=${()=>f(this,C,"addon.apply",H.addon)}>Apply on its machine</button>`:""}</div>
      </form>`:""}
      ${e.length?M`<div class="muted" style="margin-top:8px">${V.entry_label??"Entries"}</div>
        <ul class="list">${t.map(a=>M`<li><div class="row spread"><span>${a}</span>
          <button class="act danger" @click=${()=>f(this,C,"addon.entry",H.addon,{entry:a,settings:{_remove:!0}},`Remove ${a} from ${H.addon}?`)}>Remove</button></div></li>`)}</ul>
        <form class="settings" @submit=${a=>o(a,!1)}>
          <label>Name</label><input name="__entry" placeholder="a short name" />
          ${e.map(a=>M`<label>${a.label}</label>${Y2(a,void 0)}`)}
          <div class="full"><button class="act" type="button" @click=${a=>o(a,!0)}>Test</button>
            <button class="act" type="submit">Add or replace</button></div>
        </form>`:""}
    </details>`}};var v0={running:s1,queued:O1,routed:O1,failed:T5,done:a1},e2=class extends h{static getStubConfig(){return{type:"custom:hisho-jobs-card"}}body(){let H=this.hass,C=l(H,S(H),"jobs_active")?.attributes.jobs??[],V=F(H),L=this.config.limit??10;return this.frame(M`
      <div class="head">${this.heading("Jobs")}
        ${V.has("jobs.reap")?M`<button class="act" @click=${()=>f(this,H,"jobs.reap")}>Fail stuck jobs</button>`:""}</div>
      ${C.length?"":M`<div class="empty">${b(a1,"")}No jobs.</div>`}
      <ul class="list">${C.slice(0,L).map(e=>{let t=["queued","routed","running"].includes(e.status),i=B(e.status);return M`<li class="item bubbled ${i}">
          <span class="bubble sm ${i==="ok"?"accent":i}">${b(v0[e.status]??Q5,"")}</span>
          <div class="bodycol">
          <div class="row spread"><span class="ellipsis">${e.kind}${e.worker?M` <span class="muted">on ${e.worker}</span>`:""}</span>
            <span class="row" style="flex-wrap:nowrap">
            ${t&&V.has("job.cancel")?M`<button class="act danger" @click=${()=>f(this,H,"job.cancel",e.id,{},`Cancel this ${e.kind} job?`)}>Cancel</button>`:""}
            ${e.status==="failed"&&V.has("job.retry")?M`<button class="act" @click=${()=>f(this,H,"job.retry",e.id)}>Retry</button>`:""}
            ${!t&&V.has("job.clear")?M`<button class="act" @click=${()=>f(this,H,"job.clear",e.id)}>Clear</button>`:""}
            <span class="chip ${B(e.status)}">${e.status}</span></span></div>
          ${e.reason?M`<div class="detail">${e.reason}</div>`:""}
          </div>
        </li>`})}</ul>
      ${C.length>L?M`<div class="muted" style="margin-top:6px">${C.length-L} more on the Projects page</div>`:""}
    `)}},r2=class extends h{static getStubConfig(){return{type:"custom:hisho-projects-card"}}body(){let H=this.hass,C=l(H,S(H),"projects_active")?.attributes.projects??[],V=F(H),L=t=>!!t.asks?.length||!["","claude","hisho"].includes(String(t.waiting_on??"").toLowerCase()),e=C.filter(t=>t.status==="active").sort((t,i)=>Number(L(i))-Number(L(t)));return this.frame(M`
      <div class="head">${this.heading("Projects")}<span class="muted">${e.length} active</span></div>
      <ul class="list">${e.slice(0,this.config.limit??20).map(t=>M`<li>
        <div class="row spread"><span class="ellipsis">${t.title}${t.company?M` <span class="muted">${t.company}</span>`:""}</span>
          ${L(t)?M`<span class="chip warn">waiting on you</span>`:""}</div>
        ${t.asks?.length?M`<div class="detail">${t.asks.join(`
`)}</div>`:t.next?M`<div class="detail">Next: ${t.next}</div>`:""}
        <div class="row">
          ${V.has("project.open")?M`<button class="act" @click=${()=>f(this,H,"project.open",t.name)}>Open</button>`:""}
          ${V.has("project.archive")?M`<button class="act danger" @click=${()=>f(this,H,"project.archive",t.name,{},`Archive ${t.title}? Nothing is deleted; it can be restored.`)}>Archive</button>`:""}
        </div>
      </li>`)}</ul>
    `)}};var M2=class extends h{static getStubConfig(){return{type:"custom:hisho-store-card"}}body(){let H=this.hass,C=l(H,S(H),"addon_updates"),V=C?.attributes.store??[],L=C?.attributes.repositories??[],e=F(H);if(!e.has("store.install")&&!e.has("store.update"))return M`<ha-card><div class="head">${this.heading("Add-on store")}</div>
        <div class="empty">Hisho does not let this Home Assistant change its add-ons.</div></ha-card>`;let t=[...V].sort((i,o)=>+!!o.update_available-+!!i.update_available||+!!o.installed-+!!i.installed||String(i.title).localeCompare(String(o.title)));return M`<ha-card>
      <div class="head">${this.heading("Add-on store")}<span class="muted">${V.filter(i=>i.installed).length} installed</span></div>
      <ul class="list">${t.map(i=>M`<li>
        <div class="row spread"><span>${i.title}</span>
          <span class="chip ${i.update_available?"warn":i.installed?"ok":"off"}">${i.update_available?i.installed_version===i.version?`v${i.version} \xB7 update available`:`${i.installed_version} \u2192 ${i.version}`:i.installed?`v${i.installed_version}`:`v${i.version}`}</span></div>
        ${i.description?M`<div class="detail">${i.description}</div>`:""}
        <div class="row">
          ${!i.installed&&e.has("store.install")?M`<button class="act" @click=${()=>f(this,H,"store.install",i.name)}>Install</button>`:""}
          ${i.update_available&&e.has("store.update")?M`<button class="act" @click=${()=>f(this,H,"store.update",i.name,{host:i.host??""})}>Update</button>`:""}
          ${i.installed&&i.previous&&e.has("store.rollback")?M`<button class="act danger" @click=${()=>f(this,H,"store.rollback",i.name,{host:i.host??""},`Roll ${i.title} back to the version before? Its settings are kept.`)}>Roll back</button>`:""}
          ${i.installed&&e.has("store.remove")?M`<button class="act danger" @click=${()=>f(this,H,"store.remove",i.name,{host:i.host??""},`Remove ${i.title}? Its settings are kept; install it again any time.`)}>Remove</button>`:""}
        </div></li>`)}</ul>
      <div class="title" style="margin-top:14px;font-size:1em">Repositories</div>
      <ul class="list">${L.map(i=>M`<li><div class="row spread">
        <span>${i.name}${i.listed==="store"?M` <span class="muted">store</span>`:""}</span>
        <span class="row">
          ${e.has("repository.update")?M`<button class="act" @click=${()=>f(this,H,"repository.update",i.url)}>Update</button>`:""}
          ${i.listed!=="store"&&e.has("repository.remove")?M`<button class="act danger" @click=${()=>f(this,H,"repository.remove",i.url,{},`Remove the repository ${i.name}?`)}>Remove</button>`:""}
        </span></div></li>`)}</ul>
      ${e.has("repository.add")?M`<form class="row" style="margin-top:8px" @submit=${i=>{i.preventDefault();let o=i.target.elements.namedItem("url");o.value.trim()&&f(this,H,"repository.add",o.value.trim()).then(()=>o.value="")}}><input name="url" placeholder="https://github.com/you/hisho-addon-name" style="flex:1;font:inherit;padding:4px 6px;
        border-radius:6px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)" />
        <button class="act" type="submit">Add repository</button></form>`:""}
    </ha-card>`}};var t2=class extends h{static{this.styles=[P,O`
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
  `]}static getStubConfig(){return{type:"custom:hisho-pulse-card"}}getGridOptions(){return{columns:"full",min_columns:6}}body(){let H=this.hass,C=S(H),V=R(H,"machine"),L=l(H,C,"machines_online"),e=l(H,C,"machines_faulted"),t=l(H,C,"needs_you_count"),i=t?.attributes.alerts??[],o=i.filter(c=>c.severity==="critical").length,a=l(H,C,"jobs_active")?.attributes.jobs??[],A=a.filter(c=>["queued","routed","running"].includes(c.status)).length,n=a.filter(c=>c.status==="failed").length,s=l(H,C,"sync_conflicts"),v=T(L)?Number(L.state):void 0,u=T(e)?Number(e.state):0,w=T(s)?Number(s.state)||0:void 0,y=(c,E,N,I,m,g,$,U="var(--hisho-accent-text)",W)=>M`
      <div class="lt ${c}" @click=${()=>$&&k(this,$)}>
        <div class="top"><div><div class="lv">${E}${N?M`<small>${N}</small>`:""}</div>
          <div class="ll">${I}</div><div class="ls">${m}</div></div>
          <span class="bubble ${c==="ok"?"accent":c||"brown"}">${b(g,"")}</span></div>
        ${$?M`<hisho-spark .hass=${H} .entity=${$} .min=${0} .max=${W}
          .tone=${c==="bad"?"var(--hisho-crit)":U}></hisho-spark>`:""}
      </div>`;return this.frame(M`<div class="live">
      ${y(u?"bad":v===V.length?"ok":"",v??"\u2013",`/${V.length}`,"Machines online",u?`${u} faulted`:V.length-(v??0)?`${V.length-(v??0)} parked or off`:"All up",G1,L?.entity_id,void 0,V.length)}
      ${y(o?"bad":i.length?"warn":"ok",i.length,"","Needs you",o?`${o} critical`:i.length?"Nothing critical":"All clear",_5,t?.entity_id,"var(--hisho-brown-text)")}
      ${y(n?"warn":"ok",A,"","Jobs running",n?`${n} failed`:`${a.length} recent`,s1,Z(C,"jobs_active"))}
      ${y(w?"warn":"ok",w??"\u2013","","Sync conflicts",w?"Files to sort out":"None",w?q5:I5,s?.entity_id,"var(--hisho-brown-text)")}
    </div>`)}},i2=class extends h{static{this.styles=[P,O`
    .ln { padding: 7px 0 0; cursor: pointer; }
    .ln .top { display: flex; justify-content: space-between; gap: 10px; font-size: 0.95em; color: var(--hisho-text-2); }
    .ln .v { font-family: var(--hisho-mono); color: var(--hisho-text); }
    .ln .bar { position: relative; height: 1px; margin: 8px 0 6px; background: var(--hisho-line); }
    .ln .bar span { position: absolute; left: 0; top: -1px; height: 2px; background: var(--hisho-text); }
    .ln.warn .bar span { background: var(--hisho-warn); } .ln.bad .bar span { background: var(--hisho-crit); }
  `]}static getStubConfig(){return{type:"custom:hisho-load-card"}}body(){let H=this.hass,C=[];for(let L of R(H,"machine"))if(l(H,L,"online")?.state==="on")for(let[e,t]of/gpu/i.test(L.model)?[["gpu_usage","GPU"],["memory_usage","memory"]]:[["memory_usage","memory"]]){let i=l(H,L,e),o=C1(i?.state);if(i&&o!==void 0){C.push([L,t,o,i.entity_id]);break}}C.sort((L,e)=>e[2]-L[2]);let V=C.slice(0,this.config.limit??4);return this.frame(M`${this.heading("Load")}
      ${V.length?V.map(([L,e,t,i])=>M`<div class="ln ${t>=95?"bad":t>=80?"warn":""}"
          @click=${()=>k(this,i)}>
        <div class="top"><span>${W2(L.name)} ${e}</span><span class="v">${Math.round(t)}%</span></div>
        <div class="bar"><span style="width:${t}%"></span></div></div>`):M`<div class="empty">No running machine reports its load.</div>`}`)}};function J2(r,H=Date.now()){let C=r?Date.parse(r):NaN;if(Number.isNaN(C))return"";let V=Math.max(0,Math.round((H-C)/6e4));return V<60?`${V} min ago`:V<2880?`${Math.round(V/60)} h ago`:`${Math.round(V/1440)} days ago`}function c3(r,H){return H?Y(r,new Date(H)).time:""}function x3(r){return r?{dashboard:"the dashboard",timer:"its timer",cli:"the command line"}[r]??r:"something Hisho didn't record"}function x0(r,H,C=Date.now()){let V=Object.entries(H.open_on??{});if(V.length){let t=V.map(([i,o])=>`by ${x3(o.by)} on ${i}`).join("; ");return`${H.always?"Until you end it":`Claude acts without asking until ${c3(r,H.until)}`}, opened ${t}`}let L=(H.recent??[])[0];if(!L||!L.started)return"Claude asks first";let e=Number(L.commands_total)||0;return`Claude asks first. Last window: ${L.machine}, ${J2(L.started,C)} by ${x3(L.by)}, ${e} tool${e===1?"":"s"} run (listed on Hisho's dashboard)`}var o2=class extends h{static{this.styles=[P,O`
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
  `]}static getStubConfig(){return{type:"custom:hisho-setup-card"}}getGridOptions(){return{columns:"full",min_columns:6}}async pressKey(H,C){H.stopPropagation();let V=Z(S(this.hass),C);V&&await I1(this,this.hass,V)}body(){let H=this.hass,C=S(H),V=(A,n,s,v,u,w,y)=>M`
      <div class="lt ${A}" @click=${()=>w&&k(this,w)}>
        <div class="top"><div><div class="lv">${n}</div><div class="ll">${s}</div></div>
          <span class="bubble ${A==="ok"?"accent":A||"brown"}">${b(u,"")}</span></div>
        <div class="ls">${v}</div>${y??""}
      </div>`,L=[],e=l(H,C,"souko_check");if(e){let A=(e.attributes.checks??[]).filter(v=>v.ok===!1),n=e.state,s=Z(C,"check_souko")?M`<button class="go" ?disabled=${n==="running"}
        @click=${v=>this.pressKey(v,"check_souko")}>Check now</button>`:"";L.push(V(n==="problems"?"bad":n==="passed"?"ok":"",n==="passed"?"All passed":n==="problems"?`${A.length} to look at`:n==="running"?"Checking\u2026":"Not run","Check my Souko",n==="problems"?A.map(v=>v.name).join(", "):J2(e.attributes.at),n==="problems"?W5:z5,e.entity_id,s))}let t=l(H,C,"backup_last_good");if(t){let A=T(t)?t.state:void 0,n=A?(Date.now()-Date.parse(A))/36e5:1/0;L.push(V(n>48?"bad":n>26?"warn":"ok",A?J2(A):"Never","Last good backup",t.attributes.ok===!1?`Last try failed: ${t.attributes.error??"see Hisho"}`:"Hisho's state, nightly",D5,t.entity_id))}let i=l(H,C,"approvals_waiting");if(T(i)){let A=Number(i.state)||0,n=(i.attributes.approvals??[])[0];L.push(V(A?"warn":"ok",A,"Approvals waiting",A?`${n?.title??""}${A>1?` and ${A-1} more`:""} (decide on Hisho's dashboard)`:"Nothing to decide",e3,i.entity_id))}let o=l(H,C,"logins_not_in_vault");if(T(o)){let A=Number(o.state)||0,n=(o.attributes.logins??[]).filter(s=>(s.waiting??[]).length);L.push(V(A?"warn":"ok",A,"Logins not in the vault",A?n.map(s=>s.title).join(", "):"Every login is saved",H3,o.entity_id))}let a=l(H,C,"trust_window");if(a){let A=a.state==="on",n=A&&Z(C,"trust_end")?M`<button class="go" @click=${v=>this.pressKey(v,"trust_end")}>End now</button>`:"",s=A&&!a.attributes.open_on?a.attributes.always?"Until you end it":`Claude acts without asking until ${c3(H,a.attributes.until)}`:x0(H,a.attributes);L.push(V(A?"warn":"ok",A?"Open":"Closed","Trust window",s,A?V3:L3,a.entity_id,n))}return L.length?this.frame(M`<div class="live">${L}</div>`):M``}};function u3(r,H){if(!r)return"";let C={month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"};try{return new Date(r).toLocaleString("en-US",{...C,timeZone:H||void 0})}catch{return new Date(r).toLocaleString("en-US",C)}}var a2=class extends h{constructor(){super();this.timezone=null;this.keepDays=30;this.loaded=!1;this.list=[],this.open=null,this.transcript=null,this.person="",this.error="",this.loading=!1,this.sending=null}static{this.properties={...h.properties,list:{state:!0},open:{state:!0},transcript:{state:!0},person:{state:!0},error:{state:!0},loading:{state:!0},sending:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-conversations-card"}}updated(C){super.updated(C),!this.loaded&&this.hass&&S(this.hass)&&this.hass.user?.is_admin!==!1&&(this.loaded=!0,this.load())}ws(C){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...C,...V})}async load(){this.loading=!0;try{let C=await this.ws({type:"hisho/conversations/list",limit:this.config.limit??200});this.list=C.conversations??[],this.timezone=C.timezone??null,this.keepDays=C.keep_days??30,this.error=""}catch(C){this.error=C?.code==="unauthorized"?"Only Home Assistant administrators can see these.":`Couldn't load them: ${C?.message??C}`}finally{this.loading=!1}}async toggle(C){if(this.open===C){this.open=null;return}this.open=C,this.transcript=null;try{this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:C})}catch(V){this.open=null,this.error=`Couldn't open it: ${V?.message??V}`}}async forget(C){let V=C.person?`${C.person}'s`:"this";if(await G(this,`Delete ${V} conversation "${C.title??""}"? It can't be brought back.`))try{await this.ws({type:"hisho/conversations/delete",conversation_id:C.session_id}),this.list=this.list.filter(L=>L.session_id!==C.session_id),this.open===C.session_id&&(this.open=null)}catch(L){this.error=`Couldn't delete it: ${L?.message??L}`}}mine(C){return!!C.person_id&&C.person_id===this.hass.user?.id}async send(C,V){let L=V.elements.namedItem("text"),e=L.value.trim();if(!(!e||this.sending)){this.sending=e,this.error="";try{await this.ws({type:"hisho/conversations/continue",conversation_id:C.session_id,text:e}),L.value="",this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:C.session_id}),this.load()}catch(t){this.error=`Couldn't continue it: ${t?.message??t}`}finally{this.sending=null}}}continueBox(C){if(!this.transcript)return"";if(!this.mine(C))return M`<div class="muted">Only ${C.person??"the person who had it"} can continue this conversation.</div>`;let V=(this.transcript.messages??[]).filter(e=>e.role==="assistant"),L=String(V[V.length-1]?.text??"").trim().endsWith("?");return M`<form class="go-on" @submit=${e=>{e.preventDefault(),this.send(C,e.target)}}>
      <textarea name="text" rows="2" ?disabled=${!!this.sending} aria-label="Continue"
        placeholder=${L?"Hisho asked you something: answer it here":"Continue this conversation"}
        @keydown=${e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send(C,e.target.form))}}></textarea>
      <button class="act" type="submit" ?disabled=${!!this.sending}>${this.sending?"Asking\u2026":"Continue"}</button>
    </form>`}source(C){return[C.person??"someone",C.area].filter(Boolean).join(" \xB7 ")+(C.via==="service"?" (automation)":"")}messages(){let C=this.transcript;return C?M`<div class="talk">${(C.messages??[]).map(V=>V.role==="user"?M`<div class="q"><span class="muted">${u3(V.at,this.timezone)}${V.area?` \xB7 ${V.area}`:""}</span>
          <div class="text">${V.text}</div></div>`:M`<div class="a ${V.ok===!1?"failed":""}"><div class="text">${V.text||V.error||"(no answer)"}</div>
          <span class="muted">${[V.model,V.seconds!==void 0?`${V.seconds} s`:"",V.ok===!1&&V.error?V.error:""].filter(Boolean).join(" \xB7 ")}</span></div>`)}
      ${this.sending?M`<div class="q"><div class="text">${this.sending}</div></div>
        <div class="a"><div class="text">Hisho is thinking…</div></div>`:""}</div>`:M`<div class="empty">Loading…</div>`}body(){let C=[...new Set(this.list.map(L=>L.person??"someone"))].sort(),V=this.person?this.list.filter(L=>(L.person??"someone")===this.person):this.list;return this.frame(M`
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
          ${C.length>1?M`<select aria-label="Person" @change=${L=>this.person=L.target.value}>
            <option value="">Everyone</option>
            ${C.map(L=>M`<option value=${L} ?selected=${L===this.person}>${L}</option>`)}</select>`:""}
          <button class="act" ?disabled=${this.loading} @click=${()=>this.load()}>Refresh</button></span></div>
      ${this.error?M`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>`:""}
      ${!V.length&&!this.loading&&!this.error?M`<div class="empty">
        No conversations with Hisho in the last ${this.keepDays} days.</div>`:""}
      <ul class="list">${V.map(L=>M`<li>
        <div class="row spread open" @click=${()=>this.toggle(L.session_id)}>
          <span class="grow ellipsis"><span class="chev ${this.open===L.session_id?"open":""}">▶</span>
            ${L.title||"(no question)"}</span>
          <span class="muted num" style="flex:none">${u3(L.updated,this.timezone)}</span></div>
        <div class="row spread"><span class="muted ellipsis">${this.source(L)} · ${(L.messages??0)/2|0} Q</span>
          <button class="act danger" @click=${()=>this.forget(L)}>Delete</button></div>
        ${this.open===L.session_id?M`${this.messages()}${this.continueBox(L)}`:""}
      </li>`)}</ul>
      <div class="muted" style="margin-top:8px">Everything people asked Hisho through Home Assistant, kept
        ${this.keepDays} days${this.timezone?M`; times in ${this.timezone.replace(/_/g," ")}`:""}.</div>
    `)}};var C5={working:"Working",waiting:"Answered","needs-ok":"Needs your OK",failed:"Stopped with an error",stopped:"Stopped",new:"Starting"},A2=class extends h{constructor(){super();this.mainId=null;this.n=0;this.started=!1;this.stickToEnd=!0;this.chat=null,this.events=[],this.threads=[],this.open=null,this.search="",this.error="",this.busy=!1}static{this.properties={...h.properties,chat:{state:!0},events:{state:!0},threads:{state:!0},open:{state:!0},search:{state:!0},error:{state:!0},busy:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-chat-card"}}shouldUpdate(C){return C.size>1||!C.has("hass")||super.shouldUpdate(C)}connectedCallback(){super.connectedCallback(),this.started&&this.poll()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timer)}updated(C){super.updated(C),!this.started&&this.hass&&S(this.hass)&&this.hass.user?.is_admin!==!1&&(this.started=!0,this.load())}ws(C){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...C,...V})}async load(){try{let[C,V]=await Promise.all([this.ws({type:"hisho/threads/list",kind:"main"}),this.ws({type:"hisho/threads/list",kind:"project"})]);this.threads=V.threads??[];let L=this.mainId===null&&!this.events.length;this.mainId=C.threads?.[0]?.id??null,this.error="",L&&!this.open&&this.show(this.mainId)}catch(C){this.error=`Couldn't reach Hisho: ${C?.message??C}`}}show(C){window.clearTimeout(this.timer),this.events=[],this.n=0,this.chat=null,this.stickToEnd=!0,C&&this.poll(C)}async poll(C=this.chat?.id??this.mainId??""){if(window.clearTimeout(this.timer),!(!C||!this.isConnected)){try{let V=await this.ws({type:"hisho/threads/get",thread_id:C,after:this.n}),{events:L,...e}=V;if((this.open?.id??this.mainId)!==C)return;let t=this.renderRoot?.querySelector(".chat-log");t&&(this.stickToEnd=t.scrollTop+t.clientHeight>=t.scrollHeight-8),this.chat=e,L?.length&&(this.events=[...this.events,...L],this.n=L[L.length-1].n,L.some(i=>i.type==="child")&&this.load())}catch(V){this.error=`Couldn't read it: ${V?.message??V}`}this.timer=window.setTimeout(()=>this.poll(C),this.chat?.status==="working"?2e3:8e3)}}updatedLog(){let C=this.renderRoot?.querySelector(".chat-log");C&&this.stickToEnd&&(C.scrollTop=C.scrollHeight)}firstUpdated(){this.updatedLog()}update(C){super.update(C),this.updatedLog()}async send(C,V=!1){let L=C.querySelector("textarea"),e=(L?.value??"").trim();if(!(!e&&!V)){this.busy=!0;try{let t=this.open?.id??this.mainId,i=await this.ws({type:"hisho/threads/send",...t?{thread_id:t}:{},text:e,approve:V});L&&(L.value=""),t?this.poll(t):(this.mainId=i.id,this.show(i.id)),this.error=""}catch(t){this.error=`Couldn't send it: ${t?.message??t}`}finally{this.busy=!1}}}async markDone(C,V){try{await this.ws({type:"hisho/threads/done",thread_id:C.id,done:V}),this.open={...C,done:V},this.load(),this.poll(C.id)}catch(L){this.error=`Couldn't change it: ${L?.message??L}`}}openThread(C){let V=this.threads.find(L=>L.id===C)??{id:C};this.open=V,this.search="",this.show(C)}back(){this.open=null,this.show(this.mainId)}plain(C){return String(C??"").replace(/\*\*|`/g,"")}state(C){let V=C.done?"\u2713 Done":C5[C.status??""]??C.status??"",L=C.needs_ok&&!C.done?C.needs_ok:C.last&&C.status!=="working"?C.last:"";return V+(L?`: ${this.plain(L)}`:"")}child(C){let V=this.events.filter(e=>e.type==="child"&&e.thread===C.thread),L=V[V.length-1];return V[0]===C?M`<div class="tcard" @click=${()=>this.openThread(C.thread)}>
        <span class="go">Open thread →</span>
        <div class="h">${C.project_title??C.project} · thread</div><div class="t">${C.title}</div>
        <div class="s ${L.done||L.status==="waiting"?"done":L.status}">${this.state(L)}</div></div>`:C.status==="working"||C.by!=="hisho-chat"||C.done?"":M`<div class="hisho"><span class="k">秘</span><div>${C.project_title??C.project}: ${this.state(C)}
      <a class="go" @click=${()=>this.openThread(C.thread)}>Open thread →</a></div></div>`}talk(){let C=[],V="",L=()=>{let e=V.replace(/^\s*NEEDS YOUR OK:.*$/m,"").trim();e&&C.push(M`<div class="hisho"><span class="k">秘</span><div class="text">${this.plain(e)}</div></div>`),V=""};for(let e of this.events)if(!(e.type==="you"&&e.hidden))if(e.type==="you")L(),C.push(M`<div class="you">${e.text}${e.queued?M`<div class="muted">sent while Hisho worked: it goes next</div>`:""}</div>`);else if(e.type==="text")V+=e.text??"";else if(e.type==="tool")L(),C.push(M`<div class="step">· ${e.name}</div>`);else if(e.type==="error")L(),C.push(M`<div class="err">${e.message}</div>`);else if(e.type==="child"){L();let t=this.child(e);t&&C.push(t)}else e.type==="done"&&L();return L(),C}side(){let C=this.search.toLowerCase(),V=o=>`${o.title} ${o.project_title??""} ${o.last??""}`.toLowerCase().includes(C),L=C?this.threads.filter(V).slice(0,12):[],e={"needs-ok":0,working:1,failed:2},t=this.threads.filter(o=>!o.done&&o.status!=="stopped").sort((o,a)=>(e[o.status??""]??3)-(e[a.status??""]??3)),i=this.threads.filter(o=>o.done).length;return M`<div class="side">
      <input class="search" type="search" .value=${this.search} placeholder=${`Search threads${i?`, ${i} done included`:""}\u2026`}
        @input=${o=>this.search=o.target.value}>
      ${C?M`<div class="sh">Found</div>${L.length?L.map(o=>M`<a class="found" @click=${()=>this.openThread(o.id)}>
        ${o.done?"\u2713 ":""}${o.title}<span class="muted">${o.project_title??o.project}</span></a>`):M`<div class="muted">No thread matches.</div>`}`:""}
      <div class="sh">Open threads · ${t.length}</div>
      ${t.length?t.map(o=>M`<a class="found" @click=${()=>this.openThread(o.id)}>
        <span class="dot ${o.status==="needs-ok"?"needs-ok":o.status==="working"?"working":""}"></span>${o.title}
        <span class="muted">${o.project_title??o.project} · ${C5[o.status??""]??o.status}</span></a>`):M`<div class="muted">None open.</div>`}</div>`}body(){let C=this.open,V=this.chat,L=V?.status==="working";return this.frame(M`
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
      <div class="head">${C?M`<span><a class="go" style="float:none;margin:0 10px 0 0" @click=${()=>this.back()}>← Hisho chat</a>
          ${C.project_title??C.project??""}: ${V?.title??C.title??""}</span>`:this.heading("Hisho chat")}
        ${C&&V&&V.status!=="working"?M`<button class="act" @click=${()=>this.markDone(V,!V.done)}>
          ${V.done?"Open it again":"\u2713 Mark done"}</button>`:""}</div>
      <div class="muted">${C?V?.done?"\u2713 Done":C5[V?.status??""]??"":"Talk to Hisho here. Work on a project opens a thread there, and it keeps you posted."}</div>
      ${this.error?M`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>`:""}
      <div class="wrap"><div>
        <div class="chat-log ${C?"thread":""}">${this.events.length?this.talk():M`<div class="empty">${this.chat||this.mainId?"Loading\u2026":"Ask anything, or tell Hisho what to do."}</div>`}
          ${L?M`<div class="step" style="color:var(--hisho-ok)">● working…</div>`:""}
          ${V?.status==="needs-ok"&&V.needs_ok?M`<div class="ok"><b>Needs your OK:</b> ${V.needs_ok}
            <button class="act" @click=${e=>this.send(e.target.closest(".wrap").querySelector("form"),!0)}>
            Approve</button></div>`:""}</div>
        <form @submit=${e=>{e.preventDefault(),this.send(e.target)}}>
          <textarea name="text" rows="2" ?disabled=${this.busy}
            placeholder=${L?"Hisho is working: what you send now goes next\u2026":C?"Tell Hisho what to do next\u2026":"Tell Hisho anything. Work on a project opens a thread there\u2026"}
            @keydown=${e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send(e.target.form))}}></textarea>
          <button class="act" type="submit" ?disabled=${this.busy}>Send</button></form>
      </div>${this.side()}</div>
    `)}};var c0=864e5,u0="#8a8f98";function Z0(r,H,C){let V=/(?:^|\n)Company: (.+)/.exec(r.description??"")?.[1]?.trim()??"",L=/^\S+\s+([^:]+):\s+(.*)$/u.exec(r.summary),e=V||(L&&L[1]in H?L[1]:""),t=L&&L[1]===e?L[2]:r.summary,i=!!r.start.date,o=i?new Date(`${r.start.date}T12:00:00`):new Date(r.start.dateTime??""),a=i?r.start.date:o.toLocaleDateString("en-CA"),A=i?"all day":o.toLocaleTimeString(C,{hour:"numeric",minute:"2-digit"});return{day:a,time:A,title:t,company:e,color:H[e]??u0,due:/Hisho due date/.test(r.description??""),place:r.location??""}}var n2=class extends h{static{this.properties={...h.properties,events:{state:!0}}}static{this.styles=[P,O`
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
  `]}constructor(){super(),this.events=null}static getStubConfig(){return{type:"custom:hisho-calendar-card"}}calId(){return this.config.entity??Z(S(this.hass),"my_calendar")}updated(H){super.updated?.(H);let C=this.calId();if(!this.hass||!C||!this.hass.callApi)return;let V=this.hass.states[C],L=`${C}|${V?.last_changed}|${V?.state}|${JSON.stringify(V?.attributes?.companies??{})}`;if(L===this.seen)return;this.seen=L;let e=Number(this.config.days??14),t=new Date(new Date().setHours(0,0,0,0)),i=new Date(t.getTime()+e*c0);this.hass.callApi("GET",`calendars/${C}?start=${t.toISOString()}&end=${i.toISOString()}`).then(o=>this.events=o??[]).catch(()=>this.events=[])}body(){let H=this.calId(),C=H?this.hass.states[H]:l(this.hass,S(this.hass),"my_calendar");if(!H||!C)return this.frame(M`${this.heading("My calendar")}<div class="empty">No calendar yet: Hisho's
        System/Config/Calendar.yaml lists your accounts.</div>`);let V=C.attributes.companies??{},L=C.attributes.problems??[],e=(this.events??[]).map(a=>Z0(a,V,this.hass.locale?.language)),t=new Date().toLocaleDateString("en-CA"),i=a=>a<=t?"Today":new Date(`${a}T12:00:00`).toLocaleDateString(this.hass.locale?.language,{weekday:"long",month:"short",day:"numeric"}),o=[];for(let a of e){let A=a.day<t?t:a.day,n=o[o.length-1];n&&n[0]===A?n[1].push(a):o.push([A,[a]])}return this.frame(M`${this.heading("My calendar")}
      <div class="legend">${Object.entries(V).map(([a,A])=>M`<span><i class="sw" style="background:${A}"></i>${a}</span>`)}</div>
      ${L.map(a=>M`<div class="warn">⚠ Can't read ${a}</div>`)}
      ${this.events===null?M`<div class="empty">Loading…</div>`:o.length?o.map(([a,A])=>M`<div class="day">${i(a)}</div>
          ${A.map(n=>M`<div class="ev" @click=${()=>k(this,H)}>
            <span class="bar" style="background:${n.color}"></span><span class="t">${n.time}</span>
            <div class="what"><div class="n">${n.title}</div>
              <div class="s">${[n.company,n.due?"Hisho due date":"",n.place].filter(Boolean).join(" \xB7 ")}</div></div>
          </div>`)}`):M`<div class="empty">Nothing on your calendar in the next ${this.config.days??14} days.</div>`}`)}};var h0={web:"Dashboard in a browser","web-app":"Phone web app","app-android":"Hisho app, Android","app-ios":"Hisho app, iPhone/iPad","app-windows":"Hisho app, Windows","app-mac":"Hisho app, Mac","app-linux":"Hisho app, Linux",app:"Hisho app","home-assistant":"Home Assistant cards"},d2=class extends h{constructor(){super(...arguments);this.loadedAt=0}static{this.properties={...h.properties,report:{state:!0},days:{state:!0}}}static{this.styles=[P,O`
    .bar { height: 3px; background: var(--divider-color); border-radius: 2px; margin: 3px 0 8px; }
    .bar i { display: block; height: 3px; border-radius: 2px; background: var(--primary-color); }
    .sub { margin-top: 10px; font-weight: 500; }
  `]}static getStubConfig(){return{type:"custom:hisho-usage-card"}}getCardSize(){return 8}async load(C=!1){if(!(!this.hass||!F(this.hass).has("usage.report"))&&!(!C&&Date.now()-this.loadedAt<6e5)){this.loadedAt=Date.now();try{let V=await this.hass.callService("hisho","run_action",{action:"usage.report",target:"",args:{days:this.days??30}},void 0,!1,!0);this.report=V?.response??V}catch{this.report={verdict:"Hisho couldn't be asked just now."}}}}body(){if(this.load(),!F(this.hass).has("usage.report"))return this.frame(M`${this.heading("What gets used")}<div class="empty">This Hisho doesn't count usage yet: update Hisho.</div>`);let C=this.report,V=this.days??30,L=(n,s,v,u="")=>M`
      <div class="row spread"><span class="ellipsis">${n}</span><span class="muted">${s}${u?` \xB7 ${u}`:""}</span></div>
      <div class="bar"><i style="width:${v?Math.max(2,Math.round(100*s/v)):0}%"></i></div>`,e=n=>M`<button class="act ${n===V?"on":""}" @click=${()=>{this.days=n,this.load(!0)}}>${n} days</button>`;if(!C)return this.frame(M`${this.heading("What gets used")}<div class="empty">Asking Hisho…</div>`);let t=Object.entries(C.surfaces??{}),i=C.pages??[],o=C.controls??[],a=C.least_used??[],A=n=>[n.page,n.card].filter(Boolean).join(" \xB7 ");return this.frame(M`
      <div class="head">${this.heading("What gets used")}<span class="row">${[7,30,90].map(e)}</span></div>
      <div class="detail"><span class="chip ${C.ready?"ok":""}">${C.ready?"ready":"gathering"}</span> ${C.verdict}</div>
      ${t.length?M`<div class="sub">Where from</div>
        ${t.map(([n,s])=>L(h0[n]??n,s,Math.max(...t.map(([,v])=>v))))}`:""}
      ${i.length?M`<div class="sub">Pages opened</div>
        ${i.map(n=>L(n.page,n.n,Math.max(1,...i.map(s=>s.n)),`${n.presses} presses`))}`:""}
      ${o.length?M`<div class="sub">Most pressed</div>
        ${o.map(n=>L(M`${n.control} <span class="muted">${A(n)}</span>`,n.n,Math.max(1,...o.map(s=>s.n))))}`:""}
      ${a.length?M`<div class="sub">Hardly used</div>
        <ul class="list">${a.map(n=>M`<li>${n.control} <span class="muted">${A(n)} · ${n.n}×</span></li>`)}</ul>`:""}
    `)}};var S0=new Set(["unavailable","unknown"]),Z3=/\b(led|leds|backlight|screen|ring|flashlight|indicator|status light)\b/i,g0=/light|lamp|lights/i,H5=/enable|input lock|flashlight|night mode|disable|moonlight/i,k1=/garage[-_ ]?door/i,f0=/webos|oled|shield|google mini|^\[/i,b0=/vent|fan|power|plug|outlet|pump|heater|unused/i,O0=new Set(["shelly"]),h3=/christmas|xmas/i,y0=new Set(["shelly","mqtt","unfoldedcircle","ef_ble","tplink","tuya","zha","matter","sonoff","kasa","tasmota","wemo","smartthings","switchbot","meross","input_boolean"]),k0=/unused|maintenance|agent|screen|mic\b|mic |music assistant|read aloud|wake word|voice satellite|own sounds|dante|mode$|reserve|usb ports|dc 12v|now playing|screensaver|moonlight|gate|camera enabled|pikaraoke|hisho|finance|backup|permit join|leds?\b|night mode/i,w0=/ac ports|ecoflow|outlet|rack|server/i;function p2(r,H){let C=r.entities[H]?.device_id;return C?r.devices[C]:void 0}function w1(r,H){return r.entities[H]?.area_id??p2(r,H)?.area_id??void 0}function s2(r,H){let C=H?r.areas?.[H]:void 0,V=C?.floor_id?r.floors?.[C.floor_id]:void 0;return V?{name:V.name,level:V.level??0}:{name:"",level:99}}function S3(r,H,C){let V=r.states[H],L=p2(r,H),e=String(V?.attributes.friendly_name??L?.name_by_user??L?.name??H.split(".")[1]);if(H.startsWith("media_player.")){if(/webos|oled|\btv\b/i.test(e)&&C)return`${C} TV`;if(/shield/i.test(e)&&C)return`${C} SHIELD`;if(/google mini|nest|speaker/i.test(e)&&C)return`${C} speaker`}return H.startsWith("camera.")&&/channel|fluent|clear|balanced/i.test(e)&&(e=String(L?.name_by_user??L?.name??e).replace(/^Manufacturer\s+/i,""),/^(reolink|rlc|cx\d)/i.test(e)&&C&&(e=`${C} camera`)),e=e.replace(/\s*\+$/,"").replace(/\s+Media Player$/i,"").replace(/[_-]/g," ").replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\s+/g," ").trim(),H.startsWith("cover.")&&(e=e.replace(/window covering/i,"shade"),C&&e.toLowerCase().startsWith(C.toLowerCase()+" ")&&e.slice(C.length).trim().split(" ").length>1&&(e=e.slice(C.length).trim())),(H.startsWith("light.")||H.startsWith("switch."))&&!/light|lamp/i.test(e)&&!k1.test(e)&&!Z3.test(e)&&!h3.test(e)&&(e+=" light"),e[0]?e[0].toUpperCase()+e.slice(1):e}function $0(r,H,C,V){let L=r.states[H],e=w1(r,H),t=e?r.areas?.[e]?.name??"":"";return{entity_id:H,name:C[H]??S3(r,H,t),room:t,floor:s2(r,e).name,state:L.state,on:V(L),out:S0.has(L.state),s:L}}function g3(r,H={}){let C=new Set(H.hide??[]),V=new Set(H.show??[]),L=H.names??{},e=Object.keys(r.states).filter(d=>{if(C.has(d))return!1;if(V.has(d))return!0;let x=r.entities[d];return x?.hidden?!1:!x?.entity_category||d.startsWith("switch.")&&/\blight$/i.test(String(r.states[d].attributes.friendly_name??""))}),t=d=>e.filter(x=>x.startsWith(d+".")),i=(d,x)=>$0(r,d,L,x),o=d=>d.state==="on",a=d=>`${r.states[d].attributes.friendly_name??""} ${p2(r,d)?.name??""}`,A=d=>r.entities[d]?.platform??(d.startsWith("input_boolean.")?"input_boolean":""),n=d=>O0.has(A(d))&&!!w1(r,d)&&!b0.test(a(d))&&!k1.test(a(d)),s=[...t("light").filter(d=>V.has(d)||!Z3.test(a(d))),...t("switch").filter(d=>V.has(d)||(g0.test(a(d))||n(d)||h3.test(a(d)))&&!H5.test(String(r.states[d].attributes.friendly_name??d))&&!k1.test(a(d)))].map(d=>i(d,o)),v=s.filter(d=>V.has(d.entity_id)||!(d.out&&!d.room)),u=t("cover").map(d=>i(d,x=>x.state==="open"||x.state==="opening")),w=u.filter(d=>d.s.attributes.device_class==="garage"||k1.test(a(d.entity_id))),y=u.filter(d=>!w.includes(d)),c=[...w,...t("switch").filter(d=>k1.test(a(d))&&!H5.test(String(r.states[d].attributes.friendly_name??""))).map(d=>i(d,o))],E=new Set([...s,...c].map(d=>d.entity_id)),N=[...t("switch"),...t("input_boolean"),...t("fan")].filter(d=>!E.has(d)&&(V.has(d)||(d.startsWith("fan.")?!r.states[`climate.${d.slice(4)}`]:y0.has(A(d)))&&!k0.test(a(d))&&!H5.test(String(r.states[d].attributes.friendly_name??""))&&(A(d)!=="ef_ble"||/ac ports/i.test(a(d))))).map(d=>{let x=i(d,o);return/light|lamp/i.test(String(r.states[d].attributes.friendly_name??""))||(x.name=x.name.replace(/ light$/,"")),(/^ac ports$/i.test(x.name.replace(/^\S+\s+/,""))||/ac ports/i.test(x.name))&&(x.name=`${x.room?x.room+" ":""}EcoFlow AC outlets`),x}).filter(d=>V.has(d.entity_id)||!(d.out&&!d.room)&&!/server/i.test(d.room)),I=[];for(let[d,x]of Object.entries(r.entities)){if(x.platform!=="hisho"||x.translation_key!=="machine_state"||!r.states[d]||C.has(d)||H.skipMachine&&r.states[d].attributes.machine===H.skipMachine)continue;let K=x.device_id?r.devices[x.device_id]:void 0,l1=String(K?.name_by_user??K?.name??d),B1=l1.match(/^Hashira Kocho (.+)$/),B3=!!B1||/souko|plex|pc\b/i.test(l1),P1=r.states[d],P3=Object.values(r.entities).find(m1=>m1.device_id===x.device_id&&m1.platform==="hisho"&&m1.translation_key==="wake"&&r.states[m1.entity_id]&&r.states[m1.entity_id].state!=="unavailable")?.entity_id,e5=K?.area_id??void 0;I.push({entity_id:d,name:L[d]??(B1?B1[1]==="Main"?"Main PC":`${B1[1]}'s PC`:l1.replace(/^Hashira /,"")),room:e5?r.areas?.[e5]?.name??"":"",state:P1.state,on:P1.state==="up",pc:B3,wake:P3,machine:String(P1.attributes.machine??""),shutdown:(P1.attributes.power??[]).includes("shutdown")})}I.sort((d,x)=>Number(x.pc)-Number(d.pc)||d.name.localeCompare(x.name));let m=d=>String(r.states[d].attributes.friendly_name??d).toLowerCase().replace(/[^a-z0-9]/g,""),g=new Map;for(let d of t("media_player")){let x=w1(r,d);x&&r.areas?.[x]&&g.set(m(d),x)}let $=t("media_player").filter(d=>!/^media_player\.plex_/.test(d)&&r.entities[d]?.platform!=="plex").map(d=>{let x=i(d,l1=>["on","playing","paused","buffering"].includes(l1.state)),K=x.room?void 0:g.get(m(d));return K&&(x.room=r.areas[K].name,x.floor=s2(r,K).name,x.name=L[d]??S3(r,d,x.room)),x}).filter(d=>V.has(d.entity_id)||!/^remote\b/i.test(d.name)&&!(!d.room&&f0.test(d.name))),U=new Map,W=d=>(d.out?0:2)+(d.room?1:0)+(d.on?1:0);for(let d of $){let x=d.name.toLowerCase().replace(/[^a-z0-9]/g,""),K=U.get(x);(!K||W(d)>W(K))&&U.set(x,d)}let A1=[...U.values()].filter(d=>V.has(d.entity_id)||!d.out),$1=t("camera").map(d=>i(d,x=>x.state==="recording"||x.state==="streaming")).filter(d=>V.has(d.entity_id)||!d.out&&!/screenshot/i.test(d.entity_id)),V1=new Map;for(let d of[...v,...y,...A1]){let x=s2(r,w1(r,d.entity_id)).level;V1.set(d.floor,Math.min(x,V1.get(d.floor)??99))}let p1=[...V1.entries()].sort((d,x)=>d[1]-x[1]).map(([d])=>d),L1=(d,x)=>p1.indexOf(d.floor)-p1.indexOf(x.floor)||(d.room||"~").localeCompare(x.room||"~")||d.name.localeCompare(x.name);return{lights:v.sort(L1),shades:y.sort(L1),climate:t("climate").map(d=>i(d,x=>x.state!=="off")),locks:t("lock").map(d=>i(d,x=>x.state==="locked")),garage:c,media:A1.sort((d,x)=>Number(x.on)-Number(d.on)||L1(d,x)),cameras:$1,scenes:t("scene").map(d=>i(d,()=>!1)).sort((d,x)=>d.name.localeCompare(x.name)),switches:N.sort(L1),computers:I,floors:p1}}function f3(r){let H=[],C=r.climate.find(e=>typeof e.s.attributes.current_temperature=="number");C&&H.push(`${Math.round(C.s.attributes.current_temperature)}\xB0 inside`);let V=r.lights.filter(e=>e.on).length;H.push(V?`${V} light${V===1?"":"s"} on`:"all lights off");let L=r.locks[0];return L&&H.push(L.out?"front door not answering":L.state==="locked"?"front door locked":"front door unlocked"),H.join(" \xB7 ")}function b3(r){return w0.test(r.name)}var B0=new Set(["light","switch","fan","cover","climate","lock","media_player","scene","script","button","input_button","input_boolean","input_select","select","number","input_number","vacuum","valve","humidifier","water_heater","siren","alarm_control_panel","remote","automation","camera"]);function O3(r,H={}){let C=new Set(H.hide??[]),V=new Map;for(let[L,e]of Object.entries(r.states)){let t=L.split(".")[0];if(!B0.has(t)||C.has(L))continue;let i=r.entities[L];if(i?.hidden||i?.entity_category)continue;let o=w1(r,L),a=o?r.areas?.[o]?.name??"Around the house":"Around the house",A=s2(r,o),n=p2(r,L),s=String(n?.name_by_user??n?.name??"Other");V.has(a)||V.set(a,{floor:A.name,level:a==="Around the house"?100:A.level,devices:new Map});let v=V.get(a);v.devices.has(s)||v.devices.set(s,[]);let u=String(e.attributes.friendly_name??L);u.startsWith(s+" ")&&u.length>s.length+1&&(u=u.slice(s.length+1));let w=e.state==="unavailable"||e.state==="unknown"&&!["button","input_button","scene","script"].includes(t);v.devices.get(s).push({entity_id:L,name:u,domain:t,state:e.state,out:w,s:e})}return[...V.entries()].map(([L,e])=>({room:L,floor:e.floor,level:e.level,devices:[...e.devices.entries()].map(([t,i])=>({name:t,controls:i.sort((o,a)=>o.name.localeCompare(a.name))})).sort((t,i)=>t.name.localeCompare(i.name))})).sort((L,e)=>L.level-e.level||L.room.localeCompare(e.room)).map(({room:L,floor:e,devices:t})=>({room:L,floor:e,devices:t,count:t.reduce((i,o)=>i+o.controls.length,0)}))}var P0=[["lights","Lights"],["shades","Shades"],["climate","Climate"],["doors","Doors"],["switches","Switches"],["media","Media"],["cameras","Cameras"],["computers","Computers"]],V5={off:"Off",heat:"Heat",cool:"Cool",heat_cool:"Auto",auto:"Auto",dry:"Dry",fan_only:"Fan"},m2=class extends h{constructor(){super();this.watched=new Set;this.opened=new Set;this.lists={};this.events=[];this.fetchedAt=0;this.fetchedKey="";this.tab="lights"}static{this.properties={...h.properties,tab:{state:!0},dayTick:{state:!0}}}static{this.styles=[P,O`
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
    .rooms { columns: 3 320px; column-gap: 16px; margin-top: 18px; }
    .rooms .room { break-inside: avoid; display: inline-block; width: 100%; margin: 0 0 16px; box-sizing: border-box; }
    .room .floor { margin-top: 16px; }
    .more { display: block; margin: 8px 0 2px; }
    .pick { max-width: 150px; padding: 5px 8px; border-radius: 8px; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text); font: inherit; font-size: 0.8em; }
    .slide { width: 130px; accent-color: var(--hisho-accent); }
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
  `]}static getStubConfig(){return{type:"custom:hisho-home-card"}}getGridOptions(){return{columns:"full",min_columns:6}}getCardSize(){return 12}shouldUpdate(C){if(!C.has("hass")||C.size>1)return!0;let V=C.get("hass");if(!V||V.entities!==this.hass.entities||V.devices!==this.hass.devices||V.areas!==this.hass.areas)return!0;for(let L of this.watched)if(V.states[L]!==this.hass.states[L])return!0;return Object.keys(this.hass.states).length!==Object.keys(V.states).length}render(){return!this.hass||!this.config?M``:(this.hass.user?.is_admin&&S(this.hass)&&E1(this.hass),this.body())}call(C,V,L,e={}){return this.hass.callService(C,V,e,{entity_id:L})}async ask(C,V){await G(this,C)&&await V()}body(){let C=g3(this.hass,{hide:this.config.hide,show:this.config.show,names:this.config.names,skipMachine:this.config.main_pc?.machine});this.watched=new Set([C.lights,C.shades,C.climate,C.locks,C.garage,C.media,C.cameras,C.scenes,C.switches,C.computers].flat().map(n=>n.entity_id));let V=this.config;for(let n of[V.weather,V.needs_you,V.today,V.calendar,V.money,V.money_switch,V.main_pc?.state,V.main_pc?.system,V.main_pc?.linux,...(V.hisho??[]).map(s=>s.entity)])n&&this.watched.add(n);this.fetchDay();let{date:L,time:e}=Y(this.hass),t=V.weather?this.hass.states[V.weather]:void 0,i=this.tab,o=this.config.exclude??[],a=(n,s)=>s===p||o.includes(n)?p:M`<section class=${i===n?"shown":""}>${s}</section>`,A=P0.filter(([n])=>this.has(C,n)&&!(this.config.exclude??[]).includes(n));return this.frame(M`
      <div class="top">
        ${this.config.greeting===!1?M`<span></span>`:M`<div class="hello">
          <h1>${W1(this.hass).replace(/\.$/,"")}</h1>
          <p>${L} · ${f3(C)}</p>
        </div>`}
        ${V.clock?M`<div class="clock"><b>${e.replace(/\s?[AP]M$/i,"")}</b><small>${(e.match(/[AP]M$/i)??[""])[0]}</small>
          ${t?M`<p>${Q(String(t.state).replace(/-/g," "))} · ${l2(t.attributes.temperature)} outside</p>`:p}</div>`:p}
      </div>
      ${V.hisho?.length?M`<div class="glance-label">House</div>`:p}
      ${this.glance(C)}
      ${this.hishoGlance()}
      ${this.mainPc()}
      ${C.scenes.length?M`<div class="eyebrow">Scenes</div>
        <div class="scenes">${C.scenes.map(n=>M`<button class="scene" @click=${()=>this.call("scene","turn_on",n.entity_id)}>
          <b>${n.name.replace(/!$/,"")}</b></button>`)}</div>`:p}
      <div class="tabs" role="tablist">${A.map(([n,s])=>M`<button role="tab" class=${i===n?"on":""}
        aria-selected=${i===n} @click=${()=>this.tab=n}>${s}</button>`)}</div>
      <div class="cols">
        <div>${a("lights",this.lights(C))}${a("shades",this.shades(C))}</div>
        <div>${a("climate",this.climate(C))}${a("doors",this.doors(C))}${a("switches",this.switches(C))}</div>
        <div>${a("media",this.media(C))}${a("cameras",this.cameras(C))}${a("computers",this.computers(C))}</div>
      </div>
      ${this.config.every?this.every():p}
      ${this.day()}
    `)}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearInterval(this.timer),this.timer=void 0}fetchDay(){let C=this.config;if(!this.timer&&(C.clock||C.needs_you||C.today||C.calendar)&&(this.timer=window.setInterval(()=>{this.fetchedAt=0,this.requestUpdate()},3e4)),!C.needs_you&&!C.today&&!C.calendar)return;let V=[C.needs_you,C.today].map(e=>e?this.hass.states[e]?.state:"").join("|");if(V===this.fetchedKey&&Date.now()-this.fetchedAt<6e4)return;this.fetchedKey=V,this.fetchedAt=Date.now();let L=()=>{this.dayTick=Date.now()};for(let e of[C.needs_you,C.today].filter(Boolean))this.hass.callWS({type:"todo/item/list",entity_id:e}).then(t=>{this.lists[e]=(t?.items??[]).filter(i=>i.status==="needs_action"),L()}).catch(()=>{});if(C.calendar&&this.hass.callApi){let e=new Date,t=new Date(Date.now()+7*864e5);this.hass.callApi("GET",`calendars/${C.calendar}?start=${e.toISOString()}&end=${t.toISOString()}`).then(i=>{this.events=i??[],L()}).catch(()=>{})}}mainPc(){let C=this.config.main_pc;if(!C?.power)return p;let V=C.name??"Main PC",L=C.state?this.hass.states[C.state]:void 0,e=L?.state==="on",t=e&&C.system?this.hass.states[C.system]?.attributes.running:void 0,i=t==="Windows"&&C.linux&&(this.hass.states[C.linux]?.state??"unavailable")!=="unavailable",o=(a,A)=>()=>A?this.ask(A,()=>this.call("button","press",a)):this.call("button","press",a);return M`<div class="glance-label">Your PC</div><div class="panel pc">
      <i class="dot ${e?"ok":""}"></i>
      <div class="n" @click=${()=>L&&k(this,C.state)}><b>${V}</b>
        <span class="sub">${!L||L5.has(L.state)?"power board not answering":e?`On${t?` \xB7 ${t}`:""}`:"Off"}</span></div>
      <button class="pill big" @click=${o(C.power,e?`Press ${V}'s power button? It is on, so it shuts down.`:void 0)}>
        ${e?"Power off":"Power on"}</button>
      ${i?M`<button class="pill big" @click=${o(C.linux,`Restart ${V} into Linux? Windows closes in 1 minute: save your game first.`)}>Restart to Linux</button>`:p}
      ${C.windows&&t!=="Windows"?M`<button class="pill big" @click=${o(C.windows,e?`Restart ${V} into Windows? Anything unsaved on it is lost.`:void 0)}>Start on Windows</button>`:p}
      ${C.reset?M`<button class="pill big" @click=${o(C.reset,`Reset ${V}? Anything unsaved on it is lost.`)}>Reset</button>`:p}
      ${C.force_off?M`<button class="pill big" @click=${o(C.force_off,`Force ${V} off? It cuts the power: anything unsaved is lost.`)}>Force off</button>`:p}
    </div>`}hishoGlance(){let C=this.config.hisho??[];return C.length?M`<div class="glance-label">Hisho</div><div class="glance">${C.map(V=>{let L=this.hass.states[V.entity],e=L?Number(L.state):NaN,t=!L||L5.has(L.state)?"":V.tone==="warn"&&e>0?"bad":e>0?"ok":"";return M`<button class="g" @click=${()=>k(this,V.entity)}><div class="k">${V.name}</div>
        <div class="v"><i class="dot ${t}"></i>${L?(L5.has(L.state)?"\u2013":L.state)+(V.unit?" "+V.unit:""):"\u2013"}</div></button>`})}</div>`:p}every(){let C=O3(this.hass,{hide:this.config.hide});for(let L of C)for(let e of L.devices)for(let t of e.controls)this.watched.add(t.entity_id);let V=this.config.every_first??6;return M`<div class="day"><h2>Every control, by room</h2>
      <p>Everything Home Assistant can do in each room${C.length?M` · ${C.reduce((L,e)=>L+e.count,0)} controls`:p}</p>
      <div class="rooms">${C.map(L=>M`<div class="panel room">
        <div class="eyebrow" style="margin-top:0"><span>${L.room}${L.floor?M` · ${L.floor}`:p}</span><span class="sub">${L.count}</span></div>
        ${L.devices.map(e=>{let t=`${L.room}|${e.name}`,i=this.opened.has(t),o=i?e.controls:e.controls.slice(0,V);return M`<div class="floor">${e.name}</div>
            ${o.map(a=>this.control(a))}
            ${e.controls.length>V?M`<button class="link more" @click=${()=>{i?this.opened.delete(t):this.opened.add(t),this.requestUpdate()}}>${i?"Show fewer":`Show all ${e.controls.length} \u203A`}</button>`:p}`})}
      </div>`)}</div></div>`}control(C){let V=C.entity_id,L=C.s.attributes,e=C.domain,t=/power|reset|restart|shut ?down|force|reboot|off\b|ac ports|ecoflow|outlet|unlock/i.test(C.name),i=(A,n)=>t?this.ask(A,n):n(),o=C.out?"not answering":e==="button"||e==="input_button"||e==="script"||e==="scene"?"":e==="number"||e==="input_number"?`${C.state}${L.unit_of_measurement?" "+L.unit_of_measurement:""}`:Q(C.state),a=p;if(["switch","input_boolean","light","fan","automation","siren","remote","humidifier"].includes(e)){let A=C.state==="on";a=M`<button class="sw ${A?"on":""}" ?disabled=${C.out} aria-label="${C.name} ${A?"off":"on"}"
        @click=${()=>i(`Turn ${A?"off":"on"} ${C.name}?`,()=>this.call(e==="automation"?"automation":e,"toggle",V))}></button>`}else e==="button"||e==="input_button"?a=M`<button class="pill" ?disabled=${C.out} @click=${()=>i(`Press ${C.name}?`,()=>this.call(e,"press",V))}>Press</button>`:e==="script"||e==="scene"?a=M`<button class="pill" @click=${()=>i(`Run ${C.name}?`,()=>this.call(e,"turn_on",V))}>${e==="scene"?"Set":"Run"}</button>`:e==="select"||e==="input_select"?a=M`<select class="pick" ?disabled=${C.out} @change=${A=>this.call(e,"select_option",V,{option:A.target.value})}>
        ${(L.options??[]).map(A=>M`<option ?selected=${A===C.state} .value=${A}>${A}</option>`)}</select>`:e==="number"||e==="input_number"?a=M`<input class="slide" type="range" ?disabled=${C.out} min=${L.min??0} max=${L.max??100} step=${L.step??1}
        .value=${String(C.state)} @change=${A=>this.call(e,"set_value",V,{value:Number(A.target.value)})}>`:e==="cover"?a=M`<button class="pill" @click=${()=>this.call("cover","open_cover",V)}>Open</button>
        <button class="pill" @click=${()=>this.call("cover","close_cover",V)}>Close</button>`:e==="lock"?a=C.state==="locked"?M`<button class="pill" @click=${()=>this.ask(`Unlock ${C.name}?`,()=>this.call("lock","unlock",V))}>Unlock</button>`:M`<button class="pill" @click=${()=>this.call("lock","lock",V)}>Lock</button>`:e==="media_player"?a=M`<button class="pill" @click=${()=>this.call("media_player","toggle",V)}>Power</button>`:e==="vacuum"&&(a=M`<button class="pill" @click=${()=>this.call("vacuum","start",V)}>Start</button>
        <button class="pill" @click=${()=>this.call("vacuum","return_to_base",V)}>Dock</button>`);return a===p&&(a=M`<button class="pill" @click=${()=>k(this,V)}>Open</button>`),M`<div class="row ${C.out?"out":""}"><div class="n" @click=${()=>k(this,V)}><b>${C.name}</b><span>${o}</span></div>${a}</div>`}day(){let C=this.config;if(!C.needs_you&&!C.today&&!C.calendar&&!C.money)return p;let V=(t,i)=>{if(!t)return p;let o=this.lists[t]??[],a=o.slice(0,C.day_limit??5);return M`<section><div class="eyebrow"><span>${i} · ${o.length}</span>
          ${o.length>a.length?M`<button class="link" @click=${()=>k(this,t)}>All ${o.length} ›</button>`:p}</div>
        ${a.length?a.map(A=>{let n=String(A.summary).split(/:\s+/),s=n.length>1?n.slice(n.length>2?2:1).join(": "):String(A.summary),v=s[0]?s[0].toUpperCase()+s.slice(1):s,u=n.length>1?n.slice(0,n.length>2?2:1).join(" \xB7 "):"";return M`<div class="row"><button class="tick" aria-label="Done: ${A.summary}" @click=${()=>this.tickItem(t,A)}></button>
            <div class="n"><b>${v}</b><span>${u}</span></div></div>`}):M`<div class="empty">Nothing here.</div>`}</section>`},L=C.money?this.hass.states[C.money]:void 0,e=L&&L.state!=="off"&&L.attributes.on_tablet!==!1;return M`<div class="day"><h2>${C.day_title??"Your day"}</h2><p>${C.day_note??"From Hisho: what needs you, your list, your calendar and money"}</p>
      <div class="cols">
        <div>${V(C.needs_you,"Needs you")}</div>
        <div>${V(C.today,"Today")}</div>
        <div>
          ${C.calendar?M`<section><div class="eyebrow"><span>Calendar</span></div>
            ${this.events.length?this.events.slice(0,5).map(t=>M`<div class="row"><div class="n">
              <b>${String(t.summary).replace(/^\S+\s+\w+:\s*/u,"")}</b><span>${T0(this.hass,t)}</span></div></div>`):M`<div class="empty">Nothing in the next 7 days.</div>`}</section>`:p}
          ${C.money?M`<section><div class="eyebrow"><span>${L?.attributes.title??"Money"}</span>
              ${C.money_switch?M`<button class="link" @click=${()=>this.call("input_boolean","toggle",C.money_switch)}>
                ${this.hass.states[C.money_switch]?.state==="on"?"Hide on tablets":"Show on tablets"}</button>`:p}</div>
            ${e?M`<div class="money"><b>${L.state}</b>${(L.attributes.rows??[]).map(t=>M`<div class="mr ${t.state==="warn"?"warn":""}">
              <span>${t.label}</span><span class="sub">${t.value}${t.detail?" \xB7 "+t.detail:""}</span></div>`)}</div>`:M`<div class="empty">Money is hidden on the tablets.</div>`}</section>`:p}
        </div>
      </div></div>`}async tickItem(C,V){await this.hass.callService("todo","update_item",{item:V.uid,status:"completed"},{entity_id:C}),this.lists[C]=(this.lists[C]??[]).filter(L=>L.uid!==V.uid),this.dayTick=Date.now()}has(C,V){return V==="doors"?!!(C.locks.length||C.garage.length):!!C[V]?.length}glance(C){let V=[],L=(n,s,v,u)=>V.push(M`<button class="g"
      @click=${()=>u&&k(this,u)}><div class="k">${n}</div><div class="v"><i class="dot ${v}"></i>${s}</div></button>`),e=C.locks[0];e&&L("Front door",e.out?"Not answering":e.state==="locked"?"Locked":Q(e.state),e.out?"bad":e.state==="locked"?"ok":"bad",e.entity_id);let t=C.garage.find(n=>n.entity_id.startsWith("cover."));t&&L("Garage door",Q(t.state),t.state==="closed"?"ok":"bad",t.entity_id);let i=C.climate[0];i&&L("Thermostat",`${l2(i.s.attributes.current_temperature)} \xB7 ${V5[i.state]??Q(i.state)}`,i.on?"lit":"",i.entity_id);let o=C.lights.filter(n=>n.on).length;C.lights.length&&L("Lights",o?`${o} on`:"All off",o?"lit":"");let a=C.shades.filter(n=>n.on).length;C.shades.length&&L("Shades",a?`${a} open`:"All closed","");let A=C.media.find(n=>n.state==="playing")??C.media.find(n=>n.on);return C.media.length&&L("Playing",A?A.name:"Nothing",A?"play":"",A?.entity_id),V.length?M`<div class="glance">${V}</div>`:p}lights(C){if(!C.lights.length)return p;let V=C.lights.filter(e=>e.on).map(e=>e.entity_id),L;return M`<div class="eyebrow"><span class="lbl">Lights</span>
        ${V.length?M`<button class="link" @click=${()=>this.call("homeassistant","turn_off",V)}>All off</button>`:p}</div>
      ${C.lights.map(e=>{let t=C.floors.length>1&&e.floor!==L?M`<div class="floor">${e.floor||"Other"}</div>`:p;return L=e.floor,M`${t}<div class="row ${e.out?"out":""}">
          <div class="n" @click=${()=>k(this,e.entity_id)}><b>${e.name}</b>
            <span>${[e.room,e.out?"not answering":e.on?"On":"Off"].filter(Boolean).join(" \xB7 ")}</span></div>
          <button class="sw ${e.on?"on":""}" ?disabled=${e.out} aria-label="${e.name} ${e.on?"off":"on"}"
            @click=${()=>this.call(e.entity_id.split(".")[0],"toggle",e.entity_id)}></button></div>`})}`}switches(C){return C.switches.length?M`<div class="eyebrow"><span class="lbl">Switches</span></div>
      ${C.switches.map(V=>{let L=V.entity_id.split(".")[0],e=()=>this.call(L==="input_boolean"?"input_boolean":L,"toggle",V.entity_id),t=b3(V)?`Turn ${V.on?"off":"on"} ${V.name}?`:"";return M`<div class="row ${V.out?"out":""}">
          <div class="n" @click=${()=>k(this,V.entity_id)}><b>${V.name}</b>
            <span>${[V.room,V.out?"not answering":V.on?"On":"Off",t?"asks first":""].filter(Boolean).join(" \xB7 ")}</span></div>
          <button class="sw ${V.on?"on":""}" ?disabled=${V.out} aria-label="${V.name} ${V.on?"off":"on"}"
            @click=${()=>t?this.ask(t,e):e()}></button></div>`})}`:p}computers(C){if(!C.computers.length)return p;let V=!!this.hass.user?.is_admin,L;return M`<div class="eyebrow"><span class="lbl">Computers</span></div>
      ${C.computers.map(e=>{let t=e.pc!==L?M`<div class="floor">${e.pc?"PCs":"Server room"}</div>`:p;L=e.pc;let i=!e.on&&e.wake?M`<button class="pill" @click=${()=>this.call("button","press",e.wake)}>Power on</button>`:p,o=e.on&&e.shutdown&&V&&e.machine?M`<button class="pill" @click=${()=>N1(this,this.hass,e.machine,e.name)}>Shut down</button>`:p;return M`${t}<div class="row ${e.state==="unavailable"?"out":""}">
          <i class="dot ${e.on?"ok":""}"></i>
          <div class="n"><b>${e.name}</b><span>${[e.room,e.state==="up"?"On":Q(e.state)].filter(Boolean).join(" \xB7 ")}</span></div>
          ${i}${o}</div>`})}`}shades(C){if(!C.shades.length)return p;let V=C.shades.map(L=>L.entity_id);return M`<div class="eyebrow"><span class="lbl">Shades</span><span>
        <button class="link" @click=${()=>this.call("cover","open_cover",V)}>Open all</button> ·
        <button class="link" @click=${()=>this.call("cover","close_cover",V)}>Close all</button></span></div>
      ${C.shades.map(L=>M`<div class="row ${L.out?"out":""}">
        <div class="n" @click=${()=>k(this,L.entity_id)}><b>${L.name}</b>
          <span>${[L.room,L.out?"not answering":R0(L)].filter(Boolean).join(" \xB7 ")}</span></div>
        <button class="pill" @click=${()=>this.call("cover","open_cover",L.entity_id)}>Open</button>
        <button class="pill" @click=${()=>this.call("cover","stop_cover",L.entity_id)}>Stop</button>
        <button class="pill" @click=${()=>this.call("cover","close_cover",L.entity_id)}>Close</button></div>`)}`}climate(C){return C.climate.length?M`<div class="eyebrow"><span class="lbl">Climate</span></div>${C.climate.map(V=>{let L=V.s.attributes,e=L.temperature??void 0,t=L.target_temp_step??1,i=a=>this.call("climate","set_temperature",V.entity_id,{temperature:Math.min(L.max_temp??99,Math.max(L.min_temp??40,a))}),o=L.hvac_modes??[];return M`<div class="panel">
        ${C.climate.length>1?M`<div class="sub">${V.name}</div>`:p}
        <div class="thermo">
          <button class="round" ?disabled=${e===void 0} aria-label="Cooler" @click=${()=>e!==void 0&&i(e-t)}>−</button>
          <div class="dial ${L.hvac_action==="heating"?"heat":L.hvac_action==="cooling"?"cool":""}"
            @click=${()=>k(this,V.entity_id)}>
            <b>${l2(L.current_temperature)}</b>
            <span class="sub">${e!==void 0?`set to ${l2(e)} \xB7 `:""}${(V5[V.state]??V.state).toLowerCase()}</span>
            ${typeof L.current_humidity=="number"?M`<span class="sub">${Math.round(L.current_humidity)}% humidity</span>`:p}
          </div>
          <button class="round" ?disabled=${e===void 0} aria-label="Warmer" @click=${()=>e!==void 0&&i(e+t)}>+</button>
        </div>
        ${o.length?M`<div class="modes">${o.map(a=>M`<button class=${V.state===a?"on":""}
          @click=${()=>this.call("climate","set_hvac_mode",V.entity_id,{hvac_mode:a})}>${V5[a]??Q(a)}</button>`)}</div>`:p}
      </div>`})}`:p}doors(C){if(!C.locks.length&&!C.garage.length)return p;let V=(L,e,t,i)=>M`<div class="panel door">
      <i class="dot ${e}"></i><div class="n" @click=${()=>k(this,L.entity_id)}><b>${L.name}</b>
      <span class="sub">${t}</span></div>${i}</div>`;return M`<div class="eyebrow"><span class="lbl">Doors</span></div>
      ${C.locks.map(L=>{let e=L.state==="locked";return V(L,L.out?"bad":e?"ok":"bad",L.out?"Not answering":Q(L.state),L.out?p:e?M`<button class="pill big" @click=${()=>this.ask(`Unlock ${L.name}?`,()=>this.call("lock","unlock",L.entity_id))}>Unlock</button>`:M`<button class="pill big" @click=${()=>this.call("lock","lock",L.entity_id)}>Lock</button>`)})}
      ${C.garage.map(L=>L.entity_id.startsWith("cover.")?V(L,L.state==="closed"?"ok":"bad",Q(L.state),L.state==="closed"?M`<button class="pill big" @click=${()=>this.ask(`Open ${L.name}?`,()=>this.call("cover","open_cover",L.entity_id))}>Open</button>`:M`<button class="pill big" @click=${()=>this.call("cover","close_cover",L.entity_id)}>Close</button>`):V(L,L.out?"bad":"",L.out?"Not answering":"Opens or closes it, like the wall button",M`<button class="pill big" ?disabled=${L.out} @click=${()=>this.ask(`Press the ${L.name} button? The door opens or closes.`,()=>this.call("switch","turn_on",L.entity_id))}>Press</button>`))}`}media(C){return C.media.length?M`<div class="eyebrow"><span class="lbl">Media</span></div>${C.media.map(V=>{let L=V.s.attributes,e=L.media_title?`${L.media_title}${L.media_artist?" \xB7 "+L.media_artist:""}`:"",t=typeof L.volume_level=="number"?`vol ${Math.round(L.volume_level*100)}`:"",i=V.state==="playing"||V.state==="paused";return M`<div class="row ${V.out?"out":""}">
        <i class="dot ${V.state==="playing"?"play":V.on?"lit":""}"></i>
        <div class="n" @click=${()=>k(this,V.entity_id)}><b>${V.name}</b>
          <span>${[V.room,e||Q(V.state),t].filter(Boolean).join(" \xB7 ")}</span></div>
        ${i?M`<button class="pill" @click=${()=>this.call("media_player","media_play_pause",V.entity_id)}>
          ${V.state==="playing"?"Pause":"Play"}</button>`:p}
        <button class="pill" @click=${()=>this.call("media_player","toggle",V.entity_id)}>Power</button>
        <button class="pill" @click=${()=>k(this,V.entity_id)}>Vol</button></div>`})}`:p}cameras(C){return C.cameras.length?M`<div class="eyebrow"><span class="lbl">Cameras</span></div>
      <div class="cams">${C.cameras.map(V=>M`<button class="cam" @click=${()=>k(this,V.entity_id)}>
        ${V.s.attributes.entity_picture?M`<img loading="lazy" alt="" src=${V.s.attributes.entity_picture}>`:p}
        <span>${V.name}</span></button>`)}</div>
      <div class="hint">Tap a camera for live view</div>`:p}},L5=new Set(["unavailable","unknown"]);function T0(r,H){let C=r.config?.time_zone;return H.start?.date?new Date(H.start.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):new Date(H.start?.dateTime??H.start).toLocaleString("en-US",{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZone:C})}function Q(r){return r&&r[0].toUpperCase()+r.slice(1).replace(/_/g," ")}function l2(r){return typeof r=="number"?`${Math.round(r)}\xB0`:"\u2013"}function R0(r){let H=r.s.attributes.current_position;return typeof H=="number"&&H>0&&H<100?`${H}% open`:Q(r.state)}var y3=new Set(["unavailable","unknown"]);function v2(r){let H=Number(r);return r===void 0||y3.has(r)||Number.isNaN(H)?"--:--":`${String(Math.floor(H/60)).padStart(2,"0")}:${String(Math.round(H%60)).padStart(2,"0")}`}var x2=class extends D{constructor(){super(...arguments);this.fetched=0}static{this.properties={hass:{attribute:!1},config:{attribute:!1},forecast:{state:!0}}}setConfig(C){if(!C)throw new Error("Invalid configuration");this.config=C}getCardSize(){return this.config?.part==="header"?2:6}getGridOptions(){return{columns:"full",min_columns:6}}get ids(){let C=this.config;return[...[...C.room??[],...C.house??[]].map(V=>V.entity),C.pc?.state,C.pc?.played,C.pc?.left,C.phone,C.weather].filter(Boolean)}shouldUpdate(C){if(!C.has("hass")||C.size>1)return!0;let V=C.get("hass");return!V||this.ids.some(L=>V.states[L]!==this.hass.states[L])}connectedCallback(){super.connectedCallback(),this.tick=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick)}async loadForecast(){let C=this.config.weather;if(!(!C||Date.now()-this.fetched<30*6e4)){this.fetched=Date.now();try{let V=await this.hass.callService("weather","get_forecasts",{type:"daily"},{entity_id:C},!1,!0);this.forecast=(V?.response?.[C]?.forecast??[]).slice(0,5)}catch{this.forecast=[]}}}st(C){return C?this.hass.states[C]:void 0}async toggle(C){let V=C.split(".")[0];if(V==="cover"){let L=this.st(C)?.state==="open";await this.hass.callService("cover",L?"close_cover":"open_cover",{},{entity_id:C})}else V==="media_player"?await this.hass.callService("media_player","toggle",{},{entity_id:C}):await this.hass.callService(V,"toggle",{},{entity_id:C})}async power(){let C=this.config.pc?.power;C&&await G(this,"Press your PC's power button?")&&await this.hass.callService("button","press",{},{entity_id:C})}label(C,V){if(!V||y3.has(V.state))return"offline";let L=C.split(".")[0];return L==="cover"?V.state==="open"?"open":"closed":L==="media_player"?V.state:V.state==="on"?"on":"off"}render(){if(!this.hass||!this.config)return M``;this.loadForecast();let C=this.config.style==="blocks",V=this.config.part??"all";return M`<div class=${C?"blocks":"survivor"}>
      ${V!=="panels"?C?this.blocksHeader():this.survivorHeader():p}
      ${V!=="header"?C?this.blocksPanels():this.survivorPanels():p}
    </div>`}numbers(){let C=this.config,V=this.st(C.weather),L=C.pc??{},e=Number(this.st(L.played)?.state),t=Number(this.st(L.left)?.state),i=Number.isFinite(e)&&Number.isFinite(t)&&e+t>0?e/(e+t):0,o=this.st(L.state)?.state==="on",a=Number(this.st(C.phone)?.state),{date:A,time:n}=Y(this.hass);return{w:V,played:e,left:t,share:i,on:o,phone:a,date:A,time:n,pc:L}}survivorHeader(){let{w:C,date:V,time:L}=this.numbers(),e=C?.attributes.temperature,t=C?`${String(C.state).replace(/-/g," ").toUpperCase()} // ${e!==void 0?Math.round(e)+"\xB0":"--"}`:"";return M`<div class="s-top"><div><h1>WELCOME BACK, ${String(this.config.name??"").toUpperCase()}</h1>
        <div class="s-sub">${V.toUpperCase()} // ${t} // SECTOR STATUS: ALL CLEAR</div></div>
      <div class="s-clock">${L.replace(/\s?[AP]M$/i,"")}<small>LOCAL TIME</small></div></div>
      <div class="hazard"></div>`}survivorPanels(){let{share:C,on:V,phone:L,played:e,left:t,pc:i}=this.numbers(),o=this.config.room??[],a=o[0];return M`<div class="s-grid">
      <div class="panel"><i class="rivet"></i><div class="t">MY ROOM <b>● ONLINE</b></div>
        <div class="tiles">${o.map(A=>{let n=this.st(A.entity),s=this.label(A.entity,n),v=["on","open","playing"].includes(s);return M`<button class="tile ${v?"on":""}" @click=${()=>this.toggle(A.entity)}>
            <div class="n">${(A.name??n?.attributes.friendly_name??A.entity).toUpperCase()}</div>
            <div class="s">${s.toUpperCase()} // TAP</div></button>`})}</div>
        ${a?M`<button class="btn" @click=${()=>this.toggle(a.entity)}>TOGGLE ${(a.name??"LIGHT").toUpperCase()}</button>`:p}
      </div>
      <div class="panel"><i class="rivet"></i><div class="t">MY RIG <b>${V?"ONLINE":"STANDBY"}</b></div>
        <div class="kv"><span>STATUS</span><b>${V?"UP":"DOWN"}</b></div>
        <div class="kv"><span>PLAYED TODAY</span><b>${v2(this.st(i.played)?.state)}</b></div>
        <div class="kv"><span>TIME LEFT</span><b class="warn">${v2(this.st(i.left)?.state)}</b></div>
        <div class="meter"><i style="width:${Math.round(C*100)}%"></i></div>
        ${i.power?M`<button class="btn" @click=${()=>this.power()}>${V?"POWER":"BOOT THE RIG"}</button>`:p}
      </div>
      <div class="panel"><i class="rivet"></i><div class="t">FIELD REPORT <b>LIVE</b></div>
        ${this.config.phone?M`<div class="phone ${L<25?"low":""}" @click=${()=>k(this,this.config.phone)}>
          PHONE ${Number.isFinite(L)?Math.round(L)+"%":"--"}</div>
          ${L<25?M`<div class="pwarn">▲ CHARGE BEFORE YOU HEAD OUT</div>`:M`<div class="pok">CHARGED // READY</div>`}`:p}
        <div class="wx">${(this.forecast??[]).map(A=>M`<div>${new Date(A.datetime).toLocaleDateString("en-US",{weekday:"short"}).toUpperCase()}<b>${Math.round(A.temperature)}°</b></div>`)}</div>
      </div>
      ${this.config.house?.length?M`<div class="panel wide"><i class="rivet"></i><div class="t">BASE LIGHTS <b>${this.config.house.filter(A=>this.st(A.entity)?.state==="on").length} ON</b></div>
        <div class="flicks">${this.config.house.map(A=>{let n=this.st(A.entity),s=this.label(A.entity,n);return M`<button class="flick ${s==="on"?"on":""}" ?disabled=${s==="offline"} aria-label=${A.name??A.entity} @click=${()=>this.toggle(A.entity)}>
            <span class="lamp"></span><span class="tog"><span class="lever"></span><span class="collar"></span><span class="ring"></span><span class="body"><i></i><i></i></span><span class="legs"><i></i><i></i></span></span>
            <span class="tag">${(A.name??n?.attributes.friendly_name??A.entity).toUpperCase()}</span><span class="st">${s.toUpperCase()}</span></button>`})}</div></div>`:p}</div>`}blocksHeader(){let{w:C,date:V,time:L}=this.numbers(),e=C?.attributes.temperature;return M`<div class="b-top"><div><h1>HI ${String(this.config.name??"").toUpperCase()}!</h1>
        <div class="b-sub">${V} · ${C?String(C.state).replace(/-/g," "):""}${e!==void 0?" \xB7 "+Math.round(e)+"\xB0":""}</div></div>
      <div class="b-clock">${L.replace(/\s?[AP]M$/i,"")}<small>${(L.match(/[AP]M$/i)??[""])[0]}</small></div></div>`}blocksPanels(){let{share:C,on:V,pc:L}=this.numbers(),e=this.config.room??[],t=10,i=Math.round((1-C)*t),o=this.st(this.config.weather);return M`<div class="b-grid">
      <div class="stone"><div class="bar">MY ROOM</div>
        <div class="slots">${e.map(a=>{let A=this.st(a.entity),n=this.label(a.entity,A),s=["on","open","playing"].includes(n);return M`<button class="slot ${s?"on":""}" @click=${()=>this.toggle(a.entity)}>
            <span class="pix ${a.entity.split(".")[0]}"></span>${a.name??A?.attributes.friendly_name??a.entity}<small>${n}</small></button>`})}</div>
      </div>
      <div class="stone"><div class="bar">MY PC</div>
        <div class="row"><span>PC</span><b>${V?"On":"Off"}</b></div>
        <div class="row"><span>Played today</span><b>${v2(this.st(L.played)?.state)}</b></div>
        <div class="row"><span>Time left</span><b>${v2(this.st(L.left)?.state)}</b></div>
        <div class="hearts">${Array.from({length:t},(a,A)=>M`<i class="heart ${A<i?"":"off"}"></i>`)}</div>
        <div class="xp"><i style="width:${Math.round(C*100)}%"></i></div><div class="xpl">${Math.round(C*100)}% OF TODAY'S PLAY USED</div>
        ${L.power?M`<button class="gbtn go" @click=${()=>this.power()}>POWER</button>`:p}
      </div>
      <div class="stone"><div class="bar">WEATHER</div>
        <div class="wx"><b>${o?.attributes.temperature!==void 0?Math.round(o.attributes.temperature)+"\xB0":"--"}</b><span>${o?String(o.state).replace(/-/g," "):""}</span></div>
        <div class="days">${(this.forecast??[]).map(a=>M`<div class="day">${new Date(a.datetime).toLocaleDateString("en-US",{weekday:"short"}).toUpperCase()}<br>${Math.round(a.temperature)}°</div>`)}</div>
      </div>
      ${this.config.house?.length?M`<div class="stone wide"><div class="bar">HOUSE LIGHTS</div>
        <div class="levers">${this.config.house.map(a=>{let A=this.st(a.entity),n=this.label(a.entity,A);return M`<button class="mlever ${n==="on"?"on":""}" ?disabled=${n==="offline"} aria-label=${a.name??a.entity} @click=${()=>this.toggle(a.entity)}>
            <span class="rlamp"></span><span class="wall"><span class="oak"><span class="top"></span><span class="side"></span><span class="face"></span></span></span>
            <span class="sign">${a.name??A?.attributes.friendly_name??a.entity}</span></button>`})}</div></div>`:p}</div>`}static{this.styles=O`
    :host { display: block; }
    button { font: inherit; cursor: pointer; }
    /* survivor */
    .survivor { font-family: 'Share Tech Mono', monospace; color: #d8d3c6; }
    .s-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .survivor h1 { font-family: Teko, sans-serif; font-weight: 600; font-size: clamp(44px, 6vw, 76px); line-height: .85; margin: 0; letter-spacing: 3px;
      color: #ece6d6; text-shadow: 0 0 18px rgba(63,224,197,.35), 2px 0 0 rgba(232,80,60,.6), -2px 0 0 rgba(63,224,197,.6); }
    .s-sub { color: #E88A3A; letter-spacing: 3px; font-size: 13px; margin-top: 8px; }
    .s-clock { font-family: Teko, sans-serif; font-size: clamp(56px, 7vw, 84px); line-height: .8; color: #ece6d6; text-align: right; }
    .s-clock small { display: block; font-family: 'Share Tech Mono', monospace; font-size: 13px; color: #3FE0C5; letter-spacing: 3px; }
    .hazard { height: 10px; background: repeating-linear-gradient(135deg, #E8A33A 0 14px, #111 14px 28px); opacity: .85; margin: 8px 0 4px; }
    .s-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; }
    .panel { position: relative; padding: 16px 18px 18px; border: 1px solid #2c3d3a; background:
      radial-gradient(ellipse at 20% 0%, rgba(232,138,58,.10), transparent 60%),
      repeating-linear-gradient(0deg, rgba(255,255,255,.015) 0 2px, transparent 2px 4px),
      linear-gradient(160deg, rgba(28,38,38,.92), rgba(14,20,21,.94)); }
    .panel::before, .panel::after { content: ""; position: absolute; width: 22px; height: 22px; border: 0 solid #E88A3A; }
    .panel::before { left: -2px; top: -2px; border-width: 3px 0 0 3px; } .panel::after { right: -2px; bottom: -2px; border-width: 0 3px 3px 0; }
    .rivet { position: absolute; right: 10px; top: 10px; width: 6px; height: 6px; border-radius: 50%; background: #55605d; }
    .t { font-size: 13px; letter-spacing: 3px; color: #7f8f8c; margin-bottom: 10px; display: flex; justify-content: space-between; padding-right: 14px; }
    .t b { color: #3FE0C5; font-weight: 400; }
    .tiles { display: flex; gap: 12px; flex-wrap: wrap; }
    .wide { grid-column: 1 / -1; }
    .tiles.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
    .tile:disabled, .slot:disabled { opacity: .45; cursor: default; }
    /* Oli: flick switches */
    .flicks { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 14px; }
    .flick { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 6px 10px; color: inherit;
      border: 1px solid #263532; background: rgba(5,9,9,.55); }
    .flick:disabled { opacity: .4; cursor: default; }
    .flick .lamp { width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #5a3a22, #1e140c); border: 2px solid #3a3a36; }
    .flick.on .lamp { background: radial-gradient(circle at 35% 35%, #ffe3b0, #E88A3A 60%, #a3521b); box-shadow: 0 0 14px 3px rgba(232,138,58,.7); }
    .tog { position: relative; width: 72px; height: 104px; }
    .tog .lever { position: absolute; left: 29px; top: 4px; width: 14px; height: 48px; transform-origin: 50% 100%; transform: rotate(-22deg);
      transition: transform .12s cubic-bezier(.5,1.8,.5,1); clip-path: polygon(8% 0, 92% 0, 78% 100%, 22% 100%); border-radius: 3px 3px 0 0;
      background: linear-gradient(90deg, #050505, #3a3a3a 35%, #0d0d0d 60%, #000); }
    .flick.on .tog .lever { transform: rotate(22deg); }
    .tog .collar { position: absolute; left: 22px; top: 44px; width: 28px; height: 16px; border-radius: 3px;
      background: repeating-linear-gradient(0deg, #111 0 2px, #2b2b2b 2px 4px); box-shadow: inset 2px 0 0 #333, inset -2px 0 0 #000; }
    .tog .ring { position: absolute; left: 13px; top: 56px; width: 46px; height: 14px; border-radius: 50%;
      background: repeating-linear-gradient(90deg, #f4f4f4 0 2px, #9a9a9a 2px 4px); box-shadow: 0 2px 0 #5c5c5c, inset 0 -3px 4px rgba(0,0,0,.35); }
    .tog .body { position: absolute; left: 6px; top: 64px; width: 60px; height: 30px; border-radius: 3px;
      background: linear-gradient(180deg, #1c1c1c, #070707); box-shadow: inset 0 2px 0 #2e2e2e, 0 3px 6px rgba(0,0,0,.7); }
    .tog .body i { position: absolute; top: 12px; width: 7px; height: 7px; border-radius: 50%; background: #000; box-shadow: inset 0 1px 0 #333; }
    .tog .body i:first-child { left: 14px; } .tog .body i:last-child { right: 14px; }
    .tog .legs i { position: absolute; top: 94px; width: 10px; height: 10px; background: linear-gradient(90deg, #8f8f8f, #e2e2e2, #8f8f8f); }
    .tog .legs i:first-child { left: 22px; } .tog .legs i:last-child { left: 40px; }
    .flick .tag { font-family: Teko, sans-serif; font-size: 20px; line-height: 1; color: #ece6d6; letter-spacing: 1px; text-align: center;
      background: #12191a; border: 1px solid #2c3d3a; padding: 3px 8px 1px; min-height: 18px; }
    .flick .st { font-size: 11px; letter-spacing: 3px; color: #7f8f8c; } .flick.on .st { color: #E88A3A; }
    /* Benji: redstone lamp over an oak button */
    .levers { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 14px; padding: 14px; }
    .mlever { display: flex; flex-direction: column; align-items: center; gap: 0; border: none; background: none; padding: 0; color: #2b2b2b;
      -webkit-tap-highlight-color: transparent; }
    .mlever:disabled { opacity: .4; cursor: default; }
    .rlamp { width: 56px; height: 56px; border: 3px solid #1f1f1f;
      background: repeating-linear-gradient(0deg, transparent 0 13px, rgba(0,0,0,.35) 13px 14px), repeating-linear-gradient(90deg, transparent 0 13px, rgba(0,0,0,.35) 13px 14px),
        radial-gradient(circle at 50% 50%, #7a3a1a 0 30%, #4a2412 31% 100%); box-shadow: inset 4px 4px 0 #6b3a20, inset -4px -4px 0 #2a140a; }
    .mlever.on .rlamp { background: repeating-linear-gradient(0deg, transparent 0 13px, rgba(120,60,0,.45) 13px 14px), repeating-linear-gradient(90deg, transparent 0 13px, rgba(120,60,0,.45) 13px 14px),
        radial-gradient(circle at 50% 50%, #fff4b0 0 30%, #ffc23a 31% 100%); box-shadow: inset 4px 4px 0 #fff0a0, inset -4px -4px 0 #c97a12, 0 0 22px 6px rgba(255,200,60,.75); }
    .wall { position: relative; width: 56px; height: 56px; border: 3px solid #1f1f1f; border-top: none;
      background: conic-gradient(from 90deg at 50% 50%, #8a8a8a 0 25%, #6e6e6e 0 50%, #7c7c7c 0 75%, #5f5f5f 0) 0 0 / 14px 14px, #7a7a7a;
      box-shadow: inset 3px 3px 0 rgba(255,255,255,.2), inset -3px -3px 0 rgba(0,0,0,.3); }
    /* the oak button: a face with a top and a side, so it stands out of the wall; pressing pushes it in */
    .oak { position: absolute; left: 8px; top: 20px; width: 34px; height: 22px; --d: 9px; transition: transform .08s; }
    .oak .face { position: absolute; inset: 0; transform: translate(0, 0);
      background: linear-gradient(180deg, #c19a5b 0 30%, #a9824a 30% 45%, #8a6534 45% 62%, #b48d52 62% 100%);
      box-shadow: inset 2px 0 0 #d2ad6c, inset 0 -2px 0 #7a5a2e; }
    .oak .top { position: absolute; left: 0; top: calc(-1 * var(--d)); width: 100%; height: var(--d); transform-origin: 0 100%; transform: skewX(-45deg);
      background: linear-gradient(90deg, #d9b97c, #c9a465); }
    .oak .side { position: absolute; left: 100%; top: 0; width: var(--d); height: 100%; transform-origin: 0 0; transform: skewY(-45deg);
      background: linear-gradient(180deg, #7d5b2c, #5e4320); }
    .oak .top, .oak .side { transition: width .08s, height .08s, top .08s; }
    .mlever:not(:disabled):active .oak { --d: 2px; transform: translate(-3px, 3px); }
    .sign { margin-top: 8px; width: 100%; font-size: 14px; font-weight: 700; text-align: center; padding: 4px 2px; color: #3b2410;
      background: #c79a5a; border: 3px solid #5a3a1c; box-shadow: inset 2px 2px 0 #e0bb7d; }
    .tile { flex: 1; min-width: 120px; text-align: left; border: 1px solid #2c3d3a; background: rgba(5,9,9,.6); padding: 12px; color: inherit; }
    .tile.on { border-color: #3FE0C5; box-shadow: 0 0 12px rgba(63,224,197,.25) inset; }
    .tile .n { font-family: Teko, sans-serif; font-size: 30px; line-height: 1; color: #ece6d6; }
    .tile .s { font-size: 11px; letter-spacing: 2px; color: #7f8f8c; } .tile.on .s { color: #3FE0C5; }
    .kv { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px dashed #263532; padding: 7px 0; }
    .kv span { font-size: 12px; letter-spacing: 2px; color: #7f8f8c; } .kv b { font-family: Teko, sans-serif; font-size: 30px; font-weight: 500; color: #ece6d6; }
    .kv b.warn { color: #E88A3A; }
    .meter { height: 8px; background: #0a0f10; border: 1px solid #2c3d3a; margin-top: 10px; }
    .meter i { display: block; height: 100%; background: linear-gradient(90deg, #3FE0C5, #E88A3A); }
    .btn { display: block; width: 100%; margin-top: 14px; font-family: Teko, sans-serif; font-size: 30px; letter-spacing: 4px; color: #E88A3A;
      border: 1px solid #E88A3A; background: repeating-linear-gradient(135deg, rgba(232,138,58,.12) 0 10px, transparent 10px 20px); padding: 6px 0; }
    .phone { font-family: Teko, sans-serif; font-size: 58px; line-height: 1; color: #ece6d6; cursor: pointer; }
    .phone.low { color: #E8503C; text-shadow: 0 0 14px rgba(232,80,60,.5); }
    .pwarn { font-size: 12px; letter-spacing: 3px; color: #E8503C; } .pok { font-size: 12px; letter-spacing: 3px; color: #3FE0C5; }
    .survivor .wx { display: flex; gap: 10px; margin-top: 12px; }
    .survivor .wx div { flex: 1; border: 1px solid #263532; text-align: center; padding: 6px 0; font-size: 12px; color: #7f8f8c; }
    .survivor .wx b { display: block; font-family: Teko, sans-serif; font-size: 24px; color: #ece6d6; }
    /* blocks */
    .blocks { font-family: 'Pixelify Sans', sans-serif; color: #2b2b2b; }
    .b-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .blocks h1 { font-family: 'Press Start 2P', monospace; font-size: clamp(22px, 3vw, 34px); margin: 0; color: #fff;
      text-shadow: 4px 4px 0 #3a3a3a, -2px -2px 0 #3a3a3a; }
    .b-sub { font-size: 20px; color: #fff; text-shadow: 2px 2px 0 #2b2b2b; margin-top: 10px; }
    .b-clock { font-family: 'Press Start 2P', monospace; font-size: clamp(26px, 3.4vw, 40px); color: #FFE45C; text-shadow: 4px 4px 0 #6b4a00; }
    .b-clock small { font-size: 16px; margin-left: 6px; }
    .b-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
    .stone { padding: 0 0 16px; border: 4px solid #1f1f1f; box-shadow: inset 4px 4px 0 #fff, inset -4px -4px 0 #555; background:
      repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 8px, transparent 8px 16px), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 8px, transparent 8px 16px), #c6c6c6; }
    .bar { background: repeating-linear-gradient(90deg, #9c6b3b 0 30px, #8a5d32 30px 32px), #9c6b3b; border-bottom: 4px solid #5a3a1c;
      font-family: 'Press Start 2P', monospace; font-size: 12px; color: #fff; text-shadow: 2px 2px 0 #3b2410; padding: 12px 14px; }
    .slots { display: flex; flex-wrap: wrap; gap: 10px; padding: 14px; }
    .slot { width: 110px; height: 104px; border: none; background: #8b8b8b; box-shadow: inset 4px 4px 0 #373737, inset -4px -4px 0 #fff;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 15px; font-weight: 600; color: #2b2b2b; }
    .slot small { font-size: 12px; font-weight: 400; } .slot.on { background: #a7d07c; }
    .pix { width: 32px; height: 32px; background: #555; box-shadow: inset -6px -6px 0 rgba(0,0,0,.25); }
    .pix.light, .pix.switch { background: #FFE45C; } .pix.light.dim { background: #6b6b4a; } .pix.media_player { background: #3a3a3a; box-shadow: inset 6px 6px 0 #7fd7ff; } .pix.cover { background: #9c6b3b; }
    .row { display: flex; justify-content: space-between; padding: 8px 16px; font-size: 20px; } .row b { font-weight: 700; }
    .hearts { display: flex; gap: 4px; padding: 6px 16px; }
    .heart { width: 22px; height: 20px; background: #E0312F; box-shadow: inset -3px -3px 0 #8f1514;
      clip-path: polygon(25% 0, 45% 0, 50% 15%, 55% 0, 75% 0, 100% 25%, 100% 50%, 50% 100%, 0 50%, 0 25%); }
    .heart.off { background: #4a4a4a; box-shadow: none; }
    .xp { margin: 10px 16px 0; height: 16px; background: #2b2b2b; border: 3px solid #1f1f1f; }
    .xp i { display: block; height: 100%; background: linear-gradient(#b6ff6a, #5fd42c); }
    .xpl { font-family: 'Press Start 2P', monospace; font-size: 10px; color: #2f6b12; padding: 6px 16px; }
    .gbtn { margin: 12px 16px 0; font-family: 'Press Start 2P', monospace; font-size: 11px; color: #fff; border: none; padding: 12px 16px;
      background: #6f6f6f; box-shadow: inset 3px 3px 0 #a9a9a9, inset -3px -3px 0 #3c3c3c, 0 0 0 3px #1f1f1f; text-shadow: 2px 2px 0 #3c3c3c; }
    .gbtn.go { background: #4c9a2a; box-shadow: inset 3px 3px 0 #79c64f, inset -3px -3px 0 #2c5e15, 0 0 0 3px #1f1f1f; }
    .blocks .wx { display: flex; align-items: baseline; gap: 14px; padding: 14px 16px; } .blocks .wx b { font-size: 34px; } .blocks .wx span { font-size: 20px; }
    .days { display: flex; gap: 8px; padding: 0 16px; }
    .day { flex: 1; background: #8b8b8b; box-shadow: inset 3px 3px 0 #373737, inset -3px -3px 0 #fff; text-align: center; padding: 8px 0; font-size: 15px; font-weight: 600; }
  `}};var k3="Hisho";function j(r){return{...r,card_mod:{style:h5}}}var _={grid_options:{columns:"full"}};function X(r,H){return{...r,type:"sections",max_columns:4,dense_section_placement:!0,sections:H.filter(C=>(Array.isArray(C)?C:C.cards).length).map(C=>Array.isArray(C)?{type:"grid",cards:C}:C)}}function c2(r,H,C,V){let L={action:"perform-action",perform_action:"button.press",target:{entity_id:r},...V?{confirmation:{text:V}}:{}};return j({type:"tile",entity:r,name:H,icon:C,tap_action:L,icon_tap_action:L})}function F0(r,H){let C=a=>Z(H,a),V=a=>{let A=C(a);return A&&r.states[A]?A:void 0},L=[{type:"heading",heading:H.name.replace(/^Hashira Kocho /,"")+"'s PC"}];for(let[a,A]of[["parental_time_left","Time left today"],["parental_played_today","Played today"],["parental_signed_in","Signed in"]]){let n=V(a);n&&L.push(j({type:"tile",entity:n,name:A}))}let e=V("parental_lock"),t=V("parental_more"),i=V("parental_stop"),o=V("parental_off");return e&&L.push(c2(e,"Lock screen","mdi:lock")),t&&L.push(c2(t,"30 more minutes","mdi:timer-plus")),i&&L.push(c2(i,"Time's up for today","mdi:timer-off",`End ${H.name.replace(/^Hashira Kocho /,"")}'s play for today?`)),o&&L.push(c2(o,"Shut down","mdi:power",`Shut down ${H.name}?`)),{type:"grid",cards:L}}function D0(r){let H=Z(r,"game_cache_used"),C=Z(r,"game_cache_share_24h");if(!H&&!C)return;let V=`{% set d = state_attr('${H??C}', 'last_download') %}{% if d %}Newest download: **{{ d.pc }}**, {{ d.gb_from_cache }} GB from the cache and {{ d.gb_from_internet }} GB from the internet ({{ d.percent_from_cache if d.percent_from_cache is not none else '\u2013' }}% from the cache).{% else %}No game has gone through the cache yet: the first PC to download a game fills it, every PC after that gets it from here.{% endif %}`;return{type:"grid",cards:[{type:"heading",heading:"Game cache"},...H?[j({type:"tile",entity:H,name:"Used"})]:[],...C?[j({type:"tile",entity:C,name:"From the cache, last 24 h"})]:[],j({type:"markdown",content:V})]}}function _0(r,H){let C=r?`states('${r}')|int(0)`:"0",V=H?`states('${H}')|int(0)`:"0";return{type:"markdown",text_only:!0,content:"{% set h = now().hour %}{% set n = "+C+" %}{% set a = "+V+` %}{% set w = ['Nothing', 'One thing', 'Two things', 'Three things', 'Four things', 'Five things', 'Six things', 'Seven things', 'Eight things', 'Nine things'] %}<p class="when">{{ now().strftime('%A %-d %B \xB7 %-I:%M %p') }}</p>

# Good {{ 'morning' if 5 <= h < 12 else 'afternoon' if 12 <= h < 18 else 'evening' if 18 <= h < 22 else 'night' }}{{ ', ' ~ user.split(' ')[0] if user else '' }}.

<p class="sum">{% if n == 0 %}Nothing needs you. Everything is handled.{% else %}{{ w[n] if n < 10 else n ~ ' things' }} need{{ 's' if n == 1 else '' }} you{{ ', one is an approval' if a == 1 else (', ' ~ a ~ ' are approvals') if a > 1 else '' }}. Everything else is handled.{% endif %}</p>`,card_mod:{style:{".":"ha-card { background: none; border: none !important; padding: 0; }","ha-markdown$":".when { margin: 0 0 6px; color: #8C857B; font-family: 'Inter Tight', system-ui, sans-serif; } h1 { margin: 0 0 6px; font-family: 'Shippori Mincho', Georgia, serif; font-weight: 600; font-size: clamp(2em, 4.4vw, 3.1em); line-height: 1.1; color: #ECE6DC; letter-spacing: 0; } .sum { margin: 0; font-family: 'Shippori Mincho', Georgia, serif; font-size: clamp(1.15em, 2vw, 1.4em); color: #8C857B; }"}}}}function E0(r){let H=(C,V)=>{let L=Z(r,C);return L?[{type:"entity",entity:L,name:V,show_name:!0,show_state:!0,show_icon:!1,state_content:"state"}]:[]};return[...H("machines_online","machines up"),...H("needs_you_count","need you"),...H("approvals_waiting","approvals"),...H("jobs_active","jobs"),...H("sync_conflicts","sync conflicts")]}var N0="**No devices from Hisho right now.** Hisho's add-ons (Proxmox, TrueNAS, UniFi...) report the servers, VMs, storage and network gear shown here. If Hisho's own dashboard lists them, reload the Hisho integration (Settings \u203A Devices & services \u203A Hisho \u203A \u22EE \u203A Reload).",w3=["Server","Vm","Storage","Device","Network"],I0={Server:"Servers",Vm:"Virtual machines",Storage:"Storage",Device:"Devices",Network:"Network"};function W0(r,H={}){let C=S(r);if(!C)return{title:"Hisho",views:[{title:"Hisho",path:"hisho",icon:"mdi:server-network",cards:[{type:"markdown",content:"The **Hisho** integration is not set up yet: Settings \u203A Devices & services \u203A Add integration \u203A Hisho."}]}]};let V=R(r,"machine"),L=R(r,"box"),e=R(r,"addon"),t=Z(C,"today"),i=Z(C,"due_dates"),o=Z(C,"my_calendar"),a=["phone","phone_alerts","clear_phone","hide_acked"].map(c=>Z(C,c)).filter(c=>!!c),A=new Map;for(let c of L){let E=w3.includes(c.model)?c.model:"Device";A.set(E,[...A.get(E)??[],c.name])}let n=V.filter(c=>Z(c,"parental_time_left")),s=D0(C),v=Z5(H.background),u=e.find(c=>/invoic/i.test(c.name)||/invoic/i.test(String(r.states[Z(c,"addon_status")??""]?.attributes.addon??""))),w=[{title:"Overview",path:"overview",icon:"mdi:view-dashboard",type:"sections",max_columns:3,header:{layout:"start",badges_position:"bottom",badges_wrap:"wrap",card:_0(Z(C,"needs_you_count"),Z(C,"approvals_waiting"))},badges:E0(C),sections:[{type:"grid",column_span:2,cards:[{type:"custom:hisho-needs-you-card",title:"Needs you",limit:5,..._},...t?[j({type:"todo-list",entity:t,title:"Today",hide_completed:!0,..._})]:[],{type:"custom:hisho-ask-card",..._}]},{type:"grid",cards:[{type:"custom:hisho-fleet-card",..._},{type:"custom:hisho-load-card",..._},...u?[{type:"custom:hisho-addon-card",addon:u.name,..._}]:[]]}]},X({title:"Machines",path:"machines",icon:"mdi:server"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-pulse-card",..._}]},...["souko_check","backup_last_good","approvals_waiting","logins_not_in_vault","trust_window"].some(c=>Z(C,c))?[{type:"grid",column_span:4,cards:[{type:"custom:hisho-setup-card",..._}]}]:[],...V.map(c=>[{type:"custom:hisho-machine-card",machine:c.name}])]),X({title:"Devices",path:"devices",icon:"mdi:devices"},A.size?w3.filter(c=>A.has(c)).map(c=>({type:"grid",column_span:Math.min(4,A.get(c).length),cards:[{type:"heading",heading:I0[c]},...A.get(c).map(E=>({type:"custom:hisho-device-card",device:E}))]})):[{type:"grid",column_span:2,cards:[j({type:"markdown",..._,content:N0})]}]),X({title:"Add-ons",path:"addons",icon:"mdi:puzzle"},[...Z(C,"addon_updates")?[{type:"grid",column_span:2,cards:[{type:"custom:hisho-store-card",..._}]}]:[],...e.map(c=>[{type:"custom:hisho-device-card",device:c.name}])]),...t||i||o?[X({title:"Today",path:"today",icon:"mdi:calendar-today"},[t?[j({type:"todo-list",entity:t,title:"Today"})]:[],o?{type:"grid",column_span:3,cards:[{type:"custom:hisho-calendar-card",..._}]}:i?{type:"grid",column_span:3,cards:[j({type:"calendar",entities:[i],initial_view:"dayGridMonth",title:"Due dates",..._})]}:[]])]:[],...n.length||s?[X({title:"Kids' PCs",path:"kids",icon:"mdi:human-child"},[...n.map(c=>F0(r,c)),...s?[s]:[]])]:[],X({title:"Projects",path:"projects",icon:"mdi:folder-multiple"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-chat-card",..._}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-projects-card",..._}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-jobs-card",title:"All jobs",limit:50,..._}]}]),X({title:"Conversations",path:"conversations",icon:"mdi:message-text-clock"},[{type:"grid",column_span:3,cards:[{type:"custom:hisho-conversations-card",..._}]}]),X({title:"Phone",path:"phone",icon:"mdi:cellphone-message"},[[j({type:"entities",title:"Hisho phone app",entities:a}),j({type:"markdown",content:"Send a message to the Hisho phone app from an automation or script with `notify.send_message` on the **Hisho Phone app** entity."})]]),X({title:"Usage",path:"usage",icon:"mdi:chart-bar"},[{type:"grid",column_span:2,cards:[{type:"custom:hisho-usage-card",..._}]}])],y=r.themes?.themes?.[k3]?k3:void 0;return{title:"Hisho",views:w.map(c=>({...c,background:v,...y?{theme:y}:{}}))}}var u2=class extends HTMLElement{static async generate(H,C){return W0(C,H)}};var z0="0.27.0";A3();var $3=[["hisho-kid-card",x2,"Hisho kid page","A boy's own page in a game look (style: survivor or blocks): greeting and clock, his room, his PC's time and power, phone and weather."],["hisho-home-card",m2,"Hisho home","The house's controls on one page: at a glance, scenes, lights, shades, climate, doors, media and cameras (tabs on a phone). For everyone, not only admins."],["hisho-control-center-card",C2,"Hisho control center","Hisho's Overview in one wide card: your day, decisions, what Hisho is doing and did, Ask Hisho. Best in a panel view."],["hisho-pulse-card",t2,"Hisho pulse","Machines online, needs you, jobs, sync conflicts, with their last 24 hours."],["hisho-load-card",i2,"Hisho load","How loaded the running machines are: memory or GPU, as thin lines."],["hisho-setup-card",o2,"Hisho setup","Check my Souko, last good backup, approvals waiting, logins not in the vault, the trust window (End now)."],["hisho-ask-card",q1,"Ask Hisho","Ask Hisho anything, right on the dashboard (the same Hisho as Assist)."],["hisho-fleet-card",Q1,"Hisho fleet","Every machine as a rack list (or `look: lights`): its light and what it does; tap for wake / park, maintenance."],["hisho-machine-card",H2,"Hisho machine","One machine in full: readings, services, its add-on buttons."],["hisho-needs-you-card",V2,"Hisho needs you","Hisho's needs-you list: acknowledge, snooze, investigate."],["hisho-device-card",L2,"Hisho device","A box an add-on knows (TrueNAS, a Proxmox host...) or an add-on."],["hisho-addon-card",Y1,"Hisho add-on card","An add-on's own overview card (Gov bids, Invoicing's Money): its rows, each linking to its page."],["hisho-jobs-card",e2,"Hisho jobs","Hisho's jobs: cancel, retry, clear."],["hisho-projects-card",r2,"Hisho projects","Active projects, what waits on you, open or archive."],["hisho-store-card",M2,"Hisho add-on store","Install, update, roll back or remove add-ons; repositories."],["hisho-calendar-card",n2,"Hisho calendar","Your calendar: every company's events and Hisho's due dates in one agenda, each in its company's colour."],["hisho-chat-card",A2,"Hisho chat","The Hisho chat (as on Hisho's Projects page): ask anything; project work goes to a thread, shown as a card you can open, answer, approve and mark done. Admins only."],["hisho-conversations-card",a2,"Hisho conversations","What people asked Hisho through Home Assistant (30 days): who, where, when; open or delete one. Admins only."],["hisho-usage-card",d2,"Hisho what gets used","Which pages and buttons get used most and least, on Hisho's dashboard, the Hisho app and these cards, and when there is enough to clean up."]];for(let[r,H]of $3)customElements.get(r)||customElements.define(r,H);customElements.get("ll-strategy-dashboard-hisho")||customElements.define("ll-strategy-dashboard-hisho",u2);var H1=window;H1.customCards=H1.customCards||[];for(let[r,,H,C]of $3)H1.customCards.some(V=>V.type===r)||H1.customCards.push({type:r,name:H,description:C,preview:!1,documentationURL:"https://github.com/YepizTechJonathan/hisho-ha-cards"});H1.customStrategies=H1.customStrategies||[];H1.customStrategies.some(r=>r.type==="hisho")||H1.customStrategies.push({type:"hisho",strategyType:"dashboard",name:"Hisho",description:"A full Hisho dashboard: fleet, needs you, machines, devices, add-ons, projects, conversations."});console.info(`%c HISHO-HA-CARDS %c ${z0} `,"background:#151515;color:#eee","background:#444;color:#fff");export{z0 as VERSION};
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
