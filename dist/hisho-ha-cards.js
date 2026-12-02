var Z1=globalThis,u1=Z1.ShadowRoot&&(Z1.ShadyCSS===void 0||Z1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,K1=Symbol(),y2=new WeakMap,i1=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==K1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(u1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=y2.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&y2.set(H,C))}return C}toString(){return this.cssText}},c1=M=>new i1(typeof M=="string"?M:M+"",void 0,K1),f=(M,...C)=>{let H=M.length===1?M[0]:C.reduce((V,L,e)=>V+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[e+1],M[0]);return new i1(H,M,K1)},w2=(M,C)=>{if(u1)M.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),L=Z1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=H.cssText,M.appendChild(V)}},q1=u1?M=>M:M=>M instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return c1(H)})(M):M;var{is:U5,defineProperty:z5,getOwnPropertyDescriptor:Q5,getOwnPropertyNames:j5,getOwnPropertySymbols:K5,getPrototypeOf:q5}=Object,S1=globalThis,B2=S1.trustedTypes,Y5=B2?B2.emptyScript:"",X5=S1.reactiveElementPolyfillSupport,o1=(M,C)=>M,Y1={toAttribute(M,C){switch(C){case Boolean:M=M?Y5:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,C){let H=M;switch(C){case Boolean:H=M!==null;break;case Number:H=M===null?null:Number(M);break;case Object:case Array:try{H=JSON.parse(M)}catch{H=null}}return H}},T2=(M,C)=>!U5(M,C),P2={attribute:!0,type:String,converter:Y1,reflect:!1,useDefault:!1,hasChanged:T2};Symbol.metadata??=Symbol("metadata"),S1.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=P2){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(C,V,H);L!==void 0&&z5(this.prototype,C,L)}}static getPropertyDescriptor(C,H,V){let{get:L,set:e}=Q5(this.prototype,C)??{get(){return this[H]},set(t){this[H]=t}};return{get:L,set(t){let i=L?.call(this);e?.call(this,t),this.requestUpdate(C,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??P2}static _$Ei(){if(this.hasOwnProperty(o1("elementProperties")))return;let C=q5(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(o1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(o1("properties"))){let H=this.properties,V=[...j5(H),...K5(H)];for(let L of V)this.createProperty(L,H[L])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,L]of H)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let L=this._$Eu(H,V);L!==void 0&&this._$Eh.set(L,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let L of V)H.unshift(q1(L))}else C!==void 0&&H.push(q1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return w2(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),L=this.constructor._$Eu(C,V);if(L!==void 0&&V.reflect===!0){let e=(V.converter?.toAttribute!==void 0?V.converter:Y1).toAttribute(H,V.type);this._$Em=C,e==null?this.removeAttribute(L):this.setAttribute(L,e),this._$Em=null}}_$AK(C,H){let V=this.constructor,L=V._$Eh.get(C);if(L!==void 0&&this._$Em!==L){let e=V.getPropertyOptions(L),t=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:Y1;this._$Em=L;let i=t.fromAttribute(H,e.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(C,H,V,L=!1,e){if(C!==void 0){let t=this.constructor;if(L===!1&&(e=this[C]),V??=t.getPropertyOptions(C),!((V.hasChanged??T2)(e,H)||V.useDefault&&V.reflect&&e===this._$Ej?.get(C)&&!this.hasAttribute(t._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:L,wrapped:e},t){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,t??H??this[C]),e!==!0||t!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),L===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,e]of this._$Ep)this[L]=e;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,e]of V){let{wrapped:t}=e,i=this[L];t!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,e,i)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[o1("elementProperties")]=new Map,U[o1("finalized")]=new Map,X5?.({ReactiveElement:U}),(S1.reactiveElementVersions??=[]).push("2.1.2");var M2=globalThis,F2=M=>M,h1=M2.trustedTypes,$2=h1?h1.createPolicy("lit-html",{createHTML:M=>M}):void 0,I2="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,W2="?"+z,J5=`<${W2}>`,Y=document,A1=()=>Y.createComment(""),d1=M=>M===null||typeof M!="object"&&typeof M!="function",e2=Array.isArray,C3=M=>e2(M)||typeof M?.[Symbol.iterator]=="function",X1=`[ 	
\f\r]`,a1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R2=/-->/g,D2=/>/g,K=RegExp(`>|${X1}(?:([^\\s"'>=/]+)(${X1}*=${X1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),E2=/'/g,_2=/"/g,G2=/^(?:script|style|textarea|title)$/i,r2=M=>(C,...H)=>({_$litType$:M,strings:C,values:H}),r=r2(1),m1=r2(2),W3=r2(3),X=Symbol.for("lit-noChange"),T=Symbol.for("lit-nothing"),N2=new WeakMap,q=Y.createTreeWalker(Y,129);function U2(M,C){if(!e2(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return $2!==void 0?$2.createHTML(C):C}var H3=(M,C)=>{let H=M.length-1,V=[],L,e=C===2?"<svg>":C===3?"<math>":"",t=a1;for(let i=0;i<H;i++){let o=M[i],d,a,A=-1,n=0;for(;n<o.length&&(t.lastIndex=n,a=t.exec(o),a!==null);)n=t.lastIndex,t===a1?a[1]==="!--"?t=R2:a[1]!==void 0?t=D2:a[2]!==void 0?(G2.test(a[2])&&(L=RegExp("</"+a[2],"g")),t=K):a[3]!==void 0&&(t=K):t===K?a[0]===">"?(t=L??a1,A=-1):a[1]===void 0?A=-2:(A=t.lastIndex-a[2].length,d=a[1],t=a[3]===void 0?K:a[3]==='"'?_2:E2):t===_2||t===E2?t=K:t===R2||t===D2?t=a1:(t=K,L=void 0);let s=t===K&&M[i+1].startsWith("/>")?" ":"";e+=t===a1?o+J5:A>=0?(V.push(d),o.slice(0,A)+I2+o.slice(A)+z+s):o+z+(A===-2?i:s)}return[U2(M,e+(M[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},n1=class M{constructor({strings:C,_$litType$:H},V){let L;this.parts=[];let e=0,t=0,i=C.length-1,o=this.parts,[d,a]=H3(C,H);if(this.el=M.createElement(d,V),q.currentNode=this.el.content,H===2||H===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(L=q.nextNode())!==null&&o.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let A of L.getAttributeNames())if(A.endsWith(I2)){let n=a[t++],s=L.getAttribute(A).split(z),c=/([.?@])?(.*)/.exec(n);o.push({type:1,index:e,name:c[2],strings:s,ctor:c[1]==="."?C2:c[1]==="?"?H2:c[1]==="@"?V2:e1}),L.removeAttribute(A)}else A.startsWith(z)&&(o.push({type:6,index:e}),L.removeAttribute(A));if(G2.test(L.tagName)){let A=L.textContent.split(z),n=A.length-1;if(n>0){L.textContent=h1?h1.emptyScript:"";for(let s=0;s<n;s++)L.append(A[s],A1()),q.nextNode(),o.push({type:2,index:++e});L.append(A[n],A1())}}}else if(L.nodeType===8)if(L.data===W2)o.push({type:2,index:e});else{let A=-1;for(;(A=L.data.indexOf(z,A+1))!==-1;)o.push({type:7,index:e}),A+=z.length-1}e++}}static createElement(C,H){let V=Y.createElement("template");return V.innerHTML=C,V}};function M1(M,C,H=M,V){if(C===X)return C;let L=V!==void 0?H._$Co?.[V]:H._$Cl,e=d1(C)?void 0:C._$litDirective$;return L?.constructor!==e&&(L?._$AO?.(!1),e===void 0?L=void 0:(L=new e(M),L._$AT(M,H,V)),V!==void 0?(H._$Co??=[])[V]=L:H._$Cl=L),L!==void 0&&(C=M1(M,L._$AS(M,C.values),L,V)),C}var J1=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,L=(C?.creationScope??Y).importNode(H,!0);q.currentNode=L;let e=q.nextNode(),t=0,i=0,o=V[0];for(;o!==void 0;){if(t===o.index){let d;o.type===2?d=new p1(e,e.nextSibling,this,C):o.type===1?d=new o.ctor(e,o.name,o.strings,this,C):o.type===6&&(d=new L2(e,this,C)),this._$AV.push(d),o=V[++i]}t!==o?.index&&(e=q.nextNode(),t++)}return q.currentNode=Y,L}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},p1=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,L){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=M1(this,C,H),d1(C)?C===T||C==null||C===""?(this._$AH!==T&&this._$AR(),this._$AH=T):C!==this._$AH&&C!==X&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):C3(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==T&&d1(this._$AH)?this._$AA.nextSibling.data=C:this.T(Y.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,L=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=n1.createElement(U2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(H);else{let e=new J1(L,this),t=e.u(this.options);e.p(H),this.T(t),this._$AH=e}}_$AC(C){let H=N2.get(C.strings);return H===void 0&&N2.set(C.strings,H=new n1(C)),H}k(C){e2(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,L=0;for(let e of C)L===H.length?H.push(V=new M(this.O(A1()),this.O(A1()),this,this.options)):V=H[L],V._$AI(e),L++;L<H.length&&(this._$AR(V&&V._$AB.nextSibling,L),H.length=L)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=F2(C).nextSibling;F2(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},e1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,L,e){this.type=1,this._$AH=T,this._$AN=void 0,this.element=C,this.name=H,this._$AM=L,this.options=e,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=T}_$AI(C,H=this,V,L){let e=this.strings,t=!1;if(e===void 0)C=M1(this,C,H,0),t=!d1(C)||C!==this._$AH&&C!==X,t&&(this._$AH=C);else{let i=C,o,d;for(C=e[0],o=0;o<e.length-1;o++)d=M1(this,i[V+o],H,o),d===X&&(d=this._$AH[o]),t||=!d1(d)||d!==this._$AH[o],d===T?C=T:C!==T&&(C+=(d??"")+e[o+1]),this._$AH[o]=d}t&&!L&&this.j(C)}j(C){C===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},C2=class extends e1{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===T?void 0:C}},H2=class extends e1{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==T)}},V2=class extends e1{constructor(C,H,V,L,e){super(C,H,V,L,e),this.type=5}_$AI(C,H=this){if((C=M1(this,C,H,0)??T)===X)return;let V=this._$AH,L=C===T&&V!==T||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,e=C!==T&&(V===T||L);L&&this.element.removeEventListener(this.name,this,V),e&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},L2=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){M1(this,C)}};var V3=M2.litHtmlPolyfillSupport;V3?.(n1,p1),(M2.litHtmlVersions??=[]).push("3.3.3");var z2=(M,C,H)=>{let V=H?.renderBefore??C,L=V._$litPart$;if(L===void 0){let e=H?.renderBefore??null;V._$litPart$=L=new p1(C.insertBefore(A1(),e),e,void 0,H??{})}return L._$AI(M),L};var t2=globalThis,R=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=z2(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}};R._$litElement$=!0,R.finalized=!0,t2.litElementHydrateSupport?.({LitElement:R});var L3=t2.litElementPolyfillSupport;L3?.({LitElement:R});(t2.litElementVersions??=[]).push("4.2.2");function Q2(M=""){return M?`linear-gradient(rgba(11, 10, 9, 0.6), rgba(11, 10, 9, 0.85)), url("${M}") center / cover no-repeat fixed, #0B0A09`:"#0B0A09"}var j2="ha-card { background: transparent; border: none; border-top: 1px solid #26231F; border-radius: 0; box-shadow: none; --primary-text-color: #ECE6DC; --secondary-text-color: #8C857B; --divider-color: #26231F; --primary-color: #DC143C; --card-background-color: transparent; --ha-card-background: transparent; }",M3=f`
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
  button.act {
    font: inherit; font-size: 0.8em; font-weight: 500; border: 1px solid var(--hisho-edge); background: var(--hisho-soft);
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
`;function O(M){switch(M){case"up":case"on":case"ok":case"running":case"active":case"done":return"ok";case"warn":case"maintenance":case"away":case"needs_setup":case"blocked":case"queued":case"routed":return"warn";case"faulted":case"unreachable":case"problem":case"down":case"error":case"failed":case"critical":return"bad";case"decision":return"decide";default:return"off"}}function J(M){let C=M===void 0?NaN:parseFloat(M);return Number.isFinite(C)?Math.max(0,Math.min(100,C)):void 0}var e3=f`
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
`,k=[M3,e3];var r3=[["machines_online","hub"],["machine_state","machine"],["box_state","box"],["addon_status","addon"]],K2=new WeakMap;function i2(M){let C=K2.get(M.entities??{});if(C&&C.devices===M.devices)return C.list;let H=t3(M);return M.entities&&K2.set(M.entities,{devices:M.devices,list:H}),H}function q2(M){return i2(M).flatMap(C=>Object.values(C.entities).flat())}function t3(M){let C=new Map;for(let V of Object.values(M.entities||{})){if(V.platform!=="hisho"||!V.device_id||!V.translation_key)continue;let L=C.get(V.device_id)??{};(L[V.translation_key]??=[]).push(V.entity_id),C.set(V.device_id,L)}let H=[];for(let[V,L]of C){let e=r3.find(([i])=>i in L)?.[1];if(!e)continue;let t=M.devices?.[V];H.push({id:V,name:t?.name_by_user||t?.name||V,kind:e,model:t?.model||"",entities:L})}return H.sort((V,L)=>V.name.localeCompare(L.name))}function B(M,C){return i2(M).filter(H=>H.kind===C)}function v(M){return B(M,"hub")[0]}function l1(M,C,H){if(!C)return;let V=C.toLowerCase();return i2(M).find(L=>(!H||L.kind===H)&&(L.id===C||L.name.toLowerCase()===V))}function l(M,C){return M?.entities[C]?.[0]}function m(M,C,H){let V=l(C,H);return V?M.states[V]:void 0}function C1(M,C,H){return(C?.entities[H]??[]).map(V=>M.states[V]).filter(V=>!!V)}function w(M){return!!M&&M.state!=="unavailable"&&M.state!=="unknown"}function D(M){let C=m(M,v(M),"actions_allowed");return new Set(C?.attributes.allowed??[])}function H1(M,C){let H=M?.attributes.friendly_name??"",V=C?C.name+" ":"";return H.startsWith(V)?H.slice(V.length):H}var x=class extends R{static{this.properties={hass:{attribute:!1},config:{attribute:!1}}}static{this.styles=k}setConfig(C){if(!C)throw new Error("Invalid configuration");this.config=C}shouldUpdate(C){if(!C.has("hass")||C.size>1)return!0;let H=C.get("hass");return!H||H.entities!==this.hass.entities||H.devices!==this.hass.devices||H.user!==this.hass.user?!0:q2(this.hass).some(V=>H.states[V]!==this.hass.states[V])}getCardSize(){return 4}getGridOptions(){return{columns:12,min_columns:6}}frame(C){return this.config.embedded?r`<div class="embedded">${C}</div>`:r`<ha-card>${C}</ha-card>`}render(){return!this.hass||!this.config?r``:this.hass.user&&!this.hass.user.is_admin?r`<ha-card><div class="empty">Hisho is for Home Assistant administrators.</div></ha-card>`:v(this.hass)?this.body():r`<ha-card><div class="empty">
        The Hisho integration is not set up: Settings › Devices &amp; services › Add integration › Hisho.
      </div></ha-card>`}heading(C){let H=this.config.title??C;return H?r`<div class="title">${H}</div>`:r``}};var o2=class extends R{static{this.properties={text:{},open:{type:Boolean,reflect:!0}}}static{this.styles=f`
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
    </div>`}};customElements.get("hisho-confirm")||customElements.define("hisho-confirm",o2);function r1(M,C){let H=M.shadowRoot??M,V=H.querySelector("hisho-confirm");return V||(V=document.createElement("hisho-confirm"),H.appendChild(V)),V.ask(C)}async function Z(M,C,H,V="",L={},e){return e&&!await r1(M,e)?!1:(await C.callService("hisho","run_action",{action:H,target:V,args:L,confirm:!!e}),!0)}async function N(M,C,H,V,L){return L&&!await r1(M,L)?!1:(await C.callService("switch",V?"turn_on":"turn_off",{},{entity_id:H}),!0)}async function g1(M,C,H,V){return V&&!await r1(M,V)?!1:(await C.callService("button","press",{},{entity_id:H}),!0)}function E(M,C){M.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}function u(M,C="i"){return r`<svg class=${C} viewBox="0 0 24 24" aria-hidden="true">${m1`<path d=${M}></path>`}</svg>`}function a2(M,C){let V=2*Math.PI*22,L=V*.75,e=C>=95?"var(--hisho-crit)":C>=85?"var(--hisho-warn)":"var(--hisho-accent-text)";return r`<div class="ring" title="${M} ${Math.round(C)}%">
    <svg viewBox="0 0 56 56">${m1`
      <circle class="track" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round"
        stroke-dasharray="${L} ${V}" transform="rotate(135 28 28)"></circle>
      <circle class="val" cx="28" cy="28" r=${22} fill="none" stroke-width="4.5" stroke-linecap="round" style="color:${e}"
        stroke=${e} stroke-dasharray="${L} ${V}" stroke-dashoffset=${L*(1-C/100)}
        transform="rotate(135 28 28)"></circle>`}
    </svg>
    <span class="rv">${Math.round(C)}<small>%</small></span><span class="rl">${M}</span>
  </div>`}function s1(M,C=new Date){let H=M.config?.time_zone,V=L=>new Intl.DateTimeFormat("en-US",{...L,timeZone:H}).format(C);return{hour:Number(V({hour:"numeric",hourCycle:"h23"}))%24,time:V({hour:"numeric",minute:"2-digit"}),date:V({weekday:"long",month:"long",day:"numeric"})}}function Y2(M,C=new Date){let{hour:H}=s1(M,C),V=H<5?"Good night":H<12?"Good morning":H<18?"Good afternoon":H<22?"Good evening":"Good night",L=M.user?.name?.split(" ")[0];return L?`${V}, ${L}.`:`${V}.`}function X2(M){let C=window.location.pathname.split("/")[1]??"";window.history.pushState(null,"",`/${C}/${M}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var C5=5*6e4,J2=new Map;function i3(M,C,H=24,V=48,L=Date.now()){let e=`${C}|${H}|${V}`,t=J2.get(e);if(t&&L-t.at<C5)return t.points;let i=L-H*36e5,o=M.callWS({type:"history/history_during_period",start_time:new Date(i).toISOString(),end_time:new Date(L).toISOString(),entity_ids:[C],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(d=>o3((d?.[C]??[]).map(a=>[a.lu*1e3,parseFloat(a.s)]).filter(([,a])=>Number.isFinite(a)),i,L,V)).catch(()=>[]);return J2.set(e,{at:L,points:o}),o}function o3(M,C,H,V){if(!M.length)return[];let L=[],e=0,t=M[0][1];for(let i=1;i<=V;i++){let o=C+(H-C)*i/V;for(;e<M.length&&M[e][0]<=o;)t=M[e++][1];L.push(t)}return L}function a3(M,C,H){let V=C??Math.min(...M),e=(H??Math.max(...M))-V||1,t=M.map((o,d)=>[d/Math.max(1,M.length-1)*100,30-(o-V)/e*24-2]),i=`M${t[0][0]},${t[0][1]}`;for(let o=0;o<t.length-1;o++){let d=t[o-1]??t[o],a=t[o],A=t[o+1],n=t[o+2]??A;i+=` C${a[0]+(A[0]-d[0])/6},${a[1]+(A[1]-d[1])/6} ${A[0]-(n[0]-a[0])/6},${A[1]-(n[1]-a[1])/6} ${A[0]},${A[1]}`}return{line:i,area:`${i} L100,30 L0,30 Z`}}var A3=0,A2=class extends R{constructor(){super();this.gradId=`hs${++A3}`;this.fetched=0;this.hours=24,this.points=[],this.tone="var(--hisho-accent-text, #8cc7a1)"}static{this.properties={hass:{attribute:!1},entity:{},hours:{type:Number},tone:{},min:{type:Number},max:{type:Number},points:{state:!0}}}static{this.styles=f`
    :host { display: block; height: 46px; pointer-events: none; }
    svg { width: 100%; height: 100%; display: block; }
  `}willUpdate(H){this.hass&&this.entity&&(H.has("entity")||Date.now()-this.fetched>C5)&&(this.fetched=Date.now(),i3(this.hass,this.entity,this.hours).then(V=>this.points=V))}render(){if(this.points.length<2)return r``;let{line:H,area:V}=a3(this.points,this.min,this.max);return r`<svg viewBox="0 0 100 30" preserveAspectRatio="none">${m1`
      <defs><linearGradient id=${this.gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.tone} stop-opacity="0.32"></stop>
        <stop offset="1" stop-color=${this.tone} stop-opacity="0"></stop></linearGradient></defs>
      <path d=${V} fill="url(#${this.gradId})"></path>
      <path d=${H} fill="none" stroke=${this.tone} stroke-width="1.6" vector-effect="non-scaling-stroke"
        stroke-linejoin="round" stroke-linecap="round"></path>`}</svg>`}};customElements.get("hisho-spark")||customElements.define("hisho-spark",A2);var H5="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var V5="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z";var L5="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var M5="M12,3A9,9 0 0,0 3,12H0L4,16L8,12H5A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19C10.5,19 9.09,18.5 7.94,17.7L6.5,19.14C8.04,20.3 9.94,21 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M14,12A2,2 0 0,0 12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12Z";var e5="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var r5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var t5="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var V1="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var i5="M23 12L20.6 9.2L20.9 5.5L17.3 4.7L15.4 1.5L12 3L8.6 1.5L6.7 4.7L3.1 5.5L3.4 9.2L1 12L3.4 14.8L3.1 18.5L6.7 19.3L8.6 22.5L12 21L15.4 22.5L17.3 19.3L20.9 18.5L20.6 14.8L23 12M18.7 16.9L16 17.5L14.6 19.9L12 18.8L9.4 19.9L8 17.5L5.3 16.9L5.5 14.1L3.7 12L5.5 9.9L5.3 7.1L8 6.5L9.4 4.1L12 5.2L14.6 4.1L16 6.5L18.7 7.1L18.5 9.9L20.3 12L18.5 14.1L18.7 16.9M16.6 7.6L18 9L10 17L6 13L7.4 11.6L10 14.2L16.6 7.6Z";var o5="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H9.18C9.6,1.84 10.7,1 12,1C13.3,1 14.4,1.84 14.82,3H19M12,3A1,1 0 0,0 11,4A1,1 0 0,0 12,5A1,1 0 0,0 13,4A1,1 0 0,0 12,3M7,7V5H5V19H19V5H17V7H7M11,9H13V13.5H11V9M11,15H13V17H11V15Z";var a5="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M7.5,13.5L9,12L11,14L15.5,9.5L17,11L11,17L7.5,13.5Z";var A5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var d5="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z";var n5="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var t1="M11.7 20H11.3L10.9 17.4C9.7 17.2 8.7 16.5 7.9 15.6L5.5 16.6L4.7 15.3L6.8 13.7C6.4 12.5 6.4 11.3 6.8 10.1L4.7 8.7L5.5 7.4L7.9 8.4C8.7 7.5 9.7 6.9 10.9 6.6L11.2 4H12.7L13.1 6.6C14.3 6.8 15.4 7.5 16.1 8.4L18.5 7.4L19.3 8.7L17.2 10.2C17.4 10.8 17.5 11.4 17.5 12H18C18.5 12 19 12.1 19.5 12.2V12L19.4 11L21.5 9.4C21.7 9.2 21.7 9 21.6 8.8L19.6 5.3C19.5 5 19.3 5 19 5L16.5 6C16 5.6 15.4 5.3 14.8 5L14.4 2.3C14.5 2.2 14.2 2 14 2H10C9.8 2 9.5 2.2 9.5 2.4L9.1 5.1C8.5 5.3 8 5.7 7.4 6L5 5C4.7 5 4.5 5 4.3 5.3L2.3 8.8C2.2 9 2.3 9.2 2.5 9.4L4.6 11L4.5 12L4.6 13L2.5 14.7C2.3 14.9 2.3 15.1 2.4 15.3L4.4 18.8C4.5 19 4.7 19 5 19L7.5 18C8 18.4 8.6 18.7 9.2 19L9.6 21.7C9.6 21.9 9.8 22.1 10.1 22.1H12.6C12.1 21.4 11.9 20.7 11.7 20M16 12.3V12C16 9.8 14.2 8 12 8S8 9.8 8 12C8 14.2 9.8 16 12 16C12.7 14.3 14.2 12.9 16 12.3M10 12C10 10.9 10.9 10 12 10S14 10.9 14 12 13.1 14 12 14 10 13.1 10 12M18 14.5V13L15.8 15.2L18 17.4V16C19.4 16 20.5 17.1 20.5 18.5C20.5 18.9 20.4 19.3 20.2 19.6L21.3 20.7C22.5 18.9 22 16.4 20.2 15.2C19.6 14.7 18.8 14.5 18 14.5M18 21C16.6 21 15.5 19.9 15.5 18.5C15.5 18.1 15.6 17.7 15.8 17.4L14.7 16.3C13.5 18.1 14 20.6 15.8 21.8C16.5 22.2 17.2 22.5 18 22.5V24L20.2 21.8L18 19.5V21Z";var p5="M22,18H17A1,1 0 0,1 16,17V7A1,1 0 0,1 17,6H22A1,1 0 0,1 23,7V17A1,1 0 0,1 22,18M22,8H17V9H22V8M22,10H17V11H22V10M9,15V17H10V18H5V17H6V15H2A1,1 0 0,1 1,14V7A1,1 0 0,1 2,6H13A1,1 0 0,1 14,7V14A1,1 0 0,1 13,15H9M12,8H3V13H12V8Z";var m5="M2 7H4.5V17H3V8.5H2M22 7V16H14V17H7V16H6V7M10 9H8V12H10M13 9H11V12H13M20 9H15V14H20V9Z";var l5="M20 17H22V15H20V17M20 7V13H22V7M4 2C2.89 2 2 2.89 2 4V20C2 21.11 2.89 22 4 22H16C17.11 22 18 21.11 18 20V8L12 2M4 4H11V9H16V20H4Z";var f1="M15 14C16.33 14 19 14.67 19 16V17H11V16C11 14.67 13.67 14 15 14M15 13C16.11 13 17 12.11 17 11S16.11 9 15 9C13.9 9 13 9.89 13 11C13 12.11 13.9 13 15 13M22 8V18C22 19.11 21.11 20 20 20H4C2.9 20 2 19.11 2 18V6C2 4.89 2.9 4 4 4H10L12 6H20C21.11 6 22 6.9 22 8M20 8H4V18H20V8Z";var s5="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var d2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var n2="M18.73,18C15.4,21.69 9.71,22 6,18.64C2.33,15.31 2.04,9.62 5.37,5.93C6.9,4.25 9,3.2 11.27,3C7.96,6.7 8.27,12.39 12,15.71C13.63,17.19 15.78,18 18,18C18.25,18 18.5,18 18.73,18Z";var v5="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var p2="M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z";var O1="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var x5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,7H13V13H11V7M11,15H13V17H11V15Z";var Z5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9";var u5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M12,6A3,3 0 0,1 15,9C15,10.31 14.17,11.42 13,11.83V14H15V16H13V18H11V11.83C9.83,11.42 9,10.31 9,9A3,3 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var c5="M21 11C21 16.5 17.2 21.7 12 23C6.8 21.7 3 16.5 3 11V5L12 1L21 5V11M12 21C15.8 20 19 15.5 19 11.2V6.3L12 3.2L5 6.3V11.2C5 15.5 8.2 20 12 21M14.8 11H10.5V8.5C10.5 7.7 11.2 7.2 12 7.2S13.5 7.7 13.5 8.5V9H14.8V8.5C14.8 7.1 13.4 6 12 6S9.2 7.1 9.2 8.5V11C8.6 11 8 11.6 8 12.2V15.7C8 16.4 8.6 17 9.2 17H14.7C15.4 17 16 16.4 16 15.8V12.3C16 11.6 15.4 11 14.8 11Z",S5="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M14.8,11V9.5C14.8,8.1 13.4,7 12,7C10.6,7 9.2,8.1 9.2,9.5V11C8.6,11 8,11.6 8,12.2V15.7C8,16.4 8.6,17 9.2,17H14.7C15.4,17 16,16.4 16,15.8V12.3C16,11.6 15.4,11 14.8,11M13.5,11H10.5V9.5C10.5,8.7 11.2,8.2 12,8.2C12.8,8.2 13.5,8.7 13.5,9.5V11Z";var h5="M12,3A3,3 0 0,0 9,6C9,9 14,13 6,13A2,2 0 0,0 4,15V17H20V15A2,2 0 0,0 18,13C10,13 15,9 15,6C15,4 13.66,3 12,3M6,19V21H18V19H6Z";var v1="M6,2V8H6V8L10,12L6,16V16H6V22H18V16H18V16L14,12L18,8V8H18V2H6M16,16.5V20H8V16.5L12,12.5L16,16.5M12,11.5L8,7.5V4H16V7.5L12,11.5Z";var x1="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z";var d3=[[/gpu/i,m5],[/workstation|desktop/i,p5],[/control|core/i,O1],[/tools|nas|storage/i,p2]];function g5(M){return d3.find(([C])=>C.test(M.model))?.[1]??p2}function f5(M){let C=l(M,"gpu_usage"),H=l(M,"memory_usage");return/gpu/i.test(M.model)&&C?[C,"GPU"]:H?[H,"Memory"]:C?[C,"GPU"]:void 0}function n3(M,C){let H=M.hass.states[C]?.state==="on";return r`<label class="switch" title="Fleet maintenance">
    <input type="checkbox" .checked=${H}
      @change=${V=>{let L=V.target;N(M,M.hass,C,L.checked,L.checked?"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.":void 0).then(e=>{e||(L.checked=H)})}} />Fleet maintenance</label>`}function m2(M){return M.replace(/^Hashira (Kocho )?/,"")}function p3(M,C){let H=m(M,C,"machine_state"),V=m(M,C,"awake");if(!(m(M,C,"online")?.state==="on"))return w(V)?V.state:String(H?.attributes.reason??H?.state??"off");let e=J(m(M,C,"memory_usage")?.state);return[w(V)?V.state:H?.attributes.role??C.model??"",e!==void 0?`${Math.round(e)}% memory`:""].filter(Boolean).join(" \xB7 ")}var b1=class extends x{static{this.properties={...x.properties,expanded:{state:!0}}}static{this.styles=[k,f`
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
    .rack .s.bad { color: var(--hisho-crit); }
    .open { padding: 2px 0 10px 24px; }
    .open .kv { max-width: 360px; margin-bottom: 4px; }
    .lights { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 2px 16px; }
    .lights .rack { grid-template-columns: 14px 1fr; }
  `]}static getStubConfig(){return{type:"custom:hisho-fleet-card"}}constructor(){super(),this.expanded=new Set}flip(C){let H=new Set(this.expanded);H.delete(C)||H.add(C),this.expanded=H}body(){let C=this.hass,H=B(C,"machine"),V=v(C),L=m(C,V,"machines_online"),e=l(V,"fleet_maintenance"),t=m(C,V,"core_reachable"),i=new Map;for(let a of H){let A=C.devices?.[a.id]?.area_id,n=A&&C.areas?.[A]?.name||"Machines";i.set(n,[...i.get(n)??[],a])}let o=a=>m(C,a,"online")?.state==="on",d=this.config.look==="lights";return this.frame(r`
      <div class="head">
        ${this.heading("Machines")}
        <div class="row">
          ${t?.state==="off"?r`<span class="chip bad">Hisho Core unreachable</span>`:""}
          ${L&&!d?r`<span class="muted num">${L.state} of ${H.length} up</span>`:""}
        </div>
      </div>
      ${d?r`<div class="lights">${[...H].sort((a,A)=>Number(o(A))-Number(o(a))).map(a=>this.row(a,!1))}</div>`:[...i].map(([a,A])=>r`${i.size>1?r`<div class="group">${a}</div>`:""}
        ${[...A].sort((n,s)=>Number(o(s))-Number(o(n))).map(n=>this.row(n,!0))}`)}
      ${e&&!d?r`<div style="margin-top:10px">${n3(this,e)}</div>`:""}
    `)}row(C,H){let V=this.hass,L=m(V,C,"machine_state"),e=l(C,"maintenance"),t=e?V.states[e]?.state==="on":!1,i=m(V,C,"online")?.state==="on",o=t?"warn":i?O(L?.state):O(L?.state)==="bad"?"bad":"off",d=this.expanded.has(C.id);return r`<div class="rack ${i?"":"asleep"}" @click=${()=>this.flip(C.id)}>
        <span class="dot ${o}"></span><span class="n">${m2(C.name)}</span>
        ${H?r`<span class="s ${o==="bad"?"bad":""}">${t?"maintenance":p3(V,C)}</span>`:""}
      </div>
      ${d?r`<div class="open">${this.details(C)}</div>`:""}`}details(C){let H=this.hass,V=m(H,C,"machine_state"),L=V?.attributes.power??[],e=D(H),t=V?.attributes.machine??C.name,i=l(C,"maintenance"),o=i?H.states[i]?.state==="on":!1,d=[["Memory","memory_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]].map(([a,A])=>[a,J(m(H,C,A)?.state)]).filter(a=>a[1]!==void 0);return r`${d.length?r`<div class="kv">${d.map(([a,A])=>r`<span>${a}</span><span>${Math.round(A)}%</span>`)}</div>`:""}
      <div class="row">
        ${L.includes("wake")&&e.has("machine.wake")?r`<button class="act primary" @click=${()=>Z(this,H,"machine.wake",t)}>Wake</button>`:""}
        ${L.includes("park")&&e.has("machine.park")?r`<button class="act" @click=${()=>Z(this,H,"machine.park",t,{},`Park ${C.name}? It powers off until something needs it.`)}>Park</button>`:""}
        ${i?r`<button class="act" @click=${()=>N(this,H,i,!o,o?void 0:`Put ${C.name} in maintenance? Its alerts are held and its VM shuts down.`)}>${o?"End maintenance":"Maintenance"}</button>`:""}
        ${V?r`<button class="act" @click=${()=>E(this,V.entity_id)}>History</button>`:""}
      </div>`}};var k1="M12.11 3.1C13.79 4.04 15.71 5.53 16.58 6.6L18.46 4.66C17.5 3.56 15.48 2.2 13.86 1.33ZM19.33 2.43C18.55 6.24 17.32 9.74 15.46 12.74V6.17H12.78V16.32C11.43 17.81 9.85 19.12 8.04 20.22C8.68 20.63 9.59 21.61 9.98 22.16C11.01 21.5 11.95 20.79 12.82 20.03C13.03 21.89 13.81 22.48 15.78 22.48C16.26 22.48 17.87 22.48 18.37 22.48C20.46 22.48 21.12 21.32 21.4 17.81C20.66 17.6 19.59 17.14 18.99 16.69C18.9 19.39 18.76 19.99 18.12 19.99C17.77 19.99 16.51 19.99 16.24 19.99C15.57 19.99 15.46 19.85 15.46 18.84V17.37C17.02 15.52 18.28 13.43 19.31 11.14C19.93 12.97 20.41 15.04 20.5 16.48L23 15.79C22.82 13.91 22.06 11.14 21.05 9.01L20.07 9.28C20.8 7.34 21.4 5.25 21.9 3.03ZM8.1 1.47C6.41 2.23 3.66 2.89 1.21 3.26C1.5 3.83 1.85 4.75 1.96 5.34C2.83 5.23 3.73 5.09 4.64 4.93V7.61H1.39V10.13H4.14C3.38 12.36 2.19 14.81 1 16.32C1.41 17.01 2.05 18.18 2.28 18.96C3.13 17.79 3.96 16.09 4.64 14.3V22.67H7.26V13.39C7.69 14.1 8.08 14.83 8.29 15.33L9.64 13.66C9.39 14.62 9.09 15.49 8.68 16.21L10.81 17.19C11.89 15.36 12.25 12.38 12.46 9.7L10.26 9.26C10.17 10.59 10.01 11.92 9.75 13.16C9.23 12.52 7.78 10.98 7.26 10.52V10.13H9.66V7.61H7.26V4.38C8.22 4.13 9.14 3.85 9.96 3.53Z",O5={kanji:k1};function b5(M,C=[]){for(let H of Array.from(M.querySelectorAll("*")))H.localName==="ha-icon"&&C.push(H),H.shadowRoot&&b5(H.shadowRoot,C);return C}async function m3(M=document){let C=b5(M).filter(H=>typeof H.icon=="string"&&H.icon.startsWith("hisho:"));for(let H of C){let V=H.icon;H._legacy=!1,H.icon=void 0,await H.updateComplete,H.icon=V}return C.length}function k5(M=window){if(M.customIcons=M.customIcons||{},M.customIcons.hisho={getIcon:async C=>({path:O5[C]??k1,viewBox:"0 0 24 24"}),getIconList:async()=>Object.keys(O5).map(C=>({name:C}))},typeof document<"u")for(let C of[0,1500,5e3])setTimeout(()=>{m3().catch(()=>{})},C)}var l3={transcribe:"Transcribing",install:"Installing",build:"Building",deploy:"Deploying",investigate:"Looking into",backup:"Backing up",sync:"Syncing",test:"Testing",update:"Updating",upgrade:"Upgrading"},s3={transcribe:"Transcribed",install:"Installed",build:"Built",deploy:"Deployed",investigate:"Looked into",backup:"Backed up",sync:"Synced",test:"Tested",update:"Updated",upgrade:"Upgraded"};function v3(M,C){return(M?B(M,"machine").find(V=>m(M,V,"machine_state")?.attributes.machine===C||V.name.toLowerCase()===C.toLowerCase()):void 0)?.name??C.replace(/(^|-)(\w)/g,(V,L,e)=>(L?" ":"")+e.toUpperCase())}function y5(M,C=!1,H){let V=String(M.kind??"job"),L=(C?s3[V]??`Finished ${V}`:l3[V])??V.replace(/^\w/,e=>e.toUpperCase());return M.worker?`${L} on ${v3(H,String(M.worker))}`:L}function l2(M,C=Date.now()){let H=M?Date.parse(M):NaN;if(!Number.isFinite(H))return"";let V=Math.round((C-H)/6e4);if(V<2)return"just now";if(V<60)return`${V} min ago`;let L=Math.round(V/60);return L<24?`${L} h ago`:`${Math.round(L/24)} d ago`}function x3(M,C=new Date){let[H,V,L]=M.slice(0,10).split("-").map(Number),e=new Date(H,V-1,L),t=new Date(C.getFullYear(),C.getMonth(),C.getDate()),i=Math.round((e.getTime()-t.getTime())/864e5);return i<0?i===-1?"Yesterday":`${-i} days late`:i===0?"Today":i===1?"Tomorrow":e.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function w5(M){let C=v(M),H=m(M,C,"jobs_active")?.attributes.jobs??[],V=m(M,C,"projects_active")?.attributes.projects??[],L=H.filter(t=>["queued","routed","running"].includes(t.status)).map(t=>({what:y5(t,!1,M),sub:t.status==="running"?`started ${l2(t.updated_at)}`.trim():"waiting its turn",path:t.status==="running"?t1:v1,tone:t.status==="running"?"accent":"off"})),e=V.filter(t=>t.status==="active"&&["claude","hisho"].includes(String(t.waiting_on??"").toLowerCase())).map(t=>({what:t.title,sub:t.next?`Next: ${t.next}`:"In progress",path:f1,tone:"brown"}));return[...L,...e]}function B5(M,C=Date.now()){let H=m(M,v(M),"done_for_you");return H&&Array.isArray(H.attributes.items)?H.attributes.items.map(L=>({what:String(L.text),when:l2(L.at,C)})):(m(M,v(M),"jobs_active")?.attributes.jobs??[]).filter(L=>L.status==="done"&&C-Date.parse(L.updated_at??"")<864e5).sort((L,e)=>Date.parse(e.updated_at)-Date.parse(L.updated_at)).map(L=>({what:y5(L,!0,M),when:l2(L.updated_at,C)}))}function P5(M){return(m(M,v(M),"projects_active")?.attributes.projects??[]).filter(H=>H.status==="active"&&(H.asks?.length||!["","claude","hisho"].includes(String(H.waiting_on??"").toLowerCase())))}var s2=class extends R{static{this.properties={hass:{attribute:!1},items:{state:!0},due:{state:!0},adding:{state:!0}}}static{this.styles=k}constructor(){super(),this.items=[],this.due=[],this.adding=!1}ids(){let C=v(this.hass);return{todo:l(C,"today"),cal:l(C,"due_dates")}}updated(C){if(!C.has("hass")||!this.hass)return;let{todo:H,cal:V}=this.ids(),L=[H,V].map(e=>e?`${this.hass.states[e]?.last_changed}|${this.hass.states[e]?.state}`:"").join(";");if(L!==this.seen&&(this.seen=L,H&&this.hass.callWS({type:"todo/item/list",entity_id:H}).then(e=>this.items=e.items??[]).catch(()=>this.items=[]),V&&this.hass.callApi)){let e=new Date,t=new Date(Date.now()+14*864e5);this.hass.callApi("GET",`calendars/${V}?start=${e.toISOString()}&end=${t.toISOString()}`).then(i=>this.due=i??[]).catch(()=>this.due=[])}}tick(C){let{todo:H}=this.ids();H&&this.hass.callService("todo","update_item",{item:C.uid,status:"completed"},{entity_id:H})}add(C){C.preventDefault();let H=C.target.querySelector("input"),{todo:V}=this.ids();V&&H.value.trim()&&this.hass.callService("todo","add_item",{item:H.value.trim()},{entity_id:V}),H.value="",this.adding=!1}render(){let C=this.items.filter(V=>V.status==="needs_action"),{todo:H}=this.ids();return r`
      <div class="head"><span class="title">Your day</span>
        ${H?r`<button class="more" @click=${()=>this.adding=!this.adding}>${u(s5,"")}Add</button>`:""}</div>
      ${this.adding?r`<form class="addrow" @submit=${this.add}><input placeholder="A new to-do for Today" autofocus />
        <button class="act primary" type="submit">Add</button></form>`:""}
      ${C.length?r`<ul class="todos">${C.map(V=>r`<li>
          <button class="tick" title="Done" @click=${()=>this.tick(V)}></button><span>${V.summary}</span></li>`)}</ul>`:r`<div class="empty">${u(V1,"")}Nothing left on today's list.</div>`}
      ${this.due.length?r`<div class="eyebrow" style="margin-top:16px">Coming due</div>
        <ul class="dues">${this.due.slice(0,4).map(V=>{let L=x3(V.start.date??V.start.dateTime??"");return r`<li><span class="bubble sm ${/late|Today/.test(L)?"warn":"brown"}">${u(r5,"")}</span>
            <span class="grow ellipsis">${V.summary}</span><span class="when">${L}</span></li>`})}</ul>`:""}`}},v2=class extends R{static{this.properties={hass:{attribute:!1},asked:{state:!0},answer:{state:!0},busy:{state:!0}}}static{this.styles=k}constructor(){super(),this.asked="",this.answer="",this.busy=!1}async ask(C){C.preventDefault();let H=C.target.querySelector("input"),V=H.value.trim(),L=l(v(this.hass),"assistant");if(!(!V||!L||this.busy)){H.value="",this.asked=V,this.answer="",this.busy=!0;try{let e=await this.hass.callWS({type:"conversation/process",text:V,agent_id:L,conversation_id:this.conversation,language:"en"});this.conversation=e?.conversation_id??this.conversation,this.answer=e?.response?.speech?.plain?.speech??"Hisho didn't answer."}catch(e){this.answer=`I couldn't reach Hisho (${e?.message??"error"}).`}finally{this.busy=!1}}}render(){return l(v(this.hass),"assistant")?r`
      <form class="ask" @submit=${this.ask}>
        <span class="bubble sm accent">${u(k1,"")}</span>
        <input placeholder="Ask Hisho anything…" aria-label="Ask Hisho" />
        <button class="send" type="submit" title="Ask" ?disabled=${this.busy}>${u(L5,"")}</button>
      </form>
      ${this.asked?r`<div class="answer"><div class="q">${this.asked}</div>
        <div class="a">${this.busy?r`<span class="thinking">${u(v5,"")}Thinking…</span>`:this.answer}</div></div>`:""}`:r``}},y1=class extends x{getCardSize(){return 1}body(){return this.frame(r`<hisho-ask .hass=${this.hass}></hisho-ask>`)}};for(let[M,C]of[["hisho-day",s2],["hisho-ask",v2]])customElements.get(M)||customElements.define(M,C);function T5(M,C){let H=m(M,C,"addon_status")?.attributes.card;return H&&Array.isArray(H.rows)&&H.rows.length?H:void 0}function F5(M){return B(M,"addon").flatMap(C=>{let H=T5(M,C);return H?[[C,H]]:[]})}function x2(M,C){if(/^https?:\/\//.test(C))return C;if(C.startsWith("#/")){let H=v(M),V=H&&M.devices?.[H.id]?.configuration_url||"";return/^https?:\/\//.test(V)?V.replace(/\/+$/,"")+"/"+C:""}return""}function Z2(M,C,H){return r`<div class="acard">
    <div class="head"><span class="title">${H.title||C.name}</span></div>
    <ul class="arows">${H.rows.map(V=>{let L=x2(M,V.url),e=L?r`<a href=${L} target="_blank" rel="noopener">${V.label}</a>`:V.label;return r`<li class="arow ${V.indent?"indent":""}">
        <span class="dot ${V.state?O(V.state):"none"}"></span>
        <div class="acol"><span class="alabel">${e}</span>${V.detail?r`<span class="muted">${V.detail}</span>`:""}</div>
        <span class="avalue">${V.value}</span></li>`})}</ul></div>`}var u2=f`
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
`,w1=class extends x{static{this.styles=[k,u2]}static getStubConfig(){return{type:"custom:hisho-addon-card",addon:"gov-bids"}}body(){let C=this.hass,H=String(this.config.addon??"").toLowerCase(),V=B(C,"addon").find(e=>{let t=m(C,e,"addon_status")?.attributes.addon;return String(t??"").toLowerCase()===H||e.name.toLowerCase()===H});if(!V)return this.frame(r`<div class="empty">No Hisho add-on named ${this.config.addon??"(addon: not set)"}.</div>`);let L=T5(C,V);return this.frame(L?Z2(C,V,L):r`<div class="empty">${V.name} has no overview card (or needs Hisho integration 1.19.0).</div>`)}};var B1=class extends x{static{this.properties={...x.properties,selected:{state:!0}}}static{this.styles=[k,u2,f`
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
  `]}static getStubConfig(){return{type:"custom:hisho-control-center-card"}}connectedCallback(){super.connectedCallback(),this.clock=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.clock)}getGridOptions(){return{columns:"full",min_columns:12}}getCardSize(){return 12}body(){let C=this.hass,H=v(C),V=B(C,"machine"),L=m(C,H,"core_reachable"),e=m(C,H,"machines_online"),t=m(C,H,"machines_faulted"),o=m(C,H,"needs_you_count")?.attributes.alerts??[],d=o.filter(y=>y.severity==="critical").length,A=m(C,H,"jobs_active")?.attributes.jobs??[],n=A.filter(y=>["queued","routed","running"].includes(y.status)).length,s=A.filter(y=>y.status==="failed").length,c=m(C,H,"sync_problem"),b=m(C,H,"sync_conflicts"),h=l(H,"fleet_maintenance"),p=h?C.states[h]?.state==="on":!1,S=L?.state==="off",P=w(e)?Number(e.state):void 0,W=w(t)?Number(t.state):0,g=w(b)?Number(b.state)||0:void 0,_=o.length,F=c?.state==="on",{time:L1,date:G}=s1(C),Q1=w5(C),b2=B5(C),j1=P5(C),W5=Number(m(C,H,"today")?.state)||0,k2=F5(C);return this.frame(r`
      <div class="hero">
        <div class="hello">
          <div class="when">${G} · ${L1}</div>
          <h1>${this.config.title??Y2(C)}</h1>
          <p class="summary">${this.summary(S,_,d,W5,Q1.length,j1.length)}</p>
        </div>
        <div class="askwrap glass"><hisho-ask .hass=${C}></hisho-ask></div>
      </div>

      ${this.system(V.length,P,W,S,F,g,n,h,p)}

      <div class="body">
        <div class="col">
          <section class="panel glass"><hisho-day .hass=${C}></hisho-day></section>
          <section class="panel glass">
            <div class="head"><span class="title">Hisho is working on</span>
              ${s?r`<span class="chip warn">${s} failed</span>`:""}</div>
            ${Q1.length?r`<ul class="list">${Q1.map(y=>r`<li class="item bubbled">
                <span class="bubble sm ${y.tone}">${u(y.path,"")}</span>
                <div class="bodycol"><span class="summary">${y.what}</span><span class="muted">${y.sub}</span></div></li>`)}</ul>`:r`<div class="empty">${u(d5,"")}Nothing running right now. Ask Hisho for something.</div>`}
            ${b2.length?r`<div class="eyebrow" style="margin-top:16px">Done for you · last 24 hours</div>
              <ul class="dones">${b2.slice(0,6).map(y=>r`<li>${u(t5,"")}<span class="grow">${y.what}</span>
                <span class="muted">${y.when}</span></li>`)}</ul>`:""}
          </section>
        </div>
        <div class="col">
          <section class="panel glass">
            <hisho-needs-you-card .hass=${C} .config=${{type:"custom:hisho-needs-you-card",embedded:!0,compact:!0,title:"Needs your decision",limit:this.config.needs_you_limit??6}}></hisho-needs-you-card>
            ${j1.length?r`<div class="eyebrow" style="margin-top:16px">Projects waiting on you</div>
              <ul class="list">${j1.slice(0,4).map(y=>r`<li class="item bubbled">
                <span class="bubble sm brown">${u(f1,"")}</span>
                <div class="bodycol"><span class="summary">${y.title}</span>
                  ${y.asks?.length?r`<span class="muted">${y.asks[0]}</span>`:y.next?r`<span class="muted">Next: ${y.next}</span>`:""}</div>
              </li>`)}</ul>`:""}
          </section>
        </div>
      </div>
      ${k2.length?r`<div class="addoncards">${k2.map(([y,G5])=>r`<section class="panel glass">${Z2(C,y,G5)}</section>`)}</div>`:""}
    `)}system(C,H,V,L,e,t,i,o,d){let a=this.hass,A=C-(H??0),n=B(a,"machine"),s=B(a,"box"),c=B(a,"addon"),b=g=>{let _=l(g,"maintenance");if(_&&a.states[_]?.state==="on")return["brown","maintenance"];if(g.kind==="machine"){let G=m(a,g,"machine_state")?.state??"unknown";return[O(G),G]}if(g.kind==="addon"){let G=m(a,g,"addon_status")?.state??"unknown";return[O(G),G]}let F=m(a,g,"box_health")?.state,L1=m(a,g,"box_state")?.state;return F&&O(F)!=="ok"&&O(F)!=="off"?[O(F),F]:[O(L1??F),L1??F??"unknown"]},h=[...n,...s,...c].filter(g=>["bad","warn"].includes(b(g)[0])).length,p=!L&&!V&&!e&&!h,S=g=>{let[_,F]=b(g);return r`<button class="pill ${_} ${this.selected===g.id?"sel":""}"
        @click=${()=>this.selected=this.selected===g.id?void 0:g.id}>
        <span class="dot ${_}"></span><span class="pn">${g.name}</span><span class="ps">${F}</span></button>`},P=[...n,...s,...c].find(g=>g.id===this.selected),W=(g,_)=>_.length?r`<div class="sysgroup"><div class="eyebrow">${g}</div><div class="pills">${_.map(S)}</div></div>`:"";return r`<section class="system glass">
      <div class="sysbar">
        <span class="bubble sm ${p?"accent":"bad"}">${u(p?Z5:x5,"")}</span>
        <span class="grow sysline">${L?r`<b class="bad">Hisho Core isn't answering</b>`:r`<b>${H??"\u2013"} of ${C}</b> machines up${A?r` <span class="muted">(${A} parked)</span>`:""}${V?r`, <b class="bad">${V} faulted</b>`:""} ·
          Sync ${e?r`<b class="bad">has a problem</b>`:"OK"}${t?` \xB7 ${t} conflict files`:""}${h?r` · <b class="warnc">${h} need${h===1?"s":""} a look</b>`:""}${i?` \xB7 ${i} job${i>1?"s":""} running`:""}`}</span>
        ${o?r`<button class="act ${d?"brown":""}" @click=${()=>N(this,a,o,!d,d?void 0:"Put the whole fleet in maintenance? Alerts, auto-park and jobs are held.")}>${u(x1,"")}${d?"End fleet maintenance":"Fleet maintenance"}</button>`:""}
        <button class="more" @click=${()=>X2("machines")}>Machines ${u(V5,"")}</button>
      </div>
      <div class="sysgrid">${W("Machines",n)}${W("Devices",s)}${W("Add-ons",c)}</div>
      ${P?r`<div class="drawer">
        <button class="close" title="Close" @click=${()=>this.selected=void 0}>${u(A5,"")}</button>
        ${P.kind==="machine"?r`<hisho-machine-card .hass=${a} .config=${{type:"custom:hisho-machine-card",machine:P.name,embedded:!0}}></hisho-machine-card>`:r`<hisho-device-card .hass=${a} .config=${{type:"custom:hisho-device-card",device:P.name,embedded:!0}}></hisho-device-card>`}
      </div>`:""}
    </section>`}summary(C,H,V,L,e,t){if(C)return"Hisho Core isn't answering Home Assistant, so what you see here may be out of date.";let i=(A,n,s=n+"s")=>`${A} ${A===1?n:s}`,o=[],d=H-V;V?o.push(d?`${i(V,"urgent thing")} and ${d} more need you`:`${i(V,"urgent thing")} needs you`):H&&o.push(`${i(H,"thing")} need${H===1?"s":""} your answer`),t&&o.push(`${i(t,"project")} waiting on you`),L&&o.push(`${i(L,"to-do")} left today`);let a=o.length?o.join(", ").replace(/^\w/,A=>A.toUpperCase())+".":"Nothing needs you right now.";return e?`${a} Hisho is working on ${i(e,"thing")} for you.`:a}};function Z3(M,C){if(!w(M))return["off","no data"];let H=M.attributes.state??"";if(H==="probe-error")return["off","no data"];if(M.attributes.kind==="scheduled"){if(M.state==="on"){let V=M.attributes.last_run?new Date(M.attributes.last_run).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:C||void 0}):"";return["ok",V?`ok \xB7 ran ${V}`:H==="waiting-for-first-run"?"waiting for its first run":"ok"]}return H.startsWith("missed")?["bad","missed"]:H==="not-scheduled"?["warn","not scheduled"]:["bad","failed"]}return M.state==="on"?["ok","running"]:["bad",H||"stopped"]}var P1=class extends x{static getStubConfig(C){return{type:"custom:hisho-machine-card",machine:(C?Object.values(C.devices??{}).find(V=>V.model&&V.via_device_id):void 0)?.name??""}}setConfig(C){if(!C?.machine)throw new Error("Say which machine: machine: <name>");super.setConfig(C)}body(){let C=this.hass,H=l1(C,this.config.machine,"machine");if(!H)return r`<ha-card><div class="empty">No Hisho machine named ${this.config.machine}.</div></ha-card>`;let V=m(C,H,"machine_state"),L=V?.attributes.machine??H.name,e=D(C),t=V?.attributes.power??[],i=V?.attributes.items??[],o=C1(C,H,"unit"),d=C1(C,H,"restart_unit"),a=C1(C,H,"service"),A=l(H,"maintenance"),n=(p,S)=>{let P=m(C,H,p);return w(P)?r`<div class="row spread kvrow"><span class="muted">${S}</span>
        <span>${P.state}${P.attributes.unit_of_measurement?" "+P.attributes.unit_of_measurement:""}</span></div>`:""},s=m(C,H,"online")?.state==="on",c=f5(H),b=O(V?.state),h=[["Mem","memory_usage"],["Disk","disk_usage"],["GPU","gpu_usage"]].map(([p,S])=>[p,J(m(C,H,S)?.state)]).filter(p=>p[1]!==void 0);return this.frame(r`<div class="mcard"><div class="mleft">
      <div class="mhead" style="margin-bottom:14px">
        <span class="bubble ${s?b==="ok"?"accent":b:"off"}">${u(g5(H),"")}</span>
        <span class="grow"><span class="name">${this.config.title??H.name}</span>
          ${V?.attributes.role?r`<span class="muted ellipsis sub">${V.attributes.role}</span>`:""}</span>
        <span class="chip ${b}">${V?.state??"unknown"}</span>
      </div>
      ${h.length?r`<div class="rings" style="margin-bottom:12px;max-width:340px">${h.map(([p,S])=>a2(p,S))}</div>`:""}
      ${n("awake","Parking")} ${n("jobs_running","Jobs running")} ${n("jobs_queued","Jobs queued")}
      ${n("containers_running","Containers")} ${n("sync_connected","Sync")}
      <div class="row" style="margin-top:8px">
        ${t.includes("wake")&&e.has("machine.wake")?r`<button class="act" @click=${()=>Z(this,C,"machine.wake",L)}>${u(d2,"")}Wake</button>`:""}
        ${t.includes("park")&&e.has("machine.park")?r`<button class="act danger" @click=${()=>Z(this,C,"machine.park",L,{},`Park ${H.name}? It powers off until something needs it.`)}>${u(n2,"")}Park</button>`:""}
        ${A?r`<button class="act ${C.states[A]?.state==="on"?"brown":""}" @click=${()=>{let p=C.states[A]?.state==="on";N(this,C,A,!p,p?void 0:`Put ${H.name} in maintenance? Its alerts are held and its VM shuts down.`)}}>${u(x1,"")}${C.states[A]?.state==="on"?"End maintenance":"Maintenance"}</button>`:""}
      </div>
      ${c?r`<div class="eyebrow" style="margin-top:18px">${c[1]} · last 24 hours</div>
        <hisho-spark .hass=${C} .entity=${c[0]} .min=${0} .max=${100} style="height:56px"></hisho-spark>`:""}
      </div><div class="mright">
      ${a.length||o.length?r`<div class="eyebrow">Services</div>`:""}
      <ul class="list">
        ${a.map(p=>{let[S,P]=Z3(p,C.config?.time_zone);return r`<li><div class="row spread"><span>${H1(p,H)}</span>
          <span class="chip ${S}" title=${p.attributes.state??""}>${P}</span></div></li>`})}
        ${o.map(p=>{let S=H1(p,H),P=d.find(g=>H1(g,H)===`Restart ${S}`),W=p.state;return r`<li><div class="row spread"><span>${S}</span><span class="row">
            ${w(p)?r`<button class="act ${p.state==="on"?"danger":""}" @click=${()=>N(this,C,p.entity_id,p.state!=="on",p.state==="on"?`Stop ${S} on ${H.name}?`:void 0)}>
              ${p.state==="on"?"Stop":"Start"}</button>`:r`<span class="muted">${W}</span>`}
            ${P?r`<button class="act" @click=${()=>g1(this,C,P.entity_id)}>Restart</button>`:""}
          </span></div></li>`})}
      </ul>
      ${i.length?r`<div class="eyebrow" style="margin-top:18px">From add-ons</div>`:""}
      <ul class="list">${i.map(p=>r`<li>
        <div class="row spread"><span>${p.name}</span><span class="chip ${O(p.state)}">${p.state}</span></div>
        ${p.facts?.length?r`<div class="detail">${p.facts.join(" \xB7 ")}</div>`:""}
        ${e.has("device.press")&&p.actions?.length?r`<div class="row">${p.actions.map(S=>r`
          <button class="act ${S.danger?"danger":""}" @click=${()=>Z(this,C,"device.press",p.addon,{entry:p.entry,item:p.id,action:S.id},S.danger?`${S.label}: ${p.name} on ${H.name}?`:void 0)}>${S.label}</button>`)}</div>`:""}
      </li>`)}</ul>
    </div></div>
      <button class="link" style="margin-top:12px;font-size:0.86em" @click=${()=>V&&E(this,V.entity_id)}>History…</button>`)}};var u3={critical:"bad",decision:"decide",warn:"warn",info:"off"},c3=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94"];function S3(M){return c3[M-1]??String(M)}var T1=class extends x{static{this.styles=[k,f`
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
  `]}static{this.properties={...x.properties,items:{state:!0},showDone:{state:!0},expanded:{state:!0},showAll:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-needs-you-card"}}constructor(){super(),this.items=[],this.showDone=!1,this.expanded=new Set,this.showAll=!1}updated(C){super.updated(C);let H=l(v(this.hass),"needs_you"),V=H?this.hass.states[H]?.last_changed+"|"+this.hass.states[H]?.state:void 0;H&&V!==this.seen&&(this.seen=V,this.hass.callWS({type:"todo/item/list",entity_id:H}).then(L=>this.items=L.items??[]).catch(()=>this.items=[]))}body(){let C=this.hass,H=v(C),V=m(C,H,"needs_you_count")?.attributes.alerts??[],L=new Map(V.map(n=>[n.id,n.severity])),e=new Map(V.map(n=>[n.id,n])),t=V.filter(n=>n.severity==="decision"&&/asks to connect/.test(n.title)),i=this.items.filter(n=>this.showDone||n.status==="needs_action"),o=this.items.filter(n=>n.status==="completed").length,d=this.config.limit??50,a=this.showAll?i:i.slice(0,d),A=D(C);return this.frame(r`
      <div class="head">${this.heading("Needs you")}
        <span class="row">${i.length?r`<span class="chip ${V.some(n=>n.severity==="critical")?"bad":"warn"} num">${i.filter(n=>n.status==="needs_action").length} open</span>`:""}
        ${o?r`<button class="act" @click=${()=>this.showDone=!this.showDone}>
          ${this.showDone?"Hide":"Show"} ${o} acknowledged</button>`:""}</span></div>
      ${t.map(n=>r`<div class="tile decide" style="margin-bottom:8px"><span class="row"><span class="chip decide">decide</span>
        <span>${n.title}</span></span><span class="muted">Approve it in Hisho's own Needs you (or the phone notification).</span></div>`)}
      ${i.length?"":r`<div class="empty">${u(V1,"")}Nothing needs you right now.</div>`}
      <ol class="brief">${a.map((n,s)=>{let c=L.get(n.uid)??(n.description?.split(":")[0]||"").toLowerCase(),b=n.status==="completed",h=!this.config.compact||this.expanded.has(n.uid),p=b?"off":u3[c]??O(c);return r`<li class="${p}">
          <span class="nth">${S3(s+1)}</span>
          <div class="bodycol">
          <div class="row spread" style="cursor:${this.config.compact?"pointer":"default"}" @click=${()=>this.flip(n.uid)}>
            <span class="grow"><span class="summary ${this.config.compact&&!h?"ellipsis":""}">${n.summary}</span></span>
            <span class="sev ${p}">${b?"acknowledged":c==="critical"?"urgent":""}</span></div>
          ${h&&n.description?r`<div class="detail">${n.description.replace(/^[A-Z]+:\s*/,"")}</div>`:""}
          ${h?this.handled(e.get(n.uid),n.description??""):""}
          ${h&&A.has("alert.ack")?r`<div class="row acts">
            ${!b&&A.has("alert.handle")?this.handleButton(n.uid,e.get(n.uid)):""}
            ${b?r`<button class="act" @click=${()=>this.alert(n.uid,"unack")}>Un-acknowledge</button>`:r`<button class="act primary" @click=${()=>this.alert(n.uid,"ack")}>Acknowledge</button>
                     <button class="act" @click=${()=>this.alert(n.uid,"snooze")}>Snooze 1 h</button>`}
            <button class="act" title="Hisho looks into it and tells you what it found. Changes nothing"
              @click=${()=>this.alert(n.uid,"investigate")}>Show me</button>
            <button class="act" @click=${()=>this.alert(n.uid,"notify")}>Send to phone</button>
          </div>`:""}
          </div>
        </li>`})}</ol>
      ${i.length>a.length||this.showAll?r`<button class="link" style="margin-top:6px;font-size:0.86em"
        @click=${()=>this.showAll=!this.showAll}>${this.showAll?"Show fewer":`Show all ${i.length}`}</button>`:""}
    `)}handleButton(C,H){if(!H?.handle||H.handled||H.handling?.thread)return"";let V=H.handling?.status==="running";return r`<button class="act primary" ?disabled=${V} @click=${()=>this.alert(C,"handle")}>${V?H.handling.busy||"Working\u2026":H.handle}</button>`}handled(C,H){if(C?.handled){let L=x2(this.hass,"#/approvals"),e=L?r`<a href=${L} target="_blank" rel="noopener">Open in Approvals →</a>`:"";return H.includes(C.handled)?e?r`<div class="detail">${e}</div>`:"":r`<div class="detail" style="color:var(--hisho-warn)">✓ ${C.handled}${e?r` · ${e}`:""}</div>`}let V=C?.handling;return!V||H.includes(V.busy||"\0")||H.includes(V.message||"\0")?"":V.status==="running"?r`<div class="detail">${V.busy||"Working\u2026"} It shows here when it's ready.</div>`:V.status==="failed"?r`<div class="detail" style="color:var(--hisho-crit)">Hisho couldn't do it: ${V.error||"no answer"}</div>`:V.message?r`<div class="detail">${V.message}</div>`:""}flip(C){if(!this.config.compact)return;let H=new Set(this.expanded);H.delete(C)||H.add(C),this.expanded=H}alert(C,H){return Z(this,this.hass,`alert.${H}`,C,H==="snooze"?{hours:1}:{})}};function S2(M,C){let H=C??{};return Object.entries(M??{}).map(([V,L])=>{let e=L.endsWith("?"),t=L.replace(/\?$/,""),i=/^list\((.*)\)$/.exec(t);return{key:V,type:i?"list":t,optional:e,choices:i?i[1].split("|").map(o=>o.trim()).filter(Boolean):[],label:H[V]??V.replace(/_/g," ")}})}var c2=M=>M.type==="password"||M.type==="secret",h3=/^[A-Z][A-Z0-9_]{2,127}$/;function h2(M,C){let H=M.key;if(M.type==="bool")return r`<input type="checkbox" name=${H} .checked=${!!C} />`;if(M.type==="list")return r`<select name=${H}>${M.choices.map(e=>r`<option value=${e} ?selected=${e===C}>${e}</option>`)}</select>`;let V=M.type==="int"||M.type==="port"?"number":M.type==="url"?"url":"text",L=c2(M)?"secret's name, e.g. CLOUDFLARE_EXAMPLE_TOKEN":M.optional?"optional":"";return r`<input type=${V} name=${H} .value=${C??""} placeholder=${L}
    pattern=${c2(M)?"[A-Z][A-Z0-9_]{2,127}":".*"} />`}function g2(M,C,H={}){let V={};for(let L of C){let e=M.elements.namedItem(L.key);if(!e)continue;let t=e instanceof HTMLInputElement&&e.type==="checkbox"?e.checked:e.value.trim();if((L.type==="int"||L.type==="port")&&t!==""&&(t=Number(t)),c2(L)&&t&&!h3.test(t))return{values:V,error:`${L.label}: give the secret's name, not its value (paste values in Hisho's dashboard).`};t!==(H[L.key]??(L.type==="bool"?!1:""))&&(V[L.key]=t)}return{values:V}}var $5=`
  form.settings { display: grid; grid-template-columns: minmax(110px, 38%) 1fr; gap: 6px 10px; align-items: center; margin: 8px 0; }
  form.settings label { color: var(--secondary-text-color); font-size: 0.9em; overflow-wrap: anywhere; }
  form.settings input, form.settings select {
    font: inherit; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--divider-color);
    background: var(--card-background-color); color: var(--primary-text-color); min-width: 0;
  }
  form.settings input[type=checkbox] { justify-self: start; }
  form.settings .full { grid-column: 1 / -1; display: flex; gap: 8px; justify-content: flex-end; }
  .error { color: var(--error-color, #db4437); font-size: 0.9em; }
`;var g3=(M,C)=>D(M).has(C),F1=class extends x{static{this.properties={...x.properties,error:{state:!0}}}static{this.styles=[k,f`${c1($5)}`]}static getStubConfig(){return{type:"custom:hisho-device-card",device:""}}setConfig(C){if(!C?.device)throw new Error("Say which device: device: <name>");super.setConfig(C)}body(){let C=l1(this.hass,this.config.device,"box")??l1(this.hass,this.config.device,"addon");return C?C.kind==="addon"?this.addon(C):this.box(C):r`<ha-card><div class="empty">No Hisho device named ${this.config.device}.</div></ha-card>`}maintenance(C,H){let V=l(C,"maintenance");if(!V)return"";let L=this.hass.states[V]?.state==="on";return r`<button class="act ${L?"":"danger"}" @click=${()=>N(this,this.hass,V,!L,L?void 0:`Put ${H} in maintenance? Its alerts are held.`)}>
      ${L?"End maintenance":"Maintenance"}</button>`}box(C){let H=this.hass,V=m(H,C,"box_state"),L=m(H,C,"box_health"),e=D(H);return this.frame(r`
      <div class="head"><div class="title">${this.config.title??C.name}</div>
        <span class="row"><span class="chip ${O(V?.state)}">${V?.state??"unknown"}</span>
          <span class="chip ${O(L?.state)}">${L?.state??"unknown"}</span></span></div>
      ${L?.attributes.summary?r`<div class="detail">${L.attributes.summary}</div>`:""}
      <ul class="list" style="margin-top:10px">${C1(H,C,"box_item").map(t=>{let i=t.attributes;return r`<li>
          <div class="row spread"><span class="name" @click=${()=>E(this,t.entity_id)}>${H1(t,C)}</span>
            <span class="chip ${O(t.state)}">${w(t)?t.state:"unavailable"}</span></div>
          ${i.facts?.length?r`<div class="detail">${i.facts.join(" \xB7 ")}</div>`:""}
          ${e.has("device.press")&&i.actions?.length?r`<div class="row">${i.actions.map(o=>r`
            <button class="act ${o.danger?"danger":""}" @click=${()=>Z(this,H,"device.press",i.addon,{entry:i.entry,item:i.item_id,action:o.id},o.danger?`${o.label}: ${H1(t,C)} on ${C.name}?`:void 0)}>${o.label}</button>`)}</div>`:""}
        </li>`})}</ul>
      <div class="row" style="margin-top:8px">${this.maintenance(C,C.name)}</div>
    `)}addon(C){let H=this.hass,V=m(H,C,"addon_status"),L=l(C,"addon_enabled"),e=V?.attributes??{},t=D(H);return this.frame(r`
      <div class="head"><div class="title">${this.config.title??C.name}</div>
        <span class="chip ${O(V?.state)}">${V?.state??"unknown"}</span></div>
      <div class="muted">${[e.kind,e.version&&"v"+e.version,e.host&&"on "+e.host].filter(Boolean).join(" \xB7 ")}</div>
      ${e.problems?.length?r`<ul class="list" style="margin-top:8px">${e.problems.map(i=>r`<li><span class="detail">${i}</span></li>`)}</ul>`:""}
      <div class="row" style="margin-top:10px">
        ${t.has("addon.run")?(e.actions??[]).map(i=>r`<button class="act ${i.danger?"danger":""}"
          @click=${()=>Z(this,H,"addon.run",e.addon,{action:i.id},i.danger?`${i.label} (${C.name})?`:void 0)}>${i.label}</button>`):""}
        ${this.maintenance(C,C.name)}
        ${L?r`<button class="act ${H.states[L]?.state==="on"?"danger":""}" @click=${()=>{let i=H.states[L]?.state==="on";N(this,H,L,!i,i?`Turn ${C.name} off? Hisho stops running it.`:void 0)}}>${H.states[L]?.state==="on"?"Turn off":"Turn on"}</button>`:""}
      </div>
      ${t.has("addon.config")?this.settings(e):""}
    `)}settings(C){let H=this.hass,V=C.settings??{},L=S2(V.schema,{}),e=S2(V.entry_schema,V.entry_form),t=V.entries??[];if(!L.length&&!e.length)return"";let i=async d=>{d.preventDefault();let{values:a,error:A}=g2(d.target,L,V.options??{});this.error=A??"",!(A||!Object.keys(a).length)&&await Z(this,H,"addon.config",C.addon,{settings:a})},o=async(d,a)=>{d.preventDefault();let A=d.target.closest("form"),n=A.elements.namedItem("__entry").value.trim(),{values:s,error:c}=g2(A,e);this.error=c??(n?"":"Give the entry a name."),!this.error&&await Z(this,H,a?"addon.test":"addon.entry",C.addon,{entry:n,settings:s})};return r`<details style="margin-top:12px"><summary class="muted">Settings</summary>
      ${this.error?r`<div class="error">${this.error}</div>`:""}
      ${L.length?r`<form class="settings" @submit=${i}>
        ${L.map(d=>r`<label>${d.label}</label>${h2(d,(V.options??{})[d.key])}`)}
        <div class="full"><button class="act" type="submit">Save</button>
          ${g3(H,"addon.apply")?r`<button class="act" type="button" @click=${()=>Z(this,H,"addon.apply",C.addon)}>Apply on its machine</button>`:""}</div>
      </form>`:""}
      ${e.length?r`<div class="muted" style="margin-top:8px">${V.entry_label??"Entries"}</div>
        <ul class="list">${t.map(d=>r`<li><div class="row spread"><span>${d}</span>
          <button class="act danger" @click=${()=>Z(this,H,"addon.entry",C.addon,{entry:d,settings:{_remove:!0}},`Remove ${d} from ${C.addon}?`)}>Remove</button></div></li>`)}</ul>
        <form class="settings" @submit=${d=>o(d,!1)}>
          <label>Name</label><input name="__entry" placeholder="a short name" />
          ${e.map(d=>r`<label>${d.label}</label>${h2(d,void 0)}`)}
          <div class="full"><button class="act" type="button" @click=${d=>o(d,!0)}>Test</button>
            <button class="act" type="submit">Add or replace</button></div>
        </form>`:""}
    </details>`}};var f3={running:t1,queued:v1,routed:v1,failed:H5,done:V1},$1=class extends x{static getStubConfig(){return{type:"custom:hisho-jobs-card"}}body(){let C=this.hass,H=m(C,v(C),"jobs_active")?.attributes.jobs??[],V=D(C),L=this.config.limit??10;return this.frame(r`
      <div class="head">${this.heading("Jobs")}
        ${V.has("jobs.reap")?r`<button class="act" @click=${()=>Z(this,C,"jobs.reap")}>Fail stuck jobs</button>`:""}</div>
      ${H.length?"":r`<div class="empty">${u(V1,"")}No jobs.</div>`}
      <ul class="list">${H.slice(0,L).map(e=>{let t=["queued","routed","running"].includes(e.status),i=O(e.status);return r`<li class="item bubbled ${i}">
          <span class="bubble sm ${i==="ok"?"accent":i}">${u(f3[e.status]??n5,"")}</span>
          <div class="bodycol">
          <div class="row spread"><span class="ellipsis">${e.kind}${e.worker?r` <span class="muted">on ${e.worker}</span>`:""}</span>
            <span class="row" style="flex-wrap:nowrap">
            ${t&&V.has("job.cancel")?r`<button class="act danger" @click=${()=>Z(this,C,"job.cancel",e.id,{},`Cancel this ${e.kind} job?`)}>Cancel</button>`:""}
            ${e.status==="failed"&&V.has("job.retry")?r`<button class="act" @click=${()=>Z(this,C,"job.retry",e.id)}>Retry</button>`:""}
            ${!t&&V.has("job.clear")?r`<button class="act" @click=${()=>Z(this,C,"job.clear",e.id)}>Clear</button>`:""}
            <span class="chip ${O(e.status)}">${e.status}</span></span></div>
          ${e.reason?r`<div class="detail">${e.reason}</div>`:""}
          </div>
        </li>`})}</ul>
      ${H.length>L?r`<div class="muted" style="margin-top:6px">${H.length-L} more on the Projects page</div>`:""}
    `)}},R1=class extends x{static getStubConfig(){return{type:"custom:hisho-projects-card"}}body(){let C=this.hass,H=m(C,v(C),"projects_active")?.attributes.projects??[],V=D(C),L=t=>!!t.asks?.length||!["","claude","hisho"].includes(String(t.waiting_on??"").toLowerCase()),e=H.filter(t=>t.status==="active").sort((t,i)=>Number(L(i))-Number(L(t)));return this.frame(r`
      <div class="head">${this.heading("Projects")}<span class="muted">${e.length} active</span></div>
      <ul class="list">${e.slice(0,this.config.limit??20).map(t=>r`<li>
        <div class="row spread"><span class="ellipsis">${t.title}${t.company?r` <span class="muted">${t.company}</span>`:""}</span>
          ${L(t)?r`<span class="chip warn">waiting on you</span>`:""}</div>
        ${t.asks?.length?r`<div class="detail">${t.asks.join(`
`)}</div>`:t.next?r`<div class="detail">Next: ${t.next}</div>`:""}
        <div class="row">
          ${V.has("project.open")?r`<button class="act" @click=${()=>Z(this,C,"project.open",t.name)}>Open</button>`:""}
          ${V.has("project.archive")?r`<button class="act danger" @click=${()=>Z(this,C,"project.archive",t.name,{},`Archive ${t.title}? Nothing is deleted; it can be restored.`)}>Archive</button>`:""}
        </div>
      </li>`)}</ul>
    `)}};var D1=class extends x{static getStubConfig(){return{type:"custom:hisho-store-card"}}body(){let C=this.hass,H=m(C,v(C),"addon_updates"),V=H?.attributes.store??[],L=H?.attributes.repositories??[],e=D(C);if(!e.has("store.install")&&!e.has("store.update"))return r`<ha-card><div class="head">${this.heading("Add-on store")}</div>
        <div class="empty">Hisho does not let this Home Assistant change its add-ons.</div></ha-card>`;let t=[...V].sort((i,o)=>+!!o.update_available-+!!i.update_available||+!!o.installed-+!!i.installed||String(i.title).localeCompare(String(o.title)));return r`<ha-card>
      <div class="head">${this.heading("Add-on store")}<span class="muted">${V.filter(i=>i.installed).length} installed</span></div>
      <ul class="list">${t.map(i=>r`<li>
        <div class="row spread"><span>${i.title}</span>
          <span class="chip ${i.update_available?"warn":i.installed?"ok":"off"}">${i.update_available?i.installed_version===i.version?`v${i.version} \xB7 update available`:`${i.installed_version} \u2192 ${i.version}`:i.installed?`v${i.installed_version}`:`v${i.version}`}</span></div>
        ${i.description?r`<div class="detail">${i.description}</div>`:""}
        <div class="row">
          ${!i.installed&&e.has("store.install")?r`<button class="act" @click=${()=>Z(this,C,"store.install",i.name)}>Install</button>`:""}
          ${i.update_available&&e.has("store.update")?r`<button class="act" @click=${()=>Z(this,C,"store.update",i.name,{host:i.host??""})}>Update</button>`:""}
          ${i.installed&&i.previous&&e.has("store.rollback")?r`<button class="act danger" @click=${()=>Z(this,C,"store.rollback",i.name,{host:i.host??""},`Roll ${i.title} back to the version before? Its settings are kept.`)}>Roll back</button>`:""}
          ${i.installed&&e.has("store.remove")?r`<button class="act danger" @click=${()=>Z(this,C,"store.remove",i.name,{host:i.host??""},`Remove ${i.title}? Its settings are kept; install it again any time.`)}>Remove</button>`:""}
        </div></li>`)}</ul>
      <div class="title" style="margin-top:14px;font-size:1em">Repositories</div>
      <ul class="list">${L.map(i=>r`<li><div class="row spread">
        <span>${i.name}${i.listed==="store"?r` <span class="muted">store</span>`:""}</span>
        <span class="row">
          ${e.has("repository.update")?r`<button class="act" @click=${()=>Z(this,C,"repository.update",i.url)}>Update</button>`:""}
          ${i.listed!=="store"&&e.has("repository.remove")?r`<button class="act danger" @click=${()=>Z(this,C,"repository.remove",i.url,{},`Remove the repository ${i.name}?`)}>Remove</button>`:""}
        </span></div></li>`)}</ul>
      ${e.has("repository.add")?r`<form class="row" style="margin-top:8px" @submit=${i=>{i.preventDefault();let o=i.target.elements.namedItem("url");o.value.trim()&&Z(this,C,"repository.add",o.value.trim()).then(()=>o.value="")}}><input name="url" placeholder="https://github.com/you/hisho-addon-name" style="flex:1;font:inherit;padding:4px 6px;
        border-radius:6px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)" />
        <button class="act" type="submit">Add repository</button></form>`:""}
    </ha-card>`}};var E1=class extends x{static{this.styles=[k,f`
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
  `]}static getStubConfig(){return{type:"custom:hisho-pulse-card"}}getGridOptions(){return{columns:"full",min_columns:6}}body(){let C=this.hass,H=v(C),V=B(C,"machine"),L=m(C,H,"machines_online"),e=m(C,H,"machines_faulted"),t=m(C,H,"needs_you_count"),i=t?.attributes.alerts??[],o=i.filter(p=>p.severity==="critical").length,d=m(C,H,"jobs_active")?.attributes.jobs??[],a=d.filter(p=>["queued","routed","running"].includes(p.status)).length,A=d.filter(p=>p.status==="failed").length,n=m(C,H,"sync_conflicts"),s=w(L)?Number(L.state):void 0,c=w(e)?Number(e.state):0,b=w(n)?Number(n.state)||0:void 0,h=(p,S,P,W,g,_,F,L1="var(--hisho-accent-text)",G)=>r`
      <div class="lt ${p}" @click=${()=>F&&E(this,F)}>
        <div class="top"><div><div class="lv">${S}${P?r`<small>${P}</small>`:""}</div>
          <div class="ll">${W}</div><div class="ls">${g}</div></div>
          <span class="bubble ${p==="ok"?"accent":p||"brown"}">${u(_,"")}</span></div>
        ${F?r`<hisho-spark .hass=${C} .entity=${F} .min=${0} .max=${G}
          .tone=${p==="bad"?"var(--hisho-crit)":L1}></hisho-spark>`:""}
      </div>`;return this.frame(r`<div class="live">
      ${h(c?"bad":s===V.length?"ok":"",s??"\u2013",`/${V.length}`,"Machines online",c?`${c} faulted`:V.length-(s??0)?`${V.length-(s??0)} parked or off`:"All up",O1,L?.entity_id,void 0,V.length)}
      ${h(o?"bad":i.length?"warn":"ok",i.length,"","Needs you",o?`${o} critical`:i.length?"Nothing critical":"All clear",e5,t?.entity_id,"var(--hisho-brown-text)")}
      ${h(A?"warn":"ok",a,"","Jobs running",A?`${A} failed`:`${d.length} recent`,t1,l(H,"jobs_active"))}
      ${h(b?"warn":"ok",b??"\u2013","","Sync conflicts",b?"Files to sort out":"None",b?l5:i5,n?.entity_id,"var(--hisho-brown-text)")}
    </div>`)}},_1=class extends x{static{this.styles=[k,f`
    .ln { padding: 7px 0 0; cursor: pointer; }
    .ln .top { display: flex; justify-content: space-between; gap: 10px; font-size: 0.95em; color: var(--hisho-text-2); }
    .ln .v { font-family: var(--hisho-mono); color: var(--hisho-text); }
    .ln .bar { position: relative; height: 1px; margin: 8px 0 6px; background: var(--hisho-line); }
    .ln .bar span { position: absolute; left: 0; top: -1px; height: 2px; background: var(--hisho-text); }
    .ln.warn .bar span { background: var(--hisho-warn); } .ln.bad .bar span { background: var(--hisho-crit); }
  `]}static getStubConfig(){return{type:"custom:hisho-load-card"}}body(){let C=this.hass,H=[];for(let L of B(C,"machine"))if(m(C,L,"online")?.state==="on")for(let[e,t]of/gpu/i.test(L.model)?[["gpu_usage","GPU"],["memory_usage","memory"]]:[["memory_usage","memory"]]){let i=m(C,L,e),o=J(i?.state);if(i&&o!==void 0){H.push([L,t,o,i.entity_id]);break}}H.sort((L,e)=>e[2]-L[2]);let V=H.slice(0,this.config.limit??4);return this.frame(r`${this.heading("Load")}
      ${V.length?V.map(([L,e,t,i])=>r`<div class="ln ${t>=95?"bad":t>=80?"warn":""}"
          @click=${()=>E(this,i)}>
        <div class="top"><span>${m2(L.name)} ${e}</span><span class="v">${Math.round(t)}%</span></div>
        <div class="bar"><span style="width:${t}%"></span></div></div>`):r`<div class="empty">No running machine reports its load.</div>`}`)}};function f2(M,C=Date.now()){let H=M?Date.parse(M):NaN;if(Number.isNaN(H))return"";let V=Math.max(0,Math.round((C-H)/6e4));return V<60?`${V} min ago`:V<2880?`${Math.round(V/60)} h ago`:`${Math.round(V/1440)} days ago`}function D5(M,C){return C?s1(M,new Date(C)).time:""}function R5(M){return M?{dashboard:"the dashboard",timer:"its timer",cli:"the command line"}[M]??M:"something Hisho didn't record"}function O3(M,C,H=Date.now()){let V=Object.entries(C.open_on??{});if(V.length){let t=V.map(([i,o])=>`by ${R5(o.by)} on ${i}`).join("; ");return`${C.always?"Until you end it":`Claude acts without asking until ${D5(M,C.until)}`}, opened ${t}`}let L=(C.recent??[])[0];if(!L||!L.started)return"Claude asks first";let e=Number(L.commands_total)||0;return`Claude asks first. Last window: ${L.machine}, ${f2(L.started,H)} by ${R5(L.by)}, ${e} tool${e===1?"":"s"} run (listed on Hisho's dashboard)`}var N1=class extends x{static{this.styles=[k,f`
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
  `]}static getStubConfig(){return{type:"custom:hisho-setup-card"}}getGridOptions(){return{columns:"full",min_columns:6}}async pressKey(C,H){C.stopPropagation();let V=l(v(this.hass),H);V&&await g1(this,this.hass,V)}body(){let C=this.hass,H=v(C),V=(a,A,n,s,c,b,h)=>r`
      <div class="lt ${a}" @click=${()=>b&&E(this,b)}>
        <div class="top"><div><div class="lv">${A}</div><div class="ll">${n}</div></div>
          <span class="bubble ${a==="ok"?"accent":a||"brown"}">${u(c,"")}</span></div>
        <div class="ls">${s}</div>${h??""}
      </div>`,L=[],e=m(C,H,"souko_check");if(e){let a=(e.attributes.checks??[]).filter(s=>s.ok===!1),A=e.state,n=l(H,"check_souko")?r`<button class="go" ?disabled=${A==="running"}
        @click=${s=>this.pressKey(s,"check_souko")}>Check now</button>`:"";L.push(V(A==="problems"?"bad":A==="passed"?"ok":"",A==="passed"?"All passed":A==="problems"?`${a.length} to look at`:A==="running"?"Checking\u2026":"Not run","Check my Souko",A==="problems"?a.map(s=>s.name).join(", "):f2(e.attributes.at),A==="problems"?o5:a5,e.entity_id,n))}let t=m(C,H,"backup_last_good");if(t){let a=w(t)?t.state:void 0,A=a?(Date.now()-Date.parse(a))/36e5:1/0;L.push(V(A>48?"bad":A>26?"warn":"ok",a?f2(a):"Never","Last good backup",t.attributes.ok===!1?`Last try failed: ${t.attributes.error??"see Hisho"}`:"Hisho's state, nightly",M5,t.entity_id))}let i=m(C,H,"approvals_waiting");if(w(i)){let a=Number(i.state)||0,A=(i.attributes.approvals??[])[0];L.push(V(a?"warn":"ok",a,"Approvals waiting",a?`${A?.title??""}${a>1?` and ${a-1} more`:""} (decide on Hisho's dashboard)`:"Nothing to decide",h5,i.entity_id))}let o=m(C,H,"logins_not_in_vault");if(w(o)){let a=Number(o.state)||0,A=(o.attributes.logins??[]).filter(n=>(n.waiting??[]).length);L.push(V(a?"warn":"ok",a,"Logins not in the vault",a?A.map(n=>n.title).join(", "):"Every login is saved",u5,o.entity_id))}let d=m(C,H,"trust_window");if(d){let a=d.state==="on",A=a&&l(H,"trust_end")?r`<button class="go" @click=${s=>this.pressKey(s,"trust_end")}>End now</button>`:"",n=a&&!d.attributes.open_on?d.attributes.always?"Until you end it":`Claude acts without asking until ${D5(C,d.attributes.until)}`:O3(C,d.attributes);L.push(V(a?"warn":"ok",a?"Open":"Closed","Trust window",n,a?c5:S5,d.entity_id,A))}return L.length?this.frame(r`<div class="live">${L}</div>`):r``}};function E5(M,C){if(!M)return"";let H={month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"};try{return new Date(M).toLocaleString("en-US",{...H,timeZone:C||void 0})}catch{return new Date(M).toLocaleString("en-US",H)}}var I1=class extends x{constructor(){super();this.timezone=null;this.keepDays=30;this.loaded=!1;this.list=[],this.open=null,this.transcript=null,this.person="",this.error="",this.loading=!1,this.sending=null}static{this.properties={...x.properties,list:{state:!0},open:{state:!0},transcript:{state:!0},person:{state:!0},error:{state:!0},loading:{state:!0},sending:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-conversations-card"}}updated(H){super.updated(H),!this.loaded&&this.hass&&v(this.hass)&&this.hass.user?.is_admin!==!1&&(this.loaded=!0,this.load())}ws(H){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...H,...V})}async load(){this.loading=!0;try{let H=await this.ws({type:"hisho/conversations/list",limit:this.config.limit??200});this.list=H.conversations??[],this.timezone=H.timezone??null,this.keepDays=H.keep_days??30,this.error=""}catch(H){this.error=H?.code==="unauthorized"?"Only Home Assistant administrators can see these.":`Couldn't load them: ${H?.message??H}`}finally{this.loading=!1}}async toggle(H){if(this.open===H){this.open=null;return}this.open=H,this.transcript=null;try{this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:H})}catch(V){this.open=null,this.error=`Couldn't open it: ${V?.message??V}`}}async forget(H){let V=H.person?`${H.person}'s`:"this";if(await r1(this,`Delete ${V} conversation "${H.title??""}"? It can't be brought back.`))try{await this.ws({type:"hisho/conversations/delete",conversation_id:H.session_id}),this.list=this.list.filter(L=>L.session_id!==H.session_id),this.open===H.session_id&&(this.open=null)}catch(L){this.error=`Couldn't delete it: ${L?.message??L}`}}mine(H){return!!H.person_id&&H.person_id===this.hass.user?.id}async send(H,V){let L=V.elements.namedItem("text"),e=L.value.trim();if(!(!e||this.sending)){this.sending=e,this.error="";try{await this.ws({type:"hisho/conversations/continue",conversation_id:H.session_id,text:e}),L.value="",this.transcript=await this.ws({type:"hisho/conversations/get",conversation_id:H.session_id}),this.load()}catch(t){this.error=`Couldn't continue it: ${t?.message??t}`}finally{this.sending=null}}}continueBox(H){if(!this.transcript)return"";if(!this.mine(H))return r`<div class="muted">Only ${H.person??"the person who had it"} can continue this conversation.</div>`;let V=(this.transcript.messages??[]).filter(e=>e.role==="assistant"),L=String(V[V.length-1]?.text??"").trim().endsWith("?");return r`<form class="go-on" @submit=${e=>{e.preventDefault(),this.send(H,e.target)}}>
      <textarea name="text" rows="2" ?disabled=${!!this.sending} aria-label="Continue"
        placeholder=${L?"Hisho asked you something: answer it here":"Continue this conversation"}
        @keydown=${e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send(H,e.target.form))}}></textarea>
      <button class="act" type="submit" ?disabled=${!!this.sending}>${this.sending?"Asking\u2026":"Continue"}</button>
    </form>`}source(H){return[H.person??"someone",H.area].filter(Boolean).join(" \xB7 ")+(H.via==="service"?" (automation)":"")}messages(){let H=this.transcript;return H?r`<div class="talk">${(H.messages??[]).map(V=>V.role==="user"?r`<div class="q"><span class="muted">${E5(V.at,this.timezone)}${V.area?` \xB7 ${V.area}`:""}</span>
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
          <span class="muted num" style="flex:none">${E5(L.updated,this.timezone)}</span></div>
        <div class="row spread"><span class="muted ellipsis">${this.source(L)} · ${(L.messages??0)/2|0} Q</span>
          <button class="act danger" @click=${()=>this.forget(L)}>Delete</button></div>
        ${this.open===L.session_id?r`${this.messages()}${this.continueBox(L)}`:""}
      </li>`)}</ul>
      <div class="muted" style="margin-top:8px">Everything people asked Hisho through Home Assistant, kept
        ${this.keepDays} days${this.timezone?r`; times in ${this.timezone.replace(/_/g," ")}`:""}.</div>
    `)}};var O2={working:"Working",waiting:"Answered","needs-ok":"Needs your OK",failed:"Stopped with an error",stopped:"Stopped",new:"Starting"},W1=class extends x{constructor(){super();this.mainId=null;this.n=0;this.started=!1;this.stickToEnd=!0;this.chat=null,this.events=[],this.threads=[],this.open=null,this.search="",this.error="",this.busy=!1}static{this.properties={...x.properties,chat:{state:!0},events:{state:!0},threads:{state:!0},open:{state:!0},search:{state:!0},error:{state:!0},busy:{state:!0}}}static getStubConfig(){return{type:"custom:hisho-chat-card"}}shouldUpdate(H){return H.size>1||!H.has("hass")||super.shouldUpdate(H)}connectedCallback(){super.connectedCallback(),this.started&&this.poll()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timer)}updated(H){super.updated(H),!this.started&&this.hass&&v(this.hass)&&this.hass.user?.is_admin!==!1&&(this.started=!0,this.load())}ws(H){let V=this.config.config_entry_id?{config_entry_id:this.config.config_entry_id}:{};return this.hass.callWS({...H,...V})}async load(){try{let[H,V]=await Promise.all([this.ws({type:"hisho/threads/list",kind:"main"}),this.ws({type:"hisho/threads/list",kind:"project"})]);this.threads=V.threads??[];let L=this.mainId===null&&!this.events.length;this.mainId=H.threads?.[0]?.id??null,this.error="",L&&!this.open&&this.show(this.mainId)}catch(H){this.error=`Couldn't reach Hisho: ${H?.message??H}`}}show(H){window.clearTimeout(this.timer),this.events=[],this.n=0,this.chat=null,this.stickToEnd=!0,H&&this.poll(H)}async poll(H=this.chat?.id??this.mainId??""){if(window.clearTimeout(this.timer),!(!H||!this.isConnected)){try{let V=await this.ws({type:"hisho/threads/get",thread_id:H,after:this.n}),{events:L,...e}=V;if((this.open?.id??this.mainId)!==H)return;let t=this.renderRoot?.querySelector(".chat-log");t&&(this.stickToEnd=t.scrollTop+t.clientHeight>=t.scrollHeight-8),this.chat=e,L?.length&&(this.events=[...this.events,...L],this.n=L[L.length-1].n,L.some(i=>i.type==="child")&&this.load())}catch(V){this.error=`Couldn't read it: ${V?.message??V}`}this.timer=window.setTimeout(()=>this.poll(H),this.chat?.status==="working"?2e3:8e3)}}updatedLog(){let H=this.renderRoot?.querySelector(".chat-log");H&&this.stickToEnd&&(H.scrollTop=H.scrollHeight)}firstUpdated(){this.updatedLog()}update(H){super.update(H),this.updatedLog()}async send(H,V=!1){let L=H.querySelector("textarea"),e=(L?.value??"").trim();if(!(!e&&!V)){this.busy=!0;try{let t=this.open?.id??this.mainId,i=await this.ws({type:"hisho/threads/send",...t?{thread_id:t}:{},text:e,approve:V});L&&(L.value=""),t?this.poll(t):(this.mainId=i.id,this.show(i.id)),this.error=""}catch(t){this.error=`Couldn't send it: ${t?.message??t}`}finally{this.busy=!1}}}async markDone(H,V){try{await this.ws({type:"hisho/threads/done",thread_id:H.id,done:V}),this.open={...H,done:V},this.load(),this.poll(H.id)}catch(L){this.error=`Couldn't change it: ${L?.message??L}`}}openThread(H){let V=this.threads.find(L=>L.id===H)??{id:H};this.open=V,this.search="",this.show(H)}back(){this.open=null,this.show(this.mainId)}plain(H){return String(H??"").replace(/\*\*|`/g,"")}state(H){let V=H.done?"\u2713 Done":O2[H.status??""]??H.status??"",L=H.needs_ok&&!H.done?H.needs_ok:H.last&&H.status!=="working"?H.last:"";return V+(L?`: ${this.plain(L)}`:"")}child(H){let V=this.events.filter(e=>e.type==="child"&&e.thread===H.thread),L=V[V.length-1];return V[0]===H?r`<div class="tcard" @click=${()=>this.openThread(H.thread)}>
        <span class="go">Open thread →</span>
        <div class="h">${H.project_title??H.project} · thread</div><div class="t">${H.title}</div>
        <div class="s ${L.done||L.status==="waiting"?"done":L.status}">${this.state(L)}</div></div>`:H.status==="working"||H.by!=="hisho-chat"||H.done?"":r`<div class="hisho"><span class="k">秘</span><div>${H.project_title??H.project}: ${this.state(H)}
      <a class="go" @click=${()=>this.openThread(H.thread)}>Open thread →</a></div></div>`}talk(){let H=[],V="",L=()=>{let e=V.replace(/^\s*NEEDS YOUR OK:.*$/m,"").trim();e&&H.push(r`<div class="hisho"><span class="k">秘</span><div class="text">${this.plain(e)}</div></div>`),V=""};for(let e of this.events)if(!(e.type==="you"&&e.hidden))if(e.type==="you")L(),H.push(r`<div class="you">${e.text}${e.queued?r`<div class="muted">sent while Hisho worked: it goes next</div>`:""}</div>`);else if(e.type==="text")V+=e.text??"";else if(e.type==="tool")L(),H.push(r`<div class="step">· ${e.name}</div>`);else if(e.type==="error")L(),H.push(r`<div class="err">${e.message}</div>`);else if(e.type==="child"){L();let t=this.child(e);t&&H.push(t)}else e.type==="done"&&L();return L(),H}side(){let H=this.search.toLowerCase(),V=o=>`${o.title} ${o.project_title??""} ${o.last??""}`.toLowerCase().includes(H),L=H?this.threads.filter(V).slice(0,12):[],e={"needs-ok":0,working:1,failed:2},t=this.threads.filter(o=>!o.done&&o.status!=="stopped").sort((o,d)=>(e[o.status??""]??3)-(e[d.status??""]??3)),i=this.threads.filter(o=>o.done).length;return r`<div class="side">
      <input class="search" type="search" .value=${this.search} placeholder=${`Search threads${i?`, ${i} done included`:""}\u2026`}
        @input=${o=>this.search=o.target.value}>
      ${H?r`<div class="sh">Found</div>${L.length?L.map(o=>r`<a class="found" @click=${()=>this.openThread(o.id)}>
        ${o.done?"\u2713 ":""}${o.title}<span class="muted">${o.project_title??o.project}</span></a>`):r`<div class="muted">No thread matches.</div>`}`:""}
      <div class="sh">Open threads · ${t.length}</div>
      ${t.length?t.map(o=>r`<a class="found" @click=${()=>this.openThread(o.id)}>
        <span class="dot ${o.status==="needs-ok"?"needs-ok":o.status==="working"?"working":""}"></span>${o.title}
        <span class="muted">${o.project_title??o.project} · ${O2[o.status??""]??o.status}</span></a>`):r`<div class="muted">None open.</div>`}</div>`}body(){let H=this.open,V=this.chat,L=V?.status==="working";return this.frame(r`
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
      <div class="muted">${H?V?.done?"\u2713 Done":O2[V?.status??""]??"":"Talk to Hisho here. Work on a project opens a thread there, and it keeps you posted."}</div>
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
    `)}};var b3=864e5,k3="#8a8f98";function y3(M,C,H){let V=/(?:^|\n)Company: (.+)/.exec(M.description??"")?.[1]?.trim()??"",L=/^\S+\s+([^:]+):\s+(.*)$/u.exec(M.summary),e=V||(L&&L[1]in C?L[1]:""),t=L&&L[1]===e?L[2]:M.summary,i=!!M.start.date,o=i?new Date(`${M.start.date}T12:00:00`):new Date(M.start.dateTime??""),d=i?M.start.date:o.toLocaleDateString("en-CA"),a=i?"all day":o.toLocaleTimeString(H,{hour:"numeric",minute:"2-digit"});return{day:d,time:a,title:t,company:e,color:C[e]??k3,due:/Hisho due date/.test(M.description??""),place:M.location??""}}var G1=class extends x{static{this.properties={...x.properties,events:{state:!0}}}static{this.styles=[k,f`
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
  `]}constructor(){super(),this.events=null}static getStubConfig(){return{type:"custom:hisho-calendar-card"}}calId(){return this.config.entity??l(v(this.hass),"my_calendar")}updated(C){super.updated?.(C);let H=this.calId();if(!this.hass||!H||!this.hass.callApi)return;let V=this.hass.states[H],L=`${H}|${V?.last_changed}|${V?.state}|${JSON.stringify(V?.attributes?.companies??{})}`;if(L===this.seen)return;this.seen=L;let e=Number(this.config.days??14),t=new Date(new Date().setHours(0,0,0,0)),i=new Date(t.getTime()+e*b3);this.hass.callApi("GET",`calendars/${H}?start=${t.toISOString()}&end=${i.toISOString()}`).then(o=>this.events=o??[]).catch(()=>this.events=[])}body(){let C=this.calId(),H=C?this.hass.states[C]:m(this.hass,v(this.hass),"my_calendar");if(!C||!H)return this.frame(r`${this.heading("My calendar")}<div class="empty">No calendar yet: Hisho's
        System/Config/Calendar.yaml lists your accounts.</div>`);let V=H.attributes.companies??{},L=H.attributes.problems??[],e=(this.events??[]).map(d=>y3(d,V,this.hass.locale?.language)),t=new Date().toLocaleDateString("en-CA"),i=d=>d<=t?"Today":new Date(`${d}T12:00:00`).toLocaleDateString(this.hass.locale?.language,{weekday:"long",month:"short",day:"numeric"}),o=[];for(let d of e){let a=d.day<t?t:d.day,A=o[o.length-1];A&&A[0]===a?A[1].push(d):o.push([a,[d]])}return this.frame(r`${this.heading("My calendar")}
      <div class="legend">${Object.entries(V).map(([d,a])=>r`<span><i class="sw" style="background:${a}"></i>${d}</span>`)}</div>
      ${L.map(d=>r`<div class="warn">⚠ Can't read ${d}</div>`)}
      ${this.events===null?r`<div class="empty">Loading…</div>`:o.length?o.map(([d,a])=>r`<div class="day">${i(d)}</div>
          ${a.map(A=>r`<div class="ev" @click=${()=>E(this,C)}>
            <span class="bar" style="background:${A.color}"></span><span class="t">${A.time}</span>
            <div class="what"><div class="n">${A.title}</div>
              <div class="s">${[A.company,A.due?"Hisho due date":"",A.place].filter(Boolean).join(" \xB7 ")}</div></div>
          </div>`)}`):r`<div class="empty">Nothing on your calendar in the next ${this.config.days??14} days.</div>`}`)}};var _5="Hisho";function I(M){return{...M,card_mod:{style:j2}}}var $={grid_options:{columns:"full"}};function Q(M,C){return{...M,type:"sections",max_columns:4,dense_section_placement:!0,sections:C.filter(H=>(Array.isArray(H)?H:H.cards).length).map(H=>Array.isArray(H)?{type:"grid",cards:H}:H)}}function U1(M,C,H,V){let L={action:"perform-action",perform_action:"button.press",target:{entity_id:M},...V?{confirmation:{text:V}}:{}};return I({type:"tile",entity:M,name:C,icon:H,tap_action:L,icon_tap_action:L})}function w3(M,C){let H=d=>l(C,d),V=d=>{let a=H(d);return a&&M.states[a]?a:void 0},L=[{type:"heading",heading:C.name.replace(/^Hashira Kocho /,"")+"'s PC"}];for(let[d,a]of[["parental_time_left","Time left today"],["parental_played_today","Played today"],["parental_signed_in","Signed in"]]){let A=V(d);A&&L.push(I({type:"tile",entity:A,name:a}))}let e=V("parental_lock"),t=V("parental_more"),i=V("parental_stop"),o=V("parental_off");return e&&L.push(U1(e,"Lock screen","mdi:lock")),t&&L.push(U1(t,"30 more minutes","mdi:timer-plus")),i&&L.push(U1(i,"Time's up for today","mdi:timer-off",`End ${C.name.replace(/^Hashira Kocho /,"")}'s play for today?`)),o&&L.push(U1(o,"Shut down","mdi:power",`Shut down ${C.name}?`)),{type:"grid",cards:L}}function B3(M){let C=l(M,"game_cache_used"),H=l(M,"game_cache_share_24h");if(!C&&!H)return;let V=`{% set d = state_attr('${C??H}', 'last_download') %}{% if d %}Newest download: **{{ d.pc }}**, {{ d.gb_from_cache }} GB from the cache and {{ d.gb_from_internet }} GB from the internet ({{ d.percent_from_cache if d.percent_from_cache is not none else '\u2013' }}% from the cache).{% else %}No game has gone through the cache yet: the first PC to download a game fills it, every PC after that gets it from here.{% endif %}`;return{type:"grid",cards:[{type:"heading",heading:"Game cache"},...C?[I({type:"tile",entity:C,name:"Used"})]:[],...H?[I({type:"tile",entity:H,name:"From the cache, last 24 h"})]:[],I({type:"markdown",content:V})]}}function P3(M,C){let H=M?`states('${M}')|int(0)`:"0",V=C?`states('${C}')|int(0)`:"0";return{type:"markdown",text_only:!0,content:"{% set h = now().hour %}{% set n = "+H+" %}{% set a = "+V+` %}{% set w = ['Nothing', 'One thing', 'Two things', 'Three things', 'Four things', 'Five things', 'Six things', 'Seven things', 'Eight things', 'Nine things'] %}<p class="when">{{ now().strftime('%A %-d %B \xB7 %-I:%M %p') }}</p>

# Good {{ 'morning' if 5 <= h < 12 else 'afternoon' if 12 <= h < 18 else 'evening' if 18 <= h < 22 else 'night' }}{{ ', ' ~ user.split(' ')[0] if user else '' }}.

<p class="sum">{% if n == 0 %}Nothing needs you. Everything is handled.{% else %}{{ w[n] if n < 10 else n ~ ' things' }} need{{ 's' if n == 1 else '' }} you{{ ', one is an approval' if a == 1 else (', ' ~ a ~ ' are approvals') if a > 1 else '' }}. Everything else is handled.{% endif %}</p>`,card_mod:{style:{".":"ha-card { background: none; border: none !important; padding: 0; }","ha-markdown$":".when { margin: 0 0 6px; color: #8C857B; font-family: 'Inter Tight', system-ui, sans-serif; } h1 { margin: 0 0 6px; font-family: 'Shippori Mincho', Georgia, serif; font-weight: 600; font-size: clamp(2em, 4.4vw, 3.1em); line-height: 1.1; color: #ECE6DC; letter-spacing: 0; } .sum { margin: 0; font-family: 'Shippori Mincho', Georgia, serif; font-size: clamp(1.15em, 2vw, 1.4em); color: #8C857B; }"}}}}function T3(M){let C=(H,V)=>{let L=l(M,H);return L?[{type:"entity",entity:L,name:V,show_name:!0,show_state:!0,show_icon:!1,state_content:"state"}]:[]};return[...C("machines_online","machines up"),...C("needs_you_count","need you"),...C("approvals_waiting","approvals"),...C("jobs_active","jobs"),...C("sync_conflicts","sync conflicts")]}var F3="**No devices from Hisho right now.** Hisho's add-ons (Proxmox, TrueNAS, UniFi...) report the servers, VMs, storage and network gear shown here. If Hisho's own dashboard lists them, reload the Hisho integration (Settings \u203A Devices & services \u203A Hisho \u203A \u22EE \u203A Reload).",N5=["Server","Vm","Storage","Device","Network"],$3={Server:"Servers",Vm:"Virtual machines",Storage:"Storage",Device:"Devices",Network:"Network"};function R3(M,C={}){let H=v(M);if(!H)return{title:"Hisho",views:[{title:"Hisho",path:"hisho",icon:"mdi:server-network",cards:[{type:"markdown",content:"The **Hisho** integration is not set up yet: Settings \u203A Devices & services \u203A Add integration \u203A Hisho."}]}]};let V=B(M,"machine"),L=B(M,"box"),e=B(M,"addon"),t=l(H,"today"),i=l(H,"due_dates"),o=l(H,"my_calendar"),d=["phone","phone_alerts","clear_phone","hide_acked"].map(p=>l(H,p)).filter(p=>!!p),a=new Map;for(let p of L){let S=N5.includes(p.model)?p.model:"Device";a.set(S,[...a.get(S)??[],p.name])}let A=V.filter(p=>l(p,"parental_time_left")),n=B3(H),s=Q2(C.background),c=e.find(p=>/invoic/i.test(p.name)||/invoic/i.test(String(M.states[l(p,"addon_status")??""]?.attributes.addon??""))),b=[{title:"Overview",path:"overview",icon:"mdi:view-dashboard",type:"sections",max_columns:3,header:{layout:"start",badges_position:"bottom",badges_wrap:"wrap",card:P3(l(H,"needs_you_count"),l(H,"approvals_waiting"))},badges:T3(H),sections:[{type:"grid",column_span:2,cards:[{type:"custom:hisho-needs-you-card",title:"Needs you",limit:5,...$},...t?[I({type:"todo-list",entity:t,title:"Today",hide_completed:!0,...$})]:[],{type:"custom:hisho-ask-card",...$}]},{type:"grid",cards:[{type:"custom:hisho-fleet-card",...$},{type:"custom:hisho-load-card",...$},...c?[{type:"custom:hisho-addon-card",addon:c.name,...$}]:[]]}]},Q({title:"Machines",path:"machines",icon:"mdi:server"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-pulse-card",...$}]},...["souko_check","backup_last_good","approvals_waiting","logins_not_in_vault","trust_window"].some(p=>l(H,p))?[{type:"grid",column_span:4,cards:[{type:"custom:hisho-setup-card",...$}]}]:[],...V.map(p=>[{type:"custom:hisho-machine-card",machine:p.name}])]),Q({title:"Devices",path:"devices",icon:"mdi:devices"},a.size?N5.filter(p=>a.has(p)).map(p=>({type:"grid",column_span:Math.min(4,a.get(p).length),cards:[{type:"heading",heading:$3[p]},...a.get(p).map(S=>({type:"custom:hisho-device-card",device:S}))]})):[{type:"grid",column_span:2,cards:[I({type:"markdown",...$,content:F3})]}]),Q({title:"Add-ons",path:"addons",icon:"mdi:puzzle"},[...l(H,"addon_updates")?[{type:"grid",column_span:2,cards:[{type:"custom:hisho-store-card",...$}]}]:[],...e.map(p=>[{type:"custom:hisho-device-card",device:p.name}])]),...t||i||o?[Q({title:"Today",path:"today",icon:"mdi:calendar-today"},[t?[I({type:"todo-list",entity:t,title:"Today"})]:[],o?{type:"grid",column_span:3,cards:[{type:"custom:hisho-calendar-card",...$}]}:i?{type:"grid",column_span:3,cards:[I({type:"calendar",entities:[i],initial_view:"dayGridMonth",title:"Due dates",...$})]}:[]])]:[],...A.length||n?[Q({title:"Kids' PCs",path:"kids",icon:"mdi:human-child"},[...A.map(p=>w3(M,p)),...n?[n]:[]])]:[],Q({title:"Projects",path:"projects",icon:"mdi:folder-multiple"},[{type:"grid",column_span:4,cards:[{type:"custom:hisho-chat-card",...$}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-projects-card",...$}]},{type:"grid",column_span:2,cards:[{type:"custom:hisho-jobs-card",title:"All jobs",limit:50,...$}]}]),Q({title:"Conversations",path:"conversations",icon:"mdi:message-text-clock"},[{type:"grid",column_span:3,cards:[{type:"custom:hisho-conversations-card",...$}]}]),Q({title:"Phone",path:"phone",icon:"mdi:cellphone-message"},[[I({type:"entities",title:"Hisho phone app",entities:d}),I({type:"markdown",content:"Send a message to the Hisho phone app from an automation or script with `notify.send_message` on the **Hisho Phone app** entity."})]])],h=M.themes?.themes?.[_5]?_5:void 0;return{title:"Hisho",views:b.map(p=>({...p,background:s,...h?{theme:h}:{}}))}}var z1=class extends HTMLElement{static async generate(C,H){return R3(H,C)}};var D3="0.14.3";k5();var I5=[["hisho-control-center-card",B1,"Hisho control center","Hisho's Overview in one wide card: your day, decisions, what Hisho is doing and did, Ask Hisho. Best in a panel view."],["hisho-pulse-card",E1,"Hisho pulse","Machines online, needs you, jobs, sync conflicts, with their last 24 hours."],["hisho-load-card",_1,"Hisho load","How loaded the running machines are: memory or GPU, as thin lines."],["hisho-setup-card",N1,"Hisho setup","Check my Souko, last good backup, approvals waiting, logins not in the vault, the trust window (End now)."],["hisho-ask-card",y1,"Ask Hisho","Ask Hisho anything, right on the dashboard (the same Hisho as Assist)."],["hisho-fleet-card",b1,"Hisho fleet","Every machine as a rack list (or `look: lights`): its light and what it does; tap for wake / park, maintenance."],["hisho-machine-card",P1,"Hisho machine","One machine in full: readings, services, its add-on buttons."],["hisho-needs-you-card",T1,"Hisho needs you","Hisho's needs-you list: acknowledge, snooze, investigate."],["hisho-device-card",F1,"Hisho device","A box an add-on knows (TrueNAS, a Proxmox host...) or an add-on."],["hisho-addon-card",w1,"Hisho add-on card","An add-on's own overview card (Gov bids, Invoicing's Money): its rows, each linking to its page."],["hisho-jobs-card",$1,"Hisho jobs","Hisho's jobs: cancel, retry, clear."],["hisho-projects-card",R1,"Hisho projects","Active projects, what waits on you, open or archive."],["hisho-store-card",D1,"Hisho add-on store","Install, update, roll back or remove add-ons; repositories."],["hisho-calendar-card",G1,"Hisho calendar","Your calendar: every company's events and Hisho's due dates in one agenda, each in its company's colour."],["hisho-chat-card",W1,"Hisho chat","The Hisho chat (as on Hisho's Projects page): ask anything; project work goes to a thread, shown as a card you can open, answer, approve and mark done. Admins only."],["hisho-conversations-card",I1,"Hisho conversations","What people asked Hisho through Home Assistant (30 days): who, where, when; open or delete one. Admins only."]];for(let[M,C]of I5)customElements.get(M)||customElements.define(M,C);customElements.get("ll-strategy-dashboard-hisho")||customElements.define("ll-strategy-dashboard-hisho",z1);var j=window;j.customCards=j.customCards||[];for(let[M,,C,H]of I5)j.customCards.some(V=>V.type===M)||j.customCards.push({type:M,name:C,description:H,preview:!1,documentationURL:"https://github.com/YepizTechJonathan/hisho-ha-cards"});j.customStrategies=j.customStrategies||[];j.customStrategies.some(M=>M.type==="hisho")||j.customStrategies.push({type:"hisho",strategyType:"dashboard",name:"Hisho",description:"A full Hisho dashboard: fleet, needs you, machines, devices, add-ons, projects, conversations."});console.info(`%c HISHO-HA-CARDS %c ${D3} `,"background:#151515;color:#eee","background:#444;color:#fff");export{D3 as VERSION};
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
