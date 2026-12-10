(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function zc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var aa={exports:{}},fo={},ua={exports:{}},R={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rr=Symbol.for("react.element"),Rc=Symbol.for("react.portal"),Mc=Symbol.for("react.fragment"),Fc=Symbol.for("react.strict_mode"),Hc=Symbol.for("react.profiler"),Ac=Symbol.for("react.provider"),Dc=Symbol.for("react.context"),bc=Symbol.for("react.forward_ref"),Yc=Symbol.for("react.suspense"),Gc=Symbol.for("react.memo"),Vc=Symbol.for("react.lazy"),Bi=Symbol.iterator;function Jc(e){return e===null||typeof e!="object"?null:(e=Bi&&e[Bi]||e["@@iterator"],typeof e=="function"?e:null)}var ca={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},da=Object.assign,fa={};function mn(e,t,n){this.props=e,this.context=t,this.refs=fa,this.updater=n||ca}mn.prototype.isReactComponent={};mn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ha(){}ha.prototype=mn.prototype;function $l(e,t,n){this.props=e,this.context=t,this.refs=fa,this.updater=n||ca}var Ql=$l.prototype=new ha;Ql.constructor=$l;da(Ql,mn.prototype);Ql.isPureReactComponent=!0;var Wi=Array.isArray,pa=Object.prototype.hasOwnProperty,Kl={current:null},ma={key:!0,ref:!0,__self:!0,__source:!0};function ya(e,t,n){var r,o={},l=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(l=""+t.key),t)pa.call(t,r)&&!ma.hasOwnProperty(r)&&(o[r]=t[r]);var s=arguments.length-2;if(s===1)o.children=n;else if(1<s){for(var a=Array(s),c=0;c<s;c++)a[c]=arguments[c+2];o.children=a}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)o[r]===void 0&&(o[r]=s[r]);return{$$typeof:rr,type:e,key:l,ref:i,props:o,_owner:Kl.current}}function Bc(e,t){return{$$typeof:rr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Xl(e){return typeof e=="object"&&e!==null&&e.$$typeof===rr}function Wc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ui=/\/+/g;function jo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Wc(""+e.key):t.toString(36)}function Tr(e,t,n,r,o){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(l){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case rr:case Rc:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+jo(i,0):r,Wi(o)?(n="",e!=null&&(n=e.replace(Ui,"$&/")+"/"),Tr(o,t,n,"",function(c){return c})):o!=null&&(Xl(o)&&(o=Bc(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(Ui,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",Wi(e))for(var s=0;s<e.length;s++){l=e[s];var a=r+jo(l,s);i+=Tr(l,t,n,a,o)}else if(a=Jc(e),typeof a=="function")for(e=a.call(e),s=0;!(l=e.next()).done;)l=l.value,a=r+jo(l,s++),i+=Tr(l,t,n,a,o);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function cr(e,t,n){if(e==null)return e;var r=[],o=0;return Tr(e,r,"","",function(l){return t.call(n,l,o++)}),r}function Uc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var he={current:null},Lr={transition:null},$c={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:Lr,ReactCurrentOwner:Kl};function ga(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:cr,forEach:function(e,t,n){cr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return cr(e,function(){t++}),t},toArray:function(e){return cr(e,function(t){return t})||[]},only:function(e){if(!Xl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=mn;R.Fragment=Mc;R.Profiler=Hc;R.PureComponent=$l;R.StrictMode=Fc;R.Suspense=Yc;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$c;R.act=ga;R.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=da({},e.props),o=e.key,l=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,i=Kl.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(a in t)pa.call(t,a)&&!ma.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&s!==void 0?s[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){s=Array(a);for(var c=0;c<a;c++)s[c]=arguments[c+2];r.children=s}return{$$typeof:rr,type:e.type,key:o,ref:l,props:r,_owner:i}};R.createContext=function(e){return e={$$typeof:Dc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ac,_context:e},e.Consumer=e};R.createElement=ya;R.createFactory=function(e){var t=ya.bind(null,e);return t.type=e,t};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:bc,render:e}};R.isValidElement=Xl;R.lazy=function(e){return{$$typeof:Vc,_payload:{_status:-1,_result:e},_init:Uc}};R.memo=function(e,t){return{$$typeof:Gc,type:e,compare:t===void 0?null:t}};R.startTransition=function(e){var t=Lr.transition;Lr.transition={};try{e()}finally{Lr.transition=t}};R.unstable_act=ga;R.useCallback=function(e,t){return he.current.useCallback(e,t)};R.useContext=function(e){return he.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return he.current.useDeferredValue(e)};R.useEffect=function(e,t){return he.current.useEffect(e,t)};R.useId=function(){return he.current.useId()};R.useImperativeHandle=function(e,t,n){return he.current.useImperativeHandle(e,t,n)};R.useInsertionEffect=function(e,t){return he.current.useInsertionEffect(e,t)};R.useLayoutEffect=function(e,t){return he.current.useLayoutEffect(e,t)};R.useMemo=function(e,t){return he.current.useMemo(e,t)};R.useReducer=function(e,t,n){return he.current.useReducer(e,t,n)};R.useRef=function(e){return he.current.useRef(e)};R.useState=function(e){return he.current.useState(e)};R.useSyncExternalStore=function(e,t,n){return he.current.useSyncExternalStore(e,t,n)};R.useTransition=function(){return he.current.useTransition()};R.version="18.3.1";ua.exports=R;var E=ua.exports;const Qc=zc(E);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kc=E,Xc=Symbol.for("react.element"),Zc=Symbol.for("react.fragment"),qc=Object.prototype.hasOwnProperty,ed=Kc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,td={key:!0,ref:!0,__self:!0,__source:!0};function va(e,t,n){var r,o={},l=null,i=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)qc.call(t,r)&&!td.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:Xc,type:e,key:l,ref:i,props:o,_owner:ed.current}}fo.Fragment=Zc;fo.jsx=va;fo.jsxs=va;aa.exports=fo;var d=aa.exports,tl={},wa={exports:{}},Ee={},ka={exports:{}},xa={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(v,T){var _=v.length;v.push(T);e:for(;0<_;){var z=_-1>>>1,F=v[z];if(0<o(F,T))v[z]=T,v[_]=F,_=z;else break e}}function n(v){return v.length===0?null:v[0]}function r(v){if(v.length===0)return null;var T=v[0],_=v.pop();if(_!==T){v[0]=_;e:for(var z=0,F=v.length,Ye=F>>>1;z<Ye;){var Ue=2*(z+1)-1,Lo=v[Ue],Et=Ue+1,ur=v[Et];if(0>o(Lo,_))Et<F&&0>o(ur,Lo)?(v[z]=ur,v[Et]=_,z=Et):(v[z]=Lo,v[Ue]=_,z=Ue);else if(Et<F&&0>o(ur,_))v[z]=ur,v[Et]=_,z=Et;else break e}}return T}function o(v,T){var _=v.sortIndex-T.sortIndex;return _!==0?_:v.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var i=Date,s=i.now();e.unstable_now=function(){return i.now()-s}}var a=[],c=[],y=1,m=null,p=3,k=!1,x=!1,I=!1,M=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(v){for(var T=n(c);T!==null;){if(T.callback===null)r(c);else if(T.startTime<=v)r(c),T.sortIndex=T.expirationTime,t(a,T);else break;T=n(c)}}function g(v){if(I=!1,h(v),!x)if(n(a)!==null)x=!0,b(S);else{var T=n(c);T!==null&&D(g,T.startTime-v)}}function S(v,T){x=!1,I&&(I=!1,f(j),j=-1),k=!0;var _=p;try{for(h(T),m=n(a);m!==null&&(!(m.expirationTime>T)||v&&!ie());){var z=m.callback;if(typeof z=="function"){m.callback=null,p=m.priorityLevel;var F=z(m.expirationTime<=T);T=e.unstable_now(),typeof F=="function"?m.callback=F:m===n(a)&&r(a),h(T)}else r(a);m=n(a)}if(m!==null)var Ye=!0;else{var Ue=n(c);Ue!==null&&D(g,Ue.startTime-T),Ye=!1}return Ye}finally{m=null,p=_,k=!1}}var N=!1,C=null,j=-1,A=5,P=-1;function ie(){return!(e.unstable_now()-P<A)}function ke(){if(C!==null){var v=e.unstable_now();P=v;var T=!0;try{T=C(!0,v)}finally{T?Te():(N=!1,C=null)}}else N=!1}var Te;if(typeof u=="function")Te=function(){u(ke)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,O=ot.port2;ot.port1.onmessage=ke,Te=function(){O.postMessage(null)}}else Te=function(){M(ke,0)};function b(v){C=v,N||(N=!0,Te())}function D(v,T){j=M(function(){v(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(v){v.callback=null},e.unstable_continueExecution=function(){x||k||(x=!0,b(S))},e.unstable_forceFrameRate=function(v){0>v||125<v?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<v?Math.floor(1e3/v):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return n(a)},e.unstable_next=function(v){switch(p){case 1:case 2:case 3:var T=3;break;default:T=p}var _=p;p=T;try{return v()}finally{p=_}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(v,T){switch(v){case 1:case 2:case 3:case 4:case 5:break;default:v=3}var _=p;p=v;try{return T()}finally{p=_}},e.unstable_scheduleCallback=function(v,T,_){var z=e.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?z+_:z):_=z,v){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=_+F,v={id:y++,callback:T,priorityLevel:v,startTime:_,expirationTime:F,sortIndex:-1},_>z?(v.sortIndex=_,t(c,v),n(a)===null&&v===n(c)&&(I?(f(j),j=-1):I=!0,D(g,_-z))):(v.sortIndex=F,t(a,v),x||k||(x=!0,b(S))),v},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(v){var T=p;return function(){var _=p;p=T;try{return v.apply(this,arguments)}finally{p=_}}}})(xa);ka.exports=xa;var nd=ka.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rd=E,Ce=nd;function w(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sa=new Set,bn={};function At(e,t){an(e,t),an(e+"Capture",t)}function an(e,t){for(bn[e]=t,e=0;e<t.length;e++)Sa.add(t[e])}var qe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nl=Object.prototype.hasOwnProperty,od=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$i={},Qi={};function ld(e){return nl.call(Qi,e)?!0:nl.call($i,e)?!1:od.test(e)?Qi[e]=!0:($i[e]=!0,!1)}function id(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function sd(e,t,n,r){if(t===null||typeof t>"u"||id(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function pe(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var le={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){le[e]=new pe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];le[t]=new pe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){le[e]=new pe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){le[e]=new pe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){le[e]=new pe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){le[e]=new pe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){le[e]=new pe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){le[e]=new pe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){le[e]=new pe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Zl=/[\-:]([a-z])/g;function ql(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Zl,ql);le[t]=new pe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Zl,ql);le[t]=new pe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Zl,ql);le[t]=new pe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){le[e]=new pe(e,1,!1,e.toLowerCase(),null,!1,!1)});le.xlinkHref=new pe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){le[e]=new pe(e,1,!1,e.toLowerCase(),null,!0,!0)});function ei(e,t,n,r){var o=le.hasOwnProperty(t)?le[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(sd(t,n,o,r)&&(n=null),r||o===null?ld(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var rt=rd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,dr=Symbol.for("react.element"),Yt=Symbol.for("react.portal"),Gt=Symbol.for("react.fragment"),ti=Symbol.for("react.strict_mode"),rl=Symbol.for("react.profiler"),Ia=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),ni=Symbol.for("react.forward_ref"),ol=Symbol.for("react.suspense"),ll=Symbol.for("react.suspense_list"),ri=Symbol.for("react.memo"),it=Symbol.for("react.lazy"),Ea=Symbol.for("react.offscreen"),Ki=Symbol.iterator;function vn(e){return e===null||typeof e!="object"?null:(e=Ki&&e[Ki]||e["@@iterator"],typeof e=="function"?e:null)}var $=Object.assign,Po;function Nn(e){if(Po===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Po=t&&t[1]||""}return`
`+Po+e}var _o=!1;function Oo(e,t){if(!e||_o)return"";_o=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var o=c.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,s=l.length-1;1<=i&&0<=s&&o[i]!==l[s];)s--;for(;1<=i&&0<=s;i--,s--)if(o[i]!==l[s]){if(i!==1||s!==1)do if(i--,s--,0>s||o[i]!==l[s]){var a=`
`+o[i].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=i&&0<=s);break}}}finally{_o=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Nn(e):""}function ad(e){switch(e.tag){case 5:return Nn(e.type);case 16:return Nn("Lazy");case 13:return Nn("Suspense");case 19:return Nn("SuspenseList");case 0:case 2:case 15:return e=Oo(e.type,!1),e;case 11:return e=Oo(e.type.render,!1),e;case 1:return e=Oo(e.type,!0),e;default:return""}}function il(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Gt:return"Fragment";case Yt:return"Portal";case rl:return"Profiler";case ti:return"StrictMode";case ol:return"Suspense";case ll:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ca:return(e.displayName||"Context")+".Consumer";case Ia:return(e._context.displayName||"Context")+".Provider";case ni:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ri:return t=e.displayName||null,t!==null?t:il(e.type)||"Memo";case it:t=e._payload,e=e._init;try{return il(e(t))}catch{}}return null}function ud(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return il(t);case 8:return t===ti?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function kt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Na(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function cd(e){var t=Na(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fr(e){e._valueTracker||(e._valueTracker=cd(e))}function Ta(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Na(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Dr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function sl(e,t){var n=t.checked;return $({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Xi(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=kt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function La(e,t){t=t.checked,t!=null&&ei(e,"checked",t,!1)}function al(e,t){La(e,t);var n=kt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ul(e,t.type,n):t.hasOwnProperty("defaultValue")&&ul(e,t.type,kt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Zi(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ul(e,t,n){(t!=="number"||Dr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Tn=Array.isArray;function en(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+kt(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function cl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(w(91));return $({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function qi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(w(92));if(Tn(n)){if(1<n.length)throw Error(w(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:kt(n)}}function ja(e,t){var n=kt(t.value),r=kt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function es(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Pa(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Pa(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var hr,_a=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(hr=hr||document.createElement("div"),hr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=hr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},dd=["Webkit","ms","Moz","O"];Object.keys(_n).forEach(function(e){dd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),_n[t]=_n[e]})});function Oa(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||_n.hasOwnProperty(e)&&_n[e]?(""+t).trim():t+"px"}function za(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Oa(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var fd=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fl(e,t){if(t){if(fd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(w(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(w(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(w(61))}if(t.style!=null&&typeof t.style!="object")throw Error(w(62))}}function hl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pl=null;function oi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ml=null,tn=null,nn=null;function ts(e){if(e=ir(e)){if(typeof ml!="function")throw Error(w(280));var t=e.stateNode;t&&(t=go(t),ml(e.stateNode,e.type,t))}}function Ra(e){tn?nn?nn.push(e):nn=[e]:tn=e}function Ma(){if(tn){var e=tn,t=nn;if(nn=tn=null,ts(e),t)for(e=0;e<t.length;e++)ts(t[e])}}function Fa(e,t){return e(t)}function Ha(){}var zo=!1;function Aa(e,t,n){if(zo)return e(t,n);zo=!0;try{return Fa(e,t,n)}finally{zo=!1,(tn!==null||nn!==null)&&(Ha(),Ma())}}function Gn(e,t){var n=e.stateNode;if(n===null)return null;var r=go(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(w(231,t,typeof n));return n}var yl=!1;if(qe)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){yl=!0}}),window.addEventListener("test",wn,wn),window.removeEventListener("test",wn,wn)}catch{yl=!1}function hd(e,t,n,r,o,l,i,s,a){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(y){this.onError(y)}}var On=!1,br=null,Yr=!1,gl=null,pd={onError:function(e){On=!0,br=e}};function md(e,t,n,r,o,l,i,s,a){On=!1,br=null,hd.apply(pd,arguments)}function yd(e,t,n,r,o,l,i,s,a){if(md.apply(this,arguments),On){if(On){var c=br;On=!1,br=null}else throw Error(w(198));Yr||(Yr=!0,gl=c)}}function Dt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Da(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ns(e){if(Dt(e)!==e)throw Error(w(188))}function gd(e){var t=e.alternate;if(!t){if(t=Dt(e),t===null)throw Error(w(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return ns(o),e;if(l===r)return ns(o),t;l=l.sibling}throw Error(w(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,s=o.child;s;){if(s===n){i=!0,n=o,r=l;break}if(s===r){i=!0,r=o,n=l;break}s=s.sibling}if(!i){for(s=l.child;s;){if(s===n){i=!0,n=l,r=o;break}if(s===r){i=!0,r=l,n=o;break}s=s.sibling}if(!i)throw Error(w(189))}}if(n.alternate!==r)throw Error(w(190))}if(n.tag!==3)throw Error(w(188));return n.stateNode.current===n?e:t}function ba(e){return e=gd(e),e!==null?Ya(e):null}function Ya(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ya(e);if(t!==null)return t;e=e.sibling}return null}var Ga=Ce.unstable_scheduleCallback,rs=Ce.unstable_cancelCallback,vd=Ce.unstable_shouldYield,wd=Ce.unstable_requestPaint,K=Ce.unstable_now,kd=Ce.unstable_getCurrentPriorityLevel,li=Ce.unstable_ImmediatePriority,Va=Ce.unstable_UserBlockingPriority,Gr=Ce.unstable_NormalPriority,xd=Ce.unstable_LowPriority,Ja=Ce.unstable_IdlePriority,ho=null,Be=null;function Sd(e){if(Be&&typeof Be.onCommitFiberRoot=="function")try{Be.onCommitFiberRoot(ho,e,void 0,(e.current.flags&128)===128)}catch{}}var Ae=Math.clz32?Math.clz32:Ed,Id=Math.log,Cd=Math.LN2;function Ed(e){return e>>>=0,e===0?32:31-(Id(e)/Cd|0)|0}var pr=64,mr=4194304;function Ln(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var s=i&~o;s!==0?r=Ln(s):(l&=i,l!==0&&(r=Ln(l)))}else i=n&~o,i!==0?r=Ln(i):l!==0&&(r=Ln(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ae(t),o=1<<n,r|=e[n],t&=~o;return r}function Nd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Td(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-Ae(l),s=1<<i,a=o[i];a===-1?(!(s&n)||s&r)&&(o[i]=Nd(s,t)):a<=t&&(e.expiredLanes|=s),l&=~s}}function vl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ba(){var e=pr;return pr<<=1,!(pr&4194240)&&(pr=64),e}function Ro(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function or(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ae(t),e[t]=n}function Ld(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ae(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function ii(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ae(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var Y=0;function Wa(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ua,si,$a,Qa,Ka,wl=!1,yr=[],ft=null,ht=null,pt=null,Vn=new Map,Jn=new Map,at=[],jd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function os(e,t){switch(e){case"focusin":case"focusout":ft=null;break;case"dragenter":case"dragleave":ht=null;break;case"mouseover":case"mouseout":pt=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jn.delete(t.pointerId)}}function kn(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=ir(t),t!==null&&si(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Pd(e,t,n,r,o){switch(t){case"focusin":return ft=kn(ft,e,t,n,r,o),!0;case"dragenter":return ht=kn(ht,e,t,n,r,o),!0;case"mouseover":return pt=kn(pt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return Vn.set(l,kn(Vn.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,Jn.set(l,kn(Jn.get(l)||null,e,t,n,r,o)),!0}return!1}function Xa(e){var t=Lt(e.target);if(t!==null){var n=Dt(t);if(n!==null){if(t=n.tag,t===13){if(t=Da(n),t!==null){e.blockedOn=t,Ka(e.priority,function(){$a(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=kl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);pl=r,n.target.dispatchEvent(r),pl=null}else return t=ir(n),t!==null&&si(t),e.blockedOn=n,!1;t.shift()}return!0}function ls(e,t,n){jr(e)&&n.delete(t)}function _d(){wl=!1,ft!==null&&jr(ft)&&(ft=null),ht!==null&&jr(ht)&&(ht=null),pt!==null&&jr(pt)&&(pt=null),Vn.forEach(ls),Jn.forEach(ls)}function xn(e,t){e.blockedOn===t&&(e.blockedOn=null,wl||(wl=!0,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,_d)))}function Bn(e){function t(o){return xn(o,e)}if(0<yr.length){xn(yr[0],e);for(var n=1;n<yr.length;n++){var r=yr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ft!==null&&xn(ft,e),ht!==null&&xn(ht,e),pt!==null&&xn(pt,e),Vn.forEach(t),Jn.forEach(t),n=0;n<at.length;n++)r=at[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<at.length&&(n=at[0],n.blockedOn===null);)Xa(n),n.blockedOn===null&&at.shift()}var rn=rt.ReactCurrentBatchConfig,Jr=!0;function Od(e,t,n,r){var o=Y,l=rn.transition;rn.transition=null;try{Y=1,ai(e,t,n,r)}finally{Y=o,rn.transition=l}}function zd(e,t,n,r){var o=Y,l=rn.transition;rn.transition=null;try{Y=4,ai(e,t,n,r)}finally{Y=o,rn.transition=l}}function ai(e,t,n,r){if(Jr){var o=kl(e,t,n,r);if(o===null)Jo(e,t,r,Br,n),os(e,r);else if(Pd(o,e,t,n,r))r.stopPropagation();else if(os(e,r),t&4&&-1<jd.indexOf(e)){for(;o!==null;){var l=ir(o);if(l!==null&&Ua(l),l=kl(e,t,n,r),l===null&&Jo(e,t,r,Br,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else Jo(e,t,r,null,n)}}var Br=null;function kl(e,t,n,r){if(Br=null,e=oi(r),e=Lt(e),e!==null)if(t=Dt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Da(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Br=e,null}function Za(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kd()){case li:return 1;case Va:return 4;case Gr:case xd:return 16;case Ja:return 536870912;default:return 16}default:return 16}}var ct=null,ui=null,Pr=null;function qa(){if(Pr)return Pr;var e,t=ui,n=t.length,r,o="value"in ct?ct.value:ct.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return Pr=o.slice(e,1<r?1-r:void 0)}function _r(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gr(){return!0}function is(){return!1}function Ne(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?gr:is,this.isPropagationStopped=is,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gr)},persist:function(){},isPersistent:gr}),t}var yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ci=Ne(yn),lr=$({},yn,{view:0,detail:0}),Rd=Ne(lr),Mo,Fo,Sn,po=$({},lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:di,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sn&&(Sn&&e.type==="mousemove"?(Mo=e.screenX-Sn.screenX,Fo=e.screenY-Sn.screenY):Fo=Mo=0,Sn=e),Mo)},movementY:function(e){return"movementY"in e?e.movementY:Fo}}),ss=Ne(po),Md=$({},po,{dataTransfer:0}),Fd=Ne(Md),Hd=$({},lr,{relatedTarget:0}),Ho=Ne(Hd),Ad=$({},yn,{animationName:0,elapsedTime:0,pseudoElement:0}),Dd=Ne(Ad),bd=$({},yn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yd=Ne(bd),Gd=$({},yn,{data:0}),as=Ne(Gd),Vd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Bd[e])?!!t[e]:!1}function di(){return Wd}var Ud=$({},lr,{key:function(e){if(e.key){var t=Vd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_r(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Jd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:di,charCode:function(e){return e.type==="keypress"?_r(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_r(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$d=Ne(Ud),Qd=$({},po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),us=Ne(Qd),Kd=$({},lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:di}),Xd=Ne(Kd),Zd=$({},yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),qd=Ne(Zd),ef=$({},po,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),tf=Ne(ef),nf=[9,13,27,32],fi=qe&&"CompositionEvent"in window,zn=null;qe&&"documentMode"in document&&(zn=document.documentMode);var rf=qe&&"TextEvent"in window&&!zn,eu=qe&&(!fi||zn&&8<zn&&11>=zn),cs=" ",ds=!1;function tu(e,t){switch(e){case"keyup":return nf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vt=!1;function of(e,t){switch(e){case"compositionend":return nu(t);case"keypress":return t.which!==32?null:(ds=!0,cs);case"textInput":return e=t.data,e===cs&&ds?null:e;default:return null}}function lf(e,t){if(Vt)return e==="compositionend"||!fi&&tu(e,t)?(e=qa(),Pr=ui=ct=null,Vt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return eu&&t.locale!=="ko"?null:t.data;default:return null}}var sf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!sf[e.type]:t==="textarea"}function ru(e,t,n,r){Ra(r),t=Wr(t,"onChange"),0<t.length&&(n=new ci("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Rn=null,Wn=null;function af(e){pu(e,0)}function mo(e){var t=Wt(e);if(Ta(t))return e}function uf(e,t){if(e==="change")return t}var ou=!1;if(qe){var Ao;if(qe){var Do="oninput"in document;if(!Do){var hs=document.createElement("div");hs.setAttribute("oninput","return;"),Do=typeof hs.oninput=="function"}Ao=Do}else Ao=!1;ou=Ao&&(!document.documentMode||9<document.documentMode)}function ps(){Rn&&(Rn.detachEvent("onpropertychange",lu),Wn=Rn=null)}function lu(e){if(e.propertyName==="value"&&mo(Wn)){var t=[];ru(t,Wn,e,oi(e)),Aa(af,t)}}function cf(e,t,n){e==="focusin"?(ps(),Rn=t,Wn=n,Rn.attachEvent("onpropertychange",lu)):e==="focusout"&&ps()}function df(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return mo(Wn)}function ff(e,t){if(e==="click")return mo(t)}function hf(e,t){if(e==="input"||e==="change")return mo(t)}function pf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var be=typeof Object.is=="function"?Object.is:pf;function Un(e,t){if(be(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!nl.call(t,o)||!be(e[o],t[o]))return!1}return!0}function ms(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ys(e,t){var n=ms(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ms(n)}}function iu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?iu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function su(){for(var e=window,t=Dr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Dr(e.document)}return t}function hi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function mf(e){var t=su(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&iu(n.ownerDocument.documentElement,n)){if(r!==null&&hi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=ys(n,l);var i=ys(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var yf=qe&&"documentMode"in document&&11>=document.documentMode,Jt=null,xl=null,Mn=null,Sl=!1;function gs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Sl||Jt==null||Jt!==Dr(r)||(r=Jt,"selectionStart"in r&&hi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mn&&Un(Mn,r)||(Mn=r,r=Wr(xl,"onSelect"),0<r.length&&(t=new ci("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Jt)))}function vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Bt={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionend:vr("Transition","TransitionEnd")},bo={},au={};qe&&(au=document.createElement("div").style,"AnimationEvent"in window||(delete Bt.animationend.animation,delete Bt.animationiteration.animation,delete Bt.animationstart.animation),"TransitionEvent"in window||delete Bt.transitionend.transition);function yo(e){if(bo[e])return bo[e];if(!Bt[e])return e;var t=Bt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in au)return bo[e]=t[n];return e}var uu=yo("animationend"),cu=yo("animationiteration"),du=yo("animationstart"),fu=yo("transitionend"),hu=new Map,vs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function St(e,t){hu.set(e,t),At(t,[e])}for(var Yo=0;Yo<vs.length;Yo++){var Go=vs[Yo],gf=Go.toLowerCase(),vf=Go[0].toUpperCase()+Go.slice(1);St(gf,"on"+vf)}St(uu,"onAnimationEnd");St(cu,"onAnimationIteration");St(du,"onAnimationStart");St("dblclick","onDoubleClick");St("focusin","onFocus");St("focusout","onBlur");St(fu,"onTransitionEnd");an("onMouseEnter",["mouseout","mouseover"]);an("onMouseLeave",["mouseout","mouseover"]);an("onPointerEnter",["pointerout","pointerover"]);an("onPointerLeave",["pointerout","pointerover"]);At("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));At("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));At("onBeforeInput",["compositionend","keypress","textInput","paste"]);At("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));At("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));At("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wf=new Set("cancel close invalid load scroll toggle".split(" ").concat(jn));function ws(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,yd(r,t,void 0,e),e.currentTarget=null}function pu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var s=r[i],a=s.instance,c=s.currentTarget;if(s=s.listener,a!==l&&o.isPropagationStopped())break e;ws(o,s,c),l=a}else for(i=0;i<r.length;i++){if(s=r[i],a=s.instance,c=s.currentTarget,s=s.listener,a!==l&&o.isPropagationStopped())break e;ws(o,s,c),l=a}}}if(Yr)throw e=gl,Yr=!1,gl=null,e}function V(e,t){var n=t[Tl];n===void 0&&(n=t[Tl]=new Set);var r=e+"__bubble";n.has(r)||(mu(t,e,2,!1),n.add(r))}function Vo(e,t,n){var r=0;t&&(r|=4),mu(n,e,r,t)}var wr="_reactListening"+Math.random().toString(36).slice(2);function $n(e){if(!e[wr]){e[wr]=!0,Sa.forEach(function(n){n!=="selectionchange"&&(wf.has(n)||Vo(n,!1,e),Vo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[wr]||(t[wr]=!0,Vo("selectionchange",!1,t))}}function mu(e,t,n,r){switch(Za(t)){case 1:var o=Od;break;case 4:o=zd;break;default:o=ai}n=o.bind(null,t,n,e),o=void 0,!yl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Jo(e,t,n,r,o){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var a=i.tag;if((a===3||a===4)&&(a=i.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;i=i.return}for(;s!==null;){if(i=Lt(s),i===null)return;if(a=i.tag,a===5||a===6){r=l=i;continue e}s=s.parentNode}}r=r.return}Aa(function(){var c=l,y=oi(n),m=[];e:{var p=hu.get(e);if(p!==void 0){var k=ci,x=e;switch(e){case"keypress":if(_r(n)===0)break e;case"keydown":case"keyup":k=$d;break;case"focusin":x="focus",k=Ho;break;case"focusout":x="blur",k=Ho;break;case"beforeblur":case"afterblur":k=Ho;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=ss;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=Fd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Xd;break;case uu:case cu:case du:k=Dd;break;case fu:k=qd;break;case"scroll":k=Rd;break;case"wheel":k=tf;break;case"copy":case"cut":case"paste":k=Yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=us}var I=(t&4)!==0,M=!I&&e==="scroll",f=I?p!==null?p+"Capture":null:p;I=[];for(var u=c,h;u!==null;){h=u;var g=h.stateNode;if(h.tag===5&&g!==null&&(h=g,f!==null&&(g=Gn(u,f),g!=null&&I.push(Qn(u,g,h)))),M)break;u=u.return}0<I.length&&(p=new k(p,x,null,n,y),m.push({event:p,listeners:I}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",p&&n!==pl&&(x=n.relatedTarget||n.fromElement)&&(Lt(x)||x[et]))break e;if((k||p)&&(p=y.window===y?y:(p=y.ownerDocument)?p.defaultView||p.parentWindow:window,k?(x=n.relatedTarget||n.toElement,k=c,x=x?Lt(x):null,x!==null&&(M=Dt(x),x!==M||x.tag!==5&&x.tag!==6)&&(x=null)):(k=null,x=c),k!==x)){if(I=ss,g="onMouseLeave",f="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(I=us,g="onPointerLeave",f="onPointerEnter",u="pointer"),M=k==null?p:Wt(k),h=x==null?p:Wt(x),p=new I(g,u+"leave",k,n,y),p.target=M,p.relatedTarget=h,g=null,Lt(y)===c&&(I=new I(f,u+"enter",x,n,y),I.target=h,I.relatedTarget=M,g=I),M=g,k&&x)t:{for(I=k,f=x,u=0,h=I;h;h=bt(h))u++;for(h=0,g=f;g;g=bt(g))h++;for(;0<u-h;)I=bt(I),u--;for(;0<h-u;)f=bt(f),h--;for(;u--;){if(I===f||f!==null&&I===f.alternate)break t;I=bt(I),f=bt(f)}I=null}else I=null;k!==null&&ks(m,p,k,I,!1),x!==null&&M!==null&&ks(m,M,x,I,!0)}}e:{if(p=c?Wt(c):window,k=p.nodeName&&p.nodeName.toLowerCase(),k==="select"||k==="input"&&p.type==="file")var S=uf;else if(fs(p))if(ou)S=hf;else{S=df;var N=cf}else(k=p.nodeName)&&k.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(S=ff);if(S&&(S=S(e,c))){ru(m,S,n,y);break e}N&&N(e,p,c),e==="focusout"&&(N=p._wrapperState)&&N.controlled&&p.type==="number"&&ul(p,"number",p.value)}switch(N=c?Wt(c):window,e){case"focusin":(fs(N)||N.contentEditable==="true")&&(Jt=N,xl=c,Mn=null);break;case"focusout":Mn=xl=Jt=null;break;case"mousedown":Sl=!0;break;case"contextmenu":case"mouseup":case"dragend":Sl=!1,gs(m,n,y);break;case"selectionchange":if(yf)break;case"keydown":case"keyup":gs(m,n,y)}var C;if(fi)e:{switch(e){case"compositionstart":var j="onCompositionStart";break e;case"compositionend":j="onCompositionEnd";break e;case"compositionupdate":j="onCompositionUpdate";break e}j=void 0}else Vt?tu(e,n)&&(j="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(j="onCompositionStart");j&&(eu&&n.locale!=="ko"&&(Vt||j!=="onCompositionStart"?j==="onCompositionEnd"&&Vt&&(C=qa()):(ct=y,ui="value"in ct?ct.value:ct.textContent,Vt=!0)),N=Wr(c,j),0<N.length&&(j=new as(j,e,null,n,y),m.push({event:j,listeners:N}),C?j.data=C:(C=nu(n),C!==null&&(j.data=C)))),(C=rf?of(e,n):lf(e,n))&&(c=Wr(c,"onBeforeInput"),0<c.length&&(y=new as("onBeforeInput","beforeinput",null,n,y),m.push({event:y,listeners:c}),y.data=C))}pu(m,t)})}function Qn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wr(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=Gn(e,n),l!=null&&r.unshift(Qn(e,l,o)),l=Gn(e,t),l!=null&&r.push(Qn(e,l,o))),e=e.return}return r}function bt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ks(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var s=n,a=s.alternate,c=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&c!==null&&(s=c,o?(a=Gn(n,l),a!=null&&i.unshift(Qn(n,a,s))):o||(a=Gn(n,l),a!=null&&i.push(Qn(n,a,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var kf=/\r\n?/g,xf=/\u0000|\uFFFD/g;function xs(e){return(typeof e=="string"?e:""+e).replace(kf,`
`).replace(xf,"")}function kr(e,t,n){if(t=xs(t),xs(e)!==t&&n)throw Error(w(425))}function Ur(){}var Il=null,Cl=null;function El(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Nl=typeof setTimeout=="function"?setTimeout:void 0,Sf=typeof clearTimeout=="function"?clearTimeout:void 0,Ss=typeof Promise=="function"?Promise:void 0,If=typeof queueMicrotask=="function"?queueMicrotask:typeof Ss<"u"?function(e){return Ss.resolve(null).then(e).catch(Cf)}:Nl;function Cf(e){setTimeout(function(){throw e})}function Bo(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Bn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Bn(t)}function mt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Is(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var gn=Math.random().toString(36).slice(2),Je="__reactFiber$"+gn,Kn="__reactProps$"+gn,et="__reactContainer$"+gn,Tl="__reactEvents$"+gn,Ef="__reactListeners$"+gn,Nf="__reactHandles$"+gn;function Lt(e){var t=e[Je];if(t)return t;for(var n=e.parentNode;n;){if(t=n[et]||n[Je]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Is(e);e!==null;){if(n=e[Je])return n;e=Is(e)}return t}e=n,n=e.parentNode}return null}function ir(e){return e=e[Je]||e[et],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Wt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(w(33))}function go(e){return e[Kn]||null}var Ll=[],Ut=-1;function It(e){return{current:e}}function J(e){0>Ut||(e.current=Ll[Ut],Ll[Ut]=null,Ut--)}function G(e,t){Ut++,Ll[Ut]=e.current,e.current=t}var xt={},ce=It(xt),ge=It(!1),zt=xt;function un(e,t){var n=e.type.contextTypes;if(!n)return xt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function ve(e){return e=e.childContextTypes,e!=null}function $r(){J(ge),J(ce)}function Cs(e,t,n){if(ce.current!==xt)throw Error(w(168));G(ce,t),G(ge,n)}function yu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(w(108,ud(e)||"Unknown",o));return $({},n,r)}function Qr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xt,zt=ce.current,G(ce,e),G(ge,ge.current),!0}function Es(e,t,n){var r=e.stateNode;if(!r)throw Error(w(169));n?(e=yu(e,t,zt),r.__reactInternalMemoizedMergedChildContext=e,J(ge),J(ce),G(ce,e)):J(ge),G(ge,n)}var Qe=null,vo=!1,Wo=!1;function gu(e){Qe===null?Qe=[e]:Qe.push(e)}function Tf(e){vo=!0,gu(e)}function Ct(){if(!Wo&&Qe!==null){Wo=!0;var e=0,t=Y;try{var n=Qe;for(Y=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Qe=null,vo=!1}catch(o){throw Qe!==null&&(Qe=Qe.slice(e+1)),Ga(li,Ct),o}finally{Y=t,Wo=!1}}return null}var $t=[],Qt=0,Kr=null,Xr=0,Le=[],je=0,Rt=null,Ke=1,Xe="";function Nt(e,t){$t[Qt++]=Xr,$t[Qt++]=Kr,Kr=e,Xr=t}function vu(e,t,n){Le[je++]=Ke,Le[je++]=Xe,Le[je++]=Rt,Rt=e;var r=Ke;e=Xe;var o=32-Ae(r)-1;r&=~(1<<o),n+=1;var l=32-Ae(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Ke=1<<32-Ae(t)+o|n<<o|r,Xe=l+e}else Ke=1<<l|n<<o|r,Xe=e}function pi(e){e.return!==null&&(Nt(e,1),vu(e,1,0))}function mi(e){for(;e===Kr;)Kr=$t[--Qt],$t[Qt]=null,Xr=$t[--Qt],$t[Qt]=null;for(;e===Rt;)Rt=Le[--je],Le[je]=null,Xe=Le[--je],Le[je]=null,Ke=Le[--je],Le[je]=null}var Ie=null,Se=null,B=!1,He=null;function wu(e,t){var n=Pe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ns(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ie=e,Se=mt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ie=e,Se=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Rt!==null?{id:Ke,overflow:Xe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Pe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ie=e,Se=null,!0):!1;default:return!1}}function jl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Pl(e){if(B){var t=Se;if(t){var n=t;if(!Ns(e,t)){if(jl(e))throw Error(w(418));t=mt(n.nextSibling);var r=Ie;t&&Ns(e,t)?wu(r,n):(e.flags=e.flags&-4097|2,B=!1,Ie=e)}}else{if(jl(e))throw Error(w(418));e.flags=e.flags&-4097|2,B=!1,Ie=e}}}function Ts(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ie=e}function xr(e){if(e!==Ie)return!1;if(!B)return Ts(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!El(e.type,e.memoizedProps)),t&&(t=Se)){if(jl(e))throw ku(),Error(w(418));for(;t;)wu(e,t),t=mt(t.nextSibling)}if(Ts(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(w(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Se=mt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Se=null}}else Se=Ie?mt(e.stateNode.nextSibling):null;return!0}function ku(){for(var e=Se;e;)e=mt(e.nextSibling)}function cn(){Se=Ie=null,B=!1}function yi(e){He===null?He=[e]:He.push(e)}var Lf=rt.ReactCurrentBatchConfig;function In(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(w(309));var r=n.stateNode}if(!r)throw Error(w(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var s=o.refs;i===null?delete s[l]:s[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(w(284));if(!n._owner)throw Error(w(290,e))}return e}function Sr(e,t){throw e=Object.prototype.toString.call(t),Error(w(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ls(e){var t=e._init;return t(e._payload)}function xu(e){function t(f,u){if(e){var h=f.deletions;h===null?(f.deletions=[u],f.flags|=16):h.push(u)}}function n(f,u){if(!e)return null;for(;u!==null;)t(f,u),u=u.sibling;return null}function r(f,u){for(f=new Map;u!==null;)u.key!==null?f.set(u.key,u):f.set(u.index,u),u=u.sibling;return f}function o(f,u){return f=wt(f,u),f.index=0,f.sibling=null,f}function l(f,u,h){return f.index=h,e?(h=f.alternate,h!==null?(h=h.index,h<u?(f.flags|=2,u):h):(f.flags|=2,u)):(f.flags|=1048576,u)}function i(f){return e&&f.alternate===null&&(f.flags|=2),f}function s(f,u,h,g){return u===null||u.tag!==6?(u=qo(h,f.mode,g),u.return=f,u):(u=o(u,h),u.return=f,u)}function a(f,u,h,g){var S=h.type;return S===Gt?y(f,u,h.props.children,g,h.key):u!==null&&(u.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===it&&Ls(S)===u.type)?(g=o(u,h.props),g.ref=In(f,u,h),g.return=f,g):(g=Ar(h.type,h.key,h.props,null,f.mode,g),g.ref=In(f,u,h),g.return=f,g)}function c(f,u,h,g){return u===null||u.tag!==4||u.stateNode.containerInfo!==h.containerInfo||u.stateNode.implementation!==h.implementation?(u=el(h,f.mode,g),u.return=f,u):(u=o(u,h.children||[]),u.return=f,u)}function y(f,u,h,g,S){return u===null||u.tag!==7?(u=Ot(h,f.mode,g,S),u.return=f,u):(u=o(u,h),u.return=f,u)}function m(f,u,h){if(typeof u=="string"&&u!==""||typeof u=="number")return u=qo(""+u,f.mode,h),u.return=f,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case dr:return h=Ar(u.type,u.key,u.props,null,f.mode,h),h.ref=In(f,null,u),h.return=f,h;case Yt:return u=el(u,f.mode,h),u.return=f,u;case it:var g=u._init;return m(f,g(u._payload),h)}if(Tn(u)||vn(u))return u=Ot(u,f.mode,h,null),u.return=f,u;Sr(f,u)}return null}function p(f,u,h,g){var S=u!==null?u.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return S!==null?null:s(f,u,""+h,g);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case dr:return h.key===S?a(f,u,h,g):null;case Yt:return h.key===S?c(f,u,h,g):null;case it:return S=h._init,p(f,u,S(h._payload),g)}if(Tn(h)||vn(h))return S!==null?null:y(f,u,h,g,null);Sr(f,h)}return null}function k(f,u,h,g,S){if(typeof g=="string"&&g!==""||typeof g=="number")return f=f.get(h)||null,s(u,f,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case dr:return f=f.get(g.key===null?h:g.key)||null,a(u,f,g,S);case Yt:return f=f.get(g.key===null?h:g.key)||null,c(u,f,g,S);case it:var N=g._init;return k(f,u,h,N(g._payload),S)}if(Tn(g)||vn(g))return f=f.get(h)||null,y(u,f,g,S,null);Sr(u,g)}return null}function x(f,u,h,g){for(var S=null,N=null,C=u,j=u=0,A=null;C!==null&&j<h.length;j++){C.index>j?(A=C,C=null):A=C.sibling;var P=p(f,C,h[j],g);if(P===null){C===null&&(C=A);break}e&&C&&P.alternate===null&&t(f,C),u=l(P,u,j),N===null?S=P:N.sibling=P,N=P,C=A}if(j===h.length)return n(f,C),B&&Nt(f,j),S;if(C===null){for(;j<h.length;j++)C=m(f,h[j],g),C!==null&&(u=l(C,u,j),N===null?S=C:N.sibling=C,N=C);return B&&Nt(f,j),S}for(C=r(f,C);j<h.length;j++)A=k(C,f,j,h[j],g),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?j:A.key),u=l(A,u,j),N===null?S=A:N.sibling=A,N=A);return e&&C.forEach(function(ie){return t(f,ie)}),B&&Nt(f,j),S}function I(f,u,h,g){var S=vn(h);if(typeof S!="function")throw Error(w(150));if(h=S.call(h),h==null)throw Error(w(151));for(var N=S=null,C=u,j=u=0,A=null,P=h.next();C!==null&&!P.done;j++,P=h.next()){C.index>j?(A=C,C=null):A=C.sibling;var ie=p(f,C,P.value,g);if(ie===null){C===null&&(C=A);break}e&&C&&ie.alternate===null&&t(f,C),u=l(ie,u,j),N===null?S=ie:N.sibling=ie,N=ie,C=A}if(P.done)return n(f,C),B&&Nt(f,j),S;if(C===null){for(;!P.done;j++,P=h.next())P=m(f,P.value,g),P!==null&&(u=l(P,u,j),N===null?S=P:N.sibling=P,N=P);return B&&Nt(f,j),S}for(C=r(f,C);!P.done;j++,P=h.next())P=k(C,f,j,P.value,g),P!==null&&(e&&P.alternate!==null&&C.delete(P.key===null?j:P.key),u=l(P,u,j),N===null?S=P:N.sibling=P,N=P);return e&&C.forEach(function(ke){return t(f,ke)}),B&&Nt(f,j),S}function M(f,u,h,g){if(typeof h=="object"&&h!==null&&h.type===Gt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case dr:e:{for(var S=h.key,N=u;N!==null;){if(N.key===S){if(S=h.type,S===Gt){if(N.tag===7){n(f,N.sibling),u=o(N,h.props.children),u.return=f,f=u;break e}}else if(N.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===it&&Ls(S)===N.type){n(f,N.sibling),u=o(N,h.props),u.ref=In(f,N,h),u.return=f,f=u;break e}n(f,N);break}else t(f,N);N=N.sibling}h.type===Gt?(u=Ot(h.props.children,f.mode,g,h.key),u.return=f,f=u):(g=Ar(h.type,h.key,h.props,null,f.mode,g),g.ref=In(f,u,h),g.return=f,f=g)}return i(f);case Yt:e:{for(N=h.key;u!==null;){if(u.key===N)if(u.tag===4&&u.stateNode.containerInfo===h.containerInfo&&u.stateNode.implementation===h.implementation){n(f,u.sibling),u=o(u,h.children||[]),u.return=f,f=u;break e}else{n(f,u);break}else t(f,u);u=u.sibling}u=el(h,f.mode,g),u.return=f,f=u}return i(f);case it:return N=h._init,M(f,u,N(h._payload),g)}if(Tn(h))return x(f,u,h,g);if(vn(h))return I(f,u,h,g);Sr(f,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,u!==null&&u.tag===6?(n(f,u.sibling),u=o(u,h),u.return=f,f=u):(n(f,u),u=qo(h,f.mode,g),u.return=f,f=u),i(f)):n(f,u)}return M}var dn=xu(!0),Su=xu(!1),Zr=It(null),qr=null,Kt=null,gi=null;function vi(){gi=Kt=qr=null}function wi(e){var t=Zr.current;J(Zr),e._currentValue=t}function _l(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function on(e,t){qr=e,gi=Kt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ye=!0),e.firstContext=null)}function Oe(e){var t=e._currentValue;if(gi!==e)if(e={context:e,memoizedValue:t,next:null},Kt===null){if(qr===null)throw Error(w(308));Kt=e,qr.dependencies={lanes:0,firstContext:e}}else Kt=Kt.next=e;return t}var jt=null;function ki(e){jt===null?jt=[e]:jt.push(e)}function Iu(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,ki(t)):(n.next=o.next,o.next=n),t.interleaved=n,tt(e,r)}function tt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var st=!1;function xi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ze(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function yt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,H&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,tt(e,n)}return o=r.interleaved,o===null?(t.next=t,ki(r)):(t.next=o.next,o.next=t),r.interleaved=t,tt(e,n)}function Or(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ii(e,n)}}function js(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function eo(e,t,n,r){var o=e.updateQueue;st=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var a=s,c=a.next;a.next=null,i===null?l=c:i.next=c,i=a;var y=e.alternate;y!==null&&(y=y.updateQueue,s=y.lastBaseUpdate,s!==i&&(s===null?y.firstBaseUpdate=c:s.next=c,y.lastBaseUpdate=a))}if(l!==null){var m=o.baseState;i=0,y=c=a=null,s=l;do{var p=s.lane,k=s.eventTime;if((r&p)===p){y!==null&&(y=y.next={eventTime:k,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var x=e,I=s;switch(p=t,k=n,I.tag){case 1:if(x=I.payload,typeof x=="function"){m=x.call(k,m,p);break e}m=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=I.payload,p=typeof x=="function"?x.call(k,m,p):x,p==null)break e;m=$({},m,p);break e;case 2:st=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,p=o.effects,p===null?o.effects=[s]:p.push(s))}else k={eventTime:k,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},y===null?(c=y=k,a=m):y=y.next=k,i|=p;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;p=s,s=p.next,p.next=null,o.lastBaseUpdate=p,o.shared.pending=null}}while(!0);if(y===null&&(a=m),o.baseState=a,o.firstBaseUpdate=c,o.lastBaseUpdate=y,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);Ft|=i,e.lanes=i,e.memoizedState=m}}function Ps(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(w(191,o));o.call(r)}}}var sr={},We=It(sr),Xn=It(sr),Zn=It(sr);function Pt(e){if(e===sr)throw Error(w(174));return e}function Si(e,t){switch(G(Zn,t),G(Xn,e),G(We,sr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:dl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=dl(t,e)}J(We),G(We,t)}function fn(){J(We),J(Xn),J(Zn)}function Eu(e){Pt(Zn.current);var t=Pt(We.current),n=dl(t,e.type);t!==n&&(G(Xn,e),G(We,n))}function Ii(e){Xn.current===e&&(J(We),J(Xn))}var W=It(0);function to(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=[];function Ci(){for(var e=0;e<Uo.length;e++)Uo[e]._workInProgressVersionPrimary=null;Uo.length=0}var zr=rt.ReactCurrentDispatcher,$o=rt.ReactCurrentBatchConfig,Mt=0,U=null,Z=null,te=null,no=!1,Fn=!1,qn=0,jf=0;function se(){throw Error(w(321))}function Ei(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!be(e[n],t[n]))return!1;return!0}function Ni(e,t,n,r,o,l){if(Mt=l,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zr.current=e===null||e.memoizedState===null?zf:Rf,e=n(r,o),Fn){l=0;do{if(Fn=!1,qn=0,25<=l)throw Error(w(301));l+=1,te=Z=null,t.updateQueue=null,zr.current=Mf,e=n(r,o)}while(Fn)}if(zr.current=ro,t=Z!==null&&Z.next!==null,Mt=0,te=Z=U=null,no=!1,t)throw Error(w(300));return e}function Ti(){var e=qn!==0;return qn=0,e}function Ve(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?U.memoizedState=te=e:te=te.next=e,te}function ze(){if(Z===null){var e=U.alternate;e=e!==null?e.memoizedState:null}else e=Z.next;var t=te===null?U.memoizedState:te.next;if(t!==null)te=t,Z=e;else{if(e===null)throw Error(w(310));Z=e,e={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},te===null?U.memoizedState=te=e:te=te.next=e}return te}function er(e,t){return typeof t=="function"?t(e):t}function Qo(e){var t=ze(),n=t.queue;if(n===null)throw Error(w(311));n.lastRenderedReducer=e;var r=Z,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var s=i=null,a=null,c=l;do{var y=c.lane;if((Mt&y)===y)a!==null&&(a=a.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var m={lane:y,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};a===null?(s=a=m,i=r):a=a.next=m,U.lanes|=y,Ft|=y}c=c.next}while(c!==null&&c!==l);a===null?i=r:a.next=s,be(r,t.memoizedState)||(ye=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,U.lanes|=l,Ft|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ko(e){var t=ze(),n=t.queue;if(n===null)throw Error(w(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);be(l,t.memoizedState)||(ye=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function Nu(){}function Tu(e,t){var n=U,r=ze(),o=t(),l=!be(r.memoizedState,o);if(l&&(r.memoizedState=o,ye=!0),r=r.queue,Li(Pu.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||te!==null&&te.memoizedState.tag&1){if(n.flags|=2048,tr(9,ju.bind(null,n,r,o,t),void 0,null),ne===null)throw Error(w(349));Mt&30||Lu(n,t,o)}return o}function Lu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ju(e,t,n,r){t.value=n,t.getSnapshot=r,_u(t)&&Ou(e)}function Pu(e,t,n){return n(function(){_u(t)&&Ou(e)})}function _u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!be(e,n)}catch{return!0}}function Ou(e){var t=tt(e,1);t!==null&&De(t,e,1,-1)}function _s(e){var t=Ve();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:er,lastRenderedState:e},t.queue=e,e=e.dispatch=Of.bind(null,U,e),[t.memoizedState,e]}function tr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function zu(){return ze().memoizedState}function Rr(e,t,n,r){var o=Ve();U.flags|=e,o.memoizedState=tr(1|t,n,void 0,r===void 0?null:r)}function wo(e,t,n,r){var o=ze();r=r===void 0?null:r;var l=void 0;if(Z!==null){var i=Z.memoizedState;if(l=i.destroy,r!==null&&Ei(r,i.deps)){o.memoizedState=tr(t,n,l,r);return}}U.flags|=e,o.memoizedState=tr(1|t,n,l,r)}function Os(e,t){return Rr(8390656,8,e,t)}function Li(e,t){return wo(2048,8,e,t)}function Ru(e,t){return wo(4,2,e,t)}function Mu(e,t){return wo(4,4,e,t)}function Fu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Hu(e,t,n){return n=n!=null?n.concat([e]):null,wo(4,4,Fu.bind(null,t,e),n)}function ji(){}function Au(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ei(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Du(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ei(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function bu(e,t,n){return Mt&21?(be(n,t)||(n=Ba(),U.lanes|=n,Ft|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ye=!0),e.memoizedState=n)}function Pf(e,t){var n=Y;Y=n!==0&&4>n?n:4,e(!0);var r=$o.transition;$o.transition={};try{e(!1),t()}finally{Y=n,$o.transition=r}}function Yu(){return ze().memoizedState}function _f(e,t,n){var r=vt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Gu(e))Vu(t,n);else if(n=Iu(e,t,n,r),n!==null){var o=fe();De(n,e,r,o),Ju(n,t,r)}}function Of(e,t,n){var r=vt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gu(e))Vu(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,s=l(i,n);if(o.hasEagerState=!0,o.eagerState=s,be(s,i)){var a=t.interleaved;a===null?(o.next=o,ki(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}finally{}n=Iu(e,t,o,r),n!==null&&(o=fe(),De(n,e,r,o),Ju(n,t,r))}}function Gu(e){var t=e.alternate;return e===U||t!==null&&t===U}function Vu(e,t){Fn=no=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ju(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ii(e,n)}}var ro={readContext:Oe,useCallback:se,useContext:se,useEffect:se,useImperativeHandle:se,useInsertionEffect:se,useLayoutEffect:se,useMemo:se,useReducer:se,useRef:se,useState:se,useDebugValue:se,useDeferredValue:se,useTransition:se,useMutableSource:se,useSyncExternalStore:se,useId:se,unstable_isNewReconciler:!1},zf={readContext:Oe,useCallback:function(e,t){return Ve().memoizedState=[e,t===void 0?null:t],e},useContext:Oe,useEffect:Os,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Rr(4194308,4,Fu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Rr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Rr(4,2,e,t)},useMemo:function(e,t){var n=Ve();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ve();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=_f.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=Ve();return e={current:e},t.memoizedState=e},useState:_s,useDebugValue:ji,useDeferredValue:function(e){return Ve().memoizedState=e},useTransition:function(){var e=_s(!1),t=e[0];return e=Pf.bind(null,e[1]),Ve().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=U,o=Ve();if(B){if(n===void 0)throw Error(w(407));n=n()}else{if(n=t(),ne===null)throw Error(w(349));Mt&30||Lu(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,Os(Pu.bind(null,r,l,e),[e]),r.flags|=2048,tr(9,ju.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=Ve(),t=ne.identifierPrefix;if(B){var n=Xe,r=Ke;n=(r&~(1<<32-Ae(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=qn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=jf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Rf={readContext:Oe,useCallback:Au,useContext:Oe,useEffect:Li,useImperativeHandle:Hu,useInsertionEffect:Ru,useLayoutEffect:Mu,useMemo:Du,useReducer:Qo,useRef:zu,useState:function(){return Qo(er)},useDebugValue:ji,useDeferredValue:function(e){var t=ze();return bu(t,Z.memoizedState,e)},useTransition:function(){var e=Qo(er)[0],t=ze().memoizedState;return[e,t]},useMutableSource:Nu,useSyncExternalStore:Tu,useId:Yu,unstable_isNewReconciler:!1},Mf={readContext:Oe,useCallback:Au,useContext:Oe,useEffect:Li,useImperativeHandle:Hu,useInsertionEffect:Ru,useLayoutEffect:Mu,useMemo:Du,useReducer:Ko,useRef:zu,useState:function(){return Ko(er)},useDebugValue:ji,useDeferredValue:function(e){var t=ze();return Z===null?t.memoizedState=e:bu(t,Z.memoizedState,e)},useTransition:function(){var e=Ko(er)[0],t=ze().memoizedState;return[e,t]},useMutableSource:Nu,useSyncExternalStore:Tu,useId:Yu,unstable_isNewReconciler:!1};function Me(e,t){if(e&&e.defaultProps){t=$({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ol(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:$({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ko={isMounted:function(e){return(e=e._reactInternals)?Dt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=fe(),o=vt(e),l=Ze(r,o);l.payload=t,n!=null&&(l.callback=n),t=yt(e,l,o),t!==null&&(De(t,e,o,r),Or(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=fe(),o=vt(e),l=Ze(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=yt(e,l,o),t!==null&&(De(t,e,o,r),Or(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=fe(),r=vt(e),o=Ze(n,r);o.tag=2,t!=null&&(o.callback=t),t=yt(e,o,r),t!==null&&(De(t,e,r,n),Or(t,e,r))}};function zs(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!Un(n,r)||!Un(o,l):!0}function Bu(e,t,n){var r=!1,o=xt,l=t.contextType;return typeof l=="object"&&l!==null?l=Oe(l):(o=ve(t)?zt:ce.current,r=t.contextTypes,l=(r=r!=null)?un(e,o):xt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ko,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Rs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ko.enqueueReplaceState(t,t.state,null)}function zl(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},xi(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=Oe(l):(l=ve(t)?zt:ce.current,o.context=un(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(Ol(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&ko.enqueueReplaceState(o,o.state,null),eo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function hn(e,t){try{var n="",r=t;do n+=ad(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function Xo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Rl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Ff=typeof WeakMap=="function"?WeakMap:Map;function Wu(e,t,n){n=Ze(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){lo||(lo=!0,Jl=r),Rl(e,t)},n}function Uu(e,t,n){n=Ze(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Rl(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){Rl(e,t),typeof r!="function"&&(gt===null?gt=new Set([this]):gt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ms(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ff;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Kf.bind(null,e,t,n),t.then(e,e))}function Fs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hs(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ze(-1,1),t.tag=2,yt(n,t,1))),n.lanes|=1),e)}var Hf=rt.ReactCurrentOwner,ye=!1;function de(e,t,n,r){t.child=e===null?Su(t,null,n,r):dn(t,e.child,n,r)}function As(e,t,n,r,o){n=n.render;var l=t.ref;return on(t,o),r=Ni(e,t,n,r,l,o),n=Ti(),e!==null&&!ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,nt(e,t,o)):(B&&n&&pi(t),t.flags|=1,de(e,t,r,o),t.child)}function Ds(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!Hi(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,$u(e,t,l,r,o)):(e=Ar(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&o)){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:Un,n(i,r)&&e.ref===t.ref)return nt(e,t,o)}return t.flags|=1,e=wt(l,r),e.ref=t.ref,e.return=t,t.child=e}function $u(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(Un(l,r)&&e.ref===t.ref)if(ye=!1,t.pendingProps=r=l,(e.lanes&o)!==0)e.flags&131072&&(ye=!0);else return t.lanes=e.lanes,nt(e,t,o)}return Ml(e,t,n,r,o)}function Qu(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(Zt,xe),xe|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,G(Zt,xe),xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,G(Zt,xe),xe|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,G(Zt,xe),xe|=r;return de(e,t,o,n),t.child}function Ku(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ml(e,t,n,r,o){var l=ve(n)?zt:ce.current;return l=un(t,l),on(t,o),n=Ni(e,t,n,r,l,o),r=Ti(),e!==null&&!ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,nt(e,t,o)):(B&&r&&pi(t),t.flags|=1,de(e,t,n,o),t.child)}function bs(e,t,n,r,o){if(ve(n)){var l=!0;Qr(t)}else l=!1;if(on(t,o),t.stateNode===null)Mr(e,t),Bu(t,n,r),zl(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var a=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=Oe(c):(c=ve(n)?zt:ce.current,c=un(t,c));var y=n.getDerivedStateFromProps,m=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function";m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||a!==c)&&Rs(t,i,r,c),st=!1;var p=t.memoizedState;i.state=p,eo(t,r,i,o),a=t.memoizedState,s!==r||p!==a||ge.current||st?(typeof y=="function"&&(Ol(t,n,y,r),a=t.memoizedState),(s=st||zs(t,n,s,r,p,a,c))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),i.props=r,i.state=a,i.context=c,r=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Cu(e,t),s=t.memoizedProps,c=t.type===t.elementType?s:Me(t.type,s),i.props=c,m=t.pendingProps,p=i.context,a=n.contextType,typeof a=="object"&&a!==null?a=Oe(a):(a=ve(n)?zt:ce.current,a=un(t,a));var k=n.getDerivedStateFromProps;(y=typeof k=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==m||p!==a)&&Rs(t,i,r,a),st=!1,p=t.memoizedState,i.state=p,eo(t,r,i,o);var x=t.memoizedState;s!==m||p!==x||ge.current||st?(typeof k=="function"&&(Ol(t,n,k,r),x=t.memoizedState),(c=st||zs(t,n,c,r,p,x,a)||!1)?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,a),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,a)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=a,r=c):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return Fl(e,t,n,r,l,o)}function Fl(e,t,n,r,o,l){Ku(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Es(t,n,!1),nt(e,t,l);r=t.stateNode,Hf.current=t;var s=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=dn(t,e.child,null,l),t.child=dn(t,null,s,l)):de(e,t,s,l),t.memoizedState=r.state,o&&Es(t,n,!0),t.child}function Xu(e){var t=e.stateNode;t.pendingContext?Cs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Cs(e,t.context,!1),Si(e,t.containerInfo)}function Ys(e,t,n,r,o){return cn(),yi(o),t.flags|=256,de(e,t,n,r),t.child}var Hl={dehydrated:null,treeContext:null,retryLane:0};function Al(e){return{baseLanes:e,cachePool:null,transitions:null}}function Zu(e,t,n){var r=t.pendingProps,o=W.current,l=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),G(W,o&1),e===null)return Pl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Io(i,r,0,null),e=Ot(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Al(n),t.memoizedState=Hl,e):Pi(t,i));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return Af(e,t,i,r,s,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,s=o.sibling;var a={mode:"hidden",children:r.children};return!(i&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=wt(o,a),r.subtreeFlags=o.subtreeFlags&14680064),s!==null?l=wt(s,l):(l=Ot(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?Al(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=Hl,r}return l=e.child,e=l.sibling,r=wt(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Pi(e,t){return t=Io({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ir(e,t,n,r){return r!==null&&yi(r),dn(t,e.child,null,n),e=Pi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Af(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=Xo(Error(w(422))),Ir(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Io({mode:"visible",children:r.children},o,0,null),l=Ot(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&dn(t,e.child,null,i),t.child.memoizedState=Al(i),t.memoizedState=Hl,l);if(!(t.mode&1))return Ir(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,l=Error(w(419)),r=Xo(l,r,void 0),Ir(e,t,i,r)}if(s=(i&e.childLanes)!==0,ye||s){if(r=ne,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|i)?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,tt(e,o),De(r,e,o,-1))}return Fi(),r=Xo(Error(w(421))),Ir(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Xf.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,Se=mt(o.nextSibling),Ie=t,B=!0,He=null,e!==null&&(Le[je++]=Ke,Le[je++]=Xe,Le[je++]=Rt,Ke=e.id,Xe=e.overflow,Rt=t),t=Pi(t,r.children),t.flags|=4096,t)}function Gs(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),_l(e.return,t,n)}function Zo(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function qu(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(de(e,t,r.children,n),r=W.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gs(e,n,t);else if(e.tag===19)Gs(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(G(W,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&to(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Zo(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&to(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Zo(t,!0,n,null,l);break;case"together":Zo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Mr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function nt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ft|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(w(153));if(t.child!==null){for(e=t.child,n=wt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Df(e,t,n){switch(t.tag){case 3:Xu(t),cn();break;case 5:Eu(t);break;case 1:ve(t.type)&&Qr(t);break;case 4:Si(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;G(Zr,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(G(W,W.current&1),t.flags|=128,null):n&t.child.childLanes?Zu(e,t,n):(G(W,W.current&1),e=nt(e,t,n),e!==null?e.sibling:null);G(W,W.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return qu(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),G(W,W.current),r)break;return null;case 22:case 23:return t.lanes=0,Qu(e,t,n)}return nt(e,t,n)}var ec,Dl,tc,nc;ec=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Dl=function(){};tc=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Pt(We.current);var l=null;switch(n){case"input":o=sl(e,o),r=sl(e,r),l=[];break;case"select":o=$({},o,{value:void 0}),r=$({},r,{value:void 0}),l=[];break;case"textarea":o=cl(e,o),r=cl(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ur)}fl(n,r);var i;n=null;for(c in o)if(!r.hasOwnProperty(c)&&o.hasOwnProperty(c)&&o[c]!=null)if(c==="style"){var s=o[c];for(i in s)s.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(bn.hasOwnProperty(c)?l||(l=[]):(l=l||[]).push(c,null));for(c in r){var a=r[c];if(s=o!=null?o[c]:void 0,r.hasOwnProperty(c)&&a!==s&&(a!=null||s!=null))if(c==="style")if(s){for(i in s)!s.hasOwnProperty(i)||a&&a.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in a)a.hasOwnProperty(i)&&s[i]!==a[i]&&(n||(n={}),n[i]=a[i])}else n||(l||(l=[]),l.push(c,n)),n=a;else c==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(l=l||[]).push(c,a)):c==="children"?typeof a!="string"&&typeof a!="number"||(l=l||[]).push(c,""+a):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(bn.hasOwnProperty(c)?(a!=null&&c==="onScroll"&&V("scroll",e),l||s===a||(l=[])):(l=l||[]).push(c,a))}n&&(l=l||[]).push("style",n);var c=l;(t.updateQueue=c)&&(t.flags|=4)}};nc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Cn(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bf(e,t,n){var r=t.pendingProps;switch(mi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ae(t),null;case 1:return ve(t.type)&&$r(),ae(t),null;case 3:return r=t.stateNode,fn(),J(ge),J(ce),Ci(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(xr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,He!==null&&(Ul(He),He=null))),Dl(e,t),ae(t),null;case 5:Ii(t);var o=Pt(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)tc(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(w(166));return ae(t),null}if(e=Pt(We.current),xr(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Je]=t,r[Kn]=l,e=(t.mode&1)!==0,n){case"dialog":V("cancel",r),V("close",r);break;case"iframe":case"object":case"embed":V("load",r);break;case"video":case"audio":for(o=0;o<jn.length;o++)V(jn[o],r);break;case"source":V("error",r);break;case"img":case"image":case"link":V("error",r),V("load",r);break;case"details":V("toggle",r);break;case"input":Xi(r,l),V("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},V("invalid",r);break;case"textarea":qi(r,l),V("invalid",r)}fl(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="children"?typeof s=="string"?r.textContent!==s&&(l.suppressHydrationWarning!==!0&&kr(r.textContent,s,e),o=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(l.suppressHydrationWarning!==!0&&kr(r.textContent,s,e),o=["children",""+s]):bn.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&V("scroll",r)}switch(n){case"input":fr(r),Zi(r,l,!0);break;case"textarea":fr(r),es(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Ur)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Pa(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Je]=t,e[Kn]=r,ec(e,t,!1,!1),t.stateNode=e;e:{switch(i=hl(n,r),n){case"dialog":V("cancel",e),V("close",e),o=r;break;case"iframe":case"object":case"embed":V("load",e),o=r;break;case"video":case"audio":for(o=0;o<jn.length;o++)V(jn[o],e);o=r;break;case"source":V("error",e),o=r;break;case"img":case"image":case"link":V("error",e),V("load",e),o=r;break;case"details":V("toggle",e),o=r;break;case"input":Xi(e,r),o=sl(e,r),V("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=$({},r,{value:void 0}),V("invalid",e);break;case"textarea":qi(e,r),o=cl(e,r),V("invalid",e);break;default:o=r}fl(n,o),s=o;for(l in s)if(s.hasOwnProperty(l)){var a=s[l];l==="style"?za(e,a):l==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&_a(e,a)):l==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Yn(e,a):typeof a=="number"&&Yn(e,""+a):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(bn.hasOwnProperty(l)?a!=null&&l==="onScroll"&&V("scroll",e):a!=null&&ei(e,l,a,i))}switch(n){case"input":fr(e),Zi(e,r,!1);break;case"textarea":fr(e),es(e);break;case"option":r.value!=null&&e.setAttribute("value",""+kt(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?en(e,!!r.multiple,l,!1):r.defaultValue!=null&&en(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Ur)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ae(t),null;case 6:if(e&&t.stateNode!=null)nc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(w(166));if(n=Pt(Zn.current),Pt(We.current),xr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Je]=t,(l=r.nodeValue!==n)&&(e=Ie,e!==null))switch(e.tag){case 3:kr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&kr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Je]=t,t.stateNode=r}return ae(t),null;case 13:if(J(W),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&Se!==null&&t.mode&1&&!(t.flags&128))ku(),cn(),t.flags|=98560,l=!1;else if(l=xr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(w(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(w(317));l[Je]=t}else cn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ae(t),l=!1}else He!==null&&(Ul(He),He=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||W.current&1?q===0&&(q=3):Fi())),t.updateQueue!==null&&(t.flags|=4),ae(t),null);case 4:return fn(),Dl(e,t),e===null&&$n(t.stateNode.containerInfo),ae(t),null;case 10:return wi(t.type._context),ae(t),null;case 17:return ve(t.type)&&$r(),ae(t),null;case 19:if(J(W),l=t.memoizedState,l===null)return ae(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)Cn(l,!1);else{if(q!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=to(e),i!==null){for(t.flags|=128,Cn(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return G(W,W.current&1|2),t.child}e=e.sibling}l.tail!==null&&K()>pn&&(t.flags|=128,r=!0,Cn(l,!1),t.lanes=4194304)}else{if(!r)if(e=to(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Cn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!B)return ae(t),null}else 2*K()-l.renderingStartTime>pn&&n!==1073741824&&(t.flags|=128,r=!0,Cn(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=K(),t.sibling=null,n=W.current,G(W,r?n&1|2:n&1),t):(ae(t),null);case 22:case 23:return Mi(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?xe&1073741824&&(ae(t),t.subtreeFlags&6&&(t.flags|=8192)):ae(t),null;case 24:return null;case 25:return null}throw Error(w(156,t.tag))}function Yf(e,t){switch(mi(t),t.tag){case 1:return ve(t.type)&&$r(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return fn(),J(ge),J(ce),Ci(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ii(t),null;case 13:if(J(W),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(w(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return J(W),null;case 4:return fn(),null;case 10:return wi(t.type._context),null;case 22:case 23:return Mi(),null;case 24:return null;default:return null}}var Cr=!1,ue=!1,Gf=typeof WeakSet=="function"?WeakSet:Set,L=null;function Xt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Q(e,t,r)}else n.current=null}function bl(e,t,n){try{n()}catch(r){Q(e,t,r)}}var Vs=!1;function Vf(e,t){if(Il=Jr,e=su(),hi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,s=-1,a=-1,c=0,y=0,m=e,p=null;t:for(;;){for(var k;m!==n||o!==0&&m.nodeType!==3||(s=i+o),m!==l||r!==0&&m.nodeType!==3||(a=i+r),m.nodeType===3&&(i+=m.nodeValue.length),(k=m.firstChild)!==null;)p=m,m=k;for(;;){if(m===e)break t;if(p===n&&++c===o&&(s=i),p===l&&++y===r&&(a=i),(k=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=k}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(Cl={focusedElem:e,selectionRange:n},Jr=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var I=x.memoizedProps,M=x.memoizedState,f=t.stateNode,u=f.getSnapshotBeforeUpdate(t.elementType===t.type?I:Me(t.type,I),M);f.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(w(163))}}catch(g){Q(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return x=Vs,Vs=!1,x}function Hn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&bl(t,n,l)}o=o.next}while(o!==r)}}function xo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Yl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function rc(e){var t=e.alternate;t!==null&&(e.alternate=null,rc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Je],delete t[Kn],delete t[Tl],delete t[Ef],delete t[Nf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function oc(e){return e.tag===5||e.tag===3||e.tag===4}function Js(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||oc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ur));else if(r!==4&&(e=e.child,e!==null))for(Gl(e,t,n),e=e.sibling;e!==null;)Gl(e,t,n),e=e.sibling}function Vl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Vl(e,t,n),e=e.sibling;e!==null;)Vl(e,t,n),e=e.sibling}var re=null,Fe=!1;function lt(e,t,n){for(n=n.child;n!==null;)lc(e,t,n),n=n.sibling}function lc(e,t,n){if(Be&&typeof Be.onCommitFiberUnmount=="function")try{Be.onCommitFiberUnmount(ho,n)}catch{}switch(n.tag){case 5:ue||Xt(n,t);case 6:var r=re,o=Fe;re=null,lt(e,t,n),re=r,Fe=o,re!==null&&(Fe?(e=re,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):re.removeChild(n.stateNode));break;case 18:re!==null&&(Fe?(e=re,n=n.stateNode,e.nodeType===8?Bo(e.parentNode,n):e.nodeType===1&&Bo(e,n),Bn(e)):Bo(re,n.stateNode));break;case 4:r=re,o=Fe,re=n.stateNode.containerInfo,Fe=!0,lt(e,t,n),re=r,Fe=o;break;case 0:case 11:case 14:case 15:if(!ue&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&(l&2||l&4)&&bl(n,t,i),o=o.next}while(o!==r)}lt(e,t,n);break;case 1:if(!ue&&(Xt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){Q(n,t,s)}lt(e,t,n);break;case 21:lt(e,t,n);break;case 22:n.mode&1?(ue=(r=ue)||n.memoizedState!==null,lt(e,t,n),ue=r):lt(e,t,n);break;default:lt(e,t,n)}}function Bs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Gf),t.forEach(function(r){var o=Zf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Re(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:re=s.stateNode,Fe=!1;break e;case 3:re=s.stateNode.containerInfo,Fe=!0;break e;case 4:re=s.stateNode.containerInfo,Fe=!0;break e}s=s.return}if(re===null)throw Error(w(160));lc(l,i,o),re=null,Fe=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(c){Q(o,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ic(t,e),t=t.sibling}function ic(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Re(t,e),Ge(e),r&4){try{Hn(3,e,e.return),xo(3,e)}catch(I){Q(e,e.return,I)}try{Hn(5,e,e.return)}catch(I){Q(e,e.return,I)}}break;case 1:Re(t,e),Ge(e),r&512&&n!==null&&Xt(n,n.return);break;case 5:if(Re(t,e),Ge(e),r&512&&n!==null&&Xt(n,n.return),e.flags&32){var o=e.stateNode;try{Yn(o,"")}catch(I){Q(e,e.return,I)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&l.type==="radio"&&l.name!=null&&La(o,l),hl(s,i);var c=hl(s,l);for(i=0;i<a.length;i+=2){var y=a[i],m=a[i+1];y==="style"?za(o,m):y==="dangerouslySetInnerHTML"?_a(o,m):y==="children"?Yn(o,m):ei(o,y,m,c)}switch(s){case"input":al(o,l);break;case"textarea":ja(o,l);break;case"select":var p=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var k=l.value;k!=null?en(o,!!l.multiple,k,!1):p!==!!l.multiple&&(l.defaultValue!=null?en(o,!!l.multiple,l.defaultValue,!0):en(o,!!l.multiple,l.multiple?[]:"",!1))}o[Kn]=l}catch(I){Q(e,e.return,I)}}break;case 6:if(Re(t,e),Ge(e),r&4){if(e.stateNode===null)throw Error(w(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(I){Q(e,e.return,I)}}break;case 3:if(Re(t,e),Ge(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Bn(t.containerInfo)}catch(I){Q(e,e.return,I)}break;case 4:Re(t,e),Ge(e);break;case 13:Re(t,e),Ge(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(zi=K())),r&4&&Bs(e);break;case 22:if(y=n!==null&&n.memoizedState!==null,e.mode&1?(ue=(c=ue)||y,Re(t,e),ue=c):Re(t,e),Ge(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!y&&e.mode&1)for(L=e,y=e.child;y!==null;){for(m=L=y;L!==null;){switch(p=L,k=p.child,p.tag){case 0:case 11:case 14:case 15:Hn(4,p,p.return);break;case 1:Xt(p,p.return);var x=p.stateNode;if(typeof x.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(I){Q(r,n,I)}}break;case 5:Xt(p,p.return);break;case 22:if(p.memoizedState!==null){Us(m);continue}}k!==null?(k.return=p,L=k):Us(m)}y=y.sibling}e:for(y=null,m=e;;){if(m.tag===5){if(y===null){y=m;try{o=m.stateNode,c?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(s=m.stateNode,a=m.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=Oa("display",i))}catch(I){Q(e,e.return,I)}}}else if(m.tag===6){if(y===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(I){Q(e,e.return,I)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;y===m&&(y=null),m=m.return}y===m&&(y=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Re(t,e),Ge(e),r&4&&Bs(e);break;case 21:break;default:Re(t,e),Ge(e)}}function Ge(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(oc(n)){var r=n;break e}n=n.return}throw Error(w(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Yn(o,""),r.flags&=-33);var l=Js(e);Vl(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,s=Js(e);Gl(e,s,i);break;default:throw Error(w(161))}}catch(a){Q(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Jf(e,t,n){L=e,sc(e)}function sc(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var o=L,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||Cr;if(!i){var s=o.alternate,a=s!==null&&s.memoizedState!==null||ue;s=Cr;var c=ue;if(Cr=i,(ue=a)&&!c)for(L=o;L!==null;)i=L,a=i.child,i.tag===22&&i.memoizedState!==null?$s(o):a!==null?(a.return=i,L=a):$s(o);for(;l!==null;)L=l,sc(l),l=l.sibling;L=o,Cr=s,ue=c}Ws(e)}else o.subtreeFlags&8772&&l!==null?(l.return=o,L=l):Ws(e)}}function Ws(e){for(;L!==null;){var t=L;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ue||xo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ue)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Me(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Ps(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ps(t,i,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var y=c.memoizedState;if(y!==null){var m=y.dehydrated;m!==null&&Bn(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(w(163))}ue||t.flags&512&&Yl(t)}catch(p){Q(t,t.return,p)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function Us(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function $s(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{xo(4,t)}catch(a){Q(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){Q(t,o,a)}}var l=t.return;try{Yl(t)}catch(a){Q(t,l,a)}break;case 5:var i=t.return;try{Yl(t)}catch(a){Q(t,i,a)}}}catch(a){Q(t,t.return,a)}if(t===e){L=null;break}var s=t.sibling;if(s!==null){s.return=t.return,L=s;break}L=t.return}}var Bf=Math.ceil,oo=rt.ReactCurrentDispatcher,_i=rt.ReactCurrentOwner,_e=rt.ReactCurrentBatchConfig,H=0,ne=null,X=null,oe=0,xe=0,Zt=It(0),q=0,nr=null,Ft=0,So=0,Oi=0,An=null,me=null,zi=0,pn=1/0,$e=null,lo=!1,Jl=null,gt=null,Er=!1,dt=null,io=0,Dn=0,Bl=null,Fr=-1,Hr=0;function fe(){return H&6?K():Fr!==-1?Fr:Fr=K()}function vt(e){return e.mode&1?H&2&&oe!==0?oe&-oe:Lf.transition!==null?(Hr===0&&(Hr=Ba()),Hr):(e=Y,e!==0||(e=window.event,e=e===void 0?16:Za(e.type)),e):1}function De(e,t,n,r){if(50<Dn)throw Dn=0,Bl=null,Error(w(185));or(e,n,r),(!(H&2)||e!==ne)&&(e===ne&&(!(H&2)&&(So|=n),q===4&&ut(e,oe)),we(e,r),n===1&&H===0&&!(t.mode&1)&&(pn=K()+500,vo&&Ct()))}function we(e,t){var n=e.callbackNode;Td(e,t);var r=Vr(e,e===ne?oe:0);if(r===0)n!==null&&rs(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&rs(n),t===1)e.tag===0?Tf(Qs.bind(null,e)):gu(Qs.bind(null,e)),If(function(){!(H&6)&&Ct()}),n=null;else{switch(Wa(r)){case 1:n=li;break;case 4:n=Va;break;case 16:n=Gr;break;case 536870912:n=Ja;break;default:n=Gr}n=mc(n,ac.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ac(e,t){if(Fr=-1,Hr=0,H&6)throw Error(w(327));var n=e.callbackNode;if(ln()&&e.callbackNode!==n)return null;var r=Vr(e,e===ne?oe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=so(e,r);else{t=r;var o=H;H|=2;var l=cc();(ne!==e||oe!==t)&&($e=null,pn=K()+500,_t(e,t));do try{$f();break}catch(s){uc(e,s)}while(!0);vi(),oo.current=l,H=o,X!==null?t=0:(ne=null,oe=0,t=q)}if(t!==0){if(t===2&&(o=vl(e),o!==0&&(r=o,t=Wl(e,o))),t===1)throw n=nr,_t(e,0),ut(e,r),we(e,K()),n;if(t===6)ut(e,r);else{if(o=e.current.alternate,!(r&30)&&!Wf(o)&&(t=so(e,r),t===2&&(l=vl(e),l!==0&&(r=l,t=Wl(e,l))),t===1))throw n=nr,_t(e,0),ut(e,r),we(e,K()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(w(345));case 2:Tt(e,me,$e);break;case 3:if(ut(e,r),(r&130023424)===r&&(t=zi+500-K(),10<t)){if(Vr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){fe(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Nl(Tt.bind(null,e,me,$e),t);break}Tt(e,me,$e);break;case 4:if(ut(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-Ae(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Bf(r/1960))-r,10<r){e.timeoutHandle=Nl(Tt.bind(null,e,me,$e),r);break}Tt(e,me,$e);break;case 5:Tt(e,me,$e);break;default:throw Error(w(329))}}}return we(e,K()),e.callbackNode===n?ac.bind(null,e):null}function Wl(e,t){var n=An;return e.current.memoizedState.isDehydrated&&(_t(e,t).flags|=256),e=so(e,t),e!==2&&(t=me,me=n,t!==null&&Ul(t)),e}function Ul(e){me===null?me=e:me.push.apply(me,e)}function Wf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!be(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ut(e,t){for(t&=~Oi,t&=~So,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ae(t),r=1<<n;e[n]=-1,t&=~r}}function Qs(e){if(H&6)throw Error(w(327));ln();var t=Vr(e,0);if(!(t&1))return we(e,K()),null;var n=so(e,t);if(e.tag!==0&&n===2){var r=vl(e);r!==0&&(t=r,n=Wl(e,r))}if(n===1)throw n=nr,_t(e,0),ut(e,t),we(e,K()),n;if(n===6)throw Error(w(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Tt(e,me,$e),we(e,K()),null}function Ri(e,t){var n=H;H|=1;try{return e(t)}finally{H=n,H===0&&(pn=K()+500,vo&&Ct())}}function Ht(e){dt!==null&&dt.tag===0&&!(H&6)&&ln();var t=H;H|=1;var n=_e.transition,r=Y;try{if(_e.transition=null,Y=1,e)return e()}finally{Y=r,_e.transition=n,H=t,!(H&6)&&Ct()}}function Mi(){xe=Zt.current,J(Zt)}function _t(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Sf(n)),X!==null)for(n=X.return;n!==null;){var r=n;switch(mi(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&$r();break;case 3:fn(),J(ge),J(ce),Ci();break;case 5:Ii(r);break;case 4:fn();break;case 13:J(W);break;case 19:J(W);break;case 10:wi(r.type._context);break;case 22:case 23:Mi()}n=n.return}if(ne=e,X=e=wt(e.current,null),oe=xe=t,q=0,nr=null,Oi=So=Ft=0,me=An=null,jt!==null){for(t=0;t<jt.length;t++)if(n=jt[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}jt=null}return e}function uc(e,t){do{var n=X;try{if(vi(),zr.current=ro,no){for(var r=U.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}no=!1}if(Mt=0,te=Z=U=null,Fn=!1,qn=0,_i.current=null,n===null||n.return===null){q=1,nr=t,X=null;break}e:{var l=e,i=n.return,s=n,a=t;if(t=oe,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var c=a,y=s,m=y.tag;if(!(y.mode&1)&&(m===0||m===11||m===15)){var p=y.alternate;p?(y.updateQueue=p.updateQueue,y.memoizedState=p.memoizedState,y.lanes=p.lanes):(y.updateQueue=null,y.memoizedState=null)}var k=Fs(i);if(k!==null){k.flags&=-257,Hs(k,i,s,l,t),k.mode&1&&Ms(l,c,t),t=k,a=c;var x=t.updateQueue;if(x===null){var I=new Set;I.add(a),t.updateQueue=I}else x.add(a);break e}else{if(!(t&1)){Ms(l,c,t),Fi();break e}a=Error(w(426))}}else if(B&&s.mode&1){var M=Fs(i);if(M!==null){!(M.flags&65536)&&(M.flags|=256),Hs(M,i,s,l,t),yi(hn(a,s));break e}}l=a=hn(a,s),q!==4&&(q=2),An===null?An=[l]:An.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var f=Wu(l,a,t);js(l,f);break e;case 1:s=a;var u=l.type,h=l.stateNode;if(!(l.flags&128)&&(typeof u.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(gt===null||!gt.has(h)))){l.flags|=65536,t&=-t,l.lanes|=t;var g=Uu(l,s,t);js(l,g);break e}}l=l.return}while(l!==null)}fc(n)}catch(S){t=S,X===n&&n!==null&&(X=n=n.return);continue}break}while(!0)}function cc(){var e=oo.current;return oo.current=ro,e===null?ro:e}function Fi(){(q===0||q===3||q===2)&&(q=4),ne===null||!(Ft&268435455)&&!(So&268435455)||ut(ne,oe)}function so(e,t){var n=H;H|=2;var r=cc();(ne!==e||oe!==t)&&($e=null,_t(e,t));do try{Uf();break}catch(o){uc(e,o)}while(!0);if(vi(),H=n,oo.current=r,X!==null)throw Error(w(261));return ne=null,oe=0,q}function Uf(){for(;X!==null;)dc(X)}function $f(){for(;X!==null&&!vd();)dc(X)}function dc(e){var t=pc(e.alternate,e,xe);e.memoizedProps=e.pendingProps,t===null?fc(e):X=t,_i.current=null}function fc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Yf(n,t),n!==null){n.flags&=32767,X=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{q=6,X=null;return}}else if(n=bf(n,t,xe),n!==null){X=n;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);q===0&&(q=5)}function Tt(e,t,n){var r=Y,o=_e.transition;try{_e.transition=null,Y=1,Qf(e,t,n,r)}finally{_e.transition=o,Y=r}return null}function Qf(e,t,n,r){do ln();while(dt!==null);if(H&6)throw Error(w(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(w(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Ld(e,l),e===ne&&(X=ne=null,oe=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Er||(Er=!0,mc(Gr,function(){return ln(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=_e.transition,_e.transition=null;var i=Y;Y=1;var s=H;H|=4,_i.current=null,Vf(e,n),ic(n,e),mf(Cl),Jr=!!Il,Cl=Il=null,e.current=n,Jf(n),wd(),H=s,Y=i,_e.transition=l}else e.current=n;if(Er&&(Er=!1,dt=e,io=o),l=e.pendingLanes,l===0&&(gt=null),Sd(n.stateNode),we(e,K()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(lo)throw lo=!1,e=Jl,Jl=null,e;return io&1&&e.tag!==0&&ln(),l=e.pendingLanes,l&1?e===Bl?Dn++:(Dn=0,Bl=e):Dn=0,Ct(),null}function ln(){if(dt!==null){var e=Wa(io),t=_e.transition,n=Y;try{if(_e.transition=null,Y=16>e?16:e,dt===null)var r=!1;else{if(e=dt,dt=null,io=0,H&6)throw Error(w(331));var o=H;for(H|=4,L=e.current;L!==null;){var l=L,i=l.child;if(L.flags&16){var s=l.deletions;if(s!==null){for(var a=0;a<s.length;a++){var c=s[a];for(L=c;L!==null;){var y=L;switch(y.tag){case 0:case 11:case 15:Hn(8,y,l)}var m=y.child;if(m!==null)m.return=y,L=m;else for(;L!==null;){y=L;var p=y.sibling,k=y.return;if(rc(y),y===c){L=null;break}if(p!==null){p.return=k,L=p;break}L=k}}}var x=l.alternate;if(x!==null){var I=x.child;if(I!==null){x.child=null;do{var M=I.sibling;I.sibling=null,I=M}while(I!==null)}}L=l}}if(l.subtreeFlags&2064&&i!==null)i.return=l,L=i;else e:for(;L!==null;){if(l=L,l.flags&2048)switch(l.tag){case 0:case 11:case 15:Hn(9,l,l.return)}var f=l.sibling;if(f!==null){f.return=l.return,L=f;break e}L=l.return}}var u=e.current;for(L=u;L!==null;){i=L;var h=i.child;if(i.subtreeFlags&2064&&h!==null)h.return=i,L=h;else e:for(i=u;L!==null;){if(s=L,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:xo(9,s)}}catch(S){Q(s,s.return,S)}if(s===i){L=null;break e}var g=s.sibling;if(g!==null){g.return=s.return,L=g;break e}L=s.return}}if(H=o,Ct(),Be&&typeof Be.onPostCommitFiberRoot=="function")try{Be.onPostCommitFiberRoot(ho,e)}catch{}r=!0}return r}finally{Y=n,_e.transition=t}}return!1}function Ks(e,t,n){t=hn(n,t),t=Wu(e,t,1),e=yt(e,t,1),t=fe(),e!==null&&(or(e,1,t),we(e,t))}function Q(e,t,n){if(e.tag===3)Ks(e,e,n);else for(;t!==null;){if(t.tag===3){Ks(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(gt===null||!gt.has(r))){e=hn(n,e),e=Uu(t,e,1),t=yt(t,e,1),e=fe(),t!==null&&(or(t,1,e),we(t,e));break}}t=t.return}}function Kf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=fe(),e.pingedLanes|=e.suspendedLanes&n,ne===e&&(oe&n)===n&&(q===4||q===3&&(oe&130023424)===oe&&500>K()-zi?_t(e,0):Oi|=n),we(e,t)}function hc(e,t){t===0&&(e.mode&1?(t=mr,mr<<=1,!(mr&130023424)&&(mr=4194304)):t=1);var n=fe();e=tt(e,t),e!==null&&(or(e,t,n),we(e,n))}function Xf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hc(e,n)}function Zf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(w(314))}r!==null&&r.delete(t),hc(e,n)}var pc;pc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ge.current)ye=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ye=!1,Df(e,t,n);ye=!!(e.flags&131072)}else ye=!1,B&&t.flags&1048576&&vu(t,Xr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Mr(e,t),e=t.pendingProps;var o=un(t,ce.current);on(t,n),o=Ni(null,t,r,e,o,n);var l=Ti();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ve(r)?(l=!0,Qr(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,xi(t),o.updater=ko,t.stateNode=o,o._reactInternals=t,zl(t,r,e,n),t=Fl(null,t,r,!0,l,n)):(t.tag=0,B&&l&&pi(t),de(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Mr(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=eh(r),e=Me(r,e),o){case 0:t=Ml(null,t,r,e,n);break e;case 1:t=bs(null,t,r,e,n);break e;case 11:t=As(null,t,r,e,n);break e;case 14:t=Ds(null,t,r,Me(r.type,e),n);break e}throw Error(w(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),Ml(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),bs(e,t,r,o,n);case 3:e:{if(Xu(t),e===null)throw Error(w(387));r=t.pendingProps,l=t.memoizedState,o=l.element,Cu(e,t),eo(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=hn(Error(w(423)),t),t=Ys(e,t,r,n,o);break e}else if(r!==o){o=hn(Error(w(424)),t),t=Ys(e,t,r,n,o);break e}else for(Se=mt(t.stateNode.containerInfo.firstChild),Ie=t,B=!0,He=null,n=Su(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(cn(),r===o){t=nt(e,t,n);break e}de(e,t,r,n)}t=t.child}return t;case 5:return Eu(t),e===null&&Pl(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,El(r,o)?i=null:l!==null&&El(r,l)&&(t.flags|=32),Ku(e,t),de(e,t,i,n),t.child;case 6:return e===null&&Pl(t),null;case 13:return Zu(e,t,n);case 4:return Si(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=dn(t,null,r,n):de(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),As(e,t,r,o,n);case 7:return de(e,t,t.pendingProps,n),t.child;case 8:return de(e,t,t.pendingProps.children,n),t.child;case 12:return de(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,G(Zr,r._currentValue),r._currentValue=i,l!==null)if(be(l.value,i)){if(l.children===o.children&&!ge.current){t=nt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var s=l.dependencies;if(s!==null){i=l.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(l.tag===1){a=Ze(-1,n&-n),a.tag=2;var c=l.updateQueue;if(c!==null){c=c.shared;var y=c.pending;y===null?a.next=a:(a.next=y.next,y.next=a),c.pending=a}}l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),_l(l.return,n,t),s.lanes|=n;break}a=a.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(w(341));i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),_l(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}de(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,on(t,n),o=Oe(o),r=r(o),t.flags|=1,de(e,t,r,n),t.child;case 14:return r=t.type,o=Me(r,t.pendingProps),o=Me(r.type,o),Ds(e,t,r,o,n);case 15:return $u(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),Mr(e,t),t.tag=1,ve(r)?(e=!0,Qr(t)):e=!1,on(t,n),Bu(t,r,o),zl(t,r,o,n),Fl(null,t,r,!0,e,n);case 19:return qu(e,t,n);case 22:return Qu(e,t,n)}throw Error(w(156,t.tag))};function mc(e,t){return Ga(e,t)}function qf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pe(e,t,n,r){return new qf(e,t,n,r)}function Hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function eh(e){if(typeof e=="function")return Hi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ni)return 11;if(e===ri)return 14}return 2}function wt(e,t){var n=e.alternate;return n===null?(n=Pe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ar(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")Hi(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Gt:return Ot(n.children,o,l,t);case ti:i=8,o|=8;break;case rl:return e=Pe(12,n,t,o|2),e.elementType=rl,e.lanes=l,e;case ol:return e=Pe(13,n,t,o),e.elementType=ol,e.lanes=l,e;case ll:return e=Pe(19,n,t,o),e.elementType=ll,e.lanes=l,e;case Ea:return Io(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ia:i=10;break e;case Ca:i=9;break e;case ni:i=11;break e;case ri:i=14;break e;case it:i=16,r=null;break e}throw Error(w(130,e==null?e:typeof e,""))}return t=Pe(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function Ot(e,t,n,r){return e=Pe(7,e,r,t),e.lanes=n,e}function Io(e,t,n,r){return e=Pe(22,e,r,t),e.elementType=Ea,e.lanes=n,e.stateNode={isHidden:!1},e}function qo(e,t,n){return e=Pe(6,e,null,t),e.lanes=n,e}function el(e,t,n){return t=Pe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function th(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ro(0),this.expirationTimes=Ro(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ro(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ai(e,t,n,r,o,l,i,s,a){return e=new th(e,t,n,s,a),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Pe(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},xi(l),e}function nh(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Yt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function yc(e){if(!e)return xt;e=e._reactInternals;e:{if(Dt(e)!==e||e.tag!==1)throw Error(w(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ve(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(w(171))}if(e.tag===1){var n=e.type;if(ve(n))return yu(e,n,t)}return t}function gc(e,t,n,r,o,l,i,s,a){return e=Ai(n,r,!0,e,o,l,i,s,a),e.context=yc(null),n=e.current,r=fe(),o=vt(n),l=Ze(r,o),l.callback=t??null,yt(n,l,o),e.current.lanes=o,or(e,o,r),we(e,r),e}function Co(e,t,n,r){var o=t.current,l=fe(),i=vt(o);return n=yc(n),t.context===null?t.context=n:t.pendingContext=n,t=Ze(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=yt(o,t,i),e!==null&&(De(e,o,i,l),Or(e,o,i)),i}function ao(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Xs(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Di(e,t){Xs(e,t),(e=e.alternate)&&Xs(e,t)}function rh(){return null}var vc=typeof reportError=="function"?reportError:function(e){console.error(e)};function bi(e){this._internalRoot=e}Eo.prototype.render=bi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(w(409));Co(e,t,null,null)};Eo.prototype.unmount=bi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ht(function(){Co(null,e,null,null)}),t[et]=null}};function Eo(e){this._internalRoot=e}Eo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Qa();e={blockedOn:null,target:e,priority:t};for(var n=0;n<at.length&&t!==0&&t<at[n].priority;n++);at.splice(n,0,e),n===0&&Xa(e)}};function Yi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function No(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Zs(){}function oh(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var c=ao(i);l.call(c)}}var i=gc(t,r,e,0,null,!1,!1,"",Zs);return e._reactRootContainer=i,e[et]=i.current,$n(e.nodeType===8?e.parentNode:e),Ht(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var s=r;r=function(){var c=ao(a);s.call(c)}}var a=Ai(e,0,!1,null,null,!1,!1,"",Zs);return e._reactRootContainer=a,e[et]=a.current,$n(e.nodeType===8?e.parentNode:e),Ht(function(){Co(t,a,n,r)}),a}function To(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var s=o;o=function(){var a=ao(i);s.call(a)}}Co(t,i,e,o)}else i=oh(n,t,e,o,r);return ao(i)}Ua=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Ln(t.pendingLanes);n!==0&&(ii(t,n|1),we(t,K()),!(H&6)&&(pn=K()+500,Ct()))}break;case 13:Ht(function(){var r=tt(e,1);if(r!==null){var o=fe();De(r,e,1,o)}}),Di(e,1)}};si=function(e){if(e.tag===13){var t=tt(e,134217728);if(t!==null){var n=fe();De(t,e,134217728,n)}Di(e,134217728)}};$a=function(e){if(e.tag===13){var t=vt(e),n=tt(e,t);if(n!==null){var r=fe();De(n,e,t,r)}Di(e,t)}};Qa=function(){return Y};Ka=function(e,t){var n=Y;try{return Y=e,t()}finally{Y=n}};ml=function(e,t,n){switch(t){case"input":if(al(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=go(r);if(!o)throw Error(w(90));Ta(r),al(r,o)}}}break;case"textarea":ja(e,n);break;case"select":t=n.value,t!=null&&en(e,!!n.multiple,t,!1)}};Fa=Ri;Ha=Ht;var lh={usingClientEntryPoint:!1,Events:[ir,Wt,go,Ra,Ma,Ri]},En={findFiberByHostInstance:Lt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ih={bundleType:En.bundleType,version:En.version,rendererPackageName:En.rendererPackageName,rendererConfig:En.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ba(e),e===null?null:e.stateNode},findFiberByHostInstance:En.findFiberByHostInstance||rh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nr.isDisabled&&Nr.supportsFiber)try{ho=Nr.inject(ih),Be=Nr}catch{}}Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lh;Ee.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yi(t))throw Error(w(200));return nh(e,t,null,n)};Ee.createRoot=function(e,t){if(!Yi(e))throw Error(w(299));var n=!1,r="",o=vc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ai(e,1,!1,null,null,n,!1,r,o),e[et]=t.current,$n(e.nodeType===8?e.parentNode:e),new bi(t)};Ee.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(w(188)):(e=Object.keys(e).join(","),Error(w(268,e)));return e=ba(t),e=e===null?null:e.stateNode,e};Ee.flushSync=function(e){return Ht(e)};Ee.hydrate=function(e,t,n){if(!No(t))throw Error(w(200));return To(null,e,t,!0,n)};Ee.hydrateRoot=function(e,t,n){if(!Yi(e))throw Error(w(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=vc;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=gc(t,null,e,1,n??null,o,!1,l,i),e[et]=t.current,$n(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Eo(t)};Ee.render=function(e,t,n){if(!No(t))throw Error(w(200));return To(null,e,t,!1,n)};Ee.unmountComponentAtNode=function(e){if(!No(e))throw Error(w(40));return e._reactRootContainer?(Ht(function(){To(null,null,e,!1,function(){e._reactRootContainer=null,e[et]=null})}),!0):!1};Ee.unstable_batchedUpdates=Ri;Ee.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!No(n))throw Error(w(200));if(e==null||e._reactInternals===void 0)throw Error(w(38));return To(e,t,n,!1,r)};Ee.version="18.3.1-next-f1338f8080-20240426";function wc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wc)}catch(e){console.error(e)}}wc(),wa.exports=Ee;var sh=wa.exports,qs=sh;tl.createRoot=qs.createRoot,tl.hydrateRoot=qs.hydrateRoot;const kc=[{id:1,order:1,categoryOrder:1,category:"Consecration Song",title:"Have your way",artist:"Judah Olorunmaiye",lyrics:`Come do as you wish
Come do as you want
You're God after all...
Have your way Lord,
Have your way in me.

Don't stop till you're done
Don't pause, I'm all yours
You're Lord overall
Have your way Lord,
Have your way in me.

Take out every dross
Keep me on my cross
Mould me as you want
Have your way, Lord,
Have your way in me.

In pain, give me Grace
In fear, hold my hands
Jesus, you're the Boss.
Have your way Lord,
Have your way in me.

Your gain is my goal
Your joy is my crown
Your kingdom must come
Have your way Lord,
Have your way in me.

Have your way in me
Have your way in me
Have your way
Have your way
Have your way in me`,youtubeId:"M2baemNSl9o?si=XW7td2v9jQ4ck5Dl"},{id:2,order:2,categoryOrder:2,category:"Consecration Song",title:"I prefer your glory",artist:"Judah Olorunmaiye",lyrics:`Chorus:
I prefer your glory to them all.
You're my glow and beauty, let it fall.
The Shekinah of God as Cloud and Flame
The kabod of the King, come fill this place. 2x

End…
The Shekinah of God as Cloud and Flame
The kabod of the King, is here today…4x`,youtubeId:"ILvwwOnGs-4?si=tI8zQeIbJ5RmG8q6"},{id:3,order:3,categoryOrder:3,category:"Consecration Song",title:"You died my death",artist:"Judah Olorunmaiye",lyrics:`You died my death.
I live your life.
You bore my shame
I'll be your pride

You took my pain.
I'll be your pleasure.
You gave me grace
I'll keep your laws.

You are my King.
I am your love slave.
You set me free.
I'll do your will

You are my God,
I’ll be your sent Man!
You took my place
I own your name.

You gave me life.
I am your witness.
You died for me
My life is yours!`,youtubeId:""},{id:4,order:4,categoryOrder:4,category:"Consecration Song",title:"Gotta find a way to Love you",artist:"Judah Olorunmaiye",lyrics:`Gotta find a way to love you, more than I need you,
You're so much more than the help you always bring.

Gotta find a way to trust you, more than I feel you.
Cause you love me more than I could ever think.

Gotta find a way to know you more than I seek you
You're greater than the grace you always give

Gotta find a way to serve you, more than I've grieved you.
Cause I really want to love you more and more.

Cause I really want to love you more and more.4x`,youtubeId:"fzrSdTvYUW8?si=4hmdLmX4WYRIYbqe"},{id:5,order:5,categoryOrder:5,category:"Consecration Song",title:"Consecration Anthem",artist:"Judah Olorunmaiye",lyrics:`

Chorus: Consecrated, Set apart.
Dedicated, Unto you.
Separated, To your will. 
Pure and Holy, Just for you.

Verse 1:
With all of my moments, my years and my days.
I'm living for Jesus, His Glory and Praise.
With all of my treasures, my heart and my strength,
I'll serve you my Saviour, You're worth every breath.

Verse 2:
In pressure or pleasure. In Highs or In lows.
I'm all yours oh Jesus, I'm bound by your love.
No matter the season, my heart is your throne.
On Mountains or valleys, forever, my Lord.
 
Vamp: You’re worth every breath 4x`,youtubeId:"W_58qGvFc0A?si=WttCx4y0dQChM5h6"},{id:6,order:6,categoryOrder:1,category:"Straight out of Scriptures",title:"Arise Oh God",artist:"Judah Olorunmaiye",scripture:"Psalms 132:8-9",lyrics:`Arise oh God to your resting place
You and the ark of your strength
And let your priest be clothed with righteousness
And let your saint shout for joy.8x`,youtubeId:""},{id:7,order:7,categoryOrder:2,category:"Straight out of Scriptures",title:"Know that the Lord",artist:"Judah Olorunmaiye",scripture:"Psalms 100:3",lyrics:`Know that the Lord, He is God
He has made us for His pleasure

Sing to the Lord our God
He is worthy of the Honour!

Rejoice for the Lord our God
What He promised, He will fulfil!

I Know that the Lord our God
He's sovereign; He will not fail!4x`,youtubeId:"t1HBGPPB7NY?si=fPmTdl2LKsoLfoNp"},{id:8,order:8,categoryOrder:3,category:"Straight out of Scriptures",title:"Even when I’m old and gray",artist:"Judah Olorunmaiye",scripture:"Psalms 71:17-18",lyrics:`Verse:
I will come and proclaim...
Your mighty acts,
Sovereign Lord; I will proclaim your righteous deeds,
Since my youth, my God, you've taught me,
To this day I will declare your marvelous deeds.

Chorus:
Even when I am old and gray....
Do not forsake me, my God....
Till I declare your power to the next generation
Your mighty acts to all who are to come

Till I declare your power to the next generation
Your mighty acts to all who are to come 4x`,youtubeId:"e9EVnksr4Vc?si=AvWTdfVVrNCkCLut"},{id:9,order:9,categoryOrder:4,category:"Straight out of Scriptures",title:"The Lord is my Shepherd",artist:"Judah Olorunmaiye",scripture:"Psalms 23",lyrics:`The Lord is my shepherd,
I shall not want,
He makes me to lie in green pastures.

He leads me beside the still water
Restoring my soul for his name's sake.
Though I walk through the valley of the shadow of death,
I will fear no evil (2x)

You have prepared a table for me
In the presence of my enemy(2x)

You will anoint my head with oil,
and so my cup runs over 2x

Your goodness and mercy dey follow me always
All the days of my life.(2x)

I will dwell in the house of the Lord, forever and ever`,youtubeId:"PcdLQRoqgCw?si=Rty6OM0mabMyk0AH"},{id:10,order:10,categoryOrder:5,category:"Straight out of Scriptures",title:"I will not be afraid",artist:"Judah Olorunmaiye",scripture:"Psalms 91",lyrics:`Those who dwell in the shelter of the Most High,
Abide in the shadow of the Almighty.
He alone is my refuge and my safety
He's my God; I will trust in Him

He will save from the snare of the fowler
Keeping me from deadly diseases
He will cover with His wings and His feathers
His truth is my buckler and my shield.

Chorus
I will not be afraid,
Of the terrors of the night
I will not be afraid
Of the arrows of the day.

A thousand may fall by my side
They will never get to me
Ten thousand may fall all around
It will never get to me.

Bridge
He'll keep His angels' charge over me
I won't hurt my feet against the stones
I'll trample the lions and tread on the snakes.
Crushing all evils in His name 2x`,youtubeId:"uoZ9_S4VihI?si=J7o3oSYwuzae_PWj"},{id:11,order:11,categoryOrder:6,category:"Straight out of Scriptures",title:"The Ephesian prayers.",artist:"Judah Olorunmaiye",scripture:"Ephesians 1:16-23",lyrics:`Father of our Lord Jesus Christ, God of all Glory....
Father of Lights and all saints, God of all blessings. (2x)

We ask that you grant us the Spirit of wisdom.
We ask that you grant us revelation
In the knowledge of you.

Chorus
That our eyes of understanding may be flooded with light.
Till we know all that you've promised and the hope of your calling.
That our minds will be enlightened to the wealth of your glory,
That we may know all you've given to us.

We want to know your unlimited power, That's at work in all believers.
The same power that raised up Jesus from the Grave to the Father's right hand.
Far above every throne and kingdom in this world and the age to come
That we may know we're together with Him.

Bridge:
I want to know
That all things are under your feet
And we are the church and your body
In you I am full, and I'm complete
By whom you will reign (over all things)`,youtubeId:"jpA8LCVU7Zs?si=4pJuJnHY6ulicyt9"},{id:12,order:12,categoryOrder:7,category:"Straight out of Scriptures",title:"Colossians Prayer",artist:"Judah Olorunmaiye",scripture:"Colossians 1:9-11",lyrics:`We won't stop praying
We won't stop asking,
Till we are filled with the Knowledge of His will.

We won't stop praying
We won't stop asking,
Till we are filled with the wisdom that you give.

Chorus
So strengthen me with your glorious power
Enable me with enduring fire
Strengthen me with your Glorious power
Enable me with everlasting Joy.

Bridge:
So I may walk
in a manner that is worthy.
That I may live
In a way that you'll be pleased with.
I want to walk for the purpose of your glory
I want to bear every fruit that makes you happy……..

Vamp: Everlasting joy…2x
Enduring fire…2x
Glorious power..2x`,youtubeId:"Zyk7rhF0FS8?si=EgnbiqxASTTh3Vq4"},{id:13,order:13,categoryOrder:8,category:"Straight out of Scriptures",title:"No Weapon",artist:"Judah Olorunmaiye",scripture:"Isaiah 54:17",lyrics:`No weapon formed against me, can ever prosper
No enchantment or divination will ever harm me.
No poison, no disease, will ever hurt me
Every tongue raised up against me, I will silence in Judgment.

Chorus:
This is the heritage of the servants of God.
And our righteousness is in Him.
We shall be far from the terrors of the enemy.
I will be safe from oppression
We will be free from afflictions 4x`,youtubeId:""},{id:14,order:14,categoryOrder:1,category:"Rap",title:"Burning for Jesus.",artist:"Judah Olorunmaiye",lyrics:`Chorus
Why you so hot?
I’m burning for Jesus 8x

Rap 1: I won't be cold I won't be lukewarm
Burning for the Lord and the fire is wild one
That means I'm bold and I' am zealous.
Better lock it down cause what I got Is so contagious.
I’m spreading flames of the Gospel.
Fire in my bones if you're cold ama catch you.
So we'll be running with the Good news.
Flame in my soul so if you're warm then I gat you.
I’m talking passion and fervency.
Not the clothes or the fashion or Vanity!
I mean the fire that is heavenly.
Burning every dirt, that's a threat to your purity!
So if you're puzzled at my temperature.
I'm radical and the cross is my signature.
In case you're wondering why I'm blazing Hot.
I'm born again so I'm burning for the Holy One.

Rap 2
I can't be tepid I’m a radical.
Jesus is alive that's the reason I'm fanatical.
I can't be woke I can't be tolerant.
Satan is alive that's the reason I am vigilant.
I stay hot as I pray hard!.
Tender in my soul so I love with a pure heart.
We burn strong with the scriptures.
Fire in our bones so the flesh never leads us.
I'm talking Holy Ghost fire here
Zeal for the Kingdom of God cos it matters yeah.
I'm talking passion for the House of God
Eating up your soul cos you feed on the word of God.
I’m singing fire for the gospel.
Telling everyone there's a hell and a heaven.
Jesus saves those who trust Him
Only way to God is the Son that's the hot truth.`,youtubeId:"BH-57i1WrCE?si=XG3qPWclXP1RXMHF"},{id:15,order:15,categoryOrder:2,category:"Rap",title:"Loyal and Royal",artist:"Judah Olorunmaiye",lyrics:`Chorus:
I'm Loyal and Royal.
I'm a King, I'm Priest, I'm a Child of Jehovah.
I'm loyal and Royal,
Victory in my genes, Can't fail I'm a winner.
Doesn't matter what I face,
Ama Fight, Ama Conquer.
And when the Battle is won, I go dey shout Hallelujah.

Rap 1
I'm so loyal I signed a life Contract.
True Royal Soldier, I'm never slack in combat,
Leave demons asking when I'm gonna retire
Never gonna be tired, never gonna be fired.
I'm so loyal, my love will never wax cold,
Iniquity abounds but Grace keeping me so Hot
Married to Christ and not a plan to break up
Cause my Heart is made up and Eyes are focused on Jesus.
The Author and Finisher
Of my Faith so I'm so sure He's in Charge, Of my Fate and Future, So I stay committed
Fighting off Temptations with the Word of Truth.
I'll be Loyal, No matter how long it takes,
Like a string I'm stretched but I'm Never gonna break.
I'm a Soldier gotta be loyal to the Army,
Bride of Christ gotta remain a Virgin.

Rap 2
I'm so Royal ,I'm representing the Kingdom
Righteousness, Peace and Joy is what I bring on.
I've been Ransomed, Yes I'm the Blessed one
No be say i perfect, Na because of Jesus.
Na Hin dey run things, Na Hin dey keep me.
Na God dey pay my bills, Na Him dey Spons me.
I no dey worry, cos Jesus gat me.
And If i fall, He go save, Nothing do me.
I'm a soldier; yes, I'm a winner.
Not just a winner, more than a conqueror.
Not just a metaphor, this is what He made me for.
Yes I'm his battle axe; this is what He saved me for.
Yes I'm a Man of God, Slave to Jehovah.
Yes I was bought by the Blood of Yehsua.
Yes I've been filled with the Holy Ghost Power.
Yes Ama fight, Ama win, Ama conquer..`,youtubeId:"-IgUDD0LO3k?si=yEhOsTb-XEpt5lpN"},{id:16,order:16,categoryOrder:3,category:"Rap",title:"Holy Ghost party.",artist:"Judah Olorunmaiye",lyrics:`Chorus;
Welcome to the Holy Ghost party
Jesus and the saints in the building
Angels everywhere with the blessings
Joy in my heart so I'm dancing 2x

Verse 1
Yeah it's a Holy Ghost party
The Spirit and the Word is the fun that we want so we camp in the cloud of His glory
The Doctrine of the Lord and the Power of our God is the bop that we love so we praying,
We fasten our gaze on the Christ as we wait for the promise of the Spirit and His doings
The Holy Ghost is here but we're not satisfied till we're drenched with the rain of His blessing.
Bring on the fire, burn and inspire
Cleans every filth that is hid in desires
Heal and empower, you are the master
Do what you want with our lives you're refiner.
God of our fathers, send your revival
Brood over us till we're what you desire.
Not in a hurry, wait will be worth it.
Lord have your way, do your will.....

Verse 2
There's no party like a Holy Ghost party
Feeling really fly on the wings of the Spirit
I'm so high on the truth that He loves me
Drunk on His word so I'm dizzy, busy dancing.
No pleasure like the Joy of the Temple.
Gathering of the saints is a sneak peek to heaven.
No boredom when we come to mount Zion
Better than the movies cause you're chilling with the Lion
Of Judah, Miracle Worker
God of all wonders, Jesus Messiah
No room for sorrow, full of Agalio.
Joy of the Lord in my heart like a stereo
Tuned into Good News, singing the gospel
Wrapped in the word of His grace mehn it's so good
Smoky like incense, worship like fire
Praising the Lord now forever and ever.`,youtubeId:"srY51W60EHM?si=ey_Duxw92oZv8yhb"},{id:17,order:17,categoryOrder:4,category:"Rap",title:"I'm a Christian",artist:"Judah Olorunmaiye",lyrics:`Chorus 
I'm a Christian (4x)

That means I live for the Lord.
I live by the Word
I live in the Holy Ghost
I live true and pure.

I lean on Jesus
I carry my cross.
I'm born from above
I'm not of this world

Rap 1
Yea ama Christian, Jesus is ma emblem.
Did I say emblem? Common, He's my everything,
Saved my soul from death and sin
Gave me life I live for Him,
Took my place on Calvary; His Righteousness has brought me in.
Into the throne of Grace, Into the Holy place
Into the Household of Faith, Yea I'm born again,
God is my Father, Christ is my brother,
Holy Ghost in me is the seal I'm forever...
Justified, sanctified, everything was done in Christ,
Nothing in myself was enough to be qualified; paid my debt, broke my chains,
Just for me was crucified.
Everything He gave was a gift that I couldn't buy.......................
That's why I'm sold out for Jesus Christ.
Carry am for Head like I'm hawking the bread of life..
Yea He's the only one that satisfies.
Only way to live is to live as a sacrifice.

Rap 2.
Yea I'm a Christian; Jesus is my Master
Everything I do, He approves; I'm His servant
Yea I'm a Christian, Jesus is my Standard
Everything He did I will do I'm His replica.
Yea I'm a Christian, that means I am different
Citizen of heaven, in this world I'm a pilgirm
I'm a Christian, Scripture is authority,
Whatever the word says….. is my reality
I'm a Christian, church na my family
Prayer meeting, Bible study, Holy Ghost partying
I'm a Christian, Holiness na normal Tin
Righteouness of God no be mouth, rep purity.
I'm a Christian, Love is my culture.
Shining the light of the Lord with my good works
I'm a Christian, gospel is my mission
Preaching everywhere that I go, till I'm raptured.`,youtubeId:"F7Gew-OFm4U?si=DMBJK0x8Uq6Yvf_X"},{id:18,order:18,categoryOrder:5,category:"Rap",title:"Stop Playing",artist:"Judah Olorunmaiye",lyrics:`Chorus:
Get serious
Stop playing
Get serious

Stop playing (8x)

Rap 1
This is not a music for the vibes and fun
It's the little harp of David so the devils gotta run
This is not a game for the rhymes that you love
It's a mighty rushing wind and a sound from above...
Yeah, it's a battlecry, snap from the fake life
Back to reality, wake to eternity
There is more to life than your dreams and your vanity
There is more to Christ than your sunday and churching.
Jesus paid a huge price this is not a cheap faith.
Get into the Word guys, this is not a click bait.
Get out of the world guys, this is not playground
Put on every Armour till your flesh is fully conquered.
Cross-check, stand strong, satan is a tempter.
Keep watch, sober up, sin is in the corner.
Brace up, go hard, live it like a soldier,
Make your Master proud with the life that he gave ya.

Rap 2:
Judgement day is coming so be ready for the reckoning.
Holiday is over so be ready for the testing.
Everything you sow will be reaped that's for certain.
Everything you do is a seed you will harvest.
See you're steward, live for His Profit
Live for the Kingdom, die to your fleshings.
Run on His wisdom, Walk in the Spirit,
Put your body under.... and stop playing.
Labour in the vineyard, brother you're servant.
Repping the Messiah, sister you're Messenger,
Get on with His business, can't you see its urgent,
Souls are perishing while you're busy doing nothing,
Time's up, enough said, get on with the misson.
Get set, go guys, running with the vision.
Hands plowed, hearts bound, gospel to the nations.
Working for my King there's no room for distractions.`,youtubeId:"yz-0F8Yc_8c?si=dEubiC_mhTy4W10P"},{id:19,order:19,categoryOrder:1,category:"Classics",title:"Still Safe",artist:"Judah Olorunmaiye",lyrics:`Verse 1 Lord I know I'm safe in Your hands
So, I'm standing firm in Your plans
Putting all my trust in Your ever-faithful word
And I know You’ll never let go of me

In my unbelief, and my doubt and fears
Through the darkest night
After all has come and gone
I'm still safe in Your hands

Chorus:
Still safe, still here
After all has come and gone
I'm still safe in Your hands
Through the fire, through the waters
When I thought all hope was lost
I'm still safe in Your hands

Chorus 2: Tribulations
Persecutions
After all has come and gone
I'm still safe in Your hands

Temptations and trials
When I thought all hope was lost
I'm still safe in Your hands

Still safe
Still here
When I thought all hope was lost
I'm still safe in Your hand

Verse 2:
Lord, it seemed like You're so far away
And I lost some faith each passing day
So I knelt and prayed, and Your sweet voice said
You should know I'll never let go of You

In Your unbelief, and your doubt and fears
Through Your toughest times
When You thought all hope was lost
You're still safe in my hands.

I'm still safe in Your hands 2x`,youtubeId:"Y9ow8azO9LA?si=LhaOSMPr6YsedghX"},{id:20,order:20,categoryOrder:2,category:"Classics",title:"Sufficiency",artist:"Judah Olorunmaiye",lyrics:`Verse 1:
If I don't have a dime in this pocket of mine,
Lord I'll never doubt the fact that you care,
When it seems like I'm in need,
Lord you see things differently
So I'll never have a reason to fear.....

Cos you're always there,
So I cast my cares,
In your mighty mighty hands,
You're my sufficiency,
You're my sufficiency.

Chorus:
You're my Sufficiency,
All that I need,
You keep providing
Jehovah Jireh, you're my provider,
So I'll keep believing.....
That you're always there
So I cast my cares
In your mighty, mighty hands.

You're my sufficiency,
You're my sufficiency.

Verse 2
If I have all the gold and the silver of this life,
Lord, I'll never trust in nothing but you.
When I'm full and I am rich, you remain my everything,
So I'll never stop counting on you.`,youtubeId:"5rqmhJiS0Cw?si=RO4gzjdjr3M1Q5Do"},{id:21,order:21,categoryOrder:3,category:"Classics",title:"Spirit of Grace",artist:"Judah Olorunmaiye",lyrics:`Verse 1:
For my weakness, when I'm frail
I'll come to the throne of Grace and wait... 
In your presence.
When it's hopeless or I fail.
I'll trust in the help you always give and your goodness.

Chorus:
You're the Spirit of Grace, You're the Spirit of Grace.
I'm never alone cos you're with me...
My Helper and Strengthener.
You're the spirit of Grace, You're the Spirit of Grace.
I live by the grace that you supply...
forever and ever.

Verse 2:
In the darkness, in the storm
I'll trust in your love that's always near, and your kindness
You are able, you are God
There's nothing beyond your amazing Grace,
My Helper and Strengthener.

Bridge
I'm never alone 'cause you're with me
My helper and strengthener
I live by the grace that you supply
Forever and ever 4x
I'm never alone 4x
I live by your grace 4x`,youtubeId:"rBi7Krfzv4A?si=oK14EpzzKJ0hUsPh"},{id:22,order:22,categoryOrder:4,category:"Classics",title:"Jesus son of God",artist:"Judah Olorunmaiye",lyrics:`Jesus son of God
Jesus Lamb of God
Jesus Christ the Lord
Have mercy, have mercy on me
Have mercy, have mercy on me 8x`,youtubeId:""},{id:23,order:23,categoryOrder:5,category:"Classics",title:"Intervene",artist:"Judah Olorunmaiye",lyrics:`Verse 1 Lord behold their threats
And see their rage against your people.
Lord send help from your throne
And rise in your might and fight our battles

Chorus:
Let there be signs and wonders
Let there be flames of vengeance
Stretch forth your hand of power
Intervene,

Jesus please heal and deliver.
Break every yoke asunder.
Show forth your hand of power.
Intervene…

Verse 2:
Lord it's you I need
Only you can fill the void in my bosom.
Lord it's your touch that I crave,
I depend on your grace and my hope is your mercy!

Intervene…… 4x`,youtubeId:"Tg2XyPq7nsk?si=1pofAB4Cv3h45X0R"},{id:24,order:24,categoryOrder:1,category:"Communion Songs",title:"Sabbath of my Soul.",artist:"Judah Olorunmaiye",lyrics:`Verse 1:
Tired and weary
Searching for meaning.
Lost in my folly
Hurting and hungry
Jesus you see me
Toiling for nothing
Desperate for Mercy
My cries are to your ears......

Chorus:
Jesus you're the sabbath of my soul
I'm resting on you.
Saviour, I will take your yoke alone
I'm banking on you.
Humbly I'm relying on your grace.
Nothing else works
Trusting in your mighty arm to save
Jesus my Lord.

Say: Jesus my Lord
Response: Nothing else works
Say: Jesus my Lord
Response: I'm relying on you
Say: Jesus my Lord
Response: I'm banking on you

Verse 2:
Mercy for my sins
Healing for my guilt,
Glory for my shame.
Forgiveness in your name.
Jesus you're my king.
Your love is all I need
Trusting and learning
Truth will set me free`,youtubeId:"4rT-nXqRmnM?si=OaivPDazCQ8vJw1b"},{id:25,order:25,categoryOrder:2,category:"Communion Songs",title:"Till we come",artist:"Judah Olorunmaiye",lyrics:`Verse 1 Till we come to the oneness of the Faith
Till we come to the knowledge of Our God.
Till we come to the stature of the Son
Till we come to the fullness of the Christ.

Chorus:
I'll keep running
I'll keep learning
I'll keep growing
I'll keep trusting
I'll keep praying
I'll keep loving
I'll keep seeking
I'll keep going

Verse 2
Until you come, you are giving grace as Men.
Until you come, You're perfecting every saint
Till you come, you're equipping every man
Till you come, you're completing every part`,youtubeId:"H6dF76NKhdw?si=MS3qz5hzphlxm4oP"},{id:26,order:26,categoryOrder:3,category:"Communion Songs",title:"I'm redeemed",artist:"Judah Olorunmaiye",lyrics:`I'm redeemed from the curse of the law.
By the power of the blood,
I am safe and secure
Forever....

I am free from my sin and its guilt
By the Grace of my King
Jesus rose so I live
Forever...

I am healed from the shame and the wounds.
By His stripes and His bruise
I am whole and His own
Forever....

I'm redeemed from the curse of the law
I am blessed and I'm loved.
All I have is for Him ………..Forever.....

Vamp: Forever… I am healed 2x
Forever… I’m redeemed 2x
Forever… I am whole 2x`,youtubeId:"vKUzUAK2Z_A?si=96wtUTJPZSDULZ5w"},{id:27,order:27,categoryOrder:4,category:"Communion Songs",title:"Kind to a fault",artist:"Judah Olorunmaiye",lyrics:`Your grace abounds in my frailties.
Your mercy keeps, when I'm failing.
Your love stands tall, in my shortcomings.
You are kind to a fault, when I'm down struggling.(4x)

Verse:
King of Compassion,
Tender Companion.
God of all comforts,
Seal of Redemption.
You are kind to a fault when I'm down struggling.(4x)

Verse:
Father so Gracious,
Lover and Savior,
Priest and Mediator,
Jesus my healer.
You're kind to a fault when I'm down struggling(4x)`,youtubeId:"-LUB5Ud-BjU?si=oL3-YBqbSKgr5WhO"},{id:28,order:28,categoryOrder:5,category:"Communion Songs",title:"Jesus the Sanctifier",artist:"Judah Olorunmaiye",lyrics:`Jesus, Saviour, Sanctifier
You have saved my soul,
You will make me whole.
Jesus, Healer, Justifier
You have made me right,
You perfect my life.

Verse 1
Your word is washing
Your love is pruning
Your spirit brooding over me right now.
Your grace is working
Your hand is healing
Your Face is shining over me right now

Verse 2
Your blood is speaking
Your body broken
Your power is flowing upon me right now.
Your light is blazing
Your truth is cleansing
Your life is rising from within right now.`,youtubeId:"m_FKPcoq1_U?si=cxWNT3CQFwHlgjVe"},{id:29,order:29,categoryOrder:1,category:"Jesus Songs",title:"Jesus the door",artist:"Judah Olorunmaiye",lyrics:`Verse 1 I couldn't come close, my heart was restrained by guilt.
I couldn't come near, my soul was estranged by fear.
I couldn't come in, I wasn't worthy because of my sin.
You stepped out of Heaven; you came running towards me.
You came to the rescue, you died and you set me free.
You broke all my chains and opened the gates; now I can come in.

Chorus:
I've come through the only way, to the only God.
I've come out of guilt and shame to Eternal love
I've come to the Holiest place from the outer court.
Through Jesus the Christ,
The Bridge to the Father,
He's Jesus the Door.

Verse 2:
You're Jesus the way, the truth and the life.
You're Jesus the Lamb, perfect Sacrifice.
You're Jesus the Christ, the means to the Father,
You're Jesus the Door…4x
Through Jesus the Christ, the Bridge to the Father, He's Jesus the Door…3x`,youtubeId:"LF0Add3xdW8?si=lNE-qAuq9JENERvj"},{id:30,order:30,categoryOrder:2,category:"Jesus Songs",title:"But we see Jesus",artist:"Judah Olorunmaiye",lyrics:`Stanza 1
In cryptic utterance and diverse manners.
Through sights of prophets and sounds of priests.
But none could see Him, the God of mystery
The Father's Glory was veiled from them.

Chorus
But we see Jesus, but we see Jesus.
The express image of God's pure light.
But we see Jesus, but we see Jesus.
The perfect picture of God Divine.
Exact expression of God's own Life.

Stanza 2
From types and shadows in various Patterns
In Psalms and Wisdom and prophecies.
In words of Scripture, In Dreams and Visions
The Holy Spirit revealed the Christ!

Chorus
But we see Jesus, but we see Jesus.
The express image of God's pure light.
But we see Jesus, but we see Jesus.
The perfect picture of God Divine.
Exact expression of God's own Life.

Stanza 3
There's no more darkness, No more confusion.
Our God is with us, Emmanuel!
His name is Jesus, Divine Reflection.
And He's the Mirror Our eyes Behold.

Chorus
But we see Jesus, but we see Jesus.
The express image of God's pure light.
But we see Jesus, but we see Jesus.
The perfect picture of God Divine.
Exact expression of God's own Life.`,youtubeId:"FqikJisCx8k?si=bx2XuqIpMWO3Q7Oj"},{id:31,order:31,categoryOrder:3,category:"Jesus Songs",title:"Healing Melodies",artist:"Judah Olorunmaiye",lyrics:`You have sent your word to heal all my diseases.2x
As I hear, I'm healed; it's medicine to all my flesh.2x

You wish above all things that I prosper and be in health.2x
So I will keep your word, it's health to those who find them 2x

You will satisfy with long life and Salvation 2x
I will live and not die to declare your mighty works.2x

No plague shall come near me, No evil shall befall me.2x
By your stripes I'm healed, you took all my infirmities2x

You will bless my meals and take sickness away from me. 2x
You're the Lord that Heals, Jehovah Rapha is your name. 2x

The Balm of Gilead, My personal physician 2x
You heal my broken heart, and bandage all of my wounds.2x`,youtubeId:""},{id:32,order:32,categoryOrder:4,category:"Jesus Songs",title:"I remember.",artist:"Judah Olorunmaiye",lyrics:`Verse 1 How can I forget you bore my pain
How can I forget that you carried all my sorrows
Wounded for my sins,
Chastised for my peace,
So Jesus, by your stripes I am healed!

Chorus
I remember, I remember
Your body broken for me,
I remember
Your blood was shed so I live
I remember.

Verse 2
Standing at your table l receive
Everything you gave when you died upon the cross
Forgiveness and my healing in the bread and the cup.
So Jesus by your stripes I am healed.

Your body broken for me,
I remember
Your blood was shed so I live
I remember.4x`,youtubeId:"ZXBqpbIrOSQ?si=kupRyaVvITGZNNCD"},{id:33,order:33,categoryOrder:5,category:"Jesus Songs",title:"I want more of you",artist:"Judah Olorunmaiye",lyrics:`Verse 1
Blessed are those who hunger and thirst, For Righteousness, Righteousness.
As the dear pants for the waters oh my soul, longs for you, longs for you.
I'm waiting for all of the Grace that you supply that satisfies, satisfies.
I'm pressing ahead, for the upward call of God in Jesus Christ, Jesus Christ.

Chorus.
So I want more of you....
I need more of you....
I want all of you.....
I need all of you....

Verse 2:
There is height and a stature of the Son I must attain, must Attain.
There is a depth of the Riches of the Christ I'm digging for, Digging For.
There is a place and my heart will know no rest till I get there, I'd get there.
There is a void only you can fill and heal, I'll wait on you, wait on you.`,youtubeId:"3GaYno7N35I?si=V4X_9-P4oSCwRv-Z"},{id:34,order:34,categoryOrder:6,category:"Jesus Songs",title:"Love therapy",artist:"Judah Olorunmaiye",lyrics:`Broken world of sin and pain and hate
Fallen world of hurts and griefs and fear.
Souls and minds in shackles of oppressions
Bones and flesh are waiting for redemption.

Chorus:
It's in you...Jesus it's in you.
It's in you ..Jesus it's in you.
All I need, For my rest
Jesus it’s in you,
You're my life, you're my strength.
Jesus it's in you

Bridge:
Your love is the therapy we need.
Your grace is the medicine that heals.
Your word is the light that sets me free.
Your love is the therapy I need.

All I need, for my rest
Jesus it’s in you,
You're my life, you're my strength.
Jesus it's in you 4x`,youtubeId:"mYG4j36R38M?si=w_gWJG8-rRi9pTRs"},{id:35,order:35,categoryOrder:1,category:"Spirit Songs",title:"Breathe (Come Alive To You)",artist:"Judah Olorunmaiye",lyrics:`Verse 1:
It's been a while I felt the fire
My soul is cold, I lost desire.
I think my heart will need revival
Need to come alive again.
Holy Spirit you're my helper
You never left; I want you closer
Stretch your hands and draw me nearer
Till I come alive to you.

Chorus.
Oh oh breath of heaven
Breath, breathe life into me,
Blow, blow grace upon me.
Till I come alive to you....

Verse 2
I want the flames upon my altar
I want the zeal that burns forever
I want the faith that never staggers
Need to come alive again.
Holy Spirit you're my teacher
Show me the way to life and power
Renew my mind and make me purer
Till I come alive in you....`,youtubeId:"4fk9-5ugY2k?si=42A_zZbbnz1j2Myz"},{id:36,order:36,categoryOrder:2,category:"Spirit Songs",title:"Immersion (I want more)",artist:"Judah Olorunmaiye",lyrics:`Verse 1 I was told by the men of old
Of a move of the Holy Ghost
That conquered entire cities
And I read in the word of God
That the Spirit is the very one
That now lives inside of me.
Some spoke in tongues like we also do
They came to church like me and you.
Yet lived in the fullness of power.
What I have is a little drop
Compared to all that the Spirit pours
I know that this cannot be all

Chorus
I want more
I want more
I want more
Till I'm full and I'm filled.

Outpourings
Outpourings
Outpourings
Until it's overwhelming.

Revival,
Revival,
Revival,
These bones will now live again

Immersion,
Immersion
Immersions
I need a new baptism

Verse 2
I will not settle for the status quo
My heart is longing for the overflow
I'll wait till He pours it again.
I want the signs and the miracles
The demonstration of the Holy Ghost
I'll pray till it happens again.
More than tongues and the chants of songs
Can't be all that He promised us
I'll stay till I'm burning again!
I need to have another Pentecost
The cup I drank wasn't full enough
I'm due for a new baptism.`,youtubeId:"T8hJGUoitnc?si=4C7PEWiWlWwzlxKq"},{id:37,order:37,categoryOrder:3,category:"Spirit Songs",title:"Suddenly",artist:"Judah Olorunmaiye",lyrics:`Verse 1 As we wait for the breath of the Spirit.
As we wait for the wind of His glory.
As we wait, for the blast of His Presence.
As we wait, oh, we wait./2x

Chorus: Suddenly, A sound from Heaven.
Suddenly, I feel the wind.
Suddenly, the waves of Glory
Suddenly, I fly again./2x

Verse 2:
As we wait, our strength is renewed.
As we wait, we are mounting up with wings
As we wait, we will run and not be weary
As we wait, oh, we wait.

Chorus…

Bridge:
A sound from heaven
I feel the wind
The waves of glory
I fly again

Call: A sound from heaven
Rep: Suddenly
Call: I feel the wind
Rep: Suddenly
Call: The waves of the glory
Rep: Suddenly
Call: I fly again
Rep: suddenly ok`,youtubeId:""},{id:38,order:38,categoryOrder:4,category:"Spirit Songs",title:"Send supplies",artist:"Judah Olorunmaiye",lyrics:`Verse 1
Cloven tongues of fire
Mighty Rushing Wind
A sound from Heaven
That's what I need!

Chorus
Fill this place, Dear Holy Ghost
Fill this place, Dear Holy Ghost
Send supplies, oh Holy Ghost
Send supplies oh Holy Ghost.

Verse 2
Prophecy and Visions
Utterance and signs
A move of the Spirit
That's what we need.`,youtubeId:""},{id:39,order:39,categoryOrder:5,category:"Spirit Songs",title:"Dunamis from Above",artist:"Judah Olorunmaiye",lyrics:`Verse 1 Spirit of power, we waiting on you.
Cure every weak heart, strengthen our souls.
We strip the fig leaves; it's your beauty we want
We'll cry and tarry until your glory returns.

Chorus:
Endue me with Dunamis from Above...
And wrap me in Dunamis from on High
I want the Pentecostal power, Revival fire.
Endue me with Dunamis from the Lord

Verse 2:
Clothed with power, covered by Grace
Garments of Glory, Mantles of Might
Robes of Authority, Ephods of Strength.
Dressed up in Virtue, Decorations from God.

Vamp:
I want the Pentecostal power, Revival fire
I want the charismatic power, Revival fire,
Miracle Wonder, working power, Revival fire
Convicting, saving, Healing power, Revival fire.`,youtubeId:""},{id:40,order:40,categoryOrder:6,category:"Spirit Songs",title:"Sights and sounds",artist:"Judah Olorunmaiye",lyrics:`Seeing eyes, hearing ears
The Lord our God has made them all. 2x

Dreams and Visions, Revelations
The Lord our God, he shows them all. 2x

Prophecies, Words of Wisdom.
The Holy Ghost is stirring now 2x

Signs and Wonders, Miracles
The Holy Ghost will work it out. 2x

Chorus:
So, are you ready for the Sounds from the Above?
I'm ready for the Sounds from Above.

Are you ready for the sights from the Lord?
I'm ready for the sights from the Lord.

Are you ready for the Word of the Lord?
I'm ready for the word of the Lord.

Are you ready for the move of the Lord?
I'm ready for the move of the Lord.`,youtubeId:""},{id:41,order:41,categoryOrder:7,category:"Spirit Songs",title:"Drunk in the Holy Ghost",artist:"Judah Olorunmaiye",lyrics:`Verse 1 I see... the invisible
I hear....The inaudible
I touch.... The Intangible
I do...The Impossible.

Chorus 1:
When I am drunk in the Holy Ghost
When I am drunk in the Holy Ghost.
When I am drunk in the Holy Ghost.
When I am drunk in the Holy Ghost.

Verse 2:
I laugh....at the threats of hell
I dance..... in the midst of fear.
I speak.....as an Oracle
I shout...... like a miracle.

Chorus 2:
Under the Influence of the Holy Ghost.
Intoxicated by the Holy Ghost.
I'm getting High on the Holy Ghost.
Yes, I am drunk in the Holy Ghost.`,youtubeId:""},{id:42,order:42,categoryOrder:1,category:"Closing",title:"You laugh so I rest",artist:"Judah Olorunmaiye",lyrics:`
You that laugh at the threat of the nations.
You laugh at the rage of the heathen,
You laugh, you laugh, so I rest.

Kings and rulers are gathered against you.
Got no clue that their scheming will serve you.
You laugh, you laugh so I rest.

You are God and there is no one beside you.
Sovereign Lord all your counsel will come true.
You laugh, you laugh so I rest.

All these mountains will bow down before you.
The oceans will rise to adore you,
You laugh, You laugh so I rest.
You laugh, you laugh so I rest`,youtubeId:"wb8ctnL7xpE?si=ZlNevjvJbNPaAsfq"},{id:43,order:43,categoryOrder:2,category:"Closing",title:"Made for more",artist:"Judah Olorunmaiye",lyrics:`Verse 1
 Learning more and more till I become like Him
Growing more and more till I'm complete in Him
 Yielding more and more until He's formed in me
 Becoming more and more till I do more for Him

Chorus
 Made for More, will never settle for less
 Made by God by the Spirit of Jesus
 Getting more from Heaven's store
 Doing More of the Father's work 
 Becoming More
 Yes I was made for More
 Made for more
 Yes I was made for More

Verse 2
 Getting more and more until I am full of Him
 Loving more and more cause I am ruled by Him
 Giving more and more cause I am blessed in Him
 Becoming more and more in His grace and Glory`,youtubeId:""},{id:44,order:44,categoryOrder:3,category:"Closing",title:"No More Limit",artist:"Judah Olorunmaiye",lyrics:`Verse 1
My territories are enlarging in the name of the Lord, By the power of my God.
I'm overflowing in the blessing and the goodness of God, by the arm of the Lord
Multiplying exponentially in the work of my hands, by the Spirit of God
Breaking records, making history for the Kingdom of God, in the name of the Lord.
In the name of the Lord. 3x

Chorus
There's no more limit,
I'm ready for the best of the best
There's no more boundaries,
The God who made the world holds my hands
There's no more limit
In Christ I'm blessed above and beyond
There's no more boundaries
I've got the Spirit within and upon.

Verse 2
The church is marching and expanding in the cause of the Lord, by the power of God.
We growing, surging in the glory and the favour of God, by the arm of the Lord
Rapid increase, massive progress in the work of the Lord, by the Spirit of God.
Breaking frontiers, changing levels, there's no limit on us, in the name of the Lord.
In the name of the Lord. 3x`,youtubeId:"_ca04Ltv1OI?si=Ib4d3kFRbAc9dEOA"},{id:45,order:45,categoryOrder:4,category:"Closing",title:"Thank you Lord",artist:"Judah Olorunmaiye",lyrics:`Thank you Lord
For the things you've done
Cannot say enough
Cause your love is more than I can (tell)
Cause your love is more than I can (tell) 4x`,youtubeId:"VxE0OrTPFeE?si=y3QT5nBbpmsnyk-Y"}];/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),xc=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch=E.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:i,...s},a)=>E.createElement("svg",{ref:a,...uh,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:xc("lucide",o),...s},[...i.map(([c,y])=>E.createElement(c,y)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=(e,t)=>{const n=E.forwardRef(({className:r,...o},l)=>E.createElement(ch,{ref:l,iconNode:t,className:xc(`lucide-${ah(e)}`,r),...o}));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=ee("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh=ee("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=ee("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=ee("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sc=ee("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ic=ee("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=ee("ListMusic",[["path",{d:"M21 15V6",key:"h1cx4g"}],["path",{d:"M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",key:"8saifv"}],["path",{d:"M12 12H3",key:"18klou"}],["path",{d:"M16 6H3",key:"1wxfjs"}],["path",{d:"M12 18H3",key:"11ftsu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=ee("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=ee("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gi=ee("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cc=ee("Music2",[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ec=ee("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nc=ee("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tc=ee("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vh=ee("Share",[["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["polyline",{points:"16 6 12 2 8 6",key:"m901s6"}],["line",{x1:"12",x2:"12",y1:"2",y2:"15",key:"1p0rca"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=ee("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=ee("SquarePlus",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vi=ee("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ar=ee("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function ea({query:e,onQuery:t,inputRef:n,onEscape:r}){return d.jsxs("div",{className:"flex flex-1 min-w-0 items-center rounded-full border border-stone-300 bg-white dark:border-white/15 dark:bg-stage-elevated focus-within:border-crimson dark:focus-within:border-limepop transition-colors",children:[d.jsx("input",{ref:n,value:e,onChange:o=>t(o.target.value),onKeyDown:o=>{o.key==="Escape"&&r&&r()},placeholder:"Search songs and lyrics",className:"flex-1 min-w-0 bg-transparent px-4 py-1.5 text-sm outline-none placeholder-stone-400 dark:placeholder-cream/40"}),e&&d.jsx("button",{onClick:()=>{var o;t(""),(o=n==null?void 0:n.current)==null||o.focus()},"aria-label":"Clear search",className:"p-1.5 text-stone-500 hover:text-[#14110F] dark:text-cream/60 dark:hover:text-cream shrink-0",children:d.jsx(ar,{size:16})}),d.jsx(Tc,{size:18,className:"mr-3 ml-1 text-stone-500 dark:text-cream/60 shrink-0"})]})}function xh({query:e,onQuery:t,onInstall:n,canInstall:r,onMenu:o,theme:l,onToggleTheme:i}){const s=l==="dark",[a,c]=E.useState(!1),y=E.useRef(null);E.useEffect(()=>{var k;a&&((k=y.current)==null||k.focus())},[a]);const m=()=>{c(!1),t("")},p=a||e.length>0;return d.jsxs("header",{className:"sticky top-0 z-20 bg-paper/95 dark:bg-stage/95 backdrop-blur-sm border-b border-stone-300/70 dark:border-white/10 transition-colors flex items-center gap-2 sm:gap-3 px-2 sm:px-4 h-14",children:[p&&d.jsxs("div",{className:"flex sm:hidden flex-1 items-center gap-2 min-w-0",children:[d.jsx("button",{onClick:m,className:"p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 shrink-0","aria-label":"Close search",children:d.jsx(dh,{size:20})}),d.jsx(ea,{query:e,onQuery:t,inputRef:y,onEscape:m})]}),d.jsxs("div",{className:`${p?"hidden sm:flex":"flex"} flex-1 items-center gap-2 sm:gap-3 min-w-0`,children:[d.jsx("button",{onClick:o,className:"p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 shrink-0","aria-label":"Open menu",children:d.jsx(gh,{size:22})}),d.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[d.jsx("img",{src:"/pwa-192x192.png",alt:"JOLiC",className:"h-7 w-7 rounded-full"}),d.jsx("span",{className:"font-display font-bold tracking-wide text-xl",children:"JOLiC"}),d.jsx("span",{className:"px-1.5 py-0.5 rounded bg-limepop text-[#14110F] font-display text-[11px] font-bold leading-none",children:"5.0"})]}),d.jsx("div",{className:"hidden sm:flex flex-1 min-w-0 justify-center max-w-xl mx-auto",children:d.jsx(ea,{query:e,onQuery:t})}),d.jsxs("div",{className:"flex items-center gap-1 sm:gap-2 ml-auto sm:ml-0 shrink-0",children:[d.jsx("button",{onClick:()=>c(!0),"aria-label":"Search songs and lyrics",className:"sm:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-stone-700 dark:text-cream/85",children:d.jsx(Tc,{size:20})}),d.jsx("button",{onClick:i,"aria-label":s?"Switch to light mode":"Switch to dark mode",title:s?"Light mode":"Dark mode",className:"p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-stone-700 dark:text-cream/85",children:s?d.jsx(Vi,{size:20}):d.jsx(Gi,{size:20})}),r&&d.jsxs("button",{onClick:n,className:"flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#14110F] text-cream dark:bg-limepop dark:text-[#14110F] text-sm font-semibold shrink-0",children:[d.jsx(Sc,{size:16})," ",d.jsx("span",{className:"hidden sm:inline",children:"Install"})]})]})]})]})}const ta=["linear-gradient(135deg, #641216 0%, #1C0708 100%)","linear-gradient(135deg, #432315 0%, #140B07 100%)","linear-gradient(135deg, #54330D 0%, #170F05 100%)","linear-gradient(135deg, #2B3814 0%, #0E1207 100%)","linear-gradient(135deg, #3A181B 0%, #12090A 100%)"];function na({song:e,isFavorite:t,onToggleFavorite:n,onOpen:r}){var a;const o=ta[(e.order-1)%ta.length],l=(a=e.youtubeId)!=null&&a.trim()?`/song-covers/${e.id}.jpg`:null,i=String(e.categoryOrder??e.order).padStart(2,"0"),s=e.scripture?`${e.category} · ${e.scripture}`:e.category;return d.jsxs("article",{className:"group flex flex-col",children:[d.jsxs("button",{onClick:r,className:"relative aspect-video w-full overflow-hidden rounded-xl text-left text-cream ring-1 ring-inset ring-white/10 shadow-sm","aria-label":`Open ${e.title}`,children:[l?d.jsx("img",{src:l,alt:"",loading:"lazy",decoding:"async",className:"absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"}):d.jsx("div",{className:"absolute inset-0 transition-transform duration-300 group-hover:scale-105",style:{background:o}}),l&&d.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/5"}),d.jsx("div",{className:"pointer-events-none absolute inset-2 rounded-t-[2.5rem] rounded-b-lg border border-cream/15"}),d.jsxs("span",{className:"absolute bottom-2.5 right-3 rounded bg-black/80 px-2 py-0.5 font-display text-xs tracking-wider text-limepop",children:["#",i]}),d.jsx("div",{className:"absolute inset-0 flex items-center justify-center px-6 py-4 text-center",children:d.jsx("span",{className:"font-display text-xl sm:text-2xl font-bold uppercase tracking-wide leading-tight line-clamp-3 drop-shadow text-cream",children:e.title})})]}),d.jsxs("div",{className:"flex gap-3 pt-2.5",children:[d.jsxs("div",{className:"flex-1 min-w-0",children:[d.jsx("h3",{className:"font-medium text-sm leading-snug line-clamp-2",children:e.title}),d.jsx("p",{className:"text-xs text-stone-600 dark:text-cream/60 mt-0.5 truncate",children:s})]}),d.jsx("button",{onClick:()=>n(e.id),"aria-label":t?"Remove from favorites":"Add to favorites",className:"self-start p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10",children:d.jsx(Ic,{size:18,className:t?"fill-red-500 text-red-500":"text-stone-500 dark:text-cream/55"})})]})]})}function Sh(e){E.useEffect(()=>{if(!("wakeLock"in navigator))return;let t=null,n=!1;const r=async()=>{try{t=await navigator.wakeLock.request("screen"),n&&t.release().catch(()=>{})}catch(l){console.warn("Wake Lock request failed:",l)}},o=()=>{document.visibilityState==="visible"&&r()};return r(),document.addEventListener("visibilitychange",o),()=>{n=!0,document.removeEventListener("visibilitychange",o),t&&t.release().catch(()=>{})}},[e])}const Lc=E.createContext(null),ra=[...kc].sort((e,t)=>e.order-t.order);function sn(e){var r;if(typeof e!="string")return"";const t=e.trim();if(!t)return"";let n=t;if(/^https?:\/\//i.test(t))try{const o=new URL(t),l=o.hostname.replace(/^www\./i,"").toLowerCase();if(l==="youtu.be")n=o.pathname.split("/").filter(Boolean)[0]||"";else if(l==="youtube.com"||l==="m.youtube.com"||l==="music.youtube.com"||l==="youtube-nocookie.com")n=o.searchParams.get("v")||"",n||(n=((r=o.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/))==null?void 0:r[1])||"");else return""}catch{return""}else n=t.split(/[?&#]/,1)[0].trim();return/^[A-Za-z0-9_-]{11}$/.test(n)?n:""}function jc(){const e=E.useContext(Lc);if(!e)throw new Error("useAudioPlayer must be used within AudioPlayerProvider");return e}function Ih({currentSong:e,isPlaying:t,isReady:n,isOnline:r,progress:o,duration:l,error:i,togglePlay:s,seekTo:a,playNext:c,stopPlayback:y}){const m=!!e;return d.jsxs(d.Fragment,{children:[d.jsx("div",{className:`fixed inset-x-0 bottom-0 z-[60] border-t border-stone-300 bg-paper/95 px-3 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] text-[#14110F] shadow-[0_-8px_24px_rgba(0,0,0,0.18)] backdrop-blur-md transition-transform duration-300 dark:border-white/10 dark:bg-stage/95 dark:text-cream ${m?"translate-y-0":"translate-y-full"}`,"aria-hidden":!m,inert:!m,children:d.jsxs("div",{className:"mx-auto grid max-w-3xl grid-cols-[48px_minmax(0,1fr)_auto_auto_auto] items-center gap-x-2 gap-y-1",children:[d.jsx("div",{id:"yt-audio-engine-slot",className:"h-12 w-12 overflow-hidden rounded-lg bg-black/10 ring-1 ring-black/10 dark:bg-white/10 dark:ring-white/10",children:d.jsx("div",{id:"yt-audio-engine",className:"pointer-events-none h-12 w-12","aria-label":"YouTube audio player"})}),d.jsxs("div",{className:"min-w-0",children:[d.jsx("p",{className:"truncate text-sm font-semibold",children:(e==null?void 0:e.title)||"Select a song"}),d.jsxs("p",{className:"truncate text-xs text-stone-600 dark:text-cream/60",children:[(e==null?void 0:e.artist)||"Audio player",m&&!r?" · Offline":"",m&&r&&!n?" · Loading…":""]})]}),d.jsx("button",{type:"button",onClick:s,disabled:!m||!r||!n,"aria-label":t?"Pause audio":"Play audio",className:"rounded-full p-2 hover:bg-black/5 disabled:opacity-40 dark:hover:bg-white/10",children:t?d.jsx(Ec,{size:20}):d.jsx(Nc,{size:20})}),d.jsx("button",{type:"button",onClick:c,disabled:!m||!r,"aria-label":"Play next song",className:"rounded-full p-2 hover:bg-black/5 disabled:opacity-40 dark:hover:bg-white/10",children:d.jsx(wh,{size:20})}),d.jsx("button",{type:"button",onClick:y,"aria-label":"Close audio player",className:"rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10",children:d.jsx(ar,{size:18})}),d.jsx("input",{type:"range",min:"0",max:l||0,step:"1",value:Math.min(o,l||0),onChange:p=>a(Number(p.target.value)),disabled:!m||!r||!n||!l,"aria-label":"Seek audio",className:"col-span-3 h-1.5 w-full cursor-pointer accent-crimson disabled:cursor-not-allowed dark:accent-limepop"})]})}),i&&d.jsxs("div",{role:"status",className:"fixed bottom-24 left-1/2 z-[70] flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 rounded-lg bg-stage px-4 py-2 text-sm text-cream shadow-lg",children:[d.jsx(ph,{size:16,className:"shrink-0 text-limepop"}),d.jsx("span",{children:i})]})]})}function Ch({children:e}){const[t,n]=E.useState(null),[r,o]=E.useState(!1),[l,i]=E.useState(!1),[s,a]=E.useState(()=>typeof navigator<"u"&&navigator.onLine),[c,y]=E.useState(0),[m,p]=E.useState(0),[k,x]=E.useState(""),[I,M]=E.useState(!1),f=E.useRef(null),u=E.useRef(!1),h=E.useRef(null),g=E.useRef(!1),S=E.useRef(null),N=E.useRef(null),C=E.useRef(null),j=E.useRef(()=>{}),A=E.useCallback(v=>{x(v),C.current&&clearTimeout(C.current),C.current=setTimeout(()=>x(""),3500)},[]);E.useEffect(()=>{const v=()=>{var z;if(navigator.onLine){if((z=window.YT)!=null&&z.Player){M(!0);return}if(!S.current){const F=window.onYouTubeIframeAPIReady,Ye=(...Ue)=>{typeof F=="function"&&F(...Ue),M(!0)};S.current={callback:Ye,previousCallback:F},window.onYouTubeIframeAPIReady=Ye}if(!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const F=document.createElement("script");F.src="https://www.youtube.com/iframe_api",F.async=!0,F.onerror=()=>A("Audio player could not be loaded."),document.head.appendChild(F)}}},T=()=>{a(!0),v()},_=()=>a(!1);return window.addEventListener("online",T),window.addEventListener("offline",_),navigator.onLine&&v(),()=>{window.removeEventListener("online",T),window.removeEventListener("offline",_),S.current&&window.onYouTubeIframeAPIReady===S.current.callback&&(window.onYouTubeIframeAPIReady=S.current.previousCallback),S.current=null}},[A]);const P=E.useCallback(()=>{N.current&&(clearInterval(N.current),N.current=null)},[]),ie=E.useCallback(()=>{P(),N.current=setInterval(()=>{const v=f.current;!v||!u.current||(y(v.getCurrentTime()||0),p(v.getDuration()||0))},500)},[P]),ke=E.useCallback(v=>{const T=sn(v==null?void 0:v.youtubeId);if(!T){A("Audio is not available for this song yet.");return}if(!navigator.onLine){A("Audio playback is unavailable offline.");return}h.current=v,n(v),y(0),p(0),o(!1),g.current=!0;const _=f.current;_&&u.current&&(g.current=!1,_.loadVideoById(T))},[A]),Te=E.useCallback(()=>{const v=h.current;if(!v)return;const T=ra.findIndex(z=>z.id===v.id),_=ra.slice(T+1).find(z=>sn(z.youtubeId));_?ke(_):(h.current=null,n(null),o(!1),y(0),p(0),P())},[ke,P]);j.current=Te,E.useEffect(()=>{var _;if(!I||f.current)return;const v=document.getElementById("yt-audio-engine");if(!v||!((_=window.YT)!=null&&_.Player))return;const T=new window.YT.Player(v,{host:"https://www.youtube-nocookie.com",width:48,height:48,playerVars:{autoplay:0,controls:0,disablekb:1,fs:0,modestbranding:1,playsinline:1,rel:0,origin:window.location.origin},events:{onReady:()=>{u.current=!0,i(!0);const z=h.current;z&&g.current&&(g.current=!1,T.loadVideoById(sn(z.youtubeId)))},onStateChange:z=>{var Ye;const F=(Ye=window.YT)==null?void 0:Ye.PlayerState;F&&(z.data===F.PLAYING?(o(!0),ie()):z.data===F.PAUSED?(o(!1),P()):z.data===F.ENDED&&(o(!1),P(),j.current()))},onError:z=>{g.current=!1,h.current=null,n(null),o(!1),y(0),p(0),P(),A({2:"This YouTube video ID is invalid.",5:"YouTube could not play this video in the embedded player.",100:"This YouTube video is unavailable or private.",101:"The owner does not allow this video to play in the app.",150:"The owner does not allow this video to play in the app.",153:"YouTube could not verify the app. Check the site’s embed settings."}[z.data]||`YouTube could not play this track (error ${z.data}).`)}}});f.current=T},[I,A,ie,P]);const ot=E.useCallback(()=>{const v=f.current;!v||!u.current||!h.current||!s||(r?v.pauseVideo():v.playVideo())},[s,r]),O=E.useCallback(v=>{const T=f.current;!T||!u.current||!Number.isFinite(v)||(T.seekTo(v,!0),y(v))},[]),b=E.useCallback(()=>{g.current=!1,h.current=null,f.current&&u.current&&f.current.stopVideo(),P(),n(null),o(!1),y(0),p(0)},[P]);E.useEffect(()=>()=>{P(),C.current&&clearTimeout(C.current),f.current&&f.current.destroy(),f.current=null,u.current=!1;const v=document.getElementById("yt-audio-engine-slot");if(v){const T=document.createElement("div");T.id="yt-audio-engine",T.className="pointer-events-none h-12 w-12",T.setAttribute("aria-label","YouTube audio player"),v.replaceChildren(T)}},[P]);const D={currentSong:t,isPlaying:r,isReady:l,isOnline:s,progress:c,duration:m,playSong:ke,togglePlay:ot,seekTo:O,playNext:Te};return d.jsxs(Lc.Provider,{value:D,children:[e,d.jsx(Ih,{currentSong:t,isPlaying:r,isReady:l,isOnline:s,progress:c,duration:m,error:k,togglePlay:ot,seekTo:O,playNext:Te,stopPlayback:b})]})}const oa=["text-sm","text-base","text-lg","text-xl","text-2xl"],Eh=/^\[?\s*(chorus(?:\s*\d+)?|bridge|rap(?:\s*\d+)?|verse(?:\s*\d+)?|stanza(?:\s*\d+)?|vamp|end|closing)\s*(?:[:;.]|\.{2,})?\s*(.*)$/i;function la(e){return e.replace(/\s+/g," ").trim().replace(/\b\w/g,t=>t.toUpperCase())}function Nh(e){return e.split(/\n\s*\n/).map(t=>{const n=t.trim().split(`
`).map(i=>i.trim()),r=n[0]||"";let o=null;const l=r.match(Eh);if(l){const[,i,s]=l,a=i.toLowerCase(),c=s.trim().replace(/\]$/,"").trim();a==="closing"?(o=c?`Closing · ${c}`:"Closing",n.length>1&&n.shift()):!c&&n.length===1?o=la(i):(o=la(i),c?n[0]=c:n.shift())}else/^(call|say)\s*:/i.test(r)&&(o="Call & Response");return{label:o,lines:n}})}function Th({song:e,index:t,total:n,theme:r,onToggleTheme:o,onPrev:l,onNext:i,onClose:s,isAudioActive:a}){const[c,y]=E.useState(2),m=E.useRef(null),p=r==="dark",{currentSong:k,isPlaying:x,isOnline:I,playSong:M,togglePlay:f}=jc(),u=(k==null?void 0:k.id)===e.id,h=!!sn(e.youtubeId)&&I;return Sh(!0),E.useEffect(()=>{m.current&&(m.current.scrollTop=0)},[e.id]),E.useEffect(()=>{const g=S=>{S.key==="Escape"?s():S.key==="ArrowLeft"&&t>0?l():S.key==="ArrowRight"&&t<n-1&&i()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[t,n,l,i,s]),d.jsxs("div",{className:`fixed inset-0 z-50 bg-paper text-[#14110F] dark:bg-stage-elevated dark:text-cream flex flex-col transition-colors ${a?"pb-24":""}`,children:[d.jsxs("div",{className:"flex items-center justify-between px-4 py-3 border-b border-stone-300/80 dark:border-white/10",children:[d.jsx("button",{onClick:s,"aria-label":"Close",className:"p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10",children:d.jsx(ar,{size:22})}),d.jsxs("div",{className:"text-center min-w-0 px-2",children:[d.jsx("p",{className:"truncate font-display text-lg tracking-wide uppercase font-bold",children:e.title}),d.jsxs("p",{className:"truncate text-xs text-stone-600 dark:text-cream/60",children:[e.category,e.scripture?` · ${e.scripture}`:""," · ",t+1," of"," ",n]})]}),d.jsxs("div",{className:"flex items-center gap-1",children:[d.jsx("button",{onClick:o,"aria-label":p?"Switch to light mode":"Switch to dark mode",className:"p-1.5 rounded bg-paper-card hover:bg-stone-300/80 dark:bg-white/10 dark:hover:bg-white/20",children:p?d.jsx(Vi,{size:16}):d.jsx(Gi,{size:16})}),d.jsx("button",{onClick:()=>y(g=>Math.max(0,g-1)),className:"px-2 py-1 rounded bg-paper-card hover:bg-stone-300/80 dark:bg-white/10 dark:hover:bg-white/20 text-sm","aria-label":"Smaller text",children:"A-"}),d.jsx("button",{onClick:()=>y(g=>Math.min(oa.length-1,g+1)),className:"px-2 py-1 rounded bg-paper-card hover:bg-stone-300/80 dark:bg-white/10 dark:hover:bg-white/20 text-base","aria-label":"Larger text",children:"A+"})]})]}),d.jsx("main",{ref:m,className:`flex-1 overflow-y-auto px-6 py-6 ${oa[c]} leading-relaxed`,children:Nh(e.lyrics).map((g,S)=>d.jsxs("section",{className:"mb-6",children:[g.label&&d.jsx("p",{className:"font-display text-xs uppercase tracking-[0.18em] font-bold text-crimson dark:text-limepop mb-1",children:g.label}),g.lines.map((N,C)=>d.jsx("p",{children:N},C))]},S))}),d.jsxs("div",{className:"flex items-center justify-between gap-2 px-4 py-3 border-t border-stone-300/80 dark:border-white/10",children:[d.jsxs("button",{onClick:l,disabled:t===0,className:"flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30",children:[d.jsx(fh,{size:20})," Prev"]}),d.jsxs("button",{onClick:i,disabled:t===n-1,className:"flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30",children:["Next ",d.jsx(hh,{size:20})]}),d.jsxs("button",{type:"button",onClick:()=>u?f():M(e),disabled:!h,"aria-label":I?sn(e.youtubeId)?u&&x?"Pause song":"Play song":"Audio is not available for this song":"Audio unavailable offline",className:"flex items-center gap-2 rounded-lg bg-crimson px-3 py-2 text-sm font-semibold text-cream hover:bg-crimson-deep disabled:cursor-not-allowed disabled:opacity-45 dark:bg-limepop dark:text-[#14110F] dark:hover:bg-limepop/80",children:[u&&x?d.jsx(Ec,{size:17}):d.jsx(Nc,{size:17}),d.jsx("span",{children:I?sn(e.youtubeId)?u&&x?"Pause":"Play":"Add YouTube ID":"Offline"})]})]})]})}function Lh({isIOS:e,onInstall:t,onClose:n}){return E.useEffect(()=>{const r=o=>{o.key==="Escape"&&n()};return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[n]),d.jsx("div",{className:"fixed inset-0 z-50 bg-black/55 dark:bg-black/75 flex items-end sm:items-center justify-center p-4",onClick:n,children:d.jsxs("div",{className:"w-full max-w-sm rounded-xl bg-paper text-[#14110F] dark:bg-stage-elevated dark:text-cream border border-stone-300 dark:border-white/15 p-5",onClick:r=>r.stopPropagation(),children:[d.jsx("h2",{className:"font-display text-xl font-bold tracking-wide uppercase mb-2",children:"Install JOLiC 5.0"}),d.jsx("p",{className:"text-sm text-stone-600 dark:text-cream/70 mb-4",children:"Add the lyrics to your home screen for offline use during the concert."}),e?d.jsxs(d.Fragment,{children:[d.jsxs("ol",{className:"space-y-2.5 text-sm text-stone-700 dark:text-cream/85 mb-5",children:[d.jsxs("li",{className:"flex items-center gap-2.5",children:[d.jsx("span",{className:"inline-flex h-6 w-6 items-center justify-center rounded-full bg-paper-card dark:bg-white/10 text-xs font-bold shrink-0",children:"1"}),d.jsxs("span",{className:"flex items-center gap-1.5 flex-wrap",children:["Tap the ",d.jsx(vh,{size:16,className:"inline text-crimson dark:text-limepop"})," ",d.jsx("strong",{children:"Share"})," button in Safari"]})]}),d.jsxs("li",{className:"flex items-center gap-2.5",children:[d.jsx("span",{className:"inline-flex h-6 w-6 items-center justify-center rounded-full bg-paper-card dark:bg-white/10 text-xs font-bold shrink-0",children:"2"}),d.jsxs("span",{className:"flex items-center gap-1.5 flex-wrap",children:["Choose ",d.jsx(kh,{size:16,className:"inline text-crimson dark:text-limepop"})," ",d.jsx("strong",{children:"Add to Home Screen"})]})]})]}),d.jsx("div",{className:"flex justify-end",children:d.jsx("button",{onClick:n,className:"px-4 py-2 rounded-full bg-limepop text-[#14110F] text-sm font-semibold",children:"Got it"})})]}):d.jsxs("div",{className:"flex gap-2 justify-end",children:[d.jsx("button",{onClick:n,className:"px-4 py-2 text-sm text-stone-600 dark:text-cream/65",children:"Not now"}),d.jsx("button",{onClick:t,className:"px-4 py-2 rounded-full bg-limepop text-[#14110F] text-sm font-semibold",children:"Install"})]})]})})}function jh({totalTracks:e,onOpenFlier:t}){return d.jsxs("section",{className:"mx-4 mt-4 mb-5 rounded-2xl stage-hero border border-stone-300/80 dark:border-crimson/40 p-4 sm:p-6 transition-colors overflow-hidden",children:[d.jsxs("div",{className:"flex items-start justify-between gap-4",children:[d.jsxs("div",{className:"min-w-0 flex-1",children:[d.jsx("div",{className:"flex flex-wrap items-center gap-2",children:d.jsx("span",{className:"text-[11px] uppercase tracking-[0.2em] font-semibold text-crimson dark:text-amber-300/90",children:"Judah Olorunmaiye · Live in Concert"})}),d.jsxs("div",{className:"mt-1.5 flex items-baseline gap-2.5",children:[d.jsx("h1",{className:"font-display text-4xl sm:text-5xl font-bold tracking-tight uppercase leading-none text-[#14110F] dark:text-cream",children:"JOLiC"}),d.jsx("span",{className:"inline-flex items-center px-2 py-0.5 rounded bg-[#14110F] text-cream dark:bg-black dark:text-cream border border-cream/20 font-display text-lg sm:text-xl font-bold leading-none",children:"5.0"})]}),d.jsxs("p",{className:"mt-2 text-xs sm:text-sm text-stone-700 dark:text-cream/80 leading-snug",children:["Compelling Consecration, Provoking Repentance · ",d.jsx("em",{className:"font-medium text-[#14110F] dark:text-cream",children:"Inspiring Worship"})]})]}),d.jsxs("button",{onClick:t,"aria-label":"View event flier",className:"group relative shrink-0 w-16 sm:w-20 aspect-[4/5] rounded-t-full rounded-b-lg overflow-hidden border-2 border-[#14110F]/20 dark:border-cream/35 shadow-lg hover:scale-[1.03] transition-transform",children:[d.jsx("img",{src:"/flier.jpg",alt:"JOLiC 5.0 flier preview",className:"w-full h-full object-cover"}),d.jsx("span",{className:"absolute inset-x-0 bottom-0 bg-black/75 text-cream text-[10px] font-medium py-0.5 flex items-center justify-center gap-1"})]})]}),d.jsx("div",{className:"mt-4 flex flex-wrap items-stretch gap-2",children:d.jsxs("div",{className:"flex items-stretch gap-1.5",children:[d.jsx("span",{className:"inline-flex items-center px-2.5 py-1 rounded-md bg-white/90 dark:bg-cream text-[#14110F] font-display text-sm sm:text-base font-bold tracking-wide uppercase shadow-sm",children:"DEC 13"}),d.jsx("span",{className:"inline-flex items-center px-3 py-1 rounded-md bg-limepop text-[#14110F] font-display text-sm sm:text-base font-bold tracking-wide uppercase shadow-sm",children:"ILE IFE"}),d.jsxs("span",{className:"inline-flex items-center px-2.5 py-1 rounded-md bg-[#14110F] text-cream dark:bg-black/80 border border-white/15 font-display text-xs sm:text-sm font-medium tracking-wider uppercase",children:[e," Tracks"]})]})})]})}const Ph={setlist:mh,all:Cc,favorites:Ic};function _h({filters:e,activeFilter:t,favoritesCount:n,totalTracks:r,canInstall:o,theme:l,onToggleTheme:i,onSelectFilter:s,onOpenFlier:a,onInstall:c,onClose:y}){const m=l==="dark";return E.useEffect(()=>{const p=k=>{k.key==="Escape"&&y()};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[y]),d.jsx("div",{className:"fixed inset-0 z-40 bg-black/55 dark:bg-black/75 flex",onClick:y,children:d.jsxs("aside",{className:"w-72 max-w-[85vw] h-full bg-paper text-[#14110F] dark:bg-stage-elevated dark:text-cream border-r border-stone-300 dark:border-white/10 flex flex-col p-4",onClick:p=>p.stopPropagation(),"aria-label":"Navigation menu",children:[d.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-stone-300/80 dark:border-white/10",children:[d.jsxs("div",{className:"flex items-center gap-2.5",children:[d.jsx("img",{src:"/pwa-192x192.png",alt:"JOLiC",className:"h-8 w-8 rounded-full"}),d.jsxs("div",{children:[d.jsx("p",{className:"font-display text-lg font-bold leading-tight tracking-wide",children:"JOLiC 5.0"}),d.jsx("p",{className:"text-xs text-stone-600 dark:text-cream/60",children:"Official Lyrics App"})]})]}),d.jsx("button",{onClick:y,"aria-label":"Close menu",className:"p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10",children:d.jsx(ar,{size:20})})]}),d.jsx("nav",{className:"mt-4 flex flex-col gap-1",children:e.map(p=>{const k=Ph[p.id]||Cc,x=t===p.id;return d.jsxs("button",{onClick:()=>{s(p.id),y()},className:`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition ${x?"bg-[#14110F] text-cream dark:bg-limepop dark:text-[#14110F] font-semibold":"text-stone-700 hover:bg-black/5 dark:text-cream/85 dark:hover:bg-white/10"}`,children:[d.jsxs("span",{className:"flex items-center gap-3",children:[d.jsx(k,{size:18}),p.label]}),p.id==="favorites"&&d.jsx("span",{className:`text-xs px-2 py-0.5 rounded-full ${x?"bg-white/20 text-cream dark:bg-black/15 dark:text-[#14110F]":"bg-paper-card text-stone-600 dark:bg-white/10 dark:text-cream/60"}`,children:n})]},p.id)})}),d.jsx("div",{className:"mt-4 pt-4 border-t border-stone-300/80 dark:border-white/10 flex flex-col gap-1",children:d.jsxs("button",{onClick:i,className:"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-stone-700 hover:bg-black/5 dark:text-cream/85 dark:hover:bg-white/10 transition",children:[m?d.jsx(Vi,{size:18}):d.jsx(Gi,{size:18}),m?"Switch to Light Mode":"Switch to Dark Mode"]})}),o&&d.jsxs("button",{onClick:()=>{y(),c()},className:"mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-limepop text-[#14110F] text-sm font-semibold",children:[d.jsx(Sc,{size:16})," Install for Offline Use"]}),d.jsxs("div",{className:"mt-auto pt-4 border-t border-stone-300/80 dark:border-white/10 text-xs text-stone-600 dark:text-cream/60 space-y-1.5",children:[d.jsx("p",{className:"font-semibold text-[#14110F] dark:text-cream",children:"Judah Olorunmaiye · JOLiC 5.0"}),d.jsx("p",{className:"italic",children:"Compelling Consecration, Provoking Repentance, Inspiring Worship"}),d.jsxs("p",{className:"flex items-start gap-1.5 pt-1",children:[d.jsx(yh,{size:13,className:"text-crimson dark:text-limepop shrink-0 mt-0.5"}),d.jsx("span",{children:"Lambua Estate, Beside MRS Filling Station, Ife-Ibadan Expressway, Ile-Ife"})]}),d.jsxs("p",{className:"font-medium text-[#14110F] dark:text-cream/80",children:["DEC 13 · ILE IFE · ",r," tracks"]})]})]})})}function Oh({onClose:e}){return E.useEffect(()=>{const t=n=>{n.key==="Escape"&&e()};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[e]),d.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",onClick:e,children:d.jsxs("div",{className:"relative w-full max-w-md rounded-2xl overflow-hidden bg-stage-elevated border border-cream/15 shadow-2xl",onClick:t=>t.stopPropagation(),children:[d.jsx("button",{onClick:e,"aria-label":"Close flier",className:"absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-cream hover:bg-black",children:d.jsx(ar,{size:20})}),d.jsx("img",{src:"/flier.jpg",alt:"JOLiC 5.0 Official Event Flier — Dec 13, Ile-Ife",className:"w-full max-h-[75vh] object-contain bg-stage"}),d.jsx("div",{className:"p-4 flex flex-wrap items-center justify-between gap-2 bg-stage text-cream border-t border-white/10",children:d.jsx("div",{className:"flex items-start gap-2 text-xs text-cream/80 min-w-0 flex-1"})})]})})}var uo={},zh=()=>{window.va||(window.va=function(...t){window.vaq||(window.vaq=[]),window.vaq.push(t)})},Rh="@vercel/analytics",Mh="2.0.1";function Pc(){return typeof window<"u"}function _c(){try{const e="production"}catch{}return"production"}function Fh(e="auto"){if(e==="auto"){window.vam=_c();return}window.vam=e}function Hh(){return(Pc()?window.vam:_c())||"production"}function Ji(){return Hh()==="development"}function Ah(e){return e.scriptSrc?qt(e.scriptSrc):Ji()?"https://va.vercel-scripts.com/v1/script.debug.js":e.basePath?qt(`${e.basePath}/insights/script.js`):"/_vercel/insights/script.js"}function Dh(e,t){var n;let r=e;if(t)try{r={...(n=JSON.parse(t))==null?void 0:n.analytics,...e}}catch{}Fh(r.mode);const o={sdkn:Rh+(r.framework?`/${r.framework}`:""),sdkv:Mh};return r.disableAutoTrack&&(o.disableAutoTrack="1"),r.viewEndpoint&&(o.viewEndpoint=qt(r.viewEndpoint)),r.eventEndpoint&&(o.eventEndpoint=qt(r.eventEndpoint)),r.sessionEndpoint&&(o.sessionEndpoint=qt(r.sessionEndpoint)),Ji()&&r.debug===!1&&(o.debug="false"),r.dsn&&(o.dsn=r.dsn),r.endpoint?o.endpoint=r.endpoint:r.basePath&&(o.endpoint=qt(`${r.basePath}/insights`)),{beforeSend:r.beforeSend,src:Ah(r),dataset:o}}function qt(e){return e.startsWith("http://")||e.startsWith("https://")||e.startsWith("/")?e:`/${e}`}function bh(e={debug:!0},t){var n;if(!Pc())return;const{beforeSend:r,src:o,dataset:l}=Dh(e,t);if(zh(),r&&((n=window.va)==null||n.call(window,"beforeSend",r)),document.head.querySelector(`script[src*="${o}"]`))return;const i=document.createElement("script");i.src=o;for(const[s,a]of Object.entries(l))i.dataset[s]=a;i.defer=!0,i.onerror=()=>{const s=Ji()?"Please check if any ad blockers are enabled and try again.":"Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";console.log(`[Vercel Web Analytics] Failed to load script from ${o}. ${s}`)},document.head.appendChild(i)}function Yh({route:e,path:t}){var n;(n=window.va)==null||n.call(window,"pageview",{route:e,path:t})}function Gh(){if(!(typeof process>"u"||typeof uo>"u"))return uo.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH}function Vh(){if(!(typeof process>"u"||typeof uo>"u"))return uo.REACT_APP_VERCEL_OBSERVABILITY_CLIENT_CONFIG}function Jh(e){return E.useEffect(()=>{var t;e.beforeSend&&((t=window.va)==null||t.call(window,"beforeSend",e.beforeSend))},[e.beforeSend]),E.useEffect(()=>{bh({framework:e.framework||"react",basePath:e.basePath??Gh(),...e.route!==void 0&&{disableAutoTrack:!0},...e},e.configString??Vh())},[]),E.useEffect(()=>{e.route&&e.path&&Yh({route:e.route,path:e.path})},[e.route,e.path]),null}const ia="jolic-favorites",sa="jolic-theme",Oc=[{id:"setlist",label:"Setlist Order"},{id:"all",label:"All (A–Z)"},{id:"favorites",label:"Favorites"}],Bh=()=>typeof navigator>"u"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Wh=()=>typeof window>"u"?!1:window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0,Pn=[...kc].sort((e,t)=>e.order-t.order),co=[];for(const e of Pn){const t=co.find(n=>n.id===e.category);t?t.count+=1:co.push({id:e.category,label:e.category,count:1})}const Uh=[...Oc,...co];function $h(){const{currentSong:e}=jc(),[t,n]=E.useState(""),[r,o]=E.useState("setlist"),[l,i]=E.useState(()=>{try{return localStorage.getItem(sa)||"dark"}catch{return"dark"}}),[s,a]=E.useState(()=>{try{return new Set(JSON.parse(localStorage.getItem(ia))||[])}catch{return new Set}}),[c,y]=E.useState(null),[m,p]=E.useState(!1),[k,x]=E.useState(!1),[I,M]=E.useState(!1),[f,u]=E.useState(null),[h,g]=E.useState(Wh),S=E.useRef(0),N=E.useRef(!1);E.useEffect(()=>{localStorage.setItem(sa,l);const O=l==="dark";document.documentElement.classList.toggle("dark",O);const b=document.querySelector('meta[name="theme-color"]');b&&b.setAttribute("content",O?"#0d0a09":"#f6f4ea")},[l]),E.useEffect(()=>{localStorage.setItem(ia,JSON.stringify([...s]))},[s]),E.useEffect(()=>{const O=D=>{D.preventDefault(),u(D)},b=()=>{u(null),g(!0),p(!1)};return window.addEventListener("beforeinstallprompt",O),window.addEventListener("appinstalled",b),()=>{window.removeEventListener("beforeinstallprompt",O),window.removeEventListener("appinstalled",b)}},[]),E.useEffect(()=>{c===null&&N.current&&window.scrollTo(0,S.current),N.current=c!==null},[c]);const C=E.useMemo(()=>{const O=t.trim().toLowerCase();let b=r==="all"?[...Pn].sort((D,v)=>D.title.localeCompare(v.title)):Pn;return r==="favorites"?b=b.filter(D=>s.has(D.id)):r!=="setlist"&&r!=="all"&&(b=b.filter(D=>D.category===r)),O&&(b=b.filter(D=>D.title.toLowerCase().includes(O)||D.lyrics.toLowerCase().includes(O)||D.category.toLowerCase().includes(O)||D.scripture&&D.scripture.toLowerCase().includes(O))),b},[t,r,s]),j=E.useMemo(()=>{if(r==="all"||r==="favorites")return null;const O=[],b=new Map;return C.forEach((D,v)=>{let T=b.get(D.category);T||(T={category:D.category,items:[]},b.set(D.category,T),O.push(T)),T.items.push({song:D,idx:v})}),O},[C,r]),A=O=>a(b=>{const D=new Set(b);return D.has(O)?D.delete(O):D.add(O),D}),P=O=>{S.current=window.scrollY,y(O)},ie=async()=>{f&&(f.prompt(),await f.userChoice,u(null)),p(!1)},ke=()=>i(O=>O==="dark"?"light":"dark"),Te=!h&&!f&&Bh(),ot=!h&&(!!f||Te);return d.jsxs("div",{className:`min-h-screen bg-paper text-[#14110F] dark:bg-stage dark:text-cream transition-colors ${e?"pb-24":""}`,children:[d.jsx(xh,{query:t,onQuery:n,canInstall:ot,onInstall:()=>p(!0),onMenu:()=>x(!0),theme:l,onToggleTheme:ke}),d.jsx(jh,{totalTracks:Pn.length,onOpenFlier:()=>M(!0)}),d.jsx("div",{className:"sticky top-14 z-10 flex gap-2 px-4 py-3 bg-paper/95 dark:bg-stage/95 backdrop-blur-sm transition-colors overflow-x-auto no-scrollbar",children:Uh.map(O=>d.jsx("button",{onClick:()=>o(O.id),className:`px-3.5 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${r===O.id?"bg-[#14110F] text-cream dark:bg-limepop dark:text-[#14110F] font-semibold":"bg-paper-card text-[#14110F] hover:bg-stone-300/80 dark:bg-white/10 dark:text-cream/85 dark:hover:bg-white/15"}`,children:O.label},O.id))}),C.length===0?d.jsx("p",{className:"px-4 py-8 text-stone-500 dark:text-cream/50",children:"No songs match."}):j?d.jsx("div",{className:"space-y-8 px-4 pb-10",children:j.map(O=>d.jsxs("section",{children:[d.jsxs("div",{className:"flex items-baseline justify-between gap-3 pb-3 mb-4 border-b border-stone-300/80 dark:border-white/10",children:[d.jsx("h2",{className:"font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#14110F] dark:text-cream",children:O.category}),d.jsxs("span",{className:"text-xs font-medium uppercase tracking-wider text-crimson dark:text-limepop shrink-0",children:[O.items.length," ",O.items.length===1?"song":"songs"]})]}),d.jsx("ul",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-6",children:O.items.map(({song:b,idx:D})=>d.jsx("li",{className:"list-none",children:d.jsx(na,{song:b,isFavorite:s.has(b.id),onToggleFavorite:A,onOpen:()=>P(D)})},b.id))})]},O.category))}):d.jsx("ul",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-6 px-4 pb-10",children:C.map((O,b)=>d.jsx("li",{className:"list-none",children:d.jsx(na,{song:O,isFavorite:s.has(O.id),onToggleFavorite:A,onOpen:()=>P(b)})},O.id))}),c!==null&&C[c]&&d.jsx(Th,{song:C[c],isAudioActive:!!e,index:c,total:C.length,theme:l,onToggleTheme:ke,onPrev:()=>y(O=>Math.max(0,O-1)),onNext:()=>y(O=>Math.min(C.length-1,O+1)),onClose:()=>y(null)}),k&&d.jsx(_h,{filters:Oc,categories:co,activeFilter:r,favoritesCount:s.size,totalTracks:Pn.length,canInstall:ot,theme:l,onToggleTheme:ke,onSelectFilter:o,onOpenFlier:()=>M(!0),onInstall:()=>p(!0),onClose:()=>x(!1)}),I&&d.jsx(Oh,{onClose:()=>M(!1)}),m&&d.jsx(Lh,{isIOS:Te,onInstall:ie,onClose:()=>p(!1)}),d.jsx(Jh,{})]})}if("serviceWorker"in navigator){let e=!!navigator.serviceWorker.controller,t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!e){e=!0;return}t||(t=!0,window.location.reload())})}tl.createRoot(document.getElementById("root")).render(d.jsx(Qc.StrictMode,{children:d.jsx(Ch,{children:d.jsx($h,{})})}));
