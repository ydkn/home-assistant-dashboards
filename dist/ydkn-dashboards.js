/*! ydkn dashboards 0.1.0 · MIT · https://github.com/ydkn/home-assistant-dashboards · based on HaCasa Nova (https://github.com/damianeickhoff/HaCasa) */
var Ws=Object.defineProperty;var Ys=(t,e,i)=>e in t?Ws(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var _t=(t,e,i)=>Ys(t,typeof e!="symbol"?e+"":e,i);var Us=["https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&display=swap"];for(let t of Us)if(!document.head.querySelector(`link[rel="stylesheet"][href="${t}"]`)){let e=document.createElement("link");e.rel="stylesheet",e.href=t,document.head.appendChild(e)}var Ht="en",Nt,Zo=(t,e)=>{let i=Ht+Nt;try{Ht=t&&Intl.DateTimeFormat.supportedLocalesOf(t).length?t:"en"}catch{Ht="en"}return Nt=e==="12"?"h12":e==="24"?"h23":e==="system"?new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hour12?"h12":"h23":void 0,i!==Ht+Nt},R=()=>Ht,re=t=>Nt?{...t,hourCycle:Nt}:t,yi=t=>t.toLowerCase(),pe=(t,e,i,o={})=>n(t===1?e:i,{n:t,...o});function n(t,e){let i=t;if(e)for(let[o,r]of Object.entries(e))i=i.split(`{${o}}`).join(r);return i}var Dn=globalThis,_n=Dn.ShadowRoot&&(Dn.ShadyCSS===void 0||Dn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ki=Symbol(),Qo=new WeakMap,Xt=class{constructor(e,i,o){if(this._$cssResult$=!0,o!==ki)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=i}get styleSheet(){let e=this.o,i=this.t;if(_n&&e===void 0){let o=i!==void 0&&i.length===1;o&&(e=Qo.get(i)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&Qo.set(i,e))}return e}toString(){return this.cssText}},we=t=>new Xt(typeof t=="string"?t:t+"",void 0,ki),Gt=(t,...e)=>{let i=t.length===1?t[0]:e.reduce((o,r,a)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[a+1],t[0]);return new Xt(i,t,ki)},ea=(t,e)=>{if(_n)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of e){let o=document.createElement("style"),r=Dn.litNonce;r!==void 0&&o.setAttribute("nonce",r),o.textContent=i.cssText,t.appendChild(o)}},$i=_n?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(let o of e.cssRules)i+=o.cssText;return we(i)})(t):t;var{is:Js,defineProperty:Vs,getOwnPropertyDescriptor:Ks,getOwnPropertyNames:Zs,getOwnPropertySymbols:Qs,getPrototypeOf:el}=Object,Ke=globalThis,ta=Ke.trustedTypes,tl=ta?ta.emptyScript:"",nl=Ke.reactiveElementPolyfillSupport,Wt=(t,e)=>t,Di={toAttribute(t,e){switch(e){case Boolean:t=t?tl:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},ia=(t,e)=>!Js(t,e),na={attribute:!0,type:String,converter:Di,reflect:!1,useDefault:!1,hasChanged:ia};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Ke.litPropertyMetadata??(Ke.litPropertyMetadata=new WeakMap);var Xe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,i=na){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(e,i),!i.noAccessor){let o=Symbol(),r=this.getPropertyDescriptor(e,o,i);r!==void 0&&Vs(this.prototype,e,r)}}static getPropertyDescriptor(e,i,o){let{get:r,set:a}=Ks(this.prototype,e)??{get(){return this[i]},set(s){this[i]=s}};return{get:r,set(s){let l=r?.call(this);a?.call(this,s),this.requestUpdate(e,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??na}static _$Ei(){if(this.hasOwnProperty(Wt("elementProperties")))return;let e=el(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Wt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Wt("properties"))){let i=this.properties,o=[...Zs(i),...Qs(i)];for(let r of o)this.createProperty(r,i[r])}let e=this[Symbol.metadata];if(e!==null){let i=litPropertyMetadata.get(e);if(i!==void 0)for(let[o,r]of i)this.elementProperties.set(o,r)}this._$Eh=new Map;for(let[i,o]of this.elementProperties){let r=this._$Eu(i,o);r!==void 0&&this._$Eh.set(r,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let i=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let r of o)i.unshift($i(r))}else e!==void 0&&i.push($i(e));return i}static _$Eu(e,i){let o=i.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,i=this.constructor.elementProperties;for(let o of i.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ea(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,i,o){this._$AK(e,o)}_$ET(e,i){let o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(r!==void 0&&o.reflect===!0){let a=(o.converter?.toAttribute!==void 0?o.converter:Di).toAttribute(i,o.type);this._$Em=e,a==null?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(e,i){let o=this.constructor,r=o._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let a=o.getPropertyOptions(r),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Di;this._$Em=r;let l=s.fromAttribute(i,a.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,i,o,r=!1,a){if(e!==void 0){let s=this.constructor;if(r===!1&&(a=this[e]),o??(o=s.getPropertyOptions(e)),!((o.hasChanged??ia)(a,i)||o.useDefault&&o.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,o))))return;this.C(e,i,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,i,{useDefault:o,reflect:r,wrapped:a},s){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,s??i??this[e]),a!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(i=void 0),this._$AL.set(e,i)),r===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[r,a]of this._$Ep)this[r]=a;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[r,a]of o){let{wrapped:s}=a,l=this[r];s!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,a,l)}}let e=!1,i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(i)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(i)}willUpdate(e){}_$AE(e){this._$EO?.forEach(i=>i.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(i=>this._$ET(i,this[i]))),this._$EM()}updated(e){}firstUpdated(e){}};Xe.elementStyles=[],Xe.shadowRootOptions={mode:"open"},Xe[Wt("elementProperties")]=new Map,Xe[Wt("finalized")]=new Map,nl?.({ReactiveElement:Xe}),(Ke.reactiveElementVersions??(Ke.reactiveElementVersions=[])).push("2.1.2");var Ut=globalThis,oa=t=>t,Cn=Ut.trustedTypes,aa=Cn?Cn.createPolicy("lit-html",{createHTML:t=>t}):void 0,Ci="$lit$",Ge=`lit$${Math.random().toFixed(9).slice(2)}$`,Fi="?"+Ge,il=`<${Fi}>`,pt=document,Jt=()=>pt.createComment(""),Vt=t=>t===null||typeof t!="object"&&typeof t!="function",Ai=Array.isArray,pa=t=>Ai(t)||typeof t?.[Symbol.iterator]=="function",_i=`[ 	
\f\r]`,Yt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ra=/-->/g,sa=/>/g,ct=RegExp(`>|${_i}(?:([^\\s"'>=/]+)(${_i}*=${_i}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),la=/'/g,ca=/"/g,ua=/^(?:script|style|textarea|title)$/i,Ei=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),d=Ei(1),mt=Ei(2),Md=Ei(3),Ae=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),da=new WeakMap,dt=pt.createTreeWalker(pt,129);function ha(t,e){if(!Ai(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return aa!==void 0?aa.createHTML(e):e}var ma=(t,e)=>{let i=t.length-1,o=[],r,a=e===2?"<svg>":e===3?"<math>":"",s=Yt;for(let l=0;l<i;l++){let c=t[l],p,u,h=-1,f=0;for(;f<c.length&&(s.lastIndex=f,u=s.exec(c),u!==null);)f=s.lastIndex,s===Yt?u[1]==="!--"?s=ra:u[1]!==void 0?s=sa:u[2]!==void 0?(ua.test(u[2])&&(r=RegExp("</"+u[2],"g")),s=ct):u[3]!==void 0&&(s=ct):s===ct?u[0]===">"?(s=r??Yt,h=-1):u[1]===void 0?h=-2:(h=s.lastIndex-u[2].length,p=u[1],s=u[3]===void 0?ct:u[3]==='"'?ca:la):s===ca||s===la?s=ct:s===ra||s===sa?s=Yt:(s=ct,r=void 0);let y=s===ct&&t[l+1].startsWith("/>")?" ":"";a+=s===Yt?c+il:h>=0?(o.push(p),c.slice(0,h)+Ci+c.slice(h)+Ge+y):c+Ge+(h===-2?l:y)}return[ha(t,a+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},Kt=class t{constructor({strings:e,_$litType$:i},o){let r;this.parts=[];let a=0,s=0,l=e.length-1,c=this.parts,[p,u]=ma(e,i);if(this.el=t.createElement(p,o),dt.currentNode=this.el.content,i===2||i===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=dt.nextNode())!==null&&c.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let h of r.getAttributeNames())if(h.endsWith(Ci)){let f=u[s++],y=r.getAttribute(h).split(Ge),w=/([.?@])?(.*)/.exec(f);c.push({type:1,index:a,name:w[2],strings:y,ctor:w[1]==="."?An:w[1]==="?"?En:w[1]==="@"?Mn:ht}),r.removeAttribute(h)}else h.startsWith(Ge)&&(c.push({type:6,index:a}),r.removeAttribute(h));if(ua.test(r.tagName)){let h=r.textContent.split(Ge),f=h.length-1;if(f>0){r.textContent=Cn?Cn.emptyScript:"";for(let y=0;y<f;y++)r.append(h[y],Jt()),dt.nextNode(),c.push({type:2,index:++a});r.append(h[f],Jt())}}}else if(r.nodeType===8)if(r.data===Fi)c.push({type:2,index:a});else{let h=-1;for(;(h=r.data.indexOf(Ge,h+1))!==-1;)c.push({type:7,index:a}),h+=Ge.length-1}a++}}static createElement(e,i){let o=pt.createElement("template");return o.innerHTML=e,o}};function ut(t,e,i=t,o){if(e===Ae)return e;let r=o!==void 0?i._$Co?.[o]:i._$Cl,a=Vt(e)?void 0:e._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),a===void 0?r=void 0:(r=new a(t),r._$AT(t,i,o)),o!==void 0?(i._$Co??(i._$Co=[]))[o]=r:i._$Cl=r),r!==void 0&&(e=ut(t,r._$AS(t,e.values),r,o)),e}var Fn=class{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:i},parts:o}=this._$AD,r=(e?.creationScope??pt).importNode(i,!0);dt.currentNode=r;let a=dt.nextNode(),s=0,l=0,c=o[0];for(;c!==void 0;){if(s===c.index){let p;c.type===2?p=new Ct(a,a.nextSibling,this,e):c.type===1?p=new c.ctor(a,c.name,c.strings,this,e):c.type===6&&(p=new zn(a,this,e)),this._$AV.push(p),c=o[++l]}s!==c?.index&&(a=dt.nextNode(),s++)}return dt.currentNode=pt,r}p(e){let i=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,i),i+=o.strings.length-2):o._$AI(e[i])),i++}},Ct=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,o,r){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=ut(this,e,i),Vt(e)?e===m||e==null||e===""?(this._$AH!==m&&this._$AR(),this._$AH=m):e!==this._$AH&&e!==Ae&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):pa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==m&&Vt(this._$AH)?this._$AA.nextSibling.data=e:this.T(pt.createTextNode(e)),this._$AH=e}$(e){let{values:i,_$litType$:o}=e,r=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=Kt.createElement(ha(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(i);else{let a=new Fn(r,this),s=a.u(this.options);a.p(i),this.T(s),this._$AH=a}}_$AC(e){let i=da.get(e.strings);return i===void 0&&da.set(e.strings,i=new Kt(e)),i}k(e){Ai(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,o,r=0;for(let a of e)r===i.length?i.push(o=new t(this.O(Jt()),this.O(Jt()),this,this.options)):o=i[r],o._$AI(a),r++;r<i.length&&(this._$AR(o&&o._$AB.nextSibling,r),i.length=r)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){let o=oa(e).nextSibling;oa(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ht=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,o,r,a){this.type=1,this._$AH=m,this._$AN=void 0,this.element=e,this.name=i,this._$AM=r,this.options=a,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=m}_$AI(e,i=this,o,r){let a=this.strings,s=!1;if(a===void 0)e=ut(this,e,i,0),s=!Vt(e)||e!==this._$AH&&e!==Ae,s&&(this._$AH=e);else{let l=e,c,p;for(e=a[0],c=0;c<a.length-1;c++)p=ut(this,l[o+c],i,c),p===Ae&&(p=this._$AH[c]),s||(s=!Vt(p)||p!==this._$AH[c]),p===m?e=m:e!==m&&(e+=(p??"")+a[c+1]),this._$AH[c]=p}s&&!r&&this.j(e)}j(e){e===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},An=class extends ht{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===m?void 0:e}},En=class extends ht{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==m)}},Mn=class extends ht{constructor(e,i,o,r,a){super(e,i,o,r,a),this.type=5}_$AI(e,i=this){if((e=ut(this,e,i,0)??m)===Ae)return;let o=this._$AH,r=e===m&&o!==m||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,a=e!==m&&(o===m||r);r&&this.element.removeEventListener(this.name,this,o),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},zn=class{constructor(e,i,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){ut(this,e)}},ga={M:Ci,P:Ge,A:Fi,C:1,L:ma,R:Fn,D:pa,V:ut,I:Ct,H:ht,N:En,U:Mn,B:An,F:zn},ol=Ut.litHtmlPolyfillSupport;ol?.(Kt,Ct),(Ut.litHtmlVersions??(Ut.litHtmlVersions=[])).push("3.3.3");var fa=(t,e,i)=>{let o=i?.renderBefore??e,r=o._$litPart$;if(r===void 0){let a=i?.renderBefore??null;o._$litPart$=r=new Ct(e.insertBefore(Jt(),a),a,void 0,i??{})}return r._$AI(t),r};var Zt=globalThis,Re=class extends Xe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var i;let e=super.createRenderRoot();return(i=this.renderOptions).renderBefore??(i.renderBefore=e.firstChild),e}update(e){let i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=fa(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ae}};Re._$litElement$=!0,Re.finalized=!0,Zt.litElementHydrateSupport?.({LitElement:Re});var al=Zt.litElementPolyfillSupport;al?.({LitElement:Re});(Zt.litElementVersions??(Zt.litElementVersions=[])).push("4.2.2");var Ze={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Pe=t=>(...e)=>({_$litDirective$:t,values:e}),je=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,i,o){this._$Ct=e,this._$AM=i,this._$Ci=o}_$AS(e,i){return this.update(e,i)}update(e,i){return this.render(...i)}};var T=Pe(class extends je{constructor(t){if(super(t),t.type!==Ze.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let i=t.element.classList;for(let o of this.st)o in e||(i.remove(o),this.st.delete(o));for(let o in e){let r=!!e[o];r===this.st.has(o)||this.nt?.has(o)||(r?(i.add(o),this.st.add(o)):(i.remove(o),this.st.delete(o)))}return Ae}});var{I:Kd}=ga;var ba=t=>t.strings===void 0;var rl={},va=(t,e=rl)=>t._$AH=e;var Mi=Pe(class extends je{constructor(){super(...arguments),this.key=m}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(va(t),this.key=e),i}});var Sn={ac:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%228%22%20width%3D%2242%22%20height%3D%2220%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M10%2022h30%22%2F%3E%3Cpath%20d%3D%22M15%2034c-2%203%202%205%200%208M25%2034c-2%203%202%205%200%208M35%2034c-2%203%202%205%200%208%22%2F%3E%0A%3C%2Fsvg%3E",access_point:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2239%22%20r%3D%223%22%2F%3E%3Cpath%20d%3D%22M15%2029.5a14%2014%200%200%201%2020%200%22%2F%3E%3Cpath%20d%3D%22M8%2022.5a24%2024%200%200%201%2034%200%22%2F%3E%0A%3C%2Fsvg%3E",air_purifier:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2213%22%20y%3D%224%22%20width%3D%2224%22%20height%3D%2242%22%20rx%3D%225%22%2F%3E%3Cpath%20d%3D%22M19%2011h12%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2229%22%20r%3D%227%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2229%22%20r%3D%222%22%2F%3E%0A%3C%2Fsvg%3E",alarm_clock:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2227%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M25%2018v9l6%204%22%2F%3E%3Cpath%20d%3D%22M7%2012l7-6M43%2012l-7-6%22%2F%3E%0A%3C%2Fsvg%3E",apple_tv:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%226%22%20y%3D%2217%22%20width%3D%2238%22%20height%3D%2222%22%20rx%3D%225%22%2F%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2228%22%20r%3D%221.8%22%2F%3E%3Cpath%20d%3D%22M14%2028h12%22%2F%3E%0A%3C%2Fsvg%3E",bath:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%2025h40v6a10%2010%200%200%201-10%2010H15A10%2010%200%200%201%205%2031Z%22%2F%3E%3Cpath%20d%3D%22M11%2025V11a5%205%200%200%201%209.5-2%22%2F%3E%3Cpath%20d%3D%22M13%2041l-2%204M37%2041l2%204%22%2F%3E%0A%3C%2Fsvg%3E",battery:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%2215%22%20width%3D%2236%22%20height%3D%2220%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M41%2021h3v8h-3%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2220%22%20width%3D%2212%22%20height%3D%2210%22%20rx%3D%221%22%2F%3E%0A%3C%2Fsvg%3E",bed:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%2012v30%22%2F%3E%3Cpath%20d%3D%22M5%2031h40v11%22%2F%3E%3Cpath%20d%3D%22M9%2031v-4a3%203%200%200%201%203-3h7a3%203%200%200%201%203%203v4%22%2F%3E%3Cpath%20d%3D%22M22%2024h17a6%206%200%200%201%206%206v1%22%2F%3E%0A%3C%2Fsvg%3E",bell:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M13%2035V23a12%2012%200%200%201%2024%200v12l4%204H9Z%22%2F%3E%3Cpath%20d%3D%22M21%2043a4%204%200%200%200%208%200%22%2F%3E%3Cpath%20d%3D%22M25%207v4%22%2F%3E%0A%3C%2Fsvg%3E",bike:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2211%22%20cy%3D%2233%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%2239%22%20cy%3D%2233%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M11%2033l8-14h12l8%2014M19%2019l6%2014%206-14M16%2014h6M31%2019l-2-5h4%22%2F%3E%0A%3C%2Fsvg%3E",blinds:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%226%22%20y%3D%225%22%20width%3D%2238%22%20height%3D%225%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M8%2010v24h34V10%22%2F%3E%3Cpath%20d%3D%22M8%2016h34M8%2022h34M8%2028h34%22%2F%3E%3Cpath%20d%3D%22M25%2034v5%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2241.5%22%20r%3D%222.2%22%2F%3E%0A%3C%2Fsvg%3E",boiler:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2212%22%20y%3D%224%22%20width%3D%2226%22%20height%3D%2236%22%20rx%3D%228%22%2F%3E%3Cline%20x1%3D%2212%22%20y1%3D%2215%22%20x2%3D%2238%22%20y2%3D%2215%22%2F%3E%3Cline%20x1%3D%2219%22%20y1%3D%2240%22%20x2%3D%2219%22%20y2%3D%2246%22%2F%3E%3Cline%20x1%3D%2231%22%20y1%3D%2240%22%20x2%3D%2231%22%20y2%3D%2246%22%2F%3E%3Cpath%20d%3D%22M25%2022c-3%203.5-4%205.5-4%207.5a4%204%200%200%200%208%200c0-2-1-4-4-7.5Z%22%2F%3E%0A%3C%2Fsvg%3E",book:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%2013c-5-4-12-5-20-4v30c8-1%2015%200%2020%204%205-4%2012-5%2020-4V9c-8-1-15%200-20%204Z%22%2F%3E%3Cpath%20d%3D%22M25%2013v30%22%2F%3E%0A%3C%2Fsvg%3E",bulb:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M20%2032.9A12%2012%200%201%201%2030%2032.9V38H20Z%22%2F%3E%3Cpath%20d%3D%22M21%2043h8%22%2F%3E%3Cpath%20d%3D%22M25%2038v-7%22%2F%3E%0A%3C%2Fsvg%3E",bulb_group:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M8.5%2028.1A9%209%200%201%201%2015.5%2028.1V32h-7Z%22%2F%3E%3Cpath%20d%3D%22M34.5%2028.1A9%209%200%201%201%2041.5%2028.1V32h-7Z%22%2F%3E%3Cpath%20d%3D%22M12%2032v8h26v-8M25%2040v5%22%2F%3E%0A%3C%2Fsvg%3E",calendar:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%229%22%20width%3D%2240%22%20height%3D%2237%22%20rx%3D%223%22%2F%3E%3Cline%20x1%3D%225%22%20y1%3D%2219%22%20x2%3D%2245%22%20y2%3D%2219%22%2F%3E%3Cline%20x1%3D%2215%22%20y1%3D%224%22%20x2%3D%2215%22%20y2%3D%2213%22%2F%3E%3Cline%20x1%3D%2235%22%20y1%3D%224%22%20x2%3D%2235%22%20y2%3D%2213%22%2F%3E%0A%3C%2Fsvg%3E",camera:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%2215%22%20width%3D%2230%22%20height%3D%2213%22%20rx%3D%223%22%20transform%3D%22rotate(-10%2020%2021.5)%22%2F%3E%3Cpath%20d%3D%22M34.5%2017.8l7-1.3%201.6%208.9-7%201.2%22%2F%3E%3Cline%20x1%3D%2213%22%20y1%3D%2231%22%20x2%3D%2211%22%20y2%3D%2242%22%2F%3E%3Cline%20x1%3D%224%22%20y1%3D%2242%22%20x2%3D%2220%22%20y2%3D%2242%22%2F%3E%0A%3C%2Fsvg%3E",car:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%2033v-7l5-9a4%204%200%200%201%203.5-2h23a4%204%200%200%201%203.5%202l5%209v7Z%22%2F%3E%3Cpath%20d%3D%22M10%2025h30%22%2F%3E%3Cpath%20d%3D%22M9%2033v5h6v-5M35%2033v5h6v-5%22%2F%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%2229%22%20r%3D%221.4%22%2F%3E%3Ccircle%20cx%3D%2237%22%20cy%3D%2229%22%20r%3D%221.4%22%2F%3E%0A%3C%2Fsvg%3E",ceiling:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M8%206h34%22%2F%3E%3Cpath%20d%3D%22M25%206v7%22%2F%3E%3Cpath%20d%3D%22M11%2027a14%2014%200%200%201%2028%200Z%22%2F%3E%3Cpath%20d%3D%22M25%2032v6M15%2031l-3%205M35%2031l3%205%22%2F%3E%0A%3C%2Fsvg%3E",chart:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M7%208v34h36%22%2F%3E%3Cpath%20d%3D%22M13%2033l8-10%207%206%2012-14%22%2F%3E%0A%3C%2Fsvg%3E",check:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2220%22%2F%3E%3Cpath%20d%3D%22M16%2025l6%206%2012-13%22%2F%3E%0A%3C%2Fsvg%3E",chip:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%2226%22%20height%3D%2226%22%20rx%3D%223%22%2F%3E%3Crect%20x%3D%2219%22%20y%3D%2219%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%221%22%2F%3E%3Cline%20x1%3D%2218%22%20y1%3D%225%22%20x2%3D%2218%22%20y2%3D%2212%22%2F%3E%3Cline%20x1%3D%2218%22%20y1%3D%2238%22%20x2%3D%2218%22%20y2%3D%2245%22%2F%3E%3Cline%20x1%3D%225%22%20y1%3D%2218%22%20x2%3D%2212%22%20y2%3D%2218%22%2F%3E%3Cline%20x1%3D%2238%22%20y1%3D%2218%22%20x2%3D%2245%22%20y2%3D%2218%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%225%22%20x2%3D%2225%22%20y2%3D%2212%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2238%22%20x2%3D%2225%22%20y2%3D%2245%22%2F%3E%3Cline%20x1%3D%225%22%20y1%3D%2225%22%20x2%3D%2212%22%20y2%3D%2225%22%2F%3E%3Cline%20x1%3D%2238%22%20y1%3D%2225%22%20x2%3D%2245%22%20y2%3D%2225%22%2F%3E%3Cline%20x1%3D%2232%22%20y1%3D%225%22%20x2%3D%2232%22%20y2%3D%2212%22%2F%3E%3Cline%20x1%3D%2232%22%20y1%3D%2238%22%20x2%3D%2232%22%20y2%3D%2245%22%2F%3E%3Cline%20x1%3D%225%22%20y1%3D%2232%22%20x2%3D%2212%22%20y2%3D%2232%22%2F%3E%3Cline%20x1%3D%2238%22%20y1%3D%2232%22%20x2%3D%2245%22%20y2%3D%2232%22%2F%3E%0A%3C%2Fsvg%3E",clock:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2220%22%2F%3E%3Cpath%20d%3D%22M25%2012v13l8%205%22%2F%3E%0A%3C%2Fsvg%3E",close:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M12%2012l26%2026M38%2012L12%2038%22%2F%3E%0A%3C%2Fsvg%3E",cloud:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220.97%202.12%2045.86%2045.86%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.65%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20transform%3D%22translate(4%2039)%20scale(1.1)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%0A%3C%2Fsvg%3E",code:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M16%2015L6%2025l10%2010M34%2015l10%2010-10%2010M28%209l-6%2032%22%2F%3E%0A%3C%2Fsvg%3E",coffee:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M9%2019h26v12a10%2010%200%200%201-10%2010h-6A10%2010%200%200%201%209%2031Z%22%2F%3E%3Cpath%20d%3D%22M35%2022h3a5%205%200%200%201%200%2010h-4%22%2F%3E%3Cline%20x1%3D%227%22%20y1%3D%2245%22%20x2%3D%2237%22%20y2%3D%2245%22%2F%3E%3Cpath%20d%3D%22M17%206c-2%202.5%202%204%200%207M24%206c-2%202.5%202%204%200%207M31%206c-2%202.5%202%204%200%207%22%2F%3E%0A%3C%2Fsvg%3E",console:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M14%2018h22a9%209%200%200%201%208.5%2012l-2.6%208a5%205%200%200%201-8.6%201.2L30%2035H20l-3.3%204.2A5%205%200%200%201%208.1%2038l-2.6-8A9%209%200%200%201%2014%2018Z%22%2F%3E%3Cpath%20d%3D%22M17%2024.5v8M13%2028.5h8%22%2F%3E%3Ccircle%20cx%3D%2233%22%20cy%3D%2226.5%22%20r%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%2237.5%22%20cy%3D%2230.5%22%20r%3D%221.6%22%2F%3E%0A%3C%2Fsvg%3E",counter:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%2212%22%20width%3D%2242%22%20height%3D%2226%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M12%2021l3-2v12M21%2022a3%203%200%200%201%206%200c0%203-6%205-6%209h6M33%2019h5l-3%204a3.5%203.5%200%201%201-2.5%206%22%2F%3E%0A%3C%2Fsvg%3E",curtain:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%206h40%22%2F%3E%3Cpath%20d%3D%22M9%206v38c5%200%209-14%209-38M41%206v38c-5%200-9-14-9-38%22%2F%3E%0A%3C%2Fsvg%3E",decrease:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M31%2011L17%2025l14%2014%22%2F%3E%0A%3C%2Fsvg%3E",dehumidifier:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2210%22%20y%3D%226%22%20width%3D%2230%22%20height%3D%2238%22%20rx%3D%224%22%2F%3E%3Cpath%20d%3D%22M25%2015c-4%205.5-6%208.5-6%2011.5a6%206%200%200%200%2012%200c0-3-2-6-6-11.5Z%22%2F%3E%3Cpath%20d%3D%22M16%2038h18%22%2F%3E%0A%3C%2Fsvg%3E",desk:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M4%2022h42%22%2F%3E%3Cpath%20d%3D%22M8%2022v22M42%2022v22%22%2F%3E%3Cpath%20d%3D%22M28%2022v13h14%22%2F%3E%3Cpath%20d%3D%22M33%2028.5h4%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%227%22%20width%3D%2215%22%20height%3D%2210%22%20rx%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M18.5%2017v5%22%2F%3E%0A%3C%2Fsvg%3E",devices:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%229%22%20width%3D%2230%22%20height%3D%2222%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M12%2039h14M19%2031v8%22%2F%3E%3Crect%20x%3D%2231%22%20y%3D%2220%22%20width%3D%2215%22%20height%3D%2224%22%20rx%3D%222.5%22%2F%3E%3Cline%20x1%3D%2236%22%20y1%3D%2240%22%20x2%3D%2241%22%20y2%3D%2240%22%2F%3E%0A%3C%2Fsvg%3E",dishwasher:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%229%22%20y%3D%225%22%20width%3D%2232%22%20height%3D%2240%22%20rx%3D%223%22%2F%3E%3Cline%20x1%3D%229%22%20y1%3D%2213%22%20x2%3D%2241%22%20y2%3D%2213%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%229%22%20r%3D%221.3%22%2F%3E%3Cline%20x1%3D%2223%22%20y1%3D%229%22%20x2%3D%2235%22%20y2%3D%229%22%2F%3E%3Cline%20x1%3D%2217%22%20y1%3D%2224%22%20x2%3D%2217%22%20y2%3D%2237%22%2F%3E%3Cline%20x1%3D%2222%22%20y1%3D%2224%22%20x2%3D%2222%22%20y2%3D%2237%22%2F%3E%3Cline%20x1%3D%2227%22%20y1%3D%2224%22%20x2%3D%2227%22%20y2%3D%2237%22%2F%3E%3Cline%20x1%3D%2232%22%20y1%3D%2224%22%20x2%3D%2232%22%20y2%3D%2237%22%2F%3E%3Cline%20x1%3D%2214%22%20y1%3D%2237%22%20x2%3D%2236%22%20y2%3D%2237%22%2F%3E%0A%3C%2Fsvg%3E",door:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2212%22%20y%3D%225%22%20width%3D%2226%22%20height%3D%2240%22%20rx%3D%221.5%22%2F%3E%3Ccircle%20cx%3D%2231%22%20cy%3D%2226%22%20r%3D%221.8%22%2F%3E%3Cpath%20d%3D%22M6%2045h38%22%2F%3E%0A%3C%2Fsvg%3E",doorbell:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2215%22%20y%3D%225%22%20width%3D%2220%22%20height%3D%2240%22%20rx%3D%2210%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2230%22%20r%3D%225.5%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2215%22%20r%3D%221.6%22%2F%3E%0A%3C%2Fsvg%3E",dryer:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%229%22%20y%3D%225%22%20width%3D%2232%22%20height%3D%2240%22%20rx%3D%223%22%2F%3E%3Cline%20x1%3D%229%22%20y1%3D%2213%22%20x2%3D%2241%22%20y2%3D%2213%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%229%22%20r%3D%221.3%22%2F%3E%3Cline%20x1%3D%2223%22%20y1%3D%229%22%20x2%3D%2235%22%20y2%3D%229%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2229%22%20r%3D%2210%22%2F%3E%3Cpath%20d%3D%22M21%2025c2%201.5%202%203%200%204.5s-2%203%200%204.5M28%2025c2%201.5%202%203%200%204.5s-2%203%200%204.5%22%2F%3E%0A%3C%2Fsvg%3E",electric:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M28%205L13%2028h11l-2%2017%2015-23H26l2-17Z%22%2F%3E%0A%3C%2Fsvg%3E",ev_charger:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%228%22%20y%3D%226%22%20width%3D%2222%22%20height%3D%2238%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M21%2014l-5%208h6l-4%208%22%2F%3E%3Cpath%20d%3D%22M30%2020h5a3%203%200%200%201%203%203v12a3%203%200%200%200%206%200V16l-3-4%22%2F%3E%0A%3C%2Fsvg%3E",fan:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%223%22%2F%3E%3Cpath%20transform%3D%22rotate(0%2025%2025)%22%20d%3D%22M25%2021C22.5%2014%2020.5%206%2026.5%203.2%2032.5%205.5%2030.5%2015%2025%2021Z%22%2F%3E%3Cpath%20transform%3D%22rotate(120%2025%2025)%22%20d%3D%22M25%2021C22.5%2014%2020.5%206%2026.5%203.2%2032.5%205.5%2030.5%2015%2025%2021Z%22%2F%3E%3Cpath%20transform%3D%22rotate(240%2025%2025)%22%20d%3D%22M25%2021C22.5%2014%2020.5%206%2026.5%203.2%2032.5%205.5%2030.5%2015%2025%2021Z%22%2F%3E%0A%3C%2Fsvg%3E",floor_lamp:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M17%204h16l4%2011H13Z%22%2F%3E%3Cpath%20d%3D%22M25%2015v30%22%2F%3E%3Cpath%20d%3D%22M16%2045h18%22%2F%3E%0A%3C%2Fsvg%3E",floorplan:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M5%2023h14M27%2023h18M23%205v10M23%2023v22%22%2F%3E%0A%3C%2Fsvg%3E",fog:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%223.15%202.37%2041.89%2041.89%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.51%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20transform%3D%22translate(6%2029)%20scale(1)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%3Cline%20x1%3D%2210%22%20y1%3D%2237%22%20x2%3D%2240%22%20y2%3D%2237%22%2F%3E%3Cline%20x1%3D%2214%22%20y1%3D%2243%22%20x2%3D%2236%22%20y2%3D%2243%22%2F%3E%0A%3C%2Fsvg%3E",fridge:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2211%22%20y%3D%224%22%20width%3D%2228%22%20height%3D%2242%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M11%2019h28%22%2F%3E%3Cpath%20d%3D%22M16%2010v4M16%2024v7%22%2F%3E%0A%3C%2Fsvg%3E",garage:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%2018L25%207l20%2011%22%2F%3E%3Cpath%20d%3D%22M8%2017v28M42%2017v28%22%2F%3E%3Cpath%20d%3D%22M13%2045V24h24v21%22%2F%3E%3Cpath%20d%3D%22M13%2030h24M13%2036h24%22%2F%3E%0A%3C%2Fsvg%3E",gas:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%206c2%208%209%2011%209%2020a9%209%200%200%201-18%200c0-4%202-7%204-9%200%204%202%206%204%206%201-6-2-10%201-17Z%22%2F%3E%0A%3C%2Fsvg%3E",gate:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M6%2010v35M44%2010v35%22%2F%3E%3Cpath%20d%3D%22M6%2019h38M6%2038h38%22%2F%3E%3Cpath%20d%3D%22M15%2019v19M25%2019v19M35%2019v19%22%2F%3E%0A%3C%2Fsvg%3E",gft:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M23%2016c-3-3-8-3-11%200-5%204-6%2012-3%2019%203%206%207%2010%2011%2010%202%200%203-1%205-1s3%201%205%201c4%200%208-4%2011-10%201-3%202-6%202-9a8%208%200%200%201-9-5c-2-2-5-3-8-3-1%200-2%200-3%201Z%22%2F%3E%3Cpath%20d%3D%22M25%2016c0-4%203-7%206-8%22%2F%3E%3Cpath%20d%3D%22M25%2010c2-4%206-5%2010-4-1%204-5%206-10%204Z%22%2F%3E%0A%3C%2Fsvg%3E",hacasa:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20500%20443.5596%22%20fill%3D%22%23fff%22%3E%3Cpath%20d%3D%22m249.9981%2C0L0%2C250.0084l47.8479%2C47.6828v145.8684h79.22v-66.6484h245.8656v66.6484h79.22v-145.8684l47.8466-47.6841L249.9981%2C0Zm122.9354%2C297.6912H127.0678v-62.7184l122.9302-122.9302%2C122.9354%2C122.9328v62.7158Z%22%2F%3E%3Ccircle%20cx%3D%2287.4579%22%20cy%3D%2239.61%22%20r%3D%2239.61%22%2F%3E%3C%2Fsvg%3E",harddisk:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%228%22%20y%3D%225%22%20width%3D%2234%22%20height%3D%2240%22%20rx%3D%223%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2221%22%20r%3D%2210%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2221%22%20r%3D%222%22%2F%3E%3Cpath%20d%3D%22M27%2023l6%208%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2239%22%20r%3D%221.3%22%2F%3E%0A%3C%2Fsvg%3E",headphones:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M8%2032v-6a17%2017%200%200%201%2034%200v6%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2229%22%20width%3D%228%22%20height%3D%2214%22%20rx%3D%223%22%2F%3E%3Crect%20x%3D%2236%22%20y%3D%2229%22%20width%3D%228%22%20height%3D%2214%22%20rx%3D%223%22%2F%3E%0A%3C%2Fsvg%3E",heart:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%2042S6%2031%206%2018a9.5%209.5%200%200%201%2019-3%209.5%209.5%200%200%201%2019%203c0%2013-19%2024-19%2024Z%22%2F%3E%0A%3C%2Fsvg%3E",heating:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%226%22%20y%3D%2214%22%20width%3D%2238%22%20height%3D%2224%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M14%2014v24M22%2014v24M30%2014v24M38%2014v24%22%2F%3E%0A%3C%2Fsvg%3E",home:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M6%2023L25%207l19%2016%22%2F%3E%3Cpath%20d%3D%22M11%2019v25h28V19%22%2F%3E%3Cpath%20d%3D%22M21%2044V32h8v12%22%2F%3E%0A%3C%2Fsvg%3E",hot_water:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M8%2020h18a6%206%200%200%201%206%206v3%22%2F%3E%3Cpath%20d%3D%22M26%2013v7M20%2013h12M8%2017v6%22%2F%3E%3Cpath%20d%3D%22M32%2033c-2.5%203.5-4%205.5-4%207.5a4%204%200%200%200%208%200c0-2-1.5-4-4-7.5Z%22%2F%3E%0A%3C%2Fsvg%3E",increase:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M19%2011l14%2014-14%2014%22%2F%3E%0A%3C%2Fsvg%3E",info:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2220%22%2F%3E%3Cpath%20d%3D%22M25%2022v13%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2215%22%20r%3D%221.6%22%2F%3E%0A%3C%2Fsvg%3E",kettle:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M13%2044h24l-2-22a10%2010%200%200%200-20%200Z%22%2F%3E%3Cpath%20d%3D%22M22%2011h6%22%2F%3E%3Cpath%20d%3D%22M35%2021c5%200%208%203%208%207s-3%207-7%208%22%2F%3E%3Cpath%20d%3D%22M14%2025l-7-6%22%2F%3E%0A%3C%2Fsvg%3E",key:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2215%22%20cy%3D%2225%22%20r%3D%229%22%2F%3E%3Cpath%20d%3D%22M24%2025h21M38%2025v7M44%2025v5%22%2F%3E%0A%3C%2Fsvg%3E",kitchen:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M14%205v11a5%205%200%200%200%2010%200V5M19%205v11M19%2021v24%22%2F%3E%3Cpath%20d%3D%22M34%2045V5c5%203%207%209%207%2016h-7%22%2F%3E%0A%3C%2Fsvg%3E",lamp:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M17%206h16l6%2018H11l6-18Z%22%2F%3E%3Cpath%20d%3D%22M25%2024v14%22%2F%3E%3Cpath%20d%3D%22M15%2044h20%22%2F%3E%3Cpath%20d%3D%22M25%2038v6%22%2F%3E%0A%3C%2Fsvg%3E",laptop:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%229%22%20y%3D%2210%22%20width%3D%2232%22%20height%3D%2222%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M4%2038h42l-3%204H7Z%22%2F%3E%0A%3C%2Fsvg%3E",leak:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%205C17%2015%2011%2023%2011%2030a14%2014%200%200%200%2028%200c0-7-6-15-14-25Z%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2220%22%20x2%3D%2225%22%20y2%3D%2231%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2237%22%20r%3D%221.6%22%20fill%3D%22%23fff%22%20stroke%3D%22none%22%2F%3E%0A%3C%2Fsvg%3E",led_strip:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%2219%22%20width%3D%2242%22%20height%3D%2212%22%20rx%3D%226%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2225%22%20r%3D%221.8%22%2F%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2225%22%20r%3D%221.8%22%2F%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2225%22%20r%3D%221.8%22%2F%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2225%22%20r%3D%221.8%22%2F%3E%0A%3C%2Fsvg%3E",lightning:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%221.31%202.53%2045.57%2045.57%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.64%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20transform%3D%22translate(6%2029)%20scale(1)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%3Cpath%20d%3D%22M26%2033l-5%208h6l-3%206%22%2F%3E%0A%3C%2Fsvg%3E",lock:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M16%2021v-6a9%209%200%200%201%2018%200v6%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2221%22%20width%3D%2232%22%20height%3D%2225%22%20rx%3D%223%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2231%22%20r%3D%222.6%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2233.6%22%20x2%3D%2225%22%20y2%3D%2239%22%2F%3E%0A%3C%2Fsvg%3E",lock_open:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M34%2021v-6a9%209%200%200%200-18%200v1.5%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2221%22%20width%3D%2232%22%20height%3D%2225%22%20rx%3D%223%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2231%22%20r%3D%222.6%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2233.6%22%20x2%3D%2225%22%20y2%3D%2239%22%2F%3E%0A%3C%2Fsvg%3E",menu:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M8%2015h34M8%2025h34M8%2035h34%22%2F%3E%0A%3C%2Fsvg%3E",microwave:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%2210%22%20width%3D%2242%22%20height%3D%2230%22%20rx%3D%223%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2215%22%20width%3D%2224%22%20height%3D%2220%22%20rx%3D%222%22%2F%3E%3Cline%20x1%3D%2238%22%20y1%3D%2210%22%20x2%3D%2238%22%20y2%3D%2240%22%2F%3E%3Ccircle%20cx%3D%2242%22%20cy%3D%2217%22%20r%3D%221.3%22%2F%3E%3Ccircle%20cx%3D%2242%22%20cy%3D%2223%22%20r%3D%221.3%22%2F%3E%0A%3C%2Fsvg%3E",moon:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%224.99%203.82%2042.2%2042.2%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.52%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M29%205a20%2020%200%201%200%2016%2029A16.5%2016.5%200%200%201%2029%205Z%22%2F%3E%0A%3C%2Fsvg%3E",motion:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2229%22%20cy%3D%228%22%20r%3D%223.5%22%2F%3E%3Cpath%20d%3D%22M27%2015l-5%2013%207%206v11%22%2F%3E%3Cpath%20d%3D%22M22%2028l-5%2017%22%2F%3E%3Cpath%20d%3D%22M26%2017l-8%204-3%207%22%2F%3E%3Cpath%20d%3D%22M27%2016l6%207h7%22%2F%3E%0A%3C%2Fsvg%3E",movie:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%226%22%20y%3D%2220%22%20width%3D%2238%22%20height%3D%2224%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M6%2013h38v7H6Z%22%2F%3E%3Cpath%20d%3D%22M15%2013l-4%207M25%2013l-4%207M35%2013l-4%207%22%2F%3E%0A%3C%2Fsvg%3E",music:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M19%2038V12l22-4v26%22%2F%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%2238%22%20r%3D%226%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%2234%22%20r%3D%226%22%2F%3E%0A%3C%2Fsvg%3E",network_off:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2218%22%20y%3D%225%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2234%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Crect%20x%3D%2231%22%20y%3D%2234%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M25%2016v6M12%2034v-6h26v6%22%2F%3E%3Cpath%20d%3D%22M6%206l38%2038%22%2F%3E%0A%3C%2Fsvg%3E",oven:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%227%22%20y%3D%226%22%20width%3D%2236%22%20height%3D%2238%22%20rx%3D%223%22%2F%3E%3Cline%20x1%3D%227%22%20y1%3D%2214%22%20x2%3D%2243%22%20y2%3D%2214%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2210%22%20r%3D%221.3%22%2F%3E%3Ccircle%20cx%3D%2221%22%20cy%3D%2210%22%20r%3D%221.3%22%2F%3E%3Ccircle%20cx%3D%2229%22%20cy%3D%2210%22%20r%3D%221.3%22%2F%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2210%22%20r%3D%221.3%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2220%22%20width%3D%2224%22%20height%3D%2218%22%20rx%3D%222%22%2F%3E%3Cline%20x1%3D%2217%22%20y1%3D%2224%22%20x2%3D%2233%22%20y2%3D%2224%22%2F%3E%0A%3C%2Fsvg%3E",palette:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%205a20%2020%200%200%200%200%2040c3%200%204-2%204-4s-2-3-2-5%202-4%205-4h5c5%200%208-3%208-8C45%2013%2036%205%2025%205Z%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2223%22%20r%3D%222.4%22%2F%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2214%22%20r%3D%222.4%22%2F%3E%3Ccircle%20cx%3D%2231%22%20cy%3D%2213%22%20r%3D%222.4%22%2F%3E%0A%3C%2Fsvg%3E",papier:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M9%207h26v31a5%205%200%200%200%205%205H14a5%205%200%200%201-5-5V7Z%22%2F%3E%3Cpath%20d%3D%22M35%2017h5v21a5%205%200%200%201-5%205%22%2F%3E%3Cpath%20d%3D%22M15%2015h14M15%2022h14M15%2029h9%22%2F%3E%0A%3C%2Fsvg%3E",partly_cloudy:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%222.4%201.33%2042.85%2042.85%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.54%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2217%22%20cy%3D%2216%22%20r%3D%226.5%22%2F%3E%3Cline%20x1%3D%2227.0%22%20y1%3D%2216.0%22%20x2%3D%2230.5%22%20y2%3D%2216.0%22%2F%3E%3Cline%20x1%3D%2224.1%22%20y1%3D%2223.1%22%20x2%3D%2226.5%22%20y2%3D%2225.5%22%2F%3E%3Cline%20x1%3D%2217.0%22%20y1%3D%2226.0%22%20x2%3D%2217.0%22%20y2%3D%2229.5%22%2F%3E%3Cline%20x1%3D%229.9%22%20y1%3D%2223.1%22%20x2%3D%227.5%22%20y2%3D%2225.5%22%2F%3E%3Cline%20x1%3D%227.0%22%20y1%3D%2216.0%22%20x2%3D%223.5%22%20y2%3D%2216.0%22%2F%3E%3Cline%20x1%3D%229.9%22%20y1%3D%228.9%22%20x2%3D%227.5%22%20y2%3D%226.5%22%2F%3E%3Cline%20x1%3D%2217.0%22%20y1%3D%226.0%22%20x2%3D%2217.0%22%20y2%3D%222.5%22%2F%3E%3Cline%20x1%3D%2224.1%22%20y1%3D%228.9%22%20x2%3D%2226.5%22%20y2%3D%226.5%22%2F%3E%3Cpath%20transform%3D%22translate(10%2043)%20scale(0.9)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%0A%3C%2Fsvg%3E",paw:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cellipse%20cx%3D%2225%22%20cy%3D%2234%22%20rx%3D%229%22%20ry%3D%228%22%2F%3E%3Ccircle%20cx%3D%2211.5%22%20cy%3D%2224%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%2219.5%22%20cy%3D%2213.5%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%2230.5%22%20cy%3D%2213.5%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2224%22%20r%3D%224%22%2F%3E%0A%3C%2Fsvg%3E",pendent:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%204v12%22%2F%3E%3Cpath%20d%3D%22M11%2030a14%2014%200%200%201%2028%200Z%22%2F%3E%3Cpath%20d%3D%22M19%2036a6%206%200%200%200%2012%200%22%2F%3E%0A%3C%2Fsvg%3E",people:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2218%22%20cy%3D%2216%22%20r%3D%227%22%2F%3E%3Cpath%20d%3D%22M5%2042a13%2013%200%200%201%2026%200%22%2F%3E%3Ccircle%20cx%3D%2234%22%20cy%3D%2218%22%20r%3D%226%22%2F%3E%3Cpath%20d%3D%22M33%2030a12%2012%200%200%201%2012%2012%22%2F%3E%0A%3C%2Fsvg%3E",person:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2215%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M9%2044a16%2016%200%200%201%2032%200%22%2F%3E%0A%3C%2Fsvg%3E",phone:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2214%22%20y%3D%224%22%20width%3D%2222%22%20height%3D%2242%22%20rx%3D%224%22%2F%3E%3Cpath%20d%3D%22M22%2040h6%22%2F%3E%0A%3C%2Fsvg%3E",plant:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M14%2030h22l-3%2015H17Z%22%2F%3E%3Cpath%20d%3D%22M25%2030V17%22%2F%3E%3Cpath%20d%3D%22M25%2022c0-7-5-11-13-11%200%208%205%2011%2013%2011Z%22%2F%3E%3Cpath%20d%3D%22M25%2018c0-6%204-10%2011-10%200%207-4%2010-11%2010Z%22%2F%3E%0A%3C%2Fsvg%3E",play:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2220%22%2F%3E%3Cpath%20d%3D%22M21%2017l12%208-12%208Z%22%2F%3E%0A%3C%2Fsvg%3E",plug:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M18%206v10M32%206v10%22%2F%3E%3Cpath%20d%3D%22M12%2016h26v6a13%2013%200%200%201-26%200v-6Z%22%2F%3E%3Cpath%20d%3D%22M25%2035v9%22%2F%3E%0A%3C%2Fsvg%3E",pmd:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M20%205h10v6l4%207v22a4%204%200%200%201-4%204H20a4%204%200%200%201-4-4V18l4-7V5Z%22%2F%3E%3Cpath%20d%3D%22M16%2026h18M16%2034h18%22%2F%3E%0A%3C%2Fsvg%3E",pouring:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%221.81%202.53%2044.57%2044.57%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.60%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20transform%3D%22translate(6%2029)%20scale(1)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%3Cline%20x1%3D%2213%22%20y1%3D%2235%22%20x2%3D%2210%22%20y2%3D%2246%22%2F%3E%3Cline%20x1%3D%2219%22%20y1%3D%2235%22%20x2%3D%2216%22%20y2%3D%2246%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2235%22%20x2%3D%2222%22%20y2%3D%2246%22%2F%3E%3Cline%20x1%3D%2231%22%20y1%3D%2235%22%20x2%3D%2228%22%20y2%3D%2246%22%2F%3E%3Cline%20x1%3D%2237%22%20y1%3D%2235%22%20x2%3D%2234%22%20y2%3D%2246%22%2F%3E%0A%3C%2Fsvg%3E",power_off:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%208v16%22%2F%3E%3Cpath%20d%3D%22M15.5%2014a14%2014%200%201%200%2019%200%22%2F%3E%0A%3C%2Fsvg%3E",power_on:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%208v16%22%2F%3E%3Cpath%20d%3D%22M15.5%2014a14%2014%200%201%200%2019%200%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2240%22%20r%3D%222.2%22%20fill%3D%22%23fff%22%20stroke%3D%22none%22%2F%3E%0A%3C%2Fsvg%3E",printer:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M14%2018V6h22v12%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2218%22%20width%3D%2238%22%20height%3D%2217%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M14%2029h22v15H14Z%22%2F%3E%3Ccircle%20cx%3D%2238%22%20cy%3D%2224%22%20r%3D%221.4%22%2F%3E%0A%3C%2Fsvg%3E",radar:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2219%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2211%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%222.5%22%2F%3E%3Cpath%20d%3D%22M25%2025l13-13%22%2F%3E%0A%3C%2Fsvg%3E",rain:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%222.81%203.53%2042.57%2042.57%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.53%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20transform%3D%22translate(6%2030)%20scale(1)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%3Cline%20x1%3D%2216%22%20y1%3D%2236%22%20x2%3D%2213.5%22%20y2%3D%2245%22%2F%3E%3Cline%20x1%3D%2224%22%20y1%3D%2236%22%20x2%3D%2221.5%22%20y2%3D%2245%22%2F%3E%3Cline%20x1%3D%2232%22%20y1%3D%2236%22%20x2%3D%2229.5%22%20y2%3D%2245%22%2F%3E%0A%3C%2Fsvg%3E",rest:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M18%2013l-2-6h18l-2%206%22%2F%3E%3Cpath%20d%3D%22M12%2013h26l-3%2030H15Z%22%2F%3E%3Cpath%20d%3D%22M20%2021v15M25%2021v15M30%2021v15%22%2F%3E%0A%3C%2Fsvg%3E",robot:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%229%22%20y%3D%2215%22%20width%3D%2232%22%20height%3D%2225%22%20rx%3D%225%22%2F%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%2227%22%20r%3D%222.6%22%2F%3E%3Ccircle%20cx%3D%2231%22%20cy%3D%2227%22%20r%3D%222.6%22%2F%3E%3Cpath%20d%3D%22M25%2015V9%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%227%22%20r%3D%222%22%2F%3E%3Cpath%20d%3D%22M9%2025H5v8h4M41%2025h4v8h-4%22%2F%3E%3Cpath%20d%3D%22M20%2034h10%22%2F%3E%0A%3C%2Fsvg%3E",router:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%2228%22%20width%3D%2240%22%20height%3D%2212%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M12%2028l-3-14M38%2028l3-14%22%2F%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%2234%22%20r%3D%221.4%22%2F%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%2234%22%20r%3D%221.4%22%2F%3E%3Cpath%20d%3D%22M30%2034h8%22%2F%3E%0A%3C%2Fsvg%3E",search:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2221%22%20cy%3D%2221%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M31.5%2031.5L44%2044%22%2F%3E%0A%3C%2Fsvg%3E",sensor:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2217%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%225%22%2F%3E%0A%3C%2Fsvg%3E",server:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%227%22%20y%3D%226%22%20width%3D%2236%22%20height%3D%2216%22%20rx%3D%223%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2228%22%20width%3D%2236%22%20height%3D%2216%22%20rx%3D%223%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2214%22%20r%3D%221.3%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2236%22%20r%3D%221.3%22%2F%3E%3Cline%20x1%3D%2222%22%20y1%3D%2214%22%20x2%3D%2236%22%20y2%3D%2214%22%2F%3E%3Cline%20x1%3D%2222%22%20y1%3D%2236%22%20x2%3D%2236%22%20y2%3D%2236%22%2F%3E%0A%3C%2Fsvg%3E",shapes:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2215%22%20cy%3D%2215%22%20r%3D%229%22%2F%3E%3Crect%20x%3D%2227%22%20y%3D%2227%22%20width%3D%2217%22%20height%3D%2217%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M35%205l9%2015H26Z%22%2F%3E%3Cpath%20d%3D%22M6%2044l9-15%209%2015Z%22%2F%3E%0A%3C%2Fsvg%3E",shield:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%205l16%206v12c0%2011-7%2018-16%2022-9-4-16-11-16-22V11Z%22%2F%3E%3Cpath%20d%3D%22M18%2025l5%205%209-10%22%2F%3E%0A%3C%2Fsvg%3E",shower:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M10%2045V11a6%206%200%200%201%206-6h6a6%206%200%200%201%206%206v2%22%2F%3E%3Cpath%20d%3D%22M20%2021a8%208%200%200%201%2016%200Z%22%2F%3E%3Cpath%20d%3D%22M22%2027l-1%203M28%2027v3M34%2027l1%203M24%2035l-1%203M32%2035l1%203%22%2F%3E%0A%3C%2Fsvg%3E",smoke:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M7%2016h36l-4%207H11Z%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2219.5%22%20r%3D%221.3%22%2F%3E%3Cpath%20d%3D%22M14%2031c2%202%202%204%200%206s-2%204%200%206M25%2031c2%202%202%204%200%206s-2%204%200%206M36%2031c2%202%202%204%200%206s-2%204%200%206%22%2F%3E%0A%3C%2Fsvg%3E",snow:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%223.15%202.67%2041.89%2041.89%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.51%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20transform%3D%22translate(6%2030)%20scale(1)%22%20d%3D%22M6%200h24a8%208%200%200%200%201.2-15.9A11.5%2011.5%200%200%200%209.4-18.6%209%209%200%200%200%206%200Z%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2241%22%20r%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2241%22%20r%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%2234%22%20cy%3D%2241%22%20r%3D%221.6%22%2F%3E%0A%3C%2Fsvg%3E",snowflake:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%205v40M7.7%2015l34.6%2020M7.7%2035l34.6-20%22%2F%3E%3Cpath%20d%3D%22M20%208l5%205%205-5M20%2042l5-5%205%205%22%2F%3E%0A%3C%2Fsvg%3E",sofa:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M10%2022v-6a5%205%200%200%201%205-5h20a5%205%200%200%201%205%205v6%22%2F%3E%3Cpath%20d%3D%22M5%2026a4%204%200%200%201%208%200v4h24v-4a4%204%200%200%201%208%200v12H5Z%22%2F%3E%3Cpath%20d%3D%22M9%2038v5M41%2038v5%22%2F%3E%0A%3C%2Fsvg%3E",solar:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M9%2020h32l5%2019H4Z%22%2F%3E%3Cpath%20d%3D%22M6.5%2029.5h37M19%2020l-2%2019M31%2020l2%2019%22%2F%3E%3Cpath%20d%3D%22M25%2039v6M18%2045h14%22%2F%3E%3Cpath%20d%3D%22M25%205v6M15%208l3%204M35%208l-3%204%22%2F%3E%0A%3C%2Fsvg%3E",sparkles:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M21%206l3.2%209.8L34%2019l-9.8%203.2L21%2032l-3.2-9.8L8%2019l9.8-3.2Z%22%2F%3E%3Cpath%20d%3D%22M37%2029l1.8%205.2L44%2036l-5.2%201.8L37%2043l-1.8-5.2L30%2036l5.2-1.8Z%22%2F%3E%0A%3C%2Fsvg%3E",speaker:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2211%22%20y%3D%224%22%20width%3D%2228%22%20height%3D%2242%22%20rx%3D%224%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2231%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2231%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2213%22%20r%3D%223%22%2F%3E%0A%3C%2Fsvg%3E",spot:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M8%208h34%22%2F%3E%3Cpath%20d%3D%22M17%208v10a8%208%200%200%200%2016%200V8%22%2F%3E%3Cpath%20d%3D%22M25%2031v7M16%2030l-4%206M34%2030l4%206%22%2F%3E%0A%3C%2Fsvg%3E",stairs:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%2044h10v-9h10v-9h10v-9h10%22%2F%3E%3Cpath%20d%3D%22M5%2044h40V17%22%2F%3E%0A%3C%2Fsvg%3E",star:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25.0%206.5L30.0%2019.6L44.0%2020.3L33.1%2029.1L36.8%2042.7L25.0%2035.0L13.2%2042.7L16.9%2029.1L6.0%2020.3L20.0%2019.6Z%22%2F%3E%0A%3C%2Fsvg%3E",sun:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%225.4%205.4%2039.2%2039.2%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.41%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%229%22%2F%3E%3Cline%20x1%3D%2238.5%22%20y1%3D%2225.0%22%20x2%3D%2243.5%22%20y2%3D%2225.0%22%2F%3E%3Cline%20x1%3D%2234.5%22%20y1%3D%2234.5%22%20x2%3D%2238.1%22%20y2%3D%2238.1%22%2F%3E%3Cline%20x1%3D%2225.0%22%20y1%3D%2238.5%22%20x2%3D%2225.0%22%20y2%3D%2243.5%22%2F%3E%3Cline%20x1%3D%2215.5%22%20y1%3D%2234.5%22%20x2%3D%2211.9%22%20y2%3D%2238.1%22%2F%3E%3Cline%20x1%3D%2211.5%22%20y1%3D%2225.0%22%20x2%3D%226.5%22%20y2%3D%2225.0%22%2F%3E%3Cline%20x1%3D%2215.5%22%20y1%3D%2215.5%22%20x2%3D%2211.9%22%20y2%3D%2211.9%22%2F%3E%3Cline%20x1%3D%2225.0%22%20y1%3D%2211.5%22%20x2%3D%2225.0%22%20y2%3D%226.5%22%2F%3E%3Cline%20x1%3D%2234.5%22%20y1%3D%2215.5%22%20x2%3D%2238.1%22%20y2%3D%2211.9%22%2F%3E%0A%3C%2Fsvg%3E",swap:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M17%2042V8M8%2017l9-9%209%209M33%208v34M24%2033l9%209%209-9%22%2F%3E%0A%3C%2Fsvg%3E",thermometer:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M20%2030V9a5%205%200%200%201%2010%200v21a9%209%200%201%201-10%200Z%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2237%22%20r%3D%223.2%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2234%22%20x2%3D%2225%22%20y2%3D%2216%22%2F%3E%0A%3C%2Fsvg%3E",timer:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2228%22%20r%3D%2217%22%2F%3E%3Cpath%20d%3D%22M25%2028V18M20%205h10M25%205v6M39%2013l3-3%22%2F%3E%0A%3C%2Fsvg%3E",toilet:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%2210%22%20y%3D%225%22%20width%3D%2211%22%20height%3D%2217%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2022h34c0%207-5%2012-13%2013l1%209H17l1-9c-6-1-10-6-10-13Z%22%2F%3E%0A%3C%2Fsvg%3E",trash:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cline%20x1%3D%228%22%20y1%3D%2212%22%20x2%3D%2242%22%20y2%3D%2212%22%2F%3E%3Cpath%20d%3D%22M19%2012V8h12v4%22%2F%3E%3Cpath%20d%3D%22M11.5%2012l2.3%2032h22.4l2.3-32%22%2F%3E%3Cline%20x1%3D%2220%22%20y1%3D%2219%22%20x2%3D%2220.8%22%20y2%3D%2238%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%2219%22%20x2%3D%2225%22%20y2%3D%2238%22%2F%3E%3Cline%20x1%3D%2230%22%20y1%3D%2219%22%20x2%3D%2229.2%22%20y2%3D%2238%22%2F%3E%0A%3C%2Fsvg%3E",tree:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M17%2035a9%209%200%200%201-2.5-17.6%2011%2011%200%200%201%2021%200A9%209%200%200%201%2033%2035Z%22%2F%3E%3Cpath%20d%3D%22M25%2045V26M25%2032l-5-4M25%2029l5-4%22%2F%3E%0A%3C%2Fsvg%3E",tv:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%228%22%20width%3D%2242%22%20height%3D%2228%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M17%2044h16M25%2036v8%22%2F%3E%0A%3C%2Fsvg%3E",update:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M40%2022A15%2015%200%200%200%2012.5%2015M10%2028a15%2015%200%200%200%2027.5%207%22%2F%3E%3Cpath%20d%3D%22M12%206v9.5h9.5M38%2044v-9.5h-9.5%22%2F%3E%0A%3C%2Fsvg%3E",vacuum:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Ccircle%20cx%3D%2225%22%20cy%3D%2225%22%20r%3D%2219%22%2F%3E%3Cpath%20d%3D%22M12%2017a16%2016%200%200%201%2026%200%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2228%22%20r%3D%223%22%2F%3E%0A%3C%2Fsvg%3E",wall_light:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%226%22%20y%3D%2216%22%20width%3D%227%22%20height%3D%2220%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M13%2030h11a4%204%200%200%200%204-4v-5%22%2F%3E%3Cpath%20d%3D%22M22%207h12l6%2014H16Z%22%2F%3E%0A%3C%2Fsvg%3E",washing_machine:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%229%22%20y%3D%225%22%20width%3D%2232%22%20height%3D%2240%22%20rx%3D%223%22%2F%3E%3Cline%20x1%3D%229%22%20y1%3D%2213%22%20x2%3D%2241%22%20y2%3D%2213%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%229%22%20r%3D%221.3%22%2F%3E%3Cline%20x1%3D%2223%22%20y1%3D%229%22%20x2%3D%2235%22%20y2%3D%229%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2229%22%20r%3D%2210%22%2F%3E%3Cpath%20d%3D%22M17.5%2030c2.5-2.5%205-2.5%207.5%200s5%202.5%207.5%200%22%2F%3E%0A%3C%2Fsvg%3E",water:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M25%205C17%2015%2011%2023%2011%2030a14%2014%200%200%200%2028%200c0-7-6-15-14-25Z%22%2F%3E%3Cpath%20d%3D%22M18%2031a7%207%200%200%200%207%207%22%2F%3E%0A%3C%2Fsvg%3E",wind:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%223.9%204.65%2040.7%2040.7%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.47%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M5%2018h26a4.5%204.5%200%201%200-4.5-4.5%22%2F%3E%3Cpath%20d%3D%22M5%2026h34a4.5%204.5%200%201%201-4.5%204.5%22%2F%3E%3Cpath%20d%3D%22M5%2034h18a3.5%203.5%200%201%201-3.5%203.5%22%2F%3E%0A%3C%2Fsvg%3E",window:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%222%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%225%22%20x2%3D%2225%22%20y2%3D%2245%22%2F%3E%3Cline%20x1%3D%225%22%20y1%3D%2225%22%20x2%3D%2245%22%20y2%3D%2225%22%2F%3E%0A%3C%2Fsvg%3E",window_open:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.80%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M25%205v40%22%2F%3E%3Cpath%20d%3D%22M25%209l12%206v26l-12%204%22%2F%3E%0A%3C%2Fsvg%3E"};var wa=new URL("./",import.meta.url),ie=t=>Sn[t]||Sn.sparkles,xa=Object.keys(Sn),Qe="",qe="ydkn-dashboard"+Qe,Qt="0.1.0",gt=t=>(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""),H=t=>t.split(".")[0],S=t=>{let e=parseFloat(t);return Number.isFinite(e)?e:null},I=t=>!!t&&["on","open","playing","heating","cooling","home"].includes(t.state),q=t=>!t||t.state==="unavailable"||t.state==="unknown";var ya=(t=new Date().getHours())=>t<6?n("Good night"):t<12?n("Good morning"):t<18?n("Good afternoon"):n("Good evening"),jn=864e5;function W(t){if(!t)return"";let e=new Date(t),i=new Date,o=i-e,r=e.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}));return o<6e4?n("now"):o<36e5?n("{n} min ago",{n:Math.round(o/6e4)}):e.toDateString()===i.toDateString()?r:o<2*jn?n("yesterday {t}",{t:r}):o<7*jn?n("{n} days ago",{n:Math.round(o/jn)}):e.toLocaleDateString(R(),{day:"numeric",month:"short"})}function ka(t){let e=new Date(t);if(isNaN(e))return null;let i=new Date;return i.setHours(0,0,0,0),e.setHours(0,0,0,0),Math.round((e-i)/jn)}function xe(t){if(!t)return"";let e=new Date(t),i=Date.now()-e;return i<6e4?n("just now"):i<36e5?n("{n} min ago",{n:Math.round(i/6e4)}):n("since {t}",{t:W(t)})}var Ft=()=>new Date().toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}));function zi(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var sl=["button","input_button","scene","event","notify"],He=t=>sl.includes(H(t.id))?t.state?.state==="unavailable":q(t.state);var ll=["door","garage_door","opening","garage"],cl=["window"],dl=["motion","occupancy","presence"],pl=["carbon_dioxide","volatile_organic_compounds","volatile_organic_compounds_parts","pm25","pm10","pm1","aqi","nitrogen_dioxide","ozone"],ul=/(was|wash|droger|dryer|vaatwas|dish|oven|koffie|coffee|magnetron|microwave|airfryer|stofzuig|pomp|pump|boiler|warmtepomp|heatpump)/i;function hl(t){let e=new Map;for(let[i,o]of Object.entries(t.entities||{})){if(o.hidden||o.disabled)continue;let r=o.area_id||o.device_id&&t.devices?.[o.device_id]?.area_id;r&&(e.has(r)||e.set(r,[]),e.get(r).push({id:i,reg:o,state:t.states[i]}))}return e}function ml(t){let e=t.attributes||{},i=String(e.Sort_date??"");if(/^\d{8}$/.test(i))return`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6,8)}`;for(let o of[e.Sorted_date,e.date,t.state]){if(!o)continue;let r=String(o).match(/(\d{1,2})-(\d{1,2})-(\d{4})/);if(r)return`${r[3]}-${r[2].padStart(2,"0")}-${r[1].padStart(2,"0")}`;if(!isNaN(new Date(o)))return String(o).slice(0,10)}return null}var gl=t=>t.reg.translation_key==="operation_state"||/_operation_state$/.test(t.id);function fl(t,e={},i={}){let o={lights:[],switches:[],strips:[],media:[],covers:[],climate:[],fans:[],locks:[],vacuums:[],humidifiers:[],scenes:[],cameras:[],appliances:[],power:[],opstate:[],doors:[],windows:[],motion:[],temp:[],hum:[],battery:[],air:[],other:[],values:[],all:t};for(let s of t){let l=H(s.id),c=s.state?.attributes?.device_class,p=s.reg.entity_category;if(s.added&&l==="sensor"&&o.values.push(s),p==="diagnostic"||p==="config"){c==="battery"&&o.battery.push(s);continue}if(l==="light")o.lights.push(s);else if(l==="switch"||l==="input_boolean")o.switches.push(s);else if(l==="fan")o.fans.push(s);else if(l==="lock")o.locks.push(s);else if(l==="vacuum")o.vacuums.push(s);else if(l==="humidifier")o.humidifiers.push(s);else if(l==="scene")o.scenes.push(s);else if(l==="camera")o.cameras.push(s);else if(l==="media_player")o.media.push(s);else if(l==="cover")o.covers.push(s);else if(l==="climate")o.climate.push(s);else if(l==="binary_sensor"){let u=e.cards?.[s.id]?.kind;(u?u==="door":ll.includes(c))?o.doors.push(s):(u?u==="window":cl.includes(c))?o.windows.push(s):(u?u==="motion":dl.includes(c))?o.motion.push(s):o.other.push(s)}else l==="sensor"&&(c==="temperature"?o.temp.push(s):c==="humidity"?o.hum.push(s):c==="battery"?o.battery.push(s):c==="power"||s.state?.attributes?.unit_of_measurement==="W"?o.power.push(s):pl.includes(c)?o.air.push(s):gl(s)&&o.opstate.push(s))}for(let s of o.power){let l=s.reg.device_id;if(!l)continue;let c=o.switches.find(h=>h.reg.device_id===l),p=(s.state?.attributes?.friendly_name||"")+" "+(c?.state?.attributes?.friendly_name||"");if(!c&&!ul.test(p)||o.appliances.some(h=>h.device===l))continue;let u=!!e.cards?.[(c||s).id]?.noAppliance;u&&!c||(o.appliances.push({id:"device:"+l,device:l,key:(c||s).id,power:s,switch:c||null,plain:u}),c&&(o.switches=o.switches.filter(h=>h!==c)))}for(let s of[...o.switches]){let l=e.cards?.[s.id]?.power,c=l&&i.states[l];if(!c)continue;let p=s.reg.device_id||s.id;o.appliances.some(u=>u.key===s.id)||(o.appliances.push({id:"device:"+p,device:s.reg.device_id||null,key:s.id,power:{id:l,state:c,reg:i.entities?.[l]||{}},switch:s,plain:!!e.cards?.[s.id]?.noAppliance}),o.switches=o.switches.filter(u=>u!==s))}for(let s of o.opstate){let l=s.reg.device_id;if(!l)continue;let c=t.filter(w=>w.reg.device_id===l),p=(w,D)=>c.find(F=>F.reg.translation_key===w||D.test(F.id))||null,u=o.switches.filter(w=>w.reg.device_id===l),h=u.find(w=>w.reg.translation_key==="power"||/_power$/.test(w.id))||null;if(e.cards?.[(h||s).id]?.noAppliance)continue;let f={op:s,progress:p("program_progress",/_program(me)?_progress$/),finish:p("program_finish_time",/_program(me)?_finish_time$/),door:p("door",/^sensor\..*_door$/),program:p("active_program",/^select\..*_active_program(me)?$/),stop:p("stop_program",/^button\..*_stop_program(me)?$/),extra:u.filter(w=>w!==h),flags:o.other.filter(w=>w.reg.device_id===l)},y=o.appliances.find(w=>w.device===l);y?Object.assign(y,f):o.appliances.push({id:"device:"+l,device:l,key:(h||s).id,power:null,switch:h,...f}),o.switches=o.switches.filter(w=>!u.includes(w))}let r=new Map;for(let s of o.switches)s.reg.device_id&&H(s.id)==="switch"&&(r.has(s.reg.device_id)||r.set(s.reg.device_id,[]),r.get(s.reg.device_id).push(s));for(let[s,l]of r)l.length>=2&&(o.strips.push({id:"device:"+s,device:s,switches:l}),o.switches=o.switches.filter(c=>!l.includes(c)));let a=new Set([...o.lights,...o.switches,...o.media,...o.covers,...o.climate,...o.fans,...o.locks,...o.vacuums,...o.humidifiers,...o.cameras].map(s=>s.reg.device_id));for(let s of[...o.appliances,...o.strips])a.add(s.device);return o.details=o.other.filter(s=>s.reg.device_id&&a.has(s.reg.device_id)),o.other=o.other.filter(s=>!o.details.includes(s)),o}var $a=t=>{let e=t.map(i=>S(i.state?.state)).filter(i=>i!=null);return e.length?e.reduce((i,o)=>i+o,0)/e.length:null},bl=t=>t.map(e=>e.state).filter(Boolean).sort((e,i)=>new Date(i.last_changed)-new Date(e.last_changed))[0],Da=(t,e)=>(t.devices?.[t.entities?.[e]?.device_id]?.name||"").toLowerCase().replace(/[^a-z0-9]/g,"");function vl(t,e,i,o){let r=Object.keys(t.states).filter(s=>s.startsWith("media_player.")&&!t.entities?.[s]?.hidden&&!o.has(s)),a=[];for(let s of e){let l=Da(t,s.id),c=l.length>3?r.filter(h=>h!==s.id&&Da(t,h)===l&&!(o.has(s.id)&&e.some(f=>f.id===h))):[];if(a.find(h=>h.linked.includes(s.id)))continue;let u=i.cards?.[s.id]?.link;a.push({...s,linked:[...new Set([...c,...u&&u!==s.id?[u]:[]])]})}return a}function Tn(t,e){let i=hl(t),r=Object.values(t.areas||{}).map(s=>{let l=i.get(s.area_id)||[],c=(e.pages?.[s.area_id]?.add||[]).filter(f=>t.states[f]&&!l.some(y=>y.id===f)).map(f=>({id:f,reg:t.entities?.[f]||{},state:t.states[f],added:!0})),p=fl([...l,...c],e,t);p.media=vl(t,p.media,e,new Set(e.pages?.[s.area_id]?.add||[]));let u=gt(s.name),h=e.pages?.[s.area_id]||{};return{id:s.area_id,name:h.title||s.name,slug:u,floor:s.floor_id||null,image:h.image||s.picture||(e.roomImage||"").replace("{slug}",u),images:h.image||s.picture||!e.roomImage?null:[...new Set([u,gt(s.area_id)])].map(f=>e.roomImage.replace("{slug}",f)),ents:p,temp:$a(p.temp),hum:$a(p.hum),motion:bl(p.motion),motionOn:p.motion.filter(f=>!e.home?.bannerSensors||e.home.bannerSensors.includes(f.id)).some(f=>I(f.state)),lightsOn:p.lights.filter(f=>I(f.state)).length}}),a=e.rooms;if(Array.isArray(a))r=a.map(s=>{let l=typeof s=="string"?s:s.area,c=r.find(p=>p.id===l||p.slug===l||p.name===l);return c&&typeof s=="object"&&(s.image&&(c.image=s.image,c.images=null),s.name&&(c.name=s.name)),c}).filter(Boolean);else{let s=new Set(e.excludeAreas||[]),l=p=>{let u=p.ents,h=f=>!He(f);return u.lights.some(h)||u.switches.some(h)||u.motion.some(h)||u.strips.some(f=>f.switches.some(h))||u.appliances.some(f=>f.power&&!f.op&&!He(f.power))},c=p=>p.ents.all.some(u=>u.added)||(e.pages?.[p.id]?.add||[]).length>0||(e.pages?.[p.id]?.keep||[]).length>0||[...e.groups||[],...e.graphs||[],...e.templates||[]].some(u=>u.room===p.id||u.room===p.slug);r=r.filter(p=>!s.has(p.id)&&!s.has(p.slug)&&(l(p)||c(p))).sort((p,u)=>p.name.localeCompare(u.name,R())),e.maxRooms&&(r=r.slice(0,e.maxRooms))}return r}var Si=(t,e,i)=>e&&t.states[e]?t.states[e]:i&&Object.values(t.states).find(o=>H(o.entity_id)===i)||null;function _a(t,e,i,o=[]){let r=e.home||{},a=i.flatMap(g=>g.ents.all.map(v=>({...v,room:g}))),s=a.filter(g=>H(g.id)==="light"&&!g.reg.entity_category),l=i.flatMap(g=>g.ents.doors.map(v=>({...v,room:g}))),c=i.flatMap(g=>g.ents.windows.map(v=>({...v,room:g}))),p=Object.values(t.states).filter(g=>H(g.entity_id)==="person"),u=r.lowBattery??20,h=[];for(let g of a)He(g)&&!g.reg.entity_category&&H(g.id)!=="sensor"&&H(g.id)!=="binary_sensor"&&h.push({kind:"unavailable",id:g.id,name:g.state?.attributes?.friendly_name||g.reg.name||g.id,room:g.room,since:g.state?.last_changed,text:n("unavailable"),icon:"mdi:lan-disconnect"});for(let g of i)for(let v of g.ents.battery){let $=S(v.state?.state);$!=null&&$<=u&&h.push({kind:"battery",id:v.id,name:(v.state?.attributes?.friendly_name||v.id).replace(/ batter(y|ij)/i,""),room:g,value:$,text:n("battery {n}%",{n:$}),icon:"mdi:battery-20"})}for(let g of o)h.push({kind:"notification",id:g.notification_id,name:g.title||n("Notice"),text:(g.message||"").replace(/\s+/g," ").slice(0,80),icon:"mdi:bell-outline",since:g.created_at});for(let g of Object.values(t.states))H(g.entity_id)==="update"&&g.state==="on"&&!(g.attributes.skipped_version&&g.attributes.skipped_version===g.attributes.latest_version)&&h.push({kind:"update",id:g.entity_id,name:g.attributes.title||(g.attributes.friendly_name||g.entity_id).replace(/ update$/i,""),text:n("update {v}",{v:g.attributes.latest_version||""}).trim(),icon:"mdi:update",since:g.last_changed});for(let g of Object.values(t.states))H(g.entity_id)==="automation"&&g.state==="unavailable"&&h.push({kind:"automation",id:g.entity_id,name:g.attributes.friendly_name||g.entity_id,text:n("automation failed"),icon:"mdi:robot-dead-outline",since:g.last_changed});let f=(r.waste||[]).map(g=>{let v=t.states[g.entity];if(!v)return null;let $=ml(v),A=$?ka($):S(v.attributes?.Days_until)??null;return{label:g.label||v.attributes.friendly_name,state:v.state,date:$,days:A,entity:g.entity}}).filter(Boolean).sort((g,v)=>(g.days??99)-(v.days??99)),y=r.scenes?r.scenes.map(g=>t.states[g]).filter(Boolean):Object.values(t.states).filter(g=>H(g.entity_id)==="scene").slice(0,4),w=i.map(g=>g.temp).filter(g=>g!=null),D=i.map(g=>g.hum).filter(g=>g!=null),F=r.energy||{};return{calendars:r.calendars||Object.values(t.states).filter(g=>H(g.entity_id)==="calendar").map(g=>g.entity_id),appliances:(r.appliances||[]).filter(g=>g.power),sun:t.states["sun.sun"]||null,persons:p,home:p.filter(g=>g.state==="home").length,alarm:Si(t,r.alarm,"alarm_control_panel"),climate:Si(t,r.climate,"climate"),weather:Si(t,r.weather,"weather"),temp:r.temperature?S(t.states[r.temperature]?.state):w.length?w.reduce((g,v)=>g+v,0)/w.length:null,hum:r.humidity?S(t.states[r.humidity]?.state):D.length?D.reduce((g,v)=>g+v,0)/D.length:null,lights:s,lightsOn:s.filter(g=>I(g.state)),doors:l,doorsOpen:l.filter(g=>I(g.state)),windows:c,windowsOpen:c.filter(g=>I(g.state)),motion:i.filter(g=>g.motionOn),attention:h,waste:f,scenes:y,energy:{power:t.states[F.power],today:t.states[F.today],returned:t.states[F.returned],gas:t.states[F.gas]}}}var Ee=(t,e)=>{let i=t.devices?.[e];return i&&(i.name_by_user||i.name)||e},ge=(t,e)=>e.state?.attributes?.friendly_name||e.reg?.name||t.states[e.id]?.attributes?.friendly_name||e.id;async function Fa(t,e,i=2,o=null){if(!e?.length)return[];let r=o||new Date;o||r.setHours(0,0,0,0);let a=new Date(r.getTime()+i*864e5);try{let s=await t.callWS({type:"call_service",domain:"calendar",service:"get_events",service_data:{start_date_time:r.toISOString(),end_date_time:a.toISOString()},target:{entity_id:e},return_response:!0}),l=[],c=p=>p.includes("T")?new Date(p):new Date(+p.slice(0,4),+p.slice(5,7)-1,+p.slice(8,10));for(let[p,u]of Object.entries(s?.response||{}))for(let h of u.events||[])l.push({...h,cal:p,start:c(h.start),end:c(h.end),allDay:!h.start.includes("T")});return l.sort((p,u)=>p.start-u.start)}catch(s){return console.warn("[ydkn-dashboard] calendar.get_events failed",s),[]}}var Aa=t=>{let e=new Date;e.setHours(0,0,0,0);let i=t.start>=e&&t.start<new Date(e.getTime()+864e5)?n("Today"):t.start<new Date(e.getTime()+2*864e5)?n("Tomorrow"):t.start.toLocaleDateString(R(),{weekday:"long"});return t.allDay?`${i} \xB7 ${n("all day")}`:`${i} \xB7 ${t.start.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}))}`},On=t=>t.find(e=>e.end>new Date)||null,Ca=new Map,wl=t=>t.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}));function At(t,e,i=5){return e.op?yl(t,e):xl(t,{power:e.power.id,entity:e.switch?.id,threshold:i})}function xl(t,e){let i=S(t.states[e.power]?.state),o=e.threshold??5,r=e.entity?t.states[e.entity]:null;if(i==null)return{st:"unknown",label:n("No reading"),power:null};let a=Ca.get(e.power)||{running:!1,doneAt:null},s=i>o;return s?(a.running=!0,a.doneAt=null):a.running&&(a.running=!1,a.doneAt=new Date),Ca.set(e.power,a),r&&r.state==="off"?{st:"off",label:n("Off"),power:i}:s?{st:"running",label:n("Busy \xB7 {w} W",{w:Math.round(i)}),power:i}:a.doneAt&&Date.now()-a.doneAt<(e.doneMinutes??120)*6e4?{st:"done",label:n("Done \xB7 {t}",{t:W(a.doneAt.toISOString())}),power:i,doneAt:a.doneAt}:{st:"idle",label:n("Standby"),power:i}}function yl(t,e){let i=t.states[e.op.id],o=e.switch?t.states[e.switch.id]:null,r=e.power?S(t.states[e.power.id]?.state):null,a=String(i?.state??"").split(".").pop().toLowerCase(),s=e.progress?S(t.states[e.progress.id]?.state):null,l=e.finish&&!q(t.states[e.finish.id])?new Date(t.states[e.finish.id].state):null,c=l&&!isNaN(l)&&l>Date.now()?l:null,p={power:r,progress:s,end:c};if(o?.state==="off"||a==="inactive"||a==="off")return{...p,st:"off",label:n("Off")};switch(a){case"run":return{...p,st:"running",label:s!=null?n("Busy \xB7 {n}%",{n:Math.round(s)}):n("Busy\u2026")};case"aborting":return{...p,st:"running",label:n("Stopping\u2026")};case"delayedstart":return{...p,st:"waiting",label:n("Delayed start")};case"pause":return{...p,st:"waiting",label:n("Paused")};case"actionrequired":return{...p,st:"alert",label:n("Action needed")};case"error":return{...p,st:"alert",label:n("Fault")};case"finished":return{...p,st:"done",label:n("Done \xB7 {t}",{t:W(i.last_changed)}),doneAt:new Date(i.last_changed)};case"ready":return{...p,st:"idle",label:n("On")}}return q(i)?{...p,st:"unknown",label:n("Offline")}:{...p,st:"idle",label:t.formatEntityState?.(i)??i.state}}var Pn=t=>t.end?n("done at {t}",{t:wl(t.end)}):"";async function Ln(t,e,i=24){let o=new Date(Date.now()-i*36e5);try{return((await t.callWS({type:"history/history_during_period",start_time:o.toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0}))?.[e]||[]).map(a=>({s:a.s,t:new Date((a.lu||a.lc)*1e3)})).reverse()}catch(r){return console.warn("[ydkn-dashboard] history failed",r),null}}var ji=(t,e)=>{if(t==null)return d`<div class="sub">${n("No history available")}</div>`;let i=t.filter(r=>r.s==="on").slice(0,20);if(!i.length)return d`<div class="sub">${n("Nothing happened in the last 24 hours")}</div>`;let o=e==="motion"?n("Motion"):n("Open");return d`<ul class="tl">${i.map(r=>d`<li><span>${r.t.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}))}</span><b>${o}</b><small>${W(r.t.toISOString())}</small></li>`)}</ul>`},Ea=`
  .tl{list-style:none;margin-top:16px;display:flex;flex-direction:column;gap:3px;max-height:40vh;overflow:auto;scrollbar-width:none}
  .tl li{display:grid;grid-template-columns:52px 1fr max-content;gap:10px;align-items:center;padding:9px 12px;border-radius:var(--r-sm);background:rgba(255,255,255,.07);font-size:13px}
  .tl li span{font-weight:700}
  .tl li small{opacity:.6;font-size:11px}
`;async function Et(t,e,i=1){let o=new Date(Date.now()-i*36e5);try{let r=await t.callWS({type:"history/history_during_period",start_time:o.toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),a={};for(let s of e)a[s]=(r?.[s]||[]).map(l=>({t:(l.lu||l.lc)*1e3,v:S(l.s)})).filter(l=>l.v!=null);return a}catch(r){return console.warn("[ydkn-dashboard] history failed",r),{}}}var In=(t,e=160,i=30)=>{if(!t||t.length<2)return mt`<svg viewBox="0 0 ${e} ${i}" preserveAspectRatio="none"><line x1="0" y1="${i-1}" x2="${e}" y2="${i-1}" stroke="rgba(255,255,255,.3)" stroke-width="1"/></svg>`;let o=t[0].t,r=t[t.length-1].t||o+1,a=Math.max(...t.map(l=>l.v),1e-4),s=t.map(l=>`${((l.t-o)/(r-o||1)*e).toFixed(1)},${(i-2-l.v/a*(i-4)).toFixed(1)}`);return mt`<svg viewBox="0 0 ${e} ${i}" preserveAspectRatio="none"><polygon points="0,${i} ${s.join(" ")} ${e},${i}" fill="rgba(255,255,255,.15)"/><polyline class="draw" pathLength="1" points=${s.join(" ")} fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`},Ma=t=>({inS:t.find(e=>/(_in_|_in$|download|rx|received|ontvangen)/i.test(e.entity_id+" "+(e.attributes.friendly_name||"")))||null,outS:t.find(e=>/(_out_|_out$|upload|tx|sent|verzonden)/i.test(e.entity_id+" "+(e.attributes.friendly_name||"")))||null});async function za(t,e,i=30){let o=new Date(Date.now()-i*864e5);try{let r=await t.callWS({type:"recorder/statistics_during_period",start_time:o.toISOString(),statistic_ids:e,period:"day",types:["mean"]}),a={};for(let s of e){let l=(r?.[s]||[]).map(y=>({d:new Date(y.start).getTime()/864e5,v:S(y.mean)})).filter(y=>y.v!=null);if(l.length<3)continue;let c=l.length,p=l.reduce((y,w)=>y+w.d,0)/c,u=l.reduce((y,w)=>y+w.v,0)/c,h=l.reduce((y,w)=>y+(w.d-p)*(w.v-u),0)/(l.reduce((y,w)=>y+(w.d-p)**2,0)||1),f=l[c-1].v;a[s]=h<-.03?{days:Math.round(f/-h),slope:h}:{days:null,slope:h}}return a}catch(r){return console.warn("[ydkn-dashboard] statistics failed",r),{}}}var Sa=t=>t?t.days==null?n("Stable"):t.days>365?n("> 1 year"):t.days<=1?n("Almost empty"):n("~{n} days left",{n:t.days}):"",Mt=t=>(t.config.modes||[]).filter(e=>e.entity&&t.hass.states[e.entity]).map(e=>({...e,s:t.hass.states[e.entity],on:I(t.hass.states[e.entity])})),ja=(t,e)=>t.call(H(e.entity)==="input_boolean"?"input_boolean":"homeassistant","toggle",{entity_id:e.entity}),Ta=`
  .card.net{isolation:isolate}
  .card.net .lines{position:absolute;inset:0;z-index:-1;pointer-events:none}
  .card.net .lines svg{width:100%;height:100%;display:block}
`;var en=(t,e)=>{let i=t._$AN;if(i===void 0)return!1;for(let o of i)o._$AO?.(e,!1),en(o,e);return!0},Bn=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},Oa=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Dl(e)}};function kl(t){this._$AN!==void 0?(Bn(this),this._$AM=t,Oa(this)):this._$AM=t}function $l(t,e=!1,i=0){let o=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(e)if(Array.isArray(o))for(let a=i;a<o.length;a++)en(o[a],!1),Bn(o[a]);else o!=null&&(en(o,!1),Bn(o));else en(this,t)}var Dl=t=>{t.type==Ze.CHILD&&(t._$AP??(t._$AP=$l),t._$AQ??(t._$AQ=kl))},Rn=class extends je{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,i,o){super._$AT(e,i,o),Oa(this),this.isConnected=e._$AU}_$AO(e,i=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),i&&(en(this,e),Bn(this))}setValue(e){if(ba(this._$Ct))this._$Ct._$AI(e,this);else{let i=[...this._$Ct._$AH];i[this._$Ci]=e,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}};var tn=!0,La=t=>{tn=!!t},Ia=()=>tn;function qn(t,e,i,o,r){if(!tn)return;let a=[...t.renderRoot.querySelectorAll(e)];if(!a.length)return;t.renderRoot.querySelectorAll(".ghost."+i).forEach(l=>l.remove());let s=document.createElement("div");s.className="ghost "+i;for(let l of a){let c=l.cloneNode(!0);c.querySelectorAll("hcn-cam-snap,video,iframe").forEach(p=>p.remove()),r&&r(c,l),s.appendChild(c)}t.renderRoot.appendChild(s),setTimeout(()=>s.remove(),o)}var Pa=/-?\d+(?:[.,]\d+)?/,Ti=class extends Rn{render(e){return e}update(e,[i]){i=i==null?"":String(i);let o=i.match(Pa);if(!tn||!o||this.last===void 0||this.text===i)return this.stop(),this.text=i,this.last=o?o[0]:void 0,i;let r=parseFloat(o[0].replace(",",".")),a=parseFloat(String(this.last).replace(",","."));if(this.text=i,this.last=o[0],!Number.isFinite(a)||!Number.isFinite(r)||a===r)return this.stop(),i;let s=(o[0].split(/[.,]/)[1]||"").length,l=o[0].includes(",")?",":".",c=performance.now(),p=450;this.stop();let u=h=>{let f=Math.min(1,(h-c)/p),y=1-Math.pow(1-f,3),w=(a+(r-a)*y).toFixed(s).replace(".",l);this.setValue(f<1?i.replace(Pa,w):i),this.raf=f<1?requestAnimationFrame(u):0};return this.raf=requestAnimationFrame(u),Ae}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0}disconnected(){this.stop()}},We=Pe(Ti);function Ba(t){if(tn){for(let e of t.renderRoot.querySelectorAll(".card")){let i=e.classList.contains("on");e._on===!1&&i&&!e.classList.contains("dragghost")&&(e.classList.add("pop"),clearTimeout(e._popT),e._popT=setTimeout(()=>e.classList.remove("pop"),600)),e._on=i}for(let e of t.renderRoot.querySelectorAll(".seg.pseg")){let i=e.querySelector(":scope > i.hl");i||(i=document.createElement("i"),i.className="hl",e.prepend(i));let o=e.querySelector(":scope > button.on");o?(i.style.left=o.offsetLeft+"px",i.style.top=o.offsetTop+"px",i.style.width=o.offsetWidth+"px",i.style.height=o.offsetHeight+"px",i.style.opacity="1"):i.style.opacity="0"}}}var Ra=`
  /* ===== motion ===== */
  @keyframes fadeOut{to{opacity:0}}
  @keyframes popOut{to{transform:translateY(8px) scale(.98)}}
  @keyframes menuOut{to{transform:translateY(-6px)}}
  @keyframes viewOut{to{opacity:0;transform:translateY(-10px)}}
  @keyframes toastIn{from{transform:translate(-50%,18px) scale(.96);opacity:0}to{transform:translate(-50%,0);opacity:1}}
  @keyframes toastOut{to{transform:translate(-50%,10px);opacity:0}}
  @keyframes iconPop{0%{transform:scale(1)}35%{transform:scale(1.22) rotate(-4deg)}70%{transform:scale(.96)}100%{transform:scale(1)}}
  @keyframes glowSweep{0%{opacity:.9;transform:translateX(-20%)}100%{opacity:0;transform:translateX(30%)}}
  @keyframes checkPop{0%{transform:scale(.4) rotate(-20deg);opacity:0}60%{transform:scale(1.15) rotate(4deg);opacity:1}100%{transform:none;opacity:1}}
  @keyframes drift{from{transform:translateY(0) rotate(0)}to{transform:translateY(-4px) rotate(6deg)}}
  @keyframes breathe{0%,100%{opacity:.35}50%{opacity:.9}}
  @keyframes fanspin{to{transform:rotate(360deg)}}
  @keyframes shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
  @keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  @keyframes tabBump{0%{transform:scale(1)}40%{transform:scale(1.15)}100%{transform:scale(1)}}

  /* ghosts: static copies of a view, pop-up or menu that is gone from the DOM, played out and removed (see motion.js) */
  .ghost{position:absolute;inset:0;z-index:1;pointer-events:none}
  .ghost *{transition:none!important}
  .ghost .card,.ghost .title>*,.ghost .wx .hours div,.ghost .page>*,.ghost .settings>*,.ghost .bnav,.ghost .pw,.ghost .popup{animation:none}
  .ghost.view-out{animation:viewOut .22s var(--ease) both}
  .ghost.pop-out{z-index:50}
  .ghost.pop-out .overlay{animation:fadeOut .18s ease-out both}
  .ghost.pop-out .overlay .popup{animation:popOut .18s var(--ease) both}
  .ghost.menu-out{z-index:51}
  .ghost.menu-out .pmenu{animation:menuOut .15s var(--ease) both,fadeOut .15s ease-out both}
  @media (max-width:900px){ .ghost.menu-out .pmenu{animation:popOut .18s var(--ease) both,fadeOut .18s ease-out both} }

  /* toast: in from below, out downwards; "ok" is the glass look with a check */
  .toast{animation:toastIn .3s var(--ease) both}
  .toast.out{animation:toastOut .25s var(--ease) both;pointer-events:none}
  .toast.ok{background:rgba(255,255,255,.14);backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);border:1px solid var(--line);letter-spacing:0;display:flex;align-items:center;gap:10px}
  .toast.ok ha-icon{--mdc-icon-size:18px;animation:checkPop .4s .1s var(--ease) both}
  .settings .actions .ok{display:inline-flex;align-items:center;gap:6px}
  .settings .actions .ok ha-icon{--mdc-icon-size:18px;animation:checkPop .4s var(--ease) both}

  /* card feedback: press-down, icon pop + light sweep when a device turns on, control buttons squash */
  .card:active:not(.dragghost){transform:scale(.97)}
  .strip.drag .card:active,.ecard>.card:active{transform:none}
  .card.pop .i{animation:iconPop .45s var(--ease)}
  .card.pop.on::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:radial-gradient(60% 80% at 20% 20%,rgba(255,255,255,.5),rgba(255,255,255,0) 70%);animation:glowSweep .6s ease-out both}
  .card .ctl button,.card .gtiles button,.card .lbl.steps button,.card .lbl.chips button,.card .seg button,.card .rail em{transition:background .15s,color .15s,transform .12s}
  .card .ctl button:active,.card .gtiles button:active,.card .lbl.steps button:active,.card .lbl.chips button:active,.card .seg button:active,.card .rail em:active{transform:scale(.9)}

  /* segmented page filters: a highlight slides behind the active button (afterRender places it) */
  .seg.pseg{position:relative}
  .seg.pseg>button{position:relative;z-index:1}
  .seg.pseg>button.on{background:transparent;color:#1d1d1f;border-color:transparent}
  .seg.pseg>i.hl{position:absolute;left:0;top:0;border-radius:999px;background:rgba(255,255,255,.9);opacity:0;transition:left .3s var(--ease),top .3s var(--ease),width .3s var(--ease),opacity .2s;pointer-events:none;z-index:0}

  /* phone tabs: the active one grows and reveals its label instead of snapping */
  @media (max-width:900px){
    .btabs a{transition:flex .35s var(--ease),background .25s,color .25s,padding .35s var(--ease);gap:0}
    .btabs a span{display:inline;max-width:0;opacity:0;margin-left:0;transition:max-width .35s var(--ease),opacity .2s,margin-left .35s var(--ease)}
    .btabs a.active span{max-width:140px;opacity:1;margin-left:8px;transition:max-width .35s var(--ease),opacity .25s .1s,margin-left .35s var(--ease)}
    .btabs a.active img.ico,.btabs a.active ha-icon{animation:tabBump .35s var(--ease)}
  }

  /* ambience: things that are running keep moving a little */
  .wx .big img.ico,.wx .big ha-icon{animation:drift 5s ease-in-out infinite alternate}
  .wx .hours div{animation:rise .5s var(--ease) both}
  .wx .hours div:nth-child(2){animation-delay:70ms}.wx .hours div:nth-child(3){animation-delay:140ms}.wx .hours div:nth-child(4){animation-delay:210ms}
  .card.climate .hglow{position:absolute;inset:-1px;pointer-events:none;border-radius:var(--r);opacity:0;background:radial-gradient(70% 90% at 85% 90%,rgba(242,140,58,.45),rgba(242,140,58,0) 70%)}
  .card.climate.cooling .hglow{background:radial-gradient(70% 90% at 85% 90%,rgba(90,170,242,.45),rgba(90,170,242,0) 70%)}
  .card.climate.heating .hglow,.card.climate.cooling .hglow{animation:breathe 3.2s ease-in-out infinite}
  .card.fan.on .i{animation:fanspin 1.6s linear infinite;transform-origin:50% 50%}

  /* loading: a shimmer in the shape of the content; sparklines draw themselves */
  .skel{display:flex;flex-direction:column;gap:6px;margin-top:12px}
  .skel i{display:block;height:42px;border-radius:var(--r-sm);background:linear-gradient(90deg,rgba(255,255,255,.07) 25%,rgba(255,255,255,.16) 50%,rgba(255,255,255,.07) 75%);background-size:200% 100%;animation:shimmer 1.4s ease-in-out infinite}
  .skel i.tl{height:70px}
  .skel i.short{width:55%}
  .spk polyline.draw{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .9s var(--ease) both}
  .spk polygon{animation:fadeIn .5s .4s ease-out both}

  /* reduced motion: the OS setting or the Animations switch in Appearance */
  :host(.still) *,:host(.still) *::before,:host(.still) *::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  :host(.still) .bg{animation:none}
`;var nn=class extends je{constructor(e){if(super(e),this.it=m,e.type!==Ze.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===m||e==null)return this._t=void 0,this.it=e;if(e===Ae)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let i=[e];return i.raw=i,this._t={_$litType$:this.constructor.resultType,strings:i,values:[]}}};nn.directiveName="unsafeHTML",nn.resultType=1;var Hn=Pe(nn);var U=(t,e)=>t+Math.random()*(e-t),et=(t,e,i)=>{let o=Math.min(1,Math.max(0,(i-t)/(e-t)));return o*o*(3-2*o)};function Gn(t){if(t.apparent_temperature!=null)return S(t.apparent_temperature);let e=S(t.temperature),i=S(t.humidity),o=S(t.wind_speed);if(e==null||i==null||o==null)return null;let r=(t.wind_speed_unit||"km/h")==="m/s"?o:t.wind_speed_unit==="mph"?o*.447:o/3.6,a=i/100*6.105*Math.exp(17.27*e/(237.7+e));return e+.33*a-.7*r-4}var _l=`<defs>
  <radialGradient id="hcw-sun" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffd166"/><stop offset="1" stop-color="#ffa53d"/></radialGradient>
  <linearGradient id="hcw-cl" gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="140"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d6deea"/></linearGradient>
  <linearGradient id="hcw-clg" gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="140"><stop offset="0" stop-color="#dfe4ec"/><stop offset="1" stop-color="#9ea8b8"/></linearGradient>
  <linearGradient id="hcw-cld" gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="140"><stop offset="0" stop-color="#b9b3cf"/><stop offset="1" stop-color="#6f6890"/></linearGradient>
  <radialGradient id="hcw-moon" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9d4f0"/></radialGradient>
  <mask id="hcw-mm"><rect width="200" height="200" fill="#fff"/><circle cx="122" cy="80" r="44" fill="#000"/></mask></defs>`;function Cl(t){let e=(c,p,u)=>`<g transform="translate(${c-100*u} ${p-100*u}) scale(${u})"><g class="w-rot">${Array.from({length:12},(h,f)=>{let y=f*Math.PI/6;return`<line x1="${(100+Math.cos(y)*58).toFixed(1)}" y1="${(100+Math.sin(y)*58).toFixed(1)}" x2="${(100+Math.cos(y)*78).toFixed(1)}" y2="${(100+Math.sin(y)*78).toFixed(1)}" stroke="#ffd166" stroke-width="12" stroke-linecap="round"/>`}).join("")}</g><circle cx="100" cy="100" r="46" fill="url(#hcw-sun)"/></g>`,i=(c,p=0,u=0,h=1)=>`<g class="w-bob"><g transform="translate(${p} ${u}) scale(${h})" fill="url(#${c})"><circle cx="66" cy="112" r="28"/><circle cx="104" cy="92" r="40"/><circle cx="142" cy="114" r="26"/><rect x="66" y="108" width="76" height="32"/></g></g>`,o=(c,p,u,h=26,f="#a9d3ff")=>Array.from({length:c},(y,w)=>`<line class="w-drop" style="animation-delay:-${(w*.37%1.1).toFixed(2)}s" x1="${p+w*h}" y1="${u+w%2*8}" x2="${p+w*h-5}" y2="${u+16+w%2*8}" stroke="${f}" stroke-width="9" stroke-linecap="round"/>`).join(""),r=(c,p,u,h=7,f="w-flk")=>Array.from({length:c},(y,w)=>`<circle class="${f}" style="animation-delay:-${(w*.8%2.4).toFixed(1)}s" cx="${p+w*28}" cy="${u+w%2*10}" r="${h}" fill="#fff"/>`).join(""),a='<polygon class="w-bolt" points="106,114 82,156 100,156 90,192 128,140 108,140 120,114" fill="#ffd166"/>',s=(c,p=1)=>[[c,120],[c+26,150],[c+52,100]].map(([u,h],f)=>`<path class="w-wind" style="animation-delay:-${f*.9}s" d="M30 ${u} H${30+h*p}${f===1?" a16 16 0 1 0 -16 -16":""}" fill="none" stroke="#e8edf5" stroke-width="10" stroke-linecap="round"/>`).join(""),l;switch(t){case"sunny":l=e(100,100,1);break;case"clear-night":l='<circle cx="100" cy="100" r="54" fill="url(#hcw-moon)" mask="url(#hcw-mm)"/>'+[[156,56,7],[164,124,5],[58,46,5]].map(([c,p,u],h)=>`<circle class="w-tw" style="animation-delay:-${h*.8}s" cx="${c}" cy="${p}" r="${u}" fill="#fff"/>`).join("");break;case"partlycloudy":l=e(124,76,.8)+i("hcw-cl",-8,24,.95);break;case"rainy":l=i("hcw-cl",0,-12)+o(4,66,146);break;case"pouring":l=i("hcw-clg",0,-16)+o(6,56,140,19);break;case"lightning":l=i("hcw-cld",0,-16)+a;break;case"lightning-rainy":l=i("hcw-cld",0,-16)+a+o(1,60,146)+o(1,146,150);break;case"snowy":l=i("hcw-cl",0,-12)+r(4,64,152);break;case"snowy-rainy":l=i("hcw-cl",0,-12)+o(2,66,146,56)+[[96,156],[150,162]].map(([c,p],u)=>`<circle class="w-flk" style="animation-delay:-${u*1.2}s" cx="${c}" cy="${p}" r="7" fill="#fff"/>`).join("");break;case"hail":l=i("hcw-clg",0,-12)+r(4,64,152,8,"w-hail");break;case"fog":l=i("hcw-clg",0,-26)+[128,150,172].map((c,p)=>`<line class="w-fog" style="animation-delay:-${p*1.3}s" x1="${44+p*10}" y1="${c}" x2="${156-p*6}" y2="${c}" stroke="#e6e9ef" stroke-width="10" stroke-linecap="round"/>`).join("");break;case"windy":l=s(70,1);break;case"windy-variant":l=i("hcw-cl",10,-30,.8)+s(130,.9);break;case"exceptional":l='<path d="M100 36 L176 168 H24 Z" fill="#ffb24d" stroke="#ffb24d" stroke-width="10" stroke-linejoin="round"/><rect x="93" y="84" width="14" height="46" rx="7" fill="#3a2a10"/><circle cx="100" cy="148" r="8" fill="#3a2a10"/>';break;default:l=i("hcw-clg",30,-16,.72)+i("hcw-cl",-6,12)}return`<svg viewBox="16 16 168 168" aria-hidden="true">${l}</svg>`}var Ga=Hn(`<svg class="wxdefs" width="0" height="0" aria-hidden="true">${_l}</svg>`),Oi=new Map;function ft(t,e=24){let i=`${t}|${e}`;return Oi.has(i)||Oi.set(i,Hn(`<span class="wxi" style="--s:${e}px">${Cl(t)}</span>`)),Oi.get(i)}var Fl={light:[[255,255,255],[172,183,200]],grey:[[234,237,243],[124,132,147]],dark:[[192,198,210],[74,80,95]],storm:[[164,154,190],[48,43,68]]},qa=["cu-light-0","cu-light-1","cu-light-2","cu-grey-0","cu-grey-1","cu-dark-0","cu-storm-0","st-grey-0","st-grey-1","st-dark-0","st-dark-1","st-storm-0","st-storm-1","st-light-0"];function Al(t){let e=t*7919%233280,i=()=>(e=(e*9301+49297)%233280)/233280,o=[...Array(256).keys()];for(let c=255;c>0;c--){let p=Math.floor(i()*(c+1));[o[c],o[p]]=[o[p],o[c]]}let r=new Uint8Array(512);for(let c=0;c<512;c++)r[c]=o[c&255];let a=new Float32Array(256).map(()=>i()),s=c=>c*c*(3-2*c),l=(c,p)=>{let u=Math.floor(c),h=Math.floor(p),f=s(c-u),y=s(p-h),w=u&255,D=h&255,F=w+1&255,x=D+1&255,g=(A,k)=>a[r[r[A]+k]],v=g(w,D)+(g(F,D)-g(w,D))*f,$=g(w,x)+(g(F,x)-g(w,x))*f;return v+($-v)*y};return(c,p)=>{let u=0,h=.5,f=1;for(let y=0;y<5;y++)u+=l(c*f+y*17.3,p*f+y*9.1+50)*h,h*=.5,f*=2.03;return u/.97}}function El(t,e,i){let o=t==="cu",r=o?340:480,a=o?200:160,s=Al(i+(o?11:53)),l=i*131+7,c=()=>(l=(l*9301+49297)%233280)/233280,p=[[.3,.64,.22],[.47,.52,.28],[.64,.56,.25],[.76,.66,.19],[.4,.7,.21],[.58,.7,.22]].map(([v,$,A])=>[v+(c()-.5)*.08,$+(c()-.5)*.08,A*(.85+c()*.3)]),u=new Float32Array(r*a),h=new Float32Array(r*a);for(let v=0;v<a;v++)for(let $=0;$<r;$++){let A=$/r,k=v/a,M;if(o){M=0;for(let[O,_,B]of p)M=Math.max(M,1-Math.hypot((A-O)*r/a,k-_)/B);M*=et(.97,.74,k)}else M=(1-Math.abs(k-.5)/.44)*et(0,.22,A)*et(1,.78,A);let L=o?s($/34,v/34):s($/52,v/26),j=et(0,.14,A)*et(1,.86,A)*et(0,.2,k)*et(1,.86,k);h[v*r+$]=L,u[v*r+$]=et(.12,.6,M*1.3+(L-.5)*(o?1.2:1.7)-.08)*j}let f=document.createElement("canvas");f.width=r,f.height=a;let y=f.getContext("2d"),w=y.createImageData(r,a),[D,F]=Fl[e],x=Math.round(a*.06),g=Math.round(a*.14);for(let v=0;v<a;v++)for(let $=0;$<r;$++){let A=v*r+$,k=u[A];if(k<=0)continue;let M=v-x>=0?u[A-x*r]:0,L=v-g>=0?u[A-g*r]:0,j=Math.min(1,Math.max(0,1.05-(M*.45+L*.45)-v/a*.22+(h[A]-.5)*.35)),O=A*4;for(let _=0;_<3;_++)w.data[O+_]=F[_]+(D[_]-F[_])*j;w.data[O+3]=k*255}return y.putImageData(w,0,0),f.toDataURL()}var on={},Ha=!1;function an(t){if(!t?.style)return;let e=()=>{for(let[r,a]of Object.entries(on))t.style.setProperty(`--sk-${r}`,`url(${a})`)};if(Object.keys(on).length===qa.length){t.__skyTx||(t.__skyTx=!0,e());return}if((an.hosts||(an.hosts=new Set)).add(t),Ha)return;Ha=!0;let i=window.requestIdleCallback||(r=>setTimeout(r,30)),o=()=>{let r=qa.find(c=>!on[c]);if(!r){for(let c of an.hosts){c.__skyTx=!0;for(let[p,u]of Object.entries(on))c.style.setProperty(`--sk-${p}`,`url(${u})`)}return}let[a,s,l]=r.split("-");on[r]=El(a,s,+l+1),i(o)};i(o)}var Ml={sunny:"sun","clear-night":"night",partlycloudy:"partly",cloudy:"cloudy",rainy:"rain",pouring:"pour",lightning:"bolt","lightning-rainy":"storm",snowy:"snow","snowy-rainy":"sleet",hail:"hail",fog:"fog",windy:"wind","windy-variant":"wind",exceptional:"cloudy"},zl=t=>Ml[t]||"cloudy",zt={sun:[],night:[[230,34,.2,140,"st-dark-0",1.5,.45]],partly:[[150,-8,.95,58,"cu-light-0",0,.22],[112,52,.75,80,"cu-light-1",.6,.72]],cloudy:[[290,-58,.9,95,"st-grey-0",.5,.1],[190,-16,.85,62,"cu-grey-0",0,.45],[240,18,.5,115,"st-grey-1",1,.8],[170,-34,.9,72,"cu-light-2",0,.72]],rain:[[320,-70,.95,85,"st-dark-0",.3,.1],[210,-34,.85,58,"cu-dark-0",0,.5],[280,-58,.85,100,"st-dark-1",.8,.8]],storm:[[340,-74,1,52,"st-storm-0",.3,.1],[230,-40,.9,40,"cu-storm-0",0,.5],[300,-62,.9,62,"st-storm-1",.6,.82]],snow:[[300,-64,.85,100,"st-light-0",.6,.2],[190,-38,.7,72,"cu-grey-1",.3,.7]],fog:[[340,-46,.45,125,"st-light-0",2,.3]],wind:[[150,-10,.85,18,"cu-light-0",0,.2],[120,40,.6,24,"cu-light-2",.6,.7]]};Object.assign(zt,{pour:zt.rain,bolt:zt.storm,sleet:zt.snow,hail:zt.rain});function rn(t,e,i,o,r,a){let s=[[t,e],[i,o]];for(let l=0;l<a;l++){let c=[s[0]];for(let p=0;p<s.length-1;p++){let[u,h]=s[p],[f,y]=s[p+1],w=f-u,D=y-h,F=Math.hypot(w,D)||1,x=(Math.random()-.5)*r,g=.5+(Math.random()-.5)*.2;c.push([u+w*g-D/F*x,h+D*g+w/F*x],[f,y])}s=c,r/=1.85}return s}var Nn=t=>"M"+t.map(e=>e[0].toFixed(1)+" "+e[1].toFixed(1)).join(" L"),Xn=(t,e,i,o,r,a=1)=>e.map(s=>{let l=t[Math.floor(s*t.length)],c=Math.random()<.5?-1:1;return rn(l[0],l[1],l[0]+c*o*i*U(.6,1.2),l[1]+r*a*U(.12,.3),o*.07,4)}),Na={ground:(t,e)=>{let i=t*U(.35,.75),o=rn(i,-6,i+t*U(-.15,.15),e*1.1,t*.2,6);return{main:o,forks:Xn(o,[.25,.45,.62],.14,t,e),fx:i/t,fy:0,w:1.5}},diagonal:(t,e)=>{let i=rn(t*U(-.02,.12),-6,t*U(.4,.6),e*1.1,t*.18,6);return{main:i,forks:Xn(i,[.18,.35,.5,.68],.18,t,e),fx:.1,fy:0,w:1.3}},spider:(t,e)=>{let i=e*U(.1,.2),o=rn(t*U(-.05,.1),i,t*U(.9,1.05),e*U(.08,.24),e*.35,6);return{main:o,forks:Xn(o,[.15,.3,.45,.6,.75,.88],.05,t,e,.7),fx:.5,fy:i/e,w:1.1,wide:!0}},distant:(t,e)=>{let i=t*U(.65,.9),o=rn(i,e*.38,i+t*U(-.06,.06),e*1.05,t*.07,5);return{main:o,forks:Xn(o,[.35],.06,t,e*.5),fx:i/t,fy:.45,w:.8,dist:!0}}};function Sl(){return Object.keys(Na).sort(()=>Math.random()-.5).slice(0,3).map(i=>{let o=Na[i](320,200),r=["","2","3"][Math.floor(Math.random()*3)],a=`animation-duration:${U(8,13).toFixed(1)}s;animation-delay:-${U(0,12).toFixed(1)}s`;return`<i class="sk-fl${o.dist?" dim":""}" style="--fx:${(o.fx*100).toFixed(0)}%;--fy:${(o.fy*100).toFixed(0)}%;animation-name:sk-flash${r};${a}"></i><svg class="sk-bolt${o.dist?" dist":""}" viewBox="0 0 320 200" preserveAspectRatio="none" style="animation-name:sk-strike${r};${a}"><path class="gw" d="${Nn(o.main)}" stroke-width="${((o.wide?7:6)*o.w/1.5).toFixed(1)}"/>${o.forks.map(s=>`<path class="gw" d="${Nn(s)}" stroke-width="${(3*o.w/1.5).toFixed(1)}"/>`).join("")}${o.forks.map(s=>`<path class="br" d="${Nn(s)}" stroke-width="${(.8*o.w/1.5).toFixed(2)}"/>`).join("")}<path class="co" d="${Nn(o.main)}" stroke-width="${o.w}"/></svg>`}).join("")+`<i class="sk-fl far" style="--fx:${U(10,90).toFixed(0)}%;--fy:0%;animation-name:sk-farflash;animation-duration:${U(12,16).toFixed(1)}s;animation-delay:-${U(0,10).toFixed(1)}s"></i>`}function Xa(t,e,i,o,r){let a=Math.round(-Math.tan(e*Math.PI/180)*280),s="",l=0;for(let[c,p,u,h,f,y]of[["far",.28,9,1,.8,26],["mid",.5,16,1.2,.66,16],["near",.8,30,1.6,.54,7]])for(let w=0;w<Math.round(y*t);w++,l++){let D=`left:${U(-5,125).toFixed(1)}%;${o?`top:${U(-5,95).toFixed(0)}%;`:""}`,F=l%2?" sk-o":"";s+=r?`<i class="sk-h ${c}${F}" style="--dx:${a}px;${D}--z:${(h*2.2).toFixed(1)}px;opacity:${(p+.15).toFixed(2)};animation-duration:${(f*.7*U(.85,1.15)).toFixed(2)}s;animation-delay:-${U(0,1).toFixed(2)}s"></i>`:`<i class="sk-d ${c}${F}" style="--a:${e}deg;--dx:${a}px;${D}width:${h}px;height:${Math.round(u*U(.8,1.25))}px;opacity:${(p*U(.75,1)).toFixed(2)};animation-duration:${(f*U(.85,1.15)*i).toFixed(2)}s;animation-delay:-${U(0,1).toFixed(2)}s"></i>`}return s}function jl(t,e){let i="",o=0;for(let[r,a,s,l,c,p,u,h]of[["far",1.4,2.4,.45,.65,15,20,30],["mid",2.6,4,.7,.9,9,13,18],["near",5,8,.5,.7,6,8,5]])for(let f=0;f<Math.round(h*t);f++,o++){let y=U(a,s).toFixed(1),w=Math.round(U(6,16))*(Math.random()<.5?-1:1);i+=`<i class="sk-f ${r}${o%2?" sk-o":""}" style="--sw:${w}px;--wx:-${Math.round(U(10,30))}px;left:${U(0,105).toFixed(1)}%;${e?`top:${U(0,95).toFixed(0)}%;`:""}width:${y}px;height:${y}px;opacity:${U(l,c).toFixed(2)};animation-duration:${U(p,u).toFixed(1)}s;animation-delay:-${U(0,u).toFixed(1)}s"></i>`}return i}function Tl(t,e,i){let o="";if(t==="night"||e&&t==="partly")for(let r=0;r<18;r++)o+=`<i class="sk-st" style="left:${U(2,80).toFixed(1)}%;top:${U(4,75).toFixed(1)}%;animation-delay:-${U(0,4).toFixed(1)}s;transform:scale(${U(.5,1.1).toFixed(2)})"></i>`;for(let[r,a,s,l,c,p,u]of zt[t]||[]){let h=r/320*100,f=(320/r+1)*100+4,y=i?`left:calc(${(u*100).toFixed(0)}% - ${(h*(1-u)).toFixed(1)}%);`:"";o+=`<i class="sk-cl" style="--w:${h.toFixed(1)}%;--ar:${c.startsWith("cu")?1.7:3};--tx:var(--sk-${c});--run:${f.toFixed(0)}%;${y}top:${(a/2).toFixed(1)}%;opacity:${s};animation-duration:${l}s;animation-delay:-${(u*l).toFixed(1)}s${p?`;filter:blur(${p}px)`:""}"></i>`}if((t==="rain"||t==="storm"||t==="pour"||t==="sleet")&&(o+=Xa({rain:1,storm:1.4,pour:1.7,sleet:.5}[t],t==="storm"||t==="pour"?16:10,t==="storm"?.88:1,i)),t==="hail"&&(o+=Xa(.9,8,1,i,!0)),(t==="snow"||t==="sleet")&&(o+=jl(t==="sleet"?.55:1,i)),t==="rain"||t==="storm"||t==="pour"||t==="hail"){o+='<i class="sk-haze"></i>';for(let r=0;r<7;r++){let a=!i&&r%3===0;o+=`<i class="sk-gd${a?" sl":""}" style="--s:${U(3,6.5).toFixed(1)}px;left:${U(4,96).toFixed(1)}%;top:${U(5,85).toFixed(1)}%${a?`;animation-duration:${U(7,12).toFixed(1)}s;animation-delay:-${U(0,10).toFixed(1)}s`:""}"></i>`}}if(t==="fog"&&(o+=[24,52,80].map((r,a)=>`<i class="sk-mist" style="top:${r}%;animation-duration:${14+a*5}s;animation-delay:-${a*4}s"></i>`).join("")),t==="wind")for(let r=0;r<9;r++)o+=`<i class="sk-w" style="top:${U(8,92).toFixed(0)}%;width:${U(14,30).toFixed(0)}%;animation-duration:${U(1.6,2.8).toFixed(1)}s;animation-delay:-${U(0,3).toFixed(1)}s;opacity:${U(.25,.55).toFixed(2)}"></i>`;return(t==="storm"||t==="bolt")&&!i&&(o+=Sl()),`<div class="sky k-${t}${e?" nt":""}${i?" still":""}" aria-hidden="true">${o}</div>`}var Pi=new Map;function Wn(t,e,i="card"){an(t);let o=zl(e),r=t.home?.sun?.state==="below_horizon"||e==="clear-night",a=!Ia(),s=`${i}|${o}|${r}|${a}`;return Pi.has(s)||Pi.set(s,Hn(Tl(o,r,a))),Pi.get(s)}var Wa=`
  /* animated weather icons */
  .wxdefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}
  .wxi{width:var(--s);height:var(--s);display:inline-grid;place-items:center;flex:none;vertical-align:middle}
  .wxi svg{width:100%;height:100%;display:block;overflow:visible}
  .wxi .w-rot{transform-origin:100px 100px;animation:w-spin 30s linear infinite}
  .wxi .w-bob{animation:w-bob 5s ease-in-out infinite}
  .wxi .w-drop{animation:w-drop 1.1s linear infinite}
  .wxi .w-flk{animation:w-flk 2.4s linear infinite}
  .wxi .w-hail{animation:w-drop .9s linear infinite}
  .wxi .w-tw{animation:w-tw 3s ease-in-out infinite}
  .wxi .w-bolt{animation:w-bolt 6s linear infinite}
  .wxi .w-fog{animation:w-fog 4s ease-in-out infinite alternate}
  .wxi .w-wind{stroke-dasharray:60 200;animation:w-wind 2.7s linear infinite}
  @keyframes w-spin{to{transform:rotate(360deg)}}
  @keyframes w-bob{0%,100%{transform:translateX(0)}50%{transform:translateX(-7px)}}
  @keyframes w-drop{from{transform:translateY(-6px);opacity:0}20%{opacity:1}to{transform:translateY(34px);opacity:0}}
  @keyframes w-flk{from{transform:translateY(-6px);opacity:0}20%{opacity:1}to{transform:translateY(30px);opacity:0}}
  @keyframes w-tw{0%,100%{opacity:.25}50%{opacity:.95}}
  @keyframes w-bolt{0%,76%,86%,100%{opacity:.35}78%,83%{opacity:1}}
  @keyframes w-fog{from{transform:translateX(-8px)}to{transform:translateX(8px)}}
  @keyframes w-wind{from{stroke-dashoffset:260}to{stroke-dashoffset:0}}
  :host(.still) .wxi *{animation:none!important}

  /* the sky: a tint per condition and the moving scene, slightly soft as if seen through the window */
  .sky{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;filter:blur(1.1px)}
  .sky.k-sun{background:radial-gradient(130% 110% at 100% 0%, rgba(255,190,85,.55) 0%, rgba(255,150,60,.20) 42%, rgba(255,150,60,0) 72%)}
  .sky.k-partly{background:radial-gradient(130% 110% at 100% 0%, rgba(255,200,110,.40) 0%, rgba(255,170,80,.12) 40%, rgba(255,170,80,0) 70%),linear-gradient(170deg, rgba(120,165,220,.22), rgba(120,165,220,.05))}
  .sky.k-cloudy,.sky.k-wind{background:linear-gradient(170deg, rgba(175,185,200,.32) 0%, rgba(120,130,145,.16) 75%)}
  .sky.k-wind{background:linear-gradient(170deg, rgba(150,185,225,.26) 0%, rgba(120,140,170,.12) 75%)}
  .sky.k-rain,.sky.k-pour,.sky.k-hail{background:linear-gradient(165deg, rgba(110,140,180,.42) 0%, rgba(55,75,110,.24) 70%)}
  .sky.k-storm,.sky.k-bolt{background:linear-gradient(165deg, rgba(85,70,130,.58) 0%, rgba(35,30,60,.44) 75%)}
  .sky.k-snow,.sky.k-sleet{background:linear-gradient(170deg, rgba(215,228,248,.36) 0%, rgba(160,180,215,.18) 75%)}
  .sky.k-fog{background:linear-gradient(175deg, rgba(205,205,212,.30) 0%, rgba(150,150,160,.20) 80%)}
  .sky.k-night,.sky.k-partly.nt{background:radial-gradient(130% 110% at 100% 0%, rgba(120,140,215,.50) 0%, rgba(40,52,115,.40) 45%, rgba(18,24,58,.34) 100%)}
  /* the soft glow in the corner: warm sun, cool moon; it sits behind the clouds */
  .sky.k-sun::before,.sky.k-partly::before,.sky.k-night::before{content:"";position:absolute;width:190px;height:190px;right:-70px;top:-80px;border-radius:50%;animation:sk-pulse 7s ease-in-out infinite}
  .sky.k-sun::before{background:radial-gradient(circle, rgba(255,232,160,.85) 0%, rgba(255,205,100,.35) 35%, rgba(255,200,90,0) 70%)}
  .sky.k-partly::before{background:radial-gradient(circle, rgba(255,232,160,.7) 0%, rgba(255,205,100,.28) 35%, rgba(255,200,90,0) 70%)}
  .sky.k-night::before,.sky.k-partly.nt::before{background:radial-gradient(circle, rgba(236,242,255,.78) 0%, rgba(185,202,255,.30) 35%, rgba(170,190,255,0) 70%);animation-duration:10s}
  /* other skies after dark: the same scene a little darker */
  .sky.nt:not(.k-night):not(.k-partly)::after{content:"";position:absolute;inset:0;background:rgba(12,16,42,.3)}
  .sky .sk-cl{position:absolute;left:calc(var(--w) * -1);width:var(--w);aspect-ratio:var(--ar);background:var(--tx) center / 100% 100% no-repeat;animation:sk-drift linear infinite;will-change:transform}
  .sky .sk-d{position:absolute;top:-40px;border-radius:1px;background:linear-gradient(rgba(225,238,255,0),rgba(225,238,255,.95));transform:rotate(var(--a));animation:sk-fall linear infinite;will-change:transform}
  .sky .sk-d.near{filter:blur(.35px)}
  .sky .sk-h{position:absolute;top:-10px;width:var(--z);height:var(--z);border-radius:50%;background:radial-gradient(circle at 35% 35%, #fff, rgba(225,235,250,.75));animation:sk-fall linear infinite;--a:0deg}
  .sky .sk-f{position:absolute;top:-12px;border-radius:50%;background:radial-gradient(circle, #fff 0 34%, rgba(255,255,255,.55) 56%, rgba(255,255,255,0) 72%);animation:sk-snow ease-in-out infinite;will-change:transform}
  .sky .sk-f.near{filter:blur(1.4px)}
  .sky .sk-st{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:sk-tw 4s ease-in-out infinite}
  .sky .sk-haze{position:absolute;inset:0;background:linear-gradient(to bottom, rgba(150,170,205,0) 25%, rgba(150,170,205,.16) 100%)}
  .sky .sk-gd{position:absolute;width:var(--s);height:calc(var(--s) * 1.12);border-radius:50% 50% 48% 48% / 56% 56% 44% 44%;background:radial-gradient(circle at 36% 30%, rgba(255,255,255,.75) 0 10%, rgba(255,255,255,.12) 32%, rgba(255,255,255,0) 58%),radial-gradient(circle at 55% 78%, rgba(255,255,255,.18) 0 18%, rgba(0,0,0,.10) 60%, transparent 72%);box-shadow:0 1px 1.5px rgba(0,0,0,.18)}
  .sky .sk-gd.sl{animation:sk-slide linear infinite}
  .sky .sk-mist{position:absolute;left:-60%;width:220%;height:23%;border-radius:50%;background:rgba(238,240,246,.26);filter:blur(13px);animation:sk-mist ease-in-out infinite alternate}
  .sky .sk-w{position:absolute;left:-30%;height:1.5px;border-radius:1px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8),rgba(255,255,255,0));animation:sk-wind linear infinite}
  .sky .sk-fl{position:absolute;inset:0;opacity:0;background:radial-gradient(75% 95% at var(--fx) var(--fy), rgba(228,232,255,.8) 0%, rgba(205,212,255,.28) 42%, rgba(205,212,255,0) 78%);mix-blend-mode:screen;animation:sk-flash linear infinite}
  .sky .sk-fl.dim{background:radial-gradient(60% 70% at var(--fx) var(--fy), rgba(220,226,255,.45) 0%, rgba(205,212,255,.12) 45%, rgba(205,212,255,0) 75%)}
  .sky svg.sk-bolt{position:absolute;inset:0;width:100%;height:100%;opacity:0;overflow:visible;animation:sk-strike linear infinite}
  .sky svg.sk-bolt.dist{filter:blur(.9px)}
  .sk-bolt path{fill:none;stroke-linecap:round;stroke-linejoin:round}
  .sk-bolt .gw{stroke:rgba(178,196,255,.85);filter:blur(2.6px)}
  .sk-bolt .co{stroke:#fff}
  .sk-bolt .br{stroke:rgba(255,255,255,.75)}
  .sk-bolt.dist .co{stroke:rgba(255,255,255,.7)}
  .sk-bolt.dist .gw{stroke:rgba(178,196,255,.55)}
  /* the still version (Animaties off): everything where it was placed, nothing moves, no lightning */
  .sky.still *,.sky.still::before{animation:none!important}
  .sky.still .sk-d,.sky.still .sk-h{transform:rotate(var(--a))}
  @keyframes sk-pulse{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}
  @keyframes sk-drift{from{transform:translateX(0)}to{transform:translateX(var(--run))}}
  @keyframes sk-fall{from{transform:translate(0,0) rotate(var(--a))}to{transform:translate(var(--dx),280px) rotate(var(--a))}}
  @keyframes sk-snow{0%{transform:translate(0,0)}25%{transform:translate(var(--sw),70px)}50%{transform:translate(calc(var(--sw) * -.5 + var(--wx) * .5),140px)}75%{transform:translate(calc(var(--sw) * .8 + var(--wx) * .75),210px)}100%{transform:translate(var(--wx),280px)}}
  @keyframes sk-mist{from{transform:translateX(-10%)}to{transform:translateX(10%)}}
  @keyframes sk-wind{from{transform:translateX(0)}to{transform:translateX(560%)}}
  @keyframes sk-tw{0%,100%{opacity:.2}50%{opacity:.85}}
  @keyframes sk-slide{0%,62%{transform:translateY(0)}100%{transform:translateY(240px)}}
  /* a strike: on, almost out, back brighter, a short afterglow; one long flash; a triple flicker. The sky flash follows the same beats */
  @keyframes sk-strike{0%,70%{opacity:0}70.25%{opacity:1}70.7%{opacity:.12}71.2%{opacity:1}71.9%{opacity:.55}72.4%{opacity:.8}73.6%{opacity:0}100%{opacity:0}}
  @keyframes sk-flash{0%,70%{opacity:0}70.25%{opacity:.85}70.7%{opacity:.25}71.2%{opacity:1}72.4%{opacity:.5}75%{opacity:0}100%{opacity:0}}
  @keyframes sk-strike2{0%,70%{opacity:0}70.2%{opacity:1}71%{opacity:.75}72.5%{opacity:.25}74%{opacity:0}100%{opacity:0}}
  @keyframes sk-flash2{0%,70%{opacity:0}70.2%{opacity:1}71%{opacity:.6}73%{opacity:.2}75%{opacity:0}100%{opacity:0}}
  @keyframes sk-strike3{0%,70%{opacity:0}70.2%{opacity:1}70.5%{opacity:.1}70.9%{opacity:.9}71.2%{opacity:.1}71.7%{opacity:1}72.6%{opacity:.4}73.8%{opacity:0}100%{opacity:0}}
  @keyframes sk-flash3{0%,70%{opacity:0}70.2%{opacity:.9}70.5%{opacity:.2}70.9%{opacity:.8}71.2%{opacity:.2}71.7%{opacity:1}73%{opacity:.35}75%{opacity:0}100%{opacity:0}}
  @keyframes sk-farflash{0%,40%{opacity:0}40.4%{opacity:.35}41%{opacity:.08}41.5%{opacity:.28}43.5%{opacity:0}100%{opacity:0}}

  /* ===== weather card: big temperature with "voelt als", high / low + precipitation in the corner, tomorrow as a sentence ===== */
  .card.wxsky{grid-template-rows:max-content 1fr max-content max-content 12px max-content;grid-template-areas:"i c" ". ." "n n" "s s" ". ." "l l";text-shadow:0 1px 10px rgba(0,0,0,.18)}
  :where(.card.wxsky)>*:not(.sky){position:relative;z-index:1}
  .card.wxsky .tnow{grid-area:i;display:flex;align-items:baseline;gap:10px;margin-left:-2px;white-space:nowrap;min-width:0}
  .card.wxsky .tnow b{font-size:56px;font-weight:600;letter-spacing:-2.8px;line-height:.8}
  .card.wxsky .tnow b sup{font-size:22px;letter-spacing:0;vertical-align:top;line-height:1;margin-left:1px;font-weight:500;color:var(--fg-2)}
  .card.wxsky .tnow span{font-size:13px;font-weight:400;color:var(--fg-2);opacity:.8;letter-spacing:0}
  .card.wxsky .c.wxc{flex-direction:column;align-items:flex-end;justify-content:center;gap:5px;letter-spacing:.6px;overflow:visible}
  .card.wxsky .c.wxc span{display:flex;align-items:center;gap:4px;line-height:1}
  .card.wxsky .c.wxc .hl{color:#fff;font-size:12px;gap:0}
  .card.wxsky .c.wxc .hl em{font-style:normal;color:var(--fg-3)}
  .card.wxsky .c.wxc .mm{color:#a9d3ff;text-transform:none;letter-spacing:.4px}
  .card.wxsky .c.wxc .mm.dry{color:var(--fg-3)}
  .card.wxsky .c.wxc svg,.card.wxsky .snt svg{width:.85em;height:.85em;flex:none}
  .card.wxsky .s{color:var(--fg-2)}
  .card.wxsky .snt{grid-area:l;padding-top:10px;border-top:1px solid rgba(255,255,255,.18);font-size:13px;font-weight:500;line-height:1.4;color:rgba(255,255,255,.62);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}
  .card.wxsky .snt b{color:#fff;font-weight:700}
  .card.wxsky .snt .pp{color:#a9d3ff;font-weight:700;white-space:nowrap}
  .card.wxsky .snt .pp svg{display:inline-block;vertical-align:-.08em;margin-right:2px}
  .card.wxsky .snt .sh{display:none}
  /* the weather popup: the header is the same sky, fading into the popup */
  .popup.wxsky{position:relative}
  .popup.wxsky .skybg{position:absolute;left:0;right:0;top:0;height:240px;z-index:-1;pointer-events:none;-webkit-mask-image:linear-gradient(to bottom,#000 40%,rgba(0,0,0,.45) 70%,transparent 100%);mask-image:linear-gradient(to bottom,#000 40%,rgba(0,0,0,.45) 70%,transparent 100%)}
  .popup.wxsky .skybg .sky{filter:blur(1.1px)}
  .popup.wxsky .wxhd b{font-size:44px}
  .popup .wxi{display:block;margin:6px auto}
  .popup .wd .wxi{margin:0 auto}
  @media (max-width:900px){
    .card.wxsky{grid-template-rows:max-content 1fr max-content 0 6px max-content}
    .card.wxsky .tnow b{font-size:30px;letter-spacing:-1.4px}
    .card.wxsky .tnow b sup{font-size:13px}
    .card.wxsky .tnow span,.card.wxsky .s{display:none}
    .card.wxsky .n{font-size:13px}
    .card.wxsky .c.wxc{gap:3px;font-size:8.5px;letter-spacing:.3px}
    .card.wxsky .c.wxc .hl{font-size:9px}
    .card.wxsky .snt{padding-top:6px;font-size:10px;line-height:1.3}
    .card.wxsky .snt .lg{display:none}
    .card.wxsky .snt .sh{display:inline}
    .sky{filter:blur(.8px)}
    .sky .sk-o{display:none}
    .card .sky.k-sun::before,.card .sky.k-partly::before,.card .sky.k-night::before{width:124px;height:124px;right:-48px;top:-54px}
  }
`;var Un=[3,6,12,24,48,168],Ol={temperature:"mdi:thermometer",humidity:"mdi:water-percent",power:"mdi:lightning-bolt-outline",energy:"mdi:lightning-bolt-outline",illuminance:"mdi:brightness-6",pressure:"mdi:gauge",battery:"mdi:battery",carbon_dioxide:"mdi:molecule-co2",pm25:"mdi:blur",signal_strength:"mdi:wifi"},Pl={"\xB0C":"thermometer","\xB0F":"thermometer","%":"water",W:"lightning",kW:"lightning",kWh:"electric",Wh:"electric","m\xB3":"gas",lx:"sun"},Ll={temperature:"thermometer",humidity:"water",power:"lightning",energy:"electric",gas:"gas",illuminance:"sun",signal_strength:"access_point",data_rate:"chart",data_size:"chart"};async function Il(t,e){let i=+e.hours||24,o=e.id+":"+i,r=t.graphHist?.[o];if(r&&Date.now()-r.at<5*6e4||t._graphBusy?.has(o))return;(t._graphBusy||(t._graphBusy=new Set)).add(o);let a=(await Et(t.hass,[e.entity],i))[e.entity]||[],s=Date.now(),l=s-i*36e5,c=Math.min(96,Math.max(24,i*4)),p=(s-l)/c,u=Array(c).fill(0),h=Array(c).fill(0);for(let x of a){let g=Math.min(c-1,Math.max(0,Math.floor((x.t-l)/p)));u[g]+=x.v,h[g]++}let f=[],y=null;for(let x=0;x<c;x++)h[x]&&(y=u[x]/h[x]),y!=null&&f.push(y);let w=t.hass.states[e.entity],D=S(w?.state);D!=null&&(f.length?f[f.length-1]=D:f.push(D));let F=a.length?a.reduce((x,g)=>x+g.v,0)/a.length:D;t.graphHist={...t.graphHist||{},[o]:{at:Date.now(),hours:i,pts:f,avg:F,min:f.length?Math.min(...f):null,max:f.length?Math.max(...f):null}},t._graphBusy.delete(o)}var Ye=300,ke=40;function Bl(t){if(!t||t.length<2)return mt`<svg viewBox="0 0 ${Ye} ${ke}" preserveAspectRatio="none"><line x1="0" x2="${Ye}" y1="${ke-2}" y2="${ke-2}" stroke="rgba(255,255,255,.3)" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>`;let e=Math.min(...t),i=Math.max(...t),o=i-e||1,r=3,a=t.map((l,c)=>[c/(t.length-1)*Ye,ke-r-(l-e)/o*(ke-2*r)]),s=`M${a[0][0].toFixed(1)},${a[0][1].toFixed(1)}`;for(let l=1;l<a.length;l++){let[c,p]=a[l-1],[u,h]=a[l],f=((c+u)/2).toFixed(1);s+=` C${f},${p.toFixed(1)} ${f},${h.toFixed(1)} ${u.toFixed(1)},${h.toFixed(1)}`}return mt`<svg viewBox="0 0 ${Ye} ${ke}" preserveAspectRatio="none"><defs><linearGradient id="gfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="${s} L${Ye},${ke} L0,${ke} Z" fill="url(#gfade)"/><path d=${s} fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`}function Ya(t,e){let i=t.lightHist?.[e];if(!i)return t.loadLightHist(e),d`<div class="gl"></div>`;let o=i.steps||[],r=o.length,a=3;if(!r)return d`<div class="gl"></div>`;let s=c=>(ke-a-c*(ke-2*a)).toFixed(1),l=`M0,${s(o[0])}`;for(let c=1;c<r;c++){let p=(c/r*Ye).toFixed(1);l+=` L${p},${s(o[c-1])} L${p},${s(o[c])}`}return l+=` L${Ye},${s(o[r-1])}`,d`<div class="gl">${mt`<svg viewBox="0 0 ${Ye} ${ke}" preserveAspectRatio="none"><path d="${l} L${Ye},${ke} L0,${ke} Z" fill="rgba(255,255,255,.14)"/><path d=${l} fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`}<i class="now" style=${`left:100%;top:${(s(o[r-1])/ke*100).toFixed(1)}%`}></i></div>`}var Yn=(t,e)=>t==null?"\u2013":`${(Math.abs(t)>=100?Math.round(t):Math.round(t*10)/10).toLocaleString(R())}${e==="\xB0C"||e==="\xB0F"?"\xB0":e==="%"?" %":e?" "+e:""}`;function Jn(t,e){let i=t._preview?.id==="graph:"+e.id&&t._preview.gd?t._preview.gd:e,o="graph:"+i.id,r=N(t,o),a=t.hass.states[i.entity],s=q(a),l=a?.attributes?.unit_of_measurement||"",c=a?.attributes?.device_class,p=+i.hours||24,u=t.graphHist?.[i.id+":"+p];a&&(!u||Date.now()-u.at>5*6e4)&&Il(t,{...i,hours:p});let h=u?.pts||[],f=h.length?h[h.length-1]:null,y=u?.min,w=u?.max,D=w-y||1,F=h.length>1?`left:100%;top:${(100-(3+(f-y)/D*(ke-6))/ke*100).toFixed(1)}%`:"display:none",x=p===24?n("Last 24 hours"):p%24===0?n("Last {n} days",{n:p/24}):n("Last {n} hours",{n:p});return d`<div class=${T({card:!0,graph:!0,unavailable:s,...fe(r)})} ${V(t,tt(t,o,null,()=>t.moreInfo(i.entity)))}>
    ${s?ye():m}
    <div class="i">${Le(t,o,Ol[c]||a?.attributes?.icon||"mdi:chart-line",Ll[c]||Pl[l]||(a?.attributes?.icon?null:"chart"))}</div>
    <div class="c">${Z(t,o,"state")??(s?n("Unavailable"):Yn(S(a.state),l))}</div>
    <div class="gl">${Bl(h)}<i class="now" style=${F}></i></div>
    <div class="n">${r.name||i.name||a?.attributes?.friendly_name||i.entity}</div>
    <div class="s">${Z(t,o,"label")??(u?d`${n("Average")} <b>${Yn(u.avg,l)}</b>${ce()}${Yn(y,l)} – ${Yn(w,l)}`:"\u2026")}</div>
    <div class="lbl"><span>${Z(t,o,"foot")??x}</span></div>
  </div>`}var Ua=`
  /* ===== graph card: the line fills the band under the icon, text block stays where every card has it ===== */
  .card.graph .gl{position:absolute;left:var(--cp);right:var(--cp);top:calc(var(--cp) + 36px + 6px);height:36px;pointer-events:none}
  .card.graph .gl svg{display:block;width:100%;height:100%;overflow:visible}
  .card.graph .gl .now{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.35)}
  .card.graph .n{margin-top:58px}
  .card.graph.unavailable .gl{display:none}
  @media (max-width:900px){
    .card.graph .gl{top:calc(var(--cp) + 26px + 4px);height:22px}
    .card.graph .gl .now{width:6px;height:6px;margin:-3px 0 0 -3px}
    .card.graph .n{margin-top:32px}
    .card.graph .s{display:none}   /* phones: the 132px card has no room for the average line under the chart */
  }
`;function Ja(t,e){if(!t?.connection?.subscribeMessage)return()=>{};let i={};return t.connection.subscribeMessage(o=>{let r=o?.notifications||{};if(o?.type==="removed"){i={...i};for(let a of Object.keys(r))delete i[a]}else o?.type==="added"||o?.type==="updated"?i={...i,...r}:i={...o?.notifications||o||{}};e(Object.values(i))},{type:"persistent_notification/subscribe"})}async function bt(t,e){if(!e)return null;let i=new Date;i.setHours(0,0,0,0);try{return((await t.callWS({type:"recorder/statistics_during_period",start_time:i.toISOString(),statistic_ids:[e],period:"hour",types:["change","sum"]}))?.[e]||[]).map(a=>({t:new Date(a.start),v:a.change??0}))}catch(o){return console.warn("[ydkn-dashboard] statistics unavailable",o),null}}function Vn(t,e){let i=e.code||"",o=s=>t.openPopup({...e,code:s==="\u232B"?i.slice(0,-1):i+s}),r=async()=>{try{await t.call("alarm_control_panel",e.pending,{entity_id:t.home.alarm.entity_id,code:i}),t.openPopup({...e,pending:null,code:""})}catch{t.openPopup({...e,code:""})}},a={alarm_disarm:n("Code to disarm"),alarm_arm_home:n("Code to arm home"),alarm_arm_away:n("Code to arm away"),alarm_arm_night:n("Code to arm night")}[e.pending];return d`<div class="keypad">
    <div class="kcode">${i?"\u2022".repeat(i.length):d`<span>${a}</span>`}</div>
    <div class="kgrid">${["1","2","3","4","5","6","7","8","9","\u232B","0","OK"].map(s=>d`<button class=${s==="OK"?"on":""} @click=${()=>s==="OK"?r():o(s)}>${s}</button>`)}</div>
    <button class="klink" @click=${()=>t.openPopup({...e,pending:null,code:""})}>${n("Cancel")}</button>
  </div>`}function Va(t){let e=t.home?.weather,i=t.home,o=new Date().toLocaleDateString(R(),{weekday:"long",day:"numeric",month:"long"});return d`<div class="idle" @pointerdown=${()=>t.wake()}>
    <div class="iclock">${Ft()}</div>
    <div class="idate">${o}</div>
    ${e?d`<div class="iwx"><ha-icon icon=${Za(e.state)}></ha-icon>${Math.round(S(e.attributes.temperature)??0)}° · ${vt(e.state)}</div>`:m}
    <div class="iline">${[i?.temp!=null?n("{t}\xB0 inside",{t:i.temp.toFixed(1)}):"",i?.lightsOn?.length?n("{n} lights on",{n:i.lightsOn.length}):"",i?.doorsOpen?.length?n("{n} door open",{n:i.doorsOpen.length}):"",i?.attention?.length?pe(i.attention.length,"{n} notice","{n} notices"):""].filter(Boolean).join(" \xB7 ")}</div>
  </div>`}var Ka=`
  .toast{position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:70;max-width:min(560px,calc(100vw - 32px));padding:14px 20px;border-radius:999px;background:rgba(242,122,92,.92);color:#fff;font-size:13px;font-weight:600;letter-spacing:.5px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:fadeIn .25s ease-out both}
  .bars{display:flex;align-items:flex-end;gap:3px;height:70px;margin-top:16px;padding:0 2px}
  .bars i{flex:1;border-radius:3px 3px 0 0;background:rgba(255,255,255,.35);min-height:3px}
  .bars i.now{background:#fff}
  .bars-x{display:flex;justify-content:space-between;font-size:10px;opacity:.6;margin-top:4px;letter-spacing:1px}
  .keypad{margin-top:18px}
  .kcode{height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;letter-spacing:8px;border-radius:var(--r-sm);background:rgba(0,0,0,.25)}
  .kcode span{font-size:13px;letter-spacing:0;opacity:.7}
  .kgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
  .kgrid button{height:56px;border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.1);color:#fff;font:inherit;font-size:20px;font-weight:600;cursor:pointer}
  .kgrid button.on{background:rgba(255,255,255,.4)}
  .klink{display:block;margin:12px auto 0;border:0;background:transparent;color:#fff;opacity:.7;font:inherit;font-size:12px;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  .idle{position:absolute;inset:0;z-index:60;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;cursor:pointer;animation:fadeIn 1.2s ease-out both;user-select:none}
  .iclock{font-size:clamp(72px,16vw,160px);font-weight:700;letter-spacing:-4px;line-height:1;opacity:.9}
  .idate{font-size:18px;font-weight:500;opacity:.7;text-transform:capitalize}
  .iwx{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600;letter-spacing:1px;text-transform:uppercase;opacity:.8;margin-top:14px}
  .iwx ha-icon{--mdc-icon-size:24px}
  .iline{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;opacity:.5;margin-top:4px}
`;var Rl=t=>t&&t.charAt(0).toUpperCase()+t.slice(1),Me=(t,e=1)=>t==null?"\u2013":t.toLocaleString(R(),{maximumFractionDigits:e}),ue=(t,e)=>e&&t.hass.states[e]||null,St=(t,e)=>S(ue(t,e)?.state),ql=t=>(t.attributes.friendly_name||t.entity_id).trim().charAt(0).toUpperCase(),Hl=t=>t.state==="home"?n("Home"):t.state==="not_home"?n("Away"):Rl(t.state.replace(/_/g," "));function Xi(t,e){let i=[...new Set([e.entity_id.split(".")[1],gt(e.attributes.friendly_name||"").replace(/-/g,"_"),e.attributes.id?String(e.attributes.id).toLowerCase():null,...(e.attributes.device_trackers||[]).map(u=>u.split(".")[1])].filter(Boolean))],o=Object.values(t.hass.states),r=u=>o.find(h=>H(h.entity_id)==="sensor"&&i.some(f=>h.entity_id.includes(f))&&u.test(h.entity_id)),a=r(/direction_of_travel$/),s=r(/_distance$/),l=r(/(travel_time|time_to_home|_eta$|commute)/);return!a&&!l||!(a?/towards|naar|approach/i.test(a.state):S(l?.state)!=null&&S(l.state)>0)?null:[n("on the way"),l&&S(l.state)!=null?`${Math.round(S(l.state))} min`:null,s&&S(s.state)!=null?`${Me(S(s.state),s.attributes.unit_of_measurement==="m"?0:1)} ${s.attributes.unit_of_measurement||"km"}`:null].filter(Boolean).join(" \xB7 ")}function er(t,e){let i=e.persons,o=i.filter(l=>l.state==="home"),r=i.filter(l=>l.state!=="home"),a=l=>Xi(t,l)||(l.state==="not_home"?n("away since {t}",{t:W(l.last_changed)}):Hl(l)),s=r.length?r.slice(0,2).map(l=>`${l.attributes.friendly_name} \xB7 ${a(l)}`).join(" \xB7 "):n("Everyone is home");return d`<div class=${T({card:!0,people:!0,on:o.length>0})} ${V(t,{tap:()=>t.openPopup({type:"people"})})}>
    <div class="i">${oe("mdi:account-group-outline","people")}</div>
    <div class="c">${n("{n} of {m} home",{n:o.length,m:i.length})}</div>
    <div class="n">${n("Household")}</div>
    <div class="s">${i.map(l=>d`<span class=${l.state==="home"?"":"away"} title=${`${l.attributes.friendly_name} \xB7 ${a(l)}`}>${l.attributes.entity_picture?d`<img src=${l.attributes.entity_picture} alt="">`:ql(l)}</span>`)}</div>
    <div class="lbl"><span>${s}</span></div>
  </div>`}var Ii=()=>({disarmed:n("Off"),armed_home:n("Home"),armed_away:n("Away"),armed_night:n("Night"),armed_vacation:n("Vacation"),arming:n("Arming\u2026"),pending:n("Pending\u2026"),triggered:n("ALARM")});function tr(t,e){let i=e.alarm,o=i&&i.state!=="disarmed"&&!q(i),r=[...e.doorsOpen,...e.windowsOpen],a=t.rooms.flatMap(u=>u.ents.locks),s=a.filter(u=>u.state?.state!=="locked"),l=t.rooms.flatMap(u=>u.ents.cameras),c=[i?`${n("Alarm")} ${(Ii()[i.state]||i.state).toLowerCase()}`:null,r.length?`${ge(t.hass,r[0])} ${n("open")}${r.length>1?` +${r.length-1}`:""}`:e.doors.length||e.windows.length?n("all closed"):null,a.length?s.length?`${J(t,s[0])} ${n("unlocked")}`:n("all locked"):null].filter(Boolean),p=(u,h,f,y)=>d`<span class=${T({warn:y})}>${oe(null,u)}${h}${f!=null?d`<small>/${f}</small>`:m}</span>`;return d`<div class=${T({card:!0,security:!0,on:i?.state==="triggered",warn:r.length>0||s.length>0})} ${V(t,{tap:()=>t.openPopup({type:"security"})})}>
    <div class="i">${oe("mdi:shield-home-outline","shield")}</div>
    <div class="c">${i?Ii()[i.state]||i.state:r.length?n("{n} open",{n:r.length}):n("Secure")}</div>
    <div class="n">${n("Security")}</div>
    <div class="s">${c.join(" \xB7 ")}</div>
    <div class="lbl chips secc">${e.doors.length?p("door",e.doorsOpen.length,e.doors.length,e.doorsOpen.length>0):m}${e.windows.length?p("window",e.windowsOpen.length,e.windows.length,e.windowsOpen.length>0):m}${a.length?p(s.length?"lock_open":"lock",a.length-s.length,a.length,s.length>0):m}${l.length?p("camera",l.length,null,!1):m}</div>
  </div>`}function nr(t,e,i,o,r){let a=t.home,s=t.hass,l=a.alarm,c=[...a.doorsOpen,...a.windowsOpen],p=t.rooms.flatMap(D=>D.ents.locks.map(F=>({...F,room:D}))),u=t.rooms.flatMap(D=>D.ents.cameras.map(F=>({...F,room:D}))),h=D=>!!l?.attributes.code_format&&(D==="alarm_disarm"||l.attributes.code_arm_required!==!1),f=D=>h(D)?t.openPopup({...e,pending:D,code:""}):t.call("alarm_control_panel",D,{entity_id:l.entity_id}),y=l?Ii()[l.state]||l.state:c.length?n("{n} open",{n:c.length}):n("All closed"),w=[c.length?pe(c.length,"{n} door or window open","{n} doors or windows open"):null,p.length?pe(p.filter(D=>D.state?.state!=="locked").length,"{n} lock open","{n} locks open"):null].filter(Boolean).join(" \xB7 ")||n("Doors, windows, locks and cameras");return i(l?`${n("Security")} \xB7 ${n("Alarm")}`:n("Security"),y,l?.attributes.changed_by?n("Last changed by {by}, {t}",{by:l.attributes.changed_by,t:W(l.last_changed)})+" \xB7 "+w:w,d`
    ${l&&e.pending?Vn(t,e):l?r([{label:n("Off"),on:l.state==="disarmed",go:()=>f("alarm_disarm")},{label:n("Home"),on:l.state==="armed_home",go:()=>f("alarm_arm_home")},{label:n("Away"),on:l.state==="armed_away",go:()=>f("alarm_arm_away")},{label:n("Night"),on:l.state==="armed_night",go:()=>f("alarm_arm_night")}]):m}
    ${c.length?d`<div class="prow"><span>${n("Open")}</span><b>${c.length}</b></div><ul style="margin-top:8px">${c.map(D=>o(a.doors.includes(D)?"mdi:door-open":"mdi:window-open-variant",ge(s,D),n("Open"),{on:!0,sub:`${D.room.name} \xB7 ${W(D.state?.last_changed)}`,svg:a.doors.includes(D)?"door":"window_open",onclick:()=>t.go(D.room)}))}</ul>`:m}
    ${p.length?d`<div class="prow"><span>${n("Locks")}</span><b>${n("tap = lock / unlock")}</b></div><ul style="margin-top:8px">${p.map(D=>{let F=D.state?.state==="locked";return o(F?"mdi:lock":"mdi:lock-open-variant",J(t,D),F?n("Locked"):n("Open"),{on:!F,sub:`${D.room.name} \xB7 ${W(D.state?.last_changed)}`,svg:F?"lock":"lock_open",onclick:()=>t.call("lock",F?"unlock":"lock",{entity_id:D.id})})})}</ul>`:m}
    ${u.length?d`<div class="prow"><span>${n("Cameras")}</span><b>${u.length}</b></div><div class="camgrid">${u.map(D=>d`<div class="camt" @click=${()=>t.openPopup({type:"camera",s:D.state})}>${D.state?.attributes.entity_picture?d`<hcn-cam-snap .src=${D.state.attributes.entity_picture} .stream=${xt(D.state)} .live=${!1}></hcn-cam-snap>`:m}<b>${J(t,D)}</b></div>`)}</div>`:m}`)}var ir=t=>{let e=N(t,"todo").entity;if(e&&t.hass.states[e])return e;let i=Object.keys(t.hass.states).filter(o=>H(o)==="todo"&&!t.hass.entities?.[o]?.hidden);return i.find(o=>/shopping|boodschap|einkauf/i.test(o))||i[0]||null};function or(t,e){let i=t.hass.states[e],o=t.todo?.[e];return i?o&&o.ver===i.last_updated?o.items:(t._todoBusy?.has(e)||((t._todoBusy||(t._todoBusy=new Set)).add(e),t.hass.callWS({type:"todo/item/list",entity_id:e}).then(r=>{t.todo={...t.todo||{},[e]:{ver:i.last_updated,items:r?.items||[]}}}).catch(()=>{t.todo={...t.todo||{},[e]:{ver:i.last_updated,items:o?.items||[]}}}).finally(()=>{t._todoBusy.delete(e),t.requestUpdate()})),o?.items??null):null}var Bi=(t,e,i,o)=>t.call("todo","update_item",{entity_id:e,item:i.uid||i.summary,status:o?"completed":"needs_action"});function ar(t,e){let i=t.hass.states[e],o=or(t,e),r=(o||[]).filter(l=>l.status!=="completed"),a=N(t,e),s=l=>d`<div class=${T({chk:!0,done:l.status==="completed"})} @click=${c=>{c.stopPropagation(),Bi(t,e,l,l.status!=="completed")}}><i>${l.status==="completed"?"\u2713":""}</i><span>${l.summary}</span></div>`;return d`<div class=${T({card:!0,todo:!0,on:r.length>0,acts:Ue(t,e),...fe(a)})} ${V(t,{tap:()=>t.openPopup({type:"todo",id:e})})}>
    <div class="i">${_e(a.icon,"mdi:checkbox-marked-outline","check")}</div>
    <div class="c">${Z(t,e,"state")??(o?r.length?pe(r.length,"{n} open","{n} open"):n("All done"):"\u2026")}</div>
    <div class="n">${a.name||i.attributes.friendly_name||n("Shopping list")}</div>
    <div class="s tlist">${o?r.length?r.slice(0,3).map(s):d`<span class="muted">${n("Nothing on the list")}</span>`:d`<span class="muted">${n("Loading\u2026")}</span>`}</div>
    <div class="lbl"><span>${r.length>3?n("+{n} more",{n:r.length-3})+" \xB7 ":""}${n("tap for the whole list")}</span></div>${nt(t,e)}
  </div>`}function rr(t,e,i,o,r){let a=e.id,s=t.hass.states[a],l=or(t,a)||[],c=l.filter(h=>h.status!=="completed"),p=l.filter(h=>h.status==="completed"),u=async h=>{let f=h.currentTarget.closest(".tadd").querySelector("input"),y=f.value.trim();y&&(f.value="",await t.call("todo","add_item",{entity_id:a,item:y}))};return i(n("List"),N(t,a).name||s?.attributes.friendly_name||n("Shopping list"),c.length?pe(c.length,"{n} open","{n} open")+(p.length?` \xB7 ${pe(p.length,"{n} done","{n} done")}`:""):n("Nothing on the list"),d`
    <div class="tadd"><input type="text" placeholder=${n("Add\u2026")} @keydown=${h=>{h.key==="Enter"&&u(h)}}><button @click=${u}><ha-icon icon="mdi:plus"></ha-icon></button></div>
    <ul>${c.map(h=>o("mdi:checkbox-blank-outline",h.summary,"",{onclick:()=>Bi(t,a,h,!0),sub:h.due?n("due {d}",{d:new Date(h.due).toLocaleDateString(R(),{weekday:"short",day:"numeric",month:"short"})}):""}))}
      ${p.map(h=>o("mdi:checkbox-marked-outline",d`<s>${h.summary}</s>`,"",{on:!0,onclick:()=>Bi(t,a,h,!1)}))}</ul>
    ${p.length?r([{label:n("Clear completed"),go:()=>t.call("todo","remove_completed_items",{entity_id:a})}],"n2"):m}`)}var sn={carbon_dioxide:{l:"CO\u2082",good:800,mid:1200},volatile_organic_compounds:{l:"VOC",good:300,mid:1e3},volatile_organic_compounds_parts:{l:"VOC",good:220,mid:660},pm25:{l:"PM2.5",good:12,mid:35},pm10:{l:"PM10",good:25,mid:50},pm1:{l:"PM1",good:10,mid:25},aqi:{l:"AQI",good:50,mid:100},nitrogen_dioxide:{l:"NO\u2082",good:40,mid:100},ozone:{l:"O\u2083",good:60,mid:120}},Qa=(t,e)=>e==null?0:t==="humidity"?e>=30&&e<=60?0:e>=25&&e<=70?1:2:e<=sn[t].good?0:e<=sn[t].mid?1:2,Ri=()=>[n("Good"),n("So-so"),n("Poor")];function sr(t,e){let i=e.ents.air.map(r=>{let a=r.state?.attributes.device_class,s=S(r.state?.state);return{e:r,dc:a,l:sn[a]?.l||a,v:s,unit:r.state?.attributes.unit_of_measurement||"",rate:q(r.state)?0:Qa(a,s),un:q(r.state)}});e.hum!=null&&i.push({e:e.ents.hum[0],dc:"humidity",l:n("Humidity"),v:e.hum,unit:"%",rate:Qa("humidity",e.hum),un:!1});let o=["carbon_dioxide","pm25","volatile_organic_compounds","volatile_organic_compounds_parts","aqi","pm10","pm1","nitrogen_dioxide","ozone","humidity"];return i.sort((r,a)=>o.indexOf(r.dc)-o.indexOf(a.dc))}var lr=t=>{let e=t.find(o=>o.dc==="carbon_dioxide"),i=[...t].sort((o,r)=>r.rate-o.rate)[0];return e&&e.rate===2?n("CO\u2082 is high: open a window"):e&&e.rate===1?n("CO\u2082 is rising, airing helps"):i?.rate===2?n("{what} is high",{what:i.l}):i?.rate===1?n("{what} is on the high side",{what:i.l}):n("Fresh air")};function cr(t,e){let i=sr(t,e),o=Math.max(0,...i.map(s=>s.rate)),r="air",a=N(t,r);return d`<div class=${T({card:!0,air:!0,bad:o===2,...fe(a)})} ${V(t,{tap:()=>t.openPopup({type:"air",roomId:e.id})})}>
    <div class="i">${_e(a.icon,"mdi:air-filter","air_purifier")}</div>
    <div class="c"><em class=${`rt r${o}`}>${Ri()[o]}</em></div>
    <div class="n">${a.name||n("Air quality")}</div>
    <div class="s">${lr(i)}</div>
    <div class="lbl gauges">${i.slice(0,4).map(s=>d`<div class=${`r${s.rate}`}><b>${s.un?"\u2013":Me(s.v,s.v!=null&&s.v<10?1:0)}</b><small>${s.l}</small></div>`)}</div>
  </div>`}function dr(t,e,i,o){let r=t.rooms.find(l=>l.id===e.roomId);if(!r)return m;let a=sr(t,r),s=Math.max(0,...a.map(l=>l.rate));return i(r.name,Ri()[s],lr(a),d`<ul>${a.map(l=>o(l.dc==="carbon_dioxide"?"mdi:molecule-co2":l.dc==="humidity"?"mdi:water-percent":l.dc?.startsWith("pm")?"mdi:blur":"mdi:air-filter",l.l,l.un?n("Unavailable"):`${Me(l.v,l.v!=null&&l.v<10?1:0)} ${l.unit}`,{on:l.rate>0,sub:`${Ri()[l.rate]} \xB7 ${ge(t.hass,l.e)}`,onclick:()=>t.moreInfo(l.e.id)}))}</ul>
    <div class="sub" style="margin-top:14px">${n("Good up to {co2} ppm CO\u2082, {pm} \xB5g/m\xB3 fine dust and 30\u201360% humidity.",{co2:sn.carbon_dioxide.good,pm:sn.pm25.good})}</div>`)}var Kn=t=>N(t,"ev"),pr=t=>!!ue(t,Kn(t).battery);function ur(t){let e=Kn(t),i=St(t,e.battery),o=St(t,e.range),r=St(t,e.power),a=ue(t,e.charging),s=ue(t,e.plug),l=r!=null?ue(t,e.power)?.attributes.unit_of_measurement==="kW"?r*1e3:r:null,c=a?I(a)||/charg|laden|laadt/i.test(a.state)&&!/not|niet|disconnect|complete|done|klaar/i.test(a.state):l!=null?l>100:!1,p=s?I(s)||s.state==="connected":c,u=ue(t,e.finish),h=u&&!q(u)&&!isNaN(new Date(u.state))&&new Date(u.state)>Date.now()?new Date(u.state):null,f=ue(t,e.switch);return{soc:i,rng:o,powerW:l,charging:c,plugged:p,finAt:h,sw:f,name:e.name||(ue(t,e.battery)?.attributes.friendly_name||"").replace(/ battery| accu| batterij/i,"")||n("Auto")}}function hr(t){let e=ur(t),i=Kn(t),o="ev",r=N(t,o),a=e.charging?[n("Charging"),e.powerW!=null?`${Me(e.powerW/1e3,1)} kW`:null,e.finAt?n("done at {t}",{t:e.finAt.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}))}):null].filter(Boolean).join(" \xB7 "):e.plugged?n("Plugged in, not charging"):n("Not plugged in"),s=e.sw?d`<div class="ctl row" @click=${l=>l.stopPropagation()}><button class=${T({on:I(e.sw)})} @click=${()=>t.call(H(i.switch)==="input_boolean"?"input_boolean":"switch","toggle",{entity_id:i.switch})}><ha-icon icon=${I(e.sw)?"mdi:stop":"mdi:ev-station"}></ha-icon>${I(e.sw)?n("Stop"):n("Charge")}</button></div>`:m;return d`<div class=${T({card:!0,ev:!0,on:e.charging,appl:!!e.sw,...fe(r)})} style=${`--soc:${Math.max(0,Math.min(100,e.soc??0))}`} ${V(t,{tap:()=>t.openPopup({type:"ev"})})}>
    <div class="i">${_e(r.icon,"mdi:car-electric-outline","ev_charger")}</div>
    <div class="c">${Z(t,o,"state")??(e.charging?n("Charging"):e.plugged?n("Plugged in"):n("Auto"))}</div>
    <div class="ring"><b>${e.soc!=null?Math.round(e.soc):"\u2013"}<small>%</small></b></div>
    <div class="s big">${e.soc!=null?Math.round(e.soc):"\u2013"}<small>%</small>${e.rng!=null?d`<em>${Me(e.rng,0)} ${ue(t,i.range)?.attributes.unit_of_measurement||"km"}</em>`:m}</div>
    <div class="n">${r.name||e.name}</div>
    <div class="meta">${Z(t,o,"label")??a}</div>
    ${s}
  </div>`}function mr(t,e,i,o){let r=ur(t),a=Kn(t),s=c=>c.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})),l=(c,p,u,h,f)=>ue(t,c)?i(p,u,h,{sub:f,onclick:()=>t.moreInfo(c)}):m;return e(n("Auto"),r.name,[r.soc!=null?`${Math.round(r.soc)}%`:null,r.rng!=null?`${Me(r.rng,0)} ${ue(t,a.range)?.attributes.unit_of_measurement||"km"}`:null,r.charging?n("charging"):r.plugged?n("plugged in"):n("not plugged in")].filter(Boolean).join(" \xB7 "),d`
    ${r.sw?o([{label:I(r.sw)?n("Stop charging"):n("Start charging"),on:I(r.sw),go:()=>t.call(H(a.switch)==="input_boolean"?"input_boolean":"switch","toggle",{entity_id:a.switch})}],"n2"):m}
    <div class="evbar"><i style=${`width:${Math.max(0,Math.min(100,r.soc??0))}%`}></i></div>
    <ul>${l(a.battery,"mdi:battery-charging-70",n("Battery"),`${Math.round(r.soc??0)}%`,W(ue(t,a.battery)?.last_updated))}${l(a.range,"mdi:map-marker-distance",n("Range"),`${Me(r.rng,0)} ${ue(t,a.range)?.attributes.unit_of_measurement||"km"}`)}${l(a.power,"mdi:flash-outline",n("Charging power"),r.powerW!=null?`${Me(r.powerW/1e3,1)} kW`:"\u2013")}${r.finAt?i("mdi:clock-end",n("Done at"),s(r.finAt)):m}${l(a.charging,"mdi:ev-station",n("Charge"),r.charging?n("Yes"):n("No"))}${l(a.plug,"mdi:power-plug-outline",n("Plugged in"),r.plugged?n("Yes"):n("No"))}</ul>`)}var Zn=t=>Object.values(t.hass.states).filter(e=>H(e.entity_id)==="timer"&&!t.hass.entities?.[e.entity_id]?.hidden).sort((e,i)=>(e.state==="active"?0:1)-(i.state==="active"?0:1)||(e.attributes.friendly_name||"").localeCompare(i.attributes.friendly_name||"")),qi=t=>t.state==="active"&&t.attributes.finishes_at?Math.max(0,Math.round((new Date(t.attributes.finishes_at)-Date.now())/1e3)):t.state==="paused"&&t.attributes.remaining?Nl(t.attributes.remaining):null,Nl=t=>{let e=/^(\d+):(\d+):(\d+)/.exec(t||"");return e?+e[1]*3600+ +e[2]*60+ +e[3]:null},Hi=t=>t==null?"":t>=3600?`${Math.floor(t/3600)}:${String(Math.floor(t%3600/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`:`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,Gi=t=>`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}:00`,gr=(t,e,i)=>t.call("timer","start",{entity_id:e,duration:Gi(i)});function Qn(t,e,i){let o=t._live||(t._live=new Set);i?o.add(e):o.delete(e),o.size&&!t._liveT&&(t._liveT=setInterval(()=>{if(!t.isConnected){clearInterval(t._liveT),t._liveT=null;return}t.requestUpdate()},1e3)),!o.size&&t._liveT&&(clearInterval(t._liveT),t._liveT=null)}function fr(t){let e=Zn(t),i=e.filter(s=>s.state==="active"),o="timers",r=N(t,o),a=i[0]||e[0];return Qn(t,"timers",i.length>0),d`<div class=${T({card:!0,timers:!0,on:i.length>0,...fe(r)})} ${V(t,{tap:()=>t.openPopup({type:"timers"})})}>
    <div class="i">${_e(r.icon,"mdi:timer-outline","timer")}</div>
    <div class="c">${Z(t,o,"state")??(i.length?pe(i.length,"{n} running","{n} running"):n("None running"))}</div>
    <div class="n">${r.name||n("Timers")}</div>
    <div class="s trows">${e.slice(0,3).map(s=>d`<div class=${T({on:s.state==="active"})}><span>${s.attributes.friendly_name||s.entity_id}</span><b>${s.state==="active"?Hi(qi(s)):s.state==="paused"?`${Hi(qi(s))} \u23F8`:n("done")}</b></div>`)}${e.length?m:d`<div><span>${n("No timers in Home Assistant")}</span></div>`}</div>
    ${a?d`<div class="lbl chips" @click=${s=>s.stopPropagation()}>${a.state==="active"?[5,15,60].map(s=>d`<button @click=${()=>t.call("timer","change",{entity_id:a.entity_id,duration:Gi(s)})}>+${s}</button>`):[5,15,60].map(s=>d`<button @click=${()=>gr(t,a.entity_id,s)}>${s}</button>`)}<span>${a.state==="active"?n("min more"):n("min \xB7 {n}",{n:a.attributes.friendly_name||""})}</span></div>`:m}
  </div>`}function br(t,e,i,o){let r=Zn(t),a=r.filter(l=>l.state==="active");Qn(t,"timers",a.length>0);let s=l=>{let c=qi(l),p=l.attributes.friendly_name||l.entity_id;return d`<div class=${T({trow:!0,on:l.state==="active"})}>
      <div class="tn">${p}<small>${l.state==="active"?n("done at {t}",{t:new Date(l.attributes.finishes_at).toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}))}):l.state==="paused"?n("paused"):n("idle")}${l.attributes.duration?` \xB7 ${l.attributes.duration}`:""}</small></div>
      <b class="tv">${c!=null?Hi(c):"\u2013"}</b>
      <div class="tb">${l.state==="active"?d`<button @click=${()=>t.call("timer","pause",{entity_id:l.entity_id})}><ha-icon icon="mdi:pause"></ha-icon></button><button @click=${()=>t.call("timer","change",{entity_id:l.entity_id,duration:Gi(5)})}>+5</button><button @click=${()=>t.call("timer","cancel",{entity_id:l.entity_id})}><ha-icon icon="mdi:close"></ha-icon></button>`:l.state==="paused"?d`<button class="on" @click=${()=>t.call("timer","start",{entity_id:l.entity_id})}><ha-icon icon="mdi:play"></ha-icon></button><button @click=${()=>t.call("timer","cancel",{entity_id:l.entity_id})}><ha-icon icon="mdi:close"></ha-icon></button>`:[5,15,30,60].map(u=>d`<button @click=${()=>gr(t,l.entity_id,u)}>${u}</button>`)}</div>
    </div>`};return e(n("Timers"),a.length?pe(a.length,"{n} running","{n} running"):n("No timer running"),r.length?n("tap a number to start (minutes)"):n("Create a timer helper in Home Assistant"),d`<div class="trows2">${r.map(s)}</div>`)}var Wi=t=>t.config.home?.energy||{},vr=t=>!!ue(t,Wi(t).solar),Li=(t,e)=>{let i=ue(t,e),o=S(i?.state);return o==null?null:i.attributes.unit_of_measurement==="kW"?o*1e3:o};function Yi(t){let e=Wi(t),i=Li(t,e.solar),o=Li(t,e.batteryPower),r=St(t,e.battery),a=Li(t,e.power);if(a==null&&i==null)return null;let s=e.batteryInverted?-(o??0):o??0,l,c;e.powerIs==="house"?(c=a,l=a!=null?a-(i??0)+s:null):(l=a,c=a!=null?a+(i??0)-s:i!=null?i-s:null);let p=c>0?Math.max(0,Math.min(1,((i??0)+Math.max(0,-s)-Math.max(0,-(l??0)))/c)):null;return{solar:i,grid:l,house:c,batt:o==null?null:s,soc:r,own:p}}function wr(t){let e=Wi(t),i=Yi(t),o="solar",r=N(t,o),a=St(t,e.solarToday),s=t.energyHist||{};e.solarToday&&(!s.at||Date.now()-s.at>10*6e4)&&t.loadEnergyToday();let l=s.sol||[],c=Math.max(...l.map(u=>u.v||0),.001),p=[a!=null?n("Today {n} kWh",{n:Me(a)}):null,i?.soc!=null?n("battery {n}%",{n:Math.round(i.soc)}):null,i?.grid!=null&&i.grid<-20?n("{w} W to the grid",{w:Me(-i.grid,0)}):null].filter(Boolean);return d`<div class=${T({card:!0,plug:!0,solar:!0,on:(i?.solar??0)>20,...fe(r)})} ${V(t,{tap:()=>t.openPopup({type:"energy"})})}>
    <div class="i">${_e(r.icon,"mdi:solar-power-variant-outline","solar")}</div>
    <div class="c">${Z(t,o,"state")??(i?.own!=null?n("{n}% own power",{n:Math.round(i.own*100)}):n("Solar"))}</div>
    <div class="s big">${i?.solar!=null?Me(i.solar,0):"\u2013"}<small>W</small></div>
    <div class="n">${r.name||n("Solar")}</div>
    <div class="meta">${Z(t,o,"label")??p.map((u,h)=>d`${h?ce():m}${u}`)}</div>
    ${l.length?d`<div class="lbl bars">${l.map(u=>d`<i class=${T({on:u.v>.01,sun:!0})} style="height:${Math.max(9,(u.v||0)/c*100)}%"></i>`)}</div>`:i?.soc!=null?d`<div class="lbl"><span>${n("Battery {n}%",{n:Math.round(i.soc)})}${i.batt?d`${ce()}${i.batt>0?n("charging"):n("discharging")} ${Me(Math.abs(i.batt),0)} W`:m}</span></div>`:m}
  </div>`}var Ui=t=>N(t,"garden"),xr=t=>(Ui(t).zones||[]).some(e=>ue(t,e)),wt=t=>I(t)||t?.state==="open",Ni=(t,e)=>{let i=ue(t,e),o=H(e);return o==="valve"?t.call("valve",wt(i)?"close_valve":"open_valve",{entity_id:e}):t.call(o==="input_boolean"?"input_boolean":"switch","toggle",{entity_id:e})};function yr(t){let e=Ui(t),i=(e.zones||[]).map(h=>ue(t,h)).filter(Boolean),o=i.filter(wt),r="garden",a=N(t,r),s=ue(t,e.next),l=St(t,e.rain),c=s&&!q(s)?s.attributes.device_class==="timestamp"&&!isNaN(new Date(s.state))?W(s.state).replace(/^(\d)/,n("in")+" $1"):s.state:null,p=h=>(N(t,h.entity_id).name||h.attributes.friendly_name||h.entity_id).replace(/\b(sproei|irrigat|zone)\w*/gi,"").trim()||h.attributes.friendly_name,u=[o.length?n("Running: {z}",{z:o.map(p).join(", ")}):null,c?n("Next {t}",{t:c}):null,l!=null?n("{n} mm rain today",{n:Me(l)}):null].filter(Boolean);return d`<div class=${T({card:!0,garden:!0,on:o.length>0,...fe(a)})} ${V(t,{tap:()=>t.openPopup({type:"garden"})})}>
    <div class="i">${_e(a.icon,"mdi:sprinkler-variant","plant")}</div>
    <div class="c">${Z(t,r,"state")??(o.length?pe(o.length,"{n} zone on","{n} zones on"):n("Off"))}</div>
    <div class="n">${a.name||n("Garden")}</div>
    <div class="s">${Z(t,r,"label")??(u.length?u.map((h,f)=>d`${f?ce():m}${h}`):n("Watering per zone"))}</div>
    <div class="lbl chips" @click=${h=>h.stopPropagation()}>${i.slice(0,4).map(h=>d`<button class=${T({on:wt(h)})} @click=${()=>Ni(t,h.entity_id)}>${p(h)}</button>`)}</div>
  </div>`}function kr(t,e,i,o){let r=Ui(t),a=(r.zones||[]).map(p=>ue(t,p)).filter(Boolean),s=a.filter(wt),l=ue(t,r.next),c=ue(t,r.rain);return e(n("Garden"),s.length?pe(s.length,"{n} zone on","{n} zones on"):n("Off"),n("tap a zone to start or stop"),d`
    ${s.length?o([{label:n("All off"),go:()=>s.forEach(p=>Ni(t,p.entity_id))}],"n2"):m}
    <ul>${a.map(p=>i(wt(p)?"mdi:water":"mdi:water-outline",N(t,p.entity_id).name||p.attributes.friendly_name,wt(p)?n("On"):n("Off"),{on:wt(p),sub:xe(p.last_changed),onclick:()=>Ni(t,p.entity_id)}))}
      ${l?i("mdi:calendar-clock",n("Next run"),l.attributes.device_class==="timestamp"&&!isNaN(new Date(l.state))?new Date(l.state).toLocaleString(R(),re({weekday:"short",hour:"2-digit",minute:"2-digit"})):l.state,{onclick:()=>t.moreInfo(l.entity_id)}):m}
      ${c?i("mdi:weather-rainy",n("Rain today"),`${c.state} ${c.attributes.unit_of_measurement||"mm"}`,{onclick:()=>t.moreInfo(c.entity_id)}):m}</ul>`)}var Xl=t=>/sproei|irrig|beregen|water|tuin|garden|zone|kraan|valve|sprinkler|lawn|gazon|border|pot/i.test(t.entity_id+" "+(t.attributes.friendly_name||""));function $r(t,e,i,o,r){let a=t.hass,s=p=>["W","kW"].includes(p.attributes.unit_of_measurement),l=p=>p.attributes.unit_of_measurement==="%",c=(p,u)=>o({[p]:u||void 0});if(e==="todo")return r(n("List"),ne(a,"todo",i.entity,p=>c("entity",p),{empty:n("automatic (shopping list)")}),n("any to-do entity, Home Assistant's shopping list included"));if(e==="ev")return d`
    ${r(n("Battery"),ne(a,"sensor",i.battery,p=>c("battery",p),{empty:n("choose"),filter:l}),n("the card shows up once the battery is chosen"))}
    ${r(n("Range"),ne(a,"sensor",i.range,p=>c("range",p),{empty:n("none"),filter:p=>/km|mi/.test(p.attributes.unit_of_measurement||"")}))}
    ${r(n("Charging power"),ne(a,"sensor",i.power,p=>c("power",p),{empty:n("none"),filter:s}),"W / kW")}
    ${r(n("Charging"),ln(a,["binary_sensor","sensor"],i.charging,p=>c("charging",p),n("derive from the power")),n("a binary sensor or a status sensor"))}
    ${r(n("Plugged in"),ne(a,"binary_sensor",i.plug,p=>c("plug",p),{empty:n("none")}))}
    ${r(n("Done at"),ne(a,"sensor",i.finish,p=>c("finish",p),{empty:n("none"),filter:p=>p.attributes.device_class==="timestamp"}),n("when the battery is full"))}
    ${r(n("Charging on/off"),ln(a,["switch","input_boolean"],i.switch,p=>c("switch",p),n("none")),n("button on the card"))}`;if(e==="garden"){let p=Object.values(a.states).filter(y=>["switch","valve","input_boolean"].includes(H(y.entity_id))).sort((y,w)=>(y.attributes.friendly_name||"").localeCompare(w.attributes.friendly_name||"")),u=i.zones||[],h=!!t._zonesAll,f=p.filter(y=>h||Xl(y)||u.includes(y.entity_id));return d`
      ${r(n("Zones"),d`<div class="chips">${f.map(y=>{let w=u.includes(y.entity_id);return d`<button class=${w?"on":""} title=${y.entity_id} @click=${()=>c("zones",w?u.filter(D=>D!==y.entity_id):[...u,y.entity_id])}>${y.attributes.friendly_name||y.entity_id}</button>`})}${f.length<p.length?d`<button class="more" @click=${()=>{t._zonesAll=!0,t.requestUpdate()}}>${n("all switches\u2026")}</button>`:m}${f.length?m:d`<small>${n("No switches or valves found")}</small>`}</div>`,n("the switches or valves of the sprinklers; {n} chosen",{n:u.length}))}
      ${r(n("Next run"),ne(a,"sensor",i.next,y=>c("next",y),{empty:n("none")}),n("a time or a text"))}
      ${r(n("Rain today"),ne(a,"sensor",i.rain,y=>c("rain",y),{empty:n("none"),filter:y=>/mm/.test(y.attributes.unit_of_measurement||"")}))}`}return m}function Dr(t,e,i,o){let r=t.hass,a=e.home?.energy||{},s=c=>["W","kW"].includes(c.attributes.unit_of_measurement),l=c=>c.attributes.unit_of_measurement==="%";return d`
    ${o(n("Solar power now"),ne(r,"sensor",a.solar,c=>i("solar",c),{empty:n("none"),filter:s}),n("the solar card on the home view and the power flow in the energy popup"))}
    ${o(n("Solar today"),ne(r,"sensor",a.solarToday,c=>i("solarToday",c),{empty:n("none"),filter:c=>c.attributes.unit_of_measurement==="kWh"}),"kWh")}
    ${o(n("Home battery"),ne(r,"sensor",a.battery,c=>i("battery",c),{empty:n("none"),filter:l}),"%")}
    ${o(n("Battery power"),ne(r,"sensor",a.batteryPower,c=>i("batteryPower",c),{empty:n("none"),filter:s}),n("positive = charging"))}
    ${o(n("Battery inverted"),yt(!!a.batteryInverted,c=>i("batteryInverted",c||void 0)),n("when the sensor is positive while discharging"))}
    ${o(n("Power sensor measures"),d`<div class="seg">${[["grid",n("the grid (smart meter)")],["house",n("the whole house")]].map(([c,p])=>d`<button class=${(a.powerIs||"grid")===c?"on":""} @click=${()=>i("powerIs",c==="grid"?void 0:c)}>${p}</button>`)}</div>`,n("the Power now sensor above"))}`}var _r=`
  /* household: avatars in the middle, who is away at the bottom */
  .card.people{grid-template-areas:"i c" ". ." "s s" "n n" ". ." "l l"}
  .card.people .s{overflow:visible;margin:0 0 8px;grid-area:s;gap:8px}
  .card.people .n{grid-area:n}
  .card.people .s span{flex:none;width:38px;height:38px;font-size:14px}
  .card.people .s span.away{opacity:.45;filter:grayscale(1)}
  .card.people .lbl{text-transform:none;letter-spacing:0;font-size:12px;font-weight:500}
  /* security chips */
  .card .lbl.chips.secc{align-items:center}
  .card .lbl.chips.secc span{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid var(--line);font-size:11px;font-weight:700;letter-spacing:0;line-height:1;color:var(--fg-2)}
  .card .lbl.chips.secc span img.ico{width:14px;height:14px;opacity:.85}
  .card .lbl.chips.secc span small{font-size:10px;opacity:.6;line-height:1;margin-left:-3px}
  .card .lbl.chips.secc span.warn{background:rgba(242,122,92,.35);color:#ffd9cf;border-color:transparent}
  .card.security.warn .c{color:#ffb8a6}
  .popup .camgrid{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:8px}
  .popup .camt{position:relative;height:110px;border-radius:var(--r-sm);overflow:hidden;background:rgba(0,0,0,.3);cursor:pointer}
  .popup .camt hcn-cam-snap{position:absolute;inset:0}
  .popup .camt b{position:absolute;left:10px;bottom:8px;font-size:12px;text-shadow:0 1px 4px rgba(0,0,0,.7)}
  /* to-do: check rows inside the card */
  .card.todo .tlist{white-space:normal;display:flex;flex-direction:column;gap:3px;margin-top:8px;overflow:hidden}
  .card.todo .chk{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:600;color:#fff;min-width:0;padding:2px 0;cursor:pointer}
  .card.todo .chk i{width:17px;height:17px;border-radius:5px;border:1.5px solid rgba(255,255,255,.5);display:grid;place-items:center;font-size:10px;font-style:normal;flex:none}
  .card.todo .chk.done{opacity:.45;text-decoration:line-through}
  .card.todo .chk.done i{background:#fff;color:#1d1d1f;border-color:#fff}
  .card.todo .chk span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .card.todo .muted{color:var(--fg-3);font-weight:500}
  .popup .tadd{display:flex;gap:6px;margin-top:6px}
  .popup .tadd input{flex:1;border:0;border-radius:var(--r-sm);padding:12px 14px;background:rgba(0,0,0,.3);color:#fff;font:inherit;font-size:14px;outline:none}
  .popup .tadd button{width:46px;border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:grid;place-items:center}
  .popup li s{opacity:.6}
  /* air quality: rating in the corner, four gauges at the bottom */
  .card.air .c em{font-style:normal;padding:4px 9px;border-radius:999px;background:rgba(143,209,106,.25);color:#d8f3c7}
  .card.air .c em.r1{background:rgba(242,182,58,.3);color:#ffe3a6}
  .card.air .c em.r2{background:rgba(242,122,92,.35);color:#ffd9cf}
  .card.air .lbl.gauges{display:flex;gap:4px;height:auto;overflow:visible;text-transform:none;letter-spacing:0}
  .card.air .lbl.gauges div{flex:1;min-width:0;text-align:center;padding:5px 2px 4px;border-radius:var(--r-sm);background:rgba(255,255,255,.08);box-shadow:inset 0 -3px 0 #8fd16a}
  .card.air .lbl.gauges div.r1{box-shadow:inset 0 -3px 0 #f2b63a}
  .card.air .lbl.gauges div.r2{box-shadow:inset 0 -3px 0 #f27a5c}
  .card.air .lbl.gauges b{display:block;font-size:15px;font-weight:700;color:#fff;line-height:1.1}
  .card.air .lbl.gauges small{font-size:9px;letter-spacing:1px;text-transform:uppercase;color:var(--fg-3)}
  .card.air{padding-bottom:calc(var(--cp) + 8px)}
  .card.air .lbl.gauges{position:absolute;left:var(--cp);right:var(--cp);bottom:var(--cp)}
  /* EV: a ring on the right with the charge */
  .card.ev{padding-right:calc(var(--cp) + 70px);grid-template-areas:"i c" ". ." "s s" "n n" "l l" ". .";grid-template-rows:max-content 1fr max-content max-content max-content 1fr}
  .card.ev .ring{position:absolute;right:var(--cp);top:50%;transform:translateY(-50%);width:62px;height:62px;border-radius:50%;background:conic-gradient(#fff calc(var(--soc) * 1%),rgba(255,255,255,.15) 0);display:grid;place-items:center}
  .card.ev .ring::before{content:"";position:absolute;inset:6px;border-radius:50%;background:rgba(40,44,50,.9)}
  .card.ev .ring b{position:relative;font-size:14px;font-weight:700;letter-spacing:-.3px}
  .card.ev .ring b small{font-size:9px;font-weight:600;opacity:.7}
  .card.ev .s.big em{font-style:normal;font-size:15px;font-weight:600;letter-spacing:0;color:var(--fg-2);margin-left:10px}
  .card.ev .meta{grid-area:l;font-size:13px;font-weight:500;color:var(--fg-3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card.ev.on .ring{background:conic-gradient(#8fd16a calc(var(--soc) * 1%),rgba(255,255,255,.15) 0)}
  .card.ev .c{right:calc(var(--cp) + 70px)}
  .popup .form .chips button.more{opacity:.7;font-style:italic}
  .popup .evbar{height:8px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:14px}
  .popup .evbar i{display:block;height:100%;background:#fff;border-radius:4px}
  /* timers */
  .card.timers .trows{white-space:normal;display:flex;flex-direction:column;gap:4px;margin-top:8px;overflow:hidden}
  .card.timers .trows div{display:flex;justify-content:space-between;gap:10px;font-size:13px;font-weight:600;color:var(--fg-2);min-width:0}
  .card.timers .trows div span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .card.timers .trows div b{font-weight:700;color:#fff;font-variant-numeric:tabular-nums;flex:none}
  .card.timers .trows div:not(.on) b{color:var(--fg-3);font-weight:600}
  .card.timers .lbl.chips span{font-size:10px;letter-spacing:1px;color:var(--fg-3);margin-left:4px;overflow:hidden;text-overflow:ellipsis}
  .popup .trows2{display:flex;flex-direction:column;gap:4px;margin-top:14px}
  .popup .trow{display:grid;grid-template-columns:1fr max-content max-content;gap:12px;align-items:center;padding:12px 14px;border-radius:var(--r-sm);background:rgba(255,255,255,.08);border:1px solid var(--line);font-size:14px;font-weight:600}
  .popup .trow.on{background:rgba(255,255,255,.2);border-color:var(--line-on)}
  .popup .trow .tn small{display:block;font-size:11px;font-weight:500;opacity:.65;margin-top:2px}
  .popup .trow .tv{font-size:20px;font-weight:700;letter-spacing:-.5px;font-variant-numeric:tabular-nums}
  .popup .trow .tb{display:flex;gap:4px}
  .popup .trow .tb button{min-width:36px;height:36px;padding:0 10px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer;display:grid;place-items:center}
  .popup .trow .tb button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .popup .trow .tb button ha-icon{--mdc-icon-size:16px}
  /* solar bars in the accent colour */
  .card.solar .lbl.bars i.sun{background:rgba(242,182,58,.35)}
  .card.solar .lbl.bars i.sun.on{background:var(--accent)}
  /* garden zone chips */
  .card.garden .lbl.chips button{max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  @media (max-width:900px){
    .card.people .lbl{display:none}
    .card.people .s span{width:34px;height:34px;font-size:12px}
    .card.air .lbl.gauges b{font-size:12px}
    .card.air .lbl.gauges small{font-size:7px}
    .card.ev{padding-right:calc(var(--cp) + 52px)}
    .card.ev .ring{width:48px;height:48px}
    .card.ev .ring b{font-size:11px}
    .card.ev .c{right:calc(var(--cp) + 52px)}
    .card.ev .meta,.card.ev .s.big em{display:none}
    .card.timers .lbl.chips span{display:none}
    .card .lbl.chips.secc span{height:24px;padding:0 6px;font-size:10px;gap:3px}
    .card .lbl.chips.secc span small{display:none}
    .card .lbl.chips{gap:3px}
    .popup .camgrid{grid-template-columns:1fr}
    .popup .trow{grid-template-columns:1fr max-content;gap:8px 12px}
    .popup .trow .tb{grid-column:1/-1}
  }
`;var Gl=1e4,cn=class extends Re{constructor(){super(),this.interval=Gl,this.live=!1,this._cur=null,this._prev=null,this._liveSrc=null,this._gen=0,this._onVis=()=>{document.hidden?this._stop():this._start(!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVis),this._start(!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVis),this._stop(),this._gen++}updated(e){e.has("live")?this.live?(this._stop(),this._liveSrc=this.stream||null):(this._liveSrc=null,this._start(!0)):this.live&&e.has("stream")&&!this._liveSrc?this._liveSrc=this.stream||null:e.has("src")&&e.get("src")!==void 0&&!this._cur&&this._load()}_liveErr(){clearTimeout(this._rt),this._rt=setTimeout(()=>{this.live&&this.isConnected&&this.stream&&(this._liveSrc=`${this.stream}${this.stream.includes("?")?"&":"?"}r=${Date.now()}`)},3e3)}_start(e){this._stop(),!this.live&&(e&&this._load(),this._t=setInterval(()=>this._load(),this.interval))}_stop(){clearInterval(this._t),this._t=null}async _load(){if(!this.src||document.hidden)return;let e=++this._gen,i=`${this.src}${this.src.includes("?")?"&":"?"}t=${Date.now()}`,o=new Image;o.src=i;try{await o.decode()}catch{return}e!==this._gen||!this.isConnected||(this._prev=this._cur,this._cur=i,clearTimeout(this._pt),this._pt=setTimeout(()=>{this._prev=null},600))}render(){return this.live?this._liveSrc?d`<img src=${this._liveSrc} alt="" @error=${()=>this._liveErr()}>`:m:d`${this._cur?d`<img src=${this._cur} alt="">`:m}
      ${this._prev?d`<img class="old" src=${this._prev} alt="">`:m}`}};_t(cn,"properties",{src:{type:String},stream:{type:String},live:{type:Boolean},interval:{type:Number},_cur:{state:!0},_prev:{state:!0},_liveSrc:{state:!0}}),_t(cn,"styles",Gt`
    :host{display:block;position:absolute;inset:0;overflow:hidden;background:rgba(0,0,0,.25)}
    img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
    img.old{animation:out .5s ease-out both}
    @keyframes out{to{opacity:0}}
  `);customElements.get("hcn-cam-snap")||customElements.define("hcn-cam-snap",cn);var Wl=500;function Yl(t,e){let i=null,o=!1,r=0,a=0,s=()=>{clearTimeout(i),i=null},l={opts:e,"@pointerdown":c=>{c.target.closest(".ctl, .slider, .vslider, .seg")||c.target.closest("button")&&c.target.closest("button")!==c.currentTarget||(o=!1,r=c.clientX,a=c.clientY,i=setTimeout(()=>{if(o=!0,l.opts.hold){l.opts.hold();try{navigator.vibrate?.(10)}catch{}}},Wl))},"@pointermove":c=>{Math.hypot(c.clientX-r,c.clientY-a)>8&&s()},"@pointerup":s,"@pointerleave":s,"@pointercancel":s,"@click":c=>{if(!(c.target.closest(".ctl, .slider, .vslider, .seg")||c.target.closest("button")&&c.target.closest("button")!==c.currentTarget)&&!(Date.now()-(c.currentTarget.__skipClick||0)<500)){if(o||t.stripDragged()){o=!1;return}(l.opts.tap||l.opts.hold)?.()}},"@contextmenu":c=>c.preventDefault()};return l}var Ul=(t,e)=>{for(let[i,o]of Object.entries(e))i.startsWith("@")&&t.addEventListener(i.slice(1),o)},Jl={"mdi:thermometer":"thermometer","mdi:water-outline":"water","mdi:water-percent":"water","mdi:water-alert-outline":"leak","mdi:motion-sensor":"motion","mdi:dishwasher":"dishwasher","mdi:washing-machine":"washing_machine","mdi:tumble-dryer":"dryer","mdi:stove":"oven","mdi:microwave":"microwave","mdi:coffee-maker":"coffee","mdi:water-boiler":"boiler","mdi:power-plug-outline":"plug","mdi:power-socket-eu":"plug","mdi:television-play":"tv","mdi:television-classic":"tv","mdi:palette-outline":"sparkles","mdi:checkbox-blank-circle-outline":"sensor","mdi:smoke-detector-outline":"smoke","mdi:battery":"battery","mdi:battery-20":"battery","mdi:battery-50":"battery","mdi:robot-outline":"robot","mdi:code-braces":"code","mdi:swap-vertical":"swap","mdi:server":"server","mdi:server-outline":"server","mdi:chip":"chip","mdi:harddisk":"harddisk","mdi:update":"update","mdi:home-import-outline":"home","mdi:home-assistant":"home","mdi:solar-power-variant-outline":"solar","mdi:timer-outline":"timer","mdi:devices":"devices","mdi:floor-plan":"floorplan","mdi:counter":"counter","mdi:shape-outline":"shapes","mdi:lan-disconnect":"network_off","mdi:radar":"radar","mdi:cctv":"camera","mdi:door":"door","mdi:window-closed-variant":"window","mdi:fire":"gas","mdi:flash-outline":"electric","mdi:lightning-bolt-outline":"electric","mdi:lightbulb-outline":"lamp","mdi:trash-can-outline":"trash","mdi:calendar-blank-outline":"calendar","mdi:fan":"fan","mdi:lock":"lock","mdi:lock-open-variant":"lock_open","mdi:lock-clock":"lock"},Vl=[[/cpu|chip|memory/,"chip"],[/harddisk|disk|database/,"harddisk"],[/thermometer|temperature/,"thermometer"],[/water|humidity/,"water"],[/battery/,"battery"],[/lightning|flash/,"electric"],[/server/,"server"],[/timer|clock/,"timer"],[/lan|network|wifi|ethernet|router/,"access_point"],[/update|restart|reload/,"update"],[/motion|walk/,"motion"],[/door/,"door"],[/window/,"window"],[/lightbulb|lamp/,"lamp"],[/home/,"home"],[/television|monitor/,"tv"],[/fan/,"fan"]],Kl=t=>Jl[t]||(t?.startsWith("mdi:")?Vl.find(([e])=>e.test(t))?.[1]:null),Vi=t=>typeof t=="string"&&t.startsWith("hacasa:")?t.slice(7)==="logo"?"hacasa":t.slice(7):null,oe=(t,e)=>(e=e||Vi(t)||Kl(t))?d`<img class="ico" src=${ie(e)} alt="">`:d`<ha-icon icon=${t}></ha-icon>`,se=t=>Vi(t)?d`<ha-icon class="own" style=${`--own:url("${ie(Vi(t))}")`}></ha-icon>`:d`<ha-icon icon=${t}></ha-icon>`,_e=(t,e,i)=>t?se(t):oe(e,i),dn=(t,e)=>e.startsWith("device:")?"appliance":e.split(".")[0],N=(t,e)=>{let i=dn(t,e),o=t._prevDef?.type===i?t._prevDef:null;return{...o?o.draft:(t.config.cardDefaults||{})[i]||{},...o?{}:t._preview?.id===e?t._preview.draft:(t.config.cards||{})[e]||{}}},Zl=t=>/^(false|0|no|off|none|unknown|unavailable|)$/i.test(String(t??"").trim());function pn(t,e,i,o){if(!i)return!1;let r=t.templates?.[e];if(!r||r.error)return!1;if(r.visible===void 0)return!0;let a=Zl(r.visible);return o?!a:a}function ei(t,e,i){if(e.visEntity){let o=t.hass.states[e.visEntity];if(!o)return!1;let r=o.state,a=String(e.visValue??""),s=S(r),l=S(a),c=e.visOp==="ne"?r!==a:e.visOp==="gt"?s!=null&&l!=null&&s>l:e.visOp==="lt"?s!=null&&l!=null&&s<l:r===a;return e.tplVisibleInvert?c:!c}return e.tplVisible?pn(t,i,e.tplVisible,e.tplVisibleInvert):!1}function tt(t,e,i,o){let r=N(t,e),a=c=>c==="toggle"&&i?i:c==="popup"?o:c==="more"?()=>t.moreInfo(e.startsWith("device:")&&r.key||e):c==="none"?()=>{}:null,s=a(r.tap)||i||o,l=a(r.hold)||o;return{tap:s,hold:l}}var fe=t=>({noname:!!t.hideName,nosub:!!t.hideSub,nostate:!!t.hideState});function nt(t,e,i){let o=(N(t,e).actions||[]).filter(a=>a&&a.label&&a.service);if(!o.length)return m;let r=a=>s=>{s.stopPropagation();let[l,c]=a.service.split("."),p={};try{p=a.data?JSON.parse(a.data):{}}catch{}!p.entity_id&&!e.startsWith("device:")&&(p.entity_id=i||e),t.call(l,c,p)};return d`<div class="ctl row" @click=${a=>a.stopPropagation()}>${o.slice(0,3).map(a=>d`<button @click=${r(a)}>${a.icon?se(a.icon):m}${a.label}</button>`)}</div>`}var Z=(t,e,i)=>{let o=t.templates?.["card:"+e]?.[i];return o==null||o===""?null:String(o)},Ue=(t,e)=>(N(t,e).actions||[]).some(i=>i&&i.label&&i.service),J=(t,e)=>N(t,e.id).name||ge(t.hass,e),io=(t,e)=>!!N(t,e).hidden,Le=(t,e,i,o)=>_e(N(t,e).icon,i,o),ti=(t,e,i,o)=>tt(t,e,i,o),ce=()=>d`<i class="dt"></i>`,ni=t=>t&&t.charAt(0).toUpperCase()+t.slice(1),ye=()=>d`<span class="ua" title=${n("Unavailable")}><ha-icon icon="mdi:alert-circle-outline"></ha-icon></span>`;function Ql(t){let e=t?.attributes||{},i=e.color_mode,o=null;if(["hs","rgb","xy","rgbw","rgbww"].includes(i)&&e.rgb_color)o=e.rgb_color;else if(i==="color_temp"&&e.color_temp_kelvin){let l=e.color_temp_kelvin;o=l<3e3?[255,190,120]:l<4500?[255,225,190]:[205,225,255]}else!i&&e.rgb_color&&(o=e.rgb_color);if(!o)return null;let[r,a,s]=o;return`linear-gradient(135deg, rgba(${r},${a},${s},.08), rgba(${r},${a},${s},.08)), rgba(255,255,255,.4)`}var Cr=[["#ffb46e",2700,"warm white"],["#fff2e0",4e3,"neutral white"],["#cfe3ff",5500,"cool white"]],ec=["#ffb46e","#f27a5c","#7fb6ff","#9fcf8a"],tc=t=>{let e=/^#?([0-9a-f]{6})$/i.exec(t.trim());return e?[0,2,4].map(i=>parseInt(e[1].slice(i,i+2),16)):null},Je=t=>{let e=t?.attributes?.supported_color_modes||[];return{rgb:e.some(i=>["hs","rgb","xy","rgbw","rgbww"].includes(i)),ct:e.includes("color_temp"),dim:e.some(i=>i!=="onoff")}};function Ki(t,e,i){let o=t.lightHist?.[e];if(!o)return t.loadLightHist(e),d`<div class="lbl"><span>…</span></div>`;let r=`${Math.floor(o.onMin/60)?`${Math.floor(o.onMin/60)} ${n("h")} `:""}${o.onMin%60} min`;if(i.todayStyle==="text")return d`<div class="lbl today"><span>${n("Today")} <b>${r}</b> ${n("on")}${ce()}<b>${o.count}×</b></span></div>`;let a=new Date().getHours(),s=Array.from({length:24},(l,c)=>(a+1+c)%24);return d`<div class="lbl bars" title=${n("On {t} today",{t:r})}>${s.map(l=>d`<i class=${T({on:o.bars[l]>0})} style="height:${Math.max(9,o.bars[l]*100)}%"></i>`)}</div>`}function un(t,e){if(!N(t,e.id).showBattery||!e.reg?.device_id)return m;let i=t.rooms.flatMap(r=>r.ents.battery).find(r=>r.reg?.device_id===e.reg.device_id),o=i?S(i.state?.state):null;return o==null?m:d`<div class=${T({bat:!0,low:o<=(t.config.home?.lowBattery??20)})}>${oe(o<=20?"mdi:battery-20":o<=50?"mdi:battery-50":"mdi:battery","battery")}${Math.round(o)}%</div>`}var jr=(t,e)=>e?.reg?.device_id&&t.rooms.flatMap(i=>i.ents.battery).find(i=>i.reg?.device_id===e.reg.device_id)||null;function nc(t,e,i,o,r){let a=N(t,e.id),s=Je(i),l=a.bottom||(s.dim?"steps":"none");return l==="today"?Ki(t,e.id,a):Tr(l,s,a,jt(i),c=>t.call("light","turn_on",{entity_id:e.id,...c}))}var jt=t=>{let e=I(t),i=t?.attributes||{};return{on:e,pct:e?Math.round((i.brightness||255)/2.55):0,rgb:e&&i.rgb_color?i.rgb_color:null,kelvin:e?S(i.color_temp_kelvin):null,ctWord:e?Zi(t):""}};function Tr(t,e,i,o,r){let a=s=>l=>{l.stopPropagation(),r(s)};if(t==="steps"&&e.dim){let s=o.on?[25,50,75,100].reduce((l,c)=>Math.abs(c-o.pct)<Math.abs(l-o.pct)?c:l):null;return d`<div class="lbl steps" @click=${l=>l.stopPropagation()}>${[25,50,75,100].map(l=>d`<button class=${T({on:s===l})} @click=${a({brightness_pct:l})}>${l}</button>`)}</div>`}if(t==="colors"&&(e.rgb||e.ct)){if(e.rgb){let c=(i.colors||ec).map(f=>[f,tc(f)]).filter(f=>f[1]).slice(0,6),p=o.rgb,u=f=>p?Math.hypot(f[0]-p[0],f[1]-p[1],f[2]-p[2]):1e9,h=p?c.reduce((f,y)=>u(y[1])<u(f[1])?y:f):null;return d`<div class="lbl cols" @click=${f=>f.stopPropagation()}>${c.map(([f,y])=>d`<button class=${T({on:h===c.find(w=>w[0]===f)&&u(y)<60})} style="background:${f}" @click=${a({rgb_color:y})}></button>`)}${o.ctWord?d`<span>${o.ctWord}</span>`:m}</div>`}let s=o.kelvin,l=s!=null?Cr.reduce((c,p)=>Math.abs(p[1]-s)<Math.abs(c[1]-s)?p:c):null;return d`<div class="lbl cols" @click=${c=>c.stopPropagation()}>${Cr.map(c=>d`<button class=${T({on:l===c})} style="background:${c[0]}" title=${n(c[2])} @click=${a({color_temp_kelvin:c[1]})}></button>`)}${l?d`<span>${n(l[2])}</span>`:m}</div>`}return m}function Zi(t){let e=t?.attributes?.color_temp_kelvin;return!e||t.attributes.color_mode!=="color_temp"?"":e<3300?n("warm white"):e<5e3?n("neutral white"):n("cool white")}function Or(t){let e=(t?.attributes?.friendly_name||"").toLowerCase();return/plafond|ceiling|pendel|hang|spot/.test(e)?"pendent":"lamp"}function oo(t,e){let i=e.state,o=I(i),r=q(i),a=o?Math.round((i.attributes.brightness||255)/2.55):0,s=i?.attributes?.supported_color_modes?.some(c=>c!=="onoff"),l=o&&!N(t,e.id).noColor?Ql(i):null;return d`<div class=${T({card:!0,light:!0,vs:!!s,on:o,unavailable:r,tinted:!!l,acts:Ue(t,e.id),...fe(N(t,e.id))})} style=${l?`background:${l}`:""}
      ${V(t,ti(t,e.id,()=>t.call("light","toggle",{entity_id:e.id}),()=>t.openPopup({type:"light",e})))}>
    ${r?ye():m}
    <div class="i">${Le(t,e.id,"mdi:lightbulb-outline",Or(i))}</div>
    <div class="c">${Z(t,e.id,"state")??(r?n("Unavailable"):o?s?`${a}%`:n("On"):n("Off"))}</div>
    <div class="n">${J(t,e)}</div>
    <div class="s">${Z(t,e.id,"label")??(r?n("Unavailable"):d`${ni(xe(i?.last_changed))}${o&&Zi(i)?d`${ce()}${Zi(i)}`:m}`)}</div>
    ${Z(t,e.id,"foot")!=null?d`<div class="lbl"><span>${Z(t,e.id,"foot")}</span></div>`:nc(t,e,i,o,a)}${un(t,e)}${nt(t,e.id)}
    ${s?d`<div class="vslider" style="--v:${a}%" @pointerdown=${c=>Co(c,p=>p?t.call("light","turn_on",{entity_id:e.id,brightness_pct:p}):t.call("light","turn_off",{entity_id:e.id}))}><i></i></div>`:m}
  </div>`}function ao(t,e){let i=e.state,o=I(i),r=q(i),s=e.id.split(".")[0]==="input_boolean"?"input_boolean":"switch";return d`<div class=${T({card:!0,on:o,unavailable:r,acts:Ue(t,e.id),...fe(N(t,e.id))})}
      ${V(t,ti(t,e.id,()=>t.call(s,"toggle",{entity_id:e.id}),()=>t.openPopup({type:"switch",e})))}>
    ${r?ye():m}
    <div class="i">${Le(t,e.id,"mdi:power-socket-eu","plug")}</div>
    <div class="c">${Z(t,e.id,"state")??(r?n("Unavailable"):o?n("On"):n("Off"))}</div>
    <div class="n">${J(t,e)}</div>
    <div class="s">${Z(t,e.id,"label")??(r?n("Unavailable"):d`${o?n("On"):n("Off")}${ce()}${xe(i?.last_changed)}`)}</div>
    ${Z(t,e.id,"foot")!=null?d`<div class="lbl"><span>${Z(t,e.id,"foot")}</span></div>`:m}${un(t,e)}${nt(t,e.id)}
  </div>`}var ic=[[/netflix/i,"Netflix","#e50914","mdi:netflix"],[/youtube/i,"YouTube","#ff0000","mdi:youtube"],[/plex/i,"Plex","#e5a00d","mdi:plex"],[/spotify/i,"Spotify","#1db954","mdi:spotify"],[/disney/i,"Disney+","#113ccf","mdi:movie-star-outline"],[/amazonvideo|prime ?video|com\.amazon\.avod/i,"Prime Video","#00a8e1","mdi:filmstrip"],[/videoland/i,"Videoland","#e3001b","mdi:filmstrip"],[/npo/i,"NPO Start","#ff6d00","mdi:television-classic"],[/hbo|com\.wbd\.stream|^max$/i,"Max","#002be7","mdi:filmstrip"],[/skyshowtime/i,"SkyShowtime","#5d2ec6","mdi:filmstrip"],[/kodi/i,"Kodi","#17b2e7","mdi:kodi"],[/twitch/i,"Twitch","#9146ff","mdi:twitch"],[/com\.apple\.tv|^tv$|apple ?tv/i,"Apple TV","#555555","mdi:apple"],[/ziggo/i,"Ziggo GO","#f48c00","mdi:television-classic"],[/kpn/i,"KPN TV","#00c300","mdi:television-classic"]],oc=/launcher|leanback|com\.google\.android\.tvlauncher|^home$|^startscherm$/i;function ac(t){if(!t||oc.test(t))return null;let e=ic.find(([o])=>o.test(t));if(e)return{name:e[1],color:e[2],icon:e[3]};let i=t.includes(".")&&!t.includes(" ")&&t.split(".").filter(o=>!/^(com|nl|tv|android|app|apps|google|sony|dtv)$/i.test(o)).pop()||t;return{name:i.charAt(0).toUpperCase()+i.slice(1),color:null,icon:"mdi:television-play"}}function ii(t,e){let i=t.hass.states[e.id]||e.state,o=[i,...(e.linked||[]).map(u=>t.hass.states[u])].filter(u=>u&&!q(u)),r=u=>u.state==="playing"||u.state==="paused",a=o.find(u=>r(u)&&u.attributes.entity_picture)||o.find(u=>r(u)&&u.attributes.media_title)||o.find(u=>u.attributes.media_title&&u.state!=="off")||i,s=a?.attributes||{},l=i?.state==="off"||i?.state==="standby",c=ac(s.app_name||i?.attributes?.app_name||o.find(u=>u.attributes.app_name&&u.state!=="off")?.attributes.app_name||i?.attributes?.source),p=s.media_series_title&&s.media_title?`${s.media_series_title} \xB7 ${s.media_title}`:s.media_title||null;return{main:i,info:a,app:c,title:p,artist:s.media_artist||null,art:(!l||r(a))&&(s.entity_picture_local||s.entity_picture)||null,playing:o.some(u=>u.state==="playing"),paused:a?.state==="paused",off:l&&!o.some(r),ctl:a&&a!==i&&r(a)?a.entity_id:e.id}}function ro(t,e){let i=ii(t,e),o=i.main,r=i.playing,a=q(o)&&!i.playing,s=i.off,l=s?n("Off"):r?n("Playing"):i.paused?n("Paused"):n("On"),c=(v,$=i.ctl)=>A=>{A.stopPropagation(),t.call("media_player",v,{entity_id:$})},p=N(t,e.id),u=!s&&!a&&!p.noArt?i.art:null,h=!u&&!s&&!a&&i.app&&!p.noArt?i.app:null,f=u||(!h&&!a&&!p.noIdleArt&&t.config.mediaIdleImage?t.config.mediaIdleImage:null),y=i.info?.attributes||{},w=S(y.media_duration),D=S(y.media_position),F=r&&w?Math.min(100,Math.max(0,((D??0)+(y.media_position_updated_at?(Date.now()-new Date(y.media_position_updated_at))/1e3:0))/w*100)):i.paused&&w&&D!=null?D/w*100:null,x=y.media_content_type==="music"||y.media_artist?"music":"tv",g=a?n("Unavailable"):i.app&&!s&&i.title?`${l} \xB7 ${i.app.name}`:l;return d`<div class=${T({card:!0,media:!0,actions:!0,on:r,unavailable:a,art:!!f,appart:!!h})} style=${f?`background-image:url("${f}")`:h?.color?`--app:${h.color}`:""}
      ${V(t,{tap:()=>t.openPopup({type:"media",e})})}>
    ${a?ye():m}
    ${h?d`<ha-icon class="appi" icon=${h.icon}></ha-icon>`:m}
    <div class="i">${Le(t,e.id,x==="music"?"mdi:music-note-outline":"mdi:television-play",x==="music"?"music":"tv")}</div>
    <div class="c">${g}</div>
    <div class="n">${i.title&&!s?i.title:J(t,e)}</div>
    <div class="s">${i.title&&!s?[i.artist,J(t,e)].filter(Boolean).join(" \xB7 "):a?n("Unavailable"):i.app&&!s?i.app.name:l}</div>
    ${F!=null?d`<div class="prog"><i style="width:${F.toFixed(1)}%"></i></div>`:m}
    <div class="ctl">
      <button @click=${c("media_previous_track")} title=${n("Previous")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
      <button class="main" @click=${c(s?"turn_on":"media_play_pause",s?e.id:i.ctl)} title=${n("Play/pause")}><ha-icon icon=${s?"mdi:power":r?"mdi:pause":"mdi:play"}></ha-icon></button>
      <button @click=${c("media_next_track")} title=${n("Next")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
    </div>
  </div>`}function so(t,e){let i=e.state,o=q(i),r=S(i?.attributes?.current_position),a=i?.state==="open"||i?.state==="opening",s={open:n("Open"),closed:n("Closed"),opening:n("Opening"),closing:n("Closing")}[i?.state]||i?.state,l=p=>u=>{u.stopPropagation(),t.call("cover",p,{entity_id:e.id})},c=r!=null&&i.attributes.supported_features&4;return d`<div class=${T({card:!0,actions:!c,vs:!!c,on:a,unavailable:o,...fe(N(t,e.id))})}
      ${V(t,tt(t,e.id,null,()=>t.openPopup({type:"cover",e})))}>
    ${o?ye():m}
    <div class="i">${Le(t,e.id,"mdi:window-shutter","window")}</div>
    <div class="c">${o?n("Unavailable"):c?`${r}%`:s}</div>
    <div class="n">${J(t,e)}</div>
    <div class="s">${o?n("Unavailable"):c?d`${s}${ce()}${xe(i?.last_changed)}`:ni(xe(i?.last_changed))}</div>
    ${c?d`<div class="vslider" style="--v:${r}%" @pointerdown=${p=>Co(p,u=>t.call("cover","set_cover_position",{entity_id:e.id,position:u}))}><i></i></div>`:d`<div class="ctl">
      <button @click=${l("open_cover")} title=${n("Open")}><img src=${ie("increase")} alt=""></button>
      <button class="down" @click=${l("close_cover")} title=${n("Closed")}><img src=${ie("increase")} alt=""></button>
    </div>`}
  </div>`}var rc=t=>t>=60?n("{h}h {m}m",{h:Math.floor(t/60),m:t%60}):n("{m} min",{m:t}),sc=(t,e,i,o)=>{let r=e.attributes,a=S(r.current_humidity),s=r.preset_mode&&r.preset_mode!=="none"?r.preset_mode:null,l={home:n("Home"),away:n("Away"),sleep:n("Sleep"),eco:n("Eco"),boost:n("Boost"),comfort:n("Comfort")},c;if(o==="heating"){let u=t.climateHist?.[e.entity_id];if(!u)t.loadClimateHist(e.entity_id),c="\u2026";else if(u.known){let h=u.cool>u.heat;c=d`<ha-icon icon=${h?"mdi:snowflake":"mdi:fire"}></ha-icon>${rc(h?u.cool:u.heat)}<span class="lng"> ${h?n("cooling today"):n("heating today")}</span>`}}else if(o==="outside"){let u=S(t.home?.weather?.attributes?.temperature);u!=null&&(c=n("{v} outside",{v:Math.round(u)+"\xB0"}))}return c===void 0&&o!=="none"&&(c=a!=null?n("{n}% humidity",{n:Math.round(a)}):s?l[s]||ni(s):null),[i!=null&&e.state!=="off"?d`<span class="tg">${n("Target {v}",{v:i.toFixed(1)+"\xB0"})}</span>`:null,c].filter(Boolean).map((u,h)=>d`${h?ce():m}${u}`)};function oi(t,e,i=n("Heating")){if(!e)return m;i=N(t,e.entity_id).name||i;let o=q(e),r=S(e.attributes.temperature),a=S(e.attributes.current_temperature),s=e.state!=="off"&&!o,l=e.attributes.target_temp_step||.5,c=$=>A=>{A.stopPropagation(),r!=null&&t.call("climate","set_temperature",{entity_id:e.entity_id,temperature:+(r+$).toFixed(1)})},p=N(t,e.entity_id),u=p.noMode?[]:(e.attributes.hvac_modes||[]).filter($=>$!=="heat_cool"||!e.attributes.hvac_modes.includes("auto")),h={off:"mdi:power",heat:"mdi:fire",cool:"mdi:snowflake",auto:"mdi:autorenew",heat_cool:"mdi:autorenew",dry:"mdi:water-percent",fan_only:"mdi:fan"},f=p.noPreset?[]:e.attributes.preset_modes||[],y=f.filter($=>/^(home|away|thuis|weg)$/i.test($)).length===2?f.filter($=>/^(home|away|thuis|weg)$/i.test($)):f.slice(0,2),w={home:n("Home"),away:n("Away"),sleep:n("Sleep"),eco:n("Eco"),boost:n("Boost"),comfort:n("Comfort"),none:n("None")},D=e.attributes.hvac_action?{heating:n("Heating"),cooling:n("Cooling"),idle:n("Idle"),off:n("Off"),drying:n("Drying"),fan:n("Fan")}[e.attributes.hvac_action]||e.attributes.hvac_action:s?{heat:n("Heat"),cool:n("Cool"),auto:n("Auto"),heat_cool:n("Auto"),dry:n("Dry"),fan_only:n("Fan")}[e.state]||e.state:n("Off"),F=S(e.attributes.min_temp)??7,x=S(e.attributes.max_temp)??35,g=r!=null?Math.max(0,Math.min(100,(r-F)/(x-F)*100)):0,v=$=>t.call("climate","set_temperature",{entity_id:e.entity_id,temperature:+$.toFixed(1)});return d`<div class=${T({card:!0,climate:!0,on:s,unavailable:o,heating:e.attributes.hvac_action==="heating",cooling:e.attributes.hvac_action==="cooling"})}
      ${V(t,{tap:()=>t.openPopup({type:"climate",s:e})})}>
    ${o?ye():m}<i class="hglow"></i>
    <div class="i">${Le(t,e.entity_id,"mdi:radiator","heating")}</div>
    <div class="c">${o?n("Unavailable"):D}</div>
    <div class="s big">${o?n("Unavailable"):a!=null?We(`${a.toFixed(1)}\xB0`):r!=null?We(`${r.toFixed(1)}\xB0`):e.state}</div>
    <div class="n">${i}</div>
    ${u.length>1?d`<div class="ctl row" @click=${$=>$.stopPropagation()}>
      ${u.length>1?u.slice(0,4).map($=>d`<button class=${T({mode:!0,on:e.state===$})} title=${$} @click=${()=>t.call("climate","set_hvac_mode",{entity_id:e.entity_id,hvac_mode:$})}><ha-icon icon=${h[$]||"mdi:thermostat"}></ha-icon></button>`):m}
    </div>`:m}
    ${r!=null?d`<div class="rail" style="--v:${g.toFixed(1)}" @pointerdown=${$=>xc($,F,x,l,v)}>
      <em class="up" @click=${c(l)}>+</em><i></i><b data-v=${r.toFixed(1)}></b><em class="dn" @click=${c(-l)}>−</em>
    </div>`:m}
    <div class="lbl"><span>${sc(t,e,a!=null?r:null,p.bottom)}</span></div>
  </div>`}function Tt(t,e,i){let o=e.state,r=I(o),a=q(o),s=o?.attributes?.device_class,l=a?n("Unavailable"):i==="door"?r?n("Open"):n("Closed"):i==="window"?r?n("Open"):n("Closed"):i==="motion"?r?n("Now"):W(o?.last_changed):r?n("On"):n("Off"),c=i==="door"?"mdi:door":i==="window"?"mdi:window-closed-variant":i==="motion"?"mdi:motion-sensor":s==="smoke"?"mdi:smoke-detector-outline":s==="moisture"?"mdi:water-alert-outline":"mdi:checkbox-blank-circle-outline",p=a?n("Unavailable"):i==="motion"?d`${n("Last motion")}${ce()}${r?n("now"):W(o?.last_changed)}`:d`${l}${ce()}${xe(o?.last_changed)}`,u=N(t,e.id).bottom==="graph";return d`<div class=${T({card:!0,on:r,unavailable:a,graph:u,acts:Ue(t,e.id),...fe(N(t,e.id))})} ${V(t,tt(t,e.id,null,()=>t.openPopup({type:"sensor",e,kind:i})))}>
    ${a?ye():m}${u?Ya(t,e.id):m}
    <div class="i">${Le(t,e.id,c,i==="door"?"door":i==="window"?"window":i==="motion"?"motion":null)}</div>
    <div class="c">${Z(t,e.id,"state")??(a?n("Unavailable"):i==="motion"?r?n("Now"):n("Quiet"):l)}</div>
    <div class="n">${J(t,e)}</div>
    <div class="s">${Z(t,e.id,"label")??p}</div>
    ${Z(t,e.id,"foot")!=null?d`<div class="lbl"><span>${Z(t,e.id,"foot")}</span></div>`:N(t,e.id).bottom==="today"?Ki(t,e.id,N(t,e.id)):u?Ki(t,e.id,{todayStyle:"text"}):m}${un(t,e)}${nt(t,e.id)}
  </div>`}function lo(t,e){let i=e.state,o=I(i),r=q(i),a=S(i?.attributes?.percentage);return d`<div class=${T({card:!0,fan:!0,vs:a!=null,on:o,unavailable:r,acts:Ue(t,e.id),...fe(N(t,e.id))})}
      ${V(t,ti(t,e.id,()=>t.call("fan","toggle",{entity_id:e.id}),()=>t.openPopup({type:"fan",e})))}>
    ${r?ye():m}
    <div class="i">${Le(t,e.id,"mdi:fan","fan")}</div>
    <div class="c">${Z(t,e.id,"state")??(r?n("Unavailable"):o?a!=null?`${a}%`:n("On"):n("Off"))}</div>
    <div class="n">${J(t,e)}</div>
    <div class="s">${Z(t,e.id,"label")??(r?n("Unavailable"):ni(xe(i?.last_changed)))}</div>
    ${Z(t,e.id,"foot")!=null?d`<div class="lbl"><span>${Z(t,e.id,"foot")}</span></div>`:m}
    ${a!=null?d`<div class="vslider" style="--v:${o?a:0}%" @pointerdown=${s=>Co(s,l=>l?t.call("fan","set_percentage",{entity_id:e.id,percentage:l}):t.call("fan","turn_off",{entity_id:e.id}))}><i></i></div>`:m}
  </div>`}function co(t,e){let i=e.state,o=q(i),r=i?.state==="locked",a=/ing$/.test(i?.state||""),s={locked:n("Locked"),unlocked:n("Unlocked"),locking:n("Locking\u2026"),unlocking:n("Unlocking\u2026"),jammed:n("Jammed"),open:n("Open")}[i?.state]||i?.state;return d`<div class=${T({card:!0,on:!r&&!o,unavailable:o,acts:Ue(t,e.id),...fe(N(t,e.id))})}
      ${V(t,ti(t,e.id,()=>t.call("lock",r?"unlock":"lock",{entity_id:e.id}),()=>t.openPopup({type:"lock",e})))}>
    ${o?ye():m}
    <div class="i">${Le(t,e.id,r?"mdi:lock":a?"mdi:lock-clock":"mdi:lock-open-variant",a?null:r?"lock":"lock_open")}</div>
    <div class="c">${Z(t,e.id,"state")??(o?n("Unavailable"):s)}</div>
    <div class="n">${J(t,e)}</div>
    <div class="s">${Z(t,e.id,"label")??(o?n("Unavailable"):d`${s}${ce()}${xe(i?.last_changed)}`)}</div>
    ${Z(t,e.id,"foot")!=null?d`<div class="lbl"><span>${Z(t,e.id,"foot")}</span></div>`:m}${un(t,e)}${nt(t,e.id)}
  </div>`}function po(t,e){let i=e.state,o=q(i),r=i?.state==="cleaning",a=S(i?.attributes?.battery_level),s={cleaning:n("Cleaning"),docked:n("Docked"),idle:n("Done"),paused:n("Paused"),returning:n("Returning"),error:n("Error")}[i?.state]||i?.state,l=c=>p=>{p.stopPropagation(),t.call("vacuum",c,{entity_id:e.id})};return d`<div class=${T({card:!0,actions:!0,on:r,unavailable:o})} ${V(t,{tap:()=>t.openPopup({type:"vacuum",e})})}>
    ${o?ye():m}
    <div class="n">${J(t,e)}</div>
    <div class="s">${o?n("Unavailable"):s}</div>
    <div class="lbl">${a!=null?n("Battery {n}%",{n:a}):""}</div>
    <div class="ctl">
      <button @click=${l(r?"pause":"start")} title=${r?n("Pause"):n("Start")}><ha-icon icon=${r?"mdi:pause":"mdi:play"}></ha-icon></button>
      <button @click=${l("return_to_base")} title=${n("Return to dock")}><ha-icon icon="mdi:home-import-outline"></ha-icon></button>
    </div>
  </div>`}function uo(t,e){let i=e.state,o=q(i),r=I(i),a=S(i?.attributes?.humidity),s=S(i?.attributes?.current_humidity),l=c=>p=>{p.stopPropagation(),a!=null&&t.call("humidifier","set_humidity",{entity_id:e.id,humidity:Math.max(0,Math.min(100,a+c))})};return d`<div class=${T({card:!0,actions:!0,on:r,unavailable:o})} ${V(t,{tap:()=>t.openPopup({type:"humidifier",e})})}>
    ${o?ye():m}
    <div class="n">${J(t,e)}</div>
    <div class="s">${o?n("Unavailable"):r?a!=null?n("Target {n}%",{n:a}):n("On"):n("Off")}</div>
    <div class="lbl">${s!=null?n("Now {v}",{v:s+"%"}):""}${i?.attributes?.action?` \xB7 ${{humidifying:n("humidifying"),drying:n("drying"),idle:n("idle"),off:n("off")}[i.attributes.action]||i.attributes.action}`:""}</div>
    <div class="ctl">
      <button @click=${l(5)} title=${n("Up")}><img src=${ie("increase")} alt=""></button>
      <button class="down" @click=${l(-5)} title=${n("Down")}><img src=${ie("increase")} alt=""></button>
    </div>
  </div>`}var ho=["running","waiting","alert","done"],mo=(t,e)=>e&&Object.values(t.hass.entities||{}).map(i=>t.hass.states[i.entity_id]).find(i=>i&&t.hass.entities[i.entity_id]?.device_id===e&&i.attributes.unit_of_measurement==="kWh"&&i.attributes.state_class==="total_increasing")||null,Fr=t=>"\u20AC "+(Math.round(t*100)/100).toLocaleString(R(),{minimumFractionDigits:2,maximumFractionDigits:2});function lc(t,e,i,o,r,a){let s=i.power!=null?Math.round(i.power):null,l=e.switch,c=l?I(l.state):i.st==="running",p=mo(t,e.device),u=t.plugHist?.[e.id];(!u||Date.now()-u.at>5*6e4)&&t.loadPlug(e.id,e.power.id,p?.entity_id);let h=r.bottom||"spark",f=S(t.config.home?.energy?.price),y=l?.state?.last_changed?xe(l.state.last_changed):"",w=t.plugTimers?.[e.id],D=w?Math.max(0,Math.round((w.at-Date.now())/6e4)):null,F=!!e.plain,x=m;return h==="timer"?x=d`<div class="lbl chips" @click=${g=>g.stopPropagation()}>${[15,30,60].map(g=>d`<button class=${T({on:w?.min===g})} @click=${()=>t.setPlugTimer(e,g)}>${g}</button>`)}</div>`:h==="cost"?x=f?d`<div class="lbl cost"><span>${u?.today!=null?d`${n("Today")} <b>${Fr(u.today*f)}</b>`:""}${!c&&s>.5?d`${u?.today!=null?ce():m}${n("Standby cost")} <b>${Fr(s*24*30/1e3*f)}</b> / ${n("month")}`:m}</span></div>`:d`<div class="lbl"><span>${n("Set a kWh price under Energy")}</span></div>`:h==="bars"?x=u?.rows?d`<div class="lbl bars">${u.rows.map(g=>d`<i class=${T({on:g.v>.01})} style="height:${Math.max(9,g.v/(u.maxH||1)*100)}%"></i>`)}</div>`:d`<div class="lbl"><span>…</span></div>`:h==="spark"&&u?.peak&&(x=d`<div class="lbl"><span>${n("peak {w} W at {t}",{w:u.peak.v,t:new Date(u.peak.t).toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}))})}</span></div>`),d`<div class=${T({card:!0,plug:!0,appl:a.length>0,hasspk:h==="spark"&&!!u?.spark?.length,on:c,unavailable:i.st==="unknown",...fe(r)})}
      ${V(t,tt(t,e.id,l?()=>t.call("switch","toggle",{entity_id:l.id}):null,()=>t.openPopup({type:"appliance",a:e})))}>
    ${i.st==="unknown"?ye():m}
    <div class="i">${_e(r.icon,"mdi:power-plug-outline","plug")}</div>
    <div class="c">${Z(t,e.id,"state")??(D!=null?d`<i></i>${n("off in {n} min",{n:D})}`:i.st==="unknown"?n("No reading"):F?c?n("On"):n("Off"):i.st==="running"?n("Busy"):i.st==="done"?n("Done"):c?s>.5?n("Standby"):n("On"):n("Off"))}</div>
    <div class="s big">${s??"\u2013"}<small>W</small></div>
    <div class="n">${o}</div>
    <div class="meta">${Z(t,e.id,"label")??d`${u?.today!=null?d`${n("Today")} <b>${u.today.toFixed(1)} kWh</b>${y?ce():m}`:m}${y}`}</div>
    ${Z(t,e.id,"foot")!=null?d`<div class="lbl"><span>${Z(t,e.id,"foot")}</span></div>`:x}
    ${h==="spark"&&u?.spark?.length>1?d`<div class="spk">${In(u.spark,110,34)}</div>`:m}
    ${a.length?d`<div class="ctl row" @click=${g=>g.stopPropagation()}>${a.map(g=>d`<button class=${T({on:!!g.on})} @click=${g.run}><ha-icon icon=${g.icon}></ha-icon>${g.label}</button>`)}</div>`:m}
  </div>`}function Pr(t,e){let i=N(t,e.id),o=i.threshold??5,r=At(t.hass,e,o),a=i.name||Ee(t.hass,e.device),s=e.op?t.hass.states[e.op.id]:null,l=e.program?t.hass.states[e.program.id]:null,c=e.op?Pn(r)||(s?xe(s.last_changed):""):e.switch?d`${I(e.switch.state)?n("Plug on"):n("Plug off")}${ce()}${xe(e.switch.state?.last_changed)}`:"",u=[l&&!q(l)?String(t.hass.formatEntityState?.(l)??l.state).split(".").pop().split("_program_").pop().replace(/_/g," ").replace(/([a-z])([A-Z0-9])/g,"$1 $2"):"",r.progress!=null?`${Math.round(r.progress)}%`:"",r.power!=null?`${Math.round(r.power)} W`:"",e.door&&t.hass.states[e.door.id]?.state==="open"?n("Door open"):""].filter(Boolean),h=[];return e.stop&&!e.plain&&["running","waiting"].includes(r.st)&&h.push({icon:"mdi:stop",label:n("Stop"),run:()=>t.call("button","press",{entity_id:e.stop.id})}),e.switch&&e.op&&!q(e.switch.state)&&h.push({icon:"mdi:power",label:I(e.switch.state)?n("Off"):n("On"),on:I(e.switch.state),run:()=>t.call("switch","toggle",{entity_id:e.switch.id})}),!e.op&&e.power?lc(t,e,r,a,i,h):d`<div class=${T({card:!0,appl:h.length>0,on:ho.includes(r.st),running:r.st==="running",unavailable:r.st==="unknown"})}
      ${V(t,{tap:()=>t.openPopup({type:"appliance",a:e}),hold:()=>t.openPopup({type:"appliance",a:e})})}>
    ${r.st==="unknown"?ye():m}
    <div class="i">${_e(i.icon,go(a))}</div>
    <div class="c">${r.label}</div>
    <div class="n">${a}</div><div class="s">${c||r.label}</div>
    ${u.length?d`<div class="lbl">${u.map((f,y)=>d`${y?ce():m}${f}`)}</div>`:m}
    ${h.length?d`<div class="ctl row" @click=${f=>f.stopPropagation()}>${h.map(f=>d`<button class=${T({on:!!f.on})} @click=${f.run}><ha-icon icon=${f.icon}></ha-icon>${f.label}</button>`)}</div>`:m}
  </div>`}var go=t=>/was|wash/i.test(t)&&!/vaat|dish/i.test(t)?"mdi:washing-machine":/droger|dryer/i.test(t)?"mdi:tumble-dryer":/vaat|dish/i.test(t)?"mdi:dishwasher":/oven/i.test(t)?"mdi:stove":/koffie|coffee/i.test(t)?"mdi:coffee-maker":/magnetron|micro/i.test(t)?"mdi:microwave":/pomp|pump|boiler|warmte/i.test(t)?"mdi:water-boiler":"mdi:power-plug-outline";function ai(t,e,i){let o=t.templates?.[e.id]||{},r=/^(on|aan|true|open|playing|home|thuis)$/i.test(String(o.state||"").trim())||o.state?.startsWith?.("!"),a=String(o.state??"\u2026").replace(/^!/,""),s=()=>{if(e.tap==="toggle"&&e.entity)t.call(e.entity.split(".")[0]==="input_boolean"?"input_boolean":"homeassistant","toggle",{entity_id:e.entity});else if(e.tap==="service"&&e.service){let[l,c]=e.service.split("."),p={};try{p=JSON.parse(e.data||"{}")}catch{}t.call(l,c,p)}else e.tap==="navigate"&&e.path?t.goPath(e.path):e.entity&&t.moreInfo(e.entity)};return d`<div class=${T({card:!0,on:r,unavailable:o.error})} ${V(t,{tap:s,hold:e.entity?()=>t.moreInfo(e.entity):null})}>
    <div class="n">${e.name||n("Template")}</div><div class="s" title=${o.error&&t.hass.user?.is_admin&&o.msg||""}>${o.error?t.hass.user?.is_admin?n("Template error"):n("administrators only"):a}</div>
    ${o.label?d`<div class="lbl">${o.label}</div>`:m}
    <div class="i">${_e(e.icon,"mdi:code-braces")}</div>
  </div>`}function Lr(t,e){return d`<div class="card scenes" ${V(t,{})}>
    <div class="i">${oe("mdi:shape-outline","shapes")}</div>
    <div class="n">${n("Scenes")}</div>
    <div class="s">${e.slice(0,4).map(i=>d`<button title=${J(t,i)} @click=${o=>{o.stopPropagation(),t.call("scene","turn_on",{entity_id:i.id})}}>${se(N(t,i.id).icon||i.state?.attributes?.icon||"mdi:palette-outline")}<small>${J(t,i)}</small></button>`)}</div>
  </div>`}function xt(t){let e=t?.attributes?.access_token,i=t?.attributes?.entity_picture?.split("?")[0]?.replace("camera_proxy","camera_proxy_stream");return e&&i?`${i}?token=${e}`:t?.attributes?.entity_picture||null}function fo(t,e){let i=e.state,o=q(i),r=i?.attributes?.entity_picture||null;return d`<div class=${T({card:!0,cam:!0,unavailable:o})}
      ${V(t,{tap:()=>t.openPopup({type:"camera",s:i}),hold:()=>t.moreInfo(e.id)})}>
    ${r?d`<hcn-cam-snap .src=${r} .stream=${xt(i)} .live=${!!N(t,e.id).live}></hcn-cam-snap>`:m}
    ${o?ye():m}
    <div class="n">${J(t,e)}</div>
    <div class="s">${o?n("Unavailable"):i.state==="recording"?n("Recording"):i.state==="streaming"?n("Live"):n("Camera")}</div>
    ${r?m:d`<div class="i">${oe("mdi:cctv","camera")}</div>`}
  </div>`}function Ir(t,e){let i=e.switches.filter(a=>I(a.state)).length,o=e.switches.every(a=>q(a.state)),r=N(t,e.id).name||Ee(t.hass,e.device);return d`<div class=${T({card:!0,pstrip:!0,on:i>0,unavailable:o})} ${V(t,{tap:()=>t.openPopup({type:"strip",st:e}),hold:()=>t.openPopup({type:"strip",st:e})})}>
    ${o?ye():m}
    <div class="n">${r}</div>
    <div class="s">${o?n("Unavailable"):i?n("{n} of {m} on",{n:i,m:e.switches.length}):n("All off")}</div>
    <div class="socks">${e.switches.map((a,s)=>d`<button class=${T({on:I(a.state),unavailable:q(a.state)})} title=${J(t,a)}
        ${V(t,{tap:()=>t.call("switch","toggle",{entity_id:a.id}),hold:()=>t.openPopup({type:"switch",e:a})})}>
        ${se(N(t,a.id).icon||"mdi:power-socket-eu")}<small>${N(t,a.id).name||s+1}</small></button>`)}</div>
  </div>`}var Br=[["all","All"],["unavailable","Unavailable"],["update","Updates"],["system","System"],["battery","Batteries"]],bo=(t,e)=>{let i=t.attFilter||"all";return i==="all"?e:e.filter(o=>i==="system"?o.kind==="notification"||o.kind==="automation":o.kind===i)},cc=(t,e="")=>{let i=[...t.slice(0,2),t.length>2?`+${t.length-2}`:null].filter(Boolean);return d`${i.map((o,r)=>d`${r?ce():m}${o}`)}${e?" "+e:""}`};function dc(t){let e=p=>[...p].sort((u,h)=>new Date(u.since||0)-new Date(h.since||0)),i=e(t.filter(p=>p.kind==="unavailable")),o=i.slice(0,2),r=[...t.filter(p=>p.kind==="battery")].sort((p,u)=>(p.value??100)-(u.value??100))[0],a=e(t.filter(p=>p.kind==="notification"||p.kind==="automation"))[0],s=t.filter(p=>p.kind==="update"),l=s.length?{...e(s)[0],name:n("Update available"),text:String(s.length)}:null,c=r||a||l||i[2];c&&o.push(c);for(let p of t)o.length<3&&!o.includes(p)&&p.kind!=="update"&&o.push(p);return o.length<3&&l&&!o.includes(l)&&o.push(l),o}var Ar={temperature:"Temperature",humidity:"Vochtigheid",power:"Power",energy:"Energy",battery:"Battery",illuminance:"Licht",pressure:"Druk",voltage:"Spanning",current:"Stroom"},pc=t=>t.toLocaleString(R(),{maximumFractionDigits:Math.abs(t)>=100?0:1});function vo(t,e){let i=e.state,o=q(i),r=S(i?.state),a=i?.attributes?.unit_of_measurement||"",s=i?.attributes?.device_class,l=i?.attributes?.icon||(s==="temperature"?"mdi:thermometer":s==="humidity"?"mdi:water-percent":["power","energy"].includes(s)?"mdi:flash-outline":s==="battery"?"mdi:battery":s==="illuminance"?"mdi:brightness-6":"mdi:gauge"),c=Z(t,e.id,"state")??(Ar[s]?n(Ar[s]):"");return d`<div class=${T({card:!0,value:!0,unavailable:o,acts:Ue(t,e.id),...fe(N(t,e.id))})} ${V(t,tt(t,e.id,null,()=>t.openPopup({type:"value",e})))}>
    ${o?ye():m}
    <div class="i">${Le(t,e.id,l)}</div>
    ${c?d`<div class="c">${c}</div>`:m}
    ${o?d`<div class="n">${J(t,e)}</div><div class="s">${n("Unavailable")}</div>`:r!=null?d`<div class="s big">${We(pc(r))}<small>${a}</small></div><div class="nm">${J(t,e)}</div>`:d`<div class="n">${J(t,e)}</div><div class="s">${Z(t,e.id,"label")??i?.state??""}</div>`}
    <div class="lbl"><span>${Z(t,e.id,"foot")??xe(i?.last_changed)}</span></div>
    ${nt(t,e.id)}${un(t,e)}
  </div>`}var uc=(t,e)=>N(t,e.id).kind||(()=>{let i=e.state?.attributes?.device_class;return["door","garage_door","opening","garage"].includes(i)?"door":i==="window"?"window":["motion","occupancy","presence"].includes(i)?"motion":"binary"})();function wo(t,e){switch(H(e.id)){case"light":return oo(t,e);case"switch":case"input_boolean":return ao(t,e);case"fan":return lo(t,e);case"lock":return co(t,e);case"cover":return so(t,e);case"climate":return oi(t,e.state,ge(t.hass,e));case"media_player":return ro(t,{linked:[],...e});case"vacuum":return po(t,e);case"humidifier":return uo(t,e);case"camera":return fo(t,e);case"binary_sensor":return Tt(t,e,uc(t,e));case"sensor":return vo(t,e);default:return null}}var hc=(t,e)=>!t||!e?t:t.replace(/\$entity(?![\w])/g,e),xo=(t,e)=>(t.config.templates||[]).find(i=>i.id===e.split(":")[1])||null;function ri(t,e){let i=N(t,e),o=e.startsWith("tpl:once:")?i.once:xo(t,e);if(!o)return null;let r=i.fields||{},a={...o,...Object.fromEntries(Object.entries(r).filter(([,l])=>l))},s=l=>hc(l,r.entity);return{...a,id:e,name:i.name||a.name,icon:i.icon||a.icon,state:s(a.state),label:s(a.label),visible:s(a.visible),entity:r.entity||null,data:s(a.data),path:s(a.path),ask:void 0,room:void 0}}function Rr(t){let e=[];for(let i of Object.values(t.config.pages||{}))for(let o of i.add||[]){if(!o.startsWith("tpl:"))continue;let r=ri(t,o);r&&e.push({id:o,state:r.state,label:r.label,visible:r.visible})}return e}function yo(t,e,i){if(e.startsWith("tpl:")){let r=ri(t,e);return r?{label:r.name||n("Template"),tpl:ai(t,r,0)}:null}if(e.includes(".")){let r=t.hass.states[e];if(!r)return null;let a={id:e,state:r,reg:t.hass.entities?.[e]||{}},s=wo(t,a);return s?{label:J(t,a),tpl:s}:null}let o=ko(t,e,i);return o?{label:o.label,tpl:o.tpl}:null}function ko(t,e,i){if(t._noAdded)return null;t._noAdded=!0;try{let o=/^room:([^:]+):(.+)$/.exec(e);if(o){let r=t.rooms.find(a=>a.id===o[1]);return r&&t.roomCards(r,!0).find(a=>a.key===o[2])||null}if(i!=="home"){let r=ot(t,t.home,!0).find(a=>a.key===e);if(r)return r}for(let r of t.rooms)if(r.id!==i){let a=t.roomCards(r,!0).find(s=>s.key===e);if(a)return a}return null}finally{t._noAdded=!1}}var mc=["attention","weather","people","security","agenda"];function ot(t,e,i=!1){let o=gc(t,e);if(i)return o;let r=new Set([...t.config.pages?.home?.add||[],...t.config.pages?.home?.keep||[]]);return o.filter(a=>mc.includes(a.key)||r.has(a.key)||a.key.startsWith("group:")||a.key.startsWith("graph:")||a.key.startsWith("tpl"))}function gc(t,e){let i=[],o=(a,s,l)=>i.push({key:a,label:s,tpl:l});e.climate&&o("climate",n("Thermostat"),oi(t,e.climate)),o("attention",n("Attention"),d`<div class=${T({card:!0,list:!0,calm:!e.attention.length})} ${V(t,{tap:()=>t.openPopup({type:"attention"})})}>
    <div class="i">${oe("mdi:palette-outline","sparkles")}</div>
    <div class="c">${e.attention.length?`${e.attention.length} ${e.attention.length===1?n("notice"):n("notices")}`:n("All is well")}</div>
    <div class="n">${n("Attention")}</div>
    <div class="s">${e.attention.length?dc(e.attention).map(a=>d`<span>${oe(a.icon)}<b>${a.name}</b><em>${a.text}</em></span>`):d`<span>${n("No unreachable devices, empty batteries or updates")}</span>`}</div></div>`),(e.alarm||t.rooms.some(a=>a.ents.locks.length))&&o("security",n("Security"),tr(t,e)),e.persons.length&&o("people",n("Household"),er(t,e));{let a=ir(t);a&&o("todo",n("List"),ar(t,a))}Zn(t).length&&o("timers",n("Timers"),fr(t)),pr(t)&&o("ev",n("Auto"),hr(t)),vr(t)&&o("solar",n("Solar"),wr(t));let r=(a,s,l,c,p,u,h)=>{let f=l.filter(D=>!c.includes(D)),y=D=>ge(t.hass,D),w=l.map(D=>D.state?.last_changed).filter(Boolean).sort().at(-1);return o(a,s,d`<div class=${T({card:!0,on:c.length>0,foot:!0})} ${V(t,{tap:()=>t.openPopup({type:p})})}>
      <div class="i">${oe(u,h)}</div>
      <div class="c">${c.length?n("{n} open",{n:c.length}):n("Closed")}</div>
      <div class="n">${s}</div>
      <div class="s">${c.length?c.slice(0,2).map((D,F)=>d`${F?d`<br>`:m}<b>${y(D)}</b> ${n("open since {t}",{t:W(D.state?.last_changed)})}`):d`${n("All closed")}${ce()}${xe(w)}`}</div>
      <div class="lbl">${cc((c.length?f:l).map(y))}</div></div>`)};if(e.weather&&o("weather",n("Weather"),bc(t,e.weather)),e.waste.length){let a=e.waste[0],s=e.waste.slice(1,3);o("waste",n("Waste"),d`<div class=${T({card:!0,hassub:s.length>0})} ${V(t,{tap:()=>t.openPopup({type:"waste"})})}>
    <div class="i">${oe("mdi:trash-can-outline",wc(a.label))}</div>
    <div class="n">${a.label}</div><div class="s">${n("Pickup")}${ce()}${a.days===0?n("today"):a.days===1?n("tomorrow"):it(a)}</div>
    ${s.length?d`<div class="subc">${s.map(l=>d`<div><b>${it(l)}</b><span>${l.label}</span></div>`)}</div><div class="lbl mob"><span>${s[0].label}${ce()}${it(s[0])}</span></div>`:m}</div>`)}if(e.scenes.length&&o("scenes",n("Scenes"),d`<div class="card scenes" ${V(t,{})}>
    <div class="i">${oe("mdi:shape-outline","shapes")}</div>
    <div class="n">${n("Scenes")}</div><div class="s">${e.scenes.slice(0,4).map(a=>d`<button title=${a.attributes.friendly_name} @click=${s=>{s.stopPropagation(),t.call("scene","turn_on",{entity_id:a.entity_id})}}><ha-icon icon=${a.attributes.icon||"mdi:palette-outline"}></ha-icon><small>${a.attributes.friendly_name}</small></button>`)}</div></div>`),e.calendars.length&&t.events){let a=On(t.events),s=t.events.filter(c=>c!==a&&c.end>new Date).slice(0,2),l=c=>{let p=new Date;return p.setHours(0,0,0,0),(c.start<new Date(p.getTime()+864e5)?"":c.start<new Date(p.getTime()+2*864e5)?n("Tomorrow")+" ":c.start.toLocaleDateString(R(),{weekday:"short"}).replace(".","")+" ")+(c.allDay?n("all day"):c.start.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})))};o("agenda",n("Calendar"),d`<div class=${T({card:!0,hassub:s.length>0})} ${V(t,{tap:()=>t.openPopup({type:"agenda"})})}>
    <div class="i">${oe("mdi:calendar-blank-outline","calendar")}</div>
    <div class="n">${a?a.summary:n("Nothing planned")}</div><div class="s">${a?Aa(a):n("today and tomorrow")}</div>
    ${s.length?d`<div class="subc">${s.map(c=>d`<div><b>${l(c)}</b><span>${c.summary}</span></div>`)}</div><div class="lbl mob"><span>${s[0].allDay?l(s[0]).replace(n("all day"),"").trim()||n("Today"):l(s[0])}${ce()}${s[0].summary}</span></div>`:m}</div>`)}for(let a of(t.config.groups||[]).filter(s=>(!s.room||s.room==="home")&&s.members?.length))o("group:"+a.id,a.name||n("Group"),_o(t,a));for(let a of(t.config.graphs||[]).filter(s=>(!s.room||s.room==="home")&&s.entity))o("graph:"+a.id,a.name||n("Graph"),Jn(t,a));if((t.config.templates||[]).filter(a=>(!a.room||a.room==="home")&&!pn(t,a.id,a.visible,a.visibleInvert)).forEach((a,s)=>o(a.id,a.name||n("Template"),ai(t,a,s))),!t._noAdded)for(let a of t.config.pages?.home?.add||[]){if(i.some(l=>l.key===a))continue;let s=yo(t,a,"home");s&&o(a,s.label,s.tpl)}return e.energy.power&&o("energy",n("Energy"),d`<div class="card" ${V(t,{tap:()=>t.openPopup({type:"energy"})})}>
    <div class="n">${n("Energy")}</div><div class="s">${We(`${Math.round(S(e.energy.power.state)??0)} W`)}</div>
    <div class="lbl">${e.energy.today?n("Today {n} kWh",{n:S(e.energy.today.state)?.toFixed(1)}):""}</div><div class="i">${oe("mdi:flash-outline","electric")}</div></div>`),xr(t)&&o("garden",n("Garden"),yr(t)),i}var Ji={rainy:"Rain",pouring:"Pouring",lightning:"Thunderstorm","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",fog:"Fog"};function si(t,e=!1){let i=(t.wx?.hourly||[]).filter(r=>new Date(r.datetime)>new Date&&new Date(r.datetime)-Date.now()<432e5).find(r=>Ji[r.condition]),o=i?new Date(i.datetime).toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})):"";return e?i?n("{what} around {t}",{what:n(Ji[i.condition]),t:o}):t.wx?.hourly?.length?n("Dry"):"":i?n("{what} expected around {t}",{what:n(Ji[i.condition]),t:o}):t.wx?.hourly?.length?n("Dry for the next hours"):""}var Er=(t,e)=>t.toDateString()===e.toDateString();function $o(t){let e=t.wx?.daily||[],i=new Date,o=new Date(i.getTime()+864e5);return{today:e.find(r=>Er(new Date(r.datetime),i))||null,tomorrow:e.find(r=>Er(new Date(r.datetime),o))||null}}var Qi=t=>t==="snowy"||t==="snowy-rainy",eo=d`<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1C3.6 3 2.5 4.6 2.5 6.1a2.5 2.5 0 0 0 5 0C7.5 4.6 6.4 3 5 1z" fill="currentColor"/></svg>`,to=d`<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" aria-hidden="true"><path d="M5 1v8M1.5 3l7 4M1.5 7l7-4M4 1.6 5 2.6 6 1.6M4 8.4l1-1 1 1"/></svg>`,fc=t=>({sunny:n("sunny"),"clear-night":n("clear"),partlycloudy:n("partly cloudy"),cloudy:n("cloudy"),rainy:n("rainy"),pouring:n("pouring rain"),lightning:n("stormy"),"lightning-rainy":n("stormy"),snowy:n("snow"),"snowy-rainy":n("sleet"),hail:n("hail"),fog:n("foggy"),windy:n("windy"),"windy-variant":n("windy")})[t]||n("changeable");function Mr(t,e){let i=Math.round(S(t.temperature)??0),o=S(t.precipitation_probability),r=o!=null&&o>=20,a=Qi(t.condition),s=fc(t.condition);return(r?e?n("Tomorrow {what}, {temp}, {chance}",{what:s}):a?n("Tomorrow {what}, {temp} and a {chance} chance of snow",{what:s}):n("Tomorrow {what}, {temp} and a {chance} chance of rain",{what:s}):n("Tomorrow {what}, {temp}",{what:s})).split(/(\{temp\}|\{chance\})/).map(c=>c==="{temp}"?d`<b>${i}°</b>`:c==="{chance}"?d`<span class="pp">${a?to:eo}${Math.round(o)}%</span>`:c)}function bc(t,e){let i=e.attributes,{today:o,tomorrow:r}=$o(t),a=Gn(i),s=Math.round(S(i.temperature)??0),l=S(o?.temperature),c=S(o?.templow),p=S(o?.precipitation),u=S(o?.precipitation_probability),h=Qi(e.state)||Qi(o?.condition),f=si(t)||(i.wind_speed!=null?`${n("wind")} ${Math.round(i.wind_speed)} ${i.wind_speed_unit||n("km/h")}`:""),y=p!=null?d`<span class=${T({mm:!0,dry:!p})}>${h?to:eo}${p.toLocaleString(R(),{maximumFractionDigits:1})} mm</span>`:u!=null?d`<span class=${T({mm:!0,dry:u<20})}>${h?to:eo}${Math.round(u)}%</span>`:m;return d`<div class="card wxsky" ${V(t,{tap:()=>t.openPopup({type:"weather"})})}>
    ${Wn(t,e.state)}
    <div class="tnow"><b>${We(String(s))}<sup>°</sup></b>${a!=null?d`<span>${n("feels like {v}",{v:Math.round(a)+"\xB0"})}</span>`:m}</div>
    ${l!=null||y!==m?d`<div class="c wxc">${l!=null?d`<span class="hl">${Math.round(l)}°${c!=null?d`<em>/${Math.round(c)}°</em>`:m}</span>`:m}${y}</div>`:m}
    <div class="n">${vt(e.state)}</div><div class="s">${f}</div>
    ${r?d`<div class="snt"><span class="lg">${Mr(r,!1)}</span><span class="sh">${Mr(r,!0)}</span></div>`:m}
  </div>`}var zr=t=>t.split(".")[0]==="input_boolean"?"input_boolean":t.split(".")[0]==="light"?"light":t.split(".")[0]==="fan"?"fan":"switch",Sr=t=>t.id.startsWith("light.")?Or(t.s):t.id.startsWith("fan.")?"fan":"plug",li=t=>t.kind||((t.members||[]).length&&t.members.every(e=>e.startsWith("light."))?"light":"plug"),ci=(t,e)=>(e.members||[]).map(i=>{let o=t.hass.states[i];return o?{id:i,s:o,on:I(o),name:N(t,i).name||o.attributes.friendly_name||i}:null}).filter(Boolean),Do=t=>t.map(e=>Je(e.s)).reduce((e,i)=>({rgb:e.rgb||i.rgb,ct:e.ct||i.ct,dim:e.dim||i.dim}),{rgb:!1,ct:!1,dim:!1}),vc=t=>{let e=t.filter(o=>o.on).map(o=>jt(o.s));if(!e.length)return{on:!1,pct:0,rgb:null,kelvin:null,ctWord:""};let i=e.find(o=>o.rgb)||e.find(o=>o.kelvin!=null)||e[0];return{on:!0,pct:Math.round(e.reduce((o,r)=>o+r.pct,0)/e.length),rgb:i.rgb,kelvin:i.kelvin,ctWord:i.ctWord}};function _o(t,e){let i=t._preview?.id==="group:"+e.id&&t._preview.gd?t._preview.gd:e,o="group:"+i.id,r=N(t,o),a=ci(t,i),s=a.filter(g=>g.on).length,l=s>0,c=li(i),p=g=>v=>{v.stopPropagation(),t.call(zr(g.id),"toggle",{entity_id:g.id})},u=()=>{for(let g of a)t.call(zr(g.id),l?"turn_off":"turn_on",{entity_id:g.id})},h=()=>t.openPopup({type:"group",g:i}),f=r.style||i.style||"tiles",y=a.map(g=>g.id),w=Z(t,o,"foot"),D=w!=null?d`<div class="lbl"><span>${w}</span></div>`:c==="light"&&y.length?Tr(r.bottom||"none",Do(a),r,vc(a),g=>t.call("light","turn_on",{entity_id:y,...g})):m,F=a.filter(g=>g.on).map(g=>g.name).join(" \xB7 "),x=f==="count"&&D===m?d`<div class="lbl track"><span>${l?F:n("All off")}</span><i style="--v:${a.length?s/a.length*100:0}%"></i></div>`:m;return d`<div class=${T({card:!0,group:!0,[f]:!0,lane:D!==m,on:l,acts:Ue(t,o),...fe(r)})} ${V(t,tt(t,o,r.tap==="toggle"?u:null,h))}>
    <div class="i">${_e(i.icon,"mdi:shape-outline","shapes")}</div>
    <div class="c">${Z(t,o,"state")??(f==="count"?c==="light"?n("Lights"):n("Plugs"):l?n("{n} of {m} on",{n:s,m:a.length}):n("All off"))}</div>
    <div class="n">${r.name||i.name}</div>
    ${f==="count"?d`<div class="s big">${s}<small>/ ${a.length} ${n("on")}</small></div>`:f==="list"?d`<div class="s glist">${a.slice(0,4).map(g=>d`<div class=${T({on:g.on})}><i></i>${oe(null,Sr(g))}<span>${g.name}</span><b>${g.on?n("On"):n("Off")}</b></div>`)}</div>`:d`<div class="s gtiles" @click=${g=>g.stopPropagation()}>${a.slice(0,5).map(g=>d`<button class=${T({on:g.on})} title=${g.name} @click=${p(g)}>${oe(null,Sr(g))}<small>${g.name}</small></button>`)}</div>`}
    ${D}${x}${nt(t,o,y)}
  </div>`}var wc=t=>/gft|groen|bio|organic|garden|food|compost/i.test(t)?"gft":/pmd|plastic|pbd|packaging/i.test(t)?"pmd":/papier|paper|karton|cardboard/i.test(t)?"papier":/rest|grijs|grey|general|residual|landfill/i.test(t)?"rest":"trash",qr=t=>/gft|groen/i.test(t)?"#8fd16a":/pmd|plastic/i.test(t)?"#ffb24d":/papier|paper/i.test(t)?"#7fb6ff":/rest/i.test(t)?"#bbb":"#fff",it=t=>t.days==null?t.state:t.days===0?n("today"):t.days===1?n("tomorrow"):t.days<=7?new Date(t.date).toLocaleDateString(R(),{weekday:"long"}):new Date(t.date).toLocaleDateString(R(),{day:"numeric",month:"short"}).replace(".",""),Hr=t=>t.days==null?`${t.label}: ${t.state}`:t.days<=7?n("{label} is collected {when}",{label:t.label,when:it(t)}):n("{label} is collected on {when}",{label:t.label,when:it(t)}),vt=t=>({"clear-night":n("Clear"),cloudy:n("Cloudy"),fog:n("Fog"),hail:n("Hail"),lightning:n("Thunderstorm"),"lightning-rainy":n("Thunderstorm"),partlycloudy:n("Partly cloudy"),pouring:n("Pouring"),rainy:n("Rain"),snowy:n("Snow"),"snowy-rainy":n("Sleet"),sunny:n("Sunny"),windy:n("Windy"),"windy-variant":n("Windy"),exceptional:n("Exceptional")})[t]||t||"";var Za=t=>({"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"})[t]||"mdi:weather-cloudy";function xc(t,e,i,o,r){if(t.target.tagName==="EM")return;t.stopPropagation();let a=t.currentTarget,s=a.getBoundingClientRect(),l=26,c=y=>{let w=Math.max(0,Math.min(1,(s.bottom-l-y)/(s.height-2*l)));return Math.round((e+w*(i-e))/o)*o},p=0,u=null,h=y=>{u=c(y.clientY),a.style.setProperty("--v",((u-e)/(i-e)*100).toFixed(1)),a.querySelector("b").setAttribute("data-v",u.toFixed(1)),Date.now()-p>300&&(p=Date.now(),r(u))},f=()=>{u!=null&&r(u),a.closest(".card").__skipClick=Date.now(),removeEventListener("pointermove",h),removeEventListener("pointerup",f)};h(t),addEventListener("pointermove",h),addEventListener("pointerup",f)}function Co(t,e){t.stopPropagation();let i=t.currentTarget,o=i.getBoundingClientRect(),r=c=>Math.max(0,Math.min(100,Math.round((o.bottom-c)/o.height*100))),a=0,s=c=>{let p=r(c.clientY);i.style.setProperty("--v",p+"%"),Date.now()-a>250&&(a=Date.now(),e(p))},l=c=>{e(r(c.clientY)),i.closest(".card").__skipClick=Date.now(),removeEventListener("pointermove",s),removeEventListener("pointerup",l)};s(t),addEventListener("pointermove",s),addEventListener("pointerup",l)}var no=class extends je{constructor(e){if(super(e),e.type!==Ze.ELEMENT)throw new Error("pressDir on elements only")}update(e,[i,o]){return e.element.__press||(e.element.__press=Yl(i,o),Ul(e.element,e.element.__press)),e.element.__press.opts=o,m}render(){return m}},V=Pe(no);var Xr={scene:n("Scene"),script:n("Script"),entity:n("Toggle"),lights_off:n("All lights off"),media_off:n("Media off")},yc={scene:"mdi:palette-outline",script:"mdi:script-text-outline",entity:"mdi:toggle-switch-outline",lights_off:"mdi:lightbulb-off-outline",media_off:"mdi:stop-circle-outline"},Gr=["light","switch","input_boolean","fan","media_player","cover","lock","automation"];function kc(t,e){let i=()=>{if(e.type==="scene")return t.call("scene","turn_on",{entity_id:e.entity});if(e.type==="script")return t.call("script","turn_on",{entity_id:e.entity});if(e.type==="entity")return t.call("homeassistant","toggle",{entity_id:e.entity});if(e.type==="lights_off"){let o=t.home.lightsOn.map(r=>r.id);return o.length?t.call("light","turn_off",{entity_id:o}):t.showToast("All lights are already off")}if(e.type==="media_off"){let o=Object.values(t.hass.states).filter(r=>H(r.entity_id)==="media_player"&&!["off","standby","unavailable","unknown"].includes(r.state)).map(r=>r.entity_id);return o.length?t.call("media_player","turn_off",{entity_id:o}):t.showToast("Nothing is playing")}};e.confirm?t.openPopup({type:"confirm",title:n("Quick action"),big:e.label,sub:n("Are you sure?"),okLabel:n("Yes"),ok:i}):i()}var $c=(t,e)=>e.type==="entity"?I(t.hass.states[e.entity]):(e.type==="lights_off"||e.type==="media_off",!1);function Wr(t){let e=(t.config.home?.quick||[]).filter(i=>i.label&&(i.type==="lights_off"||i.type==="media_off"||i.entity));return e.length?d`<div class="quick">${e.map(i=>d`<button class=${$c(t,i)?"on":""} @click=${()=>kc(t,i)}>${se(i.icon||yc[i.type]||"mdi:flash-outline")}<span>${i.label}</span></button>`)}</div>`:m}function Yr(t){let e=t.config.home?.doorbell;if(!e?.triggers?.length||!e.camera){t._trigPrev=null;return}let i=t._trigPrev,o={},r=null;for(let s of e.triggers){let l=t.hass.states[s];l&&(o[s]=H(s)==="event"?l.state:I(l),i&&i[s]!==void 0&&o[s]!==i[s]&&(H(s)==="event"||o[s]===!0)&&(r=l))}if(t._trigPrev=o,!r)return;let a=t.hass.states[e.camera];a&&(t.wake(),t.openPopup({type:"camera",s:a,auto:!0,by:r.attributes.friendly_name||r.entity_id}),clearTimeout(t._autoT),t._autoT=setTimeout(()=>{t.popup?.auto&&(t.popup=null)},(e.seconds||30)*1e3))}var Ao=t=>Object.values(t.states).filter(e=>H(e.entity_id)==="binary_sensor"&&["occupancy","motion","sound","vibration","door","opening",void 0].includes(e.attributes.device_class)||H(e.entity_id)==="event").sort((e,i)=>(e.attributes.friendly_name||e.entity_id).localeCompare(i.attributes.friendly_name||i.entity_id,R()));function hn(t){return Object.values(t.states).filter(e=>H(e.entity_id)==="update"&&e.state==="on"&&!(e.attributes.skipped_version&&e.attributes.skipped_version===e.attributes.latest_version)).map(e=>({s:e,id:e.entity_id,title:e.attributes.title||(e.attributes.friendly_name||e.entity_id).replace(/ update$/i,""),kind:e.attributes.device_class==="firmware"?n("Firmware"):n("Software"),from:e.attributes.installed_version,to:e.attributes.latest_version,busy:!!e.attributes.in_progress,canInstall:(e.attributes.supported_features&1)===1,summary:e.attributes.release_summary})).sort((e,i)=>e.title.localeCompare(i.title,R()))}function mn(t,e){if(!e.canInstall||!t.hass.user?.is_admin)return t.moreInfo(e.id);t.openPopup({type:"confirm",title:n("Install update"),big:e.title,sub:`${e.from||"?"} \u2192 ${e.to||"?"}${e.summary?" \xB7 "+e.summary.replace(/\s+/g," ").slice(0,160):""}`,okLabel:n("Install"),ok:()=>t.call("update","install",{entity_id:e.id})})}var Eo=(t,e)=>(t.config.presets||{})[e.id]||[];function Mo(t,e){let i={};for(let o of e.ents.lights){let r=t.hass.states[o.id];if(!r||q(r))continue;let a=r.attributes;i[o.id]=I(r)?{on:!0,...a.brightness!=null&&{brightness:a.brightness},...a.color_mode==="color_temp"&&a.color_temp_kelvin&&{color_temp_kelvin:a.color_temp_kelvin},...["hs","rgb","xy","rgbw","rgbww"].includes(a.color_mode)&&a.hs_color&&{hs_color:a.hs_color}}:{on:!1}}return i}function zo(t,e){let i=Object.entries(e.states).filter(([,o])=>!o.on).map(([o])=>o);i.length&&t.call("light","turn_off",{entity_id:i});for(let[o,r]of Object.entries(e.states))if(r.on){let{on:a,...s}=r;t.call("light","turn_on",{entity_id:o,...s})}}var So=(t,e)=>{let i=Object.keys(e.states);return i.length>0&&i.every(o=>{let r=t.hass.states[o];return r&&I(r)===!!e.states[o].on})};function Ur(t,e){let i=Eo(t,e);return d`<div class="card scenes presets" ${V(t,{tap:()=>t.openPopup({type:"presets",roomId:e.id})})}>
    <div class="n">${n("Light scenes")}</div>
    <div class="s">${i.map(o=>d`<button class=${So(t,o)?"on":""} title=${o.name} @click=${r=>{r.stopPropagation(),zo(t,o)}}>${se(o.icon||"mdi:lightbulb-group-outline")}</button>`)}
      <button class="add" title=${n("Save current state")} @click=${o=>{o.stopPropagation(),t.openPopup({type:"presets",roomId:e.id,form:!0})}}><ha-icon icon="mdi:plus"></ha-icon></button></div>
  </div>`}var Jr=`
  .offline{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:80;display:flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;background:rgba(242,122,92,.95);color:#fff;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:fadeIn .3s ease-out both}
  .offline ha-icon{--mdc-icon-size:18px}
  /* desktop only: the hero is centred with a transform there; on phones it is static, and :has() would out-rank the phone rule (#169) */
  @media (min-width:901px){
    .title:has(.quick){transform:translateY(-56%)}
    @media (max-height:620px){ .title:has(.quick){transform:translateY(-64%)} .quick{margin-top:10px} }
  }
  .quick{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0 5px;max-width:640px}
  .quick button{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px 0 12px;border:0;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#fff;font:inherit;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .quick button:active{background:rgba(255,255,255,.3)}
  .quick button.on{background:rgba(255,255,255,.4)}
  .quick button ha-icon{--mdc-icon-size:18px}
  .card.presets .s button.add{background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}
  .popup .fc.hours{display:flex;overflow-x:auto;scrollbar-width:none}
  .popup .fc.hours>div{flex:1 0 60px}
  .popup .fc div img.ico{width:24px;height:24px;margin:6px auto;display:block}
  .popup .fc div.today{background:rgba(255,255,255,.22)}
  .popup .confirm-text{white-space:pre-line}
  .popup.wiz .wfoot{margin-top:22px}
  .popup.wiz .dots{display:flex;gap:6px;justify-content:center;margin-bottom:14px}
  .popup.wiz .dots i{width:8px;height:8px;border-radius:50%;background:#fff;opacity:.3}
  .popup.wiz .dots i.on{opacity:1}
  .popup.wiz .modes.n3{grid-template-columns:1fr 1fr 1fr}
  .popup.wiz .chips{margin-top:14px}
  .popup li img.avatar{width:34px;height:34px;border-radius:50%;object-fit:cover;margin-left:-2px}
  .popup .form.lines .lrow{display:grid;grid-template-columns:150px 1fr max-content;gap:6px;margin-top:4px}
  .popup .form.lines .lrow button,.popup .form.lines .addline{border:0;border-radius:var(--r-sm);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:12px;font-weight:700;padding:9px 12px;cursor:pointer}
  .popup .form.lines .addline{margin-top:6px}
  .popup .plist li{grid-template-columns:30px 1fr max-content;padding:10px 12px 10px 16px;font-size:14px}
  .popup .plist li.off{opacity:.45}
  .popup .plist li .btns{display:flex;gap:4px}
  .popup .plist li .btns button{width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-weight:700;cursor:pointer;display:grid;place-items:center}
  .popup .plist li .btns button:disabled{opacity:.3;cursor:default}
  .popup .plist li .btns button ha-icon{--mdc-icon-size:18px}
  .popup .plist li .grip{display:grid;place-items:center;width:30px;height:34px;margin:-4px 0;cursor:grab;touch-action:none;color:var(--fg-3);user-select:none}
  .popup .plist li .grip ha-icon{--mdc-icon-size:22px}
  .popup .plist li.drag{background:rgba(255,255,255,.22);border-color:var(--line-on);box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:1}
  .popup .plist li.drag .grip{cursor:grabbing;color:#fff}
  .popup .plist li .pt{display:flex;align-items:center;gap:12px;min-width:0;cursor:pointer}
  .popup .plist li .pt>div{min-width:0}
  .popup .plist li .pt small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup .plist li .pt ha-icon{--mdc-icon-size:20px;flex:none}
  .popup .plist li.open{border-color:var(--line-on);background:rgba(255,255,255,.14);border-bottom-left-radius:0;border-bottom-right-radius:0}
  .popup .plist li.ped{display:block;margin-top:-4px;padding:6px 12px 14px;background:rgba(255,255,255,.09);border-color:var(--line-on);border-top:0;border-top-left-radius:0;border-top-right-radius:0;font-size:13px}
  .popup .plist li.ped .f{grid-template-columns:130px 1fr}
  .popup .plist li.ped .sh{margin-bottom:2px}
  .popup .pillpv{margin-top:8px;padding:12px 14px;border-radius:var(--r-sm);background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.08)}
  .popup .pillpv .pills{margin:0}
  .popup .pillpv .pills button{cursor:default}
  .popup .pillpv .pills .none{font-size:12px;color:var(--fg-3)}
  .popup .plist + .addbtn{margin-top:4px}
  .popup .form .f small{display:block;font-size:11px;font-weight:500;opacity:.65}
  .popup .form .f button{border:0;border-radius:var(--r-sm);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:12px;font-weight:700;padding:9px 12px;cursor:pointer;justify-self:start}
  .popup .chips{display:flex;flex-wrap:wrap;margin-top:10px}
  .settings input[type=file]{padding:7px 10px;font-size:12px}
  .settings input[type=checkbox]{width:auto;justify-self:start;accent-color:#fff;transform:scale(1.2)}
  .settings .row.quick{grid-template-columns:1.2fr 1fr 1fr 1.4fr max-content max-content;align-items:center}
  .settings .row.quick label{display:flex;align-items:center;gap:4px;font-size:11px;opacity:.8;white-space:nowrap}
  @media (max-width:900px){
    .quick{margin:12px 0 0 2px}
    .quick button{height:34px;font-size:11px;padding:0 12px 0 10px}
    .settings .row.quick{grid-template-columns:1fr 1fr}
  }
`,Fo="ydkn/home-assistant-dashboards",Nr=t=>String(t||"").replace(/^v/,"").split(/[.-]/).slice(0,3).map(e=>parseInt(e,10)||0),Dc=(t,e)=>{let i=Nr(t),o=Nr(e);for(let r=0;r<3;r++)if(i[r]!==o[r])return i[r]>o[r];return!1};function pi(t){let e=t.hass;if(!e?.user?.is_admin||t.config.noUpdateCheck)return null;let i=Object.values(e.states).find(r=>r.entity_id.startsWith("update.")&&(r.entity_id==="update.ydkn_dashboards_update"||String(r.attributes.release_url||"").includes(Fo)));if(i)return i.state==="on"&&i.attributes.skipped_version!==i.attributes.latest_version?{to:i.attributes.latest_version,from:i.attributes.installed_version,open:()=>t.moreInfo(i.entity_id)}:null;if(Qe)return null;_c(t);let o=t.ghLatest;return o?.tag&&Dc(o.tag,Qt)?{to:o.tag,from:Qt,open:()=>window.open(o.url,"_blank","noopener")}:null}var di=!1;function _c(t){if(t.ghLatest!==void 0||di)return;di=!0;let e="ydkn-dashboard:latest-release",i=null;try{i=JSON.parse(localStorage.getItem(e)||"null")}catch{}if(i&&Date.now()-i.at<12*36e5){queueMicrotask(()=>{t.ghLatest=i,di=!1});return}fetch(`https://api.github.com/repos/${Fo}/releases/latest`).then(o=>o.ok?o.json():null).then(o=>{let r={tag:o?.tag_name||null,url:o?.html_url||`https://github.com/${Fo}/releases`,at:Date.now()};try{localStorage.setItem(e,JSON.stringify(r))}catch{}t.ghLatest=r}).catch(()=>{t.ghLatest=null}).finally(()=>{di=!1})}var ze={automatiseringen:{label:n("Automations"),sub:n("on, off and errors"),icon:"mdi:robot-outline",ha:"/config/automation/dashboard"},sensoren:{label:n("Sensors"),sub:n("batteries, updates, per room"),icon:"mdi:radar",ha:"/config/entities"},energie:{label:n("Energy"),sub:n("consumption and production"),icon:"mdi:lightning-bolt-outline",ha:"/energy"},cameras:{label:n("Cameras"),sub:n("live view"),icon:"mdi:cctv",ha:null},systeem:{label:"System",sub:"server, updates, network",icon:"mdi:server-outline",ha:"/config/system"}},Cc=(t,e,i="")=>e.length?d`<section class="sec"><h3>${t}${i?d`<b>${i}</b>`:m}</h3><div class="cgrid">${e}</div></section>`:m;function Kr(t,e){let i=ze[e],o={automatiseringen:Ac,sensoren:zc,energie:Ec,cameras:Sc,systeem:Mc}[e](t);return d`<section class="page">
    <header class="phead">
      <div><div class="peb">${n("More")}<i class="dt"></i>${o.sub}</div><h1>${n(i.label)}</h1>${o.head||m}</div>
      <div class="ptools">${o.tools||m}${i.ha?d`<a class="pill hab" @click=${()=>t.goPath(i.ha)}><ha-icon icon="mdi:open-in-new"></ha-icon><span>${n("Open in Home Assistant")}</span></a>`:m}</div>
    </header>
    ${o.body}
  </section>`}var Fe=({icon:t,svg:e,em:i="",v:o,unit:r="",n:a="",on:s=!1,bar:l=null,spark:c=null,tap:p=null})=>d`<div class=${T({kpi:!0,on:s})} @click=${p}>
  <div class="top">${oe(t,e)}${i?d`<em>${i}</em>`:m}</div><div class="v">${o}${r?d`<small>${r}</small>`:m}</div><div class="n">${a}</div>
  ${l!=null?d`<div class="bar"><i style="--v:${Math.max(0,Math.min(100,l))}%"></i></div>`:m}${c&&c.length>1?d`<div class="spk">${In(c,70,26)}</div>`:m}</div>`,be=({icon:t,svg:e,raw:i=!1,name:o,sub:r="",tr:a=m,val:s=null,unit:l="",pill:c=null,toggle:p=null,on:u=!1,dim:h=!1,err:f=!1,tap:y=null})=>d`<div class=${T({srow:!0,on:u,dim:h,err:f})} @click=${y}>
  ${i?se(t):oe(t,e)}<div class="nm">${o}${r?d`<small>${r}</small>`:m}</div>${a}
  ${p?d`<span class="tog" @click=${w=>{w.stopPropagation(),p()}}></span>`:c!=null?d`<span class="st">${c}</span>`:d`<div class=${T({val:!0,dim:h})}>${s}${l?d`<small>${l}</small>`:m}</div>`}</div>`,Ot=(t,e,i="")=>e.length?d`<div class="sblk"><h3>${t}${i?d`<b>${i}</b>`:m}</h3>${e}</div>`:m,Fc=(t,e,i)=>d`<div class="ppills">${t.map(([o,r,a,s,l])=>d`<button class=${T({on:e===o})} @click=${()=>i(o)}>${oe(a,s)}${l!=null?`${l} ${r}`:r}</button>`)}</div>`,Vr=(t,e,i="")=>d`<div class="hbars">${t.map(o=>d`<i class=${T({now:o.t.getHours()===new Date().getHours(),[i]:!!i})} style="height:${Math.max(3,(o.v||0)/(e||1)*100)}%" title="${o.t.getHours()}:00 · ${(o.v||0).toFixed(2)}"></i>`)}</div>`,Te=(t,e=1)=>t==null?"\u2013":t.toLocaleString(R(),{maximumFractionDigits:e});function Ac(t){let e=t.hass.states,i=t.pageFilter?.automatiseringen||"all",o=t.pageGroup?.automatiseringen||"room",r=Object.values(e).filter(x=>H(x.entity_id)==="automation").sort((x,g)=>(x.attributes.friendly_name||"").localeCompare(g.attributes.friendly_name||"",R())),a=r.filter(q),s=r.filter(x=>x.state==="on"),l=r.filter(x=>x.state==="off"&&!q(x)),c=new Date;c.setHours(0,0,0,0);let p=r.filter(x=>x.attributes.last_triggered&&new Date(x.attributes.last_triggered)>=c),u=[...r].filter(x=>x.attributes.last_triggered).sort((x,g)=>new Date(g.attributes.last_triggered)-new Date(x.attributes.last_triggered))[0],h=x=>{let g=t.hass.entities?.[x.entity_id],v=g?.area_id||g?.device_id&&t.hass.devices?.[g.device_id]?.area_id;return v?t.rooms.find($=>$.id===v)?.name||t.hass.areas?.[v]?.name||v:null},f=x=>be({icon:x.attributes.icon||"mdi:robot-outline",svg:x.attributes.icon?null:"robot",name:x.attributes.friendly_name||x.entity_id,sub:q(x)?n("error \xB7 tap = details"):x.attributes.last_triggered?n("last {t}",{t:W(x.attributes.last_triggered)})+(new Date(x.attributes.last_triggered)>=c?` \xB7 ${n("today")}`:""):n("never triggered"),pill:q(x)?n("Error"):null,toggle:q(x)?null:()=>t.call("automation","toggle",{entity_id:x.entity_id}),on:x.state==="on",err:q(x),tap:()=>t.moreInfo(x.entity_id)}),y=i==="errors"?a:i==="today"?p:i==="off"?l:r,w=new Map;for(let x of y){let g=o==="room"?h(x)||n("Without area"):(x.attributes.friendly_name||"?").charAt(0).toUpperCase();w.has(g)||w.set(g,[]),w.get(g).push(x)}let D=[...w.keys()].sort((x,g)=>x===n("Without area")?1:g===n("Without area")?-1:x.localeCompare(g,R())),F=[a.length?Fe({icon:"mdi:alert-circle-outline",svg:"smoke",em:n("Error"),v:a[0].attributes.friendly_name||a[0].entity_id,n:a.length>1?n("+{n} more",{n:a.length-1}):n("tap for details"),on:!0,tap:()=>t.moreInfo(a[0].entity_id)}):null,u?Fe({icon:"mdi:timer-outline",svg:"timer",em:n("Last"),v:W(u.attributes.last_triggered),n:u.attributes.friendly_name||u.entity_id,tap:()=>t.moreInfo(u.entity_id)}):null,Fe({icon:"mdi:robot-outline",svg:"robot",em:n("Today"),v:p.length,unit:"\xD7",n:p[0]?n("e.g. {n}",{n:p[0].attributes.friendly_name||p[0].entity_id}):n("nothing started yet"),tap:()=>{t.pageFilter={...t.pageFilter||{},automatiseringen:"today"}}}),Fe({icon:"mdi:power",svg:"power_off",em:n("Off"),v:l.length,n:l.slice(0,2).map(x=>x.attributes.friendly_name).join(", ")||n("everything is on"),tap:()=>{t.pageFilter={...t.pageFilter||{},automatiseringen:"off"}}})].filter(Boolean);return{sub:`${n("{n} automations \xB7 {on} on",{n:r.length,on:s.length})}${a.length?` \xB7 ${n("{n} with errors",{n:a.length})}`:""}`,head:Fc([["all",n("All"),"mdi:robot-outline","robot",null],["errors",n("with errors"),"mdi:alert-circle-outline","smoke",a.length],["today",n("started today"),"mdi:timer-outline","timer",p.length],["off",n("off"),"mdi:power","power_off",l.length]],i,x=>{t.pageFilter={...t.pageFilter||{},automatiseringen:x}}),tools:d`<div class="seg pseg"><button class=${o==="room"?"on":""} @click=${()=>{t.pageGroup={...t.pageGroup||{},automatiseringen:"room"}}}>${n("By room")}</button><button class=${o==="az"?"on":""} @click=${()=>{t.pageGroup={...t.pageGroup||{},automatiseringen:"az"}}}>A–Z</button></div>`,body:d`<div class="kpis">${F}</div><div class="sblks">${D.map(x=>Ot(x,w.get(x).map(f),n("{n} automations",{n:w.get(x).length})))}</div>`}}function Ec(t){let e=t.home.energy,i=t.hass.states,o=S(t.config.home?.energy?.price),r=D=>D&&S(D.state)!=null?S(D.state):null,a=t.energyHist||{};e.today&&(!a.at||Date.now()-a.at>10*6e4)&&t.loadEnergyToday();let s=a.use||[],l=a.sun||[],c=Math.max(...s.map(D=>D.v||0),...l.map(D=>D.v||0),.001),p=t.config.home?.energy||{},u=new Set([e.power?.entity_id,p.solar,p.batteryPower].filter(Boolean)),h=Object.values(i).filter(D=>H(D.entity_id)==="sensor"&&D.attributes.unit_of_measurement==="W"&&S(D.state)>0&&!u.has(D.entity_id)&&!t.hass.entities?.[D.entity_id]?.hidden).sort((D,F)=>S(F.state)-S(D.state)),f=t.netHist?.[e.power?.entity_id],y=[Fe({icon:"mdi:flash-outline",svg:"electric",em:n("Now"),v:e.power?Te(r(e.power),0):"\u2013",unit:"W",n:a.peak?n("peak today {w} W at {t}",{w:Te(a.peak.v,0),t:a.peak.t}):"",on:!!e.power,spark:f,tap:e.power?()=>t.moreInfo(e.power.entity_id):null}),Fe({icon:"mdi:home-import-outline",svg:"home",em:n("Consumption"),v:Te(r(e.today)),unit:"kWh",n:n("today"),bar:a.total?Math.min(100,r(e.today)/Math.max(a.total,1)*100):null,tap:e.today?()=>t.moreInfo(e.today.entity_id):null}),Fe({icon:"mdi:solar-power-variant-outline",svg:"solar",em:n("Solar"),v:Te(r(e.returned)),unit:"kWh",n:n("returned"),tap:e.returned?()=>t.moreInfo(e.returned.entity_id):null}),Fe({icon:"mdi:fire",svg:"gas",em:n("Gas"),v:Te(r(e.gas)),unit:"m\xB3",n:n("today"),tap:e.gas?()=>t.moreInfo(e.gas.entity_id):null}),o&&r(e.today)!=null?Fe({icon:"mdi:counter",svg:"counter",em:n("Cost"),v:"\u20AC "+Te(r(e.today)*o,2),n:n("today \xB7 \u20AC {p} / kWh",{p:Te(o,2)})}):null].filter(Boolean),w=t.rooms.flatMap(D=>D.ents.appliances.filter(F=>F.power&&!F.op)).map(D=>{let F=t.plugHist?.[D.id];return F||t.loadPlug(D.id,D.power.id,mo(t,D.device)?.entity_id),{a:D,h:F}}).filter(D=>D.h?.today!=null).sort((D,F)=>F.h.today-D.h.today);return{sub:e.power?n("{v} now \xB7 {k} today",{v:`${Te(r(e.power),0)} W`,k:`${Te(r(e.today))} kWh`}):n("Choose the energy sensors in HaCasa settings"),body:d`
      <div class="kpis">${y}</div>
      ${s.length?d`<div class="chart"><h3>${n("Per hour")}<b>${n("consumption and production")}</b></h3>
        <div class="hbwrap">${Vr(s,c)}${l.length?Vr(l,c,"sun"):m}</div>
        <div class="bx"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
        <div class="legend"><span><i style="background:rgba(255,255,255,.3)"></i>${n("use")}</span>${l.length?d`<span><i style="background:rgba(255,220,130,.75)"></i>${n("solar")}</span>`:m}<span><i style="background:#fff"></i>${n("now")}</span></div></div>`:m}
      <div class="sblks">
        ${Ot(n("Biggest consumers now"),h.slice(0,10).map(D=>be({icon:D.attributes.icon||"mdi:power-plug-outline",svg:D.attributes.icon?null:"plug",name:D.attributes.friendly_name||D.entity_id,val:Te(S(D.state),0),unit:"W",on:S(D.state)>100,tap:()=>t.moreInfo(D.entity_id)})),`${h.length}`)}
        ${Ot(n("Today per device"),w.map(({a:D,h:F})=>be({icon:N(t,D.id).icon||"mdi:power-plug-outline",svg:N(t,D.id).icon?null:"plug",raw:!!N(t,D.id).icon,name:N(t,D.id).name||Ee(t.hass,D.device),sub:F.peak?n("peak {w} W",{w:F.peak.v}):"",tr:F.rows?d`<div class="tr">${F.rows.filter((x,g)=>g%3===0).map(x=>d`<i class=${T({on:x.v>.01})} style="height:${Math.max(10,x.v/(F.maxH||1)*100)}%"></i>`)}</div>`:m,val:Te(F.today),unit:"kWh",tap:()=>t.openPopup({type:"appliance",a:D})})),n("kWh"))}
      </div>`}}function Mc(t){let e=t.hass.states,i=t.hass.config||{},o=b=>()=>t.moreInfo(b),r=Object.values(e).filter(b=>H(b.entity_id)==="sensor"&&!q(b)),a=b=>r.filter(E=>b.test(E.entity_id)||b.test(E.attributes.friendly_name||"")),s=b=>b.attributes.unit_of_measurement==="%",l=b=>`${b.state}${b.attributes.unit_of_measurement?" "+b.attributes.unit_of_measurement:""}`,c=a(/processor_use|cpu_percent|processor|cpu/i).filter(s),p=a(/processor_temp|cpu_temp/i),u=a(/load_1m|load_5m/i),h=a(/memory_use_percent|memory_percent/i).filter(s),f=a(/memory_use$|memory_used/i).filter(b=>!s(b)),y=a(/swap_use_percent|swap_percent/i),w=a(/disk_use_percent|disk_percent/i).filter(s),D=a(/disk_use$|disk_used/i).filter(b=>!s(b)),F=a(/disk_free/i),x=r.filter(b=>b.attributes.device_class==="data_rate"||/throughput|network_in|network_out|download|upload|packets/i.test(b.entity_id)),{inS:g,outS:v}=Ma(x),$=[g,v].filter(Boolean).map(b=>b.entity_id);$.length&&(t._netKey!==$.join()||Date.now()-(t._netAt||0)>6e4)&&t.loadNetHist($);let A=e["sensor.last_boot"]||e["sensor.uptime"]||r.find(b=>/last_boot|uptime/i.test(b.entity_id)),k=Object.values(e).filter(b=>H(b.entity_id)==="automation");t.sysInfo===void 0&&t.loadSystem();let M=t.sysInfo||{},L=M.host?.hostname?M.host:null,j=M.core?.version?M.core:null,O=hn(t.hass),_=t.rooms.flatMap(b=>b.ents.all.filter(E=>He(E)&&!E.reg.entity_category).map(E=>({e:E,r:b}))),B=[c[0]?Fe({icon:"mdi:chip",svg:"chip",em:n("Processor"),v:Math.round(S(c[0].state)),unit:"%",n:[p[0]&&`${Math.round(S(p[0].state))} \xB0C`,u[0]&&`load ${S(u[0].state)}`].filter(Boolean).join(" \xB7 "),on:S(c[0].state)>85,bar:S(c[0].state),tap:o(c[0].entity_id)}):null,h[0]?Fe({icon:"mdi:memory",svg:"chip",em:n("Memory"),v:Math.round(S(h[0].state)),unit:"%",n:[f[0]&&l(f[0]),y[0]&&`swap ${Math.round(S(y[0].state))}%`].filter(Boolean).join(" \xB7 "),on:S(h[0].state)>85,bar:S(h[0].state),tap:o(h[0].entity_id)}):null,w[0]?Fe({icon:"mdi:harddisk",svg:"harddisk",em:n("Disk"),v:Math.round(S(w[0].state)),unit:"%",n:[D[0]&&l(D[0]),F[0]&&`${n("free")} ${l(F[0])}`].filter(Boolean).join(" \xB7 "),on:S(w[0].state)>85,bar:S(w[0].state),tap:o(w[0].entity_id)}):L?.disk_total?Fe({icon:"mdi:harddisk",svg:"harddisk",em:n("Disk"),v:`${Math.round(L.disk_used)} / ${Math.round(L.disk_total)}`,unit:"GB",bar:L.disk_used/L.disk_total*100,tap:()=>t.goPath("/config/storage")}):null,g||v?Fe({icon:"mdi:swap-vertical",svg:"swap",em:n("Network"),v:l(g||v),n:[g&&`\u2193 ${l(g)}`,v&&`\u2191 ${l(v)}`].filter(Boolean).join(" \xB7 "),spark:t.netHist?.[(g||v).entity_id],tap:o((g||v).entity_id)}):null].filter(Boolean),C=[be({icon:"mdi:home-assistant",svg:"home",name:`Home Assistant ${i.version||j?.version||"?"}`,sub:j?.update_available?n("Core update available"):i.location_name||"",pill:j?.update_available?n("Update"):"OK",on:!!j?.update_available,tap:()=>t.goPath("/config/info")}),A?be({icon:"mdi:timer-outline",svg:"timer",name:n("Running since"),sub:new Date(A.state).toLocaleString(R(),re({day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})),val:W(A.state),tap:o(A.entity_id)}):null,be({icon:"mdi:shape-outline",svg:"shapes",name:n("Entities"),sub:`${Object.keys(t.hass.devices||{}).length} ${n("devices")} \xB7 ${Object.keys(t.hass.areas||{}).length} ${n("areas")}`,val:Te(Object.keys(e).length,0),tap:()=>t.goPath("/config/entities")}),be({icon:"mdi:robot-outline",svg:"robot",name:n("Automations"),sub:k.filter(q).length?n("{n} with errors",{n:k.filter(q).length}):n("On"),val:`${k.filter(b=>b.state==="on").length} / ${k.length}`,tap:()=>t.goPath("__automatiseringen__")})].filter(Boolean),X=[L?be({icon:"mdi:server",svg:"server",name:L.hostname||n("Host"),sub:[L.operating_system,L.kernel].filter(Boolean).join(" \xB7 "),pill:"OK",tap:()=>t.goPath("/config/hardware")}):null,...O.map(b=>be({icon:b.kind===n("Firmware")?"mdi:chip":"mdi:update",svg:"update",name:b.title,sub:`${b.busy?n("Busy\u2026"):`${b.from||"?"} \u2192 ${b.to||"?"}`}${b.canInstall?" \xB7 "+n("tap = install"):""}`,pill:n("Update"),on:!0,tap:()=>mn(t,b)}))].filter(Boolean);return{sub:pe(new Set([...c,...h,...w,...x].map(b=>b.entity_id)).size,"{n} sensor","{n} sensors")+" \xB7 "+pe(O.length,"{n} update","{n} updates"),body:d`
      <div class="kpis">${B}</div>
      ${B.length?m:d`<div class="hint" style="margin-top:20px;opacity:.75;font-size:13px">${n("No system sensors found. Add the System Monitor integration for processor, memory, disk and network figures.")}</div>`}
      ${t.hass.user?.is_admin?m:d`<div class="hint" style="margin-top:12px;opacity:.75;font-size:13px">${n("Host and core figures come from the Supervisor and are visible to administrators only.")}</div>`}
      <div class="sblks">
        ${Ot("Home Assistant",C,i.version||"")}
        ${Ot(n("Host"),X,`${O.length} ${n("updates")}`)}
        ${Ot(n("Unavailable"),_.map(({e:b,r:E})=>be({icon:"mdi:lan-disconnect",svg:"network_off",name:ge(t.hass,b),sub:`${E.name} \xB7 ${n("since {t}",{t:W(b.state?.last_changed)})}`,pill:n("Offline"),dim:!0,tap:o(b.id)})),`${_.length}`)}
      </div>`}}function zc(t){let e=t.config.home?.lowBattery??20,i=t.sensFilter||"all",o=t.sensGroup||"room",r=t.rooms.flatMap(v=>v.ents.battery.map($=>({e:$,r:v,v:S($.state?.state)}))).filter(v=>v.v!=null).sort((v,$)=>v.v-$.v),a=t.rooms.flatMap(v=>v.ents.all.filter($=>He($)&&!$.reg.entity_category).map($=>({e:$,r:v}))),s=hn(t.hass),l=r.map(v=>v.e.id);l.length&&t._battKey!==l.join()&&t.loadBatteryEta(l);let c=t.battEta||{},p=v=>()=>t.moreInfo(v),u=v=>{let $=t.lightHist?.[v.id];if(!$)return t.loadLightHist(v.id),d`<div class="tr"></div>`;let A=Array.from({length:8},(k,M)=>($.bars[(new Date().getHours()+1+M*3)%24]+$.bars[(new Date().getHours()+2+M*3)%24]+$.bars[(new Date().getHours()+3+M*3)%24])/3);return d`<div class="tr">${A.map(k=>d`<i class=${T({on:k>0})} style="height:${Math.max(10,k*100)}%"></i>`)}</div>`},h={temp:(v,$,A)=>be({icon:"mdi:thermometer",svg:"thermometer",name:J(t,v),sub:A?$.name:"",val:S(v.state?.state)?.toFixed(1)??"?",unit:"\xB0",tap:p(v.id)}),hum:(v,$,A)=>be({icon:"mdi:water-outline",svg:"water",name:J(t,v),sub:A?$.name:"",val:Math.round(S(v.state?.state)??0),unit:"%",tap:p(v.id)}),door:(v,$,A,k)=>be({icon:k==="window"?"mdi:window-closed-variant":"mdi:door",svg:k==="window"?"window":"door",name:J(t,v),sub:`${A?$.name+" \xB7 ":""}${I(v.state)?n("open since {t}",{t:W(v.state?.last_changed)}):n("closed since {t}",{t:W(v.state?.last_changed)})}`,tr:u(v),pill:q(v.state)?n("Offline"):I(v.state)?n("Open"):n("Closed"),on:I(v.state),dim:q(v.state),tap:p(v.id)}),motion:(v,$,A)=>be({icon:"mdi:motion-sensor",svg:"motion",name:J(t,v),sub:`${A?$.name+" \xB7 ":""}${I(v.state)?n("motion now"):n("last {t}",{t:W(v.state?.last_changed)})}${t.lightHist?.[v.id]?` \xB7 ${t.lightHist[v.id].count}\xD7 ${n("today")}`:""}`,tr:u(v),pill:I(v.state)?n("Now"):n("Quiet"),on:I(v.state),dim:q(v.state),tap:p(v.id)}),other:(v,$,A)=>be({icon:"mdi:checkbox-blank-circle-outline",svg:"sensor",name:J(t,v),sub:`${A?$.name+" \xB7 ":""}${v.state?.attributes?.device_class||""}`,pill:I(v.state)?n("On"):n("Off"),on:I(v.state),dim:q(v.state),tap:p(v.id)}),batt:(v,$,A,k)=>be({icon:A<=e?"mdi:battery-20":A<=50?"mdi:battery-50":"mdi:battery",svg:"battery",name:ge(t.hass,v).replace(/ batter(y|ij)/i,""),sub:`${k?$.name+" \xB7 ":""}${Sa(c[v.id])||n("Battery")}`,val:A,unit:"%",dim:A<=e,tap:p(v.id)})},f=(v,$=!1)=>[...v.ents.temp.map(A=>h.temp(A,v,$)),...v.ents.hum.map(A=>h.hum(A,v,$)),...v.ents.doors.map(A=>h.door(A,v,$,"door")),...v.ents.windows.map(A=>h.door(A,v,$,"window")),...v.ents.motion.map(A=>h.motion(A,v,$)),...[...v.ents.other,...v.ents.details].map(A=>h.other(A,v,$)),...v.ents.battery.filter(A=>S(A.state?.state)!=null).map(A=>h.batt(A,v,S(A.state.state),$))],y=(v,$,A="")=>$.length?d`<div class="sblk"><h3>${v}${A?d`<b>${A}</b>`:m}</h3>${$}</div>`:m,w=t.rooms.reduce((v,$)=>v+f($).length,0),D=r.filter(v=>v.v<=e),F=[...i==="all"||i==="update"?s.map(v=>be({icon:v.kind===n("Firmware")?"mdi:chip":"mdi:update",svg:"update",name:v.title,sub:`${v.busy?n("Busy\u2026"):`${v.from||"?"} \u2192 ${v.to||"?"}`}${v.canInstall?" \xB7 "+n("tap = install"):""}`,pill:n("Update"),on:!0,tap:()=>mn(t,v)})):[],...i==="all"||i==="battery"?(i==="battery"?r:D).map(({e:v,r:$,v:A})=>h.batt(v,$,A,!0)):[],...i==="all"||i==="offline"?a.map(({e:v,r:$})=>be({icon:"mdi:lan-disconnect",svg:"network_off",name:ge(t.hass,v),sub:`${$.name} \xB7 ${n("since {t}",{t:W(v.state?.last_changed)})}`,pill:n("Offline"),dim:!0,tap:p(v.id)})):[]],x=[[n("Climate"),v=>[...v.ents.temp.map($=>h.temp($,v,!0)),...v.ents.hum.map($=>h.hum($,v,!0))]],[n("Doors & windows"),v=>[...v.ents.doors.map($=>h.door($,v,!0,"door")),...v.ents.windows.map($=>h.door($,v,!0,"window"))]],[n("Motion"),v=>v.ents.motion.map($=>h.motion($,v,!0))],[n("Other"),v=>[...v.ents.other,...v.ents.details].map($=>h.other($,v,!0))],[n("Batteries"),v=>v.ents.battery.filter($=>S($.state?.state)!=null).map($=>h.batt($,v,S($.state.state),!0))]],g=[["all",n("All"),"mdi:radar","radar",null],["battery",D.length===1?n("battery"):n("batteries"),"mdi:battery","battery",D.length],["offline",n("unavailable"),"mdi:lan-disconnect","network_off",a.length],["update",s.length===1?n("update"):n("updates"),"mdi:update","update",s.length]];return{sub:[pe(w,"{n} sensor","{n} sensors")+" "+pe(t.rooms.length,"in {n} room","in {n} rooms"),pe(D.length,"{n} battery low","{n} batteries low"),n("{n} unavailable",{n:a.length}),s.length?pe(s.length,"{n} update","{n} updates"):""].filter(Boolean).join(" \xB7 "),head:d`<div class="ppills">${g.map(([v,$,A,k,M])=>d`<button class=${T({on:i===v})} @click=${()=>{t.sensFilter=v}}>${oe(A,k)}${M!=null?`${M} ${$}`:$}</button>`)}</div>`,tools:d`<div class="seg pseg"><button class=${o==="room"?"on":""} @click=${()=>{t.sensGroup="room"}}>${n("By room")}</button><button class=${o==="kind"?"on":""} @click=${()=>{t.sensGroup="kind"}}>${n("By kind")}</button></div>`,body:d`
      <div class="sblks">
        ${y(n("Attention"),F,`${F.length}`)}
        ${i==="all"?o==="room"?t.rooms.map(v=>y(v.name,f(v),pe(f(v).length,"{n} sensor","{n} sensors"))):x.map(([v,$])=>y(v,t.rooms.flatMap($))):m}
      </div>`}}function Sc(t){let e=Object.values(t.hass.states).filter(o=>H(o.entity_id)==="camera"),i=o=>{let r=o.attributes.entity_picture||null,a=t.rooms.find(s=>s.ents.all.some(l=>l.id===o.entity_id))?.name||"";return d`<div class=${T({card:!0,cam:!0,unavailable:q(o)})}
        ${V(t,{tap:()=>t.openPopup({type:"camera",s:o}),hold:()=>t.moreInfo(o.entity_id)})}>
      ${r?d`<hcn-cam-snap .src=${r} .stream=${xt(o)} .live=${!!N(t,o.entity_id).live}></hcn-cam-snap>`:m}
      <div class="n">${o.attributes.friendly_name||o.entity_id}</div>
      <div class="s">${q(o)?n("Unavailable"):o.state==="recording"?n("Recording"):o.state==="streaming"?n("Live"):a||n("Idle")}</div>
      ${r?m:d`<div class="i">${oe("mdi:cctv")}</div>`}
    </div>`};return{sub:e.length?n("{n} cameras \xB7 tap for live view",{n:e.length}):n("No cameras found"),body:Cc(n("Cameras"),e.map(i))}}var Zr=`
  .page{position:absolute;inset:calc(158px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) 0 0 0;overflow:auto;padding:0 var(--pad) 60px;scrollbar-width:thin}
  .phead{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:6px}
  .phead h1{font-size:48px;font-weight:600;letter-spacing:-2.4px;line-height:1;margin-top:8px}
  .peb{font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);display:flex;align-items:center}
  .peb .dt{margin:0 7px}
  .ptools{display:flex;align-items:center;gap:8px;flex:none;margin-top:4px}
  .ppills{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
  .ppills button{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:var(--fg-2);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
  .ppills button.on{background:rgba(255,255,255,.18);color:#fff}
  .ppills button img.ico,.ppills button ha-icon{width:17px;height:17px;--mdc-icon-size:17px}
  .seg.pseg{height:46px;padding:4px;border-radius:999px;background:rgba(255,255,255,.10);border:1px solid var(--line);display:inline-flex;flex-wrap:nowrap;gap:2px;width:max-content;max-width:100%}
  .seg.pseg button{height:100%;padding:0 14px;border:0;border-radius:999px;background:transparent;color:var(--fg-3);font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  .seg.pseg button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .sblks{columns:400px;column-gap:6px;margin-top:26px}
  .sblk{border-radius:var(--r);background:rgba(255,255,255,.08);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset;padding:6px 0;backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2);break-inside:avoid;margin-bottom:6px}
  .sblk h3{display:flex;justify-content:space-between;align-items:center;padding:12px 20px 8px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2)}
  .sblk h3 b{font-weight:600;letter-spacing:0;text-transform:none;color:var(--fg-3)}
  .srow{display:grid;grid-template-columns:26px 1fr 70px max-content;gap:14px;align-items:center;padding:10px 20px;border-top:1px solid rgba(255,255,255,.08);font-size:14px;font-weight:600;cursor:pointer}
  .srow:hover{background:rgba(255,255,255,.05)}
  .srow img.ico,.srow ha-icon{width:22px;height:22px;--mdc-icon-size:22px}
  .srow .nm{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .srow .nm small{display:block;font-size:11px;font-weight:500;color:var(--fg-3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .srow .tr{display:flex;align-items:flex-end;gap:2px;height:18px}
  .srow .tr i{flex:1;background:rgba(255,255,255,.25);border-radius:1px;min-height:2px}
  .srow .tr i.on{background:#fff}
  .srow .val{font-size:15px;font-weight:700;letter-spacing:-.3px;min-width:64px;text-align:right}
  .srow .val small{font-size:11px;font-weight:600;color:var(--fg-3);margin-left:3px}
  .srow .val.dim{color:var(--fg-3)}
  .srow .st{display:inline-flex;align-items:center;justify-content:center;height:22px;padding:1px 8px 0 10px;line-height:1;border-radius:999px;background:rgba(255,255,255,.12);font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-2)}
  .srow.on .st{background:rgba(255,255,255,.9);color:#1d1d1f}
  .srow.dim{color:var(--fg-3)}
  .srow.err .st{background:rgba(242,122,92,.6);color:#fff}
  .srow .tog{width:38px;height:22px;border-radius:999px;background:rgba(255,255,255,.18);position:relative;justify-self:end;cursor:pointer;flex:none;transition:background .2s}
  .srow .tog::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;opacity:.6;transition:left .2s,opacity .2s}
  .srow.on .tog{background:rgba(255,255,255,.9)} .srow.on .tog::after{left:19px;opacity:1;background:#1d1d1f}
  /* KPI tiles above the blocks */
  .kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;margin-top:22px}
  .kpi{position:relative;height:124px;border-radius:var(--r);background:rgba(255,255,255,.08);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset;padding:16px 18px;display:grid;grid-template-rows:max-content 1fr max-content;overflow:hidden;cursor:pointer;backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2)}
  .kpi.on{background:rgba(255,255,255,.26);border-color:var(--line-on)}
  .kpi .top{display:flex;justify-content:space-between;align-items:center}
  .kpi .top img.ico,.kpi .top ha-icon{width:26px;height:26px;--mdc-icon-size:26px;margin-left:-2px}
  .kpi .top em{font-style:normal;font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--fg-2)}
  .kpi .v{align-self:end;font-size:26px;font-weight:600;letter-spacing:-1.2px;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .kpi .v small{font-size:13px;font-weight:600;letter-spacing:0;color:var(--fg-3);margin-left:4px}
  .kpi .n{font-size:13px;font-weight:600;color:var(--fg-2);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:76px}
  .kpi .spk{position:absolute;right:16px;bottom:14px;width:70px;height:26px;pointer-events:none}
  .kpi .spk svg{width:100%;height:100%}
  .kpi .bar{position:absolute;left:18px;right:18px;bottom:12px;height:4px;border-radius:2px;background:rgba(255,255,255,.14)}
  .kpi .bar i{display:block;height:100%;border-radius:2px;background:#fff;width:var(--v)}
  .kpi:has(.bar) .n{padding-right:0;margin-bottom:10px}
  /* hourly chart (energy) */
  .chart{border-radius:var(--r);background:rgba(255,255,255,.08);border:1px solid var(--line);padding:18px 20px;margin-top:22px;backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2)}
  .chart h3{font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);display:flex;justify-content:space-between}
  .chart h3 b{font-weight:600;letter-spacing:0;text-transform:none;color:var(--fg-3)}
  .hbwrap{position:relative;height:90px;margin-top:16px}
  .hbars{position:absolute;inset:0;display:flex;align-items:flex-end;gap:4px}
  .hbars i{flex:1;border-radius:3px 3px 0 0;background:rgba(255,255,255,.3);min-height:3px}
  .hbars i.now{background:#fff}
  .hbars i.sun{background:rgba(255,220,130,.75);min-height:0}
  .bx{display:flex;justify-content:space-between;font-size:10px;letter-spacing:1px;color:var(--fg-3);margin-top:6px}
  .legend{display:flex;gap:16px;margin-top:10px;font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--fg-3)}
  .legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px}
  .hab{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;flex:none;margin-top:4px}
  .hab ha-icon{--mdc-icon-size:17px}
  .sec{margin-top:26px}
  .sec h3{font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.8;margin:0 0 10px 2px;display:flex;justify-content:space-between}
  .sec h3 b{font-weight:600;letter-spacing:0;text-transform:none;opacity:.7}
  .cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--card-gap)}
  .cgrid .card{width:auto;height:150px}
  .cgrid .card.kpi .s{font-size:30px;font-weight:700;letter-spacing:-1px;opacity:1;margin-top:2px}
  .cgrid .card.cam{height:200px}
  .cgrid .card.cam hcn-cam-snap{z-index:-1}
  .cgrid .card.cam::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(20,20,20,.75),rgba(20,20,20,0) 60%);pointer-events:none}
  .cgrid .card.cam .n,.cgrid .card.cam .s,.cgrid .card.cam .i{position:relative}
  .popup .stream{display:block;width:100%;max-width:100%;border-radius:var(--r);margin-top:14px;background:rgba(0,0,0,.3);min-height:200px}
  @media (max-width:900px){
    .page{position:static;flex:1;min-height:0;overflow:auto;padding:calc(124px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) var(--pad) calc(60px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))}
    .phead{flex-direction:column;gap:10px;margin-bottom:0}
    .phead h1{font-size:34px;letter-spacing:-1.6px}
    .peb{font-size:11px;letter-spacing:1.4px}
    .ptools{margin-top:0}
    .sblks{columns:1;margin-top:18px}
    .kpis{grid-template-columns:1fr 1fr;margin-top:16px}
    .kpi{height:110px;padding:12px 14px}
    .kpi .v{font-size:22px}
    .chart{padding:14px}
    .srow{grid-template-columns:22px 1fr 50px max-content;gap:10px;padding:9px 14px;font-size:13px}
    .sblk h3{padding:10px 14px 6px}
    .hab{height:40px;padding:0 14px;font-size:11px;margin-top:2px}
    .sec{margin-top:20px}
    .cgrid{grid-template-columns:1fr 1fr;gap:6px}
    .cgrid .card{height:120px}
    .cgrid .card .n{font-size:14px}
    .cgrid .card .s{font-size:12px}
    .cgrid .card.kpi .s{font-size:22px}
    .cgrid .card.cam{grid-column:1/-1;height:180px}
  }
`;var hi=[{type:"light",label:"Lights",icon:"mdi:lightbulb-outline",ents:t=>t.lights,bottoms:["steps","colors","today"]},{type:"switch",label:"Switches",icon:"mdi:toggle-switch-outline",ents:t=>t.switches,bottoms:["today"]},{type:"appliance",label:"Plugs & appliances",icon:"mdi:power-plug-outline",ents:t=>t.appliances,bottoms:["timer","cost","bars"]},{type:"binary_sensor",label:"Doors, windows, motion",icon:"mdi:door",ents:t=>[...t.doors,...t.windows,...t.motion,...t.other],bottoms:["today","graph"]},{type:"climate",label:"Thermostats",icon:"mdi:thermostat",ents:t=>t.climate,bottoms:["heating","outside"]},{type:"media_player",label:"Media",icon:"mdi:speaker",ents:t=>t.media,bottoms:[]},{type:"cover",label:"Covers",icon:"mdi:window-shutter",ents:t=>t.covers,bottoms:[]},{type:"fan",label:"Fans",icon:"mdi:fan",ents:t=>t.fans,bottoms:[]},{type:"lock",label:"Locks",icon:"mdi:lock-outline",ents:t=>t.locks,bottoms:[]}],es={steps:"brightness steps",colors:"colours",today:"today (hours)",graph:"graph (on/off line)",timer:"timer",cost:"cost",bars:"use per hour",heating:"heating time today",outside:"outside temperature",none:"nothing"},ui={"":null,toggle:"toggle",popup:"open details",more:"Home Assistant dialog",none:"nothing"},jc=t=>["light","switch","fan","lock","appliance"].includes(t),Qr=["light","switch","binary_sensor","lock","cover","fan"];function Tc(t,e){let i=null,o=-1;for(let r of t.rooms)for(let a of e.ents(r.ents)||[]){let s=a.state||t.hass.states[a.id],l=(s&&!q(s)?2:0)+(I(s)||a.on?1:0)+(e.type==="light"&&s&&Je(s).dim?1:0)+(e.type==="binary_sensor"&&r.ents.doors.includes(a)?1:0);l>o&&(o=l,i={room:r,key:a.id})}return i}function ts(t,e,i){let o=Tc(t,e);if(!o)return null;t._prevDef={type:e.type,draft:i||{}};try{return t.roomCards(o.room,!0).find(r=>r.key===o.key&&dn(t,r.key)===e.type)?.tpl||null}catch{return null}finally{t._prevDef=null}}var Oc=t=>[t.tap&&`${n("tap")}: ${n(ui[t.tap])}`,t.hold&&`${n("hold")}: ${n(ui[t.hold])}`,t.bottom&&`${n("at the bottom")}: ${n(es[t.bottom])}`,(t.hideName||t.hideSub||t.hideState)&&n("less text"),t.showBattery&&n("battery")].filter(Boolean).join(" \xB7 ");function ns(t,e){let i=e.cardDefaults||{};return d`<div class="dgrid">${hi.map(o=>{let r=i[o.type]||{},a=ts(t,o,r),s=Object.keys(r).length;return d`<button class="dtile" @click=${()=>t.openPopup({type:"defaults",ctype:o.type})}>
      <div class="dpv">${a?d`<div class="dsc">${a}</div>`:d`<div class="dnone"><ha-icon icon=${o.icon}></ha-icon><small>${n("no cards of this kind")}</small></div>`}</div>
      <div class="dl"><b>${n(o.label)}${s?d`<i>${s}</i>`:m}</b><small>${Oc(r)||n("default")}</small></div>
    </button>`})}</div>`}function is(t,e){let i=hi.find(h=>h.type===e.ctype);if(!i)return m;let o=i.type,r=(t.draft?.cardDefaults||t.config.cardDefaults||{})[o]||{},a=e.draft||{...r},s=h=>{let f={...a,...h};for(let y of Object.keys(f))f[y]===void 0&&delete f[y];t.openPopup({...e,draft:f})},l=(h,f,y)=>d`<div class="f"><span>${h}${y?d`<small>${y}</small>`:m}</span>${f}</div>`,c=ts(t,i,a),p=h=>{let f={...t.draft?.cardDefaults||{}};h&&Object.keys(h).length?f[o]=h:delete f[o],t.draft&&(t.draft={...t.draft,cardDefaults:Object.keys(f).length?f:void 0}),t.popup=null},u=jc(o);return d`<div class="fwrap">
    <div class="pv">
      <div class="ey">${n("Preview")}<span>${n("live")}</span></div>
      <div class="pvc">${c||d`<div class="sub">${n("No card of this kind to show yet")}</div>`}</div>
      <div class="tip">${n("Tap")}: <b>${n(ui[a.tap||(u?"toggle":"popup")])}</b> · ${n("Hold")}: <b>${n(ui[a.hold||"popup"])}</b></div>
      <div class="tip">${n("Applies to every card of this kind, except what you set differently per card via \u22EF.")}</div>
    </div>
    <div class="form">
      <div class="grp"><div class="sh">${n("Behaviour")}</div>
        ${l(n("Tap"),Pt([{v:"",l:u?n("toggle"):n("open details")},...u?[{v:"popup",l:n("open details")}]:[],{v:"more",l:n("Home Assistant dialog")},{v:"none",l:n("nothing")}],a.tap,"",h=>s({tap:h})))}
        ${l(n("Hold"),Pt([{v:"",l:n("open details")},{v:"more",l:n("Home Assistant dialog")},{v:"none",l:n("nothing")}],a.hold,"",h=>s({hold:h})))}
      </div>
      <div class="grp"><div class="sh">${n("Appearance")}</div>
        ${i.bottoms.length?l(n("Bottom"),Pt([{v:"",l:n("automatic")},{v:"none",l:n("nothing")},...i.bottoms.map(h=>({v:h,l:n(es[h])}))],a.bottom,"",h=>s({bottom:h})),n("what the card shows at the bottom")):m}
        ${(o==="light"||o==="binary_sensor")&&a.bottom==="today"?l(n("Appearance"),Pt([{v:"",l:n("bars per hour")},{v:"text",l:n("text")}],a.todayStyle,"",h=>s({todayStyle:h}))):m}
        ${l(n("Show"),d`<div class="chips">${[["hideName",n("Name")],["hideSub",n("Subtitle")],["hideState",n("State in the corner")]].map(([h,f])=>d`<button class=${a[h]?"":"on"} @click=${()=>s({[h]:a[h]?void 0:!0})}>${f}</button>`)}${Qr.includes(o)?d`<button class=${a.showBattery?"on":""} @click=${()=>s({showBattery:a.showBattery?void 0:!0})}>${n("Battery")}</button>`:m}</div>`,Qr.includes(o)?n("battery: bottom right, when the device has one"):"")}
        ${o==="light"?l(n("Show colour"),d`<input type="checkbox" .checked=${!a.noColor} @change=${h=>s({noColor:h.target.checked?void 0:!0})}>`,n("card follows the light's colour")):m}
        ${o==="media_player"?l(n("Show album art"),d`<input type="checkbox" .checked=${!a.noArt} @change=${h=>s({noArt:h.target.checked?void 0:!0})}>`,n("as background while playing")):m}
        ${o==="climate"?l(n("Mode buttons"),d`<input type="checkbox" .checked=${!a.noMode} @change=${h=>s({noMode:h.target.checked?void 0:!0})}>`,n("off / heat / auto on the card")):m}
      </div>
    </div>
  </div>
  <div class="foot"><div class="modes n3">
    <button class="on" @click=${()=>p(a)}>${n("Done")}</button>
    <button @click=${()=>t.openPopup({...e,draft:{}})}>${n("Reset")}</button>
    <button data-close>${n("Cancel")}</button>
  </div></div>`}function Pc(t){for(let e=t;e&&!(e===document.body||e===document.documentElement);e=e.parentElement||e.getRootNode()?.host){let i=getComputedStyle(e);if(/(auto|scroll)/.test(i.overflowY)&&e.scrollHeight>e.clientHeight)return e}return document.scrollingElement}function Lt(t,e,i,o){if(t.button)return;t.preventDefault(),t.stopPropagation();let r=t.currentTarget,a=r.closest("[data-drag]");if(!a)return;let s=Pc(a);try{r.setPointerCapture(t.pointerId)}catch{}let l=[...a.querySelectorAll(":scope > [data-k]")].map(w=>w.dataset.k),c=t.clientY,p=0,u=()=>{let w=[...a.querySelectorAll(":scope > [data-k]")],D=w.map($=>$.dataset.k),F=w.findIndex($=>{let A=$.getBoundingClientRect();return c<A.top+A.height/2});F<0&&(F=w.length);let x=D.indexOf(e);x>=0&&x<F&&(F-=1);let g=D.filter($=>$!==e),v=[...g.slice(0,F),e,...g.slice(F)];v.join(`
`)!==l.join(`
`)&&(l=v,i(l))},h=()=>{let w=s===document.scrollingElement?{top:0,bottom:innerHeight}:s.getBoundingClientRect(),D=c<w.top+60?-10:c>w.bottom-60?10:0;D&&(s.scrollTop+=D,u()),p=requestAnimationFrame(h)};p=requestAnimationFrame(h);let f=w=>{w.preventDefault(),c=w.clientY,u()},y=()=>{cancelAnimationFrame(p),removeEventListener("pointermove",f),removeEventListener("pointerup",y),removeEventListener("pointercancel",y),o(l)};addEventListener("pointermove",f,{passive:!1}),addEventListener("pointerup",y),addEventListener("pointercancel",y)}var os=["Account / User","Agriculture","Alert / Error","Alpha / Numeric","Animal","Arrange","Arrow","Audio","Automotive","Banking","Battery","Cellphone / Phone","Clothing","Cloud","Color","Currency","Database","Date / Time","Developer / Languages","Device / Tech","Drawing / Art","Edit / Modify","Emoji","Files / Folders","Food / Drink","Form","Gaming / RPG","Geographic Information System","Hardware / Tools","Health / Beauty","Holiday","Home Automation","Lock","Math","Medical / Hospital","Music","Nature","Navigation","Notification","People / Family","Photography","Places","Printer","Religion","Science","Settings","Shape","Shopping","Sport","Text / Content / Format","Tooltip","Transportation + Flying","Transportation + Other","Transportation + Road","Transportation + Water","Vector","Video / Movie","View","Weather"],as=`ab-testing||S
abacus||b
abjad-arabic|writing system|D
abjad-hebrew|writing system|D
abugida-devanagari|writing system|D
abugida-thai|writing system|D
access-point|wireless
access-point-check|success tick
access-point-minus
access-point-network
access-point-network-off
access-point-off
access-point-plus
access-point-remove
account|person user|A\`
account-alert|user warning person|AC
account-alert-outline|user warning person|AC
account-arrow-down|download|A
account-arrow-down-outline|download|A
account-arrow-left|user person|A
account-arrow-left-outline|user person|A
account-arrow-right|user person|A
account-arrow-right-outline|user person|A
account-arrow-up|upload|A
account-arrow-up-outline|upload|A
account-badge|online user|A
account-badge-outline|user online|A
account-box|selfie user person contact|A
account-box-edit-outline||A
account-box-minus-outline||A
account-box-multiple|switch user boxes person|A
account-box-multiple-outline||A
account-box-outline|selfie user portrait contact person|A
account-box-plus-outline||A
account-cancel|user block person|A
account-cancel-outline|user block person|A
account-card||A
account-card-outline||A
account-cash||AJP
account-cash-outline||AJP
account-check|user tick person how to reg success|A
account-check-outline|tick user person how to reg success|A
account-child|user person guardian|A
account-child-circle|user person guardian|A
account-child-outline||A
account-circle|user person|A
account-circle-outline|user person|A
account-clock|user pending person|AR
account-clock-outline|user pending person|AR
account-cog|settings|An
account-cog-outline|settings|An
account-convert|user person|A
account-convert-outline||A
account-cowboy-hat|rancher|AB
account-cowboy-hat-outline|rancher|AB
account-credit-card|payment cardholder|AJ
account-credit-card-outline|payment cardholder|AJ
account-details|user person|An
account-details-outline|person user|An
account-edit|user person|AV
account-edit-outline||AV
account-eye|view|A
account-eye-outline|view|A
account-file||A
account-file-outline||A
account-file-text||A
account-file-text-outline||A
account-filter|funnel leads|A
account-filter-outline|funnel leads|A
account-group|user users person people accounts|A\`
account-group-outline|user users person people accounts|A
account-hard-hat|worker construction|A
account-hard-hat-outline|worker construction|A
account-heart|user person|Ac
account-heart-outline|user person|Ac
account-injury|disability patient person|cA
account-injury-outline|disability patient person|Ac
account-key|user person|A
account-key-outline|user person|A
account-lock|security secure user person|Aa
account-lock-open|unlocked user|Aa
account-lock-open-outline|user unlocked|Aa
account-lock-outline|security secure person user|Aa
account-minus|user person|A
account-minus-outline|user person|A
account-multiple|people user group accounts users person|A
account-multiple-check|user tick accounts users person people success|A
account-multiple-check-outline|user tick accounts users person people success|A
account-multiple-minus|user accounts users people person|A
account-multiple-minus-outline|accounts people user users person|A
account-multiple-outline|user people accounts users|A
account-multiple-plus|user group add accounts users person people invite|A
account-multiple-plus-outline|group add user accounts users person people invite|A
account-multiple-remove|user person|A
account-multiple-remove-outline|user person|A
account-music|artist|A
account-music-outline|artist|A
account-network|user person|A
account-network-off||A
account-network-off-outline||A
account-network-outline|user person|A
account-off|user person|A
account-off-outline|user person|A
account-outline|user perm identity person|A
account-plus|register user person add invite|A\`
account-plus-outline|person add register user invite|A
account-question|user help mark person|A
account-question-outline|mark user help person|A
account-reactivate||A
account-reactivate-outline||A
account-remove|user person|A
account-remove-outline|user person|A
account-school|student graduation|A
account-school-outline|student graduation|A
account-search|user person|A
account-search-outline|user person|A
account-settings|user person|An
account-settings-outline||An
account-star|user person favorite|A
account-star-outline|user person|A
account-supervisor|user person|A
account-supervisor-circle|user person|A
account-supervisor-circle-outline||A
account-supervisor-outline||A
account-switch|user accounts users person people|A
account-switch-outline||A
account-sync|cache|A
account-sync-outline|cache|A
account-tag||A
account-tag-outline||A
account-tie|person user|Ah
account-tie-hat|pilot|At
account-tie-hat-outline|pilot|At
account-tie-outline||A
account-tie-voice||A
account-tie-voice-off||A
account-tie-voice-off-outline||A
account-tie-voice-outline||A
account-tie-woman|business|Ah
account-voice|record over speak talk speaking talking|A
account-voice-off||A
account-wrench|service|A
account-wrench-outline|service|A
adjust
advertisements|ads
advertisements-off|ads
air-conditioner|ac unit|\`I
air-filter|water|\`
air-horn
air-humidifier||\`
air-humidifier-off|dehumidifier|\`
air-purifier||\`
air-purifier-off||\`
airbag||I
airballoon|hot air balloon|ut
airballoon-outline|hot air balloon|t
airplane|aeroplane airplanemode active flight local airport mode plane|tf
airplane-alert||tC
airplane-check|airplace success tick|t
airplane-clock|schedule time date|tR
airplane-cog|settings|tn
airplane-edit||tV
airplane-landing|aeroplane flight land plane|t
airplane-marker|location gps|tf
airplane-minus||t
airplane-off|aeroplane airplanemode inactive flight mode plane|t
airplane-plus||t
airplane-remove||t
airplane-search|find|t
airplane-settings||tn
airplane-takeoff|aeroplane flight plane take off|t
airport||jt
alarm|access alarms clock|R
alarm-bell||g
alarm-check|on tick clock success|R
alarm-light||\`
alarm-light-off||\`
alarm-light-off-outline||\`
alarm-light-outline||\`
alarm-multiple|alarms clock clocks|R
alarm-note
alarm-note-off
alarm-off|clock|R
alarm-panel||\`
alarm-panel-outline||\`
alarm-plus|add clock|R
alarm-snooze|clock|R
album|vinyl record|Hd
alert|warning report problem|C
alert-box|warning|C
alert-box-outline|warning|C
alert-circle|warning error|C
alert-circle-check|success|C
alert-circle-check-outline|success|C
alert-circle-outline|warning error git issue|C
alert-decagram|new releases warning|C
alert-decagram-outline|warning|C
alert-minus||C
alert-minus-outline||C
alert-octagon|warning report stop|C
alert-octagon-outline|warning stop|C
alert-octagram|warning|C
alert-octagram-outline|warning|C
alert-outline|warning|C
alert-plus||C
alert-plus-outline||C
alert-remove||C
alert-remove-outline||C
alert-rhombus||C
alert-rhombus-outline||C
alien
alien-outline
align-horizontal-center|centre
align-horizontal-distribute||r
align-horizontal-left
align-horizontal-right
align-vertical-bottom
align-vertical-center|centre
align-vertical-distribute||r
align-vertical-top
all-inclusive|infinity forever
all-inclusive-box|infinity forever
all-inclusive-box-outline|forever infinity
allergy|hand rash germ|c
alpha||D
alpha-a|alphabet letter|D
alpha-a-box|alphabet letter|D
alpha-a-box-outline|alphabet letter|D
alpha-a-circle|alphabet letter|D
alpha-a-circle-outline|alphabet letter|D
alpha-b|alphabet letter|D
alpha-b-box|alphabet letter|D
alpha-b-box-outline|alphabet letter|D
alpha-b-circle|alphabet letter|D
alpha-b-circle-outline|alphabet letter|D
alpha-c|alphabet letter|D
alpha-c-box|alphabet letter|D
alpha-c-box-outline|alphabet letter|D
alpha-c-circle|alphabet letter|D
alpha-c-circle-outline|alphabet letter|D
alpha-d|alphabet letter drive|ID
alpha-d-box|alphabet letter|D
alpha-d-box-outline|alphabet letter|D
alpha-d-circle|alphabet letter|D
alpha-d-circle-outline|alphabet letter|D
alpha-e|alphabet letter|D
alpha-e-box|alphabet letter|D
alpha-e-box-outline|alphabet letter|D
alpha-e-circle|alphabet letter|D
alpha-e-circle-outline|alphabet letter|D
alpha-f|alphabet letter|D
alpha-f-box|alphabet letter|D
alpha-f-box-outline|alphabet letter|D
alpha-f-circle|alphabet letter|D
alpha-f-circle-outline|alphabet letter|D
alpha-g|alphabet letter|D
alpha-g-box|alphabet letter|D
alpha-g-box-outline|alphabet letter|D
alpha-g-circle|alphabet letter|D
alpha-g-circle-outline|alphabet letter|D
alpha-h|alphabet letter|D
alpha-h-box|alphabet letter|D
alpha-h-box-outline|alphabet letter|D
alpha-h-circle|alphabet letter|D
alpha-h-circle-outline|alphabet letter helipad|D
alpha-i|alphabet letter roman numeral 1|D
alpha-i-box|alphabet letter|D
alpha-i-box-outline|alphabet letter|D
alpha-i-circle|alphabet letter|D
alpha-i-circle-outline|alphabet letter|D
alpha-j|alphabet letter|D
alpha-j-box|alphabet letter|D
alpha-j-box-outline|alphabet letter|D
alpha-j-circle|alphabet letter|D
alpha-j-circle-outline|alphabet letter|D
alpha-k|alphabet letter|D
alpha-k-box|alphabet letter|D
alpha-k-box-outline|alphabet letter|D
alpha-k-circle|alphabet letter|D
alpha-k-circle-outline|alphabet letter|D
alpha-l|alphabet letter|D
alpha-l-box|alphabet letter|D
alpha-l-box-outline|alphabet letter|D
alpha-l-circle|alphabet letter|D
alpha-l-circle-outline|alphabet letter|D
alpha-m|alphabet letter|D
alpha-m-box|alphabet letter|D
alpha-m-box-outline|alphabet letter|D
alpha-m-circle|alphabet letter|D
alpha-m-circle-outline|alphabet letter|D
alpha-n|alphabet letter neutral|ID
alpha-n-box|alphabet letter|D
alpha-n-box-outline|alphabet letter|D
alpha-n-circle|alphabet letter|D
alpha-n-circle-outline|alphabet letter|D
alpha-o|alphabet letter|D
alpha-o-box|alphabet letter|D
alpha-o-box-outline|alphabet letter|D
alpha-o-circle|alphabet letter|D
alpha-o-circle-outline|alphabet letter|D
alpha-p|alphabet letter park|ID
alpha-p-box|alphabet letter|D
alpha-p-box-outline|alphabet letter|D
alpha-p-circle|alphabet letter|D
alpha-p-circle-outline|alphabet letter|D
alpha-q|alphabet letter|D
alpha-q-box|alphabet letter|D
alpha-q-box-outline|alphabet letter|D
alpha-q-circle|alphabet letter|D
alpha-q-circle-outline|alphabet letter|D
alpha-r|alphabet letter reverse|ID
alpha-r-box|alphabet letter|D
alpha-r-box-outline|alphabet letter|D
alpha-r-circle|alphabet letter|D
alpha-r-circle-outline|alphabet letter|D
alpha-s|alphabet letter|D
alpha-s-box|alphabet letter|D
alpha-s-box-outline|alphabet letter|D
alpha-s-circle|alphabet letter|D
alpha-s-circle-outline|alphabet letter|D
alpha-t|alphabet letter|D
alpha-t-box|alphabet letter|D
alpha-t-box-outline|alphabet letter|D
alpha-t-circle|alphabet letter|D
alpha-t-circle-outline|alphabet letter|D
alpha-u|alphabet letter|D
alpha-u-box|alphabet letter|D
alpha-u-box-outline|alphabet letter|D
alpha-u-circle|alphabet letter|D
alpha-u-circle-outline|alphabet letter|D
alpha-v|alphabet letter roman numeral 5|D
alpha-v-box|alphabet letter|D
alpha-v-box-outline|alphabet letter|D
alpha-v-circle|alphabet letter|D
alpha-v-circle-outline|alphabet letter|D
alpha-w|alphabet letter|D
alpha-w-box|alphabet letter|D
alpha-w-box-outline|alphabet letter|D
alpha-w-circle|alphabet letter|D
alpha-w-circle-outline|alphabet letter|D
alpha-x|alphabet letter roman numeral 10|D
alpha-x-box|alphabet letter|D
alpha-x-box-outline|alphabet letter|D
alpha-x-circle|alphabet letter|D
alpha-x-circle-outline|alphabet letter|D
alpha-y|alphabet letter|D
alpha-y-box|alphabet letter|D
alpha-y-box-outline|alphabet letter|D
alpha-y-circle|alphabet letter|D
alpha-y-circle-outline|alphabet letter|D
alpha-z|alphabet letter|D
alpha-z-box|alphabet letter|D
alpha-z-box-outline|alphabet letter|D
alpha-z-circle|alphabet letter|D
alpha-z-circle-outline|alphabet letter|D
alphabet-aurebesh|writing system|D
alphabet-cyrillic|writing system|D
alphabet-greek|writing system|D
alphabet-latin|writing system|D
alphabet-piqad|writing system|D
alphabet-tengwar|writing system|D
alphabetical|letters a b c abc|D
alphabetical-off|letters abc a b c|D
alphabetical-variant|letters abc a b c|D
alphabetical-variant-off|letters abc a b c|D
altimeter
ambulance||vc
ammunition|bullets
ampersand|and
amplifier||\`d
amplifier-off
anchor||w
angle-acute||b
angle-obtuse||b
angle-right||b
animation|auto awesome motion
animation-outline
animation-play
animation-play-outline
antenna
anvil
api||S
api-off||S
apple-keyboard-caps
apple-keyboard-command
apple-keyboard-control
apple-keyboard-option
apple-keyboard-shift
application|iframe
application-array|iframe|S
application-array-outline|iframe|S
application-braces|iframe|S
application-braces-outline|iframe|S
application-brackets|iframe|S
application-brackets-outline|iframe|S
application-cog|iframe|n
application-cog-outline|settings iframe|n
application-edit|iframe|V
application-edit-outline|iframe|V
application-export|iframe outline
application-import|iframe outline
application-outline|web asset iframe
application-parentheses|iframe|S
application-parentheses-outline|iframe|S
application-settings|iframe|n
application-settings-outline|iframe|n
application-variable|iframe|S
application-variable-outline|iframe|S
approximately-equal||b
approximately-equal-box||b
apps||z
apps-box
archive|box
archive-alert|box|C
archive-alert-outline|box|C
archive-arrow-down|box this side
archive-arrow-down-outline|box this side
archive-arrow-up|box this side
archive-arrow-up-outline|box this side
archive-cancel|box
archive-cancel-outline|box
archive-check|box success
archive-check-outline|box success
archive-clock|box time|R
archive-clock-outline|box time|R
archive-cog|box|n
archive-cog-outline|box|n
archive-edit|box|V
archive-edit-outline|box|V
archive-eye|view box
archive-eye-outline|view box
archive-lock|box|a
archive-lock-open|box|a
archive-lock-open-outline|box|a
archive-lock-outline|box|a
archive-marker|location box|f
archive-marker-outline|location box|f
archive-minus|box
archive-minus-outline|box
archive-music|box|d
archive-music-outline|box|d
archive-off|box
archive-off-outline|box
archive-outline|box
archive-plus|add box
archive-plus-outline|add box
archive-refresh|box
archive-refresh-outline|box
archive-remove|box
archive-remove-outline|box
archive-search|box
archive-search-outline|box
archive-settings|box|n
archive-settings-outline|box|n
archive-star|favorite box
archive-star-outline|favorite box
archive-sync|box
archive-sync-outline|box
arm-flex
arm-flex-outline
arrange-bring-forward||F\\
arrange-bring-to-front||F\\
arrange-send-backward||F\\
arrange-send-to-back||F\\
arrow-all||G
arrow-bottom-left|down|G
arrow-bottom-left-bold-box||G
arrow-bottom-left-bold-box-outline||G
arrow-bottom-left-bold-outline|down|G
arrow-bottom-left-thick|down bold|G
arrow-bottom-left-thin||G
arrow-bottom-left-thin-circle-outline||G
arrow-bottom-right|down|G
arrow-bottom-right-bold-box||G
arrow-bottom-right-bold-box-outline||G
arrow-bottom-right-bold-outline|down|G
arrow-bottom-right-thick|down bold|G
arrow-bottom-right-thin||G
arrow-bottom-right-thin-circle-outline||G
arrow-collapse|compress|G
arrow-collapse-all|compress|G
arrow-collapse-down|compress|G
arrow-collapse-horizontal||G
arrow-collapse-left|compress|G
arrow-collapse-right|compress|G
arrow-collapse-up|compress|G
arrow-collapse-vertical|compress|G
arrow-decision|proxy|G
arrow-decision-auto|proxy
arrow-decision-auto-outline|proxy
arrow-decision-outline|proxy|G
arrow-down|downward bottom|G
arrow-down-bold|bottom|G
arrow-down-bold-box|bottom|G
arrow-down-bold-box-outline|bottom|G
arrow-down-bold-circle|bottom|G
arrow-down-bold-circle-outline|bottom|G
arrow-down-bold-hexagon-outline|bottom|G
arrow-down-bold-outline|bottom|G
arrow-down-box|bottom|G
arrow-down-circle|bottom|G
arrow-down-circle-outline|bottom|G
arrow-down-drop-circle|bottom|G
arrow-down-drop-circle-outline|bottom|G
arrow-down-left||G
arrow-down-left-bold||G
arrow-down-right||G
arrow-down-right-bold||G
arrow-down-thick|bottom bold|G
arrow-down-thin||G
arrow-down-thin-circle-outline||G
arrow-expand||G
arrow-expand-all||G\\
arrow-expand-down||G
arrow-expand-horizontal||G
arrow-expand-left||G
arrow-expand-right||G
arrow-expand-up||G
arrow-expand-vertical||G
arrow-horizontal-lock|scroll|aG
arrow-left|back|G
arrow-left-bold||GI
arrow-left-bold-box||G
arrow-left-bold-box-outline||G
arrow-left-bold-circle||G
arrow-left-bold-circle-outline||G
arrow-left-bold-hexagon-outline||G
arrow-left-bold-outline||GI
arrow-left-bottom
arrow-left-bottom-bold
arrow-left-box||G
arrow-left-circle|back|G
arrow-left-circle-outline||G
arrow-left-drop-circle||G
arrow-left-drop-circle-outline||G
arrow-left-right||G
arrow-left-right-bold||G
arrow-left-right-bold-outline||G
arrow-left-thick|bold|G
arrow-left-thin||G
arrow-left-thin-circle-outline||G
arrow-left-top|turn
arrow-left-top-bold|turn
arrow-oscillating||\`
arrow-oscillating-off||\`
arrow-projectile||[q
arrow-projectile-multiple||[q
arrow-right|forward|G
arrow-right-bold||GI
arrow-right-bold-box||G
arrow-right-bold-box-outline||G
arrow-right-bold-circle||G
arrow-right-bold-circle-outline||G
arrow-right-bold-hexagon-outline||G
arrow-right-bold-outline||GI
arrow-right-bottom
arrow-right-bottom-bold
arrow-right-box||G
arrow-right-circle|forward|G
arrow-right-circle-outline||G
arrow-right-drop-circle||G
arrow-right-drop-circle-outline||G
arrow-right-thick|bold|G
arrow-right-thin||G
arrow-right-thin-circle-outline||G
arrow-right-top|turn
arrow-right-top-bold|turn
arrow-split-horizontal|resize vertical|G
arrow-split-vertical|resize horizontal|G
arrow-top-left|up|G
arrow-top-left-bold-box||G
arrow-top-left-bold-box-outline||G
arrow-top-left-bold-outline|up|G
arrow-top-left-bottom-right||G
arrow-top-left-bottom-right-bold||G
arrow-top-left-thick|up bold|G
arrow-top-left-thin||G
arrow-top-left-thin-circle-outline||G
arrow-top-right|up|G
arrow-top-right-bold-box||G
arrow-top-right-bold-box-outline||G
arrow-top-right-bold-outline|up|G
arrow-top-right-bottom-left||G
arrow-top-right-bottom-left-bold||G
arrow-top-right-thick|up bold|G
arrow-top-right-thin||G
arrow-top-right-thin-circle-outline||G
arrow-u-down-left|turn
arrow-u-down-left-bold|turn
arrow-u-down-right|turn
arrow-u-down-right-bold|turn
arrow-u-left-bottom|undo
arrow-u-left-bottom-bold|undo
arrow-u-left-top|undo
arrow-u-left-top-bold|undo
arrow-u-right-bottom|redo
arrow-u-right-bottom-bold|redo
arrow-u-right-top|redo
arrow-u-right-top-bold|redo
arrow-u-up-left
arrow-u-up-left-bold
arrow-u-up-right
arrow-u-up-right-bold
arrow-up|upward top|G
arrow-up-bold|top|G
arrow-up-bold-box|top|G
arrow-up-bold-box-outline|top|G
arrow-up-bold-circle|top|G
arrow-up-bold-circle-outline|top|G
arrow-up-bold-hexagon-outline|top|G
arrow-up-bold-outline|top|G
arrow-up-box||G
arrow-up-circle|top|G
arrow-up-circle-outline|top|G
arrow-up-down||G
arrow-up-down-bold||G
arrow-up-down-bold-outline||G
arrow-up-drop-circle|top|G
arrow-up-drop-circle-outline|top|G
arrow-up-left
arrow-up-left-bold
arrow-up-right
arrow-up-right-bold
arrow-up-thick|top bold|G
arrow-up-thin||G
arrow-up-thin-circle-outline||G
arrow-vertical-lock|scroll|aG
artboard|canvas frame|U
aspect-ratio
assistant
asterisk|required
asterisk-circle-outline|required
at|alternate email
atm
atom||m
atom-variant|orbit|m
attachment|paperclip horizontal
attachment-check|tick paperclip
attachment-lock|paperclip|a
attachment-minus|paperclip subtract
attachment-off|paperclip
attachment-plus|paperclip add
attachment-remove|paperclip
atv|quad trike two wheeler all terrain vehicle|uq
audio-input-rca||H
audio-input-stereo-minijack||H
audio-input-xlr||H
audio-video|av receiver|\`H
audio-video-off|av receiver|\`H
augmented-reality
aurora|borealis australis northern lights southern polar|m{
auto-download
auto-fix|magic wand high|i
auto-mode
auto-upload
autorenew|clockwise arrows circular circle sync|G
autorenew-off|clockwise arrows circular circle sync|G
av-timer||R
awning|marquise sun shade|\`
awning-outline|marquise sun shade|\`
axe||]
axe-battle||[
axis
axis-arrow|accelerometer gyro|G
axis-arrow-info||G
axis-arrow-lock||aG
axis-lock||a
axis-x-arrow||G
axis-x-arrow-lock||aG
axis-x-rotate-clockwise
axis-x-rotate-counterclockwise
axis-x-y-arrow-lock||aG
axis-y-arrow||G
axis-y-arrow-lock||aG
axis-y-rotate-clockwise
axis-y-rotate-counterclockwise
axis-z-arrow||G
axis-z-arrow-lock||aG
axis-z-rotate-clockwise|vertical
axis-z-rotate-counterclockwise|vertical
baby||h
baby-bottle||h
baby-bottle-outline||h
baby-buggy|stroller pram carriage|h
baby-buggy-off||h
baby-carriage|child friendly stroller pram buggy|h
baby-carriage-off|child friendly stroller pram buggy|h
baby-face|emoji emoticon|h
baby-face-outline|emoji emoticon|h
backburger|hamburger menu back
backspace|erase clear
backspace-outline|erase clear
backspace-reverse|clear erase
backspace-reverse-outline|clear erase
backup-restore|settings
bacteria||mc
bacteria-outline||mc
badge-account|user person|A
badge-account-alert|user person warning|AC
badge-account-alert-outline|user person warning|AC
badge-account-horizontal||A
badge-account-horizontal-outline||A
badge-account-outline|user person|A
badminton|shuttlecock|q
bag-carry-on|luggage|t
bag-carry-on-check|tick|t
bag-carry-on-off|luggage|t
bag-checked|luggage|t
bag-personal|backpack|t
bag-personal-off|backpack|t
bag-personal-off-outline|backpack|t
bag-personal-outline|backpack|t
bag-personal-plus|add backpack
bag-personal-plus-outline|backpack add
bag-personal-tag|property
bag-personal-tag-outline|property
bag-suitcase||t
bag-suitcase-off||t
bag-suitcase-off-outline||t
bag-suitcase-outline||t
baguette|bread bakery french loaf|Y
balcony|terrace patio veranda|\`
balloon|party|_
ballot|vote
ballot-outline|vote
ballot-recount|vote
ballot-recount-outline|vote
bandage|band aid plaster
bank|account balance museum|Jj
bank-check||J
bank-circle||J
bank-circle-outline||J
bank-minus||J
bank-off||J
bank-off-outline||J
bank-outline|museum|J
bank-plus|add|J
bank-remove||J
bank-transfer||J
bank-transfer-in||J
bank-transfer-out||J
barcode
barcode-off
barcode-scan|scanner
barley|grain wheat gluten|BY
barley-off|gluten free grain wheat|B
barn|farm|B
barrel|oil energy fossil fuel
barrel-outline|oil fossil fuel energy
baseball||q
baseball-bat||q
baseball-diamond||q
baseball-diamond-outline||q
baseball-outline||q
bash||S
basket|shopping skip|p
basket-check||p
basket-check-outline||p
basket-fill|skip|p
basket-minus|shopping skip|p
basket-minus-outline|shopping skip|p
basket-off|shopping skip|p
basket-off-outline|shopping skip|p
basket-outline|shopping skip|p
basket-plus|shopping skip|p
basket-plus-outline|shopping skip|p
basket-remove|shopping skip|p
basket-remove-outline|shopping skip|p
basket-unfill||p
basketball|youtube sports|q
basketball-hoop||q
basketball-hoop-outline||q
bat||_E
bathtub||\`
bathtub-outline||\`
battery|full std 100|K\`I
battery-10||K\`I
battery-10-bluetooth||K
battery-20||K\`I
battery-20-bluetooth||K
battery-30||K\`I
battery-30-bluetooth||K
battery-40||K\`I
battery-40-bluetooth||K
battery-50||K\`I
battery-50-bluetooth||K
battery-60||K\`I
battery-60-bluetooth||K
battery-70||K\`I
battery-70-bluetooth||K
battery-80||K\`I
battery-80-bluetooth||K
battery-90||K\`I
battery-90-bluetooth||K
battery-alert|warning|K\`C
battery-alert-bluetooth|warning|CK
battery-alert-variant||KC
battery-alert-variant-outline||KC
battery-arrow-down||K
battery-arrow-down-outline||K
battery-arrow-up||K
battery-arrow-up-outline||K
battery-bluetooth|100 full|K
battery-bluetooth-variant||K
battery-charging|full|K\`I
battery-charging-10||IK
battery-charging-100||K\`I
battery-charging-20||K\`I
battery-charging-30||K\`I
battery-charging-40||K\`I
battery-charging-50||IK
battery-charging-60||K\`I
battery-charging-70||IK
battery-charging-80||K\`I
battery-charging-90||K\`I
battery-charging-high||K
battery-charging-low||K
battery-charging-medium||K
battery-charging-outline||IK
battery-charging-wireless|full 100|K\`
battery-charging-wireless-10||K\`
battery-charging-wireless-20||K\`
battery-charging-wireless-30||K\`
battery-charging-wireless-40||K\`
battery-charging-wireless-50||K\`
battery-charging-wireless-60||K\`
battery-charging-wireless-70||K\`
battery-charging-wireless-80||K\`
battery-charging-wireless-90||K\`
battery-charging-wireless-alert|warning|K\`C
battery-charging-wireless-outline|empty 0|K\`
battery-check||K
battery-check-outline||K
battery-clock|full 100|K\`R
battery-clock-outline|batter 0 empty|K\`R
battery-heart||K
battery-heart-outline||K
battery-heart-variant||K
battery-high||K
battery-lock||Ka
battery-lock-open||Ka
battery-low||K
battery-medium||K
battery-minus||K
battery-minus-outline||K
battery-minus-variant||K\`
battery-negative||K\`
battery-off||K
battery-off-outline||K
battery-outline|0 empty|K\`I
battery-plus||K
battery-plus-outline||K
battery-plus-variant|saver add|K\`
battery-positive||K\`
battery-remove||K
battery-remove-outline||K
battery-sync|saver recycle eco|K
battery-sync-outline|saver eco recycle|K
battery-unknown||K\`
battery-unknown-bluetooth||K
beach|parasol|j
beaker||m
beaker-alert||Cm
beaker-alert-outline||Cm
beaker-check||m
beaker-check-outline||m
beaker-minus||m
beaker-minus-outline||m
beaker-outline||m
beaker-plus||m
beaker-plus-outline||m
beaker-question||m
beaker-question-outline||m
beaker-remove||m
beaker-remove-outline||m
bed|hotel guest room|\`_
bed-clock|schedule time sleep|R
bed-double|bedroom|\`_
bed-double-outline|bedroom|\`_
bed-empty||\`_
bed-king|bedroom|\`_
bed-king-outline|bedroom|\`_
bed-outline|hotel guest room|\`_
bed-queen|bedroom|\`_
bed-queen-outline|bedroom|\`_
bed-single|bedroom|\`_
bed-single-outline|bedroom|\`_
bee|fly insect|eBE
bee-flower|fly nature|eB
beehive-off-outline||eB
beehive-outline|honey|eB
beekeeper|apiarists apiculturists honey farmer|eB
beer|pint pub bar drink cup full|Y
beer-outline|drink cup full pint pub bar|Y
bell|notifications|g\`d
bell-alert|warning|Cg
bell-alert-outline||Cg
bell-badge|notification|g
bell-badge-outline|notification|g
bell-cancel||g
bell-cancel-outline||g
bell-check||g
bell-check-outline||g
bell-circle||g
bell-circle-outline||g
bell-cog|settings notification|gn
bell-cog-outline|settings notification|gn
bell-minus||g
bell-minus-outline||g
bell-off|notifications|g
bell-off-outline||g
bell-outline|notifications none|gd\`
bell-plus|add alert|g
bell-plus-outline|add alert|g
bell-remove||g
bell-remove-outline||g
bell-ring|notifications active|g
bell-ring-outline||g
bell-sleep|notifications paused|g
bell-sleep-outline||g
bench
bench-back
beta||D
betamax
biathlon|human|qh
bicycle|bike cycling|uq
bicycle-basket|bike|uq
bicycle-cargo|bike|uq
bicycle-electric|bike|u
bicycle-penny-farthing|high wheel antique|uq
bike|bicycle cycling directions|uq
bike-fast|velocity|uq
bike-pedal|flat|uq
bike-pedal-clipless||uq
bike-pedal-mountain||uq
billboard
billiards|pool eight ball|q
billiards-rack|pool table snooker triangle|q
binoculars
bio
biohazard||m
bird||E
blender|food processor|Y\`
blender-outline|food processor|\`Y
blinds|roller shade closed window|\`
blinds-horizontal|open mini window|\`
blinds-horizontal-closed|mini window|\`
blinds-open|roller shade window|\`
blinds-vertical|window|\`
blinds-vertical-closed|window|\`
block-helper
blood-bag||c
bluetooth
bluetooth-audio|searching|H
bluetooth-connect|connected
bluetooth-off|disabled
bluetooth-settings||n
bluetooth-transfer
blur|on
blur-linear
blur-off
blur-radial|circular
bolt||]
bomb||[
bomb-off||[
bone||E_
bone-off||E_
book|git repository
book-account||A
book-account-outline||A
book-alert||C
book-alert-outline||C
book-alphabet|dictionary
book-arrow-down
book-arrow-down-outline
book-arrow-left
book-arrow-left-outline
book-arrow-right
book-arrow-right-outline
book-arrow-up
book-arrow-up-outline
book-cancel
book-cancel-outline
book-check
book-check-outline
book-clock|schedule time|R
book-clock-outline|schedule time|R
book-cog|settings|n
book-cog-outline|settings|n
book-cross|bible|l
book-edit||V
book-edit-outline||V
book-education
book-education-outline
book-heart|favorite love
book-heart-outline|favorite love
book-information-variant|encyclopedia
book-lock|secure|a
book-lock-open|unsecure|a
book-lock-open-outline||a
book-lock-outline|secure|a
book-marker|location|f
book-marker-outline|location|f
book-minus
book-minus-multiple|books
book-minus-multiple-outline
book-minus-outline
book-multiple|books
book-multiple-outline
book-music|audio|Hd
book-music-outline||d
book-off
book-off-outline
book-open|chrome reader mode
book-open-blank-variant|import contacts
book-open-blank-variant-outline
book-open-outline
book-open-page-variant|auto stories
book-open-page-variant-outline
book-open-variant
book-open-variant-outline
book-outline
book-play
book-play-outline
book-plus|add
book-plus-multiple|books add
book-plus-multiple-outline
book-plus-outline
book-refresh
book-refresh-outline
book-remove
book-remove-multiple|books
book-remove-multiple-outline
book-remove-outline
book-search
book-search-outline
book-settings||n
book-settings-outline||n
book-sync
book-sync-outline
book-variant|class
bookmark|turned in
bookmark-box
bookmark-box-multiple|collections library
bookmark-box-multiple-outline|collections library
bookmark-box-outline
bookmark-check|tick success
bookmark-check-outline|success
bookmark-minus
bookmark-minus-outline
bookmark-multiple
bookmark-multiple-outline
bookmark-music||d
bookmark-music-outline||d
bookmark-off
bookmark-off-outline
bookmark-outline|border turned in not
bookmark-plus|add
bookmark-plus-outline|add
bookmark-remove
bookmark-remove-outline
bookshelf
boom-gate|arm barrier automatic|v\`
boom-gate-alert|arm barrier automatic|Cv
boom-gate-alert-outline|arm barrier automatic|Cv
boom-gate-arrow-down|arm barrier automatic|v
boom-gate-arrow-down-outline|arm barrier automatic|v
boom-gate-arrow-up|arm barrier automatic|v
boom-gate-arrow-up-outline|arm barrier automatic|v
boom-gate-outline|arm barrier automatic|v\`
boom-gate-up|arm barrier automatic|v\`
boom-gate-up-outline|arm barrier automatic|v\`
boombox||\`
boomerang||[
border-all||r
border-all-variant||r
border-bottom||r
border-bottom-variant||r
border-color|colour|Or
border-horizontal||r
border-inside||r
border-left||r
border-left-variant||r
border-none|clear|r
border-none-variant||r
border-outside|outer|r
border-radius|round corners|r
border-right||r
border-right-variant||r
border-style||r
border-top||r
border-top-variant||r
border-vertical||r
bottle-soda|coke pop|Y
bottle-soda-classic|coke pop|Y
bottle-soda-classic-outline
bottle-soda-outline|coke pop|Y
bottle-tonic|flask|m
bottle-tonic-outline|flask|m
bottle-tonic-plus|health potion|[
bottle-tonic-plus-outline|health potion|[
bottle-tonic-skull|poison moonshine|[_
bottle-tonic-skull-outline|poison moonshine|[_
bottle-wine||Y
bottle-wine-outline||Y
bow-arrow||[q
bow-tie||M
bowl||Y
bowl-mix|mixing|Y
bowl-mix-outline|mixing|Y
bowl-outline||Y
bowling||q
box-cutter|stanley knife|]
box-cutter-off
box-shadow
boxing-glove||q
braille|touch reading hand
brain||c
bread-slice||Y
bread-slice-outline||Y
bridge||j
briefcase|work
briefcase-account|person user|A
briefcase-account-outline|person user|A
briefcase-arrow-left-right|transfer exchange swap
briefcase-arrow-left-right-outline|exchange transfer swap
briefcase-arrow-up-down|exchange transfer swap
briefcase-arrow-up-down-outline|exchange transfer swap
briefcase-check|tick
briefcase-check-outline
briefcase-clock||R
briefcase-clock-outline||R
briefcase-download
briefcase-download-outline
briefcase-edit||V
briefcase-edit-outline||V
briefcase-eye|view
briefcase-eye-outline|view
briefcase-minus
briefcase-minus-outline
briefcase-off
briefcase-off-outline
briefcase-outline|work
briefcase-plus|add
briefcase-plus-outline|add
briefcase-remove
briefcase-remove-outline
briefcase-search
briefcase-search-outline
briefcase-upload
briefcase-upload-outline
briefcase-variant
briefcase-variant-off
briefcase-variant-off-outline
briefcase-variant-outline
brightness-1
brightness-2
brightness-3
brightness-4|theme light dark
brightness-5|low
brightness-6|medium theme light dark
brightness-7|high|\`
brightness-auto
brightness-percent|discount sale|p
broadcast|signal|{
broadcast-off|signal|{
broom
brush|paintbrush|U
brush-off
brush-outline|paintbrush|U
brush-variant|paintbrush|U
bucket
bucket-outline
buffet|sideboard|\`
bug|report|eE
bug-check|tick|E
bug-check-outline|tick|E
bug-outline||eE
bug-pause
bug-pause-outline
bug-play|start
bug-play-outline
bug-stop
bug-stop-outline
bugle|car horn|Id
bulkhead-light||\`
bulldozer||]
bullet
bulletin-board|notice
bullhorn|announcement megaphone loudspeaker
bullhorn-outline|announcement megaphone loudspeaker
bullhorn-variant|announcement megaphone loudspeaker
bullhorn-variant-outline|announcement megaphone loudspeaker
bullseye|target|q
bullseye-arrow|target|q
bunk-bed||\`
bunk-bed-outline||\`
bus|directions|fv
bus-alert|warning|Cv
bus-articulated-end||v
bus-articulated-front||v
bus-clock|departure board|Rv
bus-double-decker||v
bus-electric||v
bus-marker|location stop|f
bus-multiple|fleet|v
bus-school|education|v
bus-side||v
bus-sign
bus-stop||vf
bus-stop-covered||vf
bus-stop-uncovered||vf
bus-wrench
butterfly||eE
butterfly-outline||eE
button-cursor||Z
button-pointer||Z
cabin-a-frame||\`
cable-data
cached|counterclockwise arrows circular circle sync|G
cactus||e
cake|birthday|_Y
cake-layered|birthday|_Y
cake-variant|birthday|_Y
cake-variant-outline|birthday|_Y
calculator||b
calculator-variant||b
calculator-variant-outline||b
calendar|event insert invitation|R
calendar-account|user|RA
calendar-account-outline|user|RA
calendar-alert|event warning|RC
calendar-alert-outline||RC
calendar-arrow-left|reschedule|R
calendar-arrow-right|reschedule|R
calendar-badge||R
calendar-badge-outline||R
calendar-blank|today|R
calendar-blank-multiple||R
calendar-blank-outline|event|R
calendar-check|event available task tick|R
calendar-check-outline|event available tick task|R
calendar-clock|event time|R
calendar-clock-outline||R
calendar-collapse-horizontal||R
calendar-collapse-horizontal-outline||R
calendar-cursor||R
calendar-cursor-outline||R
calendar-edit|event|RV
calendar-edit-outline||RV
calendar-end||R
calendar-end-outline||R
calendar-expand-horizontal||R
calendar-expand-horizontal-outline||R
calendar-export||R
calendar-export-outline||R
calendar-filter||R
calendar-filter-outline|event week end|R
calendar-heart|event|R
calendar-heart-outline||R
calendar-import||R
calendar-import-outline||R
calendar-lock||Ra
calendar-lock-open||aR
calendar-lock-open-outline||aR
calendar-lock-outline||Ra
calendar-minus|event|R
calendar-minus-outline||R
calendar-month||R
calendar-month-outline||R
calendar-multiple|event calendars events|R
calendar-multiple-check|event tick calendars events|R
calendar-multiselect||R
calendar-multiselect-outline||R
calendar-outline|event|R
calendar-plus|event add|R
calendar-plus-outline||R
calendar-question|rsvp event help|R
calendar-question-outline|help|R
calendar-range|date week event|R
calendar-range-outline|event|R
calendar-refresh|repeat|R
calendar-refresh-outline|repeat|R
calendar-remove|event busy|R
calendar-remove-outline|event busy|R
calendar-search|event|R
calendar-search-outline||R
calendar-star|event favorite|R
calendar-star-four-points|auto event|R
calendar-star-outline||R
calendar-start||R
calendar-start-outline||R
calendar-sync|repeat|R
calendar-sync-outline|repeat|R
calendar-text|event note|R
calendar-text-outline|event note|R
calendar-today|day|R
calendar-today-outline|day|R
calendar-week|event|R
calendar-week-begin|event|R
calendar-week-begin-outline|event|R
calendar-week-outline|event|R
calendar-weekend||R
calendar-weekend-outline||R
call-made||LG
call-merge|type|LG
call-missed||LG
call-received||LG
call-split||LG
camcorder||y
camcorder-off||y
camera|photography alt local see photo|i\`
camera-account|user|Ai
camera-burst|mode|i
camera-control||i
camera-document|overhead projector|i
camera-document-off|overhead projector|i
camera-enhance||i
camera-enhance-outline||i
camera-flip|sync refresh|i
camera-flip-outline|sync refresh|i
camera-front||i
camera-front-variant||i
camera-gopro||iT
camera-image||i
camera-iris||i
camera-lock||ia
camera-lock-open||i
camera-lock-open-outline||i
camera-lock-outline||ia
camera-marker|location|if
camera-marker-outline|location|if
camera-metering-center|centre|i
camera-metering-matrix||i
camera-metering-partial||i
camera-metering-spot||i
camera-off||i
camera-off-outline||i
camera-outline||i
camera-party-mode||i
camera-plus||i
camera-plus-outline||i
camera-rear||i
camera-rear-variant||i
camera-retake||i
camera-retake-outline||i
camera-switch||i
camera-switch-outline||i
camera-timer||Ri
camera-wireless||i
camera-wireless-outline||i
campfire
cancel|prohibited ban do not disturb alt denied block forbid no clear
candelabra|candle candelabrum|\`_
candelabra-fire|candelabrum flame candle|\`_
candle|flame fire|_\`
candy|treat chocolate|Y
candy-off|chocolate treat|Y
candy-off-outline|chocolate treat navi|Y[
candy-outline|chocolate treat navi hey listen fairy|Y[
candycane||_Y
cannabis|weed pot marijuana|ec
cannabis-off
caps-lock||r
car|directions drive eta time to leave|vfI
car-2-plus|hov lane high occupancy vehicle carpool|vI
car-3-plus|hov lane high occupancy vehicle carpool|vI
car-arrow-left||Iv
car-arrow-right||Iv
car-back||Iv
car-battery||KI
car-brake-abs|anti lock system braking|I
car-brake-alert|parking handbrake hand emergency warning|IC
car-brake-fluid-level||I
car-brake-hold||I
car-brake-low-pressure||I
car-brake-parking||I
car-brake-retarder||I
car-brake-temperature||I
car-brake-worn-linings||I
car-child-seat||Ih
car-clock||RI
car-clutch||I
car-cog|settings|Inv
car-connected||vI
car-convertible||vI
car-coolant-level||I
car-cruise-control||I
car-defrost-front||I
car-defrost-rear||I
car-door||I
car-door-lock||Ia
car-door-lock-open||Ia
car-electric||vI
car-electric-outline||vI
car-emergency|police|vI
car-esp|electronic stability program|I
car-estate|suv sports utility vehicle|vI
car-hatchback||vI
car-info||I
car-key|rental rent a|vI
car-lifted-pickup||IB
car-light-alert||CI
car-light-dimmed|head low beam|I
car-light-fog|head|I
car-light-high|head beam|I
car-limousine||vI
car-multiple||vI
car-off||I
car-outline||I
car-parking-lights||I
car-pickup|truck|vIB
car-search|find|I
car-search-outline|find|I
car-seat||I
car-seat-cooler||I
car-seat-heater||I
car-select|location|I
car-settings||In
car-shift-pattern|transmission manual|I
car-side|saloon|vI
car-speed-limiter||I
car-sports||vqI
car-tire-alert|tyre warning|IC
car-traction-control||I
car-turbocharger||I
car-wash|local|vjI
car-windshield|front glass|I
car-windshield-outline|front glass|I
car-wireless|autonomous self driving smart|I
car-wrench|repair mechanic|I]
carabiner|karabiner rock climbing|q
caravan|holiday camping|v\`I
card|button|Z
card-account-details|identification user id person drivers license business|A
card-account-details-outline|identification user id person drivers license business|A
card-account-details-star|favorite|A
card-account-details-star-outline|favorite|A
card-account-mail|contact|A
card-account-mail-outline|contact|A
card-account-phone|contact|A
card-account-phone-outline|contact|A
card-bulleted
card-bulleted-off
card-bulleted-off-outline
card-bulleted-outline
card-bulleted-settings||n
card-bulleted-settings-outline||n
card-minus
card-minus-outline
card-multiple
card-multiple-outline
card-off
card-off-outline
card-outline|button|Z
card-plus
card-plus-outline
card-remove
card-remove-outline
card-search|pageview
card-search-outline|pageview
card-text
card-text-outline
cards||[
cards-club|suit clubs poker|[
cards-club-outline
cards-diamond|suit diamonds hov lane high occupancy vehicle carpool poker|[v
cards-diamond-outline|hov lane high occupancy vehicle carpool poker|v
cards-heart|suit hearts poker|[
cards-heart-outline
cards-outline||[
cards-playing||[
cards-playing-club||[
cards-playing-club-multiple||[
cards-playing-club-multiple-outline||[
cards-playing-club-outline||[
cards-playing-diamond||[
cards-playing-diamond-multiple||[
cards-playing-diamond-multiple-outline||[
cards-playing-diamond-outline||[
cards-playing-heart||[
cards-playing-heart-multiple||[
cards-playing-heart-multiple-outline||[
cards-playing-heart-outline||[
cards-playing-outline||[
cards-playing-spade||[
cards-playing-spade-multiple||[
cards-playing-spade-multiple-outline||[
cards-playing-spade-outline||[
cards-spade|suit spades poker|[
cards-spade-outline||[
cards-variant||[
carrot||BY
cart|trolley local grocery store shopping|p
cart-arrow-down|shopping trolley|p
cart-arrow-right|trolley shopping|p
cart-arrow-up|shopping trolley|p
cart-check||p
cart-heart|favorite shopping|p
cart-minus|shopping trolley|p
cart-off|trolley remove shopping|p
cart-outline|trolley shopping|p
cart-percent|discount sale trolley|p
cart-plus|trolley add shopping|p
cart-remove|trolley shopping|p
cart-variant||p
case-sensitive-alt
cash|money|PJp
cash-100|money|PJ
cash-check||PJ
cash-clock|schedule payment auto pay|JPR
cash-edit||J
cash-fast|instant deposit transfer|PJ
cash-lock||aPJ
cash-lock-open||aPJ
cash-marker|cod on delivery location|JPf
cash-minus||PJ
cash-multiple|money|PJ
cash-off||PJ
cash-plus||PJ
cash-refund|return chargeback|JP
cash-register|till|pJ
cash-remove||PJ
cash-sync|auto pay recurring payment scheduled cycle|JP
cassette|tape|d
cast||\`
cast-audio|speaker|H
cast-audio-variant|apple airplay
cast-connected||\`
cast-education|school online tutorial
cast-off||\`
cast-variant|apple airplay|\`
castle||j
cat|emoji emoticon|E_
cctv|closed circuit television security camera|\`
cctv-off|closed circuit television security camera|\`
ceiling-fan||\`
ceiling-fan-light|on|\`
ceiling-light|lamp|\`
ceiling-light-multiple|lamp|\`
ceiling-light-multiple-outline|lamp|\`
ceiling-light-outline||\`
cellphone|mobile phone smartphone stay current portrait primary|LT
cellphone-arrow-down|system update mobile phone smartphone|LT
cellphone-arrow-down-variant|download|L
cellphone-basic|mobile phone|LT
cellphone-charging||L
cellphone-check||L
cellphone-cog|phonelink setup mobile phone settings variant smartphone|nLT
cellphone-dock|mobile phone smartphone|LT
cellphone-information|mobile phone smartphone|L
cellphone-key|mobile phone smartphone|LT
cellphone-link|mobile phone smartphone devices|LT
cellphone-link-off|mobile phone smartphone phonelink|LT
cellphone-lock|phonelink mobile phone smartphone|LaT
cellphone-marker|location map find my phone gps|Lf
cellphone-message|mobile phone smartphone|LT
cellphone-message-off||L
cellphone-nfc||ILT
cellphone-nfc-off||L
cellphone-off|mobile phone smartphone|LT
cellphone-play||L
cellphone-remove|phonelink erase mobile phone smartphone|LT
cellphone-screenshot||LT
cellphone-settings|mobile phone smartphone cell|LnT
cellphone-sound|phonelink ring mobile phone smartphone|LT
cellphone-text|mobile phone smartphone|LT
cellphone-wireless|mobile phone smartphone|LT
certificate|diploma seal
certificate-outline|diploma seal
chair-rolling|office study|\`
chair-school|desk education learn
chandelier|ceiling light girandole candelabra lamp suspended|\`
charity|super chat for good
charity-search
chart-arc|report widget|b
chart-areaspline|report widget graph|b
chart-areaspline-variant|report widget graph|b
chart-bar|report widget graph|b
chart-bar-stacked|report widget graph|b
chart-bell-curve|report widget graph|b
chart-bell-curve-cumulative|report widget graph|b
chart-box|poll report widget graph|b
chart-box-multiple|poll graph widget report|b
chart-box-multiple-outline|graph widget report poll|b
chart-box-outline|poll report widget graph|b
chart-box-plus-outline|report widget graph|b
chart-bubble|report widget|b
chart-donut|doughnut data usage report widget|b
chart-donut-variant|doughnut report widget|b
chart-gantt|report timeline widget roadmap|b
chart-histogram|report widget graph|b
chart-line|report widget graph|b
chart-line-stacked|report widget graph|b
chart-line-variant|show report widget graph|b
chart-multiline|report widget graph|b
chart-multiple|report widget graph|b
chart-pie|report widget graph|b
chart-pie-outline|report widget graph|b
chart-ppf|production possibility frontier report widget graph|b
chart-sankey|snakey report widget graph|b
chart-sankey-variant|snakey report widget graph|b
chart-scatter-plot|report widget graph|b
chart-scatter-plot-hexbin|scatterplot report widget graph|b
chart-timeline|report widget graph roadmap|b
chart-timeline-variant|report widget graph line|b
chart-timeline-variant-shimmer|report widget graph line|b
chart-tree|report widget|b
chart-waterfall||b
chat|message bubble speak
chat-alert|warning|C
chat-alert-outline||C
chat-minus
chat-minus-outline
chat-outline|message bubble speak
chat-plus
chat-plus-outline
chat-processing|typing
chat-processing-outline|typing
chat-question|help
chat-question-outline|help
chat-remove
chat-remove-outline
chat-sleep
chat-sleep-outline
check|tick done success|Z
check-all|tick done multiple checks ticks
check-bold|thick success
check-circle|tick success|Z
check-circle-outline|tick success|Z
check-decagram|verified approve approval tick
check-decagram-outline|approve approval verified
check-network|tick
check-network-outline|tick
check-outline|done tick sucess
check-underline
check-underline-circle
check-underline-circle-outline
checkbook|chequebook cheque book|J
checkbook-arrow-left|chequebook|J
checkbook-arrow-right|chequebook|J
checkbox-blank||Z
checkbox-blank-badge|notification app|gZ
checkbox-blank-badge-outline|notification app|gZ
checkbox-blank-circle||Z
checkbox-blank-circle-outline||Z
checkbox-blank-off||Z
checkbox-blank-off-outline||Z
checkbox-blank-outline|check box maximize|Z
checkbox-intermediate|indeterminate|Z
checkbox-intermediate-variant|indeterminate|Z
checkbox-marked|check box|Z
checkbox-marked-circle||Z
checkbox-marked-circle-auto-outline|task todo|Z
checkbox-marked-circle-minus-outline|todo task|Z
checkbox-marked-circle-outline||Z
checkbox-marked-circle-plus-outline|task add todo|Z
checkbox-marked-outline||Z
checkbox-multiple-blank|checkboxes|Z
checkbox-multiple-blank-circle|checkboxes|Z
checkbox-multiple-blank-circle-outline|checkboxes|Z
checkbox-multiple-blank-outline|checkboxes|Z
checkbox-multiple-marked|checkboxes|Z
checkbox-multiple-marked-circle|checkboxes|Z
checkbox-multiple-marked-circle-outline|checkboxes|Z
checkbox-multiple-marked-outline|checkboxes|Z
checkbox-multiple-outline|check boxes tick box|Z
checkbox-outline||Z
checkerboard|raster|[\\
checkerboard-minus|raster|\\
checkerboard-plus|raster|\\
checkerboard-remove|raster|\\
cheese|swiss|Y
cheese-off||Y
chef-hat|toque cook|M
chemical-weapon
chess-bishop||[
chess-king|crown royalty|[
chess-knight|horse|[
chess-pawn||[
chess-queen|crown royalty|[
chess-rook|castle tower|[
chevron-double-down||G
chevron-double-left||G
chevron-double-right||G
chevron-double-up||G
chevron-down|expand more keyboard arrow|G
chevron-down-box||ZG
chevron-down-box-outline||ZG
chevron-down-circle||G
chevron-down-circle-outline||G
chevron-left|keyboard arrow navigate before|G
chevron-left-box||G
chevron-left-box-outline||G
chevron-left-circle||G
chevron-left-circle-outline||G
chevron-right|keyboard arrow navigate next|G
chevron-right-box||G
chevron-right-box-outline||G
chevron-right-circle||G
chevron-right-circle-outline||G
chevron-triple-down
chevron-triple-left
chevron-triple-right
chevron-triple-up|rank
chevron-up|expand less keyboard arrow caret|Gb
chevron-up-box||G
chevron-up-box-outline||G
chevron-up-circle||G
chevron-up-circle-outline||G
chili-alert||C
chili-alert-outline||C
chili-hot|chilli pepper spicy|Y
chili-hot-outline
chili-medium|chilli pepper spicy|Y
chili-medium-outline
chili-mild|chilli pepper spicy|YB
chili-mild-outline
chili-off|chilli pepper spicy|Y
chili-off-outline
chip|integrated circuit
church||lj
church-outline||jl
cigar
cigar-off
circle|lens|o
circle-box
circle-box-outline
circle-double||o
circle-edit-outline||V
circle-expand
circle-half|brightness|o
circle-half-full||o
circle-medium
circle-multiple|coins|PJ
circle-multiple-outline|toll coins|PJ
circle-off-outline|null
circle-opacity|transparent|oU
circle-outline|null|o
circle-slice-1
circle-slice-2
circle-slice-3
circle-slice-4
circle-slice-5
circle-slice-6
circle-slice-7
circle-slice-8
circle-small|bullet multiplication dot|b
circular-saw||]
city|location|j
city-switch|swap|j
city-variant||j
city-variant-outline||j
clipboard
clipboard-account|user assignment ind person|A
clipboard-account-outline|user person assignment ind|A
clipboard-alert|warning assignment late|C
clipboard-alert-outline|warning|C
clipboard-arrow-down|assignment returned bottom
clipboard-arrow-down-outline|assignment returned bottom
clipboard-arrow-left|assignment return
clipboard-arrow-left-outline
clipboard-arrow-right
clipboard-arrow-right-outline
clipboard-arrow-up|top
clipboard-arrow-up-outline|top
clipboard-check|assignment turned in tick
clipboard-check-multiple
clipboard-check-multiple-outline
clipboard-check-outline|tick
clipboard-clock||R
clipboard-clock-outline||R
clipboard-edit||V
clipboard-edit-outline||V
clipboard-file||X
clipboard-file-outline||X
clipboard-flow
clipboard-flow-outline
clipboard-list
clipboard-list-outline
clipboard-minus
clipboard-minus-outline
clipboard-multiple
clipboard-multiple-outline
clipboard-off
clipboard-off-outline
clipboard-outline
clipboard-play
clipboard-play-multiple
clipboard-play-multiple-outline
clipboard-play-outline
clipboard-plus|add
clipboard-plus-outline
clipboard-pulse|vitals|c
clipboard-pulse-outline|vitals|c
clipboard-remove
clipboard-remove-outline
clipboard-search
clipboard-search-outline
clipboard-text|assignment
clipboard-text-clock|date time history|R
clipboard-text-clock-outline|date time history|R
clipboard-text-multiple
clipboard-text-multiple-outline
clipboard-text-off
clipboard-text-off-outline
clipboard-text-outline
clipboard-text-play
clipboard-text-play-outline
clipboard-text-search
clipboard-text-search-outline
clippy
clock|watch later|R
clock-alert|warning|RC
clock-alert-outline|warning|RC
clock-check||R
clock-check-outline||R
clock-digital||R\`
clock-edit||RV
clock-edit-outline||RV
clock-end||R
clock-fast|velocity|R
clock-in||R
clock-minus||R
clock-minus-outline||R
clock-out||R
clock-outline|access time query builder schedule|R
clock-plus||R
clock-plus-outline||R
clock-remove||R
clock-remove-outline||R
clock-star-four-points|auto|R
clock-star-four-points-outline|auto|R
clock-start||R
clock-time-eight||R
clock-time-eight-outline||R
clock-time-eleven||R
clock-time-eleven-outline||R
clock-time-five||R
clock-time-five-outline||R
clock-time-four||R
clock-time-four-outline||R
clock-time-nine||R
clock-time-nine-outline||R
clock-time-one||R
clock-time-one-outline||R
clock-time-seven||R
clock-time-seven-outline||R
clock-time-six||R
clock-time-six-outline||R
clock-time-ten||R
clock-time-ten-outline||R
clock-time-three||R
clock-time-three-outline||R
clock-time-twelve||R
clock-time-twelve-outline||R
clock-time-two||R
clock-time-two-outline||R
close|clear multiply remove cancel times|bZ
close-box|multiply clear cancel remove|bZ
close-box-multiple|boxes library remove multiply cancel|Z
close-box-multiple-outline|boxes library remove multiply cancel|Z
close-box-outline|multiply clear remove cancel|bZ
close-circle|remove cancel multiply clear|Z
close-circle-multiple|remove coins clear multiply|Z
close-circle-multiple-outline|remove coins cancel multiply clear|Z
close-circle-outline|highlight off multiply remove clear cancel|Z
close-network|remove cancel multiply clear
close-network-outline|remove cancel multiply clear
close-octagon|dangerous multiply remove cancel clear stop
close-octagon-outline|remove multiply clear cancel stop
close-outline|remove cancel multiply clear
close-thick|bold remove multiply clear cancel
closed-caption|cc
closed-caption-outline|cc
cloud|wb cloudy|N{
cloud-alert|warning|CN{
cloud-alert-outline||C{N
cloud-arrow-down||N{
cloud-arrow-down-outline||N{
cloud-arrow-left||{N
cloud-arrow-left-outline||{N
cloud-arrow-right||{N
cloud-arrow-right-outline||{N
cloud-arrow-up||N{
cloud-arrow-up-outline||{N
cloud-braces|json|NS
cloud-cancel||N{
cloud-cancel-outline||N{
cloud-check||N{
cloud-check-outline||N{
cloud-check-variant|done tick|N{
cloud-check-variant-outline||N{
cloud-circle||N{
cloud-circle-outline||N{
cloud-clock||{N
cloud-clock-outline||N{
cloud-cog||N{
cloud-cog-outline||N{
cloud-download||N{
cloud-download-outline||N{
cloud-key|security access|N
cloud-key-outline|security access|N
cloud-lock||Na
cloud-lock-open||N
cloud-lock-open-outline||N
cloud-lock-outline||Na
cloud-minus||N
cloud-minus-outline||N
cloud-off||N{
cloud-off-outline|offline local|N{
cloud-outline|queue|N{
cloud-percent|humidity rain chance discount|{Ne
cloud-percent-outline|discount humidity rain chance|{Ne
cloud-plus||N
cloud-plus-outline||N
cloud-print||Nk\`
cloud-print-outline||Nk\`
cloud-question||N{
cloud-question-outline||N{
cloud-refresh||N{
cloud-refresh-outline||N{
cloud-refresh-variant||N{
cloud-refresh-variant-outline||N{
cloud-remove||N
cloud-remove-outline||N{
cloud-search||N{
cloud-search-outline||N{
cloud-sync||N{
cloud-sync-outline||N{
cloud-tags|xml|N
cloud-upload|backup|N{
cloud-upload-outline|backup|N{
clouds||{N
clover|luck|e
clover-outline|luck|e
coach-lamp|light carriage|\`
coach-lamp-variant|light carriage|\`
coat-rack|foyer hallway entry room|\`M
code-array||S
code-block-braces|tag json|S
code-block-brackets|square|S
code-block-parentheses||S
code-block-tags|html xml|S
code-braces|set|Sb
code-braces-box||S
code-brackets|square|Sb
code-equal||S
code-greater-than||Sb
code-greater-than-or-equal||Sb
code-json||S
code-less-than||Sb
code-less-than-or-equal||Sb
code-not-equal||S
code-not-equal-variant||S
code-parentheses||S
code-parentheses-box||S
code-string||S
code-tags||S
code-tags-check|tick|S
coffee|tea cup free breakfast local cafe drink|Y
coffee-maker|espresso machine|\`Y
coffee-maker-check|done complete|\`Y
coffee-maker-check-outline|complete done|\`Y
coffee-maker-outline||\`
coffee-off|drink tea cup free breakfast local cafe|Y
coffee-off-outline|drink cup tea free breakfast local cafe|Y
coffee-outline|tea cup drink free breakfast local cafe|Y
coffee-to-go|tea drink cup free breakfast local cafe|Y
coffee-to-go-outline|tea cup drink free breakfast local cafe|Y
coffin|death dead|_
cog|settings gear|n
cog-box|gear settings applications|n
cog-clockwise||n
cog-counterclockwise||n
cog-off|settings|n
cog-off-outline|settings|n
cog-outline|gear settings|n
cog-pause|settings gear|n
cog-pause-outline|settings gear|n
cog-play|settings gear|n
cog-play-outline|settings gear|n
cog-refresh|settings|n
cog-refresh-outline|settings|n
cog-stop|settings gear|n
cog-stop-outline|settings gear|n
cog-sync|settings|n
cog-sync-outline|settings|n
cog-transfer|settings|n
cog-transfer-outline|settings|n
cogs|settings manufacturing|n
collage|auto awesome mosaic
collapse-all|animation minus
collapse-all-outline|animation minus
color-helper|colour|rO
comma
comma-box
comma-box-outline
comma-circle
comma-circle-outline
comment
comment-account|user person|A
comment-account-outline|user person|A
comment-alert|warning|C
comment-alert-outline|warning|C
comment-arrow-left|previous
comment-arrow-left-outline|previous
comment-arrow-right|next
comment-arrow-right-outline|next
comment-bookmark
comment-bookmark-outline
comment-check|tick
comment-check-outline|tick
comment-edit||V
comment-edit-outline||V
comment-eye
comment-eye-outline
comment-flash|quick
comment-flash-outline|quick
comment-minus
comment-minus-outline
comment-multiple|comments
comment-multiple-outline|comments
comment-off
comment-off-outline
comment-outline
comment-plus|add
comment-plus-outline|add
comment-processing
comment-processing-outline
comment-question|help
comment-question-outline|help
comment-quote|feedback
comment-quote-outline|feedback
comment-remove
comment-remove-outline
comment-search
comment-search-outline
comment-text
comment-text-multiple|comments
comment-text-multiple-outline|comments
comment-text-outline
compare|theme light dark
compare-horizontal||G
compare-remove
compare-vertical||G
compass|explore|f\\
compass-off||\\f
compass-off-outline||\\f
compass-outline||f\\
compass-rose||f
compost|regeneration regenerative agriculture|Be
cone||o
cone-off||o
connection|plug|\`
console|terminal
console-line|terminal
console-network|terminal
console-network-outline|terminal
consolidate
contactless-payment||P
contactless-payment-circle||P
contactless-payment-circle-outline||P
contacts
contacts-outline
contain
contain-end
contain-start
content-copy||r
content-cut|scissors clip|^r
content-duplicate
content-paste||r
content-save|floppy disc disk
content-save-alert|floppy disc|C
content-save-alert-outline|floppy disc|C
content-save-all|floppy disc multiple
content-save-all-outline|floppy disc multiple
content-save-check
content-save-check-outline
content-save-cog|floppy disc|n
content-save-cog-outline|floppy disc|n
content-save-edit|floppy disc|V
content-save-edit-outline|floppy disc|V
content-save-minus
content-save-minus-outline
content-save-move|floppy disc
content-save-move-outline|floppy disc
content-save-off
content-save-off-outline
content-save-outline
content-save-plus|add
content-save-plus-outline|add
content-save-settings|floppy disc|n
content-save-settings-outline|floppy disc|n
contrast
contrast-box
contrast-circle
controller|gamepad|[
controller-classic|gamepad|[
controller-classic-outline|gamepad|[
controller-off|gamepad|[
cookie|biscuit|Y
cookie-alert|biscuit|YC
cookie-alert-outline|biscuit|YC
cookie-check|biscuit|Y
cookie-check-outline|biscuit|Y
cookie-clock|biscuit|YR
cookie-clock-outline|biscuit|YR
cookie-cog|biscuit|Yn
cookie-cog-outline|biscuit|Yn
cookie-edit|biscuit|YV
cookie-edit-outline|biscuit|YV
cookie-lock|biscuit|Ya
cookie-lock-outline|biscuit|Ya
cookie-minus|biscuit|Y
cookie-minus-outline|biscuit|Y
cookie-off|biscuit|Y
cookie-off-outline|biscuit|Y
cookie-outline|biscuit|Y
cookie-plus|biscuit|Y
cookie-plus-outline|biscuit|Y
cookie-refresh|biscuit|Y
cookie-refresh-outline|biscuit|Y
cookie-remove|biscuit|Y
cookie-remove-outline|biscuit|Y
cookie-settings|biscuit crumbs|Yn
cookie-settings-outline|biscuit crumbs|Yn
coolant-temperature||I
copyleft
copyright
corn||BY
corn-off||YB
cosine-wave|frequency amplitude|H
counter|score numbers odometer|I
countertop|kitchen counter sink|\`
countertop-outline|kitchen counter sink|\`
cow|emoji emoticon|EB
cow-off|dairy free|YBE
cpu-32-bit|chip
cpu-64-bit|chip
cradle|crib bassinet baby nursery room|h\`
cradle-outline|bassinet crib baby nursery room|h\`
crane
creation|auto awesome sparkles stars shimmer
creation-outline|auto awesome sparkles stars shimmer
credit-card||JP
credit-card-check||J
credit-card-check-outline||J
credit-card-chip|icc|J
credit-card-chip-outline|icc|J
credit-card-clock||JR
credit-card-clock-outline||JR
credit-card-edit||VJ
credit-card-edit-outline||VJ
credit-card-fast|swipe|J
credit-card-fast-outline|swipe|J
credit-card-lock||Ja
credit-card-lock-outline||Ja
credit-card-marker|location payment on delivery|Jf
credit-card-marker-outline|cod payment on delivery location|Jf
credit-card-minus||J
credit-card-minus-outline||J
credit-card-multiple||J
credit-card-multiple-outline|cards|J
credit-card-off||J
credit-card-off-outline||J
credit-card-outline|payment|pJP
credit-card-plus||J
credit-card-plus-outline|add|J
credit-card-refresh||J
credit-card-refresh-outline||J
credit-card-refund||J
credit-card-refund-outline||J
credit-card-remove||J
credit-card-remove-outline||J
credit-card-scan||J
credit-card-scan-outline||J
credit-card-search||J
credit-card-search-outline||J
credit-card-settings||Jn
credit-card-settings-outline|payment|Jn
credit-card-sync||J
credit-card-sync-outline||J
credit-card-wireless||PJ
credit-card-wireless-off||J
credit-card-wireless-off-outline||J
credit-card-wireless-outline|contactless|PJ
cricket|bat|q
crop
crop-free
crop-landscape|5 4
crop-portrait
crop-rotate
crop-square
cross|christianity religion christian|l_
cross-bolnisi||l
cross-celtic||l_
cross-outline|religion christian christianity|l
crosshairs|gps not fixed location searching|\\
crosshairs-gps|fixed my location|f\\
crosshairs-off||\\
crosshairs-question|unknown gps|f\\
crowd|family source crowdsource|Ah
crown
crown-circle|checkers|[
crown-circle-outline|checkers|[
crown-outline
crystal-ball||[
cube||o
cube-off
cube-off-outline|sugar free|Y
cube-outline|sugar|oY
cube-scan|view in ar augmented reality
cube-send
cube-unfolded
cup|glass drink|Y
cup-off|glass drink|Y
cup-off-outline|glass drink|Y
cup-outline|glass drink empty|Y
cup-water|local drink glass liquid|Y
cupboard||\`
cupboard-outline||\`
cupcake||Y
curling||q
currency-bdt|taka bangladeshi|JP
currency-brl|brazilian real|JP
currency-btc|bitcoin|PJ
currency-cny|yuan renminbi|PJ
currency-eth|ethereum xi|PJ
currency-eur|euro symbol|PJ
currency-eur-off||PJ
currency-fra||PJ
currency-gbp|pound sterling|PJ
currency-ils||JP
currency-inr|rupee|PJ
currency-jpy|yen|PJ
currency-krw|won|PJ
currency-kzt|kazakhstani tenge|JP
currency-mnt|mongolian tugrug|PJ
currency-ngn|naira|PJ
currency-php|philippine peso|JP
currency-rial|riyal irr omr yer sar|PJ
currency-rub|ruble|PJ
currency-rupee|npr pkr lkr inr|JP
currency-sign|scarab|PJ
currency-thb|thai baht|J
currency-try|lira|PJ
currency-twd|new taiwan dollar|PJ
currency-uah|hryvnia ukraine|J
currency-usd|attach money dollar|PJ
currency-usd-off|money dollar|PJ
current-ac|alternating
current-dc|direct|K
cursor-default
cursor-default-click
cursor-default-click-outline
cursor-default-gesture
cursor-default-gesture-outline
cursor-default-outline
cursor-move
cursor-pointer|hand
cursor-text
curtains|drapes window|\`
curtains-closed|drapes window|\`
cylinder||o
cylinder-off||o
dance-ballroom|human|h
dance-pole|kho human|qh
data-matrix
data-matrix-edit||V
data-matrix-minus
data-matrix-plus
data-matrix-remove
data-matrix-scan
database|storage|\\Q
database-alert||QC
database-alert-outline||QC
database-arrow-down||Q
database-arrow-down-outline||Q
database-arrow-left||Q
database-arrow-left-outline||Q
database-arrow-right||Q
database-arrow-right-outline||Q
database-arrow-up||Q
database-arrow-up-outline||Q
database-check|tick|\\Q
database-check-outline||Q
database-clock||QR
database-clock-outline||QR
database-cog||Qn
database-cog-outline||Qn
database-edit||V\\Q
database-edit-outline||QV
database-export||\\Q
database-export-outline||Q
database-eye|view|Q
database-eye-off|view|Q
database-eye-off-outline|view|Q
database-eye-outline|view|Q
database-import||\\Q
database-import-outline||Q
database-lock||a\\Q
database-lock-outline||Qa
database-marker|location|\\Qf
database-marker-outline|location|Qf
database-minus||\\Q
database-minus-outline||Q
database-off||Q
database-off-outline||Q
database-outline||Q
database-plus|add|\\Q
database-plus-outline||Q
database-refresh||Q
database-refresh-outline||Q
database-remove||\\Q
database-remove-outline||Q
database-search|sql query|\\Q
database-search-outline||Q
database-settings||n\\Q
database-settings-outline||Qn
database-sync||\\Q
database-sync-outline||Q
death-star
death-star-variant
deathly-hallows|harry potter
debug-step-into
debug-step-out
debug-step-over|skip jump
decagram|starburst|o
decagram-outline|starburst|o
decimal||b
decimal-comma||b
decimal-comma-decrease||b
decimal-comma-increase||b
decimal-decrease||b
decimal-increase||b
delete|trash bin rubbish garbage can
delete-alert||C
delete-alert-outline||C
delete-circle|trash bin garbage can rubbish
delete-circle-outline|bin garbage can rubbish trash
delete-clock||R
delete-clock-outline||R
delete-empty|trash bin rubbish can garbage
delete-empty-outline
delete-forever
delete-forever-outline
delete-off
delete-off-outline
delete-outline|garbage bin rubbish can trash
delete-restore|trash bin from
delete-sweep
delete-sweep-outline
delete-variant|trash bin cup ice drink
delta|change history|bD
desk
desk-lamp||\`
desk-lamp-off||\`
desk-lamp-on||\`
deskphone||LT
desktop-classic|computer|T\`
desktop-tower||T\`
desktop-tower-monitor||T
details
developer-board
devices|monitor watch smartwatch smartphone cellphone television|T\`L
dharmachakra|dharma wheel religion buddhist buddhism|l
diabetes|hand blood|c
dialpad|keypad
diameter|circle sphere|b
diameter-outline|circle sphere|b
diameter-variant|circle sphere|b
diamond
diamond-outline
diamond-stone|jewel
diaper-outline|nappy|Mc
dice-1|die one|[
dice-1-outline||[
dice-2|die two|[
dice-2-outline||[
dice-3|die three|[
dice-3-outline||[
dice-4|die four|[
dice-4-outline||[
dice-5|die five|[
dice-5-outline||[
dice-6|die six|[
dice-6-outline||[
dice-d10||[
dice-d10-outline|die|[
dice-d12||[
dice-d12-outline||[
dice-d20||[
dice-d20-outline|die|[
dice-d4||[
dice-d4-outline|die|[
dice-d6||[
dice-d6-outline|die|[
dice-d8||[
dice-d8-outline|die|[
dice-multiple|die|[
dice-multiple-outline||[
dip-switch
directions
directions-fork
disc|cd rom dvd|d
disc-alert|full warning|C
disc-player||\`T
dishwasher||\`
dishwasher-alert||\`C
dishwasher-off||\`
distribute-horizontal-center
distribute-horizontal-left
distribute-horizontal-right
distribute-vertical-bottom
distribute-vertical-center
distribute-vertical-top
diversify
diving|swim dive human|qh
diving-flippers||q
diving-helmet
diving-scuba||q
diving-scuba-flag
diving-scuba-mask||q
diving-scuba-tank
diving-scuba-tank-multiple
diving-snorkel||q
division|obelus|b
division-box||b
dna|helix|m
dns
dns-outline
dock-bottom
dock-left
dock-right
dock-top
dock-window
doctor||c
dog|emoji emoticon|E
dog-service|guide k9 canine|E
dog-side|k9 canine|E
dog-side-off||E
dolly|hand truck trolley
dolphin|porpoise|E
domain|building company business|j
domain-off
domain-plus
domain-remove
domain-switch
dome-light
domino-mask|robber zorro
donkey||E
door||\`
door-closed||\`
door-closed-cancel|forbidden do not enter unavailable|\`
door-closed-lock||\`a
door-open||\`
door-sliding|patio french|\`
door-sliding-lock|patio french|\`a
door-sliding-open|patio french|\`
doorbell||\`
doorbell-video||\`
dots-circle|perimeter
dots-grid
dots-hexagon
dots-horizontal|more ellipsis horiz menu
dots-horizontal-circle|ellipsis more menu
dots-horizontal-circle-outline|ellipsis more menu
dots-square|perimeter
dots-triangle
dots-vertical|ellipsis more vert menu
dots-vertical-circle|ellipsis menu
dots-vertical-circle-outline|ellipsis menu
download|file get app
download-box
download-box-outline
download-circle
download-circle-outline
download-lock||a
download-lock-outline||a
download-multiple|downloads
download-multiple-outline
download-network
download-network-outline
download-off
download-off-outline
download-outline
drag
drag-horizontal
drag-horizontal-variant
drag-variant
drag-vertical
drag-vertical-variant
drama-masks|comedy tragedy theatre
draw|sign signature|UZ
draw-pen|sign signature|ZU
drawing||Uo
drawing-box||Uo
dresser||\`
dresser-outline||\`
drone||t
duck||E
dumbbell|weights fitness center gym barbell|q
dump-truck|tipper lorry|v]
ear-hearing||c
ear-hearing-loop|audio induction telecoil|c
ear-hearing-off|impaired|c
earbuds|headphones|Hd
earbuds-off|headphones|Hd
earbuds-off-outline|headphones|Hd
earbuds-outline|headphones|Hd
earth|globe public planet world|\\f
earth-arrow-down|globe world planet
earth-arrow-left|globe world planet
earth-arrow-right|globe world planet|f
earth-arrow-up|globe planet world
earth-box|globe world planet|f
earth-box-minus|globe world planet|f
earth-box-off|globe world planet|f
earth-box-plus|globe world planet|f
earth-box-remove|globe world planet|f
earth-minus|globe world planet|f
earth-off|globe world planet|\\f
earth-plus|globe world planet|f
earth-remove|globe world planet|f
egg||YB
egg-easter||_
egg-fried||Y
egg-off||YB
egg-off-outline||YB
egg-outline||YB
eiffel-tower|paris france|j
eight-track|8|d
eject
eject-circle
eject-circle-outline
eject-outline
electric-switch
electric-switch-closed
elephant||E
elevation-decline
elevation-rise
elevator||u
elevator-down||u
elevator-passenger||u
elevator-passenger-off||u
elevator-passenger-off-outline||u
elevator-passenger-outline||u
elevator-up||u
ellipse||o
ellipse-outline||o
email|local post office mail markunread envelope
email-alert|warning envelope|C
email-alert-outline||C
email-arrow-left|receive
email-arrow-left-outline|receive
email-arrow-right|send
email-arrow-right-outline
email-box|envelope
email-check|tick
email-check-outline|tick
email-edit||V
email-edit-outline||V
email-fast|envelope quick sent send
email-fast-outline|send sent envelope quick
email-heart-outline|love letter envelope greeting card
email-lock|envelope secure|a
email-lock-outline|secure|a
email-mark-as-unread
email-minus
email-minus-outline
email-multiple
email-multiple-outline
email-newsletter
email-off
email-off-outline
email-open|drafts envelope
email-open-heart-outline|love letter greeting card envelope
email-open-multiple
email-open-multiple-outline
email-open-outline|envelope
email-outline|mail envelope
email-plus|add envelope
email-plus-outline|add envelope
email-remove
email-remove-outline
email-seal|certified mail verified
email-seal-outline|verified certified mail
email-search
email-search-outline
email-sync|refresh resend
email-sync-outline|refresh resend
email-variant|envelope
emoticon|smiley face emoji|W
emoticon-angry|smiley face emoji|W
emoticon-angry-outline|smiley face emoji|W
emoticon-confused|face emoji|W
emoticon-confused-outline|face emoji|W
emoticon-cool|smiley face sunglasses emoji|W
emoticon-cool-outline|smiley face sunglasses emoji|W
emoticon-cry|smiley face emoji|W
emoticon-cry-outline|smiley face emoji|W
emoticon-dead|smiley face emoji|W
emoticon-dead-outline|smiley face emoji|W
emoticon-devil|smiley face emoji|W
emoticon-devil-outline|smiley face emoji|W
emoticon-excited|smiley face emoji|W
emoticon-excited-outline|smiley face emoji|W
emoticon-frown|face emoji|W
emoticon-frown-outline|face emoji|W
emoticon-happy|smiley face emoji|W
emoticon-happy-outline|smiley face emoji|W
emoticon-kiss|smiley face emoji|W
emoticon-kiss-outline|smiley face emoji|W
emoticon-lol|face emoji|W
emoticon-lol-outline|face emoji|W
emoticon-minus
emoticon-minus-outline
emoticon-neutral|smiley face emoji|W
emoticon-neutral-outline|smiley face emoji|W
emoticon-outline|insert mood sentiment very satisfied tag faces smiley face emoji|W
emoticon-plus
emoticon-plus-outline
emoticon-poop|smiley face emoji|W
emoticon-poop-outline|face emoji|W
emoticon-remove
emoticon-remove-outline
emoticon-sad|smiley face emoji|W
emoticon-sad-outline|smiley face emoji|W
emoticon-sick|face fever emoji|Wc
emoticon-sick-outline|face fever emoji|Wc
emoticon-tongue|smiley face emoji|W
emoticon-tongue-outline|smiley face emoji|W
emoticon-wink|smiley face emoji|W
emoticon-wink-outline|smiley face emoji|W
engine|motor|I
engine-off|motor|I
engine-off-outline|motor|I
engine-outline|motor|I
epsilon||D
equal||b
equal-box||b
equalizer||H
equalizer-outline||H
eraser
eraser-variant
escalator||u
escalator-box
escalator-down||u
escalator-up||u
et
ethernet
ethernet-cable
ethernet-cable-off
ethernet-off
ev-plug-ccs1|ccs combo 1 charger|I
ev-plug-ccs2|ccs combo 2 charger|I
ev-plug-chademo|charger|I
ev-plug-tesla|charger|I
ev-plug-type1|j1772 charger|I
ev-plug-type2|mennekes charger|I
ev-station|charging charger wall wallbox electric vehicle evse|jI
excavator||]u
exclamation|factorial|b
exclamation-thick|bold
exit-run|emergency|\`
exit-to-app
expand-all|animation plus
expand-all-outline|animation plus
expansion-card|gpu graphics processing unit nic network interface|[
expansion-card-variant|graphics processing unit gpu network interface nice
exponent|power|b
exponent-box|power|b
export|output
export-variant|ios share
eye|show visibility remove red
eye-arrow-left|view
eye-arrow-left-outline|view
eye-arrow-right|view
eye-arrow-right-outline|view
eye-check|tick
eye-check-outline|tick
eye-circle
eye-circle-outline
eye-closed|shut visibility hidden
eye-lock
eye-lock-open
eye-lock-open-outline
eye-lock-outline
eye-minus
eye-minus-outline
eye-off|hide visibility
eye-off-outline|hide visibility
eye-outline|show visibility
eye-plus|add
eye-plus-outline|add
eye-refresh|view
eye-refresh-outline|view
eye-remove
eye-remove-outline
eye-settings||n
eye-settings-outline||n
eyedropper|pipette|OUm
eyedropper-minus||m
eyedropper-off||m
eyedropper-plus||m
eyedropper-remove||m
eyedropper-variant|colorize colourise pipette|Om
face-agent|customer service support emoji emoticon
face-man|male emoji emoticon|h
face-man-outline|male emoji emoticon|h
face-man-profile|male emoji emoticon|h
face-man-shimmer|retouching natural male emoji emoticon|iA^h
face-man-shimmer-outline|retouching natural male emoji emoticon|hi^A
face-mask||cM
face-mask-outline||cM
face-recognition|facial scan|i
face-woman|female emoji emoticon|h
face-woman-outline|female emoji emoticon|h
face-woman-profile|female emoji emoticon|h
face-woman-shimmer|retouching natural female emoji emoticon|hi^A
face-woman-shimmer-outline|retouching natural female emoji emoticon|hi^A
factory|industrial|j
family-tree||h
fan||\`I
fan-alert||\`C
fan-auto
fan-chevron-down|speed|\`
fan-chevron-up|speed|\`
fan-clock|schedule timer|\`R
fan-minus||\`
fan-off||\`I
fan-plus||\`
fan-remove||\`
fan-speed-1|low|\`
fan-speed-2|medium|\`
fan-speed-3|high|\`
fast-forward
fast-forward-10
fast-forward-15
fast-forward-30
fast-forward-45
fast-forward-5
fast-forward-60
fast-forward-outline
faucet|kitchen tap bathroom sink|\`
faucet-variant|bathroom tap kitchen sink|\`
fax||kL
feather|quill|e
feature-search|box
feature-search-outline|box
fence|railway train track|\`B
fence-electric|railway train track|\`B
fencing|sword fight|q
ferris-wheel
ferry|cargo ship boat directions|wf
file|insert drive draft paper|X
file-account|user resume|AX
file-account-outline||XA
file-alert|warning|XC
file-alert-outline|warning|XC
file-arrow-left-right|exchange transfer swap|X
file-arrow-left-right-outline|exchange swap transfer|X
file-arrow-up-down|exchange swap transfer upload download|X
file-arrow-up-down-outline|exchange swap transfer upload download|X
file-cabinet|filing|X
file-cad||X
file-cad-box||X
file-cancel|ban forbid|X
file-cancel-outline|ban forbid|X
file-certificate||X
file-certificate-outline||X
file-chart|report graph|X
file-chart-check||X
file-chart-check-outline||X
file-chart-outline|graph report|X
file-check|tick|X
file-check-outline||X
file-clock||XR
file-clock-outline||XR
file-cloud||NX
file-cloud-outline||XN
file-code||XS
file-code-outline||XS
file-cog|settings|nX
file-cog-outline|settings|nX
file-compare||X
file-delimited|csv|X
file-delimited-outline|csv|X
file-document|text|X
file-document-alert|error text|XC
file-document-alert-outline|error text|XC
file-document-arrow-right|move text|X
file-document-arrow-right-outline|move text|X
file-document-check|tick text|X
file-document-check-outline|tick text|X
file-document-edit|contract text|VX
file-document-edit-outline|contract text|VX
file-document-minus|text|X
file-document-minus-outline|text|X
file-document-multiple|text|X
file-document-multiple-outline|text|X
file-document-outline|text|X
file-document-plus|add text|X
file-document-plus-outline|add text|X
file-document-refresh||X
file-document-refresh-outline||X
file-document-remove|delete text|X
file-document-remove-outline|delete text|X
file-download||X
file-download-outline||X
file-edit||VX
file-edit-outline||VX
file-excel||X
file-excel-box||X
file-excel-box-outline||X
file-excel-outline||X
file-export||X
file-export-outline||X
file-eye||X
file-eye-outline||X
file-find|print preview in page|X
file-find-outline||X
file-gif-box||X
file-hidden||X
file-image||X
file-image-marker|location|Xf
file-image-marker-outline|location|Xf
file-image-minus||X
file-image-minus-outline||X
file-image-outline||X
file-image-plus|add|X
file-image-plus-outline|add|X
file-image-remove||X
file-image-remove-outline||X
file-import||X
file-import-outline||X
file-jpg-box|jpeg image|X
file-key||X
file-key-outline||X
file-link||X
file-link-outline||X
file-lock||aX
file-lock-open||aX
file-lock-open-outline||aX
file-lock-outline||Xa
file-marker|location|Xf
file-marker-outline|location|Xf
file-minus||X
file-minus-outline||X
file-move||X
file-move-outline||X
file-multiple|files|X
file-multiple-outline||X
file-music||Xd
file-music-outline||Xd
file-outline|paper|X
file-pdf-box|acrobat adobe|X
file-percent||X
file-percent-outline||X
file-phone||XL
file-phone-outline||XL
file-plus|note add|X
file-plus-outline||X
file-png-box||X
file-powerpoint||X
file-powerpoint-box||X
file-powerpoint-box-outline||X
file-powerpoint-outline||X
file-presentation-box||X
file-question||X
file-question-outline||X
file-refresh||X
file-refresh-outline||X
file-remove||X
file-remove-outline||X
file-replace||X
file-replace-outline||X
file-restore|page|X
file-restore-outline||X
file-rotate-left|counter clockwise ccw|X
file-rotate-left-outline|counter clockwise ccw|X
file-rotate-right|clockwise|X
file-rotate-right-outline|clockwise|X
file-search||X
file-search-outline||X
file-send|move|X
file-send-outline||X
file-settings||nX
file-settings-outline||nX
file-sign|contract document|JX
file-star|favorite|X
file-star-four-points|auto|X
file-star-four-points-outline|auto|X
file-star-outline|favorite|X
file-swap|transfer|X
file-swap-outline|transfer|X
file-sync||X
file-sync-outline||X
file-table||X
file-table-box||X
file-table-box-multiple||X
file-table-box-multiple-outline||X
file-table-box-outline||X
file-table-outline||X
file-tree|subtasks|X
file-tree-outline||X
file-undo|revert discard|X
file-undo-outline||X
file-upload||X
file-upload-outline||X
file-video||yX
file-video-outline||X
file-word||X
file-word-box||X
file-word-box-outline||X
file-word-outline||X
file-xml-box||X
film|camera roll|iy
filmstrip|local movies theaters|y
filmstrip-box
filmstrip-box-multiple|library movie|y
filmstrip-off||y
filter|funnel
filter-check|funnel
filter-check-outline|funnel
filter-cog|funnel settings gear|n
filter-cog-outline|settings gear funnel|n
filter-menu
filter-menu-outline
filter-minus|funnel
filter-minus-outline|funnel
filter-multiple|funnel
filter-multiple-outline|funnel
filter-off
filter-off-outline
filter-outline|funnel
filter-plus|funnel
filter-plus-outline|funnel
filter-remove|funnel
filter-remove-outline|funnel
filter-settings|funnel|n
filter-settings-outline|funnel|n
filter-variant|list
filter-variant-minus
filter-variant-plus
filter-variant-remove
finance|chart report graph bar|Jb
find-replace
fingerprint
fingerprint-off
fire|whatshot flame gas natural hot|\`
fire-alert|flame|C\`
fire-circle|flame hot gas natural|\`
fire-extinguisher||]\`
fire-hydrant
fire-hydrant-alert||C
fire-hydrant-off
fire-off|flame|\`
fire-station
fire-truck|engine|v
fireplace||\`
fireplace-off||\`
firewire
firework|bottle rocket|_
firework-off
fish||EY
fish-off||Y
fishbowl|aquarium|E
fishbowl-outline|aquarium|E
fit-to-page||rG
fit-to-page-outline||rG
fit-to-screen
fit-to-screen-outline
flag|assistant photo
flag-checkered|goal|q
flag-minus
flag-minus-outline
flag-off
flag-off-outline
flag-outline
flag-plus|add
flag-plus-outline
flag-remove
flag-remove-outline
flag-triangle|milestone
flag-variant
flag-variant-minus
flag-variant-minus-outline
flag-variant-off
flag-variant-off-outline
flag-variant-outline
flag-variant-plus
flag-variant-plus-outline
flag-variant-remove
flag-variant-remove-outline
flare|star
flash|lightning bolt on electricity|{
flash-alert|lightning storm advisory|{C
flash-alert-outline|lightning storm advisory|{C
flash-auto
flash-off
flash-off-outline
flash-outline|lightning bolt|{
flash-red-eye
flash-triangle|high voltage|\`
flash-triangle-outline|high voltage|\`
flashlight|torch
flashlight-off|torch
flask||m[
flask-empty||m[
flask-empty-minus||m
flask-empty-minus-outline||m
flask-empty-off
flask-empty-off-outline
flask-empty-outline||m[
flask-empty-plus||m
flask-empty-plus-outline||m
flask-empty-remove||m
flask-empty-remove-outline||m
flask-minus||m
flask-minus-outline||m
flask-off
flask-off-outline
flask-outline||m[
flask-plus||m
flask-plus-outline||m
flask-remove||m
flask-remove-outline||m
flask-round-bottom||m
flask-round-bottom-empty||m
flask-round-bottom-empty-outline||m
flask-round-bottom-outline||m
fleur-de-lis
flip-horizontal||F
flip-to-back||F
flip-to-front||F
flip-vertical||F
floor-lamp|light|\`
floor-lamp-dual|light|\`
floor-lamp-dual-outline|light|\`
floor-lamp-outline|light|\`
floor-lamp-torchiere|light|\`
floor-lamp-torchiere-outline||\`
floor-lamp-torchiere-variant|light|\`
floor-lamp-torchiere-variant-outline|light|\`
floor-plan||\`
floppy
floppy-variant
flower|local florist plant|eB
flower-outline|local florist plant|eB
flower-pollen|allergy|eB
flower-pollen-outline|allergy|eB
flower-poppy|plant|eB
flower-tulip|plant|eB
flower-tulip-outline|plant|eB
focus-auto||i
focus-field||i
focus-field-horizontal||i
focus-field-vertical||i
folder||X
folder-account|user shared|AX
folder-account-outline|user shared|XA
folder-alert|warning|XC
folder-alert-outline|warning|XC
folder-arrow-down|download|X
folder-arrow-down-outline|download|X
folder-arrow-left||X
folder-arrow-left-outline||X
folder-arrow-left-right||X
folder-arrow-left-right-outline||X
folder-arrow-right||X
folder-arrow-right-outline||X
folder-arrow-up|upload|X
folder-arrow-up-down|transfer|X
folder-arrow-up-down-outline|transfer|X
folder-arrow-up-outline|upload|X
folder-cancel||X
folder-cancel-outline||X
folder-check||X
folder-check-outline||X
folder-clock||XR
folder-clock-outline||XR
folder-cog||nX
folder-cog-outline||nX
folder-download||X
folder-download-outline||X
folder-edit||XV
folder-edit-outline||VX
folder-eye||X
folder-eye-outline||X
folder-file||X
folder-file-outline||X
folder-heart||X
folder-heart-outline||X
folder-hidden||X
folder-home|house|X\`
folder-home-outline|house|X\`
folder-image||X
folder-information||X
folder-information-outline||X
folder-key||X
folder-key-network||X
folder-key-network-outline||X
folder-key-outline||X
folder-lock||aX
folder-lock-open||aX
folder-lock-open-outline||Xa
folder-lock-outline||Xa
folder-marker|location|\\Xf
folder-marker-outline|location|\\Xf
folder-minus||X
folder-minus-outline||X
folder-move||X
folder-move-outline||X
folder-multiple|folders|X
folder-multiple-image|perm media folders|X
folder-multiple-outline|folders|X
folder-multiple-plus||X
folder-multiple-plus-outline||X
folder-music||Xd
folder-music-outline||Xd
folder-network||X
folder-network-outline||X
folder-off||X
folder-off-outline||X
folder-open||X
folder-open-outline||X
folder-outline|open|X
folder-play|media music video|X
folder-play-outline|media music video|X
folder-plus|create new add|X
folder-plus-outline|create new add|X
folder-pound|hash|XS
folder-pound-outline|hash|XS
folder-question|help|X
folder-question-outline|help|X
folder-refresh||X
folder-refresh-outline||X
folder-remove||X
folder-remove-outline||X
folder-search||X
folder-search-outline||X
folder-settings||nX
folder-settings-outline||nX
folder-star|special favorite|X
folder-star-multiple|favorite|X
folder-star-multiple-outline|favorite|X
folder-star-outline|special favorite|X
folder-swap|transfer|X
folder-swap-outline|transfer|X
folder-sync||X
folder-sync-outline||X
folder-table||X
folder-table-outline||X
folder-text||X
folder-text-outline||X
folder-upload||X
folder-upload-outline||X
folder-wrench|settings|X
folder-wrench-outline|settings|X
folder-zip|compressed|X
folder-zip-outline|compressed|X
food|fast burger cup drink hamburger|Y
food-apple||YB
food-apple-outline||YB
food-croissant||Y
food-drumstick|chicken leg turkey meat|Y
food-drumstick-off|chicken leg turkey meat|Y
food-drumstick-off-outline|chicken leg turkey meat|Y
food-drumstick-outline|chicken leg turkey meat|Y
food-fork-drink|cup|Y
food-halal|muslim dietary restriction|Y
food-hot-dog|weiner frankfurter|Y
food-kosher|jewish dietary restriction|Y
food-off|fast burger cup drink hamburger|Y
food-off-outline||Y
food-outline||Y
food-steak|meat beef|Y
food-steak-off|meat beef|Y
food-takeout-box||Y
food-takeout-box-outline||Y
food-turkey|dinner thanksgiving|Y_
food-variant||Y
food-variant-off||Y
foot-print
football|american|q
football-australian||q
football-helmet||q
forest|forestry pine tree multiple|eBj
forest-outline|forestry pine tree multiple|eBj
forklift||v
form-dropdown||Z
form-select||Z
form-textarea||Z
form-textbox|rename|Z
form-textbox-lock||Za
form-textbox-password||Z
format-align-bottom||r
format-align-center|centre|r
format-align-justify||r
format-align-left||r
format-align-middle||r
format-align-right||r
format-align-top||r
format-annotation-minus||r
format-annotation-plus|add|r
format-bold||r
format-clear||r
format-color-fill|colour paint bucket ink|rO
format-color-highlight|colour|Or
format-color-marker-cancel|redact|rO
format-color-text|colour|rO
format-columns||r
format-float-center|centre|r
format-float-left||r
format-float-none||r
format-float-right||r
format-font||r
format-font-size-decrease||r
format-font-size-increase||r
format-header-1|heading|r
format-header-2|heading|r
format-header-3|heading|r
format-header-4|heading|r
format-header-5|heading|r
format-header-6|heading|r
format-header-decrease|heading decease|r
format-header-equal|heading|r
format-header-increase|heading|r
format-header-pound|hash heading markdown|r
format-horizontal-align-center|centre arrow collapse|r
format-horizontal-align-left||r
format-horizontal-align-right||r
format-indent-decrease||r
format-indent-increase||r
format-italic||r
format-letter-case||r
format-letter-case-lower|lowercase|r
format-letter-case-upper|uppercase|r
format-letter-ends-with||r
format-letter-matches||r
format-letter-spacing|kerning|r
format-letter-spacing-variant||r
format-letter-starts-with||r
format-line-height||r
format-line-spacing||r
format-line-style||rU
format-line-weight||rU
format-list-bulleted||r
format-list-bulleted-square||r
format-list-bulleted-triangle||r
format-list-bulleted-type||r
format-list-checkbox||r
format-list-checks|to do|r
format-list-group||r
format-list-group-plus|add|r
format-list-numbered|numbers|r
format-list-numbered-rtl|right to left|r
format-list-text||r
format-overline||r
format-page-break||r
format-page-split||r
format-paint||rOU
format-paragraph||r
format-paragraph-spacing||r
format-pilcrow||r
format-pilcrow-arrow-left|textdirection r to l|r
format-pilcrow-arrow-right|textdirection l to r|r
format-quote-close||r
format-quote-close-outline||r
format-quote-open||r
format-quote-open-outline||r
format-rotate-90|degrees ccw ninety|r
format-section||r
format-size|font|r
format-strikethrough||r
format-strikethrough-variant|s|r
format-subscript||r
format-superscript|exponent|rb
format-text||r
format-text-rotation-angle-down||r
format-text-rotation-angle-up||r
format-text-rotation-down||r
format-text-rotation-down-vertical||r
format-text-rotation-none||r
format-text-rotation-up||r
format-text-rotation-vertical||r
format-text-variant||r
format-text-variant-outline||r
format-text-wrapping-clip||r
format-text-wrapping-overflow||r
format-text-wrapping-wrap||r
format-textbox||r
format-title||r
format-underline|underlined|r
format-underline-wavy||r
format-vertical-align-bottom||r
format-vertical-align-center|centre arrow collapse|r
format-vertical-align-top||r
format-wrap-inline||r
format-wrap-square||r
format-wrap-tight||r
format-wrap-top-bottom||r
forum|message group question answer chat dialogue conversation discussion
forum-minus|discussion conversation dialogue chat subtract
forum-minus-outline|dialogue chat subtract conversation discussion
forum-outline|chat dialogue discussion conversation
forum-plus|chat add dialogue conversation discussion
forum-plus-outline|chat add dialogue conversation discussion
forum-remove|delete chat dialogue conversation discussion
forum-remove-outline|delete chat dialogue conversation discussion
forward||G
forwardburger
fountain
fountain-pen||U
fountain-pen-tip||U
fraction-one-half
french-fries|chips finger fry fried potatoes frites|Y
frequently-asked-questions|faq
fridge|filled refrigerator kitchen|\`
fridge-alert||\`C
fridge-alert-outline||\`C
fridge-bottom|filled top refrigerator|\`
fridge-industrial||\`
fridge-industrial-alert||\`C
fridge-industrial-alert-outline||\`C
fridge-industrial-off||\`
fridge-industrial-off-outline||\`
fridge-industrial-outline||\`
fridge-off||\`
fridge-off-outline||\`
fridge-outline|kitchen refrigerator|\`
fridge-top|filled bottom refrigerator|\`
fridge-variant||\`
fridge-variant-alert||\`C
fridge-variant-alert-outline||\`C
fridge-variant-off||\`
fridge-variant-off-outline||\`
fridge-variant-outline||\`
fruit-cherries||YB
fruit-cherries-off||YB
fruit-citrus|lemon lime|YB
fruit-citrus-off||YB
fruit-grapes||YB
fruit-grapes-outline||YB
fruit-pear||Y
fruit-pineapple|ananas|YB
fruit-watermelon||YB
fuel|petrol gasoline|I
fuel-cell|battery|IK
fullscreen
fullscreen-exit
function||b
function-variant||b
furigana-horizontal|ruby|r
furigana-vertical|zhuyin ruby|r
fuse||I
fuse-alert||IC
fuse-blade||I
fuse-off||I
gamepad|games controller|\`[
gamepad-circle|controller|[
gamepad-circle-down|controller|[
gamepad-circle-left|controller|[
gamepad-circle-outline|controller|[
gamepad-circle-right|controller|[
gamepad-circle-up|controller|[
gamepad-down|controller|[
gamepad-left|controller|[
gamepad-outline|controller games|[\`
gamepad-right|controller|[
gamepad-round|controller|[
gamepad-round-down|controller|[
gamepad-round-left|controller|[
gamepad-round-outline|controller|[
gamepad-round-right|controller|[
gamepad-round-up|controller|[
gamepad-square|controller|[
gamepad-square-outline|controller|[
gamepad-up|controller|[
gamepad-variant|controller|[
gamepad-variant-outline|controller|[
gamma||D
gantry-crane
garage||\`
garage-alert|warning|\`C
garage-alert-variant||\`C
garage-lock||\`a
garage-open||\`
garage-open-variant||\`
garage-variant||\`
garage-variant-lock||\`a
gas-burner|stove cooktop grill natural energy|\`
gas-cylinder|tank oxygen
gas-station|pump petrol local fuel|jI
gas-station-in-use
gas-station-in-use-outline
gas-station-off
gas-station-off-outline
gas-station-outline|pump petrol fuel
gate||\`
gate-alert||\`C
gate-and|logic
gate-arrow-left||\`
gate-arrow-right||\`
gate-buffer
gate-nand|logic
gate-nor|logic
gate-not|logic
gate-open||\`
gate-or|logic
gate-xnor|logic
gate-xor|logic
gauge|swap driving apps wheel barometer|\`I
gauge-empty||I\`
gauge-full||I\`
gauge-low||I\`
gavel|court hammer
gender-female|venus
gender-male|mars
gender-male-female
gender-male-female-variant|mercury
gender-non-binary|enby
gender-transgender
generator-mobile|power electricity|\`u
generator-portable|power electricity|\`
generator-stationary|power electricity|\`
gesture|freehand line|U
gesture-double-tap|interaction hand
gesture-pinch
gesture-spread
gesture-swipe
gesture-swipe-down
gesture-swipe-horizontal
gesture-swipe-left
gesture-swipe-right
gesture-swipe-up
gesture-swipe-vertical
gesture-tap|interaction hand touch
gesture-tap-box|touch
gesture-tap-button|call to action cta pointer touch|Z
gesture-tap-hold|touch
gesture-two-double-tap
gesture-two-tap
ghost|inky blinky pinky clyde|[
ghost-off||[
ghost-off-outline||[
ghost-outline||[
gift|present package donate|_
gift-off|present package donate|_
gift-off-outline|present package donate|_
gift-open|present package|_
gift-open-outline|present package|_
gift-outline|donate present package|p_
glass-cocktail|local bar martini alcohol cup drink|Y
glass-cocktail-off||Y
glass-flute|alcohol cocktail cup drink|Y
glass-fragile|broken|Y
glass-mug|pub bar beer alcohol cup drink local|Y
glass-mug-off||Y
glass-mug-variant|pub bar beer drink alcohol cup local|Y
glass-mug-variant-off||Y
glass-pint-outline||Y
glass-stange|alcohol bar cocktail cup drink|Y
glass-tulip|bar alcohol cocktail cup drink|Y
glass-wine|bar alcohol cocktail cup drink|Y
glasses||M
globe-light||\`
globe-light-outline||\`
globe-model
go-kart|cart|q
go-kart-track
gold
golf|course|q
golf-cart||qu
golf-tee||q
gondola|cable car|u
gradient-horizontal||U
gradient-vertical||U
grain||iyB
graph|dependency dependencies
graph-outline|dependency dependencies
grass|lawn|eB
grave-stone|headstone tombstone cemetery graveyard|_
grease-pencil||U
greater-than||b
greater-than-or-equal||b
greenhouse|glasshouse hothouse shed|\`Be
grid|on
grid-large
grid-off
grill|bbq barbecue charcoal|Y
grill-outline|barbecue bbq charcoal|Y
group
guitar-acoustic||d
guitar-electric||d
guitar-pick||d
guitar-pick-outline||d
guy-fawkes-mask
gymnastics||q
hail|taxi cab|vf
hair-dryer||^
hair-dryer-outline||^
halloween|pumpkin face carved jack o lantern emoji emoticon|_
hamburger|burger fast food|Y
hamburger-check|burger|Y
hamburger-minus|burger|Y
hamburger-off|burger fast food|Y
hamburger-plus|burger add|Y
hamburger-remove|burger|Y
hammer||]
hammer-screwdriver|tools|]
hammer-sickle|communism
hammer-wrench|tools|]
hand-back-left
hand-back-left-off
hand-back-left-off-outline
hand-back-left-outline
hand-back-right
hand-back-right-off
hand-back-right-off-outline
hand-back-right-outline
hand-clap|applause
hand-clap-off|applause
hand-coin|charity donation|J
hand-coin-outline|charity donation|J
hand-cycle|bike|q
hand-extended|open palm
hand-extended-outline|open palm
hand-front-left
hand-front-left-outline
hand-front-right
hand-front-right-outline
hand-heart|volunteer love hope
hand-heart-outline
hand-okay
hand-peace
hand-peace-variant
hand-pointing-down
hand-pointing-left
hand-pointing-right
hand-pointing-up
hand-saw||]
hand-wash||c
hand-wash-outline||c
hand-water|wash|c
hand-wave|greeting farewell
hand-wave-outline|greeting farewell
handball|volleyball human|qh
handcuffs
hands-pray
handshake|business deal help partnership
handshake-outline|business deal help partnership
hanger|coat clothes closet|M\`
hard-hat|helmet|]M
harddisk|hdd
harddisk-plus|hdd
harddisk-remove|hdd
hat-fedora||M
hazard-lights|warning|I
hdmi-port||y\`
hdr
hdr-off
head
head-alert||C
head-alert-outline||C
head-check
head-check-outline
head-cog|psychology|n
head-cog-outline|psychology|n
head-dots-horizontal|thinking
head-dots-horizontal-outline|thinking
head-flash|ache
head-flash-outline|ache
head-heart|love
head-heart-outline|love
head-lightbulb|idea bulb
head-lightbulb-outline|idea bulb
head-minus
head-minus-outline
head-outline
head-plus
head-plus-outline
head-question
head-question-outline
head-remove
head-remove-outline
head-snowflake|freeze brain
head-snowflake-outline|freeze brain
head-sync|reload refresh
head-sync-outline|reload refresh
headphones|headset|HTd
headphones-bluetooth
headphones-box||Hd
headphones-off||HTd
headphones-settings||Hn
headset|mic|HT
headset-dock||H
headset-off||HT
heart|favorite favourite|o[c
heart-box
heart-box-outline
heart-broken
heart-broken-outline
heart-circle
heart-circle-outline
heart-cog||n
heart-cog-outline||n
heart-flash|aed defibrillator|c
heart-half||[
heart-half-full||[
heart-half-outline||[
heart-minus
heart-minus-outline
heart-multiple|hearts
heart-multiple-outline|hearts
heart-off||c
heart-off-outline||c
heart-outline|favorite border favourite|o[c
heart-plus
heart-plus-outline
heart-pulse|vitals|c
heart-remove
heart-remove-outline
heart-search|find love
heart-settings||n
heart-settings-outline||n
heat-pump||\`
heat-pump-outline||\`
heat-wave|keep warm warmth|\`{B
heating-coil|radiator heated floor|\`
helicopter||t
help|question mark
help-box|question mark
help-box-multiple|quiz question
help-box-multiple-outline|quiz question
help-box-outline|question
help-circle|question mark
help-circle-outline|question mark
help-network|question
help-network-outline|question
help-rhombus|question mark
help-rhombus-outline|question mark
hexadecimal||S
hexagon||o
hexagon-multiple|hexagons|o
hexagon-multiple-outline||e
hexagon-outline||o
hexagon-slice-1
hexagon-slice-2
hexagon-slice-3
hexagon-slice-4
hexagon-slice-5
hexagon-slice-6
hexagram|star christmas|o_
hexagram-outline|star christmas|o_
high-definition|hd|y
high-definition-box|hd|y
highway|autobahn motorway|v
hiking|human|qh
history|recent latest clock arrow counterclockwise restore|R
hockey-puck||q
hockey-sticks||q
hololens||[
home|house|\`j
home-account|user house|A\`
home-alert|warning house|\`C
home-alert-outline|house warning|\`C
home-analytics|chart report house|\`
home-automation|house wireless smart|\`
home-battery|energy power electricity house|\`K
home-battery-outline|energy power electricity house|\`K
home-circle|house|\`
home-circle-outline|house|\`
home-city|house|\`
home-city-outline|house|\`j
home-clock|time schedule house|\`R
home-clock-outline|time schedule house|\`R
home-edit|house|\`V
home-edit-outline|house|\`V
home-export-outline|house|\`
home-flood|house|{\`e
home-floor-0|house zero|\`
home-floor-1|house one first|\`
home-floor-2|house two second|\`
home-floor-3|house three third|\`
home-floor-a|attic house|\`
home-floor-b|basement house|\`
home-floor-g|ground house|\`
home-floor-l|loft lower house|\`
home-floor-negative-1|house one minus|\`
home-group|house neighbourhood estate housing|\`
home-group-minus|house|\`
home-group-plus|house add|\`
home-group-remove|house|\`
home-heart|family house|\`h
home-import-outline|house|\`
home-lightbulb|bulb house|\`
home-lightbulb-outline|bulb house|\`
home-lightning-bolt|energy power electricity flash house|\`
home-lightning-bolt-outline|energy power electricity flash house|\`
home-lock|house secure|\`a
home-lock-open|house|\`a
home-map-marker|house location|\`f
home-minus|house|\`
home-minus-outline|house|\`
home-modern|house|\`
home-off|house|\`
home-off-outline|house|\`
home-outline|house|\`j
home-percent
home-percent-outline||\`
home-plus|add house|\`
home-plus-outline|house add|\`
home-remove|house|\`
home-remove-outline|house|\`
home-roof|chimney attic house|\`
home-search|house find|\`
home-search-outline|house find|\`
home-silo|farm house|\`B
home-silo-outline|farm house|B\`
home-sound-in||\`
home-sound-in-outline||\`
home-sound-out||\`
home-sound-out-outline||\`
home-switch|swap house|\`
home-switch-outline|swap house|\`
home-thermometer|climate temperature house|\`
home-thermometer-outline|climate temperature house|\`
home-variant|house|\`
home-variant-outline|house|\`
hook
hook-off
hoop-house|green high tunnel|B\`
hops||YB
horizontal-rotate-clockwise
horizontal-rotate-counterclockwise
horse|equestrian|uEB
horse-human|horseback riding equestrian|uBh
horse-variant|equestrian|EB
horse-variant-fast||EB
horseshoe|luck|qB
hospital|swiss cross dispensary|c
hospital-box|local swiss cross dispensary|c
hospital-box-outline|swiss cross dispensary|c
hospital-building||jc
hospital-marker|location|cf
hot-tub
hours-12||R
hours-24||R
hub
hub-outline
hubspot
human|accessibility|h
human-baby-changing-table||hc
human-cane|elderly|ch
human-capacity-decrease|reduce|Auh
human-capacity-increase||Auh
human-child||h
human-dolly|hand truck trolley|h
human-edit||hV
human-female|woman|h
human-female-boy|mother mom woman child mum|h
human-female-dance|ballet|hq
human-female-female|woman women|h
human-female-female-child|family|h
human-female-girl|mother mom woman child mum|h
human-greeting|hello welcome|h
human-greeting-proximity|connect without contact|Ah
human-greeting-variant|hello|h
human-handsdown||h
human-handsup||h
human-male|man|h
human-male-board|teacher teaching lecture college blackboard whiteboard man|h
human-male-board-poll|teach|h
human-male-boy|father dad man child|h
human-male-child||h
human-male-female|wc man woman|h
human-male-female-child|family mom dad|h
human-male-girl|father dad man child|h
human-male-height||ch
human-male-height-variant||ch
human-male-male|man men|h
human-male-male-child|family|h
human-non-binary|genderless transgender|h
human-pregnant|woman|h
human-queue|line|h
human-scooter||quh
human-walker||hc
human-wheelchair|accessible|hc
human-white-cane|blind|hc
hvac|heating ventilation air conditioning|\`
hvac-off|heating ventilation air conditioning|\`
hydraulic-oil-level||I
hydraulic-oil-temperature||I
hydro-power|hydraulic turbine water watermill|TB
hydrogen-station||I
ice-cream||Y
ice-cream-off||Y
ice-pop|popsicle|Y
id-card
identifier|key|S
ideogram-cjk|chinese japanese korean writing system|D
ideogram-cjk-variant|chinese japanese korean writing system|D
image|insert photo
image-album|photo book
image-area
image-area-close
image-auto-adjust|filter|i
image-broken
image-broken-variant
image-check
image-check-outline
image-edit||V
image-edit-outline||V
image-filter-black-white|b and w|i
image-filter-center-focus|centre|i
image-filter-center-focus-strong||i
image-filter-center-focus-strong-outline||i
image-filter-center-focus-weak|centre|i
image-filter-drama||ieN
image-filter-drama-outline||ieN
image-filter-frames||i
image-filter-hdr|mountain landscape|ie
image-filter-hdr-outline|mountain landscape|ie
image-filter-none||i
image-filter-tilt-shift||i
image-filter-vintage||ie
image-frame|hallway foyer entry room|\`
image-lock|secure|ai
image-lock-outline|secure|ia
image-marker|location|f
image-marker-outline|location|f
image-minus
image-minus-outline
image-move
image-multiple|collections photo library images
image-multiple-outline|filter images|i
image-off
image-off-outline
image-outline
image-plus|add
image-plus-outline|add
image-refresh||i
image-refresh-outline||i
image-remove
image-remove-outline||i
image-search
image-search-outline
image-size-select-actual
image-size-select-large
image-size-select-small
image-sync||i
image-sync-outline||i
image-text|description
import|input
inbox
inbox-arrow-down|move to
inbox-arrow-down-outline
inbox-arrow-up|move from
inbox-arrow-up-outline
inbox-full
inbox-full-outline
inbox-multiple|inboxes
inbox-multiple-outline|inboxes
inbox-outline
inbox-remove
inbox-remove-outline
incognito|anonymous spy
incognito-circle|anonymous spy
incognito-circle-off|anonymous spy
incognito-off|spy anonymous
induction|ignition|\`I
infinity||b
information|about circle info|n
information-box|info|n
information-box-outline|info|n
information-off|info circle
information-off-outline|info circle
information-outline|info about circle|n
information-slab-box|info|n
information-slab-box-outline|info|n
information-slab-circle|info|n
information-slab-circle-outline|info|n
information-slab-symbol|info|n
information-symbol|info|n
information-variant|info about serif symbol
information-variant-box|info serif|n
information-variant-box-outline|info serif|n
information-variant-circle|serif info|n
information-variant-circle-outline|serif info|n
instrument-triangle|dinner bell|d
integrated-circuit-chip|icc|J
invert-colors|colours|O
invert-colors-off|colours|O
invoice||J
invoice-arrow-left||Jp
invoice-arrow-left-outline
invoice-arrow-right||Jp
invoice-arrow-right-outline||Jp
invoice-check||Jp
invoice-check-outline||J
invoice-clock|scheduled|Jp
invoice-clock-outline|scheduled|Jp
invoice-edit||Jp
invoice-edit-outline||Jp
invoice-export-outline|outbound|Jp
invoice-fast||Jp
invoice-fast-outline||Jp
invoice-import|inbound|Jp
invoice-import-outline|inbound|Jp
invoice-list|line items|Jp
invoice-list-outline|line items|pJ
invoice-minus||J
invoice-minus-outline||Jp
invoice-multiple||Jp
invoice-multiple-outline||Jp
invoice-outline||Jp
invoice-plus|new|Jp
invoice-plus-outline|new|Jp
invoice-remove||Jp
invoice-remove-outline||Jp
invoice-send||Jp
invoice-send-outline||Jp
invoice-text||J
invoice-text-arrow-left||Jp
invoice-text-arrow-left-outline||Jp
invoice-text-arrow-right||Jp
invoice-text-arrow-right-outline||pJ
invoice-text-check||Jp
invoice-text-check-outline||Jp
invoice-text-clock|scheduled|Jp
invoice-text-clock-outline|scheduled|Jp
invoice-text-edit||Jp
invoice-text-edit-outline||Jp
invoice-text-fast||Jp
invoice-text-fast-outline||Jp
invoice-text-minus||Jp
invoice-text-minus-outline||Jp
invoice-text-multiple||Jp
invoice-text-multiple-outline||Jp
invoice-text-outline||Jp
invoice-text-plus|new|Jp
invoice-text-plus-outline|new|Jp
invoice-text-remove||Jp
invoice-text-remove-outline||Jp
invoice-text-send||Jp
invoice-text-send-outline||Jp
ip|internet protocol
ip-network
ip-network-outline
ip-outline|internet protocol
ipod|apple
iron|flatiron smoothing|\`M
iron-board||\`M
iron-outline|flatiron smoothing|\`M
island||j
island-variant
iv-bag||c
jeepney||v
jellyfish||E
jellyfish-outline||E
jump-rope||q
kabaddi|wrestling human|qh
kangaroo|marsupial|E
karate|martial arts kickboxing human|qh
kayaking|human|qh
keg||Y
kettle|tea full|\`Y
kettle-alert|tea full|\`CY
kettle-alert-outline|tea empty|\`CY
kettle-off|tea full|\`Y
kettle-off-outline|tea empty|\`Y
kettle-outline|tea empty|Y\`
kettle-pour-over
kettle-steam|tea full|\`Y
kettle-steam-outline|tea empty|\`Y
kettlebell||q
key|vpn|I
key-alert||C
key-alert-outline||C
key-arrow-right
key-chain||I\`
key-chain-variant||I\`
key-change
key-link|foreign sql
key-minus
key-outline
key-plus|add
key-remove
key-star|primary sql favorite
key-variant||I
key-wireless
keyboard
keyboard-backspace|clear erase
keyboard-caps|capslock
keyboard-close|hide
keyboard-close-outline|hide
keyboard-esc
keyboard-f1
keyboard-f10
keyboard-f11
keyboard-f12
keyboard-f2
keyboard-f3
keyboard-f4
keyboard-f5
keyboard-f6
keyboard-f7
keyboard-f8
keyboard-f9
keyboard-off
keyboard-off-outline
keyboard-outline
keyboard-return
keyboard-settings||n
keyboard-settings-outline||n
keyboard-space
keyboard-tab
keyboard-tab-reverse
keyboard-variant
khanda|sikh|l
kite||q
kite-outline||q
kitesurfing
klingon
knife|silverware cutlery
knife-military|dagger|[
knob|volume control dial tuner switch adjuster|H
koala|marsupial emoji emoticon|E
label
label-multiple
label-multiple-outline
label-off
label-off-outline
label-outline
label-percent
label-percent-outline
label-variant
label-variant-outline
ladder||]
ladybug|bugfood ladybird|e
lambda||[b
lamp||\`
lamp-outline||\`
lamps|lights|\`
lamps-outline|lights|\`
lan|local area network
lan-check
lan-connect|local area network
lan-disconnect|local area network
lan-pending|local area network
land-fields||B
land-plots||B
land-plots-circle||B
land-plots-circle-variant||B
land-plots-marker||B
land-rows-horizontal||B
land-rows-vertical||B
landslide|avalanche mudslide|e
landslide-outline|avalanche mudslide|e
laptop|computer|T\`
laptop-account|teleconference virtual meeting video chat|AT
laptop-off||T
laser-pointer
lasso
latitude||f\\
launch
lava-lamp||\`
layers||\\
layers-edit||\\V
layers-minus||\\
layers-off|clear|\\
layers-off-outline||\\
layers-outline||\\
layers-plus||\\
layers-remove||\\
layers-search||\\
layers-search-outline||\\
layers-triple
layers-triple-outline
lead-pencil||U
leaf||eYB
leaf-circle|green organic|eB
leaf-circle-outline|green organic|Be
leaf-maple||e
leaf-maple-off||e
leaf-off||eYB
leak|proximity sensor
leak-off|proximity sensor
lectern|podium dais rostrum lecturn
led-off||\`
led-on||\`
led-outline||\`
led-strip|light|\`
led-strip-variant|light|\`
led-strip-variant-off|light|\`
led-variant-off||\`
led-variant-on||\`
led-variant-outline||\`
leek||Y
less-than||b
less-than-or-equal||b
library|local|j
library-outline|local|j
library-shelves
license|ribbon prize award seal
lifebuoy|life preserver support help overboard|w
light-flood-down|floodlight|\`
light-flood-up|floodlight|\`
light-recessed|can pot high hat hi downlight|\`
light-switch|toggle rocker|\`
light-switch-off|toggle rocker|\`
lightbulb|idea bulb|\`
lightbulb-alert|error|\`C
lightbulb-alert-outline|error|\`C
lightbulb-auto|automatic motion|\`
lightbulb-auto-outline|automatic motion|\`
lightbulb-cfl|bulb|\`
lightbulb-cfl-off|bulb|\`
lightbulb-cfl-spiral|bulb|\`
lightbulb-cfl-spiral-off|bulb|\`
lightbulb-fluorescent-tube||\`
lightbulb-fluorescent-tube-outline||\`
lightbulb-group|bulb|\`
lightbulb-group-off|bulb|\`
lightbulb-group-off-outline|bulb|\`
lightbulb-group-outline|bulb|\`
lightbulb-multiple|lightbulbs bulb bulbs|\`
lightbulb-multiple-off|lightbulbs bulb bulbs|\`
lightbulb-multiple-off-outline|lightbulbs bulb bulbs|\`
lightbulb-multiple-outline|lightbulbs bulb bulbs|\`
lightbulb-night|light nite moon star|\`
lightbulb-night-outline|light nite moon star|\`
lightbulb-off|bulb|\`
lightbulb-off-outline|bulb|\`
lightbulb-on|idea bulb dimmer 100|\`
lightbulb-on-10|dimmer|\`
lightbulb-on-20|dimmer|\`
lightbulb-on-30|dimmer|\`
lightbulb-on-40|dimmer|\`
lightbulb-on-50|dimmer|\`
lightbulb-on-60|dimmer|\`
lightbulb-on-70|dimmer|\`
lightbulb-on-80|dimmer|\`
lightbulb-on-90|dimmer|\`
lightbulb-on-outline|idea bulb|\`
lightbulb-outline|idea bulb|\`
lightbulb-question|help|\`
lightbulb-question-outline|help|\`
lightbulb-spot|halogen gu10|\`
lightbulb-spot-off|halogen gu10|\`
lightbulb-variant|edison filament|\`
lightbulb-variant-outline|edison filament|\`
lighthouse|beacon
lighthouse-on|beacon
lightning-bolt|thunder storm energy electricity|\`{
lightning-bolt-circle|amp offline flash electricity energy thunder storm|\`{
lightning-bolt-outline|thunder storm energy electricity|\`{
line-scan
lingerie|underwear bra panties|M
link|insert
link-box
link-box-outline
link-box-variant
link-box-variant-outline
link-circle
link-circle-outline
link-edit
link-lock|block chain|a
link-off
link-plus|add
link-variant
link-variant-minus
link-variant-off
link-variant-plus
link-variant-remove
lipstick||^
liquid-spot|ink puddle water blood spill oil dirty|Ic
liquor|booze alcohol beverages whiskey rum wine tequila beer spirits|Y
list-box|form
list-box-outline|form
list-status||r
loading
location-enter|presence|\`
location-exit|presence|\`
lock|https password secure protected encryption|a\`I
lock-alert|warning password encryption|aC\`
lock-alert-outline|warning password encryption|\`Ca
lock-check|password secure encryption verified|a
lock-check-outline|password secure encryption verified|a
lock-clock|confidential mode password expiration encryption|aR
lock-minus|password encryption|a
lock-minus-outline|password encryption|a
lock-off|password not protected unsecure encryption|a
lock-off-outline|password unsecure not protected encryption|a
lock-open|unlocked decrypted|a\`I
lock-open-alert|unlocked decrypted warning|C\`a
lock-open-alert-outline|unlocked warning decrypted|\`Ca
lock-open-check|unlocked decrypted|a
lock-open-check-outline|unlocked decrypted|a
lock-open-minus|unlocked decrypted|a
lock-open-minus-outline|unlocked decrypted|a
lock-open-outline|unlocked decrypted|a\`I
lock-open-plus|unlocked decrypted add|a
lock-open-plus-outline|unlocked add decrypted|a
lock-open-remove|unlocked decrypted|a
lock-open-remove-outline|unlocked decrypted|a
lock-open-variant|unlocked decrypted|a\`
lock-open-variant-outline|unlocked decrypted|a\`
lock-outline|password secure https protected encryption|a\`I
lock-pattern
lock-percent|rate
lock-percent-open|rate
lock-percent-open-outline|rate
lock-percent-open-variant|rate
lock-percent-open-variant-outline|rate
lock-percent-outline|rate
lock-plus|enhanced encryption add password|a
lock-plus-outline|add password encryption|a
lock-question|forgot password encryption|a
lock-remove|password encryption|a
lock-remove-outline|password encryption|a
lock-reset|password encryption|a
lock-smart||\`
locker
locker-multiple|lockers
login|log in sign
login-variant|log in sign
logout|log out sign
logout-variant|log out sign
longitude||f\\
looks|rainbow|{O
lotion||c^
lotion-outline||c^
lotion-plus|hand sanitizer|c
lotion-plus-outline|hand sanitizer|c
loupe|zoom plus circle outline magnify
lungs||c
mace||[
magazine-pistol|ammunition
magazine-rifle|ammunition
magic-staff|shimmer wand|[
magnet
magnet-on
magnify|search|\\
magnify-close
magnify-expand|search|\\
magnify-minus|zoom out search
magnify-minus-cursor|zoom out
magnify-minus-outline|zoom out search|\\
magnify-plus|zoom in add search
magnify-plus-cursor|zoom in add
magnify-plus-outline|zoom in add search|\\
magnify-remove-cursor
magnify-remove-outline||\\
magnify-scan
mail
mailbox
mailbox-open
mailbox-open-outline
mailbox-open-up
mailbox-open-up-outline
mailbox-outline
mailbox-up
mailbox-up-outline
map||f\\
map-check|tick|f\\
map-check-outline|tick|f\\
map-clock|timezone|f\\R
map-clock-outline|timezone|f\\R
map-legend||f\\
map-marker|location address on place room|f\\
map-marker-account||fA
map-marker-account-outline||fA
map-marker-alert|location warning|fC\\
map-marker-alert-outline|location warning|fC\\
map-marker-check|tick where to vote location|f\\
map-marker-check-outline|location where to vote|f\\
map-marker-circle|explore nearby location|f\\
map-marker-distance|location|f\\
map-marker-down|location|f\\
map-marker-left|location|f\\
map-marker-left-outline|location|f\\
map-marker-minus|location|f\\
map-marker-minus-outline|location|\\f
map-marker-multiple|markers location locations|f\\
map-marker-multiple-outline|locations location markers|f\\
map-marker-off|location|f\\
map-marker-off-outline|location|f\\
map-marker-outline|location address on place|f\\
map-marker-path|location|f\\
map-marker-plus|location add|f\\
map-marker-plus-outline|add location|\\f
map-marker-question|location|f\\
map-marker-question-outline|location|f\\
map-marker-radius|location|f\\\`
map-marker-radius-outline|location|f\\\`
map-marker-remove|location|f\\
map-marker-remove-outline|location|\\f
map-marker-remove-variant|location outline|f\\
map-marker-right|location|f\\
map-marker-right-outline|location|f\\
map-marker-star|favorite location|f
map-marker-star-outline|favorite location|f
map-marker-up|location|f\\
map-minus||f\\
map-outline||f\\
map-plus|add|f\\
map-search||f\\
map-search-outline||f\\
margin
marker|highlighter|r
marker-cancel||r
marker-check|beenhere tick
math-compass|maths|bUf
math-cos|cosine maths|b
math-integral||b
math-integral-box||b
math-log||b
math-norm|code or parallel|bS
math-norm-box|code or parallel|bS
math-sin|sine maths|b
math-tan|tangent maths|b
matrix
medal|award|[q
medal-outline||q
medical-bag|first aid kit medicine|c
medical-cotton-swab|covid test medicine|c
medication|pill bottle medicine plus|^c
medication-outline|pill bottle medicine plus|^c
meditation|human|qh
memory|chip
memory-arrow-down|chip
menorah|candelabrum candelabra candle|l_
menorah-fire|flame candle candelabra candelabrum|l_
menu|hamburger
menu-close|hamburger|f
menu-down|arrow drop caret|G
menu-down-outline|caret|G
menu-left|arrow|G
menu-left-outline
menu-open|hamburger
menu-right|arrow|G
menu-right-outline
menu-swap||G
menu-swap-outline||G
menu-up|arrow drop caret|G
menu-up-outline|caret|G
merge
message|chat bubble
message-alert|feedback warning announcement sms failed|C
message-alert-outline|announcement feedback warning sms failed|C
message-arrow-left
message-arrow-left-outline
message-arrow-right
message-arrow-right-outline
message-badge|unread notification|g
message-badge-outline|unread notification|g
message-bookmark
message-bookmark-outline
message-bulleted|speaker notes
message-bulleted-off|speaker notes
message-check
message-check-outline
message-cog||n
message-cog-outline||n
message-draw|rate review
message-fast
message-fast-outline
message-flash|quick
message-flash-outline|quick
message-image|mms
message-image-outline
message-lock|secure|a
message-lock-outline||a
message-minus
message-minus-outline
message-off
message-off-outline
message-outline|chat bubble
message-plus|add
message-plus-outline
message-processing|sms textsms
message-processing-outline
message-question
message-question-outline
message-reply|mode comment
message-reply-outline
message-reply-text|comment insert
message-reply-text-outline
message-settings||n
message-settings-outline||n
message-star
message-star-outline
message-text|chat
message-text-clock||R
message-text-clock-outline||R
message-text-fast
message-text-fast-outline
message-text-lock|secure|a
message-text-lock-outline||a
message-text-outline
message-video|voice chat|y
meter-electric|power electricity|\`
meter-electric-outline|power electricity|\`
meter-gas|natural|\`
meter-gas-outline|natural|\`
metronome|tempo bpm beats per minute|d
metronome-tick|tempo bpm beats per minute|d
micro-sd
microphone|keyboard voice|d
microphone-message|tts text to speech
microphone-message-off|tts text to speech
microphone-minus|remove
microphone-off|mic|d
microphone-outline|mic none|d
microphone-plus|add
microphone-question|help|Hd
microphone-question-outline|help|Hd
microphone-settings|voice|n
microphone-variant||d
microphone-variant-off||d
microscope||m
microsoft-xbox-controller-battery-unknown|gamepad|K[
microwave|oven|\`Y
microwave-off||\`
middleware||G
middleware-outline||G
midi-port||d
mine
mini-sd
minidisc
minus|remove horizontal line minimize|b
minus-box|indeterminate check|bZ
minus-box-multiple|library|Z
minus-box-multiple-outline|library|Z
minus-box-outline|checkbox indeterminate|bZ
minus-circle|do not disturb on remove enter pill tablet medicine pharmaceutical|vcZ
minus-circle-multiple|coins|Z
minus-circle-multiple-outline|coins|Z
minus-circle-off|do not disturb remove enter
minus-circle-off-outline|do not disturb remove enter
minus-circle-outline|remove do not enter disturb pill tablet medicine pharmaceutical|vcZ
minus-network
minus-network-outline
minus-thick
mirror||\`
mirror-rectangle||\`
mirror-variant||\`
mixed-martial-arts|mma glove|q
mixed-reality
molecule||m
molecule-co|carbon monoxide gas|\`m
molecule-co2|periodic table carbon dioxide gas|m\`
monitor|desktop windows|T
monitor-account|teleconference virtual meeting video chat|AT
monitor-arrow-down|download|T
monitor-arrow-down-variant|download|T
monitor-cellphone|mobile phone smartphone|LT
monitor-cellphone-star|important devices mobile phone smartphone favorite|LT
monitor-dashboard||T
monitor-edit||V
monitor-eye
monitor-lock||Ta
monitor-multiple|monitors|T
monitor-off||T
monitor-screenshot||T
monitor-share
monitor-shimmer|clean|T
monitor-small|crt|T
monitor-speaker||T
monitor-speaker-off||T
monitor-star|favorite|T
monitor-vertical
moon-first-quarter||{
moon-full||{
moon-last-quarter||{
moon-new||{
moon-waning-crescent||{
moon-waning-gibbous||{
moon-waxing-crescent||{
moon-waxing-gibbous||{
moped|scooter vespa delivery dining|vu
moped-electric|scooter vespa delivery dining|v
moped-electric-outline|scooter vespa delivery dining|v
moped-outline|scooter vespa delivery dining|v
more
mortar-pestle
mortar-pestle-plus|chemist local pharmacy pharmaceutical|c
mosque|islam muslim|l
mosque-outline|islam muslim|jl
mother-heart||h
mother-nurse|breast feed|ch
motion
motion-outline
motion-pause||y
motion-pause-outline||y
motion-play||y
motion-play-outline||y
motion-sensor|detector|\`
motion-sensor-off||\`
motorbike|motorcycle|vq
motorbike-electric|motorcycle|v
motorbike-off|motorcycle|v
mouse
mouse-bluetooth
mouse-left-click
mouse-left-click-outline
mouse-move-down
mouse-move-up
mouse-move-vertical
mouse-off
mouse-outline
mouse-right-click
mouse-right-click-outline
mouse-scroll-wheel
mouse-variant
mouse-variant-off
move-resize
move-resize-variant
movie|slate clapperboard film creation|y
movie-check|slate clapperboard film|y
movie-check-outline|slate clapperboard film|y
movie-cog|slate clapperboard film|yn
movie-cog-outline|slate clapperboard film|yn
movie-edit|slate clapperboard film|yV
movie-edit-outline|slate clapperboard film|yV
movie-filter||y
movie-filter-outline||y
movie-minus|slate clapperboard film|y
movie-minus-outline|slate clapperboard film|y
movie-off|slate clapperboard film|y
movie-off-outline|slate clapperboard film|y
movie-open|slate clapperboard film creation|y
movie-open-check|slate clapperboard film|y
movie-open-check-outline|slate clapperboard film|y
movie-open-cog|slate clapperboard film|yn
movie-open-cog-outline|slate clapperboard film|yn
movie-open-edit|slate clapperboard film|yV
movie-open-edit-outline|slate clapperboard film|yV
movie-open-minus|slate clapperboard film|y
movie-open-minus-outline|slate clapperboard film|y
movie-open-off|slate clapperboard film|y
movie-open-off-outline|slate clapperboard film|y
movie-open-outline|slate clapperboard film creation|y
movie-open-play|slate clapperboard film|y
movie-open-play-outline|slate clapperboard film|y
movie-open-plus|clapperboard slate flim|y
movie-open-plus-outline|slate clapperboard film|y
movie-open-remove|slate clapperboard film|y
movie-open-remove-outline|slate clapperboard film|y
movie-open-settings|slate clapperboard film|yn
movie-open-settings-outline|slate clapperboard film|yn
movie-open-star|slate clapperboard film favorite|y
movie-open-star-outline|slate clapperboard film favorite|y
movie-outline|slate clapperboard film|y
movie-play|slate clapperboard film|y
movie-play-outline|slate clapperboard film|y
movie-plus|slate clapperboard film|y
movie-plus-outline|slate clapperboard film|y
movie-remove|slate clapperboard film|y
movie-remove-outline|slate clapperboard film|y
movie-roll|film reel|y
movie-search||y
movie-search-outline||y
movie-settings|slate clapperboard film|yn
movie-settings-outline|slate clapperboard film|yn
movie-star|slate clapperboard film favorite|y
movie-star-outline|slate clapperboard film favorite|y
mower||]\`
mower-bag||]\`
mower-bag-on||]\`
mower-on||]\`
muffin||Y
multicast|multiplex broadcast
multimedia|audio video image music movie picture|Hyi
multiplication||b
multiplication-box||b
mushroom|fungus|eYB
mushroom-off||YeB
mushroom-off-outline||YeB
mushroom-outline|fungus|eYB
music||Hd
music-accidental-double-flat||d
music-accidental-double-sharp||d
music-accidental-flat||d
music-accidental-natural||d
music-accidental-sharp||d
music-box||Hd
music-box-multiple|library|d
music-box-multiple-outline|library|d
music-box-outline||Hd
music-circle|note|Hd
music-circle-outline|note|dH
music-clef-alto|c tenor soprano baritone|d
music-clef-bass|f|d
music-clef-treble|g|d
music-note||Hd
music-note-bluetooth||Hd
music-note-bluetooth-off||Hd
music-note-eighth||Hd
music-note-eighth-dotted||d
music-note-half||Hd
music-note-half-dotted||d
music-note-minus
music-note-off||Hd
music-note-off-outline||d
music-note-outline||d
music-note-plus|add|Hd
music-note-quarter||Hd
music-note-quarter-dotted||d
music-note-sixteenth||Hd
music-note-sixteenth-dotted||d
music-note-whole||Hd
music-note-whole-dotted||d
music-off||Hd
music-rest-eighth||d
music-rest-half||d
music-rest-quarter||d
music-rest-sixteenth||d
music-rest-whole||d
mustache
nail||]
nas|network attached storage
nature|plant|eB
nature-outline||e
nature-people|plant|Ae
nature-people-outline||Ae
navigation|arrow compass|f
navigation-outline||f
navigation-variant||f
navigation-variant-outline||f
near-me
necklace||M
needle|syringe injection medicine shot drug immunization pharmaceutical|c
needle-off|syringe injection medicine shot drug immunization pharmaceutical|c
network
network-off
network-off-outline
network-outline
network-pos|point of sale cash box|J
network-strength-1||L
network-strength-1-alert|warning|LC
network-strength-2||L
network-strength-2-alert|warning|LC
network-strength-3||L
network-strength-3-alert|warning|LC
network-strength-4||L
network-strength-4-alert|warning|LC
network-strength-4-cog|settings data|n
network-strength-off||L
network-strength-off-outline||L
network-strength-outline|0|L
new-box|fiber
newspaper
newspaper-check
newspaper-minus
newspaper-plus
newspaper-remove
newspaper-variant
newspaper-variant-multiple
newspaper-variant-multiple-outline
newspaper-variant-outline
nfc-search-variant
nfc-tap|near field communication
nfc-variant|near field communication|\`
nfc-variant-off|near field communication|\`
ninja
nintendo-game-boy||[
noodles|food ramen asian|Y
not-equal
not-equal-variant||b
note|paper sticky post it
note-alert|paper sticky post it|C
note-alert-outline|paper post it sticky|C
note-check|paper sticky post it
note-check-outline|paper sticky post it
note-edit|paper sticky post it|V
note-edit-outline|paper sticky post it|V
note-minus|paper sticky post it
note-minus-outline|paper sticky post it
note-multiple|notes papers sticky post it
note-multiple-outline|notes papers sticky post it
note-off|paper sticky post it
note-off-outline|paper sticky post it
note-outline|paper sticky post it
note-plus|add paper sticky post it
note-plus-outline|add paper sticky post it
note-remove|paper sticky post it
note-remove-outline
note-search|paper sticky post it
note-search-outline|paper sticky post it
note-text|paper sticky post it
note-text-outline|paper sticky post it
notebook|journal planner diary
notebook-check
notebook-check-outline
notebook-edit||V
notebook-edit-outline||V
notebook-heart|favorite love
notebook-heart-outline|favorite love
notebook-minus
notebook-minus-outline
notebook-multiple|journal planner
notebook-outline|journal planner
notebook-plus
notebook-plus-outline
notebook-remove
notebook-remove-outline
notification-clear-all||g
nuke|nuclear atomic bomb
null
numeric|numbers 1 2 3 one two three 123|D
numeric-0|number zero|D
numeric-0-box|zero number|D
numeric-0-box-multiple||D
numeric-0-box-multiple-outline|zero boxes number|D
numeric-0-box-outline|zero number|D
numeric-0-circle|zero number|D
numeric-0-circle-outline|zero number|D
numeric-1|number one|D
numeric-1-box|looks one number|D
numeric-1-box-multiple||D
numeric-1-box-multiple-outline|filter one boxes number|D
numeric-1-box-outline|one number|D
numeric-1-circle|one number|D
numeric-1-circle-outline|one number|D
numeric-10||D
numeric-10-box||D
numeric-10-box-multiple||D
numeric-10-box-multiple-outline||D
numeric-10-box-outline||D
numeric-10-circle||D
numeric-10-circle-outline||D
numeric-2|number two|D
numeric-2-box|looks two number|D
numeric-2-box-multiple||D
numeric-2-box-multiple-outline|filter two boxes number|D
numeric-2-box-outline|two number|D
numeric-2-circle|two number|D
numeric-2-circle-outline|two number|D
numeric-3|number three|D
numeric-3-box|looks three number|D
numeric-3-box-multiple||D
numeric-3-box-multiple-outline|filter three boxes number|D
numeric-3-box-outline|three number|D
numeric-3-circle|three number|D
numeric-3-circle-outline|three number|D
numeric-4|number four|D
numeric-4-box|looks four number|D
numeric-4-box-multiple||D
numeric-4-box-multiple-outline|filter four boxes number|D
numeric-4-box-outline|four number|D
numeric-4-circle|four number|D
numeric-4-circle-outline|four number|D
numeric-5|number five|D
numeric-5-box|looks five number|D
numeric-5-box-multiple||D
numeric-5-box-multiple-outline|filter five boxes number|D
numeric-5-box-outline|five number|D
numeric-5-circle|five number|D
numeric-5-circle-outline|five number|D
numeric-6|number six|D
numeric-6-box|looks six number|D
numeric-6-box-multiple||D
numeric-6-box-multiple-outline|filter six boxes number|D
numeric-6-box-outline|six number|D
numeric-6-circle|six number|D
numeric-6-circle-outline|six number|D
numeric-7|number seven|D
numeric-7-box|seven number|D
numeric-7-box-multiple||D
numeric-7-box-multiple-outline|filter seven boxes number|D
numeric-7-box-outline|seven number|D
numeric-7-circle|seven number|D
numeric-7-circle-outline|seven number|D
numeric-8|number eight|D
numeric-8-box|eight number|D
numeric-8-box-multiple||D
numeric-8-box-multiple-outline|filter eight boxes number|D
numeric-8-box-outline|eight number|D
numeric-8-circle|eight number|D
numeric-8-circle-outline|eight number|D
numeric-9|number nine|D
numeric-9-box|nine number|D
numeric-9-box-multiple||D
numeric-9-box-multiple-outline|filter nine boxes number|D
numeric-9-box-outline|nine number|D
numeric-9-circle|nine number|D
numeric-9-circle-outline|nine number|D
numeric-9-plus||D
numeric-9-plus-box|nine number|D
numeric-9-plus-box-multiple||D
numeric-9-plus-box-multiple-outline|filter nine boxes number|D
numeric-9-plus-box-outline|nine number|D
numeric-9-plus-circle|nine number|D
numeric-9-plus-circle-outline|nine number|D
numeric-negative-1|decrement minus one|D
numeric-off|numbers 123 one two three|D
numeric-positive-1|increment plus one|D
nut||]
nutrition||Y
oar
ocarina||d[
ocr|optical character recognition
octagon|stop|ov
octagon-outline|stop|ov
octagram|starburst|o
octagram-edit|starburst|o
octagram-edit-outline|starburst|o
octagram-minus|starburst plus|o
octagram-minus-outline|starburst|o
octagram-outline|starburst|o
octagram-plus|starburst|o
octagram-plus-outline
octahedron||o
octahedron-off||o
offer
office-building||j
office-building-cog|settings|nj
office-building-cog-outline|settings|nj
office-building-marker|location|fj
office-building-marker-outline|location|fj
office-building-minus
office-building-minus-outline
office-building-outline||j
office-building-plus
office-building-plus-outline
office-building-remove
office-building-remove-outline
oil||I
oil-lamp|wish genie
oil-level||I
oil-temperature||I
om|religion hindu hinduism|l
omega|ohm electrical resistance
one-up|1up extra life|[
opacity
open-in-app|browser
open-in-new|external link
orbit||m
orbit-variant|camera flip|i
order-alphabetical-ascending||r
order-alphabetical-descending||r
order-bool-ascending||r
order-bool-ascending-variant|checkbox|r
order-bool-descending|checkbox|r
order-bool-descending-variant||r
order-numeric-ascending||r
order-numeric-descending||r
ornament||_
ornament-variant||_
outdoor-lamp|light|\`
overscan|fullscreen
owl||E_
pac-man||[
package|box
package-check|delivered
package-down|archive box this side
package-up|unarchive box this side
package-variant|box
package-variant-closed|box
package-variant-closed-check|delivered
package-variant-closed-minus|subtract box
package-variant-closed-plus|box add
package-variant-closed-remove|box
package-variant-minus|box subtract
package-variant-plus|box add
package-variant-remove|box
page-first|chevron left
page-last|chevron right
page-layout-body
page-layout-footer
page-layout-header
page-layout-header-footer|marginals
page-layout-sidebar-left
page-layout-sidebar-right
page-next|read more
page-next-outline|read more
page-previous
page-previous-outline
pail|bucket
pail-minus|bucket
pail-minus-outline|bucket
pail-off|bucket
pail-off-outline|bucket
pail-outline|bucket
pail-plus|bucket
pail-plus-outline|bucket
pail-remove|bucket
pail-remove-outline|bucket
palette|color lens colour paint art|OU
palette-advanced|paint|OU
palette-outline|paint|UO\\
palette-swatch|style paint material|UO
palette-swatch-outline|style paint|UO
palette-swatch-variant|style paint material|UO
palm-tree||e
pan
pan-bottom-left|down
pan-bottom-right|down
pan-down
pan-horizontal
pan-left
pan-right
pan-top-left|up
pan-top-right|up
pan-up
pan-vertical
panda|emoji emoticon|E
panorama||i
panorama-fisheye|fish eye
panorama-horizontal||i
panorama-horizontal-outline||i
panorama-outline||i
panorama-sphere|360|i
panorama-sphere-outline|360|i
panorama-variant|vr image picture 360|i
panorama-variant-outline|vr image picture 360|i
panorama-vertical||i
panorama-vertical-outline||i
panorama-wide-angle||i
panorama-wide-angle-outline||i
paper-cut-vertical
paper-roll|lavatory bathroom tissue toilet kitchen towels receipt|\`k
paper-roll-outline|lavatory bathroom tissue kitchen towels toilet receipt|\`k
paperclip|attachment vertical attach file
paperclip-check|tick attachment
paperclip-lock|attachment|a
paperclip-minus|subtract attachment
paperclip-off|attachment
paperclip-plus|add attachment
paperclip-remove|attachment
parachute||t
parachute-outline||t
paragliding|parasail paraglide|q
parking|car park local|j
party-popper|celebration|_
passport
passport-alert
passport-biometric|electronic
passport-cancel
passport-check
passport-minus
passport-plus
passport-remove
pasta|food italian spaghetti|Y
patio-heater||\`
pause||\`
pause-box||Hd
pause-box-outline||Hd
pause-circle|filled
pause-circle-outline
pause-octagon|stop
pause-octagon-outline|stop
paw|pets|Ee
paw-off||E
paw-off-outline||E
paw-outline||E
peace
peanut|allergen food allergy|YB
peanut-off|allergen food allergy|YB
peanut-off-outline|allergen food allergy|YB
peanut-outline|allergen food allergy|YB
pen||U
pen-lock||a
pen-minus
pen-off
pen-plus|add
pen-remove
pencil|edit create mode|UV
pencil-box|edit|U
pencil-box-multiple|library edit|V
pencil-box-multiple-outline|library edit|V
pencil-box-outline|edit|U
pencil-circle|edit|U
pencil-circle-outline|edit|U
pencil-lock||a
pencil-lock-outline||a
pencil-minus
pencil-minus-outline
pencil-off|edit
pencil-off-outline|edit
pencil-outline|edit create mode|UV
pencil-plus|add
pencil-plus-outline|add
pencil-remove
pencil-remove-outline
pencil-ruler|design|U
pencil-ruler-outline||U
penguin|emoji emoticon linux|E
pentagon||o
pentagon-outline||o
pentagram
percent|discount sale|bp
percent-box|discount sale|bp
percent-box-outline|discount sale|bp
percent-circle|discount sale|bp
percent-circle-outline|discount sale|bp
percent-outline|discount sale|bp
periodic-table||m
perspective-less|decrease|b
perspective-more|increase|b
ph|acid base potential of hydrogen power|m\`
phone|call local telephone|L
phone-alert||LC
phone-alert-outline||LC
phone-bluetooth|speaker telephone|L
phone-bluetooth-outline||L
phone-cancel|block|L
phone-cancel-outline||L
phone-check||L
phone-check-outline||L
phone-classic||L
phone-classic-off
phone-clock|schedule time|LR
phone-dial|keypad|L
phone-dial-outline|keypad|L
phone-forward|forwarded telephone|L
phone-forward-outline||L
phone-hangup|call end telephone|L
phone-hangup-outline||L
phone-in-talk|telephone|L
phone-in-talk-outline|telephone|L
phone-incoming|telephone|L
phone-incoming-outgoing||L
phone-incoming-outgoing-outline||L
phone-incoming-outline||L
phone-lock|telephone locked|La
phone-lock-outline||La
phone-log||L
phone-log-outline||L
phone-message||L
phone-message-outline||L
phone-minus||L
phone-minus-outline||L
phone-missed||L
phone-missed-outline||L
phone-off||L
phone-off-outline||L
phone-outgoing||L
phone-outgoing-outline||L
phone-outline|telephone call|L
phone-paused||L
phone-paused-outline||L
phone-plus|add call|L
phone-plus-outline||L
phone-refresh|redial|L
phone-refresh-outline|redial|L
phone-remove||L
phone-remove-outline||L
phone-return||L
phone-return-outline||L
phone-ring||L
phone-ring-outline||L
phone-rotate-landscape||L
phone-rotate-portrait||L
phone-settings||nL
phone-settings-outline||Ln
phone-sync|redial|L
phone-sync-outline|redial|L
phone-voip||L
pi||b
pi-box||b
piano||d
piano-off||d
pickaxe
picture-in-picture-bottom-right
picture-in-picture-bottom-right-outline
picture-in-picture-top-right
picture-in-picture-top-right-outline
pier||jw
pier-crane||wj
pig|emoji emoticon|EB
pig-variant||EB
pig-variant-outline||BE
piggy-bank||J
piggy-bank-outline||J
pill|medicine capsule drug pharmaceutical|c
pill-multiple|medicine medication drugs|c
pill-off|medicine capsule drug pharmaceutical|c
pillar|historic column
pin|keep
pin-off|keep
pin-off-outline|keep
pin-outline|keep
pine-tree|forest plant|_ejB
pine-tree-box|plant|_eB
pine-tree-fire|wildfire controlled burn|eB
pine-tree-variant||ejB
pine-tree-variant-outline||jeB
pinwheel|toys
pinwheel-outline|toys
pipe||\`
pipe-disconnected||\`
pipe-leak||\`
pipe-valve||\`
pipe-wrench|monkey|]
pirate
pistol|gun
piston||I
pitchfork||]
pizza|pizzeria local|Yj
plane-car|airport shuttle taxi airplane|tv
plane-train|airport shuttle airplane|tu
play|arrow|\`
play-box
play-box-edit-outline
play-box-lock||ya
play-box-lock-open||ya
play-box-lock-open-outline||ya
play-box-lock-outline||ya
play-box-multiple
play-box-multiple-outline
play-box-outline|slideshow
play-circle|filled
play-circle-outline
play-network|media
play-network-outline|media
play-outline
play-pause||\`
play-protected-content
play-speed
playlist-check|subscriptions add tick
playlist-edit||V
playlist-minus
playlist-music|note queue|d
playlist-music-outline|note queue|d
playlist-play
playlist-plus|add
playlist-remove
playlist-star|favorite
pliers||]
plus|add|b
plus-box|add|b
plus-box-multiple|add to photos library queue
plus-box-multiple-outline
plus-box-outline||b
plus-circle|add
plus-circle-multiple|coins
plus-circle-multiple-outline|control point duplicate circles coins
plus-circle-outline|add control point circles
plus-lock|secure|a
plus-lock-open||a
plus-minus||b
plus-minus-box||b
plus-minus-variant||b
plus-network|add
plus-network-outline|add
plus-outline
plus-thick|add bold|b
pocket
podcast
podium||q
podium-bronze|third|q
podium-gold|first|q
podium-silver|second|q
point-of-sale
pokeball||[
poker-chip|casino gambling|[
polaroid
police-badge
police-badge-outline
police-station||j
poll|bar chart report performance analytics
polo||q
pool|swimming|j\`
pool-thermometer|temperature|\`
popcorn||Y
post|blog
post-lamp|light|\`
post-outline|blog
postage-stamp
pot||Y_
pot-mix||Y_
pot-mix-outline||Y_
pot-outline||Y_
pot-steam||Y_
pot-steam-outline||Y_
pound|hashtag
pound-box|hashtag
pound-box-outline|hashtag
power|settings new shutdown|\`
power-cycle
power-off
power-on
power-plug||\`
power-plug-battery|backup|\`K
power-plug-battery-outline|backup|\`K
power-plug-off||\`
power-plug-off-outline||\`
power-plug-outline||\`
power-settings||n
power-sleep
power-socket|plug|\`
power-socket-au|plug type i cn ar nz pg australia china argentina new zealand papua guinea|\`
power-socket-ch|plug type j switzerland|\`
power-socket-de||\`
power-socket-eu|plug europe|\`
power-socket-fr||\`
power-socket-it
power-socket-jp||\`
power-socket-uk|plug type g ie hk my cy mt sg united kingdom ireland hong kong malaysia cyprus malta singapore|\`
power-socket-us|plug ca mx type b united states japan canada mexico|\`
power-standby
powershell
prescription||c
presentation
presentation-play
pretzel||Y
printer|local printshop print shop|k\`
printer-3d||k\`
printer-3d-nozzle||k
printer-3d-nozzle-alert||Ck
printer-3d-nozzle-alert-outline||Ck
printer-3d-nozzle-heat||k
printer-3d-nozzle-heat-outline||k
printer-3d-nozzle-off||k
printer-3d-nozzle-off-outline||k
printer-3d-nozzle-outline||k
printer-3d-off||k
printer-alert|warning paper jam|k\`C
printer-check||k
printer-eye|preview view|k
printer-off||k
printer-off-outline||k
printer-outline||k
printer-pos|point of sale receipt|k
printer-pos-alert|point of sale receipt|Ck
printer-pos-alert-outline|point of sale receipt|kC
printer-pos-cancel|point of sale receipt|k
printer-pos-cancel-outline|point of sale receipt|k
printer-pos-check|point of sale receipt|k
printer-pos-check-outline|point of sale receipt|k
printer-pos-cog|point of sale receipt|k
printer-pos-cog-outline|point of sale receipt|k
printer-pos-edit|point of sale receipt|k
printer-pos-edit-outline|point of sale receipt|k
printer-pos-minus|point of sale receipt|k
printer-pos-minus-outline|point of sale receipt|k
printer-pos-network|point of sale receipt|k
printer-pos-network-outline|point of sale receipt|k
printer-pos-off|point of sale receipt|k
printer-pos-off-outline|point of sale receipt|k
printer-pos-outline|point of sale receipt|k
printer-pos-pause|point of sale receipt|k
printer-pos-pause-outline|point of sale receipt|k
printer-pos-play|point of sale receipt|k
printer-pos-play-outline|point of sale receipt|k
printer-pos-plus|point of sale receipt|k
printer-pos-plus-outline|point of sale receipt|k
printer-pos-refresh|point of sale receipt|k
printer-pos-refresh-outline|point of sale receipt|k
printer-pos-remove|point of sale receipt|k
printer-pos-remove-outline|point of sale receipt|k
printer-pos-star|point of sale receipt favorite primary|k
printer-pos-star-outline|point of sale receipt|k
printer-pos-stop|point of sale receipt|k
printer-pos-stop-outline|point of sale receipt|k
printer-pos-sync|point of sale receipt|k
printer-pos-sync-outline|point of sale receipt|k
printer-pos-wrench|point of sale receipt|k
printer-pos-wrench-outline|point of sale receipt|k
printer-search|preview magnify|k
printer-settings||nk
printer-wireless||k
priority-high
priority-low
professional-hexagon
progress-alert|warning|C
progress-check|tick
progress-clock||R
progress-close
progress-download
progress-helper
progress-pencil
progress-question
progress-star
progress-star-four-points|auto
progress-tag
progress-upload
progress-wrench|spanner|]
projector||T\`
projector-off||T\`
projector-screen||T\`
projector-screen-off||\`
projector-screen-off-outline||\`
projector-screen-outline||\`
projector-screen-variant||\`
projector-screen-variant-off||\`
projector-screen-variant-off-outline||\`
projector-screen-variant-outline||\`
propane-tank
propane-tank-outline
protocol
publish
publish-off|disabled|G
pulse|vitals|c
pump
pump-off
pumpkin||_
purse
purse-outline
puzzle|extension jigsaw|[
puzzle-check||[
puzzle-check-outline||[
puzzle-edit||[V
puzzle-edit-outline||[V
puzzle-heart||[
puzzle-heart-outline||[
puzzle-minus||[
puzzle-minus-outline||[
puzzle-outline|jigsaw extension|[
puzzle-plus||[
puzzle-plus-outline||[
puzzle-remove||[
puzzle-remove-outline||[
puzzle-star|favorite|[
puzzle-star-outline|favorite|[
pyramid||o
pyramid-off||o
qrcode
qrcode-edit||V
qrcode-minus
qrcode-plus
qrcode-remove
qrcode-scan
quadcopter|drone
quality-high|hq|y
quality-low|lq
quality-medium|mq
queue-first-in-last-out
rabbit|bunny hare|Ee
rabbit-variant|bunny easter hare cruelty free|E_e
rabbit-variant-outline|easter bunny hare cruelty free|E_e
racing-helmet||q
racquetball|lacrosse squash|q
radar|track changes
radiator|heater|\`
radiator-disabled|heater|\`
radiator-off|heater|\`
radio||HT
radio-am||H
radio-fm||H
radio-handheld||T
radio-off
radio-tower
radioactive|radiation|m
radioactive-circle|radiation|m
radioactive-circle-outline|radiation|m
radioactive-off|radiation|m
radiobox-blank|radio button unchecked|Z
radiobox-indeterminate-variant|radio button intermediate|Z
radiobox-marked|radio button checked record|Z
radiology-box|x ray|c
radiology-box-outline|x ray|c
radius|circle sphere|b
radius-outline|circle sphere|b
railroad-light|crossing train level signals|u
rake||]
raspberry-pi|raspberrypi
raw||i
raw-off||i
ray-end
ray-end-arrow
ray-start
ray-start-arrow
ray-start-end
ray-start-vertex-end
ray-vertex
razor-double-edge||^]
razor-single-edge||]
read
receipt|cloth fabric swatch|J
receipt-clock|pending
receipt-clock-outline|pending
receipt-outline|cloth fabric swatch|J
receipt-send
receipt-send-outline
receipt-text||J
receipt-text-arrow-left||J
receipt-text-arrow-left-outline||J
receipt-text-arrow-right||J
receipt-text-arrow-right-outline||J
receipt-text-check||J
receipt-text-check-outline||J
receipt-text-clock||J
receipt-text-clock-outline||J
receipt-text-edit||J
receipt-text-edit-outline||J
receipt-text-minus||J
receipt-text-minus-outline||J
receipt-text-outline|invoice|J
receipt-text-plus|add|J
receipt-text-plus-outline|add|J
receipt-text-remove||J
receipt-text-remove-outline||J
receipt-text-send||J
receipt-text-send-outline||J
record|fiber manual|\`
record-circle
record-circle-outline
record-player||\`
record-rec||\`
rectangle||o
rectangle-outline||o
recycle
recycle-variant
redo|arrow
redo-variant|arrow
reflect-horizontal
reflect-vertical
refresh|loop|G
refresh-auto|start automatic stop|I
refresh-circle
regex|regular expression
registered-trademark
reiterate||G
relation-many-to-many||Q
relation-many-to-one||Q
relation-many-to-one-or-many||Q
relation-many-to-only-one||Q
relation-many-to-zero-or-many||Q
relation-many-to-zero-or-one||Q
relation-one-or-many-to-many||Q
relation-one-or-many-to-one||Q
relation-one-or-many-to-one-or-many||Q
relation-one-or-many-to-only-one||Q
relation-one-or-many-to-zero-or-many||Q
relation-one-or-many-to-zero-or-one||Q
relation-one-to-many||Q
relation-one-to-one||Q
relation-one-to-one-or-many||Q
relation-one-to-only-one||Q
relation-one-to-zero-or-many||Q
relation-one-to-zero-or-one||Q
relation-only-one-to-many||Q
relation-only-one-to-one||Q
relation-only-one-to-one-or-many||Q
relation-only-one-to-only-one||Q
relation-only-one-to-zero-or-many||Q
relation-only-one-to-zero-or-one||Q
relation-zero-or-many-to-many||Q
relation-zero-or-many-to-one||Q
relation-zero-or-many-to-one-or-many||Q
relation-zero-or-many-to-only-one||Q
relation-zero-or-many-to-zero-or-many||Q
relation-zero-or-many-to-zero-or-one||Q
relation-zero-or-one-to-many||Q
relation-zero-or-one-to-one||Q
relation-zero-or-one-to-one-or-many||Q
relation-zero-or-one-to-only-one||Q
relation-zero-or-one-to-zero-or-many||Q
relation-zero-or-one-to-zero-or-one||Q
relative-scale|image aspect ratio
reload|car engine start loop rotate clockwise|IG
reload-alert||C
reminder
remote|settings|\`
remote-desktop
remote-off
remote-tv||T
remote-tv-off||T
rename||V
rename-box||V
rename-box-outline||V
rename-outline||V
reorder-horizontal
reorder-vertical
repeat|repost|G
repeat-off
repeat-once|one
repeat-variant|twitter retweet repost|G
replay
reply||G
reply-all||G
reply-all-outline||G
reply-circle||G
reply-outline||G
reproduction||c
resistor
resistor-nodes
resize
resize-bottom-right|drag
responsive
restart
restart-alert||C
restart-off
restore|loop rotate counter clockwise|G
restore-alert||C
rewind|fast
rewind-10
rewind-15
rewind-30
rewind-45
rewind-5
rewind-60
rewind-outline
rhombus|diamond|o
rhombus-medium||o
rhombus-medium-outline||o
rhombus-outline|diamond|o
rhombus-split|collection|o
rhombus-split-outline||o
ribbon
rice||Y
rickshaw||vu
rickshaw-electric||vu
ring
rivet||]
road||v
road-variant||v
robber
robot|emoji emoticon|\`
robot-angry|emoji emoticon
robot-angry-outline|emoji emoticon
robot-confused|emoji emoticon
robot-confused-outline|emoji emoticon
robot-dead|emoji emoticon
robot-dead-outline|emoji emoticon
robot-excited|emoticon emoji
robot-excited-outline|emoji emoticon
robot-happy|emoji emoticon
robot-happy-outline|emoji emoticon
robot-industrial|autonomous assembly
robot-industrial-outline
robot-love|emoji emoticon
robot-love-outline
robot-mower|lawn|\`
robot-mower-outline|lawn|\`
robot-off|emoji emoticon
robot-off-outline
robot-outline|emoji emoticon
robot-vacuum|roomba|T\`
robot-vacuum-alert|error|C\`
robot-vacuum-off||\`
robot-vacuum-variant|neato|\`
robot-vacuum-variant-alert|error|C\`
robot-vacuum-variant-off||\`
rocket||tm
rocket-launch||mt
rocket-launch-outline||mt
rocket-outline||mt
rodent|mouse rat|E
roller-shade|blinds open window|\`
roller-shade-closed|blinds window|\`
roller-skate||q
roller-skate-off||q
rollerblade||q
rollerblade-off||q
rolodex
rolodex-outline
roman-numeral-1||D
roman-numeral-10||D
roman-numeral-2||D
roman-numeral-3||D
roman-numeral-4||D
roman-numeral-5||D
roman-numeral-6||D
roman-numeral-7||D
roman-numeral-8||D
roman-numeral-9||D
room-service|call bell
room-service-outline|call bell
rotate-360||G
rotate-3d
rotate-3d-variant|rotation
rotate-left|arrow|G
rotate-left-variant
rotate-orbit|gyro accelerometer
rotate-right|arrow|G
rotate-right-variant
rounded-corner
router
router-network
router-network-wireless||T
router-wireless
router-wireless-off
router-wireless-settings||n
routes|sign
routes-clock||R
rowing|human|qwh
rss|feed
rss-box|feed
rss-off
rug|carpet|\`
rugby|ball|q
ruler||]U
ruler-square|carpentry architecture|]U
ruler-square-compass|mason masonic freemasonry|]
run|directions human|qh
run-fast|velocity human|\`qh
rv-truck|recreational vehicle campervan|v
sack||[
sack-outline
sack-percent
safe||J
safe-square
safe-square-outline
safety-goggles|glasses|m
sail-boat|sailing|qw
sail-boat-sink|crash wreck|w
sale|discount|p
sale-outline|discount|p
satellite
satellite-uplink
satellite-variant
sausage||Y
sausage-off||Y
saw-blade||]
sawtooth-wave||H
saxophone||d
scale||Ym
scale-balance|justice legal|m
scale-bathroom||\`c
scale-off||m
scale-unbalanced
scan-helper
scanner||T
scanner-off||T
scatter-plot
scatter-plot-outline
scent|aroma fragrance smell odor
scent-off|aroma smell fragrance odor
school|graduation cap university college academic education learn
school-outline|academic cap college graduation university education learn
scissors-cutting
scooter||u
scooter-electric||u
scoreboard||q
scoreboard-outline||q
screen-rotation
screen-rotation-lock||a
screw-flat-top||]
screw-lag||]
screw-machine-flat-top||]
screw-machine-round-top||]
screw-round-top||]
screwdriver||]
script|scroll|[
script-outline|scroll|[
script-text|scroll|[
script-text-key
script-text-key-outline
script-text-outline|scroll|[
script-text-play
script-text-play-outline
sd|card storage
seal|ribbon prize award
seal-variant|ribbon prize award
search-web|globe global internet
seat|event chair accent home theater theatre|\`
seat-flat|airline
seat-flat-angled|airline
seat-individual-suite|airline
seat-legroom-extra|airline
seat-legroom-normal|airline
seat-legroom-reduced|airline
seat-outline|event chair accent home theater theatre|\`
seat-passenger
seat-recline-extra|airline
seat-recline-normal|airline
seatbelt|seat belt safety|I
security|shield uac user access control administrator
security-network|shield uac administrator
seed||BeY
seed-off||eYB
seed-off-outline||eYB
seed-outline||BeY
seed-plus|add|Be
seed-plus-outline|add|Be
seesaw|playground
segment
select
select-all
select-arrow-down
select-arrow-up
select-color|colour|O
select-compare
select-drag
select-group
select-inverse|selection invert
select-marker|location|f
select-multiple
select-multiple-marker|location|f
select-off
select-place
select-remove
select-search
selection
selection-drag
selection-ellipse
selection-ellipse-arrow-inside
selection-ellipse-remove
selection-marker|location|f
selection-multiple
selection-multiple-marker|location|f
selection-off
selection-remove
selection-search
send|paper airplane plane
send-check
send-check-outline
send-circle
send-circle-outline
send-clock||R
send-clock-outline||R
send-lock|secure|a
send-lock-outline||a
send-outline|paper airplane plane
send-variant|paper plane airplane
send-variant-clock
send-variant-clock-outline
send-variant-outline|paper airplane plane
serial-port|vga
server|storage
server-minus|remove
server-minus-outline|remove
server-network
server-network-off
server-network-outline
server-off
server-outline
server-plus|add
server-plus-outline|add
server-remove
server-security|shield
set-all|union or full outer join sql|Q
set-center|centre intersection and inner join sql|Q
set-center-right|centre outer join sql|Q
set-left|difference|Q
set-left-center|centre outer join sql|Q
set-left-right|exclusion xor|Q
set-merge
set-none|null not venn diagram|Q
set-right|difference|Q
set-split
set-square||]
set-top-box||\`
settings-helper||n
shaker|pepper fish food|Y
shaker-outline|salt fish food|Y
shape|category theme|o
shape-circle-plus|add|o
shape-outline|theme category|o
shape-oval-plus
shape-plus|add category|o
shape-plus-outline|add category|o
shape-polygon-plus|add|o
shape-rectangle-plus|add|o
shape-square-plus|add|o
shape-square-rounded-plus
share|forward|G
share-all
share-all-outline
share-circle||G
share-off|forward|G
share-off-outline|forward|G
share-outline|forward|G
share-variant
share-variant-outline
shark|jaws|E
shark-fin||E
shark-fin-outline||E
shark-off|jaws|E
sheep|emoji emoticon|EB
shield||[
shield-account|security user person alarm arm home|A\`
shield-account-outline|security user person alarm arm home|A\`
shield-account-variant||A
shield-account-variant-outline||A
shield-airplane|aeroplane plane|t
shield-airplane-outline|aeroplane plane|t
shield-alert|warning|C
shield-alert-outline|warning|C
shield-bug|antivirus
shield-bug-outline|antivirus
shield-car|security insurance|I
shield-check|verified user tick|A
shield-check-outline|tick
shield-cross|templar christianity|[l
shield-cross-outline|templar christianity|[l
shield-crown|administrator|[
shield-crown-outline|administrator|[
shield-edit||V
shield-edit-outline||V
shield-half
shield-half-full
shield-home|security house alarm arm|\`
shield-home-outline|house alarm arm|\`
shield-key
shield-key-outline
shield-link-variant
shield-link-variant-outline
shield-lock|security alarm arm away|a\`
shield-lock-open|unlocked|\`a
shield-lock-open-outline|unlocked|\`a
shield-lock-outline|alarm arm away security|a\`
shield-moon|alarm arm night|\`
shield-moon-outline|alarm arm night|\`
shield-off|security
shield-off-outline
shield-outline||[
shield-plus|add
shield-plus-outline|add
shield-refresh
shield-refresh-outline
shield-remove
shield-remove-outline
shield-search
shield-star|badge favorite
shield-star-outline|badge favorite
shield-sun|protection|{
shield-sun-outline|protection|{
shield-sword|moderator|[
shield-sword-outline|moderator|[
shield-sync
shield-sync-outline
shimmer|sparkles
ship-wheel|voyager helm|w
shipping-pallet
shoe-ballet|slippers|qM
shoe-cleat||qM
shoe-formal||M
shoe-heel||M
shoe-print|footprints
shoe-sneaker|running|qM
shopping|local mall marketplace|p
shopping-music||p
shopping-outline|local mall marketplace|p
shopping-search||p
shopping-search-outline||p
shore
shovel|gardening|]
shovel-off||]
shower|bathtub bathroom|\`
shower-head|bathroom|\`
shredder
shuffle||G
shuffle-disabled||G
shuffle-variant||G
shuriken|ninja star
sickle||]
sigma|summation|b
sigma-lower
sign-caution|barrier|v
sign-direction|milestone
sign-direction-minus|milestone
sign-direction-plus|milestone add
sign-direction-remove|milestone
sign-language
sign-language-outline
sign-pole
sign-real-estate
sign-text
sign-yield|give way|v
signal||L
signal-2g||L
signal-3g||L
signal-4g||L
signal-5g||L
signal-cellular-1||L
signal-cellular-2||L
signal-cellular-3||L
signal-cellular-outline|0|L
signal-distance-variant
signal-hspa||L
signal-hspa-plus||L
signal-off||L
signal-variant
signature||Z
signature-freehand||Z
signature-image||Z
signature-text||Z
silo|farm|B
silo-outline|farm|B
silverware|local dining restaurant menu cutlery|Y
silverware-clean|shimmer cutlery|Y
silverware-fork|cutlery|Y
silverware-fork-knife|restaurant fortnite cutlery place setting|Y
silverware-spoon|cutlery|Y
silverware-variant|cutlery|Yj
sim|card subscriber identity module identification|L
sim-alert|warning card|CL
sim-alert-outline||LC
sim-off|signal cellular no|L
sim-off-outline||L
sim-outline|card subscriber identity module identification|L
sine-wave|alternating current ac analog frequency amplitude|H
sitemap|workflow flowchart
sitemap-outline|workflow flowchart
size-l|large
size-m|medium
size-s|small
size-xl|extra large
size-xs|extra small
size-xxl|extra large
size-xxs|extra small
size-xxxl
skate|ice|q
skate-off||q
skateboard||q
skateboarding|human|qh
skew-less|decrease|b
skew-more|increase|b
ski|human|qh
ski-cross-country|nordic walking human|qh
ski-water|human|qhw
skip-backward|title previous|\`
skip-backward-outline
skip-forward|title next|\`
skip-forward-outline
skip-next||\`
skip-next-circle
skip-next-circle-outline
skip-next-outline
skip-previous||\`
skip-previous-circle
skip-previous-circle-outline
skip-previous-outline
skull||_[
skull-crossbones|jolly roger|[_
skull-crossbones-outline|jolly roger|[_
skull-outline||_[
skull-scan|x ray radiology|c
skull-scan-outline|x ray radiology|c
slash-forward|divide division|b
slash-forward-box|divide division|b
sledding|human|qh
sleep
sleep-off
slide|playground
slope-downhill
slope-uphill
slot-machine|casino gambling
slot-machine-outline|casino gambling
smart-card||A
smart-card-off||A
smart-card-off-outline||A
smart-card-outline||A
smart-card-reader||A
smart-card-reader-outline||A
smog
smoke|smog fire
smoke-detector|nest protect subwoofer|T\`
smoke-detector-alert||\`C
smoke-detector-alert-outline||\`C
smoke-detector-off||\`
smoke-detector-off-outline||\`
smoke-detector-outline||\`
smoke-detector-variant||\`
smoke-detector-variant-alert||\`C
smoke-detector-variant-off||\`
smoking|cigarette area rooms|I
smoking-off|no cigarette smoke free
smoking-pipe
smoking-pipe-off
snail|gastropod|E
snake|reptile|E
snowboard|human|qh
snowflake|power hibernate|{_I
snowflake-alert|cold snow advisory freeze|{C\`
snowflake-check|approve|{
snowflake-melt|defrost|{
snowflake-off||{
snowflake-thermometer|frost point freezing temperature|{\`
snowflake-variant||_{
snowman||_
snowmobile||uq
snowshoeing||q
soccer|football|q
soccer-field|football pitch|q
social-distance-2-meters||c
social-distance-6-feet||c
sofa|couch living room family|\`
sofa-outline|couch living room family|\`
sofa-single|loveseat love seat couch chair accent living room family|\`
sofa-single-outline|loveseat love seat couch chair accent living room family|\`
solar-panel|energy electricity|\`
solar-panel-large|energy electricity|\`
solar-power|energy electricity|\`
solar-power-variant|energy electricity|\`
solar-power-variant-outline|energy electricity|\`
soldering-iron
solid
sort||r
sort-alphabetical-ascending||r
sort-alphabetical-ascending-variant||r
sort-alphabetical-descending||r
sort-alphabetical-descending-variant||r
sort-alphabetical-variant|by alpha alphabetically|r
sort-ascending||r
sort-bool-ascending||r
sort-bool-ascending-variant|checkbox|r
sort-bool-descending||r
sort-bool-descending-variant|checkbox|r
sort-calendar-ascending|date|rR
sort-calendar-descending|date|rR
sort-clock-ascending|time|rR
sort-clock-ascending-outline|time|rR
sort-clock-descending|time|rR
sort-clock-descending-outline|time|rR
sort-descending||r
sort-numeric-ascending||r
sort-numeric-ascending-variant||r
sort-numeric-descending||r
sort-numeric-descending-variant||r
sort-numeric-variant|numerically|r
sort-reverse-variant||r
sort-variant||r
sort-variant-lock||ra
sort-variant-lock-open||ra
sort-variant-off||r
sort-variant-remove||r
soundbar|speaker bar|\`
source-branch||S
source-branch-check||S
source-branch-minus||S
source-branch-plus||S
source-branch-refresh||S
source-branch-remove||S
source-branch-sync||S
source-commit
source-commit-end
source-commit-end-local
source-commit-local
source-commit-next-local
source-commit-start
source-commit-start-next-local
source-fork||S
source-merge||S
source-pull||S
source-repository||S
source-repository-multiple|repositories|S
soy-sauce|soya|Y
soy-sauce-off
spa|flower lotus plant|e
spa-outline|flower lotus plant|e
space-invaders||[
space-station
spade||]
speaker||H\`
speaker-bluetooth||H
speaker-message|text to speech|\`H
speaker-multiple|speakers|H
speaker-off||H\`
speaker-pause||Hd
speaker-play||Hd
speaker-stop||Hd
speaker-wireless||H\`
spear|staff fishing|[
speedometer||I
speedometer-medium||I
speedometer-slow||I
spellcheck
sphere||o
sphere-off||o
spider|arachnid bug|_eE
spider-outline|arachnid|E_e
spider-thread|arachnid bug|_eE
spider-web|cobweb arachnid|_
spirit-level||]
spoon-sugar||Y
spotlight||\`
spotlight-beam||\`
spray|paint aerosol|BUO
spray-bottle|cleaning
sprinkler|irrigation|\`B
sprinkler-fire|mist mister head|\`B
sprinkler-variant|irrigation|\`B
sprout|seedling plant ecology environment|Be
sprout-outline|seedling plant ecology environment|Be
square||o
square-circle|vegetarian lacto|Y
square-circle-outline
square-edit-outline||V
square-medium||o
square-medium-outline||o
square-off
square-off-outline
square-opacity|transparent|Uo
square-outline||o
square-root||b
square-root-box
square-rounded
square-rounded-badge|app push notification|og
square-rounded-badge-outline|app push notification|og
square-rounded-outline
square-small|bullet
square-wave||H
squeegee
ssh
stadium|arena|qj
stadium-outline|arena|qj
stadium-variant|arena|jq
stairs||u
stairs-box
stairs-down||u
stairs-up||u
stamper
standard-definition||y
star|grade rate favorite|o
star-box|favorite
star-box-multiple|favorite
star-box-multiple-outline|favorite
star-box-outline|favorite
star-check|favorite|o
star-check-outline|favorite|o
star-circle|stars favorite|o
star-circle-outline|feature highlight favorite|o
star-cog|favorite|n
star-cog-outline|favorite|n
star-crescent|islam religion islamic muslim|l
star-david|jewish religion judaic judaism magen|l
star-face|favorite emoji emoticon|[
star-four-points||o
star-four-points-box|auto|o
star-four-points-box-outline|auto|o
star-four-points-circle|auto|o
star-four-points-circle-outline|auto|o
star-four-points-outline||o
star-four-points-small||o
star-half|favorite|o
star-half-full|favorite
star-minus|favorite|o
star-minus-outline|favorite|o
star-off|favorite
star-off-outline|favorite
star-outline|border favorite|o
star-plus|favorite add|o
star-plus-outline|add favorite|o
star-remove|favorite|o
star-remove-outline|favorite|o
star-settings|favorite|n
star-settings-outline|favorite|n
star-shooting|favorite
star-shooting-outline|favorite
star-three-points||o
star-three-points-outline||o
state-machine
steering|search hands free|I
steering-off|search hands free|I
step-backward
step-backward-2|frame
step-forward
step-forward-2|frame
stethoscope||c
sticker
sticker-alert||C
sticker-alert-outline||C
sticker-check
sticker-check-outline
sticker-circle-outline
sticker-emoji||W
sticker-minus
sticker-minus-outline
sticker-outline
sticker-plus
sticker-plus-outline
sticker-remove
sticker-remove-outline
sticker-text
sticker-text-outline
stocking||_
stomach||c
stool
stool-outline
stop
stop-circle
stop-circle-outline
storage-tank|propane gas
storage-tank-outline|propane gas
store|shop mall directory|jp
store-24-hour|local convenience shop|jp
store-alert|shop|jpC
store-alert-outline|shop|jpC
store-check|shop complete|pj
store-check-outline|shop complete|pj
store-clock|schedule hours shop time|jp
store-clock-outline|shop hours time schedule|jpR
store-cog|settings shop|jpn
store-cog-outline|settings shop|jpn
store-edit|shop|jpV
store-edit-outline|shop|jpV
store-marker|location shop|jpf
store-marker-outline|location shop|jpf
store-minus|shop|jp
store-minus-outline|shop|jp
store-off|shop|jp
store-off-outline|shop|jp
store-outline|shop mall directory|jp
store-plus|shop|jp
store-plus-outline|shop|jp
store-remove|shop delete|jp
store-remove-outline|shop delete|jp
store-search|shop find locator look up|jp
store-search-outline|find shop locator look up|jp
store-settings|shop|jpn
store-settings-outline|shop|jpn
storefront|awning|j
storefront-check
storefront-check-outline
storefront-edit||V
storefront-edit-outline||V
storefront-minus
storefront-minus-outline
storefront-outline|awning|pj
storefront-plus
storefront-plus-outline
storefront-remove
storefront-remove-outline
stove|cooker oven|Y\`
strategy|football play|q
stretch-to-page||rG
stretch-to-page-outline||rG
string-lights|italian christmas fairy|\`
string-lights-off|italian christmas fairy|\`
subdirectory-arrow-left||G
subdirectory-arrow-right||G
submarine
subtitles
subtitles-outline
subway|metro tube underground|u
subway-alert-variant|warning|Cu
subway-variant|metro tube underground directions transit|u
summit|peak
sun-angle|solar|{
sun-angle-outline|solar|{
sun-clock|schedule time of day|{\`
sun-clock-outline|schedule time of day|{\`R
sun-compass|azimuth solar asimuth|{\`f
sun-snowflake|hot cold heat cool|{\`
sun-snowflake-variant|hot cold heat cool|\`{
sun-thermometer|heat index temperature day external outdoor|{\`
sun-thermometer-outline|external temperature outside heat index day|\`{
sun-wireless|weather illuminance uv ray ultraviolet|\`{
sun-wireless-outline|weather illuminance uv ray ultraviolet|\`{
sunglasses||M
surfing
surround-sound||H
surround-sound-2-0|stereo|H
surround-sound-2-1
surround-sound-3-1||H
surround-sound-5-1||H
surround-sound-5-1-2
surround-sound-7-1||H
swap-horizontal|arrow left right transfer exchange switch|G
swap-horizontal-bold|arrow left right|G
swap-horizontal-circle||G
swap-horizontal-circle-outline||G
swap-horizontal-hidden||G
swap-horizontal-variant||G
swap-vertical|import export arrow up down|G
swap-vertical-bold|arrow up down import export|G
swap-vertical-circle||G
swap-vertical-circle-outline||G
swap-vertical-variant|calls|G
swim||q
switch
sword||[
sword-cross||[
syllabary-hangul|writing system|D
syllabary-hiragana|writing system|D
syllabary-katakana|writing system|D
syllabary-katakana-halfwidth|writing system half width|D
symbol
synagogue|shul temple jewish|jl
synagogue-outline|temple shul jewish|jl
sync|loop counterclockwise arrows circular circle
sync-alert|warning problem|C
sync-circle
sync-off|disabled
tab
tab-minus
tab-plus|add
tab-remove
tab-search|find
tab-unselected
table||r
table-account|user|A
table-alert||C
table-arrow-down|download
table-arrow-left|import
table-arrow-right|share export
table-arrow-up|upload
table-border||r
table-cancel
table-chair|restaurant kitchen dining room|\`
table-check
table-clock||R
table-cog|settings|n
table-column||r
table-column-plus-after|add|r
table-column-plus-before|add|r
table-column-remove||r
table-column-width||r
table-edit||Vr
table-eye
table-eye-off
table-filter
table-furniture|kitchen dining room|\`
table-headers-eye
table-headers-eye-off
table-heart|favorite
table-key
table-large||r\\
table-large-plus|add|r\\
table-large-remove||r\\
table-lock||a
table-merge-cells||r
table-minus
table-multiple
table-network
table-of-contents|toc
table-off
table-picnic
table-pivot||r
table-plus|add|r
table-question|help
table-refresh
table-remove||r
table-row||r
table-row-height||r
table-row-plus-after|add|r
table-row-plus-before|add|r
table-row-remove||r
table-search
table-settings||n
table-split-cell||r
table-star|favorite
table-sync
table-tennis|ping pong whiff whaff|q
tablet||T
tablet-cellphone|mobile devices phone smartphone|LT
tablet-dashboard||T
taco||Y
tag|local offer
tag-arrow-down
tag-arrow-down-outline
tag-arrow-left
tag-arrow-left-outline
tag-arrow-right
tag-arrow-right-outline
tag-arrow-up
tag-arrow-up-outline
tag-check|approve
tag-check-outline|approve
tag-edit
tag-edit-outline
tag-faces|emoji emoticon
tag-heart|loyalty
tag-heart-outline
tag-hidden
tag-minus
tag-minus-outline
tag-multiple|tags
tag-multiple-outline
tag-off
tag-off-outline
tag-outline
tag-plus|add
tag-plus-outline
tag-remove
tag-remove-outline
tag-search|find
tag-search-outline|find
tag-text
tag-text-outline
tally-mark-1|counting one|b
tally-mark-2|counting two|b
tally-mark-3|counting three|b
tally-mark-4|counting four|b
tally-mark-5|counting five|b
tangram|puzzle|[
tank
tanker-truck|fuel oil water|v
tape-drive
tape-measure|measuring|]
target|registration mark
target-account|crosshairs user|A
target-variant|registration mark
taxi|local cab|vf
tea||Y
tea-outline||Y
teddy-bear|child toy children kids room childrens play|_\`
telescope||m
television|tv|T\`
television-ambient-light||\`
television-box|tv guide
television-classic|tv|T\`
television-classic-off|tv|T\`
television-guide||T\`
television-off|tv|T\`
television-pause||T
television-play||T
television-shimmer|clean|T
television-speaker||Hy
television-speaker-off||Hy
television-stop||T
temperature-celsius|centigrade|{
temperature-fahrenheit||{
temperature-kelvin||{
temple-buddhist||jl
temple-buddhist-outline||jl
temple-hindu||jl
temple-hindu-outline||jl
tennis|racquet racket|q
tennis-ball||q
tennis-ball-outline||q
tent|camping holiday
terrain||e
test-tube||m
test-tube-empty||m
test-tube-off||m
text|notes|r
text-account|biography user|A
text-box|drive document file|X
text-box-check|file document tick|X
text-box-check-outline|file document tick|X
text-box-edit||XV
text-box-edit-outline||XV
text-box-minus|file document|X
text-box-minus-outline|file document|X
text-box-multiple|file document boxes|X
text-box-multiple-outline|file document boxes|X
text-box-outline|file document|X
text-box-plus|file document|X
text-box-plus-outline|file document|X
text-box-remove|file document|X
text-box-remove-outline|file document|X
text-box-search|file document|X
text-box-search-outline|file document|X
text-long|subject
text-recognition
text-search|notes
text-search-variant|notes
text-shadow
text-short
texture
texture-box|surface area|b
theater|cinema theatre|j\`
theme-light-dark|sun moon stars|{
thermometer|temperature|{\`I
thermometer-alert|warning temperature|\`{C
thermometer-auto|temperature|\`{
thermometer-bluetooth|temperature|{\`I
thermometer-check|approve temperature|{\`
thermometer-chevron-down|temperature decrease|\`{
thermometer-chevron-up|temperature increase|\`{
thermometer-high|temperature|\`{
thermometer-lines|temperature|{\`
thermometer-low|temperature|\`{
thermometer-minus|temperature decrease|\`{
thermometer-off|temperature|{\`
thermometer-plus|add increase temperature|\`{
thermometer-probe
thermometer-probe-off
thermometer-water|dew point temperature boiling|{\`
thermostat|nest|T\`
thermostat-auto||\`
thermostat-box||\`T
thermostat-box-auto||\`
thermostat-cog
thought-bubble|comic thinking
thought-bubble-outline|comic thinking think
thumb-down|dislike thumbs
thumb-down-outline|dislike thumbs
thumb-up|like thumbs
thumb-up-outline|like thumbs
thumbs-up-down|like dislike
thumbs-up-down-outline|like dislike
ticket|local activity play attraction
ticket-account|user|A
ticket-confirmation|number
ticket-confirmation-outline|number
ticket-outline
ticket-percent|coupon voucher
ticket-percent-outline|coupon voucher
tie||M
tilde
tilde-off
timelapse||R
timeline
timeline-alert||C
timeline-alert-outline||C
timeline-check
timeline-check-outline
timeline-clock||R
timeline-clock-outline||R
timeline-minus
timeline-minus-outline
timeline-outline
timeline-plus
timeline-plus-outline
timeline-question|help
timeline-question-outline|help
timeline-remove
timeline-remove-outline
timeline-text
timeline-text-outline
timer|stopwatch|qR
timer-10|ten|R
timer-3|three|R
timer-alert|stopwatch|RC
timer-alert-outline|stopwatch|RC
timer-cancel|stopwatch|R
timer-cancel-outline|stopwatch|R
timer-check|stopwatch tick|R
timer-check-outline|tick stopwatch|R
timer-cog|settings|Rn
timer-cog-outline|settings|Rn
timer-edit|stopwatch|RV
timer-edit-outline|stopwatch|RV
timer-lock|stopwatch secure|Ra
timer-lock-open|stopwatch|Ra
timer-lock-open-outline|stopwatch|Ra
timer-lock-outline|stopwatch secure|Ra
timer-marker|stopwatch location|Rf
timer-marker-outline|stopwatch location|Rf
timer-minus|subtract stopwatch|R
timer-minus-outline|subtract stopwatch|R
timer-music|stopwatch|Rd
timer-music-outline|stopwatch|Rd
timer-off|stopwatch|R
timer-off-outline|stopwatch|R
timer-outline|stopwatch|Rq
timer-pause|stopwatch|R
timer-pause-outline|stopwatch|R
timer-play|start stopwatch|R
timer-play-outline|start stopwatch|R
timer-plus|add stopwatch|R
timer-plus-outline|add stopwatch|R
timer-refresh|stopwatch|R
timer-refresh-outline|stopwatch|R
timer-remove|stopwatch|R
timer-remove-outline|stopwatch|R
timer-sand|hourglass|R
timer-sand-complete|hourglass|R
timer-sand-empty|hourglass|R
timer-sand-full|hourglass|R
timer-sand-paused|hourglass|R
timer-settings||Rn
timer-settings-outline||Rn
timer-star|favorite stopwatch|R
timer-star-outline|favorite stopwatch|R
timer-stop|stopwatch|R
timer-stop-outline|stopwatch|R
timer-sync|stopwatch|R
timer-sync-outline|stopwatch|R
timetable||R
tire|tyre wheel|IB
toaster||\`
toaster-off||\`
toaster-oven||\`Y
toggle-switch
toggle-switch-off
toggle-switch-off-outline
toggle-switch-outline
toggle-switch-variant|light on|\`
toggle-switch-variant-off|light rocker|\`
toilet|bathroom lavatory bidet|\`
toolbox||]
toolbox-outline|service|]
tools|wrench screwdriver|]
tooltip||s
tooltip-account|user person location|As
tooltip-cellphone|location gps find my phone|Ls
tooltip-check||s
tooltip-check-outline||s
tooltip-edit||sV
tooltip-edit-outline||Vs
tooltip-image||s
tooltip-image-outline||s
tooltip-minus||s
tooltip-minus-outline||s
tooltip-outline||s
tooltip-plus|add|s
tooltip-plus-outline|add|s
tooltip-question|help|s
tooltip-question-outline|help|s
tooltip-remove||s
tooltip-remove-outline||s
tooltip-text||s
tooltip-text-outline||s
tooth|dentist|c
tooth-outline||c
toothbrush|dentist oral hygiene|c
toothbrush-electric|dentist oral hygiene|c
toothbrush-paste|dentist oral hygiene|c
torch|olympics|q
tortoise|turtle reptile|E
toslink|optical audio|H
touch-text-outline
tournament|bracket|[q
tow-truck|auto towing|v
tower-beach
tower-fire
town-hall|school|j
toy-brick|lego plugin extension
toy-brick-marker|lego plugin extension location|f
toy-brick-marker-outline|extension lego location plugin|f
toy-brick-minus|lego plugin extension
toy-brick-minus-outline|lego plugin extension
toy-brick-outline|lego plugin extension
toy-brick-plus|lego plugin extension
toy-brick-plus-outline|lego plugin extension
toy-brick-remove|lego plugin extension
toy-brick-remove-outline|lego plugin extension
toy-brick-search|lego plugin extension
toy-brick-search-outline|lego plugin extension
track-light||\`
track-light-off
trackpad
trackpad-lock||a
tractor|farm|Bv
tractor-variant|agriculture|B
trademark|tm
traffic-cone||v
traffic-light|signal stop|v
traffic-light-outline|signal stop|v
train|directions railway locomotive railroad|fu
train-bus
train-car|commute transportation travel|u
train-car-autorack||u
train-car-box||u
train-car-box-full||u
train-car-box-open||u
train-car-caboose||u
train-car-centerbeam||u
train-car-centerbeam-full||u
train-car-container||u
train-car-flatbed||u
train-car-flatbed-car||u
train-car-flatbed-tank||u
train-car-gondola||u
train-car-gondola-full||u
train-car-hopper||u
train-car-hopper-covered||u
train-car-hopper-full||u
train-car-intermodal||u
train-car-passenger||u
train-car-passenger-door||u
train-car-passenger-door-open||u
train-car-passenger-variant||u
train-car-tank||u
train-variant|locomotive railroad|u
tram||fu
tram-side||u
transcribe
transcribe-close
transfer||J
transfer-down||G
transfer-left||G
transfer-right||G
transfer-up||G
transit-connection||uf
transit-connection-horizontal||u
transit-connection-variant||uf
transit-detour||uf
transit-skip||u
transit-transfer|within a station|uf
transition|animation motion translate
transition-masked|transitions
translate|language
translate-off
translate-variant|spoken language|S
transmission-tower|pylon powerline electricity energy power grid|\`
transmission-tower-export|power from grid energy electricity|\`
transmission-tower-import|power to grid energy electricity return|\`
transmission-tower-off|powerline pylon grid|\`
trash-can|delete rubbish bin trashcan garbage
trash-can-outline|delete rubbish bin trashcan garbage
tray|queue printer inbox
tray-alert|queue printer inbox|C
tray-arrow-down|download|G
tray-arrow-up|upload|G
tray-full|queue printer inbox
tray-minus|queue printer inbox
tray-plus|queue printer inbox
tray-remove|queue printer inbox
treasure-chest|jewelry box jewel case|[pa
treasure-chest-outline|jewel case jewelry box|[ap
tree|plant|eB
tree-outline|plant|eB
trending-down
trending-neutral|flat
trending-up
triangle||o
triangle-down||o
triangle-down-outline||o
triangle-outline||o
triangle-small-down|trending variant|o
triangle-small-up|trending variant|o
triangle-wave||H
triforce|zelda|[
trophy|achievement|q
trophy-award|achievement|q
trophy-broken||q
trophy-outline|achievement|q
trophy-variant|achievement|q
trophy-variant-outline|achievement|q
truck|lorry local shipping courier|v
truck-alert|error|vC
truck-alert-outline|error|vC
truck-cargo-container|shipping|v
truck-check|tick lorry courier|v
truck-check-outline||v
truck-delivery|lorry|v
truck-delivery-outline||v
truck-fast|lorry courier|v
truck-fast-outline||v
truck-flatbed|tow|Iv
truck-minus|subtract|v
truck-minus-outline|subtract|v
truck-off-road||u
truck-off-road-off||u
truck-outline||v
truck-plus|add|vc
truck-plus-outline|add|vc
truck-remove||v
truck-remove-outline||v
truck-snowflake|refrigerator freezer|v
truck-trailer||v
trumpet||d
tshirt-crew|t shirt|M
tshirt-crew-outline|t shirt|M
tshirt-v|t shirt|M
tshirt-v-outline|t shirt|M
tsunami||e{
tumble-dryer|laundry room|\`
tumble-dryer-alert|laundry room|\`C
tumble-dryer-off|laundry room|\`
tune|mixer settings equaliser|nH
tune-variant|settings equalizer slider|Hn
tune-vertical|equaliser instant mix settings mixer|nH
tune-vertical-variant|settings equalizer slider|Hn
tunnel||vu
tunnel-outline||vu
turbine|jet engine wind|t
turkey|thanksgiving|E_B
turnstile
turnstile-outline
turtle|reptile|E
two-factor-authentication
typewriter
ufo|unidentified flying object alien
ufo-outline|unidentified flying object alien
ultra-high-definition|uhd|y
umbrella||{
umbrella-beach||{
umbrella-beach-outline||{
umbrella-closed||{
umbrella-closed-outline||{
umbrella-closed-variant||{
umbrella-outline||{
underwear-outline|briefs|M
undo|arrow
undo-variant|arrow
unfold-less-horizontal|chevron down up collapse
unfold-less-vertical|chevron right left collapse
unfold-more-horizontal|chevron up down expand
unfold-more-vertical|chevron left right expand
ungroup
unicorn|fantasy|E
unicorn-variant|fantasy|E
unicycle||qu
update|clockwise clock arrow|R
upload|file
upload-box
upload-box-outline
upload-circle
upload-circle-outline||X
upload-lock||a
upload-lock-outline||a
upload-multiple|uploads
upload-multiple-outline
upload-network
upload-network-outline
upload-off
upload-off-outline
upload-outline|file
usb
usb-c-port
usb-flash-drive
usb-flash-drive-outline
usb-port
vacuum|cleaner|\`
vacuum-outline|cleaner|\`
valve||\`
valve-closed||\`
valve-open||\`
van-passenger||v
van-utility|candy|v
vanish
vanish-quarter
vanity-light||\`
variable||Sb
variable-box||S
vector-arrange-above||xF\\
vector-arrange-below||xF\\
vector-bezier||x
vector-circle||x\\
vector-circle-variant||x
vector-combine||x\\
vector-curve|bezier|x\\
vector-difference||x\\
vector-difference-ab||x\\
vector-difference-ba||x\\
vector-ellipse||x\\
vector-intersection||x\\
vector-line||x\\
vector-link||x\\
vector-point||x
vector-point-edit||xV
vector-point-minus||x
vector-point-plus|add|x
vector-point-select||x\\
vector-polygon||x\\
vector-polygon-variant||x
vector-polyline||x\\
vector-polyline-edit||V
vector-polyline-minus
vector-polyline-plus
vector-polyline-remove
vector-radius||x\\
vector-rectangle||x\\
vector-selection||x\\
vector-square|mdi|x\\
vector-square-close||x
vector-square-edit||xV
vector-square-minus|subtract|x
vector-square-open||x
vector-square-plus|add|x
vector-square-remove|delete|x
vector-triangle||x\\
vector-union||x\\
vhs|video home system cassette tape|y
vibrate|vibration
vibrate-off
video|videocam|y\`
video-2d||y
video-3d||y
video-3d-off||y
video-3d-variant||y
video-4k-box||y
video-account|user|Ay
video-box||y
video-box-off||y
video-check||y
video-check-outline||y
video-high-definition||y
video-image||y
video-input-antenna|settings|y
video-input-component|composite settings ypbpr rca|y
video-input-hdmi|settings|y
video-input-scart||y
video-input-svideo|settings|y
video-marker|location|yf
video-marker-outline|location|yf
video-minus|remove|y
video-minus-outline||y
video-off|videocam|y\`
video-off-outline|videocam|y
video-outline|videocam|y
video-plus|call add|y
video-plus-outline||y
video-stabilization|stabilisation|y
video-standard-definition|sd quality|y
video-switch||y
video-switch-outline||y
video-vintage|film classic|y
video-wireless||y
video-wireless-outline||y
view-agenda||z
view-agenda-outline||z
view-array||z
view-array-outline||z
view-carousel||z
view-carousel-outline||z
view-column||z
view-column-outline||z
view-comfy||z
view-comfy-outline||z
view-compact||z
view-compact-outline||z
view-dashboard||z
view-dashboard-edit||zV
view-dashboard-edit-outline||zV
view-dashboard-outline||z
view-dashboard-variant||z
view-dashboard-variant-outline||z
view-day||z
view-day-outline||z
view-gallery||z
view-gallery-outline||z
view-grid||z
view-grid-compact
view-grid-outline||z
view-grid-plus|add|z
view-grid-plus-outline||z
view-headline||z
view-list||z
view-list-outline||z
view-module||z
view-module-outline||z
view-parallel||z
view-parallel-outline||z
view-quilt||z
view-quilt-outline||z
view-sequential||z
view-sequential-outline||z
view-split-horizontal||z
view-split-vertical||z
view-stream||z
view-stream-outline||z
view-week||z
view-week-outline||z
violin||d
virtual-reality|vr
virus||mc
virus-off||m
virus-off-outline||m
virus-outline||mc
voicemail
volcano|eruption|e
volcano-outline|eruption|e
volleyball||q
volume-equal||H
volume-high|audio speaker speakerphone|H\`L
volume-low|audio speaker|H\`L
volume-medium|audio speaker|H\`L
volume-minus|decrease|H\`L
volume-mute||HL
volume-off|mute audio speaker speakerphone|H\`L
volume-plus|increase|H\`L
volume-source||LH
volume-variant-off||HL
volume-vibrate||LH
vote|how to
vote-outline|how to
vpn|virtual private network
walk|directions walker walking human|quh
wall|bricks
wall-fire|firewall|T
wall-sconce||\`
wall-sconce-flat|ceiling light pot|\`
wall-sconce-flat-outline||\`
wall-sconce-flat-variant|pot light|\`
wall-sconce-flat-variant-outline||\`
wall-sconce-outline||\`
wall-sconce-round|pot light|\`
wall-sconce-round-outline||\`
wall-sconce-round-variant|pot light|\`
wall-sconce-round-variant-outline||\`
wallet|account balance|PJ
wallet-bifold||PJ
wallet-bifold-outline||JP
wallet-giftcard|card redeem|pJ
wallet-membership|card
wallet-outline|account balance|PJ
wallet-plus|add|J
wallet-plus-outline|add|J
wallet-travel|card
wallpaper
wan|wide area network
wardrobe|closet|\`
wardrobe-outline|closet|\`
warehouse||j
washing-machine|laundrette local laundry service room washer|\`
washing-machine-alert|laundry room washer|\`C
washing-machine-off|laundry room washer|\`
watch||T
watch-export||T
watch-export-variant||T
watch-import||T
watch-import-variant||T
watch-variant||T
watch-vibrate||T
watch-vibrate-off||T
water|drop blood trans fat ink|\`^Y{B
water-alert|drop blood ink|CB
water-alert-outline|drop blood ink|CB
water-boiler|heater gas electric|\`
water-boiler-alert|heater error|\`C
water-boiler-auto|heater|\`
water-boiler-off|heater|\`
water-check|drop blood ink
water-check-outline|drop blood ink
water-circle|drop blood ink|\`
water-minus|drop blood ink
water-minus-outline|drop blood ink
water-off|format color reset trans fat blood ink
water-off-outline|drop blood trans fat ink
water-opacity|transparent saver blood oil drop|\`U{
water-outline|drop blood ink|\`{
water-percent|humidity ink|{\`e
water-percent-alert|humidity ink|Ce
water-plus|drop blood ink
water-plus-outline|drop blood ink
water-polo||q
water-pump|tap kitchen faucet|B\`
water-pump-off|tap kitchen faucet|B\`
water-remove|drop blood ink
water-remove-outline|drop blood ink
water-sync|recycle reuse|B
water-thermometer|boil point temperature dew|{\`
water-thermometer-outline|dew point temperature boil|{\`
water-well
water-well-outline
waterfall||\`e
watering-can|pot|B
watering-can-outline|pot|B
watermark|branding
wave|water|w
wave-arrow-down
wave-arrow-up
wave-undercurrent
waveform||H
waves|ocean lake flood water|{wB
waves-arrow-left|tide in water flow|e{
waves-arrow-right|tide out water flow|e{
waves-arrow-up|water evaporation humidity sea level rise ocean climate change|e{
weather-cloudy||{NB
weather-cloudy-alert||{CN
weather-cloudy-arrow-right||{N
weather-cloudy-clock|history time date|{N
weather-dust|storm windy|{B
weather-fog|mist|{B
weather-hail||{B
weather-hazy||{B
weather-hurricane|cyclone|{eB
weather-hurricane-outline|cyclone|{eB
weather-lightning|storm thunder flash|{B
weather-lightning-rainy|thunder storm|{
weather-moonset||{
weather-moonset-down||{
weather-moonset-up|moonrise|{
weather-night|moon and stars sky outline|{_
weather-night-partly-cloudy||{N
weather-partly-cloudy|partlycloudy|{N
weather-partly-lightning||{
weather-partly-rainy||{
weather-partly-snowy||{
weather-partly-snowy-rainy||{
weather-pouring|heavy rain|{B
weather-rainy|drizzle spitting|{B
weather-snowy||{
weather-snowy-heavy|flurries|{
weather-snowy-rainy|sleet|{
weather-sunny||{
weather-sunny-alert|heat advisory sun|{C\`
weather-sunny-off||{
weather-sunset||{
weather-sunset-down||{
weather-sunset-up|sunrise|{
weather-tornado||{
weather-windy||{
weather-windy-variant||{
web|language globe internet world wide|\\
web-box|language globe internet|\\
web-cancel
web-check
web-clock||R
web-minus
web-off
web-plus
web-refresh
web-remove
web-sync
webcam|web camera|y\`
webcam-off
webhook
weight
weight-gram
weight-kilogram|kg
weight-lifter|crossfit gym fitness center human barbell|qh
weight-pound|lb
wheel-barrow||]
wheelchair|accessible isa international symbol of access|ch
wheelchair-accessibility|accessible|c
whistle||q
whistle-outline||q
white-balance-auto|wb|i
white-balance-incandescent|wb|i
white-balance-iridescent|wb|i
white-balance-sunny|wb|i{
widgets
widgets-outline
wifi
wifi-alert||C
wifi-arrow-down
wifi-arrow-left
wifi-arrow-left-right
wifi-arrow-right
wifi-arrow-up
wifi-arrow-up-down
wifi-cancel
wifi-check
wifi-cog||n
wifi-lock||a
wifi-lock-open||a
wifi-marker|location|f
wifi-minus
wifi-off
wifi-plus
wifi-refresh
wifi-remove
wifi-settings||n
wifi-star|favourite network favorite
wifi-strength-1
wifi-strength-1-alert|warning|C
wifi-strength-1-lock||a
wifi-strength-1-lock-open||a
wifi-strength-2
wifi-strength-2-alert|warning|C
wifi-strength-2-lock||a
wifi-strength-2-lock-open||a
wifi-strength-3
wifi-strength-3-alert|warning|C
wifi-strength-3-lock||a
wifi-strength-3-lock-open||a
wifi-strength-4
wifi-strength-4-alert|warning|C
wifi-strength-4-lock||a
wifi-strength-4-lock-open||a
wifi-strength-alert-outline|warning 0|C
wifi-strength-lock-open-outline||a
wifi-strength-lock-outline|0|a
wifi-strength-off
wifi-strength-off-outline
wifi-strength-outline|0
wifi-sync
wind-power|energy electricity|\`
wind-power-outline|energy electricity|\`
wind-turbine|power electricity|\`
wind-turbine-alert|power warning|\`C
wind-turbine-check|power success|\`
window-close|cancel
window-closed||\`
window-closed-variant||\`
window-maximize
window-minimize
window-open||\`
window-open-variant||\`
window-restore
window-shutter||\`
window-shutter-alert||\`C
window-shutter-auto||\`
window-shutter-cog|settings|\`n
window-shutter-open||\`
window-shutter-settings||\`n
windsock||{
wiper
wiper-wash|fluid washer|I
wiper-wash-alert|fluid washer low|CI
wizard-hat||M[
wrap
wrap-disabled|unwrap
wrench|build spanner|]
wrench-check
wrench-check-outline
wrench-clock|scheduled maintenance time tool|R]
wrench-clock-outline||R
wrench-cog|settings|n
wrench-cog-outline|settings|n
wrench-outline|build spanner|]
xml|code|S
yeast
yin-yang|taoism
yoga||q
yurt
zip-box|compressed file|X
zip-box-outline|compressed file|X
zip-disk
zodiac-aquarius|horoscope
zodiac-aries|horoscope
zodiac-cancer|horoscope
zodiac-capricorn|horoscope
zodiac-gemini|horoscope
zodiac-leo|horoscope
zodiac-libra|horoscope
zodiac-pisces|horoscope
zodiac-sagittarius|horoscope
zodiac-scorpio|horoscope
zodiac-taurus|horoscope
zodiac-virgo|horoscope`;var rs=null,Lc=()=>rs||(rs=as.split(`
`).map(t=>{let[e,i="",o=""]=t.split("|");return{n:e,w:`${e} ${i} ${[...o].map(r=>os[r.charCodeAt(0)-65]||"").join(" ")}`.toLowerCase()}})),Ic=["home-outline","sofa-outline","bed-outline","silverware-fork-knife","stove","shower","toilet","desk","garage","flower-outline","lightbulb-outline","lightbulb-group-outline","ceiling-light-outline","floor-lamp-outline","lamp-outline","led-strip-variant","string-lights","wall-sconce-outline","power-socket-eu","power-plug-outline","toggle-switch-outline","fan","air-conditioner","radiator","thermometer","thermostat","water-percent","air-filter","television","speaker","music","cast","movie-open-outline","gamepad-variant-outline","book-open-variant","palette-outline","washing-machine","tumble-dryer","dishwasher","fridge-outline","coffee-maker-outline","kettle-outline","microwave","robot-vacuum","door","door-open","window-closed-variant","window-open-variant","window-shutter","blinds","gate","lock-outline","lock-open-variant-outline","doorbell","shield-home-outline","cctv","motion-sensor","smoke-detector-variant","water-alert-outline","battery-outline","lightning-bolt","solar-power-variant-outline","fire","car-outline","ev-station","trash-can-outline","recycle","calendar-blank-outline","clock-outline","alarm","bell-outline","account-outline","account-group-outline","dog","cat","sprinkler-variant","weather-partly-cloudy","weather-night","sleep","information-outline","alert-circle-outline","check-circle-outline","star-outline","heart-outline","cog-outline","wifi","router-wireless","printer-outline","text"],Bc={lamp:"lamp light bulb",tv:"television",film:"movie",oven:"stove oven",gas:"gas fire",plant:"flower sprout",camera:"cctv camera",alarm:"alarm shield",person:"account person",baby:"baby child"},jo=240,ls=t=>{t=String(t||"").toLowerCase().replace(/^(mdi|hacasa):/,"").trim();let e=t.split(/[\s_-]+/).filter(Boolean);return{q:t,words:e,joined:e.join("-"),alts:e.map(i=>[i,...(Bc[i]||"").split(" ").filter(Boolean)])}},To=(t,{joined:e,words:i})=>t===e?0:t.startsWith(e)?1:t.includes(e)?2:i.every(o=>t.includes(o))?3:4;function Rc(t){let e=Lc(),i=ls(t);if(!i.q){let r=new Set(e.map(a=>a.n));return{list:Ic.filter(a=>r.has(a)),total:e.length,popular:!0}}let o=[];for(let r of e)i.alts.every(a=>a.some(s=>r.w.includes(s)))&&o.push([To(r.n,i),r.n]);return o.sort((r,a)=>r[0]-a[0]||r[1].length-a[1].length||r[1].localeCompare(a[1])),{list:o.slice(0,jo).map(r=>r[1]),total:o.length}}var qc=["close","menu","search","increase","decrease"],Hc={hacasa:"logo house home",lamp:"light table",pendent:"light ceiling hanging",bulb:"light lightbulb",bulb_group:"light lightbulb group",ceiling:"light",floor_lamp:"light lamp standing",led_strip:"light led strip",spot:"light spotlight downlight",wall_light:"light lamp sconce",electric:"power energy lightning flash",gas:"fire flame",heating:"radiator heat",hot_water:"boiler water tap",boiler:"water heater",tv:"television",apple_tv:"media streaming tv",console:"gamepad game",plug:"socket power outlet",sparkles:"scene magic",sensor:"binary circle",counter:"number",radar:"presence",network_off:"offline lan",access_point:"wifi network wireless",motion:"person walk run",leak:"water alert",timer:"stopwatch",floorplan:"rooms house",kitchen:"cutlery silverware food fork knife",ac:"air conditioner cool climate",vacuum:"robot cleaner",robot:"automation",ev_charger:"car charging station electric",people:"family group account",person:"user account",paw:"pet dog cat animal",bed:"bedroom sleep",sofa:"living couch lounge",bath:"bathroom tub",shower:"bathroom",toilet:"bathroom wc",desk:"office work",garage:"car house",stairs:"landing hall steps",gate:"fence",blinds:"shutter cover roller",curtain:"cover drape",window_open:"window",doorbell:"door bell",shield:"alarm security",bell:"notification",alarm_clock:"clock wake",palette:"scene color colour",movie:"film cinema",play:"media",speaker:"music audio",headphones:"music audio",book:"read",fridge:"refrigerator kitchen",kettle:"water boil kitchen tea",printer:"print",router:"wifi network internet",phone:"mobile",laptop:"computer",plant:"garden flower",tree:"garden outdoor",star:"favourite favorite",heart:"favourite favorite love",check:"ok done",snowflake:"cold cool winter frost",gft:"waste bin organic green",pmd:"waste bin plastic",papier:"waste bin paper",rest:"waste bin general",trash:"waste bin",washing_machine:"laundry washer",dryer:"laundry tumble",dishwasher:"kitchen",oven:"stove kitchen",microwave:"kitchen",coffee:"kitchen",dehumidifier:"humidity",water:"humidity drop",thermometer:"temperature",solar:"sun power energy",partly_cloudy:"weather",rain:"weather",pouring:"weather rain",snow:"weather",sun:"weather",moon:"night weather",cloud:"weather",fog:"weather",lightning:"weather storm",wind:"weather",window:"window closed",door:"door closed"},ss=null,Nc=()=>ss||(ss=xa.filter(t=>!qc.includes(t)).sort().map(t=>{let e=t==="hacasa"?"logo":t;return{n:e,f:t,w:`${e} ${t.replace(/_/g," ")} ${Hc[t]||""}`.toLowerCase()}}));function Xc(t){let e=ls(t),i=Nc();return e.q?i.filter(o=>e.alts.every(r=>r.some(a=>o.w.includes(a)))).sort((o,r)=>To(o.f,e)-To(r.f,e)||o.n.localeCompare(r.n)).map(o=>o.n):i.map(o=>o.n)}var $e=(t,e,i,o="mdi:shape-outline")=>d`<span class="icin">
  <input type="text" .value=${e||""} placeholder=${o} @change=${r=>i(r.target.value.trim()||void 0)}>
  <button type="button" class=${e?"icb":"icb ph"} title=${n("Choose icon")} @click=${r=>{r.preventDefault(),r.stopPropagation(),t.pickIcon(e,i,o)}}>${se(e||o)}</button>
</span>`;function cs(t){let e=t.iconPick;if(!e)return m;let i=e.src||"",o=()=>{t.iconPick=null},r=i==="mdi"?[]:Xc(e.q),a=i==="hacasa"?{list:[],total:0}:Rc(e.q),s=h=>{e.set(h),o()},l=e.cur||"",c=r.length?"hacasa:"+r[0]:a.list.length&&!a.popular?"mdi:"+a.list[0]:null,p=(h,f)=>d`<button class=${h===l?"on":""} title=${h} @click=${()=>s(h)}>${se(h)}<span>${f}</span></button>`,u=h=>h.toLocaleString();return d`<div class="ipick" @click=${o} @keydown=${h=>{h.key==="Escape"&&(h.stopPropagation(),o())}}>
    <div class="ipbox" @click=${h=>h.stopPropagation()}>
      <div class="iph">
        <ha-icon icon="mdi:magnify"></ha-icon>
        <input type="search" .value=${e.q||""} placeholder=${n("Search an icon, e.g. lamp, bed, door, tv")}
          @input=${h=>{t.iconPick={...e,q:h.target.value}}}
          @keydown=${h=>{h.key==="Enter"&&e.q&&c&&s(c)}}>
        <button class="ipx" title=${n("Close")} @click=${o}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>
      <div class="ipmeta">
        <div class="seg">${[["",n("All")],["hacasa","HaCasa"],["mdi","MDI"]].map(([h,f])=>d`<button class=${i===h?"on":""} @click=${()=>{t.iconPick={...e,src:h}}}>${f}</button>`)}</div>
        <span></span>
        ${e.cur?d`<button class="none" @click=${()=>s(void 0)}><ha-icon icon="mdi:close-circle-outline"></ha-icon>${n("No icon")}</button>`:m}
      </div>
      <div class="ipscroll">
        ${i!=="mdi"?d`<div class="iphd"><b>HaCasa</b><span>${r.length?n("{n} icons in the panel's own style",{n:r.length}):n("Nothing found")}</span></div>
          ${r.length?d`<div class="ipgrid">${r.map(h=>p("hacasa:"+h,h.replace(/_/g," ")))}</div>`:m}`:m}
        ${i!=="hacasa"?d`<div class="iphd"><b>Material Design Icons</b><span>${a.popular?n("Popular \xB7 type to search all {n} icons",{n:u(a.total)}):a.total?a.total>jo?n("{n} found \xB7 showing the first {m}",{n:u(a.total),m:jo}):n("{n} found",{n:a.total}):n("Nothing found; try another word")}</span></div>
          ${a.list.length?d`<div class="ipgrid">${a.list.map(h=>p("mdi:"+h,h.replace(/-/g," ")))}</div>`:m}`:m}
      </div>
    </div>
  </div>`}var ds=`
  .icin{display:grid;grid-template-columns:minmax(0,1fr) 40px;gap:6px;align-items:center;min-width:0}
  .icin .icb{width:40px;height:40px;border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.1);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}
  .icin .icb:hover{background:rgba(255,255,255,.18);border-color:var(--line-on)}
  .icin .icb.ph{color:var(--fg-3)}
  .icin .icb ha-icon{--mdc-icon-size:20px}
  .ipick{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:rgba(0,0,0,.35);animation:fadeIn .15s}
  .ipbox{width:min(640px,calc(100vw - 24px));height:min(560px,calc(100vh - 48px));display:flex;flex-direction:column;border-radius:10px;background:rgba(44,46,50,.78);backdrop-filter:blur(28px) saturate(1.3);-webkit-backdrop-filter:blur(28px) saturate(1.3);border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,0,0,.45);overflow:hidden;color:#fff}
  .ipbox .iph{display:flex;align-items:center;gap:10px;padding:14px 14px 10px 18px}
  .ipbox .iph>ha-icon{--mdc-icon-size:20px;color:var(--fg-2);flex:none}
  .ipbox .iph input{flex:1;min-width:0;height:42px;border:1px solid var(--line);border-radius:999px;background:rgba(0,0,0,.25);color:#fff;font:inherit;font-size:15px;padding:0 16px;outline:none}
  .ipbox .iph input:focus{border-color:var(--line-on)}
  .ipbox .ipx{width:38px;height:38px;flex:none;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.08);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}
  .ipbox .ipx ha-icon{--mdc-icon-size:18px}
  .ipbox .ipmeta{display:flex;align-items:center;gap:10px;padding:0 18px 10px;font-size:12px;color:var(--fg-3);font-weight:600}
  .ipbox .ipmeta>span{flex:1}
  .ipbox .ipmeta .seg button{height:30px;padding:0 12px;font-size:10px}
  .ipbox .ipmeta button.none{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 9px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  .ipbox .ipmeta button.none ha-icon{--mdc-icon-size:15px}
  .ipbox .ipscroll{flex:1;overflow-y:auto;padding:0 14px 16px;overscroll-behavior:contain}
  .ipbox .iphd{display:flex;align-items:baseline;gap:10px;margin:12px 4px 8px;font-size:12px;color:var(--fg-3);font-weight:600}
  .ipbox .iphd b{font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:var(--fg-2);font-weight:700}
  .ipbox .ipgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}
  .ipbox .ipgrid button{height:78px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;border:1px solid transparent;border-radius:var(--r-sm);background:rgba(255,255,255,.05);color:#fff;font:inherit;cursor:pointer;padding:6px 4px;min-width:0}
  .ipbox .ipgrid button:hover{background:rgba(255,255,255,.14);border-color:var(--line)}
  .ipbox .ipgrid button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .ipbox .ipgrid button ha-icon{--mdc-icon-size:26px}
  .ipbox .ipgrid button span{font-size:10px;font-weight:500;line-height:1.2;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.75}
  @media (max-width:900px){ .ipick{place-items:end center} .ipbox{width:100%;height:min(78vh,620px);border-radius:14px 14px 0 0} .ipbox .ipgrid{grid-template-columns:repeat(auto-fill,minmax(72px,1fr))} }
`;var Oo="ydkn_dashboard"+(Qe?"_dev":""),Gc=Qe?["ydkn_dashboard"]:["hacasa_nova"];async function Po(t){let e=await t.callWS({type:"frontend/get_user_data",key:Oo});if(e?.value)return e.value;for(let i of Gc){let o=await t.callWS({type:"frontend/get_user_data",key:i});if(o?.value)return await t.callWS({type:"frontend/set_user_data",key:Oo,value:o.value}),console.info(`[ydkn-dashboard] settings migrated from ${i}`),o.value}return null}var kt=(t,e)=>t.callWS({type:"frontend/set_user_data",key:Oo,value:e});function gn(...t){let e={};for(let i of t)if(i)for(let[o,r]of Object.entries(i))o==="home"&&r&&typeof r=="object"?e.home={...e.home||{},...r,energy:{...e.home?.energy||{},...r.energy||{}}}:(o==="cards"||o==="pages")&&r&&typeof r=="object"?e[o]={...e[o]||{},...r}:e[o]=r;return e}var Q=(t,e,i)=>d`<label class="f"><span>${t}${i?d`<small>${i}</small>`:m}</span>${e}</label>`,Se=(t,e,i="")=>d`<input type="text" .value=${t??""} placeholder=${i} @change=${o=>e(o.target.value||null)}>`,mi=(t,e)=>d`<input type="number" .value=${t??""} @change=${i=>e(i.target.value===""?null:+i.target.value)}>`,yt=(t,e)=>d`<input type="checkbox" .checked=${!!t} @change=${i=>e(i.target.checked)}>`,gi=t=>t.sort((e,i)=>(e.attributes.friendly_name||e.entity_id).localeCompare(i.attributes.friendly_name||i.entity_id,R())),ne=(t,e,i,o,{empty:r=n("automatic"),filter:a=null}={})=>{let s=gi(Object.values(t.states).filter(l=>H(l.entity_id)===e&&(!a||a(l))));return d`<select @change=${l=>o(l.target.value||null)}><option value="">${r}</option>${s.map(l=>d`<option value=${l.entity_id} ?selected=${l.entity_id===i}>${l.attributes.friendly_name||l.entity_id}</option>`)}</select>`},ln=(t,e,i,o,r=n("choose"))=>{let a=gi(Object.values(t.states).filter(s=>e.includes(H(s.entity_id))));return d`<select @change=${s=>o(s.target.value||null)}><option value="">${r}</option>${a.map(s=>d`<option value=${s.entity_id} ?selected=${s.entity_id===i}>${s.attributes.friendly_name||s.entity_id}</option>`)}</select>`},Pt=(t,e,i,o)=>d`<div class="seg">${t.map(r=>d`<button class=${(e??i)===r.v?"on":""} @click=${()=>o(r.v===i?void 0:r.v)}>${r.l}${r.v===i?d`<sup>${n("std")}</sup>`:m}</button>`)}</div>`,fi=(t,e,i,o,r,a,s="hcn-entities")=>d`
  ${r(n("Condition"),d`<div class="seg">${[["simple",n("Simple")],["tpl",n("Template")]].map(([l,c])=>d`<button class=${i===l?"on":""} @click=${()=>o(l,l==="simple"?{tplVisible:void 0}:{visEntity:void 0,visOp:void 0,visValue:void 0})}>${c}</button>`)}</div>`,a)}
  ${i==="simple"?d`
    ${r(n("Entity"),d`<input type="text" list=${s} .value=${t.visEntity||""} placeholder="sensor.x" @change=${l=>e({visEntity:l.target.value||void 0})}>`)}
    ${r(n("Comparison"),d`<div class="seg">${[["",n("is")],["ne",n("is not")],["gt",n("greater than")],["lt",n("less than")]].map(([l,c])=>d`<button class=${(t.visOp||"")===l?"on":""} @click=${()=>e({visOp:l||void 0})}>${c}</button>`)}</div>`)}
    ${r(n("Value"),d`<input type="text" .value=${t.visValue??""} placeholder="on" @change=${l=>e({visValue:l.target.value===""?void 0:l.target.value})}>`,n("the entity's state, e.g. on, off, 21.5"))}`:r(n("Template"),d`<input type="text" .value=${t.tplVisible||""} placeholder="{{ states('sensor.x') | int < 30 }}" @change=${l=>e({tplVisible:l.target.value||void 0})}>`,n("Jinja; false is false, 0, no, off, none or empty, anything else is true"))}
  ${r(n("Show when"),d`<div class="seg two">${[[!1,n("true")],[!0,n("false")]].map(([l,c])=>d`<button class=${!!t.tplVisibleInvert===l?"on":""} @click=${()=>e({tplVisibleInvert:l||void 0})}>${c}</button>`)}</div>`,n("visible when the condition gives this"))}`,ps=(t,e,i,o,r=()=>m)=>d`<div class="chips">${t.map(a=>{let l=!e||e.includes(a.entity_id);return d`<button class=${l?"on":""} title=${a.entity_id} @click=${()=>{let c=e||i;o(l?c.filter(p=>p!==a.entity_id):[...c,a.entity_id])}}>${a.attributes.friendly_name||a.entity_id}${r(a)}</button>`})}</div>`,us=[{id:"algemeen",label:n("General"),sub:n("title, photos, idle screen"),icon:"mdi:tune"},{id:"paginas",label:n("Pages"),sub:n("cards, order, titles"),icon:"mdi:view-dashboard-edit-outline"},{id:"standaard",label:n("Card defaults"),sub:n("tap, hold, bottom line per card type"),icon:"mdi:card-bulleted-settings-outline"},{id:"kamers",label:n("Rooms"),sub:n("which ones and in which order"),icon:"mdi:floor-plan"},{id:"startpagina",label:n("Home page"),sub:n("sensors, weather, scenes, media"),icon:"mdi:home-outline"},{id:"acties",label:n("Quick actions"),sub:n("buttons under the greeting"),icon:"mdi:flash-outline"},{id:"meldingen",label:n("Motion & doorbell"),sub:n("motion bar, camera pop-up"),icon:"mdi:motion-sensor"},{id:"agenda",label:n("Calendar & waste"),sub:n("calendars and collection days"),icon:"mdi:calendar-blank-outline"},{id:"energie",label:n("Energy"),sub:n("power, consumption, gas"),icon:"mdi:lightning-bolt-outline"},{id:"templates",label:n("Template cards"),sub:n("custom cards with Jinja"),icon:"mdi:code-braces"},{id:"meer",label:n("More menu"),sub:n("custom links"),icon:"mdi:dots-horizontal-circle-outline"},{id:"modi",label:n("Modes"),sub:n("guest, vacation, \u2026"),icon:"mdi:account-switch-outline"},{id:"kaarten",label:n("Card settings"),sub:n("changed per card"),icon:"mdi:card-bulleted-settings-outline"}];function hs(t){let e=t.hass,i=t.draft,o=us.some(b=>b.id===t.stab)?t.stab:"algemeen",r=(b,E)=>{t.draft={...i,[b]:E}},a=(b,E)=>r("home",{...i.home||{},[b]:E}),s=(b,E)=>a("energy",{...i.home?.energy||{},[b]:E}),l=(b,E)=>a("doorbell",{...i.home?.doorbell||{},[b]:E}),c=Object.values(e.areas||{}).map(b=>({id:b.area_id,name:b.name,slug:gt(b.name)})),p=Array.isArray(i.rooms)?i.rooms.map(b=>c.find(E=>E.id===b||E.slug===b||E.name===b)).filter(Boolean):t.rooms.map(b=>c.find(E=>E.id===b.id)).filter(Boolean),u=c.filter(b=>!p.some(E=>E.id===b.id)).sort((b,E)=>b.name.localeCompare(E.name,R())),h=b=>r("rooms",b.map(E=>E.id)),f=(b,E)=>{let P=[...p],G=b+E;G<0||G>=P.length||([P[b],P[G]]=[P[G],P[b]],h(P))},y=i.home?.waste||[],w=(b,E,P)=>a("waste",y.map((G,me)=>me===b?{...G,[E]:P}:G)),D=i.modes||[],F=(b,E,P)=>r("modes",D.map((G,me)=>me===b?{...G,[E]:P}:G)),x=i.more||[],g=(b,E,P)=>r("more",x.map((G,me)=>me===b?{...G,[E]:P}:G)),v=i.home?.quick||[],$=(b,E,P)=>a("quick",v.map((G,me)=>me===b?{...G,[E]:P}:G)),A=gi(Object.values(e.states).filter(b=>H(b.entity_id)==="scene")),k=i.home?.scenes||null,M=gi(Object.values(e.states).filter(b=>H(b.entity_id)==="calendar")),L=t.rooms.flatMap(b=>b.ents.motion.map(E=>({...E.state,entity_id:E.id,room:b}))),j=b=>JSON.stringify(b,(E,P)=>P===void 0?void 0:P),O=j(i)!==j(t.config),_=(b,E,P)=>d`<section class="pcard"><h2>${b}${E?d`<small>${E}</small>`:m}</h2>${P}</section>`,B=b=>b==="home"?n("Home page"):t.rooms.find(E=>E.id===b)?.name||b,C=b=>[b.name&&n("name: {n}",{n:b.name}),b.icon&&n("icon: {n}",{n:b.icon}),b.tap==="popup"&&n("tap opens details"),b.hidden&&n("hidden"),b.noColor&&n("colour off"),b.noArt&&n("album art off"),b.noMode&&n("mode buttons off"),b.noPreset&&n("home/away off"),b.live&&n("live view"),b.noAppliance&&n("appliance features off"),b.threshold!=null&&n("threshold {n} W",{n:b.threshold})].filter(Boolean).join(" \xB7 "),X={algemeen:d`
      ${_(n("Settings file"),n("settings are stored per user in Home Assistant; a file makes them portable"),d`
        <div class="f"><span>${n("Export")}<small>${n("download all settings as JSON")}</small></span><button @click=${()=>t.exportSettings()}>${n("Download")}</button></div>
        <div class="f"><span>${n("Import")}<small>${n("an export or an old config.json; merged with what is already there")}</small></span><input type="file" accept="application/json,.json" @change=${b=>{b.target.files[0]&&t.importSettings(b.target.files[0]),b.target.value=""}}></div>`)}
      ${_(n("Appearance"),"",d`
        ${Q(n("Title"),Se(i.title,b=>r("title",b),n("Home")+"."),n("top left in the navigation"))}
        ${Q(n("Navigation"),d`<select @change=${b=>r("navMode",b.target.value||void 0)}><option value="" ?selected=${i.navMode!=="floors"}>${n("per room")}</option><option value="floors" ?selected=${i.navMode==="floors"}>${n("per floor, rooms in a dropdown")}</option></select>`,Object.keys(t.hass.floors||{}).length?n("floors come from Home Assistant (Settings \u203A Areas)"):n("no floors in Home Assistant yet: create them under Settings \u203A Areas"))}
        ${Q(n("Bar on phones"),Pt([{v:"",l:n("at the bottom")},{v:"top",l:n("at the top")}],i.phoneNav,"",b=>r("phoneNav",b)),n("bottom: home, rooms, two shortcuts and more; top: menu and search buttons in the top bar as in 3.0"))}
        ${i.phoneNav!=="top"?[0,1].map(b=>Q(n("Shortcut {n}",{n:b+1}),d`<select @change=${E=>{let G=[...i.bottomTabs||["sensoren","energie"]];G[b]=E.target.value,r("bottomTabs",G)}}><option value="" ?selected=${(i.bottomTabs||["sensoren","energie"])[b]===""}>${n("none")}</option>${Object.entries(ze).map(([E,P])=>d`<option value=${E} ?selected=${(i.bottomTabs||["sensoren","energie"])[b]===E}>${n(P.label)}</option>`)}</select>`,b===0?n("pages in the bottom bar, next to the rooms"):"")):m}
        ${i.navMode==="floors"?Q(n("Menu on phone"),d`<select @change=${b=>r("navExpand",b.target.value?!0:void 0)}><option value="" ?selected=${!i.navExpand}>${n("tap a floor to expand it")}</option><option value="1" ?selected=${!!i.navExpand}>${n("all floors expanded")}</option></select>`,n("how rooms are listed in the phone and tablet menu")):m}
        ${Q(n("Room photo"),Se(i.roomImage,b=>r("roomImage",b),"/local/images/rooms/{slug}.jpg"),n("{slug} becomes the room name \xB7 per room under Pages",{slug:"{slug}"}))}
        ${Q(n("Home page photo"),Se(i.homeImage,b=>r("homeImage",b),"/local/images/rooms/home.jpg"))}
        ${Q(n("Media background"),Se(i.mediaIdleImage,b=>r("mediaIdleImage",b),"/local/images/music/idle-media.gif"),n("on media cards when nothing plays; empty = none"))}
        ${Q(n("Animations"),yt(!i.noMotion,b=>r("noMotion",b?void 0:!0)),n("transitions and small movements; off = everything instant, useful on a slow wall tablet"))}`)}
      ${_(n("Behaviour"),"",d`
        ${Q(n("Battery limit"),mi(i.home?.lowBattery??20,b=>a("lowBattery",b)),n("below this percentage in Attention"))}
        ${Q(n("Check for updates"),yt(!i.noUpdateCheck,b=>r("noUpdateCheck",b?void 0:!0)),n("a line on the home page when a new HaCasa Nova is out (administrators only)"))}
        ${Q(n("Light scenes"),yt(!i.noPresets,b=>r("noPresets",b?void 0:!0)),n("card in every room with lights: save light states and recall them"))}
        <div class="f"><span>${n("Idle screen after")}<small>${n("minutes without touch; 0 = off")}</small></span><div class="row" style="grid-template-columns:1fr max-content;margin:0">${mi(i.idleMinutes??0,b=>r("idleMinutes",b))}<button @click=${()=>t.showIdle()}>${n("Show now")}</button></div></div>
        <div class="f"><span>${n("Setup assistant")}<small>${n("run again; only changes what you fill in")}</small></span><button @click=${()=>t.openPopup({type:"wizard",step:0})}>${n("Start again")}</button></div>
        ${t.hashMode?m:d`<div class="f"><span>${n("HA start page")}<small>${n("Home Assistant then opens with this panel (per user)")}</small></span><button class=${t.isDefault?"on":""} @click=${()=>t.setDefault(!t.isDefault)}>${t.isDefault?n("HaCasa Nova is the start page"):n("Make HaCasa Nova the start page")}</button></div>`}`)}`,paginas:_(n("Pages"),n("per page: title, photo, cards (show, hide, order) and the notification line"),d`
      <ul class="rooms">${["home",...t.rooms.map(b=>b.id)].map(b=>{let E=i.pages?.[b]||{},P=(E.hidden||[]).length,G=(E.order||[]).length,me=Object.values(E.ticker||{}).filter(de=>de===!1).length;return d`<li class="on"><span>${B(b)}<small>${[E.title&&n("title: {t}",{t:E.title}),E.image&&n("own photo"),P&&n("{n} hidden",{n:P}),G&&n("custom order"),me&&n("{n} lines off",{n:me}),(E.lines||[]).length&&n("{n} custom lines",{n:E.lines.length})].filter(Boolean).join(" \xB7 ")||n("default")}</small></span>
          <button @click=${()=>t.openPopup({type:"page",key:b})}>${n("Set up")}</button>${Object.keys(E).length?d`<button title=${n("Reset")} @click=${()=>{let de={...i.pages};delete de[b],r("pages",de)}}>×</button>`:m}</li>`})}</ul>
      <div class="hint">${n("Quicker: press and hold a page title.")}</div>`),kamers:_(n("Rooms"),n("{n} visible \xB7 order = navigation",{n:p.length})+" \xB7 "+n("More is always last"),d`
      ${Array.isArray(i.rooms)?m:Q(n("Maximum"),mi(i.maxRooms,b=>r("maxRooms",b||void 0)),n("automatic mode only: empty = every area with devices (3.0 silently stopped at 9)"))}
      <ul class="rooms" data-drag>
      ${p.map((b,E)=>d`<li class=${t.roomDrag===b.id?"on drag":"on"} data-k=${b.id}><span class="grip" title=${n("Drag to move")} @pointerdown=${P=>Lt(P,b.id,G=>{t.roomDrag=b.id,h(G.map(me=>p.find(de=>de.id===me)))},G=>{t.roomDrag=null,h(G.map(me=>p.find(de=>de.id===me)))})}><ha-icon icon="mdi:drag"></ha-icon></span><span>${b.name}</span>
        <button title=${n("Up")} @click=${()=>f(E,-1)}>↑</button><button title=${n("Down")} @click=${()=>f(E,1)}>↓</button>
        <button title=${n("Hide")} @click=${()=>h(p.filter(P=>P.id!==b.id))}>×</button></li>`)}
      ${u.map(b=>d`<li><span>${b.name}</span><button title=${n("Show")} @click=${()=>h([...p,b])}>+</button></li>`)}
    </ul>`),startpagina:d`
      ${_(n("Header"),"",d`
        ${Q(n("Temperature"),ne(e,"sensor",i.home?.temperature,b=>a("temperature",b),{empty:n("average of the rooms"),filter:b=>b.attributes.device_class==="temperature"}))}
        ${Q(n("Humidity"),ne(e,"sensor",i.home?.humidity,b=>a("humidity",b),{empty:n("average of the rooms"),filter:b=>b.attributes.device_class==="humidity"}))}`)}
      ${_(n("Cards"),n("which entities the fixed cards use"),d`
        ${Q(n("Thermostat"),ne(e,"climate",i.home?.climate,b=>a("climate",b)))}
        ${Q(n("Alarm"),ne(e,"alarm_control_panel",i.home?.alarm,b=>a("alarm",b)))}
        ${Q(n("Weather"),ne(e,"weather",i.home?.weather,b=>a("weather",b)))}
        ${Q(n("Weather on phone"),yt(i.home?.wxMobile===!0,b=>a("wxMobile",b?!0:void 0)),n("the weather block next to the greeting on small screens too"))}
        ${Q(n("Scenes"),d`<div class="chips">${A.map(b=>{let E=k?k.includes(b.entity_id):A.indexOf(b)<4;return d`<button class=${E?"on":""} @click=${()=>{let P=k||A.slice(0,4).map(G=>G.entity_id);a("scenes",E?P.filter(G=>G!==b.entity_id):[...P,b.entity_id])}}>${b.attributes.friendly_name}</button>`})}${A.length?m:d`<small>${n("No scenes found")}</small>`}</div>`,n("on the scenes card"))}`)}`,standaard:_(n("Card defaults"),n("tap a card to set the default for that kind; change per card via \u22EF in its pop-up"),ns(t,i)),acties:_(n("Quick actions"),n("buttons under the greeting on the home page"),d`
      ${v.map((b,E)=>d`<div class="row quick">${Se(b.label,P=>$(E,"label",P),"label")}${$e(t,b.icon,P=>$(E,"icon",P),"mdi:flash-outline")}
        <select @change=${P=>$(E,"type",P.target.value)}>${Object.entries(Xr).map(([P,G])=>d`<option value=${P} ?selected=${(b.type||"scene")===P}>${n(G)}</option>`)}</select>
        ${b.type==="lights_off"||b.type==="media_off"?d`<span></span>`:ln(e,b.type==="script"?["script"]:b.type==="entity"?Gr:["scene"],b.entity,P=>$(E,"entity",P))}
        <label title=${n("Confirm first")}>${yt(b.confirm,P=>$(E,"confirm",P||void 0))}${n("confirm")}</label><button @click=${()=>a("quick",v.filter((P,G)=>G!==E))}>×</button></div>`)}
      ${v.length?m:d`<div class="hint">${n("No actions yet. For example: Good night (script), All off (all lights off, with confirmation) or Movie (scene).")}</div>`}
      <button class="add" @click=${()=>a("quick",[...v,{label:"",type:"scene"}])}>${n("+ quick action")}</button>`),meldingen:d`
      ${_(n("Motion bar"),n("which sensors show the bar at the bottom"),d`${L.length?ps(L,i.home?.bannerSensors||null,L.map(b=>b.entity_id),b=>a("bannerSensors",b),b=>d`<small style="opacity:.6"> · ${b.room.name}</small>`):d`<small>${n("No motion sensors in the rooms")}</small>`}`)}
      ${_(n("Doorbell / camera pop-up"),n("opens the camera when a sensor fires"),d`
        ${Q(n("Camera"),ne(e,"camera",i.home?.doorbell?.camera,b=>l("camera",b),{empty:n("off")}))}
        ${Q(n("Seconds"),mi(i.home?.doorbell?.seconds??30,b=>l("seconds",b)),n("then the pop-up closes by itself"))}
        <div class="chips">${Ao(e).map(b=>{let E=i.home?.doorbell?.triggers||[],P=E.includes(b.entity_id);return d`<button class=${P?"on":""} title=${b.entity_id} @click=${()=>l("triggers",P?E.filter(G=>G!==b.entity_id):[...E,b.entity_id])}>${b.attributes.friendly_name||b.entity_id}</button>`})}${Ao(e).length?m:d`<small>${n("No suitable sensors found")}</small>`}</div>`)}`,agenda:d`
      ${_(n("Calendar"),n("card + line in the notifications"),d`${M.length?ps(M,i.home?.calendars||null,M.map(b=>b.entity_id),b=>a("calendars",b)):d`<small>${n("No calendars found")}</small>`}`)}
      ${_(n("Waste"),n("Afvalbeheer sensors"),d`
        ${y.map((b,E)=>d`<div class="row">${ne(e,"sensor",b.entity,P=>w(E,"entity",P),{empty:n("choose sensor")})}${Se(b.label,P=>w(E,"label",P),"label")}<button @click=${()=>a("waste",y.filter((P,G)=>G!==E))}>×</button></div>`)}
        <button class="add" @click=${()=>a("waste",[...y,{entity:null,label:""}])}>${n("+ waste type")}</button>`)}`,energie:_(n("Energy"),n("card appears once power is chosen"),d`
      ${Q(n("Power now"),ne(e,"sensor",i.home?.energy?.power,b=>s("power",b),{empty:n("none"),filter:b=>b.attributes.unit_of_measurement==="W"}))}
      ${Q(n("Used today"),ne(e,"sensor",i.home?.energy?.today,b=>s("today",b),{empty:n("none"),filter:b=>b.attributes.unit_of_measurement==="kWh"}))}
      ${Q(n("Returned"),ne(e,"sensor",i.home?.energy?.returned,b=>s("returned",b),{empty:n("none"),filter:b=>b.attributes.unit_of_measurement==="kWh"}))}
      ${Q(n("Price per kWh"),d`<input type="number" step="0.01" min="0" .value=${i.home?.energy?.price??""} placeholder="0.30" @change=${b=>s("price",b.target.value===""?void 0:+b.target.value)}>`,n("for the cost line on plug cards"))}
      ${Q(n("Gas"),ne(e,"sensor",i.home?.energy?.gas,b=>s("gas",b),{empty:n("none"),filter:b=>b.attributes.unit_of_measurement==="m\xB3"}))}
      ${Dr(t,i,s,Q)}`),templates:_(n("Template cards"),n("Jinja templates; place them per page via Edit \u2192 Add card")+(e.user?.is_admin?"":" \xB7 "+n("Home Assistant renders templates for administrators only")),d`<ul class="rooms">
      ${(i.templates||[]).map((b,E)=>d`<li class="on"><span>${b.name||n("Untitled")}<small>${b.ask?.length?n("{n} fields",{n:b.ask.length})+" \xB7 ":""}${b.state||n("no template")}</small></span><button title=${n("Edit")} @click=${()=>t.openPopup({type:"tpl",index:E})}>✎</button><button title=${n("Delete")} @click=${()=>r("templates",(i.templates||[]).filter((P,G)=>G!==E))}>×</button></li>`)}
      ${(i.templates||[]).length?m:d`<li><span>${n("No template cards yet")}</span></li>`}
    </ul><button class="add" @click=${()=>{let b=[...i.templates||[],{id:"tpl"+Date.now().toString(36),name:"",icon:"mdi:code-braces",state:"",room:"none"}];r("templates",b),t.openPopup({type:"tpl",index:b.length-1})}}>${n("+ template card")}</button>`),meer:_(n("More menu"),n("custom links next to the built-in pages"),d`
      ${x.map((b,E)=>d`<div class="row r4">${Se(b.label,P=>g(E,"label",P),"label")}${$e(t,b.icon,P=>g(E,"icon",P),"mdi:link")}${Se(b.path,P=>g(E,"path",P),"/pad")}<button @click=${()=>r("more",x.filter((P,G)=>G!==E))}>×</button></div>`)}
      <button class="add" @click=${()=>r("more",[...x,{label:"",icon:"mdi:link",path:"/"}])}>${n("+ page")}</button>`),modi:_(n("Modes"),n("a switch or input_boolean per mode; automations in Home Assistant do the rest"),d`
      ${D.map((b,E)=>d`<div class="row r4">${Se(b.label,P=>F(E,"label",P),n("label"))}${$e(t,b.icon,P=>F(E,"icon",P),"mdi:account-switch-outline")}${ln(e,["input_boolean","switch"],b.entity,P=>F(E,"entity",P))}<button @click=${()=>r("modes",D.filter((P,G)=>G!==E))}>×</button></div>`)}
      ${D.length?m:d`<div class="hint">${n("No modes yet. For example Guest or Vacation, linked to an input_boolean.")}</div>`}
      <button class="add" @click=${()=>r("modes",[...D,{label:"",icon:"mdi:account-switch-outline"}])}>${n("+ mode")}</button>
      <div class="hint">${n("Modes live in the More menu; an active mode shows in the notification line of the home page.")}</div>`),kaarten:_(n("Card settings"),n("change via \u22EF in a card's pop-up"),d`<ul class="rooms">
      ${Object.entries(i.cards||{}).map(([b,E])=>d`<li class="on"><span>${E.name||e.states[b]?.attributes.friendly_name||b}<small>${C(E)||n("no changes")}</small></span><button title=${n("Reset")} @click=${()=>{let P={...i.cards};delete P[b],r("cards",P)}}>×</button></li>`)}
      ${Object.keys(i.cards||{}).length?m:d`<li><span>${n("No cards changed yet")}</span></li>`}
    </ul>`)};return d`<section class="settings page">
    <header class="phead"><div><h1>${n("HaCasa settings")}</h1><div class="psub">${n("Stored per user in Home Assistant. Leave empty = automatic or the value from config.json.")} · HaCasa Nova ${Qt}${(b=>b?d` · <a class="upd" @click=${b.open}>${n("{v} available",{v:String(b.to).replace(/^v/,"")})}</a>`:m)(pi(t))}</div></div>
      <div class="actions">
        ${t.saved?d`<span class="ok"><ha-icon icon="mdi:check-circle-outline"></ha-icon>${n("Saved")}</span>`:O?d`<span class="dirty"><ha-icon icon="mdi:circle-medium"></ha-icon>${n("Not saved")}</span>`:m}
        <button class=${O?"primary pulse":"primary"} @click=${()=>t.saveSettings()}>${n("Save")}</button>
        <button @click=${()=>{confirm(n("Clear all HaCasa settings of this user and go back to the defaults?"))&&t.resetSettings()}}>${n("Reset everything")}</button>
        <button @click=${()=>{(!O||confirm(n("Changes not saved. Close anyway?")))&&t.go(null)}}>${n("Close")}</button>
      </div></header>
    <div class="sbody">
      <nav class="tabs">${us.map(b=>d`<button class=${b.id===o?"on":""} @click=${()=>{t.stab=b.id}}><ha-icon icon=${b.icon}></ha-icon><span>${n(b.label)}<small>${n(b.sub)}</small></span></button>`)}</nav>
      <div class="scontent">${X[o]}</div>
    </div>
  </section>`}var ms=`
  .settings .sbody{display:grid;grid-template-columns:250px minmax(0,760px);gap:16px;align-items:start}
  .settings .tabs{display:flex;flex-direction:column;gap:4px;position:sticky;top:0}
  .settings .tabs button{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:var(--r-sm);background:var(--card);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-size:14px;font-weight:700;line-height:1.25}
  .settings .tabs button.on{background:var(--card-on)}
  .settings .tabs button ha-icon{--mdc-icon-size:20px;flex:none}
  .settings .tabs button span{display:block;min-width:0}
  .settings .tabs button small{display:block;font-size:12px;font-weight:500;opacity:.75;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .settings .scontent{display:flex;flex-direction:column;gap:12px}
  .settings .pcard{background:var(--card);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-radius:var(--r);padding:22px 24px}
  .settings .pcard h2{font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.95;margin-bottom:14px;display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .settings .pcard h2 small{font-size:12px;letter-spacing:0;text-transform:none;font-weight:500;opacity:.8;text-align:right;line-height:1.4}
  .settings .dsec{margin-top:14px}
  .settings .dgrid{display:grid;grid-template-columns:repeat(auto-fill,calc(var(--card-w) * .62 + 22px));gap:12px}
  .settings .dtile{display:flex;flex-direction:column;gap:10px;padding:10px;border-radius:var(--r-sm);background:rgba(255,255,255,.06);border:1px solid var(--line);text-align:left;font-weight:600;cursor:pointer;transition:background .15s,border-color .15s}
  .settings .dtile:hover{background:rgba(255,255,255,.12);border-color:var(--line-on)}
  .settings .dpv{position:relative;width:calc(var(--card-w) * .62);height:calc(var(--card-h) * .62);max-width:100%;overflow:hidden;border-radius:6px;pointer-events:none}
  .settings .dsc{position:absolute;top:0;left:0;width:var(--card-w);height:var(--card-h);transform:scale(.62);transform-origin:0 0}
  .settings .dsc .card{animation:none;width:var(--card-w);height:var(--card-h);margin:0}
  .settings .dnone{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:1px dashed var(--line);border-radius:6px;color:var(--fg-3);text-align:center}
  .settings .dnone ha-icon{--mdc-icon-size:26px}
  .settings .dnone small{font-size:11px;font-weight:500}
  .settings .dl{padding:0 2px 2px}
  .settings .dl b{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700}
  .settings .dl b i{font-style:normal;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:rgba(255,255,255,.9);color:#1d1d1f;font-size:10px;display:inline-grid;place-items:center}
  .settings .dl small{display:block;font-size:11px;font-weight:500;color:var(--fg-3);margin-top:3px;line-height:1.35}
  .settings .dsec h4 .link{margin-left:auto;border:0;background:none;color:var(--fg-3);font:inherit;font-size:11px;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  .settings .dsec h4{display:flex;align-items:center;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);margin:0 0 8px 2px}
  .settings .chk3{display:flex;gap:14px;font-weight:600}
  .settings .chk3 label{display:inline-flex;align-items:center;gap:6px}
  .settings select[multiple]{height:auto;padding:6px}
  .settings .f{display:grid;grid-template-columns:190px 1fr;gap:12px;align-items:center;padding:10px 14px;margin-bottom:6px;background:rgba(255,255,255,.09);border-radius:var(--r-sm);font-size:14px;font-weight:600;line-height:1.3}
  .settings .f small{display:block;font-size:12px;font-weight:500;opacity:.8;margin-top:2px}
  .settings .hint{font-size:13px;opacity:.85;margin-top:12px;line-height:1.5}
  .settings input,.settings select{width:100%;border:0;border-radius:var(--r-sm);padding:10px 12px;background:rgba(0,0,0,.35);color:#fff;font:inherit;font-size:14px;outline:none;min-width:0}
  .settings select{color-scheme:dark}
  .settings select option{color:#fff;background:#2b2b2b}
  .settings .rooms{list-style:none}
  .settings .rooms li{display:flex;align-items:center;gap:6px;padding:10px 14px;margin-bottom:6px;background:rgba(255,255,255,.09);border-radius:var(--r-sm);font-size:14px;font-weight:600;opacity:.8;line-height:1.3}
  .settings .rooms li.on{opacity:1;background:rgba(255,255,255,.2)}
  .settings .rooms li span{flex:1;min-width:0}
  .settings .rooms li span.grip{flex:none;display:grid;place-items:center;width:26px;margin:-6px 2px -6px -6px;padding:6px 0;cursor:grab;touch-action:none;opacity:.6}
  .settings .rooms li span.grip ha-icon{--mdc-icon-size:20px}
  .settings .rooms li.drag{background:rgba(255,255,255,.3);box-shadow:0 8px 24px rgba(0,0,0,.25)}
  .settings .rooms li small{display:block;font-size:12px;font-weight:500;opacity:.8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .settings button{border:0;border-radius:var(--r-sm);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:13px;font-weight:700;padding:9px 13px;cursor:pointer}
  .settings button.on,.settings button.primary{background:rgba(255,255,255,.4)}
  .settings .chips{display:flex;flex-wrap:wrap;gap:6px}
  .settings .row{display:grid;grid-template-columns:1fr 1fr max-content;gap:6px;margin-bottom:4px}
  .settings .row.r4{grid-template-columns:1fr 1fr 1fr max-content}
  .settings .add{margin-top:4px}
  .settings .actions{display:flex;gap:8px;align-items:center;flex:none;flex-wrap:wrap;justify-content:flex-end}
  .settings .actions button{height:44px;padding:0 18px;letter-spacing:1px;text-transform:uppercase;font-size:12px;background:rgba(255,255,255,.12);backdrop-filter:blur(16px);border-radius:999px}
  .settings .actions button.primary{background:rgba(255,255,255,.4)}
  .settings .ok{font-size:13px;opacity:.8}
  .settings .dirty{display:inline-flex;align-items:center;gap:2px;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#f2b63a}
  .settings .dirty ha-icon{--mdc-icon-size:20px}
  .settings .actions button.pulse{animation:pulse 1.6s ease-in-out infinite}
  @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.35)}50%{box-shadow:0 0 0 8px rgba(255,255,255,0)}}
  @media (max-width:900px){
    .settings.page{padding-top:calc(96px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)))}   /* no eyebrow line above the title here, so less room under the top bar */
    .settings .phead{margin-bottom:20px}
    .settings .sbody{grid-template-columns:1fr}
    .settings .tabs{flex-direction:row;overflow-x:auto;position:static;scrollbar-width:none;padding-bottom:2px}
    .settings .tabs button{flex:none;padding:8px 12px}
    .settings .tabs button small{display:none}
    .settings .f{grid-template-columns:1fr}
    .settings .dgrid{grid-template-columns:1fr 1fr;gap:8px}
    .settings .dtile{padding:8px;gap:8px}
    .settings .dpv{width:calc(var(--card-w) * .55);height:calc(var(--card-h) * .55)}
    .settings .dsc{transform:scale(.55)}
    .settings .row,.settings .row.r4{grid-template-columns:1fr}
    .settings .actions{justify-content:flex-start}
    .settings .actions button{height:38px;padding:0 14px;font-size:11px}
  }
`;var Wc={light:"mdi:lightbulb-outline",switch:"mdi:power-socket-eu",media_player:"mdi:speaker",cover:"mdi:window-shutter",climate:"mdi:thermostat",fan:"mdi:fan",lock:"mdi:lock-outline",vacuum:"mdi:robot-vacuum",humidifier:"mdi:air-humidifier",camera:"mdi:cctv",binary_sensor:"mdi:radiobox-marked",sensor:"mdi:gauge",scene:"mdi:palette-outline",script:"mdi:script-text-outline",automation:"mdi:robot-outline",person:"mdi:account-outline",input_boolean:"mdi:toggle-switch-outline",update:"mdi:update",weather:"mdi:weather-partly-cloudy",calendar:"mdi:calendar-blank-outline"},Yc=new Set(["zone","sun","event","tts","stt","conversation","device_tracker","number","select","button","input_number","input_select","input_text","input_datetime","image","todo","siren","text","time","date","datetime"]),Uc=t=>q(t)?n("Unavailable"):t.state==="on"?n("On"):t.state==="off"?n("Off"):S(t.state)!=null?`${t.state}${t.attributes.unit_of_measurement?" "+t.attributes.unit_of_measurement:""}`:t.state.length<=14?t.state:"";function Lo(t,e,i){let o=e.entity_id,r=H(o),a=i?.e||{id:o,state:e,reg:t.hass.entities?.[o]||{}},s=i?.r;if(s){let l=s.ents.strips.find(p=>p.switches.some(u=>u.id===o));if(l)return t.openPopup({type:"strip",st:l});let c=s.ents.appliances.find(p=>p.switch?.id===o||p.power?.id===o||p.op?.id===o||p.extra?.some(u=>u.id===o));if(c)return t.openPopup({type:"appliance",a:c})}switch(r){case"light":case"cover":case"fan":case"lock":case"vacuum":case"humidifier":case"media":return t.openPopup({type:r,e:a});case"media_player":return t.openPopup({type:"media",e:a});case"switch":case"input_boolean":return t.openPopup({type:"switch",e:a});case"climate":return t.openPopup({type:"climate",s:e});case"camera":return t.openPopup({type:"camera",s:e});case"weather":return t.openPopup({type:"weather"});case"scene":return t.call("scene","turn_on",{entity_id:o});case"script":return t.call("script","turn_on",{entity_id:o});case"binary_sensor":{let l=e.attributes.device_class,c=["door","garage_door","opening","garage"].includes(l)?"door":l==="window"?"window":["motion","occupancy","presence"].includes(l)?"motion":"binary";return s?t.openPopup({type:"sensor",e:a,kind:c}):t.moreInfo(o)}case"sensor":return t.openPopup({type:"value",e:a});default:return t.moreInfo(o)}}function Jc(t,e){let i=s=>(s||"").toLowerCase().includes(e),o=s=>(s||"").toLowerCase().startsWith(e),r=[];for(let s of t.rooms)i(s.name)&&r.push({label:s.name,sub:n("Room"),icon:"mdi:floor-plan",rank:o(s.name)?0:1,go:()=>{t.search="",t.go(s)}});for(let[s,l]of Object.entries(ze))i(n(l.label))&&r.push({label:n(l.label),sub:n("Page"),icon:l.icon,rank:o(n(l.label))?0:1,go:()=>{t.search="",t.goPath("__"+s+"__")}});let a=new Map;for(let s of t.rooms)for(let l of s.ents.all)a.set(l.id,{e:l,r:s});for(let s of Object.values(t.hass.states)){let l=H(s.entity_id);if(Yc.has(l))continue;let c=s.attributes.friendly_name||s.entity_id;if(!i(c)&&!i(s.entity_id))continue;let p=a.get(s.entity_id);r.push({label:c,sub:p?p.r.name:l.replace(/_/g," "),icon:(t.config.cards||{})[s.entity_id]?.icon||s.attributes.icon||Wc[l]||"mdi:circle-outline",state:Uc(s),rank:(o(c)?0:2)+(p?0:1),go:()=>{t.search="",Lo(t,s,p)}})}return r.sort((s,l)=>s.rank-l.rank||s.label.localeCompare(l.label,R()))}function bi(t){if(t.settings||!t.searchOpen)return m;let e=(t.search||"").trim().toLowerCase(),i=e?Jc(t,e).slice(0,12):[];return d`<div class="searchbar">
    <div class="sinput pill"><ha-icon icon="mdi:magnify"></ha-icon>
      <input type="text" autofocus .value=${t.search} placeholder=${n("Search rooms, devices, pages\u2026")} @input=${o=>{t.search=o.target.value}} @keydown=${o=>{o.key==="Enter"&&i[0]&&i[0].go()}}>
      <button title=${n("Close")} @click=${()=>{t.search="",t.searchOpen=!1}}><img src=${ie("close")} alt=""></button></div>
    ${e?d`<ul class="sres">${i.map(o=>d`<li @click=${o.go}>${se(o.icon)}<div>${o.label}<small>${o.sub}</small></div>${o.state?d`<span class="st">${o.state}</span>`:m}</li>`)}
      ${i.length?m:d`<li class="none">${n("Nothing found")}</li>`}</ul>`:m}
  </div>`}var gs=`
  /* drops down under the room pill when the search icon in the pill is tapped */
  .nav .searchbar{position:absolute;top:0;left:50%;transform:translateX(-50%);height:auto;display:block;width:min(520px,100%);z-index:6;animation:downT .15s var(--ease) both}
  .sinput{display:flex;align-items:center;gap:8px;height:46px;padding:0 8px 0 16px}
  .sinput ha-icon{--mdc-icon-size:18px;opacity:.7;flex:none}
  .sinput input{flex:1;border:0;background:transparent;color:#fff;font:inherit;font-size:14px;outline:none;min-width:0}
  .sinput input::placeholder{color:rgba(255,255,255,.55)}
  .sinput button{width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.14);display:grid;place-items:center;cursor:pointer;flex:none}
  .sinput button img{width:13px}
  .sres{list-style:none;margin-top:8px;border-radius:var(--r);background:var(--card);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);max-height:min(60vh,520px);overflow-y:auto;scrollbar-width:none}
  .sres li{display:grid;grid-template-columns:28px 1fr max-content;gap:14px;align-items:center;padding:12px 16px;cursor:pointer;font-size:15px;font-weight:600;border-top:1px solid rgba(255,255,255,.08)}
  .sres li:first-child{border-top:0}
  .sres li:hover{background:rgba(255,255,255,.1)}
  .sres li ha-icon{--mdc-icon-size:22px}
  .sres li small{display:block;font-size:12px;font-weight:500;opacity:.7}
  .sres li .st{font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.8;white-space:nowrap}
  .sres li.none{cursor:default;opacity:.7;grid-template-columns:1fr}
  @media (max-width:900px){ .nav .searchbar{left:0;right:0;transform:none;width:auto} }
`;var Oe=864e5,rt=44,fs=["#7db8ff","#f2b63a","#8fd16a","#c58cff","#f27a5c","#5fd4c8","#ff9ecf","#d9c27a"],bs=(t,e)=>fs[Math.max(0,(t?.calendars||[]).indexOf(e))%fs.length],Io=(t,e)=>t.hass.states[e]?.attributes.friendly_name||e.replace(/^calendar\./,"").replace(/_/g," "),$t=t=>t.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})),Ve=t=>{let e=new Date(t);return e.setHours(0,0,0,0),e},Vc=t=>{let e=Ve(t);return e.setDate(e.getDate()-(e.getDay()+6)%7),e},It=t=>`${t.cal}|${t.start.toISOString()}|${t.summary}`,at=t=>t.allDay||t.end-t.start>=Oe,vi=t=>{let e=Ve(new Date),i=Math.round((Ve(t)-e)/Oe);return i===0?n("Today"):i===1?n("Tomorrow"):i===-1?n("Yesterday"):t.toLocaleDateString(R(),{weekday:"long",day:"numeric",month:"long"})},wi=t=>at(t)?t.end-t.start>Oe?`${vi(t.start)} \u2013 ${new Date(t.end-1).toLocaleDateString(R(),{weekday:"short",day:"numeric",month:"short"})}`:`${vi(t.start)} \xB7 ${n("all day")}`:`${vi(t.start)} \xB7 ${$t(t.start)} \u2013 ${$t(t.end)}`;function Kc(t){let e=[...t].sort((s,l)=>s.start-l.start||l.end-s.end),i=[],o=[],r=0,a=()=>{if(!o.length)return;let s=[];for(let l of o){let c=s.findIndex(p=>p<=l.start);c<0&&(c=s.length,s.push(0)),s[c]=l.end,l.col=c}for(let l of o)l.cols=s.length,i.push(l);o=[],r=0};for(let s of e){let l={ev:s,start:s.start.getTime(),end:Math.max(s.end.getTime(),s.start.getTime()+9e5)};o.length&&l.start>=r&&a(),o.push(l),r=Math.max(r,l.end)}return a(),i}function vs(t,e){let i=t.home,o=new Date,r=matchMedia("(max-width:900px)").matches,a=e.view||(r?"agenda":"week"),s=e.off||0,l=new Set(e.hide||[]),c=C=>t.openPopup({...e,...C}),p=(t.events||[]).filter(C=>!l.has(C.cal)),u=i.calendars||[],h=a==="week"?Vc(o):Ve(o),f=new Date(h.getTime()+s*(a==="week"?7:a==="day"?1:7)*Oe),y=a==="day"?1:7,w=Array.from({length:y},(C,X)=>new Date(f.getTime()+X*Oe)),D=new Date(f.getTime()+y*Oe),F=p.filter(C=>C.start<D&&C.end>f),x=(C,X)=>X.filter(b=>b.start<new Date(C.getTime()+Oe)&&b.end>C),g=e.sel?p.find(C=>It(C)===e.sel):null,v=C=>c({sel:e.sel===It(C)?null:It(C)}),$=C=>bs(i,C.cal),A=(C,X="")=>d`<div class=${`cev ${X} ${e.sel===It(C)?"sel":""} ${C.start<=o&&C.end>o?"now":""}`} style=${`--c:${$(C)}`} @click=${b=>{b.stopPropagation(),v(C)}}>${C.summary}${at(C)?m:d`<small>${$t(C.start)}${C.location?" \xB7 "+C.location:""}</small>`}</div>`,k=a==="day"?f.toLocaleDateString(R(),{weekday:"long",day:"numeric",month:"long"}):`${f.toLocaleDateString(R(),{day:"numeric",month:"short"})} \u2013 ${new Date(D-1).toLocaleDateString(R(),{day:"numeric",month:"short"})}`,M=d`<div class="cbar">
    <div class="cnav"><button title=${n("Previous")} @click=${()=>c({off:s-1})}>‹</button><button class=${s?"":"on"} @click=${()=>c({off:0})}>${n("Today")}</button><button title=${n("Next")} @click=${()=>c({off:s+1})}>›</button><span class="rng">${k}${a==="week"?d` · ${n("week {n}",{n:Qc(f)})}`:m}</span></div>
    <div class="seg">${[["day",n("Day")],["week",n("Week")],["agenda",n("List")]].map(([C,X])=>d`<button class=${a===C?"on":""} @click=${()=>c({view:C,off:0})}>${X}</button>`)}</div>
  </div>`,L=m;if(a!=="agenda"){let C=F.filter(ee=>!at(ee)),X=F.filter(at),b=Math.min(8,...C.map(ee=>ee.start.getHours())),E=Math.max(20,...C.map(ee=>Math.min(24,Math.ceil((ee.end-Ve(ee.end))/36e5)||24))),P=Array.from({length:E-b},(ee,Ce)=>b+Ce),G=ee=>((ee-Ve(ee))/36e5-b)*rt,me=w.findIndex(ee=>ee.toDateString()===o.toDateString()),de=G(o),$n=ee=>{let Ce=Math.max(0,Math.floor((Ve(ee.start)-f)/Oe)),le=Math.min(y,Math.ceil((ee.end-f)/Oe));return[Ce+2,Math.max(Ce+3,le+2)]};L=d`<div class=${T({cwgrid:!0,one:y===1})} style=${`--n:${y}`}>
      <div class="chd"><div></div>${w.map((ee,Ce)=>d`<div class=${Ce===me?"today":""}>${ee.toLocaleDateString(R(),{weekday:r&&y>1?"narrow":"short"}).replace(".","")}<b>${ee.getDate()}</b></div>`)}</div>
      ${X.length?(()=>{let ee=[],Ce=X.map(le=>{let[lt,Be]=$n(le),Ne=ee.findIndex(Dt=>Dt<=lt);return Ne<0&&(Ne=ee.length,ee.push(0)),ee[Ne]=Be,{ev:le,a:lt,b:Be,r:Ne}});return d`<div class="cad"><span style=${`grid-row:1/${ee.length+1}`}>${n("all day")}</span>${Ce.map(le=>d`<div style=${`grid-column:${le.a}/${le.b};grid-row:${le.r+1}`}>${A(le.ev,"ad")}</div>`)}</div>`})():m}
      <div class="cbody" style=${`height:${P.length*rt}px`}>
        <div class="ctimes">${P.map(ee=>d`<div style=${`top:${(ee-b)*rt}px`}>${String(ee).padStart(2,"0")}</div>`)}</div>
        ${w.map((ee,Ce)=>d`<div class=${T({cday:!0,today:Ce===me})}>
          ${Kc(x(ee,C)).map(({ev:le,col:lt,cols:Be})=>{let Ne=Math.max(0,G(le.start<ee?ee:le.start)),Dt=Math.min(P.length*rt,G(le.end>new Date(ee.getTime()+Oe)?new Date(ee.getTime()+Oe-1):le.end));return d`<div class="cslot" style=${`top:${Ne}px;height:${Math.max(22,Dt-Ne)}px;left:calc(${lt/Be*100}% + 2px);width:calc(${100/Be}% - 4px)`}>${A(le)}</div>`})}
          ${Ce===me&&de>=0&&de<=P.length*rt?d`<div class="cnow" style=${`top:${de}px`}></div>`:m}
        </div>`)}
      </div>
    </div>`}let j=m;if(a==="agenda"){let C=w.map(X=>[X,x(X,F).filter(b=>b.end>o||Ve(b.start)>Ve(o)||s!==0).sort((b,E)=>at(E)-at(b)||b.start-E.start)]).filter(([,X])=>X.length);j=C.length?d`<div class="clist">${C.map(([X,b])=>d`<div class="cdh">${vi(X)}<small>${X.toLocaleDateString(R(),{day:"numeric",month:"long"})}</small></div>
      ${b.map(E=>d`<div class=${T({crow:!0,sel:e.sel===It(E),now:E.start<=o&&E.end>o})} style=${`--c:${$(E)}`} @click=${()=>v(E)}><i></i><span class="tm">${at(E)?n("all day"):$t(E.start)}</span><div>${E.summary}<small>${at(E)?Io(t,E.cal):`${$t(E.start)} \u2013 ${$t(E.end)}${E.location?" \xB7 "+E.location:""}`}</small></div></div>`)}`)}</div>`:d`<div class="sub" style="margin-top:16px">${n("Nothing planned in this period")}</div>`}let O=p.filter(C=>C.start<=o&&C.end>o),_=p.filter(C=>C.start>o).slice(0,3),B=d`<div class="cside">
    ${g?d`<div class="csh">${n("Event")}</div><div class="cdet" style=${`--c:${$(g)}`}><b>${g.summary}</b><div>${wi(g)}</div>${g.location?d`<div><ha-icon icon="mdi:map-marker-outline"></ha-icon>${g.location}</div>`:m}${g.description?d`<p>${g.description}</p>`:m}<small>${Io(t,g.cal)}${g.start>o?` \xB7 ${n("in {t}",{t:Zc(g.start)})}`:g.end>o?` \xB7 ${n("until {t}",{t:$t(g.end)})}`:""}</small></div>`:m}
    ${O.length?d`<div class="csh">${n("Now")}</div>${O.map(C=>A(C,"side"))}`:m}
    ${_.length?d`<div class="csh">${n("Next")}</div>${_.map(C=>d`<div class=${`cev side ${e.sel===It(C)?"sel":""}`} style=${`--c:${$(C)}`} @click=${()=>v(C)}>${C.summary}<small>${wi(C)}</small></div>`)}`:m}
    ${u.length>1?d`<div class="csh">${n("Calendars")}</div><div class="chips ccal">${u.map(C=>d`<button class=${l.has(C)?"":"on"} style=${`--c:${bs(i,C)}`} @click=${()=>c({hide:l.has(C)?[...l].filter(X=>X!==C):[...l,C]})}><i></i>${Io(t,C)}</button>`)}</div>`:m}
  </div>`;return d`${M}<div class=${T({cwrap:!0,agenda:a==="agenda"})}>${L}${j}${B}</div>`}var Zc=t=>{let e=Math.round((t-Date.now())/6e4);return e<60?n("{m} min",{m:e}):e<2880?n("{h}h {m}m",{h:Math.floor(e/60),m:e%60}):n("{n} days",{n:Math.round(e/1440)})},Qc=t=>{let e=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);let o=new Date(Date.UTC(e.getUTCFullYear(),0,1));return Math.ceil(((e-o)/Oe+1)/7)};var ws=`
  .popup .cbar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:4px;flex-wrap:wrap}
  .popup .cnav{display:flex;align-items:center;gap:4px}
  .popup .cnav button{height:32px;min-width:32px;padding:0 10px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.1);color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
  .popup .cnav button.on{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  .popup .cnav .rng{margin-left:10px;font-size:13px;font-weight:600;color:var(--fg-2)}
  .popup .cbar .seg{padding:3px}
  .popup .cbar .seg button{height:26px;padding:0 12px;font-size:11px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;border:0;border-radius:999px;background:none;color:var(--fg-2);font-family:inherit;cursor:pointer}
  .popup .cbar .seg button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .popup .cwrap{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:16px;margin-top:14px;align-items:start}
  .popup .cwrap.agenda{grid-template-columns:minmax(0,1fr) 230px}
  .popup .cwgrid{border:1px solid var(--line);border-radius:var(--r);overflow:hidden;background:rgba(0,0,0,.15);--tw:40px}
  .popup .chd{display:grid;grid-template-columns:var(--tw) repeat(var(--n),minmax(0,1fr));border-bottom:1px solid var(--line)}
  .popup .chd div{padding:9px 4px 7px;text-align:center;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-3)}
  .popup .chd div b{display:block;font-size:17px;letter-spacing:0;color:#fff;margin:3px auto 0;width:28px;height:28px;line-height:28px;border-radius:50%}
  .popup .chd div.today b{background:#fff;color:#1d1d1f}
  .popup .cad{display:grid;grid-template-columns:var(--tw) repeat(var(--n),minmax(0,1fr));grid-auto-rows:min-content;gap:2px 0;padding:3px 0;border-bottom:1px solid var(--line)}
  .popup .cad>span{grid-column:1;font-size:8px;letter-spacing:1px;text-transform:uppercase;color:var(--fg-3);padding:6px 0 0 6px;line-height:1.1}
  .popup .cad>div{min-width:0;padding:0 2px}
  .popup .cbody{position:relative;display:grid;grid-template-columns:var(--tw) repeat(var(--n),minmax(0,1fr));background-image:repeating-linear-gradient(to bottom,transparent 0 ${rt-1}px,rgba(255,255,255,.07) ${rt-1}px ${rt}px)}
  .popup .ctimes{position:relative}
  .popup .ctimes div{position:absolute;right:6px;font-size:10px;color:var(--fg-3);transform:translateY(-6px)}
  .popup .cday{position:relative;border-left:1px solid rgba(255,255,255,.07);min-width:0}
  .popup .cday.today{background:rgba(255,255,255,.04)}
  .popup .cslot{position:absolute}
  .popup .cnow{position:absolute;left:0;right:0;height:1px;background:var(--accent);z-index:3;pointer-events:none}
  .popup .cnow::before{content:"";position:absolute;left:-3px;top:-3px;width:7px;height:7px;border-radius:50%;background:var(--accent)}
  .popup .cev{height:100%;border-radius:5px;padding:4px 6px;font-size:11px;font-weight:700;line-height:1.25;overflow:hidden;border-left:3px solid var(--c);background:color-mix(in srgb,var(--c) 28%,rgba(0,0,0,.35));color:#fff;cursor:pointer;white-space:nowrap;text-overflow:ellipsis}
  .popup .cev small{display:block;font-weight:500;opacity:.75;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup .cev.ad{height:auto;padding:3px 6px;font-size:10px}
  .popup .cev.now{outline:1.5px solid rgba(255,255,255,.85)}
  .popup .cev.sel{background:color-mix(in srgb,var(--c) 55%,rgba(0,0,0,.2))}
  .popup .cev.side{height:auto;white-space:normal;margin-top:4px;padding:8px 10px;font-size:12px}
  .popup .cside{min-width:0}
  .popup .csh{font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:var(--fg-3);font-weight:700;margin:12px 0 2px}
  .popup .csh:first-child{margin-top:0}
  .popup .cdet{border-radius:var(--r-sm);border-left:3px solid var(--c);background:rgba(255,255,255,.08);padding:12px 14px;font-size:13px;font-weight:500;color:var(--fg-2);display:flex;flex-direction:column;gap:5px}
  .popup .cdet b{font-size:15px;color:#fff;font-weight:700}
  .popup .cdet div{display:flex;align-items:center;gap:6px}
  .popup .cdet ha-icon{--mdc-icon-size:15px;opacity:.7}
  .popup .cdet p{font-size:12px;line-height:1.45;opacity:.8;white-space:pre-line;max-height:120px;overflow:auto}
  .popup .cdet small{font-size:11px;opacity:.6}
  .popup .chips.ccal{margin-top:8px}
  .popup .chips.ccal button i{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--c);margin-right:6px;vertical-align:0}
  .popup .chips.ccal button:not(.on) i{opacity:.4}
  .popup .clist{display:flex;flex-direction:column;gap:3px}
  .popup .cdh{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-2);margin:12px 2px 4px}
  .popup .cdh:first-child{margin-top:0}
  .popup .cdh small{font-size:11px;letter-spacing:0;text-transform:none;font-weight:500;color:var(--fg-3)}
  .popup .crow{display:grid;grid-template-columns:4px 56px 1fr;gap:12px;align-items:center;padding:10px 12px;border-radius:var(--r-sm);background:rgba(255,255,255,.08);border:1px solid var(--line);font-size:14px;font-weight:600;cursor:pointer}
  .popup .crow i{display:block;width:4px;height:100%;min-height:28px;border-radius:2px;background:var(--c)}
  .popup .crow .tm{font-size:12px;font-weight:700;color:var(--fg-2)}
  .popup .crow small{display:block;font-size:11px;font-weight:500;opacity:.65;margin-top:1px}
  .popup .crow.now{background:rgba(255,255,255,.18)}
  .popup .crow.sel{border-color:var(--line-on);background:rgba(255,255,255,.22)}
  @media (max-width:900px){
    .popup .cwrap,.popup .cwrap.agenda{grid-template-columns:1fr;gap:12px}
    .popup .cwgrid{--tw:28px}
    .popup .chd div{font-size:8px;padding:6px 2px 5px}
    .popup .chd div b{font-size:13px;width:22px;height:22px;line-height:22px}
    .popup .cev{font-size:9px;padding:2px 3px;border-left-width:2px}
    .popup .cev small{display:none}
    .popup .cnav .rng{display:none}
  }
`;var fn=t=>new Date(t).toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})),De=(t,e=1)=>t==null?"\u2013":t.toLocaleString(R(),{maximumFractionDigits:e}),st=t=>t.stopPropagation(),ed=(t,e)=>{let i=t.motion;if(!i||t.motionOn)return!1;let o=Date.now()-new Date(i.last_changed),r=Date.now()-new Date(e.state?.last_changed);return o>45*6e4&&r>45*6e4};function xs(t,e){let i=t.home,o=t.config.lightSliders!==!1,r=t.rooms.filter(c=>c.ents.lights.some(p=>!N(t,p.id).hidden)),a=(c,p)=>{let u=p.state,h=I(u),f=Je(u),y=h?Math.round((u.attributes.brightness||255)/2.55):0,w=h&&ed(c,p);return d`<li class=${T({on:h,tap:!0,lrow:!0,sl:o&&f.dim})} @click=${()=>t.call("light","toggle",{entity_id:p.id})}>
      <img class="ico" src=${ie("lamp")} alt="">
      <div>${J(t,p)}<small>${h?xe(u.last_changed):n("Off")}${w?d` · <b class="hint">${n("nobody in the room")}</b>`:m}</small>
        ${o&&f.dim?d`<input type="range" class="ls" min="1" max="100" .value=${String(y)} @click=${st} @pointerdown=${st} @change=${D=>t.call("light","turn_on",{entity_id:p.id,brightness_pct:+D.target.value})}>`:m}</div>
      <span class="st">${h?f.dim?`${y}%`:n("On"):n("Off")}</span></li>`},s=c=>{let p=c.ents.lights.filter(h=>!N(t,h.id).hidden),u=p.filter(h=>I(h.state));return u.length?d`<div class="prow lr"><span>${c.name}<b>${u.length?` \xB7 ${pe(u.length,"{n} on","{n} on")}`:""}</b></span>${u.length?d`<button class="lnk" @click=${()=>t.call("light","turn_off",{entity_id:u.map(h=>h.id)})}>${n("off")}</button>`:d`<button class="lnk" @click=${()=>t.call("light","turn_on",{entity_id:p.map(h=>h.id)})}>${n("on")}</button>`}</div>
      <ul style="margin-top:6px">${u.map(h=>a(c,h))}</ul>`:m},l=[...r].sort((c,p)=>(p.ents.lights.some(u=>I(u.state))?1:0)-(c.ents.lights.some(u=>I(u.state))?1:0));return e.wrap(n("Lights"),i.lightsOn.length?n("{n} on",{n:i.lightsOn.length}):n("All off"),n("of {n} lights",{n:i.lights.length}),d`
    ${e.modes([{label:n("All off"),go:()=>i.lightsOn.length&&t.call("light","turn_off",{entity_id:i.lightsOn.map(c=>c.id)})},{label:o?n("Hide sliders"):n("Show sliders"),on:o,go:()=>t.saveUser({lightSliders:o?!1:void 0})}],"n2")}
    ${i.lightsOn.length?l.map(s):d`<div class="sub" style="margin-top:16px">${n("All lights are off")}</div>`}`,"lights")}function td(t,e){let i=Object.values(t.hass.states),o=new Map;for(let p of i){let u=/precipitation_forecast_(average|total)_(\d+)m$/i.exec(p.entity_id),h=S(p.state);if(!u||h==null)continue;let f=+u[2];o.has(f)||o.set(f,u[1]==="total"?h:h*f/60)}let r=[...o.keys()].sort((p,u)=>p-u),a=null,s=0,l=!1;if(r.length>=3){let p=[],u=0,h=0;for(let f of r)p.push({from:u,to:f,mmh:Math.max(0,(o.get(f)-h)/(f-u)*60)}),u=f,h=o.get(f);s=Math.min(u,120),l=!0,a=Array.from({length:24},(f,y)=>{let w=(y+.5)*s/24;return p.find(D=>w>=D.from&&w<D.to)?.mmh??0})}else{let p=(e||[]).filter(h=>new Date(h.datetime)>Date.now()-36e5).slice(0,6);if(!p.length||!p.some(h=>h.precipitation!=null))return null;s=p.length*60;let u=p.map(h=>h.precipitation||0);a=Array.from({length:24},(h,f)=>{let y=(f+.5)/24*u.length-.5,w=Math.max(0,Math.floor(y)),D=Math.min(u.length-1,w+1),F=Math.min(1,Math.max(0,y-w));return u[w]*(1-F)+u[D]*F})}return{pts:a.map((p,u)=>(a[u-1]??p)*.25+p*.5+(a[u+1]??p)*.25),minutes:s,minute:l}}var nd=t=>{if(!t)return"";let e=t.minutes/t.pts.length,i=t.pts.map((s,l)=>s>=.1?l:-1).filter(s=>s>=0);if(!i.length)return t.minute?n("Dry for the next 2 hours"):n("Dry for the next hours");let o=i[0];for(;i.includes(o+1);)o++;let r=i[0]*e,a=Math.round((o+1-i[0])*e);return r<(t.minute?10:30)?n("Raining now, about {m} min to go",{m:a}):n("Rain from {t}, about {m} min",{t:fn(Date.now()+r*6e4),m:a})};function ys(t,e,i){let o=t.home,r=o.weather,a=r.attributes,s=e.forecast||[],l=(e.dailyForecast||[]).slice(0,7),c=s.filter(k=>k.datetime&&new Date(k.datetime)-Date.now()<36e5*30&&new Date(k.datetime)>Date.now()-36e5).slice(0,8),p=td(t,s),u=p?Math.max(1,...p.pts):1,h=k=>ft(k,26),f=k=>k.precipitation_probability!=null?`${Math.round(k.precipitation_probability)}%`:k.precipitation?`${k.precipitation} mm`:"",y=new Date().toDateString(),w=Math.min(...l.map(k=>S(k.templow)??S(k.temperature)??0)),D=Math.max(...l.map(k=>S(k.temperature)??0)),F=Math.max(1,D-w),x=k=>typeof k=="number"?[n("N"),n("NE"),n("E"),n("SE"),n("S"),n("SW"),n("W"),n("NW")][Math.round(k/45)%8]:k,g=o.sun,v=Gn(a),$=[v!=null?{v:Math.round(v)+"\xB0",u:"",n:n("Feels like")}:null,a.wind_speed!=null?{v:Math.round(a.wind_speed),u:`${a.wind_speed_unit||n("km/h")}${a.wind_bearing!=null?" "+x(a.wind_bearing):""}`,n:n("Wind")}:null,a.humidity!=null?{v:Math.round(a.humidity),u:"%",n:n("Humidity")}:null,a.pressure!=null?{v:Math.round(a.pressure),u:a.pressure_unit||"hPa",n:n("Pressure")}:null,a.uv_index!=null?{v:a.uv_index,u:"",n:n("UV index")}:null,g?{v:fn(g.attributes.next_rising),u:"",n:n("Sunrise")}:null,g?{v:fn(g.attributes.next_setting),u:"",n:n("Sunset")}:null,a.visibility!=null?{v:a.visibility,u:a.visibility_unit||"km",n:n("Visibility")}:null].filter(Boolean).slice(0,6),A=d`<div class="wxhd"><div><b>${Math.round(S(a.temperature)??0)}°${ce()}${vt(r.state)}</b><span>${[v!=null?n("Feels like {v}",{v:Math.round(v)+"\xB0"}):null,nd(p)||null].filter(Boolean).map((k,M)=>d`${M?ce():m}${k}`)}${e.loading&&!v?n("Loading\u2026"):m}</span></div></div>`;return i.wrap(n("Weather"),d`<div class="skybg">${Wn(t,r.state,"popup")}</div>${A}`,"",d`
    ${p?d`<div class="prow" style="margin-top:4px"><span>${p.minute?n("Next 2 hours"):n("Next hours")}</span><b>mm/h</b></div>
      <div class="rain">${p.pts.map((k,M)=>{let L=fn(Date.now()+(M+.5)*p.minutes/p.pts.length*6e4);return d`<i class=${e.rainSel===M?"sel":""} style=${`height:${Math.max(4,k/u*100)}%`} data-tip=${`${L} \xB7 ${De(k)} mm/h`} @click=${()=>t.openPopup({...e,rainSel:e.rainSel===M?void 0:M})}></i>`})}</div>
      <div class="bars-x">${[0,.25,.5,.75,1].map(k=>d`<span>${k?fn(Date.now()+k*p.minutes*6e4):n("now")}</span>`)}</div>`:m}
    ${c.length?d`<div class="prow"><span>${n("Per hour")}</span><b>${c.some(k=>k.precipitation_probability!=null)?n("chance of rain"):""}</b></div>
      <div class="fc hours h8">${c.map((k,M)=>d`<div class=${M===0?"now":""}>${new Date(k.datetime).toLocaleTimeString(R(),re({hour:"2-digit"}))}${h(k.condition)}<b>${Math.round(k.temperature)}°</b>${f(k)?d`<em>${f(k)}</em>`:m}</div>`)}</div>`:m}
    ${l.length?d`<div class="prow"><span>${n("This week")}</span><b>${Math.round(w)}° … ${Math.round(D)}°</b></div>
      <div class="wk">${l.map(k=>{let M=new Date(k.datetime),L=M.toDateString()===y,j=S(k.templow),O=S(k.temperature);return d`<div class=${T({wd:!0,today:L})}><span>${L?n("Today"):M.toLocaleDateString(R(),{weekday:"short"}).replace(".","")}</span>${ft(k.condition,22)}<span class="lo">${j!=null?Math.round(j)+"\xB0":""}</span><div class="range"><i style=${`left:${((j??O)-w)/F*100}%;width:${Math.max(4,((O??j)-(j??O))/F*100)}%`}></i></div><span class="hi">${O!=null?Math.round(O)+"\xB0":""}</span><em>${f(k)}</em></div>`})}</div>`:m}
    ${!c.length&&!l.length?d`<div class="sub">${e.loading?n("Loading\u2026"):n("No forecast available")}</div>`:m}
    ${$.length?d`<div class="wkpi">${$.map(k=>d`<div><b>${k.v}<small>${k.u}</small></b><span>${k.n}</span></div>`)}</div>`:m}`,"wxsky")}function ks(t,e,i){let o=t.hass,r=t.home.energy,a=t.config.home?.energy||{},s=S(a.price),l=Yi(t);(r.today||a.solarToday)&&e.hourly===void 0&&t.loadHourly(e);let c=(j,O)=>j?`${De(S(j.state))} ${O}`:"\u2013",p=S(r.today?.state),u=S(o.states[a.solarToday]?.state),h=(j,O,_="")=>d`<div class=${`node ${_}`}><b>${j!=null?`${De(Math.abs(j),0)} W`:"\u2013"}</b><small>${O}</small></div>`,f=(j,O)=>d`<div class="arrow"><span>${j}</span><i></i>${O?d`<span>${O}</span>`:m}</div>`,y=l&&l.solar!=null?d`<div class="flow">
      ${h(l.solar,n("Solar"))}${f(l.house!=null?`\u2192 ${De(Math.max(0,Math.min(l.solar,l.house)),0)} W`:"",l.grid!=null&&l.grid<0?n("{w} W to the grid",{w:De(-l.grid,0)}):"")}${h(l.house,n("House"),"main")}
      ${l.soc!=null||l.batt!=null?d`<div class="node bat"><b>${l.soc!=null?`${Math.round(l.soc)}%`:"\u2013"}</b><small>${n("Battery")}${l.batt?` \xB7 ${l.batt>0?n("charging"):n("discharging")} ${De(Math.abs(l.batt),0)} W`:""}</small></div>`:d`<div></div>`}
      ${f(l.grid!=null?l.grid>=0?`\u2190 ${De(l.grid,0)} W`:`\u2192 ${De(-l.grid,0)} W`:"",s&&l.grid>0?`\u20AC ${De(l.grid/1e3*s,2)} / ${n("hour")}`:"")}${h(l.grid,l.grid!=null&&l.grid<0?n("Grid (export)"):n("Grid"))}
    </div>`:m,w=l?.house!=null?`${De(l.house,0)} W`:c(r.power,"W"),D=l&&l.solar!=null?[l.own!=null?n("{n}% own power",{n:Math.round(l.own*100)}):null,l.batt?l.batt>0?n("battery charging"):n("battery discharging"):null,l.grid!=null?l.grid>=0?n("grid {w} W",{w:De(l.grid,0)}):n("{w} W back",{w:De(-l.grid,0)}):null].filter(Boolean).join(" \xB7 "):n("Now"),F=e.hourly===void 0?null:e.hourly,x=e.solarHourly||[],g=Math.max(...(F||[]).map(j=>j.v),...x.map(j=>j.v),.001),v=new Date().getHours(),$=j=>x.find(O=>O.t.getHours()===j.getHours())?.v||0,A=F?F.length?d`<div class="ebars">${F.map(j=>d`<i class=${T({now:j.t.getHours()===v})} style=${`height:${Math.max(3,j.v/g*100)}%`} title=${`${j.t.getHours()}:00 \xB7 ${j.v.toFixed(2)} kWh`}><b style=${`height:${Math.min(100,$(j.t)/Math.max(j.v,.001)*100)}%`}></b></i>`)}</div><div class="bars-x"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>`:d`<div class="sub">${n("No data for today yet")}</div>`:d`<div class="sub">${n("Loading\u2026")}</div>`,k=new Set([r.power?.entity_id,a.solar,a.batteryPower].filter(Boolean)),M=t.rooms.flatMap(j=>j.ents.appliances.filter(O=>O.power).map(O=>({a:O,rm:j}))),L=Object.values(o.states).filter(j=>H(j.entity_id)==="sensor"&&["W","kW"].includes(j.attributes.unit_of_measurement)&&S(j.state)!=null&&!k.has(j.entity_id)&&!o.entities?.[j.entity_id]?.hidden).map(j=>({s:j,w:j.attributes.unit_of_measurement==="kW"?S(j.state)*1e3:S(j.state)})).filter(j=>j.w>1).sort((j,O)=>O.w-j.w).slice(0,5).map(j=>{let O=M.find(X=>X.a.power.id===j.s.entity_id),_=O?.rm||t.rooms.find(X=>X.ents.all.some(b=>b.id===j.s.entity_id)),B=O?.a.switch,C=_?.motion&&!_.motionOn&&Date.now()-new Date(_.motion.last_changed)>45*6e4;return{...j,rm:_,sw:B,nm:O?N(t,O.a.id).name||Ee(o,O.a.device):(j.s.attributes.friendly_name||j.s.entity_id).replace(/ (power|vermogen)$/i,""),idle:C}});return i.wrap(n("Energy"),w,D,d`${y}
    ${r.today||a.solarToday?d`<div class="prow"><span>${n("Today")}</span><b>${[p!=null?`${De(p)} kWh ${n("today")}`:null,u!=null?`${De(u)} kWh ${n("solar")}`:null,s&&p!=null?`\u20AC ${De(p*s,2)}`:null].filter(Boolean).join(" \xB7 ")}</b></div>${A}`:m}
    ${L.length?d`<div class="prow"><span>${n("Biggest consumers now")}</span><b>${n("tap = details, the button switches")}</b></div>
      <ul style="margin-top:8px">${L.map(j=>d`<li class=${T({on:j.sw?I(j.sw.state):!1,tap:!0})} @click=${()=>t.moreInfo(j.s.entity_id)}>${oe(j.s.attributes.icon||"mdi:power-plug-outline",j.s.attributes.icon?null:"plug")}<div>${j.nm}<small>${[j.rm?.name,j.idle?d`<b class="hint">${n("nobody in the room")}</b>`:null].filter(Boolean).map((O,_)=>d`${_?" \xB7 ":""}${O}`)}</small></div><span class="st">${De(j.w,0)} W${j.sw?d`<button class="sw" title=${I(j.sw.state)?n("Turn off"):n("Turn on")} @click=${O=>{st(O),t.call("switch","toggle",{entity_id:j.sw.id})}}><ha-icon icon="mdi:power"></ha-icon></button>`:m}</span></li>`)}</ul>`:m}
    <ul>${r.returned?i.li("mdi:transmission-tower-export",n("Returned"),c(r.returned,"kWh")):m}${r.gas?i.li("mdi:fire",n("Gas"),c(r.gas,"m\xB3")):m}</ul>`)}var id=524288,od=4096;function $s(t,e,i){let o=t.hass,r=ii(t,e.e),a=r.main,s=Math.round((a.attributes.volume_level??0)*100),l=r.playing,c=(_,B={})=>t.call("media_player",_,{entity_id:e.e.id,...B}),p=_=>t.call("media_player",_,{entity_id:r.ctl}),u=r.info?.attributes||{},h=S(u.media_duration),f=S(u.media_position),y=f!=null&&h?Math.min(h,f+(l&&u.media_position_updated_at?(Date.now()-new Date(u.media_position_updated_at))/1e3:0)):null,w=_=>`${Math.floor(_/60)}:${String(Math.floor(_%60)).padStart(2,"0")}`;Qn(t,"media",l&&h>0);let D=u.media_content_type==="music"||!!u.media_artist,F=[u.media_artist,u.media_album_name,r.app?.name||(u.app_name&&!/^(launcher|home)$/i.test(u.app_name)?u.app_name:null)||(D?null:a.attributes.source)].filter(Boolean).join(" \xB7 "),x=new Set(t.rooms.flatMap(_=>_.ents.media.flatMap(B=>B.linked||[]))),g=t.rooms.flatMap(_=>_.ents.media.map(B=>({...B,room:_}))).filter(_=>!N(t,_.id).hidden&&(_.id===e.e.id||!x.has(_.id)));g.some(_=>_.id===e.e.id)||g.unshift({...e.e,room:t.room}),g.sort((_,B)=>(_.id===e.e.id?0:1)-(B.id===e.e.id?0:1));let v=_=>(o.states[_.id]?.attributes.supported_features&id)>0,$=a.attributes.group_members||[],A=_=>$.includes(_.id)&&_.id!==e.e.id,k=_=>A(_)?t.call("media_player","unjoin",{entity_id:_.id}):t.call("media_player","join",{entity_id:e.e.id,group_members:[...$.filter(B=>B!==e.e.id),_.id]}),M=g.filter(_=>_.id!==e.e.id&&v(_)&&!q(o.states[_.id])),L=g.map(_=>o.states[_.id]).filter(_=>_&&["playing","paused"].includes(_.state)),j=_=>{let B=o.states[_.id];if(!B)return m;let C=ii(t,_),X=q(B),b=B.attributes.volume_level,E=_.id===e.e.id,P=X?n("Unavailable"):C.title?`${C.title}${C.artist?" \xB7 "+C.artist:""}`:C.app&&!C.off?C.app.name:C.off?n("Off"):B.state==="playing"?n("Playing"):B.state==="paused"?n("Paused"):n("Idle");return d`<li class=${T({on:C.playing,mrow:!0,me:E})} @click=${()=>{E||t.openPopup({type:"media",e:_})}}>
      ${oe(C.artist?"mdi:music-note-outline":"mdi:television-play",C.artist?"music":"tv")}
      <div>${J(t,_)}${E?d` <em>${n("this")}</em>`:m}${A(_)?d` <em>${n("grouped")}</em>`:m}<small>${_.room?.name?_.room.name+" \xB7 ":""}${P}</small>
        ${b!=null&&!X?d`<input type="range" class="ls" min="0" max="100" .value=${String(Math.round(b*100))} @click=${st} @pointerdown=${st} @change=${G=>t.call("media_player","volume_set",{entity_id:_.id,volume_level:+G.target.value/100})}>`:m}</div>
      <span class="st">${!E&&v(e.e)&&v(_)&&!X?d`<button class=${T({sw:!0,on:A(_)})} title=${A(_)?n("Unjoin"):n("Join this player")} @click=${G=>{st(G),k(_)}}><ha-icon icon=${A(_)?"mdi:link-variant":"mdi:link-variant-plus"}></ha-icon></button>`:m}${!E&&!X?C.off?d`<button class="sw" title=${n("On")} @click=${G=>{st(G),t.call("media_player","turn_on",{entity_id:_.id})}}><ha-icon icon="mdi:power"></ha-icon></button>`:d`<button class=${T({sw:!0,on:B.state==="playing"})} title=${B.state==="playing"?n("Pause"):n("Play")} @click=${G=>{st(G),t.call("media_player","media_play_pause",{entity_id:C.ctl})}}><ha-icon icon=${B.state==="playing"?"mdi:pause":"mdi:play"}></ha-icon></button>`:m}</span></li>`},O=(_,B,C,X="")=>d`<button class=${X} title=${B} @click=${C}><ha-icon icon=${_}></ha-icon></button>`;return i.wrap(`${n("Media")} \xB7 ${J(t,e.e)}`,"","",d`
    ${r.title&&!r.off?d`<div class="mhead">${r.art?d`<div class="mart sq" style=${`background-image:url("${r.art}")`}></div>`:m}<div class="mi">
      <b>${r.title}</b>${F?d`<small>${F}</small>`:m}
      ${h&&y!=null?d`<div class="seek" @click=${_=>{if(!(a.attributes.supported_features&od))return;let B=_.currentTarget.getBoundingClientRect();c("media_seek",{seek_position:Math.round((_.clientX-B.left)/B.width*h)})}}><i style=${`width:${y/h*100}%`}></i></div><div class="bars-x"><span>${w(y)}</span><span>${w(h)}</span></div>`:m}</div></div>`:m}
    <div class="modes icons">${O("mdi:skip-previous",n("Previous"),()=>p("media_previous_track"))}${O(l?"mdi:pause":"mdi:play",l?n("Pause"):n("Play"),()=>p("media_play_pause"),l?"on":"")}${O("mdi:skip-next",n("Next"),()=>p("media_next_track"))}${O("mdi:power",r.off?n("On"):n("Off"),()=>c(r.off?"turn_on":"turn_off"))}</div>
    ${a.attributes.volume_level!=null?i.range(n("Volume"),s,_=>c("volume_set",{volume_level:_/100})):m}
    ${a.attributes.source_list&&!D&&a.attributes.source_list.length<=12?d`<div class="chips" style="margin-top:14px">${a.attributes.source_list.map(_=>d`<button class=${_===a.attributes.source?"on":""} @click=${()=>c("select_source",{source:_})}>${_}</button>`)}</div>`:m}
    ${g.length>1?d`<div class="prow"><span>${n("Players")}</span><b>${[L.length?pe(L.length,"{n} playing","{n} playing"):null,$.length>1?n("group of {n}",{n:$.length}):null].filter(Boolean).join(" \xB7 ")}</b></div>
      <ul style="margin-top:8px">${g.map(j)}</ul>
      ${i.modes([...M.length&&v(e.e)?[{label:$.length>1?n("Ungroup"):n("Everywhere"),on:$.length>1,go:()=>$.length>1?t.call("media_player","unjoin",{entity_id:$.filter(_=>_!==e.e.id)}):t.call("media_player","join",{entity_id:e.e.id,group_members:M.map(_=>_.id)})}]:[],...L.length?[{label:n("Stop all"),go:()=>t.call("media_player","media_stop",{entity_id:L.map(_=>_.entity_id)})}]:[]],"n2")}`:m}
    ${r.info&&r.info!==a?d`<ul>${i.li("mdi:link-variant",n("Info from"),r.info.attributes.friendly_name||r.info.entity_id,{sub:n("linked player"),onclick:()=>t.moreInfo(r.info.entity_id)})}</ul>`:m}`,"media")}function Ds(t,e,i){let o=t.events||[],r=new Date,a=o.find(l=>l.end>r),s=o.filter(l=>l.end>r&&l.start<new Date(r.getTime()+7*864e5));return i.wrap(n("Calendar"),a?a.summary:n("Nothing planned"),a?`${wi(a)} \xB7 ${pe(s.length,"{n} event this week","{n} events this week")}`:n("The coming week"),vs(t,e),"wide cal")}var _s=`
  /* lights: a room header with its own on/off, rows with a slider */
  .popup .prow.lr{margin-top:16px}
  .popup .prow.lr span b{font-weight:600;color:var(--fg-3)}
  .popup .lnk{border:0;background:none;color:var(--fg-2);font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;padding:4px 6px}
  .popup li.lrow{align-items:start}
  .popup li.lrow>img.ico{margin-top:2px}
  .popup li .hint{color:#ffb8a6;font-weight:600}
  .popup li input.ls{grid-column:auto;width:100%;height:6px;margin:10px 0 2px;background:rgba(255,255,255,.25)}
  .popup li.on input.ls{background:rgba(255,255,255,.35)}
  .popup li input.ls::-webkit-slider-thumb{width:16px;height:16px}
  .popup li input.ls::-moz-range-thumb{width:16px;height:16px}
  .popup li .st .sw{margin-left:10px;width:30px;height:30px;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:inline-grid;place-items:center;vertical-align:middle}
  .popup li .st .sw.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .popup li .st .sw ha-icon{--mdc-icon-size:15px}
  .popup li.on .st .sw{background:rgba(0,0,0,.25);border-color:transparent}
  .popup li.on .st .sw.on{background:#fff;color:#1d1d1f}
  /* weather: rain bars, eight hours, a day per row with its temperature range, small tiles */
  .popup .rain{display:flex;align-items:flex-end;gap:2px;height:44px;margin-top:10px;padding:0 1px}
  .popup .rain i{flex:1;border-radius:2px 2px 0 0;background:#7db8ff;opacity:.85}
  .popup .wxhd{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:14px}
  .popup .wxhd b{display:block;font-size:36px;font-weight:700;letter-spacing:-.8px;line-height:1.1}
  .popup .wxhd{letter-spacing:0}
  .popup .wxhd b .dt{margin:0 10px;vertical-align:6px;width:5px;height:5px}
  .popup .wxhd span{display:block;font-size:14px;font-weight:500;letter-spacing:0;line-height:1.5;color:var(--fg-2);margin-top:8px}
  .popup .wxhd span .dt{margin:0 8px;vertical-align:3px}
  .popup .wxhd>.wxe{font-size:56px;line-height:1;flex:none}
  .popup .wxe{font-style:normal;display:inline-block}
  .popup .fc div .wxe{display:block;font-size:22px;line-height:1;margin:6px auto}
  .popup .wd .wxe{font-size:18px;line-height:1;text-align:center}
  .popup .fc.hours.h8 div em{color:#9cc7ff;opacity:1}
  .popup .rain{overflow:visible;margin-top:34px}
  .popup .rain i{cursor:pointer;position:relative}
  .popup .rain i:hover,.popup .rain i.sel{background:#fff}
  .popup .rain i::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%) translateY(4px);padding:5px 9px;border-radius:6px;background:#fff;color:#1d1d1f;font-size:11px;font-weight:700;letter-spacing:0;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .12s,transform .12s;z-index:2}
  .popup .rain i::before{content:"";position:absolute;left:50%;bottom:calc(100% + 3px);transform:translateX(-50%);border:5px solid transparent;border-top-color:#fff;border-bottom:0;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2}
  .popup .rain i:hover::after,.popup .rain i.sel::after,.popup .rain i:hover::before,.popup .rain i.sel::before{opacity:1;transform:translateX(-50%)}
  .popup .rain i:first-child::after{left:0;transform:none}
  .popup .rain i:last-child::after{left:auto;right:0;transform:none}
  .popup .seek{position:relative;overflow:visible}
  .popup .seek i{position:relative}
  .popup .seek i::after{content:"";position:absolute;right:-6px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}
  .popup .modes.icons button{padding:11px 0}
  .popup .modes.icons button ha-icon{--mdc-icon-size:22px;display:block;margin:0 auto}
  .popup.lights{max-width:min(760px,calc(100vw - 32px));width:min(760px,calc(100vw - 32px))}
  .popup .fc.hours.h8{grid-template-columns:repeat(8,1fr);margin-top:8px}
  .popup .fc.hours.h8 div{padding:8px 0}
  .popup .fc.hours.h8 div.now{background:rgba(255,255,255,.2)}
  .popup .fc div img.ico{width:24px;height:24px;display:block;margin:5px auto}
  .popup .wk{display:flex;flex-direction:column;gap:3px;margin-top:8px}
  .popup .wd{display:grid;grid-template-columns:62px 24px 36px 1fr 36px 44px;align-items:center;gap:8px;font-size:12px;font-weight:600;padding:6px 10px;border-radius:var(--r-sm);background:rgba(255,255,255,.06)}
  .popup .wd.today{background:rgba(255,255,255,.16)}
  .popup .wd img.ico{width:22px;height:22px}
  .popup .wd .lo,.popup .wd .hi{text-align:right;font-weight:700}
  .popup .wd .lo{color:var(--fg-3)}
  .popup .wd .range{height:5px;border-radius:3px;background:rgba(255,255,255,.12);position:relative}
  .popup .wd .range i{position:absolute;top:0;height:100%;border-radius:3px;background:linear-gradient(90deg,#7db8ff,#f2b63a)}
  .popup .wd em{font-style:normal;font-size:10px;color:#9cc7ff;text-align:right}
  .popup .wkpi{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:14px}
  .popup .wkpi div{padding:10px 12px;border-radius:var(--r-sm);background:rgba(255,255,255,.08);border:1px solid var(--line)}
  .popup .wkpi b{display:block;font-size:18px;font-weight:700;letter-spacing:-.3px;white-space:nowrap}
  .popup .wkpi b small{font-size:11px;font-weight:600;color:var(--fg-3);margin-left:4px;letter-spacing:0}
  .popup .wkpi span{font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--fg-3);font-weight:700}
  /* energy: the flow block and bars with the solar share */
  .popup .flow{display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:6px 8px;margin-top:16px;align-items:center}
  .popup .node{border-radius:var(--r-sm);background:rgba(255,255,255,.08);border:1px solid var(--line);padding:12px 8px;text-align:center;min-width:0}
  .popup .node b{display:block;font-size:19px;font-weight:700;letter-spacing:-.4px;white-space:nowrap}
  .popup .node small{display:block;font-size:9px;letter-spacing:1.2px;text-transform:uppercase;color:var(--fg-3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup .node.main{background:rgba(255,255,255,.2);border-color:var(--line-on)}
  .popup .node.bat small{white-space:normal;line-height:1.3}
  .popup .arrow{font-size:11px;color:var(--fg-2);text-align:center;font-weight:600;min-width:0}
  .popup .arrow span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup .arrow i{display:block;height:2px;background:linear-gradient(90deg,rgba(255,255,255,.1),#fff,rgba(255,255,255,.1));margin:4px 0;border-radius:1px}
  .popup .ebars{display:flex;align-items:flex-end;gap:3px;height:70px;margin-top:14px;padding:0 2px}
  .popup .ebars i{flex:1;position:relative;border-radius:3px 3px 0 0;background:rgba(255,255,255,.3);min-height:3px;overflow:hidden}
  .popup .ebars i.now{background:rgba(255,255,255,.55)}
  .popup .ebars i b{position:absolute;left:0;right:0;bottom:0;background:var(--accent);opacity:.9}
  /* media: artwork square with the title, a seek bar, players with a volume each */
  .popup .mhead{display:flex;gap:16px;align-items:center;margin-top:14px}
  .popup .mart.sq{width:88px;height:88px;flex:none;margin:0}
  .popup .mi{flex:1;min-width:0}
  .popup .mi b{display:block;font-size:26px;font-weight:700;letter-spacing:-.5px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup.media .big,.popup.media .sub{display:none}
  .popup.media .mhead{margin-top:18px}
  .popup .mi small{display:block;font-size:13px;color:var(--fg-2);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup .seek{height:5px;border-radius:3px;background:rgba(255,255,255,.2);margin-top:12px;cursor:pointer}
  .popup .seek i{display:block;height:100%;background:#fff;border-radius:3px}
  .popup li.mrow{align-items:start}
  .popup li.mrow em{font-style:normal;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:2px 6px;border-radius:999px;background:rgba(255,255,255,.18);vertical-align:2px}
  .popup li.mrow .st .sw{margin-left:4px}
  .popup.cal{max-width:min(1040px,calc(100vw - 32px));width:min(1040px,calc(100vw - 32px))}
  @media (max-width:900px){
    .popup .wkpi{grid-template-columns:1fr 1fr}
    .popup .wd{grid-template-columns:52px 22px 30px 1fr 30px 36px;gap:6px;font-size:11px}
    .popup .fc.hours.h8{grid-template-columns:repeat(4,1fr)}
    .popup .fc.hours.h8 div:nth-child(n+5){display:none}
    .popup .flow{grid-template-columns:1fr 1fr 1fr;gap:4px}
    .popup .node b{font-size:15px}
    .popup .mart.sq{width:64px;height:64px}
    .popup.cal,.popup.lights{width:calc(100% - 32px);max-width:none}
    .popup .wxhd b{font-size:28px}
    .popup .wxhd>.wxe{font-size:44px}
  }
`;var Cs=Gt`
  :host{
    --fg:#fff; --fg-2:rgba(255,255,255,.78); --fg-3:rgba(255,255,255,.55);
    --card:rgba(255,255,255,.10); --card-on:rgba(255,255,255,.34);
    --line:rgba(255,255,255,.14); --line-on:rgba(255,255,255,.38); --accent:#f2b63a;
    --pad:8vw; --u:clamp(1px, min(.07vw, .12vh), 1.25px); --card-h:calc(200 * var(--u)); --card-w:calc(var(--card-h) * 1.6); --card-gap:6px;
    --r:8px; --r-sm:6px; --ease:cubic-bezier(.2,.7,.2,1);
    --font:"Hanken Grotesk",Roboto,system-ui,sans-serif;
    display:block;height:100vh;overflow:hidden;position:relative;
    font-family:var(--font);color:var(--fg);-webkit-font-smoothing:antialiased;font-feature-settings:"tnum" 1;
    background:#222;
  }
  /* photo with a slow drift; the dark wash sits only where the text is (radial, bottom-left) plus a light top/bottom gradient */
  .bg{position:absolute;inset:0;z-index:0;background:var(--bg) center center / cover no-repeat;animation:fadeIn .4s ease-out both,kb 40s ease-in-out infinite alternate;transform-origin:60% 40%;pointer-events:none}
  .bg::after{content:"";position:absolute;inset:0;background:radial-gradient(90% 70% at 18% 62%, rgba(20,20,22,.55) 0%, rgba(20,20,22,0) 100%),linear-gradient(to bottom, rgba(51,51,51,.62) 0%, rgba(51,51,51,.55) 50%, rgba(51,51,51,.45) 100%)}
  .bg.out{animation:none;z-index:0}
  .bg.plain{background:radial-gradient(120% 90% at 15% 0%,#3d454d 0%,#2a2f35 55%,#1d2125 100%);animation:none}
  .bg.grad{background:linear-gradient(160deg,hsl(var(--hue,210) 26% 36%),hsl(calc(var(--hue,210) + 40) 22% 13%));animation:none}
  .bg.plain::after,.bg.grad::after{display:none}
  @keyframes kb{from{transform:scale(1)}to{transform:scale(1.045)}}
  :host(.in-card){height:100%}
  .nav,.title,.strip,.page,.settings,.banner,.empty{z-index:1}
  *{box-sizing:border-box;margin:0;padding:0}
  a{color:inherit;text-decoration:none}
  button{font:inherit;color:inherit}
  ha-icon{--mdc-icon-size:30px;display:inline-flex}
  img.ico{width:30px;height:30px;display:block}
  /* a HaCasa icon the user picked (hacasa:<name>): sized by --mdc-icon-size like any ha-icon, drawn in the text colour */
  ha-icon.own{display:inline-block;width:var(--mdc-icon-size,30px);height:var(--mdc-icon-size,30px);flex:none;background:currentColor;-webkit-mask:var(--own) center/contain no-repeat;mask:var(--own) center/contain no-repeat}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
  /* transform-only entrances for wrappers whose children blur the page (an opacity animation on an ancestor stops backdrop-filter) */
  @keyframes downT{from{transform:translateY(-10px)}to{transform:none}}
  @keyframes upT{from{transform:translateY(10px)}to{transform:none}}

  /* ===== navigation ===== */
  .nav{position:absolute;top:calc(40px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));left:var(--pad);right:var(--pad);height:46px;z-index:5;display:flex;--navgap:clamp(10px,1.4vw,18px);gap:var(--navgap);align-items:center;animation:downT .5s var(--ease) both}
  .nav .links + *{margin-left:auto}
  .nav>*{height:46px;display:flex;align-items:center}
  .brand{gap:10px}
  .logo{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:800;letter-spacing:-.4px;cursor:pointer;white-space:nowrap;min-width:0}
  .logo .bt{overflow:hidden;text-overflow:ellipsis;min-width:0}
  .logo .mark{width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.14);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);display:grid;place-items:center;border:1px solid var(--line);flex:none}
  .logo .mark img.ico{width:22px;height:22px}
  .ham{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.12);backdrop-filter:blur(16px);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}
  .ham ha-icon{--mdc-icon-size:20px}
  .pill{border-radius:999px;background:rgba(255,255,255,.10);backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 10px 30px rgba(0,0,0,.18)}
  .links{position:absolute;left:50%;top:0;transform:translateX(-50%);display:flex;gap:2px;padding:4px;max-width:calc(100% - 560px);overflow:auto;scrollbar-width:none}
  .links a{font-size:clamp(12px,1vw,14px);white-space:nowrap;font-weight:600;padding:0 clamp(8px,.85vw,14px);height:36px;display:flex;align-items:center;border-radius:999px;color:var(--fg-2);cursor:pointer;transition:background .2s,color .2s}
  .links a:hover{background:rgba(255,255,255,.08);color:#fff}
  .links a.active{background:rgba(255,255,255,.26);color:#fff;font-weight:700}
  .links .sep{width:1px;height:20px;background:var(--line);align-self:center;margin:0 4px 0 8px;flex:none}
  .links a.search{width:38px;padding:0;justify-content:center;flex:none}
  .links a.search img.ico{width:16px;height:16px}
  .links.srch{padding:0;overflow:visible;width:min(560px,calc(100% - 560px));display:block}
  .links.srch .searchbar{position:static;transform:none;width:100%;animation:none}
  /* floor navigation: one pill per floor, rooms in a dropdown (hover on desktop, tap on touch) */
  /* the pill glass sits on ::before so the dropdown (a child) is not inside a backdrop-filter and can blur on its own; z-index lifts it over the search bar */
  .links.floors{overflow:visible;position:absolute;z-index:7;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;border:0;box-shadow:none}
  .links.floors::before{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.10);backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 10px 30px rgba(0,0,0,.18);z-index:-1}
  .links .fl{position:relative;display:flex;align-items:center}
  .links .fl>a{gap:6px}
  .links .fl>a small{font-weight:600;opacity:.6;font-size:.92em}
  .links .fl>a ha-icon{--mdc-icon-size:16px;width:16px;height:16px;opacity:.7;transition:transform .2s;margin-right:-4px}
  .links .fl.open>a ha-icon{transform:rotate(180deg)}
  .links .dd{display:none;position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);min-width:190px;flex-direction:column;gap:2px;padding:6px;border-radius:var(--r);background:rgba(255,255,255,.14);backdrop-filter:blur(24px) saturate(1.2);-webkit-backdrop-filter:blur(24px) saturate(1.2);border:1px solid var(--line);box-shadow:0 14px 34px rgba(0,0,0,.25);z-index:20;animation:fadeIn .15s ease-out both}
  .links .dd::before{content:"";position:absolute;left:0;right:0;top:-10px;height:10px}
  .links .dd a{height:40px;border-radius:var(--r-sm);padding:0 14px;font-size:14px}
  .links .dd a:hover{background:rgba(255,255,255,.1)}
  .links .dd a.active{background:rgba(255,255,255,.22)}
  .links .fl.open .dd{display:flex}
  @media (hover:hover) and (min-width:901px){ .links .fl:hover .dd{display:flex} .links .fl:hover>a ha-icon{transform:rotate(180deg)} }
  @media (max-width:1700px){ .links a{padding:0 clamp(6px,.75vw,12px)} .nav{--navgap:clamp(8px,1.1vw,14px)} }
  @media (max-width:1200px){ .links a{padding:0 clamp(6px,.8vw,12px);font-size:clamp(11px,1vw,13px)} .nav{--navgap:clamp(8px,1.2vw,14px)} }
  .people{display:inline-flex;align-items:center;gap:7px;padding:0 14px 0 12px;cursor:pointer;font-size:14px;font-weight:700}
  .people ha-icon{--mdc-icon-size:18px}
  .people .pc small{font-weight:700;color:var(--fg-3);font-size:inherit}
  .people + .alarm{margin-left:calc(8px - var(--navgap))}
  .alarm{display:inline-flex;align-items:center;gap:9px;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;padding:0 16px;cursor:pointer;white-space:nowrap}
  .alarm ha-icon{--mdc-icon-size:17px}
  .alarm i{width:8px;height:8px;border-radius:50%;background:#fff;opacity:.4;flex:none}
  .alarm.off i{background:#fff;opacity:.4;box-shadow:none}
  .alarm.armed{background:rgba(255,255,255,.4)}
  .alarm.armed i{background:#f2b63a;opacity:1;box-shadow:0 0 8px rgba(242,182,58,.7)}
  .alarm.home i{background:#8fd16a;opacity:1;box-shadow:0 0 8px rgba(143,209,106,.7)}
  .alarm.arming i{background:#f2b63a;opacity:1;animation:blink 1s ease-in-out infinite}
  .alarm.triggered{background:rgba(242,122,92,.6)}
  .alarm.triggered i{background:#f27a5c;opacity:1;animation:blink .5s ease-in-out infinite}
  .alarm.unavailable i{opacity:.3}
  @keyframes blink{0%,100%{opacity:1;box-shadow:0 0 8px rgba(242,182,58,.8)}50%{opacity:.25;box-shadow:none}}
  .time{align-items:center;justify-content:center;white-space:nowrap}
  .time b{font-size:19px;font-weight:800;letter-spacing:-.4px}
  .time small{font-size:11px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:var(--fg-3);margin-top:3px}
  .menu,.sbtn{display:none;width:46px;height:46px;border-radius:999px;background:rgba(255,255,255,.10);backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 10px 30px rgba(0,0,0,.18);place-items:center;cursor:pointer;flex:none;color:#fff}
  .menu img,.sbtn img{width:18px;height:18px}
  .sbtn.on{background:rgba(255,255,255,.3)}

  /* ===== title block: eyebrow, greeting, one line, rotating notice; weather block on the right ===== */
  .title{position:absolute;left:var(--pad);right:var(--pad);top:44%;transform:translateY(-50%);display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:end;gap:40px}
  .title>*{animation:upT .6s var(--ease) both;animation-delay:.1s}
  .title .tl{min-width:0}
  @media (min-width:901px){ .title{transition:translate .25s var(--ease)} .title.editing{translate:0 -52px} }   /* room for the edit toolbar above the strip (translate stacks with the transform rules) */
  .title .temp{display:flex;align-items:center;flex-wrap:wrap;gap:10px;font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);min-height:18px}
  .title .temp .dt{margin:0 -3px}
  .title h1{font-size:clamp(48px,6.6vw,92px);font-weight:600;letter-spacing:-3.2px;line-height:1;margin:12px 0 6px;text-shadow:0 2px 24px rgba(0,0,0,.25)}
  .title .sub{font-size:19px;font-weight:400;color:var(--fg-2);max-width:48ch;line-height:1.35;min-height:22px}
  .title .sub b{font-weight:600;color:#fff}
  .ticker{margin:8px 0 0 2px;height:24px;position:relative;overflow:hidden;font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);max-width:640px}
  .pills{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0 2px}
  .pills button{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px 0 10px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:var(--fg-2);font:inherit;font-size:13px;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .2s}
  .pills button.on{background:rgba(255,255,255,.18);color:#fff}
  .pills button.cond{opacity:.45;border-style:dashed}
  .pills button span{white-space:nowrap}
  .pills button:active{background:rgba(255,255,255,.3)}
  .pills button img.ico,.pills button ha-icon{width:17px;height:17px;--mdc-icon-size:17px}
  .title .pills + .quick{margin-top:10px}
  .ticker div{position:absolute;left:0;top:0;height:24px;display:flex;align-items:center;gap:10px;opacity:0;transform:translateY(100%);transition:opacity .45s var(--ease),transform .45s var(--ease);white-space:nowrap}
  .ticker div.show{opacity:1;transform:none}
  .ticker div.out{opacity:0;transform:translateY(-100%)}
  .ticker div:not(.show){pointer-events:none}
  .ticker .tk{all:unset;display:flex;align-items:center;gap:10px;cursor:pointer;height:24px}
  .ticker .tk:hover span,.ticker .tk:focus-visible span{color:#fff;text-decoration:underline;text-underline-offset:3px}
  .ticker .tt{color:#fff;font-weight:700}
  .ticker b{color:#fff;font-weight:700}
  .ticker span{color:var(--fg-2)}
  .dt,.ticker .dt,.card .s .dt,.card .lbl .dt,.wx .cnd .dt,.title .temp .dt{display:inline-block;width:4px;height:4px;border-radius:50%;background:#fff;opacity:.5;margin:0 7px;vertical-align:2px;flex:none}
  .ticker .dt{margin:0 -3px}
  .card .lbl .dt{align-self:center}
  .ticker ha-icon{--mdc-icon-size:18px}
  .ticker img.ico{width:18px;height:18px}
  .wx{text-align:right;padding-bottom:6px;cursor:pointer;animation-name:upT;animation-delay:.25s}
  .wx .big{display:flex;align-items:flex-start;justify-content:flex-end;gap:6px}
  .wx .big img.ico,.wx .big ha-icon{width:52px;height:52px;--mdc-icon-size:52px;margin-top:6px;opacity:.95}
  .wxe{font-style:normal;display:inline-block;line-height:1}
  .wx .big .wxe{font-size:46px;margin-top:9px}
  .card .i .wxe{font-size:32px;line-height:36px}
  .wx .t{font-size:72px;font-weight:500;letter-spacing:-3px;line-height:1}
  .wx .t sup{font-size:28px;font-weight:600;vertical-align:top;margin-left:2px;line-height:1.6}
  .wx .cnd{font-size:15px;font-weight:600;color:var(--fg-2);margin-top:2px}
  .wx .hl{font-size:13px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:var(--fg-3);margin-top:4px}
  /* one glass bar: the next hours, then tomorrow behind a divider */
  .wx .big .wxi{margin-top:6px}
  .wx .wbar{display:inline-flex;margin-top:16px;padding:10px 6px;border-radius:var(--r);background:rgba(255,255,255,.10);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--line);text-align:center}
  .wx .wbar div{width:52px;font-size:12px;font-weight:600;color:var(--fg-2)}
  .wx .wbar div .wxi{display:block;margin:5px auto}
  .wx .wbar div b{display:block;color:#fff;font-size:14px;font-weight:700}
  .wx .wbar div.tm{width:auto;padding:0 10px 0 14px;margin-left:6px;border-left:1px solid var(--line)}
  .wx .wbar div.tm b em{font-style:normal;color:var(--fg-3);font-weight:600}
  @media (max-width:1100px){ .wx .wbar{display:none} }

  /* ===== card strip ===== */
  .strip{position:absolute;left:var(--pad);right:0;bottom:85px;display:flex;gap:var(--card-gap);overflow-x:auto;scroll-snap-type:none;scrollbar-width:none;padding:6px 0}
  @media (pointer:coarse){ .strip{scroll-snap-type:x proximity} }
  .strip::-webkit-scrollbar{display:none}
  /* soft shadows on the row's edges: right always, left once scrolled */
  .sfade{position:absolute;bottom:85px;height:calc(var(--card-h) + 12px);width:64px;pointer-events:none;z-index:2;opacity:0;transition:opacity .25s}
  .sfade.r{right:0;background:linear-gradient(to left,rgba(0,0,0,.38),transparent);opacity:1}
  .sfade.l{left:var(--pad);background:linear-gradient(to right,rgba(0,0,0,.38),transparent)}
  .sfade.l.on{opacity:1}
  .strip::after{content:"";flex:none;width:var(--pad)}
  .strip.drag{cursor:grabbing;scroll-snap-type:none}
  /* layout: icon + corner text on top, name/state centred in what is left, caps line at the bottom */
  .card{flex:none;width:var(--card-w);height:var(--card-h);background:var(--card);backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 12px 32px rgba(0,0,0,.18);--cp:22px;padding:var(--cp);display:grid;grid-template-columns:minmax(0,1fr) max-content;grid-template-rows:max-content 1fr max-content max-content 1fr 28px;grid-template-areas:"i c" ". ." "n n" "s s" ". ." "l l";scroll-snap-align:start;position:relative;border-radius:var(--r);overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;animation:rise .55s var(--ease) both;transition:transform .25s var(--ease),background .25s,border-color .25s,padding .3s}
  .card:nth-child(2){animation-delay:60ms}.card:nth-child(3){animation-delay:120ms}.card:nth-child(4){animation-delay:180ms}.card:nth-child(5){animation-delay:240ms}.card:nth-child(n+6){animation-delay:300ms}
  @media (hover:hover){ .card:hover{transform:translateY(-3px);background-color:rgba(255,255,255,.14)} .card.on:hover{background-color:rgba(255,255,255,.4)} .card.art:hover,.card.appart:hover{background-color:transparent} }
  .card.on{background:var(--card-on);border-color:var(--line-on)}
  /* no opacity/filter here: both would turn the card into a backdrop root and kill the blur behind it */
  .card.unavailable{background:rgba(255,255,255,.04);border-style:dashed;color:var(--fg-3)}
  .card.unavailable .i,.card.unavailable .ua{opacity:.5}
  .card.unavailable .i{filter:grayscale(1)}
  .card.unavailable .ctl,.card.unavailable .seg,.card.unavailable .socks,.card.unavailable .slider,.card.unavailable .vslider,.card.unavailable .rail{display:none}
  .card.unavailable .s{font-style:italic}
  .card .i{grid-area:i;width:36px;height:36px;margin-left:-3px;align-self:center}
  .card .i img.ico,.card .i ha-icon.own{width:100%;height:100%;display:block}
  .card .i ha-icon{--mdc-icon-size:40px;margin:-2px}
  .card .c{position:absolute;top:var(--cp);right:var(--cp);height:36px;display:flex;align-items:center;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--fg-2);white-space:nowrap;max-width:calc(var(--card-w) * .55);overflow:hidden;text-overflow:ellipsis}
  .card .n{grid-area:n;font-size:17px;font-weight:600;line-height:1.2;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  .card .s{grid-area:s;font-size:13px;font-weight:500;color:var(--fg-3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card .s b{color:var(--fg-2);font-weight:600}
  .card .s.big{font-size:36px;font-weight:600;letter-spacing:-1.8px;line-height:1;color:#fff;margin:0}
  .card .lbl{grid-area:l;height:28px;display:flex;align-items:flex-end;font-size:11px;text-transform:uppercase;letter-spacing:1.8px;font-weight:600;color:var(--fg-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card .lbl>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .card .lbl.steps{display:flex;gap:4px;overflow:visible;align-items:center}
  .card .lbl.steps button{height:28px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid var(--line);font:inherit;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-2);cursor:pointer}
  .card .lbl.steps button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .card .lbl.cols{display:flex;gap:6px;align-items:center;overflow:visible}
  .card .lbl.cols button{width:24px;height:24px;border-radius:50%;border:2px solid rgba(255,255,255,.35);padding:0;cursor:pointer;flex:none}
  .card .lbl.cols button.on{border-color:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.25)}
  .card .lbl.cols span{margin-left:4px;overflow:hidden;text-overflow:ellipsis}
  .card .lbl.bars{display:flex;align-items:flex-end;gap:2px;padding:6px 0 0;margin:0;height:28px}
  .card .lbl.bars i{flex:1;background:rgba(255,255,255,.25);border-radius:2px 2px 0 0;min-height:2px}
  .card .lbl.bars i.on{background:#fff}
  .card .lbl.today b{color:#fff;font-weight:700}
  .card .bat{position:absolute;right:var(--cp);bottom:var(--cp);display:flex;align-items:center;gap:5px;height:14px;font-size:10px;font-weight:700;letter-spacing:1.2px;color:var(--fg-3)}
  .card .bat img.ico,.card .bat ha-icon{width:14px;height:14px;--mdc-icon-size:14px;opacity:.8}
  .card .bat.low{color:#fff}
  .card.vs .bat{right:calc(var(--cp) + 26px)}
  .card:has(.bat) .lbl{padding-right:66px}
  .card:has(.bat) .lbl.bars{margin-right:66px;padding-right:0}
  .card .ua{position:absolute;top:12px;right:12px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center}
  .card .ua ha-icon{--mdc-icon-size:16px}
  /* cards with action buttons keep the text clear of the button column */
  .card.actions{padding-right:calc(var(--cp) + 56px)}
  .card .ctl{position:absolute;right:var(--cp);bottom:var(--cp);width:46px;display:grid;grid-auto-rows:46px;gap:4px}
  .card .ctl button{border:1px solid rgba(255,255,255,.08);border-radius:var(--r-sm);background:rgba(0,0,0,.22);color:#fff;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;transition:background .15s}
  .card .ctl button:active{background:rgba(0,0,0,.35)}
  .card .ctl button img{display:block;width:18px;transform:rotate(-90deg)}
  .card .ctl button.down img{transform:rotate(90deg)}
  .card .ctl button ha-icon{--mdc-icon-size:22px}
  /* climate: setpoint big above the name, current temperature under it, presets bottom-left, hvac modes in a column left of up/down */
  .card.climate{grid-template-areas:"i c" ". ." "s s" "n n" "l l" ". .";grid-template-rows:max-content 1fr max-content max-content max-content 1fr;--bt:calc(30 * var(--u));--rw:calc(44 * var(--u));padding-right:calc(var(--rw) + var(--cp) + 14px);padding-bottom:calc(var(--bt) + var(--cp) + 10px)}
  .card.climate .ctl.row{position:absolute;left:var(--cp);right:auto;bottom:var(--cp);width:auto;display:flex;align-items:center;gap:4px;grid-auto-rows:auto}
  .card.climate .ctl.row .seg{height:var(--bt);padding:3px;align-items:center;margin-right:4px}
  .card.climate .ctl.row .seg button{height:100%;white-space:nowrap;padding:0 10px;font-size:calc(10 * var(--u))}
  .card.climate .ctl.row>button{width:var(--bt);height:var(--bt);flex:none;background:rgba(255,255,255,.12);border:1px solid var(--line);border-radius:999px}
  .card.climate .ctl.row>button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .card.climate .ctl.row>button ha-icon{--mdc-icon-size:calc(16 * var(--u))}
  /* the rail: + at the top, − at the bottom, drag the filled part to set the temperature */
  .card.climate .c{right:calc(var(--rw) + var(--cp) + 12px)}
  .card.climate .rail{position:absolute;top:var(--cp);bottom:var(--cp);right:var(--cp);width:var(--rw);border-radius:999px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.08);touch-action:none;user-select:none;overflow:hidden}
  .card.climate .rail i{position:absolute;left:3px;right:3px;bottom:3px;height:calc(var(--v) * 1%);border-radius:999px;background:rgba(255,255,255,.22);pointer-events:none;transition:height .15s}
  .card.climate .rail b::after{content:attr(data-v)}
  .card.climate .rail b{position:absolute;left:3px;right:3px;height:calc(var(--rw) - 6px);bottom:calc(var(--v) * 1% - (var(--rw) - 6px) / 2);border-radius:50%;background:#fff;color:#1d1d1f;display:grid;place-items:center;font-size:calc(11 * var(--u));font-weight:800;letter-spacing:-.3px;pointer-events:none;transition:bottom .15s}
  .card.climate .rail em{position:absolute;left:0;right:0;height:26px;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:700;color:var(--fg-2);cursor:pointer}
  .card.climate .rail em.up{top:2px} .card.climate .rail em.dn{bottom:2px}
  .card.climate:not(.on) .rail i{background:rgba(255,255,255,.12)}
  .card.climate:not(.on) .rail b{background:rgba(255,255,255,.6)}
  .card.climate .seg button{height:30px;padding:0 10px;font-size:10px}
  .card.climate .n{margin-top:4px}
  .card.climate .lbl ha-icon{--mdc-icon-size:14px;margin-right:4px;vertical-align:-2px;opacity:.8}
  .card.climate .lbl{font-size:13px;font-weight:500;letter-spacing:0;text-transform:none;color:var(--fg-3);margin-top:3px}
  .card .seg{display:inline-flex;border-radius:999px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.08);padding:3px;width:max-content}
  .card .seg button{border:0;border-radius:999px;background:transparent;color:var(--fg-3);font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;height:32px;padding:0 14px;cursor:pointer}
  .card .seg button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  /* media: artwork fills the card, the text sits on a translucent panel on the right, transport row at the bottom */
  .card.media{grid-template-areas:"i c" ". ." "n n" "s s" "l l" ". .";grid-template-rows:max-content 1fr max-content max-content max-content 1fr;padding:var(--cp) var(--cp) 72px calc(var(--card-w) * .34 + var(--cp))}
  .card.media:not(.art):not(.appart){padding-left:var(--cp)}
  .card.art,.card.appart{--cb:rgba(255,255,255,.2);border-color:var(--cb)}
  .card.art{background-size:cover;background-position:center}
  .card.art::before,.card.appart::before{content:"";position:absolute;top:0;bottom:0;right:0;left:34%;background:rgba(20,20,24,.32);backdrop-filter:blur(18px) saturate(1.2);-webkit-backdrop-filter:blur(18px) saturate(1.2);box-shadow:-6px 0 14px -2px rgba(0,0,0,.4);pointer-events:none}
  .card.art>*:not(.ctl):not(.ua):not(.appi):not(.c),.card.appart>*:not(.ctl):not(.ua):not(.appi):not(.c){position:relative}
  .card.art .c,.card.appart .c{z-index:1}
  .card.art .ctl{z-index:1}
  .card.media .prog{grid-area:l;height:3px;border-radius:2px;background:rgba(255,255,255,.18);margin-top:10px;overflow:hidden;align-self:start}
  .card.media .prog i{display:block;height:100%;background:#fff;border-radius:2px}
  .card.media .ctl{left:calc(var(--card-w) * .34 + var(--cp));right:var(--cp);bottom:var(--cp);width:auto;display:flex;gap:6px;grid-auto-rows:auto}
  .card.media:not(.art):not(.appart) .ctl{left:var(--cp)}
  .card.media .ctl button{flex:1;height:42px;background:rgba(255,255,255,.12);border:1px solid var(--line)}
  .card.media .ctl button.main{flex:1.6;background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  /* media card without artwork: the running app in its brand colour */
  .card.appart{background:linear-gradient(135deg,color-mix(in srgb,var(--app,#8a8f96) 70%,#1c1c1c) 0%,color-mix(in srgb,var(--app,#8a8f96) 30%,#1c1c1c) 100%)}
  .card.appart .appi{position:absolute;left:calc(var(--card-w) * .17);top:50%;transform:translate(-50%,-50%);--mdc-icon-size:44px;opacity:.95}
  /* light colour tint */
  .card.tinted .slider{background:rgba(255,255,255,.9)}
  /* vertical brightness / speed / position bar: full card height, fills from the bottom, value in the corner */
  .card.vs{padding-right:calc(var(--cp) + 26px)}
  .card.vs .c{right:calc(var(--cp) + 26px)}
  .vslider{position:absolute;top:var(--cp);bottom:var(--cp);right:var(--cp);width:12px;border-radius:999px;background:rgba(255,255,255,.14);cursor:ns-resize;touch-action:none;overflow:hidden}
  .vslider::before{content:"";position:absolute;inset:0 -14px}
  .vslider i{position:absolute;left:0;right:0;bottom:0;height:var(--v,0%);background:#fff;border-radius:999px;transition:height .15s;pointer-events:none}
  .card.vs:not(.on) .vslider{background:rgba(255,255,255,.08)}
  .card.vs:not(.on) .vslider i{height:0}
  .card .slider{position:absolute;left:var(--cp);right:var(--cp);bottom:var(--cp);height:8px;border-radius:20px;background:hsl(0 0% 98%);transition:transform .6s,opacity .3s;cursor:pointer}
  .card .slider i{position:absolute;left:0;top:0;bottom:0;border-radius:20px;background:hsl(0 0% 75%);width:var(--v);pointer-events:none}
  .card .slider b{position:absolute;top:50%;left:var(--v);width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#fff;box-shadow:2px 0 8px 2px rgba(0,0,0,.15);pointer-events:none}
  .card:not(.on) .slider{transform:translateY(45px);opacity:0;pointer-events:none}
  /* camera: snapshot behind, name and state in the bottom-left over a gradient */
  .card.cam{grid-template-areas:"i c" ". ." "n n" "s s";grid-template-rows:max-content 1fr max-content max-content;isolation:isolate}
  .card.cam hcn-cam-snap{z-index:-1}
  .card.cam::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(20,20,20,.75),rgba(20,20,20,0) 60%);pointer-events:none}
  .card.cam .n,.card.cam .s,.card.cam .i{position:relative}
  /* power strip sockets */
  .card.pstrip{padding-bottom:92px}
  .card .socks{position:absolute;left:var(--cp);right:var(--cp);bottom:var(--cp);display:flex;gap:6px}
  .card .socks button{flex:1;height:56px;border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center;gap:2px;font:inherit;-webkit-tap-highlight-color:transparent;user-select:none}
  .card .socks button.on{background:rgba(255,255,255,.45)}
  .card .socks button.unavailable{opacity:.35}
  .card .socks button ha-icon{--mdc-icon-size:20px}
  .card .socks button small{font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.8;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  /* appliance: stop / power row at the bottom */
  .card.appl{padding-bottom:calc(var(--cp) + 34px + 10px)}
  .card.appl .ctl.row{position:absolute;left:var(--cp);right:var(--cp);bottom:var(--cp);width:auto;display:flex;gap:6px;grid-auto-rows:auto}
  .card.appl .ctl.row button{height:34px;padding:0 14px;flex:none;display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;background:rgba(255,255,255,.12);border:1px solid var(--line);border-radius:var(--r-sm)}
  .card.appl .ctl.row button ha-icon{--mdc-icon-size:16px}
  .card.appl .ctl.row button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .card.noname .n,.card.nosub .s,.card.nostate .c{display:none}
  .card.acts{padding-bottom:calc(var(--cp) + 34px + 10px)}
  .card.acts .ctl.row{position:absolute;left:var(--cp);right:var(--cp);bottom:var(--cp);width:auto;display:flex;gap:6px;grid-auto-rows:auto}
  .card.acts .ctl.row button{height:34px;padding:0 14px;flex:none;display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;background:rgba(255,255,255,.12);border:1px solid var(--line);border-radius:var(--r-sm)}
  .card.acts .ctl.row button ha-icon{--mdc-icon-size:16px}
  .card.acts.vs .ctl.row{right:calc(var(--cp) + 26px)}
  .card.acts .lbl{display:none}
  /* plug with a power meter: watts as the hero, sparkline right, options at the bottom */
  .card.plug{grid-template-areas:"i c" ". ." "s s" "n n" "l l" ". ." "f f";grid-template-rows:max-content 1fr max-content max-content max-content 1fr max-content}
  .card.plug .s.big small{font-size:16px;font-weight:600;letter-spacing:0;color:var(--fg-3);margin-left:4px}
  .card.plug .meta{grid-area:l;font-size:13px;font-weight:500;color:var(--fg-3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card.plug .meta b{color:var(--fg-2);font-weight:600}
  .card.plug .lbl{grid-area:f}
  .card.plug .spk{position:absolute;right:var(--cp);top:calc(var(--cp) + 50px);width:110px;height:34px;pointer-events:none}
  .card.plug .spk svg{width:100%;height:100%}
  .card.plug.appl .spk{top:auto;bottom:calc(var(--cp) + 46px)}
  .card.plug.hasspk{padding-right:calc(var(--cp) + 120px)}
  .card .lbl.chips{display:flex;gap:4px;align-items:center;overflow:visible}
  .card .lbl.chips button{height:28px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid var(--line);font:inherit;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-2);cursor:pointer}
  .card .lbl.chips button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  /* with an action row, the bottom option shares the line with the buttons */
  .card.plug.appl{grid-template-areas:"i c" ". ." "s s" "n n" "l l" ". .";grid-template-rows:max-content 1fr max-content max-content max-content 1fr}
  .card.plug.appl .lbl{position:absolute;left:var(--cp);right:calc(var(--cp) + 96px);bottom:var(--cp);height:34px;align-items:center}
  .card.plug.appl .ctl.row{left:auto}
  .card.plug .c i{width:6px;height:6px;border-radius:50%;background:#fff;margin-right:7px;animation:blink 1.4s ease-in-out infinite}
  .card .lbl.cost b{color:#fff;font-weight:700}
  /* attention list */
  .card.list .s{white-space:normal;display:flex;flex-direction:column;gap:6px;margin-top:10px;overflow:hidden}
  .card.list.calm .s span{white-space:normal;line-height:1.35}
  .card.list .s span{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--fg-2);white-space:nowrap;min-width:0}
  .card.list .s span img.ico,.card.list .s span ha-icon{width:16px;height:16px;--mdc-icon-size:16px;opacity:.8;flex:none}
  .card.list .s span b{font-weight:600;color:#fff;overflow:hidden;text-overflow:ellipsis}
  .card.list .s span em{margin-left:auto;font-style:normal;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 7px;border-radius:999px;background:rgba(255,255,255,.14);flex:none;max-width:45%;overflow:hidden;text-overflow:ellipsis}
  .card.people .s{display:flex;gap:6px;margin-top:4px}
  .card.people .s span{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.3);display:grid;place-items:center;font-size:12px;font-weight:700;overflow:hidden}
  .card.people .s span img{width:100%;height:100%;object-fit:cover}
  .card.people .s span.away{opacity:.3}
  /* scenes: one button per scene with its name */
  .card.scenes .s{display:flex;gap:6px;margin-top:10px;white-space:normal;overflow:visible}
  .card.scenes .s button{flex:1;min-width:0;height:52px;border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.12);color:#fff;cursor:pointer;display:grid;place-items:center;gap:3px;padding:0 4px;align-content:center}
  .card.scenes .s button ha-icon{--mdc-icon-size:20px}
  .card.scenes .s button small{font-size:9px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
  .card.scenes .s button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  /* sub-card: a glass tile inside a card listing what comes next (agenda, weather, waste) */
  .card.hassub{padding-right:calc(var(--card-w) * .42 + 16px)}
  .card .subc{position:absolute;right:var(--cp);top:var(--cp);bottom:var(--cp);width:calc(var(--card-w) * .40);border-left:1px solid var(--line);padding-left:16px;display:flex;flex-direction:column;justify-content:center;gap:12px;overflow:hidden}
  .card .lbl.mob{display:none}   /* phones only: stands in for the hidden sub-card */
  .card .subc div{min-width:0}
  .card .subc div b{display:block;font-size:9px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--fg-3);margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card .subc div span{display:block;font-size:13px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.25}
  .card.group .gtiles{display:flex;gap:6px;margin-top:10px;white-space:normal;overflow:visible}
  .card.group .gtiles button{flex:1;min-width:0;height:52px;border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.12);color:#fff;cursor:pointer;display:grid;place-items:center;gap:3px;padding:0 4px;align-content:center}
  .card.group .gtiles button img.ico{width:20px;height:20px}
  .card.group .gtiles button.on{background:rgba(255,255,255,.9);color:#1d1d1f}
  .card.group .gtiles button.on img.ico{filter:invert(1)}
  .card.group .gtiles button small{font-size:9px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
  .card.group .glist{white-space:normal;display:flex;flex-direction:column;gap:6px;margin-top:8px;overflow:hidden}
  .card.group .glist div{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:600;color:var(--fg-2);white-space:nowrap;min-width:0}
  .card.group .glist div i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.3);flex:none}
  .card.group .glist div.on{color:#fff}
  .card.group .glist div.on i{background:#fff;box-shadow:0 0 8px rgba(255,255,255,.7)}
  .card.group .glist div img.ico{width:16px;height:16px;opacity:.9;flex:none}
  .card.group .glist div span{overflow:hidden;text-overflow:ellipsis}
  .card.group .glist div b{margin-left:auto;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-3);flex:none}
  .card.group .glist div.on b{color:#fff}
  /* a bottom lane (brightness steps, colours) under the members: compact tiles / rows and a guaranteed gap */
  .card.group.lane .gtiles{margin:6px 0 10px}
  .card.group.lane .gtiles button{height:calc(40 * var(--u));gap:2px}
  .card.group.lane .gtiles button img.ico{width:18px;height:18px}
  .card.group.lane .glist{gap:3px;margin:4px 0 10px}
  .card.group.lane .s.big{margin-bottom:10px}
  .card.group.count .s.big small{font-size:17px;font-weight:600;letter-spacing:0;color:var(--fg-3);margin-left:3px}
  .card.group .lbl.track{display:block;overflow:visible}
  .card.group .lbl.track>span{display:block;margin-bottom:9px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .card.group .lbl.track i{display:block;height:3px;border-radius:999px;background:rgba(255,255,255,.18);position:relative;overflow:hidden}
  .card.group .lbl.track i::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--v,0%);background:#fff;border-radius:999px;transition:width .3s}
  .dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:1px}
  .empty{position:absolute;left:var(--pad);bottom:120px;font-size:14px;opacity:.6}

  /* ===== motion banner ===== */
  .banner{position:absolute;left:0;right:0;bottom:0;padding:17px 20px;text-align:center;font-size:12px;text-transform:uppercase;letter-spacing:2px;font-weight:700;background:rgba(255,255,255,.1);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-top:1px solid var(--line);display:flex;justify-content:center;align-items:center;gap:10px;transform:translateY(100%);transition:transform .5s var(--ease);z-index:4}
  .banner.show{transform:translateY(0)}
  .banner img.ico{width:16px;height:16px}

  /* ===== popups ===== */
  .overlay{position:fixed;inset:0;z-index:50;background:rgba(20,20,20,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center}
  .toast.info{background:rgba(255,255,255,.14);backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);border:1px solid var(--line);color:#fff;font-weight:600;letter-spacing:0}
  .popup{width:max-content;min-width:400px;max-width:min(620px,calc(100vw - 32px));max-height:80vh;overflow:auto;border-radius:10px;background:rgba(255,255,255,.10);backdrop-filter:blur(24px) saturate(1.3);-webkit-backdrop-filter:blur(24px) saturate(1.3);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 24px 60px rgba(0,0,0,.35);padding:28px 30px 26px;animation:upT .25s var(--ease);scrollbar-width:none}
  .overlay{animation:fadeIn .2s ease-out}
  .popup h2{font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.8;display:flex;justify-content:space-between;align-items:center;gap:16px}
  .popup h2 .hb{display:flex;gap:6px;flex:none}
  .popup h2 .bk{display:flex;align-items:center;gap:10px;min-width:0}
  .popup h2 button.back{width:32px;height:32px;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;margin-left:-6px}
  .popup h2 button.back ha-icon{--mdc-icon-size:18px}
  .popup h2 .hb button{width:32px;height:32px;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center}
  .popup h2 .hb button img{width:14px;height:14px}
  .popup h2 .hb button ha-icon{--mdc-icon-size:18px}
  .popup .big{font-size:clamp(26px,4vw,40px);font-weight:600;letter-spacing:-1.5px;margin:14px 0 2px;overflow-wrap:anywhere}
  .popup.wide{max-width:min(960px,calc(100vw - 32px));width:min(960px,calc(100vw - 32px))}
  .popup h2 .hb button.on{background:rgba(255,255,255,.3)}
  /* ••• menu: the floor-nav dropdown glass, hung under the button; lives next to .popup (not inside: overflow:auto would clip it) */
  .pw{position:relative;display:flex;justify-content:center;max-width:100%}
  .pmenu{position:absolute;top:70px;right:68px;z-index:3;min-width:250px;display:flex;flex-direction:column;gap:2px;padding:6px;border-radius:var(--r);background:rgba(44,46,50,.8);backdrop-filter:blur(24px) saturate(1.2);-webkit-backdrop-filter:blur(24px) saturate(1.2);border:1px solid var(--line);box-shadow:0 14px 34px rgba(0,0,0,.25);animation:downT .18s var(--ease) both}
  .pmenu a{display:flex;align-items:center;gap:12px;min-height:40px;padding:6px 14px 6px 12px;border-radius:var(--r-sm);font-size:14px;font-weight:600;cursor:pointer;line-height:1.25}
  .pmenu a:hover{background:rgba(255,255,255,.1)}
  .pmenu a ha-icon{--mdc-icon-size:18px;flex:none}
  .pmenu a small{display:block;font-size:11px;font-weight:500;opacity:.6;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:260px}
  .pmenu .sep{height:1px;background:var(--line);margin:4px 8px}
  .pmenu .who,.pmenu .cancel{display:none}
  @media (max-width:900px){
    .pw{position:static;width:100%}
    .pmenu{position:fixed;top:auto;left:16px;right:16px;bottom:calc(16px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));min-width:0;animation:upT .22s var(--ease) both}
    .pmenu::before{content:"";position:fixed;inset:-100vh 0 -100vh;background:rgba(20,20,20,.5);z-index:-1}   /* scrim over the popup; a tap on it closes the sheet */
    .pmenu .who{display:flex;gap:12px;align-items:center;padding:10px 12px 12px;border-bottom:1px solid var(--line);margin-bottom:4px}
    .pmenu .who ha-icon{--mdc-icon-size:24px;flex:none}
    .pmenu .who b{font-size:15px}
    .pmenu .who small{display:block;font-size:11px;opacity:.6;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .pmenu a{min-height:46px;font-size:15px}
    .pmenu a small{display:none}
    .pmenu .cancel{display:block;margin-top:4px;height:46px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  }
  .popup.wide .form .f{grid-template-columns:160px 1fr}
  .popup .form .f{display:grid;grid-template-columns:140px 1fr;gap:10px;align-items:center;padding:10px 12px;margin-top:4px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:var(--r-sm);font-size:13px;font-weight:600}
  /* card form: live preview on the left, sections on the right, the Opslaan row stays in view */
  .popup.cardf{padding-bottom:0;width:min(calc(var(--card-w) + 720px),calc(100vw - 32px));max-width:none}
  .popup .fwrap{display:grid;grid-template-columns:var(--card-w) 1fr;gap:28px;margin-top:8px}
  .popup .pv{position:sticky;top:0;align-self:start}
  .popup .pv .ey{font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);margin:0 0 8px 2px;display:flex;justify-content:space-between}
  .popup .pv .ey span{color:var(--fg-3)}
  .popup .pvc{pointer-events:none}
  .popup .pvc .card{animation:none;width:var(--card-w);height:var(--card-h)}
  .popup .pv .tip{margin-top:12px;font-size:12px;line-height:1.5;color:var(--fg-3)}
  .popup .pv .tip b{color:var(--fg-2);font-weight:600}
  .popup .sh{display:flex;align-items:center;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);margin:0 0 8px 2px}
  .popup .sh .cnt{margin-left:auto;color:var(--fg-3);font-size:11px;letter-spacing:1px}
  .popup .grp{margin-bottom:18px}
  .popup .form .two{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .seg{display:flex;flex-wrap:wrap;gap:4px}
  .seg.two{display:grid;grid-template-columns:1fr 1fr}
  .seg.two button{justify-content:center}
  .seg button,.popup .form .f .seg button{height:34px;padding:0 13px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;display:inline-flex;align-items:center;gap:7px;cursor:pointer;white-space:nowrap}
  .seg button ha-icon{--mdc-icon-size:15px}
  .seg button.on,.popup .form .f .seg button.on,.settings .seg button.on{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  .seg button sup{font-size:8.5px;letter-spacing:.5px;opacity:.55;margin-left:-3px}
  .popup .form .f .chips{margin:0}
  .popup .act{display:grid;grid-template-columns:34px 1fr max-content;gap:12px;align-items:center;padding:8px 12px;margin-top:4px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:var(--r-sm);font-size:13px;font-weight:600}
  .popup .act .bx{height:34px;width:34px;border-radius:var(--r-sm);background:rgba(255,255,255,.12);border:1px solid var(--line);display:grid;place-items:center}
  .popup .act .bx ha-icon{--mdc-icon-size:16px}
  .popup .act>div small{display:block;font-size:11px;color:var(--fg-3);font-weight:500;font-family:ui-monospace,Consolas,monospace;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .popup .act .ab{display:flex;gap:4px}
  .popup .act .ab button{width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;cursor:pointer}
  .popup .act .ab button ha-icon{--mdc-icon-size:16px}
  .popup .act.open{grid-template-columns:1fr;border-color:var(--line-on);background:rgba(255,255,255,.09);padding:12px}
  .popup .act .ed{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .popup .act .ed .full{grid-column:1/-1}
  .popup .act .ed label{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--fg-3);font-weight:700;display:flex;flex-direction:column;gap:4px}
  .popup .act .ed label i{font-style:normal;float:right;text-transform:none;letter-spacing:0;color:#8fd16a;font-weight:600}
  .popup .act .ed label i.bad{color:#f27a5c}
  .popup .act .ed .modes{margin-top:4px}
  .popup .act .ed .modes button{padding:10px 0}
  .popup .addbtn{margin-top:6px;width:100%;height:40px;border:1px dashed var(--line-on);border-radius:var(--r-sm);background:none;color:var(--fg-2);font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  .popup .coll{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:var(--r-sm);background:rgba(255,255,255,.08);border:1px solid var(--line);font-size:15px;font-weight:600;cursor:pointer;user-select:none}
  .popup .coll>ha-icon{--mdc-icon-size:24px;flex:none}
  .popup .coll small{display:block;font-size:12px;font-weight:500;opacity:.7}
  .popup .coll ha-icon.chev{margin-left:auto;--mdc-icon-size:18px;opacity:.6;transition:transform .2s}
  .popup .coll.open ha-icon.chev{transform:rotate(180deg)}
  .popup .foot{position:sticky;bottom:0;margin:4px -30px 0;padding:14px 30px 20px;border-top:1px solid var(--line);background:rgba(44,46,50,.6);backdrop-filter:blur(24px) saturate(1.3);-webkit-backdrop-filter:blur(24px) saturate(1.3);border-radius:0 0 10px 10px}
  .popup .foot .modes{margin:0}
  @media (max-width:900px){ .popup h2 .rm{display:none} .popup .fwrap{grid-template-columns:1fr;gap:18px} .popup .pv{position:static} .popup .pvc .card{width:100%} .popup .foot{margin:4px -24px 0;padding:12px 24px 18px} .popup .act .ed{grid-template-columns:1fr} }
  .popup .form .chk3{display:flex;gap:14px;font-weight:600}
  .popup .form .chk3 label{display:inline-flex;align-items:center;gap:6px}
  .popup .form .f.acts{grid-template-columns:140px 1fr}
  .popup .form .f.acts .arow{display:grid;grid-template-columns:1fr 1fr 1.2fr 1.4fr;gap:4px;margin-bottom:4px}
  .popup .form .f.acts .arow input{font-size:12px;padding:7px 8px}
  .popup .form input,.popup .form select{width:100%;border:0;border-radius:var(--r-sm);padding:9px 11px;background:rgba(0,0,0,.3);color:#fff;font:inherit;font-size:13px;outline:none}
  .popup .form select{color-scheme:dark}
  .popup .form select option{color:#fff;background:#2b2b2b}
  .popup .form input[type=checkbox]{width:auto;justify-self:start;accent-color:#fff}
  .popup .sub{font-size:14px;opacity:.75;margin-bottom:18px}
  .popup ul{list-style:none;display:flex;flex-direction:column;gap:4px;margin-top:18px}
  .popup li{border-radius:var(--r-sm);display:grid;grid-template-columns:30px 1fr max-content;gap:16px;align-items:center;padding:14px 16px;background:rgba(255,255,255,.08);border:1px solid var(--line);font-size:15px;font-weight:600}
  .popup li.on{background:rgba(255,255,255,.3);border-color:var(--line-on)}
  .popup li.tap{cursor:pointer;user-select:none;-webkit-user-select:none}
  .popup li.dim{grid-template-rows:auto auto;row-gap:8px}
  .popup li .slider{grid-column:1/-1;display:flex}
  .popup li .slider input[type=range]{margin:0;height:6px}
  .popup .prow .seg{justify-self:end}
  .popup .prow .seg button{height:28px;padding:0 11px;font-size:10px}
  .popup li small{display:block;font-size:12px;font-weight:500;opacity:.7;margin-top:2px}
  .popup li .st{font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.8;white-space:nowrap}
  .popup li ha-icon{--mdc-icon-size:26px}
  .popup li img.ico{width:26px;height:26px}
  .popup .prow{display:grid;grid-template-columns:1fr max-content;gap:6px 12px;align-items:center;margin-top:16px;font-size:13px;font-weight:600}
  .popup .modes{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:18px}
  .popup .modes.n2{grid-template-columns:1fr 1fr}
  .popup .modes.n3{grid-template-columns:repeat(3,1fr)}
  .popup .mart{height:170px;margin-top:16px;border-radius:var(--r-sm);background-size:cover;background-position:center}
  .popup .modes.att{display:flex;flex-wrap:wrap;gap:6px;margin-top:20px}
  .popup .modes.att button{flex:1 0 auto;display:flex;align-items:center;justify-content:center;gap:6px;padding:13px 11px;font-size:11px;letter-spacing:.6px;white-space:nowrap}
  .popup .modes.att .cnt{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:rgba(255,255,255,.2);font-size:10px;letter-spacing:0;line-height:18px;text-align:center}
  .popup .modes.att button.on .cnt{background:rgba(0,0,0,.25)}
  .popup .modes button{border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:14px 0;cursor:pointer}
  .popup .modes button.on{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  .popup .therm{display:grid;grid-template-columns:1fr 80px 80px;gap:4px;align-items:center;margin-top:14px}
  .popup .therm button{border:1px solid var(--line);border-radius:var(--r-sm);background:rgba(255,255,255,.1);color:#fff;height:64px;cursor:pointer;display:grid;place-items:center}
  .popup .therm button img{width:18px;transform:rotate(-90deg)}
  .popup .therm button.down img{transform:rotate(90deg)}
  .popup .fc{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:18px}
  .popup .fc div{border-radius:var(--r-sm);background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);padding:14px 0;text-align:center;font-size:12px;font-weight:600}
  .popup .fc div ha-icon{--mdc-icon-size:24px;display:block;margin:6px auto}
  .popup .fc div b{display:block;font-size:15px}
  .popup .fc.week{grid-template-columns:repeat(7,1fr)}
  .popup .fc.week div{padding:10px 0}
  .popup .fc div small{display:block;font-size:11px;opacity:.6}
  .popup .fc div em{display:block;font-style:normal;font-size:10px;opacity:.6;margin-top:2px}
  .popup .pages{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:18px}
  .popup .pages a{display:flex;align-items:center;gap:14px;padding:18px 16px;background:rgba(255,255,255,.08);border:1px solid var(--line);border-radius:var(--r-sm);font-size:15px;font-weight:600;cursor:pointer;transition:background .15s}
  .popup .pages a:hover{background:rgba(255,255,255,.14)}
  .popup .pages a ha-icon{--mdc-icon-size:24px}
  .popup .pages a small{display:block;font-size:12px;font-weight:500;opacity:.7}
  .popup .avs{display:flex;gap:6px;margin-top:14px}
  /* real range inputs, styled like Homio's slider */
  input[type=range]{-webkit-appearance:none;appearance:none;grid-column:1/3;width:100%;height:8px;border-radius:20px;background:rgba(255,255,255,.35);margin:6px 0 0;outline:none}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:2px 0 8px 2px rgba(0,0,0,.15);cursor:pointer}
  input[type=range]::-moz-range-thumb{width:20px;height:20px;border:0;border-radius:50%;background:#fff;cursor:pointer}
  input[type=range].hue{background:linear-gradient(to right,#f00 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00 100%)}
  input[type=range].ct{background:linear-gradient(to right,#ffb46e,#fff2e0,#cfe3ff)}
  .popup .swatches{display:flex;gap:8px;margin-top:14px}
  .popup .swatches button{flex:1;height:34px;border:0;border-radius:999px;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
  .popup .swatches button.on{box-shadow:inset 0 0 0 3px #fff}

  /* ===== edit mode: card wrappers with hide/restore, grip and drag state; the bar at the bottom; the add tile ===== */
  .ecard{position:relative;flex:none;scroll-snap-align:start;--cp:22px}
  .ecard>.card{pointer-events:none;animation:none;transition:transform .2s var(--ease),box-shadow .2s,background .2s}
  .ecard .shield{position:absolute;inset:0;z-index:2;cursor:grab;touch-action:pan-x;border-radius:var(--r)}
  .ecard>.card .ctl,.ecard>.card .vslider,.ecard>.card .socks,.ecard>.card .rail,.ecard>.card .lbl.steps,.ecard>.card .lbl.cols,.ecard>.card .lbl.chips,.ecard>.card .seg{visibility:hidden}   /* controls rest while editing */
  .ecard>.card .c,.ecard>.card .ua{visibility:hidden}                 /* the × takes the corner */
  .ecard.hid>.card{background:rgba(255,255,255,.04);border-style:dashed}
  .ecard.hid>.card>*{opacity:.45}
  .ecard.lift>.card{background:rgba(255,255,255,.03);border:1px dashed var(--line-on);box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}   /* the slot the dragged card will land in */
  .ecard.lift>.card>*{visibility:hidden}
  .ecard.lift .grip,.ecard.lift .x{visibility:hidden}
  .card.dragghost{position:fixed;left:0;top:0;z-index:60;pointer-events:none;margin:0;animation:none;transition:box-shadow .2s,scale .2s,rotate .2s;scale:1;rotate:0deg;background:rgba(255,255,255,.22);border-color:var(--line-on)}
  .card.dragghost.up{box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 34px 70px rgba(0,0,0,.55);scale:1.04;rotate:-2deg}
  .ecard .x{position:absolute;top:14px;right:14px;z-index:3;width:30px;height:30px;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;cursor:pointer}
  .ecard .x ha-icon{--mdc-icon-size:16px}
  .ecard .x.eye{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  .ecard .grip{position:absolute;right:var(--cp);bottom:var(--cp);height:28px;display:flex;align-items:center;color:var(--fg-3);pointer-events:none}
  .ecard .grip ha-icon{--mdc-icon-size:20px}
  .ecard .hban{position:absolute;left:0;right:0;bottom:0;z-index:3;height:36px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:10px;letter-spacing:1.8px;text-transform:uppercase;font-weight:700;color:var(--fg-2);background:rgba(255,255,255,.1);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-top:1px solid var(--line);border-radius:0 0 var(--r) var(--r);pointer-events:none;white-space:nowrap;overflow:hidden}
  .ecard .hban ha-icon{--mdc-icon-size:14px;flex:none}
  .card.add{background:rgba(255,255,255,.04);border-style:dashed;box-shadow:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--fg-3);animation:none}
  .card.add .plus{width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.1);display:grid;place-items:center;color:#fff}
  .card.add .plus ha-icon{--mdc-icon-size:20px}
  .card.add b{font-size:11px;font-weight:600;letter-spacing:1.8px;text-transform:uppercase;color:var(--fg-2)}
  /* edit mode: toolbar above the strip (hidden cards, add a card) */
  .etools{position:absolute;left:var(--pad);bottom:calc(85px + var(--card-h) + 24px);z-index:3;display:flex;gap:8px}
  .etools button{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px 0 12px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.1);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .etools button ha-icon{--mdc-icon-size:17px}
  .etools button i{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:rgba(255,255,255,.9);color:#1d1d1f;font-size:11px;letter-spacing:0;display:inline-grid;place-items:center;margin-right:-6px}
  .etools button.none{color:var(--fg-3)}
  .etools button.none i{background:rgba(255,255,255,.14);color:var(--fg-2)}
  .etools button.on{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  .popup.hidp{width:min(720px,calc(100vw - 32px))}
  .popup .hgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--card-w) * .55 + 20px),1fr));gap:10px;margin-top:16px}
  .popup .htile{padding:10px;border-radius:var(--r-sm);background:rgba(255,255,255,.06);border:1px solid var(--line);display:flex;flex-direction:column;gap:10px}
  .popup .hpv{position:relative;width:calc(var(--card-w) * .55);height:calc(var(--card-h) * .55);overflow:hidden;border-radius:6px;pointer-events:none}
  .popup .hsc{position:absolute;top:0;left:0;width:var(--card-w);height:var(--card-h);transform:scale(.55);transform-origin:0 0}
  .popup .hsc .card{animation:none;width:var(--card-w);height:var(--card-h)}
  .popup .htile .hl{display:flex;align-items:center;gap:8px;min-width:0}
  .popup .htile .hl b{flex:1;min-width:0;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .popup .htile .hl button{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 9px;border:0;border-radius:999px;background:rgba(255,255,255,.9);color:#1d1d1f;font:inherit;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;flex:none}
  .popup .htile .hl button ha-icon{--mdc-icon-size:15px}
  .banner.ebar{justify-content:flex-start;gap:12px;padding:0 var(--pad);height:58px;text-align:left}
  .banner.ebar ha-icon{--mdc-icon-size:18px;flex:none}
  .banner.ebar small{font-weight:600;color:var(--fg-3);letter-spacing:1.6px;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
  .banner.ebar button{flex:none;white-space:nowrap;height:36px;padding:0 18px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;flex:none}
  .banner.ebar .pgs{margin-left:auto}
  .banner.ebar .done{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  /* value card: the number where the name sits, the name under it (as on the thermostat card) */
  .card.value .s.big{grid-area:n}
  .card.value .s.big small{font-size:16px;letter-spacing:0;font-weight:600;color:var(--fg-2);margin-left:3px}
  .card.value .nm{grid-area:s;font-size:13px;font-weight:500;color:var(--fg-3);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .card.value.noname .nm{display:none}
  /* "Kaart toevoegen" popup */
  .popup.addp{width:min(680px,calc(100vw - 32px));max-width:none;padding-bottom:0}
  .popup.addp .foot{margin-top:22px}
  .popup.addp.nofoot{padding-bottom:30px}
  .popup .pages.types{grid-template-columns:repeat(3,1fr);margin-top:0;margin-bottom:6px}
  .popup .pages.types a{padding:12px 12px;gap:10px;font-size:13px;align-items:flex-start}
  .popup .pages.types a ha-icon{--mdc-icon-size:22px;margin-top:1px}
  .popup .pages.types a small{font-size:11px;line-height:1.3}
  .popup .glbl+.pages.types{margin-top:0}
  @media (max-width:900px){ .popup .pages.types{grid-template-columns:1fr 1fr} }
  .popup .foot .modes button:disabled{opacity:.4;cursor:default}
  .popup .steps{display:flex;gap:6px;align-items:center;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--fg-3);margin:-6px 0 14px}
  .popup .steps span{display:flex;gap:6px;align-items:center}
  .popup .steps span i{width:18px;height:18px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-style:normal;font-size:10px;letter-spacing:0}
  .popup .steps span.on{color:#fff}.popup .steps span.on i{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent}
  .popup .steps span.done i{background:rgba(255,255,255,.25);border-color:transparent}
  .popup .steps i.ln{width:18px;height:1px;background:var(--line)}
  .popup .sinput{display:flex;align-items:center;gap:10px;height:46px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,.10);border:1px solid var(--line)}
  .popup .sinput ha-icon{--mdc-icon-size:18px;opacity:.8}
  .popup .sinput input{flex:1;min-width:0;background:none;border:0;outline:0;font:inherit;font-size:16px;color:#fff}
  .popup .glbl{display:flex;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--fg-3);margin:16px 2px 6px}
  .popup ul.ents{margin-top:0}
  .popup ul.ents li{padding:10px 12px 10px 16px;font-size:14px}
  .popup ul.ents li.dim{opacity:.45}
  .popup ul.ents li small{font-family:ui-monospace,Consolas,monospace;font-size:11px}
  .popup ul.ents li .val{font-size:13px;font-weight:700;color:var(--fg-2);white-space:nowrap}
  .popup ul.ents li .tag{display:inline-flex;align-items:center;height:20px;padding:1px 8px 0;line-height:1;border-radius:999px;background:rgba(255,255,255,.12);font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--fg-2);margin-left:8px;vertical-align:2px}
  .popup ul.place li{align-items:start}
  .popup ul.place li ha-icon,.popup li.chk ha-icon{margin-top:1px}
  .popup ul.place li small{font-size:12px;line-height:1.4;margin-top:3px;opacity:.75}
  .popup ul.place li .st{align-self:start;margin-top:4px}
  .popup ul.place li .st.adm{opacity:.5}
  .popup .pvrow{display:flex;flex-direction:column;gap:12px;align-items:stretch;margin-top:18px}
  .popup .pvrow .cap{font-size:12px;line-height:1.45;color:var(--fg-3)}
  .popup .pvrow .pvc .card{width:var(--card-w);height:var(--card-h)}
  .popup .form .three{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:6px}
  .popup .form .irow{display:grid;grid-template-columns:1fr 1fr .9fr 1fr 34px;gap:4px;margin-top:4px}
  .popup .form .irow button{border:0;border-radius:var(--r-sm);background:rgba(255,255,255,.14);color:#fff;cursor:pointer}
  .popup .form .note{font-size:13px;font-weight:500;color:var(--fg-2);line-height:1.4}
  .popup .sub code{font-family:ui-monospace,Consolas,monospace;font-size:12px;color:#fff}
  @media (max-width:900px){
    .banner.ebar{display:none}
    .ecard{--cp:14px}
    .ecard .x{top:10px;right:10px;width:28px;height:28px}
    .btabs.edit{padding:4px 4px 4px 18px;gap:10px}
    .btabs.edit .lbl{flex:1;min-width:0;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--fg-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .btabs.edit .lbl ha-icon{--mdc-icon-size:16px;flex:none}
    .btabs.edit a.done{width:auto;flex:none;background:rgba(255,255,255,.9);color:#1d1d1f;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:0 18px}
    .popup .pvrow{flex-direction:column;align-items:stretch}
    .popup .pvrow .pvc .card{width:100%}
  }

  /* phone bar at the top (config.phoneNav "top"): search + menu buttons in the top bar, the room list as a left drawer, as in 3.0 */
  @media (max-width:900px){
    .nav.topnav{grid-template-columns:minmax(0,1fr) max-content max-content max-content max-content}
    .nav.topnav .sbtn,.nav.topnav .menu{display:grid}
    .nav.topnav .searchbar{position:absolute;top:calc(100% + 8px);left:0;right:0;transform:none;width:auto;animation:none;z-index:8}
    .nav.topnav.open .links{position:fixed;top:0;left:0;right:auto;bottom:0;width:260px;max-height:none;padding:calc(90px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) 20px 30px;border-radius:0;gap:4px;background:rgba(28,28,32,.55);backdrop-filter:blur(28px) saturate(1.3);-webkit-backdrop-filter:blur(28px) saturate(1.3);border:0;border-right:1px solid var(--line);box-shadow:20px 0 60px rgba(0,0,0,.35);animation:none}
    .nav.topnav.open .links a{height:46px;font-size:17px}
    .nav.topnav.open .links.floors{position:fixed;background:rgba(28,28,32,.55);backdrop-filter:blur(28px) saturate(1.3);-webkit-backdrop-filter:blur(28px) saturate(1.3);border:0;border-right:1px solid var(--line);box-shadow:20px 0 60px rgba(0,0,0,.35)}
    .btabs a.ic ha-icon{opacity:.85}
  }

  /* one look for every choice button: the pill from the card settings (also the chip lists in popups and settings) */
  .popup .chips button,.popup .form .f .chips button,.settings .chips button,.settings .f .chips button{height:34px;padding:0 13px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:1;display:inline-flex;align-items:center;gap:6px;cursor:pointer}
  .popup .chips button.on,.popup .form .f .chips button.on,.settings .chips button.on,.settings .f .chips button.on{background:rgba(255,255,255,.9);color:#1d1d1f;border-color:transparent;opacity:1}
  .popup .chips,.settings .chips{gap:4px}

  /* ===== tablet portrait & phone ===== */
  @media (max-width:900px){
    :host(.in-card){position:relative;height:100%}
    :host{--pad:20px;--u:1px;--card-h:132px;position:fixed;inset:0;height:auto;max-height:none;overflow:hidden;overscroll-behavior:none;touch-action:none;display:flex;flex-direction:column}
    .strip,.page,.settings,.popup,.nav.open .links{touch-action:pan-y}
    .nav{top:calc(20px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));display:grid;grid-template-columns:minmax(0,1fr) max-content max-content;height:46px;grid-column-gap:10px;animation:none}   /* hidden links and time take no column, so the pills end at the right padding */
    .nav > span:empty{display:none}
    .nav .links + *{margin-left:0}
    .nav.open .links .sep,.nav.open .links a.search{display:none}
    .logo{font-size:17px;flex:1;min-width:0}
    @media (max-width:400px){.logo .bt{display:none}}   /* small phones: the pills need the room, the home mark stays */
    /* compact glass pills: count and status dot sit inside the pill, like on desktop (no badges on top) */
    .people{justify-self:end;min-width:44px;padding:0 13px 0 12px;justify-content:center;gap:6px}
    .people .pc{font-size:13px}
    .people .pc small{display:none}
    .people + .alarm{margin-left:0}
    .time{display:none}
    .alarm{min-width:44px;padding:0 13px 0 12px;justify-content:center;gap:7px}
    .alarm .al{display:none}
    .alarm i{width:7px;height:7px}
    .links{display:none}
    /* ===== bottom bar: glass pill (home · rooms · more) + detached search; the room sheet opens above it ===== */
    .bnav{position:fixed;left:var(--pad);right:var(--pad);bottom:calc(10px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));z-index:41;display:flex;gap:8px;align-items:flex-end;animation:upT .5s var(--ease) both}
    :host(.in-card) .bnav{position:absolute}
    .btabs{flex:1;min-width:0;display:flex;align-items:center;gap:2px;height:54px;padding:4px}
    /* icon tabs; only the active one slides open to icon + name (nav option 1 + 3) */
    .btabs a{flex:1;min-width:36px;display:flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0;border-radius:999px;color:var(--fg-2);font-size:14px;font-weight:600;white-space:nowrap;cursor:pointer;transition:background .2s,color .2s}
    .btabs a span{display:none;overflow:hidden;text-overflow:ellipsis}
    .nav.open .links a.home{gap:10px}
    .nav.open .links a.home img.ico{width:18px;height:18px}
    .btabs a.active{flex:3;padding:0 10px;background:rgba(255,255,255,.26);color:#fff;font-weight:700}
    .btabs a.active span{display:inline}
    .btabs a img.ico{width:20px;height:20px;flex:none;opacity:.9}
    .btabs a ha-icon{--mdc-icon-size:21px;width:21px;height:21px;opacity:.9;flex:none}
    .btabs a.active ha-icon{opacity:1}
    .btabs .sep{width:1px;height:20px;background:var(--line);margin:0 2px;flex:none}
    .bnav .sbtn{display:grid;width:54px;height:54px}
    .bnav .sbtn img{width:20px;height:20px}
    .bnav .sbtn.on img{width:16px;height:16px}
    /* search: the pill becomes the field, results stack above it (close = the detached button) */
    .bnav .searchbar{flex:1;min-width:0;display:flex;flex-direction:column-reverse}
    .bnav .sinput{height:54px;padding-left:18px}
    .bnav .sinput input{font-size:16px}
    .bnav .sinput button{display:none}
    .bnav .sres{margin:0 0 8px;max-height:min(50vh,420px)}
    /* room sheet (the desktop room pill, restyled) sits above the bar */
    .nav.open .links{display:flex;flex-direction:column;align-items:stretch;gap:2px;position:fixed;top:auto;left:var(--pad);right:var(--pad);bottom:calc(78px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));transform:none;max-width:none;width:auto;height:auto;max-height:55vh;padding:6px;border-radius:var(--r);background:rgba(255,255,255,.14);backdrop-filter:blur(24px) saturate(1.2);-webkit-backdrop-filter:blur(24px) saturate(1.2);border:1px solid var(--line);box-shadow:0 14px 34px rgba(0,0,0,.25);z-index:40;overflow:auto;animation:upT .2s var(--ease) both}
    .nav.open .links a{height:44px;font-size:16px;padding:0 12px;border-radius:var(--r-sm);justify-content:flex-start}
    .nav.open .links a.active{background:rgba(255,255,255,.14)}
    .nav.open .links a.more{display:none}
    .nav.open .links.floors{position:fixed;overflow:auto;background:rgba(255,255,255,.14);backdrop-filter:blur(24px) saturate(1.2);-webkit-backdrop-filter:blur(24px) saturate(1.2);border:1px solid var(--line);box-shadow:0 14px 34px rgba(0,0,0,.25)}
    .nav.open .links.floors::before{display:none}
    .nav.open .links .fl{flex-direction:column;align-items:stretch}
    .nav.open .links .fl>a{justify-content:space-between;gap:10px}
    .nav.open .links .fl>a small{margin-left:auto;opacity:.5}
    .nav.open .links .fl>a ha-icon{margin:0;opacity:.6;flex:none}
    .nav.open .links .dd{position:static;transform:none;min-width:0;margin:0 0 6px 14px;padding:0 0 0 10px;border:0;border-left:1px solid var(--line);border-radius:0;background:none;box-shadow:none;animation:none;backdrop-filter:none;-webkit-backdrop-filter:none}
    .nav.open .links .dd a{height:40px;font-size:15px;font-weight:600;padding:0 10px;color:var(--fg-2)}
    .nav.open .links .dd a.active{color:#fff;background:rgba(255,255,255,.14)}
    .nav.open .links.expanded .fl>a{cursor:default;font-size:13px;letter-spacing:1px;text-transform:uppercase;opacity:.6;height:34px;background:none}
    .nav.open .links.expanded .fl>a small{display:none}
    .nav.open .links.expanded .dd{padding-left:0}
    .title{position:static;transform:none;flex:none;padding:calc(88px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) var(--pad) 18px;display:block}
    .title .temp{font-size:11px;letter-spacing:1.4px;gap:6px}
    .title h1{font-size:clamp(40px,11vw,64px);letter-spacing:-2px}
    .title .sub{font-size:15px}
    .ticker{height:40px;font-size:11px;letter-spacing:1.3px;max-width:none;margin-top:14px}
    .ticker div{align-items:center;line-height:1.4;white-space:normal}
    .ticker div span{min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .ticker .tk{height:auto}
    .ticker .tt{flex:none;max-width:45%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .wx{display:none;text-align:left;align-items:center;gap:14px;padding:0;margin-top:16px}
    .wx.wxm{display:flex}
    .card.hassub{padding-right:var(--cp)}
    .card .subc{display:none}
    .card .lbl.mob{display:flex}
    .card.climate{--bt:26px;--rw:34px;padding-right:calc(var(--rw) + var(--cp) + 10px);padding-bottom:var(--cp)}
    .card.climate .ctl.row{display:none}
    .card.climate .c{right:calc(var(--rw) + var(--cp) + 8px)}
    .card.climate .rail em{display:none}
    .card.climate .rail b{font-size:9px}
    .pills{gap:6px;margin-top:10px}
    .pills button{height:32px;font-size:12px;padding:0 12px 0 9px}
    .card.climate .ctl.row button.mode ha-icon{--mdc-icon-size:15px}
    .card.climate .seg{margin-right:2px}
    .wx .big{justify-content:flex-start;gap:4px}
    .wx .big img.ico,.wx .big ha-icon{width:36px;height:36px;--mdc-icon-size:36px;margin-top:0}
    .wx .big .wxe{font-size:32px;margin-top:2px}
    .wx .big .wxi{width:36px;height:36px;margin-top:0}
    .card .i .wxe{font-size:26px;line-height:30px}
    .wx .t{font-size:40px;letter-spacing:-2px}
    .wx .t sup{font-size:16px;line-height:1.4}
    .wx .cnd{margin:0}
    .wx .hl{margin-top:2px}
    .strip{position:static;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:6px;padding:4px var(--pad) calc(90px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));scroll-snap-type:none;scrollbar-width:none}
    .strip::after{display:none}
    .etools{position:static;padding:8px var(--pad) 6px;flex:none}
    .etools button{height:34px;padding:0 14px 0 10px;font-size:10px}
    .popup .hgrid{grid-template-columns:1fr 1fr}
    .sfade{display:none}
    .card{--cp:14px;width:auto;height:var(--card-h);padding:var(--cp);grid-template-rows:max-content 1fr max-content max-content 1fr 24px}
    .card .i{width:26px;height:26px;margin-left:-2px}
    .card .i img.ico,.card .i ha-icon.own{width:26px;height:26px}
    .card .i ha-icon{--mdc-icon-size:30px;margin:-2px}
    .card .c{font-size:9px;letter-spacing:1.2px;height:26px}
    .card .n{font-size:14px}
    .card .s{font-size:11px;margin-top:2px}
    .card .s.big{font-size:24px;letter-spacing:-1px}
    .card .lbl{font-size:9px;letter-spacing:1.4px;height:24px}
    .card .lbl.steps{gap:3px;overflow:hidden}
    .card .lbl.steps button{height:24px;flex:1 1 0;min-width:0;padding:0 2px;font-size:9px;letter-spacing:0;text-align:center;overflow:hidden}   /* four steps fit next to the slider */
    .card .lbl.cols button{width:20px;height:20px}
    .card .lbl.bars{padding-top:6px}
    .card.plug .spk{display:none}
    .card.plug .meta{display:none}
    .card.plug.appl .lbl{right:calc(var(--cp) + 70px);height:30px}
    .card.plug.hasspk{padding-right:var(--cp)}
    .card.actions{padding-right:calc(var(--cp) + 40px)}
    .card .ctl{width:34px;grid-auto-rows:34px;gap:3px}
    .card .ctl button img{width:14px}
    .card .ctl button ha-icon{--mdc-icon-size:18px}
    .card .ctl.modes{display:none}
    .card.wide{padding-right:52px}
    .card.climate{grid-template-areas:"i c" ". ." "s s" "n n" ". ." "l l"}
    .card.climate .lbl{font-size:9px;letter-spacing:1.4px;text-transform:uppercase;font-weight:600;margin-top:0}
    .card.climate .lbl .tg,.card.climate .lbl .tg+.dt,.card.climate .lbl .lng{display:none}
    .card.climate .lbl ha-icon{--mdc-icon-size:12px;margin-right:3px}
    .card .s.big{font-size:22px}
    .card .seg{padding:2px}
    .card .seg button{height:24px;padding:0 9px;font-size:9px}
    .card.media{padding:var(--cp) var(--cp) 44px}
    .card.media .prog{margin-top:6px}   /* keeps clear of the buttons below */
    .card.appart .appi{display:none !important}
    .card.appart::before{left:0;box-shadow:none;background:rgba(20,20,24,.35)}
    .card.art::before{left:0;box-shadow:none;background:rgba(20,20,24,.5)}
    .card.media .ctl{left:var(--cp);right:var(--cp);bottom:10px;gap:4px}
    .card.media .ctl button{height:30px}
    .card .slider{height:6px}
    .card.vs{padding-right:calc(var(--cp) + 20px)}
    .card.vs .c{right:calc(var(--cp) + 20px)}
    .vslider{width:8px}
    .card .slider b{width:14px;height:14px;margin:-7px 0 0 -7px}
    .card.appl,.card.acts{padding-bottom:calc(var(--cp) + 30px + 6px)}
    .card.acts .ctl.row button{height:30px;padding:0 10px;font-size:10px}
    .card.appl .ctl.row button{height:30px;padding:0 10px;font-size:10px}
    .card.appl:not(.plug) .lbl{display:none}   /* phones: the stop / power row takes the bottom line */
    .card.list .s{gap:3px;margin-top:4px}
    .card.list .s span{font-size:11px;gap:6px}
    .card.list .s span em{display:none}
    .card .ua{top:8px;right:8px;width:18px;height:18px}
    .card .ua ha-icon{--mdc-icon-size:13px}
    .card.pstrip{padding-bottom:62px}
    .card .socks{gap:4px}
    .card .socks button{height:44px}
    .card .socks button ha-icon{--mdc-icon-size:16px}
    .card .socks button small{display:none}
    .card.scenes .s{gap:4px;margin-top:4px}
    .card.scenes .s button{height:40px}
    .card.scenes .s button small{display:none}
    .card.group .gtiles button{height:40px}
    .card.group .gtiles button small{display:none}
    .card.group .glist{gap:3px;margin-top:4px}
    .card.group .glist div{font-size:11px}
    .card.group .lbl.track>span{margin-bottom:5px}
    .card.people .s span{width:36px;height:36px}
    .card.cam{padding-bottom:12px}
    .popup{width:calc(100% - 32px);min-width:0;max-height:85vh;padding:26px 24px 22px}
    .popup .pages{grid-template-columns:1fr}
    .popup .form .f,.popup.wide .form .f{grid-template-columns:1fr;gap:6px}
    .popup.wide{width:calc(100% - 32px);max-width:none}
    .banner{position:absolute;padding:14px}
    .empty{position:static;padding:0 var(--pad) 40px}
    .page,.settings{position:static;flex:1;min-height:0;overflow:auto;padding-top:calc(88px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));padding-bottom:calc(90px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))}
  }
  @media (min-width:600px) and (max-width:900px){ .strip{grid-template-columns:1fr 1fr 1fr} }
  ${we(Zr)}
  ${we(Ka)}
  ${we(Ea)}
  ${we(ms)}
  ${we(ds)}
  ${we(Jr)}
  ${we(gs)}
  ${we(Ta)}
  ${we(Ua)}
  ${we(ws)}
  ${we(_r)}
  ${we(_s)}
  /* unavailable: controls are hidden, so center what is left */
  .card.unavailable{grid-template-columns:1fr;grid-template-rows:1fr max-content max-content 1fr;grid-template-areas:"." "n" "s" ".";justify-items:center;text-align:center;padding:0 40px}
  .card.unavailable .i,.card.unavailable .c,.card.unavailable .lbl,.card.unavailable .prog,.card.unavailable hcn-cam-snap{display:none}
  .card.unavailable .n{margin-bottom:6px}
  @media (max-width:900px){ .card.unavailable{padding:0 16px} }
  ${we(Wa)}
  ${we(Ra)}
`;var vn=t=>!!t.hass?.user?.is_admin;var zs=t=>!t.includes(".")&&!t.startsWith("device:")&&!t.startsWith("tpl:"),xi=[["state","Text"],["label","Label"],["visible","Visible (condition)"]],Ro=(t,e="plug")=>t.rooms.flatMap(i=>(e==="light"?i.ents.lights:[...i.ents.switches,...i.ents.fans,...i.ents.appliances.filter(o=>o.switch).map(o=>o.switch)]).map(o=>({id:o.id,name:`${i.name} \xB7 ${o.state?.attributes?.friendly_name||o.id}`}))),qo=t=>Object.values(t.hass.states).filter(e=>H(e.entity_id)==="sensor"&&S(e.state)!=null).map(e=>e.entity_id).sort(),Ho=t=>t%24?n("{n} hours",{n:t}):t===24?n("24 hours"):n("{n} days",{n:t/24});function ad(t,e,i){if(i.button)return;i.stopPropagation();let o=i.currentTarget,r=i.pointerType!=="mouse",a=i.clientX,s=i.clientY,l=!1,c=!1,p=null,u=null,h=0,f=0,y=()=>{l=!0,t.editDrag=e;try{o.setPointerCapture(i.pointerId)}catch{}let F=o.parentElement.querySelector(".card"),x=F.getBoundingClientRect();h=a-x.left,f=s-x.top,u=F.cloneNode(!0),u.classList.add("dragghost"),u.style.width=x.width+"px",u.style.height=x.height+"px",u.style.transform=`translate(${x.left}px,${x.top}px)`,o.getRootNode().appendChild(u),requestAnimationFrame(()=>u&&u.classList.add("up"))};r&&(p=setTimeout(()=>{c||y()},300));let w=F=>{if(!l&&((Math.abs(F.clientX-a)>6||Math.abs(F.clientY-s)>6)&&(c=!0,clearTimeout(p),r||y()),!l))return;F.preventDefault(),u&&(u.style.transform=`translate(${F.clientX-h}px,${F.clientY-f}px)`);let x=o.closest(".strip"),g=[...x.querySelectorAll(".ecard")],v=g.map(B=>B.dataset.key),$=-1,A=1/0,k=g.map(B=>B.getBoundingClientRect());if(k.forEach((B,C)=>{let X=Math.hypot(F.clientX-(B.left+B.width/2),F.clientY-(B.top+B.height/2));X<A&&(A=X,$=C)}),$<0)return;let M=$+(F.clientX>k[$].left+k[$].width/2?1:0),L=v.indexOf(e);L>=0&&L<M&&(M-=1);let j=v.filter(B=>B!==e),O=[...j.slice(0,M),e,...j.slice(M)];O.join(`
`)!==v.join(`
`)&&(t.editOrder=O);let _=x.getBoundingClientRect();F.clientX>_.right-70?x.scrollLeft+=14:F.clientX<_.left+70&&(x.scrollLeft-=14),F.clientY>_.bottom-70?x.scrollTop+=14:F.clientY<_.top+70&&(x.scrollTop-=14)},D=()=>{clearTimeout(p),removeEventListener("pointermove",w),removeEventListener("pointerup",D),removeEventListener("pointercancel",D),u&&(u.remove(),u=null),l?(t.editDrag=null,t.saveOrder()):c||t.openCardForm(e)};addEventListener("pointermove",w),addEventListener("pointerup",D),addEventListener("pointercancel",D)}var rd=(t,e,i)=>[...t.pageCfg(e).add||[],...t.pageCfg(e).keep||[]].includes(i)||i.startsWith("group:")&&(t.config.groups||[]).some(o=>"group:"+o.id===i&&(o.room||"home")===e)||i.startsWith("graph:")&&(t.config.graphs||[]).some(o=>"graph:"+o.id===i&&(o.room||"home")===e),Ss=(t,e)=>{let i=new Set(t.pageCfg(e).hidden||[]);return t.orderCards(t.pageCards(e),t.pageCfg(e).order).filter(o=>i.has(o.key))};function No(t,e){let i=t.pageCfg(e),o=new Set(i.hidden||[]),r=t.orderCards(t.pageCards(e),t.editOrder||i.order).filter(a=>!o.has(a.key));return d`${r.map(a=>{let s=t.condHiddenCard(a.key);return d`<div class=${T({ecard:!0,hid:s,lift:t.editDrag===a.key})} data-key=${a.key}>
      ${a.tpl}
      <div class="shield" @pointerdown=${l=>ad(t,a.key,l)}></div>
      ${s?d`<button class="x" title=${n("Card settings")} @click=${()=>t.openCardForm(a.key)}><ha-icon icon="mdi:tune"></ha-icon></button>`:rd(t,e,a.key)?d`<button class="x" title=${n("Delete")} @click=${()=>t.removeAdded(e,a.key)}><ha-icon icon="mdi:trash-can-outline"></ha-icon></button>`:d`<button class="x" title=${n("Hide")} @click=${()=>t.setHidden(e,a.key,!0)}><ha-icon icon="mdi:eye-off-outline"></ha-icon></button>`}
      ${s?d`<div class="hban"><ha-icon icon="mdi:code-braces"></ha-icon>${n("Hidden by condition")}</div>`:d`<div class="grip"><ha-icon icon="mdi:drag-vertical"></ha-icon></div>`}
    </div>`})}`}function Xo(t,e){let i=Ss(t,e).length;return d`<div class="etools">
    <button class=${i?"":"none"} @click=${()=>t.openPopup({type:"hidden",key:e})}><ha-icon icon="mdi:eye-off-outline"></ha-icon><span>${n("Hidden cards")}</span><i>${i}</i></button>
    <button class="on" @click=${()=>t.openPopup({type:"add",key:e})}><ha-icon icon="mdi:plus"></ha-icon><span>${n("Add card")}</span></button>
  </div>`}function js(t,e){let i=e.key,o=Ss(t,i),r=i==="home"?n("Home page"):t.rooms.find(s=>s.id===i)?.name||i,a=async s=>{let l=o.length-1;await t.setHidden(i,s,!1),l&&t.openPopup({type:"hidden",key:i})};return d`<div class="popup wide hidp"><h2>${n("Hidden cards")} <span class="hb"><button data-close title=${n("Close")}><img src=${ie("close")} alt="sluiten" data-close></button></span></h2><div class="big">${r}</div>
    <div class="sub">${o.length?n("Tap Show to put a card back on the page."):n("There are no hidden cards on this page.")}</div>
    ${o.length?d`<div class="hgrid">${o.map(s=>d`<div class="htile"><div class="hpv"><div class="hsc">${s.tpl}</div></div>
      <div class="hl"><b>${s.label}</b><button @click=${()=>a(s.key)}><ha-icon icon="mdi:eye-outline"></ha-icon>${n("Show")}</button></div></div>`)}</div>`:m}
    <div class="modes n2" style="margin-top:18px">${o.length>1?d`<button class="on" @click=${async()=>{let s=t.pageCfg(i);await t.savePage(i,{...s,hidden:void 0})}}>${n("Show all")}</button>`:m}<button data-close>${n("Close")}</button></div>
  </div>`}var Go=(t,e)=>d`<div class="banner ebar show">
  <ha-icon icon="mdi:pencil-outline"></ha-icon><span>${e==="home"?n("Edit home view"):n("Edit room")}</span><small>${n("drag to reorder \xB7 eye hides \xB7 tap opens the card settings")}</small>
  <button class="pgs" @click=${()=>t.openPopup({type:"page",key:e})}>${n("Page settings")}</button><button class="done" @click=${()=>t.stopEdit()}>${n("Done")}</button>
</div>`,sd=(t,e)=>{let i=t.hass.entities?.[e];return i?.area_id||i?.device_id&&t.hass.devices?.[i.device_id]?.area_id||null},ld=t=>q(t)?n("Unavailable"):t.state==="on"?n("On"):t.state==="off"?n("Off"):S(t.state)!=null?`${t.state}${t.attributes.unit_of_measurement?" "+t.attributes.unit_of_measurement:""}`:t.state.length<=14?t.state:"";async function bn(t,e,i,{cardCfg:o=null,hideIn:r=null,haArea:a=!1}={}){if(a)await t.hass.callWS({type:"config/entity_registry/update",entity_id:i,area_id:e});else if(o){let s=t.pageCfg(e);await t.saveUser({pages:{...t.userConfig?.pages||{},[e]:{...s,add:[...new Set([...s.add||[],i])]}},cards:{...t.userConfig?.cards||{},[i]:o}}),o=null}else{let s=t.pageCfg(e);await t.savePage(e,{...s,add:[...new Set([...s.add||[],i])]})}if(r){let s=t.pageCfg(r);await t.savePage(r,{...s,hidden:[...new Set([...s.hidden||[],i])]})}o&&await t.saveCardSettings(i,o),setTimeout(()=>t.openCardForm(i),a?800:50)}async function Fs(t,e,i,o){let r=(i==="groups"?"grp":"gr")+Date.now().toString(36);await t.saveUser({[i]:[...t.userConfig?.[i]||t.config[i]||[],{...o,id:r,room:e}]}),t.popup=null,setTimeout(()=>t.openCardForm((i==="groups"?"group:":"graph:")+r),50)}var As=["door","garage_door","opening","garage"],Es=["motion","occupancy","presence"],Bo=t=>t.attributes?.device_class,Ms=[{id:"light",group:"dev",label:"Light",sub:"on/off, brightness, colour",icon:"mdi:lightbulb-outline",match:t=>H(t.entity_id)==="light"},{id:"switch",group:"dev",label:"Switch or plug",sub:"also with a power meter",icon:"mdi:power-socket-eu",match:t=>["switch","input_boolean"].includes(H(t.entity_id))},{id:"door",group:"dev",label:"Door or window",sub:"open / closed, since when",icon:"mdi:door",match:t=>H(t.entity_id)==="binary_sensor"&&[...As,"window"].includes(Bo(t))},{id:"motion",group:"dev",label:"Motion",sub:"last motion",icon:"mdi:motion-sensor",match:t=>H(t.entity_id)==="binary_sensor"&&Es.includes(Bo(t))},{id:"binary",group:"dev",label:"On/off sensor",sub:"smoke, leak, contact \u2026",icon:"mdi:radiobox-marked",match:t=>H(t.entity_id)==="binary_sensor"&&![...As,"window",...Es].includes(Bo(t))},{id:"value",group:"dev",label:"Value",sub:"temperature, power, text",icon:"mdi:gauge",match:t=>H(t.entity_id)==="sensor"},{id:"media",group:"dev",label:"Media",sub:"player with artwork and controls",icon:"mdi:speaker",match:t=>H(t.entity_id)==="media_player"},{id:"climate",group:"dev",label:"Thermostat",sub:"temperature and mode",icon:"mdi:thermostat",match:t=>H(t.entity_id)==="climate"},{id:"cover",group:"dev",label:"Shutter or curtain",sub:"open, close, position",icon:"mdi:window-shutter",match:t=>H(t.entity_id)==="cover"},{id:"fan",group:"dev",label:"Fan",sub:"on/off and speed",icon:"mdi:fan",match:t=>H(t.entity_id)==="fan"},{id:"lock",group:"dev",label:"Lock",sub:"unlocked / locked",icon:"mdi:lock-outline",match:t=>H(t.entity_id)==="lock"},{id:"camera",group:"dev",label:"Camera",sub:"picture on the card",icon:"mdi:cctv",match:t=>H(t.entity_id)==="camera"},{id:"other",group:"dev",label:"Other",sub:"vacuum, humidifier",icon:"mdi:robot-vacuum",match:t=>["vacuum","humidifier"].includes(H(t.entity_id))},{id:"weather",group:"panel",label:"Weather",sub:"now and the next days",icon:"mdi:weather-partly-cloudy",key:"weather"},{id:"agenda",group:"panel",label:"Calendar",sub:"next appointments",icon:"mdi:calendar-blank-outline",key:"agenda"},{id:"waste",group:"panel",label:"Waste",sub:"next collection day",icon:"mdi:trash-can-outline",key:"waste"},{id:"energy",group:"panel",label:"Energy",sub:"power and use today",icon:"mdi:flash-outline",key:"energy"},{id:"attention",group:"panel",label:"Attention",sub:"unavailable, battery, updates",icon:"mdi:alert-circle-outline",key:"attention"},{id:"homeclimate",group:"panel",label:"Thermostat (home)",sub:"the main thermostat",icon:"mdi:home-thermometer-outline",key:"climate"},{id:"security",group:"panel",label:"Security",sub:"alarm, doors, locks, cameras",icon:"mdi:shield-home-outline",key:"security"},{id:"people",group:"panel",label:"Household",sub:"who is home",icon:"mdi:account-group-outline",key:"people"},{id:"todo",group:"panel",label:"List",sub:"shopping or to-do",icon:"mdi:checkbox-marked-outline",key:"todo"},{id:"timers",group:"panel",label:"Timers",sub:"timer helpers counting down",icon:"mdi:timer-outline",key:"timers"},{id:"ev",group:"panel",label:"Auto",sub:"battery, range, charging",icon:"mdi:car-electric-outline",key:"ev"},{id:"solar",group:"panel",label:"Solar",sub:"yield now and today",icon:"mdi:solar-power-variant-outline",key:"solar"},{id:"garden",group:"panel",label:"Garden",sub:"watering zones",icon:"mdi:sprinkler-variant",key:"garden"},{id:"air",group:"panel",label:"Air quality",sub:"CO\u2082, fine dust, humidity of a room",icon:"mdi:air-filter",roomKey:"air"},{id:"scenes",group:"panel",label:"Scenes",sub:"a room's scene buttons",icon:"mdi:palette-outline",roomKey:"scenes"},{id:"presets",group:"panel",label:"Light scenes",sub:"a room's saved light settings",icon:"mdi:lightbulb-group-outline",roomKey:"presets"},{id:"group",group:"panel",label:"Group",sub:"several lights or plugs as one card",icon:"mdi:shape-outline"},{id:"graph",group:"panel",label:"Graph",sub:"a sensor over time",icon:"mdi:chart-line"},{id:"tpl",group:"own",label:"Template",sub:"from your own library",icon:"mdi:code-braces"}],cd=[["dev","Devices"],["panel","HaCasa cards"],["own","Your own cards"]];function Ts(t,e){let i=e.key,o=i==="home",r=o?null:t.rooms.find(k=>k.id===i),a=o?n("Home page"):r?.name||i,s=k=>t.openPopup({...e,...k}),l=Ms.find(k=>k.id===e.kind)||null,c=e.step||1,p=[n("Kind"),n("Choose"),l?.id==="tpl"||l?.group==="own"?n("Fill in"):n("Place")],u=d`<div class="steps">${p.map((k,M)=>d`${M?d`<i class="ln"></i>`:m}<span class=${M+1===c?"on":M+1<c?"done":""}><i>${M+1<c?"\u2713":M+1}</i>${k}</span>`)}</div>`,h=(k,M)=>d`<h2>${a}<span class="hb"><button data-close title=${n("Close")}><ha-icon icon="mdi:close"></ha-icon></button></span></h2><div class="big">${k}</div><div class="sub">${M}</div>${u}`,f=(...k)=>d`<div class="foot"><div class=${`modes n${k.length}`}>${k}</div></div>`,y=k=>d`<button @click=${()=>s({step:k,gd:void 0})}>${n("Back")}</button>`,w=(k,M,L)=>d`<label class="f"><span>${k}${L?d`<small>${L}</small>`:m}</span>${M}</label>`,D=new Set(t.pageCards(i).map(k=>k.key)),F=async k=>{if((t.pageCfg(i).hidden||[]).includes(k)){await t.setHidden(i,k,!1),t.popup=null;return}if(D.has(k)){t.showToast(n("This card is already on this page"));return}let L=o?ot(t,t.home,!0).some(j=>j.key===k):t.roomCards(r,!0).some(j=>j.key===k)||!!ko(t,k,i);if(!L&&["ev","garden"].includes(k)){t.popup=null,setTimeout(()=>t.openCardForm(k),50);return}if(!L){t.showToast(n("This card is not set up yet: see Settings \u2192 Home page"));return}await bn(t,i,k)};if(c===1)return d`<div class="popup addp nofoot">${h(n("Add card"),n("What kind of card?"))}
    ${cd.map(([k,M])=>d`<div class="glbl">${n(M)}</div><div class="pages types">${Ms.filter(L=>L.group===k).map(L=>d`
      <a @click=${()=>L.key?F(L.key):L.id==="group"?s({step:2,kind:L.id,gd:{kind:"light",style:"tiles",members:[]}}):L.id==="graph"?s({step:2,kind:L.id,gd:{hours:24}}):s({step:2,kind:L.id,q:""})}><ha-icon icon=${L.icon}></ha-icon><div>${n(L.label)}<small>${n(L.sub)}</small></div></a>`)}</div>`)}
    </div>`;if(l?.roomKey&&c===2){let k=[...l.roomKey==="scenes"?[{k:"scenes",label:n("Home page"),ok:ot(t,t.home,!0).some(M=>M.key==="scenes")}]:[],...t.rooms.map(M=>({k:M.id===i?l.roomKey:`room:${M.id}:${l.roomKey}`,label:M.name,ok:t.roomCards(M,!0).some(L=>L.key===l.roomKey)}))].map(M=>({...M,here:D.has(M.k)}));return d`<div class="popup addp">${h(n(l.label),n("From which room?"))}
      <ul class="ents">${k.map(M=>d`<li class=${T({tap:M.ok&&!M.here,dim:!M.ok||M.here})} @click=${()=>{M.ok&&!M.here&&F(M.k)}}><ha-icon icon=${l.icon}></ha-icon><div>${M.label}<small>${M.here?n("already on this page"):M.ok?"":n("nothing available")}</small></div><ha-icon icon="mdi:plus"></ha-icon></li>`)}</ul>
      ${f(y(1))}</div>`}if(l?.id==="group"){let k=e.gd||{kind:"light",style:"tiles",members:[]},M=O=>s({gd:{...k,...O}}),L=Ro(t,k.kind),j=!!(k.name&&k.members.length);return d`<div class="popup addp">${h(n("New group"),n("One card for several lights, switches or plugs"))}
      <div class="form">
        ${w(n("Name"),d`<input type="text" .value=${k.name||""} placeholder=${n("e.g. Mood lights")} @change=${O=>M({name:O.target.value||void 0})}>`)}
        ${w(n("Icon"),d`${$e(t,k.icon,O=>M({icon:O}),"mdi:shape-outline")}`)}
        ${w(n("Kind"),d`<div class="seg">${[["light",n("Lights")],["plug",n("Plugs & switches")]].map(([O,_])=>d`<button class=${k.kind===O?"on":""} @click=${()=>M({kind:O,members:[]})}>${_}</button>`)}</div>`,k.kind==="light"?n("brightness steps or colours at the bottom, like on a light card"):n("switches, plugs and fans"))}
        ${w(n("Style"),d`<div class="seg">${[["tiles",n("tiles (tap toggles)")],["list",n("list")],["count",n("counter")]].map(([O,_])=>d`<button class=${(k.style||"tiles")===O?"on":""} @click=${()=>M({style:O})}>${_}</button>`)}</div>`)}
        ${w(n("Members"),d`<div class="chips">${L.map(O=>d`<button class=${k.members.includes(O.id)?"on":""} @click=${()=>M({members:k.members.includes(O.id)?k.members.filter(_=>_!==O.id):[...k.members,O.id]})}>${O.name}</button>`)}</div>`,n("{n} chosen",{n:k.members.length}))}
      </div>
      ${f(d`<button class="on" ?disabled=${!j} @click=${()=>j&&Fs(t,i,"groups",k)}>${n("Add and set up")}</button>`,y(1))}</div>`}if(l?.id==="graph"){let k=e.gd||{hours:24},M=j=>s({gd:{...k,...j}}),L=!!k.entity;return d`<div class="popup addp">${h(n("New graph"),n("A sensor's line over the last hours or days"))}
      <div class="form">
        ${w(n("Sensor"),d`<input type="text" list="hcn-numeric" .value=${k.entity||""} placeholder="sensor.x" @change=${j=>M({entity:j.target.value||void 0})}><datalist id="hcn-numeric">${qo(t).map(j=>d`<option value=${j}></option>`)}</datalist>`,n("any numeric sensor: temperature, humidity, power, \u2026"))}
        ${w(n("Name"),d`<input type="text" .value=${k.name||""} placeholder=${k.entity&&t.hass.states[k.entity]?.attributes.friendly_name||""} @change=${j=>M({name:j.target.value||void 0})}>`,n("empty = the sensor's name"))}
        ${w(n("Period"),d`<div class="seg">${Un.map(j=>d`<button class=${(+k.hours||24)===j?"on":""} @click=${()=>M({hours:j})}>${Ho(j)}</button>`)}</div>`)}
      </div>
      ${f(d`<button class="on" ?disabled=${!L} @click=${()=>L&&Fs(t,i,"graphs",k)}>${n("Add and set up")}</button>`,y(1))}</div>`}if(l?.id==="tpl"&&c===2){let k=t.config.templates||[];return d`<div class="popup addp">${h(n("Add card"),n("A new template card, or one from your library"))}
      <ul class="ents"><li class="tap" @click=${()=>s({step:3,pick:"new",nt:{icon:"mdi:code-braces",keep:!1}})}><ha-icon icon="mdi:plus-box-outline"></ha-icon><div>${n("New template card")}<small>${n("once for this page, or kept in your library")}</small></div><ha-icon icon="mdi:chevron-right"></ha-icon></li></ul>
      ${k.length?d`<div class="glbl">${n("Library")}<b>${k.length}</b></div><ul class="ents">${k.map(M=>d`<li class="tap" @click=${()=>s({step:3,pick:M.id,fields:{}})}>${se(M.icon||"mdi:code-braces")}<div>${M.name||n("Untitled")}<small>${M.state||""}</small></div><ha-icon icon="mdi:chevron-right"></ha-icon></li>`)}</ul>`:m}
      ${f(y(1))}</div>`}if(l?.id==="tpl"&&c===3&&e.pick==="new"){let k=e.nt||{},M=_=>s({nt:{...k,..._}}),L=!!(k.name&&k.state),j=(_,B,C)=>w(n(_==="state"?"Text":_==="label"?"Label":_==="visible"?"Visible (condition)":_==="name"?"Name":_==="icon"?"Icon":_),d`<input type="text" .value=${k[_]||""} placeholder=${B} @change=${X=>M({[_]:X.target.value||void 0})}>`,C),O=async()=>{let _={name:k.name,icon:k.icon,state:k.state,label:k.label,visible:k.visible,visibleInvert:k.visibleInvert,tap:k.tap,service:k.service,data:k.data,path:k.path};if(k.keep){let B="tpl"+Date.now().toString(36);await t.saveUser({templates:[...t.userConfig?.templates||t.config.templates||[],{..._,id:B,room:"none"}]}),await bn(t,i,`tpl:${B}:${Date.now().toString(36)}`,{cardCfg:{fields:{entity:k.entity}}})}else await bn(t,i,`tpl:once:${Date.now().toString(36)}`,{cardCfg:{once:_,fields:{entity:k.entity}}})};return d`<div class="popup addp">${h(n("New template card"),n("Text and label are Jinja templates; Home Assistant renders them live"))}
      <div class="form">
        ${j("name",n("e.g. Replace filter"))}${w(n("Icon"),$e(t,k.icon,_=>M({icon:_}),"mdi:wrench"))}
        ${w(n("Entity"),d`<input type="text" list="hcn-entities" .value=${k.entity||""} placeholder="sensor.x" @change=${_=>M({entity:_.target.value||void 0})}><datalist id="hcn-entities">${Object.keys(t.hass.states).map(_=>d`<option value=${_}></option>`)}</datalist>`,n("for $entity in the templates, details (hold) and toggling"))}
        ${j("state","{{ states('$entity') }} dagen",n("template for the state"))}${j("label","{{ relative_time(states['$entity'].last_changed) }}",n("optional, small line at the bottom"))}
        ${w(n("Visible (condition)"),d`<input type="text" .value=${k.visible||""} placeholder="{{ states('$entity') | int < 10 }}" @change=${_=>M({visible:_.target.value||void 0})}>`,n("Jinja; false is false, 0, no, off, none or empty, anything else is true"))}
        ${w(n("Show when"),d`<div class="seg two">${[[!1,n("true")],[!0,n("false")]].map(([_,B])=>d`<button class=${!!k.visibleInvert===_?"on":""} @click=${()=>M({visibleInvert:_||void 0})}>${B}</button>`)}</div>`,n("the card is shown when the condition gives this"))}
        ${w(n("Tap"),d`<div class="seg">${[["",n("entity details")],["toggle",n("toggle entity")],["service",n("run action")],["navigate",n("go to path")]].map(([_,B])=>d`<button class=${(k.tap||"")===_?"on":""} @click=${()=>M({tap:_||void 0})}>${B}</button>`)}</div>`)}
        ${k.tap==="service"?d`${w(n("Action"),d`<input type="text" list="hcn-services" .value=${k.service||""} placeholder="light.turn_on" @change=${_=>M({service:_.target.value||void 0})}><datalist id="hcn-services">${Object.entries(t.hass.services||{}).flatMap(([_,B])=>Object.keys(B).map(C=>`${_}.${C}`)).sort().map(_=>d`<option value=${_}></option>`)}</datalist>`)}${w(n("Data"),d`<input type="text" .value=${k.data||""} placeholder='{"entity_id": "$entity"}' @change=${_=>M({data:_.target.value||void 0})}>`,"JSON")}`:m}
        ${k.tap==="navigate"?w(n("Path"),d`<input type="text" .value=${k.path||""} placeholder="/energy" @change=${_=>M({path:_.target.value||void 0})}>`):m}
        ${w(n("Keep"),d`<div class="seg">${[[!1,n("once, only here")],[!0,n("in my library too")]].map(([_,B])=>d`<button class=${!!k.keep===_?"on":""} @click=${()=>M({keep:_})}>${B}</button>`)}</div>`,n("a kept template can be placed again later via Your own cards"))}
      </div>
      ${f(d`<button class="on" ?disabled=${!L} @click=${()=>L&&O()}>${n("Add and set up")}</button>`,y(2))}</div>`}if(l?.id==="tpl"&&c===3){let k=(t.config.templates||[]).find(_=>_.id===e.pick);if(!k)return m;let M=e.fields||{},L=(_,B)=>s({fields:{...M,[_]:B}}),j=xi.filter(([_])=>(k.ask||[]).includes(_)),O=!/\$entity(?!\w)/.test([k.state,k.label,k.visible,k.data,k.path].join(" "))||!!M.entity;return d`<div class="popup addp">${h(k.name||n("Template"),n("Fill in the fields of this card"))}
      <div class="form">
        ${w(n("Entity"),d`<input type="text" list="hcn-entities" .value=${M.entity||""} placeholder="sensor.x" @change=${_=>L("entity",_.target.value||void 0)}><datalist id="hcn-entities">${Object.keys(t.hass.states).map(_=>d`<option value=${_}></option>`)}</datalist>`,n("for $entity in the templates, details (hold) and toggling"))}
        ${j.map(([_,B])=>w(n(B),d`<input type="text" .value=${M[_]||""} placeholder=${k[_]||""} @change=${C=>L(_,C.target.value||void 0)}>`,n("asked by the template")))}
      </div>
      ${f(d`<button class="on" ?disabled=${!O} @click=${()=>O&&bn(t,i,`tpl:${k.id}:${Date.now().toString(36)}`,{cardCfg:{fields:M}})}>${n("Add and set up")}</button>`,y(2))}</div>`}if(l?.match&&c===2){let k=(e.q||"").toLowerCase().trim(),M=C=>t.rooms.find(X=>X.id===C)?.name||t.hass.areas?.[C]?.name||C,L=Object.values(t.hass.states).filter(C=>l.match(C)&&!t.hass.entities?.[C.entity_id]?.hidden).map(C=>{let X=sd(t,C.entity_id);return{s:C,id:C.entity_id,name:C.attributes.friendly_name||C.entity_id,area:X,areaName:X?M(X):"",here:D.has(C.entity_id)||o&&X===i}}).filter(C=>!k||C.name.toLowerCase().includes(k)||C.id.includes(k)||C.areaName.toLowerCase().includes(k)).sort((C,X)=>C.name.localeCompare(X.name,R())),j=[o?n("Already on the home view"):n("In this room"),L.filter(C=>C.area===i||C.here&&!C.area)],O=[[n("Without area"),L.filter(C=>!C.area&&!C.here)],[n("In another area"),L.filter(C=>C.area&&C.area!==i)]],_=(o?[...O,j]:[j,...O]).filter(C=>C[1].length),B=C=>d`<li class=${T({tap:!C.here,dim:C.here})} @click=${()=>{C.here||s({step:3,pick:C.id,other:C.area&&C.area!==i&&t.rooms.some(X=>X.id===C.area)?C.area:null,same:C.area===i,place:"hacasa"})}}>
      <ha-icon icon=${C.s.attributes.icon||l.icon}></ha-icon><div>${C.name}${C.area&&C.area!==i?d`<span class="tag">${C.areaName}</span>`:m}<small>${C.id}</small></div><span class="val">${ld(C.s)}</span></li>`;return d`<div class="popup addp">${h(n(l.label),n("Pick a device or entity"))}
      <div class="sinput"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" .value=${e.q||""} placeholder=${n("Search by name, id or area")} autofocus @input=${C=>s({q:C.target.value})}></div>
      ${_.map(([C,X])=>d`<div class="glbl">${C}<b>${X.length}</b></div><ul class="ents">${X.slice(0,40).map(B)}</ul>`)}
      ${L.length?m:d`<div class="sub" style="margin-top:16px">${n("Nothing found")}</div>`}
      ${f(y(1))}</div>`}let x=e.pick,g=t.hass.states[x],v={id:x,state:g,reg:t.hass.entities?.[x]||{}},$=e.other?t.rooms.find(k=>k.id===e.other)?.name||e.other:null,A=g?wo(t,v):null;return d`<div class="popup addp">${h(g?.attributes.friendly_name||x,n("Where does the card belong?"))}
    <ul class="place">
      <li class=${e.place==="hacasa"?"on tap":"tap"} @click=${()=>s({place:"hacasa"})}><ha-icon icon=${e.place==="hacasa"?"mdi:radiobox-marked":"mdi:radiobox-blank"}></ha-icon><div>${n("Only in HaCasa")}<small>${o?n("The card goes on the home view; nothing changes in Home Assistant."):e.same?n("The entity already belongs to this room; the card is added."):$?n("The card goes in {room}. In Home Assistant the entity stays in {other}.",{room:a,other:$}):n("The card goes in {room}; nothing changes in Home Assistant.",{room:a})}</small></div><span class="st">${n("recommended")}</span></li>
      ${!o&&vn(t)&&!e.same?d`<li class=${e.place==="ha"?"on tap":"tap"} @click=${()=>s({place:"ha"})}><ha-icon icon=${e.place==="ha"?"mdi:radiobox-marked":"mdi:radiobox-blank"}></ha-icon><div>${n("Change the area in Home Assistant")}<small>${n("Moves the entity to {room} \u2014 in other dashboards, automations and voice assistants too.",{room:a})}</small></div><span class="st adm">${n("administrator")}</span></li>`:m}
    </ul>
    ${e.other&&e.place!=="ha"?d`<ul style="margin-top:4px"><li class="tap chk" @click=${()=>s({hideOther:!e.hideOther})}><ha-icon icon=${e.hideOther?"mdi:checkbox-marked-outline":"mdi:checkbox-blank-outline"}></ha-icon><div>${n("Hide in {room}",{room:$})}<small>${n("otherwise it shows in both")}</small></div><span></span></li></ul>`:m}
    ${A?d`<div class="pvrow"><div class="pvc">${A}</div><p class="cap">${n("After adding, the card settings open right away for name, icon and bottom line.")}</p></div>`:m}
    ${f(d`<button class="on" @click=${()=>bn(t,i,x,{haArea:e.place==="ha"&&!o,hideIn:e.hideOther&&e.place!=="ha"?e.other:null})}>${n("Add and set up")}</button>`,y(2))}</div>`}var Ie={lights:{name:"Lights",icon:"mdi:lightbulb-outline"},doors:{name:"Doors & windows",icon:"mdi:door"},attention:{name:"Attention",icon:"mdi:alert-circle-outline"}},Bt=t=>/\{[{%]/.test(t||""),Wo=(t,e)=>`pill:${t}:${e.id}`;function Ps(t,e,i=t.pageCfg(e)){let o=e==="home"?Object.keys(Ie):[],r=(i.pills||[]).filter(a=>a&&(!Ie[a.id]||o.includes(a.id)));return[...r,...o.filter(a=>!r.some(s=>s.id===a)).map(a=>({id:a}))]}var Ls=t=>Object.entries(t.pages||{}).flatMap(([e,i])=>(i.pills||[]).filter(o=>o&&(Bt(o.text)||o.tplVisible)).map(o=>({id:Wo(e,o),state:Bt(o.text)?o.text:void 0,visible:o.tplVisible})));function dd(t,e){if(!e)return null;if(t==="lights")return e.lights.length?{svg:"lamp",on:e.lightsOn.length>0,text:e.lightsOn.length?n("{n} on",{n:e.lightsOn.length}):n("Lights off"),pop:"lights"}:null;if(t==="doors"){let i=e.doorsOpen.length+e.windowsOpen.length;return e.doors.length||e.windows.length?{svg:"door",on:i>0,text:i?n("{n} open",{n:i}):n("All closed"),pop:"doors"}:null}return t==="attention"&&e.attention.length?{svg:"sparkles",on:!0,text:`${e.attention.length} ${e.attention.length===1?n("notice"):n("notices")}`,pop:"attention"}:null}var pd=(t,e)=>e?q(e)?n("Unavailable"):String(t.hass.formatEntityState?.(e)??e.state):"";function ud(t,e,i,o,r){let a=i.tap==="nav"&&i.path?()=>t.goPath(i.path):i.tap==="none"?null:void 0;if(Ie[i.id]){let h=dd(i.id,o);return h?i.onlyActive&&!h.on?r?{...h,icon:_e(i.icon,Ie[i.id].icon,h.svg),cond:!0}:null:{on:h.on,text:h.text,icon:_e(i.icon,Ie[i.id].icon,h.svg),tap:a===void 0?()=>t.openPopup({type:h.pop}):a}:null}let s=i.entity?t.hass.states[i.entity]:null,l=t.templates?.[Wo(e,i)]?.state,c=Bt(i.text)?l!=null&&String(l).trim()!==""?String(l):r?i.text:"":i.text||pd(t,s);if(!String(c).trim())return r?{text:n("New pill"),icon:se(i.icon||"mdi:information-outline"),cond:!0}:null;let p=i.active==="always"?!0:i.active==="never"?!1:!!s&&I(s),u=i.entity?()=>t.moreInfo(i.entity):null;return{on:p,text:c,icon:se(i.icon||"mdi:information-outline"),tap:a!==void 0?a:i.tap==="toggle"&&i.entity?()=>t.call("homeassistant","toggle",{entity_id:i.entity}):u}}function Yo(t,e,i,{list:o,preview:r=!1}={}){let a=[];for(let s of o||Ps(t,e)){if(s.hidden)continue;let l=ei(t,s,Wo(e,s));if(l&&!r)continue;let c=ud(t,e,s,i,r);c&&a.push({...c,cond:l||c.cond})}return a.length?d`<div class="pills">${a.map(s=>d`<button class=${T({on:!!s.on,cond:!!s.cond,tap:!!s.tap})} @click=${l=>{l.stopPropagation(),r||s.tap?.()}}>${s.icon}<span>${s.text}</span></button>`)}</div>`:r?d`<div class="pills"><span class="none">${n("No pills visible")}</span></div>`:m}var Os=t=>t.visEntity?`${t.visEntity} ${t.visOp==="ne"?"\u2260":t.visOp==="gt"?">":t.visOp==="lt"?"<":"="} ${t.visValue??""}`:t.tplVisible?n("condition (Jinja)"):"";function Is(t,e,i,o,r){let a=Ps(t,i,o),s=g=>r({pills:g}),l=(g,v)=>{let $=a.map(A=>{if(A.id!==g)return A;let k={...A,...v};for(let M of Object.keys(k))k[M]===void 0&&delete k[M];return k});s($)},c=a.find(g=>g.id===e.pill),p=i==="home"?t.home:null,u=(g,v)=>Lt(g,v,$=>t.openPopup({...e,draft:{...o,pills:$.map(A=>a.find(k=>k.id===A))},drag:v}),$=>t.openPopup({...e,draft:{...o,pills:$.map(A=>a.find(k=>k.id===A))},drag:void 0})),h=()=>{let g="p"+Date.now().toString(36);t.openPopup({...e,draft:{...o,pills:[...a,{id:g,icon:"mdi:information-outline",text:""}]},pill:g})},f=(g,v,$)=>d`<div class="f"><span>${g}${$?d`<small>${$}</small>`:m}</span>${v}</div>`,y=(g,v,$,A="")=>d`<div class="seg">${$.map(([k,M])=>d`<button class=${(g[v]??A)===k?"on":""} @click=${()=>l(g.id,{[v]:k===A?void 0:k})}>${M}${k===A?d`<sup>${n("std")}</sup>`:m}</button>`)}</div>`,w=(g,v,$)=>d`<input type="text" .value=${g[v]||""} placeholder=${$} @change=${A=>l(g.id,{[v]:A.target.value||void 0})}>`,D=g=>Ie[g.id]?n(Ie[g.id].name):g.text&&!Bt(g.text)?g.text:g.entity?t.hass.states[g.entity]?.attributes.friendly_name||g.entity:Bt(g.text)?n("Own pill (Jinja)"):n("New pill"),F=g=>[Ie[g.id]?n("automatic"):Bt(g.text)?g.text:g.entity||"",g.onlyActive&&n("only when something is on or open"),Os(g)&&n("when {c}",{c:Os(g)})].filter(Boolean).join(" \xB7 "),x=g=>{let v=!!Ie[g.id],$=e.pillVis||(g.tplVisible?"tpl":"simple");return d`<li class="ped"><div class="form">
      ${f(n("Icon"),$e(t,g.icon,A=>l(g.id,{icon:A}),v?Ie[g.id].icon:"mdi:information-outline"),v?n("empty = the default icon"):"")}
      ${v?f(n("Show"),y(g,"onlyActive",[[void 0,n("always")],[!0,n("only when something is on or open")]],void 0)):d`${f(n("Text"),w(g,"text",n("e.g. Washer {{ states('sensor.washer') }}")),n("fixed text or Jinja; empty = the entity's state"))}
          ${f(n("Entity"),d`<input type="text" list="hcn-pill-entities" .value=${g.entity||""} placeholder="switch.x" @change=${A=>l(g.id,{entity:A.target.value||void 0})}>`,n("optional: for the text, tapping and highlighting"))}
          ${f(n("Highlight"),y(g,"active",[["",n("when the entity is on")],["always",n("always")],["never",n("never")]]))}`}
      ${f(n("Tap"),y(g,"tap",v?[["",n("open details")],["nav",n("go to page")],["none",n("nothing")]]:[["",g.entity?n("Home Assistant dialog"):n("nothing")],...g.entity?[["toggle",n("toggle")]]:[],["nav",n("go to page")],...g.entity?[["none",n("nothing")]]:[]]))}
      ${g.tap==="nav"?f(n("Page"),w(g,"path","/hacasa/keuken"),n("a path in Home Assistant, e.g. /hacasa/kitchen or /config")):m}
      <div class="sh" style="margin-top:12px">${n("Visible")}</div>
      ${fi(g,A=>l(g.id,A),$,(A,k)=>t.openPopup({...e,pillVis:A,draft:{...o,pills:a.map(M=>M.id===g.id?{...M,...k}:M)}}),f,n("empty = always visible"),"hcn-pill-entities")}
      <div class="modes n2" style="margin-top:10px"><button class="on" @click=${()=>t.openPopup({...e,pill:void 0,pillVis:void 0,draft:o})}>${n("Done")}</button>
        ${v?d`<button @click=${()=>t.openPopup({...e,pill:void 0,pillVis:void 0,draft:{...o,pills:a.map(A=>A.id===g.id?{id:g.id,hidden:g.hidden}:A)}})}>${n("Reset")}</button>`:d`<button @click=${()=>t.openPopup({...e,pill:void 0,pillVis:void 0,draft:{...o,pills:a.filter(A=>A.id!==g.id)}})}>${n("Delete")}</button>`}</div>
    </div></li>`};return d`
    <div class="prow" style="margin-top:18px"><span>${n("Status pills")}</span><b>${n("drag to reorder \xB7 tap to change")}</b></div>
    <div class="pillpv">${Yo(t,i,p,{list:a,preview:!0})}</div>
    <ul class="plist" data-drag>${a.map(g=>d`<li data-k=${g.id} class=${T({off:!!g.hidden,drag:e.drag===g.id,open:c===g})}>
        <span class="grip" @pointerdown=${v=>u(v,g.id)}><ha-icon icon="mdi:drag"></ha-icon></span>
        <div class="pt" @click=${()=>t.openPopup({...e,pill:c===g?void 0:g.id,pillVis:void 0,draft:o})}>${se(g.icon||Ie[g.id]?.icon||"mdi:information-outline")}<div>${D(g)}<small>${F(g)}</small></div></div>
        <span class="btns"><button title=${g.hidden?n("Show"):n("Hide")} @click=${()=>l(g.id,{hidden:g.hidden?void 0:!0})}><ha-icon icon=${g.hidden?"mdi:eye-off-outline":"mdi:eye-outline"}></ha-icon></button>
          <button title=${n("Edit")} @click=${()=>t.openPopup({...e,pill:c===g?void 0:g.id,pillVis:void 0,draft:o})}><ha-icon icon="mdi:pencil-outline"></ha-icon></button></span>
      </li>${c===g?x(g):m}`)}
      ${a.length?m:d`<li><div>${n("No pills on this page yet")}</div></li>`}</ul>
    <button class="addbtn" @click=${h}>+ ${n("Add pill")}</button>
    <datalist id="hcn-pill-entities">${Object.keys(t.hass.states).map(g=>d`<option value=${g}></option>`)}</datalist>`}var om=d`<img src=${ie("close")} alt=${n("close")} data-close>`,xn=t=>t.type==="cardcfg"?t.key:t.e?.id||t.s?.entity_id||t.st?.id||t.a?.id||(t.type==="weather"?Uo?.p?.home?.weather?.entity_id:null)||null,hd=["agenda","attention","waste","energy","weather","climate","security","people","timers","ev","garden","air"],wn=()=>({wrap:ae,li:Y,modes:he,range:qt}),Bs=(t,e)=>{if(e.type==="group"&&e.g)return"group:"+e.g.id;if(e.type==="presets")return"presets";let i=t.pageCards(t.room?.id||"home").map(r=>r.key),o=xn(e);return o&&i.includes(o)?o:hd.includes(e.type)&&i.includes(e.type)?e.type:null},Rs=(t,e)=>e.type!=="cardcfg"&&!!(xn(e)||Bs(t,e)),Rt=(t,e)=>d`<span class="hb">${Rs(t,e)?d`<button class=${e.menu?"on":""} title=${n("Options")} @click=${i=>{i.stopPropagation(),t.openPopup({...e,menu:!e.menu,form:!1})}}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`:m}<button data-close title=${n("Close")}><img src=${ie("close")} alt="sluiten" data-close></button></span>`;function md(t,e){let i=xn(e),o=Bs(t,e),r=i?i.startsWith("device:")?i.slice(7):t.hass.entities?.[i]?.device_id:null,a=t.room?.id||"home",s=o&&t.pageCards(a).find(u=>u.key===o),l=!!s,c=i?()=>t.openPopup({...e,menu:!1,form:!0}):()=>t.openCardForm(o),p=(u,h,f,y)=>d`<a @click=${w=>{w.stopPropagation(),y()}}><ha-icon icon=${u}></ha-icon><span>${h}${f?d`<small>${f}</small>`:m}</span></a>`;return d`<div class="pmenu" @click=${u=>{u.stopPropagation(),u.target===u.currentTarget&&t.openPopup({...e,menu:!1})}}>
    <div class="who">${se(N(t,i||"").icon||e.e?.state?.attributes?.icon||e.g?.icon||"mdi:tune-variant")}<div><b>${i?J(t,e.e||{id:i,state:t.hass.states[i]}):s?.label||e.g?.name||o}</b><small>${t.room?.name||n("Home")} · ${i||o}</small></div></div>
    ${p("mdi:tune",n("Card settings"),i?n("name, look, behaviour, buttons"):o?.startsWith("group:")?n("name, members, condition"):n("condition"),c)}
    ${i?p("mdi:open-in-new",n("Open in Home Assistant"),i.startsWith("device:")?n("device page"):i,()=>{t.popup=null,i.startsWith("device:")?t.goPath(`/config/devices/device/${r}`):t.moreInfo(i)}):m}
    ${r&&!i.startsWith("device:")?p("mdi:chip",n("Open device"),Ee(t.hass,r),()=>{t.popup=null,t.goPath(`/config/devices/device/${r}`)}):m}
    ${l?d`<div class="sep"></div>${p("mdi:eye-off-outline",n("Hide on this page"),n("bring it back via Hidden cards in edit mode"),()=>{let u=t.pageCfg(a);t.savePage(a,{...u,hidden:[...new Set([...u.hidden||[],o])]}),t.popup=null})}`:m}
    <button class="cancel" @click=${()=>t.openPopup({...e,menu:!1})}>${n("Cancel")}</button>
  </div>`}var Y=(t,e,i,{on:o=!1,sub:r="",onclick:a=null,svg:s=null,img:l=null}={})=>d`<li class="${o?"on":""} ${a?"tap":""}" @click=${a||m}>${l?d`<img class="avatar" src=${l} alt="">`:s?d`<img class="ico" src=${ie(s)} alt="">`:se(t)}<div>${e}${r?d`<small>${r}</small>`:m}</div><span class="st">${i}</span></li>`,qt=(t,e,i,{min:o=0,max:r=100,unit:a="%"}={})=>d`<div class="prow"><span>${t}</span><b>${e}${a}</b><input type="range" min=${o} max=${r} .value=${String(e)} @change=${s=>i(+s.target.value)}></div>`,he=(t,e="")=>d`<div class="modes ${e}">${t.map(i=>d`<button class=${i.on?"on":""} @click=${i.go}>${i.label}</button>`)}</div>`,Uo=null,ae=(t,e,i,o,r="")=>{let{p:a,pop:s}=Uo,l=!!(s.form&&xn(s));return l&&(o=qs(a,s),t=d`<span>${n("Card settings")}<span class="rm"> · ${t}</span></span>`,i=n("This is how the card looks with these settings")),s.back&&!l&&(t=d`<span class="bk"><button class="back" title=${n("Back")} @click=${c=>{c.stopPropagation(),a.openPopup(s.back)}}><ha-icon icon="mdi:arrow-left"></ha-icon></button>${t}</span>`),d`<div class="pw" @click=${()=>{s.menu&&a.openPopup({...s,menu:!1})}}><div class=${l?"popup wide cardf":"popup "+r}><h2>${t} ${Rt(a,s)}</h2><div class="big">${e}</div><div class="sub">${i}</div>${o}</div>${s.menu&&Rs(a,s)?md(a,s):m}</div>`},gd=(t,e)=>{let i=t.hass.entities?.[e]?.device_id;return!!i&&Object.values(t.hass.entities).some(o=>o.device_id===i&&o.entity_id!==e&&(t.hass.states[o.entity_id]?.attributes.device_class==="power"||t.hass.states[o.entity_id]?.attributes.unit_of_measurement==="W"||o.translation_key==="operation_state"||/_operation_state$/.test(o.entity_id)))},fd={home:{update:n("HaCasa updates"),energy:n("Energy"),waste:n("Waste"),agenda:n("Calendar"),notifications:n("Notices"),attention:n("Attention"),doors:n("Open doors"),weather:n("Weather"),modes:n("Modes"),appliances:n("Appliances")},room:{lights:n("Lights"),doors:n("Open doors/windows"),media:n("Media"),battery:n("Low battery"),appliances:n("Appliances")}};function bd(t){let e=t.config.home||{};return{title:t.userConfig?.title,rooms:t.rooms.map(i=>i.id),roomImage:t.userConfig?.roomImage,homeImage:t.userConfig?.homeImage,home:{weather:t.home?.weather?.entity_id,climate:t.home?.climate?.entity_id,alarm:t.home?.alarm?.entity_id,energy:{power:e.energy?.power,today:e.energy?.today}}}}function qs(t,e){let i=xn(e),o=(t.config.cards||{})[i]||{},r=e.draft||{...o},a=z=>t.openPopup({...e,draft:{...r,...z}}),s=i.split(".")[0],l=(t.config.cardDefaults||{})[dn(t,i)]||{},c=t.hass.states[i],p=i.startsWith("group:")?(t.config.groups||[]).find(z=>z.id===i.slice(6)):null,u=i.startsWith("graph:")?(t.config.graphs||[]).find(z=>z.id===i.slice(6)):null,h=e.gd||(p?{...p}:u?{...u}:null),f=z=>t.openPopup({...e,gd:{...h,...z}}),y=async()=>{h&&await t.saveUser({[p?"groups":"graphs"]:(t.userConfig?.[p?"groups":"graphs"]||t.config[p?"groups":"graphs"]||[]).map(z=>z.id===h.id?h:z)})},w=p?li(h):null,D=p?ci(t,h):[],F=e.type==="appliance",x=["light","switch","input_boolean","fan","lock"].includes(s)||F&&!!e.a.switch||!!p,g=["light","switch","fan","binary_sensor","lock","cover","climate","media_player"].includes(s)||F||!!p,v=["light","switch","fan","binary_sensor","lock"].includes(s)||F,$=zs(i),A=i.startsWith("tpl:"),k=i.startsWith("tpl:once:"),M=k?o.once:A?xo(t,i):null,L=k?["state","label","visible"]:M?.ask||[],j=t.room?.id||"home",O=null;t._preview={id:i,draft:r,gd:h};try{O=(t.pageCards(j).find(z=>z.key===i)||t.rooms.flatMap(z=>t.roomCards(z,!0)).find(z=>z.key===i))?.tpl||null}catch{O=null}finally{t._preview=null}let _=Object.keys(r).filter(z=>r[z]!==void 0&&z!=="noAppliance").length,B=(z,K)=>d`<div class="sh">${z}${K?d`<span class="cnt">${K}</span>`:m}</div>`,C=(z,K,te)=>d`<div class="f"><span>${z}${te?d`<small>${te}</small>`:m}</span>${K}</div>`,X=(z,K,te)=>d`<div class="seg">${K.map(ve=>d`<button class=${(r[z]??te)===ve.v?"on":""} @click=${()=>a({[z]:ve.v===te?void 0:ve.v})}>${ve.icon?d`<ha-icon icon=${ve.icon}></ha-icon>`:m}${ve.l}${ve.v===te?d`<sup>${n("std")}</sup>`:m}</button>`)}</div>`,b=(z,K,te)=>C(K,d`<input type="checkbox" .checked=${!r[z]} @change=${ve=>a({[z]:ve.target.checked?void 0:!0})}>`,te),E=(z,K)=>d`<input type="text" .value=${r[z]||""} placeholder=${K} @change=${te=>a({[z]:te.target.value||void 0})}>`,P={toggle:n("toggle"),popup:n("open details"),more:n("Home Assistant dialog"),none:n("nothing")},G=p?"popup":l.tap||(x?"toggle":"popup"),me=l.hold||"popup",de=s==="light"?Je(c):w==="light"?Do(D):null,$n=s==="light"?[{v:"none",l:n("nothing")},...de.dim?[{v:"steps",l:n("brightness steps")}]:[],...de.rgb||de.ct?[{v:"colors",l:n("colours")}]:[],{v:"today",l:n("on today (hours)")}]:w==="light"&&(de.dim||de.rgb||de.ct)?[{v:"none",l:n("nothing")},...de.dim?[{v:"steps",l:n("brightness steps")}]:[],...de.rgb||de.ct?[{v:"colors",l:n("colours")}]:[]]:s==="binary_sensor"?[{v:"",l:n("nothing")},{v:"today",l:n("today (hours)")},{v:"graph",l:n("graph (on/off line)")}]:s==="climate"?[{v:"",l:n("automatic (humidity or preset)")},{v:"heating",l:n("heating time today")},{v:"outside",l:n("outside temperature")},{v:"none",l:n("nothing")}]:F&&e.a.power&&!e.a.op?[{v:"",l:n("power line")},{v:"timer",l:n("timer (15 / 30 / 60 min)")},{v:"cost",l:n("cost")},{v:"bars",l:n("use per hour")},{v:"none",l:n("nothing")}]:null,ee=s==="light"?l.bottom||(de.dim?"steps":"none"):w==="light"?"none":l.bottom||"",Ce=r.bottom??ee,le=r.actions||[],lt=z=>a({actions:z.length?z:void 0}),Be=(z,K)=>lt(le.map((te,ve)=>ve===z?{...te,...K}:te)),Ne=Object.entries(t.hass.services||{}).flatMap(([z,K])=>Object.keys(K).map(te=>`${z}.${te}`)).sort(),Dt=z=>{if(!z)return!0;try{return JSON.parse(z),!0}catch{return!1}},Ko=["tplState","tplSub","tplFoot","tplVisible","visEntity"].filter(z=>r[z]).length,Xs=e.visMode||(r.tplVisible?"tpl":"simple"),Gs=jr(t,e.e||{id:i,reg:t.hass.entities?.[i]});return d`<div class="fwrap">
    <div class="pv">
      <div class="ey">${n("Preview")}<span>${n("live")}</span></div>
      <div class="pvc">${O||d`<div class="sub">${n("No preview for this card")}</div>`}</div>
      ${g?d`<div class="tip">${n("Tap")}: <b>${P[r.tap||G]}</b> · ${n("Hold")}: <b>${P[r.hold||me]}</b></div>`:m}
      <div class="prow"><span>${n("Differs from Card defaults")}</span><b>${_}</b></div>
    </div>
    <div class="form">
      <div class="grp">${B(n("Appearance"))}
        ${$&&!h&&!["ev","garden","todo"].includes(i)?C(n("Panel card"),d`<span class="note">${n("Name and contents follow the panel settings; below you can hide the card on a condition.")}</span>`):m}
        ${$?$r(t,i,r,a,C):m}
        ${p?d`${C(n("Name"),d`<div class="two"><input type="text" .value=${h.name||""} @change=${z=>f({name:z.target.value||void 0})}>${$e(t,h.icon,z=>f({icon:z}),"mdi:shape-outline")}</div>`)}
          ${C(n("Kind"),d`<div class="seg">${[["light",n("Lights")],["plug",n("Plugs & switches")]].map(([z,K])=>d`<button class=${w===z?"on":""} @click=${()=>f({kind:z,members:(h.members||[]).filter(te=>te.startsWith("light.")===(z==="light"))})}>${K}</button>`)}</div>`,w==="light"?n("brightness steps or colours at the bottom, like on a light card"):n("switches, plugs and fans"))}
          ${C(n("Style"),d`<div class="seg">${[["tiles",n("tiles (tap toggles)")],["list",n("list")],["count",n("counter")]].map(([z,K])=>d`<button class=${(h.style||"tiles")===z?"on":""} @click=${()=>f({style:z})}>${K}</button>`)}</div>`)}
          ${C(n("Members"),d`<div class="chips">${Ro(t,w).map(z=>d`<button class=${(h.members||[]).includes(z.id)?"on":""} @click=${()=>f({members:(h.members||[]).includes(z.id)?h.members.filter(K=>K!==z.id):[...h.members||[],z.id]})}>${z.name}</button>`)}</div>`,n("{n} chosen",{n:(h.members||[]).length}))}`:m}
        ${u?d`${C(n("Sensor"),d`<input type="text" list="hcn-numeric" .value=${h.entity||""} placeholder="sensor.x" @change=${z=>f({entity:z.target.value||void 0})}><datalist id="hcn-numeric">${qo(t).map(z=>d`<option value=${z}></option>`)}</datalist>`)}
          ${C(n("Name"),d`<input type="text" .value=${h.name||""} placeholder=${t.hass.states[h.entity]?.attributes.friendly_name||""} @change=${z=>f({name:z.target.value||void 0})}>`,n("empty = the sensor's name"))}
          ${C(n("Period"),d`<div class="seg">${Un.map(z=>d`<button class=${(+h.hours||24)===z?"on":""} @click=${()=>f({hours:z})}>${Ho(z)}</button>`)}</div>`)}`:m}
        ${!$||["ev","garden","todo"].includes(i)?C(n("Name"),d`<div class="two">${E("name",A?M?.name||"":c?.attributes.friendly_name||(i.startsWith("device:")?Ee(t.hass,i.slice(7)):""))}${$e(t,r.icon,z=>a({icon:z}),A?M?.icon||"mdi:code-braces":c?.attributes.icon||"mdi:lightbulb-outline")}</div>`,A?n("empty = as in the template"):n("empty = name and icon from Home Assistant")):m}
        ${A?d`${C(n("Entity"),d`<input type="text" list="hcn-entities" .value=${r.fields?.entity||""} placeholder="sensor.x" @change=${z=>a({fields:{...r.fields||{},entity:z.target.value||void 0}})}>`,n("for $entity in the templates, details (hold) and toggling"))}
          ${xi.filter(([z])=>L.includes(z)).map(([z,K])=>C(n(K),d`<input type="text" .value=${r.fields?.[z]||""} placeholder=${M?.[z]||""} @change=${te=>a({fields:{...r.fields||{},[z]:te.target.value||void 0}})}>`,k?n("Jinja, rendered live"):n("asked by the template")))}`:m}
        ${s==="binary_sensor"?C(n("Kind"),X("kind",[{v:"door",l:n("Door"),icon:"mdi:door"},{v:"window",l:n("Window"),icon:"mdi:window-closed-variant"},{v:"motion",l:n("Motion"),icon:"mdi:motion-sensor"},{v:"binary",l:n("General"),icon:"mdi:checkbox-blank-circle-outline"}],e.kind||"binary"),n("sets the icon and texts; shows after saving")):m}
        ${$||A?m:C(n("Show"),d`<div class="chips">${[["hideName",n("Name")],["hideSub",n("Subtitle")],["hideState",n("State in the corner")]].map(([z,K])=>d`<button class=${r[z]?"":"on"} @click=${()=>a({[z]:r[z]?void 0:!0})}>${K}</button>`)}${Gs?d`<button class=${r.showBattery?"on":""} @click=${()=>a({showBattery:r.showBattery?void 0:!0})}>${n("Battery")}</button>`:m}</div>`)}
        ${$n?C(n("Bottom"),X("bottom",$n,ee),s==="climate"?n("next to the target temperature; phones show only this"):n("what the card shows at the bottom")):m}
        ${(s==="light"||s==="binary_sensor")&&Ce==="today"?C(n("Appearance"),X("todayStyle",[{v:"",l:n("bars per hour")},{v:"text",l:n("text")}],"")):m}
        ${(s==="light"||w==="light")&&Ce==="colors"&&de.rgb?C(n("Colours"),d`<input type="text" .value=${(r.colors||[]).join(", ")} placeholder="#ffb46e, #f27a5c, #7fb6ff, #9fcf8a" @change=${z=>{let K=z.target.value.split(",").map(te=>te.trim()).filter(te=>/^#[0-9a-f]{6}$/i.test(te));a({colors:K.length?K:void 0})}}>`,n("hex colours, separated by commas")):m}
        ${s==="light"?b("noColor",n("Show colour"),n("card follows the light's colour")):m}
        ${s==="media_player"?b("noArt",n("Show album art"),n("as background while playing")):m}
        ${s==="media_player"?C(n("Linked player"),ne(t.hass,"media_player",r.link,z=>a({link:z||void 0}),{empty:n("automatic"),filter:z=>z.entity_id!==i}),n("title and artwork from this player, e.g. the Chromecast of the same TV")):m}
        ${s==="media_player"?b("noIdleArt",n("Background when idle"),n("the animation from HaCasa settings")):m}
        ${s==="climate"?b("noMode",n("Mode buttons"),n("off / heat / auto on the card")):m}
        ${s==="camera"?C(n("Live view"),d`<input type="checkbox" .checked=${!!r.live} @change=${z=>a({live:z.target.checked||void 0})}>`,n("stream on the card instead of a snapshot every 10 s")):m}
        ${s==="switch"?C(n("Power sensor"),ne(t.hass,"sensor",r.power,z=>a({power:z||void 0}),{empty:n("automatic (same device)"),filter:z=>z.attributes.unit_of_measurement==="W"}),n("turns it into a plug card (watts, use, timer)")):m}
        ${s==="switch"&&(gd(t,i)||r.power)?C(n("Appliance features"),d`<input type="checkbox" .checked=${!o.noAppliance} @change=${z=>t.setApplianceMode(i,z.target.checked)}>`,n("busy / done based on power")):m}
        ${F?C(n("Appliance features"),d`<input type="checkbox" .checked=${!e.a.plain} @change=${z=>t.setApplianceMode(e.a.key,z.target.checked)}>`,e.a.op?n("busy / done as reported by the appliance"):n("busy / done based on power")):m}
        ${F&&e.a.power?C(n("Threshold (W)"),d`<input type="number" .value=${String(r.threshold??5)} @change=${z=>a({threshold:z.target.value===""||+z.target.value==5?void 0:+z.target.value})}>`,n("above = busy")):m}
      </div>
      ${g?d`<div class="grp">${B(n("Behaviour"))}
        ${C(n("Tap"),X("tap",[...x?[{v:"toggle",l:n("toggle")}]:[],{v:"popup",l:n("open details")},{v:"more",l:n("Home Assistant dialog")},{v:"none",l:n("nothing")}],G))}
        ${C(n("Hold"),X("hold",[{v:"popup",l:n("open details")},{v:"more",l:n("Home Assistant dialog")},{v:"none",l:n("nothing")}],me))}
      </div>
      <div class="grp">${B(n("Action buttons"),n("{n} of 3",{n:le.length}))}
        ${le.map((z,K)=>e.act===K?d`<div class="act open"><div class="ed">
            <label>${n("Label")}<input type="text" .value=${z.label||""} placeholder=${n("label")} @change=${te=>Be(K,{label:te.target.value||void 0})}></label>
            <label>${n("Icon")}${$e(t,z.icon,te=>Be(K,{icon:te}),"mdi:gesture-tap-button")}</label>
            <label class="full">${n("Action")}<input type="text" list="hcn-services" .value=${z.service||""} placeholder="light.turn_on" @change=${te=>Be(K,{service:te.target.value||void 0})}></label>
            <label class="full">${n("Data (JSON)")}<i class=${Dt(z.data)?"":"bad"}>${z.data?Dt(z.data)?n("valid"):n("invalid"):n("entity_id = this card when left empty")}</i><input type="text" .value=${z.data||""} placeholder='{"brightness_pct": 50}' @change=${te=>Be(K,{data:te.target.value||void 0})}></label>
            <div class="modes n2 full"><button class="on" @click=${()=>t.openPopup({...e,act:null})}>${n("Done")}</button><button @click=${()=>t.openPopup({...e,act:null,draft:{...r,actions:le.filter((te,ve)=>ve!==K).length?le.filter((te,ve)=>ve!==K):void 0}})}>${n("Delete")}</button></div>
          </div></div>`:d`<div class="act"><span class="bx">${z.icon?se(z.icon):m}</span><div>${z.label||n("label")}<small>${z.service||"\u2026"}${z.data?` \xB7 ${z.data}`:""}</small></div><span class="ab"><button title=${n("Edit")} @click=${()=>t.openPopup({...e,act:K})}><ha-icon icon="mdi:pencil-outline"></ha-icon></button><button title=${n("Delete")} @click=${()=>lt(le.filter((te,ve)=>ve!==K))}><ha-icon icon="mdi:trash-can-outline"></ha-icon></button></span></div>`)}
        ${le.length<3?d`<button class="addbtn" @click=${()=>t.openPopup({...e,draft:{...r,actions:[...le,{}]},act:le.length})}>+ ${n("Add action")}</button>`:m}
        <datalist id="hcn-services">${Ne.map(z=>d`<option value=${z}></option>`)}</datalist>
      </div>`:m}
      <div class="grp">${B(n("Advanced"))}
        <div class=${e.adv?"coll open":"coll"} @click=${()=>t.openPopup({...e,adv:!e.adv})}><ha-icon icon="mdi:code-braces"></ha-icon><div>${n("Templates (Jinja)")}<small>${v?n("state \xB7 subtitle \xB7 bottom \xB7 visible"):n("visible")} — ${Ko?n("{n} set",{n:Ko}):n("nothing set")}</small></div><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></div>
        ${e.adv?d`
          ${v?C(n("State (template)"),E("tplState","{{ states('sensor.x') }} W"),n("text in the corner")):m}
          ${v?C(n("Subtitle (template)"),E("tplSub","{{ relative_time(states.light.x.last_changed) }}")):m}
          ${v?C(n("Bottom (template)"),E("tplFoot",""),n("replaces the choice above")):m}
          <div class="sh" style="margin-top:14px">${n("Visible")}</div>
          ${fi(r,a,Xs,(z,K)=>t.openPopup({...e,visMode:z,draft:{...r,...K}}),C,n("a hidden card is back in edit mode"))}`:m}
        <datalist id="hcn-entities">${Object.keys(t.hass.states).map(z=>d`<option value=${z}></option>`)}</datalist>
      </div>
    </div>
  </div>
  <div class="foot"><div class="modes n2">
    <button class="on" @click=${async()=>{let z=le.filter(K=>K&&K.label&&K.service);await y(),t.saveCardSettings(i,{...r,actions:z.length?z:void 0})}}>${n("Save")}</button>
    <button @click=${()=>t.saveCardSettings(i,null)}>${n("Reset")}</button>
  </div></div>`}function Hs(t,e){Uo={p:t,pop:e};let i=t.hass,o=t.home,r=t.room?.name||n("Home");switch(e.type){case"light":{let a=i.states[e.e.id]||e.e.state,s=I(a),l=q(a),c=s?Math.round((a.attributes.brightness||255)/2.55):0,p=a.attributes.color_temp_kelvin,u=a.attributes.min_color_temp_kelvin||2e3,h=a.attributes.max_color_temp_kelvin||6500,f=a.attributes.supported_color_modes||[],y=f.some($=>$!=="onoff"),w=f.includes("color_temp"),D=f.some($=>["hs","rgb","xy","rgbw","rgbww"].includes($)),F=$=>t.call("light","turn_on",{entity_id:e.e.id,...$}),x=a.attributes.hs_color||[0,0],g=["hs","rgb","xy","rgbw","rgbww"].includes(a.attributes.color_mode),v=[[n("Red"),0],[n("Orange"),30],[n("Yellow"),55],[n("Green"),120],[n("Blue"),225],[n("Purple"),280],[n("Pink"),330]];return ae(r,J(t,e.e),l?n("Unavailable"):s?y?`${n("On")} \xB7 ${c}%`:n("On"):n("Off"),d`
        ${he([{label:s?n("Turn off"):n("Turn on"),on:s,go:()=>t.call("light","toggle",{entity_id:e.e.id})}],"n2")}
        ${y?qt(n("Brightness"),c,$=>F({brightness_pct:$})):m}
        ${D?d`<div class="prow"><span>${n("Colour")}</span><b>${g?`${Math.round(x[0])}\xB0`:"\u2013"}</b><input type="range" class="hue" min="0" max="360" .value=${String(Math.round(x[0]))} @change=${$=>F({hs_color:[+$.target.value,Math.max(x[1]||0,60)]})}></div>
          <div class="swatches">${v.map(([$,A])=>d`<button title=${$} class=${g&&Math.abs(x[0]-A)<12?"on":""} style="background:hsl(${A} 90% 55%)" @click=${()=>F({hs_color:[A,100]})}></button>`)}<button title=${n("White")} class=${g?"":"on"} style="background:#fff" @click=${()=>F(w?{color_temp_kelvin:4e3}:{hs_color:[0,0]})}></button></div>
          ${qt(n("Saturation"),Math.round(x[1]||0),$=>F({hs_color:[x[0],$]}))}`:m}
        ${w?d`<div class="prow"><span>${n("Colour temperature")}</span><b>${p?p+" K":"\u2013"}</b><input type="range" class="ct" min=${u} max=${h} .value=${String(p||u)} @change=${$=>F({color_temp_kelvin:+$.target.value})}></div>`:m}
        ${w?he([{label:n("Warm"),on:!g&&p&&p<3200,go:()=>F({color_temp_kelvin:Math.max(u,2700)})},{label:n("Neutral"),on:!g&&p>=3200&&p<4800,go:()=>F({color_temp_kelvin:4e3})},{label:n("Cool"),on:!g&&p>=4800,go:()=>F({color_temp_kelvin:Math.min(h,5500)})}],"n3"):m}
        <ul>${Y("mdi:history",s?n("On since"):n("Off since"),W(a.last_changed))}${a.attributes.brightness?Y("mdi:brightness-6",n("Brightness"),`${c}%`):m}</ul>`)}case"strip":{let a=e.st;return ae(r,(t.config.cards||{})[a.id]?.name||i.devices?.[a.device]?.name_by_user||i.devices?.[a.device]?.name||n("Power strip"),n("{n} of {m} on",{n:a.switches.filter(s=>I(i.states[s.id])).length,m:a.switches.length}),d`
        ${he([{label:n("All on"),go:()=>t.call("switch","turn_on",{entity_id:a.switches.map(s=>s.id)})},{label:n("All off"),go:()=>t.call("switch","turn_off",{entity_id:a.switches.map(s=>s.id)})}],"n2")}
        <ul>${a.switches.map(s=>{let l=i.states[s.id];return Y((t.config.cards||{})[s.id]?.icon||"mdi:power-socket-eu",J(t,s),I(l)?n("On"):q(l)?n("Unavailable"):n("Off"),{on:I(l),sub:l?.attributes?.current_power_w?`${l.attributes.current_power_w} W`:W(l?.last_changed),onclick:()=>t.call("switch","toggle",{entity_id:s.id})})})}</ul>`)}case"switch":{let a=i.states[e.e.id],s=I(a),l=e.e.id.split(".")[0];return ae(r,J(t,e.e),s?n("On"):n("Off"),d`
        ${he([{label:s?n("Turn off"):n("Turn on"),on:s,go:()=>t.call(l==="input_boolean"?"input_boolean":l==="fan"?"fan":"switch","toggle",{entity_id:e.e.id})}],"n2")}
        <ul>${Y("mdi:history",s?n("On since"):n("Off since"),W(a.last_changed))}${a.attributes.current_power_w?Y("mdi:flash-outline",n("Consumption"),`${a.attributes.current_power_w} W`):m}</ul>`)}case"fan":{let a=i.states[e.e.id],s=I(a),l=S(a.attributes.percentage),c=a.attributes.preset_modes||[],p=(u,h={})=>t.call("fan",u,{entity_id:e.e.id,...h});return ae(r,J(t,e.e),s?`${n("On")}${l!=null?" \xB7 "+l+"%":""}`:n("Off"),d`
        ${he([{label:s?n("Turn off"):n("Turn on"),on:s,go:()=>p("toggle")}],"n2")}
        ${l!=null?qt(n("Speed"),l,u=>p("set_percentage",{percentage:u})):m}
        ${c.length?he(c.slice(0,4).map(u=>({label:u,on:a.attributes.preset_mode===u,go:()=>p("set_preset_mode",{preset_mode:u})})),c.length<4?"n"+c.length:""):m}
        <ul>${Y("mdi:history",s?n("On since"):n("Off since"),W(a.last_changed))}${a.attributes.oscillating!=null?Y("mdi:arrow-oscillating",n("Oscillate"),a.attributes.oscillating?n("On"):n("Off"),{on:a.attributes.oscillating,onclick:()=>p("oscillate",{oscillating:!a.attributes.oscillating})}):m}</ul>`)}case"lock":{let a=i.states[e.e.id],s=a.state==="locked",l=c=>t.call("lock",c,{entity_id:e.e.id});return ae(r,J(t,e.e),s?n("Locked"):a.state==="unlocked"?n("Unlocked"):a.state,d`
        ${he([{label:n("Lock"),on:s,go:()=>l("lock")},{label:n("Unlock"),on:a.state==="unlocked",go:()=>l("unlock")}],"n2")}
        <ul>${Y("mdi:history",n("Last changed"),W(a.last_changed))}${a.attributes.changed_by?Y("mdi:account-outline",n("By"),a.attributes.changed_by):m}</ul>`)}case"vacuum":{let a=i.states[e.e.id],s=S(a.attributes.battery_level),l=a.state==="cleaning",c=p=>t.call("vacuum",p,{entity_id:e.e.id});return ae(r,J(t,e.e),{cleaning:n("Cleaning"),docked:n("Docked"),idle:n("Done"),paused:n("Paused"),returning:n("Returning"),error:n("Error")}[a.state]||a.state,d`
        ${he([{label:l?n("Pause"):n("Start"),on:l,go:()=>c(l?"pause":"start")},{label:n("Stop"),go:()=>c("stop")},{label:n("Dock"),go:()=>c("return_to_base")},{label:n("Locate"),go:()=>c("locate")}])}
        <ul>${s!=null?Y(s<20?"mdi:battery-20":"mdi:battery",n("Battery"),`${s}%`):m}${a.attributes.fan_speed?Y("mdi:fan",n("Suction"),a.attributes.fan_speed):m}${Y("mdi:history",n("Last changed"),W(a.last_changed))}</ul>`)}case"humidifier":{let a=i.states[e.e.id],s=I(a),l=S(a.attributes.humidity),c=S(a.attributes.current_humidity),p=a.attributes.available_modes||[],u=(h,f={})=>t.call("humidifier",h,{entity_id:e.e.id,...f});return ae(r,J(t,e.e),s?n("Target {n}%",{n:l??"?"}):n("Off"),n("Now {v}",{v:(c??"?")+"%"}),d`
        ${he([{label:s?n("Turn off"):n("Turn on"),on:s,go:()=>u("toggle")}],"n2")}
        ${l!=null?qt(n("Target humidity"),l,h=>u("set_humidity",{humidity:h}),{min:a.attributes.min_humidity||0,max:a.attributes.max_humidity||100}):m}
        ${p.length?he(p.slice(0,4).map(h=>({label:h,on:a.attributes.mode===h,go:()=>u("set_mode",{mode:h})})),p.length<4?"n"+p.length:""):m}`)}case"media":return $s(t,e,wn());case"cover":{let a=i.states[e.e.id],s=S(a.attributes.current_position),l=(c,p={})=>t.call("cover",c,{entity_id:e.e.id,...p});return ae(r,J(t,e.e),{open:n("Open"),closed:n("Closed"),opening:n("Opening"),closing:n("Closing")}[a.state]||a.state,d`
        ${he([{label:n("Open"),go:()=>l("open_cover")},{label:n("Stop"),go:()=>l("stop_cover")},{label:n("Closed"),go:()=>l("close_cover")},{label:n("Half"),go:()=>l("set_cover_position",{position:50})}])}
        ${s!=null?qt(n("Position"),s,c=>l("set_cover_position",{position:c})):m}
        <ul>${Y("mdi:history",n("Last motion"),W(a.last_changed))}</ul>`)}case"climate":{let a=i.states[e.s.entity_id],s=S(a.attributes.temperature),l=S(a.attributes.current_temperature),c=a.attributes.target_temp_step||.5,p=(w,D={})=>t.call("climate",w,{entity_id:a.entity_id,...D}),u=a.attributes.hvac_modes||[],h=a.attributes.preset_modes||[],f={heat:n("Heat"),cool:n("Cool"),auto:n("Auto"),heat_cool:n("Auto"),off:n("Off"),dry:n("Dry"),fan_only:n("Fan")},y=t.rooms.filter(w=>w.temp!=null);return ae(n("Heating"),s!=null?`${s.toFixed(1)}\xB0`:a.state,`${n("Now {v}",{v:l!=null?l.toFixed(1)+"\xB0":"?"})}${a.attributes.hvac_action?" \xB7 "+({heating:n("heating"),idle:n("idle"),cooling:n("cooling"),off:n("off")}[a.attributes.hvac_action]||a.attributes.hvac_action):""}`,d`
        <div class="therm"><div style="font-size:15px;font-weight:600">${n("Target temperature")}</div>
          <button @click=${()=>p("set_temperature",{temperature:+(s+c).toFixed(1)})}><img src=${ie("increase")} alt=""></button>
          <button class="down" @click=${()=>p("set_temperature",{temperature:+(s-c).toFixed(1)})}><img src=${ie("increase")} alt=""></button></div>
        ${u.length>1?he(u.map(w=>({label:f[w]||w,on:a.state===w,go:()=>p("set_hvac_mode",{hvac_mode:w})})),u.length===2?"n2":u.length===3?"n3":""):m}
        ${h.length?he(h.slice(0,4).map(w=>({label:w,on:a.attributes.preset_mode===w,go:()=>p("set_preset_mode",{preset_mode:w})})),h.length===2?"n2":h.length===3?"n3":""):m}
        <ul>${y.map(w=>Y("mdi:thermometer",w.name,`${w.temp.toFixed(1)}\xB0`,{svg:"heating",onclick:()=>t.go(w)}))}</ul>`)}case"sensor":{let a=i.states[e.e.id],s=I(a),l=t.room?.ents.battery.find(c=>c.reg.device_id&&c.reg.device_id===e.e.reg.device_id);return e.history===void 0&&t.loadHistory(e),ae(r,J(t,e.e),e.kind==="motion"?s?n("Motion"):n("No motion"):s?n("Open"):n("Closed"),d`
        <ul>${Y("mdi:history",n("Last changed"),W(a.last_changed))}${l?Y("mdi:battery",n("Battery"),`${l.state.state}%`):m}</ul>
        <div class="prow" style="margin-top:18px"><span>${n("Last 24 hours")}</span><b>${e.history?.filter?.(c=>c.s==="on").length??"\u2026"}×</b></div>
        ${e.history===void 0||e.history===null&&!e.loaded?d`<div class="skel" aria-label=${n("Loading\u2026")}><i class="tl"></i></div>`:ji(e.history,e.kind)}`)}case"agenda":return Ds(t,e,wn());case"appliance":{let a=e.a,s=(t.config.cards||{})[a.id]||{},l=s.threshold??5,c=At(i,a,l),p=a.switch?i.states[a.switch.id]:null,u=s.name||i.devices?.[a.device]?.name_by_user||i.devices?.[a.device]?.name||n("Appliance");if(a.op){let f=g=>{let v=Math.max(0,Math.round((g-Date.now())/6e4));return v>=60?n("{h} h {m} min to go",{h:Math.floor(v/60),m:v%60}):n("{m} min to go",{m:v})},y=g=>{let v=g&&i.states[g.id];if(!v||q(v))return null;let $=i.formatEntityState?.(v)??v.state;return $===v.state&&/_program_/.test($)?$.split("_program_").pop().replace(/_/g," ").replace(/^\w/,A=>A.toUpperCase()):$},w=y(a.program),D=a.door?i.states[a.door.id]?.state:null,F=a.stop&&["running","waiting"].includes(c.st)&&i.states[a.stop.id]&&i.states[a.stop.id].state!=="unavailable",x=[...p?[{label:p.state==="on"?n("Turn off"):n("Turn on"),on:p.state==="on",go:()=>t.call("switch","toggle",{entity_id:a.switch.id})}]:[],...F?[{label:n("Stop programme"),go:()=>t.call("button","press",{entity_id:a.stop.id})}]:[]];return ae(r,u,c.label,d`
          ${x.length?he(x,"n2"):m}
          ${c.progress!=null&&["running","waiting"].includes(c.st)?d`<div class="pbar" style="margin-top:14px;height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:${Math.max(0,Math.min(100,c.progress))}%;background:#fff"></i></div>`:m}
          <ul>${w?Y("mdi:playlist-play",n("Programme"),w,{onclick:()=>t.moreInfo(a.program.id)}):m}${c.progress!=null&&c.st!=="off"?Y("mdi:progress-clock",n("Progress"),`${Math.round(c.progress)}%`,{onclick:()=>t.moreInfo(a.progress.id)}):m}${c.end?Y("mdi:clock-end",n("Done at"),c.end.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})),{sub:f(c.end),onclick:()=>t.moreInfo(a.finish.id)}):m}${c.doneAt?Y("mdi:check",n("Done since"),W(c.doneAt.toISOString())):m}${D?Y("mdi:door",n("Door"),D==="open"?n("Open"):D==="locked"?n("Locked"):n("Closed"),{on:D==="open",onclick:()=>t.moreInfo(a.door.id)}):m}${(a.extra||[]).map(g=>{let v=i.states[g.id];return Y("mdi:toggle-switch-outline",(v?.attributes.friendly_name||g.id).replace(u,"").trim()||g.id,I(v)?n("On"):n("Off"),{on:I(v),onclick:()=>t.call("switch","toggle",{entity_id:g.id})})})}${(a.flags||[]).map(g=>{let v=i.states[g.id];return Y("mdi:information-variant",(v?.attributes.friendly_name||g.id).replace(u,"").trim()||g.id,q(v)?"\u2013":I(v)?n("On"):n("Off"),{on:I(v),onclick:()=>t.moreInfo(g.id)})})}${Y("mdi:information-outline",n("Status"),y(a.op)||"\u2013",{sub:W(i.states[a.op.id]?.last_changed),onclick:()=>t.moreInfo(a.op.id)})}</ul>`)}let h=i.states[a.power.id];return ae(r,s.name||i.devices?.[a.device]?.name_by_user||i.devices?.[a.device]?.name||n("Appliance"),c.label,d`
        ${p?he([{label:p.state==="on"?n("Plug off"):n("Plug on"),on:p.state==="on",go:()=>t.call("switch","toggle",{entity_id:a.switch.id})}],"n2"):m}
        <ul>${Y("mdi:flash-outline",n("Power now"),c.power!=null?`${Math.round(c.power)} W`:"\u2013",{onclick:()=>t.moreInfo(a.power.id)})}${Y("mdi:tune",n("Threshold"),`${l} W`,{sub:n("change via \u22EF")})}${c.doneAt?Y("mdi:check",n("Done since"),W(c.doneAt.toISOString())):m}${h?Y("mdi:history",n("Last reading"),W(h.last_updated)):m}</ul>
        <div class="sub" style="margin-top:12px">${n('Busy while the power is above the threshold; then "Done" until the appliance starts again.')}</div>`)}case"alarm":{let a=o.alarm;if(!a)return m;let s={disarmed:n("Disarmed"),armed_home:n("Home"),armed_away:n("Away"),armed_night:n("Night"),armed_vacation:n("Vacation"),arming:n("Arming\u2026"),pending:n("Pending\u2026"),triggered:n("ALARM")},l=u=>!!a.attributes.code_format&&(u==="alarm_disarm"||a.attributes.code_arm_required!==!1),c=u=>l(u)?t.openPopup({...e,pending:u,code:""}):t.call("alarm_control_panel",u,{entity_id:a.entity_id}),p=[...o.doorsOpen,...o.windowsOpen];return ae(n("Alarm"),s[a.state]||a.state,a.attributes.changed_by?n("Last changed by {by}, {t}",{by:a.attributes.changed_by,t:W(a.last_changed)}):W(a.last_changed),e.pending?Vn(t,e):d`
        ${he([{label:n("Off"),on:a.state==="disarmed",go:()=>c("alarm_disarm")},{label:n("Home"),on:a.state==="armed_home",go:()=>c("alarm_arm_home")},{label:n("Away"),on:a.state==="armed_away",go:()=>c("alarm_arm_away")},{label:n("Night"),on:a.state==="armed_night",go:()=>c("alarm_arm_night")}])}
        ${p.length?d`<ul>${p.map(u=>Y("mdi:door-open",ge(i,u),n("Open"),{sub:u.room?.name,svg:"door"}))}</ul>`:m}`)}case"attention":{let a=bo(t,o.attention);return ae(n("Attention"),`${a.length} ${a.length===1?n("notice"):n("notices")}`,n("Devices, batteries and automations"),d`
        <div class="modes att">${Br.map(([s,l])=>{let c=bo({attFilter:s},o.attention).length;return d`<button class=${(t.attFilter||"all")===s?"on":""} @click=${()=>{t.attFilter=s}}>${n(l)}${c?d`<b class="cnt">${c}</b>`:m}</button>`})}</div>
        <ul>${a.map(s=>Y(s.icon,s.name,s.kind==="battery"?`${s.value}%`:s.kind==="unavailable"?n("Offline"):s.kind==="notification"?n("Close"):s.kind==="update"?n("Install"):n("Error"),{sub:s.kind==="notification"?`${s.text} \xB7 ${W(s.since)}`:s.kind==="update"?s.text:`${s.room?s.room.name+" \xB7 ":""}${s.since?W(s.since):s.text}`,onclick:s.kind==="notification"?()=>t.call("persistent_notification","dismiss",{notification_id:s.id}):s.kind==="update"?()=>{let l=hn(i).find(c=>c.id===s.id);l&&mn(t,l)}:s.room?()=>t.go(s.room):null}))}</ul>`)}case"doors":case"windows":{let a=e.type==="doors"?[...o.doors,...o.windows]:o.windows,s=a.filter(c=>I(c.state)),l=c=>o.doors.includes(c);return ae(e.type==="doors"?o.windows.length&&o.doors.length?n("Doors & windows"):o.doors.length?n("Doors"):n("Windows"):n("Windows"),s.length?n("{n} open",{n:s.length}):n("All closed"),n("{n} with a sensor",{n:a.length}),d`
        <ul>${a.map(c=>Y(l(c)?"mdi:door":"mdi:window-closed-variant",ge(i,c),I(c.state)?n("Open"):n("Closed"),{on:I(c.state),sub:`${c.room.name} \xB7 ${W(c.state?.last_changed)}`,svg:l(c)?"door":"window",onclick:()=>t.go(c.room)}))}</ul>`)}case"lights":return xs(t,wn());case"waste":return ae(n("Waste"),o.waste[0]?`${o.waste[0].label} ${it(o.waste[0])}`:n("No data"),n("Collection days"),d`
        <ul>${o.waste.map((a,s)=>Y("mdi:trash-can-outline",d`<i class="dot" style="background:${qr(a.label)}"></i>${a.label}`,it(a),{on:s===0,sub:a.days>7&&a.date?new Date(a.date).toLocaleDateString(R(),{weekday:"long"}):""}))}</ul>`);case"people":return ae(n("Who is home"),n("{n} of {m}",{n:o.home,m:o.persons.length}),o.persons.filter(a=>a.state==="home").map(a=>a.attributes.friendly_name).join(", ")||n("Nobody home"),d`
        <ul>${o.persons.map(a=>Y("mdi:account-outline",a.attributes.friendly_name,a.state==="home"?n("Home"):a.state==="not_home"?n("Away"):a.state,{on:a.state==="home",sub:Xi(t,a)||W(a.last_changed),img:a.attributes.entity_picture||null}))}</ul>`);case"weather":return ys(t,e,wn());case"defaults":{let a=hi.find(s=>s.type===e.ctype);return a?d`<div class="popup wide cardf"><h2><span>${n("Card default")}<span class="rm"> · ${n(a.label)}</span></span> ${Rt(t,e)}</h2><div class="big">${n(a.label)}</div><div class="sub">${n("This is how these cards look; keep it with Save at the top of the settings")}</div>${is(t,e)}</div>`:m}case"page":{let a=e.key,s=a==="home",l=s?null:t.rooms.find(x=>x.id===a);if(!s&&!l)return m;let c=t.pageCfg(a),p=e.draft||{...c,hidden:[...c.hidden||[]],order:[...c.order||[]],ticker:{...c.ticker||{}},lines:(c.lines||[]).map(x=>({...x})),pills:c.pills?c.pills.map(x=>({...x})):void 0},u=x=>t.openPopup({...e,draft:{...p,...x}}),h=t.orderCards(t.pageCards(a),p.order),f=new Set(p.hidden),y=(x,g)=>{let v=h.map(A=>A.key),$=x+g;$<0||$>=v.length||([v[x],v[$]]=[v[$],v[x]],u({order:v}))},w=(x,g)=>Lt(x,g,v=>t.openPopup({...e,draft:{...p,order:v},drag:g}),v=>t.openPopup({...e,draft:{...p,order:v},drag:void 0})),D=fd[s?"home":"room"],F=s?t.config.homeImage||"":(t.config.roomImage||"").replace("{slug}",l.slug);return d`<div class="popup wide"><h2>${n("Page settings")} ${Rt(t,e)}</h2><div class="big">${s?n("Home page"):l.name}</div><div class="sub">${n("Title, photo, cards and the notification line of this page")}</div>
        <div class="form">
          <label class="f"><span>${n("Title")}</span><input type="text" .value=${p.title||""} placeholder=${s?t.config.home?.greeting||n("automatic (Good morning \u2026)"):t.hass.areas?.[a]?.name||l.name} @change=${x=>u({title:x.target.value||void 0})}></label>
          <label class="f"><span>${n("Photo")}<small>${n("path or URL")}</small></span><input type="text" .value=${p.image||""} placeholder=${F} @change=${x=>u({image:x.target.value||void 0})}></label>
        </div>
        <div class="prow" style="margin-top:18px"><span>${n("Cards")}</span><b>${n("{a} of {b} visible",{a:h.length-f.size,b:h.length})}</b></div>
        <ul class="plist" data-drag>${h.map((x,g)=>d`<li data-k=${x.key} class=${[f.has(x.key)?"off":"",e.drag===x.key?"drag":""].join(" ")}><span class="grip" title=${n("Drag to move")} @pointerdown=${v=>w(v,x.key)}><ha-icon icon="mdi:drag"></ha-icon></span><div>${x.label}<small>${x.key.includes(".")||x.key.startsWith("device:")?x.key:""}</small></div>
          <span class="btns"><button title=${f.has(x.key)?n("Show"):n("Hide")} @click=${()=>u({hidden:f.has(x.key)?p.hidden.filter(v=>v!==x.key):[...p.hidden,x.key]})}><ha-icon icon=${f.has(x.key)?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon></button><button title=${n("Up")} ?disabled=${g===0} @click=${()=>y(g,-1)}>↑</button><button title=${n("Down")} ?disabled=${g===h.length-1} @click=${()=>y(g,1)}>↓</button></span></li>`)}
          ${h.length?m:d`<li><div>${n("No cards on this page")}</div></li>`}</ul>
        <div class="prow" style="margin-top:18px"><span>${n("Notification line")}</span><b>${n("tap to switch off/on")}</b></div>
        <div class="chips">${Object.entries(D).map(([x,g])=>d`<button class=${p.ticker[x]===!1?"":"on"} @click=${()=>u({ticker:{...p.ticker,[x]:p.ticker[x]===!1?void 0:!1}})}>${n(g)}</button>`)}</div>
        <div class="prow" style="margin-top:18px"><span>${n("Custom lines")}</span><b>Jinja</b></div>
        <div class="form lines">${(p.lines||[]).map((x,g)=>d`<div class="lrow">${$e(t,x.icon,v=>u({lines:p.lines.map(($,A)=>A===g?{...$,icon:v}:$)}),"mdi:text")}<input type="text" .value=${x.text||""} placeholder=${n("template, e.g. {{ states('sensor.x') }} \xB0C")} @change=${v=>u({lines:p.lines.map(($,A)=>A===g?{...$,text:v.target.value}:$)})}><button @click=${()=>u({lines:p.lines.filter((v,$)=>$!==g)})}>×</button></div>`)}
          <button class="addline" @click=${()=>u({lines:[...p.lines||[],{icon:"mdi:text",text:""}]})}>${n("+ custom line")}</button></div>
        ${Is(t,e,a,p,u)}
        <div class="modes n3" style="margin-top:18px">
          <button class="on" @click=${()=>t.savePage(a,{title:p.title,image:p.image,lines:(p.lines||[]).filter(x=>x.text).length?p.lines.filter(x=>x.text):void 0,hidden:p.hidden.length?p.hidden:void 0,order:p.order.length?p.order:void 0,ticker:Object.values(p.ticker).some(x=>x===!1)?Object.fromEntries(Object.entries(p.ticker).filter(([,x])=>x===!1)):void 0,add:p.add,keep:p.keep,pills:p.pills})}>${n("Save")}</button>
          <button @click=${()=>t.savePage(a,null)}>${n("Reset")}</button>
          <button data-close>${n("Cancel")}</button></div></div>`}case"wizard":{let a=e.draft||bd(t),s=e.step||0,l=w=>t.openPopup({...e,draft:{...a,...w}}),c=(w,D)=>l({home:{...a.home,[w]:D}}),p=(w,D)=>c("energy",{...a.home.energy||{},[w]:D}),u=w=>t.openPopup({...e,draft:a,step:w}),h=Object.values(i.areas||{}).sort((w,D)=>w.name.localeCompare(D.name,R())),f=[{title:n("Welcome"),body:d`<div class="sub">${n("Four steps and the panel is ready. Everything can be changed later under HaCasa settings.")}</div><div class="form">
            ${Q(n("Title"),Se(a.title,w=>l({title:w||void 0}),n("Home")+"."),n("top left in the navigation"))}</div>`},{title:n("Rooms"),body:d`<div class="sub">${n("Choose the areas that become rooms in the navigation. Change the order later under Rooms.")}</div>
            <div class="chips">${h.map(w=>{let D=a.rooms.includes(w.area_id);return d`<button class=${D?"on":""} @click=${()=>l({rooms:D?a.rooms.filter(F=>F!==w.area_id):[...a.rooms,w.area_id]})}>${w.name}</button>`})}</div>
            ${h.length?m:d`<div class="sub" style="margin-top:12px">${n("No areas found. Create areas in Home Assistant first and assign devices.")}</div>`}`},{title:n("Home page"),body:d`<div class="sub">${n("Which entities the fixed cards on the home page use. Empty = no card.")}</div><div class="form">
            ${Q(n("Weather"),ne(i,"weather",a.home.weather,w=>c("weather",w),{empty:n("none")}))}
            ${Q(n("Thermostat"),ne(i,"climate",a.home.climate,w=>c("climate",w),{empty:n("none")}))}
            ${Q(n("Alarm"),ne(i,"alarm_control_panel",a.home.alarm,w=>c("alarm",w),{empty:n("none")}))}
            ${Q(n("Power"),ne(i,"sensor",a.home.energy?.power,w=>p("power",w),{empty:n("none"),filter:w=>w.attributes.unit_of_measurement==="W"}),"W")}
            ${Q(n("Used today"),ne(i,"sensor",a.home.energy?.today,w=>p("today",w),{empty:n("none"),filter:w=>w.attributes.unit_of_measurement==="kWh"}),"kWh")}</div>`},{title:n("Photos"),body:d`<div class="sub">${n("One photo per room as background; {slug} becomes the room name (e.g. living_room.jpg). Without a photo every room gets a calm gradient. Per-room photos can be set later in the page settings.",{slug:"{slug}"})}</div><div class="form">
            ${Q(n("Room photo"),Se(a.roomImage,w=>l({roomImage:w||void 0}),"/local/images/rooms/{slug}.jpg"))}
            ${Q(n("Home page photo"),Se(a.homeImage,w=>l({homeImage:w||void 0}),"/local/images/rooms/home.jpg"))}</div>`}],y=s===f.length-1;return d`<div class="popup wide wiz"><h2>${n("Setup")} · ${s+1}/${f.length}</h2><div class="big">${f[s].title}</div>
        ${f[s].body}
        <div class="wfoot"><span class="dots">${f.map((w,D)=>d`<i class=${D===s?"on":""}></i>`)}</span>
          <div class="modes n3">${s>0?d`<button @click=${()=>u(s-1)}>${n("Back")}</button>`:d`<button @click=${()=>t.finishWizard(null)}>${n("Skip")}</button>`}
            <span></span>
            <button class="on" @click=${()=>y?t.finishWizard(a):u(s+1)}>${y?n("Done"):n("Next")}</button></div></div></div>`}case"confirm":return d`<div class="popup"><h2>${e.title||n("Confirm")} ${Rt(t,e)}</h2><div class="big">${e.big}</div><div class="sub confirm-text">${e.sub||""}</div>
        <div class="modes n2"><button class="on" @click=${async()=>{t.popup=null;try{await e.ok()}catch{}}}>${e.okLabel||n("Yes")}</button><button data-close>${n("Cancel")}</button></div></div>`;case"presets":{let a=t.rooms.find(h=>h.id===e.roomId);if(!a)return m;let s=Eo(t,a),l=e.draft||{},c=e.edit?s.find(h=>h.id===e.edit):null,p=h=>t.openPopup({...e,draft:{...l,...h}}),u=e.form?d`<div class="form">
          <label class="f"><span>${n("Name")}</span><input type="text" .value=${l.name??c?.name??""} placeholder=${n("e.g. Movie, Reading, Cosy")} @change=${h=>p({name:h.target.value})}></label>
          <label class="f"><span>${n("Icon")}</span>${$e(t,l.icon??c?.icon,h=>p({icon:h||""}),"mdi:movie-open-outline")}</label>
          <div class="sub" style="margin-top:12px">${c?n("Keeps the saved light states; only name and icon change."):n("Saves the current state of {n} lights: on/off, brightness and colour.",{n:a.ents.lights.length})}</div>
          <div class="modes n2" style="margin-top:14px">
            <button class="on" @click=${()=>t.savePreset(a,{id:c?.id||Date.now().toString(36),name:(l.name??c?.name)||n("Scene"),icon:(l.icon??c?.icon)||void 0,states:c?c.states:Mo(t,a)})}>${n("Save")}</button>
            <button @click=${()=>t.openPopup({type:"presets",roomId:a.id,manage:e.manage})}>${n("Cancel")}</button></div></div>`:d`${s.length?d`<ul>${s.map(h=>Y(h.icon||"mdi:lightbulb-group-outline",h.name,e.manage?n("Edit"):n("Activate"),{on:!e.manage&&So(t,h),sub:n("{n} of {m} lights on",{n:Object.values(h.states).filter(f=>f.on).length,m:Object.keys(h.states).length}),onclick:()=>e.manage?t.openPopup({...e,form:!0,edit:h.id}):zo(t,h)}))}</ul>`:d`<div class="sub" style="margin-top:14px">${n("No light scenes for this room yet. Set the lights the way you want and save that state.")}</div>`}
          <div class="modes ${s.length?"n3":"n2"}"><button class="on" @click=${()=>t.openPopup({...e,form:!0,edit:null,draft:null})}>${n("+ Current state")}</button>${s.length?d`<button class=${e.manage?"on":""} @click=${()=>t.openPopup({...e,manage:!e.manage})}>${e.manage?n("Done"):n("Edit")}</button>`:m}${s.length?d`<button data-close>${n("Close")}</button>`:d`<button data-close>${n("Close")}</button>`}</div>
          ${e.manage&&s.length?d`<ul>${s.map(h=>Y("mdi:content-save-outline",h.name,n("Overwrite"),{sub:n("with the current light state"),onclick:()=>t.savePreset(a,{...h,states:Mo(t,a)})}))}${s.map(h=>Y("mdi:delete-outline",h.name,n("Delete"),{onclick:()=>t.deletePreset(a,h.id)}))}</ul>`:m}`;return ae(a.name,n("Light scenes"),s.length?n("{n} saved \xB7 tap = activate",{n:s.length}):n("Saved light states for this room"),u)}case"energy":return ks(t,e,wn());case"camera":{let a=i.states[e.s.entity_id]||e.s,s=xt(a),l=t.rooms.find(h=>h.ents.cameras.some(f=>f.id===a.entity_id)),c=t.config.home?.doorbell,p=[...new Set([...l?.ents.motion.map(h=>h.id)||[],...(c?.camera===a.entity_id&&c.triggers||[]).filter(h=>H(h)==="binary_sensor")])];p.length&&e.events===void 0&&!e.menu&&!e.form&&t.loadCamEvents(e,p);let u=e.menu?d`<ul class="menu-list">
          ${Y("mdi:tune",n("Card settings"),"",{sub:n("name, live view, hide"),onclick:()=>t.openPopup({...e,menu:!1,form:!0})})}
          ${Y("mdi:open-in-new",n("Open in Home Assistant"),"",{sub:a.entity_id,onclick:()=>{t.popup=null,t.moreInfo(a.entity_id)}})}</ul>`:e.form?qs(t,e):d`${s?d`<img class="stream" src=${s} alt="">`:d`<div class="sub">${n("No image available")}</div>`}
          <div class="sub" style="margin-top:10px">${a.state==="recording"?n("Recording"):a.state==="streaming"?n("Live"):n("Idle")} · ${W(a.last_changed)}${e.by?" \xB7 "+n("opened by {by}",{by:e.by}):""}</div>
          ${p.length?d`<div class="prow" style="margin-top:18px"><span>${n("Motion last 24 hours")}</span><b>${e.events?e.events.length+"\xD7":"\u2026"}</b></div>${e.events?ji(e.events,"motion"):m}`:m}`;return d`<div class="popup wide"><h2>${J(t,{id:a.entity_id,state:a})} ${Rt(t,e)}</h2>${u}</div>`}case"tpl":{let a=t.draft?.templates||[],s=a[e.index];if(!s)return m;let l=u=>{t.draft={...t.draft,templates:a.map((h,f)=>f===e.index?{...h,...u}:h)}},c=(u,h,f)=>d`<label class="f"><span>${u}${f?d`<small>${f}</small>`:m}</span>${h}</label>`,p=(u,h)=>d`<input type="text" .value=${s[u]||""} placeholder=${h} @change=${f=>l({[u]:f.target.value||void 0})}>`;return d`<div class="popup wide"><h2>${n("Template card")} ${Rt(t,e)}</h2><div class="big">${s.name||n("New card")}</div><div class="sub">${n("A template in your library: place it via Edit \u2192 Add card \u2192 Template, as often as you like. Text and label are Jinja templates, rendered live by Home Assistant. Save with the button on the settings page.")}</div>
        <div class="form">
          ${c(n("Name"),p("name","bv. Buiten"))}
          ${c(n("Icon"),$e(t,s.icon,u=>l({icon:u}),"mdi:thermometer"))}
          ${c(n("Filled in when placing"),d`<div class="chips">${xi.map(([u,h])=>d`<button class=${(s.ask||[]).includes(u)?"on":""} @click=${()=>l({ask:(s.ask||[]).includes(u)?(s.ask||[]).filter(f=>f!==u):[...s.ask||[],u]})}>${n(h)}</button>`)}</div>`,n("the card asks for these fields when you put it on a page; what you enter here is the example"))}
          ${c(n("Text"),p("state","{{ states('sensor.buiten_temperatuur') }} \xB0C"),n("template for the state"))}
          ${c(n("Label"),p("label","{{ relative_time(states.sensor.x.last_changed) }} geleden"),"optional, small line at the bottom")}
          ${c(n("Visible (condition)"),p("visible","{{ states('$entity') | int < 10 }}"),n("Jinja; false is false, 0, no, off, none or empty, anything else is true"))}
          ${c(n("Show when"),d`<div class="seg two">${[[!1,n("true")],[!0,n("false")]].map(([u,h])=>d`<button class=${!!s.visibleInvert===u?"on":""} @click=${()=>l({visibleInvert:u||void 0})}>${h}</button>`)}</div>`,n("the card is shown when the condition gives this"))}
          ${c(n("Entity"),d`<span class="note">${n("Chosen when you put the card on a page. Write $entity in the templates and the action data.")}</span>`)}
          ${c(n("Tap"),d`<select @change=${u=>l({tap:u.target.value||void 0})}><option value="" ?selected=${!s.tap}>${n("entity details")}</option><option value="toggle" ?selected=${s.tap==="toggle"}>${n("toggle entity")}</option><option value="service" ?selected=${s.tap==="service"}>${n("run action")}</option><option value="navigate" ?selected=${s.tap==="navigate"}>${n("go to path")}</option></select>`)}
          ${s.tap==="service"?c(n("Action"),p("service","light.turn_on"),"domein.service"):m}
          ${s.tap==="service"?c(n("Data"),p("data",'{"entity_id": "light.x", "brightness_pct": 50}'),"JSON"):m}
          ${s.tap==="navigate"?c(n("Path"),p("path","/energy")):m}
          <div class="modes n2" style="margin-top:16px"><button class="on" @click=${()=>{t.popup=null}}>${n("Done")}</button><button @click=${()=>{t.draft={...t.draft,templates:a.filter((u,h)=>h!==e.index)},t.popup=null}}>${n("Delete")}</button></div>
        </div></div>`}case"group":{let a=e.g,s=ci(t,a),l=s.filter(x=>x.on).length,c=li(a)==="light",p=x=>x.split(".")[0]==="input_boolean"?"input_boolean":x.split(".")[0]==="light"?"light":x.split(".")[0]==="fan"?"fan":"switch",u=c?s.filter(x=>Je(x.s).dim).map(x=>x.id):[],h=e.sliders==="each",f=s.filter(x=>x.on&&u.includes(x.id)),y=f.length?Math.round(f.reduce((x,g)=>x+jt(g.s).pct,0)/f.length):0,w=x=>t.rooms.flatMap(g=>g.ents.all).find(g=>g.id===x.id)||{id:x.id,state:x.s},D=x=>t.openPopup({type:x.id.startsWith("light.")?"light":x.id.startsWith("fan.")?"fan":"switch",e:w(x),back:e}),F=x=>d`<li class=${T({on:x.on,tap:!0,dim:h&&u.includes(x.id)})} ${V(t,{tap:()=>t.call(p(x.id),"toggle",{entity_id:x.id}),hold:()=>D(x)})}>
        <img class="ico" src=${ie(x.id.startsWith("light.")?"lamp":x.id.startsWith("fan.")?"fan":"plug")} alt=""><div>${x.name}</div><span class="st">${x.on?u.includes(x.id)&&x.on?`${jt(x.s).pct}%`:n("On"):n("Off")}</span>
        ${h&&u.includes(x.id)?d`<div class="slider"><input type="range" min="1" max="100" .value=${String(jt(x.s).pct)} @change=${g=>t.call("light","turn_on",{entity_id:x.id,brightness_pct:+g.target.value})}></div>`:m}</li>`;return ae(a.name,l?n("{n} of {m} on",{n:l,m:s.length}):n("All off"),n("tap a member to toggle it, hold for details"),d`
        <div class="modes n2"><button @click=${()=>s.forEach(x=>t.call(p(x.id),"turn_on",{entity_id:x.id}))}>${n("All on")}</button><button @click=${()=>s.forEach(x=>t.call(p(x.id),"turn_off",{entity_id:x.id}))}>${n("All off")}</button></div>
        ${u.length?d`<div class="prow"><span>${n("Brightness")}</span><div class="seg">${[["all",n("together")],["each",n("per light")]].map(([x,g])=>d`<button class=${(e.sliders||"all")===x?"on":""} @click=${()=>t.openPopup({...e,sliders:x})}>${g}</button>`)}</div>
          ${h?m:d`<span>${f.length?n("{n} lights on",{n:f.length}):n("All off")}</span><b>${y}%</b><input type="range" min="1" max="100" .value=${String(y)} @change=${x=>t.call("light","turn_on",{entity_id:u,brightness_pct:+x.target.value})}>`}</div>`:m}
        <ul>${s.map(F)}</ul>`)}case"add":return Ts(t,e);case"hidden":return js(t,e);case"cardcfg":return ae(r,t.pageCards(t.room?.id||"home").find(a=>a.key===e.key)?.label||{ev:n("Auto"),garden:n("Garden"),todo:n("List")}[e.key]||e.key,"",m);case"value":{let a=i.states[e.e.id]||e.e.state,s=S(a?.state),l=a?.attributes?.unit_of_measurement||"";return ae(r,J(t,e.e),q(a)?n("Unavailable"):s!=null?`${a.state} ${l}`.trim():a?.state||"",d`
        <ul>${Y("mdi:history",n("Last changed"),W(a?.last_changed))}${a?.attributes?.device_class?Y("mdi:tag-outline",n("Kind"),a.attributes.device_class.replace(/_/g," ")):m}</ul>`)}case"more":return ae(n("More"),n("Overviews"),n("Pages that do not belong to a room"),d`
        ${Mt(t).length?d`<div class="prow" style="margin-top:14px"><span>${n("Modes")}</span><b>${Mt(t).filter(a=>a.on).map(a=>a.label).join(", ")||""}</b></div><ul style="margin-top:8px">${Mt(t).map(a=>Y(a.icon||"mdi:account-switch-outline",a.label,a.on?n("Active"):n("Off"),{on:a.on,sub:a.s.attributes.friendly_name,onclick:()=>ja(t,a)}))}</ul>`:m}
        <div class="pages">${[...vn(t)&&!t.page&&!t.settings?[{label:t.room?n("Edit room"):n("Edit home view"),sub:n("add, hide and reorder cards"),icon:"mdi:pencil-outline",wide:!0,action:()=>t.startEdit(t.room?.id||"home")}]:[],...Object.entries(ze).map(([a,s])=>({label:n(s.label),sub:n(s.sub),icon:s.icon,path:"__"+a+"__"})),...t.config.more||[],{label:n("Home Assistant"),sub:n("Settings"),icon:"mdi:cog-outline",path:"/config"},{label:n("Profile"),sub:n("user and theme"),icon:"mdi:account-circle-outline",path:"/profile"},{label:n("HaCasa settings"),sub:n("rooms, cards, photos"),icon:"mdi:tune",path:"__settings__"}].map(a=>d`<a class=${a.wide?"wide":""} @click=${()=>a.action?a.action():t.goPath(a.path)}>${se(a.icon)}<div>${a.label}<small>${a.sub||""}</small></div></a>`)}</div>`);case"security":return nr(t,e,ae,Y,he);case"todo":return rr(t,e,ae,Y,he);case"air":return dr(t,e,ae,Y);case"ev":return mr(t,ae,Y,he);case"timers":return br(t,ae,Y,he);case"garden":return kr(t,ae,Y,he);default:return m}}var Jo=class extends HTMLElement{setConfig(e){this._config=e||{},this._ensure(),this._el.cardConfig=this._config.config&&Object.keys(this._config.config).length?this._config.config:null,this._el.applyConfig?.()}set hass(e){this._hass=e,this._el&&(this._el.hass=e)}get hass(){return this._hass}_ensure(){if(this._el)return;let e=this.attachShadow({mode:"open"}),i=document.createElement("style");i.textContent=`:host{display:block;position:relative;height:calc(100vh - var(--header-height, 56px));height:calc(100dvh - var(--header-height, 56px));overflow:hidden}
      ${qe}{display:block;height:100%}`;let o=document.createElement(qe);o.hashMode=!0,o.classList.add("in-card"),o.panel={url_path:location.pathname.split("/")[1]||"ydkn-dashboard"},this._hass&&(o.hass=this._hass),e.append(i,o),this._el=o}getCardSize(){return 20}static getStubConfig(){return{}}static getConfigElement(){}};customElements.get(qe+"-card")||customElements.define(qe+"-card",Jo);window.customCards=window.customCards||[];window.customCards.some(t=>t.type===qe+"-card")||window.customCards.push({type:qe+"-card",name:"ydkn dashboard"+(Qe?" (dev)":""),description:"The ydkn home panel (based on HaCasa Nova) inside a dashboard. Use it as the only card in a view of type panel.",preview:!1});var Ns="0 0 500 443.5596",vd="m249.9981,0L0,250.0084l47.8479,47.6828v145.8684h79.22v-66.6484h245.8656v66.6484h79.22v-145.8684l47.8466-47.6841L249.9981,0Zm122.9354,297.6912H127.0678v-62.7184l122.9302-122.9302,122.9354,122.9328v62.7158ZM47.8479,39.61a39.61,39.61 0 1,0 79.22,0a39.61,39.61 0 1,0 -79.22,0Z",yn={logo:vd};window.customIconsets=window.customIconsets||{};window.customIconsets.hacasa||(window.customIconsets.hacasa=async t=>yn[t]?{path:yn[t],viewBox:Ns}:{});window.customIcons=window.customIcons||{};window.customIcons.hacasa||(window.customIcons.hacasa={getIcon:async t=>yn[t]?{path:yn[t],viewBox:Ns}:{},getIconList:async()=>Object.keys(yn).map(t=>({name:t}))});var wd=t=>String(t??"").split(/(\d+(?:[.,:]\d+)?(?:\s?(?:%|kWh|W|kW|°C?|min|uur|u|×))?)/g).map((i,o)=>o%2?d`<b>${i}</b>`:i),xd=t=>t.charAt(0).toUpperCase()+t.slice(1),yd=t=>d`<span class="bt">${t}</span>`,kd=t=>t.allDay?n("all day"):t.start.toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"})),$d=Math.floor(Date.now()/36e5).toString(36),Vo={rooms:"auto",roomImage:"/local/images/rooms/{slug}.jpg",homeImage:"/local/images/rooms/home.jpg",home:{},more:[]},kn=class extends Re{constructor(){super(),this.config=Vo,this.popup=null,this.search="",this.drawer=!1,this.tick=0,this.now=Ft(),this.notifications=[],this.idle=!1,this._drag=0}connectedCallback(){super.connectedCallback(),this.loadConfig(),this._clock=setInterval(()=>{this.now=Ft()},15e3),this._ticker=setInterval(()=>{this.tick++},4e3),this._onKey=e=>{if(e.key==="Escape"){if(this.iconPick){this.iconPick=null;return}if(this.popup?.menu){this.popup={...this.popup,menu:!1};return}if(!this.popup&&this.edit){this.stopEdit();return}this.popup=null,this.search="",this.searchOpen=!1}},addEventListener("keydown",this._onKey),this.hashMode&&(this._onHash=()=>{this.route={path:location.hash.replace(/^#/,"")||"/",prefix:""}},addEventListener("hashchange",this._onHash),this._onHash()),this._activity=()=>{this._lastActivity=Date.now(),this.idle&&this.wake()};for(let e of["pointerdown","pointermove","keydown","wheel","touchstart"])addEventListener(e,this._activity,{passive:!0});this._lastActivity=Date.now(),this._onResize=()=>{clearTimeout(this._rsT),this._rsT=setTimeout(()=>this.requestUpdate(),150)},addEventListener("resize",this._onResize),this._mq=matchMedia("(max-width:900px)"),this._mq.addEventListener("change",this._onResize),this._idleT=setInterval(()=>{let e=+(this.config.idleMinutes??0);e>0&&!this.idle&&Date.now()-this._lastActivity>e*6e4&&(this.idle=!0)},5e3),this._swipeDown=e=>{if(e.pointerType!=="touch"||e.composedPath().some(i=>i.classList&&(i.classList.contains("strip")||i.classList.contains("overlay")||i.classList.contains("page")||i.classList.contains("settings")||i.classList.contains("nav")))){this._sw=null;return}this._sw={x:e.clientX,y:e.clientY,t:Date.now()}},this._swipeUp=e=>{if(!this._sw)return;let i=e.clientX-this._sw.x,o=e.clientY-this._sw.y,r=Date.now()-this._sw.t;this._sw=null,r<600&&Math.abs(i)>70&&Math.abs(o)<50&&this.swipe(i<0?1:-1)},this.addEventListener("pointerdown",this._swipeDown),this.addEventListener("pointerup",this._swipeUp),this.addEventListener("pointerdown",e=>{this.navFloor!=null&&!this.drawer&&!e.composedPath().some(i=>i.classList?.contains("fl"))&&(this.navFloor=null)}),this.addEventListener("pointerdown",e=>{this.drawer&&!e.composedPath().some(i=>i.classList?.contains("links")||i.classList?.contains("rtab"))&&(this.drawer=!1)})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._userRetry),this.userConfig===void 0&&(this._userLoaded=!1),clearInterval(this._clock),clearInterval(this._ticker),clearInterval(this._idleT),removeEventListener("keydown",this._onKey),removeEventListener("resize",this._onResize),this._mq?.removeEventListener("change",this._onResize),this._onHash&&removeEventListener("hashchange",this._onHash);for(let e of["pointerdown","pointermove","keydown","wheel","touchstart"])removeEventListener(e,this._activity);this._unsubNotif?.()}wake(){this.idle=!1,this._lastActivity=Date.now()}swipe(e){let i=[null,...this.rooms],o=i.findIndex(a=>(a?.id||null)===(this.room?.id||null)),r=i[o+e];r!==void 0&&this.go(r)}async loadEvents(){this._eventsAt=Date.now();let e=new Date;e.setHours(0,0,0,0),e.setDate(e.getDate()-(e.getDay()+6)%7-7),this.events=await Fa(this.hass,this.home?.calendars||[],42,e)}async loadHistory(e){this.popup={...e,history:null};let i=await Ln(this.hass,e.e.id);this.popup?.type==="sensor"&&this.popup.e?.id===e.e.id&&(this.popup={...this.popup,history:i,loaded:!0})}showIdle(){this.idle=!0}async loadHourly(e){let i=this.config.home?.energy||{};this.popup={...e,hourly:null};let[o,r]=await Promise.all([bt(this.hass,i.today),i.solarToday?bt(this.hass,i.solarToday):null]);this.popup?.type==="energy"&&(this.popup={...this.popup,hourly:o,solarHourly:r})}async loadConfig(){try{let e=await fetch(new URL("../config.json?"+Date.now(),wa),{cache:"no-store"});e.ok&&(this.fileConfig=await e.json())}catch(e){console.warn("[ydkn-dashboard] config.json not loaded, using defaults",e)}this.applyConfig()}async loadUser(){let e;try{e=await Po(this.hass)}catch(i){this._userTries=(this._userTries||0)+1,console.warn(`[ydkn-dashboard] settings could not be loaded (attempt ${this._userTries}), retrying`,i),clearTimeout(this._userRetry),this._userRetry=setTimeout(()=>this.loadUser(),Math.min(3e4,1e3*2**this._userTries));return}if(this._userTries=0,this.fileConfig&&Object.keys(this.fileConfig).length&&!e?.importedAt){e={...gn(this.fileConfig,e||{}),importedAt:new Date().toISOString(),setupDone:!0};try{await kt(this.hass,e),console.info("[ydkn-dashboard] config.json imported into the user settings")}catch(i){console.warn("[ydkn-dashboard] could not store the imported config.json",i)}}this.userConfig=e,this.applyConfig()}applyConfig(){this.config=gn(Vo,this.cardConfig,this.userConfig),this.subscribeTemplates(),this.userConfig&&!this._tplMigrated&&(this._tplMigrated=!0,this.migrateTemplates())}exportSettings(){let e=new Blob([JSON.stringify(this.userConfig||{},null,2)],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download="ydkn-dashboard-settings.json",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}importSettings(e){let i=new FileReader;i.onload=async()=>{if(!this.notLoaded())try{let o=JSON.parse(i.result);if(!o||typeof o!="object")throw 0;let r={...gn(this.userConfig||{},o),setupDone:!0};await kt(this.hass,r),this.userConfig=r,this.applyConfig(),this.draft=JSON.parse(JSON.stringify(this.config)),this.showToast(n("Settings imported"),3e3,"ok")}catch{this.showToast(n("Not a valid settings file"))}},i.readAsText(e)}subscribeTemplates(){let e=(this.config.templates||[]).map((c,p)=>({...c,id:c.id||"tpl"+p}));this.config.templates=e;let i=Object.entries(this.config.pages||{}).flatMap(([c,p])=>(p.lines||[]).map((u,h)=>({id:`line:${c}:${h}`,state:u.text}))),o=Object.entries(this.config.cards||{}).filter(([,c])=>c.tplState||c.tplSub||c.tplFoot||c.tplVisible).map(([c,p])=>({id:"card:"+c,state:p.tplState,label:p.tplSub,foot:p.tplFoot,visible:p.tplVisible})),r=[...e.filter(c=>c.room!=="none"),...i,...o,...Rr(this),...Ls(this.config)],a=JSON.stringify(r.map(c=>[c.id,c.state,c.label,c.foot,c.visible]));if(a===this._tplKey||!this.hass?.connection?.subscribeMessage)return;this._tplKey=a,(this._tplUnsubs||[]).forEach(c=>{try{c.then?c.then(p=>p(),()=>{}):c()}catch{}}),this._tplUnsubs=[],this.templates={};let s=this._tplGen=(this._tplGen||0)+1,l=(c,p,u)=>{if(s!==this._tplGen)return;let h=this.templates[c]||{},f={...h.errs||{},...p?{[p]:u.err}:{}};p||Object.assign(f,{all:u.err});for(let w in f)f[w]||delete f[w];let y={...h,errs:f,error:Object.keys(f).length?!0:void 0,msg:Object.values(f)[0]||void 0};p&&"result"in u&&(y[p]=u.result),this.templates={...this.templates,[c]:y}};for(let c of r)for(let p of["state","label","foot","visible"])if(c[p])try{let u=this.hass.connection.subscribeMessage(h=>{h.error?h.level!=="WARNING"&&l(c.id,p,{err:String(h.error)}):l(c.id,p,{result:h.result,err:null})},{type:"render_template",template:c[p],report_errors:!0});u?.catch?.(h=>l(c.id,null,{err:h?.message||"refused"})),this._tplUnsubs.push(u)}catch(u){l(c.id,null,{err:u?.message||"error"})}}get settingsPath(){return`${this.basePath()}/instellingen`}async saveSettings(){if(!this.notLoaded()){try{await kt(this.hass,this.draft)}catch(e){console.warn("[ydkn-dashboard] save failed",e),this.showToast(n("Saving failed"));return}this.userConfig=this.draft,this.applyConfig(),this.saved=!0,setTimeout(()=>this.saved=!1,2500),this.showToast(n("Settings saved"),2500,"ok")}}async resetSettings(){await kt(this.hass,null),this.userConfig=null,this.applyConfig(),this.draft=gn(Vo,this.cardConfig)}willUpdate(e){if(!this.hass)return;Zo(this.hass.locale?.language||this.hass.language,this.hass.locale?.time_format)&&(this.now=Ft());let i=!!this.config.noMotion||matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.classList.toggle("still",i),La(!i),e.has("popup")){let s=e.get("popup");s&&!this.popup?qn(this,".overlay","pop-out",200):s?.menu&&this.popup&&!this.popup.menu&&this.popup.type===s.type&&qn(this,".pmenu","menu-out",170,(l,c)=>{let p=c.getBoundingClientRect();l.style.cssText=`position:fixed;left:${p.left}px;top:${p.top}px;right:auto;bottom:auto;width:${p.width}px`})}this._userLoaded||(this._userLoaded=!0,this.loadUser(),this._unsubNotif=Ja(this.hass,s=>{this.notifications=s}),this.subscribeTemplates()),this.rooms=Tn(this.hass,this.config),this.home=_a(this.hass,this.config,this.rooms,this.notifications),Yr(this),this.userConfig?.setupDone&&!this.userConfig.kept30&&!this._keepRan&&this.hass.areas&&Object.keys(this.hass.states).length&&(this._keepRan=!0,this.migrateKeep()),!this._wizardShown&&this.userConfig!==void 0&&!this.userConfig?.setupDone&&!this.cardConfig&&(this._wizardShown=!0,this.popup={type:"wizard",step:0}),!this._hinted&&this.userConfig!==void 0&&this.userConfig?.setupDone&&!this.userConfig?.hintSeen&&(this._hinted=!0,this.showToast(n("Tap a card to toggle, hold for details. Use \u22EF in the pop-up to change this per card."),9e3,"info"),this.saveUser({hintSeen:!0})),this.home.calendars.length&&(!this._eventsAt||Date.now()-this._eventsAt>10*6e4)&&this.loadEvents(),this.home.weather&&(!this._wxAt||Date.now()-this._wxAt>30*6e4||this._wxId!==this.home.weather.entity_id)&&this.loadWx();let o=(this.route?.path||"/").split("/").filter(Boolean)[0];this.settings=o==="instellingen",this.page=ze[o]?o:null,this.settings&&(!this.draft||this._draftEarly&&this.userConfig!==void 0)&&(this.draft=JSON.parse(JSON.stringify(this.config)),this._draftEarly=this.userConfig===void 0),this.settings||(this.draft=null),this.room=o&&!this.settings&&!this.page?this.rooms.find(s=>s.slug===o||s.id===o):null;let r=this.settings||this.page?"":this.bgUrl(this.room);r!==this._bg&&(this._bg&&this._bgCache?.get(this._bg)!==!1&&(this._prevBg=this._bg,clearTimeout(this._bgT),this._bgT=setTimeout(()=>{this._prevBg=null,this.requestUpdate()},500)),this._bg=r),this.popup?.type==="weather"&&!this.popup.forecast&&!this.popup.loading&&this.loadForecast();let a=this.settings?"settings":this.page||(this.room?this.room.id:"home");this._viewKey&&a!==this._viewKey&&qn(this,".title,.strip,.sfade,.page,.empty","view-out",240),this._viewSwitch=a!==this._viewKey,this._viewKey=a}updated(){this._viewSwitch&&(this._viewSwitch=!1,requestAnimationFrame(()=>{this.style.transform="translateZ(0)",requestAnimationFrame(()=>{this.style.transform=""})})),Ba(this)}async call(e,i,o){try{return await this.hass.callService(e,i,o)}catch(r){let a=r?.message||r?.error?.message||(typeof r=="string"?r:n("Command failed"));throw console.warn("[ydkn-dashboard] service failed",e,i,o,r),this.showToast(a),r}}showToast(e,i=4e3,o=""){this.toast=e,this.toastCls=o,this.toastOut=!1,clearTimeout(this._toastT),clearTimeout(this._toastT2),this._toastT=setTimeout(()=>{this.toastOut=!0,this.requestUpdate(),this._toastT2=setTimeout(()=>{this.toast=null},260)},i)}openPopup(e){this.popup=e}pickIcon(e,i,o){this.iconPick={cur:e,set:i,ph:o,q:""},this.updateComplete.then(()=>this.shadowRoot?.querySelector(".ipick input")?.focus())}nav(e){this.hashMode?location.hash="#"+(e||"/"):zi(e)}go(e){this.drawer=!1,this.nav(`${this.basePath()}/${e?e.slug:""}`),this.scrollStrip(0)}goPath(e){this.popup=null,this.drawer=!1;let i=/^__(\w+)__$/.exec(e||"");i?this.nav(`${this.basePath()}/${i[1]==="settings"?"instellingen":i[1]}`):zi(e)}get isDefault(){return this.hass?.userData?.default_panel===this.basePath().slice(1)}async setDefault(e){let i={...this.hass.userData||{},default_panel:e?this.basePath().slice(1):void 0};await this.hass.callWS({type:"frontend/set_user_data",key:"core",value:i}),this.hass={...this.hass,userData:i}}toggleSidebar(){this.drawer=!1,this.popup=null,this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}async saveCardSettings(e,i){if(this.notLoaded())return;let o={...this.userConfig?.cards||{}};i&&Object.keys(i).some(r=>i[r]!==void 0)?o[e]=i:delete o[e],this.userConfig={...this.userConfig||{},cards:o},await kt(this.hass,this.userConfig),this.applyConfig(),this.popup=null}notLoaded(){return this.userConfig!==void 0?!1:(this.showToast(n("Saving failed")),!0)}async saveUser(e){this.notLoaded()||(this.userConfig={...this.userConfig||{},...e},await kt(this.hass,this.userConfig),this.applyConfig())}async finishWizard(e){try{let r=await Po(this.hass);r&&(this.userConfig=r)}catch(r){console.warn("[ydkn-dashboard] wizard: settings could not be read",r),this.showToast(n("Saving failed"));return}let i=r=>Object.fromEntries(Object.entries(r).filter(([,a])=>a!=null&&a!=="")),o=e?{...i({title:e.title,roomImage:e.roomImage,homeImage:e.homeImage}),rooms:e.rooms?.length?e.rooms:void 0,home:{...this.userConfig?.home||{},...i({weather:e.home.weather,climate:e.home.climate,alarm:e.home.alarm}),energy:{...this.userConfig?.home?.energy||{},...i(e.home.energy||{})}},setupDone:!0,kept30:!0}:{setupDone:!0,kept30:!0};await this.saveUser(o),this.popup=null,e&&this.showToast(n("The panel is set up"),3e3,"ok")}async savePreset(e,i){let o={...this.userConfig?.presets||{}},r=o[e.id]||[];o[e.id]=r.some(a=>a.id===i.id)?r.map(a=>a.id===i.id?i:a):[...r,i],await this.saveUser({presets:o}),this.popup={type:"presets",roomId:e.id}}async deletePreset(e,i){let o={...this.userConfig?.presets||{}};o[e.id]=(o[e.id]||[]).filter(r=>r.id!==i),o[e.id].length||delete o[e.id],await this.saveUser({presets:o}),this.popup={type:"presets",roomId:e.id,manage:!0}}visible(e){return e.filter(i=>!io(this,i.id))}get homeImage(){return this.config.pages?.home?.image||this.config.homeImage||""}pageCfg(e){return this.config.pages?.[e]||{}}orderCards(e,i=[]){let o=r=>{let a=i.indexOf(r);return a<0?i.length+e.findIndex(s=>s.key===r):a};return[...e].sort((r,a)=>o(r.key)-o(a.key))}applyPage(e,i){let o=this.pageCfg(e),r=new Set(o.hidden||[]);return this.orderCards(i,o.order).filter(a=>!r.has(a.key)&&!this.condHiddenCard(a.key))}condHiddenCard(e){let i=N(this,e);if(i.visEntity||i.tplVisible)return ei(this,i,"card:"+e);if(e.startsWith("tpl:")){let o=ri(this,e);return o?pn(this,e,o.visible,o.visibleInvert):!1}return!1}async removeAdded(e,i){if(i.startsWith("group:")||i.startsWith("graph:")){let r=i.startsWith("group:")?"groups":"graphs",a=i.slice(6);await this.saveUser({[r]:(this.userConfig?.[r]||this.config[r]||[]).filter(s=>s.id!==a)}),await this.saveCardSettings(i,null);return}let o=this.pageCfg(e);await this.savePage(e,{...o,add:(o.add||[]).filter(r=>r!==i),keep:o.keep?.filter(r=>r!==i)}),i.startsWith("tpl:")&&await this.saveCardSettings(i,null)}migrateTemplates(){let e=this.userConfig?.templates;if(!e||!e.some(r=>r.room!=="none"))return;let i={...this.userConfig.pages||{}},o=e.map((r,a)=>{if(r.room==="none")return r;let s=r.id||"tpl"+a,l=r.room||"home",c={...i[l]||{}},p=`tpl:${s}:legacy`;return c.add=[...new Set([...c.add||[],p])],i[l]=c,{...r,id:s,room:"none"}});console.info("[ydkn-dashboard] template cards moved to the pages' add lists"),this.saveUser({templates:o,pages:i})}migrateKeep(){let e=this.userConfig,i={...e.pages||{}};if(Object.values(i).some(r=>(r.add||[]).some(a=>!/^tpl:.*:legacy$/.test(a)))){this.saveUser({kept30:!0});return}let o=(r,a)=>{let s=new Set(i[r]?.hidden||[]),l=a.filter(c=>!s.has(c));l.length&&(i[r]={...i[r]||{},keep:l})};this._noAdded=!0;try{o("home",ot(this,this.home,!0).map(a=>a.key).filter(a=>["climate","waste","scenes","energy"].includes(a)));let r=a=>Array.isArray(this.config.rooms)||a.ents.all.some(s=>["light","switch","media_player","cover","climate","fan","lock","vacuum","humidifier","input_boolean"].includes(s.id.split(".")[0])&&!s.reg.entity_category);for(let a of Tn(this.hass,{...this.config,rooms:Object.keys(this.hass.areas)}).filter(r)){let s=a.ents,l=new Set([...s.lights,...s.switches,...s.motion,...s.strips,...s.appliances.filter(c=>c.power&&!c.op),...s.values].map(c=>c.id));o(a.id,this.roomAllCards(a).map(c=>c.key).filter(c=>!l.has(c)&&c!=="air"&&!/^(group|graph):|^tpl/.test(c)))}}finally{this._noAdded=!1}console.info("[ydkn-dashboard] cards from 3.0 kept on their pages"),this.saveUser({pages:i,kept30:!0})}tickerOn(e,i){let o=this.pageCfg(e),r=o.ticker||{};return[...(o.lines||[]).map((s,l)=>({k:"custom",uicon:s.icon||"mdi:text",text:this.templates?.[`line:${e}:${l}`]?.state})).filter(s=>s.text&&String(s.text).trim()),...i.filter(s=>r[s.k]!==!1)]}async setApplianceMode(e,i){let o={...this.userConfig?.cards||{}},r={...o[e]||{}};i?delete r.noAppliance:r.noAppliance=!0,Object.keys(r).length?o[e]=r:delete o[e],await this.saveUser({cards:o}),this.rooms=Tn(this.hass,this.config);let a=this.rooms.flatMap(s=>s.ents.appliances).find(s=>s.key===e);this.popup=a?{type:"appliance",a,form:!0}:e.startsWith("switch.")?{type:"switch",e:{id:e,state:this.hass.states[e]},form:!0}:null}pageCards(e){return e==="home"?ot(this,this.home):this.roomCards(this.rooms.find(i=>i.id===e))}async savePage(e,i){let o={...this.userConfig?.pages||{}};i&&Object.keys(i).some(r=>i[r]!==void 0&&!(Array.isArray(i[r])&&!i[r].length)&&!(typeof i[r]=="object"&&!Array.isArray(i[r])&&i[r]&&!Object.keys(i[r]).length))?o[e]=i:delete o[e],await this.saveUser({pages:o}),this.draft&&(this.draft={...this.draft,pages:this.config.pages}),this.popup=null}basePath(){return this.hashMode?"":"/"+(this.route?.prefix||this.panel?.url_path||location.pathname.split("/")[1]).replace(/^\/+|\/+$/g,"")}stripDragged(){return this._drag>6}bgOk(e){if(!e)return!1;let i=this._bgCache||(this._bgCache=new Map);if(i.has(e))return i.get(e);let o=e.replace(/\?v=[^&]*$/,""),r=this._bgMiss||(this._bgMiss=new Set((()=>{try{return JSON.parse(sessionStorage.getItem("hcn:bgmiss")||"[]")}catch{return[]}})()));if(r.has(o))return i.set(e,!1),!1;i.set(e,!0);let a=new Image;return a.onerror=()=>{i.set(e,!1),r.add(o);try{sessionStorage.setItem("hcn:bgmiss",JSON.stringify([...r]))}catch{}this.requestUpdate()},a.src=e,!0}bgUrl(e){let i=a=>a+(a.includes("?")?"":"?v="+$d),r=(e?e.images||[e.image]:[this.homeImage]).filter(Boolean).flatMap(a=>{let s=a.match(/^(.*)\.(jpe?g|png|webp)$/i);return s?[a,...["jpg","jpeg","png","webp"].filter(l=>l!==s[2].toLowerCase()).map(l=>`${s[1]}.${l}`)]:[a]}).map(i);return r.find(a=>this.bgOk(a))||r[0]||""}bgStyle(e,i){if(this.bgOk(e))return`--bg:url("${e}")`;let o=0;for(let r of i||"home")o=(o*31+r.charCodeAt(0))%360;return`--hue:${o}`}scrollStrip(e){let i=this.renderRoot.querySelector(".strip");i&&(i.scrollLeft=e)}async loadNetHist(e){this._netKey=e.join(),this._netAt=Date.now(),this.netHist={...this.netHist||{},...await Et(this.hass,e,1)}}async loadBatteryEta(e){this._battKey=e.join(),this.battEta=await za(this.hass,e)}async loadCamEvents(e,i){this.popup={...e,events:null};let o=(await Promise.all(i.map(r=>Ln(this.hass,r)))).flatMap(r=>r||[]).filter(r=>r.s==="on").sort((r,a)=>a.t-r.t);this.popup?.type==="camera"&&this.popup.s?.entity_id===e.s.entity_id&&(this.popup={...this.popup,events:o})}async loadSystem(){this.sysInfo=null;let e={},i=async o=>{try{let r=await this.hass.callWS({type:"supervisor/api",endpoint:o,method:"get"});return r?.data??r??null}catch{return null}};e.host=await i("/host/info"),e.core=await i("/core/info"),this.sysInfo=e}async loadWx(){let e=this.home.weather;if(!e)return;this._wxAt=Date.now(),this._wxId=e.entity_id;let i=async a=>{try{return(await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:a},target:{entity_id:e.entity_id},return_response:!0}))?.response?.[e.entity_id]?.forecast||[]}catch{return[]}},[o,r]=await Promise.all([i("hourly"),i("daily")]);this.wx={hourly:o,daily:r.length?r:e.attributes.forecast||[]}}async loadForecast(){let e=this.home.weather;if(e){this.popup={...this.popup,loading:!0};try{let o=(await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:"hourly"},target:{entity_id:e.entity_id},return_response:!0}))?.response?.[e.entity_id]?.forecast||[],r=[];try{r=(await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:"daily"},target:{entity_id:e.entity_id},return_response:!0}))?.response?.[e.entity_id]?.forecast||[]}catch{}this.popup={type:"weather",forecast:o,dailyForecast:r}}catch{this.popup={type:"weather",forecast:[],dailyForecast:e.attributes.forecast||[]}}}}_stripScroll(e){let i=e.currentTarget.scrollLeft>4;i!==!!this.stripScrolled&&(this.stripScrolled=i)}stripFades(){return d`<div class=${T({sfade:!0,l:!0,on:!!this.stripScrolled})}></div><div class="sfade r"></div>`}async loadEnergyToday(){let e=this.home.energy;this.energyHist={...this.energyHist||{},at:Date.now()};let i=this.config.home?.energy?.solarToday,[o,r,a,s]=await Promise.all([e.today?bt(this.hass,e.today.entity_id):null,e.returned?bt(this.hass,e.returned.entity_id):null,e.power?Et(this.hass,[e.power.entity_id],24):null,i?bt(this.hass,i):null]),l=a?.[e.power?.entity_id]||[],c=l.length?l.reduce((p,u)=>u.v>p.v?u:p):null;e.power&&(this.netHist={...this.netHist||{},[e.power.entity_id]:l.filter(p=>p.t>Date.now()-3*36e5)}),this.energyHist={at:Date.now(),use:o||[],sun:r||[],sol:s||[],peak:c?{v:c.v,t:new Date(c.t).toLocaleTimeString(R(),re({hour:"2-digit",minute:"2-digit"}))}:null}}async loadPlug(e,i,o){if(this._plugBusy?.has(e))return;(this._plugBusy||(this._plugBusy=new Set)).add(e);let[r,a]=await Promise.all([Et(this.hass,[i],3),o?bt(this.hass,o):null]),s=r[i]||[],l=s.length?s.reduce((u,h)=>h.v>u.v?h:u):null,c=a?a.reduce((u,h)=>u+(h.v||0),0):null,p=a?Math.max(...a.map(u=>u.v||0),.001):1;this.plugHist={...this.plugHist||{},[e]:{at:Date.now(),spark:s,peak:l?{v:Math.round(l.v),t:l.t}:null,rows:a,today:c,maxH:p}},this._plugBusy.delete(e)}setPlugTimer(e,i){let o=this.plugTimers?.[e.id];if(o&&clearTimeout(o.h),o?.min===i){let l={...this.plugTimers};delete l[e.id],this.plugTimers=l;return}let r=e.switch;if(!r)return;I(r.state)||this.call("switch","turn_on",{entity_id:r.id});let s=setTimeout(()=>{this.call("switch","turn_off",{entity_id:r.id});let l={...this.plugTimers};delete l[e.id],this.plugTimers=l},i*6e4);this.plugTimers={...this.plugTimers||{},[e.id]:{min:i,at:Date.now()+i*6e4,off:!0,h:s}}}async loadLightHist(e){let i=this.lightHist?.[e];if(i&&Date.now()-i.at<10*6e4||this._lhBusy?.has(e))return;(this._lhBusy||(this._lhBusy=new Set)).add(e);let o=await Ln(this.hass,e,24)||[];o.sort((u,h)=>u.t-h.t);let r=Date.now(),a=r-24*36e5,s=Array(24).fill(0),l=Array(96).fill(0),c=0,p=0;for(let u=0;u<o.length;u++){if(o[u].s!=="on")continue;(u&&o[u-1].s!=="on"||!u&&o[u].t>a)&&p++;let h=Math.max(a,o[u].t.getTime()),f=Math.min(r,o[u+1]?o[u+1].t.getTime():r);for(let y=h;y<f;y+=6e4)s[new Date(y).getHours()]+=1,l[Math.min(95,Math.floor((y-a)/9e5))]+=1/15,c++}this.lightHist={...this.lightHist||{},[e]:{at:Date.now(),bars:s.map(u=>u/60),steps:l.map(u=>Math.min(1,u)),onMin:c,count:p}},this._lhBusy.delete(e)}async loadClimateHist(e){let i=this.climateHist?.[e];if(i&&Date.now()-i.at<10*6e4||this._chBusy?.has(e))return;(this._chBusy||(this._chBusy=new Set)).add(e);let o=new Date;o.setHours(0,0,0,0);let r=o.getTime(),a=Date.now(),s={heating:0,cooling:0},l=!1;try{let p=((await this.hass.callWS({type:"history/history_during_period",start_time:o.toISOString(),entity_ids:[e],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}))?.[e]||[]).map(u=>({act:u.a?.hvac_action,t:(u.lu||u.lc)*1e3}));p.forEach((u,h)=>{if(u.act!=null&&(l=!0),!(u.act in s))return;let f=Math.max(r,u.t),y=p[h+1]?.t??a;y>f&&(s[u.act]+=(y-f)/6e4)})}catch(c){console.warn("[ydkn-dashboard] climate history failed",c)}this.climateHist={...this.climateHist||{},[e]:{at:Date.now(),heat:Math.round(s.heating),cool:Math.round(s.cooling),known:l}},this._chBusy.delete(e)}_stripDown(e){if(e.pointerType!=="mouse")return;let i=e.currentTarget;this._down={x:e.clientX,s:i.scrollLeft,st:i},this._drag=0,i.classList.add("drag");let o=a=>{if(!this._down)return;let s=a.clientX-this._down.x;this._drag=Math.max(this._drag,Math.abs(s)),this._down.st.scrollLeft=this._down.s-s},r=()=>{let a=this._down?.st;this._down=null,removeEventListener("pointermove",o),removeEventListener("pointerup",r),setTimeout(()=>this._drag=0,50),a&&this._glide(a,a.scrollLeft,!0)};addEventListener("pointermove",o),addEventListener("pointerup",r)}_stripWheel(e){if(innerWidth<=900||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;e.preventDefault();let i=e.currentTarget;this._wheelDir=Math.sign(e.deltaY),this._glide(i,(this._glideTo??i.scrollLeft)+e.deltaY*1.2,!1),clearTimeout(this._wheelIdle),this._wheelIdle=setTimeout(()=>this._glide(i,this._glideTo,!0),160)}_glide(e,i,o){let r=e.scrollWidth-e.clientWidth,a=parseFloat(getComputedStyle(e).paddingLeft)||0;if(o){let s=[...new Set([...[...e.children].map(u=>u.offsetLeft-a).filter(u=>u>=0&&u<r),r])],l=e.scrollLeft,c=this._wheelDir||0;this._wheelDir=0;let p=c>0?s.filter(u=>u>l+2):c<0?s.filter(u=>u<l-2).reverse():[];p.length&&Math.abs(i-l)<Math.abs(p[0]-l)?i=p[0]:s.length&&(i=s.reduce((u,h)=>Math.abs(h-i)<Math.abs(u-i)?h:u))}this._glideTo=Math.max(0,Math.min(r,i)),e.classList.add("drag"),e.scrollTo({left:this._glideTo,behavior:"smooth"}),clearTimeout(this._glideEnd),this._glideEnd=setTimeout(()=>{this._glideTo=null,this._down||e.classList.remove("drag")},450)}render(){if(!this.hass)return m;let e=this.room,i=this.home,o=this.settings||this.page,r=o?"":this.bgUrl(e),a=i.alarm,s=a&&a.state!=="disarmed"&&!q(a),l=a?{disarmed:n("Off"),armed_home:n("Home"),armed_away:n("Away"),armed_night:n("Night"),armed_vacation:n("Vacation"),arming:n("Turn on"),pending:n("Pending"),triggered:n("Alarm"),unavailable:"?"}[a.state]||a.state:null,c=a?{disarmed:"off",armed_home:"home",arming:"arming",pending:"arming",triggered:"triggered",unavailable:"off"}[a.state]||"armed":"",p=matchMedia("(max-width:900px)").matches;return d`${Ga}
      ${this._prevBg?d`<div class="bg out" style="--bg:url(&quot;${this._prevBg}&quot;)"></div>`:m}
      ${Mi(r||"plain",o?d`<div class="bg plain"></div>`:d`<div class=${T({bg:!0,grad:!this.bgOk(r)})} style=${this.bgStyle(r,e?.slug)}></div>`)}
      <nav class=${T({nav:!0,open:this.drawer,srch:!!this.searchOpen,topnav:this.config.phoneNav==="top"})}>
        <a class="logo" @click=${()=>this.go(null)}><span class="mark"><img class="ico logo" src=${ie("hacasa")} alt="HaCasa"></span>${yd(this.config.title||n("Home")+".")}</a>
        ${this.renderLinks(e,o)}
        ${i.persons.length?d`<div class="people pill" title=${n("Who is home")} @click=${()=>this.openPopup({type:"people"})}><ha-icon icon="mdi:account-group-outline"></ha-icon><span class="pc">${i.home}<small>/${i.persons.length}</small></span></div>`:m}
        ${a?d`<div class=${T({alarm:!0,pill:!0,armed:s,[c]:!0})} @click=${()=>this.openPopup({type:"security"})}><ha-icon icon=${a.state==="triggered"?"mdi:shield-alert":a.state==="arming"||a.state==="pending"?"mdi:shield-sync":s?"mdi:shield-home":"mdi:shield-home-outline"}></ha-icon><span class="al">${l}</span><i></i></div>`:d`<span></span>`}
        <div class="time"><b>${this.now}</b></div>
        ${p&&this.config.phoneNav==="top"?d`
          <button class=${T({sbtn:!0,on:!!this.searchOpen})} title=${n("Search")} @click=${()=>{this.searchOpen=!this.searchOpen,this.searchOpen||(this.search=""),this.drawer=!1}}><img src=${ie(this.searchOpen?"close":"search")} alt=""></button>
          <button class="menu" title=${n("Menu")} @click=${()=>{this.drawer=!this.drawer,this.navFloor=this.drawer?this.floorOf(e):null}}><img src=${ie(this.drawer?"close":"menu")} alt="menu"></button>
          ${this.searchOpen&&!this.settings?bi(this):m}`:m}
      </nav>
      ${p&&(this.config.phoneNav!=="top"||this.edit)?this.renderBottomNav(e,o):m}
      ${Mi(this.settings?"settings":this.page||(e?e.id:"home"),this.settings?hs(this):this.page?Kr(this,this.page):e?this.renderRoom(e):this.renderHome(i))}
      ${this.hass.connected===!1?d`<div class="offline"><ha-icon icon="mdi:lan-disconnect"></ha-icon>${n("No connection to Home Assistant")}</div>`:m}
      ${this.toast?d`<div class=${T({toast:!0,info:this.toastCls==="info",ok:this.toastCls==="ok",out:!!this.toastOut})}>${this.toastCls==="ok"?d`<ha-icon icon="mdi:check-circle-outline"></ha-icon>`:m}${this.toast}</div>`:m}
      ${this.idle?Va(this):m}
      ${this.popup?d`<div class="overlay" @click=${u=>{(u.target.classList.contains("overlay")&&this.popup?.type!=="wizard"||u.target.closest?.("[data-close]"))&&(this.popup=null)}}>${this.safePopup()}</div>`:m}
      ${cs(this)}
    `}applianceItems(e){return e.filter(i=>!io(this,i.id)&&!i.plain).map(i=>{let o=N(this,i.id),r=At(this.hass,i,o.threshold??5),a=o.name||Ee(this.hass,i.device);return ho.includes(r.st)?{k:"appliances",icon:r.st==="alert"?"mdi:alert-circle-outline":o.icon||go(a),title:a,text:[r.label,Pn(r)].filter(Boolean).join(", ")}:null}).filter(Boolean)}get floorGroups(){let i=Object.values(this.hass.floors||{}).sort((r,a)=>(r.level??0)-(a.level??0)||r.name.localeCompare(a.name)).map(r=>({id:r.floor_id,name:r.name,rooms:this.rooms.filter(a=>a.floor===r.floor_id)})).filter(r=>r.rooms.length),o=this.rooms.filter(r=>!i.some(a=>a.rooms.includes(r)));return o.length?[...i,{id:"_none",name:n("Other"),rooms:o}]:i}floorOf(e){return e?this.floorGroups.find(i=>i.rooms.includes(e))?.id??null:null}renderBottomNav(e,i){let o=this.searchOpen&&!this.settings,r=(this.config.bottomTabs||["sensoren","energie"]).filter(s=>ze[s]),a=()=>{this.searchOpen=!this.searchOpen,this.searchOpen||(this.search=""),this.drawer=!1};return this.edit&&!this.settings?d`<div class="bnav"><div class="btabs pill edit"><span class="lbl"><ha-icon icon="mdi:pencil-outline"></ha-icon>${this.editKey==="home"?n("Edit home view"):n("Edit room")}</span><a class="done" @click=${()=>this.stopEdit()}>${n("Done")}</a></div></div>`:d`<div class=${T({bnav:!0,srch:o})}>
      ${o?bi(this):d`<div class="btabs pill">
        <a class=${T({active:!e&&!i})} title=${n("Home")} @click=${()=>this.go(null)}><img class="ico" src=${ie("home")} alt=""><span>${n("Home")}</span></a>
        <a class=${T({rtab:!0,active:!!e})} title=${n("Rooms")} @click=${()=>{this.drawer=!this.drawer,this.navFloor=this.drawer?this.floorOf(e):null}}><img class="ico" src=${ie("floorplan")} alt=""><span>${e?e.name:n("Rooms")}</span></a>
        ${r.map(s=>d`<a class=${T({active:this.page===s})} title=${n(ze[s].label)} @click=${()=>{this.drawer=!1,this.goPath("__"+s+"__")}}><ha-icon icon=${ze[s].icon}></ha-icon><span>${n(ze[s].label)}</span></a>`)}
        <span class="sep"></span>
        <a class=${T({more:!0,active:!!i&&!r.includes(this.page)})} title=${n("More")} @click=${()=>this.openPopup({type:"more"})}><ha-icon icon="mdi:dots-horizontal"></ha-icon><span>${n("More")}</span></a>
      </div>`}
      <button class=${T({sbtn:!0,on:o})} title=${n("Search")} @click=${a}><img src=${ie(o?"close":"search")} alt=""></button>
    </div>`}renderLinks(e,i){if(this.searchOpen&&!this.drawer&&!matchMedia("(max-width:900px)").matches)return d`<div class="links pill srch">${bi(this)}</div>`;let o=d`<a class=${T({more:!0,active:!!i})} @click=${()=>this.openPopup({type:"more"})}>${n("More")}</a><span class="sep"></span><a class=${T({search:!0,active:!!this.searchOpen})} title=${n("Search")} @click=${()=>{this.searchOpen=!this.searchOpen,this.searchOpen||(this.search="")}}><img class="ico" src=${ie("search")} alt=""></a>`,r=this.config.navMode==="floors"?this.floorGroups:[],a=m;if(r.length<2)return d`<div class="links pill">${a}
      ${this.rooms.map(l=>d`<a class=${T({active:e?.id===l.id})} @click=${()=>this.go(l)}>${l.name}</a>`)}${o}</div>`;let s=this.drawer&&this.config.navExpand;return d`<div class=${T({links:!0,pill:!0,floors:!0,expanded:s})}>${a}
      ${r.map(l=>{let c=l.rooms.includes(e);return d`<div class=${T({fl:!0,open:s||this.navFloor===l.id})} @mouseleave=${()=>{!this.drawer&&this.navFloor===l.id&&(this.navFloor=null)}}>
          <a class=${T({active:c})} @click=${()=>{s||(this.navFloor=this.navFloor===l.id?null:l.id)}}>${l.name}${c?d`<small>${e.name}</small>`:m}${s?m:d`<ha-icon icon="mdi:chevron-down"></ha-icon>`}</a>
          <div class="dd">${l.rooms.map(p=>d`<a class=${T({active:e?.id===p.id})} @click=${()=>{this.navFloor=null,this.go(p)}}>${p.name}</a>`)}</div>
        </div>`})}${o}</div>`}renderTitle(e,i,o,r,a=m,s="home",l=m,c=null){let p=r.length?this.tick%r.length:0,h=[new Date().toLocaleDateString(R(),{weekday:"long",day:"numeric",month:"long"}),e!=null?We(n("{t}\xB0 inside",{t:e.toFixed(1)})):"",c!=null?n("{h}% humidity",{h:Math.round(c)}):""].filter(Boolean);return d`<section class=${T({title:!0,aside:l!==m,editing:this.editing(s)})} ${V(this,{tap:()=>{},hold:()=>vn(this)?this.startEdit(s):this.openPopup({type:"page",key:s})})}>
      <div class="tl">
        <div class="temp">${h.map((f,y)=>d`${y?d`<i class="dt"></i>`:m}<span>${f}</span>`)}</div>
        <h1>${i}</h1>
        ${o?d`<div class="sub">${o}</div>`:m}
        ${r.length?d`<div class="ticker">
          ${r.map((f,y)=>{let w=d`${f.uicon?se(f.uicon):oe(f.icon)}${f.title?d`<b class="tt">${f.title}</b><i class="dt"></i>`:m}<span>${wd(f.text)}</span>`;return d`<div class=${y===p?"show":""}>${f.tap?d`<button class="tk" @click=${D=>{D.stopPropagation(),f.tap()}}>${w}</button>`:w}</div>`})}
        </div>`:m}
        ${a}
      </div>
      ${l}
    </section>`}renderPills(e,i="home"){return Yo(this,i,e)}renderWx(e){if(!e)return m;let i=e.attributes,o=this.wx||{},r=Date.now(),{today:a,tomorrow:s}=$o(this),l=(o.hourly||[]).filter(y=>new Date(y.datetime).getTime()>r-30*6e4).slice(0,5),c=S(a?.temperature),p=S(a?.templow),u=[c!=null&&p!=null?`H ${Math.round(c)}\xB0 \xB7 L ${Math.round(p)}\xB0`:"",i.wind_speed!=null?n("Wind {n}",{n:`${Math.round(i.wind_speed)} ${i.wind_speed_unit||n("km/h")}`}):""].filter(Boolean).join(" \xB7 "),h=S(s?.temperature),f=S(s?.templow);return d`<div class=${T({wx:!0,wxm:!!this.config.home?.wxMobile})} @click=${y=>{y.stopPropagation(),this.openPopup({type:"weather"})}}>
      <div class="big">${ft(e.state,58)}<div class="t">${We(String(Math.round(S(i.temperature)??0)))}<sup>°</sup></div></div>
      <div class="cnd">${vt(e.state)}${si(this)?d`<i class="dt"></i>${si(this)}`:m}</div>
      ${u?d`<div class="hl">${u}</div>`:m}
      ${l.length||s?d`<div class="wbar">${l.map(y=>d`<div>${n("{h}:00",{h:new Date(y.datetime).getHours()})}${ft(y.condition,24)}<b>${Math.round(S(y.temperature)??0)}°</b></div>`)}
        ${s?d`<div class="tm">${n("Tomorrow")}${ft(s.condition,24)}<b>${h!=null?Math.round(h)+"\xB0":""}${f!=null?d`<em> / ${Math.round(f)}°</em>`:m}</b></div>`:m}</div>`:m}
    </div>`}renderHome(e){let i=[];e.energy.today&&i.push({k:"energy",icon:"mdi:flash-outline",title:n("Energy"),text:n("{n} kWh used today",{n:(+e.energy.today.state).toFixed(1)})+(e.energy.returned?", "+n("{n} kWh returned",{n:(+e.energy.returned.state).toFixed(1)}):"")}),e.waste[0]&&i.push({k:"waste",icon:"mdi:trash-can-outline",title:e.waste[0].label,text:xd(Hr(e.waste[0]).replace(e.waste[0].label,"").replace(/^[:\s]+/,""))});let o=On(this.events||[]);o&&i.push({k:"agenda",icon:"mdi:calendar-blank-outline",title:o.summary,text:kd(o)});for(let l of this.notifications.slice(0,2))i.push({k:"notifications",icon:"mdi:bell-outline",title:l.title||n("Notice"),text:(l.message||"").replace(/\s+/g," ").slice(0,70)});e.attention.length&&i.push({k:"attention",icon:"mdi:alert-circle-outline",title:`${e.attention.length} ${e.attention.length===1?n("notice"):n("notices")}`,text:`${e.attention[0].name} ${e.attention[0].text}`}),e.doorsOpen.length&&i.push({k:"doors",icon:"mdi:door-open",title:e.doorsOpen.map(l=>ge(this.hass,l)).join(", "),text:e.doorsOpen.length===1?n("Is open"):n("Are open")});for(let l of Mt(this).filter(c=>c.on))i.push({k:"modes",uicon:l.icon||"mdi:account-switch-outline",title:l.label,text:n("Active")});i.push(...this.applianceItems(this.rooms.flatMap(l=>l.ents.appliances)));let r=pi(this);r&&i.unshift({k:"update",icon:"mdi:arrow-up-circle-outline",title:n("HaCasa Nova {v}",{v:String(r.to).replace(/^v/,"")}),text:n("update available \xB7 tap to see what's new"),tap:r.open});let a=this.editing("home"),s=a?[No(this,"home")]:this.applyPage("home",ot(this,e)).map(l=>l.tpl);return d`
      ${this.renderTitle(e.temp,n(this.pageCfg("home").title||this.config.home?.greeting||"")||ya(),"",this.tickerOn("home",i),d`${this.renderPills(e)}${Wr(this)}`,"home",this.renderWx(e.weather),e.hum)}
      ${a?Xo(this,"home"):m}
      <div class="strip" @pointerdown=${this._stripDown} @wheel=${this._stripWheel} @scroll=${this._stripScroll}>${s}</div>${this.stripFades()}
      ${s.length?m:d`<div class="empty">${n("No cards: assign entities to areas in Home Assistant.")}</div>`}
      ${a?Go(this,"home"):m}
      <div class=${T({banner:!0,show:e.motion.length>0&&!a})}><img class="ico" src=${ie("motion")} alt="">${n("Motion in {rooms}",{rooms:e.motion.map(l=>yi(l.name)).join(", ")})}</div>`}roomCards(e,i=!1){let o=this.roomAllCards(e);if(i)return o;let r=e.ents,a=this.pageCfg(e.id),s=new Set([...a.add||[],...a.keep||[]]),l=p=>!He(p),c=new Set([...r.lights.filter(l),...r.switches.filter(l),...r.motion.filter(l)].map(p=>p.id));for(let p of r.strips)p.switches.some(l)&&c.add(p.id);for(let p of r.appliances)p.power&&!p.op&&!He(p.power)&&c.add(p.id);return o.filter(p=>c.has(p.key)||s.has(p.key)||(p.alias||[]).some(u=>s.has(u))||p.key.startsWith("group:")||p.key.startsWith("graph:")||p.key.startsWith("tpl")||p.key.includes(".")&&r.all.some(u=>u.id===p.key&&u.added))}roomAllCards(e){let i=e.ents,o=c=>this.visible(c),r=c=>J(this,c),a=c=>N(this,c.id).name||Ee(this.hass,c.device),s=[],l=(c,p,u,h=null)=>c.forEach(f=>s.push({key:f.id,label:p(f),tpl:u(f),alias:h?h(f):void 0}));if(l(o(i.lights),r,c=>oo(this,c)),l(o(i.climate),r,c=>oi(this,c.state,ge(this.hass,c))),l(o(i.media),r,c=>ro(this,c)),l(o(i.covers),r,c=>so(this,c)),l(o(i.strips),a,c=>Ir(this,c),c=>c.switches.map(p=>p.id)),l(o(i.fans),r,c=>lo(this,c)),l(o(i.locks),r,c=>co(this,c)),l(o(i.vacuums),r,c=>po(this,c)),l(o(i.humidifiers),r,c=>uo(this,c)),l(o(i.appliances),a,c=>Pr(this,c),c=>[c.key,c.switch?.id,c.power?.id,c.op?.id].filter(Boolean)),(this.config.templates||[]).filter(c=>(c.room===e.id||c.room===e.slug)&&!pn(this,c.id,c.visible,c.visibleInvert)).forEach((c,p)=>s.push({key:c.id,label:c.name||n("Template"),tpl:ai(this,c,p)})),(this.config.groups||[]).filter(c=>(c.room===e.id||c.room===e.slug)&&c.members?.length).forEach(c=>s.push({key:"group:"+c.id,label:c.name||n("Group"),tpl:_o(this,c)})),(this.config.graphs||[]).filter(c=>(c.room===e.id||c.room===e.slug)&&c.entity).forEach(c=>s.push({key:"graph:"+c.id,label:c.name||n("Graph"),tpl:Jn(this,c)})),o(i.scenes).length&&s.push({key:"scenes",label:n("Scenes"),tpl:Lr(this,o(i.scenes))}),i.lights.length&&!this.config.noPresets&&s.push({key:"presets",label:n("Light scenes"),tpl:Ur(this,e)}),l(o(i.cameras),r,c=>fo(this,c)),l(o(i.switches),r,c=>ao(this,c)),l(o(i.doors),r,c=>Tt(this,c,"door")),l(o(i.windows),r,c=>Tt(this,c,"window")),l(o(i.motion),r,c=>Tt(this,c,"motion")),l(o(i.other),r,c=>Tt(this,c,"binary")),l(o(i.values),r,c=>vo(this,c)),i.air.length&&s.push({key:"air",label:n("Air quality"),tpl:cr(this,e)}),!this._noAdded){for(let c of this.pageCfg(e.id).add||[])if(!c.includes(".")&&!s.some(p=>p.key===c)){let p=yo(this,c,e.id);p&&s.push({key:c,label:p.label,tpl:p.tpl})}}return s}safePopup(){try{return Hs(this,this.popup)}catch(e){return console.warn("[ydkn-dashboard] popup closed after a render error",this.popup?.type,e),setTimeout(()=>{this.popup=null},0),m}}startEdit(e){this.edit=!0,this.editKey=e,this.editOrder=null,this.editDrag=null,this.popup=null,this.drawer=!1,this.searchOpen=!1}stopEdit(){this.edit=!1,this.editOrder=null,this.editDrag=null}editing(e){return!!this.edit&&this.editKey===e&&!this.settings}async setHidden(e,i,o){let r=this.pageCfg(e),a=r.hidden||[];await this.savePage(e,{...r,hidden:o?[...new Set([...a,i])]:a.filter(s=>s!==i)})}async saveOrder(){if(!this.editOrder)return;let e=this.pageCfg(this.editKey);await this.savePage(this.editKey,{...e,order:this.editOrder})}openCardForm(e){if(e.startsWith("device:")){let r=e.slice(7),a=this.rooms.flatMap(l=>l.ents.appliances).find(l=>l.device===r),s=this.rooms.flatMap(l=>l.ents.strips).find(l=>l.device===r);a?this.popup={type:"appliance",a,form:!0}:s&&(this.popup={type:"strip",st:s,form:!0});return}let i=this.hass.states[e];if(!i){this.popup={type:"cardcfg",key:e,form:!0};return}let o=this.rooms.find(r=>r.ents.all.some(a=>a.id===e));Lo(this,i,o?{e:o.ents.all.find(r=>r.id===e),r:o}:null),this.popup&&(this.popup={...this.popup,form:!0,menu:!1})}renderRoom(e){let i=e.ents,o=[];for(let s of[...i.doors,...i.windows].filter(l=>I(l.state)))o.push({k:"doors",icon:"mdi:door-open",title:ge(this.hass,s),text:n("Is open")});for(let s of i.media.filter(l=>l.state?.state==="playing"))o.push({k:"media",icon:"mdi:play",title:ge(this.hass,s),text:n("Playing {title}",{title:s.state.attributes.media_title||s.state.attributes.app_name||""})});o.push(...this.applianceItems(i.appliances));for(let s of i.battery.filter(l=>+l.state?.state<=(this.config.home?.lowBattery??20)))o.push({k:"battery",icon:"mdi:battery-20",title:ge(this.hass,s),text:n("Battery {n}%",{n:s.state.state})});i.lights.length&&o.push({k:"lights",icon:"mdi:lightbulb-outline",title:n("Lights"),text:e.lightsOn?n("{n} of {m} on",{n:e.lightsOn,m:i.lights.length}):n("All off")}),e.motion&&o.push({k:"motion",icon:"mdi:motion-sensor",title:n("Motion"),text:e.motionOn?n("Now"):W(e.motion.last_changed)});let r=this.editing(e.id),a=r?[No(this,e.id)]:this.applyPage(e.id,this.roomCards(e)).map(s=>s.tpl);return d`
      ${this.renderTitle(e.temp,e.name,"",this.tickerOn(e.id,o),this.renderPills(null,e.id),e.id,m,e.hum)}
      ${r?Xo(this,e.id):m}
      <div class="strip" @pointerdown=${this._stripDown} @wheel=${this._stripWheel} @scroll=${this._stripScroll}>${a}</div>${this.stripFades()}
      ${a.length?m:d`<div class="empty">${n("No devices in this room.")}</div>`}
      ${r?Go(this,e.id):m}
      <div class=${T({banner:!0,show:e.motionOn&&!r})}><img class="ico" src=${ie("motion")} alt="">${n("Motion in the {room}",{room:yi(e.name)})}</div>`}};_t(kn,"styles",Cs),_t(kn,"properties",{hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},config:{state:!0},popup:{state:!0},drawer:{state:!0},edit:{state:!0},editKey:{state:!0},editOrder:{state:!0},editDrag:{state:!0},iconPick:{state:!0},tick:{state:!0},now:{state:!0},draft:{state:!0},saved:{state:!0},ghLatest:{state:!0},stab:{state:!0},attFilter:{state:!0},search:{state:!0},sysInfo:{state:!0},netHist:{state:!0},battEta:{state:!0},notifications:{state:!0},idle:{state:!0},toast:{state:!0},events:{state:!0},templates:{state:!0},navFloor:{state:!0},searchOpen:{state:!0},wx:{state:!0},stripScrolled:{state:!0},lightHist:{state:!0},climateHist:{state:!0},plugHist:{state:!0},plugTimers:{state:!0},sensFilter:{state:!0},sensGroup:{state:!0},pageFilter:{state:!0},pageGroup:{state:!0},energyHist:{state:!0},graphHist:{state:!0},todo:{state:!0}});customElements.get(qe)||customElements.define(qe,kn);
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
lit-html/directive.js:
lit-html/async-directive.js:
lit-html/directives/unsafe-html.js:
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

lit-html/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
