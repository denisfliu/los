(()=>{var ia=o=>{throw TypeError(o)};var Qn=(o,e,t)=>e.has(o)||ia("Cannot "+t);var m=(o,e,t)=>(Qn(o,e,"read from private field"),t?t.call(o):e.get(o)),Ee=(o,e,t)=>e.has(o)?ia("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(o):e.set(o,t),te=(o,e,t,r)=>(Qn(o,e,"write to private field"),r?r.call(o,t):e.set(o,t),t),pe=(o,e,t)=>(Qn(o,e,"access private method"),t);var h=Object.freeze({prefix:"fluent",shadowRootMode:"open",registry:globalThis.customElements});var Yo={submit:"submit",reset:"reset",button:"button"};var aa=`${h.prefix}-button`;var _t=class{constructor(e,t,r=!1){this.evaluate=e,this.policy=t,this.isVolatile=r}};var oe;(function(o){o[o.needsArrayObservation=1101]="needsArrayObservation",o[o.onlySetDOMPolicyOnce=1201]="onlySetDOMPolicyOnce",o[o.bindingInnerHTMLRequiresTrustedTypes=1202]="bindingInnerHTMLRequiresTrustedTypes",o[o.twoWayBindingRequiresObservables=1203]="twoWayBindingRequiresObservables",o[o.hostBindingWithoutHost=1204]="hostBindingWithoutHost",o[o.unsupportedBindingBehavior=1205]="unsupportedBindingBehavior",o[o.directCallToHTMLTagNotAllowed=1206]="directCallToHTMLTagNotAllowed",o[o.onlySetTemplatePolicyOnce=1207]="onlySetTemplatePolicyOnce",o[o.cannotSetTemplatePolicyAfterCompilation=1208]="cannotSetTemplatePolicyAfterCompilation",o[o.blockedByDOMPolicy=1209]="blockedByDOMPolicy",o[o.invalidHydrationAttributeMarker=1210]="invalidHydrationAttributeMarker",o[o.duplicateRenderInstruction=1211]="duplicateRenderInstruction",o[o.missingElementDefinition=1401]="missingElementDefinition",o[o.noRegistrationForContext=1501]="noRegistrationForContext",o[o.noFactoryForResolver=1502]="noFactoryForResolver",o[o.invalidResolverStrategy=1503]="invalidResolverStrategy",o[o.cannotAutoregisterDependency=1504]="cannotAutoregisterDependency",o[o.cannotResolveKey=1505]="cannotResolveKey",o[o.cannotConstructNativeFunction=1506]="cannotConstructNativeFunction",o[o.cannotJITRegisterNonConstructor=1507]="cannotJITRegisterNonConstructor",o[o.cannotJITRegisterIntrinsic=1508]="cannotJITRegisterIntrinsic",o[o.cannotJITRegisterInterface=1509]="cannotJITRegisterInterface",o[o.invalidResolver=1510]="invalidResolver",o[o.invalidKey=1511]="invalidKey",o[o.noDefaultResolver=1512]="noDefaultResolver",o[o.cyclicDependency=1513]="cyclicDependency",o[o.connectUpdateRequiresController=1514]="connectUpdateRequiresController"})(oe||(oe={}));var mt=o=>typeof o=="function",Oe=o=>typeof o=="string",sa=()=>{};var Mu=Object.create(null),me={warn(o,e){},error(o,e){return new Error(`Error ${o}`)},addMessages(o){Object.assign(Mu,o)}};var la=Object.freeze([]);function po(){let o=new Map;return Object.freeze({register(e){return o.has(e.type)?!1:(o.set(e.type,e),!0)},getByType(e){return o.get(e)},getForInstance(e){if(e!=null)return o.get(e.constructor)}})}function Vr(){let o=new WeakMap;return function(e){let t=o.get(e);if(t===void 0){let r=Reflect.getPrototypeOf(e);for(;t===void 0&&r!==null;)t=o.get(r),r=Reflect.getPrototypeOf(r);t=t===void 0?[]:t.slice(0),o.set(e,t)}return t}}function _e(o){o.prototype.toJSON=sa}var _r=class extends _t{createObserver(){return this}bind(e){return this.evaluate(e.source,e.context)}};_e(_r);function Wr(o,e){return new _r(o,e)}var ho=class{constructor(e,t){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.subject=e,this.sub1=t}has(e){return this.spillover===void 0?this.sub1===e||this.sub2===e:this.spillover.indexOf(e)!==-1}subscribe(e){let t=this.spillover;if(t===void 0){if(this.has(e))return;if(this.sub1===void 0){this.sub1=e;return}if(this.sub2===void 0){this.sub2=e;return}this.spillover=[this.sub1,this.sub2,e],this.sub1=void 0,this.sub2=void 0}else t.indexOf(e)===-1&&t.push(e)}unsubscribe(e){let t=this.spillover;if(t===void 0)this.sub1===e?this.sub1=void 0:this.sub2===e&&(this.sub2=void 0);else{let r=t.indexOf(e);r!==-1&&t.splice(r,1)}}notify(e){let t=this.spillover,r=this.subject;if(t===void 0){let n=this.sub1,i=this.sub2;n!==void 0&&n.handleChange(r,e),i!==void 0&&i.handleChange(r,e)}else for(let n=0,i=t.length;n<i;++n)t[n].handleChange(r,e)}},fo=class{constructor(e){this.subscribers={},this.subjectSubscribers=null,this.subject=e}notify(e){var t,r;(t=this.subscribers[e])===null||t===void 0||t.notify(e),(r=this.subjectSubscribers)===null||r===void 0||r.notify(e)}subscribe(e,t){var r,n;let i;t?i=(r=this.subscribers[t])!==null&&r!==void 0?r:this.subscribers[t]=new ho(this.subject):i=(n=this.subjectSubscribers)!==null&&n!==void 0?n:this.subjectSubscribers=new ho(this.subject),i.subscribe(e)}unsubscribe(e,t){var r,n;t?(r=this.subscribers[t])===null||r===void 0||r.unsubscribe(e):(n=this.subjectSubscribers)===null||n===void 0||n.unsubscribe(e)}};var bt=[],Jn=[],Ru=globalThis.requestAnimationFrame,ei=!0;function Vu(){if(Jn.length)throw Jn.shift()}function _u(o){try{o.call()}catch(e){if(ei)Jn.push(e),setTimeout(Vu,0);else throw bt.length=0,e}}function Zn(){let e=0;for(;e<bt.length;)if(_u(bt[e]),e++,e>1024){for(let t=0,r=bt.length-e;t<r;t++)bt[t]=bt[t+e];bt.length-=e,e=0}bt.length=0}function ca(o){bt.push(o),bt.length<2&&(ei?Ru(Zn):Zn())}var z=Object.freeze({enqueue:ca,next:()=>new Promise(ca),process:Zn,setMode:o=>ei=o});var Wt=Object.freeze({unknown:void 0,coupled:1}),x=(()=>{let o=z.enqueue,e=/(:|&&|\|\||if|\?\.)/,t=new WeakMap,r,n=f=>{throw me.error(oe.needsArrayObservation)};function i(f){var u;let S=(u=f.$fastController)!==null&&u!==void 0?u:t.get(f);return S===void 0&&(Array.isArray(f)?S=n(f):t.set(f,S=new fo(f))),S}let s=Vr();class d{constructor(u){this.name=u,this.field=`_${u}`,this.callback=`${u}Changed`}getValue(u){return r!==void 0&&r.watch(u,this.name),u[this.field]}setValue(u,S){let C=this.field,E=u[C];if(E!==S){u[C]=S;let X=u[this.callback];mt(X)&&X.call(u,E,S),i(u).notify(this.name)}}}class p extends ho{constructor(u,S,C=!1){super(u,S),this.expression=u,this.isVolatileBinding=C,this.needsRefresh=!0,this.needsQueue=!0,this.isAsync=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}setMode(u){this.isAsync=this.needsQueue=u}bind(u){let S=this.observe(u.source,u.context);return!u.isBound&&this.requiresUnbind(u)&&u.onUnbind(this),S}requiresUnbind(u){return u.sourceLifetime!==Wt.coupled||this.first!==this.last||this.first.propertySource!==u.source}unbind(u){this.dispose()}observe(u,S){this.needsRefresh&&this.last!==null&&this.dispose();let C=r;r=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;let E;try{E=this.expression(u,S)}finally{r=C}return E}disconnect(){this.dispose()}dispose(){if(this.last!==null){let u=this.first;for(;u!==void 0;)u.notifier.unsubscribe(this,u.propertyName),u=u.next;this.last=null,this.needsRefresh=this.needsQueue=this.isAsync}}watch(u,S){let C=this.last,E=i(u),X=C===null?this.first:{};if(X.propertySource=u,X.propertyName=S,X.notifier=E,E.subscribe(this,S),C!==null){if(!this.needsRefresh){let Ve;r=void 0,Ve=C.propertySource[C.propertyName],r=this,u===Ve&&(this.needsRefresh=!0)}C.next=X}this.last=X}handleChange(){this.needsQueue?(this.needsQueue=!1,o(this)):this.isAsync||this.call()}call(){this.last!==null&&(this.needsQueue=this.isAsync,this.notify(this))}*records(){let u=this.first;for(;u!==void 0;)yield u,u=u.next}}return _e(p),Object.freeze({setArrayObserverFactory(f){n=f},getNotifier:i,track(f,u){r&&r.watch(f,u)},trackVolatile(){r&&(r.needsRefresh=!0)},notify(f,u){i(f).notify(u)},defineProperty(f,u){Oe(u)&&(u=new d(u)),s(f).push(u),Reflect.defineProperty(f,u.name,{enumerable:!0,get(){return u.getValue(this)},set(S){u.setValue(this,S)}})},getAccessors:s,binding(f,u,S=this.isVolatileBinding(f)){return new p(f,u,S)},isVolatileBinding(f){return e.test(f.toString())}})})();function v(o,e){x.defineProperty(o,e)}var da=(()=>{let o=null;return{get(){return o},set(e){o=e}}})(),Ft=Object.freeze({default:{index:0,length:0,get event(){return Ft.getEvent()},eventDetail(){return this.event.detail},eventTarget(){return this.event.target}},getEvent(){return da.get()},setEvent(o){da.set(o)}});var ti=class extends _t{createObserver(e){return x.binding(this.evaluate,e,this.isVolatile)}};function jr(o,e,t=x.isVolatileBinding(o)){return new ti(o,e,t)}var j=Object.freeze({none:0,attribute:1,booleanAttribute:2,property:3,content:4,tokenList:5,event:6});var Wu=/^[\u0000-\u0020\u007F]+|[\u0000-\u0020\u007F]+$/g,ju=/[\u0000-\u0020\u007F]+/g,Xu=/^(?:javascript|vbscript|data):/;function oi(o){return o.replace(Wu,"")}function Gu(o){try{return decodeURIComponent(o)}catch{return o}}function Uu(o){let e=oi(o);for(let t=0;t<3;++t){let r=Gu(e);if(r===e)break;e=oi(r)}return e=e.replace(ju,"").toLowerCase(),Xu.test(e)}function qu(o){let e=oi(o);return Uu(e)?"":e}function Pt(o,e,t,r){return(n,i,s,...d)=>{s!=null&&(s=qu(`${s}`)),r(n,i,s,...d)}}function g(o,e,t,r){throw me.error(oe.blockedByDOMPolicy,{aspectName:t,tagName:o??"text"})}var Ku={"a.href":Pt,"area.href":Pt,"embed.src":g,"form.action":Pt,"frame.src":Pt,"iframe.src":Pt,"iframe.srcdoc":g,"link.href":g,"object.data":g,"script.src":g,"script.text":g},Yu={"button.formaction":Pt,"input.formaction":Pt,"object.codebase":g},Qu={"button.formAction":Pt,"input.formAction":Pt,"object.codeBase":g,"script.innerText":g,"script.textContent":g,"style.innerText":g,"style.textContent":g};function Ju(o,e,t){var r;let n=e===j.attribute?Yu:e===j.property?Qu:void 0;if(n){let i=`${o}.${t}`;return(r=n[i])!==null&&r!==void 0?r:Ku[i]}}var Zu={onabort:g,onauxclick:g,onbeforeinput:g,onbeforematch:g,onblur:g,oncancel:g,oncanplay:g,oncanplaythrough:g,onchange:g,onclick:g,onclose:g,oncontextlost:g,oncontextmenu:g,oncontextrestored:g,oncopy:g,oncuechange:g,oncut:g,ondblclick:g,ondrag:g,ondragend:g,ondragenter:g,ondragleave:g,ondragover:g,ondragstart:g,ondrop:g,ondurationchange:g,onemptied:g,onended:g,onerror:g,onfocus:g,onformdata:g,oninput:g,oninvalid:g,onkeydown:g,onkeypress:g,onkeyup:g,onload:g,onloadeddata:g,onloadedmetadata:g,onloadstart:g,onmousedown:g,onmouseenter:g,onmouseleave:g,onmousemove:g,onmouseout:g,onmouseover:g,onmouseup:g,onpaste:g,onpause:g,onplay:g,onplaying:g,onprogress:g,onratechange:g,onreset:g,onresize:g,onscroll:g,onsecuritypolicyviolation:g,onseeked:g,onseeking:g,onselect:g,onslotchange:g,onstalled:g,onsubmit:g,onsuspend:g,ontimeupdate:g,ontoggle:g,onvolumechange:g,onwaiting:g,onwebkitanimationend:g,onwebkitanimationiteration:g,onwebkitanimationstart:g,onwebkittransitionend:g,onwheel:g};function ep(o,e){if(o===j.property&&e==="innerHTML")return g;if(o===j.attribute||o===j.property||o===j.event)return Zu[e]}function ua(o,e,t,r){var n;let i=(n=Ju((o??"").toLowerCase(),e,t))!==null&&n!==void 0?n:ep(e,t);return i?i(o,e,t,r):r}var pa=o=>o,tp=globalThis.trustedTypes?globalThis.trustedTypes.createPolicy("fast-html",{createHTML:pa}):{createHTML:pa},ha=Object.freeze({createHTML(o){return tp.createHTML(o)},protect:ua}),ri=ha,Ct=Object.freeze({get policy(){return ri},setPolicy(o){if(ri!==ha)throw me.error(oe.onlySetDOMPolicyOnce);ri=o},setAttribute(o,e,t){t==null?o.removeAttribute(e):o.setAttribute(e,t)},setBooleanAttribute(o,e,t){t?o.setAttribute(e,""):o.removeAttribute(e)}});var ni="boolean",fa="reflect",go=Object.freeze({locate:Vr()}),ma={toView(o){return o?"":null},fromView(o){return!!o}};function ga(o){if(o==null)return null;let e=o*1;return isNaN(e)?null:e}var vt={toView(o){let e=ga(o);return e&&e.toString()},fromView:ga},Qo=class o{constructor(e,t,r=t.toLowerCase(),n=fa,i){this.guards=new Set,this.Owner=e,this.name=t,this.attribute=r,this.mode=n,this.converter=i,this.fieldName=`_${t}`,this.callbackName=`${t}Changed`,this.hasCallback=this.callbackName in e.prototype,n===ni&&i===void 0&&(this.converter=ma)}setValue(e,t){let r=e[this.fieldName],n=this.converter;n!==void 0&&(t=n.fromView(t)),r!==t&&(e[this.fieldName]=t,this.tryReflectToAttribute(e),this.hasCallback&&e[this.callbackName](r,t),e.$fastController.notify(this.name))}getValue(e){return x.track(e,this.name),e[this.fieldName]}onAttributeChangedCallback(e,t){this.guards.has(e)||(this.guards.add(e),this.mode===ni?this.setValue(e,t!==null):this.setValue(e,t),this.guards.delete(e))}tryReflectToAttribute(e){let t=this.mode,r=this.guards;r.has(e)||t==="fromView"||z.enqueue(()=>{r.add(e);let n=e[this.fieldName];switch(t){case fa:{let i=this.converter;Ct.setAttribute(e,this.attribute,i!==void 0?i.toView(n):n);break}case ni:Ct.setBooleanAttribute(e,this.attribute,n);break}r.delete(e)})}static collect(e,...t){let r=[];t.push(go.locate(e));for(let n=0,i=t.length;n<i;++n){let s=t[n];if(s!==void 0)for(let d=0,p=s.length;d<p;++d){let f=s[d];Oe(f)?r.push(new o(e,f)):r.push(new o(e,f.property,f.attribute,f.mode,f.converter))}}return r}};function l(o,e){let t;function r(n,i){arguments.length>1&&(t.property=i),go.locate(n.constructor).push(t)}if(arguments.length>1){t={},r(o,e);return}return t=o===void 0?{}:o,r}var ii;function ba(o){return o.reduce((e,t)=>(t instanceof We?e.push(...ba(t.styles)):e.push(t),e),[])}var We=class o{get strategy(){return this._strategy===null&&(ii||o.setDefaultStrategy(o.supportsAdoptedStyleSheets?op():np()),this.withStrategy(ii)),this._strategy}constructor(e){this.styles=e,this.targets=new WeakSet,this._strategy=null}addStylesTo(e){this.strategy.addStylesTo(e),this.targets.add(e)}removeStylesFrom(e){this.strategy.removeStylesFrom(e),this.targets.delete(e)}isAttachedTo(e){return this.targets.has(e)}withStrategy(e){return this._strategy=new e(ba(this.styles)),this}static setDefaultStrategy(e){ii=e}static normalize(e){return e===void 0?void 0:Array.isArray(e)?new o(e):e instanceof o?e:new o([e])}};We.supportsAdoptedStyleSheets=Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype;function op(){let o=new Map;return class{constructor(t){this.sheets=t.map(r=>{if(r instanceof CSSStyleSheet)return r;let n=o.get(r);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(r),o.set(r,n)),n})}addStylesTo(t){let r=t;r.adoptedStyleSheets=[...r.adoptedStyleSheets,...this.sheets]}removeStylesFrom(t){let r=t;r.adoptedStyleSheets=r.adoptedStyleSheets.filter(n=>this.sheets.indexOf(n)===-1)}}}var rp=0;function np(){return class{constructor(e){this.styles=e,this.styleClass=`fast-${++rp}`}addStylesTo(e){let t=e===document?document.body:e;for(let r=0;r<this.styles.length;r++){let n=document.createElement("style");n.innerHTML=this.styles[r],n.className=this.styleClass,t.append(n)}}removeStylesFrom(e){let t=e===document?document.body:e,r=t.querySelectorAll(`.${this.styleClass}`);for(let n=0,i=r.length;n<i;++n)t.removeChild(r[n])}}}var ai={define(o,e,t,r,n){r.define(o,e,t)}};var ip={},va=new WeakMap,si=po(),Xr=new WeakMap,xa=new WeakMap,mo=Object.freeze({register(o){if(!si.register(o))return!1;let e=ka(o.registry);return Object.prototype.hasOwnProperty.call(e,o.name)||x.defineProperty(e,o.name),e[o.name]=o.type,!0},getByType:si.getByType,getForInstance:si.getForInstance,whenRegistered:ap});function ka(o=customElements){if(o===customElements)return ip;let e=va.get(o);return e||(e={},va.set(o,e)),e}function ya(o){return o===void 0?void 0:mo.getByType(o)}function ap(o,e=customElements){let t=ka(e);Object.prototype.hasOwnProperty.call(t,o)||x.defineProperty(t,o);let r=ya(t[o]);return r!==void 0?Promise.resolve(r):new Promise(n=>{let i=x.getNotifier(t),s={handleChange:()=>{let d=ya(t[o]);d!==void 0&&(i.unsubscribe(s,o),n(d))}};i.subscribe(s,o)})}function Sa(o,e){if(xa.has(e))return!1;let t=Xr.get(o),r=t===void 0;t===void 0&&(t=new Set,Xr.set(o,t));let n=new WeakRef(e);return t.add(n),xa.set(e,n),r}function Ba(o,e){let t=Xr.get(o);if(t!==void 0){Xr.delete(o);for(let r of t){let n=r.deref();n!==void 0&&e(n)}}}var $a={mode:"open"},wa={},Na=new Set,Ur=new WeakMap,Gr=new WeakMap,Zt=new WeakMap,Fa=new WeakMap,sp=new WeakMap;function lp(o){return mt(o)}function cp(o){return typeof o?.then=="function"}function Pa(o,e){if(Gr.delete(o),o.template===void 0&&e!==void 0&&(o.template=e),o.template!==void 0)return Zt.delete(o),Ur.delete(o),o.template}function li(o,e=o.registry,t){if(!t?.length)return;let r=o,n=Fa.get(r);if(!n?.has(e)){n===void 0&&(n=new WeakSet,Fa.set(r,n)),n.add(e);for(let i of t)i(o)}}function qr(o){var e;return(e=sp.get(o))!==null&&e!==void 0?e:null}function ci(o){if(o.template!==void 0)return Zt.delete(o),o.template;let e=Gr.get(o);if(e)return e;let t=Ur.get(o);if(!t)return;Zt.delete(o);let r;try{r=t(o)}catch(n){throw Zt.set(o,n),n}if(cp(r)){let n=Promise.resolve(r).then(i=>Pa(o,i)).catch(i=>{throw Gr.delete(o),Zt.set(o,i),i});return Gr.set(o,n),n}return Pa(o,r)}function dp(o,e){let t=o;if(e===void 0){Zt.delete(t);return}Zt.set(t,e)}var lt=class o{get isDefined(){return this.platformDefined}constructor(e,t=e.definition){var r;this.platformDefined=!1,Oe(t)&&(t={name:t}),this.type=e,this.name=t.name,this.registry=(r=t.registry)!==null&&r!==void 0?r:customElements,lp(t.template)?Ur.set(this,t.template):this.template=t.template;let n=e.prototype,i=Qo.collect(e,t.attributes),s=new Array(i.length),d={},p={};for(let f=0,u=i.length;f<u;++f){let S=i[f];s[f]=S.attribute,d[S.name]=S,p[S.attribute]=S,x.defineProperty(n,S)}Reflect.defineProperty(e,"observedAttributes",{value:s,enumerable:!0}),this.attributes=i,this.propertyLookup=d,this.attributeLookup=p,this.shadowOptions=t.shadowOptions===void 0?$a:t.shadowOptions===null?void 0:Object.assign(Object.assign({},$a),t.shadowOptions),this.elementOptions=t.elementOptions===void 0?wa:Object.assign(Object.assign({},wa),t.elementOptions),this.styles=We.normalize(t.styles),this.schema=t.schema,mo.register(this)}define(e=this.registry,t){let r=this.type;if(!e.get(this.name)){if(li(this,e,t),this.template===void 0&&Ur.has(this))return Promise.resolve().then(()=>ci(this)).then(i=>{if(i!==void 0&&!e.get(this.name)){let s=this.platformDefined;this.platformDefined=!0,ai.define(this.name,r,this.elementOptions,e,s)}}).catch(i=>{dp(this,i),x.notify(this,"template")}),this;let n=this.platformDefined;this.platformDefined=!0,ai.define(this.name,r,this.elementOptions,e,n)}return this}static compose(e,t){let r=Na.has(e)||mo.getByType(e)?new o(class extends e{},t):new o(e,t);return Promise.resolve(r)}static registerBaseType(e){Na.add(e)}};lt.getByType=mo.getByType;lt.getForInstance=mo.getForInstance;x.defineProperty(lt.prototype,"template");var up={bubbles:!0,composed:!0,cancelable:!0},di="isConnected",Ta=new WeakMap,ui=Symbol("fast-late-attribute-observer");function Kr(o){var e,t;return(t=(e=o.shadowRoot)!==null&&e!==void 0?e:Ta.get(o))!==null&&t!==void 0?t:null}var Ca,je;(function(o){o[o.connecting=0]="connecting",o[o.connected=1]="connected",o[o.disconnecting=2]="disconnecting",o[o.disconnected=3]="disconnected"})(je||(je={}));var jt=class o{get isConnected(){return x.track(this,di),this.stage===je.connected}get context(){var e,t;return(t=(e=this.view)===null||e===void 0?void 0:e.context)!==null&&t!==void 0?t:Ft.default}get isBound(){var e,t;return(t=(e=this.view)===null||e===void 0?void 0:e.isBound)!==null&&t!==void 0?t:!1}get sourceLifetime(){var e;return(e=this.view)===null||e===void 0?void 0:e.sourceLifetime}get template(){var e;if(this._template===null){let t=this.definition;this.source.resolveTemplate?this._template=this.source.resolveTemplate():t.template&&(this._template=(e=t.template)!==null&&e!==void 0?e:null)}return this._template}set template(e){this._template!==e&&(this._template=e,this.needsInitialization||this.renderTemplate(e))}get shadowOptions(){return this._shadowRootOptions}set shadowOptions(e){if(this._shadowRootOptions===void 0&&e!==void 0){this._shadowRootOptions=e;let t=this.source.shadowRoot;t?this.hasExistingShadowRoot=!0:(t=this.source.attachShadow(e),e.mode==="closed"&&Ta.set(this.source,t))}}get mainStyles(){var e;if(this._mainStyles===null){let t=this.definition;this.source.resolveStyles?this._mainStyles=this.source.resolveStyles():t.styles&&(this._mainStyles=(e=t.styles)!==null&&e!==void 0?e:null)}return this._mainStyles}set mainStyles(e){this._mainStyles!==e&&(this._mainStyles!==null&&this.removeStyles(this._mainStyles),this._mainStyles=e,this.needsInitialization||this.addStyles(e))}constructor(e,t){this.boundObservables=null,this.needsInitialization=!0,this.hasExistingShadowRoot=!1,this.isPrerendered=new Promise(i=>{this._resolvePrerendered=i}),this.isHydrated=new Promise(i=>{this._resolveHydrated=i}),this._template=null,this.stage=je.disconnected,this.guardBehaviorConnection=!1,this.behaviors=null,this.behaviorsConnected=!1,this._mainStyles=null,this.$fastController=this,this.view=null,this._notifier=new fo(e),this.source=e,this.definition=t,this.shadowOptions=t.shadowOptions;let r=Reflect.getPrototypeOf(e),n=r===null?[]:x.getAccessors(r);if(n.length>0){let i=this.boundObservables=Object.create(null);for(let s=0,d=n.length;s<d;++s){let p=n[s].name,f=e[p];f!==void 0&&(delete e[p],i[p]=f)}Object.keys(i).length===0&&(this.boundObservables=null)}this.captureBoundObservables()}get subject(){return this._notifier.subject}notify(e){this._notifier.notify(e)}subscribe(e,t){this._notifier.subscribe(e,t)}unsubscribe(e,t){this._notifier.unsubscribe(e,t)}onUnbind(e){var t;(t=this.view)===null||t===void 0||t.onUnbind(e)}addBehavior(e){var t,r;let n=(t=this.behaviors)!==null&&t!==void 0?t:this.behaviors=new Map,i=(r=n.get(e))!==null&&r!==void 0?r:0;i===0?(n.set(e,1),e.addedCallback&&e.addedCallback(this),e.connectedCallback&&!this.guardBehaviorConnection&&(this.stage===je.connected||this.stage===je.connecting)&&e.connectedCallback(this)):n.set(e,i+1)}removeBehavior(e,t=!1){let r=this.behaviors;if(r===null)return;let n=r.get(e);n!==void 0&&(n===1||t?(r.delete(e),e.disconnectedCallback&&this.stage!==je.disconnected&&e.disconnectedCallback(this),e.removedCallback&&e.removedCallback(this)):r.set(e,n-1))}addStyles(e){var t;if(!e)return;let r=this.source;e instanceof HTMLElement?((t=Kr(r))!==null&&t!==void 0?t:this.source).append(e):e.isAttachedTo(r)||e.addStylesTo(r)}removeStyles(e){var t;if(!e)return;let r=this.source;e instanceof HTMLElement?((t=Kr(r))!==null&&t!==void 0?t:r).removeChild(e):e.isAttachedTo(r)&&e.removeStylesFrom(r)}connect(){this.stage===je.disconnected&&(this.stage=je.connecting,this.captureBoundObservables(),this.syncLateAttributes(),this.observeLateAttributes(),this.bindObservables(),this.connectBehaviors(),this.needsInitialization?(this.renderTemplate(this.template),this.addStyles(this.mainStyles),this.needsInitialization=!1):this.view!==null&&this.view.bind(this.source),this.stage=je.connected,x.notify(this,di))}bindObservables(){if(this.boundObservables!==null){let e=this.source,t=this.boundObservables,r=Object.keys(t);for(let n=0,i=r.length;n<i;++n){let s=r[n];e[s]=t[s]}this.boundObservables=null}}captureBoundObservables(){let e=this.source,t=Object.getOwnPropertyNames(e),r=i=>{let s=Reflect.getPrototypeOf(e);for(;s!==null;){let d=Reflect.getOwnPropertyDescriptor(s,i);if(d?.get||d?.set)return!0;s=Reflect.getPrototypeOf(s)}return!1},n=this.boundObservables;for(let i=0,s=t.length;i<s;++i){let p=t[i];if(!r(p))continue;let f=e[p];if(f===void 0){delete e[p];continue}delete e[p],(n??(n=this.boundObservables=Object.create(null)))[p]=f}}syncLateAttributes(){let e=qr(this.definition);if(e!==null)for(let t of Object.keys(e))this.source.hasAttribute(t)&&this.onAttributeChangedCallback(t,null,this.source.getAttribute(t))}observeLateAttributes(){let e=qr(this.definition);if(e===null)return;let t=this.source;t[ui]===void 0&&(t[ui]=new MutationObserver(r=>{let n=t.$fastController,i=qr(n.definition);if(i!==null)for(let s=0,d=r.length;s<d;++s){let p=r[s].attributeName;p===null||i[p]===void 0||n.onAttributeChangedCallback(p,null,t.getAttribute(p))}}),t[ui].observe(t,{attributes:!0,attributeFilter:Object.keys(e)}))}connectBehaviors(){if(this.behaviorsConnected===!1){let e=this.behaviors;if(e!==null){this.guardBehaviorConnection=!0;for(let t of e.keys())t.connectedCallback&&t.connectedCallback(this);this.guardBehaviorConnection=!1}this.behaviorsConnected=!0}}disconnectBehaviors(){if(this.behaviorsConnected===!0){let e=this.behaviors;if(e!==null)for(let t of e.keys())t.disconnectedCallback&&t.disconnectedCallback(this);this.behaviorsConnected=!1}}disconnect(){this.stage===je.connected&&(this.stage=je.disconnecting,x.notify(this,di),this.view!==null&&this.view.unbind(),this.disconnectBehaviors(),this.stage=je.disconnected)}onAttributeChangedCallback(e,t,r){let n=this.definition.attributeLookup[e];n!==void 0&&n.onAttributeChangedCallback(this.source,r)}emit(e,t,r){return this.stage===je.connected?this.source.dispatchEvent(new CustomEvent(e,Object.assign(Object.assign({detail:t},up),r))):!1}renderTemplate(e){var t;let r=this.source,n=(t=Kr(r))!==null&&t!==void 0?t:r;if(this.view!==null)this.view.dispose(),this.view=null;else if((!this.needsInitialization||this.hasExistingShadowRoot)&&(!this.hasExistingShadowRoot||!this.needsInitialization))for(let i=n.firstChild;i!==null;i=n.firstChild)n.removeChild(i);if(e){let i=this.hasExistingShadowRoot&&this.needsInitialization,s=!1;i&&o.hydrationHook&&(s=o.hydrationHook(this,e,r,n)),s||this.renderClientSide(e,r,n),this._resolvePrerendered(i),this._resolveHydrated(s)}else this.needsInitialization&&(this._resolvePrerendered(!1),this._resolveHydrated(!1))}renderClientSide(e,t,r){if(this.hasExistingShadowRoot){for(let n=r.firstChild;n!==null;n=r.firstChild)r.removeChild(n);this.hasExistingShadowRoot=!1}this.view=e.render(t,r,t),this.view.sourceLifetime=Wt.coupled}static forCustomElement(e,t=!1){let r=e.$fastController;if(r!==void 0&&!t)return r;let n=lt.getForInstance(e);if(n===void 0)throw me.error(oe.missingElementDefinition);if(n.template===void 0&&Sa(n,e)){let i=x.getNotifier(n),s={handleChange:()=>{i.unsubscribe(s,"template"),Ba(n,d=>{let p=d;o.forCustomElement(p,!0),p.isConnected&&p.$fastController.connect()})}};i.subscribe(s,"template")}return e.$fastController=new Ca(e,n)}static setStrategy(e){Ca=e}static installHydrationHook(e){o.hydrationHook=e}};jt.hydrationHook=null;_e(jt);jt.setStrategy(jt);function Yr(o){var e;return"adoptedStyleSheets"in o?o:(e=Kr(o))!==null&&e!==void 0?e:o.getRootNode()}var Qr=class o{constructor(e){let t=o.styleSheetCache;this.sheets=e.map(r=>{if(r instanceof CSSStyleSheet)return r;let n=t.get(r);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(r),t.set(r,n)),n})}addStylesTo(e){Ia(Yr(e),this.sheets)}removeStylesFrom(e){Ha(Yr(e),this.sheets)}};Qr.styleSheetCache=new Map;var pp=0,hp=()=>`fast-${++pp}`;function Aa(o){return o===document?document.body:o}var pi=class{constructor(e){this.styles=e,this.styleClass=hp()}addStylesTo(e){e=Aa(Yr(e));let t=this.styles,r=this.styleClass;for(let n=0;n<t.length;n++){let i=document.createElement("style");i.innerHTML=t[n],i.className=r,e.append(i)}}removeStylesFrom(e){e=Aa(Yr(e));let t=e.querySelectorAll(`.${this.styleClass}`);for(let r=0,n=t.length;r<n;++r)e.removeChild(t[r])}},Ia=(o,e)=>{o.adoptedStyleSheets=[...o.adoptedStyleSheets,...e]},Ha=(o,e)=>{o.adoptedStyleSheets=o.adoptedStyleSheets.filter(t=>e.indexOf(t)===-1)};if(We.supportsAdoptedStyleSheets){try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),Ia=(o,e)=>{o.adoptedStyleSheets.push(...e)},Ha=(o,e)=>{for(let t of e){let r=o.adoptedStyleSheets.indexOf(t);r!==-1&&o.adoptedStyleSheets.splice(r,1)}}}catch{}We.setDefaultStrategy(Qr)}else We.setDefaultStrategy(pi);function Ea(o){let e=class extends o{constructor(){super(),jt.forCustomElement(this)}$emit(t,r,n){return this.$fastController.emit(t,r,n)}connectedCallback(){this.$fastController.connect()}disconnectedCallback(){this.$fastController.disconnect()}attributeChangedCallback(t,r,n){this.$fastController.onAttributeChangedCallback(t,r,n)}};return lt.registerBaseType(e),e}function fp(o){return typeof o?.then=="function"}function gp(o,e,t){return Array.isArray(e)&&(t=e,e=void 0),(mt(o)?lt.compose(o,e):lt.compose(this,o)).then(n=>{li(n,n.registry,t);let i=ci(n);return fp(i)?i.then(()=>n.define().type):n.define().type})}function mp(o){return Ea(o)}var N=Object.assign(Ea(HTMLElement),{from:mp,define:gp});function xt(o,e,t){return Object.assign({},t,{get(){return x.trackVolatile(),t.get.apply(this)}})}var hi=po(),fi=Object.freeze({getForInstance:hi.getForInstance,getByType:hi.getByType,define(o){return hi.register({type:o}),o}});function Oa(o,e){let t=[],r="";for(let n=0,i=o.length-1;n<i;++n){r+=o[n];let s=e[n];fi.getForInstance(s)!==void 0&&(s=s.createCSS()),s instanceof We||s instanceof CSSStyleSheet?(r.trim()!==""&&(t.push(r),r=""),t.push(s)):r+=s}return r+=o[o.length-1],r.trim()!==""&&t.push(r),t}var b=((o,...e)=>new We(Oa(o,e))),Jr=class{constructor(e){this.value=e.length===0?"":e.length===1?e[0]:new We(e)}createCSS(){return this.value}};fi.define(Jr);b.partial=(o,...e)=>new Jr(Oa(o,e));var gi=`fast-${Math.random().toString(36).substring(2,8)}`,Zr=`${gi}{`,Jo=`}${gi}`,bp=Jo.length,vp=0,Zo=()=>`${gi}-${++vp}`,en=Object.freeze({interpolation:o=>`${Zr}${o}${Jo}`,attribute:o=>`${Zo()}="${Zr}${o}${Jo}"`,comment:o=>`<!--${Zr}${o}${Jo}-->`}),er=Object.freeze({parse(o,e){let t=o.split(Zr);if(t.length===1)return null;let r=[];for(let n=0,i=t.length;n<i;++n){let s=t[n],d=s.indexOf(Jo),p;if(d===-1)p=s;else{let f=s.substring(0,d);r.push(e[f]),p=s.substring(d+bp)}p!==""&&r.push(p)}return r}});var mi=po(),ze=Object.freeze({getForInstance:mi.getForInstance,getByType:mi.getByType,define(o,e){return e=e||{},e.type=o,mi.register(e),o},assignAspect(o,e){if(!e){o.aspectType=j.content;return}switch(o.sourceAspect=e,e[0]){case":":o.targetAspect=e.substring(1),o.aspectType=o.targetAspect==="classList"?j.tokenList:j.property;break;case"?":o.targetAspect=e.substring(1),o.aspectType=j.booleanAttribute;break;case"@":o.targetAspect=e.substring(1),o.aspectType=j.event;break;default:o.targetAspect=e,o.aspectType=j.attribute;break}}});var eo=class{constructor(e){this.options=e}createHTML(e){return en.attribute(e(this))}createBehavior(){return this}};_e(eo);var xp=o=>o.nodeType===1,to=o=>o?e=>e.nodeType===1&&e.matches(o):xp,tr=class extends eo{get id(){return this._id}set id(e){this._id=e,this._controllerProperty=`${e}-c`}bind(e){let t=e.targets[this.targetNodeId];t[this._controllerProperty]=e,this.updateTarget(e.source,this.computeNodes(t)),this.observe(t),e.onUnbind(this)}unbind(e){let t=e.targets[this.targetNodeId];this.updateTarget(e.source,la),this.disconnect(t),t[this._controllerProperty]=null}getSource(e){return e[this._controllerProperty].source}updateTarget(e,t){e[this.options.property]=t}computeNodes(e){let t=this.getNodes(e);return"filter"in this.options&&(t=t.filter(this.options.filter)),t}};var yp=Symbol(),La=new WeakMap;function kp(o){let e=Object.freeze(Object.assign(Object.assign({},o),{[yp]:!0}));return La.set(e,e),e}function za(o){return o.nodeType===Node.COMMENT_NODE}function Da(o){let e=o.getAttribute("data-fe");if(e===null)return null;let t=e.trim();if(!/^\d+$/.test(t))throw me.error(oe.invalidHydrationAttributeMarker,{value:e});let r=parseInt(t,10);if(r<1)throw me.error(oe.invalidHydrationAttributeMarker,{value:e});return r}var bo=kp({attributeMarkerName:"data-fe",contentBindingStartMarker(){return"fe:b"},contentBindingEndMarker(){return"fe:/b"},repeatStartMarker(){return"fe:r"},repeatEndMarker(){return"fe:/r"},elementBoundaryStartMarker(){return"fe:e"},elementBoundaryEndMarker(){return"fe:/e"},parseAttributeBindingCount:Da,resolveAttributeBindings(o,e,t){let r=Da(o);return r!==null?{factoryIndices:Array.from({length:r},(i,s)=>e+s),nextFactoryPointer:e+r,cleanup:()=>o.removeAttribute("data-fe")}:null},resolveContentBinding(o,e,t){return o==="fe:b"?{factoryIndices:[e],nextFactoryPointer:e+1}:null},isContentBindingStartMarker(o){return o==="fe:b"},isContentBindingEndMarker(o){return o==="fe:/b"},isRepeatViewStartMarker(o){return o==="fe:r"},isRepeatViewEndMarker(o){return o==="fe:/r"},isElementBoundaryStartMarker(o){return za(o)&&o.data==="fe:e"},isElementBoundaryEndMarker(o){return za(o)&&o.data==="fe:/e"}}),Sp=La.get(bo);function Ma(){return Sp}var or=Symbol.for("fe-hydration");function tn(o){return o[or]===or}var Ra="unknown",Va="content following `<!--fe:b-->` content binding marker",_a="matching `<!--fe:/b-->` content binding close marker",Wa="matching `<!--fe:/e-->` element boundary close marker";function ja(o,e){let t=e?`: ${e}`:"";return`Hydration mismatch in <${o}>${t}. Install hydrationDebugger() from "@microsoft/fast-element/hydration.js" and pass it as enableHydration({ debugger: hydrationDebugger() }) for an "Expected / Received" report including the SSR HTML snippet.`}function bi(o){return`no more attribute bindings (template defines ${o})`}function Xa(o){return`no more content bindings (template defines ${o})`}function Ga(o,e){let t=(o??Ra).toLowerCase();return ja(t,e)}var Bp={formatBindingMismatch(o,e,t,r){return{message:Ga(r,void 0)}},formatStructuralError(o,e,t){return{message:Ga(e,t)}}},$p=Bp;function on(){return $p}function rn(o){var e;return o?(e=o.getRootNode().host)===null||e===void 0?void 0:e.nodeName:void 0}var vi,xi,fg=(vi=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(customElements),"define"))===null||vi===void 0?void 0:vi.value,gg=(xi=Object.getOwnPropertyDescriptor(Array.prototype,Symbol.iterator))===null||xi===void 0?void 0:xi.value,wp=new WeakMap;function Ua(o){return wp.get(Object.getPrototypeOf(o))===!0}function nn(o){return o.nodeType===8}function Np(o){return o.nodeType===3}function Ka(o){return nn(o)||Np(o)?o.data.length:o.childNodes.length}var Ya=133;function yi(o,e){let t=document.createRange();return t.setStart(o,0),t.setEnd(e,Ka(e)),t}function qa(o,e,t=o){let r=yi(o,e),n=r.startContainer===o?document.createTreeWalker(r.commonAncestorContainer,Ya):null,i=e.contains(t),s=!1;n!==null&&(n.currentNode=t);function d(p){if(n===null||!s&&p&&n.currentNode.contains(e))return null;let f=n.currentNode,u=p?n.nextSibling():n.nextNode();return s||!i||e.contains(u)?(u===e&&(i=!0),u):(n.currentNode=f,null)}return[d,()=>{if(n!==null&&!s&&(r.startContainer!==o||r.endContainer!==e||r.endOffset!==Ka(e)||n.currentNode!==o&&n.currentNode!==e&&!r.intersectsNode(n.currentNode))){let p=n.currentNode;n=document.createTreeWalker(n.root,n.whatToShow,{acceptNode:f=>r.comparePoint(f,0)===0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),n.currentNode=p,s=!0}}]}function Qa(o,e){let t=o.parentNode;if(t===null||t!==e.parentNode||o!==e&&!(o.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)){let[s,d]=qa(o,e);return[s,d,()=>{}]}let r=o,n=null;function i(s=!1){if(n!==null)return n[0](s);if(s&&r===e)return null;let d=r;do if(s){if(d===e)return null;d=d.nextSibling}else{let p=d;for(d=d.firstChild;d===null;){if(p===e)return null;if(d=p.nextSibling,p=p.parentNode,p===t||p===null)break}}while(d!==null&&!(Ya&1<<d.nodeType-1));return d!==null&&(r=d),d}return[i,()=>n?.[1](),()=>{n??(n=qa(o,e,r))}]}var rr=class extends Error{constructor(e,t,r,n,i){super(e),this.factories=t,this.node=r,this.expected=n,this.received=i}},Ja=Element.prototype.removeAttribute,Za=Element.prototype.getAttribute,Fp=Element.prototype.hasAttribute;function ts(o,e,t){let r=o;for(;r!==null;){let n=Object.getOwnPropertyDescriptor(r,e);if(n!==void 0)return n.value===t;r=Object.getPrototypeOf(r)}return!1}function es(o,e){return e?Fp.call(o,"is")||!ts(o,"removeAttribute",Ja):o.localName.includes("-")||o.hasAttribute("is")||"attributeChangedCallback"in o||o.removeAttribute!==Ja}function vo(o,e,t){let r=on().formatStructuralError(o,rn(o),t);throw new rr(r.message,e,o,r.expected,r.received)}function os(o,e,t){var r;let[n,i,s]=Qa(o,e),d={},p={},f=Ma(),u=f===bo;f!==bo&&s();let S=Ap(t),C=S,E=o;for(;E!==null;){switch(E.nodeType){case Node.ELEMENT_NODE:{let X=E,Ve=u&&X.localName.includes("-"),Rr=Ve&&Ua(X);if((Ve?!ts(X,"getAttribute",Za):X.getAttribute!==Za)&&s(),u){let qo=bo.parseAttributeBindingCount(X);if(qo!==null){qo>4294967295&&bo.resolveAttributeBindings(X,C,S);for(let Ko=0;Ko<qo;Ko++){let na=t[C++];na||vo(E,t,bi(t.length)),nr(na,E,d)}es(X,Rr)&&s(),X.removeAttribute("data-fe"),i()}break}let Nt=f.resolveAttributeBindings(X,C,S);if(Nt!==null){C=Nt.nextFactoryPointer;for(let qo of Nt.factoryIndices){let Ko=t[qo];Ko||vo(E,t,bi(t.length)),nr(Ko,E,d)}es(X,!1)&&s(),(r=Nt.cleanup)===null||r===void 0||r.call(Nt),i()}break}case 8:{let X=E.data;if(u?X==="fe:e":f.isElementBoundaryStartMarker(E))E.data="",Cp(n,t,E,f,u);else{let Ve;if(u){if(X!=="fe:b")break;Ve=C++}else{let Nt=f.resolveContentBinding(X,C,S);if(Nt===null)break;C=Nt.nextFactoryPointer,Ve=Nt.factoryIndices[0]}let Rr=t[Ve];Rr||vo(E,t,Xa(t.length)),Pp(E,n,Rr,t,d,p,f,u)}break}}E=n()}return{targets:d,boundaries:p}}function Pp(o,e,t,r,n,i,s,d){let p=e(!0);o.data="",p===null&&vo(o,r,Va);let f=p,u=0;for(;p!==null;){if(nn(p)){if(d?p.data==="fe:b":s.isContentBindingStartMarker(p.data))u++;else if(d?p.data==="fe:/b":s.isContentBindingEndMarker(p.data)){if(u===0)break;u--}}p=e(!0)}p===null&&vo(o,r,_a),p.data="",p!==f&&p.previousSibling!==null&&(i[t.targetNodeId]={first:f,last:p.previousSibling}),nr(t,p,n)}function Cp(o,e,t,r,n){let i=0,s=o(!0);for(;s!==null;){if(nn(s)){if(n?s.data==="fe:e":r.isElementBoundaryStartMarker(s))s.data="",i++;else if((n?s.data==="fe:/e":r.isElementBoundaryEndMarker(s))&&(s.data="",i--===0))return}s=o(!0)}vo(t,e,Wa)}function Ap(o){let e=0;for(;e<o.length&&o[e].targetNodeId==="h";)e++;return e}function nr(o,e,t){let r=o.targetNodeId;if(r===void 0)throw new Error("Factory could not be target to the node");t[r]=e}function xo(o,e){let t=o.parentNode,r=o,n;for(;r!==e;){if(n=r.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${e.getRootNode().host.nodeName}".`);t.removeChild(r),r=n}t.removeChild(e)}var ir=class{constructor(){this.index=0,this.length=0}get event(){return Ft.getEvent()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}eventDetail(){return this.event.detail}eventTarget(){return this.event.target}},oo=class extends ir{constructor(e,t,r){super(),this.fragment=e,this.factories=t,this.targets=r,this.behaviors=null,this.unbindables=[],this.source=null,this.isBound=!1,this.sourceLifetime=Wt.unknown,this._skipAttrUpdates=!1,this.isPrerendered=Promise.resolve(!1),this.isHydrated=Promise.resolve(!1),this.context=this,this.firstChild=e.firstChild,this.lastChild=e.lastChild}appendTo(e){e.appendChild(this.fragment)}insertBefore(e){if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let t=this.lastChild;if(e.previousSibling===t)return;let r=e.parentNode,n=this.firstChild,i;for(;n!==t;)i=n.nextSibling,r.insertBefore(n,e),n=i;r.insertBefore(t,e)}}remove(){let e=this.fragment,t=this.lastChild,r=this.firstChild,n;for(;r!==t;)n=r.nextSibling,e.appendChild(r),r=n;e.appendChild(t)}dispose(){xo(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}bind(e,t=this){if(this.source===e&&this.context===t)return;let r=this.behaviors;if(r===null){this.source=e,this.context=t,this.behaviors=r=new Array(this.factories.length);let n=this.factories;for(let i=0,s=n.length;i<s;++i){let d=n[i].createBehavior();d.bind(this),r[i]=d}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=t;for(let n=0,i=r.length;n<i;++n)r[n].bind(this)}this.isBound=!0}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}evaluateUnbindables(){let e=this.unbindables;for(let t=0,r=e.length;t<r;++t)e[t].unbind(this);e.length=0}static disposeContiguousBatch(e){if(e.length!==0){xo(e[0].firstChild,e[e.length-1].lastChild);for(let t=0,r=e.length;t<r;++t)e[t].unbind()}}};_e(oo);x.defineProperty(oo.prototype,"index");x.defineProperty(oo.prototype,"length");var rs,ro={unhydrated:"unhydrated",hydrating:"hydrating",hydrated:"hydrated"},ki=class extends Error{constructor(e,t,r,n,i,s){super(e),this.factory=t,this.fragment=r,this.templateString=n,this.expected=i,this.received=s}},Si=class extends ir{get hydrationStage(){return this._hydrationStage}get targets(){return this._targets}get bindingViewBoundaries(){return this._bindingViewBoundaries}constructor(e,t,r,n){super(),this.firstChild=e,this.lastChild=t,this.sourceTemplate=r,this.hostBindingTarget=n,this[rs]=or,this.context=this,this.source=null,this.isBound=!1,this.sourceLifetime=Wt.unknown,this.unbindables=[],this.fragment=null,this.behaviors=null,this._hydrationStage=ro.unhydrated,this._bindingViewBoundaries={},this._targets={},this.factories=r.compile().factories}insertBefore(e){if(this.fragment!==null)if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let t=this.lastChild;if(e.previousSibling===t)return;let r=e.parentNode,n=this.firstChild,i;for(;n!==t;)i=n.nextSibling,r.insertBefore(n,e),n=i;r.insertBefore(t,e)}}appendTo(e){this.fragment!==null&&e.appendChild(this.fragment)}remove(){let e=this.fragment||(this.fragment=document.createDocumentFragment()),t=this.lastChild,r=this.firstChild,n;for(;r!==t;){if(n=r.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${t.getRootNode().host.nodeName}".`);e.appendChild(r),r=n}e.appendChild(t)}bind(e,t=this){if(this.source===e&&this.context===t)return;this.hydrationStage!==ro.hydrated&&(this._hydrationStage=ro.hydrating);let r=this.behaviors;if(r===null){this.source=e,this.context=t;try{let{targets:i,boundaries:s}=os(this.firstChild,this.lastChild,this.factories);this._targets=i,this._bindingViewBoundaries=s}catch(i){if(i instanceof rr){let s=this.sourceTemplate.html;typeof s!="string"&&(s=s.innerHTML),i.templateString=s}throw i}this.behaviors=r=new Array(this.factories.length);let n=this.factories;for(let i=0,s=n.length;i<s;++i){let d=n[i];if(d.targetNodeId==="h"&&this.hostBindingTarget&&nr(d,this.hostBindingTarget,this._targets),d.targetNodeId in this.targets){let p=d.createBehavior();p.bind(this),r[i]=p}else{let p=this.sourceTemplate.html;typeof p!="string"&&(p=p.innerHTML);let f=yi(this.firstChild,this.lastChild).cloneContents(),u=on().formatBindingMismatch(d,this.firstChild,this.lastChild,rn(this.firstChild));throw new ki(u.message,d,f,p,u.expected,u.received)}}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=t;for(let n=0,i=r.length;n<i;++n)r[n].bind(this)}this.isBound=!0,this._hydrationStage=ro.hydrated}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}dispose(){xo(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}evaluateUnbindables(){let e=this.unbindables;for(let t=0,r=e.length;t<r;++t)e[t].unbind(this);e.length=0}};rs=or;_e(Si);function Tp(o){return o.create!==void 0}function ns(o,e){if(o.nodeType!==8){o.textContent=e;return}let t=o.$fastText;t!==void 0&&(t.textContent=e),e===""?t?.remove():(t===void 0&&(o.$fastText=t=document.createTextNode(e)),t.parentNode!==o.parentNode&&o.parentNode.insertBefore(t,o))}function Ip(o,e,t,r){if(t==null&&(t=""),Tp(t)){ns(o,"");let n=o.$fastView;if(n===void 0)if(tn(r)&&tn(t)&&r.bindingViewBoundaries[this.targetNodeId]!==void 0&&r.hydrationStage!==ro.hydrated){let i=r.bindingViewBoundaries[this.targetNodeId];n=t.hydrate(i.first,i.last)}else n=t.create();else o.$fastTemplate!==t&&(n.isComposed&&(n.remove(),n.unbind()),n=t.create());n.isComposed?n.needsBindOnly&&(n.needsBindOnly=!1,n.bind(r.source,r.context)):(n.isComposed=!0,n.bind(r.source,r.context),n.insertBefore(o),o.$fastView=n,o.$fastTemplate=t)}else{let n=o.$fastView;if(n!==void 0&&n.isComposed&&(n.isComposed=!1,n.remove(),n.needsBindOnly?n.needsBindOnly=!1:n.unbind()),n===void 0&&tn(r)&&r.hydrationStage!==ro.hydrated){let i=r.bindingViewBoundaries[this.targetNodeId];i!==void 0&&(o.nodeType===8&&i.first===i.last&&i.first.nodeType===3?o.$fastText=i.first:xo(i.first,i.last),delete r.bindingViewBoundaries[this.targetNodeId])}ns(o,t)}}function Hp(o,e,t){var r;let n=`${this.id}-t`,i=(r=o[n])!==null&&r!==void 0?r:o[n]={v:0,cv:Object.create(null)},s=i.cv,d=i.v,p=o[e];if(t!=null&&t.length){let f=t.split(/\s+/);for(let u=0,S=f.length;u<S;++u){let C=f[u];C!==""&&(s[C]=d,p.add(C))}}if(i.v=d+1,d!==0){d-=1;for(let f in s)s[f]===d&&p.remove(f)}}var Ep={[j.attribute]:Ct.setAttribute,[j.booleanAttribute]:Ct.setBooleanAttribute,[j.property]:(o,e,t)=>o[e]=t,[j.content]:Ip,[j.tokenList]:Hp,[j.event]:()=>{}},ct=class{constructor(e){this.updateTarget=null,this.aspectType=j.content,this.dataBinding=e}createHTML(e){return en.interpolation(e(this))}createBehavior(){var e;if(this.updateTarget===null){let t=Ep[this.aspectType],r=(e=this.dataBinding.policy)!==null&&e!==void 0?e:this.policy;if(!t)throw me.error(oe.unsupportedBindingBehavior);this.data=`${this.id}-d`,this.updateTarget=r.protect(this.targetTagName,this.aspectType,this.targetAspect,t)}return this}bind(e){var t;let r=e.targets[this.targetNodeId];switch(this.aspectType){case j.event:r[this.data]=e,r.addEventListener(this.targetAspect,this,this.dataBinding.options);break;case j.content:e.onUnbind(this);default:{let n=(t=r[this.data])!==null&&t!==void 0?t:r[this.data]=this.dataBinding.createObserver(this,this);n.target=r,n.controller=e;let i=n.bind(e);if(e._skipAttrUpdates&&(this.aspectType===j.attribute||this.aspectType===j.booleanAttribute))break;this.updateTarget(r,this.targetAspect,i,e);break}}}unbind(e){let r=e.targets[this.targetNodeId].$fastView;r!==void 0&&r.isComposed&&(r.unbind(),r.needsBindOnly=!0)}handleEvent(e){let t=e.currentTarget[this.data];if(t.isBound){Ft.setEvent(e);let r=this.dataBinding.evaluate(t.source,t.context);Ft.setEvent(null),r!==!0&&e.preventDefault()}}handleChange(e,t){let r=t.controller;if(!r.isBound)return;let n=t.target;this.updateTarget(n,this.targetAspect,t.bind(r),r)}};ze.define(ct,{aspected:!0});var ls=(o,e)=>`${o}.${e}`,is={},yt={index:0,node:null};function as(o){o.startsWith("fast-")||me.warn(oe.hostBindingWithoutHost,{name:o})}var Op=new Proxy(document.createElement("div"),{get(o,e){as(e);let t=Reflect.get(o,e);return mt(t)?t.bind(o):t},set(o,e,t){return as(e),Reflect.set(o,e,t)}}),Bi=class{constructor(e,t,r){this.fragment=e,this.directives=t,this.policy=r,this.proto=null,this.nodeIds=new Set,this.descriptors={},this.factories=[]}addFactory(e,t,r,n,i){var s,d;this.nodeIds.has(r)||(this.nodeIds.add(r),this.addTargetDescriptor(t,r,n)),e.id=(s=e.id)!==null&&s!==void 0?s:Zo(),e.targetNodeId=r,e.targetTagName=i,e.policy=(d=e.policy)!==null&&d!==void 0?d:this.policy,this.factories.push(e)}freeze(){return this.proto=Object.create(null,this.descriptors),this}addTargetDescriptor(e,t,r){let n=this.descriptors;if(t==="r"||t==="h"||n[t])return;if(!n[e]){let s=e.lastIndexOf("."),d=e.substring(0,s),p=parseInt(e.substring(s+1),10);this.addTargetDescriptor(d,e,p)}let i=is[t];if(!i){let s=`_${t}`;is[t]=i={get(){var d;return(d=this[s])!==null&&d!==void 0?d:this[s]=this[e].childNodes[r]}}}n[t]=i}createView(e){let t=this.fragment.cloneNode(!0),r=Object.create(this.proto);r.r=t,r.h=e??Op;for(let n of this.nodeIds)Reflect.get(r,n);return new oo(t,this.factories,r)}};function cs(o,e,t,r,n,i=!1){let s=t.attributes,d=o.directives;for(let p=0,f=s.length;p<f;++p){let u=s[p],S=u.value,C=er.parse(S,d),E=null;C===null?i&&(E=new ct(Wr(()=>S,o.policy)),ze.assignAspect(E,u.name)):E=an.aggregate(C,o.policy),E!==null&&(t.removeAttributeNode(u),p--,f--,o.addFactory(E,e,r,n,t.tagName))}}function zp(o,e,t,r,n){let i=er.parse(e.textContent,o.directives);if(i===null)return yt.node=e.nextSibling,yt.index=n+1,yt;let s,d=s=e;for(let p=0,f=i.length;p<f;++p){let u=i[p];if(p!==0&&(n++,r=ls(t,n),s=d.parentNode.insertBefore(document.createTextNode(""),d.nextSibling)),Oe(u))s.textContent=u;else{if(ze.assignAspect(u),u instanceof ct){let S=document.createComment("");s.parentNode.replaceChild(S,s),s=S}else s.textContent=" ";o.addFactory(u,t,r,n,null)}d=s}return yt.index=n+1,yt.node=d.nextSibling,yt}function ds(o,e,t){let r=0,n=e.firstChild;for(;n;){let i=Dp(o,t,n,r);n=i.node,r=i.index}}function Dp(o,e,t,r){let n=ls(e,r);switch(t.nodeType){case 1:cs(o,e,t,n,r),ds(o,t,n);break;case 3:return zp(o,t,e,n,r);case 8:{let i=er.parse(t.data,o.directives);i!==null&&o.addFactory(an.aggregate(i),e,n,r,null);break}}return yt.index=r+1,yt.node=t.nextSibling,yt}function Lp(o,e){if(!o||o.nodeType!==8&&o.nodeType!==3)return!1;let t=er.parse(o.data,e);return t!==null&&(o.nodeType===8||!Oe(t[0]))}var ss="TEMPLATE",an={compile(o,e,t=Ct.policy){let r;if(Oe(o)){r=document.createElement(ss),r.innerHTML=t.createHTML(o);let s=r.content.firstElementChild;s!==null&&s.tagName===ss&&(r=s)}else r=o;!r.content.firstChild&&!r.content.lastChild&&r.content.appendChild(document.createComment(""));let n=document.adoptNode(r.content),i=new Bi(n,e,t);return cs(i,"",r,"h",0,!0),(Lp(n.firstChild,e)||n.childNodes.length===1&&Object.keys(e).length>0)&&n.insertBefore(document.createComment(""),n.firstChild),ds(i,n,"r"),yt.node=null,i.freeze()},setDefaultStrategy(o){this.compile=o},aggregate(o,e=Ct.policy){if(o.length===1)return o[0];let t,r=!1,n,i=o.length,s=o.map(f=>Oe(f)?()=>f:(t=f.sourceAspect||t,r=r||f.dataBinding.isVolatile,n=n||f.dataBinding.policy,f.dataBinding.evaluate)),d=(f,u)=>{let S="";for(let C=0;C<i;++C)S+=s[C](f,u);return S},p=new ct(jr(d,n??e,r));return ze.assignAspect(p,t),p}};var ar=class extends eo{bind(e){e.source[this.options]=e.targets[this.targetNodeId]}};ze.define(ar);var W=o=>new ar(o);var Mp=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/,Rp=Object.create(null),dt=class{constructor(e,t=Rp){this.html=e,this.factories=t}createHTML(e){let t=this.factories;for(let r in t)e(t[r]);return this.html}};dt.empty=new dt("");ze.define(dt);function Vp(o,e,t,r=ze.getForInstance(o)){if(r.aspected){let n=Mp.exec(e);n!==null&&ze.assignAspect(o,n[2])}return o.createHTML(t)}var sr=class o{constructor(e,t={},r){this.policy=r,this.result=null,this.html=e,this.factories=t}compile(){return this.result===null&&(this.result=an.compile(this.html,this.factories,this.policy)),this.result}inline(){return new dt(Oe(this.html)?this.html:this.html.innerHTML,this.factories)}withPolicy(e){if(this.result)throw me.error(oe.cannotSetTemplatePolicyAfterCompilation);if(this.policy)throw me.error(oe.onlySetTemplatePolicyOnce);return this.policy=e,this}render(e,t,r){let n=this.create(r);return n.bind(e),n.appendTo(t),n}create(e){return this.compile().createView(e)}static create(e,t,r){let n="",i=Object.create(null),s=d=>{var p;let f=(p=d.id)!==null&&p!==void 0?p:d.id=Zo();return i[f]=d,f};for(let d=0,p=e.length-1;d<p;++d){let f=e[d],u=t[d],S;if(n+=f,mt(u))u=new ct(jr(u));else if(u instanceof _t)u=new ct(u);else if(!(S=ze.getForInstance(u))){let C=u;u=new ct(Wr(()=>C))}n+=Vp(u,f,s,S)}return new o(n+e[e.length-1],i,r)}};_e(sr);var y=((o,...e)=>{if(Array.isArray(o)&&Array.isArray(o.raw))return sr.create(o,e);throw me.error(oe.directCallToHTMLTagNotAllowed)});y.partial=o=>new dt(o);var us="slotchange",lr=class extends tr{observe(e){e.addEventListener(us,this)}disconnect(e){e.removeEventListener(us,this)}getNodes(e){return e.assignedNodes(this.options)}handleEvent(e){let t=e.currentTarget;this.updateTarget(this.getSource(t),this.computeNodes(t))}};ze.define(lr);function re(o){return Oe(o)&&(o={property:o}),new lr(o)}var _p=":host([hidden]){display:none}";function $(o){return`${_p}:host{display:${o}}`}var O="var(--colorNeutralForeground1)",sn="var(--colorNeutralForeground1Hover)",ps="var(--colorNeutralForeground1Pressed)";var Ze="var(--colorNeutralForeground2)",yo="var(--colorNeutralForeground2Hover)",ko="var(--colorNeutralForeground2Pressed)",hs="var(--colorNeutralForeground2Selected)",cr="var(--colorNeutralForeground2BrandHover)",dr="var(--colorNeutralForeground2BrandPressed)",fs="var(--colorNeutralForeground2BrandSelected)",Q="var(--colorNeutralForeground3)",gs="var(--colorNeutralForeground3Hover)",ms="var(--colorNeutralForeground3Pressed)";var So="var(--colorNeutralForeground4)";var D="var(--colorNeutralForegroundDisabled)";var bs="var(--colorCompoundBrandForeground1Hover)";var ut="var(--colorNeutralForegroundOnBrand)",Xe="var(--colorNeutralForegroundInverted)",vs="var(--colorNeutralForegroundInvertedHover)",xs="var(--colorNeutralForegroundInvertedPressed)";var ys="var(--colorNeutralForegroundStaticInverted)";var ur="var(--colorBrandForeground1)",ks="var(--colorBrandForeground2)";var Ss="var(--colorNeutralForeground1Static)";var L="var(--colorNeutralBackground1)",Bo="var(--colorNeutralBackground1Hover)",$o="var(--colorNeutralBackground1Pressed)",Bs="var(--colorNeutralBackground1Selected)";var no="var(--colorNeutralBackground3)";var $s="var(--colorNeutralBackground4)";var ws="var(--colorNeutralBackground5)";var ln="var(--colorNeutralBackgroundInverted)";var Ns="var(--colorSubtleBackground)",wo="var(--colorSubtleBackgroundHover)",io="var(--colorSubtleBackgroundPressed)",Fs="var(--colorSubtleBackgroundSelected)";var ye="var(--colorTransparentBackground)",pr="var(--colorTransparentBackgroundHover)",hr="var(--colorTransparentBackgroundPressed)",Ps="var(--colorTransparentBackgroundSelected)",Ge="var(--colorNeutralBackgroundDisabled)";var $i="var(--colorBackgroundOverlay)";var cn="var(--colorBrandBackground)",dn="var(--colorBrandBackgroundHover)",un="var(--colorBrandBackgroundPressed)",Cs="var(--colorBrandBackgroundSelected)",pt="var(--colorCompoundBrandBackground)",ht="var(--colorCompoundBrandBackgroundHover)",ft="var(--colorCompoundBrandBackgroundPressed)";var As="var(--colorBrandBackground2)";var be="var(--colorNeutralStrokeAccessible)",et="var(--colorNeutralStrokeAccessibleHover)",tt="var(--colorNeutralStrokeAccessiblePressed)";var De="var(--colorNeutralStroke1)",ot="var(--colorNeutralStroke1Hover)",kt="var(--colorNeutralStroke1Pressed)";var No="var(--colorNeutralStroke2)",Ts="var(--colorNeutralStroke3)";var Is="var(--colorBrandStroke1)",Hs="var(--colorBrandStroke2)";var ke="var(--colorCompoundBrandStroke)",Es="var(--colorCompoundBrandStrokeHover)",pn="var(--colorCompoundBrandStrokePressed)",ne="var(--colorNeutralStrokeDisabled)";var G="var(--colorTransparentStroke)",Fo="var(--colorTransparentStrokeInteractive)";var Xt="var(--colorStrokeFocus1)",ie="var(--colorStrokeFocus2)";var Os="var(--colorPaletteRedBackground1)";var zs="var(--colorPaletteRedBackground3)";var Ds="var(--colorPaletteRedBorder1)",fr="var(--colorPaletteRedBorder2)",hn="var(--colorPaletteRedForeground1)";var wi="var(--colorPaletteRedForeground3)";var Ls="var(--colorPaletteGreenBackground1)";var Ms="var(--colorPaletteGreenBackground3)";var Rs="var(--colorPaletteGreenBorder2)",Vs="var(--colorPaletteGreenForeground1)",_s="var(--colorPaletteGreenForeground2)",Ws="var(--colorPaletteGreenForeground3)";var js="var(--colorPaletteDarkOrangeBackground1)";var Xs="var(--colorPaletteDarkOrangeBackground3)";var Gs="var(--colorPaletteDarkOrangeBorder1)";var Us="var(--colorPaletteDarkOrangeForeground1)";var Ni="var(--colorPaletteDarkOrangeForeground3)",qs="var(--colorPaletteYellowBackground1)";var Ks="var(--colorPaletteYellowBackground3)";var Ys="var(--colorPaletteYellowBorder1)";var fn="var(--colorPaletteYellowForeground2)";var Po="var(--borderRadiusNone)",Pe="var(--borderRadiusSmall)",A="var(--borderRadiusMedium)",Qs="var(--borderRadiusLarge)";var ve="var(--borderRadiusCircular)",P="var(--fontFamilyBase)";var gr="var(--fontSizeBase100)",ae="var(--fontSizeBase200)",J="var(--fontSizeBase300)",we="var(--fontSizeBase400)",Co="var(--fontSizeBase500)",gn="var(--fontSizeBase600)",Js="var(--fontSizeHero700)",Zs="var(--fontSizeHero800)",el="var(--fontSizeHero900)",tl="var(--fontSizeHero1000)",K="var(--fontWeightRegular)";var he="var(--fontWeightSemibold)",mn="var(--fontWeightBold)",mr="var(--lineHeightBase100)",se="var(--lineHeightBase200)",q="var(--lineHeightBase300)",Se="var(--lineHeightBase400)",bn="var(--lineHeightBase500)",ol="var(--lineHeightBase600)",rl="var(--lineHeightHero700)",nl="var(--lineHeightHero800)",il="var(--lineHeightHero900)",al="var(--lineHeightHero1000)",Ao="var(--shadow2)",vn="var(--shadow4)";var sl="var(--shadow16)";var ll="var(--shadow64)";var T="var(--strokeWidthThin)",Le="var(--strokeWidthThick)",Gt="var(--strokeWidthThicker)";var le="var(--spacingHorizontalXXS)",Ce="var(--spacingHorizontalXS)",Ne="var(--spacingHorizontalSNudge)",nt="var(--spacingHorizontalS)",Ae="var(--spacingHorizontalMNudge)",Z="var(--spacingHorizontalM)",cl="var(--spacingHorizontalL)",dl="var(--spacingHorizontalXL)",ul="var(--spacingHorizontalXXL)";var br="var(--spacingVerticalXXS)",Ut="var(--spacingVerticalXS)",qt="var(--spacingVerticalSNudge)",rt="var(--spacingVerticalS)",pl="var(--spacingVerticalMNudge)",hl="var(--spacingVerticalM)",xn="var(--spacingVerticalL)";var To="var(--durationUltraFast)",fl="var(--durationFaster)";var Kt="var(--durationNormal)",Fi="var(--durationGentle)",gl="var(--durationSlow)";var At="var(--curveAccelerateMid)";var ml="var(--curveDecelerateMax)",Tt="var(--curveDecelerateMid)";var yn="var(--curveEasyEase)",bl="var(--curveLinear)";var Pi=(o=":focus-visible")=>b`
  ${$("inline-flex")}

  :host {
    --icon-spacing: ${Ne};
    position: relative;
    contain: layout style;
    vertical-align: middle;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;
    text-align: center;
    text-decoration-line: none;
    margin: 0;
    min-height: 32px;
    outline-style: none;
    background-color: ${L};
    color: ${O};
    border: ${T} solid ${De};
    padding: 0 ${Z};
    min-width: 96px;
    border-radius: ${A};
    font-size: ${J};
    font-family: ${P};
    font-weight: ${he};
    line-height: ${q};
    transition-duration: ${fl};
    transition-property: background, border, color;
    transition-timing-function: ${yn};
    cursor: pointer;
    user-select: none;
  }

  .content {
    display: inherit;
  }

  :host(:hover) {
    background-color: ${Bo};
    color: ${sn};
    border-color: ${ot};
  }

  :host(:hover:active) {
    background-color: ${$o};
    border-color: ${kt};
    color: ${ps};
    outline-style: none;
  }

  :host(${o}) {
    border-color: ${G};
    outline: ${Le} solid ${G};
    box-shadow: ${vn}, 0 0 0 2px ${ie};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host {
      transition-duration: 0.01ms;
    }
  }

  ::slotted(svg) {
    font-size: 20px;
    height: 20px;
    width: 20px;
    fill: currentColor;
  }

  ::slotted([slot='start']) {
    margin-inline-end: var(--icon-spacing);
  }

  ::slotted([slot='end']),
  [slot='end'] {
    flex-shrink: 0;
    margin-inline-start: var(--icon-spacing);
  }

  :host([icon-only]) {
    min-width: 32px;
    max-width: 32px;
  }

  :host([size='small']) {
    --icon-spacing: ${Ce};
    min-height: 24px;
    min-width: 64px;
    padding: 0 ${nt};
    border-radius: ${Pe};
    font-size: ${ae};
    line-height: ${se};
    font-weight: ${K};
  }

  :host([size='small'][icon-only]) {
    min-width: 24px;
    max-width: 24px;
  }

  :host([size='large']) {
    min-height: 40px;
    border-radius: ${Qs};
    padding: 0 ${cl};
    font-size: ${we};
    line-height: ${Se};
  }

  :host([size='large'][icon-only]) {
    min-width: 40px;
    max-width: 40px;
  }

  :host([size='large']) ::slotted(svg) {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  :host(:is([shape='circular'], [shape='circular']${o})) {
    border-radius: ${ve};
  }

  :host(:is([shape='square'], [shape='square']${o})) {
    border-radius: ${Po};
  }

  :host([appearance='primary']) {
    background-color: ${cn};
    color: ${ut};
    border-color: transparent;
  }

  :host([appearance='primary']:hover) {
    background-color: ${dn};
  }

  :host([appearance='primary']:is(:hover, :hover:active):not(${o})) {
    border-color: transparent;
  }

  :host([appearance='primary']:is(:hover, :hover:active)) {
    color: ${ut};
  }

  :host([appearance='primary']:hover:active) {
    background-color: ${un};
  }

  :host([appearance='primary']${o}) {
    border-color: ${ut};
    box-shadow: ${Ao}, 0 0 0 2px ${ie};
  }

  :host([appearance='outline']) {
    background-color: ${ye};
  }

  :host([appearance='outline']:hover) {
    background-color: ${pr};
  }

  :host([appearance='outline']:hover:active) {
    background-color: ${hr};
  }

  :host([appearance='subtle']) {
    background-color: ${Ns};
    color: ${Ze};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) {
    background-color: ${wo};
    color: ${yo};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover:active) {
    background-color: ${io};
    color: ${ko};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) ::slotted(svg) {
    fill: ${cr};
  }

  :host([appearance='subtle']:hover:active) ::slotted(svg) {
    fill: ${dr};
  }

  :host([appearance='transparent']) {
    background-color: ${ye};
    color: ${Ze};
  }

  :host([appearance='transparent']:hover) {
    background-color: ${pr};
    color: ${cr};
  }

  :host([appearance='transparent']:hover:active) {
    background-color: ${hr};
    color: ${dr};
  }

  :host(:is([appearance='transparent'], [appearance='transparent']:is(:hover, :active))) {
    border-color: transparent;
  }
`,Wp=Pi(),Io=b`
  ${Wp}

  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable])),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover:active) {
    background-color: ${Ge};
    border-color: ${ne};
    color: ${D};
    cursor: not-allowed;
  }

  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
  }

  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${ye};
  }

  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${ye};
    border-color: transparent;
  }

  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
    background-color: ${ye};
  }

  @media (forced-colors: active) {
    :host {
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host(:is(:hover, :focus-visible)) {
      border-color: Highlight !important;
    }

    :host([appearance='primary']:not(:is(:hover, :focus-visible))) {
      background-color: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(
        :is(
            :disabled,
            [disabled],
            [disabled-focusable],
            [appearance]:disabled,
            [appearance][disabled],
            [appearance][disabled-focusable]
          )
      ) {
      background-color: ButtonFace;
      color: GrayText;
      border-color: ButtonText;
    }
  }
`;function ce(o){return o?typeof o=="string"?new dt(o):"inline"in o?o.inline():o:dt.empty}var Ue=class{};function St(o){return y` <slot name="end" ${W("end")}>${ce(o.end)}</slot> `.inline()}function qe(o){return y` <slot name="start" ${W("start")}>${ce(o.start)}</slot> `.inline()}function vr(o={}){return y`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @keypress="${(e,t)=>e.keypressHandler(t.event)}"
    >
      ${qe(o)}
      <span class="content" part="content">
        <slot ${re("defaultSlottedContent")}></slot>
      </span>
      ${St(o)}
    </template>
  `}var vl=vr();var xl={name:aa,registry:h.registry,styles:Io,template:vl};function it(o,...e){let t=go.locate(o);e.forEach(r=>{Object.getOwnPropertyNames(r.prototype).forEach(i=>{i!=="constructor"&&Object.defineProperty(o.prototype,i,Object.getOwnPropertyDescriptor(r.prototype,i))}),go.locate(r).forEach(i=>t.push(i))})}function a(o,e,t,r){var n=arguments.length,i=n<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,e,t,r);else for(var d=o.length-1;d>=0;d--)(s=o[d])&&(i=(n<3?s(i):n>3?s(e,t,i):s(e,t))||i);return n>3&&i&&Object.defineProperty(e,t,i),i}function Ke(o){let e=o.ownerDocument;o?.isConnected&&o?.hasAttribute("autofocus")&&o?.checkVisibility?.({contentVisibilityAuto:!0,visibilityProperty:!0})&&[null,o,e.body,e.documentElement].includes(e.activeElement)&&z.enqueue(()=>{o.focus()})}var Ci=class Ci extends N{disabledChanged(){this.setTabIndex()}disabledFocusableChanged(e,t){this.elementInternals&&(this.elementInternals.ariaDisabled=`${!!t}`)}get form(){return this.elementInternals.form}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}typeChanged(e,t){t!==Yo.submit&&(this.formSubmissionFallbackControl?.remove(),this.shadowRoot?.querySelector('slot[name="internal"]')?.remove())}clickHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}return this.press(),!0}connectedCallback(){super.connectedCallback(),this.elementInternals.ariaDisabled=`${!!this.disabledFocusable}`,this.setTabIndex(),Ke(this)}constructor(){super(),this.disabledFocusable=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="button"}createAndInsertFormSubmissionFallbackControl(){let e=this.formSubmissionFallbackControlSlot??document.createElement("slot");e.setAttribute("name","internal"),this.shadowRoot?.appendChild(e),this.formSubmissionFallbackControlSlot=e;let t=this.formSubmissionFallbackControl??document.createElement("button");t.style.display="none",t.setAttribute("type","submit"),t.setAttribute("slot","internal"),this.formNoValidate&&t.toggleAttribute("formnovalidate",!0),this.elementInternals.form?.id&&t.setAttribute("form",this.elementInternals.form.id),this.name&&t.setAttribute("name",this.name),this.value&&t.setAttribute("value",this.value),this.formAction&&t.setAttribute("formaction",this.formAction??""),this.formEnctype&&t.setAttribute("formenctype",this.formEnctype??""),this.formMethod&&t.setAttribute("formmethod",this.formMethod??""),this.formTarget&&t.setAttribute("formtarget",this.formTarget??""),this.append(t),this.formSubmissionFallbackControl=t}formDisabledCallback(e){this.disabled=e}keypressHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}if(e.key==="Enter"||e.key===" "){this.click();return}return!0}press(){switch(this.type){case Yo.reset:{this.resetForm();break}case Yo.submit:{this.submitForm();break}}}resetForm(){this.elementInternals.form?.reset()}setTabIndex(){if(this.disabled){this.removeAttribute("tabindex");return}this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0}submitForm(){if(!(!this.elementInternals.form||this.disabled||this.type!==Yo.submit)){if(!this.name&&!this.formAction&&!this.formEnctype&&!this.formAttribute&&!this.formMethod&&!this.formNoValidate&&!this.formTarget){this.elementInternals.form.requestSubmit();return}try{this.elementInternals.setFormValue(this.value??""),this.elementInternals.form.requestSubmit(this)}catch{this.createAndInsertFormSubmissionFallbackControl(),this.elementInternals.setFormValue(null),this.elementInternals.form.requestSubmit(this.formSubmissionFallbackControl)}}}};Ci.formAssociated=!0;var Te=Ci;a([v],Te.prototype,"defaultSlottedContent",void 0);a([l({mode:"boolean"})],Te.prototype,"disabled",void 0);a([l({attribute:"disabled-focusable",mode:"boolean"})],Te.prototype,"disabledFocusable",void 0);a([l({attribute:"formaction"})],Te.prototype,"formAction",void 0);a([l({attribute:"form"})],Te.prototype,"formAttribute",void 0);a([l({attribute:"formenctype"})],Te.prototype,"formEnctype",void 0);a([l({attribute:"formmethod"})],Te.prototype,"formMethod",void 0);a([l({attribute:"formnovalidate",mode:"boolean"})],Te.prototype,"formNoValidate",void 0);a([l({attribute:"formtarget"})],Te.prototype,"formTarget",void 0);a([l],Te.prototype,"name",void 0);a([l],Te.prototype,"type",void 0);a([l],Te.prototype,"value",void 0);var It=class extends Te{};it(It,Ue);It.define(xl);var yl=`${h.prefix}-toggle-button`;var Ai=CSS.supports("anchor-name: --a"),gb="anchor"in HTMLElement.prototype,Ti=CSS.supports("selector(:state(g))");var kl=new Map;function V(o){return kl.get(o)??kl.set(o,Ti?`:state(${o})`:`[state--${o}]`).get(o)}function w(o,e,t){if(!(!e||!o)){if(!Ti){o.shadowRoot.host.toggleAttribute(`state--${e}`,t);return}if(t??!o.states.has(e)){o.states.add(e);return}o.states.delete(e)}}var Ii=new WeakMap;function jp(o,e){if(!o||!e)return!1;if(Ii.has(o))return Ii.get(o).has(e);let t=new Set(Object.values(o));return Ii.set(o,t),t.has(e)}function kn(o,e="",t="",r,n=""){w(o,`${n}${e}`,!1),(!r||jp(r,t))&&w(o,`${n}${t}`,!0)}var yb=V("active"),Sl=V("bad-input"),F=V("checked"),Bl=V("custom-error"),$l=V("description"),gt=V("disabled"),k=":is([disabled], :disabled)",kb=V("error"),wl=V("flip-block"),Sn=V("focus-visible"),Sb=V("has-message"),Yt=V("indeterminate"),ao=V("multiple"),Nl=V("open"),Fl=V("pattern-mismatch"),Pl=V("placeholder-shown"),Y=V("pressed"),Cl=V("range-overflow"),Al=V("range-underflow"),Tl=V("required"),Bn=V("selected"),Il=V("step-mismatch"),Bb=V("submenu"),Hl=V("too-long"),El=V("too-short"),Ol=V("type-mismatch"),zl=V("user-invalid"),Dl=V("valid"),Ll=V("value-missing");var Ml=b`
  ${Io}

  :host(${Y}) {
    border-color: ${De};
    background-color: ${Bs};
    color: ${O};
    border-width: ${T};
  }

  :host(${Y}:hover) {
    border-color: ${ot};
    background-color: ${Bo};
  }

  :host(${Y}:active) {
    border-color: ${kt};
    background-color: ${$o};
  }

  :host(${Y}[appearance='primary']:not(:focus-visible)) {
    border-color: transparent;
  }

  :host(${Y}[appearance='primary']) {
    background-color: ${Cs};
    color: ${ut};
  }

  :host(${Y}[appearance='primary']:hover) {
    background-color: ${dn};
  }

  :host(${Y}[appearance='primary']:active) {
    background-color: ${un};
  }

  :host(${Y}[appearance='subtle']) {
    border-color: transparent;
    background-color: ${Fs};
    color: ${hs};
  }

  :host(${Y}[appearance='subtle']:hover) {
    background-color: ${wo};
    color: ${yo};
  }

  :host(${Y}[appearance='subtle']:active) {
    background-color: ${io};
    color: ${ko};
  }

  :host(${Y}[appearance='outline']),
  :host(${Y}[appearance='transparent']) {
    background-color: ${Ps};
  }

  :host(${Y}[appearance='outline']:hover),
  :host(${Y}[appearance='transparent']:hover) {
    background-color: ${pr};
  }

  :host(${Y}[appearance='outline']:active),
  :host(${Y}[appearance='transparent']:active) {
    background-color: ${hr};
  }

  :host(${Y}[appearance='transparent']) {
    border-color: transparent;
    color: ${fs};
  }

  :host(${Y}[appearance='transparent']:hover) {
    color: ${cr};
  }

  :host(${Y}[appearance='transparent']:active) {
    color: ${dr};
  }

  @media (forced-colors: active) {
    :host(${Y}),
    :host(
        ${Y}:is([appearance='primary'], [appearance='subtle'], [appearance='outline'], [appearance='transparent'])
      ) {
      background: SelectedItem;
    }

    :host(${Y}[appearance='primary']) {
      color: SelectedItemText;
    }
  }
`;var Rl=vr();var Vl={name:yl,registry:h.registry,styles:Ml,template:Rl};var Ho=class extends It{pressedChanged(){this.setPressedState()}mixedChanged(){this.setPressedState()}press(){this.pressed=!this.pressed}connectedCallback(){super.connectedCallback(),this.setPressedState()}setPressedState(){this.elementInternals&&(this.elementInternals.ariaPressed=`${this.mixed?"mixed":!!this.pressed}`,w(this.elementInternals,"pressed",!!this.pressed||!!this.mixed))}};a([l({mode:"boolean"})],Ho.prototype,"pressed",void 0);a([l({mode:"boolean"})],Ho.prototype,"mixed",void 0);Ho.define(Vl);var _l=`${h.prefix}-menu-button`;var Wl=Io;var jl=vr({end:y.partial(`
    <svg slot="end" fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.85 7.65c.2.2.2.5 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16c.2-.2.5-.2.7 0Z" fill="currentColor"></path>
    </svg>
  `)});var Xl={name:_l,registry:h.registry,styles:Wl,template:jl};var $n=class extends It{};$n.define(Xl);var Gl=new Map(Object.entries({controlAriaControls:["controlAriaControls","ariaControlsElements"],controlAriaDescribedby:["controlAriaDescribedby","ariaDescribedByElements"],controlAriaDetails:["controlAriaDetails","ariaDetailsElements"],controlAriaFlowto:["controlAriaFlowto","ariaFlowToElements"],controlAriaLabel:["controlAriaLabelledby","ariaLabelledByElements"],controlAriaLabelledby:["controlAriaLabelledby","ariaLabelledByElements"],controlAriaOwns:["controlAriaOwns","ariaOwnsElements"]}));var Hi={download:"download",href:"href",hreflang:"hreflang",ping:"ping",referrerpolicy:"referrerpolicy",rel:"rel",target:"target",type:"type"},Ul=`${h.prefix}-anchor-button`;var ql=b`
  ${Pi(`:is(:not(:defined):focus-within, ${Sn})`)}

  a {
    display: inherit;
    align-items: inherit;
    justify-content: inherit;
    color: inherit;
    text-decoration: inherit;
    outline-style: none;
  }

  a::after {
    content: '';
    inset: 0;
    position: absolute;
  }

  @media (forced-colors: active) {
    :host {
      border-color: LinkText;
      color: LinkText;
    }
  }
`;function Xp(o={}){return y`
    <template
      @focusin="${(e,t)=>e.focusHandler(t.event)}"
      @focusout="${(e,t)=>e.focusHandler(t.event)}"
      @pointerdown="${(e,t)=>e.focusHandler(t.event)}"
    >
      <a
        part="control"
        tabindex="0"
        aria-atomic="${e=>e.controlAriaAtomic}"
        aria-braillelabel="${e=>e.controlAriaBraillelabel}"
        aria-brailleroledescription="${e=>e.controlAriaBrailleroledescription}"
        aria-busy="${e=>e.controlAriaBusy}"
        aria-current="${e=>e.controlAriaCurrent}"
        aria-description="${e=>e.controlAriaDescription}"
        aria-keyshortcuts="${e=>e.controlAriaKeyshortcuts}"
        aria-label="${e=>e.controlAriaLabel}"
        aria-live="${e=>e.controlAriaLive}"
        aria-relevant="${e=>e.controlAriaRelevant}"
        aria-roledescription="${e=>e.controlAriaRoledescription}"
        download="${e=>e.download}"
        href="${e=>e.href}"
        hreflang="${e=>e.hreflang}"
        ping="${e=>e.ping}"
        referrerpolicy="${e=>e.referrerpolicy}"
        rel="${e=>e.rel}"
        target="${e=>e.target}"
        type="${e=>e.type}"
        ${W("control")}
      >
        ${qe(o)}
        <span class="content" part="content">
          <slot></slot>
        </span>
        ${St(o)}
      </a>
    </template>
  `}var Kl=Xp();var Yl={name:Ul,registry:h.registry,shadowOptions:{delegatesFocus:!0},styles:ql,template:Kl};function Eo(o,e){let t=o.getRootNode();return t.nodeType===Node.DOCUMENT_NODE||t.nodeType===Node.DOCUMENT_FRAGMENT_NODE?t.getElementById(e):t.ownerDocument?.getElementById(e)??null}var de=class{};a([l({attribute:"aria-atomic"})],de.prototype,"ariaAtomic",void 0);a([l({attribute:"aria-busy"})],de.prototype,"ariaBusy",void 0);a([l({attribute:"aria-controls"})],de.prototype,"ariaControls",void 0);a([l({attribute:"aria-current"})],de.prototype,"ariaCurrent",void 0);a([l({attribute:"aria-describedby"})],de.prototype,"ariaDescribedby",void 0);a([l({attribute:"aria-details"})],de.prototype,"ariaDetails",void 0);a([l({attribute:"aria-disabled"})],de.prototype,"ariaDisabled",void 0);a([l({attribute:"aria-errormessage"})],de.prototype,"ariaErrormessage",void 0);a([l({attribute:"aria-flowto"})],de.prototype,"ariaFlowto",void 0);a([l({attribute:"aria-haspopup"})],de.prototype,"ariaHaspopup",void 0);a([l({attribute:"aria-hidden"})],de.prototype,"ariaHidden",void 0);a([l({attribute:"aria-invalid"})],de.prototype,"ariaInvalid",void 0);a([l({attribute:"aria-keyshortcuts"})],de.prototype,"ariaKeyshortcuts",void 0);a([l({attribute:"aria-label"})],de.prototype,"ariaLabel",void 0);a([l({attribute:"aria-labelledby"})],de.prototype,"ariaLabelledby",void 0);a([l({attribute:"aria-live"})],de.prototype,"ariaLive",void 0);a([l({attribute:"aria-owns"})],de.prototype,"ariaOwns",void 0);a([l({attribute:"aria-relevant"})],de.prototype,"ariaRelevant",void 0);a([l({attribute:"aria-roledescription"})],de.prototype,"ariaRoledescription",void 0);function Ql(o,e){return e?.trim().split(/\s+/).map(t=>Eo(o,t)).filter(t=>t!==null)??null}var Ei=class Ei extends N{click(){if(this.control){this.control.click();return}super.click()}constructor(){super(),this.elementInternals=this.attachInternals(),this.$fastController.subscribe(this)}disconnectedCallback(){this.updateFocusVisibleState(!1),super.disconnectedCallback()}focusHandler(e){return this.updateFocusVisibleState(e.type!=="focusout"&&e.type!=="pointerdown"),!0}handleChange(e,t){if(!t)return;if(t==="control"){if(Object.values(Hi).forEach(s=>{this.syncControlAttribute(s)}),this.updateFocusVisibleState(),this.attributeQueue){let s=new Set(this.attributeQueue);this.attributeQueue?.clear(),s.forEach(d=>{this.$fastController.notify(d)})}return}if(t in Hi){this.syncControlAttribute(t);return}let r=Gl.get(t);if(!r)return;if(!this.control){(this.attributeQueue??=new Set).add(t);return}let[n,i]=r;this.control[i]=Ql(this,this[n])}syncControlAttribute(e){let t=this[e];t==null?this.control?.removeAttribute(e):this.control?.setAttribute(e,t)}updateFocusVisibleState(e=!0){w(this.elementInternals,"focus-visible",e&&this.control?.matches(":focus-visible"))}};Ei.elementIdentity="link";var M=Ei;a([v],M.prototype,"control",void 0);a([l({attribute:"control-aria-atomic",mode:"fromView"})],M.prototype,"controlAriaAtomic",void 0);a([l({attribute:"control-aria-braillelabel",mode:"fromView"})],M.prototype,"controlAriaBraillelabel",void 0);a([l({attribute:"control-aria-brailleroledescription",mode:"fromView"})],M.prototype,"controlAriaBrailleroledescription",void 0);a([l({attribute:"control-aria-busy",mode:"fromView"})],M.prototype,"controlAriaBusy",void 0);a([l({attribute:"control-aria-controls",mode:"fromView"})],M.prototype,"controlAriaControls",void 0);a([l({attribute:"control-aria-current",mode:"fromView"})],M.prototype,"controlAriaCurrent",void 0);a([l({attribute:"control-aria-describedby",mode:"fromView"})],M.prototype,"controlAriaDescribedby",void 0);a([l({attribute:"control-aria-description",mode:"fromView"})],M.prototype,"controlAriaDescription",void 0);a([l({attribute:"control-aria-details",mode:"fromView"})],M.prototype,"controlAriaDetails",void 0);a([l({attribute:"control-aria-flowto",mode:"fromView"})],M.prototype,"controlAriaFlowto",void 0);a([l({attribute:"control-aria-keyshortcuts",mode:"fromView"})],M.prototype,"controlAriaKeyshortcuts",void 0);a([l({attribute:"control-aria-label",mode:"fromView"})],M.prototype,"controlAriaLabel",void 0);a([l({attribute:"control-aria-labelledby",mode:"fromView"})],M.prototype,"controlAriaLabelledby",void 0);a([l({attribute:"control-aria-live",mode:"fromView"})],M.prototype,"controlAriaLive",void 0);a([l({attribute:"control-aria-owns",mode:"fromView"})],M.prototype,"controlAriaOwns",void 0);a([l({attribute:"control-aria-relevant",mode:"fromView"})],M.prototype,"controlAriaRelevant",void 0);a([l({attribute:"control-aria-roledescription",mode:"fromView"})],M.prototype,"controlAriaRoledescription",void 0);a([l],M.prototype,"download",void 0);a([l],M.prototype,"href",void 0);a([l],M.prototype,"hreflang",void 0);a([l],M.prototype,"ping",void 0);a([l],M.prototype,"referrerpolicy",void 0);a([l],M.prototype,"rel",void 0);a([l],M.prototype,"target",void 0);a([l],M.prototype,"type",void 0);var xr=class extends M{};it(xr,Ue);xr.define(Yl);var Be={horizontal:"horizontal",vertical:"vertical"};var yr=Be,Jl=`${h.prefix}-tablist`;var Zl=b`
  ${$("flex")}

  :host {
    --tabPaddingInline: ${Ae};
    --tabPaddingBlock: ${Z};
    --tabIndicatorInsetInline: var(--tabPaddingInline);
    --tabIndicatorInsetBlock: 0;
    box-sizing: border-box;
    color: ${Ze};
    flex-direction: row;
    position: relative;
  }

  :host([size='small']) {
    --tabPaddingBlock: ${qt};
    --tabPaddingInline: ${Ne};
  }

  :host([size='large']) {
    --tabPaddingBlock: ${xn};
    --tabPaddingInline: ${Ae};
  }

  :host([orientation='vertical']) {
    --tabPaddingBlock: ${rt};
    --tabIndicatorInsetBlock: ${rt};
    --_col-start-width: 0px;
    display: grid;
    grid-template-columns: ${Ae} var(--_col-start-width) 1fr auto ${Ae};
  }

  :host(:has([slot='start'])) {
    --_col-start-width: 24px;
  }

  @scope {
    :scope:has([slot='start']) {
      --_col-start-width: 24px;
    }
  }

  :host([orientation='vertical'][size='small']) {
    --tabPaddingBlock: ${br};
    --tabIndicatorInsetBlock: ${qt};
  }

  :host([orientation='vertical'][size='large']) {
    --tabPaddingBlock: ${rt};
    --tabIndicatorInsetBlock: ${pl};
  }

  ::slotted([slot='tab']) {
    padding-inline: var(--tabPaddingInline);
    padding-block: var(--tabPaddingBlock);
  }

  :host([orientation='vertical']) ::slotted([role='tab']) {
    justify-content: flex-start;
    display: grid;
    gap: 0;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    grid-row: unset;
    padding-inline: 0;
  }

  :host ::slotted([slot='tab'])::after {
    height: ${Gt};
    margin-block-start: auto;
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::after {
    width: ${Gt};
    height: unset;
    margin-block-start: unset;
  }

  /* ::before adds a secondary indicator placeholder that appears right after click on the active tab */
  :host ::slotted([slot='tab'])::before {
    height: ${Gt};
    border-radius: ${ve};
    content: '';
    inset-inline: var(--tabIndicatorInsetInline);
    inset-block: var(--tabIndicatorInsetBlock);
    position: absolute;
    margin-top: auto;
  }

  :host ::slotted([slot='tab'])::before {
    inset-inline: var(--tabIndicatorInsetInline);
    inset-block: var(--tabIndicatorInsetBlock);
  }

  :host ::slotted([slot='tab'][aria-selected='true'])::before {
    background-color: ${D};
  }

  :host ::slotted([slot='tab'][aria-selected='false']:hover)::after {
    height: ${Gt};
    margin-block-start: auto;
    transform-origin: left;
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::before,
  :host([orientation='vertical']) ::slotted([slot='tab'][aria-selected='false']:hover)::after {
    height: unset;
    width: ${Gt};
    margin-inline-end: auto;
    transform-origin: top;
  }

  :host([size='small']) ::slotted([slot='tab']) {
    font-size: ${J};
    line-height: ${q};
  }

  :host([size='large']) ::slotted([slot='tab']) {
    font-size: ${we};
    line-height: ${Se};
  }

  /* horizontal spacing for indicator */
  :host ::slotted([slot='tab'])::after,
  :host ::slotted([slot='tab'])::before,
  :host ::slotted([slot='tab']:hover)::after {
    inset-inline: var(--tabIndicatorInsetInline);
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::after,
  :host([orientation='vertical']) ::slotted([slot='tab'])::before,
  :host([orientation='vertical']) ::slotted([slot='tab']:hover)::after {
    inset-inline: 0;
    inset-block: var(--tabIndicatorInsetBlock);
  }

  /* disabled styles */
  :host([disabled]) {
    cursor: not-allowed;
    color: ${D};
  }

  :host([disabled]) ::slotted([slot='tab']) {
    pointer-events: none;
    cursor: not-allowed;
    color: ${D};
  }

  :host([disabled]) ::slotted([slot='tab']:after) {
    background-color: ${D};
  }

  :host([disabled]) ::slotted([slot='tab'][aria-selected='true'])::after {
    background-color: ${D};
  }

  :host([disabled]) ::slotted([slot='tab']:hover):before {
    content: unset;
  }

  :host([appearance='subtle']) ::slotted([slot='tab']:hover) {
    background-color: ${wo};
    color: ${sn};
    fill: ${bs};
  }

  :host([appearance='subtle']) ::slotted([slot='tab']:active) {
    background-color: ${io};
    fill: ${io};
    color: ${O};
  }

  /*
   * TODO: Remove '(text-size-adjust: auto)' after this bug is fixed:
   * https://bugs.webkit.org/show_bug.cgi?id=298646
   * Also remove the same trick from tab.styles.ts.
   * Using '@supports (text-size-adjust: auto)' here to exclude Safari 26.0 from
   * using CSS Anchor Positioning here because it crashes.
   */
  @supports (anchor-name: --a) and (text-size-adjust: auto) {
    ::slotted([slot='tab'][aria-selected='true']) {
      anchor-name: --tab;
    }

    :host::after {
      background-color: ${ke};
      content: '';
      inline-size: 100%;
      inset-block: auto anchor(end);
      inset-inline: anchor(center) auto;
      position: fixed;
      position-anchor: --tab;
      transform: translateX(-50%);
      transition-property: inset-inline, width;
      transition-duration: ${gl};
      transition-timing-function: ${ml};
      z-index: 3;

      /* These styles should be in sync with tab.styles.ts’s :host::after */
      border-radius: ${ve};
      width: calc(anchor-size() - var(--tabIndicatorInsetInline) * 2);
      height: ${Gt};
    }

    :host(:dir(rtl))::after {
      transform: translateX(50%);
    }

    :host([orientation='vertical'])::after {
      inset-block: anchor(center) auto;
      inset-inline: anchor(start) auto;
      transform: translateY(-50%);
      transition-property: inset-block, height;

      /* These styles should be in sync with #vertical-tab-highlight above */
      width: ${Gt};
      height: calc(anchor-size() - var(--tabIndicatorInsetBlock) * 2);
    }

    :host([disabled])::after {
      background-color: ${D};
    }
  }
`;var ec=y`
  <template
    @click="${(o,e)=>o.handleClick(e.event)}"
    @focusin="${(o,e)=>o.handleFocusIn(e.event)}"
  >
    <slot name="tab" ${re("slottedTabs")}></slot>
  </template>
`;var tc={name:Jl,registry:h.registry,styles:Zl,template:ec};var Oo={INFERRED_ROLE:"data-fg-ir",ITEM:"data-fg-item",AUTHOR_TABINDEX:"data-fg-ati",SEGMENT:"data-fg-seg",SEGMENT_START:"data-fg-segs"},Ht={TOOLBAR:"toolbar",TABLIST:"tablist",RADIOGROUP:"radiogroup",LISTBOX:"listbox",MENU:"menu",MENUBAR:"menubar",NONE:"none"},J0=[Ht.TOOLBAR,Ht.TABLIST,Ht.RADIOGROUP,Ht.LISTBOX,Ht.MENU,Ht.MENUBAR,Ht.NONE];function wn(o,e){return o.contains(e)}function oc(){return"focusgroup"in(globalThis?.HTMLElement?.prototype??{})||"focusGroup"in(globalThis?.HTMLElement?.prototype??{})}function rc(o,e,t){let r="forward",n="backward",i="block",s="inline";if(Gp(o.composedPath()[0]))return o.key==="Tab"?o.shiftKey?n:r:null;if(o.shiftKey||o.ctrlKey||o.metaKey)return null;let{writingMode:d,direction:p}=window.getComputedStyle(e),f=!d.startsWith("horizontal-"),u=p==="rtl",S=f?i:s,C=f?s:i,E=f?d.endsWith("-rl")!==u:u,X=f&&u,Ve={ArrowUp:{axis:C,dir:X?r:n},ArrowDown:{axis:C,dir:X?n:r},ArrowLeft:{axis:S,dir:E?r:n},ArrowRight:{axis:S,dir:E?n:r},Home:{dir:"start"},End:{dir:"end"}}[o.key];return!Ve||t&&Ve.axis&&Ve.axis!==t?null:Ve.dir}function Gp(o){return o?.nodeType===Node.ELEMENT_NODE&&(["INPUT","TEXTAREA","SELECT"].includes(o.nodeName)&&!["checkbox","radio"].includes(o.getAttribute("type"))||o.isContentEditable||["AUDIO","VIDEO"].includes(o.nodeName)&&o.hasAttribute("controls")||["IFRAME","OBJECT"].includes(o.nodeName))}globalThis.__FOCUSGROUP_POLYFILL__??={o:new Set,b:!1};var nc=globalThis.__FOCUSGROUP_POLYFILL__;var Up=nc.o;function Nn(){for(let o of Up)o.takeRecords()}var fe,_,Et,kr,zo,lo,at,Ie,Ot,co,Sr,Do,Lo,R,Oi,zi,Di,ac,sc,lc,Li,so,Mi,ic,Br=(ic=class{constructor(o,e,t={}){Ee(this,R);Ee(this,fe);Ee(this,_);Ee(this,Et,null);Ee(this,kr);Ee(this,zo,!1);Ee(this,lo,!0);Ee(this,at);Ee(this,Ie,null);Ee(this,Ot,!1);Ee(this,co,null);Ee(this,Sr,new AbortController);Ee(this,Do);Ee(this,Lo);var n;if(oc()||!o)return;te(this,fe,o),te(this,_,e),te(this,Do,t.decorateOwner),te(this,Lo,t.decorateItem),pe(this,R,Oi).call(this,t.definition),(n=m(this,Do))==null||n.call(this,m(this,fe),m(this,Et)),pe(this,R,zi).call(this);let r={signal:m(this,Sr).signal};m(this,fe).addEventListener("keydown",pe(this,R,ac).bind(this),r),m(this,fe).addEventListener("focusin",pe(this,R,sc).bind(this),r),m(this,fe).addEventListener("focusout",pe(this,R,lc).bind(this),r)}disconnect(){pe(this,R,so).call(this),m(this,Sr).abort(),m(this,_)?.disconnect?.(),te(this,fe,null)}update(o={}){var e;if(m(this,fe)){if(o.definition!==void 0&&(pe(this,R,Oi).call(this,o.definition),(e=m(this,Do))==null||e.call(this,m(this,fe),m(this,Et))),o.authorTabindexChanges)for(let t of o.authorTabindexChanges)t.setAttribute(Oo.AUTHOR_TABINDEX,t.getAttribute("tabindex")??"none");pe(this,R,Di).call(this),pe(this,R,zi).call(this)}}},fe=new WeakMap,_=new WeakMap,Et=new WeakMap,kr=new WeakMap,zo=new WeakMap,lo=new WeakMap,at=new WeakMap,Ie=new WeakMap,Ot=new WeakMap,co=new WeakMap,Sr=new WeakMap,Do=new WeakMap,Lo=new WeakMap,R=new WeakSet,Oi=function(o){te(this,Et,o?.behavior??null),te(this,zo,o?.wrap??!1),te(this,kr,o?.axis),te(this,lo,o?.memory??!0),m(this,lo)||te(this,Ie,null)},zi=function(){var e;if(!m(this,Et)||m(this,Et)===Ht.NONE){pe(this,R,Di).call(this);return}m(this,_).decorate?.();for(let{element:t,segmentBoundary:r}of m(this,_).items())(e=m(this,Lo))==null||e.call(this,t,m(this,Et)),t.setAttribute(Oo.AUTHOR_TABINDEX,t.getAttribute("tabindex")??"none"),t.tabIndex=r?0:-1;(!m(this,Ie)?.isConnected||!(m(this,_).isItem?.(m(this,Ie))??m(this,_).contains(m(this,Ie))))&&te(this,Ie,null);let o=m(this,Ie)??m(this,_).start??m(this,_).first?.()??null;o&&(o.tabIndex=0,te(this,at,o),pe(this,R,so).call(this),pe(this,R,Li).call(this,o)),m(this,_).flush?.()},Di=function(){var e;pe(this,R,so).call(this);let o=!1;for(let{element:t}of m(this,_).items()){o=!0,(e=m(this,Lo))==null||e.call(this,t,null);let r=t.getAttribute(Oo.AUTHOR_TABINDEX);r&&(r==="none"?t.removeAttribute("tabindex"):t.setAttribute("tabindex",r),t.removeAttribute(Oo.AUTHOR_TABINDEX))}m(this,_).undecorate?.(),o&&m(this,_).flush?.()},ac=function(o){let e=o.composedPath()[0];if(o.defaultPrevented||e===m(this,fe)||!m(this,_).contains(e))return;let t;switch(rc(o,e,m(this,kr))){case"start":t=m(this,_).first();break;case"end":t=m(this,_).last();break;case"forward":t=m(this,_).next(e),!t&&m(this,zo)&&(t=m(this,_).first());break;case"backward":t=m(this,_).previous(e),!t&&m(this,zo)&&(t=m(this,_).last());break}t&&t!==e&&(pe(this,R,Mi).call(this,e,t,!0),te(this,Ie,t),o.preventDefault())},sc=function(o){let e=o.composedPath()[0];if(e===m(this,fe)&&m(this,Ot)&&(!o.relatedTarget||!wn(m(this,fe),o.relatedTarget))){let r=m(this,Ie)||m(this,at);pe(this,R,so).call(this),r&&r.focus(),o.stopPropagation();return}if(!m(this,_).contains(e))return;m(this,Ot)&&pe(this,R,so).call(this);let t=m(this,Ie);if(te(this,Ie,e),t!==e&&e.tabIndex<0){let r=t??m(this,at);r&&pe(this,R,Mi).call(this,r,e)}},lc=function(o){if(!o.relatedTarget||!wn(m(this,fe),o.relatedTarget)){let r=m(this,lo)?m(this,Ie)||m(this,at):m(this,at);r&&pe(this,R,Li).call(this,r)}if(o.relatedTarget&&wn(m(this,fe),o.relatedTarget)||m(this,lo)||!m(this,at))return;let e=m(this,Ie);te(this,Ie,null);let t=m(this,_).start??m(this,_).first?.()??null;if(e!==m(this,at)||t!==m(this,at)){for(let{element:r,segmentBoundary:n}of m(this,_).items())r.tabIndex=n?0:-1;t&&(t.tabIndex=0,te(this,at,t)),m(this,_).flush?.()}},Li=function(o){let e=(o.assignedSlot??o).getRootNode(),t=e instanceof ShadowRoot&&e.host.hasAttribute(Oo.AUTHOR_TABINDEX);m(this,Ot)||!t||(te(this,co,m(this,fe).getAttribute("tabindex")),m(this,fe).tabIndex=0,te(this,Ot,!0),Nn())},so=function(){m(this,Ot)&&(m(this,co)!==null?m(this,fe).setAttribute("tabindex",m(this,co)):m(this,fe).removeAttribute("tabindex"),te(this,Ot,!1),te(this,co,null),m(this,_).flush?.(),Nn())},Mi=function(o,e,t=!1){e.tabIndex=0,t&&e.focus(),o.tabIndex=m(this,_).sameSegment?.(o,e)??!0?-1:0,pe(this,R,so).call(this),Nn()},ic);var Mo=class{constructor(e,t){this.getItems=e,this.getStart=t}get start(){return this.getStart?.()??null}first(){return this.getItems()[0]??null}last(){let e=this.getItems();return e[e.length-1]??null}next(e){let t=this.getItems(),r=t.indexOf(e);return r===-1?null:t[r+1]??null}previous(e){let t=this.getItems(),r=t.indexOf(e);return r<=0?null:t[r-1]??null}*items(){for(let e of this.getItems())yield{element:e}}contains(e){return this.getItems().includes(e)}};function Ro(o,e="-tab"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var cc=`${h.prefix}-tab`;function dc(o,e){if("requestIdleCallback"in globalThis)return globalThis.requestIdleCallback(o,e);let t=Date.now();return setTimeout(()=>{o({didTimeout:e?.timeout?Date.now()-t>=e.timeout:!1,timeRemaining:()=>0})},e?.timeout??1)}function zt(o,e,t){let r=t?.shallow??!1,n=t?.timeout??50,i=t?.idleCallback??!1,s=`${r?":scope > ":""}:not(:defined)`,d=p=>{if(o.querySelector(s)===null||p&&p.timeRemaining()<=0){i?dc(e,{timeout:n}):e();return}dc(d,{timeout:n})};d()}var qp=0;function Me(o="id-"){let e=`${o}${qp++}`;return document.getElementById(e)?Me(o):e}var Dt=class extends N{disabledChanged(e,t){this.elementInternals&&w(this.elementInternals,"disabled",t),this.setTabs({forceDisabled:!0})}orientationChanged(e,t){this.elementInternals&&(this.elementInternals.ariaOrientation=t??yr.horizontal,kn(this.elementInternals,e,t,yr)),this.setTabs()}activeidChanged(e,t){this.tabs?.length>0&&this.changeTab(e,t)}slottedTabsChanged(e,t){this.tabs=t?.filter(r=>Ro(r))??[]}tabsChanged(e,t){this.tabs?.length>0&&this.setTabs({connectToPanel:!0})}setTabs({connectToPanel:e=!1,forceDisabled:t=!1}={}){if(!this.tabs)return;let r="";for(let n of this.tabs){if(n.slot!=="tab")continue;n.id||=Me("tab-"),t?n.disabled=this.disabled:n.disabled=n.disabled||this.disabled,!r&&!n.disabled&&(r=n.id);let i=this.activeid===n.id;if(n.toggleAttribute("focusgroupstart",i),n.setAttribute("aria-selected",i.toString()),e){let s=n.getAttribute("aria-controls")??"",d=Eo(this,s);s&&d&&(d.role??="tabpanel",d.hidden=this.activeid!==n.id,this.tabPanelMap.set(n,d))}}this.disabled||(this.activeid?this.changeTab(void 0,this.activeid):r&&(this.activeid=r))}handleFocusIn(e){let t=e.target;!Ro(t)||t.disabled||(this.activeid=t.id)}handleClick(e){if(e.isTrusted)return;let t=e.target;!Ro(t)||t.disabled||(this.activeid=t.id)}changeTab(e,t){let r=e?Eo(this,e):null,n=Eo(this,t);if(!Ro(n)||n.disabled||!this.contains(n))return;if(r){r.setAttribute("aria-selected","false"),Ro(r)&&r.disabled&&(r.tabIndex=-1);let s=this.tabPanelMap.get(r);s&&(s.hidden=!0)}n.setAttribute("aria-selected","true");let i=this.tabPanelMap.get(n);i&&(i.hidden=!1),this.activetab=n,this.change()}constructor(){super(),this.elementInternals=this.attachInternals(),this.disabled=!1,this.orientation=yr.horizontal,this.tabs=[],this.tabPanelMap=new WeakMap,this.change=()=>{this.$emit("change",this.activetab)},this.elementInternals.role="tablist",this.elementInternals.ariaOrientation=this.orientation??yr.horizontal}connectedCallback(){super.connectedCallback(),this.role??="tablist",this.hasAttribute("focusgroup")||this.setAttribute("focusgroup","tablist inline block"),zt(this,()=>{this.setTabs()},{shallow:!0})}};a([l({mode:"boolean"})],Dt.prototype,"disabled",void 0);a([l],Dt.prototype,"orientation",void 0);a([l],Dt.prototype,"activeid",void 0);a([v],Dt.prototype,"slottedTabs",void 0);a([v],Dt.prototype,"tabs",void 0);var Fn=class extends Dt{disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}tabsChanged(e,t){super.tabsChanged(e,t),this.fgItems??=new Mo(()=>this.tabs?.filter(r=>(r.getAttribute("aria-selected")==="true"||!r.disabled)&&!r.hidden)??[],()=>this.activetab??null),this.fg?this.fg.update():this.fg=new Br(this,this.fgItems,{definition:{behavior:"tablist",axis:void 0,memory:!1,wrap:!0}})}};Fn.define(tc);var uc=b`
  ${$("inline-flex")}

  :host {
    position: relative;
    flex-direction: row;
    align-items: center;
    cursor: pointer;
    box-sizing: border-box;
    justify-content: center;
    line-height: ${q};
    font-family: ${P};
    font-size: ${J};
    color: ${Ze};
    fill: currentcolor;
    grid-row: 1;
    padding: ${Z} ${Ae};
    border-radius: ${A};
    gap: 4px;
  }

  :host .tab-content {
    display: inline-flex;
    flex-direction: column;
    padding: 0 2px;
    grid-column: 3;
  }

  :host([aria-selected='true']) {
    color: ${O};
    font-weight: ${he};
  }

  /* adds hidden textContent to prevent shifting ui on bold / unbolding of text */
  :host .tab-content::after {
    content: var(--textContent);
    visibility: hidden;
    height: 0;
    line-height: ${q};
    font-weight: ${he};
  }

  :host([aria-selected='true'])::after {
    background-color: ${ke};
    border-radius: ${ve};
    content: '';
    inset: 0;
    position: absolute;
    z-index: 2;
  }

  :host([aria-selected='false']:hover)::after {
    background-color: ${ot};
    border-radius: ${ve};
    content: '';
    inset: 0;
    position: absolute;
    z-index: 1;
  }

  /*
   * TODO: Remove '(text-size-adjust: auto)' after this bug is fixed:
   * https://bugs.webkit.org/show_bug.cgi?id=298646
   * Also remove the same trick from tablist.styles.ts.
   * Using '@supports (text-size-adjust: auto)' here to exclude Safari 26 from
   * using CSS Anchor Positioning here because it crashes.
   */
  @supports (anchor-name: --a) and (text-size-adjust: auto) {
    :host([aria-selected='true'])::after {
      background-color: transparent;
    }

    :host([aria-selected='true']:hover)::after {
      background-color: ${ot};
    }
  }

  :host([aria-selected='true'][disabled])::after {
    background-color: ${D};
  }

  ::slotted([slot='start']) {
    grid-column: 2;
  }

  ::slotted([slot='end']) {
    grid-column: -1;
  }

  ::slotted([slot='start']),
  ::slotted([slot='end']) {
    display: flex;
  }
  :host([disabled]) {
    cursor: not-allowed;
    fill: ${D};
    color: ${D};
    pointer-events: none;
  }

  :host([disabled]:hover)::after {
    background-color: unset;
  }

  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) {
    border-radius: ${Pe};
    box-shadow: 0 0 0 3px ${ie};
    outline: 1px solid ${Xt};
  }

  @media (forced-colors: active) {
    :host([aria-selected='true'])::after {
      background-color: Highlight;
    }
  }
`;function Kp(o={}){return y`
    <template>
      ${qe(o)}
      <span class="tab-content"><slot></slot></span>
      ${St(o)}
    </template>
  `}var pc=Kp({});var hc={name:cc,registry:h.registry,styles:uc,template:pc};var Vo=class extends N{disabledChanged(e,t){this.setDisabledSideEffect(t)}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="tab"}connectedCallback(){super.connectedCallback(),this.slot||="tab",this.role??="tab",this.setDisabledSideEffect(this.disabled),this.styles&&this.$fastController.removeStyles(this.styles),this.styles=b`
      :host {
        --textContent: '${this.textContent}';
      }
    `,this.$fastController.addStyles(this.styles),Ke(this)}setDisabledSideEffect(e){e?this.setAttribute("aria-disabled","true"):this.removeAttribute("aria-disabled"),this.tabIndex=e&&this.getAttribute("aria-selected")!=="true"?-1:0}};a([l({mode:"boolean"})],Vo.prototype,"disabled",void 0);it(Vo,Ue);Vo.define(hc);var fc={email:"email",password:"password",tel:"tel",text:"text",url:"url"},gc=["date","datetime-local","email","month","number","password","search","tel","text","time","url","week"],mc=`${h.prefix}-text-input`;var bc=b`
  ${$("block")}

  :host {
    font-family: ${P};
    font-size: ${J};
    font-weight: ${K};
    line-height: ${q};
    max-width: 400px;
  }
  .label {
    display: flex;
    color: ${O};
    padding-bottom: ${Ut};
    flex-shrink: 0;
    padding-inline-end: ${Ce};
  }

  .label[hidden],
  :host(:empty) .label {
    display: none;
  }

  .root {
    align-items: center;
    background-color: ${L};
    border: ${T} solid ${De};
    border-bottom-color: ${be};
    border-radius: ${A};
    box-sizing: border-box;
    height: 32px;
    display: inline-flex;
    flex-direction: row;
    gap: ${le};
    padding: 0 ${Ae};
    position: relative;
    width: 100%;
  }

  :has(.control:user-invalid) {
    border-color: ${fr};
  }

  .root::after {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: -1px;
    bottom: 0px;
    right: -1px;
    height: max(2px, ${A});
    border-radius: 0 0 ${A} ${A};
    border-bottom: 2px solid ${ke};
    clip-path: inset(calc(100% - 2px) 1px 0px);
    transform: scaleX(0);
    transition-property: transform;
    transition-duration: ${To};
    transition-delay: ${At};
  }
  .control {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    color: ${O};
    border-radius: ${A};
    background: ${ye};
    font-family: ${P};
    font-weight: ${K};
    font-size: ${J};
    border: none;
    vertical-align: center;
  }
  .control:focus-visible {
    outline: 0;
    border: 0;
  }
  .control::placeholder {
    color: ${So};
  }
  :host ::slotted([slot='start']),
  :host ::slotted([slot='end']) {
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${Q};
    font-size: ${Co};
  }
  :host ::slotted([slot='start']) {
    padding-right: ${le};
  }
  :host ::slotted([slot='end']) {
    padding-left: ${le};
    gap: ${Ce};
  }
  :host(:hover) .root {
    border-color: ${ot};
    border-bottom-color: ${et};
  }
  :host(:active) .root {
    border-color: ${kt};
  }
  :host(:focus-within) .root {
    outline: transparent solid 2px;
    border-bottom: 0;
  }
  :host(:focus-within) .root::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: ${Kt};
    transition-delay: ${Tt};
  }
  :host(:focus-within:active) .root:after {
    border-bottom-color: ${pn};
  }
  :host([appearance='outline']:focus-within) .root {
    border: ${T} solid ${De};
  }
  :host(:focus-within) .control {
    color: ${O};
  }
  :host(${k}) .root {
    background: ${ye};
    border: ${T} solid ${ne};
  }
  :host(${k}) .control::placeholder,
  :host(${k}) ::slotted([slot='start']),
  :host(${k}) ::slotted([slot='end']) {
    color: ${D};
  }
  ::selection {
    color: ${Xe};
    background-color: ${ln};
  }
  :host([control-size='small']) .control {
    font-size: ${ae};
    font-weight: ${K};
    line-height: ${se};
  }
  :host([control-size='small']) .root {
    height: 24px;
    gap: ${le};
    padding: 0 ${Ne};
  }
  :host([control-size='small']) ::slotted([slot='start']),
  :host([control-size='small']) ::slotted([slot='end']) {
    font-size: ${we};
  }
  :host([control-size='large']) .control {
    font-size: ${we};
    font-weight: ${K};
    line-height: ${Se};
  }
  :host([control-size='large']) .root {
    height: 40px;
    gap: ${nt};
    padding: 0 ${Z};
  }
  :host([control-size='large']) ::slotted([slot='start']),
  :host([control-size='large']) ::slotted([slot='end']) {
    font-size: ${gn};
  }
  :host([appearance='underline']) .root {
    background: ${ye};
    border: 0;
    border-radius: 0;
    border-bottom: ${T} solid ${be};
  }
  :host([appearance='underline']:hover) .root {
    border-bottom-color: ${et};
  }
  :host([appearance='underline']:active) .root {
    border-bottom-color: ${tt};
  }
  :host([appearance='underline']:focus-within) .root {
    border: 0;
    border-bottom-color: ${tt};
  }
  :host([appearance='underline']${k}) .root {
    border-bottom-color: ${ne};
  }
  :host([appearance='filled-lighter']) .root,
  :host([appearance='filled-darker']) .root {
    border: ${T} solid ${G};
    box-shadow: ${Ao};
  }
  :host([appearance='filled-lighter']) .root {
    background: ${L};
  }
  :host([appearance='filled-darker']) .root {
    background: ${no};
  }
  :host([appearance='filled-lighter']:hover) .root,
  :host([appearance='filled-darker']:hover) .root {
    border-color: ${Fo};
  }
  :host([appearance='filled-lighter']:active) .root,
  :host([appearance='filled-darker']:active) .root {
    border-color: ${Fo};
    background: ${no};
  }
`;function Yp(o={}){return y`
    <template @keydown="${(e,t)=>e.keydownHandler(t.event)}">
      <label part="label" for="control" class="label" ${W("controlLabel")}>
        <slot ${re("defaultSlottedNodes")}></slot>
      </label>
      <div class="root" part="root">
        ${qe(o)}
        <input
          class="control"
          part="control"
          id="control"
          @change="${(e,t)=>e.changeHandler(t.event)}"
          @input="${(e,t)=>e.inputHandler(t.event)}"
          autocomplete="${e=>e.autocomplete}"
          ?disabled="${e=>e.disabled}"
          list="${e=>e.list}"
          maxlength="${e=>e.maxlength}"
          minlength="${e=>e.minlength}"
          ?multiple="${e=>e.multiple}"
          name="${e=>e.name}"
          pattern="${e=>e.pattern}"
          placeholder="${e=>e.placeholder}"
          ?readonly="${e=>e.readOnly}"
          ?required="${e=>e.required}"
          size="${e=>e.size}"
          spellcheck="${e=>e.spellcheck}"
          type="${e=>e.type}"
          value="${e=>e.value}"
          ${W("control")}
        />
        ${St(o)}
      </div>
    </template>
  `}var vc=Yp();var xc={name:mc,registry:h.registry,shadowOptions:{delegatesFocus:!0},styles:bc,template:vc};var Ri=class Ri extends N{constructor(){super(...arguments),this.type=fc.text,this.dirtyValue=!1,this.committedValue="",this.isUserInput=!1,this.elementInternals=this.attachInternals()}currentValueChanged(e,t){this.value=t}defaultSlottedNodesChanged(e,t){z.enqueue(()=>{this.controlLabel&&(this.controlLabel.hidden=!t?.some(r=>r.nodeType===Node.ELEMENT_NODE||r.nodeType===Node.TEXT_NODE&&!!r.textContent?.trim()))})}initialValueChanged(){this.dirtyValue||(this.value=this.initialValue)}readOnlyChanged(){this.$fastController.isConnected&&(this.elementInternals.ariaReadOnly=`${!!this.readOnly}`)}requiredChanged(e,t){this.$fastController.isConnected&&(this.elementInternals.ariaRequired=`${!!t}`)}controlChanged(e,t){z.enqueue(()=>{this.$fastController.isConnected&&this.setValidity()})}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage||this.control.validationMessage}get value(){return x.track(this,"value"),this.currentValue}set value(e){this.currentValue=e,this.isUserInput||(this.committedValue=e??""),this.elementInternals&&this.control&&(this.control.value=e??"",this.setFormValue(e),this.setValidity(),x.notify(this,"value"))}get willValidate(){return this.elementInternals.willValidate}get form(){return this.elementInternals.form}changeHandler(e){return this.control.value!==this.committedValue&&this.emitChange(e),!0}emitChange(e){this.committedValue=this.control.value,this.setValidity(),this.$emit("change",e,{bubbles:!0,composed:!0})}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){return e.target===this&&this.control?.click(),!0}connectedCallback(){super.connectedCallback(),this.setFormValue(this.value),this.setValidity(),Ke(this)}formResetCallback(){this.value=this.initialValue,this.dirtyValue=!1}implicitSubmit(){if(!this.elementInternals.form)return;if(this.elementInternals.form.elements.length===1){this.elementInternals.form.requestSubmit();return}let e=[...this.elementInternals.form.elements],t=e.find(n=>n.getAttribute("type")==="submit");if(t){t.click();return}e.filter(n=>gc.includes(n.getAttribute("type")??"")).length>1||this.elementInternals.form.requestSubmit()}inputHandler(e){this.dirtyValue=!0,this.isUserInput=!0;try{this.value=this.control.value}finally{this.isUserInput=!1}return!0}keydownHandler(e){return e.key!=="Enter"||e.isComposing||e.keyCode===229||e.composedPath()[0]!==this.control||(this.control.value!==this.committedValue&&this.emitChange(),this.implicitSubmit()),!0}select(){this.control.select(),this.$emit("select")}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.reportValidity()}reportValidity(){return this.elementInternals.reportValidity()}setFormValue(e,t){this.elementInternals?.setFormValue(e,e??t)}setValidity(e,t,r){if(this.elementInternals&&this.control){if(this.disabled){this.elementInternals.setValidity({});return}this.elementInternals.setValidity(e??this.control.validity,t??this.validationMessage,r??this.control)}}};Ri.formAssociated=!0;var U=Ri;a([l],U.prototype,"autocomplete",void 0);a([l({attribute:"current-value"})],U.prototype,"currentValue",void 0);a([v],U.prototype,"defaultSlottedNodes",void 0);a([l],U.prototype,"dirname",void 0);a([l({mode:"boolean"})],U.prototype,"disabled",void 0);a([l({attribute:"form"})],U.prototype,"formAttribute",void 0);a([l({attribute:"value",mode:"fromView"})],U.prototype,"initialValue",void 0);a([l],U.prototype,"list",void 0);a([l({converter:vt})],U.prototype,"maxlength",void 0);a([l({converter:vt})],U.prototype,"minlength",void 0);a([l({mode:"boolean"})],U.prototype,"multiple",void 0);a([l],U.prototype,"name",void 0);a([l],U.prototype,"pattern",void 0);a([l],U.prototype,"placeholder",void 0);a([l({attribute:"readonly",mode:"boolean"})],U.prototype,"readOnly",void 0);a([l({mode:"boolean"})],U.prototype,"required",void 0);a([l({converter:vt})],U.prototype,"size",void 0);a([l({converter:{fromView:o=>typeof o=="string"?["true",""].includes(o.trim().toLowerCase()):o,toView:o=>o==null?null:o.toString()}})],U.prototype,"spellcheck",void 0);a([l],U.prototype,"type",void 0);a([v],U.prototype,"control",void 0);a([v],U.prototype,"controlLabel",void 0);var $r=class extends U{};it($r,Ue);$r.define(xc);var yc={outline:"outline",filledLighter:"filled-lighter",filledDarker:"filled-darker"},Fx=[yc.filledLighter,yc.filledDarker];var kc=`${h.prefix}-textarea`;var Sc=b`
  ${$("inline-block")}

  :host {
    /* typography */
    --font-size: ${J};
    --line-height: ${q};

    /* layout */
    --padding-inline: ${Ae};
    --padding-block: ${qt};
    --min-block-size: 52px;
    --block-size: var(--min-block-size);
    --inline-size: 18rem;
    --border-width: ${T};
    --control-padding-inline: ${le};

    /* colors */
    --color: ${O};
    --background-color: ${L};
    --border-color: ${De};
    --border-block-end-color: ${be};
    --placeholder-color: ${So};
    --focus-indicator-color: ${ke};

    /* elevations */
    --box-shadow: none;

    /* others */
    --contain-size: size;
    --resize: none;

    color: var(--color);
    font-family: ${P};
    font-size: var(--font-size);
    font-weight: ${K};
    line-height: var(--line-height);
    position: relative;
  }

  :host(:hover) {
    --border-color: ${ot};
    --border-block-end-color: ${et};
  }

  :host(:active) {
    --border-color: ${kt};
    --border-block-end-color: ${tt};
  }

  :host(:focus-within) {
    outline: none;
  }

  :host([block]:not([hidden])) {
    display: block;
  }

  :host([size='small']) {
    --font-size: ${ae};
    --line-height: ${se};
    --min-block-size: 40px;
    --padding-block: ${Ut};
    --padding-inline: ${Ne};
    --control-padding-inline: ${le};
  }

  :host([size='large']) {
    --font-size: ${we};
    --line-height: ${Se};
    --min-block-size: 64px;
    --padding-block: ${rt};
    --padding-inline: ${Z};
    --control-padding-inline: ${Ne};
  }

  :host([resize='both']:not(${k})) {
    --resize: both;
  }

  :host([resize='horizontal']:not(${k})) {
    --resize: horizontal;
  }

  :host([resize='vertical']:not(${k})) {
    --resize: vertical;
  }

  :host([auto-resize]) {
    --block-size: auto;
    --contain-size: inline-size;
  }

  :host([appearance='filled-darker']) {
    --background-color: ${no};
    --border-color: var(--background-color);
    --border-block-end-color: var(--border-color);
  }

  :host([appearance='filled-lighter']) {
    --border-color: var(--background-color);
    --border-block-end-color: var(--border-color);
  }

  :host([appearance='filled-darker'][display-shadow]),
  :host([appearance='filled-lighter'][display-shadow]) {
    --box-shadow: ${Ao};
  }

  :host(${zl}) {
    --border-color: ${fr};
    --border-block-end-color: ${fr};
  }

  :host(${k}) {
    --color: ${D};
    --background-color: ${ye};
    --border-color: ${ne};
    --border-block-end-color: var(--border-color);
    --box-shadow: none;
    --placeholder-color: ${D};

    cursor: no-drop;
    user-select: none;
  }

  .root {
    background-color: var(--background-color);
    border: var(--border-width) solid var(--border-color);
    border-block-end-color: var(--border-block-end-color);
    border-radius: ${A};
    box-sizing: border-box;
    box-shadow: var(--box-shadow);
    contain: paint layout style var(--contain-size);
    display: grid;
    grid-template: 1fr / 1fr;
    inline-size: var(--inline-size);
    min-block-size: var(--min-block-size);
    block-size: var(--block-size);
    overflow: hidden;
    padding: var(--padding-block) var(--padding-inline);
    position: relative;
    resize: var(--resize);
  }

  :host([block]) .root {
    inline-size: auto;
  }

  .root::after {
    border-bottom: 2px solid var(--focus-indicator-color);
    border-radius: 0 0 ${A} ${A};
    box-sizing: border-box;
    clip-path: inset(calc(100% - 2px) 1px 0px);
    content: '';
    height: max(2px, ${A});
    inset: auto -1px 0;
    position: absolute;
    transform: scaleX(0);
    transition-delay: ${At};
    transition-duration: ${To};
    transition-property: transform;
  }

  :host(:focus-within) .root::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: ${Kt};
    transition-delay: ${Tt};
  }

  :host([readonly]) .root::after,
  :host(${k}) .root::after {
    content: none;
  }

  label {
    color: var(--color);
    display: flex;
    inline-size: fit-content;
    padding-block-end: ${Ut};
    padding-inline-end: ${Ce};
  }

  :host(:empty) label,
  label[hidden] {
    display: none;
  }

  .auto-sizer,
  .control {
    box-sizing: border-box;
    font: inherit;
    grid-column: 1 / -1;
    grid-row: 1 / -1;
    letter-space: inherit;
    padding: 0 var(--control-padding-inline);
  }

  .auto-sizer {
    display: none;
    padding-block-end: 2px; /* avoid scroll bar in Firefox */
    pointer-events: none;
    visibility: hidden;
    white-space: pre-wrap;
  }

  :host([auto-resize]) .auto-sizer {
    display: block;
  }

  .control {
    appearance: none;
    background-color: transparent;
    border: 0;
    color: inherit;
    field-sizing: content;
    max-block-size: 100%;
    outline: 0;
    overflow: auto;
    resize: none;
    text-align: inherit;
  }

  .control:disabled {
    cursor: inherit;
  }

  .control::placeholder {
    color: var(--placeholder-color);
  }

  ::selection {
    color: ${Xe};
    background-color: ${ln};
  }

  @media (forced-colors: active) {
    :host {
      --border-color: FieldText;
      --border-block-end-color: FieldText;
      --focus-indicator-color: Highlight;
      --placeholder-color: FieldText;
    }

    :host(:hover),
    :host(:active),
    :host(:focus-within) {
      --border-color: Highlight;
      --border-block-end-color: Highlight;
    }

    :host(${k}) {
      --color: GrayText;
      --border-color: GrayText;
      --border-block-end-color: GrayText;
      --placeholder-color: GrayText;
    }
  }
`;function Qp(){return y`
    <template>
      <label ${W("labelEl")} for="control" part="label">
        <slot name="label" ${re("labelSlottedNodes")}></slot>
      </label>
      <div class="root" part="root" ${W("rootEl")}>
        <textarea
          ${W("controlEl")}
          id="control"
          class="control"
          part="control"
          ?required="${o=>o.required}"
          ?disabled="${o=>o.disabled}"
          ?readonly="${o=>o.readOnly}"
          spellcheck="${o=>o.spellcheck}"
          autocomplete="${o=>o.autocomplete}"
          maxlength="${o=>o.maxLength}"
          minlength="${o=>o.minLength}"
          placeholder="${o=>o.placeholder}"
          @change="${o=>o.handleControlChange()}"
          @select="${o=>o.handleControlSelect()}"
          @input="${o=>o.handleControlInput()}"
        ></textarea>
      </div>
      <div hidden>
        <slot ${re("defaultSlottedNodes")}></slot>
      </div>
    </template>
  `}var Bc=Qp();var $c={name:kc,registry:h.registry,shadowOptions:{delegatesFocus:!0},styles:Sc,template:Bc};var wc=o=>o.nodeType!==Node.TEXT_NODE||!!o.nodeValue?.trim().length;var Vi=class Vi extends N{controlElChanged(){this.controlEl.spellcheck=this.spellcheck,this.controlElAttrObserver=new MutationObserver(()=>{this.setValidity()}),this.controlElAttrObserver.observe(this.controlEl,{attributes:!0,attributeFilter:["disabled","required","readonly","maxlength","minlength"]}),this.controlEl.addEventListener("input",()=>this.userInteracted=!0,{once:!0})}defaultSlottedNodesChanged(){z.enqueue(()=>{let e=this.getContent();this.defaultValue=e,this.value=e})}labelSlottedNodesChanged(){this.filteredLabelSlottedNodes=this.labelSlottedNodes.filter(wc),this.labelEl&&(this.labelEl.hidden=!this.filteredLabelSlottedNodes.length),this.filteredLabelSlottedNodes.forEach(e=>{e.toggleAttribute("disabled",this.disabled),e.required=this.required})}autoResizeChanged(){this.maybeCreateAutoSizerEl(),w(this.elementInternals,"auto-resize",this.autoResize)}disabledChanged(){this.setDisabledSideEffect(this.disabled)}get form(){return this.elementInternals.form}get labels(){return this.elementInternals.labels}readOnlyChanged(){this.elementInternals&&(this.elementInternals.ariaReadOnly=`${!!this.readOnly}`,this.setValidity())}requiredChanged(){this.elementInternals.ariaRequired=`${!!this.required}`,this.filteredLabelSlottedNodes?.length&&this.filteredLabelSlottedNodes.forEach(e=>e.required=this.required)}get textLength(){return this.controlEl.textLength}get type(){return"textarea"}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage||this.controlEl.validationMessage}get willValidate(){return this.elementInternals.willValidate}get defaultValue(){return this.controlEl?.defaultValue??this.preConnectControlEl.defaultValue}set defaultValue(e){let t=this.controlEl??this.preConnectControlEl;t.defaultValue=e,this.controlEl&&!this.userInteracted&&(this.controlEl.value=e)}get value(){return this.controlEl?.value??this.preConnectControlEl.value}set value(e){let t=this.controlEl??this.preConnectControlEl;t.value=e,this.setFormValue(e),this.setValidity()}constructor(){super(),this.elementInternals=this.attachInternals(),this.filteredLabelSlottedNodes=[],this.labelSlottedNodes=[],this.userInteracted=!1,this.preConnectControlEl=document.createElement("textarea"),this.autoResize=!1,this.disabled=!1,this.readOnly=!1,this.required=!1,this.spellcheck=!1}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>{if(!this.$fastController.isConnected)return;let e=this.preConnectControlEl,t=this.getContent();this.defaultValue=t||e?.defaultValue||"",this.value=e?.value||this.defaultValue,this.setFormValue(this.value),this.setValidity(),this.preConnectControlEl=null,this.maybeCreateAutoSizerEl(),Ke(this)})}disconnectedCallback(){super.disconnectedCallback(),this.autoSizerObserver?.disconnect(),this.controlElAttrObserver?.disconnect()}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(e){this.setDisabledSideEffect(e),this.setValidity()}setFormValue(e,t){this.elementInternals.setFormValue(e,e??t)}checkValidity(){return this.elementInternals.checkValidity()}reportValidity(){return this.elementInternals.reportValidity()}setCustomValidity(e){this.elementInternals?.setValidity({customError:!!e},e?e.toString():void 0),this.reportValidity()}setValidity(e,t,r){this.elementInternals&&(this.disabled||this.readOnly?this.elementInternals.setValidity({}):this.elementInternals.setValidity(e??this.controlEl?.validity,t??this.controlEl?.validationMessage,r??this.controlEl),this.userInteracted&&this.toggleUserValidityState())}select(){this.controlEl.select()}getContent(){return this.defaultSlottedNodes?.map(e=>{switch(e.nodeType){case Node.ELEMENT_NODE:return e.outerHTML;case Node.TEXT_NODE:return e.textContent.trim();default:return""}}).join("")||""}setDisabledSideEffect(e){this.elementInternals.ariaDisabled=`${e}`,this.controlEl&&(this.controlEl.disabled=e),this.filteredLabelSlottedNodes?.length&&this.filteredLabelSlottedNodes.forEach(t=>t.toggleAttribute("disabled",this.disabled))}toggleUserValidityState(){w(this.elementInternals,"user-invalid",!this.validity.valid),w(this.elementInternals,"user-valid",this.validity.valid)}maybeCreateAutoSizerEl(){if(!CSS.supports("field-sizing: content")){if(!this.autoResize){this.autoSizerEl?.remove(),this.autoSizerObserver?.disconnect();return}this.autoSizerEl||(this.autoSizerEl=document.createElement("div"),this.autoSizerEl.classList.add("auto-sizer"),this.autoSizerEl.ariaHidden="true"),this.rootEl?.prepend(this.autoSizerEl),this.autoSizerObserver||(this.autoSizerObserver=new ResizeObserver((e,t)=>{let r=window.getComputedStyle(this).writingMode.startsWith("horizontal")?"height":"width";this.style.getPropertyValue(r)!==""&&(this.autoSizerEl?.remove(),t.disconnect())})),this.autoSizerObserver.observe(this)}}handleControlInput(){this.autoResize&&this.autoSizerEl&&(this.autoSizerEl.textContent=this.value+" "),this.setFormValue(this.value),this.setValidity()}handleControlChange(){this.toggleUserValidityState(),this.$emit("change")}handleControlSelect(){this.$emit("select")}};Vi.formAssociated=!0;var xe=Vi;a([v],xe.prototype,"controlEl",void 0);a([v],xe.prototype,"defaultSlottedNodes",void 0);a([v],xe.prototype,"labelSlottedNodes",void 0);a([l],xe.prototype,"autocomplete",void 0);a([l({attribute:"auto-resize",mode:"boolean"})],xe.prototype,"autoResize",void 0);a([l({attribute:"dirname"})],xe.prototype,"dirName",void 0);a([l({mode:"boolean"})],xe.prototype,"disabled",void 0);a([l({attribute:"form"})],xe.prototype,"initialForm",void 0);a([l({attribute:"maxlength",converter:vt})],xe.prototype,"maxLength",void 0);a([l({attribute:"minlength",converter:vt})],xe.prototype,"minLength",void 0);a([l],xe.prototype,"name",void 0);a([l],xe.prototype,"placeholder",void 0);a([l({attribute:"readonly",mode:"boolean"})],xe.prototype,"readOnly",void 0);a([l({mode:"boolean"})],xe.prototype,"required",void 0);a([l({converter:{fromView:o=>typeof o=="string"?["true",""].includes(o.trim().toLowerCase()):o,toView:o=>o==null?null:o.toString()}})],xe.prototype,"spellcheck",void 0);var wr=class extends xe{labelSlottedNodesChanged(){super.labelSlottedNodesChanged(),this.labelSlottedNodes.forEach(e=>{this.size?e.setAttribute("size",this.size):e.removeAttribute("size")})}handleChange(e,t){switch(t){case"size":this.labelSlottedNodes.forEach(r=>{this.size?r.setAttribute("size",this.size):r.removeAttribute("size")});break}}connectedCallback(){super.connectedCallback(),x.getNotifier(this).subscribe(this,"size")}disconnectedCallback(){super.disconnectedCallback(),x.getNotifier(this).unsubscribe(this,"size")}};a([l],wr.prototype,"size",void 0);wr.define($c);var Nc=Be,Fc={singleValue:"single-value"},Pc=`${h.prefix}-slider`;var Cc=b`
  ${$("inline-grid")}

  :host {
    --thumb-size: 20px;
    --track-margin-inline: calc(var(--thumb-size) / 2);
    --track-size: 4px;
    --track-overhang: calc(var(--track-size) / -2);
    --rail-color: ${pt};
    --track-color: ${be};
    --slider-direction: 90deg;
    --border-radius: ${A};
    --step-marker-inset: var(--track-overhang) -1px;

    position: relative;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    outline: none;
    user-select: none;
    touch-action: none;
    min-width: 120px;
    min-height: 32px;
    grid-template-rows: 1fr var(--thumb-size) 1fr;
    grid-template-columns: var(--track-margin-inline) 1fr var(--track-margin-inline);
  }

  :host(:hover) {
    --rail-color: ${ht};
  }

  :host(:active) {
    --rail-color: ${ft};
  }

  :host(${k}) {
    --rail-color: ${D};
    --track-color: ${Ge};
  }

  :host(:not(${k})) {
    cursor: pointer;
  }

  :host(:dir(rtl)) {
    --slider-direction: -90deg;
  }

  :host([size='small']) {
    --thumb-size: 16px;
    --track-overhang: -1px;
    --track-size: 2px;
    --border-radius: ${Pe};
  }

  :host([orientation='vertical']) {
    --slider-direction: 0deg;
    --step-marker-inset: -1px var(--track-overhang);
    min-height: 120px;
    grid-template-rows: var(--track-margin-inline) 1fr var(--track-margin-inline);
    grid-template-columns: 1fr var(--thumb-size) 1fr;
    width: unset;
    min-width: 32px;
    justify-items: center;
  }

  :host(:not([slot='input']):focus-visible) {
    box-shadow: 0 0 0 2pt ${ie};
    outline: 1px solid ${Xt};
  }

  :host:after,
  .track {
    height: var(--track-size);
    width: 100%;
  }

  :host:after {
    background-image: linear-gradient(
      var(--slider-direction),
      var(--rail-color) 0%,
      var(--rail-color) 50%,
      var(--track-color) 50.1%,
      var(--track-color) 100%
    );
    border-radius: var(--border-radius);
    content: '';
    grid-row: 1 / -1;
    grid-column: 1 / -1;
  }

  .track {
    position: relative;
    background-color: var(--track-color);
    grid-row: 2 / 2;
    grid-column: 2 / 2;
    forced-color-adjust: none;
    overflow: hidden;
  }

  :host([orientation='vertical'])::after,
  :host([orientation='vertical']) .track {
    height: 100%;
    width: var(--track-size);
  }

  .track::before {
    content: '';
    position: absolute;
    height: 100%;
    border-radius: inherit;
    inset-inline-start: 0;
    width: var(--slider-progress);
  }

  :host(:dir(rtl)) .track::before {
    width: calc(100% - var(--slider-progress));
  }

  :host([orientation='vertical']) .track::before {
    width: 100%;
    bottom: 0;
    height: var(--slider-progress);
  }

  :host([step]) .track::after {
    content: '';
    position: absolute;
    border-radius: inherit;
    inset: var(--step-marker-inset);
    background-image: repeating-linear-gradient(
      var(--slider-direction),
      #0000 0%,
      #0000 calc(var(--step-rate) - 1px),
      ${L} calc(var(--step-rate) - 1px),
      ${L} var(--step-rate)
    );
  }

  .thumb-container {
    position: absolute;
    grid-row: 2 / 2;
    grid-column: 2 / 2;
    transform: translateX(-50%);
    left: var(--slider-thumb);
  }

  :host([orientation='vertical']) .thumb-container {
    transform: translateY(50%);
    left: unset;
    bottom: var(--slider-thumb);
  }

  :host(:not(:active)) :is(.thumb-container, .track::before) {
    transition: all 0.2s ease;
  }

  .thumb {
    width: var(--thumb-size);
    height: var(--thumb-size);
    border-radius: ${ve};
    box-shadow: 0 0 0 calc(var(--thumb-size) * 0.2) ${L} inset;
    border: calc(var(--thumb-size) * 0.05) solid ${De};
    box-sizing: border-box;
  }

  .thumb,
  .track::before {
    background-color: var(--rail-color);
  }

  @media (forced-colors: active) {
    .track:hover,
    .track:active,
    .track {
      background: WindowText;
    }
    .thumb:hover,
    .thumb:active,
    .thumb {
      background: ButtonText;
    }

    :host(:hover) .track::before,
    :host(:active) .track::before,
    .track::before {
      background: Highlight;
    }
  }
`;function Jp(o={}){return y`
    <template
      @pointerdown="${(e,t)=>e.handlePointerDown(t.event)}"
      @keydown="${(e,t)=>e.handleKeydown(t.event)}"
    >
      <div ${W("track")} part="track-container" class="track" style="${e=>e.position}"></div>
      <div
        ${W("thumb")}
        part="thumb-container"
        class="thumb-container"
        style="${e=>e.position}"
        @pointerdown="${(e,t)=>e.handleThumbPointerDown(t.event)}"
      >
        <slot name="thumb">${ce(o.thumb)}</slot>
      </div>
    </template>
  `}var Ac=Jp({thumb:'<div class="thumb"></div>'});var Tc={name:Pc,registry:h.registry,styles:Cc,template:Ac};var Bt={ltr:"ltr",rtl:"rtl"},Pn=o=>o.closest("[dir]")?.dir==="rtl"?Bt.rtl:Bt.ltr;function Cn(o,e,t){return Math.min(Math.max(t,o),e)}var An={fromView(o){let e=parseFloat(o);return Number.isNaN(e)?"":e.toString()},toView(o){let e=parseFloat(o);return Number.isNaN(e)?void 0:e.toString()}};function _i(o,e,t,r){let n=Cn(0,1,(o-e)/(t-e));return r===Bt.rtl&&(n=1-n),n}var Wi=class Wi extends N{get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}handleChange(e,t){switch(t){case"min":case"max":this.setSliderPosition();case"step":this.handleStepStyles();break}}handleStepStyles(){if(this.step){let e=100/Math.floor((this.maxAsNumber-this.minAsNumber)/this.stepAsNumber);this.stepStyles!==void 0&&this.$fastController.removeStyles(this.stepStyles),this.stepStyles=b`
        :host {
          --step-rate: ${e}%;
        }
      `,this.$fastController.addStyles(this.stepStyles)}else this.stepStyles!==void 0&&this.$fastController.removeStyles(this.stepStyles)}initialValueChanged(e,t){this.$fastController.isConnected?this.value=t:this._value=t}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage}get willValidate(){return this.elementInternals.willValidate}checkValidity(){return this.elementInternals.checkValidity()}reportValidity(){return this.elementInternals.reportValidity()}setCustomValidity(e){this.setValidity({customError:!!e},e)}setValidity(e,t,r){if(this.$fastController.isConnected){if(this.isDisabled){this.elementInternals.setValidity({});return}this.elementInternals.setValidity({customError:!!t,...e},t??this.validationMessage,r)}}get value(){return x.track(this,"value"),this._value?.toString()??""}set value(e){if(!this.$fastController.isConnected){this._value=e.toString();return}let t=parseFloat(e),r=Cn(this.minAsNumber,this.maxAsNumber,this.convertToConstrainedValue(t)).toString();if(r!==e){this.value=r;return}this._value=e.toString(),this.elementInternals.ariaValueNow=this._value,this.elementInternals.ariaValueText=this.valueTextFormatter(this._value),this.setSliderPosition(),this.$emit("change"),this.setFormValue(e),x.notify(this,"value")}formResetCallback(){this.value=this.initialValue??this.midpoint}formDisabledCallback(e){this.setDisabledSideEffect(e)}setFormValue(e,t){this.elementInternals.setFormValue(e,e??t)}directionChanged(){this.setSliderPosition()}get valueAsNumber(){return parseFloat(this.value)}set valueAsNumber(e){this.value=e.toString()}valueTextFormatterChanged(){typeof this.valueTextFormatter=="function"?this.elementInternals.ariaValueText=this.valueTextFormatter(this._value):this.elementInternals.ariaValueText=""}disabledChanged(){this.setDisabledSideEffect(this.disabled)}get isDisabled(){return this.disabled||this.elementInternals?.ariaDisabled==="true"||this.isConnected&&this.matches(":disabled")}minChanged(){this.elementInternals.ariaValueMin=`${this.minAsNumber}`,this.$fastController.isConnected&&this.minAsNumber>this.valueAsNumber&&(this.value=this.min)}get minAsNumber(){if(this.min!==void 0){let e=parseFloat(this.min);if(!Number.isNaN(e))return e}return 0}maxChanged(){this.elementInternals.ariaValueMax=`${this.maxAsNumber}`,this.$fastController.isConnected&&this.maxAsNumber<this.valueAsNumber&&(this.value=this.max)}get maxAsNumber(){if(this.max!==void 0){let e=parseFloat(this.max);if(!Number.isNaN(e))return e}return 100}stepChanged(){this.updateStepMultiplier(),this.$fastController.isConnected&&(this.value=this._value)}get stepAsNumber(){if(this.step!==void 0){let e=parseFloat(this.step);if(!Number.isNaN(e)&&e>0)return e}return 1}orientationChanged(e,t){this.elementInternals.ariaOrientation=t??Be.horizontal,this.$fastController.isConnected&&this.setSliderPosition()}constructor(){super(),this.elementInternals=this.attachInternals(),this.direction=Bt.ltr,this.isDragging=!1,this.trackWidth=0,this.trackMinWidth=0,this.trackHeight=0,this.trackLeft=0,this.trackMinHeight=0,this.valueTextFormatter=()=>"",this.disabled=!1,this.min="",this.max="",this.step="",this.mode=Fc.singleValue,this.setupTrackConstraints=()=>{let e=this.track.getBoundingClientRect();this.trackWidth=this.track.clientWidth,this.trackMinWidth=this.track.clientLeft,this.trackHeight=e.top,this.trackMinHeight=e.bottom,this.trackLeft=this.getBoundingClientRect().left,this.trackWidth===0&&(this.trackWidth=1)},this.handleThumbPointerDown=e=>{if(this.isDisabled)return!0;let t=e!==null?window.addEventListener:window.removeEventListener;return t("pointerup",this.handleWindowPointerUp),t("pointermove",this.handlePointerMove,{passive:!0}),t("touchmove",this.handlePointerMove,{passive:!0}),t("touchend",this.handleWindowPointerUp),this.isDragging=e!==null,!0},this.handlePointerMove=e=>{if(this.isDisabled||e.defaultPrevented)return;let t=window.TouchEvent&&e instanceof TouchEvent?e.touches[0]:e,r=this.thumb.getBoundingClientRect().width,n=this.orientation===Be.vertical?t.pageY-document.documentElement.scrollTop:t.pageX-document.documentElement.scrollLeft-this.trackLeft-r/2;this.value=`${this.calculateNewValue(n)}`},this.handleWindowPointerUp=()=>{this.stopDragging()},this.stopDragging=()=>{this.isDragging=!1,this.handlePointerDown(null),this.handleThumbPointerDown(null)},this.handlePointerDown=e=>{if(e===null||!this.isDisabled){let t=e!==null?window.addEventListener:window.removeEventListener,r=e!==null?document.addEventListener:document.removeEventListener;t("pointerup",this.handleWindowPointerUp),r("mouseleave",this.handleWindowPointerUp),t("pointermove",this.handlePointerMove);let n=this.thumb.getBoundingClientRect().width;if(e){this.setupTrackConstraints();let i=this.orientation===Be.vertical?e.pageY-document.documentElement.scrollTop:e.pageX-document.documentElement.scrollLeft-this.trackLeft-n/2;this.value=`${this.calculateNewValue(i)}`}}return!0},this.elementInternals.role="slider",this.elementInternals.ariaOrientation=this.orientation??Nc.horizontal}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>{if(!this.$fastController.isConnected)return;this.direction=Pn(this),this.setDisabledSideEffect(this.disabled),this.updateStepMultiplier(),this.setupTrackConstraints(),this.setupDefaultValue(),this.setSliderPosition(),this.handleStepStyles();let e=x.getNotifier(this);e.subscribe(this,"max"),e.subscribe(this,"min"),e.subscribe(this,"step")}),Ke(this)}disconnectedCallback(){super.disconnectedCallback();let e=x.getNotifier(this);e.unsubscribe(this,"max"),e.unsubscribe(this,"min"),e.unsubscribe(this,"step")}increment(){let e=this.direction!==Bt.rtl?Number(this.value)+this.stepAsNumber:Number(this.value)-this.stepAsNumber,t=this.convertToConstrainedValue(e),r=t<this.maxAsNumber?`${t}`:`${this.maxAsNumber}`;this.value=r}decrement(){let e=this.direction!==Bt.rtl?Number(this.value)-Number(this.stepAsNumber):Number(this.value)+Number(this.stepAsNumber),t=this.convertToConstrainedValue(e),r=t>this.minAsNumber?`${t}`:`${this.minAsNumber}`;this.value=r}handleKeydown(e){if(this.isDisabled)return!0;switch(e.key){case"Home":e.preventDefault(),this.value=this.direction!==Bt.rtl&&this.orientation!==Be.vertical?`${this.minAsNumber}`:`${this.maxAsNumber}`;break;case"End":e.preventDefault(),this.value=this.direction!==Bt.rtl&&this.orientation!==Be.vertical?`${this.maxAsNumber}`:`${this.minAsNumber}`;break;case"ArrowRight":case"ArrowUp":e.shiftKey||(e.preventDefault(),this.increment());break;case"ArrowLeft":case"ArrowDown":e.shiftKey||(e.preventDefault(),this.decrement());break}return!0}setSliderPosition(){let t=_i(parseFloat(this.value),this.minAsNumber,this.maxAsNumber,this.orientation===Be.vertical?void 0:this.direction)*100;this.position=`--slider-thumb: ${t}%; --slider-progress: ${t}%`}updateStepMultiplier(){let e=this.stepAsNumber+"",t=this.stepAsNumber%1?e.length-e.indexOf(".")-1:0;this.stepMultiplier=Math.pow(10,t)}get midpoint(){return`${this.convertToConstrainedValue((this.maxAsNumber+this.minAsNumber)/2)}`}setupDefaultValue(){this._value||(this.value=this.initialValue??this.midpoint),!Number.isNaN(this.valueAsNumber)&&(this.valueAsNumber<this.minAsNumber||this.valueAsNumber>this.maxAsNumber)&&(this.value=this.midpoint),this.elementInternals.ariaValueNow=this.value}calculateNewValue(e){this.setupTrackConstraints();let t=_i(e,this.orientation===Be.vertical?this.trackMinHeight:this.trackMinWidth,this.orientation===Be.vertical?this.trackHeight:this.trackWidth,this.orientation===Be.vertical?void 0:this.direction),r=(this.maxAsNumber-this.minAsNumber)*t+this.minAsNumber;return this.convertToConstrainedValue(r)}convertToConstrainedValue(e){isNaN(e)&&(e=this.minAsNumber);let t=e-this.minAsNumber,r=Math.round(t/this.stepAsNumber),n=t-r*(this.stepMultiplier*this.stepAsNumber)/this.stepMultiplier;return t=n>=Number(this.stepAsNumber)/2?t-n+Number(this.stepAsNumber):t-n,t+this.minAsNumber}setDisabledSideEffect(e=this.isDisabled){z.enqueue(()=>{this.elementInternals.ariaDisabled=e.toString(),this.tabIndex=e?-1:0})}};Wi.formAssociated=!0;var ge=Wi;a([l({attribute:"value",mode:"fromView"})],ge.prototype,"initialValue",void 0);a([v],ge.prototype,"direction",void 0);a([v],ge.prototype,"isDragging",void 0);a([v],ge.prototype,"position",void 0);a([v],ge.prototype,"trackWidth",void 0);a([v],ge.prototype,"trackMinWidth",void 0);a([v],ge.prototype,"trackHeight",void 0);a([v],ge.prototype,"trackLeft",void 0);a([v],ge.prototype,"trackMinHeight",void 0);a([v],ge.prototype,"valueTextFormatter",void 0);a([l({mode:"boolean"})],ge.prototype,"disabled",void 0);a([l({converter:An})],ge.prototype,"min",void 0);a([l({converter:An})],ge.prototype,"max",void 0);a([l({converter:An})],ge.prototype,"step",void 0);a([l],ge.prototype,"orientation",void 0);a([l],ge.prototype,"mode",void 0);ge.define(Tc);var Ic=`${h.prefix}-switch`;var Hc=b`
  ${$("inline-flex")}

  :host {
    box-sizing: border-box;
    align-items: center;
    flex-direction: row;
    outline: none;
    user-select: none;
    contain: content;
    padding: 0 ${le};
    width: 40px;
    height: 20px;
    background-color: ${ye};
    border: 1px solid ${be};
    border-radius: ${ve};
  }

  :host(:enabled) {
    cursor: pointer;
  }

  :host(:hover) {
    background: none;
    border-color: ${et};
  }
  :host(:active) {
    border-color: ${tt};
  }
  :host(${k}),
  :host([readonly]) {
    border: 1px solid ${ne};
    background-color: none;
    pointer: default;
  }
  :host(${F}) {
    background: ${pt};
    border-color: ${pt};
  }
  :host(${F}:hover) {
    background: ${ht};
    border-color: ${ht};
  }
  :host(${F}:active) {
    background: ${ft};
    border-color: ${ft};
  }
  :host(${F}${k}) {
    background: ${Ge};
    border-color: ${ne};
  }
  .checked-indicator {
    height: 14px;
    width: 14px;
    border-radius: 50%;
    margin-inline-start: 0;
    background-color: ${Q};
    transition-duration: ${Kt};
    transition-timing-function: ${yn};
    transition-property: margin-inline-start;
  }
  :host(${F}) .checked-indicator {
    background-color: ${Xe};
    margin-inline-start: calc(100% - 14px);
  }
  :host(${F}:hover) .checked-indicator {
    background: ${vs};
  }
  :host(${F}:active) .checked-indicator {
    background: ${xs};
  }
  :host(:hover) .checked-indicator {
    background-color: ${gs};
  }
  :host(:active) .checked-indicator {
    background-color: ${ms};
  }
  :host(${k}) .checked-indicator,
  :host([readonly]) .checked-indicator {
    background: ${D};
  }
  :host(${F}${k}) .checked-indicator {
    background: ${D};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']):focus-visible) {
    border-color: ${G};
    outline: ${Le} solid ${G};
    outline-offset: 1px;
    box-shadow: ${vn}, 0 0 0 2px ${ie};
  }

  @media (forced-colors: active) {
    :host {
      border-color: InactiveBorder;
    }
    :host(${F}),
    :host(${F}:active),
    :host(${F}:hover) {
      background: Highlight;
      border-color: Highlight;
    }
    .checked-indicator,
    :host(:hover) .checked-indicator,
    :host(:active) .checked-indicator {
      background-color: CanvasText;
    }
    :host(${F}) .checked-indicator,
    :host(${F}:hover) .checked-indicator,
    :host(${F}:active) .checked-indicator {
      background-color: HighlightText;
    }
    :host(${k}) .checked-indicator,
    :host(${F}${k}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;function Zp(o={}){return y`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @input="${(e,t)=>e.inputHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @keyup="${(e,t)=>e.keyupHandler(t.event)}"
    >
      <slot name="switch">${ce(o.switch)}</slot>
    </template>
  `}var Ec=Zp({switch:'<span class="checked-indicator" part="checked-indicator"></span>'});var Oc={name:Ic,registry:h.registry,styles:Hc,template:Ec};var ji=class ji extends N{constructor(){super(...arguments),this.initialValue="on",this._keydownPressed=!1,this.dirtyChecked=!1,this.elementInternals=this.attachInternals(),this._validationFallbackMessage="",this._value=this.initialValue}get checked(){return x.track(this,"checked"),!!this._checked}set checked(e){this._checked=e,this.setFormValue(e?this.value:null),this.setValidity(),this.setAriaChecked(),w(this.elementInternals,"checked",e),x.notify(this,"checked")}disabledChanged(e,t){this.disabled?this.removeAttribute("tabindex"):this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0,this.elementInternals.ariaDisabled=this.disabled?"true":"false",w(this.elementInternals,"disabled",this.disabled)}disabledAttributeChanged(e,t){this.disabled=!!t}initialCheckedChanged(e,t){this.dirtyChecked||(this.checked=!!t)}initialValueChanged(e,t){this._value=t}requiredChanged(e,t){this.elementInternals&&(this.setValidity(),this.elementInternals.ariaRequired=this.required?"true":"false")}get form(){return this.elementInternals.form}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get validationMessage(){if(this.elementInternals?.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="checkbox",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return this._validationFallbackMessage}get validity(){return this.elementInternals.validity}get value(){return x.track(this,"value"),this._value}set value(e){this._value=e,this.elementInternals&&(this.setFormValue(e),this.setValidity()),x.notify(this,"value")}get willValidate(){return this.elementInternals.willValidate}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;this.dirtyChecked=!0;let t=this.checked;return this.toggleChecked(),t!==this.checked&&(this.$emit("change"),this.$emit("input")),!0}connectedCallback(){super.connectedCallback(),this.disabled=!!this.disabledAttribute,this.setAriaChecked(),this.setValidity(),Ke(this)}inputHandler(e){return this.setFormValue(this.value),this.setValidity(),!0}keydownHandler(e){if(e.key!==" ")return!0;this._keydownPressed=!0}keyupHandler(e){if(!this._keydownPressed||e.key!==" ")return!0;this._keydownPressed=!1,this.click()}formResetCallback(){this.checked=this.initialChecked??!1,this.dirtyChecked=!1,this.setValidity()}reportValidity(){return this.elementInternals.reportValidity()}setAriaChecked(e=this.checked){this.elementInternals&&(this.elementInternals.ariaChecked=e?"true":"false")}setFormValue(e,t){this.elementInternals?.setFormValue(e,e??t)}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.setValidity()}setValidity(e,t,r){if(this.elementInternals){if(this.disabled||!this.required){this.elementInternals.setValidity({});return}this.elementInternals.setValidity({valueMissing:!!this.required&&!this.checked,...e},t??this.validationMessage,r)}}toggleChecked(e=!this.checked){this.checked=e}};ji.formAssociated=!0;var Re=ji;a([v],Re.prototype,"disabled",void 0);a([l({attribute:"disabled",mode:"boolean"})],Re.prototype,"disabledAttribute",void 0);a([l({attribute:"form"})],Re.prototype,"formAttribute",void 0);a([l({attribute:"checked",mode:"boolean"})],Re.prototype,"initialChecked",void 0);a([l({attribute:"value",mode:"fromView"})],Re.prototype,"initialValue",void 0);a([l],Re.prototype,"name",void 0);a([l({mode:"boolean"})],Re.prototype,"required",void 0);var Tn=class extends Re{constructor(){super(),this.elementInternals.role="switch"}};Tn.define(Oc);var zc=`${h.prefix}-checkbox`;var Dc=b`
  ${$("inline-flex")}

  :host {
    --size: 16px;
    background-color: ${L};
    border-radius: ${Pe};
    border: ${T} solid ${be};
    box-sizing: border-box;
    cursor: pointer;
    position: relative;
    width: var(--size);
  }

  :host,
  .indeterminate-indicator,
  .checked-indicator {
    aspect-ratio: 1;
  }

  :host(:hover) {
    border-color: ${et};
  }

  :host(:active) {
    border-color: ${tt};
  }

  :host(${F}:hover) {
    background-color: ${ht};
    border-color: ${Es};
  }

  :host(${F}:active) {
    background-color: ${ft};
    border-color: ${pn};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']))::after {
    content: '';
    position: absolute;
    inset: -8px;
    box-sizing: border-box;
    outline: none;
    border: ${Le} solid ${G};
    border-radius: ${A};
  }

  :host(:not([slot='input']):focus-visible)::after {
    border-color: ${ie};
  }

  .indeterminate-indicator,
  .checked-indicator {
    color: ${Xe};
    inset: 0;
    margin: auto;
    position: absolute;
  }

  ::slotted([slot='checked-indicator']),
  .checked-indicator {
    fill: currentColor;
    display: inline-flex;
    flex: 1 0 auto;
    width: 12px;
  }

  :host(:not(${F})) *:is(::slotted([slot='checked-indicator']), .checked-indicator) {
    display: none;
  }

  :host(${F}),
  :host(${Yt}) {
    border-color: ${ke};
  }

  :host(${F}),
  :host(${Yt}) .indeterminate-indicator {
    background-color: ${pt};
  }

  :host(${Yt}) .indeterminate-indicator {
    border-radius: ${Pe};
    position: absolute;
    width: calc(var(--size) / 2);
    inset: 0;
  }

  :host([size='large']) {
    --size: 20px;
  }

  :host([size='large']) ::slotted([slot='checked-indicator']),
  :host([size='large']) .checked-indicator {
    width: 16px;
  }

  :host([shape='circular']),
  :host([shape='circular']) .indeterminate-indicator {
    border-radius: ${ve};
  }

  :host(${k}),
  :host(${k}${F}) {
    background-color: ${Ge};
    border-color: ${ne};
  }

  :host(${k}) {
    cursor: unset;
  }

  :host(${k}${Yt}) .indeterminate-indicator {
    background-color: ${ne};
  }

  :host(${k}${F}) .checked-indicator {
    color: ${ne};
  }

  @media (forced-colors: active) {
    :host {
      border-color: FieldText;
    }

    :host(:not([slot='input']:focus-visible))::after {
      border-color: Canvas;
    }

    :host(:not(${k}):hover),
    :host(${F}:not(${k}):hover),
    :host(:not([slot='input']):focus-visible)::after {
      border-color: Highlight;
    }

    .indeterminate-indicator,
    .checked-indicator {
      color: HighlightText;
    }

    :host(${F}),
    :host(${Yt}) .indeterminate-indicator {
      background-color: FieldText;
    }

    :host(${F}:not(${k}):hover),
    :host(${Yt}:not(${k}):hover) .indeterminate-indicator {
      background-color: Highlight;
    }

    :host(${k}) {
      border-color: GrayText;
    }

    :host(${k}${Yt}) .indeterminate-indicator {
      background-color: GrayText;
    }

    :host(${k}),
    :host(${k}${F}) .checked-indicator {
      color: GrayText;
    }
  }
`;var eh=y.partial(`
    <svg
        fill="currentColor"
        aria-hidden="true"
        class="checked-indicator"
        width="1em"
        height="1em"
        viewBox="0 0 12 12"
        xmlns="http://www.w3.org/2000/svg">
            <path d="M9.76 3.2c.3.29.32.76.04 1.06l-4.25 4.5a.75.75 0 0 1-1.08.02L2.22 6.53a.75.75 0 0 1 1.06-1.06l1.7 1.7L8.7 3.24a.75.75 0 0 1 1.06-.04Z" fill="currentColor"></path>
    </svg>
`),th=y.partial(`
    <span class="indeterminate-indicator"></span>
`);function oh(o={}){return y`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @input="${(e,t)=>e.inputHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @keyup="${(e,t)=>e.keyupHandler(t.event)}"
    >
      <slot name="checked-indicator">${ce(o.checkedIndicator)}</slot>
      <slot name="indeterminate-indicator">${ce(o.indeterminateIndicator)}</slot>
    </template>
  `}var Lc=oh({checkedIndicator:eh,indeterminateIndicator:th});var Mc={name:zc,registry:h.registry,styles:Dc,template:Lc};var Nr=class extends Re{indeterminateChanged(e,t){this.setAriaChecked(),w(this.elementInternals,"indeterminate",t)}constructor(){super(),this.elementInternals.role="checkbox"}setAriaChecked(e=this.checked){if(this.indeterminate){this.elementInternals.ariaChecked="mixed";return}super.setAriaChecked(e)}toggleChecked(e=!this.checked){this.indeterminate=!1,super.toggleChecked(e)}};a([v],Nr.prototype,"indeterminate",void 0);Nr.define(Mc);var _o={nonModal:"non-modal",modal:"modal",inline:"inline"},Rc=`${h.prefix}-drawer`;var Vc=b`
  ${$("block")}

  :host {
    --dialog-backdrop: ${$i};
  }

  :host([type='non-modal']) dialog[open]::backdrop {
    display: none;
  }

  :host([type='non-modal']) dialog {
    position: fixed;
    top: 0;
    bottom: 0;
  }

  :host([type='inline']) {
    height: 100%;
    width: fit-content;
  }

  :host([type='inline']) dialog[open] {
    box-shadow: none;
    position: relative;
  }

  :host([size='small']) dialog {
    width: 320px;
    max-width: 320px;
  }

  :host([size='large']) dialog {
    width: 940px;
    max-width: 940px;
  }

  :host([size='full']) dialog {
    width: 100%;
    max-width: 100%;
  }

  :host([position='end']) dialog {
    margin-inline-start: auto;
    margin-inline-end: 0;
  }

  dialog {
    background: ${L};
    border-radius: 0;
    border: ${T} solid ${G};
    border-inline-end-color: ${G};
    border-inline-start-color: var(--drawer-separator, ${G});
    box-shadow: ${ll};
    box-sizing: border-box;
    color: ${O};
    font-family: ${P};
    font-size: ${J};
    font-weight: ${K};
    height: 100%;
    line-height: ${q};
    margin-inline-end: auto;
    margin-inline-start: 0;
    max-height: 100vh;
    max-width: calc(100vw - ${ul});
    outline: none;
    padding: 0;
    bottom: 0;
    top: 0;
    width: var(--drawer-width, 592px);
    z-index: var(--drawer-elevation, 1000);
  }

  dialog::backdrop {
    background: var(--dialog-backdrop);
  }

  @layer animations {
    /* Disable animations for reduced motion */
    @media (prefers-reduced-motion: no-preference) {
      dialog {
        transition: display allow-discrete, opacity, overlay allow-discrete, transform;
        transition-duration: ${Fi};
        transition-timing-function: ${Tt};
      }

      /* Exit styles for dialog */
      :host dialog:not([open]) {
        transform: translateX(-100%);
        transition-timing-function: ${At};
      }
      :host([position='end']) dialog:not([open]) {
        transform: translateX(100%);
        transition-timing-function: ${At};
      }

      dialog[open] {
        transform: translateX(0);
      }

      dialog::backdrop {
        transition: display allow-discrete, opacity, overlay allow-discrete, scale;
        transition-duration: ${Fi};
        transition-timing-function: ${Tt};
        background: var(--dialog-backdrop, ${$i});
        opacity: 0;
      }

      dialog[open]::backdrop {
        opacity: 1;
      }

      dialog::backdrop {
        transition-timing-function: ${bl};
      }
    }

    @starting-style {
      dialog[open] {
        transform: translateX(-100%);
      }
      :host([position='end']) dialog[open] {
        transform: translateX(100%);
      }
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
  }
`;function rh(){return y`
    <dialog
      class="dialog"
      part="dialog"
      aria-describedby="${o=>o.dialogDescribedby}"
      aria-labelledby="${o=>o.dialogLabelledby}"
      aria-label="${o=>o.dialogLabel}"
      aria-modal="${o=>o.dialogModal}"
      role="${o=>o.dialogRole}"
      @click="${(o,e)=>o.clickHandler(e.event)}"
      @cancel="${o=>o.cancelHandler()}"
      ${W("dialog")}
    >
      <slot></slot>
    </dialog>
  `}var _c=rh();var Wc={name:Rc,registry:h.registry,styles:Vc,template:_c};var Ye=class extends N{constructor(){super(...arguments),this.emitToggle=()=>{this.$emit("toggle",{oldState:this.dialog.open?"closed":"open",newState:this.dialog.open?"open":"closed"})},this.emitBeforeToggle=()=>{this.$emit("beforetoggle",{oldState:this.dialog.open?"open":"closed",newState:this.dialog.open?"closed":"open"})}}get dialogDescribedby(){if(this.dialog)return this.ariaDescribedby}get dialogLabel(){if(this.dialog)return this.ariaLabel}get dialogLabelledby(){if(this.dialog)return this.ariaLabelledby}get dialogModal(){if(this.dialog&&this.type===_o.modal)return!0}get dialogRole(){return this.dialog&&this.type===_o.modal?"dialog":this.role}connectedCallback(){super.connectedCallback(),z.enqueue(()=>{this.type=this.type??_o.modal})}show(){z.enqueue(()=>{this.emitBeforeToggle(),this.type===_o.inline||this.type===_o.nonModal?this.dialog.show():this.dialog.showModal(),this.querySelector("[autofocus]")?.focus?.(),this.emitToggle()})}hide(){this.emitBeforeToggle(),this.dialog.close(),this.emitToggle()}clickHandler(e){return this.dialog.open&&e.target===this.dialog&&this.hide(),!0}cancelHandler(){this.hide()}};a([l],Ye.prototype,"type",void 0);a([l({attribute:"aria-labelledby"})],Ye.prototype,"ariaLabelledby",void 0);a([l({attribute:"aria-describedby"})],Ye.prototype,"ariaDescribedby",void 0);a([v],Ye.prototype,"role",void 0);a([v],Ye.prototype,"dialog",void 0);a([xt],Ye.prototype,"dialogDescribedby",null);a([xt],Ye.prototype,"dialogLabel",null);a([xt],Ye.prototype,"dialogLabelledby",null);a([xt],Ye.prototype,"dialogModal",null);a([xt],Ye.prototype,"dialogRole",null);Ye.define(Wc);var jc=`${h.prefix}-drawer-body`;var In=b.partial`
  font-family: ${P};
  font-size: ${J};
  line-height: ${q};
  font-weight: ${K};
`,Yk=b.partial`
  font-family: ${P};
  font-size: ${J};
  line-height: ${q};
  font-weight: ${he};
`,Qk=b.partial`
  font-family: ${P};
  font-size: ${J};
  line-height: ${q};
  font-weight: ${mn};
`,Xc=b.partial`
  font-family: ${P};
  font-size: ${we};
  line-height: ${Se};
  font-weight: ${K};
`,Hn=b.partial`
  font-family: ${P};
  font-size: ${ae};
  line-height: ${se};
  font-weight: ${K};
`,Jk=b.partial`
  font-family: ${P};
  font-size: ${ae};
  line-height: ${se};
  font-weight: ${he};
`,Zk=b.partial`
  font-family: ${P};
  font-size: ${ae};
  line-height: ${se};
  font-weight: ${mn};
`,eS=b.partial`
  font-family: ${P};
  font-size: ${gr};
  line-height: ${mr};
  font-weight: ${K};
`,tS=b.partial`
  font-family: ${P};
  font-size: ${gr};
  line-height: ${mr};
  font-weight: ${he};
`,Gc=b.partial`
  font-family: ${P};
  font-size: ${Co};
  line-height: ${bn};
  font-weight: ${he};
`,oS=b.partial`
  font-family: ${P};
  font-size: ${we};
  line-height: ${Se};
  font-weight: ${he};
`,rS=b.partial`
  font-family: ${P};
  font-size: ${we};
  line-height: ${Se};
  font-weight: ${mn};
`,nS=b.partial`
  font-family: ${P};
  font-size: ${Zs};
  line-height: ${nl};
  font-weight: ${he};
`,iS=b.partial`
  font-family: ${P};
  font-size: ${Js};
  line-height: ${rl};
  font-weight: ${he};
`,aS=b.partial`
  font-family: ${P};
  font-size: ${gn};
  line-height: ${ol};
  font-weight: ${he};
`,sS=b.partial`
  font-family: ${P};
  font-size: ${el};
  line-height: ${il};
  font-weight: ${he};
`,lS=b.partial`
  font-family: ${P};
  font-size: ${tl};
  line-height: ${al};
  font-weight: ${he};
`;var Uc=b`
  ${$("grid")}
  :host {
    box-sizing: border-box;
    grid-template-rows: min-content auto min-content;
    position: relative;
    height: 100%;
    padding: ${dl};
    max-height: 100svh;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    ${Gc}
  }

  .footer {
    display: flex;
    justify-content: flex-start;
    gap: ${Z};
  }

  ::slotted([slot='title']) {
    font: inherit;
    padding: 0;
    margin: 0;
  }
`;function nh(){return y`
    <div class="header" part="header">
      <slot name="title"></slot>
      <slot name="close" @click="${(o,e)=>o.clickHandler(e.event)}"></slot>
    </div>
    <div class="content" part="content">
      <slot></slot>
    </div>
    <div class="footer" part="footer">
      <slot name="footer"></slot>
    </div>
  `}var qc=nh();var Kc={name:jc,registry:h.registry,styles:Uc,template:qc};function Yc(o,e="-dialog"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var BS=`${h.prefix}-dialog`;var En=class extends N{clickHandler(e){if(!e.defaultPrevented){let t=this.parentElement;Yc(t,"-drawer")&&t.hide()}return!0}};En.define(Kc);var Wo={separator:"separator",presentation:"presentation"},Xi=Be;var Qc=`${h.prefix}-divider`;var Jc=b`
  ${$("flex")}

  :host {
    --_vertical-min-height: 10px;

    contain: content;
  }

  :host::after,
  :host::before {
    align-self: center;
    background: ${No};
    box-sizing: border-box;
    content: '';
    display: flex;
    flex-grow: 1;
    height: ${T};
  }

  :host([inset]) {
    padding: 0 12px;
  }

  :host ::slotted(*) {
    color: ${Ze};
    font-family: ${P};
    font-size: ${ae};
    font-weight: ${K};
    margin: 0;
    padding: 0 12px;
  }

  :host([align-content='start'])::before,
  :host([align-content='end'])::after {
    flex-basis: 12px;
    flex-grow: 0;
    flex-shrink: 0;
  }

  :host([orientation='vertical']) {
    align-items: center;
    flex-direction: column;
    height: 100%;
  }

  :host([orientation='vertical'][inset])::before {
    margin-top: 12px;
  }

  :host([orientation='vertical'][inset])::after {
    margin-bottom: 12px;
  }

  :host([orientation='vertical'])::before,
  :host([orientation='vertical'])::after {
    width: ${T};
    min-height: var(--_vertical-min-height);
    height: 100%;
  }

  /**
   * Use @supports to avoid the scoped styles from applying in Safari. Because
   * Safari supports @scope but ':scope:has(*)' would select a host with no
   * children.
   */
  @supports not selector(:host(:has(*))) {
    @scope {
      :scope:has(*) {
        --_vertical-min-height: 20px;
      }
    }
  }

  :host(:has(*)) {
    --_vertical-min-height: 20px;
  }

  :host([orientation='vertical']) ::slotted(*) {
    display: flex;
    flex-direction: column;
    padding: 12px 0;
    line-height: 20px;
  }

  :host([orientation='vertical'][align-content='start'])::before {
    min-height: 8px;
  }
  :host([orientation='vertical'][align-content='end'])::after {
    min-height: 8px;
  }

  :host([appearance='strong'])::before,
  :host([appearance='strong'])::after {
    background: ${De};
  }
  :host([appearance='strong']) ::slotted(*) {
    color: ${O};
  }
  :host([appearance='brand'])::before,
  :host([appearance='brand'])::after {
    background: ${Is};
  }
  :host([appearance='brand']) ::slotted(*) {
    color: ${ur};
  }
  :host([appearance='subtle'])::before,
  :host([appearance='subtle'])::after {
    background: ${Ts};
  }
  :host([appearance='subtle']) ::slotted(*) {
    color: ${Q};
  }

  @media (forced-colors: active) {
    :host([appearance='strong'])::before,
    :host([appearance='strong'])::after,
    :host([appearance='brand'])::before,
    :host([appearance='brand'])::after,
    :host([appearance='subtle'])::before,
    :host([appearance='subtle'])::after,
    :host::after,
    :host::before {
      background: WindowText;
      color: WindowText;
    }
  }
`;function ih(){return y`<slot></slot>`}var Zc=ih();var ed={name:Qc,registry:h.registry,styles:Jc,template:Zc};var jo=class extends N{constructor(){super(...arguments),this.elementInternals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.elementInternals.role=this.role??Wo.separator,this.role!==Wo.presentation&&(this.elementInternals.ariaOrientation=this.orientation??Xi.horizontal)}roleChanged(e,t){this.$fastController.isConnected&&(this.elementInternals.role=`${t??Wo.separator}`),t===Wo.presentation&&(this.elementInternals.ariaOrientation=null)}orientationChanged(e,t){this.elementInternals.ariaOrientation=this.role!==Wo.presentation?t??null:null,kn(this.elementInternals,e,t,Xi)}};a([l],jo.prototype,"role",void 0);a([l],jo.prototype,"orientation",void 0);var On=class extends jo{};On.define(ed);var td=`${h.prefix}-badge`;var od=b.partial`
  ${$("inline-flex")} :host {
    position: relative;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    font-family: ${P};
    font-weight: ${he};
    font-size: ${ae};
    line-height: ${se};
    min-width: 20px;
    height: 20px;
    padding-inline: calc(${Ce} + ${le});
    border-radius: ${ve};
    border-color: ${G};
    background-color: ${cn};
    color: ${ut};
    contain: content;
  }

  ::slotted(svg) {
    font-size: 12px;
  }

  :host(:not([appearance='ghost']))::after {
    position: absolute;
    content: '';
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    border-style: solid;
    border-width: ${T};
    border-color: inherit;
    border-radius: inherit;
  }
`,rd=b.partial`
  :host([size='tiny']) {
    width: 6px;
    height: 6px;
    font-size: 4px;
    line-height: 4px;
    padding-inline: 0;
    min-width: unset;
  }
  :host([size='tiny']) ::slotted(svg) {
    font-size: 6px;
  }
  :host([size='extra-small']) {
    width: 10px;
    height: 10px;
    font-size: 6px;
    line-height: 6px;
    padding-inline: 0;
    min-width: unset;
  }
  :host([size='extra-small']) ::slotted(svg) {
    font-size: 10px;
  }
  :host([size='small']) {
    min-width: 16px;
    height: 16px;
    font-size: ${gr};
    line-height: ${mr};
    padding-inline: calc(${le} + ${le});
  }
  :host([size='small']) ::slotted(svg) {
    font-size: 12px;
  }
  :host([size='large']) {
    min-width: 24px;
    height: 24px;
    font-size: ${ae};
    line-height: ${se};
    padding-inline: calc(${Ce} + ${le});
  }
  :host([size='large']) ::slotted(svg) {
    font-size: 16px;
  }
  :host([size='extra-large']) {
    min-width: 32px;
    height: 32px;
    font-size: ${ae};
    line-height: ${se};
    padding-inline: calc(${Ne} + ${le});
  }
  :host([size='extra-large']) ::slotted(svg) {
    font-size: 20px;
  }
`,nd=b.partial`
  :host([color='danger']) {
    background-color: ${zs};
    color: ${ut};
  }

  :host([color='important']) {
    background-color: ${O};
    color: ${L};
  }

  :host([color='informative']) {
    background-color: ${ws};
    color: ${Q};
  }

  :host([color='severe']) {
    background-color: ${Xs};
    color: ${ut};
  }

  :host([color='subtle']) {
    background-color: ${L};
    color: ${O};
  }

  :host([color='success']) {
    background-color: ${Ms};
    color: ${ut};
  }

  :host([color='warning']) {
    background-color: ${Ks};
    color: ${Ss};
  }
`,id=b.partial`
  :host([appearance='ghost']) {
    color: ${ur};
    background-color: initial;
  }

  :host([appearance='ghost'][color='danger']) {
    color: ${wi};
  }

  :host([appearance='ghost'][color='important']) {
    color: ${O};
  }

  :host([appearance='ghost'][color='informative']) {
    color: ${Q};
  }

  :host([appearance='ghost'][color='severe']) {
    color: ${Ni};
  }

  :host([appearance='ghost'][color='subtle']) {
    color: ${Xe};
  }

  :host([appearance='ghost'][color='success']) {
    color: ${Ws};
  }

  :host([appearance='ghost'][color='warning']) {
    color: ${fn};
  }
`,ad=b.partial`
  :host([appearance='outline']) {
    border-color: currentColor;
    color: ${ur};
    background-color: initial;
  }

  :host([appearance='outline'][color='danger']) {
    color: ${wi};
  }

  :host([appearance='outline'][color='important']) {
    color: ${Q};
    border-color: ${be};
  }

  :host([appearance='outline'][color='informative']) {
    color: ${Q};
    border-color: ${No};
  }

  :host([appearance='outline'][color='severe']) {
    color: ${Ni};
  }

  :host([appearance='outline'][color='subtle']) {
    color: ${ys};
  }

  :host([appearance='outline'][color='success']) {
    color: ${_s};
  }

  :host([appearance='outline'][color='warning']) {
    color: ${fn};
  }
`,sd=b.partial`
  :host([appearance='tint']) {
    background-color: ${As};
    color: ${ks};
    border-color: ${Hs};
  }

  :host([appearance='tint'][color='danger']) {
    background-color: ${Os};
    color: ${hn};
    border-color: ${Ds};
  }

  :host([appearance='tint'][color='important']) {
    background-color: ${Q};
    color: ${L};
    border-color: ${G};
  }

  :host([appearance='tint'][color='informative']) {
    background-color: ${$s};
    color: ${Q};
    border-color: ${No};
  }

  :host([appearance='tint'][color='severe']) {
    background-color: ${js};
    color: ${Us};
    border-color: ${Gs};
  }

  :host([appearance='tint'][color='subtle']) {
    background-color: ${L};
    color: ${Q};
    border-color: ${No};
  }

  :host([appearance='tint'][color='success']) {
    background-color: ${Ls};
    color: ${Vs};
    border-color: ${Rs};
  }

  :host([appearance='tint'][color='warning']) {
    background-color: ${qs};
    color: ${fn};
    border-color: ${Ys};
  }
`;var ld=b`
  :host([shape='square']) {
    border-radius: ${Po};
  }

  :host([shape='rounded']) {
    border-radius: ${A};
  }

  :host([shape='rounded']:is([size='tiny'], [size='extra-small'], [size='small'])) {
    border-radius: ${Pe};
  }

  ${sd}
  ${ad}
  ${id}
  ${nd}
  ${rd}
  ${od}

  @media (forced-colors: active) {
    :host,
    :host([appearance='outline']),
    :host([appearance='tint']) {
      border-color: CanvasText;
    }
  }
`;function ah(o={}){return y`
    ${qe(o)}
    <slot>${ce(o.defaultContent)}</slot>
    ${St(o)}
  `}var cd=ah();var dd={name:td,registry:h.registry,styles:ld,template:cd};var Fr=class extends N{};it(Fr,Ue);Fr.define(dd);var zn={combobox:"combobox",dropdown:"dropdown",select:"select"},ud=`${h.prefix}-dropdown`;var pd=b`
  ${$("inline-flex")}

  :host {
    --_indicator-size: 20px;
    --_placeholder-color: ${So};
    --_initial-display: attr(initial-display raw-string, attr(placeholder raw-string, none));

    box-sizing: border-box;
    color: ${O};
    cursor: pointer;
  }

  :host(${Pl}) {
    color: var(--_placeholder-color);
  }

  .control {
    --control-border-color: ${De};
    appearance: none;
    background-color: ${L};
    border-radius: ${A};
    border: ${T} solid ${G};
    box-shadow: inset 0 0 0 ${T} var(--control-border-color);
    box-sizing: border-box;
    color: inherit;
    column-gap: ${le};
    display: inline-grid;
    grid-template-columns: 1fr var(--_indicator-size);
    justify-content: space-between;
    min-width: 160px;
    overflow: hidden;
    padding: ${qt} ${Ae};
    white-space: normal;
    position: relative;
    text-align: start;
    width: 100%;
    z-index: 1;
    ${In}
  }

  :host([size='small']) .control {
    column-gap: ${le};
    padding: ${Ut} ${Ne};
    ${Hn}
  }

  :host([size='large']) .control {
    column-gap: ${nt};
    padding: ${rt} ${Z};
    ${Xc}
  }

  /* webkit, firefox */
  :host(:not(:has([slot='control']))) slot[name='control']::before {
    content: var(--_initial-display);
  }
  /* chromium */
  @scope {
    :scope:not(:has([slot='control'])) slot[name='control']::before {
      content: var(--_initial-display);
    }
  }

  :host(:is(:not([value]), [value=''])) slot[name='control']::before {
    color: var(--_placeholder-color);
  }

  ::slotted(:is(input, button)) {
    all: unset;
  }

  slot[name='control']::before,
  ::slotted(:is(input, button)) {
    grid-area: 1 / 1;
  }

  ::slotted(button) {
    cursor: pointer;
  }

  ::slotted(input) {
    cursor: text;
    min-width: 0;
    width: 100%;
  }

  ::slotted(input)::placeholder {
    color: var(--_placeholder-color);
  }

  :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    all: unset;
    align-items: center;
    appearance: none;
    aspect-ratio: 1;
    color: ${Q};
    display: inline-flex;
    grid-area: 1 / 2;
    justify-content: center;
    width: var(--_indicator-size);
  }

  :host([size='small']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 16px;
  }

  :host([size='large']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 24px;
  }

  .control::after,
  .control::before {
    content: '' / '';
    inset: auto 0 0;
    pointer-events: none;
    position: absolute;
  }

  .control::before {
    background-color: ${be};
    height: ${T};
  }

  .control::after {
    background-color: ${ke};
    height: ${Le};
    scale: 0 1;
    transition: scale ${To} ${Tt};
  }

  /**
  * focus-ring style uses lingering :focus-within selector due to platform limitations
  * TODO: Convert selector to \`:host(:has(:focus-visible)) .control\` when browser support increases
  * ISSUE: https://issues.chromium.org/issues/40062355
  */
  :host(:where(:focus-within)) .control {
    border-radius: ${A};
    box-shadow: inset 0 0 0 1px ${Xt};
    outline: ${Le} solid ${ie};
  }

  :host(:where(${Nl}, :focus-within)) .control::after {
    scale: 1 1;
    transition-duration: ${Kt};
    transition-timing-function: ${At};
  }

  :host([appearance='transparent']) .control {
    --control-border-color: ${Fo};
    background-color: ${ye};
    border-radius: ${Po};
  }

  .control:hover {
    --control-border-color: ${ot};
  }

  .control:hover::before {
    background-color: ${et};
  }

  .control:hover::after {
    background-color: ${ht};
  }

  .control:active {
    --control-border-color: ${kt};
  }

  .control:active::before {
    background-color: ${tt};
  }

  .control:active::after {
    background-color: ${ft};
  }

  :host([appearance='transparent']) .control:is(:hover, :active) {
    --control-border-color: ${Fo};
  }

  :host([appearance='transparent']) .control:hover::after {
    background-color: ${ke};
  }

  :host([appearance='filled-darker']) .control {
    background-color: ${no};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control {
    --control-border-color: ${G};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active) {
    --control-border-color: ${G};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control::before {
    background-color: initial;
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active)::after {
    background-color: ${ke};
  }

  :host(${k}),
  :host(${k}) ::slotted(:where(button, input)) {
    cursor: not-allowed;
  }

  :host(${k}) .control::before,
  :host(${k}) .control::after {
    content: none;
  }

  :host(${k}) .control:is(*, :active, :hover),
  :host(${k}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --control-border-color: ${ne};
    background-color: ${Ge};
    color: ${D};
  }

  ::slotted(:not([slot]):not([popover])),
  ::slotted([popover]:not(:popover-open)) {
    display: none;
  }

  @supports not (anchor-name: --anchor) {
    :host {
      --listbox-max-height: 50vh;
      --margin-offset: calc(${q} + (${qt} * 2) + ${T});
    }

    :host([size='small']) {
      --margin-offset: calc(${se} + (${Ut} * 2) + ${T});
    }

    :host([size='large']) {
      --margin-offset: calc(${Se} + (${rt} * 2) + ${T});
    }
  }

  @media (forced-colors: active) {
    :host(${k}) .control {
      border-color: GrayText;
    }
    :host(${k}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
      color: GrayText;
    }
  }
`;var sh=y`
  <svg class="chevron-down-20-regular" aria-hidden="true" slot="indicator" viewBox="0 0 20 20" ${W("indicator")}>
    <path
      d="M15.85 7.65a.5.5 0 0 1 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16a.5.5 0 0 1 .7 0"
      fill="currentColor"
    />
  </svg>
`,hd=y`
  <input
    @input="${(o,e)=>o.inputHandler(e.event)}"
    @change="${(o,e)=>o.changeHandler(e.event)}"
    aria-activedescendant="${o=>o.activeDescendant}"
    aria-controls="${o=>o.listbox?.id??null}"
    aria-labelledby="${o=>o.ariaLabelledBy}"
    aria-expanded="${o=>!!o.open}"
    aria-haspopup="listbox"
    size="1"
    placeholder="${o=>o.placeholder}"
    role="combobox"
    ?disabled="${o=>o.disabled}"
    value="${o=>o.initialValue}"
    slot="control"
    ${W("control")}
  />
`,fd=y`
  <button
    aria-activedescendant="${o=>o.activeDescendant}"
    aria-controls="${o=>o.listbox?.id??null}"
    aria-expanded="${o=>!!o.open}"
    aria-haspopup="listbox"
    role="combobox"
    ?disabled="${o=>o.disabled}"
    type="button"
    slot="control"
    ${W("control")}
  >
    ${o=>o.displayValue}
  </button>
`;function lh(o={}){return y`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @focusout="${(e,t)=>e.focusoutHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @mousedown="${(e,t)=>e.mousedownHandler(t.event)}"
    >
      <div class="control">
        <slot name="control" ${W("controlSlot")}></slot>
        <slot name="indicator" ${W("indicatorSlot")}>${ce(o.indicator)}</slot>
      </div>
      <slot @slotchange="${(e,t)=>e.slotchangeHandler(t.event)}"></slot>
    </template>
  `}var gd=lh({indicator:sh});var md={name:ud,registry:h.registry,styles:pd,template:gd};function Gi(o,e="-listbox"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var bd=`${h.prefix}-listbox`;function Lt(o,e="-option"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var vd=`${h.prefix}-option`;function Ui(o){return o.closest("[lang]")?.lang??"en"}var Mt=class Mt extends N{get activeDescendant(){if(this.open)return this.enabledOptions[this.activeIndex]?.id}activeIndexChanged(e,t){if(typeof t=="number"){let r=this.matches(":has(:focus-visible)")?t:-1;this.enabledOptions.forEach((n,i)=>{n.toggleAttribute("active",i===r)}),this.open&&this.enabledOptions[r]?.scrollIntoView({block:"nearest"})}}controlChanged(e,t){t&&(t.id=t.id||Me("input-"))}disabledChanged(e,t){this.listbox&&z.enqueue(()=>{this.options.forEach(r=>{r.disabled=r.disabledAttribute||this.disabled})})}get displayValue(){if(!this.$fastController.isConnected||!this.control||this.isCombobox&&this.multiple)return w(this.elementInternals,"placeholder-shown",!1),"";this.listFormatter=this.listFormatter??new Intl.ListFormat(Ui(this),{type:"conjunction",style:"narrow"});let e=this.listFormatter.format(this.selectedOptions.map(t=>t.text));return w(this.elementInternals,"placeholder-shown",!e),this.isCombobox?e:e||this.placeholder}listboxChanged(e,t){if(e&&x.getNotifier(this).unsubscribe(e),t){t.dropdown=this,t.popover="manual",t.tabIndex=-1;let r=x.getNotifier(this);if(r.subscribe(t),r.notify("multiple"),z.enqueue(()=>{this.options.forEach(n=>{n.disabled=n.disabledAttribute||this.disabled,n.name=this.name}),this.enabledOptions.filter(n=>n.defaultSelected).forEach((n,i)=>{n.selected=this.multiple||i===0}),this.setValidity()}),Ai){let n=this.style.getPropertyValue("anchor-name")||Me("--dropdown-anchor-");this.style.setProperty("anchor-name",n),this.listbox.style.setProperty("position-anchor",n)}}}multipleChanged(e,t){this.elementInternals.ariaMultiSelectable=t?"true":"false",w(this.elementInternals,"multiple",t),this.value=null}nameChanged(e,t){this.listbox&&z.enqueue(()=>{this.options.forEach(r=>{r.name=t})})}openChanged(e,t){w(this.elementInternals,"open",t),this.elementInternals.ariaExpanded=t?"true":"false",this.activeIndex=this.selectedIndex??-1,Ai||this.anchorPositionFallback(t)}typeChanged(e,t){this.$fastController.isConnected&&this.insertControl()}get enabledOptions(){return this.listbox?.enabledOptions??Array.from(this.querySelectorAll("*")).filter(e=>Lt(e)&&!e.disabled)}get freeformOption(){return this.enabledOptions.find(e=>e.freeform)}get isCombobox(){return this.type===zn.combobox}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get options(){return this.listbox?.options??Array.from(this.querySelectorAll("*")).filter(e=>Lt(e))}get selectedIndex(){return this.enabledOptions.findIndex(e=>e.selected)??-1}get selectedOptions(){return this.listbox?.selectedOptions??[]}get validationMessage(){if(this.elementInternals.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="radio",e.name="validation-message-fallback",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return!this.disabled&&this.required&&this.listbox.selectedOptions.length===0?this._validationFallbackMessage:""}get validity(){return this.elementInternals.validity}get value(){return x.notify(this,"value"),this.enabledOptions.find(e=>e.selected)?.value??null}set value(e){this.multiple||(this.selectOption(this.enabledOptions.findIndex(t=>t.value===e)),x.track(this,"value"))}get willValidate(){return this.elementInternals.willValidate}changeHandler(e){if(this===e.target)return!0;let t=this.isCombobox?this.enabledOptions.findIndex(r=>r.text===this.control.value):this.enabledOptions.indexOf(e.target);return this.selectOption(t,!0),!0}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;let t=e.target;if(this.focus(),(t===this.control||e.composedPath().includes(this.indicator))&&!this.isCombobox)return this.listbox.togglePopover(),!0;if(!this.open)return this.listbox.showPopover(),!0;if(Lt(t)){if(t.disabled)return;this.selectOption(this.enabledOptions.indexOf(t),!0),this.multiple||(this.isCombobox&&(this.control.value=t.text,this.updateFreeformOption()),this.listbox.hidePopover())}return!0}constructor(){super(),this.activeIndex=0,this.id=Me("dropdown-"),this.required=!1,this.type=zn.dropdown,this.repositionListbox=()=>{this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=requestAnimationFrame(()=>{let e=this.getBoundingClientRect(),t=window.innerWidth-e.right,r=e.left;this.listbox.style.minWidth=`${e.width}px`,this.listbox.style.top=`${e.top}px`,r+e.width>window.innerWidth||Pn(this)==="rtl"&&t-e.width>0?(this.listbox.style.right=`${t}px`,this.listbox.style.left="unset"):(this.listbox.style.left=`${r}px`,this.listbox.style.right="unset")})},this.elementInternals=this.attachInternals(),this._insertingControl=!1,this.searchTimeoutMs=500,this.searchString="",this.elementInternals.role="presentation"}filterOptions(e,t=this.enabledOptions){return this.listCollator||(this.listCollator=new Intl.Collator(Ui(this),{usage:"search",sensitivity:"base"})),t.filter(r=>this.listCollator.compare(r.text.substring(0,Math.min(r.text.length,e.length)),e)===0)}focus(e){this.disabled||this.control.focus(e)}focusoutHandler(e){let t=e.relatedTarget;return this.open&&!this.contains(t)&&this.listbox.togglePopover(),!0}formResetCallback(){this.enabledOptions.forEach((e,t)=>{if(this.multiple){e.selected=!!e.defaultSelected;return}if(!e.defaultSelected){e.selected=!1;return}this.selectOption(t)}),this.setValidity()}getEnabledIndexInBounds(e,t=this.enabledOptions.length||0){return t===0?-1:(e+t)%t}inputHandler(e){this.open||this.listbox.showPopover(),this.updateFreeformOption();let t=this.control.value,r=this.enabledOptions.indexOf(this.filterOptions(t)[0]??null);return this.activeIndex=r,!0}insertControl(){if(!this._insertingControl){if(this._insertingControl=!0,this.controlSlot?.assignedNodes().forEach(e=>this.removeChild(e)),this.type===zn.combobox){hd.render(this,this);return}fd.render(this,this),this._insertingControl=!1}}handleSearchCharacter(e){let t=this.searchString===e.repeat(this.searchString.length);this.searchString+=e;let r=this.searchString.length>1?this.filterOptions(this.searchString):[],n=!1;if(!r.length&&t&&(r=this.filterOptions(e),n=!0),r.length){let i=this.enabledOptions[this.activeIndex],s=r.indexOf(i),d=n?r[this.getEnabledIndexInBounds(s+1,r.length)]:s>=0?i:r[0];this.activeIndex=this.enabledOptions.indexOf(d)}clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchString="",this.searchTimeout=void 0},this.searchTimeoutMs)}keydownHandler(e){let t=0;switch(e.key){case"ArrowUp":{e.preventDefault(),t=-1;break}case"ArrowDown":{e.preventDefault(),t=1;break}case" ":case"Enter":case"Tab":{if(e.key===" "){if(this.isCombobox)break;e.preventDefault()}if(this.open){if(this.selectOption(this.activeIndex,!0),this.multiple)break;return this.listbox.hidePopover(),e.key==="Tab"}this.listbox.showPopover();break}case"Escape":{this.activeIndex=this.multiple?0:this.selectedIndex,this.listbox.hidePopover();break}}if(!t)return!this.isCombobox&&e.key.length===1&&e.key!==" "&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(this.open||this.listbox.showPopover(),this.handleSearchCharacter(e.key)),!0;if(!this.open){this.listbox.showPopover();return}let r=this.activeIndex;r+=t;let n=this.getEnabledIndexInBounds(r);return n===0&&this.freeformOption?.hidden&&(n=this.getEnabledIndexInBounds(r+t)),this.activeIndex=n,!0}mousedownHandler(e){if(!(this.disabled||e.target===this.control&&!this.isCombobox))return!Lt(e.target)}reportValidity(){return this.elementInternals.reportValidity()}selectOption(e=this.selectedIndex,t=!1){this.listbox.selectOption(e),this.control&&(this.control.value=this.displayValue),this.setValidity(),this.updateFreeformOption(),t&&this.$emit("change")}setValidity(e,t,r){if(!this.elementInternals)return;if(this.disabled||!this.required){this.elementInternals.setValidity({});return}let n=this.required&&this.listbox.selectedOptions.length===0;this.elementInternals.setValidity({valueMissing:n,...e},t??this.validationMessage,r??this.control)}slotchangeHandler(e){let t=e.target;zt(this,()=>{let r=t.assignedElements().find(n=>Gi(n));r&&(this.listbox=r)})}updateFreeformOption(e=this.control.value){if(this.freeformOption){if(e===""||this.filterOptions(e,this.enabledOptions.filter(t=>!t.freeform)).length){this.freeformOption.value="",this.freeformOption.selected=!1,this.freeformOption.hidden=!0;return}this.freeformOption.value=e,this.freeformOption.hidden=!1}}connectedCallback(){super.connectedCallback(),z.enqueue(()=>{this.insertControl()}),Ke(this)}disconnectedCallback(){Mt.AnchorPositionFallbackObserver?.disconnect(),this.debounceController?.abort(),this.searchTimeout&&(clearTimeout(this.searchTimeout),this.searchTimeout=void 0,this.searchString=""),super.disconnectedCallback()}anchorPositionFallback(e){if(Mt.AnchorPositionFallbackObserver||(Mt.AnchorPositionFallbackObserver=new IntersectionObserver(t=>{t.forEach(({boundingClientRect:r,isIntersecting:n,target:i})=>{if(Gi(i)){if(r.bottom>window.innerHeight){w(i.elementInternals,"flip-block",!0);return}r.top<0&&w(i.elementInternals,"flip-block",!1)}})},{threshold:1})),e){this.debounceController=new AbortController,Mt.AnchorPositionFallbackObserver.observe(this.listbox),window.addEventListener("scroll",this.repositionListbox,{passive:!0,capture:!0,signal:this.debounceController.signal}),window.addEventListener("resize",this.repositionListbox,{passive:!0,signal:this.debounceController.signal}),this.repositionListbox();return}Mt.AnchorPositionFallbackObserver.unobserve(this.listbox),this.debounceController?.abort(),this.frameId&&(cancelAnimationFrame(this.frameId),this.frameId=void 0)}};Mt.elementIdentity="dropdown",Mt.formAssociated=!0;var ue=Mt;a([xt],ue.prototype,"activeDescendant",null);a([v],ue.prototype,"activeIndex",void 0);a([l({attribute:"aria-labelledby",mode:"fromView"})],ue.prototype,"ariaLabelledBy",void 0);a([v],ue.prototype,"control",void 0);a([l({mode:"boolean"})],ue.prototype,"disabled",void 0);a([xt],ue.prototype,"displayValue",null);a([l({attribute:"id"})],ue.prototype,"id",void 0);a([v],ue.prototype,"indicator",void 0);a([v],ue.prototype,"indicatorSlot",void 0);a([l({attribute:"value",mode:"fromView"})],ue.prototype,"initialValue",void 0);a([v],ue.prototype,"listbox",void 0);a([l({mode:"boolean"})],ue.prototype,"multiple",void 0);a([l],ue.prototype,"name",void 0);a([v],ue.prototype,"open",void 0);a([l],ue.prototype,"placeholder",void 0);a([l({mode:"boolean"})],ue.prototype,"required",void 0);a([l],ue.prototype,"type",void 0);var Dn=class extends ue{};Dn.define(md);var xd=b`
  ${$("inline-flex")}

  :host {
    background-color: ${L};
    border-radius: ${A};
    border: ${T} solid ${G};
    box-shadow: ${sl};
    box-sizing: border-box;
    flex-direction: column;
    margin: 0;
    min-inline-size: 160px;
    padding: ${Ce};
    row-gap: ${le};
    width: auto;
  }

  :host([popover]) {
    inset: unset;
    overflow: auto;
  }

  @supports (anchor-name: --anchor) {
    :host([popover]) {
      position: fixed;
      max-block-size: var(--listbox-max-height, calc(50vh - anchor-size(self-block)));
      min-inline-size: anchor-size(inline);
      inset-block-start: anchor(outside);
      inset-inline-start: anchor(inside);
      position-try-fallbacks: flip-block, flip-inline, flip-inline flip-block;
    }
  }

  @supports not (anchor-name: --anchor) {
    :host([popover]) {
      margin-block-start: var(--margin-offset, 0);
      max-block-size: var(--listbox-max-height, 50vh);
      position: absolute;
    }

    :host([popover]${wl}) {
      margin-block-start: revert;
      translate: 0 -100%;
    }
  }
`;function ch(){return y`
    <template
      @beforetoggle="${(o,e)=>o.beforetoggleHandler(e.event)}"
      @click="${(o,e)=>o.clickHandler(e.event)}"
    >
      <slot ${W("defaultSlot")} @slotchange="${(o,e)=>o.slotchangeHandler(e.event)}"></slot>
    </template>
  `}var yd=ch();var kd={name:bd,registry:h.registry,styles:xd,template:yd};var Rt=class extends N{defaultSlotChanged(){this.slotchangeHandler()}multipleChanged(e,t){this.elementInternals.ariaMultiSelectable=t?"true":"false",w(this.elementInternals,"multiple",t),z.enqueue(()=>{this.options.forEach(r=>{r.multiple=!!t})})}optionsChanged(e,t){t?.forEach((r,n)=>{r.elementInternals.ariaPosInSet=`${n+1}`,r.elementInternals.ariaSetSize=`${t.length}`})}beforetoggleHandler(e){if(!this.dropdown)return!0;if(this.dropdown.disabled){this.dropdown.open=!1;return}return this.dropdown.open=e.newState==="open",!0}get enabledOptions(){return this.options?.filter(e=>!e.disabled)??Array.from(this.querySelectorAll("*")).filter(e=>Lt(e)&&!e.disabled)??[]}get selectedOptions(){return this.options?.filter(e=>e.selected)??[]}clickHandler(e){if(this.dropdown)return!0;let t=e.target;return Lt(t)&&this.selectOption(this.enabledOptions.indexOf(t)),!0}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="listbox"}connectedCallback(){super.connectedCallback(),zt(this,()=>{this.id=this.id||Me("listbox-")},{shallow:!0})}handleChange(e,t){if(t==="multiple"){this.multiple=e.multiple;return}}selectOption(e=this.selectedIndex){let t=this.selectedIndex;if(!this.multiple)this.enabledOptions.forEach((r,n)=>{let i=n===e;r.selected=i,i&&(t=n)});else{let r=this.enabledOptions[e];r&&(r.selected=!r.selected),t=e}this.selectedIndex=t}slotchangeHandler(e){zt(this,()=>{if(this.defaultSlot){let t=this.defaultSlot.assignedElements().filter(r=>Lt(r));this.options=t}})}};a([v],Rt.prototype,"defaultSlot",void 0);a([v],Rt.prototype,"multiple",void 0);a([v],Rt.prototype,"options",void 0);a([v],Rt.prototype,"selectedIndex",void 0);a([v],Rt.prototype,"dropdown",void 0);Rt.define(kd);var Sd=b`
  ${$("inline-grid")}

  :host {
    -webkit-tap-highlight-color: transparent;
    ${In}
    align-items: center;
    background-color: ${L};
    border-radius: ${A};
    box-sizing: border-box;
    color: ${Ze};
    column-gap: ${Ce};
    cursor: pointer;
    grid-template-areas: 'indicator start content';
    grid-template-columns: auto auto 1fr;
    min-height: 32px;
    padding: ${Ne};
    text-align: start;
  }

  .content {
    grid-area: content;
    line-height: 1;
  }

  ::slotted([slot='start']) {
    grid-area: start;
  }

  :host(:hover) {
    background-color: ${Bo};
    color: ${yo};
  }

  :host(:active) {
    background-color: ${$o};
    color: ${ko};
  }

  :host(${k}) {
    background-color: ${L};
    color: ${D};
    cursor: default;
  }

  .checkmark-16-filled {
    fill: currentColor;
    width: 16px;
  }

  slot[name='checked-indicator'] > *,
  ::slotted([slot='checked-indicator']) {
    aspect-ratio: 1;
    flex: 0 0 auto;
    grid-area: indicator;
    visibility: hidden;
  }

  :host(${Bn}) :is(slot[name='checked-indicator'] > *, ::slotted([slot='checked-indicator'])) {
    visibility: visible;
  }

  :host(${ao}) .checkmark-16-filled,
  :host(:not(${ao})) .checkmark-12-regular {
    display: none;
  }

  :host(${ao}) .checkmark-12-regular {
    background-color: ${L};
    border-radius: ${Pe};
    border: ${T} solid ${be};
    box-sizing: border-box;
    cursor: pointer;
    fill: transparent;
    position: relative;
    visibility: visible;
    width: 16px;
  }

  :host(${ao}${Bn}) .checkmark-12-regular {
    background-color: ${pt};
    border-color: ${ke};
    fill: ${Xe};
  }

  :host(${k}${ao}) .checkmark-12-regular {
    border-color: ${ne};
  }

  :host(${k}${ao}${Bn}) .checkmark-12-regular {
    background-color: ${Ge};
  }

  :host([active]) {
    border: ${Le} solid ${ie};
  }

  @supports (selector(:host(:has(*)))) {
    :host(:has([slot='start']:not([size='16']))) {
      column-gap: ${Ne};
    }
  }

  :host(${$l}) {
    column-gap: ${Ne};
    grid-template-areas:
      'indicator start content'
      'indicator start description';
  }

  ::slotted([slot='description']) {
    color: ${Q};
    grid-area: description;
    ${Hn}
  }

  @media (forced-colors: active) {
    :host(${k}) {
      color: GrayText;
    }
  }
`;var dh=y.partial(`
  <svg aria-hidden="true" class="checkmark-16-filled" viewBox="0 0 16 16">
    <path
      d="M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032"
    />
  </svg>
  <svg aria-hidden="true" class="checkmark-12-regular" viewBox="0 0 12 12">
    <path
      d="M9.854 3.146a.5.5 0 0 1 0 .708l-4.5 4.5a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L5 7.293l4.146-4.147a.5.5 0 0 1 .708 0"
    />
  </svg>
`);function uh(o={}){return y`
    <slot name="checked-indicator">${ce(o.checkedIndicator)}</slot>
    ${qe(o)}
    <div class="content" part="content">
      <slot ${re({property:"freeformOutputs",filter:to("output")})}></slot>
    </div>
    <div class="description" part="description">
      <slot name="description" ${re("descriptionSlot")}></slot>
    </div>
  `}var Bd=uh({checkedIndicator:dh});var $d={name:vd,registry:h.registry,styles:Sd,template:Bd};var qi=class qi extends N{currentSelectedChanged(e,t){this.selected=!!t}defaultSelectedChanged(e,t){this.selected=!!t}descriptionSlotChanged(e,t){w(this.elementInternals,"description",!!t?.length)}disabledChanged(e,t){this.elementInternals.ariaDisabled=this.disabled?"true":"false",w(this.elementInternals,"disabled",this.disabled),this.setFormValue(!this.disabled&&this.selected?this.value:null)}disabledAttributeChanged(e,t){this.disabled=!!t}initialValueChanged(e,t){this._value=t}multipleChanged(e,t){w(this.elementInternals,"multiple",t),this.selected=!1}get form(){return this.elementInternals.form}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get selected(){return x.track(this,"selected"),!!this.currentSelected}set selected(e){this.currentSelected=e,z.enqueue(()=>{this.elementInternals&&(this.setFormValue(e?this.value:null),this.elementInternals.ariaSelected=e?"true":"false",w(this.elementInternals,"selected",e))}),x.notify(this,"selected")}get text(){return this.freeform?this.value.replace(/\s+/g," ").trim():(this.textAttribute??this.textContent)?.replace(/\s+/g," ").trim()??""}get value(){return x.track(this,"value"),this._value??this.text}set value(e){this._value=e,this.$fastController.isConnected&&(this.setFormValue(this.selected?e:null),this.freeformOutputs?.forEach(t=>{t.value=e}),x.notify(this,"value"))}connectedCallback(){super.connectedCallback(),this.freeform&&(this.value="",this.hidden=!0,this.selected=!1)}constructor(){super(),this.id=Me("option-"),this.initialValue="",this.multiple=!1,this.elementInternals=this.attachInternals(),this._value=this.initialValue,this.elementInternals.role="option"}setFormValue(e,t){if(this.disabled){this.elementInternals.setFormValue(null);return}this.elementInternals.setFormValue(e,e??t)}toggleSelected(e=!this.selected){this.selected=e}};qi.formAssociated=!0;var Fe=qi;a([l({attribute:"current-selected",mode:"boolean"})],Fe.prototype,"currentSelected",void 0);a([l({attribute:"selected",mode:"boolean"})],Fe.prototype,"defaultSelected",void 0);a([v],Fe.prototype,"descriptionSlot",void 0);a([v],Fe.prototype,"disabled",void 0);a([l({attribute:"disabled",mode:"boolean"})],Fe.prototype,"disabledAttribute",void 0);a([l({attribute:"form"})],Fe.prototype,"formAttribute",void 0);a([l({mode:"boolean"})],Fe.prototype,"freeform",void 0);a([l({attribute:"id"})],Fe.prototype,"id",void 0);a([l({attribute:"value",mode:"fromView"})],Fe.prototype,"initialValue",void 0);a([v],Fe.prototype,"multiple",void 0);a([l],Fe.prototype,"name",void 0);a([v],Fe.prototype,"start",void 0);a([l({attribute:"text",mode:"fromView"})],Fe.prototype,"textAttribute",void 0);Fe.define($d);var Qe={badInput:"bad-input",customError:"custom-error",patternMismatch:"pattern-mismatch",rangeOverflow:"range-overflow",rangeUnderflow:"range-underflow",stepMismatch:"step-mismatch",tooLong:"too-long",tooShort:"too-short",typeMismatch:"type-mismatch",valueMissing:"value-missing",valid:"valid"},wd=`${h.prefix}-field`;var Nd=b`
  ${$("inline-grid")}

  :host {
    color: ${O};
    align-items: center;
    gap: 0 ${Z};
    justify-items: start;
    grid-template-areas: 'label' 'input' 'message';
    row-gap: ${br};
  }

  :has([slot='message']) {
    color: ${O};
    row-gap: ${rt};
  }

  :not(::slotted([slot='label'])) {
    gap: 0;
  }

  :host([label-position='before']) {
    grid-template-areas: 'label input' 'label message';
  }

  :host([label-position='after']) {
    gap: 0;
    grid-template-areas: 'input label' 'message message';
    grid-template-columns: auto 1fr;
  }

  :host([label-position='after']) ::slotted([slot='input']) {
    margin-inline-end: ${Z};
  }

  :host([label-position='below']) {
    grid-template-areas: 'input' 'label' 'message';
    justify-items: center;
  }

  :host([label-position='below']) ::slotted([slot='label']) {
    margin-block-start: ${hl};
  }

  :host(${Tl}) ::slotted([slot='label'])::after {
    content: '*' / '';
    color: ${hn};
    margin-inline-start: ${Ce};
  }

  ::slotted([slot='input']) {
    grid-area: input;
  }

  ::slotted([slot='message']) {
    color: ${Q};
    font-family: ${P};
    font-size: ${ae};
    font-weight: ${K};
    grid-area: message;
    line-height: ${se};
    margin-block-start: ${br};
  }

  :host(${Sn}:focus-within) {
    border-radius: ${A};
    outline: ${Le} solid ${ie};
  }

  ::slotted(label),
  ::slotted([slot='label']) {
    cursor: inherit;
    display: inline-flex;
    font-family: ${P};
    font-size: ${J};
    font-weight: ${K};
    grid-area: label;
    line-height: ${q};
    justify-self: stretch;
    user-select: none;
  }

  :host([size='small']) ::slotted(label) {
    font-size: ${ae};
    line-height: ${se};
  }

  :host([size='large']) ::slotted(label) {
    font-size: ${we};
    line-height: ${Se};
  }

  :host([size='large']) ::slotted(label),
  :host([weight='semibold']) ::slotted(label) {
    font-weight: ${he};
  }

  :host(${gt}) {
    cursor: default;
  }

  ::slotted([flag]) {
    display: none;
  }

  :host(${Sl}) ::slotted([flag='${Qe.badInput}']),
  :host(${Bl}) ::slotted([flag='${Qe.customError}']),
  :host(${Fl}) ::slotted([flag='${Qe.patternMismatch}']),
  :host(${Cl}) ::slotted([flag='${Qe.rangeOverflow}']),
  :host(${Al}) ::slotted([flag='${Qe.rangeUnderflow}']),
  :host(${Il}) ::slotted([flag='${Qe.stepMismatch}']),
  :host(${Hl}) ::slotted([flag='${Qe.tooLong}']),
  :host(${El}) ::slotted([flag='${Qe.tooShort}']),
  :host(${Ol}) ::slotted([flag='${Qe.typeMismatch}']),
  :host(${Ll}) ::slotted([flag='${Qe.valueMissing}']),
  :host(${Dl}) ::slotted([flag='${Qe.valid}']) {
    display: block;
  }
`;var Fd=y`
  <template
    @click="${(o,e)=>o.clickHandler(e.event)}"
    @change="${(o,e)=>o.changeHandler(e.event)}"
    @focusin="${(o,e)=>o.focusinHandler(e.event)}"
    @focusout="${(o,e)=>o.focusoutHandler(e.event)}"
  >
    <slot name="label" part="label" ${re("labelSlot")}></slot>
    <slot name="input" part="input" ${re("slottedInputs")}></slot>
    <slot name="message" part="message" ${re({property:"messageSlot",filter:to("[flag]")})}></slot>
  </template>
`;var Pd={name:wd,registry:h.registry,shadowOptions:{delegatesFocus:!0},styles:Nd,template:Fd};var Qt=class extends N{get slottedInputObserver(){return this._slottedInputObserver??=new MutationObserver(()=>{this.setStates()}),this._slottedInputObserver}labelSlotChanged(e,t){t&&this.input&&(this.setLabelProperties(),this.setStates())}messageSlotChanged(e,t){w(this.elementInternals,"has-message",!!t.length)}slottedInputsChanged(e,t){let r=t?.filter(n=>n.nodeType===Node.ELEMENT_NODE)??[];r?.length&&(this.input=r?.[0])}inputChanged(e,t){t&&(this.setStates(),this.setLabelProperties(),this.slottedInputObserver.observe(t,{attributes:!0,attributeFilter:["disabled","required","readonly"],subtree:!0}))}changeHandler(e){return this.setStates(),this.setValidationStates(),!0}clickHandler(e){return this===e.target&&this.input.click(),!0}constructor(){super(),this.labelSlot=[],this.elementInternals=this.attachInternals(),this.elementInternals.role="presentation"}connectedCallback(){super.connectedCallback(),this.addEventListener("invalid",this.invalidHandler,{capture:!0})}disconnectedCallback(){this.slottedInputObserver.disconnect(),this.removeEventListener("invalid",this.invalidHandler,{capture:!0}),super.disconnectedCallback()}focusinHandler(e){return this.matches(":focus-within:has(> :focus-visible)")&&w(this.elementInternals,"focus-visible",!0),!0}focusoutHandler(e){return w(this.elementInternals,"focus-visible",!1),!0}invalidHandler(e){this.messageSlot.length&&e.preventDefault(),this.setValidationStates()}async setLabelProperties(){let e=await this.getLabelableInput();e&&(e.id||=Me("input"),this.labelSlot?.forEach(t=>{t instanceof HTMLLabelElement&&(t.htmlFor||=e.id,t.id||=`${e.id}--label`,e.setAttribute("aria-labelledby",t.id))}))}getLabelableInput(){return new Promise(e=>{if(!this.input)return e(null);if(this.input.constructor.elementIdentity!=="dropdown")return e(this.input);if(this.input.control)return e(this.input.control);new MutationObserver((t,r)=>{this.input.control&&(e(this.input.control),r.disconnect())}).observe(this.input,{childList:!0})})}setStates(){this.elementInternals&&this.input&&(w(this.elementInternals,"disabled",!!this.input.disabled),w(this.elementInternals,"readonly",!!this.input.readOnly),w(this.elementInternals,"required",!!this.input.required),w(this.elementInternals,"checked",!!this.input.checked))}setValidationStates(){if(this.input?.validity)for(let[e,t]of Object.entries(Qe))w(this.elementInternals,t,this.input.validity[e])}};a([v],Qt.prototype,"labelSlot",void 0);a([v],Qt.prototype,"messageSlot",void 0);a([v],Qt.prototype,"slottedInputs",void 0);a([v],Qt.prototype,"input",void 0);var Ln=class extends Qt{};Ln.define(Pd);var Ki=Be,Cd=`${h.prefix}-radio-group`;var Ad=b`
  ${$("flex")}

  :host {
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
    gap: ${xn};
  }

  :host([orientation='vertical']) {
    flex-direction: column;
    justify-content: flex-start;
  }

  :host([orientation='horizontal']) {
    flex-direction: row;
  }

  ::slotted(*) {
    color: ${Q};
  }

  ::slotted(:hover) {
    color: ${Ze};
  }

  ::slotted(:active) {
    color: ${O};
  }

  ::slotted(${gt}) {
    color: ${D};
  }

  ::slotted(${F}) {
    color: ${O};
  }

  :host([slot='input']) {
    margin: ${rt} ${nt};
  }
`;function ph(){return y`
    <template
      @disabled="${(o,e)=>o.disabledRadioHandler(e.event)}"
      @change="${(o,e)=>o.changeHandler(e.event)}"
      @click="${(o,e)=>o.clickHandler(e.event)}"
      @focusin="${(o,e)=>o.focusinHandler(e.event)}"
      @keydown="${(o,e)=>o.keydownHandler(e.event)}"
    >
      <slot ${re("slottedRadios")}></slot>
    </template>
  `}var Td=ph();var Id={name:Cd,registry:h.registry,styles:Ad,template:Td};var Mn=class Mn extends N{checkedIndexChanged(e,t){this.enabledRadios&&this.checkRadio(t)}disabledChanged(e,t){this.radios&&(this.checkedIndex=-1,this.radios?.forEach(r=>{r.disabled=!!r.disabledAttribute||!!this.disabled}))}initialValueChanged(e,t){this.value=t??""}nameChanged(e,t){this.isConnected&&t&&this.radios?.forEach(r=>{r.name=this.name})}orientationChanged(e,t){this.elementInternals.ariaOrientation=this.orientation??Ki.horizontal}connectedCallback(){super.connectedCallback(),this.hasAttribute("focusgroup")||this.setAttribute("focusgroup","radiogroup wrap nomemory")}radiosChanged(e,t){let r=t?.length;if(!r)return;!this.name&&t.every(s=>s.name===t[0].name)&&(this.name=t[0].name);let n=this.enabledRadios.findLastIndex(s=>s.initialChecked);t.forEach((s,d)=>{s.ariaPosInSet=`${d+1}`,s.ariaSetSize=`${r}`,this.initialValue&&!this.dirtyState?s.checked=s.value===this.initialValue:s.checked=d===n,s.name=this.name??s.name,s.disabled=!!this.disabled||!!s.disabledAttribute}),!this.dirtyState&&this.initialValue&&(this.value=this.initialValue),(!this.value||this.value&&typeof this.checkedIndex!="number"&&n>=0)&&(this.checkedIndex=n);let i=t.map(s=>s.id).join(" ").trim();i&&this.setAttribute("aria-owns",i),this.updateFocusGroupStart()}requiredChanged(e,t){this.elementInternals.ariaRequired=t?"true":null,this.setValidity()}slottedRadiosChanged(e,t){z.enqueue(()=>{this.radios=[...this.querySelectorAll("*")].filter(r=>"elementIdentity"in r.constructor&&r.constructor.elementIdentity==="radio")})}get enabledRadios(){return this.disabled?[]:this.radios?.filter(e=>!e.disabled)??[]}get validationMessage(){if(this.elementInternals.validationMessage)return this.elementInternals.validationMessage;if(this.enabledRadios?.[0]?.validationMessage)return this.enabledRadios[0].validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="radio",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return this._validationFallbackMessage}get validity(){return this.elementInternals.validity}get value(){return x.notify(this,"value"),this.enabledRadios.find(e=>e.checked)?.value??null}set value(e){let t=this.enabledRadios.findIndex(r=>r.value===e);this.checkedIndex=t,this.$fastController.isConnected&&(this.setFormValue(e),this.setValidity()),x.track(this,"value")}changeHandler(e){if(this===e.target)return!0;this.dirtyState=!0;let t=this.enabledRadios.indexOf(e.target);return this.checkRadio(t),this.radios?.filter(r=>r.disabled)?.forEach(r=>{r.checked=!1}),!0}checkRadio(e=this.checkedIndex,t=!1){let r=this.checkedIndex;this.enabledRadios.forEach((n,i)=>{let s=i===e;n.checked=s,s&&(r=i,t&&n.$emit("change"))}),this.checkedIndex=r,this.updateFocusGroupStart(),this.setFormValue(this.value),this.setValidity()}updateFocusGroupStart(){this.radios?.forEach(e=>{e.toggleAttribute("focusgroupstart",e.checked&&!e.disabled&&!e.hidden)})}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){return this===e.target&&this.enabledRadios[Math.max(0,this.checkedIndex)]?.focus(),!0}constructor(){super(),this.isNavigating=!1,this.dirtyState=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="radiogroup",this.elementInternals.ariaOrientation=this.orientation??Ki.horizontal}focus(){this.enabledRadios[Math.max(0,this.checkedIndex)]?.focus()}formResetCallback(){this.dirtyState=!1,this.checkedIndex=-1,this.setFormValue(this.value),this.setValidity(),z.enqueue(()=>this.updateFocusGroupStart())}focusinHandler(e){if(!this.disabled&&this.isNavigating){this.isNavigating=!1,this.radios?.forEach(r=>{r.disabled&&r.checked&&(r.checked=!1)});let t=this.enabledRadios.indexOf(e.target);t>-1&&this.checkRadio(t,!this.enabledRadios[t].checked)}return!0}keydownHandler(e){switch(e.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":case"Home":case"End":e.defaultPrevented||(this.isNavigating=!0,setTimeout(()=>{this.isNavigating=!1}));break}return!0}disabledRadioHandler(e){e.detail===!0&&e.target.checked&&(this.checkedIndex=-1)}reportValidity(){return this.elementInternals.reportValidity()}setFormValue(e,t){this.elementInternals.setFormValue(e,e??t)}setValidity(e,t,r){if(this.$fastController.isConnected){if(!(this.required&&!this.value&&!this.disabled)){this.enabledRadios?.forEach(d=>{d.elementInternals.setValidity({})});return}let i={valueMissing:!0,...e},s=t??this.validationMessage;this.enabledRadios?.forEach((d,p)=>{p===0?d.elementInternals.setValidity(i,s,d):d.elementInternals.setValidity({})})}}};Mn.elementIdentity="radio-group",Mn.formAssociated=!0;var st=Mn;a([v],st.prototype,"checkedIndex",void 0);a([l({attribute:"disabled",mode:"boolean"})],st.prototype,"disabled",void 0);a([l({attribute:"value",mode:"fromView"})],st.prototype,"initialValue",void 0);a([l],st.prototype,"name",void 0);a([l],st.prototype,"orientation",void 0);a([v],st.prototype,"radios",void 0);a([l({mode:"boolean"})],st.prototype,"required",void 0);a([v],st.prototype,"slottedRadios",void 0);var Rn=class extends st{disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}updateFocusGroupStart(){super.updateFocusGroupStart(),this.matches(":focus-within")||this.fg?.update()}radiosChanged(e,t){super.radiosChanged(e,t),this.fgItems??=new Mo(()=>this.enabledRadios?.filter(r=>!r.hidden)??[],()=>this.enabledRadios?.find(r=>r.checked&&!r.hidden)??null),this.fg?this.fg.update():this.fg=new Br(this,this.fgItems,{definition:{behavior:"radiogroup",axis:void 0,wrap:!0,memory:!1}})}};Rn.define(Id);function Hd(o){return e=>e?.nodeType!==Node.ELEMENT_NODE?!1:e.tagName.toLowerCase().endsWith(o)}var Ed=`${h.prefix}-radio`;var Od=b`
  ${$("inline-flex")}

  :host {
    --size: 16px;
    aspect-ratio: 1;
    background-color: ${L};
    border: ${T} solid ${be};
    border-radius: ${ve};
    box-sizing: border-box;
    position: relative;
    width: var(--size);
  }

  :host([size='large']) {
    --size: 20px;
  }

  .checked-indicator {
    aspect-ratio: 1;
    border-radius: ${ve};
    color: ${Xe};
    inset: 0;
    margin: auto;
    position: absolute;
    width: calc(var(--size) * 0.625);
  }

  :host(:not([slot='input']))::after {
    content: '' / '';
    position: absolute;
    display: block;
    inset: -8px;
    box-sizing: border-box;
    outline: none;
    border: ${Le} solid ${G};
    border-radius: ${A};
  }

  :host(:not([slot='input']):focus-visible)::after {
    border-color: ${ie};
  }

  :host(:hover) {
    border-color: ${et};
  }

  :host(${F}) {
    border-color: ${ke};
  }

  :host(${F}) .checked-indicator {
    background-color: ${pt};
  }

  :host(${F}:hover) .checked-indicator {
    background-color: ${ht};
  }

  :host(:active) {
    border-color: ${tt};
  }

  :host(${F}:active) .checked-indicator {
    background-color: ${ft};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(${gt}) {
    background-color: ${Ge};
    border-color: ${ne};
  }

  :host(${F}${gt}) .checked-indicator {
    background-color: ${ne};
  }

  @media (forced-colors: active) {
    :host {
      border-color: FieldText;
    }

    :host(:not([slot='input']:focus-visible))::after {
      border-color: Canvas;
    }

    :host(:not(${gt}):hover),
    :host(:not([slot='input']):focus-visible)::after {
      border-color: Highlight;
    }

    .checked-indicator {
      color: HighlightText;
    }

    :host(${F}) .checked-indicator {
      background-color: FieldText;
    }

    :host(${F}:not(${gt}):hover) .checked-indicator {
      background-color: Highlight;
    }

    :host(${gt}) {
      border-color: GrayText;
      color: GrayText;
    }

    :host(${gt}${F}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;var hh=y.partial(`
    <span part="checked-indicator" class="checked-indicator" role="presentation"></span>
`);function fh(o={}){return y`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @keyup="${(e,t)=>e.keyupHandler(t.event)}"
    >
      <slot name="checked-indicator">${ce(o.checkedIndicator)}</slot>
    </template>
  `}var zd=fh({checkedIndicator:hh});var Dd={name:Ed,registry:h.registry,styles:Od,template:zd};var Yi=class Yi extends Re{constructor(){super(),this.elementInternals.role="radio"}disabledChanged(e,t){super.disabledChanged(e,t),this.$emit("disabled",t,{bubbles:!0})}requiredChanged(){}setFormValue(){}setValidity(){this.elementInternals.setValidity({})}toggleChecked(e=!0){super.toggleChecked(e)}};Yi.elementIdentity="radio";var Vn=Yi;Vn.define(Dd);var _n={single:"single",multi:"multi"},Ld=`${h.prefix}-accordion`;var Md=b`
  ${$("flex")}

  :host {
    flex-direction: column;
    width: 100%;
    contain: content;
  }
`;function gh(){return y`
    <template>
      <slot ${re({property:"slottedAccordionItems",filter:to()})}></slot>
    </template>
  `}var Rd=gh();var Vd={name:Ld,registry:h.registry,styles:Md,template:Rd};function Wn(o,e="-accordion-item"){return Hd(e)(o)}var _d=`${h.prefix}-accordion-item`;var Xo=class extends N{constructor(){super(...arguments),this._isAdjusting=!1,this.activeItemIndex=0,this.setItems=()=>{zt(this,()=>{if(!this.slottedAccordionItems?.length)return;let e=Array.from(this.children);if(this.removeItemListeners(e),e.forEach(t=>x.getNotifier(t).subscribe(this,"disabled")),this.accordionItems=e.filter(t=>!t.hasAttribute("disabled")),this.accordionItems.forEach((t,r)=>{t.addEventListener("click",this.expandedChangedHandler),x.getNotifier(t).subscribe(this,"expanded")}),this.isSingleExpandMode()){let t=this.findExpandedItem();this.setSingleExpandMode(t)}})},this.removeItemListeners=e=>{e.forEach((t,r)=>{x.getNotifier(t).unsubscribe(this,"disabled"),x.getNotifier(t).unsubscribe(this,"expanded"),t.removeEventListener("click",this.expandedChangedHandler)})},this.expandedChangedHandler=e=>{let t=e.target;Wn(t)&&(this.isSingleExpandMode()?this.setSingleExpandMode(t):(t.expanded=!t.expanded,this.activeItemIndex=this.accordionItems.indexOf(t)),this.$emit("change"))}}expandmodeChanged(e,t){if(!this.$fastController.isConnected)return;let r=this.findExpandedItem();if(r){if(t===_n.single){this.setSingleExpandMode(r);return}r?.expandbutton?.removeAttribute("aria-disabled")}}slottedAccordionItemsChanged(e,t){this.setItems()}handleChange(e,t){t==="disabled"?this.setItems():t==="expanded"&&e.expanded&&this.isSingleExpandMode()&&!this._isAdjusting&&(this._isAdjusting=!0,this.setSingleExpandMode(e),this._isAdjusting=!1)}findExpandedItem(){return!this.accordionItems||this.accordionItems?.length===0?null:this.accordionItems.find(e=>Wn(e)&&e.expanded)??this.accordionItems[0]}isSingleExpandMode(){return this.expandmode===_n.single}setSingleExpandMode(e){if(this.accordionItems.length===0)return;let t=Array.from(this.accordionItems);this.activeItemIndex=t.indexOf(e),t.forEach((r,n)=>{Wn(r)&&(this.activeItemIndex===n?(r.expanded=!0,r.expandbutton?.setAttribute("aria-disabled","true")):(r.expanded=!1,r.hasAttribute("disabled")||r.expandbutton?.removeAttribute("aria-disabled")))})}connectedCallback(){super.connectedCallback(),this.expandmode=this.expandmode||_n.multi,this.setItems()}};a([l({attribute:"expand-mode"})],Xo.prototype,"expandmode",void 0);a([v],Xo.prototype,"slottedAccordionItems",void 0);Xo.define(Vd);var Wd=b`
  ${$("block")}

  :host {
    max-width: fit-content;
    contain: content;
    color: ${O};
  }

  .heading {
    height: 44px;
    display: grid;
    position: relative;
    padding-inline: ${Z} ${Ae};
    border-radius: ${A};
    font-family: ${P};
    font-size: ${J};
    font-weight: ${K};
    line-height: ${q};
    grid-template-columns: auto auto 1fr auto;
  }

  .button {
    appearance: none;
    background: ${ye};
    border: none;
    box-sizing: border-box;
    color: inherit;
    cursor: pointer;
    font: inherit;
    grid-column: auto / span 2;
    grid-row: 1;
    height: 44px;
    outline: none;
    padding: 0;
    text-align: start;
  }

  .button::before {
    content: '';
    position: absolute;
    inset: 0px;
    cursor: pointer;
    border-radius: ${Pe};
  }

  :where(.default-marker-collapsed, .default-marker-expanded),
  ::slotted(:is([slot='marker-collapsed'], [slot='marker-expanded'])) {
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    position: relative;
    height: 100%;
    padding-inline-end: ${nt};
    grid-column: 1 / span 1;
    grid-row: 1;
  }

  .content {
    margin: 0 ${Z};
  }

  ::slotted([slot='start']) {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-right: ${nt};
    grid-column: 2 / span 1;
    grid-row: 1;
  }

  button:focus-visible::after {
    content: '';
    position: absolute;
    inset: 0px;
    cursor: pointer;
    border-radius: ${Pe};
    outline: none;
    border: 2px solid ${Xt};
    box-shadow: inset 0 0 0 1px ${ie};
  }

  /* --- Disabled attr styles --- */

  :host([disabled]) .button {
    color: ${D};
  }

  :host([disabled]) svg {
    filter: invert(89%) sepia(0%) saturate(569%) hue-rotate(155deg) brightness(88%) contrast(87%);
  }

  /* --- Expanded attr styles --- */

  :host([expanded]) .content {
    display: block;
  }

  :host([expanded]) .default-marker-collapsed,
  :host([expanded]) ::slotted([slot='marker-collapsed']),
  :host(:not([expanded])) :is(.default-marker-expanded, .content),
  :host(:not([expanded])) ::slotted([slot='marker-expanded']) {
    display: none;
  }

  :host([expanded]) ::slotted([slot='marker-expanded']),
  :host(:not([expanded])) ::slotted([slot='marker-collapsed']) {
    display: flex;
  }

  /* --- Appearance attr styles --- */

  .heading {
    font-size: ${J};
    line-height: ${q};
  }

  :host([size='small']) .heading {
    font-size: ${ae};
    line-height: ${se};
  }

  :host([size='large']) .heading {
    font-size: ${we};
    line-height: ${Se};
  }

  :host([size='extra-large']) .heading {
    font-size: ${Co};
    line-height: ${bn};
  }

  /* --- marker-position attr styles --- */

  :host([marker-position='end']) ::slotted([slot='start']) {
    grid-column: 1 / span 1;
    color: currentColor;
  }

  :host([marker-position='end']) :is(.default-marker-collapsed, .default-marker-expanded) {
    grid-column: 3;
    padding-inline-start: ${nt};
    padding-inline-end: 0;
  }

  :host([marker-position='end']) .button {
    grid-column: 2;
  }

  /* --- Block attr styles --- */

  :host([block]) {
    max-width: 100%;
  }

  :host([marker-position='end']) .heading {
    grid-template-columns: auto 1fr auto;
    padding-inline: ${Z};
  }

  :host([marker-position='end']:has([slot='start'])) .heading {
    padding-inline: ${Ae} ${Z};
  }
`;var mh=y.partial(`<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  class="default-marker-collapsed"
  aria-hidden="true"
>
  <path
    d="M7.73271 4.20694C8.03263 3.92125 8.50737 3.93279 8.79306 4.23271L13.7944 9.48318C14.0703 9.77285 14.0703 10.2281 13.7944 10.5178L8.79306 15.7682C8.50737 16.0681 8.03263 16.0797 7.73271 15.794C7.43279 15.5083 7.42125 15.0336 7.70694 14.7336L12.2155 10.0005L7.70694 5.26729C7.42125 4.96737 7.43279 4.49264 7.73271 4.20694Z"
    fill="currentColor"
  />
</svg>`),bh=y.partial(`<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  class="default-marker-expanded"
  aria-hidden="true"
>
  <path
    d="M15.794 7.73271C16.0797 8.03263 16.0681 8.50737 15.7682 8.79306L10.5178 13.7944C10.2281 14.0703 9.77285 14.0703 9.48318 13.7944L4.23271 8.79306C3.93279 8.50737 3.92125 8.03263 4.20694 7.73271C4.49264 7.43279 4.96737 7.42125 5.26729 7.70694L10.0005 12.2155L14.7336 7.70694C15.0336 7.42125 15.5083 7.43279 15.794 7.73271Z"
    fill="currentColor"
  />
</svg>`);function vh(o={}){return y`
    <div class="heading" part="heading" role="heading" aria-level="${e=>e.headinglevel}">
      <button
        class="button"
        part="button"
        id="control"
        aria-controls="panel"
        aria-expanded="${e=>e.expanded}"
        ?disabled="${e=>e.disabled}"
        ${W("expandbutton")}
      >
        <slot name="heading"></slot>
      </button>
      ${qe(o)}
      <slot name="marker-expanded"> ${ce(o.expandedIcon)} </slot>
      <slot name="marker-collapsed"> ${ce(o.collapsedIcon)} </slot>
    </div>
    <div class="content" part="content" id="panel" role="region" aria-labelledby="control">
      <slot></slot>
    </div>
  `}var jd=vh({collapsedIcon:mh,expandedIcon:bh});var Xd={name:_d,registry:h.registry,styles:Wd,template:jd};var Jt=class extends N{constructor(){super(...arguments),this.elementInternals=this.attachInternals(),this.headinglevel=2,this.expanded=!1,this.disabled=!1}};a([l({attribute:"heading-level",mode:"fromView",converter:vt})],Jt.prototype,"headinglevel",void 0);a([l({mode:"boolean"})],Jt.prototype,"expanded",void 0);a([l({mode:"boolean"})],Jt.prototype,"disabled",void 0);a([v],Jt.prototype,"expandbutton",void 0);var Pr=class extends Jt{};it(Pr,Ue);Pr.define(Xd);var xh="adoptedStyleSheets"in document,yh="CSSScopeRule"in window,Gd=new WeakMap,Ud=new Map,Ar=new WeakMap,Qi=new WeakMap,Cr=new CSSStyleSheet;function Kd(o,e=document){if(!(!e||!wh(e))){if(!xh||e instanceof HTMLElement&&!e.shadowRoot&&!yh){let t=e===document?document.documentElement:e;Ah(o,t);return}[document,document.documentElement,document.body].includes(e)?Nh(o):Fh(o,e)}}var kh=/^[a-zA-Z_-][a-zA-Z0-9_-]*$/;function Sh(o){return kh.test(o)?o:""}var Bh=/(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;function $h(o){return Bh.test(o)?"":o}function Ji(o){let e=Gd.get(o);return e===void 0&&(e=Object.keys(o).reduce((t,r)=>{let n=Sh(r),i=$h(o[r].toString());return n&&i?`${t}--${n}:${i};`:t},""),Gd.set(o,e)),e}function wh(o){return[document,document.documentElement].includes(o)||o instanceof HTMLElement&&!!o.closest("body")}function Nh(o){if(o===null){document.adoptedStyleSheets.includes(Cr)&&Cr.replaceSync("");return}Cr.replaceSync(`
    html {
      ${Ji(o)}
    }
  `),document.adoptedStyleSheets.includes(Cr)||document.adoptedStyleSheets.push(Cr)}function Fh(o,e){if(o===null){e.shadowRoot&&Ar.has(e)?Ar.get(e).replaceSync(""):(delete e.dataset.fluentTheme,qd(e));return}e.shadowRoot?Ph(e).replaceSync(`
      :host {
        ${Ji(o)}
      }
    `):(e.dataset.fluentTheme=Ch(Ji(o)),qd(e))}function Ph(o){if(!Ar.has(o)){let e=new CSSStyleSheet;Ar.set(o,e),o.shadowRoot?.adoptedStyleSheets.push(e)}return Ar.get(o)}function Ch(o){let e=Ud.get(o);if(e===void 0){e=Me("fluent-theme-");let t=new CSSStyleSheet;Ud.set(o,e),t.replaceSync(`
      @scope ([data-fluent-theme="${e}"]) {
        :scope {
          ${o}
        }
      }
    `),document.adoptedStyleSheets.push(t)}return e}function Ah(o,e){let t;if(o===null){if(!Qi.has(e))return;t=Qi.get(e)}else Qi.set(e,o),t=o;for(let[r,n]of Object.entries(t))o===null?e.style.removeProperty(`--${r}`):e.style.setProperty(`--${r}`,n.toString())}var{userAgent:Th}=navigator,Ih=/\bAppleWebKit\/[\d+\.]+\b/.test(Th);function qd(o){if(!Ih)return;let e="visibility",t="hidden",r=o.style.getPropertyValue(e);o.style.setProperty(e,t),z.process(),o.style.setProperty(e,r)}var c={2:"#050505",4:"#0a0a0a",6:"#0f0f0f",8:"#141414",10:"#1a1a1a",12:"#1f1f1f",14:"#242424",16:"#292929",18:"#2e2e2e",20:"#333333",22:"#383838",24:"#3d3d3d",26:"#424242",28:"#474747",30:"#4d4d4d",32:"#525252",34:"#575757",36:"#5c5c5c",38:"#616161",40:"#666666",42:"#6b6b6b",44:"#707070",46:"#757575",48:"#7a7a7a",50:"#808080",52:"#858585",54:"#8a8a8a",56:"#8f8f8f",58:"#949494",60:"#999999",62:"#9e9e9e",64:"#a3a3a3",66:"#a8a8a8",68:"#adadad",70:"#b3b3b3",72:"#b8b8b8",74:"#bdbdbd",76:"#c2c2c2",78:"#c7c7c7",80:"#cccccc",82:"#d1d1d1",84:"#d6d6d6",86:"#dbdbdb",88:"#e0e0e0",90:"#e6e6e6",92:"#ebebeb",94:"#f0f0f0",96:"#f5f5f5",98:"#fafafa",99:"#fcfcfc"},$e={5:"rgba(255, 255, 255, 0.05)",10:"rgba(255, 255, 255, 0.1)",20:"rgba(255, 255, 255, 0.2)",30:"rgba(255, 255, 255, 0.3)",40:"rgba(255, 255, 255, 0.4)",50:"rgba(255, 255, 255, 0.5)",60:"rgba(255, 255, 255, 0.6)",70:"rgba(255, 255, 255, 0.7)",80:"rgba(255, 255, 255, 0.8)",90:"rgba(255, 255, 255, 0.9)"},Je={5:"rgba(0, 0, 0, 0.05)",10:"rgba(0, 0, 0, 0.1)",20:"rgba(0, 0, 0, 0.2)",30:"rgba(0, 0, 0, 0.3)",40:"rgba(0, 0, 0, 0.4)",50:"rgba(0, 0, 0, 0.5)",60:"rgba(0, 0, 0, 0.6)",70:"rgba(0, 0, 0, 0.7)",80:"rgba(0, 0, 0, 0.8)",90:"rgba(0, 0, 0, 0.9)"},Yd={5:"rgba(26, 26, 26, 0.05)",10:"rgba(26, 26, 26, 0.1)",20:"rgba(26, 26, 26, 0.2)",30:"rgba(26, 26, 26, 0.3)",40:"rgba(26, 26, 26, 0.4)",50:"rgba(26, 26, 26, 0.5)",60:"rgba(26, 26, 26, 0.6)",70:"rgba(26, 26, 26, 0.7)",80:"rgba(26, 26, 26, 0.8)",90:"rgba(26, 26, 26, 0.9)"},Qd={5:"rgba(31, 31, 31, 0.05)",10:"rgba(31, 31, 31, 0.1)",20:"rgba(31, 31, 31, 0.2)",30:"rgba(31, 31, 31, 0.3)",40:"rgba(31, 31, 31, 0.4)",50:"rgba(31, 31, 31, 0.5)",60:"rgba(31, 31, 31, 0.6)",70:"rgba(31, 31, 31, 0.7)",80:"rgba(31, 31, 31, 0.8)",90:"rgba(31, 31, 31, 0.9)"},Zi={5:"rgba(36, 36, 36, 0.05)",10:"rgba(36, 36, 36, 0.1)",20:"rgba(36, 36, 36, 0.2)",30:"rgba(36, 36, 36, 0.3)",40:"rgba(36, 36, 36, 0.4)",50:"rgba(36, 36, 36, 0.5)",60:"rgba(36, 36, 36, 0.6)",70:"rgba(36, 36, 36, 0.7)",80:"rgba(36, 36, 36, 0.8)",90:"rgba(36, 36, 36, 0.9)"},B="#ffffff",Go="#000000";var Jd={shade50:"#130204",shade40:"#230308",shade30:"#420610",shade20:"#590815",shade10:"#690a19",primary:"#750b1c",tint10:"#861b2c",tint20:"#962f3f",tint30:"#ac4f5e",tint40:"#d69ca5",tint50:"#e9c7cd",tint60:"#f9f0f2"};var ea={shade50:"#200205",shade40:"#3b0509",shade30:"#6e0811",shade20:"#960b18",shade10:"#b10e1c",primary:"#c50f1f",tint10:"#cc2635",tint20:"#d33f4c",tint30:"#dc626d",tint40:"#eeacb2",tint50:"#f6d1d5",tint60:"#fdf3f4"},Zd={shade50:"#210809",shade40:"#3f1011",shade30:"#751d1f",shade20:"#9f282b",shade10:"#bc2f32",primary:"#d13438",tint10:"#d7494c",tint20:"#dc5e62",tint30:"#e37d80",tint40:"#f1bbbc",tint50:"#f8dadb",tint60:"#fdf6f6"},eu={shade50:"#230900",shade40:"#411200",shade30:"#7a2101",shade20:"#a62d01",shade10:"#c43501",primary:"#da3b01",tint10:"#de501c",tint20:"#e36537",tint30:"#e9835e",tint40:"#f4bfab",tint50:"#f9dcd1",tint60:"#fdf6f3"};var tu={shade50:"#200d03",shade40:"#3d1805",shade30:"#712d09",shade20:"#9a3d0c",shade10:"#b6480e",primary:"#ca5010",tint10:"#d06228",tint20:"#d77440",tint30:"#df8e64",tint40:"#efc4ad",tint50:"#f7dfd2",tint60:"#fdf7f4"},ou={shade50:"#271002",shade40:"#4a1e04",shade30:"#8a3707",shade20:"#bc4b09",shade10:"#de590b",primary:"#f7630c",tint10:"#f87528",tint20:"#f98845",tint30:"#faa06b",tint40:"#fdcfb4",tint50:"#fee5d7",tint60:"#fff9f5"},ru={shade50:"#291600",shade40:"#4d2a00",shade30:"#8f4e00",shade20:"#c26a00",shade10:"#e67e00",primary:"#ff8c00",tint10:"#ff9a1f",tint20:"#ffa83d",tint30:"#ffba66",tint40:"#ffddb3",tint50:"#ffedd6",tint60:"#fffaf5"},nu={shade50:"#251a00",shade40:"#463100",shade30:"#835b00",shade20:"#b27c00",shade10:"#d39300",primary:"#eaa300",tint10:"#edad1c",tint20:"#efb839",tint30:"#f2c661",tint40:"#f9e2ae",tint50:"#fcefd3",tint60:"#fefbf4"},iu={shade50:"#282400",shade40:"#4c4400",shade30:"#817400",shade20:"#c0ad00",shade10:"#e4cc00",primary:"#fde300",tint10:"#fde61e",tint20:"#fdea3d",tint30:"#feee66",tint40:"#fef7b2",tint50:"#fffad6",tint60:"#fffef5"},au={shade50:"#1f1900",shade40:"#3a2f00",shade30:"#6c5700",shade20:"#937700",shade10:"#ae8c00",primary:"#c19c00",tint10:"#c8a718",tint20:"#d0b232",tint30:"#dac157",tint40:"#ecdfa5",tint50:"#f5eece",tint60:"#fdfbf2"},su={shade50:"#181202",shade40:"#2e2103",shade30:"#553e06",shade20:"#745408",shade10:"#89640a",primary:"#986f0b",tint10:"#a47d1e",tint20:"#b18c34",tint30:"#c1a256",tint40:"#e0cea2",tint50:"#efe4cb",tint60:"#fbf8f2"},lu={shade50:"#170e07",shade40:"#2b1a0e",shade30:"#50301a",shade20:"#6c4123",shade10:"#804d29",primary:"#8e562e",tint10:"#9c663f",tint20:"#a97652",tint30:"#bb8f6f",tint40:"#ddc3b0",tint50:"#edded3",tint60:"#faf7f4"};var cu={shade50:"#0c1501",shade40:"#162702",shade30:"#294903",shade20:"#376304",shade10:"#427505",primary:"#498205",tint10:"#599116",tint20:"#6ba02b",tint30:"#85b44c",tint40:"#bdd99b",tint50:"#dbebc7",tint60:"#f6faf0"},du={shade50:"#002111",shade40:"#003d20",shade30:"#00723b",shade20:"#009b51",shade10:"#00b85f",primary:"#00cc6a",tint10:"#19d279",tint20:"#34d889",tint30:"#5ae0a0",tint40:"#a8f0cd",tint50:"#cff7e4",tint60:"#f3fdf8"},uu={shade50:"#031a02",shade40:"#063004",shade30:"#0b5a08",shade20:"#0e7a0b",shade10:"#11910d",primary:"#13a10e",tint10:"#27ac22",tint20:"#3db838",tint30:"#5ec75a",tint40:"#a7e3a5",tint50:"#cef0cd",tint60:"#f2fbf2"},ta={shade50:"#031403",shade40:"#052505",shade30:"#094509",shade20:"#0c5e0c",shade10:"#0e700e",primary:"#107c10",tint10:"#218c21",tint20:"#359b35",tint30:"#54b054",tint40:"#9fd89f",tint50:"#c9eac9",tint60:"#f1faf1"},pu={shade50:"#021102",shade40:"#032003",shade30:"#063b06",shade20:"#085108",shade10:"#0a5f0a",primary:"#0b6a0b",tint10:"#1a7c1a",tint20:"#2d8e2d",tint30:"#4da64d",tint40:"#9ad29a",tint50:"#c6e7c6",tint60:"#f0f9f0"},hu={shade50:"#001d1f",shade40:"#00373a",shade30:"#00666d",shade20:"#008b94",shade10:"#00a5af",primary:"#00b7c3",tint10:"#18bfca",tint20:"#32c8d1",tint30:"#58d3db",tint40:"#a6e9ed",tint50:"#cef3f5",tint60:"#f2fcfd"},fu={shade50:"#001516",shade40:"#012728",shade30:"#02494c",shade20:"#026467",shade10:"#037679",primary:"#038387",tint10:"#159195",tint20:"#2aa0a4",tint30:"#4cb4b7",tint40:"#9bd9db",tint50:"#c7ebec",tint60:"#f0fafa"};var gu={shade50:"#000f12",shade40:"#001b22",shade30:"#00333f",shade20:"#004555",shade10:"#005265",primary:"#005b70",tint10:"#0f6c81",tint20:"#237d92",tint30:"#4496a9",tint40:"#94c8d4",tint50:"#c3e1e8",tint60:"#eff7f9"};var mu={shade50:"#001322",shade40:"#002440",shade30:"#004377",shade20:"#005ba1",shade10:"#006cbf",primary:"#0078d4",tint10:"#1a86d9",tint20:"#3595de",tint30:"#5caae5",tint40:"#a9d3f2",tint50:"#d0e7f8",tint60:"#f3f9fd"},bu={shade50:"#000c16",shade40:"#00172a",shade30:"#002c4e",shade20:"#003b6a",shade10:"#00467e",primary:"#004e8c",tint10:"#125e9a",tint20:"#286fa8",tint30:"#4a89ba",tint40:"#9abfdc",tint50:"#c7dced",tint60:"#f0f6fa"};var vu={shade50:"#0d1126",shade40:"#182047",shade30:"#2c3c85",shade20:"#3c51b4",shade10:"#4760d5",primary:"#4f6bed",tint10:"#637cef",tint20:"#778df1",tint30:"#93a4f4",tint40:"#c8d1fa",tint50:"#e1e6fc",tint60:"#f7f9fe"},xu={shade50:"#00061d",shade40:"#000c36",shade30:"#001665",shade20:"#001e89",shade10:"#0023a2",primary:"#0027b4",tint10:"#173bbd",tint20:"#3050c6",tint30:"#546fd2",tint40:"#a3b2e8",tint50:"#ccd5f3",tint60:"#f2f4fc"},yu={shade50:"#120f25",shade40:"#221d46",shade30:"#3f3682",shade20:"#5649b0",shade10:"#6656d1",primary:"#7160e8",tint10:"#8172eb",tint20:"#9184ee",tint30:"#a79cf1",tint40:"#d2ccf8",tint50:"#e7e4fb",tint60:"#f9f8fe"},ku={shade50:"#0f0717",shade40:"#1c0e2b",shade30:"#341a51",shade20:"#46236e",shade10:"#532982",primary:"#5c2e91",tint10:"#6b3f9e",tint20:"#7c52ab",tint30:"#9470bd",tint40:"#c6b1de",tint50:"#e0d3ed",tint60:"#f7f4fb"};var Su={shade50:"#160418",shade40:"#29072e",shade30:"#4c0d55",shade20:"#671174",shade10:"#7a1589",primary:"#881798",tint10:"#952aa4",tint20:"#a33fb1",tint30:"#b55fc1",tint40:"#d9a7e0",tint50:"#eaceef",tint60:"#faf2fb"},Bu={shade50:"#1f091d",shade40:"#3a1136",shade30:"#6d2064",shade20:"#932b88",shade10:"#af33a1",primary:"#c239b3",tint10:"#c94cbc",tint20:"#d161c4",tint30:"#da7ed0",tint40:"#edbbe7",tint50:"#f5daf2",tint60:"#fdf5fc"},$u={shade50:"#1c0b1f",shade40:"#35153a",shade30:"#63276d",shade20:"#863593",shade10:"#9f3faf",primary:"#b146c2",tint10:"#ba58c9",tint20:"#c36bd1",tint30:"#cf87da",tint40:"#e6bfed",tint50:"#f2dcf5",tint60:"#fcf6fd"},wu={shade50:"#24091b",shade40:"#441232",shade30:"#80215d",shade20:"#ad2d7e",shade10:"#cd3595",primary:"#e43ba6",tint10:"#e750b0",tint20:"#ea66ba",tint30:"#ef85c8",tint40:"#f7c0e3",tint50:"#fbddf0",tint60:"#fef6fb"};var Nu={shade50:"#1f0013",shade40:"#390024",shade30:"#6b0043",shade20:"#91005a",shade10:"#ac006b",primary:"#bf0077",tint10:"#c71885",tint20:"#ce3293",tint30:"#d957a8",tint40:"#eca5d1",tint50:"#f5cee6",tint60:"#fcf2f9"},Fu={shade50:"#13000c",shade40:"#240017",shade30:"#43002b",shade20:"#5a003b",shade10:"#6b0045",primary:"#77004d",tint10:"#87105d",tint20:"#98246f",tint30:"#ad4589",tint40:"#d696c0",tint50:"#e9c4dc",tint60:"#faf0f6"},Pu={shade50:"#141313",shade40:"#252323",shade30:"#444241",shade20:"#5d5958",shade10:"#6e6968",primary:"#7a7574",tint10:"#8a8584",tint20:"#9a9594",tint30:"#afabaa",tint40:"#d7d4d4",tint50:"#eae8e8",tint60:"#faf9f9"},Cu={shade50:"#0f0e0e",shade40:"#1c1b1a",shade30:"#343231",shade20:"#474443",shade10:"#54514f",primary:"#5d5a58",tint10:"#706d6b",tint20:"#84817e",tint30:"#9e9b99",tint40:"#cecccb",tint50:"#e5e4e3",tint60:"#f8f8f8"};var Au={shade50:"#111314",shade40:"#1f2426",shade30:"#3b4447",shade20:"#505c60",shade10:"#5f6d71",primary:"#69797e",tint10:"#79898d",tint20:"#89989d",tint30:"#a0adb2",tint40:"#cdd6d8",tint50:"#e4e9ea",tint60:"#f8f9fa"},Tu={shade50:"#090a0b",shade40:"#111315",shade30:"#202427",shade20:"#2b3135",shade10:"#333a3f",primary:"#394146",tint10:"#4d565c",tint20:"#626c72",tint30:"#808a90",tint40:"#bcc3c7",tint50:"#dbdfe1",tint60:"#f6f7f8"};var H={red:Zd,green:ta,darkOrange:eu,yellow:iu,berry:Bu,lightGreen:uu,marigold:nu},$t={darkRed:Jd,cranberry:ea,pumpkin:tu,peach:ru,gold:au,brass:su,brown:lu,forest:cu,seafoam:du,darkGreen:pu,lightTeal:hu,teal:fu,steel:gu,blue:mu,royalBlue:bu,cornflower:vu,navy:xu,lavender:yu,purple:ku,grape:Su,lilac:$u,pink:wu,magenta:Nu,plum:Fu,beige:Pu,mink:Cu,platinum:Au,anchor:Tu},I={cranberry:ea,green:ta,orange:ou};var jn=["red","green","darkOrange","yellow","berry","lightGreen","marigold"],Xn=["darkRed","cranberry","pumpkin","peach","gold","brass","brown","forest","seafoam","darkGreen","lightTeal","teal","steel","blue","royalBlue","cornflower","navy","lavender","purple","grape","lilac","pink","magenta","plum","beige","mink","platinum","anchor"];var He={success:"green",warning:"orange",danger:"cranberry"};var Tr=jn.reduce((o,e)=>{let t=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${t}Background1`]:H[e].tint60,[`colorPalette${t}Background2`]:H[e].tint40,[`colorPalette${t}Background3`]:H[e].primary,[`colorPalette${t}Foreground1`]:H[e].shade10,[`colorPalette${t}Foreground2`]:H[e].shade30,[`colorPalette${t}Foreground3`]:H[e].primary,[`colorPalette${t}BorderActive`]:H[e].primary,[`colorPalette${t}Border1`]:H[e].tint40,[`colorPalette${t}Border2`]:H[e].primary};return Object.assign(o,r)},{});Tr.colorPaletteYellowForeground1=H.yellow.shade30;Tr.colorPaletteRedForegroundInverted=H.red.tint20;Tr.colorPaletteGreenForegroundInverted=H.green.tint20;Tr.colorPaletteYellowForegroundInverted=H.yellow.tint40;var Hh=Xn.reduce((o,e)=>{let t=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${t}Background2`]:$t[e].tint40,[`colorPalette${t}Foreground2`]:$t[e].shade30,[`colorPalette${t}BorderActive`]:$t[e].primary};return Object.assign(o,r)},{}),Iu={...Tr,...Hh},uo=Object.entries(He).reduce((o,[e,t])=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${r}Background1`]:I[t].tint60,[`colorStatus${r}Background2`]:I[t].tint40,[`colorStatus${r}Background3`]:I[t].primary,[`colorStatus${r}Foreground1`]:I[t].shade10,[`colorStatus${r}Foreground2`]:I[t].shade30,[`colorStatus${r}Foreground3`]:I[t].primary,[`colorStatus${r}ForegroundInverted`]:I[t].tint30,[`colorStatus${r}BorderActive`]:I[t].primary,[`colorStatus${r}Border1`]:I[t].tint40,[`colorStatus${r}Border2`]:I[t].primary};return Object.assign(o,n)},{});uo.colorStatusDangerBackground3Hover=I[He.danger].shade10;uo.colorStatusDangerBackground3Pressed=I[He.danger].shade20;uo.colorStatusWarningForeground1=I[He.warning].shade20;uo.colorStatusWarningForeground3=I[He.warning].shade20;uo.colorStatusWarningBorder2=I[He.warning].shade20;var Hu=o=>({colorNeutralForeground1:c[14],colorNeutralForeground1Hover:c[14],colorNeutralForeground1Pressed:c[14],colorNeutralForeground1Selected:c[14],colorNeutralForeground2:c[26],colorNeutralForeground2Hover:c[14],colorNeutralForeground2Pressed:c[14],colorNeutralForeground2Selected:c[14],colorNeutralForeground2BrandHover:o[80],colorNeutralForeground2BrandPressed:o[70],colorNeutralForeground2BrandSelected:o[80],colorNeutralForeground3:c[38],colorNeutralForeground3Hover:c[26],colorNeutralForeground3Pressed:c[26],colorNeutralForeground3Selected:c[26],colorNeutralForeground3BrandHover:o[80],colorNeutralForeground3BrandPressed:o[70],colorNeutralForeground3BrandSelected:o[80],colorNeutralForeground4:c[44],colorNeutralForeground5:c[38],colorNeutralForeground5Hover:c[14],colorNeutralForeground5Pressed:c[14],colorNeutralForeground5Selected:c[14],colorNeutralForegroundDisabled:c[74],colorNeutralForegroundInvertedDisabled:$e[40],colorBrandForegroundLink:o[70],colorBrandForegroundLinkHover:o[60],colorBrandForegroundLinkPressed:o[40],colorBrandForegroundLinkSelected:o[70],colorNeutralForeground2Link:c[26],colorNeutralForeground2LinkHover:c[14],colorNeutralForeground2LinkPressed:c[14],colorNeutralForeground2LinkSelected:c[14],colorCompoundBrandForeground1:o[80],colorCompoundBrandForeground1Hover:o[70],colorCompoundBrandForeground1Pressed:o[60],colorBrandForeground1:o[80],colorBrandForeground2:o[70],colorBrandForeground2Hover:o[60],colorBrandForeground2Pressed:o[30],colorNeutralForeground1Static:c[14],colorNeutralForegroundStaticInverted:B,colorNeutralForegroundInverted:B,colorNeutralForegroundInvertedHover:B,colorNeutralForegroundInvertedPressed:B,colorNeutralForegroundInvertedSelected:B,colorNeutralForegroundInverted2:B,colorNeutralForegroundOnBrand:B,colorNeutralForegroundInvertedLink:B,colorNeutralForegroundInvertedLinkHover:B,colorNeutralForegroundInvertedLinkPressed:B,colorNeutralForegroundInvertedLinkSelected:B,colorBrandForegroundInverted:o[100],colorBrandForegroundInvertedHover:o[110],colorBrandForegroundInvertedPressed:o[100],colorBrandForegroundOnLight:o[80],colorBrandForegroundOnLightHover:o[70],colorBrandForegroundOnLightPressed:o[50],colorBrandForegroundOnLightSelected:o[60],colorNeutralBackground1:B,colorNeutralBackground1Hover:c[96],colorNeutralBackground1Pressed:c[88],colorNeutralBackground1Selected:c[92],colorNeutralBackground2:c[98],colorNeutralBackground2Hover:c[94],colorNeutralBackground2Pressed:c[86],colorNeutralBackground2Selected:c[90],colorNeutralBackground3:c[96],colorNeutralBackground3Hover:c[92],colorNeutralBackground3Pressed:c[84],colorNeutralBackground3Selected:c[88],colorNeutralBackground4:c[94],colorNeutralBackground4Hover:c[98],colorNeutralBackground4Pressed:c[96],colorNeutralBackground4Selected:B,colorNeutralBackground5:c[92],colorNeutralBackground5Hover:c[96],colorNeutralBackground5Pressed:c[94],colorNeutralBackground5Selected:c[98],colorNeutralBackground6:c[90],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:c[92],colorNeutralBackground7Pressed:c[84],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:c[99],colorNeutralBackgroundInverted:c[16],colorNeutralBackgroundInvertedHover:c[24],colorNeutralBackgroundInvertedPressed:c[12],colorNeutralBackgroundInvertedSelected:c[22],colorNeutralBackgroundStatic:c[20],colorNeutralBackgroundAlpha:$e[50],colorNeutralBackgroundAlpha2:$e[80],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:c[96],colorSubtleBackgroundPressed:c[88],colorSubtleBackgroundSelected:c[92],colorSubtleBackgroundLightAlphaHover:$e[70],colorSubtleBackgroundLightAlphaPressed:$e[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:Je[10],colorSubtleBackgroundInvertedPressed:Je[30],colorSubtleBackgroundInvertedSelected:Je[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:c[94],colorNeutralBackgroundDisabled2:B,colorNeutralBackgroundInvertedDisabled:$e[10],colorNeutralStencil1:c[90],colorNeutralStencil2:c[98],colorNeutralStencil1Alpha:Je[10],colorNeutralStencil2Alpha:Je[5],colorBackgroundOverlay:Je[40],colorScrollbarOverlay:Je[50],colorBrandBackground:o[80],colorBrandBackgroundHover:o[70],colorBrandBackgroundPressed:o[40],colorBrandBackgroundSelected:o[60],colorCompoundBrandBackground:o[80],colorCompoundBrandBackgroundHover:o[70],colorCompoundBrandBackgroundPressed:o[60],colorBrandBackgroundStatic:o[80],colorBrandBackground2:o[160],colorBrandBackground2Hover:o[150],colorBrandBackground2Pressed:o[130],colorBrandBackground3Static:o[60],colorBrandBackground4Static:o[40],colorBrandBackgroundInverted:B,colorBrandBackgroundInvertedHover:o[160],colorBrandBackgroundInvertedPressed:o[140],colorBrandBackgroundInvertedSelected:o[150],colorNeutralCardBackground:c[98],colorNeutralCardBackgroundHover:B,colorNeutralCardBackgroundPressed:c[96],colorNeutralCardBackgroundSelected:c[92],colorNeutralCardBackgroundDisabled:c[94],colorNeutralStrokeAccessible:c[38],colorNeutralStrokeAccessibleHover:c[34],colorNeutralStrokeAccessiblePressed:c[30],colorNeutralStrokeAccessibleSelected:o[80],colorNeutralStroke1:c[82],colorNeutralStroke1Hover:c[78],colorNeutralStroke1Pressed:c[70],colorNeutralStroke1Selected:c[74],colorNeutralStroke2:c[88],colorNeutralStroke3:c[94],colorNeutralStroke4:c[92],colorNeutralStroke4Hover:c[88],colorNeutralStroke4Pressed:c[84],colorNeutralStroke4Selected:c[92],colorNeutralStrokeSubtle:c[88],colorNeutralStrokeOnBrand:B,colorNeutralStrokeOnBrand2:B,colorNeutralStrokeOnBrand2Hover:B,colorNeutralStrokeOnBrand2Pressed:B,colorNeutralStrokeOnBrand2Selected:B,colorBrandStroke1:o[80],colorBrandStroke2:o[140],colorBrandStroke2Hover:o[120],colorBrandStroke2Pressed:o[80],colorBrandStroke2Contrast:o[140],colorCompoundBrandStroke:o[80],colorCompoundBrandStrokeHover:o[70],colorCompoundBrandStrokePressed:o[60],colorNeutralStrokeDisabled:c[88],colorNeutralStrokeDisabled2:c[92],colorNeutralStrokeInvertedDisabled:$e[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:Je[5],colorNeutralStrokeAlpha2:$e[20],colorStrokeFocus1:B,colorStrokeFocus2:Go,colorNeutralShadowAmbient:"rgba(0,0,0,0.12)",colorNeutralShadowKey:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.06)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.07)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.20)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.24)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var Ir={borderRadiusNone:"0",borderRadiusSmall:"2px",borderRadiusMedium:"4px",borderRadiusLarge:"6px",borderRadiusXLarge:"8px",borderRadius2XLarge:"12px",borderRadius3XLarge:"16px",borderRadius4XLarge:"24px",borderRadius5XLarge:"32px",borderRadius6XLarge:"40px",borderRadiusCircular:"10000px"};var Gn={curveAccelerateMax:"cubic-bezier(0.9,0.1,1,0.2)",curveAccelerateMid:"cubic-bezier(1,0,1,1)",curveAccelerateMin:"cubic-bezier(0.8,0,0.78,1)",curveDecelerateMax:"cubic-bezier(0.1,0.9,0.2,1)",curveDecelerateMid:"cubic-bezier(0,0,0,1)",curveDecelerateMin:"cubic-bezier(0.33,0,0.1,1)",curveEasyEaseMax:"cubic-bezier(0.8,0,0.2,1)",curveEasyEase:"cubic-bezier(0.33,0,0.67,1)",curveLinear:"cubic-bezier(0,0,1,1)"};var Un={durationUltraFast:"50ms",durationFaster:"100ms",durationFast:"150ms",durationNormal:"200ms",durationGentle:"250ms",durationSlow:"300ms",durationSlower:"400ms",durationUltraSlow:"500ms"};var Hr={fontSizeBase100:"10px",fontSizeBase200:"12px",fontSizeBase300:"14px",fontSizeBase400:"16px",fontSizeBase500:"20px",fontSizeBase600:"24px",fontSizeHero700:"28px",fontSizeHero800:"32px",fontSizeHero900:"40px",fontSizeHero1000:"68px"},Er={lineHeightBase100:"14px",lineHeightBase200:"16px",lineHeightBase300:"20px",lineHeightBase400:"22px",lineHeightBase500:"28px",lineHeightBase600:"32px",lineHeightHero700:"36px",lineHeightHero800:"40px",lineHeightHero900:"52px",lineHeightHero1000:"92px"},Or={fontWeightRegular:400,fontWeightMedium:500,fontWeightSemibold:600,fontWeightBold:700},zr={fontFamilyBase:"'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif",fontFamilyMonospace:"Consolas, 'Courier New', Courier, monospace",fontFamilyNumeric:"Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"};var ee={none:"0",xxs:"2px",xs:"4px",sNudge:"6px",s:"8px",mNudge:"10px",m:"12px",l:"16px",xl:"20px",xxl:"24px",xxxl:"32px"},qn={spacingHorizontalNone:ee.none,spacingHorizontalXXS:ee.xxs,spacingHorizontalXS:ee.xs,spacingHorizontalSNudge:ee.sNudge,spacingHorizontalS:ee.s,spacingHorizontalMNudge:ee.mNudge,spacingHorizontalM:ee.m,spacingHorizontalL:ee.l,spacingHorizontalXL:ee.xl,spacingHorizontalXXL:ee.xxl,spacingHorizontalXXXL:ee.xxxl},Kn={spacingVerticalNone:ee.none,spacingVerticalXXS:ee.xxs,spacingVerticalXS:ee.xs,spacingVerticalSNudge:ee.sNudge,spacingVerticalS:ee.s,spacingVerticalMNudge:ee.mNudge,spacingVerticalM:ee.m,spacingVerticalL:ee.l,spacingVerticalXL:ee.xl,spacingVerticalXXL:ee.xxl,spacingVerticalXXXL:ee.xxxl};var Dr={strokeWidthThin:"1px",strokeWidthThick:"2px",strokeWidthThicker:"3px",strokeWidthThickest:"4px"};function Uo(o,e,t=""){return{[`shadow2${t}`]:`0 0 2px ${o}, 0 1px 2px ${e}`,[`shadow4${t}`]:`0 0 2px ${o}, 0 2px 4px ${e}`,[`shadow8${t}`]:`0 0 2px ${o}, 0 4px 8px ${e}`,[`shadow16${t}`]:`0 0 2px ${o}, 0 8px 16px ${e}`,[`shadow28${t}`]:`0 0 8px ${o}, 0 14px 28px ${e}`,[`shadow64${t}`]:`0 0 8px ${o}, 0 32px 64px ${e}`}}var Eu=o=>{let e=Hu(o);return{...Ir,...Hr,...Er,...zr,...Or,...Dr,...qn,...Kn,...Un,...Gn,...e,...Iu,...uo,...Uo(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...Uo(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var Yn={10:"#061724",20:"#082338",30:"#0a2e4a",40:"#0c3b5e",50:"#0e4775",60:"#0f548c",70:"#115ea3",80:"#0f6cbd",90:"#2886de",100:"#479ef5",110:"#62abf5",120:"#77b7f7",130:"#96c6fa",140:"#b4d6fa",150:"#cfe4fa",160:"#ebf3fc"};var wt=jn.reduce((o,e)=>{let t=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${t}Background1`]:H[e].shade40,[`colorPalette${t}Background2`]:H[e].shade30,[`colorPalette${t}Background3`]:H[e].primary,[`colorPalette${t}Foreground1`]:H[e].tint30,[`colorPalette${t}Foreground2`]:H[e].tint40,[`colorPalette${t}Foreground3`]:H[e].tint20,[`colorPalette${t}BorderActive`]:H[e].tint30,[`colorPalette${t}Border1`]:H[e].primary,[`colorPalette${t}Border2`]:H[e].tint20};return Object.assign(o,r)},{});wt.colorPaletteRedForeground3=H.red.tint30;wt.colorPaletteRedBorder2=H.red.tint30;wt.colorPaletteGreenForeground3=H.green.tint40;wt.colorPaletteGreenBorder2=H.green.tint40;wt.colorPaletteDarkOrangeForeground3=H.darkOrange.tint30;wt.colorPaletteDarkOrangeBorder2=H.darkOrange.tint30;wt.colorPaletteRedForegroundInverted=H.red.primary;wt.colorPaletteGreenForegroundInverted=H.green.primary;wt.colorPaletteYellowForegroundInverted=H.yellow.shade30;var oa=Xn.reduce((o,e)=>{let t=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${t}Background2`]:$t[e].shade30,[`colorPalette${t}Foreground2`]:$t[e].tint40,[`colorPalette${t}BorderActive`]:$t[e].tint30};return Object.assign(o,r)},{});oa.colorPaletteDarkRedBackground2=$t.darkRed.shade20;oa.colorPalettePlumBackground2=$t.plum.shade20;var Ou={...wt,...oa},Vt=Object.entries(He).reduce((o,[e,t])=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${r}Background1`]:I[t].shade40,[`colorStatus${r}Background2`]:I[t].shade30,[`colorStatus${r}Background3`]:I[t].primary,[`colorStatus${r}Foreground1`]:I[t].tint30,[`colorStatus${r}Foreground2`]:I[t].tint40,[`colorStatus${r}Foreground3`]:I[t].tint20,[`colorStatus${r}BorderActive`]:I[t].tint30,[`colorStatus${r}ForegroundInverted`]:I[t].shade10,[`colorStatus${r}Border1`]:I[t].primary,[`colorStatus${r}Border2`]:I[t].tint20};return Object.assign(o,n)},{});Vt.colorStatusDangerBackground3Hover=I[He.danger].shade10;Vt.colorStatusDangerBackground3Pressed=I[He.danger].shade20;Vt.colorStatusDangerForeground3=I[He.danger].tint40;Vt.colorStatusDangerBorder2=I[He.danger].tint30;Vt.colorStatusSuccessForeground3=I[He.success].tint40;Vt.colorStatusSuccessBorder2=I[He.success].tint40;Vt.colorStatusWarningForegroundInverted=I[He.warning].shade20;var Lr=Eu(Yn);var zu=o=>({colorNeutralForeground1:B,colorNeutralForeground1Hover:B,colorNeutralForeground1Pressed:B,colorNeutralForeground1Selected:B,colorNeutralForeground2:c[84],colorNeutralForeground2Hover:B,colorNeutralForeground2Pressed:B,colorNeutralForeground2Selected:B,colorNeutralForeground2BrandHover:o[100],colorNeutralForeground2BrandPressed:o[90],colorNeutralForeground2BrandSelected:o[100],colorNeutralForeground3:c[68],colorNeutralForeground3Hover:c[84],colorNeutralForeground3Pressed:c[84],colorNeutralForeground3Selected:c[84],colorNeutralForeground3BrandHover:o[100],colorNeutralForeground3BrandPressed:o[90],colorNeutralForeground3BrandSelected:o[100],colorNeutralForeground4:c[60],colorNeutralForeground5:c[68],colorNeutralForeground5Hover:B,colorNeutralForeground5Pressed:B,colorNeutralForeground5Selected:B,colorNeutralForegroundDisabled:c[36],colorNeutralForegroundInvertedDisabled:$e[40],colorBrandForegroundLink:o[100],colorBrandForegroundLinkHover:o[110],colorBrandForegroundLinkPressed:o[90],colorBrandForegroundLinkSelected:o[100],colorNeutralForeground2Link:c[84],colorNeutralForeground2LinkHover:B,colorNeutralForeground2LinkPressed:B,colorNeutralForeground2LinkSelected:B,colorCompoundBrandForeground1:o[100],colorCompoundBrandForeground1Hover:o[110],colorCompoundBrandForeground1Pressed:o[90],colorBrandForeground1:o[100],colorBrandForeground2:o[110],colorBrandForeground2Hover:o[130],colorBrandForeground2Pressed:o[160],colorNeutralForeground1Static:c[14],colorNeutralForegroundStaticInverted:B,colorNeutralForegroundInverted:c[14],colorNeutralForegroundInvertedHover:c[14],colorNeutralForegroundInvertedPressed:c[14],colorNeutralForegroundInvertedSelected:c[14],colorNeutralForegroundInverted2:c[14],colorNeutralForegroundOnBrand:B,colorNeutralForegroundInvertedLink:B,colorNeutralForegroundInvertedLinkHover:B,colorNeutralForegroundInvertedLinkPressed:B,colorNeutralForegroundInvertedLinkSelected:B,colorBrandForegroundInverted:o[80],colorBrandForegroundInvertedHover:o[70],colorBrandForegroundInvertedPressed:o[60],colorBrandForegroundOnLight:o[80],colorBrandForegroundOnLightHover:o[70],colorBrandForegroundOnLightPressed:o[50],colorBrandForegroundOnLightSelected:o[60],colorNeutralBackground1:c[16],colorNeutralBackground1Hover:c[24],colorNeutralBackground1Pressed:c[12],colorNeutralBackground1Selected:c[22],colorNeutralBackground2:c[12],colorNeutralBackground2Hover:c[20],colorNeutralBackground2Pressed:c[8],colorNeutralBackground2Selected:c[18],colorNeutralBackground3:c[8],colorNeutralBackground3Hover:c[16],colorNeutralBackground3Pressed:c[4],colorNeutralBackground3Selected:c[14],colorNeutralBackground4:c[4],colorNeutralBackground4Hover:c[12],colorNeutralBackground4Pressed:Go,colorNeutralBackground4Selected:c[10],colorNeutralBackground5:Go,colorNeutralBackground5Hover:c[8],colorNeutralBackground5Pressed:c[2],colorNeutralBackground5Selected:c[6],colorNeutralBackground6:c[20],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:c[10],colorNeutralBackground7Pressed:c[4],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:c[16],colorNeutralBackgroundInverted:B,colorNeutralBackgroundInvertedHover:c[96],colorNeutralBackgroundInvertedPressed:c[88],colorNeutralBackgroundInvertedSelected:c[92],colorNeutralBackgroundStatic:c[24],colorNeutralBackgroundAlpha:Yd[50],colorNeutralBackgroundAlpha2:Qd[70],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:c[22],colorSubtleBackgroundPressed:c[18],colorSubtleBackgroundSelected:c[20],colorSubtleBackgroundLightAlphaHover:Zi[80],colorSubtleBackgroundLightAlphaPressed:Zi[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:Je[10],colorSubtleBackgroundInvertedPressed:Je[30],colorSubtleBackgroundInvertedSelected:Je[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:c[8],colorNeutralBackgroundDisabled2:c[16],colorNeutralBackgroundInvertedDisabled:$e[10],colorNeutralStencil1:c[34],colorNeutralStencil2:c[20],colorNeutralStencil1Alpha:$e[10],colorNeutralStencil2Alpha:$e[5],colorBackgroundOverlay:Je[50],colorScrollbarOverlay:$e[60],colorBrandBackground:o[70],colorBrandBackgroundHover:o[80],colorBrandBackgroundPressed:o[40],colorBrandBackgroundSelected:o[60],colorCompoundBrandBackground:o[100],colorCompoundBrandBackgroundHover:o[110],colorCompoundBrandBackgroundPressed:o[90],colorBrandBackgroundStatic:o[80],colorBrandBackground2:o[20],colorBrandBackground2Hover:o[40],colorBrandBackground2Pressed:o[10],colorBrandBackground3Static:o[60],colorBrandBackground4Static:o[40],colorBrandBackgroundInverted:B,colorBrandBackgroundInvertedHover:o[160],colorBrandBackgroundInvertedPressed:o[140],colorBrandBackgroundInvertedSelected:o[150],colorNeutralCardBackground:c[20],colorNeutralCardBackgroundHover:c[24],colorNeutralCardBackgroundPressed:c[18],colorNeutralCardBackgroundSelected:c[22],colorNeutralCardBackgroundDisabled:c[8],colorNeutralStrokeAccessible:c[68],colorNeutralStrokeAccessibleHover:c[74],colorNeutralStrokeAccessiblePressed:c[70],colorNeutralStrokeAccessibleSelected:o[100],colorNeutralStroke1:c[40],colorNeutralStroke1Hover:c[46],colorNeutralStroke1Pressed:c[42],colorNeutralStroke1Selected:c[44],colorNeutralStroke2:c[32],colorNeutralStroke3:c[24],colorNeutralStroke4:c[24],colorNeutralStroke4Hover:c[18],colorNeutralStroke4Pressed:c[14],colorNeutralStroke4Selected:c[24],colorNeutralStrokeSubtle:c[4],colorNeutralStrokeOnBrand:c[16],colorNeutralStrokeOnBrand2:B,colorNeutralStrokeOnBrand2Hover:B,colorNeutralStrokeOnBrand2Pressed:B,colorNeutralStrokeOnBrand2Selected:B,colorBrandStroke1:o[100],colorBrandStroke2:o[50],colorBrandStroke2Hover:o[50],colorBrandStroke2Pressed:o[30],colorBrandStroke2Contrast:o[50],colorCompoundBrandStroke:o[100],colorCompoundBrandStrokeHover:o[110],colorCompoundBrandStrokePressed:o[90],colorNeutralStrokeDisabled:c[26],colorNeutralStrokeDisabled2:c[24],colorNeutralStrokeInvertedDisabled:$e[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:$e[10],colorNeutralStrokeAlpha2:$e[20],colorStrokeFocus1:Go,colorStrokeFocus2:B,colorNeutralShadowAmbient:"rgba(0,0,0,0.24)",colorNeutralShadowKey:"rgba(0,0,0,0.28)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.12)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.40)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.48)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var Du=o=>{let e=zu(o);return{...Ir,...Hr,...Er,...zr,...Or,...Dr,...qn,...Kn,...Un,...Gn,...e,...Ou,...Vt,...Uo(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...Uo(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var Mr=Du(Yn);var Lu=matchMedia("(prefers-color-scheme: dark)");function ra(){let o=document.documentElement.dataset.theme,e=o==="dark"||o!=="light"&&Lu.matches;Kd(e?Mr:Lr)}ra();Lu.addEventListener("change",ra);new MutationObserver(ra).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});})();
