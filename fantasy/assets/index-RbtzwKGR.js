(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const B of document.querySelectorAll('link[rel="modulepreload"]'))y(B);new MutationObserver(B=>{for(const N of B)if(N.type==="childList")for(const D of N.addedNodes)D.tagName==="LINK"&&D.rel==="modulepreload"&&y(D)}).observe(document,{childList:!0,subtree:!0});function d(B){const N={};return B.integrity&&(N.integrity=B.integrity),B.referrerPolicy&&(N.referrerPolicy=B.referrerPolicy),B.crossOrigin==="use-credentials"?N.credentials="include":B.crossOrigin==="anonymous"?N.credentials="omit":N.credentials="same-origin",N}function y(B){if(B.ep)return;B.ep=!0;const N=d(B);fetch(B.href,N)}})();var Ar={exports:{}},Sa={},jr={exports:{}},_={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mh;function sc(){if(Mh)return _;Mh=1;var i=Symbol.for("react.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),D=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),E=Symbol.for("react.suspense"),C=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),J=Symbol.iterator;function W(p){return p===null||typeof p!="object"?null:(p=J&&p[J]||p["@@iterator"],typeof p=="function"?p:null)}var oe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},le=Object.assign,ee={};function z(p,b,Y){this.props=p,this.context=b,this.refs=ee,this.updater=Y||oe}z.prototype.isReactComponent={},z.prototype.setState=function(p,b){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,b,"setState")},z.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function we(){}we.prototype=z.prototype;function fn(p,b,Y){this.props=p,this.context=b,this.refs=ee,this.updater=Y||oe}var nn=fn.prototype=new we;nn.constructor=fn,le(nn,z.prototype),nn.isPureReactComponent=!0;var Se=Array.isArray,tn=Object.prototype.hasOwnProperty,Le={current:null},je={key:!0,ref:!0,__self:!0,__source:!0};function Ue(p,b,Y){var U,V={},Q=null,ne=null;if(b!=null)for(U in b.ref!==void 0&&(ne=b.ref),b.key!==void 0&&(Q=""+b.key),b)tn.call(b,U)&&!je.hasOwnProperty(U)&&(V[U]=b[U]);var Z=arguments.length-2;if(Z===1)V.children=Y;else if(1<Z){for(var re=Array(Z),Je=0;Je<Z;Je++)re[Je]=arguments[Je+2];V.children=re}if(p&&p.defaultProps)for(U in Z=p.defaultProps,Z)V[U]===void 0&&(V[U]=Z[U]);return{$$typeof:i,type:p,key:Q,ref:ne,props:V,_owner:Le.current}}function An(p,b){return{$$typeof:i,type:p.type,key:b,ref:p.ref,props:p.props,_owner:p._owner}}function vn(p){return typeof p=="object"&&p!==null&&p.$$typeof===i}function et(p){var b={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(Y){return b[Y]})}var pn=/\/+/g;function We(p,b){return typeof p=="object"&&p!==null&&p.key!=null?et(""+p.key):b.toString(36)}function an(p,b,Y,U,V){var Q=typeof p;(Q==="undefined"||Q==="boolean")&&(p=null);var ne=!1;if(p===null)ne=!0;else switch(Q){case"string":case"number":ne=!0;break;case"object":switch(p.$$typeof){case i:case c:ne=!0}}if(ne)return ne=p,V=V(ne),p=U===""?"."+We(ne,0):U,Se(V)?(Y="",p!=null&&(Y=p.replace(pn,"$&/")+"/"),an(V,b,Y,"",function(Je){return Je})):V!=null&&(vn(V)&&(V=An(V,Y+(!V.key||ne&&ne.key===V.key?"":(""+V.key).replace(pn,"$&/")+"/")+p)),b.push(V)),1;if(ne=0,U=U===""?".":U+":",Se(p))for(var Z=0;Z<p.length;Z++){Q=p[Z];var re=U+We(Q,Z);ne+=an(Q,b,Y,re,V)}else if(re=W(p),typeof re=="function")for(p=re.call(p),Z=0;!(Q=p.next()).done;)Q=Q.value,re=U+We(Q,Z++),ne+=an(Q,b,Y,re,V);else if(Q==="object")throw b=String(p),Error("Objects are not valid as a React child (found: "+(b==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return ne}function mn(p,b,Y){if(p==null)return p;var U=[],V=0;return an(p,U,"","",function(Q){return b.call(Y,Q,V++)}),U}function Re(p){if(p._status===-1){var b=p._result;b=b(),b.then(function(Y){(p._status===0||p._status===-1)&&(p._status=1,p._result=Y)},function(Y){(p._status===0||p._status===-1)&&(p._status=2,p._result=Y)}),p._status===-1&&(p._status=0,p._result=b)}if(p._status===1)return p._result.default;throw p._result}var ue={current:null},x={transition:null},F={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:x,ReactCurrentOwner:Le};function P(){throw Error("act(...) is not supported in production builds of React.")}return _.Children={map:mn,forEach:function(p,b,Y){mn(p,function(){b.apply(this,arguments)},Y)},count:function(p){var b=0;return mn(p,function(){b++}),b},toArray:function(p){return mn(p,function(b){return b})||[]},only:function(p){if(!vn(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},_.Component=z,_.Fragment=d,_.Profiler=B,_.PureComponent=fn,_.StrictMode=y,_.Suspense=E,_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,_.act=P,_.cloneElement=function(p,b,Y){if(p==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+p+".");var U=le({},p.props),V=p.key,Q=p.ref,ne=p._owner;if(b!=null){if(b.ref!==void 0&&(Q=b.ref,ne=Le.current),b.key!==void 0&&(V=""+b.key),p.type&&p.type.defaultProps)var Z=p.type.defaultProps;for(re in b)tn.call(b,re)&&!je.hasOwnProperty(re)&&(U[re]=b[re]===void 0&&Z!==void 0?Z[re]:b[re])}var re=arguments.length-2;if(re===1)U.children=Y;else if(1<re){Z=Array(re);for(var Je=0;Je<re;Je++)Z[Je]=arguments[Je+2];U.children=Z}return{$$typeof:i,type:p.type,key:V,ref:Q,props:U,_owner:ne}},_.createContext=function(p){return p={$$typeof:D,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},p.Provider={$$typeof:N,_context:p},p.Consumer=p},_.createElement=Ue,_.createFactory=function(p){var b=Ue.bind(null,p);return b.type=p,b},_.createRef=function(){return{current:null}},_.forwardRef=function(p){return{$$typeof:R,render:p}},_.isValidElement=vn,_.lazy=function(p){return{$$typeof:G,_payload:{_status:-1,_result:p},_init:Re}},_.memo=function(p,b){return{$$typeof:C,type:p,compare:b===void 0?null:b}},_.startTransition=function(p){var b=x.transition;x.transition={};try{p()}finally{x.transition=b}},_.unstable_act=P,_.useCallback=function(p,b){return ue.current.useCallback(p,b)},_.useContext=function(p){return ue.current.useContext(p)},_.useDebugValue=function(){},_.useDeferredValue=function(p){return ue.current.useDeferredValue(p)},_.useEffect=function(p,b){return ue.current.useEffect(p,b)},_.useId=function(){return ue.current.useId()},_.useImperativeHandle=function(p,b,Y){return ue.current.useImperativeHandle(p,b,Y)},_.useInsertionEffect=function(p,b){return ue.current.useInsertionEffect(p,b)},_.useLayoutEffect=function(p,b){return ue.current.useLayoutEffect(p,b)},_.useMemo=function(p,b){return ue.current.useMemo(p,b)},_.useReducer=function(p,b,Y){return ue.current.useReducer(p,b,Y)},_.useRef=function(p){return ue.current.useRef(p)},_.useState=function(p){return ue.current.useState(p)},_.useSyncExternalStore=function(p,b,Y){return ue.current.useSyncExternalStore(p,b,Y)},_.useTransition=function(){return ue.current.useTransition()},_.version="18.3.1",_}var Fh;function Fr(){return Fh||(Fh=1,jr.exports=sc()),jr.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ih;function oc(){if(Ih)return Sa;Ih=1;var i=Fr(),c=Symbol.for("react.element"),d=Symbol.for("react.fragment"),y=Object.prototype.hasOwnProperty,B=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,N={key:!0,ref:!0,__self:!0,__source:!0};function D(R,E,C){var G,J={},W=null,oe=null;C!==void 0&&(W=""+C),E.key!==void 0&&(W=""+E.key),E.ref!==void 0&&(oe=E.ref);for(G in E)y.call(E,G)&&!N.hasOwnProperty(G)&&(J[G]=E[G]);if(R&&R.defaultProps)for(G in E=R.defaultProps,E)J[G]===void 0&&(J[G]=E[G]);return{$$typeof:c,type:R,key:W,ref:oe,props:J,_owner:B.current}}return Sa.Fragment=d,Sa.jsx=D,Sa.jsxs=D,Sa}var Wh;function rc(){return Wh||(Wh=1,Ar.exports=oc()),Ar.exports}var l=rc(),Pn=Fr(),Ds={},Rr={exports:{}},Ie={},Hr={exports:{}},Dr={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jh;function ic(){return Jh||(Jh=1,(function(i){function c(x,F){var P=x.length;x.push(F);e:for(;0<P;){var p=P-1>>>1,b=x[p];if(0<B(b,F))x[p]=F,x[P]=b,P=p;else break e}}function d(x){return x.length===0?null:x[0]}function y(x){if(x.length===0)return null;var F=x[0],P=x.pop();if(P!==F){x[0]=P;e:for(var p=0,b=x.length,Y=b>>>1;p<Y;){var U=2*(p+1)-1,V=x[U],Q=U+1,ne=x[Q];if(0>B(V,P))Q<b&&0>B(ne,V)?(x[p]=ne,x[Q]=P,p=Q):(x[p]=V,x[U]=P,p=U);else if(Q<b&&0>B(ne,P))x[p]=ne,x[Q]=P,p=Q;else break e}}return F}function B(x,F){var P=x.sortIndex-F.sortIndex;return P!==0?P:x.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var N=performance;i.unstable_now=function(){return N.now()}}else{var D=Date,R=D.now();i.unstable_now=function(){return D.now()-R}}var E=[],C=[],G=1,J=null,W=3,oe=!1,le=!1,ee=!1,z=typeof setTimeout=="function"?setTimeout:null,we=typeof clearTimeout=="function"?clearTimeout:null,fn=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function nn(x){for(var F=d(C);F!==null;){if(F.callback===null)y(C);else if(F.startTime<=x)y(C),F.sortIndex=F.expirationTime,c(E,F);else break;F=d(C)}}function Se(x){if(ee=!1,nn(x),!le)if(d(E)!==null)le=!0,Re(tn);else{var F=d(C);F!==null&&ue(Se,F.startTime-x)}}function tn(x,F){le=!1,ee&&(ee=!1,we(Ue),Ue=-1),oe=!0;var P=W;try{for(nn(F),J=d(E);J!==null&&(!(J.expirationTime>F)||x&&!et());){var p=J.callback;if(typeof p=="function"){J.callback=null,W=J.priorityLevel;var b=p(J.expirationTime<=F);F=i.unstable_now(),typeof b=="function"?J.callback=b:J===d(E)&&y(E),nn(F)}else y(E);J=d(E)}if(J!==null)var Y=!0;else{var U=d(C);U!==null&&ue(Se,U.startTime-F),Y=!1}return Y}finally{J=null,W=P,oe=!1}}var Le=!1,je=null,Ue=-1,An=5,vn=-1;function et(){return!(i.unstable_now()-vn<An)}function pn(){if(je!==null){var x=i.unstable_now();vn=x;var F=!0;try{F=je(!0,x)}finally{F?We():(Le=!1,je=null)}}else Le=!1}var We;if(typeof fn=="function")We=function(){fn(pn)};else if(typeof MessageChannel<"u"){var an=new MessageChannel,mn=an.port2;an.port1.onmessage=pn,We=function(){mn.postMessage(null)}}else We=function(){z(pn,0)};function Re(x){je=x,Le||(Le=!0,We())}function ue(x,F){Ue=z(function(){x(i.unstable_now())},F)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(x){x.callback=null},i.unstable_continueExecution=function(){le||oe||(le=!0,Re(tn))},i.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):An=0<x?Math.floor(1e3/x):5},i.unstable_getCurrentPriorityLevel=function(){return W},i.unstable_getFirstCallbackNode=function(){return d(E)},i.unstable_next=function(x){switch(W){case 1:case 2:case 3:var F=3;break;default:F=W}var P=W;W=F;try{return x()}finally{W=P}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(x,F){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var P=W;W=x;try{return F()}finally{W=P}},i.unstable_scheduleCallback=function(x,F,P){var p=i.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?p+P:p):P=p,x){case 1:var b=-1;break;case 2:b=250;break;case 5:b=1073741823;break;case 4:b=1e4;break;default:b=5e3}return b=P+b,x={id:G++,callback:F,priorityLevel:x,startTime:P,expirationTime:b,sortIndex:-1},P>p?(x.sortIndex=P,c(C,x),d(E)===null&&x===d(C)&&(ee?(we(Ue),Ue=-1):ee=!0,ue(Se,P-p))):(x.sortIndex=b,c(E,x),le||oe||(le=!0,Re(tn))),x},i.unstable_shouldYield=et,i.unstable_wrapCallback=function(x){var F=W;return function(){var P=W;W=F;try{return x.apply(this,arguments)}finally{W=P}}}})(Dr)),Dr}var zh;function lc(){return zh||(zh=1,Hr.exports=ic()),Hr.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yh;function hc(){if(Yh)return Ie;Yh=1;var i=Fr(),c=lc();function d(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var y=new Set,B={};function N(e,n){D(e,n),D(e+"Capture",n)}function D(e,n){for(B[e]=n,e=0;e<n.length;e++)y.add(n[e])}var R=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),E=Object.prototype.hasOwnProperty,C=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,G={},J={};function W(e){return E.call(J,e)?!0:E.call(G,e)?!1:C.test(e)?J[e]=!0:(G[e]=!0,!1)}function oe(e,n,t,a){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function le(e,n,t,a){if(n===null||typeof n>"u"||oe(e,n,t,a))return!0;if(a)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ee(e,n,t,a,s,o,r){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=s,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=o,this.removeEmptyString=r}var z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){z[e]=new ee(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];z[n]=new ee(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){z[e]=new ee(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){z[e]=new ee(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){z[e]=new ee(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){z[e]=new ee(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){z[e]=new ee(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){z[e]=new ee(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){z[e]=new ee(e,5,!1,e.toLowerCase(),null,!1,!1)});var we=/[\-:]([a-z])/g;function fn(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(we,fn);z[n]=new ee(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(we,fn);z[n]=new ee(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(we,fn);z[n]=new ee(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){z[e]=new ee(e,1,!1,e.toLowerCase(),null,!1,!1)}),z.xlinkHref=new ee("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){z[e]=new ee(e,1,!1,e.toLowerCase(),null,!0,!0)});function nn(e,n,t,a){var s=z.hasOwnProperty(n)?z[n]:null;(s!==null?s.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(le(n,t,s,a)&&(t=null),a||s===null?W(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):s.mustUseProperty?e[s.propertyName]=t===null?s.type===3?!1:"":t:(n=s.attributeName,a=s.attributeNamespace,t===null?e.removeAttribute(n):(s=s.type,t=s===3||s===4&&t===!0?"":""+t,a?e.setAttributeNS(a,n,t):e.setAttribute(n,t))))}var Se=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,tn=Symbol.for("react.element"),Le=Symbol.for("react.portal"),je=Symbol.for("react.fragment"),Ue=Symbol.for("react.strict_mode"),An=Symbol.for("react.profiler"),vn=Symbol.for("react.provider"),et=Symbol.for("react.context"),pn=Symbol.for("react.forward_ref"),We=Symbol.for("react.suspense"),an=Symbol.for("react.suspense_list"),mn=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),x=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=x&&e[x]||e["@@iterator"],typeof e=="function"?e:null)}var P=Object.assign,p;function b(e){if(p===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);p=n&&n[1]||""}return`
`+p+e}var Y=!1;function U(e,n){if(!e||Y)return"";Y=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(g){var a=g}Reflect.construct(e,[],n)}else{try{n.call()}catch(g){a=g}e.call(n.prototype)}else{try{throw Error()}catch(g){a=g}e()}}catch(g){if(g&&a&&typeof g.stack=="string"){for(var s=g.stack.split(`
`),o=a.stack.split(`
`),r=s.length-1,h=o.length-1;1<=r&&0<=h&&s[r]!==o[h];)h--;for(;1<=r&&0<=h;r--,h--)if(s[r]!==o[h]){if(r!==1||h!==1)do if(r--,h--,0>h||s[r]!==o[h]){var u=`
`+s[r].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=r&&0<=h);break}}}finally{Y=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?b(e):""}function V(e){switch(e.tag){case 5:return b(e.type);case 16:return b("Lazy");case 13:return b("Suspense");case 19:return b("SuspenseList");case 0:case 2:case 15:return e=U(e.type,!1),e;case 11:return e=U(e.type.render,!1),e;case 1:return e=U(e.type,!0),e;default:return""}}function Q(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case je:return"Fragment";case Le:return"Portal";case An:return"Profiler";case Ue:return"StrictMode";case We:return"Suspense";case an:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case et:return(e.displayName||"Context")+".Consumer";case vn:return(e._context.displayName||"Context")+".Provider";case pn:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mn:return n=e.displayName||null,n!==null?n:Q(e.type)||"Memo";case Re:n=e._payload,e=e._init;try{return Q(e(n))}catch{}}return null}function ne(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Q(n);case 8:return n===Ue?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Z(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function re(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Je(e){var n=re(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),a=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var s=t.get,o=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return s.call(this)},set:function(r){a=""+r,o.call(this,r)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Na(e){e._valueTracker||(e._valueTracker=Je(e))}function Yr(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=re(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}function xa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ms(e,n){var t=n.checked;return P({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Gr(e,n){var t=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;t=Z(n.value!=null?n.value:t),e._wrapperState={initialChecked:a,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function _r(e,n){n=n.checked,n!=null&&nn(e,"checked",n,!1)}function Fs(e,n){_r(e,n);var t=Z(n.value),a=n.type;if(t!=null)a==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(a==="submit"||a==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Is(e,n.type,t):n.hasOwnProperty("defaultValue")&&Is(e,n.type,Z(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ur(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Is(e,n,t){(n!=="number"||xa(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Ft=Array.isArray;function pt(e,n,t,a){if(e=e.options,n){n={};for(var s=0;s<t.length;s++)n["$"+t[s]]=!0;for(t=0;t<e.length;t++)s=n.hasOwnProperty("$"+e[t].value),e[t].selected!==s&&(e[t].selected=s),s&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Z(t),n=null,s=0;s<e.length;s++){if(e[s].value===t){e[s].selected=!0,a&&(e[s].defaultSelected=!0);return}n!==null||e[s].disabled||(n=e[s])}n!==null&&(n.selected=!0)}}function Ws(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(d(91));return P({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function $r(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(d(92));if(Ft(t)){if(1<t.length)throw Error(d(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Z(t)}}function Vr(e,n){var t=Z(n.value),a=Z(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),a!=null&&(e.defaultValue=""+a)}function Qr(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function qr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Js(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?qr(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ea,Zr=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,a,s){MSApp.execUnsafeLocalFunction(function(){return e(n,t,a,s)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Ea=Ea||document.createElement("div"),Ea.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Ea.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function It(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Wt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ld=["Webkit","ms","Moz","O"];Object.keys(Wt).forEach(function(e){ld.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Wt[n]=Wt[e]})});function Xr(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Wt.hasOwnProperty(e)&&Wt[e]?(""+n).trim():n+"px"}function ei(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var a=t.indexOf("--")===0,s=Xr(t,n[t],a);t==="float"&&(t="cssFloat"),a?e.setProperty(t,s):e[t]=s}}var hd=P({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zs(e,n){if(n){if(hd[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(d(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(d(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(d(61))}if(n.style!=null&&typeof n.style!="object")throw Error(d(62))}}function Ys(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gs=null;function _s(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Us=null,mt=null,wt=null;function ni(e){if(e=ha(e)){if(typeof Us!="function")throw Error(d(280));var n=e.stateNode;n&&(n=qa(n),Us(e.stateNode,e.type,n))}}function ti(e){mt?wt?wt.push(e):wt=[e]:mt=e}function ai(){if(mt){var e=mt,n=wt;if(wt=mt=null,ni(e),n)for(e=0;e<n.length;e++)ni(n[e])}}function si(e,n){return e(n)}function oi(){}var $s=!1;function ri(e,n,t){if($s)return e(n,t);$s=!0;try{return si(e,n,t)}finally{$s=!1,(mt!==null||wt!==null)&&(oi(),ai())}}function Jt(e,n){var t=e.stateNode;if(t===null)return null;var a=qa(t);if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(d(231,n,typeof t));return t}var Vs=!1;if(R)try{var zt={};Object.defineProperty(zt,"passive",{get:function(){Vs=!0}}),window.addEventListener("test",zt,zt),window.removeEventListener("test",zt,zt)}catch{Vs=!1}function dd(e,n,t,a,s,o,r,h,u){var g=Array.prototype.slice.call(arguments,3);try{n.apply(t,g)}catch(v){this.onError(v)}}var Yt=!1,La=null,Ka=!1,Qs=null,ud={onError:function(e){Yt=!0,La=e}};function cd(e,n,t,a,s,o,r,h,u){Yt=!1,La=null,dd.apply(ud,arguments)}function fd(e,n,t,a,s,o,r,h,u){if(cd.apply(this,arguments),Yt){if(Yt){var g=La;Yt=!1,La=null}else throw Error(d(198));Ka||(Ka=!0,Qs=g)}}function nt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function ii(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function li(e){if(nt(e)!==e)throw Error(d(188))}function pd(e){var n=e.alternate;if(!n){if(n=nt(e),n===null)throw Error(d(188));return n!==e?null:e}for(var t=e,a=n;;){var s=t.return;if(s===null)break;var o=s.alternate;if(o===null){if(a=s.return,a!==null){t=a;continue}break}if(s.child===o.child){for(o=s.child;o;){if(o===t)return li(s),e;if(o===a)return li(s),n;o=o.sibling}throw Error(d(188))}if(t.return!==a.return)t=s,a=o;else{for(var r=!1,h=s.child;h;){if(h===t){r=!0,t=s,a=o;break}if(h===a){r=!0,a=s,t=o;break}h=h.sibling}if(!r){for(h=o.child;h;){if(h===t){r=!0,t=o,a=s;break}if(h===a){r=!0,a=o,t=s;break}h=h.sibling}if(!r)throw Error(d(189))}}if(t.alternate!==a)throw Error(d(190))}if(t.tag!==3)throw Error(d(188));return t.stateNode.current===t?e:n}function hi(e){return e=pd(e),e!==null?di(e):null}function di(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=di(e);if(n!==null)return n;e=e.sibling}return null}var ui=c.unstable_scheduleCallback,ci=c.unstable_cancelCallback,md=c.unstable_shouldYield,wd=c.unstable_requestPaint,fe=c.unstable_now,gd=c.unstable_getCurrentPriorityLevel,qs=c.unstable_ImmediatePriority,fi=c.unstable_UserBlockingPriority,Pa=c.unstable_NormalPriority,yd=c.unstable_LowPriority,pi=c.unstable_IdlePriority,Aa=null,wn=null;function kd(e){if(wn&&typeof wn.onCommitFiberRoot=="function")try{wn.onCommitFiberRoot(Aa,e,void 0,(e.current.flags&128)===128)}catch{}}var sn=Math.clz32?Math.clz32:Td,bd=Math.log,vd=Math.LN2;function Td(e){return e>>>=0,e===0?32:31-(bd(e)/vd|0)|0}var ja=64,Ra=4194304;function Gt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ha(e,n){var t=e.pendingLanes;if(t===0)return 0;var a=0,s=e.suspendedLanes,o=e.pingedLanes,r=t&268435455;if(r!==0){var h=r&~s;h!==0?a=Gt(h):(o&=r,o!==0&&(a=Gt(o)))}else r=t&~s,r!==0?a=Gt(r):o!==0&&(a=Gt(o));if(a===0)return 0;if(n!==0&&n!==a&&(n&s)===0&&(s=a&-a,o=n&-n,s>=o||s===16&&(o&4194240)!==0))return n;if((a&4)!==0&&(a|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=a;0<n;)t=31-sn(n),s=1<<t,a|=e[t],n&=~s;return a}function Bd(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sd(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,s=e.expirationTimes,o=e.pendingLanes;0<o;){var r=31-sn(o),h=1<<r,u=s[r];u===-1?((h&t)===0||(h&a)!==0)&&(s[r]=Bd(h,n)):u<=n&&(e.expiredLanes|=h),o&=~h}}function Zs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function mi(){var e=ja;return ja<<=1,(ja&4194240)===0&&(ja=64),e}function Xs(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function _t(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-sn(n),e[n]=t}function Cd(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var a=e.eventTimes;for(e=e.expirationTimes;0<t;){var s=31-sn(t),o=1<<s;n[s]=0,a[s]=-1,e[s]=-1,t&=~o}}function eo(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-sn(t),s=1<<a;s&n|e[a]&n&&(e[a]|=n),t&=~s}}var X=0;function wi(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var gi,no,yi,ki,bi,to=!1,Da=[],jn=null,Rn=null,Hn=null,Ut=new Map,$t=new Map,Dn=[],Nd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function vi(e,n){switch(e){case"focusin":case"focusout":jn=null;break;case"dragenter":case"dragleave":Rn=null;break;case"mouseover":case"mouseout":Hn=null;break;case"pointerover":case"pointerout":Ut.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":$t.delete(n.pointerId)}}function Vt(e,n,t,a,s,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:o,targetContainers:[s]},n!==null&&(n=ha(n),n!==null&&no(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,s!==null&&n.indexOf(s)===-1&&n.push(s),e)}function xd(e,n,t,a,s){switch(n){case"focusin":return jn=Vt(jn,e,n,t,a,s),!0;case"dragenter":return Rn=Vt(Rn,e,n,t,a,s),!0;case"mouseover":return Hn=Vt(Hn,e,n,t,a,s),!0;case"pointerover":var o=s.pointerId;return Ut.set(o,Vt(Ut.get(o)||null,e,n,t,a,s)),!0;case"gotpointercapture":return o=s.pointerId,$t.set(o,Vt($t.get(o)||null,e,n,t,a,s)),!0}return!1}function Ti(e){var n=tt(e.target);if(n!==null){var t=nt(n);if(t!==null){if(n=t.tag,n===13){if(n=ii(t),n!==null){e.blockedOn=n,bi(e.priority,function(){yi(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Oa(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=so(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Gs=a,t.target.dispatchEvent(a),Gs=null}else return n=ha(t),n!==null&&no(n),e.blockedOn=t,!1;n.shift()}return!0}function Bi(e,n,t){Oa(e)&&t.delete(n)}function Ed(){to=!1,jn!==null&&Oa(jn)&&(jn=null),Rn!==null&&Oa(Rn)&&(Rn=null),Hn!==null&&Oa(Hn)&&(Hn=null),Ut.forEach(Bi),$t.forEach(Bi)}function Qt(e,n){e.blockedOn===n&&(e.blockedOn=null,to||(to=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Ed)))}function qt(e){function n(s){return Qt(s,e)}if(0<Da.length){Qt(Da[0],e);for(var t=1;t<Da.length;t++){var a=Da[t];a.blockedOn===e&&(a.blockedOn=null)}}for(jn!==null&&Qt(jn,e),Rn!==null&&Qt(Rn,e),Hn!==null&&Qt(Hn,e),Ut.forEach(n),$t.forEach(n),t=0;t<Dn.length;t++)a=Dn[t],a.blockedOn===e&&(a.blockedOn=null);for(;0<Dn.length&&(t=Dn[0],t.blockedOn===null);)Ti(t),t.blockedOn===null&&Dn.shift()}var gt=Se.ReactCurrentBatchConfig,Ma=!0;function Ld(e,n,t,a){var s=X,o=gt.transition;gt.transition=null;try{X=1,ao(e,n,t,a)}finally{X=s,gt.transition=o}}function Kd(e,n,t,a){var s=X,o=gt.transition;gt.transition=null;try{X=4,ao(e,n,t,a)}finally{X=s,gt.transition=o}}function ao(e,n,t,a){if(Ma){var s=so(e,n,t,a);if(s===null)To(e,n,a,Fa,t),vi(e,a);else if(xd(s,e,n,t,a))a.stopPropagation();else if(vi(e,a),n&4&&-1<Nd.indexOf(e)){for(;s!==null;){var o=ha(s);if(o!==null&&gi(o),o=so(e,n,t,a),o===null&&To(e,n,a,Fa,t),o===s)break;s=o}s!==null&&a.stopPropagation()}else To(e,n,a,null,t)}}var Fa=null;function so(e,n,t,a){if(Fa=null,e=_s(a),e=tt(e),e!==null)if(n=nt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=ii(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Fa=e,null}function Si(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gd()){case qs:return 1;case fi:return 4;case Pa:case yd:return 16;case pi:return 536870912;default:return 16}default:return 16}}var On=null,oo=null,Ia=null;function Ci(){if(Ia)return Ia;var e,n=oo,t=n.length,a,s="value"in On?On.value:On.textContent,o=s.length;for(e=0;e<t&&n[e]===s[e];e++);var r=t-e;for(a=1;a<=r&&n[t-a]===s[o-a];a++);return Ia=s.slice(e,1<a?1-a:void 0)}function Wa(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ja(){return!0}function Ni(){return!1}function ze(e){function n(t,a,s,o,r){this._reactName=t,this._targetInst=s,this.type=a,this.nativeEvent=o,this.target=r,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(t=e[h],this[h]=t?t(o):o[h]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ja:Ni,this.isPropagationStopped=Ni,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),n}var yt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ro=ze(yt),Zt=P({},yt,{view:0,detail:0}),Pd=ze(Zt),io,lo,Xt,za=P({},Zt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Xt&&(Xt&&e.type==="mousemove"?(io=e.screenX-Xt.screenX,lo=e.screenY-Xt.screenY):lo=io=0,Xt=e),io)},movementY:function(e){return"movementY"in e?e.movementY:lo}}),xi=ze(za),Ad=P({},za,{dataTransfer:0}),jd=ze(Ad),Rd=P({},Zt,{relatedTarget:0}),ho=ze(Rd),Hd=P({},yt,{animationName:0,elapsedTime:0,pseudoElement:0}),Dd=ze(Hd),Od=P({},yt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Md=ze(Od),Fd=P({},yt,{data:0}),Ei=ze(Fd),Id={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Jd[e])?!!n[e]:!1}function uo(){return zd}var Yd=P({},Zt,{key:function(e){if(e.key){var n=Id[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Wa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uo,charCode:function(e){return e.type==="keypress"?Wa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gd=ze(Yd),_d=P({},za,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Li=ze(_d),Ud=P({},Zt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uo}),$d=ze(Ud),Vd=P({},yt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qd=ze(Vd),qd=P({},za,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=ze(qd),Xd=[9,13,27,32],co=R&&"CompositionEvent"in window,ea=null;R&&"documentMode"in document&&(ea=document.documentMode);var eu=R&&"TextEvent"in window&&!ea,Ki=R&&(!co||ea&&8<ea&&11>=ea),Pi=" ",Ai=!1;function ji(e,n){switch(e){case"keyup":return Xd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ri(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var kt=!1;function nu(e,n){switch(e){case"compositionend":return Ri(n);case"keypress":return n.which!==32?null:(Ai=!0,Pi);case"textInput":return e=n.data,e===Pi&&Ai?null:e;default:return null}}function tu(e,n){if(kt)return e==="compositionend"||!co&&ji(e,n)?(e=Ci(),Ia=oo=On=null,kt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ki&&n.locale!=="ko"?null:n.data;default:return null}}var au={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hi(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!au[e.type]:n==="textarea"}function Di(e,n,t,a){ti(a),n=$a(n,"onChange"),0<n.length&&(t=new ro("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var na=null,ta=null;function su(e){el(e,0)}function Ya(e){var n=St(e);if(Yr(n))return e}function ou(e,n){if(e==="change")return n}var Oi=!1;if(R){var fo;if(R){var po="oninput"in document;if(!po){var Mi=document.createElement("div");Mi.setAttribute("oninput","return;"),po=typeof Mi.oninput=="function"}fo=po}else fo=!1;Oi=fo&&(!document.documentMode||9<document.documentMode)}function Fi(){na&&(na.detachEvent("onpropertychange",Ii),ta=na=null)}function Ii(e){if(e.propertyName==="value"&&Ya(ta)){var n=[];Di(n,ta,e,_s(e)),ri(su,n)}}function ru(e,n,t){e==="focusin"?(Fi(),na=n,ta=t,na.attachEvent("onpropertychange",Ii)):e==="focusout"&&Fi()}function iu(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ya(ta)}function lu(e,n){if(e==="click")return Ya(n)}function hu(e,n){if(e==="input"||e==="change")return Ya(n)}function du(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var on=typeof Object.is=="function"?Object.is:du;function aa(e,n){if(on(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var s=t[a];if(!E.call(n,s)||!on(e[s],n[s]))return!1}return!0}function Wi(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ji(e,n){var t=Wi(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Wi(t)}}function zi(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zi(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Yi(){for(var e=window,n=xa();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=xa(e.document)}return n}function mo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function uu(e){var n=Yi(),t=e.focusedElem,a=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&zi(t.ownerDocument.documentElement,t)){if(a!==null&&mo(t)){if(n=a.start,e=a.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var s=t.textContent.length,o=Math.min(a.start,s);a=a.end===void 0?o:Math.min(a.end,s),!e.extend&&o>a&&(s=a,a=o,o=s),s=Ji(t,o);var r=Ji(t,a);s&&r&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==r.node||e.focusOffset!==r.offset)&&(n=n.createRange(),n.setStart(s.node,s.offset),e.removeAllRanges(),o>a?(e.addRange(n),e.extend(r.node,r.offset)):(n.setEnd(r.node,r.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var cu=R&&"documentMode"in document&&11>=document.documentMode,bt=null,wo=null,sa=null,go=!1;function Gi(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;go||bt==null||bt!==xa(a)||(a=bt,"selectionStart"in a&&mo(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),sa&&aa(sa,a)||(sa=a,a=$a(wo,"onSelect"),0<a.length&&(n=new ro("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=bt)))}function Ga(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var vt={animationend:Ga("Animation","AnimationEnd"),animationiteration:Ga("Animation","AnimationIteration"),animationstart:Ga("Animation","AnimationStart"),transitionend:Ga("Transition","TransitionEnd")},yo={},_i={};R&&(_i=document.createElement("div").style,"AnimationEvent"in window||(delete vt.animationend.animation,delete vt.animationiteration.animation,delete vt.animationstart.animation),"TransitionEvent"in window||delete vt.transitionend.transition);function _a(e){if(yo[e])return yo[e];if(!vt[e])return e;var n=vt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in _i)return yo[e]=n[t];return e}var Ui=_a("animationend"),$i=_a("animationiteration"),Vi=_a("animationstart"),Qi=_a("transitionend"),qi=new Map,Zi="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mn(e,n){qi.set(e,n),N(n,[e])}for(var ko=0;ko<Zi.length;ko++){var bo=Zi[ko],fu=bo.toLowerCase(),pu=bo[0].toUpperCase()+bo.slice(1);Mn(fu,"on"+pu)}Mn(Ui,"onAnimationEnd"),Mn($i,"onAnimationIteration"),Mn(Vi,"onAnimationStart"),Mn("dblclick","onDoubleClick"),Mn("focusin","onFocus"),Mn("focusout","onBlur"),Mn(Qi,"onTransitionEnd"),D("onMouseEnter",["mouseout","mouseover"]),D("onMouseLeave",["mouseout","mouseover"]),D("onPointerEnter",["pointerout","pointerover"]),D("onPointerLeave",["pointerout","pointerover"]),N("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),N("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),N("onBeforeInput",["compositionend","keypress","textInput","paste"]),N("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),N("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),N("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mu=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function Xi(e,n,t){var a=e.type||"unknown-event";e.currentTarget=t,fd(a,n,void 0,e),e.currentTarget=null}function el(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],s=a.event;a=a.listeners;e:{var o=void 0;if(n)for(var r=a.length-1;0<=r;r--){var h=a[r],u=h.instance,g=h.currentTarget;if(h=h.listener,u!==o&&s.isPropagationStopped())break e;Xi(s,h,g),o=u}else for(r=0;r<a.length;r++){if(h=a[r],u=h.instance,g=h.currentTarget,h=h.listener,u!==o&&s.isPropagationStopped())break e;Xi(s,h,g),o=u}}}if(Ka)throw e=Qs,Ka=!1,Qs=null,e}function ae(e,n){var t=n[Eo];t===void 0&&(t=n[Eo]=new Set);var a=e+"__bubble";t.has(a)||(nl(n,e,2,!1),t.add(a))}function vo(e,n,t){var a=0;n&&(a|=4),nl(t,e,a,n)}var Ua="_reactListening"+Math.random().toString(36).slice(2);function ra(e){if(!e[Ua]){e[Ua]=!0,y.forEach(function(t){t!=="selectionchange"&&(mu.has(t)||vo(t,!1,e),vo(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ua]||(n[Ua]=!0,vo("selectionchange",!1,n))}}function nl(e,n,t,a){switch(Si(n)){case 1:var s=Ld;break;case 4:s=Kd;break;default:s=ao}t=s.bind(null,n,t,e),s=void 0,!Vs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(s=!0),a?s!==void 0?e.addEventListener(n,t,{capture:!0,passive:s}):e.addEventListener(n,t,!0):s!==void 0?e.addEventListener(n,t,{passive:s}):e.addEventListener(n,t,!1)}function To(e,n,t,a,s){var o=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var h=a.stateNode.containerInfo;if(h===s||h.nodeType===8&&h.parentNode===s)break;if(r===4)for(r=a.return;r!==null;){var u=r.tag;if((u===3||u===4)&&(u=r.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;r=r.return}for(;h!==null;){if(r=tt(h),r===null)return;if(u=r.tag,u===5||u===6){a=o=r;continue e}h=h.parentNode}}a=a.return}ri(function(){var g=o,v=_s(t),T=[];e:{var k=qi.get(e);if(k!==void 0){var L=ro,A=e;switch(e){case"keypress":if(Wa(t)===0)break e;case"keydown":case"keyup":L=Gd;break;case"focusin":A="focus",L=ho;break;case"focusout":A="blur",L=ho;break;case"beforeblur":case"afterblur":L=ho;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":L=xi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":L=jd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":L=$d;break;case Ui:case $i:case Vi:L=Dd;break;case Qi:L=Qd;break;case"scroll":L=Pd;break;case"wheel":L=Zd;break;case"copy":case"cut":case"paste":L=Md;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":L=Li}var j=(n&4)!==0,pe=!j&&e==="scroll",m=j?k!==null?k+"Capture":null:k;j=[];for(var f=g,w;f!==null;){w=f;var S=w.stateNode;if(w.tag===5&&S!==null&&(w=S,m!==null&&(S=Jt(f,m),S!=null&&j.push(ia(f,S,w)))),pe)break;f=f.return}0<j.length&&(k=new L(k,A,null,t,v),T.push({event:k,listeners:j}))}}if((n&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",L=e==="mouseout"||e==="pointerout",k&&t!==Gs&&(A=t.relatedTarget||t.fromElement)&&(tt(A)||A[Tn]))break e;if((L||k)&&(k=v.window===v?v:(k=v.ownerDocument)?k.defaultView||k.parentWindow:window,L?(A=t.relatedTarget||t.toElement,L=g,A=A?tt(A):null,A!==null&&(pe=nt(A),A!==pe||A.tag!==5&&A.tag!==6)&&(A=null)):(L=null,A=g),L!==A)){if(j=xi,S="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(j=Li,S="onPointerLeave",m="onPointerEnter",f="pointer"),pe=L==null?k:St(L),w=A==null?k:St(A),k=new j(S,f+"leave",L,t,v),k.target=pe,k.relatedTarget=w,S=null,tt(v)===g&&(j=new j(m,f+"enter",A,t,v),j.target=w,j.relatedTarget=pe,S=j),pe=S,L&&A)n:{for(j=L,m=A,f=0,w=j;w;w=Tt(w))f++;for(w=0,S=m;S;S=Tt(S))w++;for(;0<f-w;)j=Tt(j),f--;for(;0<w-f;)m=Tt(m),w--;for(;f--;){if(j===m||m!==null&&j===m.alternate)break n;j=Tt(j),m=Tt(m)}j=null}else j=null;L!==null&&tl(T,k,L,j,!1),A!==null&&pe!==null&&tl(T,pe,A,j,!0)}}e:{if(k=g?St(g):window,L=k.nodeName&&k.nodeName.toLowerCase(),L==="select"||L==="input"&&k.type==="file")var H=ou;else if(Hi(k))if(Oi)H=hu;else{H=iu;var O=ru}else(L=k.nodeName)&&L.toLowerCase()==="input"&&(k.type==="checkbox"||k.type==="radio")&&(H=lu);if(H&&(H=H(e,g))){Di(T,H,t,v);break e}O&&O(e,k,g),e==="focusout"&&(O=k._wrapperState)&&O.controlled&&k.type==="number"&&Is(k,"number",k.value)}switch(O=g?St(g):window,e){case"focusin":(Hi(O)||O.contentEditable==="true")&&(bt=O,wo=g,sa=null);break;case"focusout":sa=wo=bt=null;break;case"mousedown":go=!0;break;case"contextmenu":case"mouseup":case"dragend":go=!1,Gi(T,t,v);break;case"selectionchange":if(cu)break;case"keydown":case"keyup":Gi(T,t,v)}var M;if(co)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else kt?ji(e,t)&&(I="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(I="onCompositionStart");I&&(Ki&&t.locale!=="ko"&&(kt||I!=="onCompositionStart"?I==="onCompositionEnd"&&kt&&(M=Ci()):(On=v,oo="value"in On?On.value:On.textContent,kt=!0)),O=$a(g,I),0<O.length&&(I=new Ei(I,e,null,t,v),T.push({event:I,listeners:O}),M?I.data=M:(M=Ri(t),M!==null&&(I.data=M)))),(M=eu?nu(e,t):tu(e,t))&&(g=$a(g,"onBeforeInput"),0<g.length&&(v=new Ei("onBeforeInput","beforeinput",null,t,v),T.push({event:v,listeners:g}),v.data=M))}el(T,n)})}function ia(e,n,t){return{instance:e,listener:n,currentTarget:t}}function $a(e,n){for(var t=n+"Capture",a=[];e!==null;){var s=e,o=s.stateNode;s.tag===5&&o!==null&&(s=o,o=Jt(e,t),o!=null&&a.unshift(ia(e,o,s)),o=Jt(e,n),o!=null&&a.push(ia(e,o,s))),e=e.return}return a}function Tt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function tl(e,n,t,a,s){for(var o=n._reactName,r=[];t!==null&&t!==a;){var h=t,u=h.alternate,g=h.stateNode;if(u!==null&&u===a)break;h.tag===5&&g!==null&&(h=g,s?(u=Jt(t,o),u!=null&&r.unshift(ia(t,u,h))):s||(u=Jt(t,o),u!=null&&r.push(ia(t,u,h)))),t=t.return}r.length!==0&&e.push({event:n,listeners:r})}var wu=/\r\n?/g,gu=/\u0000|\uFFFD/g;function al(e){return(typeof e=="string"?e:""+e).replace(wu,`
`).replace(gu,"")}function Va(e,n,t){if(n=al(n),al(e)!==n&&t)throw Error(d(425))}function Qa(){}var Bo=null,So=null;function Co(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var No=typeof setTimeout=="function"?setTimeout:void 0,yu=typeof clearTimeout=="function"?clearTimeout:void 0,sl=typeof Promise=="function"?Promise:void 0,ku=typeof queueMicrotask=="function"?queueMicrotask:typeof sl<"u"?function(e){return sl.resolve(null).then(e).catch(bu)}:No;function bu(e){setTimeout(function(){throw e})}function xo(e,n){var t=n,a=0;do{var s=t.nextSibling;if(e.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(a===0){e.removeChild(s),qt(n);return}a--}else t!=="$"&&t!=="$?"&&t!=="$!"||a++;t=s}while(t);qt(n)}function Fn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function ol(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Bt=Math.random().toString(36).slice(2),gn="__reactFiber$"+Bt,la="__reactProps$"+Bt,Tn="__reactContainer$"+Bt,Eo="__reactEvents$"+Bt,vu="__reactListeners$"+Bt,Tu="__reactHandles$"+Bt;function tt(e){var n=e[gn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Tn]||t[gn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=ol(e);e!==null;){if(t=e[gn])return t;e=ol(e)}return n}e=t,t=e.parentNode}return null}function ha(e){return e=e[gn]||e[Tn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function St(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(d(33))}function qa(e){return e[la]||null}var Lo=[],Ct=-1;function In(e){return{current:e}}function se(e){0>Ct||(e.current=Lo[Ct],Lo[Ct]=null,Ct--)}function te(e,n){Ct++,Lo[Ct]=e.current,e.current=n}var Wn={},Ce=In(Wn),He=In(!1),at=Wn;function Nt(e,n){var t=e.type.contextTypes;if(!t)return Wn;var a=e.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var s={},o;for(o in t)s[o]=n[o];return a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=s),s}function De(e){return e=e.childContextTypes,e!=null}function Za(){se(He),se(Ce)}function rl(e,n,t){if(Ce.current!==Wn)throw Error(d(168));te(Ce,n),te(He,t)}function il(e,n,t){var a=e.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return t;a=a.getChildContext();for(var s in a)if(!(s in n))throw Error(d(108,ne(e)||"Unknown",s));return P({},t,a)}function Xa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wn,at=Ce.current,te(Ce,e),te(He,He.current),!0}function ll(e,n,t){var a=e.stateNode;if(!a)throw Error(d(169));t?(e=il(e,n,at),a.__reactInternalMemoizedMergedChildContext=e,se(He),se(Ce),te(Ce,e)):se(He),te(He,t)}var Bn=null,es=!1,Ko=!1;function hl(e){Bn===null?Bn=[e]:Bn.push(e)}function Bu(e){es=!0,hl(e)}function Jn(){if(!Ko&&Bn!==null){Ko=!0;var e=0,n=X;try{var t=Bn;for(X=1;e<t.length;e++){var a=t[e];do a=a(!0);while(a!==null)}Bn=null,es=!1}catch(s){throw Bn!==null&&(Bn=Bn.slice(e+1)),ui(qs,Jn),s}finally{X=n,Ko=!1}}return null}var xt=[],Et=0,ns=null,ts=0,$e=[],Ve=0,st=null,Sn=1,Cn="";function ot(e,n){xt[Et++]=ts,xt[Et++]=ns,ns=e,ts=n}function dl(e,n,t){$e[Ve++]=Sn,$e[Ve++]=Cn,$e[Ve++]=st,st=e;var a=Sn;e=Cn;var s=32-sn(a)-1;a&=~(1<<s),t+=1;var o=32-sn(n)+s;if(30<o){var r=s-s%5;o=(a&(1<<r)-1).toString(32),a>>=r,s-=r,Sn=1<<32-sn(n)+s|t<<s|a,Cn=o+e}else Sn=1<<o|t<<s|a,Cn=e}function Po(e){e.return!==null&&(ot(e,1),dl(e,1,0))}function Ao(e){for(;e===ns;)ns=xt[--Et],xt[Et]=null,ts=xt[--Et],xt[Et]=null;for(;e===st;)st=$e[--Ve],$e[Ve]=null,Cn=$e[--Ve],$e[Ve]=null,Sn=$e[--Ve],$e[Ve]=null}var Ye=null,Ge=null,ie=!1,rn=null;function ul(e,n){var t=Xe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function cl(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Ye=e,Ge=Fn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Ye=e,Ge=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=st!==null?{id:Sn,overflow:Cn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Xe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Ye=e,Ge=null,!0):!1;default:return!1}}function jo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ro(e){if(ie){var n=Ge;if(n){var t=n;if(!cl(e,n)){if(jo(e))throw Error(d(418));n=Fn(t.nextSibling);var a=Ye;n&&cl(e,n)?ul(a,t):(e.flags=e.flags&-4097|2,ie=!1,Ye=e)}}else{if(jo(e))throw Error(d(418));e.flags=e.flags&-4097|2,ie=!1,Ye=e}}}function fl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ye=e}function as(e){if(e!==Ye)return!1;if(!ie)return fl(e),ie=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Co(e.type,e.memoizedProps)),n&&(n=Ge)){if(jo(e))throw pl(),Error(d(418));for(;n;)ul(e,n),n=Fn(n.nextSibling)}if(fl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Ge=Fn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Ge=null}}else Ge=Ye?Fn(e.stateNode.nextSibling):null;return!0}function pl(){for(var e=Ge;e;)e=Fn(e.nextSibling)}function Lt(){Ge=Ye=null,ie=!1}function Ho(e){rn===null?rn=[e]:rn.push(e)}var Su=Se.ReactCurrentBatchConfig;function da(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(d(309));var a=t.stateNode}if(!a)throw Error(d(147,e));var s=a,o=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===o?n.ref:(n=function(r){var h=s.refs;r===null?delete h[o]:h[o]=r},n._stringRef=o,n)}if(typeof e!="string")throw Error(d(284));if(!t._owner)throw Error(d(290,e))}return e}function ss(e,n){throw e=Object.prototype.toString.call(n),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function ml(e){var n=e._init;return n(e._payload)}function wl(e){function n(m,f){if(e){var w=m.deletions;w===null?(m.deletions=[f],m.flags|=16):w.push(f)}}function t(m,f){if(!e)return null;for(;f!==null;)n(m,f),f=f.sibling;return null}function a(m,f){for(m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function s(m,f){return m=Qn(m,f),m.index=0,m.sibling=null,m}function o(m,f,w){return m.index=w,e?(w=m.alternate,w!==null?(w=w.index,w<f?(m.flags|=2,f):w):(m.flags|=2,f)):(m.flags|=1048576,f)}function r(m){return e&&m.alternate===null&&(m.flags|=2),m}function h(m,f,w,S){return f===null||f.tag!==6?(f=Nr(w,m.mode,S),f.return=m,f):(f=s(f,w),f.return=m,f)}function u(m,f,w,S){var H=w.type;return H===je?v(m,f,w.props.children,S,w.key):f!==null&&(f.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===Re&&ml(H)===f.type)?(S=s(f,w.props),S.ref=da(m,f,w),S.return=m,S):(S=Es(w.type,w.key,w.props,null,m.mode,S),S.ref=da(m,f,w),S.return=m,S)}function g(m,f,w,S){return f===null||f.tag!==4||f.stateNode.containerInfo!==w.containerInfo||f.stateNode.implementation!==w.implementation?(f=xr(w,m.mode,S),f.return=m,f):(f=s(f,w.children||[]),f.return=m,f)}function v(m,f,w,S,H){return f===null||f.tag!==7?(f=ft(w,m.mode,S,H),f.return=m,f):(f=s(f,w),f.return=m,f)}function T(m,f,w){if(typeof f=="string"&&f!==""||typeof f=="number")return f=Nr(""+f,m.mode,w),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case tn:return w=Es(f.type,f.key,f.props,null,m.mode,w),w.ref=da(m,null,f),w.return=m,w;case Le:return f=xr(f,m.mode,w),f.return=m,f;case Re:var S=f._init;return T(m,S(f._payload),w)}if(Ft(f)||F(f))return f=ft(f,m.mode,w,null),f.return=m,f;ss(m,f)}return null}function k(m,f,w,S){var H=f!==null?f.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return H!==null?null:h(m,f,""+w,S);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case tn:return w.key===H?u(m,f,w,S):null;case Le:return w.key===H?g(m,f,w,S):null;case Re:return H=w._init,k(m,f,H(w._payload),S)}if(Ft(w)||F(w))return H!==null?null:v(m,f,w,S,null);ss(m,w)}return null}function L(m,f,w,S,H){if(typeof S=="string"&&S!==""||typeof S=="number")return m=m.get(w)||null,h(f,m,""+S,H);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case tn:return m=m.get(S.key===null?w:S.key)||null,u(f,m,S,H);case Le:return m=m.get(S.key===null?w:S.key)||null,g(f,m,S,H);case Re:var O=S._init;return L(m,f,w,O(S._payload),H)}if(Ft(S)||F(S))return m=m.get(w)||null,v(f,m,S,H,null);ss(f,S)}return null}function A(m,f,w,S){for(var H=null,O=null,M=f,I=f=0,ve=null;M!==null&&I<w.length;I++){M.index>I?(ve=M,M=null):ve=M.sibling;var q=k(m,M,w[I],S);if(q===null){M===null&&(M=ve);break}e&&M&&q.alternate===null&&n(m,M),f=o(q,f,I),O===null?H=q:O.sibling=q,O=q,M=ve}if(I===w.length)return t(m,M),ie&&ot(m,I),H;if(M===null){for(;I<w.length;I++)M=T(m,w[I],S),M!==null&&(f=o(M,f,I),O===null?H=M:O.sibling=M,O=M);return ie&&ot(m,I),H}for(M=a(m,M);I<w.length;I++)ve=L(M,m,I,w[I],S),ve!==null&&(e&&ve.alternate!==null&&M.delete(ve.key===null?I:ve.key),f=o(ve,f,I),O===null?H=ve:O.sibling=ve,O=ve);return e&&M.forEach(function(qn){return n(m,qn)}),ie&&ot(m,I),H}function j(m,f,w,S){var H=F(w);if(typeof H!="function")throw Error(d(150));if(w=H.call(w),w==null)throw Error(d(151));for(var O=H=null,M=f,I=f=0,ve=null,q=w.next();M!==null&&!q.done;I++,q=w.next()){M.index>I?(ve=M,M=null):ve=M.sibling;var qn=k(m,M,q.value,S);if(qn===null){M===null&&(M=ve);break}e&&M&&qn.alternate===null&&n(m,M),f=o(qn,f,I),O===null?H=qn:O.sibling=qn,O=qn,M=ve}if(q.done)return t(m,M),ie&&ot(m,I),H;if(M===null){for(;!q.done;I++,q=w.next())q=T(m,q.value,S),q!==null&&(f=o(q,f,I),O===null?H=q:O.sibling=q,O=q);return ie&&ot(m,I),H}for(M=a(m,M);!q.done;I++,q=w.next())q=L(M,m,I,q.value,S),q!==null&&(e&&q.alternate!==null&&M.delete(q.key===null?I:q.key),f=o(q,f,I),O===null?H=q:O.sibling=q,O=q);return e&&M.forEach(function(ac){return n(m,ac)}),ie&&ot(m,I),H}function pe(m,f,w,S){if(typeof w=="object"&&w!==null&&w.type===je&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case tn:e:{for(var H=w.key,O=f;O!==null;){if(O.key===H){if(H=w.type,H===je){if(O.tag===7){t(m,O.sibling),f=s(O,w.props.children),f.return=m,m=f;break e}}else if(O.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===Re&&ml(H)===O.type){t(m,O.sibling),f=s(O,w.props),f.ref=da(m,O,w),f.return=m,m=f;break e}t(m,O);break}else n(m,O);O=O.sibling}w.type===je?(f=ft(w.props.children,m.mode,S,w.key),f.return=m,m=f):(S=Es(w.type,w.key,w.props,null,m.mode,S),S.ref=da(m,f,w),S.return=m,m=S)}return r(m);case Le:e:{for(O=w.key;f!==null;){if(f.key===O)if(f.tag===4&&f.stateNode.containerInfo===w.containerInfo&&f.stateNode.implementation===w.implementation){t(m,f.sibling),f=s(f,w.children||[]),f.return=m,m=f;break e}else{t(m,f);break}else n(m,f);f=f.sibling}f=xr(w,m.mode,S),f.return=m,m=f}return r(m);case Re:return O=w._init,pe(m,f,O(w._payload),S)}if(Ft(w))return A(m,f,w,S);if(F(w))return j(m,f,w,S);ss(m,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,f!==null&&f.tag===6?(t(m,f.sibling),f=s(f,w),f.return=m,m=f):(t(m,f),f=Nr(w,m.mode,S),f.return=m,m=f),r(m)):t(m,f)}return pe}var Kt=wl(!0),gl=wl(!1),os=In(null),rs=null,Pt=null,Do=null;function Oo(){Do=Pt=rs=null}function Mo(e){var n=os.current;se(os),e._currentValue=n}function Fo(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function At(e,n){rs=e,Do=Pt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Oe=!0),e.firstContext=null)}function Qe(e){var n=e._currentValue;if(Do!==e)if(e={context:e,memoizedValue:n,next:null},Pt===null){if(rs===null)throw Error(d(308));Pt=e,rs.dependencies={lanes:0,firstContext:e}}else Pt=Pt.next=e;return n}var rt=null;function Io(e){rt===null?rt=[e]:rt.push(e)}function yl(e,n,t,a){var s=n.interleaved;return s===null?(t.next=t,Io(n)):(t.next=s.next,s.next=t),n.interleaved=t,Nn(e,a)}function Nn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var zn=!1;function Wo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function kl(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function xn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Yn(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,($&2)!==0){var s=a.pending;return s===null?n.next=n:(n.next=s.next,s.next=n),a.pending=n,Nn(e,t)}return s=a.interleaved,s===null?(n.next=n,Io(a)):(n.next=s.next,s.next=n),a.interleaved=n,Nn(e,t)}function is(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,eo(e,t)}}function bl(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var s=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var r={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?s=o=r:o=o.next=r,t=t.next}while(t!==null);o===null?s=o=n:o=o.next=n}else s=o=n;t={baseState:a.baseState,firstBaseUpdate:s,lastBaseUpdate:o,shared:a.shared,effects:a.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function ls(e,n,t,a){var s=e.updateQueue;zn=!1;var o=s.firstBaseUpdate,r=s.lastBaseUpdate,h=s.shared.pending;if(h!==null){s.shared.pending=null;var u=h,g=u.next;u.next=null,r===null?o=g:r.next=g,r=u;var v=e.alternate;v!==null&&(v=v.updateQueue,h=v.lastBaseUpdate,h!==r&&(h===null?v.firstBaseUpdate=g:h.next=g,v.lastBaseUpdate=u))}if(o!==null){var T=s.baseState;r=0,v=g=u=null,h=o;do{var k=h.lane,L=h.eventTime;if((a&k)===k){v!==null&&(v=v.next={eventTime:L,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});e:{var A=e,j=h;switch(k=n,L=t,j.tag){case 1:if(A=j.payload,typeof A=="function"){T=A.call(L,T,k);break e}T=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=j.payload,k=typeof A=="function"?A.call(L,T,k):A,k==null)break e;T=P({},T,k);break e;case 2:zn=!0}}h.callback!==null&&h.lane!==0&&(e.flags|=64,k=s.effects,k===null?s.effects=[h]:k.push(h))}else L={eventTime:L,lane:k,tag:h.tag,payload:h.payload,callback:h.callback,next:null},v===null?(g=v=L,u=T):v=v.next=L,r|=k;if(h=h.next,h===null){if(h=s.shared.pending,h===null)break;k=h,h=k.next,k.next=null,s.lastBaseUpdate=k,s.shared.pending=null}}while(!0);if(v===null&&(u=T),s.baseState=u,s.firstBaseUpdate=g,s.lastBaseUpdate=v,n=s.shared.interleaved,n!==null){s=n;do r|=s.lane,s=s.next;while(s!==n)}else o===null&&(s.shared.lanes=0);ht|=r,e.lanes=r,e.memoizedState=T}}function vl(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var a=e[n],s=a.callback;if(s!==null){if(a.callback=null,a=t,typeof s!="function")throw Error(d(191,s));s.call(a)}}}var ua={},yn=In(ua),ca=In(ua),fa=In(ua);function it(e){if(e===ua)throw Error(d(174));return e}function Jo(e,n){switch(te(fa,n),te(ca,e),te(yn,ua),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Js(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Js(n,e)}se(yn),te(yn,n)}function jt(){se(yn),se(ca),se(fa)}function Tl(e){it(fa.current);var n=it(yn.current),t=Js(n,e.type);n!==t&&(te(ca,e),te(yn,t))}function zo(e){ca.current===e&&(se(yn),se(ca))}var he=In(0);function hs(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Yo=[];function Go(){for(var e=0;e<Yo.length;e++)Yo[e]._workInProgressVersionPrimary=null;Yo.length=0}var ds=Se.ReactCurrentDispatcher,_o=Se.ReactCurrentBatchConfig,lt=0,de=null,ge=null,ke=null,us=!1,pa=!1,ma=0,Cu=0;function Ne(){throw Error(d(321))}function Uo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!on(e[t],n[t]))return!1;return!0}function $o(e,n,t,a,s,o){if(lt=o,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ds.current=e===null||e.memoizedState===null?Lu:Ku,e=t(a,s),pa){o=0;do{if(pa=!1,ma=0,25<=o)throw Error(d(301));o+=1,ke=ge=null,n.updateQueue=null,ds.current=Pu,e=t(a,s)}while(pa)}if(ds.current=ps,n=ge!==null&&ge.next!==null,lt=0,ke=ge=de=null,us=!1,n)throw Error(d(300));return e}function Vo(){var e=ma!==0;return ma=0,e}function kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ke===null?de.memoizedState=ke=e:ke=ke.next=e,ke}function qe(){if(ge===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=ge.next;var n=ke===null?de.memoizedState:ke.next;if(n!==null)ke=n,ge=e;else{if(e===null)throw Error(d(310));ge=e,e={memoizedState:ge.memoizedState,baseState:ge.baseState,baseQueue:ge.baseQueue,queue:ge.queue,next:null},ke===null?de.memoizedState=ke=e:ke=ke.next=e}return ke}function wa(e,n){return typeof n=="function"?n(e):n}function Qo(e){var n=qe(),t=n.queue;if(t===null)throw Error(d(311));t.lastRenderedReducer=e;var a=ge,s=a.baseQueue,o=t.pending;if(o!==null){if(s!==null){var r=s.next;s.next=o.next,o.next=r}a.baseQueue=s=o,t.pending=null}if(s!==null){o=s.next,a=a.baseState;var h=r=null,u=null,g=o;do{var v=g.lane;if((lt&v)===v)u!==null&&(u=u.next={lane:0,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),a=g.hasEagerState?g.eagerState:e(a,g.action);else{var T={lane:v,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null};u===null?(h=u=T,r=a):u=u.next=T,de.lanes|=v,ht|=v}g=g.next}while(g!==null&&g!==o);u===null?r=a:u.next=h,on(a,n.memoizedState)||(Oe=!0),n.memoizedState=a,n.baseState=r,n.baseQueue=u,t.lastRenderedState=a}if(e=t.interleaved,e!==null){s=e;do o=s.lane,de.lanes|=o,ht|=o,s=s.next;while(s!==e)}else s===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function qo(e){var n=qe(),t=n.queue;if(t===null)throw Error(d(311));t.lastRenderedReducer=e;var a=t.dispatch,s=t.pending,o=n.memoizedState;if(s!==null){t.pending=null;var r=s=s.next;do o=e(o,r.action),r=r.next;while(r!==s);on(o,n.memoizedState)||(Oe=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),t.lastRenderedState=o}return[o,a]}function Bl(){}function Sl(e,n){var t=de,a=qe(),s=n(),o=!on(a.memoizedState,s);if(o&&(a.memoizedState=s,Oe=!0),a=a.queue,Zo(xl.bind(null,t,a,e),[e]),a.getSnapshot!==n||o||ke!==null&&ke.memoizedState.tag&1){if(t.flags|=2048,ga(9,Nl.bind(null,t,a,s,n),void 0,null),be===null)throw Error(d(349));(lt&30)!==0||Cl(t,n,s)}return s}function Cl(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=de.updateQueue,n===null?(n={lastEffect:null,stores:null},de.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Nl(e,n,t,a){n.value=t,n.getSnapshot=a,El(n)&&Ll(e)}function xl(e,n,t){return t(function(){El(n)&&Ll(e)})}function El(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!on(e,t)}catch{return!0}}function Ll(e){var n=Nn(e,1);n!==null&&un(n,e,1,-1)}function Kl(e){var n=kn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:e},n.queue=e,e=e.dispatch=Eu.bind(null,de,e),[n.memoizedState,e]}function ga(e,n,t,a){return e={tag:e,create:n,destroy:t,deps:a,next:null},n=de.updateQueue,n===null?(n={lastEffect:null,stores:null},de.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e)),e}function Pl(){return qe().memoizedState}function cs(e,n,t,a){var s=kn();de.flags|=e,s.memoizedState=ga(1|n,t,void 0,a===void 0?null:a)}function fs(e,n,t,a){var s=qe();a=a===void 0?null:a;var o=void 0;if(ge!==null){var r=ge.memoizedState;if(o=r.destroy,a!==null&&Uo(a,r.deps)){s.memoizedState=ga(n,t,o,a);return}}de.flags|=e,s.memoizedState=ga(1|n,t,o,a)}function Al(e,n){return cs(8390656,8,e,n)}function Zo(e,n){return fs(2048,8,e,n)}function jl(e,n){return fs(4,2,e,n)}function Rl(e,n){return fs(4,4,e,n)}function Hl(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Dl(e,n,t){return t=t!=null?t.concat([e]):null,fs(4,4,Hl.bind(null,n,e),t)}function Xo(){}function Ol(e,n){var t=qe();n=n===void 0?null:n;var a=t.memoizedState;return a!==null&&n!==null&&Uo(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Ml(e,n){var t=qe();n=n===void 0?null:n;var a=t.memoizedState;return a!==null&&n!==null&&Uo(n,a[1])?a[0]:(e=e(),t.memoizedState=[e,n],e)}function Fl(e,n,t){return(lt&21)===0?(e.baseState&&(e.baseState=!1,Oe=!0),e.memoizedState=t):(on(t,n)||(t=mi(),de.lanes|=t,ht|=t,e.baseState=!0),n)}function Nu(e,n){var t=X;X=t!==0&&4>t?t:4,e(!0);var a=_o.transition;_o.transition={};try{e(!1),n()}finally{X=t,_o.transition=a}}function Il(){return qe().memoizedState}function xu(e,n,t){var a=$n(e);if(t={lane:a,action:t,hasEagerState:!1,eagerState:null,next:null},Wl(e))Jl(n,t);else if(t=yl(e,n,t,a),t!==null){var s=Pe();un(t,e,a,s),zl(t,n,a)}}function Eu(e,n,t){var a=$n(e),s={lane:a,action:t,hasEagerState:!1,eagerState:null,next:null};if(Wl(e))Jl(n,s);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var r=n.lastRenderedState,h=o(r,t);if(s.hasEagerState=!0,s.eagerState=h,on(h,r)){var u=n.interleaved;u===null?(s.next=s,Io(n)):(s.next=u.next,u.next=s),n.interleaved=s;return}}catch{}finally{}t=yl(e,n,s,a),t!==null&&(s=Pe(),un(t,e,a,s),zl(t,n,a))}}function Wl(e){var n=e.alternate;return e===de||n!==null&&n===de}function Jl(e,n){pa=us=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function zl(e,n,t){if((t&4194240)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,eo(e,t)}}var ps={readContext:Qe,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useInsertionEffect:Ne,useLayoutEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useMutableSource:Ne,useSyncExternalStore:Ne,useId:Ne,unstable_isNewReconciler:!1},Lu={readContext:Qe,useCallback:function(e,n){return kn().memoizedState=[e,n===void 0?null:n],e},useContext:Qe,useEffect:Al,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,cs(4194308,4,Hl.bind(null,n,e),t)},useLayoutEffect:function(e,n){return cs(4194308,4,e,n)},useInsertionEffect:function(e,n){return cs(4,2,e,n)},useMemo:function(e,n){var t=kn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var a=kn();return n=t!==void 0?t(n):n,a.memoizedState=a.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},a.queue=e,e=e.dispatch=xu.bind(null,de,e),[a.memoizedState,e]},useRef:function(e){var n=kn();return e={current:e},n.memoizedState=e},useState:Kl,useDebugValue:Xo,useDeferredValue:function(e){return kn().memoizedState=e},useTransition:function(){var e=Kl(!1),n=e[0];return e=Nu.bind(null,e[1]),kn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var a=de,s=kn();if(ie){if(t===void 0)throw Error(d(407));t=t()}else{if(t=n(),be===null)throw Error(d(349));(lt&30)!==0||Cl(a,n,t)}s.memoizedState=t;var o={value:t,getSnapshot:n};return s.queue=o,Al(xl.bind(null,a,o,e),[e]),a.flags|=2048,ga(9,Nl.bind(null,a,o,t,n),void 0,null),t},useId:function(){var e=kn(),n=be.identifierPrefix;if(ie){var t=Cn,a=Sn;t=(a&~(1<<32-sn(a)-1)).toString(32)+t,n=":"+n+"R"+t,t=ma++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Cu++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Ku={readContext:Qe,useCallback:Ol,useContext:Qe,useEffect:Zo,useImperativeHandle:Dl,useInsertionEffect:jl,useLayoutEffect:Rl,useMemo:Ml,useReducer:Qo,useRef:Pl,useState:function(){return Qo(wa)},useDebugValue:Xo,useDeferredValue:function(e){var n=qe();return Fl(n,ge.memoizedState,e)},useTransition:function(){var e=Qo(wa)[0],n=qe().memoizedState;return[e,n]},useMutableSource:Bl,useSyncExternalStore:Sl,useId:Il,unstable_isNewReconciler:!1},Pu={readContext:Qe,useCallback:Ol,useContext:Qe,useEffect:Zo,useImperativeHandle:Dl,useInsertionEffect:jl,useLayoutEffect:Rl,useMemo:Ml,useReducer:qo,useRef:Pl,useState:function(){return qo(wa)},useDebugValue:Xo,useDeferredValue:function(e){var n=qe();return ge===null?n.memoizedState=e:Fl(n,ge.memoizedState,e)},useTransition:function(){var e=qo(wa)[0],n=qe().memoizedState;return[e,n]},useMutableSource:Bl,useSyncExternalStore:Sl,useId:Il,unstable_isNewReconciler:!1};function ln(e,n){if(e&&e.defaultProps){n=P({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function er(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:P({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ms={isMounted:function(e){return(e=e._reactInternals)?nt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Pe(),s=$n(e),o=xn(a,s);o.payload=n,t!=null&&(o.callback=t),n=Yn(e,o,s),n!==null&&(un(n,e,s,a),is(n,e,s))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Pe(),s=$n(e),o=xn(a,s);o.tag=1,o.payload=n,t!=null&&(o.callback=t),n=Yn(e,o,s),n!==null&&(un(n,e,s,a),is(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Pe(),a=$n(e),s=xn(t,a);s.tag=2,n!=null&&(s.callback=n),n=Yn(e,s,a),n!==null&&(un(n,e,a,t),is(n,e,a))}};function Yl(e,n,t,a,s,o,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,r):n.prototype&&n.prototype.isPureReactComponent?!aa(t,a)||!aa(s,o):!0}function Gl(e,n,t){var a=!1,s=Wn,o=n.contextType;return typeof o=="object"&&o!==null?o=Qe(o):(s=De(n)?at:Ce.current,a=n.contextTypes,o=(a=a!=null)?Nt(e,s):Wn),n=new n(t,o),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ms,e.stateNode=n,n._reactInternals=e,a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=o),n}function _l(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&ms.enqueueReplaceState(n,n.state,null)}function nr(e,n,t,a){var s=e.stateNode;s.props=t,s.state=e.memoizedState,s.refs={},Wo(e);var o=n.contextType;typeof o=="object"&&o!==null?s.context=Qe(o):(o=De(n)?at:Ce.current,s.context=Nt(e,o)),s.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(er(e,n,o,t),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(n=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),n!==s.state&&ms.enqueueReplaceState(s,s.state,null),ls(e,t,s,a),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function Rt(e,n){try{var t="",a=n;do t+=V(a),a=a.return;while(a);var s=t}catch(o){s=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:n,stack:s,digest:null}}function tr(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function ar(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Au=typeof WeakMap=="function"?WeakMap:Map;function Ul(e,n,t){t=xn(-1,t),t.tag=3,t.payload={element:null};var a=n.value;return t.callback=function(){Ts||(Ts=!0,yr=a),ar(e,n)},t}function $l(e,n,t){t=xn(-1,t),t.tag=3;var a=e.type.getDerivedStateFromError;if(typeof a=="function"){var s=n.value;t.payload=function(){return a(s)},t.callback=function(){ar(e,n)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){ar(e,n),typeof a!="function"&&(_n===null?_n=new Set([this]):_n.add(this));var r=n.stack;this.componentDidCatch(n.value,{componentStack:r!==null?r:""})}),t}function Vl(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new Au;var s=new Set;a.set(n,s)}else s=a.get(n),s===void 0&&(s=new Set,a.set(n,s));s.has(t)||(s.add(t),e=_u.bind(null,e,n,t),n.then(e,e))}function Ql(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function ql(e,n,t,a,s){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=xn(-1,1),n.tag=2,Yn(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=s,e)}var ju=Se.ReactCurrentOwner,Oe=!1;function Ke(e,n,t,a){n.child=e===null?gl(n,null,t,a):Kt(n,e.child,t,a)}function Zl(e,n,t,a,s){t=t.render;var o=n.ref;return At(n,s),a=$o(e,n,t,a,o,s),t=Vo(),e!==null&&!Oe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s,En(e,n,s)):(ie&&t&&Po(n),n.flags|=1,Ke(e,n,a,s),n.child)}function Xl(e,n,t,a,s){if(e===null){var o=t.type;return typeof o=="function"&&!Cr(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=o,eh(e,n,o,a,s)):(e=Es(t.type,null,a,n,n.mode,s),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,(e.lanes&s)===0){var r=o.memoizedProps;if(t=t.compare,t=t!==null?t:aa,t(r,a)&&e.ref===n.ref)return En(e,n,s)}return n.flags|=1,e=Qn(o,a),e.ref=n.ref,e.return=n,n.child=e}function eh(e,n,t,a,s){if(e!==null){var o=e.memoizedProps;if(aa(o,a)&&e.ref===n.ref)if(Oe=!1,n.pendingProps=a=o,(e.lanes&s)!==0)(e.flags&131072)!==0&&(Oe=!0);else return n.lanes=e.lanes,En(e,n,s)}return sr(e,n,t,a,s)}function nh(e,n,t){var a=n.pendingProps,s=a.children,o=e!==null?e.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},te(Dt,_e),_e|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,te(Dt,_e),_e|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=o!==null?o.baseLanes:t,te(Dt,_e),_e|=a}else o!==null?(a=o.baseLanes|t,n.memoizedState=null):a=t,te(Dt,_e),_e|=a;return Ke(e,n,s,t),n.child}function th(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function sr(e,n,t,a,s){var o=De(t)?at:Ce.current;return o=Nt(n,o),At(n,s),t=$o(e,n,t,a,o,s),a=Vo(),e!==null&&!Oe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s,En(e,n,s)):(ie&&a&&Po(n),n.flags|=1,Ke(e,n,t,s),n.child)}function ah(e,n,t,a,s){if(De(t)){var o=!0;Xa(n)}else o=!1;if(At(n,s),n.stateNode===null)gs(e,n),Gl(n,t,a),nr(n,t,a,s),a=!0;else if(e===null){var r=n.stateNode,h=n.memoizedProps;r.props=h;var u=r.context,g=t.contextType;typeof g=="object"&&g!==null?g=Qe(g):(g=De(t)?at:Ce.current,g=Nt(n,g));var v=t.getDerivedStateFromProps,T=typeof v=="function"||typeof r.getSnapshotBeforeUpdate=="function";T||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(h!==a||u!==g)&&_l(n,r,a,g),zn=!1;var k=n.memoizedState;r.state=k,ls(n,a,r,s),u=n.memoizedState,h!==a||k!==u||He.current||zn?(typeof v=="function"&&(er(n,t,v,a),u=n.memoizedState),(h=zn||Yl(n,t,h,a,k,u,g))?(T||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(n.flags|=4194308)):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=u),r.props=a,r.state=u,r.context=g,a=h):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{r=n.stateNode,kl(e,n),h=n.memoizedProps,g=n.type===n.elementType?h:ln(n.type,h),r.props=g,T=n.pendingProps,k=r.context,u=t.contextType,typeof u=="object"&&u!==null?u=Qe(u):(u=De(t)?at:Ce.current,u=Nt(n,u));var L=t.getDerivedStateFromProps;(v=typeof L=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(h!==T||k!==u)&&_l(n,r,a,u),zn=!1,k=n.memoizedState,r.state=k,ls(n,a,r,s);var A=n.memoizedState;h!==T||k!==A||He.current||zn?(typeof L=="function"&&(er(n,t,L,a),A=n.memoizedState),(g=zn||Yl(n,t,g,a,k,A,u)||!1)?(v||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,A,u),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,A,u)),typeof r.componentDidUpdate=="function"&&(n.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof r.componentDidUpdate!="function"||h===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=A),r.props=a,r.state=A,r.context=u,a=g):(typeof r.componentDidUpdate!="function"||h===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),a=!1)}return or(e,n,t,a,o,s)}function or(e,n,t,a,s,o){th(e,n);var r=(n.flags&128)!==0;if(!a&&!r)return s&&ll(n,t,!1),En(e,n,o);a=n.stateNode,ju.current=n;var h=r&&typeof t.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,e!==null&&r?(n.child=Kt(n,e.child,null,o),n.child=Kt(n,null,h,o)):Ke(e,n,h,o),n.memoizedState=a.state,s&&ll(n,t,!0),n.child}function sh(e){var n=e.stateNode;n.pendingContext?rl(e,n.pendingContext,n.pendingContext!==n.context):n.context&&rl(e,n.context,!1),Jo(e,n.containerInfo)}function oh(e,n,t,a,s){return Lt(),Ho(s),n.flags|=256,Ke(e,n,t,a),n.child}var rr={dehydrated:null,treeContext:null,retryLane:0};function ir(e){return{baseLanes:e,cachePool:null,transitions:null}}function rh(e,n,t){var a=n.pendingProps,s=he.current,o=!1,r=(n.flags&128)!==0,h;if((h=r)||(h=e!==null&&e.memoizedState===null?!1:(s&2)!==0),h?(o=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),te(he,s&1),e===null)return Ro(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(r=a.children,e=a.fallback,o?(a=n.mode,o=n.child,r={mode:"hidden",children:r},(a&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=r):o=Ls(r,a,0,null),e=ft(e,a,t,null),o.return=n,e.return=n,o.sibling=e,n.child=o,n.child.memoizedState=ir(t),n.memoizedState=rr,e):lr(n,r));if(s=e.memoizedState,s!==null&&(h=s.dehydrated,h!==null))return Ru(e,n,r,a,h,s,t);if(o){o=a.fallback,r=n.mode,s=e.child,h=s.sibling;var u={mode:"hidden",children:a.children};return(r&1)===0&&n.child!==s?(a=n.child,a.childLanes=0,a.pendingProps=u,n.deletions=null):(a=Qn(s,u),a.subtreeFlags=s.subtreeFlags&14680064),h!==null?o=Qn(h,o):(o=ft(o,r,t,null),o.flags|=2),o.return=n,a.return=n,a.sibling=o,n.child=a,a=o,o=n.child,r=e.child.memoizedState,r=r===null?ir(t):{baseLanes:r.baseLanes|t,cachePool:null,transitions:r.transitions},o.memoizedState=r,o.childLanes=e.childLanes&~t,n.memoizedState=rr,a}return o=e.child,e=o.sibling,a=Qn(o,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=t),a.return=n,a.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=a,n.memoizedState=null,a}function lr(e,n){return n=Ls({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function ws(e,n,t,a){return a!==null&&Ho(a),Kt(n,e.child,null,t),e=lr(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Ru(e,n,t,a,s,o,r){if(t)return n.flags&256?(n.flags&=-257,a=tr(Error(d(422))),ws(e,n,r,a)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(o=a.fallback,s=n.mode,a=Ls({mode:"visible",children:a.children},s,0,null),o=ft(o,s,r,null),o.flags|=2,a.return=n,o.return=n,a.sibling=o,n.child=a,(n.mode&1)!==0&&Kt(n,e.child,null,r),n.child.memoizedState=ir(r),n.memoizedState=rr,o);if((n.mode&1)===0)return ws(e,n,r,null);if(s.data==="$!"){if(a=s.nextSibling&&s.nextSibling.dataset,a)var h=a.dgst;return a=h,o=Error(d(419)),a=tr(o,a,void 0),ws(e,n,r,a)}if(h=(r&e.childLanes)!==0,Oe||h){if(a=be,a!==null){switch(r&-r){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=(s&(a.suspendedLanes|r))!==0?0:s,s!==0&&s!==o.retryLane&&(o.retryLane=s,Nn(e,s),un(a,e,s,-1))}return Sr(),a=tr(Error(d(421))),ws(e,n,r,a)}return s.data==="$?"?(n.flags|=128,n.child=e.child,n=Uu.bind(null,e),s._reactRetry=n,null):(e=o.treeContext,Ge=Fn(s.nextSibling),Ye=n,ie=!0,rn=null,e!==null&&($e[Ve++]=Sn,$e[Ve++]=Cn,$e[Ve++]=st,Sn=e.id,Cn=e.overflow,st=n),n=lr(n,a.children),n.flags|=4096,n)}function ih(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Fo(e.return,n,t)}function hr(e,n,t,a,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:s}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=s)}function lh(e,n,t){var a=n.pendingProps,s=a.revealOrder,o=a.tail;if(Ke(e,n,a.children,t),a=he.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ih(e,t,n);else if(e.tag===19)ih(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}if(te(he,a),(n.mode&1)===0)n.memoizedState=null;else switch(s){case"forwards":for(t=n.child,s=null;t!==null;)e=t.alternate,e!==null&&hs(e)===null&&(s=t),t=t.sibling;t=s,t===null?(s=n.child,n.child=null):(s=t.sibling,t.sibling=null),hr(n,!1,s,t,o);break;case"backwards":for(t=null,s=n.child,n.child=null;s!==null;){if(e=s.alternate,e!==null&&hs(e)===null){n.child=s;break}e=s.sibling,s.sibling=t,t=s,s=e}hr(n,!0,t,null,o);break;case"together":hr(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function gs(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function En(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),ht|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(d(153));if(n.child!==null){for(e=n.child,t=Qn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Qn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Hu(e,n,t){switch(n.tag){case 3:sh(n),Lt();break;case 5:Tl(n);break;case 1:De(n.type)&&Xa(n);break;case 4:Jo(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,s=n.memoizedProps.value;te(os,a._currentValue),a._currentValue=s;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(te(he,he.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?rh(e,n,t):(te(he,he.current&1),e=En(e,n,t),e!==null?e.sibling:null);te(he,he.current&1);break;case 19:if(a=(t&n.childLanes)!==0,(e.flags&128)!==0){if(a)return lh(e,n,t);n.flags|=128}if(s=n.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),te(he,he.current),a)break;return null;case 22:case 23:return n.lanes=0,nh(e,n,t)}return En(e,n,t)}var hh,dr,dh,uh;hh=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},dr=function(){},dh=function(e,n,t,a){var s=e.memoizedProps;if(s!==a){e=n.stateNode,it(yn.current);var o=null;switch(t){case"input":s=Ms(e,s),a=Ms(e,a),o=[];break;case"select":s=P({},s,{value:void 0}),a=P({},a,{value:void 0}),o=[];break;case"textarea":s=Ws(e,s),a=Ws(e,a),o=[];break;default:typeof s.onClick!="function"&&typeof a.onClick=="function"&&(e.onclick=Qa)}zs(t,a);var r;t=null;for(g in s)if(!a.hasOwnProperty(g)&&s.hasOwnProperty(g)&&s[g]!=null)if(g==="style"){var h=s[g];for(r in h)h.hasOwnProperty(r)&&(t||(t={}),t[r]="")}else g!=="dangerouslySetInnerHTML"&&g!=="children"&&g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(B.hasOwnProperty(g)?o||(o=[]):(o=o||[]).push(g,null));for(g in a){var u=a[g];if(h=s!=null?s[g]:void 0,a.hasOwnProperty(g)&&u!==h&&(u!=null||h!=null))if(g==="style")if(h){for(r in h)!h.hasOwnProperty(r)||u&&u.hasOwnProperty(r)||(t||(t={}),t[r]="");for(r in u)u.hasOwnProperty(r)&&h[r]!==u[r]&&(t||(t={}),t[r]=u[r])}else t||(o||(o=[]),o.push(g,t)),t=u;else g==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,h=h?h.__html:void 0,u!=null&&h!==u&&(o=o||[]).push(g,u)):g==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(g,""+u):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&(B.hasOwnProperty(g)?(u!=null&&g==="onScroll"&&ae("scroll",e),o||h===u||(o=[])):(o=o||[]).push(g,u))}t&&(o=o||[]).push("style",t);var g=o;(n.updateQueue=g)&&(n.flags|=4)}},uh=function(e,n,t,a){t!==a&&(n.flags|=4)};function ya(e,n){if(!ie)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function xe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var s=e.child;s!==null;)t|=s.lanes|s.childLanes,a|=s.subtreeFlags&14680064,a|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)t|=s.lanes|s.childLanes,a|=s.subtreeFlags,a|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function Du(e,n,t){var a=n.pendingProps;switch(Ao(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(n),null;case 1:return De(n.type)&&Za(),xe(n),null;case 3:return a=n.stateNode,jt(),se(He),se(Ce),Go(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(as(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,rn!==null&&(vr(rn),rn=null))),dr(e,n),xe(n),null;case 5:zo(n);var s=it(fa.current);if(t=n.type,e!==null&&n.stateNode!=null)dh(e,n,t,a,s),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(d(166));return xe(n),null}if(e=it(yn.current),as(n)){a=n.stateNode,t=n.type;var o=n.memoizedProps;switch(a[gn]=n,a[la]=o,e=(n.mode&1)!==0,t){case"dialog":ae("cancel",a),ae("close",a);break;case"iframe":case"object":case"embed":ae("load",a);break;case"video":case"audio":for(s=0;s<oa.length;s++)ae(oa[s],a);break;case"source":ae("error",a);break;case"img":case"image":case"link":ae("error",a),ae("load",a);break;case"details":ae("toggle",a);break;case"input":Gr(a,o),ae("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!o.multiple},ae("invalid",a);break;case"textarea":$r(a,o),ae("invalid",a)}zs(t,o),s=null;for(var r in o)if(o.hasOwnProperty(r)){var h=o[r];r==="children"?typeof h=="string"?a.textContent!==h&&(o.suppressHydrationWarning!==!0&&Va(a.textContent,h,e),s=["children",h]):typeof h=="number"&&a.textContent!==""+h&&(o.suppressHydrationWarning!==!0&&Va(a.textContent,h,e),s=["children",""+h]):B.hasOwnProperty(r)&&h!=null&&r==="onScroll"&&ae("scroll",a)}switch(t){case"input":Na(a),Ur(a,o,!0);break;case"textarea":Na(a),Qr(a);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(a.onclick=Qa)}a=s,n.updateQueue=a,a!==null&&(n.flags|=4)}else{r=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=qr(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=r.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof a.is=="string"?e=r.createElement(t,{is:a.is}):(e=r.createElement(t),t==="select"&&(r=e,a.multiple?r.multiple=!0:a.size&&(r.size=a.size))):e=r.createElementNS(e,t),e[gn]=n,e[la]=a,hh(e,n,!1,!1),n.stateNode=e;e:{switch(r=Ys(t,a),t){case"dialog":ae("cancel",e),ae("close",e),s=a;break;case"iframe":case"object":case"embed":ae("load",e),s=a;break;case"video":case"audio":for(s=0;s<oa.length;s++)ae(oa[s],e);s=a;break;case"source":ae("error",e),s=a;break;case"img":case"image":case"link":ae("error",e),ae("load",e),s=a;break;case"details":ae("toggle",e),s=a;break;case"input":Gr(e,a),s=Ms(e,a),ae("invalid",e);break;case"option":s=a;break;case"select":e._wrapperState={wasMultiple:!!a.multiple},s=P({},a,{value:void 0}),ae("invalid",e);break;case"textarea":$r(e,a),s=Ws(e,a),ae("invalid",e);break;default:s=a}zs(t,s),h=s;for(o in h)if(h.hasOwnProperty(o)){var u=h[o];o==="style"?ei(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Zr(e,u)):o==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&It(e,u):typeof u=="number"&&It(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(B.hasOwnProperty(o)?u!=null&&o==="onScroll"&&ae("scroll",e):u!=null&&nn(e,o,u,r))}switch(t){case"input":Na(e),Ur(e,a,!1);break;case"textarea":Na(e),Qr(e);break;case"option":a.value!=null&&e.setAttribute("value",""+Z(a.value));break;case"select":e.multiple=!!a.multiple,o=a.value,o!=null?pt(e,!!a.multiple,o,!1):a.defaultValue!=null&&pt(e,!!a.multiple,a.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=Qa)}switch(t){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return xe(n),null;case 6:if(e&&n.stateNode!=null)uh(e,n,e.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(d(166));if(t=it(fa.current),it(yn.current),as(n)){if(a=n.stateNode,t=n.memoizedProps,a[gn]=n,(o=a.nodeValue!==t)&&(e=Ye,e!==null))switch(e.tag){case 3:Va(a.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Va(a.nodeValue,t,(e.mode&1)!==0)}o&&(n.flags|=4)}else a=(t.nodeType===9?t:t.ownerDocument).createTextNode(a),a[gn]=n,n.stateNode=a}return xe(n),null;case 13:if(se(he),a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ie&&Ge!==null&&(n.mode&1)!==0&&(n.flags&128)===0)pl(),Lt(),n.flags|=98560,o=!1;else if(o=as(n),a!==null&&a.dehydrated!==null){if(e===null){if(!o)throw Error(d(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(d(317));o[gn]=n}else Lt(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;xe(n),o=!1}else rn!==null&&(vr(rn),rn=null),o=!0;if(!o)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(a=a!==null,a!==(e!==null&&e.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(he.current&1)!==0?ye===0&&(ye=3):Sr())),n.updateQueue!==null&&(n.flags|=4),xe(n),null);case 4:return jt(),dr(e,n),e===null&&ra(n.stateNode.containerInfo),xe(n),null;case 10:return Mo(n.type._context),xe(n),null;case 17:return De(n.type)&&Za(),xe(n),null;case 19:if(se(he),o=n.memoizedState,o===null)return xe(n),null;if(a=(n.flags&128)!==0,r=o.rendering,r===null)if(a)ya(o,!1);else{if(ye!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(r=hs(e),r!==null){for(n.flags|=128,ya(o,!1),a=r.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=t,t=n.child;t!==null;)o=t,e=a,o.flags&=14680066,r=o.alternate,r===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=r.childLanes,o.lanes=r.lanes,o.child=r.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=r.memoizedProps,o.memoizedState=r.memoizedState,o.updateQueue=r.updateQueue,o.type=r.type,e=r.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return te(he,he.current&1|2),n.child}e=e.sibling}o.tail!==null&&fe()>Ot&&(n.flags|=128,a=!0,ya(o,!1),n.lanes=4194304)}else{if(!a)if(e=hs(r),e!==null){if(n.flags|=128,a=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),ya(o,!0),o.tail===null&&o.tailMode==="hidden"&&!r.alternate&&!ie)return xe(n),null}else 2*fe()-o.renderingStartTime>Ot&&t!==1073741824&&(n.flags|=128,a=!0,ya(o,!1),n.lanes=4194304);o.isBackwards?(r.sibling=n.child,n.child=r):(t=o.last,t!==null?t.sibling=r:n.child=r,o.last=r)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=fe(),n.sibling=null,t=he.current,te(he,a?t&1|2:t&1),n):(xe(n),null);case 22:case 23:return Br(),a=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(_e&1073741824)!==0&&(xe(n),n.subtreeFlags&6&&(n.flags|=8192)):xe(n),null;case 24:return null;case 25:return null}throw Error(d(156,n.tag))}function Ou(e,n){switch(Ao(n),n.tag){case 1:return De(n.type)&&Za(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return jt(),se(He),se(Ce),Go(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return zo(n),null;case 13:if(se(he),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(d(340));Lt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return se(he),null;case 4:return jt(),null;case 10:return Mo(n.type._context),null;case 22:case 23:return Br(),null;case 24:return null;default:return null}}var ys=!1,Ee=!1,Mu=typeof WeakSet=="function"?WeakSet:Set,K=null;function Ht(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(a){ce(e,n,a)}else t.current=null}function ur(e,n,t){try{t()}catch(a){ce(e,n,a)}}var ch=!1;function Fu(e,n){if(Bo=Ma,e=Yi(),mo(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var a=t.getSelection&&t.getSelection();if(a&&a.rangeCount!==0){t=a.anchorNode;var s=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var r=0,h=-1,u=-1,g=0,v=0,T=e,k=null;n:for(;;){for(var L;T!==t||s!==0&&T.nodeType!==3||(h=r+s),T!==o||a!==0&&T.nodeType!==3||(u=r+a),T.nodeType===3&&(r+=T.nodeValue.length),(L=T.firstChild)!==null;)k=T,T=L;for(;;){if(T===e)break n;if(k===t&&++g===s&&(h=r),k===o&&++v===a&&(u=r),(L=T.nextSibling)!==null)break;T=k,k=T.parentNode}T=L}t=h===-1||u===-1?null:{start:h,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(So={focusedElem:e,selectionRange:t},Ma=!1,K=n;K!==null;)if(n=K,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,K=e;else for(;K!==null;){n=K;try{var A=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(A!==null){var j=A.memoizedProps,pe=A.memoizedState,m=n.stateNode,f=m.getSnapshotBeforeUpdate(n.elementType===n.type?j:ln(n.type,j),pe);m.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var w=n.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(d(163))}}catch(S){ce(n,n.return,S)}if(e=n.sibling,e!==null){e.return=n.return,K=e;break}K=n.return}return A=ch,ch=!1,A}function ka(e,n,t){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var s=a=a.next;do{if((s.tag&e)===e){var o=s.destroy;s.destroy=void 0,o!==void 0&&ur(n,t,o)}s=s.next}while(s!==a)}}function ks(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var a=t.create;t.destroy=a()}t=t.next}while(t!==n)}}function cr(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function fh(e){var n=e.alternate;n!==null&&(e.alternate=null,fh(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[gn],delete n[la],delete n[Eo],delete n[vu],delete n[Tu])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ph(e){return e.tag===5||e.tag===3||e.tag===4}function mh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ph(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fr(e,n,t){var a=e.tag;if(a===5||a===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Qa));else if(a!==4&&(e=e.child,e!==null))for(fr(e,n,t),e=e.sibling;e!==null;)fr(e,n,t),e=e.sibling}function pr(e,n,t){var a=e.tag;if(a===5||a===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(a!==4&&(e=e.child,e!==null))for(pr(e,n,t),e=e.sibling;e!==null;)pr(e,n,t),e=e.sibling}var Te=null,hn=!1;function Gn(e,n,t){for(t=t.child;t!==null;)wh(e,n,t),t=t.sibling}function wh(e,n,t){if(wn&&typeof wn.onCommitFiberUnmount=="function")try{wn.onCommitFiberUnmount(Aa,t)}catch{}switch(t.tag){case 5:Ee||Ht(t,n);case 6:var a=Te,s=hn;Te=null,Gn(e,n,t),Te=a,hn=s,Te!==null&&(hn?(e=Te,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Te.removeChild(t.stateNode));break;case 18:Te!==null&&(hn?(e=Te,t=t.stateNode,e.nodeType===8?xo(e.parentNode,t):e.nodeType===1&&xo(e,t),qt(e)):xo(Te,t.stateNode));break;case 4:a=Te,s=hn,Te=t.stateNode.containerInfo,hn=!0,Gn(e,n,t),Te=a,hn=s;break;case 0:case 11:case 14:case 15:if(!Ee&&(a=t.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){s=a=a.next;do{var o=s,r=o.destroy;o=o.tag,r!==void 0&&((o&2)!==0||(o&4)!==0)&&ur(t,n,r),s=s.next}while(s!==a)}Gn(e,n,t);break;case 1:if(!Ee&&(Ht(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=t.memoizedProps,a.state=t.memoizedState,a.componentWillUnmount()}catch(h){ce(t,n,h)}Gn(e,n,t);break;case 21:Gn(e,n,t);break;case 22:t.mode&1?(Ee=(a=Ee)||t.memoizedState!==null,Gn(e,n,t),Ee=a):Gn(e,n,t);break;default:Gn(e,n,t)}}function gh(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Mu),n.forEach(function(a){var s=$u.bind(null,e,a);t.has(a)||(t.add(a),a.then(s,s))})}}function dn(e,n){var t=n.deletions;if(t!==null)for(var a=0;a<t.length;a++){var s=t[a];try{var o=e,r=n,h=r;e:for(;h!==null;){switch(h.tag){case 5:Te=h.stateNode,hn=!1;break e;case 3:Te=h.stateNode.containerInfo,hn=!0;break e;case 4:Te=h.stateNode.containerInfo,hn=!0;break e}h=h.return}if(Te===null)throw Error(d(160));wh(o,r,s),Te=null,hn=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(g){ce(s,n,g)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)yh(n,e),n=n.sibling}function yh(e,n){var t=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(dn(n,e),bn(e),a&4){try{ka(3,e,e.return),ks(3,e)}catch(j){ce(e,e.return,j)}try{ka(5,e,e.return)}catch(j){ce(e,e.return,j)}}break;case 1:dn(n,e),bn(e),a&512&&t!==null&&Ht(t,t.return);break;case 5:if(dn(n,e),bn(e),a&512&&t!==null&&Ht(t,t.return),e.flags&32){var s=e.stateNode;try{It(s,"")}catch(j){ce(e,e.return,j)}}if(a&4&&(s=e.stateNode,s!=null)){var o=e.memoizedProps,r=t!==null?t.memoizedProps:o,h=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{h==="input"&&o.type==="radio"&&o.name!=null&&_r(s,o),Ys(h,r);var g=Ys(h,o);for(r=0;r<u.length;r+=2){var v=u[r],T=u[r+1];v==="style"?ei(s,T):v==="dangerouslySetInnerHTML"?Zr(s,T):v==="children"?It(s,T):nn(s,v,T,g)}switch(h){case"input":Fs(s,o);break;case"textarea":Vr(s,o);break;case"select":var k=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!o.multiple;var L=o.value;L!=null?pt(s,!!o.multiple,L,!1):k!==!!o.multiple&&(o.defaultValue!=null?pt(s,!!o.multiple,o.defaultValue,!0):pt(s,!!o.multiple,o.multiple?[]:"",!1))}s[la]=o}catch(j){ce(e,e.return,j)}}break;case 6:if(dn(n,e),bn(e),a&4){if(e.stateNode===null)throw Error(d(162));s=e.stateNode,o=e.memoizedProps;try{s.nodeValue=o}catch(j){ce(e,e.return,j)}}break;case 3:if(dn(n,e),bn(e),a&4&&t!==null&&t.memoizedState.isDehydrated)try{qt(n.containerInfo)}catch(j){ce(e,e.return,j)}break;case 4:dn(n,e),bn(e);break;case 13:dn(n,e),bn(e),s=e.child,s.flags&8192&&(o=s.memoizedState!==null,s.stateNode.isHidden=o,!o||s.alternate!==null&&s.alternate.memoizedState!==null||(gr=fe())),a&4&&gh(e);break;case 22:if(v=t!==null&&t.memoizedState!==null,e.mode&1?(Ee=(g=Ee)||v,dn(n,e),Ee=g):dn(n,e),bn(e),a&8192){if(g=e.memoizedState!==null,(e.stateNode.isHidden=g)&&!v&&(e.mode&1)!==0)for(K=e,v=e.child;v!==null;){for(T=K=v;K!==null;){switch(k=K,L=k.child,k.tag){case 0:case 11:case 14:case 15:ka(4,k,k.return);break;case 1:Ht(k,k.return);var A=k.stateNode;if(typeof A.componentWillUnmount=="function"){a=k,t=k.return;try{n=a,A.props=n.memoizedProps,A.state=n.memoizedState,A.componentWillUnmount()}catch(j){ce(a,t,j)}}break;case 5:Ht(k,k.return);break;case 22:if(k.memoizedState!==null){vh(T);continue}}L!==null?(L.return=k,K=L):vh(T)}v=v.sibling}e:for(v=null,T=e;;){if(T.tag===5){if(v===null){v=T;try{s=T.stateNode,g?(o=s.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(h=T.stateNode,u=T.memoizedProps.style,r=u!=null&&u.hasOwnProperty("display")?u.display:null,h.style.display=Xr("display",r))}catch(j){ce(e,e.return,j)}}}else if(T.tag===6){if(v===null)try{T.stateNode.nodeValue=g?"":T.memoizedProps}catch(j){ce(e,e.return,j)}}else if((T.tag!==22&&T.tag!==23||T.memoizedState===null||T===e)&&T.child!==null){T.child.return=T,T=T.child;continue}if(T===e)break e;for(;T.sibling===null;){if(T.return===null||T.return===e)break e;v===T&&(v=null),T=T.return}v===T&&(v=null),T.sibling.return=T.return,T=T.sibling}}break;case 19:dn(n,e),bn(e),a&4&&gh(e);break;case 21:break;default:dn(n,e),bn(e)}}function bn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(ph(t)){var a=t;break e}t=t.return}throw Error(d(160))}switch(a.tag){case 5:var s=a.stateNode;a.flags&32&&(It(s,""),a.flags&=-33);var o=mh(e);pr(e,o,s);break;case 3:case 4:var r=a.stateNode.containerInfo,h=mh(e);fr(e,h,r);break;default:throw Error(d(161))}}catch(u){ce(e,e.return,u)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Iu(e,n,t){K=e,kh(e)}function kh(e,n,t){for(var a=(e.mode&1)!==0;K!==null;){var s=K,o=s.child;if(s.tag===22&&a){var r=s.memoizedState!==null||ys;if(!r){var h=s.alternate,u=h!==null&&h.memoizedState!==null||Ee;h=ys;var g=Ee;if(ys=r,(Ee=u)&&!g)for(K=s;K!==null;)r=K,u=r.child,r.tag===22&&r.memoizedState!==null?Th(s):u!==null?(u.return=r,K=u):Th(s);for(;o!==null;)K=o,kh(o),o=o.sibling;K=s,ys=h,Ee=g}bh(e)}else(s.subtreeFlags&8772)!==0&&o!==null?(o.return=s,K=o):bh(e)}}function bh(e){for(;K!==null;){var n=K;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Ee||ks(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!Ee)if(t===null)a.componentDidMount();else{var s=n.elementType===n.type?t.memoizedProps:ln(n.type,t.memoizedProps);a.componentDidUpdate(s,t.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var o=n.updateQueue;o!==null&&vl(n,o,a);break;case 3:var r=n.updateQueue;if(r!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}vl(n,r,t)}break;case 5:var h=n.stateNode;if(t===null&&n.flags&4){t=h;var u=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var g=n.alternate;if(g!==null){var v=g.memoizedState;if(v!==null){var T=v.dehydrated;T!==null&&qt(T)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(d(163))}Ee||n.flags&512&&cr(n)}catch(k){ce(n,n.return,k)}}if(n===e){K=null;break}if(t=n.sibling,t!==null){t.return=n.return,K=t;break}K=n.return}}function vh(e){for(;K!==null;){var n=K;if(n===e){K=null;break}var t=n.sibling;if(t!==null){t.return=n.return,K=t;break}K=n.return}}function Th(e){for(;K!==null;){var n=K;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{ks(4,n)}catch(u){ce(n,t,u)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var s=n.return;try{a.componentDidMount()}catch(u){ce(n,s,u)}}var o=n.return;try{cr(n)}catch(u){ce(n,o,u)}break;case 5:var r=n.return;try{cr(n)}catch(u){ce(n,r,u)}}}catch(u){ce(n,n.return,u)}if(n===e){K=null;break}var h=n.sibling;if(h!==null){h.return=n.return,K=h;break}K=n.return}}var Wu=Math.ceil,bs=Se.ReactCurrentDispatcher,mr=Se.ReactCurrentOwner,Ze=Se.ReactCurrentBatchConfig,$=0,be=null,me=null,Be=0,_e=0,Dt=In(0),ye=0,ba=null,ht=0,vs=0,wr=0,va=null,Me=null,gr=0,Ot=1/0,Ln=null,Ts=!1,yr=null,_n=null,Bs=!1,Un=null,Ss=0,Ta=0,kr=null,Cs=-1,Ns=0;function Pe(){return($&6)!==0?fe():Cs!==-1?Cs:Cs=fe()}function $n(e){return(e.mode&1)===0?1:($&2)!==0&&Be!==0?Be&-Be:Su.transition!==null?(Ns===0&&(Ns=mi()),Ns):(e=X,e!==0||(e=window.event,e=e===void 0?16:Si(e.type)),e)}function un(e,n,t,a){if(50<Ta)throw Ta=0,kr=null,Error(d(185));_t(e,t,a),(($&2)===0||e!==be)&&(e===be&&(($&2)===0&&(vs|=t),ye===4&&Vn(e,Be)),Fe(e,a),t===1&&$===0&&(n.mode&1)===0&&(Ot=fe()+500,es&&Jn()))}function Fe(e,n){var t=e.callbackNode;Sd(e,n);var a=Ha(e,e===be?Be:0);if(a===0)t!==null&&ci(t),e.callbackNode=null,e.callbackPriority=0;else if(n=a&-a,e.callbackPriority!==n){if(t!=null&&ci(t),n===1)e.tag===0?Bu(Sh.bind(null,e)):hl(Sh.bind(null,e)),ku(function(){($&6)===0&&Jn()}),t=null;else{switch(wi(a)){case 1:t=qs;break;case 4:t=fi;break;case 16:t=Pa;break;case 536870912:t=pi;break;default:t=Pa}t=Ah(t,Bh.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Bh(e,n){if(Cs=-1,Ns=0,($&6)!==0)throw Error(d(327));var t=e.callbackNode;if(Mt()&&e.callbackNode!==t)return null;var a=Ha(e,e===be?Be:0);if(a===0)return null;if((a&30)!==0||(a&e.expiredLanes)!==0||n)n=xs(e,a);else{n=a;var s=$;$|=2;var o=Nh();(be!==e||Be!==n)&&(Ln=null,Ot=fe()+500,ut(e,n));do try{Yu();break}catch(h){Ch(e,h)}while(!0);Oo(),bs.current=o,$=s,me!==null?n=0:(be=null,Be=0,n=ye)}if(n!==0){if(n===2&&(s=Zs(e),s!==0&&(a=s,n=br(e,s))),n===1)throw t=ba,ut(e,0),Vn(e,a),Fe(e,fe()),t;if(n===6)Vn(e,a);else{if(s=e.current.alternate,(a&30)===0&&!Ju(s)&&(n=xs(e,a),n===2&&(o=Zs(e),o!==0&&(a=o,n=br(e,o))),n===1))throw t=ba,ut(e,0),Vn(e,a),Fe(e,fe()),t;switch(e.finishedWork=s,e.finishedLanes=a,n){case 0:case 1:throw Error(d(345));case 2:ct(e,Me,Ln);break;case 3:if(Vn(e,a),(a&130023424)===a&&(n=gr+500-fe(),10<n)){if(Ha(e,0)!==0)break;if(s=e.suspendedLanes,(s&a)!==a){Pe(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=No(ct.bind(null,e,Me,Ln),n);break}ct(e,Me,Ln);break;case 4:if(Vn(e,a),(a&4194240)===a)break;for(n=e.eventTimes,s=-1;0<a;){var r=31-sn(a);o=1<<r,r=n[r],r>s&&(s=r),a&=~o}if(a=s,a=fe()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Wu(a/1960))-a,10<a){e.timeoutHandle=No(ct.bind(null,e,Me,Ln),a);break}ct(e,Me,Ln);break;case 5:ct(e,Me,Ln);break;default:throw Error(d(329))}}}return Fe(e,fe()),e.callbackNode===t?Bh.bind(null,e):null}function br(e,n){var t=va;return e.current.memoizedState.isDehydrated&&(ut(e,n).flags|=256),e=xs(e,n),e!==2&&(n=Me,Me=t,n!==null&&vr(n)),e}function vr(e){Me===null?Me=e:Me.push.apply(Me,e)}function Ju(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var a=0;a<t.length;a++){var s=t[a],o=s.getSnapshot;s=s.value;try{if(!on(o(),s))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Vn(e,n){for(n&=~wr,n&=~vs,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-sn(n),a=1<<t;e[t]=-1,n&=~a}}function Sh(e){if(($&6)!==0)throw Error(d(327));Mt();var n=Ha(e,0);if((n&1)===0)return Fe(e,fe()),null;var t=xs(e,n);if(e.tag!==0&&t===2){var a=Zs(e);a!==0&&(n=a,t=br(e,a))}if(t===1)throw t=ba,ut(e,0),Vn(e,n),Fe(e,fe()),t;if(t===6)throw Error(d(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,ct(e,Me,Ln),Fe(e,fe()),null}function Tr(e,n){var t=$;$|=1;try{return e(n)}finally{$=t,$===0&&(Ot=fe()+500,es&&Jn())}}function dt(e){Un!==null&&Un.tag===0&&($&6)===0&&Mt();var n=$;$|=1;var t=Ze.transition,a=X;try{if(Ze.transition=null,X=1,e)return e()}finally{X=a,Ze.transition=t,$=n,($&6)===0&&Jn()}}function Br(){_e=Dt.current,se(Dt)}function ut(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,yu(t)),me!==null)for(t=me.return;t!==null;){var a=t;switch(Ao(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Za();break;case 3:jt(),se(He),se(Ce),Go();break;case 5:zo(a);break;case 4:jt();break;case 13:se(he);break;case 19:se(he);break;case 10:Mo(a.type._context);break;case 22:case 23:Br()}t=t.return}if(be=e,me=e=Qn(e.current,null),Be=_e=n,ye=0,ba=null,wr=vs=ht=0,Me=va=null,rt!==null){for(n=0;n<rt.length;n++)if(t=rt[n],a=t.interleaved,a!==null){t.interleaved=null;var s=a.next,o=t.pending;if(o!==null){var r=o.next;o.next=s,a.next=r}t.pending=a}rt=null}return e}function Ch(e,n){do{var t=me;try{if(Oo(),ds.current=ps,us){for(var a=de.memoizedState;a!==null;){var s=a.queue;s!==null&&(s.pending=null),a=a.next}us=!1}if(lt=0,ke=ge=de=null,pa=!1,ma=0,mr.current=null,t===null||t.return===null){ye=1,ba=n,me=null;break}e:{var o=e,r=t.return,h=t,u=n;if(n=Be,h.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var g=u,v=h,T=v.tag;if((v.mode&1)===0&&(T===0||T===11||T===15)){var k=v.alternate;k?(v.updateQueue=k.updateQueue,v.memoizedState=k.memoizedState,v.lanes=k.lanes):(v.updateQueue=null,v.memoizedState=null)}var L=Ql(r);if(L!==null){L.flags&=-257,ql(L,r,h,o,n),L.mode&1&&Vl(o,g,n),n=L,u=g;var A=n.updateQueue;if(A===null){var j=new Set;j.add(u),n.updateQueue=j}else A.add(u);break e}else{if((n&1)===0){Vl(o,g,n),Sr();break e}u=Error(d(426))}}else if(ie&&h.mode&1){var pe=Ql(r);if(pe!==null){(pe.flags&65536)===0&&(pe.flags|=256),ql(pe,r,h,o,n),Ho(Rt(u,h));break e}}o=u=Rt(u,h),ye!==4&&(ye=2),va===null?va=[o]:va.push(o),o=r;do{switch(o.tag){case 3:o.flags|=65536,n&=-n,o.lanes|=n;var m=Ul(o,u,n);bl(o,m);break e;case 1:h=u;var f=o.type,w=o.stateNode;if((o.flags&128)===0&&(typeof f.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(_n===null||!_n.has(w)))){o.flags|=65536,n&=-n,o.lanes|=n;var S=$l(o,h,n);bl(o,S);break e}}o=o.return}while(o!==null)}Eh(t)}catch(H){n=H,me===t&&t!==null&&(me=t=t.return);continue}break}while(!0)}function Nh(){var e=bs.current;return bs.current=ps,e===null?ps:e}function Sr(){(ye===0||ye===3||ye===2)&&(ye=4),be===null||(ht&268435455)===0&&(vs&268435455)===0||Vn(be,Be)}function xs(e,n){var t=$;$|=2;var a=Nh();(be!==e||Be!==n)&&(Ln=null,ut(e,n));do try{zu();break}catch(s){Ch(e,s)}while(!0);if(Oo(),$=t,bs.current=a,me!==null)throw Error(d(261));return be=null,Be=0,ye}function zu(){for(;me!==null;)xh(me)}function Yu(){for(;me!==null&&!md();)xh(me)}function xh(e){var n=Ph(e.alternate,e,_e);e.memoizedProps=e.pendingProps,n===null?Eh(e):me=n,mr.current=null}function Eh(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=Du(t,n,_e),t!==null){me=t;return}}else{if(t=Ou(t,n),t!==null){t.flags&=32767,me=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ye=6,me=null;return}}if(n=n.sibling,n!==null){me=n;return}me=n=e}while(n!==null);ye===0&&(ye=5)}function ct(e,n,t){var a=X,s=Ze.transition;try{Ze.transition=null,X=1,Gu(e,n,t,a)}finally{Ze.transition=s,X=a}return null}function Gu(e,n,t,a){do Mt();while(Un!==null);if(($&6)!==0)throw Error(d(327));t=e.finishedWork;var s=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(d(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(Cd(e,o),e===be&&(me=be=null,Be=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||Bs||(Bs=!0,Ah(Pa,function(){return Mt(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=Ze.transition,Ze.transition=null;var r=X;X=1;var h=$;$|=4,mr.current=null,Fu(e,t),yh(t,e),uu(So),Ma=!!Bo,So=Bo=null,e.current=t,Iu(t),wd(),$=h,X=r,Ze.transition=o}else e.current=t;if(Bs&&(Bs=!1,Un=e,Ss=s),o=e.pendingLanes,o===0&&(_n=null),kd(t.stateNode),Fe(e,fe()),n!==null)for(a=e.onRecoverableError,t=0;t<n.length;t++)s=n[t],a(s.value,{componentStack:s.stack,digest:s.digest});if(Ts)throw Ts=!1,e=yr,yr=null,e;return(Ss&1)!==0&&e.tag!==0&&Mt(),o=e.pendingLanes,(o&1)!==0?e===kr?Ta++:(Ta=0,kr=e):Ta=0,Jn(),null}function Mt(){if(Un!==null){var e=wi(Ss),n=Ze.transition,t=X;try{if(Ze.transition=null,X=16>e?16:e,Un===null)var a=!1;else{if(e=Un,Un=null,Ss=0,($&6)!==0)throw Error(d(331));var s=$;for($|=4,K=e.current;K!==null;){var o=K,r=o.child;if((K.flags&16)!==0){var h=o.deletions;if(h!==null){for(var u=0;u<h.length;u++){var g=h[u];for(K=g;K!==null;){var v=K;switch(v.tag){case 0:case 11:case 15:ka(8,v,o)}var T=v.child;if(T!==null)T.return=v,K=T;else for(;K!==null;){v=K;var k=v.sibling,L=v.return;if(fh(v),v===g){K=null;break}if(k!==null){k.return=L,K=k;break}K=L}}}var A=o.alternate;if(A!==null){var j=A.child;if(j!==null){A.child=null;do{var pe=j.sibling;j.sibling=null,j=pe}while(j!==null)}}K=o}}if((o.subtreeFlags&2064)!==0&&r!==null)r.return=o,K=r;else e:for(;K!==null;){if(o=K,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:ka(9,o,o.return)}var m=o.sibling;if(m!==null){m.return=o.return,K=m;break e}K=o.return}}var f=e.current;for(K=f;K!==null;){r=K;var w=r.child;if((r.subtreeFlags&2064)!==0&&w!==null)w.return=r,K=w;else e:for(r=f;K!==null;){if(h=K,(h.flags&2048)!==0)try{switch(h.tag){case 0:case 11:case 15:ks(9,h)}}catch(H){ce(h,h.return,H)}if(h===r){K=null;break e}var S=h.sibling;if(S!==null){S.return=h.return,K=S;break e}K=h.return}}if($=s,Jn(),wn&&typeof wn.onPostCommitFiberRoot=="function")try{wn.onPostCommitFiberRoot(Aa,e)}catch{}a=!0}return a}finally{X=t,Ze.transition=n}}return!1}function Lh(e,n,t){n=Rt(t,n),n=Ul(e,n,1),e=Yn(e,n,1),n=Pe(),e!==null&&(_t(e,1,n),Fe(e,n))}function ce(e,n,t){if(e.tag===3)Lh(e,e,t);else for(;n!==null;){if(n.tag===3){Lh(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(_n===null||!_n.has(a))){e=Rt(t,e),e=$l(n,e,1),n=Yn(n,e,1),e=Pe(),n!==null&&(_t(n,1,e),Fe(n,e));break}}n=n.return}}function _u(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),n=Pe(),e.pingedLanes|=e.suspendedLanes&t,be===e&&(Be&t)===t&&(ye===4||ye===3&&(Be&130023424)===Be&&500>fe()-gr?ut(e,0):wr|=t),Fe(e,n)}function Kh(e,n){n===0&&((e.mode&1)===0?n=1:(n=Ra,Ra<<=1,(Ra&130023424)===0&&(Ra=4194304)));var t=Pe();e=Nn(e,n),e!==null&&(_t(e,n,t),Fe(e,t))}function Uu(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Kh(e,t)}function $u(e,n){var t=0;switch(e.tag){case 13:var a=e.stateNode,s=e.memoizedState;s!==null&&(t=s.retryLane);break;case 19:a=e.stateNode;break;default:throw Error(d(314))}a!==null&&a.delete(n),Kh(e,t)}var Ph;Ph=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||He.current)Oe=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return Oe=!1,Hu(e,n,t);Oe=(e.flags&131072)!==0}else Oe=!1,ie&&(n.flags&1048576)!==0&&dl(n,ts,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;gs(e,n),e=n.pendingProps;var s=Nt(n,Ce.current);At(n,t),s=$o(null,n,a,e,s,t);var o=Vo();return n.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,De(a)?(o=!0,Xa(n)):o=!1,n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Wo(n),s.updater=ms,n.stateNode=s,s._reactInternals=n,nr(n,a,e,t),n=or(null,n,a,!0,o,t)):(n.tag=0,ie&&o&&Po(n),Ke(null,n,s,t),n=n.child),n;case 16:a=n.elementType;e:{switch(gs(e,n),e=n.pendingProps,s=a._init,a=s(a._payload),n.type=a,s=n.tag=Qu(a),e=ln(a,e),s){case 0:n=sr(null,n,a,e,t);break e;case 1:n=ah(null,n,a,e,t);break e;case 11:n=Zl(null,n,a,e,t);break e;case 14:n=Xl(null,n,a,ln(a.type,e),t);break e}throw Error(d(306,a,""))}return n;case 0:return a=n.type,s=n.pendingProps,s=n.elementType===a?s:ln(a,s),sr(e,n,a,s,t);case 1:return a=n.type,s=n.pendingProps,s=n.elementType===a?s:ln(a,s),ah(e,n,a,s,t);case 3:e:{if(sh(n),e===null)throw Error(d(387));a=n.pendingProps,o=n.memoizedState,s=o.element,kl(e,n),ls(n,a,null,t);var r=n.memoizedState;if(a=r.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:r.cache,pendingSuspenseBoundaries:r.pendingSuspenseBoundaries,transitions:r.transitions},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){s=Rt(Error(d(423)),n),n=oh(e,n,a,t,s);break e}else if(a!==s){s=Rt(Error(d(424)),n),n=oh(e,n,a,t,s);break e}else for(Ge=Fn(n.stateNode.containerInfo.firstChild),Ye=n,ie=!0,rn=null,t=gl(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Lt(),a===s){n=En(e,n,t);break e}Ke(e,n,a,t)}n=n.child}return n;case 5:return Tl(n),e===null&&Ro(n),a=n.type,s=n.pendingProps,o=e!==null?e.memoizedProps:null,r=s.children,Co(a,s)?r=null:o!==null&&Co(a,o)&&(n.flags|=32),th(e,n),Ke(e,n,r,t),n.child;case 6:return e===null&&Ro(n),null;case 13:return rh(e,n,t);case 4:return Jo(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Kt(n,null,a,t):Ke(e,n,a,t),n.child;case 11:return a=n.type,s=n.pendingProps,s=n.elementType===a?s:ln(a,s),Zl(e,n,a,s,t);case 7:return Ke(e,n,n.pendingProps,t),n.child;case 8:return Ke(e,n,n.pendingProps.children,t),n.child;case 12:return Ke(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(a=n.type._context,s=n.pendingProps,o=n.memoizedProps,r=s.value,te(os,a._currentValue),a._currentValue=r,o!==null)if(on(o.value,r)){if(o.children===s.children&&!He.current){n=En(e,n,t);break e}}else for(o=n.child,o!==null&&(o.return=n);o!==null;){var h=o.dependencies;if(h!==null){r=o.child;for(var u=h.firstContext;u!==null;){if(u.context===a){if(o.tag===1){u=xn(-1,t&-t),u.tag=2;var g=o.updateQueue;if(g!==null){g=g.shared;var v=g.pending;v===null?u.next=u:(u.next=v.next,v.next=u),g.pending=u}}o.lanes|=t,u=o.alternate,u!==null&&(u.lanes|=t),Fo(o.return,t,n),h.lanes|=t;break}u=u.next}}else if(o.tag===10)r=o.type===n.type?null:o.child;else if(o.tag===18){if(r=o.return,r===null)throw Error(d(341));r.lanes|=t,h=r.alternate,h!==null&&(h.lanes|=t),Fo(r,t,n),r=o.sibling}else r=o.child;if(r!==null)r.return=o;else for(r=o;r!==null;){if(r===n){r=null;break}if(o=r.sibling,o!==null){o.return=r.return,r=o;break}r=r.return}o=r}Ke(e,n,s.children,t),n=n.child}return n;case 9:return s=n.type,a=n.pendingProps.children,At(n,t),s=Qe(s),a=a(s),n.flags|=1,Ke(e,n,a,t),n.child;case 14:return a=n.type,s=ln(a,n.pendingProps),s=ln(a.type,s),Xl(e,n,a,s,t);case 15:return eh(e,n,n.type,n.pendingProps,t);case 17:return a=n.type,s=n.pendingProps,s=n.elementType===a?s:ln(a,s),gs(e,n),n.tag=1,De(a)?(e=!0,Xa(n)):e=!1,At(n,t),Gl(n,a,s),nr(n,a,s,t),or(null,n,a,!0,e,t);case 19:return lh(e,n,t);case 22:return nh(e,n,t)}throw Error(d(156,n.tag))};function Ah(e,n){return ui(e,n)}function Vu(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xe(e,n,t,a){return new Vu(e,n,t,a)}function Cr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qu(e){if(typeof e=="function")return Cr(e)?1:0;if(e!=null){if(e=e.$$typeof,e===pn)return 11;if(e===mn)return 14}return 2}function Qn(e,n){var t=e.alternate;return t===null?(t=Xe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Es(e,n,t,a,s,o){var r=2;if(a=e,typeof e=="function")Cr(e)&&(r=1);else if(typeof e=="string")r=5;else e:switch(e){case je:return ft(t.children,s,o,n);case Ue:r=8,s|=8;break;case An:return e=Xe(12,t,n,s|2),e.elementType=An,e.lanes=o,e;case We:return e=Xe(13,t,n,s),e.elementType=We,e.lanes=o,e;case an:return e=Xe(19,t,n,s),e.elementType=an,e.lanes=o,e;case ue:return Ls(t,s,o,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vn:r=10;break e;case et:r=9;break e;case pn:r=11;break e;case mn:r=14;break e;case Re:r=16,a=null;break e}throw Error(d(130,e==null?e:typeof e,""))}return n=Xe(r,t,n,s),n.elementType=e,n.type=a,n.lanes=o,n}function ft(e,n,t,a){return e=Xe(7,e,a,n),e.lanes=t,e}function Ls(e,n,t,a){return e=Xe(22,e,a,n),e.elementType=ue,e.lanes=t,e.stateNode={isHidden:!1},e}function Nr(e,n,t){return e=Xe(6,e,null,n),e.lanes=t,e}function xr(e,n,t){return n=Xe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function qu(e,n,t,a,s){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xs(0),this.expirationTimes=Xs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xs(0),this.identifierPrefix=a,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Er(e,n,t,a,s,o,r,h,u){return e=new qu(e,n,t,h,u),n===1?(n=1,o===!0&&(n|=8)):n=0,o=Xe(3,null,null,n),e.current=o,o.stateNode=e,o.memoizedState={element:a,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Wo(o),e}function Zu(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Le,key:a==null?null:""+a,children:e,containerInfo:n,implementation:t}}function jh(e){if(!e)return Wn;e=e._reactInternals;e:{if(nt(e)!==e||e.tag!==1)throw Error(d(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(De(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(d(171))}if(e.tag===1){var t=e.type;if(De(t))return il(e,t,n)}return n}function Rh(e,n,t,a,s,o,r,h,u){return e=Er(t,a,!0,e,s,o,r,h,u),e.context=jh(null),t=e.current,a=Pe(),s=$n(t),o=xn(a,s),o.callback=n??null,Yn(t,o,s),e.current.lanes=s,_t(e,s,a),Fe(e,a),e}function Ks(e,n,t,a){var s=n.current,o=Pe(),r=$n(s);return t=jh(t),n.context===null?n.context=t:n.pendingContext=t,n=xn(o,r),n.payload={element:e},a=a===void 0?null:a,a!==null&&(n.callback=a),e=Yn(s,n,r),e!==null&&(un(e,s,r,o),is(e,s,r)),r}function Ps(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Hh(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Lr(e,n){Hh(e,n),(e=e.alternate)&&Hh(e,n)}function Xu(){return null}var Dh=typeof reportError=="function"?reportError:function(e){console.error(e)};function Kr(e){this._internalRoot=e}As.prototype.render=Kr.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(d(409));Ks(e,n,null,null)},As.prototype.unmount=Kr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;dt(function(){Ks(null,e,null,null)}),n[Tn]=null}};function As(e){this._internalRoot=e}As.prototype.unstable_scheduleHydration=function(e){if(e){var n=ki();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Dn.length&&n!==0&&n<Dn[t].priority;t++);Dn.splice(t,0,e),t===0&&Ti(e)}};function Pr(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function js(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Oh(){}function ec(e,n,t,a,s){if(s){if(typeof a=="function"){var o=a;a=function(){var g=Ps(r);o.call(g)}}var r=Rh(n,a,e,0,null,!1,!1,"",Oh);return e._reactRootContainer=r,e[Tn]=r.current,ra(e.nodeType===8?e.parentNode:e),dt(),r}for(;s=e.lastChild;)e.removeChild(s);if(typeof a=="function"){var h=a;a=function(){var g=Ps(u);h.call(g)}}var u=Er(e,0,!1,null,null,!1,!1,"",Oh);return e._reactRootContainer=u,e[Tn]=u.current,ra(e.nodeType===8?e.parentNode:e),dt(function(){Ks(n,u,t,a)}),u}function Rs(e,n,t,a,s){var o=t._reactRootContainer;if(o){var r=o;if(typeof s=="function"){var h=s;s=function(){var u=Ps(r);h.call(u)}}Ks(n,r,e,s)}else r=ec(t,n,e,s,a);return Ps(r)}gi=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Gt(n.pendingLanes);t!==0&&(eo(n,t|1),Fe(n,fe()),($&6)===0&&(Ot=fe()+500,Jn()))}break;case 13:dt(function(){var a=Nn(e,1);if(a!==null){var s=Pe();un(a,e,1,s)}}),Lr(e,1)}},no=function(e){if(e.tag===13){var n=Nn(e,134217728);if(n!==null){var t=Pe();un(n,e,134217728,t)}Lr(e,134217728)}},yi=function(e){if(e.tag===13){var n=$n(e),t=Nn(e,n);if(t!==null){var a=Pe();un(t,e,n,a)}Lr(e,n)}},ki=function(){return X},bi=function(e,n){var t=X;try{return X=e,n()}finally{X=t}},Us=function(e,n,t){switch(n){case"input":if(Fs(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var s=qa(a);if(!s)throw Error(d(90));Yr(a),Fs(a,s)}}}break;case"textarea":Vr(e,t);break;case"select":n=t.value,n!=null&&pt(e,!!t.multiple,n,!1)}},si=Tr,oi=dt;var nc={usingClientEntryPoint:!1,Events:[ha,St,qa,ti,ai,Tr]},Ba={findFiberByHostInstance:tt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},tc={bundleType:Ba.bundleType,version:Ba.version,rendererPackageName:Ba.rendererPackageName,rendererConfig:Ba.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Se.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=hi(e),e===null?null:e.stateNode},findFiberByHostInstance:Ba.findFiberByHostInstance||Xu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hs.isDisabled&&Hs.supportsFiber)try{Aa=Hs.inject(tc),wn=Hs}catch{}}return Ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nc,Ie.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pr(n))throw Error(d(200));return Zu(e,n,null,t)},Ie.createRoot=function(e,n){if(!Pr(e))throw Error(d(299));var t=!1,a="",s=Dh;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=Er(e,1,!1,null,null,t,!1,a,s),e[Tn]=n.current,ra(e.nodeType===8?e.parentNode:e),new Kr(n)},Ie.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=hi(n),e=e===null?null:e.stateNode,e},Ie.flushSync=function(e){return dt(e)},Ie.hydrate=function(e,n,t){if(!js(n))throw Error(d(200));return Rs(null,e,n,!0,t)},Ie.hydrateRoot=function(e,n,t){if(!Pr(e))throw Error(d(405));var a=t!=null&&t.hydratedSources||null,s=!1,o="",r=Dh;if(t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),n=Rh(n,null,e,1,t??null,s,!1,o,r),e[Tn]=n.current,ra(e),a)for(e=0;e<a.length;e++)t=a[e],s=t._getVersion,s=s(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,s]:n.mutableSourceEagerHydrationData.push(t,s);return new As(n)},Ie.render=function(e,n,t){if(!js(n))throw Error(d(200));return Rs(null,e,n,!1,t)},Ie.unmountComponentAtNode=function(e){if(!js(e))throw Error(d(40));return e._reactRootContainer?(dt(function(){Rs(null,null,e,!1,function(){e._reactRootContainer=null,e[Tn]=null})}),!0):!1},Ie.unstable_batchedUpdates=Tr,Ie.unstable_renderSubtreeIntoContainer=function(e,n,t,a){if(!js(t))throw Error(d(200));if(e==null||e._reactInternals===void 0)throw Error(d(38));return Rs(e,n,t,!1,a)},Ie.version="18.3.1-next-f1338f8080-20240426",Ie}var Gh;function dc(){if(Gh)return Rr.exports;Gh=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(c){console.error(c)}}return i(),Rr.exports=hc(),Rr.exports}var _h;function uc(){if(_h)return Ds;_h=1;var i=dc();return Ds.createRoot=i.createRoot,Ds.hydrateRoot=i.hydrateRoot,Ds}var cc=uc();const Ir="/fantasy/data/",Wr=i=>fetch(i).then(c=>c.ok?c.json():Promise.reject(new Error(`${c.status} ${i}`))),fc=()=>Wr(`${Ir}books/index.json`),pc=i=>Wr(`${Ir}books/${i}/index.json`),mc=(i,c)=>Wr(`${Ir}books/${i}/w${c}.json`);async function wc(i){const{weeks:c}=await pc(i),d=await Promise.all(c.map(y=>mc(i,y)));return{weeks:c,sheets:d}}function Uh(i){if(!i)return null;const c=i[0]==="−"||i[0]==="-",d=Number(i.slice(1));return Number.isFinite(d)?c?d/(d+100):100/(d+100):null}function Jr({now:i,was:c,prefix:d=""}){if(!i||!c||i===c)return null;const y=Uh(c),B=Uh(i);if(y==null||B==null)return null;const N=B>y;return l.jsxs("span",{className:`bk-move ${N?"up":"down"}`,children:[N?"▲":"▼"," ",d,c," → ",i]})}const Or=864e5,Zn=i=>Date.parse(`${i}T00:00:00Z`);function $h(i,c=Date.now()){if(!i)return null;const d=Zn(i.deposits[0].date),y=Zn(i.payout),B=E=>{const C=i.credits.filter(z=>Zn(z.date)<=E),G=C.reduce((z,we)=>z+we.amount,0),J=C.length?Zn(C[C.length-1].date):d;let W=G+i.deposits.filter(z=>Zn(z.date)<=J).reduce((z,we)=>z+we.amount,0),oe=J,le=0;const ee=i.deposits.filter(z=>Zn(z.date)>J&&Zn(z.date)<=E);for(const z of[...ee.map(we=>({when:Zn(we.date),amount:we.amount})),{when:E,amount:0}]){const we=W*((1+i.apy)**((z.when-oe)/Or/365)-1);le+=we,W+=we+z.amount,oe=z.when}return{credited:G,estimated:le}},N=Math.max(d,Math.min(c,y)),D=B(N),R=B(y);return{now:D.credited+D.estimated,credited:D.credited,atPayout:R.credited+R.estimated,days:Math.floor((N-d)/Or),totalDays:Math.round((y-d)/Or),apy:i.apy,principal:i.deposits.reduce((E,C)=>E+C.amount,0),settled:c>=y}}const Ca=i=>i.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2}),gc=i=>i.money.reduce((c,d)=>c+d.pct,0);function yc({standings:i,payingPlaces:c,structure:d,stakes:y,Panel:B}){const N=i[0].dist.length,D=new Set(c),R=d==="winner-take-all";return l.jsxs(B,{title:"PROJECTED STANDINGS",blurb:R?"Where every seat actually finishes, across 25,000 simulated seasons. The gold block is first place — the only finish in this league worth money. Everything to the right of it is the same season with nothing at the end of it.":"Where every seat actually finishes, across 25,000 simulated seasons. The gold blocks are the four finishes that pay; the wider a seat's gold, the more often its season ends with money. Hover any block for the price on that exact finish.",children:[l.jsxs("div",{className:"fb-standings",children:[l.jsxs("div",{className:"fb-st-head",children:[l.jsx("span",{className:"fb-st-rank",children:"#"}),l.jsx("span",{className:"fb-st-seat",children:"SEAT"}),l.jsx("span",{className:"fb-st-num",children:"PROJ"}),l.jsx("span",{className:"fb-st-num",children:"RECORD"}),l.jsx("span",{className:"fb-st-num",children:"PTS"}),l.jsxs("span",{className:"fb-st-dist",children:["FINISH DISTRIBUTION — 1ST (",N,"TH) "]}),l.jsx("span",{className:"fb-st-num",children:R?"WINS":"MONEY"}),l.jsx("span",{className:"fb-st-num",children:"LAST"})]}),i.map(E=>l.jsxs("div",{className:"fb-st-row",children:[l.jsx("span",{className:"fb-st-rank",children:E.rank}),l.jsxs("span",{className:"fb-st-seat",children:[l.jsx("span",{className:"fb-st-team",children:E.team}),l.jsx("span",{className:"fb-st-mgr",children:E.manager})]}),l.jsx("span",{className:"fb-st-num strong",children:E.projFinish.toFixed(1)}),l.jsxs("span",{className:"fb-st-num",children:[E.projWins.toFixed(1),"–",E.projLosses.toFixed(1)]}),l.jsx("span",{className:"fb-st-num",children:E.projPoints.toLocaleString("en-US")}),l.jsx("span",{className:"fb-st-dist",children:E.dist.map((C,G)=>{const J=G+1,W=E.money.find(oe=>oe.place===J);return l.jsx("span",{className:D.has(J)?"fb-seg pays":"fb-seg",style:{flexGrow:Math.max(C,.15)},title:W?`${Vh(J)} — ${W.label} — ${W.pct}% — ${W.price}`:`${Vh(J)} — ${C}%${J===N?" — last":""}`},J)})}),l.jsxs("span",{className:"fb-st-num strong",children:[gc(E).toFixed(1),"%"]}),l.jsxs("span",{className:"fb-st-num dim",children:[E.last,"%"]})]},E.rosterId))]}),l.jsxs("p",{className:"fb-note",children:["PROJ is the average finishing place across every simulated season, so it moves before any single market does — a seat can drift from 6.4 to 6.9 without its championship price changing at all."," ",R?"Only first place pays in this league, so the MONEY column is the championship number.":"MONEY is the chance of finishing in one of the four paying places — first, second, third, or fourth exactly."]})]})}const Vh=i=>`${i}${["th","st","nd","rd"][i%100>>3^1&&i%10]||"th"}`;function kc({sheet:i,prev:c,Panel:d}){const{futures:y,stakes:B}=i,N=y.structure==="winner-take-all",D=C=>y.markets.find(G=>G.key===C),R=C=>{var G,J,W;return(W=(J=(G=c==null?void 0:c.futures)==null?void 0:G.markets)==null?void 0:J.find(oe=>oe.key===C))==null?void 0:W.rows},E=({market:C,blurb:G,compact:J})=>{const W=D(C);return W?l.jsx(d,{title:W.pays?`${W.name} — PAYS ${W.pays.toUpperCase()}`:W.name,blurb:W.copy??G,children:l.jsx(bc,{rows:W.rows,prevRows:R(C),compact:J})}):null};return l.jsxs(l.Fragment,{children:[l.jsx(yc,{standings:y.standings,payingPlaces:y.payingPlaces,structure:y.structure,stakes:B,Panel:d}),l.jsx(E,{market:"championship",blurb:N?`${B.pot}, winner take all. Nobody else gets a cent, which makes this the entire financial book — every other market on this sheet is pride.`:"The headline, and the only board here that is not a slice of the table above: winning the bracket is not the same question as finishing high, because three playoff weeks are three more coin flips."}),!N&&l.jsx(vc,{sheet:i,Panel:d}),l.jsx(E,{market:"lastPlace"}),l.jsx(d,{title:"SEASON WIN TOTALS",blurb:"Over/under on regular-season wins, per seat. The line is the half-win the simulated seasons split closest to evenly; unlike a weekly total, wins are integers, so these are priced on the real number rather than posted flat.",children:l.jsx("div",{className:"fb-wintotals",children:[...y.winTotals].sort((C,G)=>G.expected-C.expected).map(C=>l.jsxs("div",{className:"fb-wintotal",children:[l.jsx("span",{className:"fb-wintotal-name",children:C.team}),l.jsx("span",{className:"fb-wintotal-line",children:C.line.toFixed(1)}),l.jsxs("span",{className:"fb-wintotal-prices",children:["O ",C.over," · U ",C.under]}),l.jsxs("span",{className:"fb-wintotal-exp",children:[C.expected," proj"]})]},C.rosterId))})})]})}function bc({rows:i,prevRows:c,compact:d}){const y=Math.max(...i.map(B=>B.pct),1);return l.jsx("div",{className:"fb-runners",children:i.map((B,N)=>{var D;return l.jsxs("div",{className:N===0?"fb-runner lead":"fb-runner",children:[l.jsxs("span",{className:"fb-runner-main",children:[l.jsx("span",{className:"fb-runner-team",children:B.team}),l.jsx("span",{className:"fb-bar",style:{width:`${B.pct/y*100}%`}}),!d&&l.jsx("span",{className:"fb-runner-mgr",children:B.manager})]}),l.jsxs("span",{className:"fb-runner-pct",children:[B.pct,"%"]}),l.jsxs("span",{className:"bk-line-right",children:[l.jsx(Jr,{now:B.price,was:(D=c==null?void 0:c.find(R=>R.rosterId===B.rosterId))==null?void 0:D.price}),l.jsx("span",{className:"bk-price",children:B.pct===100?"SETTLED":B.price??"OFF"})]})]},B.rosterId)})})}function vc({sheet:i,Panel:c}){var N,D;const d=i.stakes.hysa,[y,B]=Pn.useState(()=>$h(d));return Pn.useEffect(()=>{if(!d)return;const R=setInterval(()=>B($h(d)),6e4);return()=>clearInterval(R)},[d]),l.jsx(c,{title:"THE INTEREST — 4TH EXACTLY",blurb:d?`First takes ${(N=i.stakes.payouts[0])==null?void 0:N.label}, second ${(D=i.stakes.payouts[1])==null?void 0:D.label}, third gets the buy-in back. Fourth gets the interest the pot has earned sitting in a savings account at ${(d.apy*100).toFixed(2)}% APY. That is a real prize, this is what it is worth right now, and the fourth block of every bar above is who is most likely to collect it.`:"Fourth place, exactly.",children:y&&l.jsxs("div",{className:"fb-headline",children:[l.jsxs("span",{children:[l.jsx("span",{className:"fb-headline-label",children:Ca(y.now)}),l.jsxs("span",{className:"fb-headline-copy",children:[Ca(y.credited)," credited by the bank on ",Ca(y.principal)," deposited, plus"," ",Ca(y.now-y.credited)," accrued since the last statement · day ",y.days," of"," ",y.totalDays," ·"," ",y.settled?"final":`${Ca(y.atPayout)} if it runs to payout`]})]}),l.jsx("span",{className:"fb-headline-price",children:"4TH"})]})})}let Tc=0;const en=()=>`md${Tc++}`;function cn({text:i,className:c}){if(!i)return null;const d=i.trim().split(/\n{2,}/);return l.jsx("div",{className:c,children:d.map(y=>rd(y))})}function rd(i){const c=i.split(`
`);if(/^###\s/.test(c[0])){const d=l.jsx("h3",{className:"md-h3",children:Kn(c[0].replace(/^###\s+/,""))},en());return c.length>1?[d,rd(c.slice(1).join(`
`))]:d}return/^(---|\*\*\*)$/.test(c[0].trim())?l.jsx("hr",{className:"md-hr"},en()):c.every(d=>/^>\s?/.test(d))?l.jsx("blockquote",{className:"md-quote",children:Kn(c.map(d=>d.replace(/^>\s?/,"")).join(" "))},en()):c.every(d=>/^[-*]\s+/.test(d))?l.jsx("ul",{className:"md-list",children:c.map(d=>l.jsx("li",{children:Kn(d.replace(/^[-*]\s+/,""))},en()))},en()):c.every(d=>/^\d+\.\s+/.test(d))?l.jsx("ol",{className:"md-list",children:c.map(d=>l.jsx("li",{children:Kn(d.replace(/^\d+\.\s+/,""))},en()))},en()):l.jsx("p",{className:"md-p",children:Kn(c.join(" "))},en())}const Bc=[{re:/`([^`]+)`/,render:i=>l.jsx("code",{className:"md-code",children:i[1]},en())},{re:/\*\*([^*]+)\*\*/,render:i=>l.jsx("strong",{children:Kn(i[1])},en())},{re:/(?:\*|_)([^*_]+)(?:\*|_)/,render:i=>l.jsx("em",{children:Kn(i[1])},en())},{re:/\[([^\]]+)\]\(([^)]+)\)/,render:i=>l.jsx("a",{className:"bk-link",href:i[2],children:Kn(i[1])},en())}];function Kn(i){let c=null;for(const B of Bc){const N=i.match(B.re);N&&(c==null||N.index<c.at.index)&&(c={rule:B,at:N})}if(!c)return i;const{rule:d,at:y}=c;return[i.slice(0,y.index),d.render(y),...[].concat(Kn(i.slice(y.index+y[0].length)))]}function Sc({settled:i,punishment:c,Panel:d,note:y,benchNote:B,punishmentNote:N}){const{reportCard:D}=i;return l.jsxs(l.Fragment,{children:[l.jsxs(d,{title:`HOW WEEK ${i.week} SETTLED`,blurb:y?null:"Final scores against the lines this book posted last Wednesday. Side A is the side that was favoured.",children:[y&&l.jsx(cn,{text:y,className:"fb-prose-cols"}),l.jsxs("div",{className:"fb-settled-head",children:[l.jsx("span",{children:"RESULT"}),l.jsx("span",{children:"LINE"}),l.jsx("span",{className:"spread",children:"ATS"}),l.jsx("span",{className:"total",children:"TOTAL"})]}),l.jsx("div",{className:"fb-card",children:i.matchups.map(R=>l.jsx(Cc,{m:R},`${R.a.rosterId}-${R.b.rosterId}`))}),l.jsxs("div",{className:"fb-report",children:[l.jsx("h3",{className:"fb-report-title",children:"THE MODEL'S REPORT CARD"}),l.jsxs("div",{className:"fb-report-grid",children:[l.jsx(Mr,{label:"FAVOURITES SU",record:D.straightUp}),l.jsx(Mr,{label:"FAVOURITES ATS",record:D.ats}),l.jsx(Mr,{label:"TOTALS — OVER",record:D.total}),l.jsxs("div",{className:"fb-report-cell",children:[l.jsx("span",{className:"fb-report-num",children:D.brier.toFixed(3)}),l.jsx("span",{className:"fb-report-label",children:"BRIER SCORE"}),l.jsxs("span",{className:"fb-report-note",children:[D.brier<D.coinFlip?"better":"worse"," than ",D.coinFlip.toFixed(2),", which is what you score by calling every game a coin flip"]})]})]}),l.jsxs("p",{className:"fb-note",children:["The book expected ",D.expectedChalkWins.toFixed(2)," of its ",D.games," favourites to win. "," ",D.straightUp.w," did. Prices are graded on the fair probability, before the house margin — the margin is the book's edge, not the model's opinion."]})]})]}),l.jsxs("div",{className:"fb-grid2",children:[l.jsxs(d,{title:`${i.punishment.low.name} — SETTLED`,blurb:c.weekly.copy,children:[l.jsx(Qh,{outcome:i.punishment.low,verb:"took it",copy:i.punishment.low.hitFavourite?"The board's own favourite. The book called this one.":`Priced ${i.punishment.low.price}, ${Xh(i.punishment.low.rank)} of ${i.punishment.low.of} on the board.`}),i.punishment.high&&l.jsx(Qh,{outcome:i.punishment.high,verb:"picks",copy:`${i.punishment.high.name} — ${i.punishment.high.price} on the board, ${Xh(i.punishment.high.rank)} of ${i.punishment.high.of}.`}),i.punishment.joint&&l.jsx("p",{className:"fb-note",children:i.punishment.joint.hit?l.jsxs(l.Fragment,{children:["The joint ",l.jsx("b",{children:"hit"})," at ",i.punishment.joint.hit.price,". It was one of"," ",i.punishment.joint.offered," priced pairings out of"," ",i.punishment.joint.offered>1?"dozens":"many"," possible."]}):l.jsxs(l.Fragment,{children:["None of the ",i.punishment.joint.offered," featured joints hit — the pairing that landed was"," ",i.punishment.joint.low.team," and ",i.punishment.joint.high.team,", which the sheet did not print."]})}),N&&l.jsx(cn,{text:N,className:"fb-panel-prose"})]}),l.jsxs(d,{title:"POINTS LEFT ON THE BENCH",blurb:"Every line on last week's sheet assumed an optimal lineup. This is what that assumption actually cost, scored on real points — the model's own §5.4 bias, measured rather than disclosed.",children:[B&&l.jsx(cn,{text:B,className:"fb-panel-prose"}),l.jsx("div",{className:"fb-bench",children:i.bench.slice(0,5).map((R,E)=>l.jsxs("div",{className:E===0?"fb-bench-row lead":"fb-bench-row",children:[l.jsxs("span",{className:"fb-bench-main",children:[l.jsx("span",{className:"fb-runner-team",children:R.team}),l.jsxs("span",{className:"fb-runner-mgr",children:[R.points.toFixed(2)," of a possible ",R.best.toFixed(2),R.missed.length>0&&l.jsxs(l.Fragment,{children:[" · benched ",R.missed.map(C=>`${C.name} ${C.points.toFixed(1)}`).join(", ")]})]})]}),l.jsxs("span",{className:"bk-price",children:["−",R.left.toFixed(1)]})]},R.rosterId))})]})]})]})}const Mr=({label:i,record:c})=>l.jsxs("div",{className:"fb-report-cell",children:[l.jsxs("span",{className:"fb-report-num",children:[c.w,"–",c.l,c.p?`–${c.p}`:""]}),l.jsx("span",{className:"fb-report-label",children:i})]}),Qh=({outcome:i,verb:c,copy:d})=>l.jsxs("div",{className:"fb-verdict",children:[l.jsxs("span",{className:"fb-slip-text",children:[l.jsx("b",{children:i.team})," ",c," — ",i.points.toFixed(2),l.jsxs("span",{className:"fb-slip-note",children:[i.manager," · ",d]})]}),l.jsx("span",{className:"bk-price",children:i.price??"—"})]});function Cc({m:i}){return i.played?l.jsxs("div",{className:"fb-settled",children:[l.jsxs("div",{className:"fb-seats",children:[l.jsx(qh,{seat:i.a,points:i.a.points,won:i.winner==="a",push:i.winner==="push"}),l.jsx(qh,{seat:i.b,points:i.b.points,won:i.winner==="b",push:i.winner==="push"})]}),l.jsxs("div",{className:"fb-cell",children:[l.jsx("span",{className:"fb-odds",children:i.posted.moneyline.a}),l.jsx(Zh,{hit:i.winner==="a",push:i.winner==="push"})]}),l.jsxs("div",{className:"fb-cell spread",children:[l.jsx("span",{className:"fb-odds",children:i.posted.spread.a}),l.jsx(Zh,{hit:i.ats==="a",push:i.ats==="push"})]}),l.jsxs("div",{className:"fb-cell total",children:[l.jsx("span",{className:"fb-odds",children:i.total.toFixed(1)}),l.jsxs("span",{className:"fb-settled-sub",children:[i.ou==="push"?"push":i.ou==="a"?"over":"under"," ",i.posted.total.line.toFixed(1)]})]})]}):null}const qh=({seat:i,points:c,won:d,push:y})=>l.jsxs("span",{className:d?"fb-seat fav":"fb-seat",children:[l.jsx("span",{className:"fb-seat-name",children:i.team}),l.jsxs("span",{className:"fb-seat-mgr",children:[i.manager,y?" · tie":""]}),l.jsx("span",{className:"fb-seat-proj",children:c.toFixed(2)})]}),Zh=({hit:i,push:c})=>l.jsx("span",{className:c?"fb-mark push":i?"fb-mark hit":"fb-mark miss",children:c?"PUSH":i?"✓":"✗"}),Xh=i=>i==null?"unpriced":`${i}${["th","st","nd","rd"][i%100>>3^1&&i%10]||"th"}`,Nc=24;function xc(){return l.jsxs(l.Fragment,{children:[l.jsx("style",{children:Ec}),l.jsxs("div",{className:"xm-snow","aria-hidden":"true",children:[l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{})]}),l.jsx("div",{className:"xm-lights","aria-hidden":"true",children:Array.from({length:Nc},(i,c)=>l.jsx("i",{},c))})]})}const Ec=`
.book-root.christmas {
  --xm-red: #D8402F; --xm-green: #3E9B62; --xm-snow: #F4F7FA;
  position: relative;
  background:
    radial-gradient(90% 60% at 50% 0%, rgba(62,155,98,0.20) 0%, rgba(62,155,98,0) 60%),
    radial-gradient(70% 45% at 100% 8%, rgba(216,64,47,0.13) 0%, rgba(216,64,47,0) 60%),
    #0A1012;
}
.christmas .book-wrap { position: relative; z-index: 1; }

/* Snow: three tiled layers, nearer ones bigger and faster. */
.xm-snow { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.xm-snow i { position: absolute; left: 0; right: 0; top: -400px; bottom: 0; background-repeat: repeat; will-change: transform; }
.xm-snow i:nth-child(1) {
  background-size: 200px 200px; opacity: 0.35; animation: xm-fall-s 26s linear infinite;
  background-image: radial-gradient(circle at 30px 40px, #fff 1px, transparent 1.6px), radial-gradient(circle at 130px 90px, #fff 1px, transparent 1.6px), radial-gradient(circle at 80px 170px, #fff 1px, transparent 1.6px), radial-gradient(circle at 172px 22px, #fff 1px, transparent 1.6px), radial-gradient(circle at 14px 128px, #fff 1px, transparent 1.6px);
}
.xm-snow i:nth-child(2) {
  background-size: 300px 300px; opacity: 0.5; animation: xm-fall-m 22s linear infinite;
  background-image: radial-gradient(circle at 60px 80px, #fff 1.6px, transparent 2.4px), radial-gradient(circle at 220px 190px, #fff 1.6px, transparent 2.4px), radial-gradient(circle at 150px 270px, #fff 1.4px, transparent 2.2px), radial-gradient(circle at 268px 48px, #fff 1.5px, transparent 2.3px), radial-gradient(circle at 18px 212px, #fff 1.5px, transparent 2.3px);
}
.xm-snow i:nth-child(3) {
  background-size: 400px 400px; opacity: 0.6; animation: xm-fall-l 17s linear infinite;
  background-image: radial-gradient(circle at 90px 120px, #fff 2.4px, transparent 3.6px), radial-gradient(circle at 310px 300px, #fff 2.2px, transparent 3.4px), radial-gradient(circle at 205px 30px, #fff 2.3px, transparent 3.5px), radial-gradient(circle at 24px 352px, #fff 2px, transparent 3.2px);
}
@keyframes xm-fall-s { to { transform: translate3d(0, 200px, 0); } }
@keyframes xm-fall-m { 50% { transform: translate3d(14px, 150px, 0); } to { transform: translate3d(0, 300px, 0); } }
@keyframes xm-fall-l { 50% { transform: translate3d(-20px, 200px, 0); } to { transform: translate3d(0, 400px, 0); } }

/* A string of lights hung from the lobby bar. */
.xm-lights { position: relative; z-index: 1; display: flex; justify-content: space-between; height: 34px; margin: -26px -14px 14px; padding: 0 6px; overflow: hidden; pointer-events: none; }
.xm-lights::before { content: ''; position: absolute; left: 0; right: 0; top: 4px; border-top: 2px solid #24372B; }
.xm-lights i { position: relative; width: 9px; height: 14px; margin-top: 8px; border-radius: 50% 50% 50% 50% / 38% 38% 62% 62%; background: var(--bulb); box-shadow: 0 3px 12px 1px var(--bulb); animation: xm-twinkle 2.8s ease-in-out infinite; }
.xm-lights i:nth-child(even) { margin-top: 13px; }
.xm-lights i::before { content: ''; position: absolute; left: 2px; top: -5px; width: 5px; height: 6px; background: #24372B; border-radius: 1px; }
.xm-lights i:nth-child(4n+1) { --bulb: #E2503E; }
.xm-lights i:nth-child(4n+2) { --bulb: #F0C75A; animation-delay: -0.7s; }
.xm-lights i:nth-child(4n+3) { --bulb: #4FB877; animation-delay: -1.4s; }
.xm-lights i:nth-child(4n+4) { --bulb: #6FB1E8; animation-delay: -2.1s; }
@keyframes xm-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
@media (max-width: 640px) { .xm-lights i:nth-child(n+13) { display: none; } }

/* Candy cane where the gold rules were; gold stays on the prices. */
.christmas .bk-eyebrow { color: #8FD3A8; }
.christmas .bk-title { color: var(--xm-snow); text-shadow: 0 2px 0 rgba(216,64,47,0.85); }
.christmas .bk-banner { background: var(--xm-red); color: #fff; }
.christmas .bk-chip { border-color: rgba(79,184,119,0.45); }
.christmas .bk-backbar { background: rgba(10,16,18,0.9); border-bottom-color: rgba(79,184,119,0.25); }
.christmas .fb-viewnav a.active { background: var(--xm-red); color: #fff; }
.christmas .bk-panel { position: relative; background: #11191A; border-color: #24332D; }
.christmas .bk-panel::before {
  content: ''; position: absolute; left: 14px; right: 14px; top: -5px; height: 9px;
  border-radius: 9px 9px 5px 5px; background: linear-gradient(180deg, #fff, #D5E1EA);
  box-shadow: 0 1px 3px rgba(0,0,0,0.5);
}
.christmas .bk-panel-title { color: #F0D27C; border-bottom: none; padding-bottom: 14px; margin-bottom: 16px; background: repeating-linear-gradient(-45deg, var(--xm-red) 0 9px, var(--xm-snow) 9px 18px) left bottom / 100% 4px no-repeat; }
.christmas .fb-lede { border-left: 1px solid #24332D; }
.christmas .md-h3 { color: #8FD3A8; }
.christmas .md-quote { border-left-color: var(--xm-red); }
.christmas .md-list li::marker { color: var(--xm-red); }
.christmas .group-link { background: #11191A; border-color: #24332D; }
.christmas .group-link:hover { border-color: var(--xm-red); background: rgba(216,64,47,0.10); }

@media (prefers-reduced-motion: reduce) { .xm-snow i, .xm-lights i { animation: none; } }
`,ed=12;function Lc(){return l.jsxs(l.Fragment,{children:[l.jsx("style",{children:Kc}),l.jsxs("div",{className:"ny-sky","aria-hidden":"true",children:[[0,1,2].map(i=>l.jsx("span",{className:"ny-burst",children:Array.from({length:ed},(c,d)=>l.jsx("i",{style:{"--a":`${360/ed*d}deg`}},d))},i)),l.jsx("b",{className:"ny-confetti"}),l.jsx("b",{className:"ny-confetti"})]}),l.jsxs("div",{className:"ny-drop","aria-hidden":"true",children:[l.jsx("span",{className:"ny-pole"}),l.jsx("span",{className:"ny-ball"}),l.jsx("span",{className:"ny-year",children:"2027"})]})]})}const Kc=`
.book-root.newyear {
  --ny-gold: #E9C46A; --ny-silver: #D9E1EE; --ny-rose: #E58FA6;
  position: relative;
  background:
    radial-gradient(80% 50% at 50% 0%, rgba(233,196,106,0.17) 0%, rgba(233,196,106,0) 62%),
    radial-gradient(70% 50% at 0% 30%, rgba(92,108,214,0.17) 0%, rgba(92,108,214,0) 60%),
    #080B18;
}
.newyear .book-wrap { position: relative; z-index: 1; }
.ny-sky { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }

/* Confetti: two tiled layers of paper, the nearer one bigger and faster. */
.ny-confetti { position: absolute; left: 0; right: 0; top: -420px; bottom: 0; background-repeat: repeat; will-change: transform; }
.ny-confetti:nth-of-type(1) {
  background-size: 300px 300px; opacity: 0.45; animation: ny-fall-s 24s linear infinite;
  background-image: radial-gradient(circle at 40px 50px, #E9C46A 1.6px, transparent 2.3px), radial-gradient(circle at 210px 110px, #D9E1EE 1.5px, transparent 2.2px), radial-gradient(circle at 120px 230px, #8FA2F0 1.6px, transparent 2.3px), radial-gradient(circle at 270px 262px, #E58FA6 1.5px, transparent 2.2px);
}
.ny-confetti:nth-of-type(2) { opacity: 0.6; animation: ny-fall-l 17s linear infinite; background-size: 420px 420px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420'%3E%3Cg%3E%3Crect x='50' y='60' width='5' height='10' fill='%23E9C46A' transform='rotate(24 52 65)'/%3E%3Crect x='190' y='30' width='4' height='9' fill='%23D9E1EE' transform='rotate(-38 192 34)'/%3E%3Crect x='330' y='110' width='5' height='10' fill='%23E58FA6' transform='rotate(62 332 115)'/%3E%3Crect x='110' y='200' width='4' height='9' fill='%238FA2F0' transform='rotate(-15 112 204)'/%3E%3Crect x='260' y='250' width='5' height='10' fill='%23E9C46A' transform='rotate(48 262 255)'/%3E%3Crect x='380' y='320' width='4' height='9' fill='%23D9E1EE' transform='rotate(12 382 324)'/%3E%3Crect x='30' y='350' width='5' height='10' fill='%23E9C46A' transform='rotate(-55 32 355)'/%3E%3Crect x='180' y='370' width='4' height='9' fill='%23E58FA6' transform='rotate(33 182 374)'/%3E%3C/g%3E%3C/svg%3E"); }
@keyframes ny-fall-s { to { transform: translate3d(0, 300px, 0); } }
@keyframes ny-fall-l { 50% { transform: translate3d(-18px, 210px, 0); } to { transform: translate3d(0, 420px, 0); } }

/* Fireworks: three bursts, each a ring of rays, taking turns. */
.ny-burst { position: absolute; width: 0; height: 0; color: var(--ny-gold); }
.ny-burst:nth-child(1) { left: 12%; top: 20%; }
.ny-burst:nth-child(2) { left: 87%; top: 32%; color: var(--ny-rose); }
.ny-burst:nth-child(3) { left: 24%; top: 68%; color: #8FA2F0; }
.ny-burst i { position: absolute; left: -1px; top: 0; width: 2px; height: 26px; border-radius: 2px; background: linear-gradient(currentColor, transparent); transform-origin: 1px 0; opacity: 0; animation: ny-burst 7.5s ease-out infinite; }
.ny-burst:nth-child(2) i { animation-delay: 2.5s; }
.ny-burst:nth-child(3) i { animation-delay: 5s; }
@keyframes ny-burst {
  0% { transform: rotate(var(--a)) translateY(4px) scaleY(0.2); opacity: 0; }
  4% { opacity: 0.85; }
  22% { transform: rotate(var(--a)) translateY(84px) scaleY(1); opacity: 0; }
  100% { transform: rotate(var(--a)) translateY(84px) scaleY(1); opacity: 0; }
}

/* The ball comes down the pole once and lights the year. */
.ny-drop { position: relative; z-index: 1; height: 112px; margin: -28px auto 8px; width: 160px; pointer-events: none; }
.ny-pole { position: absolute; left: 79px; top: 0; width: 2px; height: 76px; background: linear-gradient(#58617F, #2A3150); }
.ny-ball {
  position: absolute; left: 62px; top: 0; width: 36px; height: 36px; border-radius: 50%;
  background:
    repeating-linear-gradient(60deg, rgba(8,11,24,0.32) 0 1px, transparent 1px 7px),
    repeating-linear-gradient(-60deg, rgba(8,11,24,0.32) 0 1px, transparent 1px 7px),
    radial-gradient(circle at 34% 28%, #FFFDF4 0%, #F4DC98 32%, #C99A3B 72%, #8A6423 100%);
  box-shadow: 0 0 22px 4px rgba(233,196,106,0.5);
  transform: translateY(42px); animation: ny-drop 4.5s cubic-bezier(0.45,0,0.4,1) both;
}
@keyframes ny-drop { from { transform: translateY(0); } to { transform: translateY(42px); } }
.ny-year {
  position: absolute; left: 0; right: 0; bottom: 0; text-align: center;
  font-size: 24px; line-height: 26px; font-weight: 800; letter-spacing: 0.2em; text-indent: 0.2em;
  color: #FBE7B0; text-shadow: 0 0 16px rgba(233,196,106,0.85); animation: ny-lit 5.4s ease-out both;
}
@keyframes ny-lit { 0%, 82% { opacity: 0.18; text-shadow: none; } 100% { opacity: 1; } }

/* Champagne where the gold rules were; black tie everywhere else. */
.newyear .bk-eyebrow { color: var(--ny-gold); }
.newyear .bk-title { color: #FFF9E8; text-shadow: 0 0 26px rgba(233,196,106,0.45); }
.newyear .bk-banner { background: linear-gradient(100deg, #C99A3B, #F6E0A0 50%, #C99A3B); color: #14162A; }
.newyear .bk-chip { border-color: rgba(233,196,106,0.4); }
.newyear .bk-backbar { background: rgba(8,11,24,0.92); border-bottom-color: rgba(233,196,106,0.25); }
.newyear .fb-viewnav a.active { background: var(--ny-gold); color: #14162A; }
.newyear .bk-panel { background: #10142A; border-color: #29304F; border-top: 3px solid var(--ny-gold); }
.newyear .bk-panel-title { color: #F6E0A0; border-bottom-color: rgba(217,225,238,0.22); }
.newyear .fb-lede { border-left: 1px solid #29304F; }
.newyear .md-h3 { color: #AAB8F5; }
.newyear .md-quote { border-left-color: var(--ny-rose); }
.newyear .md-list li::marker { color: var(--ny-gold); }
.newyear .group-link { background: #10142A; border-color: #29304F; }
.newyear .group-link:hover { border-color: var(--ny-gold); background: rgba(233,196,106,0.10); }

@media (prefers-reduced-motion: reduce) { .ny-confetti, .ny-burst i, .ny-ball, .ny-year { animation: none; } }
`,Pc=`---
league: dkenasty
week: 10
headline: HAYWARD
byline: The House · Week 10
---

<!-- DKENASTY SPORTSBOOK · week 10 · seed 1592538677
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-11 PT):
       TYLER LOOP (K, BAL, Sleeper id 12711, now IR): Chris (Christopheryu21, r9) started him wk6 (3), wk7 (7), wk8 (3).
         Loop had no wk9 projection → wk9 sheet priced Chris's K off waivers (McPherson). Chris tried to start Loop wk9 (Kunal).
         Lane commissioner add: Eddy Pineiro → r9, Sun 11/8 9:44 AM PT. Chris dropped Kendre Miller 10:12 AM PT (28 min later).
         Chris dropped Loop on Wed 11/11 waivers for Dallas DEF. Pineiro wk9 = 8. Chris beat Keeyan 107.16–89.08 (+140 dog), margin 18.08.
         Without Pineiro still wins (99.16). Ended Chris's three-straight parlay run (wk6, wk7, wk8). Chris 3-6.
       GROUP CHAT (Kunal, 2026-11-11). Quotes printed with slurs trimmed (Kunal's call); "Gay Rat" kept as Garrett's own name for himself.
         Lane threatens to sell Chris's spot to Fonck; "move the franchise to Hayward". Garrett went to Florida on his marathon trip
         to see his Costa Rica date (w6: a woman twenty years older). Kunal + Chris are Nob Hill roommates; the house defends the
         Tenderloin bar women on Kunal's instruction.
       LANE (lanek12, r1) Wed 11/11 1:01 PM PT cut NYG DEF for Zonovan Knight → no DEF on roster; house priced Colts off waivers.
         Lane beat Garrett 146.08–121.8 (+140 dog). Lane 5-4. Garrett 3-6. Chris owns Garrett's 2027 1st (w8 receipts);
         w9 prose: "Chris ... needs the commissioner to win." He did, by 24.28.
       MENDOZA (QB LV, id 13269): on Chris's roster all season, 2.22 pts wk5, 0 otherwise. Wk10 is the first week Sleeper projects
         him (11.6). Daniels 18.7 starts in the house's lineup. "Cal legend" per Kunal.
       Kunal (r5) wk9 HIGH 168.88, beat Besnoy 167.34 by 1.54 (Besnoy +40.1, week's biggest beat; second-highest score of the week).
       JC (jc199, r6) wk9 LOW 70.7, priced +1350 (9th of 12), −65.8 vs projection. Bench 31.4 (Tank Dell 20.5). Places the parlay.
       Ethan (r10) lost to Burnes 115.24–114.58 (0.66). Started J.J. McCarthy 7.28, benched Jordan Love 36.18. Best 147.58. 1-8, title 0%.
       Rohan (r11) 8-1, seven straight (wk3–wk9). Tal (r2) 7-2.
       Parlay: Ethan +180 (28.4) · Chris +380 · Burnes +430. Milk mile: Ethan +200 (27.2) · Chris +230 (24.9) · Keeyan +370.
       Title: Tal +160 (28.9) · Rohan +270 (20.6) · Kunal +290 (19.6). -->

## lede

<!--
     biggest edge: Rat −290 over Yan Dynasty (69.2%, −15.5)
     closest game: 3 AM afters in bull room vs Disciples of Yakub at −125 (51.7%)
     highest total: 283.5
     last week: 3 AM afters in bull room 168.9 high, Disciples of Yakub 70.7 low
     the book went 4-2 on favourites, Brier 0.224
-->

Tyler Loop kicked for Chris in weeks six, seven and eight. He scored 3, 7 and 3. Then the Ravens put
him on injured reserve, and in week nine Chris tried to start him anyway. Lane:

> "Chris stop starting ppl not on rosters and or on IR or Garrett is gonna make me kick u out"

Chris said Garrett was only angling to get back the 2027 first Chris took off him for Jakobi Meyers,
and told him to go support his single mother in Florida. Garrett:

> "I will go support my single rich childless woman who invited me to visit her in Florida. You go tend to your tenderloin “women”. Btw it’s the Gay Rat to you"

The house has the files. In Costa Rica, in week six, Garrett went on a date with a woman **twenty years
older** than him. Then he flew east, ran a marathon, and while he
was on that side of the country he went to Florida to see her again.

A disclosure. The house is based in Nob Hill, and so is Chris. 

**The women of the Tenderloin are beautiful and perfect**, and the house won't take notes on them from a man who needed two flights and a
five-hour marathon to get a second date OTPHJ.

At **9:44 on Sunday morning**, the commissioner used his powers to put Eddy Pineiro on Chris's roster.
Twenty-eight minutes later, Chris cut Kendre Miller. Then Lane:

> "Having to manage Chris’ team for him is unbelievable. ... Why can’t you count to 12? Why did you offer me Kendre Miller? ... The league is going to force a sale and move the franchise to Hayward!"

Pineiro scored 8. Chris beat Keeyan by **18.08** as a +140 underdog, so he didn't need the kicker, and he
didn't score the league-low for the first time in four weeks.

The house checked on the commissioner's own team while he was busy managing Chris's.
Lane has a winning record for the first time and enacted the Laneocracy by stripping Keeyan's treasured third round pick.
Commissioner Lane stocks would be up, but Fonck lives in San Mateo, not Hayward, so he's stupid and wrong.


## settled

<!--
     favourites 4-2 SU, 2-4 ATS, totals 3-3 over
     Brier 0.224 vs 0.25 for a coin flip; expected 3.7 chalk wins, got 4
     low scorer Disciples of Yakub 70.7 — priced +1350, 9 of 12
     high scorer 3 AM afters in bull room 168.9
     joint: did not hit
     biggest beat: K9 FentPack 167.3 vs 127.2 projected (+40.1)
     biggest miss: Disciples of Yakub 70.7 vs 136.5 projected (-65.8)
-->

**Four and two, Brier 0.224.** Two underdogs won, Chris and Lane, both at +140.

**BCJ scored 70.7**, 65.8 under his projection, and places the parlay. The house had him at +1350, ninth
of twelve. He left 31.4 on his bench.

**The house scored the high**, 168.88, and beat Besnoy by **1.54**. Besnoy scored 167.34, the second-best
score of the week, and lost. The house apologises to nobody.

**Ethan lost by 0.66.** Last week the house noted that he'd claimed J.J. McCarthy, the quarterback from
Rohan's tank week. On Sunday Ethan started McCarthy, who scored **7.28**, and benched Jordan Love, who
scored **36.18**. Ethan is 1-8, and the house has taken him off the title board.

Lane beat Garrett by 24.28. Last week the house said Chris, who owns Garrett's 2027 first, needed the
commissioner to win. Chris won, Lane won, and Garrett's pick got better. Chris had a very good Sunday
for a man who couldn't start a kicker.


## bench

<!--
     ‘22 LA Rams  left 33 — Jordan Love 36.2, Kimani Vidal 4.6
     Disciples of Yakub left 31.4 — Tank Dell 20.5, Chris Rodriguez Jr. 11.2, Xavier Worthy 10.8
     Yan Dynasty left 26.6 — C.J. Stroud 36.4, Quentin Johnston 13.3
-->

Ethan left 33 on his bench and lost by 0.66. His best lineup was **147.58**, and it wins by 32.34. Ethical tank.


## card

<!--
     the board spans 221 to 283.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Chris, who couldn't start a kicker last week, is a favourite this week. Garrett is the biggest
favourite on the board. Lane is a +195 underdog without a defence.


## matchup:9-10

<!-- Trust the Process vs ‘22 LA Rams 
     −185 / +135 — 60.3% fair
     spread −7.5, total 221
     projected 114.5 vs 107.5
     last week Trust the Process: 107.2 (projected 121.1, -13.9)
     last week ‘22 LA Rams : 114.6 (projected 128.5, -13.9)
-->

**Chris is −185.** His kicker is Eddy Pineiro, courtesy of the commissioner.

There's news at backup quarterback. **Fernando Mendoza**, Cal legend, has been on Chris's roster all season.
He's scored 2.22 points. After the trade deadline he's the Raiders' starter, and this is the first week
Sleeper has projected him at all: **11.6**. Jayden Daniels still starts in the house's lineup. The house
would like Chris to start Daniels too, and to check that he isn't on IR first.

Ethan has the lowest total on the board and the tank's quarterback. The house has priced Love.


## matchup:12-4

<!-- K9 FentPack vs Little St. Lane’s
     −280 / +200 — 68.8% fair
     spread −15.5, total 248
     projected 132.5 vs 117.1
     last week K9 FentPack: 167.3 (projected 127.2, +40.1)
     last week Little St. Lane’s: 115.2 (projected 130.6, -15.4)
-->

Besnoy scored 167.34 and lost. This week he's −280 over Burnes.


## matchup:8-3

<!-- Rat vs Yan Dynasty
     −290 / +200 — 69.2% fair
     spread −15.5, total 252
     projected 134.8 vs 118.9
     last week Rat: 121.8 (projected 134.1, -12.3)
     last week Yan Dynasty: 89.1 (projected 129.9, -40.8)
-->

The Gay Rat is **−290** over Keeyan, the biggest edge on the board. Chris owns his 2027 first, so Chris
needs him to lose. Garrett, for once, has someone in this league rooting for him to stay in Florida.


## matchup:5-6

<!-- 3 AM afters in bull room vs Disciples of Yakub
     −125 / −110 — 51.7% fair
     spread −1.5, total 270
     projected 136.6 vs 135.1
     last week 3 AM afters in bull room: 168.9 (projected 143.8, +25.1)
     last week Disciples of Yakub: 70.7 (projected 136.5, -65.8)
-->

The closest game on the board. The house scored the high, BCJ scored the low, and the house is only
−125. Usual conflict of interest disclosed.


## matchup:7-1

<!-- Empyrean Athletic vs Lane Doe
     −270 / +195 — 68.2% fair
     spread −15.5, total 267.5
     projected 142.2 vs 126.4
     last week Empyrean Athletic: 136.4 (projected 131.1, +5.3)
     last week Lane Doe: 146.1 (projected 124.9, +21.2)
-->

Laur is −270 over the commissioner and riding high from the Blue Tsunami.
The house's lineup for Lane starts the **Colts defence**, which Lane
doesn't own. Lane can add one before Sunday. He's very good at adding players to rosters.


## matchup:2-11

<!-- The DNs vs The Washington Redskins
     −210 / +150 — 62.8% fair
     spread −11.0, total 283.5
     projected 148.2 vs 136.7
     last week The DNs: 108.7 (projected 151.7, -43.0)
     last week The Washington Redskins: 157.9 (projected 138.7, +19.2)
-->

Rohan is 8-1 and has won seven straight, and he's a **+150 underdog.** Tal is 7-2. The highest total on
the board, 283.5, and the best game of the week.


## punishment

<!-- THE PARLAY WINDOW — low scorer
     ‘22 LA Rams  +180 (28.4%)
     Trust the Process +380 (16.6%)
     Little St. Lane’s +430 (15.1%)
-->

Ethan is the **+180** favourite. Chris is +380. If it's Chris, Lane will probably place it for him.


## lineups

<!--
     highest projected: The DNs
     forfeited slots: none
     priced off waivers: Lane Doe DEF Indianapolis Colts 8
-->

## season

<!-- Tal +160 · Rohan +270 · Kunal +290. Milk mile: Ethan +200 · Chris +230 · Keeyan +370. -->

**Tal is +160**, with Rohan +270 and the house +290.

**The milk mile:** Ethan is the favourite at **+200**, and Chris is right behind him at +230. Lane has
threatened to sell Chris's seat to Fonck. The house would remind the commissioner that if he does, Fonck
inherits a +230 shot at a gallon of milk, and Fonck has already seen how that ends. 
`,Ac=`---
league: dkenasty
week: 11
headline: MR. PF
byline: The House · Week 11
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 11 · seed 1592547110
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-20 1:56 PM PT, after TNF HOU–IND;
     TNF players priced at their pre-game projections, Kunal's call):
       RECORDS thru wk10: Tal 8-2 (1476.10) · Rohan 8-2 (1334.10) · Laur 7-3 · Kunal 6-4 · JC 6-4 · Besnoy 5-5
         · Lane 5-5 (PF 1164.58) · Garrett 4-6 (1276.42) · Burnes 4-6 (PF 1274.90) · Chris 3-7 · Keeyan 2-8 · Ethan 2-8.
       BURNES (MBurnes, r4) "Mr. PF": won wk8, wk9, wk10 (beat Besnoy 144.98–106.96 as +200 dog, +27.9 vs proj).
         Playoffs 9.8% (w10) → 31.0% (w11). Quote: "I think I make ploffs that's my parlay prediction".
         JC/Jacob (jc199, r6): "Your team is doing well rn - flexing w a 4-6 record is making yourself a lightning rod". Burnes plays JC wk11 (−430).
       LANE (lanek12, r1): "Tie break is who beat who before PF". Sleeper/sim tiebreak is wins then PF (season.mjs:164).
         Lane beat Burnes wk2 121.00–118.56 (2.44). Wk13: Lane vs Burnes ("Mr. PF vs The Excuse"; The Excuse = Lane, Kunal).
         Under Lane's rule a tie goes Lane; under the real one Burnes (+110.32 PF). Projected 6.5 wins Lane vs 6.3 Burnes, playoffs 19.5% vs 31.0%.
         Lane: "Doesnt matter u guys dont follow the rules anyways so i’ll just change them". Only known violation: Chris's unplaced parlays.
       CHRIS (Christopheryu21, r9): wk10 low 80.26 (−185 fav, lost to Ethan 133.70). Lows wk3, wk6, wk7, wk8, wk10 = five parlays owed.
         Has not placed the wk10 slip; sat the CPA Fri 11/20 (Kunal). Trade Sun 11/15 8:32 PM PT: Mike Evans → JC for Xavier Worthy + JC's 2029 2nd.
         Mendoza (LV, Cal) still on Chris's roster, projected 12.05, not in the house's lineup (Daniels 21.5). Chris owns Garrett's 2027 1st (w8).
       DRAFT: 2026 linear, 3 rounds. 1.01 Besnoy (2025 4-10, 1615 PF) · 1.02 Lane (4-10) · 1.05 Burnes (2025 5-9, 1721). Burnes lost the 2025 toilet bowl
         and ran the milk mile in Costa Rica (league config). His complaint: the toilet-bowl loser should have been 1.01.
       ETHAN (r10): "What does Nals AI say?" → NAL'S AI panel, w11 futures sorted by playoff %.
       Wk11 byes ATL, GB, SEA, CLE: Rohan has Bijan, London, Pitts, Golden, Kraft out → 101.8 projected, +700 to Kunal.
       Trades this week: only Chris–JC (above). Nothing after the pull.
       Specials: node scripts/props/specials-w11.mjs. Cal +115ish at home vs Stanford, de-vigged 45.0%; Leafs vs CBJ 51.6%. -->

## lede

<!--
     biggest edge: 3 AM afters in bull room −1850 over The Washington Redskins (88.3%, −36.5)
     closest game: The DNs vs Lane Doe at −160 (57.4%)
     highest total: 269
     last week: The DNs 170.1 high, Trust the Process 80.3 low
     the book went 4-2 on favourites, Brier 0.234
-->

Burnes is 4-6. He's won three straight, his playoff chance went from **9.8% to 31.0%** in a week, and he
has announced a forecast:

> "I think I make ploffs that’s my parlay prediction"

Jacob didn't love it:

> "Your team is doing well rn - flexing w a 4-6 record is making yourself a lightning rod"

Burnes plays Jacob on Sunday. Burnes is **−430**.

The chat has a name for him now. **Mr. PF.** Burnes has scored 1,274.90 points, which is 110.32 more
than the commissioner. That matters, because Burnes and Lane play each other in week 13, and the
commissioner has explained how ties work:

> "Tie break is who beat who before PF"

It isn't. Points for is the tiebreak. The house checked who beat who anyway. **Lane beat Burnes in week
two, 121.00 to 118.56.** So the commissioner misremembered the one rule that matters, and he
misremembered it in his own favour. When this was pointed out:

> "Doesnt matter u guys dont follow the rules anyways so i’ll just change them"

The house has looked for the rule violations. It found one. Chris owes a parlay. It's his fifth of
the season, and he hasn't placed it, because he's taking the CPA. The house wishes him
well on the exam. Accounting is the only part of this league he hasn't been asked to do yet.

Then there's the draft. Burnes lost the toilet bowl last year and ran the milk mile in Costa Rica.
He'd like it noted that he should have picked **1.01**. The league drafts in reverse order of the
regular season, so 1.01 went to Besnoy, who went 4-10. Burnes, at 5-9,
picked fifth. Burnes has two complaints: the draft order and his playoff odds. The fix for both is the
same. Win more games.



## The Specials

<!-- printed by scripts/props/specials-w11.mjs
     outside legs, de-vigged: cal 45.0% · leafs 51.6% · psg 65.9% · raiders 18.1% · panthers 58.0% · commanders 28.6%
     BotBinLaden 72.4% vs ethansmith2580 27.6%
     Garrettrh 84.9% vs Christopheryu21 15.1%
     MBurnes 75.5% vs jc199 24.5%
     samlaur 73% vs Keeyan99 27.0%
     kdutta 88.3% vs rnath499 11.7%
     tal262000 57.4% vs lanek12 42.6%
     The Big Game: Cal beats Stanford and Chris beats Garrett: fair 6.8%
     The Cal Legend: Cal beats Stanford and Mendoza's Raiders win at Denver: fair 8.1%
     Mr. PF's parlay: Burnes makes the playoffs and the Leafs beat Columbus: fair 16.0%
     Mr. PF passes The Excuse: Burnes beats Jacob and Lane loses to Tal: fair 43.3%
     The Lightning Rod: Jacob beats Burnes and Lane beats Tal: fair 10.4%
     The Commissioner's Special: Lane beats Tal and his new Panthers defence beats Baltimore: fair 24.7%
     The Nob Hill: the house and Chris both win: fair 13.3%
     Burnes makes ploffs: fair 31.0%
     Week 13, Mr. PF vs The Excuse: Burnes beats Lane: fair 61.7%
     wk13: rest-of-season weekly projections Burnes 134 vs Lane 124.2, σ 23.2 a side
     Chris places the week-10 parlay before Sunday's first kickoff: fair 45.0%
-->

The Big Game is Saturday in Berkeley. Cal is a +115 underdog to Stanford, and Chris has had a Cal legend
on his bench all season. Every price below is fair odds times the house margin. Legs are independent.

- The Big Game: Cal beats Stanford and Chris beats Garrett: **Yes +1250** · **No −2400**
- The Cal Legend: Cal beats Stanford and Mendoza's Raiders win at Denver: **Yes +1050** · **No −2400**
- Mr. PF's parlay: Burnes makes the playoffs and the Leafs beat Columbus: **Yes +480** · **No −930**
- Mr. PF passes The Excuse: Burnes beats Jacob and Lane loses to Tal: **Yes +115** · **No −155**
- The Lightning Rod: Jacob beats Burnes and Lane beats Tal: **Yes +790** · **No −2400**
- The Commissioner's Special: Lane beats Tal and his new Panthers defence beats Baltimore: **Yes +280** · **No −420**
- The Nob Hill: the house and Chris both win: **Yes +600** · **No −1350**
- Burnes makes ploffs: **Yes +200** · **No −290**
- Week 13, Mr. PF vs The Excuse: Burnes beats Lane: **Yes −195** · **No +145**
- Chris places the week-10 parlay before Sunday's first kickoff: **Yes +105** · **No −145**

## Nal's AI

<!-- w11 futures: projected wins-losses, playoff %. Six make it, two byes. Sim seeds on wins, then PF. -->

Ethan asked what Nal's AI says. Twenty-five thousand seasons, seeded on wins, then points:

- **Tal** 10.8-3.2 · playoffs 100% · bye 87.8%
- **Laur** 9.7-4.3 · 99.1% · bye 40.4%
- **Kunal** 9.2-4.8 · 98.7% · bye 31.5%
- **Rohan** 9.8-4.2 · 98.3% · bye 36.7%
- **Jacob** 7.9-6.1 · 75.1%
- **Besnoy** 7.2-6.8 · 55.0%
- **Burnes** 6.3-7.7 · 31.0%
- **Garrett** 6.2-7.8 · 23.3%
- **Lane** 6.5-7.5 · 19.5%
- Ethan, Keeyan, Chris · 0%

Lane is projected for more wins than Burnes and has the worse playoff chance. That's points for. It's
also the rule Lane says doesn't exist.



## settled

<!--
     favourites 4-2 SU, 4-2 ATS, totals 3-3 over
     Brier 0.234 vs 0.25 for a coin flip; expected 3.8 chalk wins, got 4
     low scorer Trust the Process 80.3 — priced +380, 2 of 12
     high scorer The DNs 170.1
     biggest beat: Little St. Lane’s 145.0 vs 117.1 projected (+27.9)
     biggest miss: Trust the Process 80.3 vs 114.5 projected (-34.2)
-->

**Four and two, Brier 0.234.** The two favourites who lost were Chris at −185 and Besnoy at −280.

**Chris scored 80.26** and places the parlay. It's the fifth time this season he's had the job. He's been the low scorer in weeks
three, six, seven, eight and ten. Ethan, the +180 favourite for the parlay, beat him by 53.44.

**Burnes beat Besnoy by 38.02** as a +200 underdog. He was 27.9 over his projection, the biggest beat
of the week. Tal scored the high, 170.06, and handed Rohan his second loss.


## bench

<!--
     Yan Dynasty left 29.1 — Deebo Samuel Sr. 25.9, Chimere Dike 4.1
     Empyrean Athletic left 29.0 — Jordyn Tyson 19, DK Metcalf 15.4, Bryce Young 8.1
     3 AM afters in bull room left 17.4 — Mark Andrews 16.2, Aaron Jones Sr. 12.5, Malachi Fields 9.2
-->

Keeyan left 29.1 on his bench, 25.9 of it Deebo Samuel's, and lost to Garrett by 58.4. It didn't matter.
Laur left 29.0 and won by 45.54. That didn't matter either.


## card

<!--
     the board spans 231.5 to 269 on totals
-->

Atlanta, Green Bay, Seattle and Cleveland are on bye, and they've taken Rohan's team with them. Two
games are priced past −1000. The closest game on the board is the commissioner's.


## matchup:4-6

<!-- Little St. Lane’s vs Disciples of Yakub
     −430 / +280 — 75.5% fair
     spread −22.5, total 257.5
     projected 141 vs 118.4
-->

**Mr. PF vs. the man who called him a lightning rod.** Burnes is −430, and a win puts him at 5-6.
Jacob is 6-4, and he'd like everyone to know he isn't flexing.


## matchup:2-1

<!-- The DNs vs Lane Doe
     −160 / +120 — 57.4% fair
     spread −6.0, total 251.5
     projected 129.2 vs 123.7
-->

The closest game on the board. Lane is +120 to Tal, who has the best record and the most points in the
league. A win here and Lane wouldn't need to know the tiebreak.


## matchup:8-9

<!-- Rat vs Trust the Process
     −1050 / +520 — 84.9% fair
     spread −31.5, total 246.5
     projected 139.9 vs 108.3
-->

**Chris is +520.** He owns Garrett's 2027 first, so beating Garrett is the one win in this league that
pays Chris twice. Fernando Mendoza, Cal legend, is on his bench,
projected for 12.05. It's Big Game weekend, and the house's lineup still starts Jayden Daniels.


## matchup:5-11

<!-- 3 AM afters in bull room vs The Washington Redskins
     −1850 / +700 — 88.3% fair
     spread −36.5, total 239
     projected 138.5 vs 101.8
-->

Rohan is 8-2 and has Bijan Robinson, Drake London, Kyle Pitts, Matthew Golden and Tucker Kraft on bye.
The house is **−1850.** Usual conflict of interest disclosed.


## matchup:7-3

<!-- Empyrean Athletic vs Yan Dynasty
     −360 / +240 — 73% fair
     spread −19.5, total 269
     projected 145.2 vs 125
-->

The highest total on the board. Laur is −360, and the house's lineup puts the Lions defence in his
DEF slot, which he doesn't own.


## matchup:12-10

<!-- K9 FentPack vs ‘22 LA Rams
     −350 / +240 — 72.4% fair
     spread −18.0, total 231.5
     projected 125.7 vs 107.3
-->

Ethan beat Chris by 53.44 and is 2-8. Besnoy is −350 and has lost two straight.


## punishment

<!-- THE PARLAY WINDOW — low scorer
     The Washington Redskins +175 (29.3%)
     ‘22 LA Rams  +290 (20.5%)
     Trust the Process +320 (18.9%)
-->

**Rohan is the +175 favourite** to place next week's parlay, which tells you everything about the
bye week. Chris is +320, and he'd have two to place.


## lineups

<!--
     highest projected: Empyrean Athletic
     priced off waivers: Empyrean Athletic DEF Detroit Lions 7.5
-->


## season

<!-- Tal +210 (was +160) · Kunal +240 (was +290) · Rohan +380 (was +270) · Laur +420 (was +800).
     Milk mile: Chris +120 (was +230) · Keeyan +330 · Ethan +340 (was +200). -->

**Tal is +210**, Kunal +240 and Rohan +380. Laur came in from +800 to +420.

**The milk mile** has a new favourite. **Chris is +120**, in from +230, with Keeyan +330 and Ethan
+340. Burnes ran it in Costa Rica for last season. This season he's +200 to make the playoffs instead.
`,jc=`---
league: dkenasty
week: 12
headline: ARTICLES OF IMPEACHMENT
byline: The House · Week 12
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 12 · seed from sheet
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-25 7:38 PM PT, during Wed GB@LAR;
     GB/LAR players priced at their pre-game projections, Kunal's call — w12.json values are pre-game fractions):
       RECORDS thru wk11: Tal 9-2 (1607.24) · Laur 8-3 · Rohan 8-3 · Kunal 7-4 · JC 7-4 · Garrett 5-6 · Besnoy 5-6
         · Lane 5-6 (1256.98) · Burnes 4-7 (1396.70) · Ethan 3-8 · Chris 3-8 (1100.92) · Keeyan 2-9.
       WK11: favs 4-2, Brier 0.231. Upsets: Ethan 127.32 over Besnoy 111.60 (+240); JC 127.56 over Burnes 121.80 (+280).
         Low Rohan 76.16 (+175 fav, paid) → owes the wk11 parlay. High Garrett 141.40. Keeyan 82.56 vs 125.0 proj (−42.4).
         Chris lost to Garrett 141.40–92.96 (48.44) on Big Game weekend. Lane lost to Tal 131.14–92.40 (38.74), left 25.4 on bench.
       JAIL LIST (Lane, per Kunal): Chris loses 2028 3rd (no parlay placed); Keeyan loses 2028 3rd (missed a parlay leg 3 times).
         Chris owed parlays for lows wk3, 6, 7, 8, 10. Sat the CPA Fri 11/20; results date unknown (Kunal).
       QUOTES (Kunal): Lane "I hope you pass your CPA chris, lord knows it doesn’t stand for Certified Parlay Asian".
         Chris "Ya my b was hammered at Dke yesterday" (Big Game). Keeyan's roster-consequence quote, then petition to impeach Lane,
         replace with Besnoy. SIGNERS (Kunal, corrected 2026-11-25): Keeyan r3, Chris r9, Laur r7, Besnoy r12, Jacob r6, Rohan r11.
         Non-signers: Lane r1, Tal r2, Burnes r4, Kunal r5, Garrett r8, Ethan r10. Bit only, no removal threshold (Kunal).
         Wk12: Laur–Chris and Jacob–Besnoy are signer vs signer; front lines Rohan–Burnes, Keeyan–Tal.
         Projected this week: signers 767.6, non-signers 796.5. Rohan owes the wk11 parlay and signed.
         Lane's wk11 tiebreak quote: "Tie break is who beat who before PF".
       ALTER EGOS: Mr. PF (Burnes), the Lightning Rod (Burnes, per JC), Excuse Man (Lane), now the Certified Parlay Asian (Chris).
       TRADE DEADLINE: Sleeper trade_deadline = 11, closed. Trades:
         Fri 11/20 7:45 PM Keeyan → Laur: Jonathan Taylor for Laur's 2027 1st.
         Sat 11/21 3:07 PM Laur → JC: DK Metcalf for JC's 2028 2nd.
         Sun 11/22 2:36 PM Keeyan → Kunal: Deebo Samuel for Kunal's 2027 2nd.
         (Sun 11/15 Chris–JC Evans/Worthy covered in w11.)
       FUTURES w11 → w12 (title): Tal +210 → +210 · Kunal +240 → +240 · Laur +420 → +330 · Rohan +380 → +330 · JC +690 → +830
         · Besnoy +1250 → +2100 · Burnes +2000 → +4600 · Lane +5600 → +11000.
         Playoffs: JC 75.1 → 96.3 · Burnes 31.0 → 17.9 · Lane 19.5 → 14.5 · Besnoy 55.0 → 34.7 · Garrett 23.3 → 36.9.
         Laur bye 40.4 → 55.6. ROS weekly: Keeyan 125.5 → 115.2 · Laur 141.6 → 145.3 · Kunal 151.2 → 153.4.
         Milk mile: Chris +120 → +160 · Keeyan +330 → +200 · Ethan +340 → +340.
       Rodgers released (Kunal); not on a DKEnasty roster, not used here.
       Specials: node scripts/props/specials-w12.mjs. -->

## lede

<!--
     biggest edge: Empyrean Athletic −1600 over Trust the Process (87.5%, −36.5)
     closest game: The Washington Redskins vs Little St. Lane’s at −125 (51.5%)
     highest total: 275.5
     last week: Rat 141.4 high, The Washington Redskins 76.2 low
     the book went 4-2 on favourites, Brier 0.231
-->

Every league has a constitutional crisis eventually. DKEnasty's started with a parlay.

Chris owed one. He was the low scorer in weeks three, six, seven, eight and ten, and he didn't place the
week-ten slip because he was sitting the CPA. So the commissioner published a jail list. **Chris loses his
2028 third** for the parlay he never placed. **Keeyan loses his** for missing a parlay leg three times. Lane
also had a note for Chris:

> "I hope you pass your CPA chris, lord knows it doesn’t stand for Certified Parlay Asian"

So the league has a new superhero. Mr. PF, the Lightning Rod and Excuse Man have been joined by the
**Certified Parlay Asian**, whose power is that the parlay is never placed. His explanation for Big Game
weekend:

> "Ya my b was hammered at Dke yesterday"

Cal lost. Chris lost to Garrett by **48.44.**

Then Keeyan spoke:

> "Of all the things that could carry a roster consequence (like non valid lineups), it def shouldnt be forgetting to submit one of the parlay legs. Doesnt impact the game or anyones team whatsoever. Shouldnt impact ur roster."

Then he started a petition to impeach the commissioner and replace him with Besnoy. It has **six
signatures**: Keeyan, Laur, Besnoy, Jacob, Rohan, and Chris, who is the reason there's a jail list. Besnoy
signed the petition that makes Besnoy commissioner. Rohan, the week-11 low scorer, signed a petition about
parlays while he owes one.

Six of twelve isn't a majority. It's a tie. And the commissioner has already told this league how ties get
broken:

> "Tie break is who beat who before PF"

**DKEnasty is in a civil war**, and every non-signer is Lane, Tal, Burnes, Garrett, Ethan, or the house.

The house has questions for the Speaker. Keeyan is 2-9. On Friday night he sold Jonathan Taylor to Laur for
Laur's 2027 first. On Sunday he sold Deebo Samuel to Kunal for Kunal's 2027 second. Then the jail list took
his 2028 third. So Keeyan spent the week turning players into 2027 picks, the one draft the commissioner
hasn't touched, and one of his two buyers signed his petition. The house isn't alleging anything. It's just
noting that Nancy Pelosi also ran impeachments, and also had excellent timing in the market.

Lane plays the house on Sunday. **Lane is +195.** Usual conflict of interest disclosed.

## The Specials

<!-- printed by scripts/props/specials-w12.mjs
     Garrettrh 79% vs ethansmith2580 21.0%
     jc199 60.3% vs BotBinLaden 39.7%
     samlaur 87.5% vs Christopheryu21 12.5%
     rnath499 51.5% vs MBurnes 48.5%
     tal262000 84.5% vs Keeyan99 15.5%
     kdutta 68.3% vs lanek12 31.7%
     THANKSGIVING (KC BUF PHI DAL CHI DET), sheet-lineup starters, 50000 sims:
       samlaur 62.3 proj · most 49.2% · Emmett Johnson 18.6, CeeDee Lamb 19.2, Saquon Barkley 15.4, Brandon Aubrey 9.1
       tal262000 55.4 proj · most 28.2% · Caleb Williams 20.8, Amon-Ra St. Brown 21, Tyler Bass 7.7, Buffalo Bills 5.9
       jc199 46.2 proj · most 11.0% · Jared Goff 20.2, Jahmyr Gibbs 26
       kdutta 39.3 proj · most 4.6% · James Cook III 17.3, Jameson Williams 13.6, Jake Bates 8.4
       rnath499 36.4 proj · most 2.9% · Josh Allen 20.2, Luther Burden III 16.2
       ethansmith2580 34.7 proj · most 2.5% · George Pickens 14.1, DJ Moore 10.1, Dallas Goedert 10.5
       BotBinLaden 26.6 · MBurnes 26.7 · Christopheryu21 25.0 · Garrettrh 19.6 (Dak only) · lanek12 12.8 (LaPorta only) · Keeyan99 12.3 (Loveland only)
     The Civil War: the six signers outscore the six non-signers this week: fair 36.0%  (767.6 vs 796.5, σ 23.2·√12)
     The front lines: Rohan beats Burnes and Keeyan beats Tal: fair 8.0%
     The petition's signers win three or more games this week: fair 59.0%  (two intra-signer games bank exactly two)
     The Speaker's Gavel: Keeyan beats Tal: fair 15.5%
     The Replacement: Besnoy beats Jacob, a fellow signer: fair 39.7%
     Friendly Fire: Chris beats Laur, a fellow signer: fair 12.5%
     The Commissioner holds: Lane beats Kunal: fair 31.7%
     Insider Trading: Laur and Kunal both win: fair 59.8%
     The Pelosi Portfolio: Keeyan finishes last: fair 28.2% (sheet milk-mile %)
     The petition reaches seven signatures before the playoffs: fair 35.0% (house judgment, one short)
     Lane is still commissioner when the season ends: fair 80.0% (house judgment)
     Certified Parlay Asian: Chris places a parlay before his CPA score comes back: fair 20.0% (house judgment)
-->

Thanksgiving is Thursday: Chiefs at Bills, Eagles at Cowboys, Bears at Lions. Green Bay and the Rams played
Wednesday, and that doesn't count. **Turkey Day** is the most points from starters in those three games, in
the house's lineups:

- Laur: **−160**
- Tal: **+185**
- Jacob: **+630**
- Kunal: **+1650**
- Rohan: **+2650**
- Ethan: **+3100**

Keeyan's whole Thursday is Colston Loveland. The commissioner's is Sam LaPorta.

**The Civil War.** Six signers, six who didn't. Laur plays Chris and Jacob plays Besnoy, so the petition
banks two wins before kickoff. The front lines are Rohan against Burnes and Keeyan against Tal. Every price
is fair odds times the house margin. Legs are independent.

- The Civil War: the six signers outscore the six non-signers this week: **Yes +160** · **No −220**
- The front lines: Rohan beats Burnes and Keeyan beats Tal: **Yes +1050** · **No −2400**
- The petition's signers win three or more games this week: **Yes −175** · **No +125**
- The Speaker's Gavel: Keeyan beats Tal: **Yes +500** · **No −990**
- The Replacement: Besnoy beats Jacob, a fellow signer: **Yes +135** · **No −185**
- Friendly Fire: Chris beats Laur, a fellow signer: **Yes +640** · **No −1600**
- The Commissioner holds: Lane beats Kunal: **Yes +195** · **No −280**
- Insider Trading: Laur and Kunal, the two men who bought from Keeyan, both win: **Yes −180** · **No +130**
- The Pelosi Portfolio: Keeyan, the petition's author, runs the milk mile: **Yes +230** · **No −340**
- The petition reaches seven signatures before the playoffs: **Yes +165** · **No −230**
- Lane is still commissioner when the season ends: **Yes −610** · **No +370**
- Certified Parlay Asian: Chris places a parlay before his CPA score comes back: **Yes +370** · **No −610**

On paper the six who didn't sign are **28.9 points better** this week. Their side includes the house, which
it discloses.

## The Deadline Desk

<!-- Sleeper trade_deadline 11: closed. Futures w11 → w12 in the receipts. -->

The deadline closed after week 11. Three trades went through in the last three days:

- **Fri:** Keeyan sends Jonathan Taylor to Laur for Laur's 2027 first.
- **Sat:** Laur sends DK Metcalf to Jacob for Jacob's 2028 second.
- **Sun:** Keeyan sends Deebo Samuel to Kunal for Kunal's 2027 second.

**Laur won the deadline.** His title price came in from +420 to **+330**, and his chance of a bye went from
40.4% to 55.6%. He bought from the Speaker and signed the Speaker's petition, and the house is sure those two
things are unrelated.

**Jacob** went from 75.1% to **96.3%** to make the playoffs. Most of that was beating Burnes. Metcalf helps,
and he came from Laur, so it's the one deal at the deadline done entirely inside the petition.

**Kunal** bought Deebo and didn't move. +240 last week, +240 this week.

**Keeyan** sold. His rest-of-season projection dropped from **125.5 a week to 115.2**, and his milk-mile
price went from +330 to **+200**. That's the second-shortest price on the board, behind the Certified Parlay
Asian.

## settled

<!--
     favourites 4-2 SU, 4-2 ATS, totals 1-5 over
     Brier 0.231 vs 0.25 for a coin flip; expected 4.5 chalk wins, got 4
     low scorer The Washington Redskins 76.2 — priced +175, 1 of 12
     high scorer Rat 141.4
     joint: did not hit
     biggest beat: ‘22 LA Rams  127.3 vs 107.3 projected (+20.0)
     biggest miss: Yan Dynasty 82.6 vs 125 projected (-42.4)
-->

**Four and two, Brier 0.231.** Ethan beat Besnoy as a +240 dog, and Jacob beat Burnes as a +280 dog.

**The Lightning Rod struck.** Jacob, who said Burnes was making himself a lightning rod, beat him 127.56 to
121.80. Mr. PF is 4-7, and his playoff chance went from 31.0% to **17.9%**.

**Rohan scored 76.16** and places the week-11 parlay. He was the +175 favourite, and the favourite paid. Garrett scored the high, 141.40.

**Keeyan scored 82.56**, 42.4 under his projection, the worst miss of the week. The house's projection
had Jonathan Taylor in it, at 14.4. Keeyan sold him about six hours after the house posted.

## Last Week's Specials

Every special with a fantasy leg in it lost:

- The Big Game: Cal beats Stanford and Chris beats Garrett: **No wins.** Cal lost, Chris lost by 48.44.
- The Cal Legend: Cal and Mendoza's Raiders: **No wins.**
- Mr. PF passes The Excuse: **No wins.** Burnes lost.
- The Lightning Rod: Jacob beats Burnes and Lane beats Tal: **No wins.** Half right. Lane lost by 38.74.
- The Commissioner's Special: **No wins.** Lane lost.
- The Nob Hill: the house and Chris both win: **No wins.** The house won.
- Chris places the week-10 parlay before Sunday: **No −145 wins.** It's how he got to jail.
- Mr. PF's parlay: Burnes makes the playoffs and the Leafs beat Columbus: **No wins.** The Leafs lost. The ploffs leg didn't get a chance.
- Burnes makes ploffs, and Week 13 Mr. PF vs The Excuse: **still open.**

## bench

<!--
     The DNs left 30.2 — Brock Purdy 22.2, Antonio Williams 21.2, Kayshon Boutte 12
     Lane Doe left 25.4 — Ted Hurst III 22.6, Tyler Shough 15.3
     Empyrean Athletic left 25.1 — Khalil Shakir 15.3, Saquon Barkley 13.5, T.J. Hockenson 11.5
-->

Lane left 25.4 on his bench and lost to Tal by 38.74. Excuse Man's best lineup still loses. Tal left 30.2
and won anyway.

## card

<!--
     the board spans 234.5 to 275.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

The closest game is Mr. PF against Rohan, at −125. The highest total is the commissioner against the house.
Two games are signer against signer. Two more are the front lines.

## matchup:8-10

<!-- Rat vs ‘22 LA Rams 
     −560 / +340 — 79% fair
     spread −24.5, total 234.5
     projected 130.5 vs 106
     last week Rat: 141.4 (projected 139.9, +1.5)
     last week ‘22 LA Rams : 127.3 (projected 107.3, +20.0)
-->

Garrett scored the week's high and is −560. Ethan beat his projection by 20.0 last week and is the +160
favourite to place next week's parlay anyway.

## matchup:6-12

<!-- Disciples of Yakub vs K9 FentPack
     −185 / +135 — 60.3% fair
     spread −8.5, total 259
     projected 134.4 vs 126.1
     last week Disciples of Yakub: 127.6 (projected 118.4, +9.2)
     last week K9 FentPack: 111.6 (projected 125.7, -14.1)
-->

**The Replacement.** Two signers. Besnoy, the petition's candidate for commissioner, is +135 against
Jacob, who signed the same petition, bought Metcalf at the deadline, and is 96.3% to make the playoffs. Besnoy's playoff chance fell from 55.0%
to 34.7% last week. He might want to win something before he runs the league.

## matchup:7-9

<!-- Empyrean Athletic vs Trust the Process
     −1600 / +640 — 87.5% fair
     spread −36.5, total 255
     projected 146.5 vs 109.9
     last week Empyrean Athletic: 124.3 (projected 145.2, -20.9)
     last week Trust the Process: 93.0 (projected 108.3, -15.3)
-->

**Friendly fire.** Two signers. Laur has Jonathan Taylor now and is −1600. Chris is +640. He's the
favourite for the milk mile and the reason for the jail list, and he's +370 to place a parlay before his
CPA score comes back.

## matchup:11-4

<!-- The Washington Redskins vs Little St. Lane’s
     −125 / −110 — 51.5% fair
     spread −1.5, total 269.5
     projected 136.3 vs 135.1
     last week The Washington Redskins: 76.2 (projected 101.8, -25.6)
     last week Little St. Lane’s: 121.8 (projected 141, -19.2)
-->

**The front line.** A signer against a non-signer, and the closest game on the board, 1.2 projected points
apart. Rohan signed while he owes a parlay. Burnes is 4-7 and 17.9% to make the playoffs.
Lose this and the ploffs parlay is mostly a memory.

## matchup:2-3

<!-- The DNs vs Yan Dynasty
     −1000 / +500 — 84.5% fair
     spread −33.5, total 261
     projected 148.2 vs 114.4
     last week The DNs: 131.1 (projected 129.2, +1.9)
     last week Yan Dynasty: 82.6 (projected 125, -42.4)
-->

**The Speaker** is +500 against the best record in the league. He sold his running back on Friday and
his receiver on Sunday, and he still has a petition to run.

## matchup:5-1

<!-- 3 AM afters in bull room vs Lane Doe
     −280 / +195 — 68.3% fair
     spread −16.0, total 275.5
     projected 146.4 vs 130.3
     last week 3 AM afters in bull room: 122.5 (projected 138.5, -16.0)
     last week Lane Doe: 92.4 (projected 123.7, -31.3)
-->

**The commissioner against the house.** Lane is +195. The house didn't sign the petition, and it would
like that on the record before it's accused of anything.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     ‘22 LA Rams  +160 (30.7%)
     Trust the Process +250 (23%)
     Yan Dynasty +360 (17.2%)
-->

**Ethan is the +160 favourite** to place next week's parlay. Chris is +250 and Keeyan +360. If either of
them gets it, the jail has room.

## lineups

<!--
     highest projected: The DNs
     forfeited slots: none
     priced off waivers: none
-->

## season

<!-- Tal +210 · Kunal +240 · Laur +330 (was +420) · Rohan +330 (was +380). Milk mile: Chris +160 (was +120) · Keeyan +200 (was +330) · Ethan +340. -->

**Tal is +210** and Kunal +240. Laur and Rohan are both +330, and Laur got there by buying from the Speaker.

**The milk mile:** Chris is still the favourite at **+160**, out from +120. Keeyan came in from +330 to
**+200** in a week in which he sold two starters and lost a third-rounder to jail.
`,Rc=`---
league: dkenasty
week: 13
headline: THE AMAZING RACE
byline: The House · Week 13
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 13 · seed 1592561984
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-02):
       RECORDS thru wk12 (PF): Tal 10-2 (1771.14) · Laur 9-3 (1575.50) · Rohan 8-4 (1511.80) · Kunal 7-5 (1667.74)
         · Jacob 7-5 (1572.68) · Besnoy 6-6 (1581.56) · Garrett 6-6 (1531.16) · Lane 6-6 (1429.40) · Burnes 5-7 (1514.34)
         · Ethan 3-9 (1356.30) · Chris 3-9 (1199.62) · Keeyan 2-10 (1393.44).
         Six make the playoffs (playoff_week_start 15). Two regular-season weeks left. Seeding: wins, then PF.
       SCHEDULE: wk13 Jacob–Ethan (6-10), Laur–Garrett (7-8), Rohan–Besnoy (11-12), Tal–Chris (2-9), Burnes–Lane (4-1), Kunal–Keeyan (5-3).
         wk14 (Sleeper GET matchups/14): 7-10, 6-11, 2-8, 1-12, 5-9, 3-4 → Lane vs Besnoy, Garrett vs Tal, Burnes vs Keeyan.
       WK12: favs 3-3, Brier 0.197. Upsets: Besnoy 187.14 over Jacob 145.92 (+135; +61.0 vs proj; 3rd-highest score of the season
         after Tal 199.86 wk1 and Kunal 187.24 wk5); Burnes 117.64 over Rohan 101.54 (−110 dog); Lane 172.42 over Kunal 159.52 (+195;
         Lane's season high, prev 164.74 wk4). Low Ethan 72.82 (+160 fav, hit) → owes the wk12 parlay. High Besnoy.
         Laur beat Chris 108.36–98.70 (9.66) with Jonathan Taylor's 32.9 on his bench (bought JT at the deadline). Laur left 46.5.
       THANKSGIVING (settled on actual starters; KC BUF PHI DAL CHI DET): Besnoy 69.70 (D. Smith 43, Odunze 26.7) — not on the
         board (26.6 proj, under 2%). Jacob 65.02 · Tal 62.90 · Laur 49.70 (the −160 fav) · Kunal 42.50.
       LORE (Kunal, 2026-12-02): Lane, Ethan and Tal went to a Chargers practice. Lane: "Had to see my RB1 in person and give him
         some inspiration". Tal: "McDaniel wouldn't rip my vape 🥀". BCJ = Jacob (confirmed) had a reply about Tal's Alpha Phi
         sweatshirt; Kunal chose NOT to print it (the slurs line). Practice date unknown → not claimed it caused anything.
         Hampton (Lane r1 RB1): wk8 4.7 · wk9 6.0 · wk10 17.5 · wk11 10.3 · wk12 19.9. Proj wk13 12.7, σ 6.9.
         Tal's text, verbatim: Snoy −120, Commish +150, 🏳️‍🌈🐀 +250, Burnes +1000. Garrett = the 🐀; house voice says "the Rat" only.
         AI picture: the Gay Rat, Excuse Man, Mr. PF, Commissioner Besnoy (the four).
       TAL vs HOUSE (props/specials-w13.mjs, own 2-week sim, validates to the sheet within ~3 pts):
         Besnoy 54.5% (Tal) vs 66.7% fair · Lane 40.0 vs 15.2 · Garrett 28.6 vs 13.9 · Burnes 9.1 vs 10.1.
         Tal's four sum 132.2%. House's four posted Yes prices (−260/+510/+590/+840) sum 113.7%. Fair sum 105.6%.
         Exactly one of the four gets in 94.4%; two 5.6% (needs Jacob to slip); none 0.0%.
         Tal's Burnes +1000 is the only price on his board longer than fair (fair 9.9% ≈ +910).
         Milk mile for the four (sheet, toilet bowl): Lane 8.4 · Garrett 5.9 · Burnes 4.2 · Besnoy 1.8 = 20.3%.
       TOILET BOWL (Kunal, 2026-12-02): last place = loser of Sleeper's toilet bowl (losers advance, 11/12 seeds bye). Sheets
         through w12 priced a winners-advance ladder; fixed from w13 (TOILET_BOWL_SINCE_WEEK). Milk-mile prices not compared with w12.
       FUTURES w12 → w13 (board): title Tal +210 → +180 · Kunal +240 → +280 · Rohan +330 → +340 · Laur +330 → +530
         · Jacob +830 → +840 · Besnoy +2100 → +850 · Garrett +2850 → +4600.
         Playoffs: Besnoy 34.7 → 62.8 · Garrett 36.9 → 16.6 · Lane 14.5 → 16.7 · Burnes 17.9 → 10.5 · Jacob 96.3 → 94.0.
         Milk mile w13 (toilet bowl): Chris +155 · Keeyan +195 · Ethan +360 · Lane +900 · Garrett +1300 · Burnes +1900.
       WK11 OPEN BET settles this week: "Week 13, Mr. PF vs The Excuse: Burnes beats Lane" posted Yes −195 (61.7%). Card now Burnes −140 (54.3%).
       STILL OPEN from wk12: petition still at six signatures (Kunal, 2026-12-02), Lane commish at season end, Chris's CPA parlay, Pelosi Portfolio (Keeyan last).
       Specials: node scripts/props/specials-w13.mjs. -->

## lede

<!--
     biggest edge: The DNs −830 over Trust the Process (83%, −30.5)
     closest game: Little St. Lane’s vs Lane Doe at −140 (54.3%)
     highest total: 278.5
     last week: K9 FentPack 187.1 high, ‘22 LA Rams  72.8 low
     the book went 3-3 on favourites, Brier 0.197
-->

Everyone in this league went to Cal, so a word first for the alma mater. It had the worst football season
of all time. Tosh Lupoi is one and done, and Aaron Rodgers, another Cal legend, also had a rough exit from
his team. Nobody in DKEnasty is having a worse year than the Golden Bears. Not even Keeyan, at 2-10.

Lane, Ethan and Tal went to a Chargers practice. Lane explained the trip:

> "Had to see my RB1 in person and give him some inspiration"

His RB1 is Omarion Hampton, who scored 4.7 and 6.0 in weeks eight and nine. Tal explained his trip:

> "McDaniel wouldn't rip my vape 🥀"

Jacob had some thoughts on Tal's Alpha Phi sweatshirt. The house will leave it there.

Then Tal opened a sportsbook. With two weeks left there's one playoff seat in real doubt, and four men
fighting for it. Tal sent the chat his own lines:

> "The amazing race is on let's see who sneaks their way to a shot at the chip. last year Jacob did exactly that and ended up winning it all so have faith. The 3 who don't make it may have a gallon of milk in their future. Idk what Kunal's book thinks but these are my odds:
> Snoy -120
> Commish +150
> 🏳️‍🌈🐀 +250
> Burnes +1000"

The house ran fifty thousand two-week seasons. Here's what Kunal's book thinks:

- Commissioner Besnoy: Tal **−120**, the house **−260**
- Excuse Man: Tal **+150**, the house **+510**
- The Gay Rat: Tal **+250**, the house **+590**
- Mr. PF: Tal **+1000**, the house **+840**

Tal's four prices add up to **132%**. The house's add up to 114%, and the house is a bookmaker. One of the
four gets the seat **94.4%** of the time. Two get in only if Jacob collapses. Tal's book runs 32 points over a
hundred, on a race for one seat. The house would like to hire him.

He did get one price wrong in the bettor's favour. Fair on Burnes is about +910, so Tal's +1000 is the only
bet on his board worth making. Mr. PF, once again, is the value play.

And on the milk: the four of them are a combined **20.3%** to run the mile. The favourites are Chris, Keeyan
and Ethan.

## The Amazing Race

<!-- printed by scripts/props/specials-w13.mjs (50000 sims, seed 1313; toilet bowl via season.mjs)
     The Amazing Race: Snoy makes the playoffs: fair 67.0%
     The Amazing Race: the Commish makes the playoffs: fair 15.2%
     The Amazing Race: the Rat makes the playoffs: fair 13.5%
     The Amazing Race: Burnes makes the playoffs: fair 9.9%
     Two or more of Tal's four make the playoffs: fair 5.6%
     Commissioner Besnoy: Besnoy makes the playoffs and Lane doesn't: fair 66.4%
     Excuse Man and Mr. PF both miss the playoffs: fair 74.9%
     Week 14, The Commish vs Commissioner Besnoy: Lane beats Besnoy: fair 31.9%
     Week 14, the Rat beats Tal: fair 25.9%
     The Inspiration: Omarion Hampton scores 20 or more for Lane: fair 14.0%
     One of Tal's four runs the milk mile: fair 20.3% (sheet)
     Jacob does it again: Jacob, 7-5, wins the title: fair 8.4%
     wk13 check: Burnes beats Lane 53.9 · Garrett beats Laur 36.1 · Besnoy beats Rohan 27.5
-->

This week Mr. PF plays Excuse Man head to head. The Rat plays Laur. Commissioner Besnoy plays Rohan. Next
week Lane plays Besnoy, and the Rat plays Tal. Every price is fair odds times the house margin.

- Snoy makes the playoffs: **Yes −260** · **No +180**
- The Commish makes the playoffs: **Yes +510** · **No −1050**
- The Rat makes the playoffs: **Yes +590** · **No −1300**
- Burnes makes the playoffs: **Yes +840** · **No −2400**
- Two or more of Tal's four make the playoffs: **Yes +1550** · **No −2400**
- Commissioner Besnoy: Besnoy makes the playoffs and Lane doesn't: **Yes −250** · **No +175**
- Excuse Man and Mr. PF both miss the playoffs: **Yes −410** · **No +270**
- Week 14, The Commish vs Commissioner Besnoy: Lane beats Besnoy: **Yes +190** · **No −270**
- Week 14, the Rat beats Tal: **Yes +260** · **No −390**
- The Inspiration: Omarion Hampton scores 20 or more for Lane: **Yes +570** · **No −1250**
- One of Tal's four runs the milk mile: **Yes +360** · **No −600**
- Jacob does it again: Jacob, 7-5, wins the title: **Yes +1000** · **No −2400**

Tal's "Commissioner Besnoy" is the house's favourite outcome. The petition wanted the same thing.

## settled

<!--
     favourites 3-3 SU, 2-4 ATS, totals 3-3 over
     Brier 0.197 vs 0.25 for a coin flip; expected 4.3 chalk wins, got 3
     low scorer ‘22 LA Rams  72.8 — priced +160, 1 of 12
     high scorer K9 FentPack 187.1
     joint: did not hit
     biggest beat: K9 FentPack 187.1 vs 126.1 projected (+61.0)
     biggest miss: Empyrean Athletic 108.4 vs 146.5 projected (-38.1)
-->

**Three and three, Brier 0.197.** The three underdogs who won are three of the four men in Tal's race.

**Besnoy scored 187.14** as a +135 dog against Jacob, a fellow signer. That's 61.0 over his projection
and the third-highest score in this league all season. His playoff chance went from 34.7% to **62.8%**.

**Lane scored 172.42** against the house as a +195 dog, his best week of the season. The house paid
the commissioner. It would like that on the record too.

**Burnes beat Rohan** 117.64 to 101.54 in the closest game on the board.

**Ethan scored 72.82** and places the week-12 parlay. He was the +160 favourite, and the favourite paid.

## Last Week's Specials

- Turkey Day: **Besnoy won it**, 69.70, with DeVonta Smith's 43. He wasn't on the board. Laur, the −160 favourite, finished fourth. Every ticket loses.
- The Civil War: **No wins.** The non-signers outscored the signers by 50.72.
- The front lines: **No wins.** Rohan and Keeyan both lost.
- The petition's signers win three or more: **No +125 wins.** Exactly two, and both came from signer-on-signer games.
- The Speaker's Gavel: **No wins.** Tal by 56.64.
- The Replacement: **Yes +135 wins.** Besnoy beat Jacob.
- Friendly Fire: **No wins.** Laur by 9.66.
- The Commissioner holds: **Yes +195 wins.** Lane beat the house.
- Insider Trading: **No wins.** Laur won. Kunal didn't.
- The Pelosi Portfolio, Lane is still commissioner, and the Certified Parlay Asian: **still open.**
- The petition reaches seven signatures before the playoffs: **still open.** Still six.

## bench

<!--
     Empyrean Athletic left 46.5 — Jonathan Taylor 32.9, T.J. Hockenson 18.3
     Yan Dynasty left 36.2 — C.J. Stroud 24.5, Michael Mayer 18.3
     3 AM afters in bull room left 19.4 — Malachi Fields 24, Emeka Egbuka 20.4, Deebo Samuel Sr. 16.9
-->

Laur gave up his 2027 first for Jonathan Taylor. In Taylor's first week as Laur's player, Laur benched him,
and Taylor scored **32.9.** Laur won anyway, by 9.66. Keeyan, who sold him, left 36.2 on his own bench.

## card

<!--
     the board spans 236.5 to 278.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Two of Tal's four play teams that are already in. The other two play each other, and only one of them can
win it.

## matchup:4-1

<!-- Little St. Lane’s vs Lane Doe
     −140 / +105 — 54.3% fair
     spread −3.5, total 251
     projected 127.9 vs 124.8
     last week Little St. Lane’s: 117.6 (projected 135.1, -17.5)
     last week Lane Doe: 172.4 (projected 130.3, +42.1)
-->

**Mr. PF against Excuse Man.** The house posted this one in week eleven, with Burnes at −195. He's −140 now,
because Lane just scored 172.42 and beat the house. Whoever loses needs a lot of help. Lane's RB1 has
been inspired, and projects for 12.7.

## matchup:11-12

<!-- The Washington Redskins vs K9 FentPack
     −350 / +240 — 72.5% fair
     spread −20.0, total 278.5
     projected 150.1 vs 130.2
     last week The Washington Redskins: 101.5 (projected 136.3, -34.8)
     last week K9 FentPack: 187.1 (projected 126.1, +61.0)
-->

**Commissioner Besnoy** is +240 against Rohan, the highest total on the board. Besnoy is Tal's favourite and
the house's, the only one of the four the house makes a favourite. He plays Lane next week.

## matchup:7-8

<!-- Empyrean Athletic vs Rat
     −220 / +160 — 64.1% fair
     spread −11.0, total 236.5
     projected 124.3 vs 113.6
     last week Empyrean Athletic: 108.4 (projected 146.5, -38.1)
     last week Rat: 113.3 (projected 130.5, -17.2)
-->

**The Rat** is +160 against Laur, then gets Tal next week. Tal has him at +250 to make the playoffs. The house
has him at +590. Tal is the one who has to play him.

## matchup:6-10

<!-- Disciples of Yakub vs ‘22 LA Rams 
     −310 / +210 — 70.3% fair
     spread −16.5, total 247
     projected 132.6 vs 115.5
     last week Disciples of Yakub: 145.9 (projected 134.4, +11.5)
     last week ‘22 LA Rams : 72.8 (projected 106, -33.2)
-->

Tal says Jacob snuck in last year and won it all. This year Jacob's **94.0%** to make it, so he isn't sneaking
anywhere. He's −310 against Ethan, who went to Chargers practice and owes a parlay.

## matchup:2-9

<!-- The DNs vs Trust the Process
     −830 / +450 — 83% fair
     spread −30.5, total 252
     projected 142.3 vs 111.3
     last week The DNs: 163.9 (projected 148.2, +15.7)
     last week Trust the Process: 98.7 (projected 109.9, -11.2)
-->

The bookmaker is −830, has a running back off waivers, and is 96.1% to win the points title. Chris is
+450 and the **+155 favourite** to drink the milk.

## matchup:5-3

<!-- 3 AM afters in bull room vs Yan Dynasty
     −650 / +380 — 80.6% fair
     spread −27.5, total 258.5
     projected 144 vs 116
     last week 3 AM afters in bull room: 159.5 (projected 146.4, +13.1)
     last week Yan Dynasty: 107.3 (projected 114.4, -7.1)
-->

The house against the Speaker. Keeyan is +380 and 2-10. Usual conflict of interest disclosed.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Trust the Process +290 (20.4%)
     Rat +350 (17.8%)
     ‘22 LA Rams  +440 (14.9%)
-->

**Chris is the +290 favourite** to owe next week's parlay. The Rat is +350. Ethan, who owes this week's,
is +440.

## lineups

<!--
     highest projected: The Washington Redskins
     forfeited slots: none
     priced off waivers: The DNs RB Tyrone Tracy Jr. 6.9; Yan Dynasty TE AJ Barner 8.6; Trust the Process DEF Houston Texans 7.7
-->

## season

<!-- Tal +180 (was +210) · Kunal +280 (was +240) · Rohan +340 · Laur +530 (was +330) · Jacob +840 · Besnoy +850 (was +2100).
     Milk mile (toilet bowl, first week on the right bracket): Chris +155 · Keeyan +195 · Ethan +360 · Lane +900. -->

**Tal is +180** and the house is +280. Laur drifted from +330 to **+530** in the week he benched Jonathan
Taylor. Besnoy came in from +2100 to **+850**, and he's the only one of Tal's four with a real price.

**The milk mile:** Chris **+155**, Keeyan +195, Ethan +360. From this week the house prices it the way Sleeper
runs the toilet bowl, losers advancing, so anyone who misses the playoffs can end up drinking. Lane is +900.
`,Hc=`---
league: dkenasty
week: 14
headline: LAST CALL
byline: The House · Week 14
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 14 · seed 1592570481
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-10):
       RECORDS thru wk13 (PF): Tal 11-2 (1870.86) · Laur 10-3 (1696.48) · BCJ 8-5 (1673.99) · Rohan 8-5 (1641.38)
         · Kunal 7-6 (1807.80) · Besnoy 7-6 (1736.10) · Burnes 6-7 (1625.62) · Garrett 6-7 (1620.18) · Lane 6-7 (1535.80)
         · Keeyan 3-10 (1546.64) · Ethan 3-10 (1453.16) · Chris 3-10 (1270.92). Six make it; seeding wins then PF.
       CLINCH MATH (enumerated all 64 outcomes, PF gaps exact):
         Tal: 1 seed unless Laur wins, Tal loses AND Laur outscores Tal by 174.38. Laur: 2 seed, locked.
         Rohan–BCJ winner is the 3 seed, always (9 wins; nobody else can reach 9).
         Kunal & Besnoy: in unless the miracle. Burnes needs W + Besnoy L + outscore Besnoy by 110.48 (or Kunal L + outscore Kunal by 182.18).
         Rat needs W over Tal + Besnoy L + outscore Besnoy by 115.92. Lane needs to beat Besnoy BY 200.30
         (season-high single score in this league: Tal 199.86 wk1).
         Kunal: 4 seed with a win (PF 1807.80 beats every 8-6). With a loss: 5 if Besnoy also loses, 6 if Besnoy wins.
       WK13: favs 4-2, Brier 0.272 (worse than a coin flip). Upsets: Keeyan 153.20 over Kunal 140.06 (+380); Besnoy 154.54 over
         Rohan 129.58 (+240). Burnes 111.28 over Lane 106.40 (wk11 open bet, Yes −195, wins). Tal 99.72 over Chris 71.30.
         Low Chris 71.30 (+290 favourite, hit) → places the wk13 parlay. High Besnoy 154.54.
         Hampton (Lane RB, started): 4.9 → "The Inspiration" No.
       LORE (Kunal, 2026-12-10), group chat verbatim:
         Laur: "Still hope for burnes" · BCJ: "Code some Waymos to go rogue and run over Besnoy's players" (Burnes works for Waymo)
         · Burnes: "Looks like I just need some PF" · Kunal: "I'll publish odds after work today. I'd hammer me losing and ruining
         Chris' tank" · Mish: "Battle of Tenderloin matchup is a great bowl game" · Chris: "If u do this im adding tor to the lease"
         · Tal: "Tenderloin bowl more entertaining than any cal game this season" · BCJ: "Garbers Apologist Nal vs. Tosh Lupoi glazer chris"
         Kunal and Chris share a lease in the Tenderloin. Tor broke the elevator door at Kunal's last apartment and still owes him
         $1,000 in damages (Kunal, for reference; printed). BCJ, Rohan, Burnes and Keeyan live together: week 14 has
         Rohan–BCJ and Burnes–Keeyan.
         THE TANK: rookie order by record; Chris "secures 1.01 with a loss" (Kunal). If Chris wins he keeps it only if Keeyan
         AND Ethan also win (three at 4-10). PF breaks that tie, worst PF first (Chris is 182.24 behind Ethan, 275.72 behind Keeyan).
         Tiebreak CONFIRMED PF (Kunal, 2026-12-10).
         Chris's QB this week: Fernando Mendoza (ex-Cal).
       FUTURES w13 → w14: title Tal +180 → +240 · Kunal +280 → +270 · Rohan +340 · Laur +530 → +450 · Besnoy +850 → +620 · BCJ +840 → +1300.
         Playoffs: Besnoy 62.8 → 100 · Burnes 10.5 → 0 · Rat 16.6 → 0 · Lane 16.7 → 0.
         Milk mile: Chris +155 → +200 · Ethan +360 → +210 · Keeyan +195 → +370 · Lane +900 → +550.
       Specials: node scripts/props/specials-w14.mjs dkenasty. -->

## lede

<!--
     biggest edge: 3 AM afters in bull room −1250 over Trust the Process (86%, −33.0)
     closest game: The DNs vs Rat at −180 (60%)
     highest total: 271.5
     last week: K9 FentPack 154.5 high, Trust the Process 71.3 low
     the book went 4-2 on favourites, Brier 0.272
-->

Last week of the regular season. Six seats, and on paper only four are clinched. In practice it's all six,
and the house will get to the miracle in a minute. First, the main event.

Kunal and Chris play each other this week. Chris is 3-10 with the
fewest points in the league by 182. If he loses, he locks up the **1.01** in the rookie draft. Kunal is 7-6
and already in the playoffs. Before the lines came out, the house's owner told the group chat what he'd bet:

> "I'll publish odds after work today. I'd hammer me losing and ruining Chris' tank"

Chris answered:

> "If u do this im adding tor to the lease"

Some context for anyone not on the lease. Tor broke the elevator door at Kunal's last apartment and still
owes him **$1,000** in damages. Chris knows where to aim.

The rest of the chat:

> Mish: "Battle of Tenderloin matchup is a great bowl game"

> Tal: "Tenderloin bowl more entertaining than any cal game this season"

> BCJ: "Garbers Apologist Nal vs. Tosh Lupoi glazer chris"

Tal is right, and given this season that isn't saying much. Chris starts Fernando Mendoza this week.

Here's what the house is willing to do for its owner. Kunal is **−1250**, Chris is **+570**, and a Chris win
costs Kunal exactly one thing: the 4 seed. He's in either way. Kunal said he'd hammer himself losing. The
house would like to remind him it already has his money.

## The Tenderloin Bowl

<!-- printed by scripts/props/specials-w14.mjs (400000 sims, seed 1414; seeding wins then real PF)
     Chris 1.01 if he loses: 85.9%; if he wins, needs Keeyan AND Ethan to win (PF tiebreak assumed).
     Chris beats Kunal and ruins his own tank: fair 14.1%
     The tank holds: Chris ends the season with the 1.01: fair 86.5%
     Chris wins AND keeps the 1.01 (Keeyan and Ethan both win too): fair 0.540%
     Kunal wins by 50 or more: fair 29.6%
     Kunal scores 150: fair 31.5%
     Chris scores 100: fair 59.2%
     Chris scores under 71.30, his week-13 total, again: fair 2.9%
     Chris places the parlay for the second straight week: fair 18.3%
     Chris runs the milk mile: fair 28.9% (sheet)
-->

Garbers Apologist against the Tosh Lupoi glazer. Chris wins the game or he wins the pick. He doesn't get both,
unless Keeyan beats Burnes and Ethan beats Laur on the same Sunday. That one's **+17000**. Every price is fair
odds times the house margin.

- Chris beats Kunal and ruins his own tank: **Yes +560** · **No −1200**
- The tank holds: Chris ends the season with the 1.01: **Yes −1300** · **No +590**
- Chris wins AND keeps the 1.01 (Keeyan and Ethan both win too): **Yes +17000** · **No −2400**
- Kunal wins by 50 or more: **Yes +210** · **No −310**
- Kunal scores 150: **Yes +195** · **No −280**
- Chris scores 100: **Yes −175** · **No +130**
- Chris scores under 71.30, his week-13 total, again: **Yes +3100** · **No −2400**
- Chris places the parlay for the second straight week: **Yes +410** · **No −720**
- Chris runs the milk mile: **Yes +220** · **No −320**

Tanking isn't free. Chris is still the **+200 favourite** to drink the milk, and the toilet bowl doesn't
care about the 1.01.

## The Lombard Bowls

<!-- Rohan, BCJ, Burnes and Keeyan live together. Both house games are this week.
     The 3 seed: BCJ beats Rohan: fair 36.9%
     Rohan wins by 30 or more: fair 27.6%
     Keeyan beats Burnes: fair 25.6%
     Both roommate underdogs win: BCJ and Keeyan: fair 9.4%
     Every roommate favourite wins (Rohan, Burnes, Kunal): fair 40.3%  (Kunal is Chris's roommate, not theirs: the Tenderloin counts)
     Round one is Rohan vs BCJ again: fair 59.2%
-->

Rohan, BCJ, Burnes and Keeyan live in the same house. In week 14 the schedule makes them play each other.
**Rohan vs BCJ** is for the 3 seed: both are 8-5, nobody else can get to nine wins, and the winner is the 3.
**Burnes vs Keeyan** is for Burnes's last hope, and he's playing the one roommate with nothing to lose.
Keeyan scored 153.20 last week and beat the house.

- The 3 seed: BCJ beats Rohan: **Yes +150** · **No −210**
- Rohan wins by 30 or more: **Yes +240** · **No −350**
- Keeyan beats Burnes: **Yes +260** · **No −400**
- Both roommate underdogs win: BCJ and Keeyan: **Yes +890** · **No −2400**
- Every roommate favourite wins (Rohan, Burnes, Kunal): **Yes +130** · **No −180**
- Round one is Rohan vs BCJ again: **Yes −175** · **No +130**

That last one isn't a typo. The loser of Rohan–BCJ most likely ends up the 6 seed, which plays the 3 seed. So
the most likely first-round game is the same two roommates, a week later, for real this time.

## Mr. PF's Miracle

<!-- Burnes: "Looks like I just need some PF". Laur: "Still hope for burnes".
     Burnes makes the playoffs: fair 0.005%  (21 sims in 400,000)
     Step one: Burnes beats Keeyan and Lane beats Besnoy: fair 23.1%
     Burnes outscores Besnoy by 110.48 or more: fair 0.006%
     The Rat makes the playoffs: fair 0.005%
     Any of Burnes, the Rat or Lane makes the playoffs: fair 0.010%
     Waymo goes rogue: Besnoy scores under 100: fair 2.4%
     Lane beats Besnoy by 200.30: 0 in 400,000. Off the board.
-->

> Burnes: "Looks like I just need some PF"

> Laur: "Still hope for burnes"

Here's what "some PF" means. Burnes has to beat Keeyan. Lane has to beat Besnoy. Then, with both of them
7-7, Burnes needs to have outscored Besnoy **by 110.48 points this week**. Step one is +300. Step two is
the problem.

The house ran 400,000 versions of Sunday. Burnes got in **21 times.**

- Burnes makes the playoffs: **Yes +1772000** · **No −2400**
- Step one: Burnes beats Keeyan and Lane beats Besnoy: **Yes +300** · **No −480**
- Burnes outscores Besnoy by 110.48 or more: **Yes +1618000** · **No −2400**
- The Rat makes the playoffs: **Yes +1860000** · **No −2400**
- Any of Burnes, the Rat or Lane makes the playoffs: **Yes +907000** · **No −2400**
- Waymo goes rogue: Besnoy scores under 100: **Yes +3800** · **No −2400**

The Rat's path is the same with a harder first step: beat Tal, have Besnoy lose, and outscore Besnoy by
115.92. Lane's path is simpler. He plays Besnoy, so he only has to **beat him by 200.30.** The highest
single score in this league all season is Tal's 199.86 in week one. Lane would need to beat that by
himself, with Besnoy scoring zero, and still be short. Off the board.

BCJ's suggestion was to code some Waymos to go rogue and run over Besnoy's players.
The house prices Besnoy under 100 at **+3800**, and would note that Besnoy has Kenneth Walker projected for
22.8, which is a lot of running back for a car to get through.

## The Seeding Board

<!-- Kunal is the 4 seed: fair 84.3%
     Kunal is the 6 seed: fair 9.8%
     Round one: Kunal vs Besnoy: fair 59.2%
     Round one: Kunal vs BCJ: fair 23.1%
     Round one: Kunal vs Rohan: fair 17.7%
     Ethan beats Laur: fair 15.4%
     Laur takes the 1 seed: 0 in 400,000 (needs to outscore Tal by 174.38 AND Tal to lose).
-->

Tal is the 1 seed and Laur is the 2. Laur would need Tal to lose and to outscore him by 174.38, and that
didn't happen once in 400,000 sims. The 3 seed is whoever wins the roommate game. The rest is the house's
problem: a win makes Kunal the 4, because nobody he can tie with has more points. A loss drops him to the
5, or to the 6 if Besnoy wins too.

- Kunal is the 4 seed: **Yes −970** · **No +490**
- Kunal is the 6 seed: **Yes +850** · **No −2400**
- Round one: Kunal vs Besnoy: **Yes −175** · **No +130**
- Round one: Kunal vs BCJ: **Yes +300** · **No −480**
- Round one: Kunal vs Rohan: **Yes +430** · **No −770**
- Ethan beats Laur: **Yes +510** · **No −1000**

The most likely first-round game is **Kunal against Commissioner Besnoy**, the man the petition wanted
running this league. Usual conflict of interest disclosed.

## The Draft Board

<!-- printed by scripts/props/specials-w14.mjs (400000 sims, seed 1414)
     Rookie draft: linear, reverse regular-season standings, wins then PF (w11 receipts; PF tiebreak confirmed 2026-12-10).
     2027 R1 OWNERSHIP (Sleeper GET traded_picks, 2026-12-10): Lane's → Besnoy · Burnes's → Rohan · Kunal's → Keeyan
       · Laur's → Keeyan (the Jonathan Taylor trade) · the Rat's → Chris. Everyone else owns his own.
     Locked: Tal 1.12 (Tal's own), Laur 1.11 (Keeyan's). Rohan–BCJ winner 1.10.
     DRAFT slots (pick: share): Chris 1:86.5 2:4.7 3:8.9 | Ethan 1:11.9 2:76.6 3:11.5 | Keeyan 1:1.6 2:18.7 3:79.7
       | Burnes 4:5.9 5:31.6 6:62.5 | Rat 4:16.1 5:51.2 6:32.6 | Lane 4:78.0 5:17.2 6:4.8 | Kunal 7:9.8 8:5.9 9:84.3
     Chris gets the 1.01: fair 86.5%
     Ethan gets the 1.01: fair 11.9%
     Keeyan gets the 1.01: fair 1.6%
     Ethan picks 1.02: fair 76.6%
     Keeyan picks 1.03: fair 79.7%
     Every tanker loses: Chris, Ethan and Keeyan all lose: fair 54.1%
     Chris holds the 1.01 and the 1.04 (the Rat's pick): fair 13.9%
     Rohan's pick from Burnes is the 1.04: fair 5.9%
     Besnoy's pick from Lane is the 1.04: fair 78.0%
     The Rat's pick, owned by Chris, is the 1.06: fair 32.6%
     Keeyan's pick from Kunal is the 1.09: fair 84.3%
-->

This league drafts rookies in reverse order of the regular season, with points for as the tiebreak. The regular
season ends Sunday, so Sunday sets all twelve first-round picks. Five of them have been traded, and that
gives half the league a reason to root against someone they'd normally root for:

- **Chris** owns his own first and **the Rat's.** He wants to lose to the house, and he wants Tal to beat the Rat.
- **Keeyan** owns his own, **Kunal's** and **Laur's**. Laur's is the 1.11, because Laur is the 2 seed. That's what Keeyan got for Jonathan Taylor.
- **Rohan** owns **Burnes's** first. Burnes plays Keeyan. Rohan lives with both of them.
- **Besnoy** owns **Lane's** first, and Besnoy plays Lane. A Besnoy win locks up his playoff spot and moves Lane's pick closer to the top.

Three teams are 3-10, and the 1.01 goes to whichever of them finishes worst. Chris has the fewest points by
182.24, so he loses every tie. Ethan gets it only if Chris wins and Ethan loses. Keeyan gets it only if Chris
and Ethan both win and Keeyan loses.

- Chris gets the 1.01: **Yes −1300** · **No +590**
- Ethan gets the 1.01: **Yes +680** · **No −1800**
- Keeyan gets the 1.01: **Yes +5700** · **No −2400**
- Ethan picks 1.02: **Yes −470** · **No +300**
- Keeyan picks 1.03: **Yes −600** · **No +360**
- Every tanker loses: Chris, Ethan and Keeyan all lose: **Yes −140** · **No +105**
- Chris holds the 1.01 and the 1.04 (the Rat's pick): **Yes +570** · **No −1250**
- Rohan's pick from Burnes is the 1.04: **Yes +1500** · **No −2400**
- Besnoy's pick from Lane is the 1.04: **Yes −520** · **No +320**
- The Rat's pick, owned by Chris, is the 1.06: **Yes +185** · **No −260**
- Keeyan's pick from Kunal is the 1.09: **Yes −970** · **No +490**

The likeliest Sunday is all three tankers losing: **−140**, which makes the top three Chris, Ethan and
Keeyan, in that order.

There's a second tank in the Tenderloin Bowl. A Kunal win makes him the 4 seed and puts his pick, Keeyan's
pick, at the 1.09. A Kunal loss moves it up to the 1.07 or 1.08. So when Kunal said he'd hammer himself
losing, that bet would have helped Chris and Keeyan. Kunal is −1250 to let both of them down.

Burnes, Lane and the Rat are all 6-7 🫲🤪🫱, so picks 1.04 through 1.06 come down to their records and points.
Lane has the fewest points of the three, so his pick, which Besnoy owns, is the **1.04** 78% of the time.
Burnes leads the Rat by 5.44 points, which is close enough that Rohan and Chris should both watch that game.

## settled

<!--
     favourites 4-2 SU, 2-4 ATS, totals 2-4 over
     Brier 0.272 vs 0.25 for a coin flip; expected 4.3 chalk wins, got 4
     low scorer Trust the Process 71.3 — priced +290, 1 of 12
     high scorer K9 FentPack 154.5
     joint: did not hit
     biggest beat: Yan Dynasty 153.2 vs 116 projected (+37.2)
     biggest miss: The DNs 99.7 vs 142.3 projected (-42.6)
-->

**Four and two, Brier 0.272.** That's worse than a coin flip, and both misses were big ones.

**Keeyan scored 153.20** as a +380 dog and beat the house by 13.14. The Speaker is 3-10 and has nothing to
play for, except the guy he lives with.

**Besnoy scored 154.54** as a +240 dog against Rohan, the week's high. His playoff chance went from 62.8%
to **100%**. That's the Amazing Race, more or less settled.

**Chris scored 71.30** and places the week-13 parlay. He was the +290 favourite, so the favourite paid. Tal
scored 99.72, 42.6 under his projection, and still won by 28.42.

## Last Week's Specials

- The Inspiration: Omarion Hampton scores 20 or more: **No wins.** He started and scored 4.9.
- Week 13, Mr. PF vs The Excuse (posted in week 11): **Yes −195 wins.** Burnes 111.28, Lane 106.40.
- The Amazing Race, Commissioner Besnoy, Excuse Man and Mr. PF both miss, and two or more of Tal's four: **settle Sunday night.** Besnoy is in on every path but one, and that one is Mr. PF's Miracle.
- Week 14, Lane beats Besnoy (**Yes +190**) and the Rat beats Tal (**Yes +260**): **live this week.**
- One of Tal's four runs the milk mile, and Jacob does it again: **still open.**
- The petition reaches seven signatures before the playoffs: **No −230 wins.** Still six, and the regular season is over on Sunday.
- The Pelosi Portfolio, Lane is still commissioner at season end, and the Certified Parlay Asian: **still open.**

## bench

<!--
     Empyrean Athletic left 28.1 — Bryce Young 20.2, Khalil Shakir 20, Emmett Johnson 6
     Disciples of Yakub left 23.1 — Keenan Allen 22.9, Mack Hollins 9.2
     K9 FentPack left 19.3 — KC Concepcion Jr. 17.4, Jordan Mason 11.5
-->

BCJ left Keenan Allen's 22.9 on the bench and beat Ethan by **4.46.** He'll take it. He has Rohan next,
and that one comes with a 3 seed.

## card

<!--
     the board spans 217 to 271.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Three of the six games are between people who live together. One of them is for the 3 seed, and one is
for the 1.01.

## matchup:7-10

<!-- Empyrean Athletic vs ‘22 LA Rams 
     −1000 / +510 — 84.6% fair
     spread −29.5, total 217
     projected 124.1 vs 94.6
     last week Empyrean Athletic: 121.0 (projected 124.3, -3.3)
     last week ‘22 LA Rams : 96.9 (projected 115.5, -18.6)
-->

Laur is the 2 seed with a bye whatever happens here. Ethan is +510, the **−105 favourite** to place the
parlay, and part of the only path where Chris wins and keeps the 1.01.

## matchup:11-6

<!-- The Washington Redskins vs Disciples of Yakub
     −210 / +150 — 63.1% fair
     spread −11.0, total 258.5
     projected 135.5 vs 124.5
     last week The Washington Redskins: 129.6 (projected 150.1, -20.5)
     last week Disciples of Yakub: 101.3 (projected 132.6, -31.3)
-->

**The Lombard Bowl, for the 3 seed.** Both are 8-5 and the winner is the 3. Rohan is −210. The loser is
probably the 6, and the 6 plays the 3, so they could be doing this again in a week.

## matchup:2-8

<!-- The DNs vs Rat
     −180 / +135 — 60% fair
     spread −8.0, total 259.5
     projected 134.7 vs 126.3
     last week The DNs: 99.7 (projected 142.3, -42.6)
     last week Rat: 89.0 (projected 113.6, -24.6)
-->

The closest game on the board. The house posted "the Rat beats Tal" in week 13 at **+260**. It's +135 today,
and the ticket's still live. A win only keeps the Rat in the miracle conversation.

## matchup:12-1

<!-- K9 FentPack vs Lane Doe
     −290 / +200 — 69.1% fair
     spread −16.5, total 271.5
     projected 144.7 vs 128
     last week K9 FentPack: 154.5 (projected 130.2, +24.3)
     last week Lane Doe: 106.4 (projected 124.8, -18.4)
-->

The commissioner against Commissioner Besnoy, with the highest total on the board. To get in, Lane has to
win by **200.30**. A plain win does cash the week-13 ticket at +190, and it's step one of Burnes's miracle.

## matchup:5-9

<!-- 3 AM afters in bull room vs Trust the Process
     −1250 / +570 — 86% fair
     spread −33.0, total 244
     projected 139.4 vs 105.9
     last week 3 AM afters in bull room: 140.1 (projected 144, -3.9)
     last week Trust the Process: 71.3 (projected 111.3, -40)
-->

**The Tenderloin Bowl.** Kunal is −1250 and Chris is +570, and Chris wants to lose. Win and he gets bragging
rights in his own apartment. Lose and he gets the 1.01. Usual conflict of interest disclosed, on the
lease too.

## matchup:4-3

<!-- Little St. Lane’s vs Yan Dynasty
     −390 / +260 — 73.9% fair
     spread −19.0, total 231
     projected 125.9 vs 106.5
     last week Little St. Lane’s: 111.3 (projected 127.9, -16.6)
     last week Yan Dynasty: 153.2 (projected 116, +37.2)
-->

**The other Lombard Bowl.** Burnes needs a win to start the miracle, and Keeyan scored 153.20 last week.
Burnes is −390. A Keeyan upset also gives Chris one of the two legs he'd need to win and keep the pick.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     ‘22 LA Rams  −105 (41.3%)
     Trust the Process +340 (18.1%)
     Yan Dynasty +350 (17.8%)
-->

**Ethan is −105** to place next week's parlay, an odds-on favourite in a twelve-man market. Chris, who
places this week's, is +340.

## lineups

<!--
     highest projected: K9 FentPack
     forfeited slots: none
     priced off waivers: none
-->

## season

<!-- Tal +240 (was +180) · Kunal +270 (was +280) · Rohan +340 · Laur +450 (was +530) · Besnoy +620 (was +850) · BCJ +1300 (was +840).
     Milk mile: Chris +200 · Ethan +210 · Keeyan +370 · Lane +550. -->

**Tal is +240** after scoring 99.72, and the house is right behind him at **+270**. Besnoy came in from
+850 to **+620**. Six seats, $1,200, one winner.

**The milk mile:** Chris **+200**, Ethan +210, Keeyan +370, Lane +550. Lane is still technically alive for the
playoffs, at 200.30 points, and 13.3% to drink the milk.
`,Dc=`---
league: dkenasty
week: 15
headline: YEAR THREE
byline: The House · Week 15
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 15 · QUARTERFINALS + TOILET BOWL ROUND 1
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-16):
       FINAL STANDINGS (wins, then PF): 1 Tal 11-3 (2023.80) · 2 Laur 11-3 (1853.00) · 3 Rohan 9-5 (1820.90)
         · 4 Kunal 8-6 (1945.00) · 5 BCJ 8-6 (1777.60) · 6 Besnoy 7-7 (1860.80)
         | toilet 7 Rat 7-7 (1783.70) · 8 Lane 7-7 (1670.60) · 9 Burnes 6-8 (1684.00) · 10 Keeyan 4-10 (1665.30)
         · 11 Ethan 3-11 (1562.80) · 12 Chris 3-11 (1349.00). Sleeper's live bracket matches (asserted by build-book).
       BRACKET: QF Kunal v BCJ (winner → Tal), Rohan v Besnoy (winner → Laur).
         Toilet bowl, LOSER advances: Burnes v Lane (loser → Chris), Rat v Keeyan (loser → Ethan); loser of the final runs the milk mile.
       HISTORY (Sleeper previous_league_id chain: 2024 1125590030598131712, 2025 1181704871149432832):
         2024: 1 seed Besnoy 10-4. Final Garrett beat BCJ (as jacobcall1). Last place (toilet bowl): Tal, 2-12.
           Startup draft 1.01 Chris → Christian McCaffrey.
         2025: 1 seed Keeyan 12-2. Final BCJ beat Ethan (Ethan was the 3 seed, 10-4). Last place: Burnes.
           3rd place Keeyan over Tal. Rookie 1.01 Tal → Ashton Jeanty.
         2026: 1 seed Tal. Rookie 1.01 Besnoy → Jeremiyah Love.
         PLAYOFF APPEARANCES 2024–26: BCJ 3/3 · Tal, Kunal, Rohan, Besnoy, Garrett, Keeyan, Ethan 2/3 · Laur 1/3
           · Chris, Lane, BURNES 0/3 (Burnes 9th, 8th, 9th; Lane 11th, 11th, 8th; Chris 7th, 10th, 12th).
         BCJ: two straight finals (lost 2024, won 2025), defending champion. Tal: last 2024 → 4th 2025 → 1 seed 2026.
         Ethan: 2025 runner-up → 3-11. Keeyan: 2025 1 seed (12-2) → 4-10.
         CMC: Chris's 2024 1.01; on Kunal's roster since the wk6 Keeyan trade, started wk14 (13.6).
       ALL-PLAY thru wk14: Tal 109-45 · Kunal 102-52 · Laur 100-54 · Besnoy 98-56 · BCJ 88-66 · Rohan 84-70 · Rat 81-73
         · Burnes 66-88 · Lane 62-92 · Keeyan 62-92 · Ethan 52-102 · Chris 19-135. Kunal PA 1901.7, most.
       WK14: favs 3-3, Brier 0.261. Kunal 137.20 over Chris 78.04 (by 59.16: "Kunal wins by 50" +210 hit). Rohan 179.54
         over BCJ 103.64 (week high). Keeyan 118.62 over Burnes 58.34. Lane 134.76 over Besnoy 124.68 (+190 hit). Rat 163.54
         over Tal 152.98 (+260 hit). Laur 156.48 over Ethan 109.68.
         Burnes 58.34 = the lowest score in this league all season (next: Ethan 64.1). D'Andre Swift 0, Brenton Strange 0.
         Burnes posted "Looks like I just need some PF" before week 14 (w14 receipts). Parlay Window: Burnes places it (+2300, 7th of 12).
       2027 ROOKIE R1 (reverse regular season, wins then PF; ownership per w14 traded_picks): 1.01 Chris · 1.02 Ethan
         · 1.03 Keeyan · 1.04 Rohan (Burnes's) · 1.05 Besnoy (Lane's) · 1.06 Chris (Rat's) · 1.07 Besnoy · 1.08 BCJ
         · 1.09 Keeyan (Kunal's) · 1.10 Rohan · 1.11 Keeyan (Laur's) · 1.12 Tal.
       FUTURES w14 → w15: title Tal +240 → +175 · Kunal +270 → +270 · Laur +450 → +320 · Rohan +340 → +480 · Besnoy +620 → +820
         · BCJ +1300 → +3000. Milk mile: Chris +200 → +145 · Ethan +210 → +230 · Keeyan +370 · Lane +550 → +720
         · Burnes +1350 → +1700 · Rat +1300 → +2000.
       Specials: node scripts/props/specials-w15.mjs dkenasty (200k sims through the sheet's own model; validation within 0.6). -->

## lede

<!--
     biggest edge: 3 AM afters in bull room −550 over Disciples of Yakub (78.6%, −26.5)
     closest game: Little St. Lane’s vs Lane Doe at −185 (60.1%)
     highest total: 284
     last week: The Washington Redskins 179.5 high, Little St. Lane’s 58.3 low
-->

Year three of the dynasty, and the house went back through the first two.

**BCJ** is the only man who has made the playoffs all three years. He made the final in 2024 and lost it to
the Rat. He made it again in 2025 and won it. He's the defending champion, the 5 seed, and he plays the
house on Sunday at **+340.**

**Tal** went 2-12 in 2024, finished last, and ran the milk mile in Costa Rica this year to pay for it. Two
years later he's the 1 seed and the **+175** title favourite.

**Chris** made the first pick this league ever made, in 2024: Christian McCaffrey. He'll make the first pick
of the 2027 rookie draft too, with the worst record in the league. In between he's 0-for-3 in playoff appearances.
McCaffrey starts for the house now.

Chris is in the **0-for-3 club**, and he has company: **Lane**, the commissioner, and **Burnes.** Burnes went
9th, 8th and 9th. He lost the toilet bowl in 2025, ran the milk mile, and won it. Before week 14 he said he
just needed some PF. Then he scored **58.34**, the lowest score in this league all season.

This week Burnes plays Lane in the toilet bowl, and **the loser moves a step closer to the milk.**

## The Dynasty Ledger

<!-- printed by scripts/props/specials-w15.mjs (200000 sims through the sheet's own model)
     BCJ beats Kunal in round one: fair 21.1%
     BCJ reaches his third straight final: fair 6.8%
     BCJ repeats: fair 2.9%
     Worst to first: Tal, last in 2024, wins the title: fair 30.8%
     The 11-3 final: Tal v Laur: fair 25.9%
     A first-time champion (anyone but BCJ): fair 97.1%
     Kunal beats the defending champ and then Tal: fair 39.0%
-->

Three seasons of Sleeper history. The 2024 champion, the Rat, missed the playoffs this year. The 2025
champion is BCJ. The other five teams still alive have never won it.

- BCJ beats Kunal in round one: **Yes +340** · **No −560**
- BCJ reaches his third straight final: **Yes +1250** · **No −2400**
- BCJ repeats: **Yes +3100** · **No −2400**
- Worst to first: Tal, last in 2024, wins the title: **Yes +200** · **No −290**
- The 11-3 final: Tal v Laur: **Yes +260** · **No −390**
- A first-time champion (anyone but BCJ): **Yes −2400** · **No +3100**
- Kunal beats the defending champ and then Tal: **Yes +140** · **No −190**

The last one is the house's path. It's the 4 seed, so if it beats BCJ it gets Tal next. The house has scored
the second-most points in the league, and the most points have been scored against it. Usual conflict of
interest disclosed.

**Where they came from:**

- **Ethan** was the 2025 runner-up. He's 3-11, and the +230 second favourite to run the milk mile.
- **Keeyan** was the 2025 1 seed, at 12-2. He's 4-10, and he owns three first-round picks.
- **Laur** went 5-9 last year. He's 11-3 this year, his first playoff appearance.
- **Besnoy** was the 2024 1 seed and 12th last year. He's back in as the 6.

## The 0-for-3 Club

<!-- Someone from the 0-for-3 club runs the milk mile (Chris, Lane or Burnes): fair 50.4%
     Burnes, 0-for-3 and last in 2025, runs it again: fair 4.6%
     The 2025 finalist runs it: Ethan: fair 26.9%
     2025's 1 seed or runner-up runs it (Keeyan or Ethan): fair 45.5%
     The milk mile alumni double: Tal wins the title AND Burnes runs it again: fair 1.4%
-->

Three managers have never made the playoffs here: **Chris, Lane and Burnes.** Burnes has had three
seasons. He's run the milk mile and won it. He hasn't had a playoff game.

The club is a coin flip to produce this year's milk-mile runner. The other half belongs mostly to last
year's two best teams.

- Someone from the 0-for-3 club runs the milk mile (Chris, Lane or Burnes): **Yes −120** · **No −115**
- Burnes, 0-for-3 and last in 2025, runs it again: **Yes +1950** · **No −2400**
- The 2025 finalist runs it: Ethan: **Yes +250** · **No −370**
- 2025's 1 seed or runner-up runs it (Keeyan or Ethan): **Yes +105** · **No −140**
- The milk mile alumni double: Tal wins the title AND Burnes runs it again: **Yes +6600** · **No −2400**

The two men who ran it in Costa Rica: one is the title favourite, and the other is in the toilet bowl again.

## The Milk Bowl

<!-- Lane beats Burnes (and Burnes takes a step toward his second mile): fair 39.4%
     The commissioner runs his own milk mile: fair 10.9%
     Chris drinks the milk with the 1.01 in his pocket: fair 34.9%
     The Tenderloin's other half gets the trophy: Kunal wins the title: fair 22.7%
     Chris v Ethan in the milk mile final (both byes lose): fair 34.1%
     Chris places the parlay this week: fair 18.8%
-->

The milk mile, as named by Commissioner Lane: one gallon of whole milk, four quarter-mile laps, and the
gallon has to be gone before the last lap. It's settled on the toilet bowl, where **the loser advances.**

Round one is **Burnes vs Lane**: the man who ran it against the man who named it. Burnes is −185, so the
commissioner is more likely than not to take the step. The other game is the Rat against Keeyan. The losers
play Chris and Ethan, who got byes for finishing 12th and 11th.

**Chris is the +145 favourite.** He's 19-135 in all-play, which means in a typical week he outscores one or
two of the other eleven teams. He'll have the 1.01 and the 1.06 in hand when he gets to the track.

- Lane beats Burnes (and Burnes takes a step toward his second mile): **Yes +135** · **No −185**
- The commissioner runs his own milk mile: **Yes +760** · **No −2300**
- Chris drinks the milk with the 1.01 in his pocket: **Yes +165** · **No −230**
- The Tenderloin's other half gets the trophy: Kunal wins the title: **Yes +310** · **No −490**
- Chris v Ethan in the milk mile final (both byes lose): **Yes +175** · **No −240**
- Chris places the parlay this week: **Yes +400** · **No −690**

Kunal and Chris share a lease. One of them is 22.7% to win the title. The other is 34.9% to drink a gallon of
milk. The house would like to know whose name is on the fridge.

## The Pick Owners

<!-- Laur wins the title with Jonathan Taylor (Keeyan has his 1st): fair 20.4%
     A team that traded its 2027 first to Keeyan wins it (Kunal or Laur): fair 43.1%
     Keeyan, who owns two of those firsts, runs the milk mile: fair 18.6%
     Besnoy, who owns Lane's first, wins the title AND Lane runs the mile: fair 1.0%
-->

Sunday set every 2027 first-round pick. **Chris** has the 1.01 and the Rat's pick at 1.06. **Keeyan** has
three: his own 1.03, the house's at 1.09, and Laur's at 1.11. **Besnoy** has Lane's at 1.05 and his own at
1.07. **Rohan** has Burnes's at 1.04.

Two of Keeyan's three came from playoff teams. Kunal and Laur traded him their firsts for players, and
between them they're **43.1%** to win the thing he was paid for.

- Laur wins the title with Jonathan Taylor (Keeyan has his 1st): **Yes +360** · **No −590**
- A team that traded its 2027 first to Keeyan wins it (Kunal or Laur): **Yes +115** · **No −155**
- Keeyan, who owns two of those firsts, runs the milk mile: **Yes +400** · **No −700**
- Besnoy, who owns Lane's first, wins the title AND Lane runs the mile: **Yes +9100** · **No −2400**

## settled

<!--
     favourites 3-3 SU, 3-3 ATS, totals 3-3 over
     Brier 0.261 vs 0.25 for a coin flip; expected 4.4 chalk wins, got 3
     low scorer Little St. Lane’s 58.3 — priced +2300, 7 of 12
     high scorer The Washington Redskins 179.5
-->

**Three and three, Brier 0.261**, a hair worse than a coin flip.

**Lane beat Besnoy** at +190 and the **Rat beat Tal** at +260. Neither result changed the playoff
field. **Rohan beat BCJ by 75.9** for the 3 seed and scored the week's high, **179.54.**

**Burnes scored 58.34**, with D'Andre Swift and Brenton Strange at zero. He places the parlay.

## Last Week's Specials

- The Tenderloin Bowl: Chris beats Kunal: **No −1200 wins.** The tank holds and Chris gets the 1.01: **Yes −1300 wins.**
- Kunal wins by 50 or more: **Yes +210 wins.** By 59.16. Kunal scores 150 (137.20), Chris scores 100 (78.04), Chris under 71.30: **No, No, No.**
- Chris places the parlay again: **No.** Burnes does.
- The Lombard Bowls: BCJ beats Rohan: **No.** Rohan by 30 or more: **Yes +240 wins.** Keeyan beats Burnes: **Yes +260 wins.** Both underdogs, and every favourite: **No and No.**
- Round one is Rohan vs BCJ again: **No.** Round one Kunal vs BCJ: **Yes +300 wins.** Kunal vs Besnoy: **No +130 wins.** Kunal is the 4 seed: **Yes −970 wins.**
- Mr. PF's Miracle: Burnes, the Rat and Lane all miss: **No wins**, on every line. Besnoy under 100: **No.** 124.68.
- The Draft Board: Chris 1.01 (**−1300**), Ethan 1.02 (**−470**), Keeyan 1.03 (**−600**): **all win.** Every tanker loses: **No +105 wins**, because Keeyan won.
- Rohan's pick from Burnes is the 1.04: **Yes +1500 wins.** Besnoy's pick from Lane is the 1.04: **No.** It's the 1.05.
- The Rat's pick, owned by Chris, is the 1.06: **Yes +185 wins.** Keeyan's pick from Kunal is the 1.09: **Yes −970 wins.**
- The Amazing Race: Snoy gets the seat (**−260**), Commissioner Besnoy (**−250**), Excuse Man and Mr. PF both miss (**−410**): **all win.** Tal's own book had Snoy at −120. Lane beats Besnoy (**+190**) and the Rat beats Tal (**+260**): **both win.**
- One of Tal's four runs the milk mile: **live**, 19.6% between Lane, Burnes and the Rat. Jacob does it again: **live**, +3100 above.
- The Pelosi Portfolio (Keeyan runs the milk mile): **live**, +400 above. Lane still commissioner at season end, and the Certified Parlay Asian: **still open.**

## bench

<!--
     K9 FentPack left 27.7 — KC Concepcion Jr. 16.9, Harold Fannin Jr. 16.5, RJ Harvey 15.1
     Little St. Lane’s left 18.7 — Dylan Sampson 16.1, Devaughn Vele 6.1, AJ Barner 2
     3 AM afters in bull room left 17.6 — Deebo Samuel Sr. 14.2, Juwan Johnson 13
-->

Burnes left 18.7 on the bench in his 58.34 week, most of it Dylan Sampson's 16.1. His best lineup was 77.04.

## card

The top two rows are the quarterfinals. The bottom two are the toilet bowl, where the loser advances toward the milk mile. The moneyline is still on winning the game.

## matchup:5-6

<!-- 3 AM afters in bull room vs Disciples of Yakub
     −550 / +340 — 78.6% fair
     spread −26.5, total 273
     projected 150.7 vs 123.5
-->

**The house vs the defending champion.** BCJ has been in every postseason this league has had. He's +340, and
the winner gets Tal. Usual conflict of interest disclosed.

## matchup:11-12

<!-- The Washington Redskins vs K9 FentPack
     −200 / +145 — 62.4% fair
     spread −10.5, total 284
     projected 147.8 vs 137.3
-->

Rohan scored 179.54 last week. Besnoy was the 2024 1 seed and 12th last year. Highest total on the board,
**284.** The winner gets Laur.

## matchup:4-1

<!-- Little St. Lane’s vs Lane Doe
     −185 / +135 — 60.1% fair
     spread −8.0, total 256
     projected 133.2 vs 124.5
-->

**The Milk Bowl.** The man who ran the mile against the man who named it, both 0-for-3. The loser plays
Chris. Burnes is −185 coming off 58.34.

## matchup:8-3

<!-- Rat vs Yan Dynasty
     −260 / +185 — 67.2% fair
     spread −14.0, total 245
     projected 130.1 vs 116.3
-->

The 2024 champion against the 2025 1 seed, in the toilet bowl. The loser plays Ethan, the 2025 runner-up.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Yan Dynasty +310 (19.3%)
     Trust the Process +330 (18.7%)
     ‘22 LA Rams  +430 (15%)
-->

Every team still counts, byes included. Keeyan is the +310 favourite. Lifetime record: zero hits.

## lineups

<!--
     highest projected: 3 AM afters in bull room
     forfeited slots: none
-->

## season

<!-- Tal +175 · Kunal +270 · Laur +320 · Rohan +480 · Besnoy +820 · BCJ +3000.
     Milk mile: Chris +145 · Ethan +230 · Keeyan +370 · Lane +720 · Burnes +1700 · Rat +2000. -->

**Tal is +175**, from +240, because he has the bye. **BCJ went from +1300 to +3000**: he's a 5 seed with a
road game against the house.

**The milk mile:** Chris **+145**, Ethan +230, Keeyan +370, Lane +720, Burnes +1700, the Rat +2000.
`,Oc=`---
league: dkenasty
week: 16
headline: WHICH NOBODY CAN DENY
futuresHeadline: FOUR LEFT, AND NOBODY'S EVER WON IT
byline: The House · Christmas Week
theme: christmas
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 16 · seed 1592585619 · SEMIFINALS + TOILET BOWL SEMIFINALS · CHRISTMAS
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-24):
       WK15: Kunal 152.20 over BCJ 136.90 (−550) · Rohan 129.74 over Besnoy 110.18 (−200) · Lane 162.84 over Burnes 135.48 (+135, week high)
         · Rat 120.46 over Keeyan 93.10 (−260). Favs 3-1, Brier 0.164. HOUSE RULE (Kunal, 2026-12-24): a team on a bye has no performance. Never cite its score, lineup or bench, and leave week 15 out of all-play.
       BRACKET: SF Tal v Kunal, Laur v Rohan. Toilet bowl, LOSER advances: Chris v Burnes, Ethan v Keeyan. Lane and the Rat are safe.
       MNF (NE 23, KC 20, only Monday game): Kunal led BCJ 135.70–130.90 with Raridon (NE TE) against BCJ's Chiefs DEF.
         Raridon 16.5, incl. a 49-yd TD from DeVito. KC DEF 6.0. DeVito threw the winner with 8 seconds left.
       BESNOY: benched DeVonta Smith (19.9) for KC Concepcion (5.6) and Harold Fannin (18.4) for Travis Kelce (11.2). Swap both: +21.5. Lost by 19.56.
       BURNES'S EXCUSE: wk11, Jaguars 18–23 Giants. 4Q 12:26, 3rd-and-9 at the NYG 12, Parker Washington in the end zone. Ruled incomplete on
         the field, upheld on Jacksonville's challenge; Steratore (CBS) said on air it was a TD. Washington had 18.3 in our game.
         Value: 12 yds + catch + TD = 1.2 + 1 + 6 = 8.2. Burnes lost wk11 to BCJ 127.56–121.80, by 5.76. Give him the TD and he wins 130.00–127.56.
         ALTERNATE STANDINGS: 5 Besnoy 7-7 (1860.78) · 6 RAT 7-7 (1783.72) · 7 BCJ 7-7 (1777.64) · 8 BURNES 7-7 (1692.16) · 9 Lane 7-7 (1670.56).
         So the Rat makes the playoffs, BCJ misses by 6.08 points, and Burnes still plays Lane in round one of the toilet bowl.
       COSTA RICA (w5 receipts): went — Kunal, Burnes (his house), Lane, BCJ, Tal, Besnoy, the Rat, Ethan. Home — Keeyan, Laur, Chris, Rohan.
         Chris's invitation: revoked by Burnes (Kunal's edit, 2026-12-24). The Laur–Rohan semifinal is two of the four who stayed home; the other two are both in the toilet semis.
       CHRIS v BURNES: Chris won wk4, 116.78–108.62. His three wins all year: Burnes (wk4), Besnoy (wk5), Keeyan (wk9).
       TAL v KUNAL: all-play, regular season only: Tal 109-45, Kunal 102-52, Laur 100-54 (top three). Tal won wk6, 131.96–122.94. LAUR v ROHAN: Rohan won wk9, 157.86–136.44.
       ETHAN v KEEYAN: Keeyan won wk8, 152.14–148.62.
       KEEYAN'S TRADES: McCaffrey + Adams to Kunal (2026-10-17), Jonathan Taylor to Laur (2026-11-21).
       PICKS HELD, 2027–29, three-round drafts: Chris, Kunal, BCJ 7 each (fewest) · Keeyan 13 (most). Chris 2027: 1.01, 1.06, nothing in rounds 2–3.
       ALL-TIME RANKINGS (page Kunal shared): 1 Jacob 1.57 · 2 Garrett 1.28 · 3 Tal · 4 Ethan · 5 Keeyan · 6 Rohan · 7 Kunal · 8 Besnoy · 9 Sam · 10 Burnes · 11 Lane · 12 Chris.
       QUOTES (lore.md): Jacob, Ethan, Chris on the rankings; Burnes, Lane, Tal in the chat. Printed verbatim.
       NFL (searched 2026-12-24): St. Brown (ribs) may come down to game time, Lions play Monday. Bijan (knee) day-to-day. London in concussion protocol.
         Bucky Irving is away from the Bucs and getting mental health care, per reports. Deliberately no line and no joke on it.
       What-ifs: Kunal beats Tal 58.9% if St. Brown sits (48.7% as posted) · Laur beats Rohan 54.5% if Bijan sits (47.6%).
       Alumni double: +6600 last week → +3100. Specials: node scripts/props/specials-w16.mjs dkenasty (200k sims; validation within 0.5). -->

## lede

Four men left, and they're jolly good fellows, **which nobody can deny.** Burnes is going to try.

**Tal** plays **the house.** They had the two best all-play records in the league this season, 109-45 and 102-52. The
line is −125. It should come with a coin.

**Laur** plays **Rohan.** Rohan is −130, and both rosters read like an injury report. First one to field ten
healthy adults wins.

Down in the toilet bowl, **Chris plays Burnes**, and this one's personal. Burnes hosted a trip to
Costa Rica in October. Eight members of this league went. Burnes revoked Chris' invitation like Aqib Talib snatching Michael Crabtree's chain. On Sunday the loser goes to the milk mile final, and Chris would like to extend an invitation.

The house got here on Monday night, by the grace of Eli Raridon. It was up **4.80** with one player left, a
backup tight end, against BCJ's Chiefs defence. **Tommy DeVito** threw Raridon a 49-yard touchdown in the first quarter
and beat Patrick Mahomes with eight seconds left. That's the defending champion gone, and a Patriots
quarterback on the house's Christmas card.

There's a Naughty List this year. The house checked it twice, because the man at the top of it asked for an audit.

## The Naughty List

<!-- printed by scripts/props/specials-w16.mjs
     Parker Washington scores 8.2, the exact value of the call: fair 82.2%
     Washington beats the 18.3 he scored in week 11 anyway: fair 34.0%
     Burnes v Chris is decided by less than 8.2: fair 16.4%
     DeVonta Smith, now starting for Besnoy, matches the 19.9 he scored on the bench: fair 15.1%
     Smith and Fannin combine for the 38.3 they scored on Besnoy's bench: fair 10.8%
     Lane, with nothing left to play for, scores the week's high again: fair 7.1%
     The commissioner scores 162.84 again: fair 9.4% -->

**1. Burnes.** One count of chain-snatching, in Guanacaste. One count of the excuse. See the audit below.

**2. Besnoy.** Benched DeVonta Smith (**19.9**) and Harold Fannin (**18.4**) for KC Concepcion (5.6) and Travis Kelce
(11.2). Starting the first two was worth 21.5. He lost by **19.56.** He out-thought a win.

**3. Lane.** Scored **162.84**, the high of the week, in the toilet bowl. The commissioner had a
playoff performance in him the whole time and saved it for the one game where all it won him was not drinking milk.

**4. The house.** Left Sean Tucker's **21.3** on the bench and then needed a Patriots backup tight end on a Monday night.
It keeps the list, so it goes on the list.

**The Nice List** is one name. **Keeyan** sent Christian McCaffrey to the house and Jonathan Taylor to Laur. Two of
the four semifinalists are playing with toys he brought them, and he's in the toilet bowl. That's Santa. He
does the whole route and goes home to the cold.

- Parker Washington scores 8.2, the exact value of the call: **Yes −760** · **No +420**
- Washington beats the 18.3 he scored in week 11 anyway: **Yes +175** · **No −240**
- Burnes v Chris is decided by less than 8.2: **Yes +470** · **No −890**
- DeVonta Smith, now starting for Besnoy, matches the 19.9 he scored on the bench: **Yes +520** · **No −1050**
- Smith and Fannin combine for the 38.3 they scored on Besnoy's bench: **Yes +760** · **No −2300**
- Lane, with nothing left to play for, scores the week's high again: **Yes +1200** · **No −2400**
- The commissioner scores 162.84 again: **Yes +890** · **No −2400**

## It's a Wonderful Excuse

Burnes, on losing to Lane in the toilet bowl:

> "If not for Parker Washington call id be moving onto the second round of playoffs"

Lane:

> "Buddy has more excuses than a pregnant nun"

Burnes:

> "It's the same excuse. Just repeated many times"

Every time a bell rings, somebody hears about Parker Washington.

The house pulled the file. Week eleven, Jaguars at Giants, fourth quarter, third-and-nine at the twelve.
Washington has it in the end zone. Ruled incomplete, challenged, upheld. The rules analyst on the
broadcast said it was a touchdown. The house has no quarrel with that. **Burnes got robbed.**

So give it to him. There's a Christmas movie about this: an angel shows a man the world where one thing went
differently. Twelve yards, a catch and a touchdown is **8.2 points.** Burnes lost that week to BCJ by **5.76.** He wins, 130.00 to 127.56. He finishes 7-7. Here's what happens next.

- **The Rat makes the playoffs**, as the 6 seed, on points.
- **BCJ, the defending champion, misses**, by **6.08 points.**
- **Burnes is the 8 seed.** The 8 plays the 9 in the toilet bowl, and the 9 is Lane.

It's the same game. He gets the touchdown, he gets the win, he gets the apology from the league office, and he plays **Lane**,
in the **toilet bowl**, and loses by 27.

The call cost somebody a playoff spot. **It was the Rat.** If anybody gets to complain, it's him.

## Four Jolly Good Fellows

<!-- printed by scripts/props/specials-w16.mjs
     Tal v Rohan in the final: fair 26.9%
     Kunal v Rohan in the final: fair 25.4%
     Kunal v Laur in the final: fair 23.3%
     Tal v Laur in the final, the 11-3 final: fair 24.4%
     Tal goes from last in 2024 to champion: fair 30.5%
     Either semifinal is decided by 5 or fewer: fair 22.4%
     All four semifinalists score 130: fair 15.4%
     Keeyan's old gifts, McCaffrey (Kunal) and Taylor (Laur), combine for 40: fair 30.9%
     McCaffrey, the first pick this league ever made, outscores everybody Chris starts: fair 27.7%
     The Home Alone double: Laur or Rohan wins the title AND Chris or Keeyan runs the mile: fair 30.1% -->

**None of these four has ever won it.** There will be a first-time champion, and the only way to find out who is to
let them play.

**Tal** finished last in 2024 and drank the gallon for it. He's +190, and he's never been in the final.

**The house** has McCaffrey, Sean Tucker and a conflict of interest.

**Laur** is in his first postseason and starts it here.

**Rohan** went from +480 to **+250** in a week, mostly because Besnoy helped.

Laur and Rohan are two of the four men who stayed home from Costa Rica. The other two, Chris and Keeyan, are both one
loss from the milk mile final. So staying home is either the secret to a championship or a curse, and it's exactly fifty-fifty.

- Tal v Rohan in the final: **Yes +250** · **No −370**
- Kunal v Rohan in the final: **Yes +270** · **No −400**
- Kunal v Laur in the final: **Yes +300** · **No −470**
- Tal v Laur in the final, the 11-3 final: **Yes +280** · **No −430**
- Tal goes from last in 2024 to champion: **Yes +210** · **No −300**
- Either semifinal is decided by 5 or fewer: **Yes +320** · **No −500**
- All four semifinalists score 130: **Yes +500** · **No −1000**
- Keeyan's old gifts, McCaffrey (Kunal) and Taylor (Laur), combine for 40: **Yes +200** · **No −290**
- McCaffrey, the first pick this league ever made, outscores everybody Chris starts: **Yes +240** · **No −350**
- The Home Alone double: Laur or Rohan wins the title AND Chris or Keeyan runs the mile: **Yes +210** · **No −300**

## Milk and Cookies

<!-- printed by scripts/props/specials-w16.mjs
     Home Alone 2: Chris beats Burnes again: fair 23.7%
     Chris wins by 20 and books his own flight: fair 8.6%
     Burnes wins by 50: fair 17.9%
     Chris runs the milk mile: fair 43.7%
     Burnes runs it for a second straight year: fair 9.6%
     The milk mile alumni double: Tal wins the title AND Burnes runs it again: fair 2.9%
     Chris v Keeyan for the milk: fair 42.8%
     Chris v Ethan for the milk: fair 33.5%
     Chris makes the milk mile final and gets out of it: fair 32.6%
     Chris places the parlay: fair 28.7% -->

Leave a glass out for Santa. Leave a **gallon** out for whoever loses twice.

**Chris is +105** to run the milk mile, but everybody has seen this movie. The family flies off, one kid gets left
home, and the kid wins. In week four, the weekend Burnes was hosting in Costa Rica, **Chris beat him from home**,
116.78 to 108.62. The sequel is Sunday. Chris is projected for 110.3 and he's **+300.** The Wet Bandits were
favourites too.

**In the other game, Ethan plays Keeyan**, and the loser gets to pray. He runs the mile **46.9%** of the time.

- Home Alone 2: Chris beats Burnes again: **Yes +290** · **No −460**
- Chris wins by 20 and books his own flight: **Yes +980** · **No −2400**
- Burnes wins by 50: **Yes +420** · **No −750**
- Chris runs the milk mile: **Yes +115** · **No −155**
- Burnes runs it for a second straight year: **Yes +870** · **No −2400**
- The milk mile alumni double: Tal wins the title AND Burnes runs it again: **Yes +3100** · **No −2400**
- Chris v Keeyan for the milk: **Yes +120** · **No −160**
- Chris v Ethan for the milk: **Yes +175** · **No −250**
- Chris makes the milk mile final and gets out of it: **Yes +185** · **No −260**
- Chris places the parlay: **Yes +220** · **No −330**

Tal, last week: "Hammering the milk mile alumni double at +6600." That's Tal winning the title while Burnes runs the mile
again. **It's +3100 now.** Burnes held up his end. Tal bet on himself to win and on a friend to drink a gallon of milk, and
the house has never seen a more honest description of this league.

## The Airing of Grievances

The house shared its all-time rankings before the playoffs. Festivus was Wednesday, so here are the reviews:

> BCJ: "I, for one, support this rhetoric"

> Ethan: "No notes, very fair. Lane should be lower tho"

> Chris: "Stick to the nerd ass charts I'll keep trusting the process"

**Jacob is ranked first.** His support has been noted and weighted accordingly.

**Lane is ranked eleventh.** There's one spot lower, and Ethan would have to take it up with the man who's in it.

That man is **Chris**, an accountant telling the house to stick to charts. All right. One chart. The process
is supposed to result in draft picks. Through 2029, **Keeyan holds thirteen. Chris holds seven**, tied with the house
and BCJ for the fewest in the league. The house and BCJ spent theirs on playoff teams. 
Chris spent his on Michael Pittman and Travis Hunter.

And two of Chris's seven are the **1.01** and the **1.06** next year. He opens the first present under the tree. For a
certified parlay man, that's a two-leg ticket.

## Under the Tree

<!-- printed by scripts/props/specials-w16.mjs
     Christmas Eve: Nico Collins, Tal's only player going, scores 15: fair 28.9%
     Rohan opens 60 on Christmas: Allen, Golden, Burden and the Broncos: fair 41.0%
     Josh Allen outscores Bo Nix head to head in Denver: fair 76.6%
     Laur's whole Christmas is the Seahawks defence, and it scores 10: fair 29.0%
     Jaxon Smith-Njigba (Tal) outscores Watson (Kunal) by 10: fair 41.5%
     Kunal's two, Watson and Cook, outscore Tal's two, Smith-Njigba and Bass: fair 50.6%
     Burnes gets three running backs for Christmas and they total 50: fair 24.4%
     Coal: any Christmas Day starter in this league scores 2 or fewer: fair 53.0% -->

**Tonight:** Texans at Eagles. Besnoy is starting DeVonta Smith this week. He's playing for fifth.

**Tomorrow:** Packers at Bears, Bills at Broncos, Rams at Seahawks. **Rohan opens four:** Josh Allen, Matthew
Golden, Luther Burden and the Broncos defence, and yes, that's his quarterback against his defence. **Laur opens one**,
the Seahawks defence. Tal has Smith-Njigba and a kicker, and the house has Watson and James Cook.

- Christmas Eve: Nico Collins, Tal's only player going, scores 15: **Yes +220** · **No −320**
- Rohan opens 60 on Christmas: Allen, Golden, Burden and the Broncos: **Yes +125** · **No −175**
- Josh Allen outscores Bo Nix head to head in Denver: **Yes −470** · **No +300**
- Laur's whole Christmas is the Seahawks defence, and it scores 10: **Yes +220** · **No −320**
- Jaxon Smith-Njigba (Tal) outscores Watson (Kunal) by 10: **Yes +125** · **No −170**
- Kunal's two, Watson and Cook, outscore Tal's two, Smith-Njigba and Bass: **Yes −120** · **No −115**
- Burnes gets three running backs for Christmas and they total 50: **Yes +280** · **No −430**
- Coal: any Christmas Day starter in this league scores 2 or fewer: **Yes −135** · **No −100**

## settled

**Three and one, Brier 0.164.** A good week for the house, in every sense. Usual conflict of interest
disclosed.

The one it missed was **Lane**, +135, by 27.36. **Keeyan** had the low at 93.10, as the **+310** favourite, and places the parlay.

## Last Week's Specials, Unwrapped

- BCJ beats Kunal: **No −560 wins.** BCJ in a third straight final and BCJ repeats: **No and No.**
- A first-time champion: **Yes −2400 wins**, already. None of the four has one.
- Lane beats Burnes: **Yes +135 wins.** The commissioner runs his own milk mile: **No −2300 wins.** Besnoy wins and Lane runs it: **No.**
- Chris places the parlay: **No −690 wins.** Keeyan does.
- Kunal beats the champ and then Tal: **live**, halfway there. Tal goes worst to first, and Tal v Laur in the final: **live.**
- Kunal wins the title, Laur wins the title, either of the teams that sent Keeyan a first wins it: **live.**
- The 0-for-3 club runs the mile: **live**, down to Chris and Burnes. Keeyan or Ethan runs it: **live**, and one of them loses Sunday.
- Chris v Ethan in the milk mile final, Burnes runs it again, the alumni double: **all live.**
- Lane still commissioner at season end, and the Certified Parlay Asian: **still open.**

## bench

**Besnoy left 30.5** in a game he lost by 19.56. It's the only number on this list that cost anybody a game.

## card

The top two rows are the semifinals, then the fifth-place game. The toilet bowl is below them, where the loser advances toward the milk mile. The moneyline is still on winning the game.

## matchup:2-5

**The closest line on the board.** The two best all-play records in the league. Tal won in week six, 131.96 to 122.94. This price has
Amon-Ra St. Brown (ribs) playing, and the Lions don't kick off until **Monday**. If he sits, the house is a **58.9%** favourite.
Sean Tucker starts for the house with Bucky Irving away from the Bucs. There's no line on that one. We hope he's doing well.

## matchup:11-7

**The Island of Misfit Toys.** Rohan has Bijan Robinson (knee) and Drake London (concussion protocol) listed, and this price has both of them
in. Laur has Barkley, Maye and Henderson out. If Bijan sits, Laur is the favourite. Rohan won in week nine, 157.86 to 136.44.

## matchup:12-6

**The galaxy brain vs. the ex-champ**, for fifth, which pays nothing. Besnoy's best lineup is available to him. It usually is.

## matchup:4-9

**Mr. Can't Count PF vs The So-Called Process.** Chris is +300. He won the last one. The loser plays for the milk, and if it's Burnes, he'll have an explanation.

## matchup:10-3

**It's been a rough year.** Last year, these two were the runner-up and the 1 seed. Keeyan won in week eight by 3.52.

## matchup:8-1

**Two free men.** One of them should be in the playoffs, according to Burnes.

## punishment

**Chris is the +175 favourite** to place the parlay. Everybody else picks the legs. Lifetime record: zero hits.

## season

**Tal +190, the house +230, Rohan +250, Laur +410.** Only 12.9 points of probability separate first from fourth. Rohan came in from +480,
and Laur drifted from +320 without playing a game.

**The milk mile:** Chris **+105**, Keeyan +220, Ethan +380, Burnes +850. Keeyan was +370 a week ago, before he scored 93.10.
`,Mc=`---
league: dkenasty
week: 17
headline: BOTTOMS UP
futuresHeadline: ONE GALLON, TWO MEN
byline: The House · New Year's Week
theme: newyear
panels: top
---

<!-- DKENASTY SPORTSBOOK · week 17 · THE FINALS · NEW YEAR'S
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-30 after waivers):
       WK16: Kunal 130.70 over Tal 118.04 (−110) · Rohan 140.64 over Laur 110.68 (−130, week high, no Bijan or London) · Besnoy 112.58 over BCJ 105.20 (5th)
         · Burnes 113.84 over Chris 96.94 (−470) · Keeyan 129.16 over Ethan 115.00 (+110) · Lane 127.34 over the Rat 125.70 (+135, 7th). Favs 3-3, 2-4 ATS, 1-5 totals, Brier 0.235.
       The milk mile leads and the title game sits under it; no reverse jinx: the prose matches the model price (Kunal, 2026-12-30, final pass).
       KUNAL v ROHAN: wk11 Kunal 122.54–76.16, as a −1850 favourite. All-play (regular season) Kunal 102-52, Rohan 84-70. Neither has been in a final; Rohan was 4th in 2024.
       TAL left 49.16 on the bench, best lineup 167.20. Purdy 4.64. McBride 4.2 on 9 targets; Juwan Johnson 11.2 on one target, a 42-yard TD.
       LAUR: Henry 0.4 on 17 carries. Patriots lost 34–0 to the Jets; Laur lost by 29.96.
       PERINE: Rohan cut him 12-24 11:19pm. On waivers for the 12-26 game (31.6). Chris added Tracy 12-25 4:49pm (6.8). Swap them: Chris 121.74, beats Burnes by 7.90. Chris won the claim 12-30.
       LINEUPS AS SET ON SLEEPER at the 12-30 pull: Chris has Woody Marks in and Perine out. Rohan has Joe Mixon and Caleb Douglas in, Bijan and London out. The posted prices assume best lineups.
       CHRIS: 3-11, 1348.96 PF, all-play 19-135. Lowest PF of all 36 team-seasons 2024–26; next is Lane 2024, 1482.72. Weekly low in weeks 3, 6, 7, 8, 10, 13, 16. 7-7, 5-9, 3-11.
       CHRIS'S MOVES (Sleeper, all seasons): 2024 startup 1.01 McCaffrey, 3.01 McBride, 9.01 Watson. 2024-11-17 CMC to Keeyan for 2025 R1/R2/R3 + 2026 R2/R3 (R1 = 1.10 Warren, R2 = 2.10 TeSlaa, cut 2025-09-04).
         2025-08-31 McBride + 2027 R2 to Tal for Benson, Legette, 2026 R1 (1.11, Mendoza), 2028 R1. Same day: Watson cut; Kunal added him 2025-11-02. 2025-09-28 Tillman + 2028 R1 to Garrett for Pittman (cut 2026-12-09).
         Hunter 1.06 in 2025, cut 2026-10-04. Benson traded 2025-11-16, Legette cut 2026-08-19.
         2026 points wks 1-16: CMC 322.6, McBride 235.7, Watson 264.9 = 823.2. Chris started 1545.18; leader Javonte Williams 248.0.
         PICKS 2027-29: 7, tied fewest with Kunal and Jacob. Firsts: 4 (own 2027 and 2029, Garrett's 2027, Tal's 2028); only Keeyan has more, 5.
       ETHAN: 2025 runner-up, 10-4, 1861.04. 2026 3-11, 1562.84. KEEYAN: 12-2, 2060.78 → 4-10, 1665.26, −395.52.
       H2H: Ethan beat Chris wk10 133.70–80.26 · Laur beat Tal wk4 141.96–124.42 · Burnes beat Keeyan wk3 109.92–105.84, Keeyan won wk14 118.62–58.34.
       MNF HOU at GB: Watson (Kunal), Golden (Rohan), Love and Jacobs (Ethan). Chris has nobody.
       PARLAY: wk16 low Chris 96.94 (+175 favourite) places the last one. No weekly punishment in week 17 (Kunal, 2026-12-30).
       MILK MILE: open. Needs another squad trip like Costa Rica (Kunal, 2026-12-30).
       SEASON BOOK: 94 games, 59-35 SU, 40-54 ATS, 32-62 totals, Brier 0.2259.
       Left out on Kunal's OK: the emoji line from Lane's Christmas message.
       REPRICED 2026-12-31 (Kunal): McCaffrey (kidney) reported expected to miss; priced at 0 in projections/2026/w17.overrides.json. Kunal −130 → +130, Rohan −100 → −180. His specials came down.
       Specials: node scripts/props/specials-w17.mjs dkenasty (200k sims; validation within 0.5). -->

## lede

Ten of you will raise a glass on New Year's Eve. One of these two is getting a **gallon.**

**Chris** plays **Ethan**, and the loser runs the milk mile: one gallon of whole milk, four quarter-mile laps, and the gallon has to be gone before the last lap
starts. Everybody else in this league is safe. Eight of you have nothing left to play for except the pleasure of watching this one.

It's a proper matchup, too. Chris is accused of being the worst manager in the league. Ethan went from the final to 3-11 and is accused of falling the
furthest. **Ethan is −195** to get out of it. Chris is **+145.**

And it won't be over on Sunday. Ethan has Jordan Love and Josh Jacobs going on **Monday night.** Chris has nobody. The house has Chris ahead when that game kicks off
**81.2%** of the time, and running the mile **61.8%** of the time.

There's also a championship. **Kunal** plays **Rohan** for $1,200, winner take all, and neither of them has ever won it. Kunal was the favourite until
**Christian McCaffrey** turned up with a kidney issue. He's expected to miss the game, and now **Rohan's −180.** Milk first.

## The People v. Chris and Ethan

<!-- printed by scripts/props/specials-w17.mjs
     Guilty: Chris runs the milk mile: fair 61.6%
     Guilty: Ethan runs the milk mile: fair 38.4%
     Chris leads by 20 or more on Sunday night and runs the mile anyway: fair 18.4%
     Either man loses by 20 or more, no appeal: fair 51.9%
     Chris loses by 53.44 again, the week-10 score: fair 7.0%
     The two exes still playing, McBride and Watson, combine for 40: fair 21.6%
     The two exes outscore Chris's top two, Mendoza and Javonte Williams: fair 38.6%
     Hung jury: decided by 3 or fewer: fair 7.7%
     Chris scores 100, for the fifth time all year: fair 73.7%
     Chris has the lowest score of the eight teams still playing: fair 27.3% -->

All rise. Two defendants, one gallon of whole milk. The game is the verdict.

**Count one: Worst Manager. The defendant is Chris.**

- **Exhibit A, the season:** 3-11, a 19-135 all-play record, and the week's low score seven times. His 1,348.96 points are the fewest of all **thirty-six** team-seasons this league has played.
- **Exhibit B, the draft:** In 2024 he took **Christian McCaffrey** first overall, **Trey McBride** in the third round and **Christian Watson** in the ninth. He has none of them.
- **Exhibit C, the sales:** McCaffrey went to Keeyan for five picks, and the best of them became Tyler Warren. McBride went to Tal for two firsts and two players who are already gone, and Chris **threw in a second.** Tal went 11-3.
- **Exhibit D, the giveaway:** He cut Watson for nothing, the same day he traded McBride. Kunal picked him up for free. Watson has **264.9** points this season, and Chris's leading scorer has 248.0.
- **Exhibit E, the shopping:** A 2028 first for **Michael Pittman**, who started three times this year, scored 15.9 and was cut. The sixth pick in 2025 on **Travis Hunter**, also cut.
- **Exhibit F, the cupboard:** After all that selling, he holds **seven picks** through 2029, tied for the fewest in the league.
- **For the defence:** Four of the seven are firsts, and two of those are next year's **1.01** and 1.06. His lawyer says it was all on purpose. His lawyer is also Chris.

The three exes have **823.2 points** this season. Chris's entire starting lineup has 1,545.18. Two of them, McCaffrey and Watson, are **on Kunal's team in the
championship**, while Chris plays for the milk. McCaffrey isn't expected to play in it. The prosecution would like a minute.

**Count two: Biggest Fall-Off. The defendant is Ethan.**

- **Exhibit A:** Last year he went 10-4 and lost in the final. This year he's **3-11.**
- **Exhibit B:** He's down **298.20 points.** That's more than two whole weeks of football.
- **Exhibit C:** He named the team the '22 LA Rams, who went 5-12 after a championship. The house prefers the '24 49ers: a dismal season after a Super Bowl appearance.
- **For the defence:** He calls **Keeyan** to the stand. Keeyan went from 12-2 to 4-10 and lost **395.52** points. That's further. Keeyan got off by beating Ethan last Sunday.

**The verdict comes Monday.** Ethan's a **−195** favourite to walk. He won their only meeting, 133.70 to 80.26. The house finds both men guilty and can only
sentence one.

- Guilty: Chris runs the milk mile: **Yes −195** · **No +140**
- Guilty: Ethan runs the milk mile: **Yes +140** · **No −195**
- Chris leads by 20 or more on Sunday night and runs the mile anyway: **Yes +410** · **No −720**
- Either man loses by 20 or more, no appeal: **Yes −125** · **No −105**
- Chris loses by 53.44 again, the week-10 score: **Yes +1250** · **No −2400**
- The two exes still playing, McBride and Watson, combine for 40: **Yes +330** · **No −530**
- The two exes outscore Chris's top two, Mendoza and Javonte Williams: **Yes +140** · **No −195**
- Hung jury: decided by 3 or fewer: **Yes +1100** · **No −2400**
- Chris scores 100, for the fifth time all year: **Yes −380** · **No +250**
- Chris has the lowest score of the eight teams still playing: **Yes +240** · **No −360**

## Dry January

<!-- printed by scripts/props/specials-w17.mjs
     The milk mile gets run before next season kicks off: fair 40.0% (house judgment, no model)
     Chris loses AND runs it before next season, so somebody had to invite him: fair 24.6% (house judgment, no model) -->

Dry January is a month without a drink. This is the opposite. It's **one gallon of whole milk and four quarter-mile laps**, and the glass has to be
empty before the last one starts.

There's no date. Everybody lives somewhere else now, so it needs another trip like Costa Rica, where Tal and Burnes ran the last one.

Here's the wrinkle. **Chris wasn't on the last one.** Burnes took the invitation back. If Chris loses on Monday, this league has to
invite him somewhere. He's one loss from a vacation.

- The milk mile gets run before next season kicks off: **Yes +135** · **No −180**
- Chris loses AND runs it before next season, so somebody had to invite him: **Yes +280** · **No −430**

The house priced both of those by feel. There's no model for friendship.

## First of the Year

<!-- printed by scripts/props/specials-w17.mjs
     Rohan wins the title: fair 59.4%
     Rohan wins by 20 or more: fair 35.2%
     Kunal wins by 20 or more: fair 19.7%
     Kunal wins by 46.38, like he did in week 11: fair 4.9%
     The final is decided by 5 or fewer: fair 11.9%
     Josh Allen outscores Trevor Lawrence by 10: fair 36.3%
     Bijan and London, both back, combine for 40: fair 27.4%
     Both finalists score 150: fair 5.7% -->

**Kunal and Rohan**, for $1,200. Neither has been in a final before, so this league gets a new champion for the new year.

**Rohan is −180**, by 8 points, and on Wednesday he was the underdog. Then **Christian McCaffrey** missed Thursday's practice with a kidney issue. He's expected to be out, so the house has
priced him at zero. That took 10.5 points off its own team. Usual conflict of interest disclosed.

Rohan had the high score last week, **140.64**, without Bijan Robinson or Drake London. Bijan practised in full and London's trending toward playing.
He also has Josh Allen, at 24.7 the highest projection on either side.

**Kunal is +130.** He won the first meeting, 122.54 to 76.16, and he has the better all-play, 102-52 to 84-70. He got here on one catch: Juwan
Johnson was thrown a single pass all day and took it 42 yards. He could use another one.

As of Wednesday, Rohan still has Joe Mixon and Caleb Douglas in, and Bijan and London on the bench. The price assumes he fixes that.

- Rohan wins the title: **Yes −175** · **No +130**
- Rohan wins by 20 or more: **Yes +165** · **No −230**
- Kunal wins by 20 or more: **Yes +370** · **No −630**
- Kunal wins by 46.38, like he did in week 11: **Yes +1800** · **No −2400**
- The final is decided by 5 or fewer: **Yes +680** · **No −1800**
- Josh Allen outscores Trevor Lawrence by 10: **Yes +155** · **No −220**
- Bijan and London, both back, combine for 40: **Yes +240** · **No −360**
- Both finalists score 150: **Yes +1500** · **No −2400**

## All You Need Is Love

<!-- printed by scripts/props/specials-w17.mjs
     Matthew Golden (Rohan) outscores Christian Watson (Kunal): fair 50.7%
     The title game is within 10 when Monday kicks off: fair 25.3%
     The lead in the title game changes hands on Monday night: fair 11.4%
     Jordan Love and Josh Jacobs give Ethan 40: fair 24.8%
     Ethan is losing to Chris when Monday kicks off: fair 81.2%
     Ethan is losing on Monday, and Love and Jacobs save him from the milk: fair 42.8%
     Both finals are still losable on Monday: title within 10, milk within 30: fair 9.9% -->

The last game of the season is **Texans at Packers**, and Jordan Love is in the middle of both of these.

**For the milk:** Love starts for Ethan, and so does **Josh Jacobs.** They're projected for 33.4 between them. Chris has nobody. He can spend all of Sunday night winning, sleep on it,
go to work, and then watch it leave one checkdown at a time.

**For the title:** Kunal has Christian Watson and Rohan has Matthew Golden. Same team, same position, same quarterback. Love could settle that one by deciding who's
open.

- Matthew Golden (Rohan) outscores Christian Watson (Kunal): **Yes −120** · **No −115**
- The title game is within 10 when Monday kicks off: **Yes +270** · **No −410**
- The lead in the title game changes hands on Monday night: **Yes +720** · **No −2000**
- Jordan Love and Josh Jacobs give Ethan 40: **Yes +270** · **No −420**
- Ethan is losing to Chris when Monday kicks off: **Yes −690** · **No +390**
- Ethan is losing on Monday, and Love and Jacobs save him from the milk: **Yes +120** · **No −160**
- Both finals are still losable on Monday: title within 10, milk within 30: **Yes +840** · **No −2400**

## The Ball Knower's Ball Drop

<!-- printed by scripts/props/specials-w17.mjs
     Samaje Perine scores 31.6 again, now that Chris finally has him: fair 0.693%
     Perine scores 20 and Lane hears about it until August: fair 8.0%
     Perine outscores Woody Marks, who has his spot as of Wednesday: fair 52.3%
     Tyrone Tractor outscores Perine: fair 51.8%
     The Tractor plows 15 or more: fair 21.8%
     Perine and the Tractor combine for the 31.6 Chris missed: fair 12.6%
     Chris loses, and the waivers are mentioned by name: fair 36.9% (house judgment, no model) -->

This is the story of **Samaje Perine**, in four time stamps.

- **Christmas Eve, 11:19pm.** Rohan cuts him.
- **Christmas Day.** Chris finds out Zach Charbonnet is hurt and puts in a claim. It won't clear in time.
- **Christmas Day, 4:49pm.** Chris signs **Tyrone Tracy** instead.
- **December 26.** Perine runs for 137 and a touchdown. **31.6 points**, for nobody.

Lane:

> "Chris stop being a grinch and fix ur lineup - sincerely a Jew watching the broncos"

Chris:

> "I have a claim for Perine rn but probs won't get him cause leagues rigged"

Lane:

> "It clearly says when it processes and its been the same all season and obviously wont happen in 30 mins."

Then Perine went off, and Chris came back for Lane:

> "Clear non ball knower"

Give him this one. Tracy scored **6.8.** With Perine in that spot, Chris beats Burnes by **7.90**, and he isn't playing for the milk. He knew ball. He didn't know waivers.

**About the Tractor.** Tal once shopped Tyrone Tracy to the entire league for a second. Burnes, drunk, offered a third. Tal, of course, accepted.
Lane had to reverse it, after a text from Burnes that belongs in a museum: "I do not want Tyrone Tractor." Tal, on the news:

> "Tractor finds a new farmer to ride him"

So Chris got his man on Wednesday's waivers. The best pickup of the year, a week late. And as of Wednesday he has him **on the bench, behind Woody Marks.**

- Samaje Perine scores 31.6 again, now that Chris finally has him: **Yes +13000** · **No −2400**
- Perine scores 20 and Lane hears about it until August: **Yes +1050** · **No −2400**
- Perine outscores Woody Marks, who has his spot as of Wednesday: **Yes −130** · **No −105**
- Tyrone Tractor outscores Perine: **Yes −125** · **No −105**
- The Tractor plows 15 or more: **Yes +330** · **No −530**
- Perine and the Tractor combine for the 31.6 Chris missed: **Yes +640** · **No −1550**
- Chris loses, and the waivers are mentioned by name: **Yes +150** · **No −210**

## The Gym on January 1

<!-- printed by scripts/props/specials-w17.mjs
     Brock Purdy (4.64) scores 25: fair 26.6%
     Trey McBride (4.2) outscores Juwan Johnson this time: fair 80.7%
     George Kittle (4.7) scores 15: fair 31.7%
     Derrick Henry (0.4) scores 10: fair 51.1%
     Parker Washington (1.4) scores 8.2, the exact value of the call: fair 74.9%
     All five of them score 10. The gym is packed: fair 13.7% -->

Five men had a terrible Christmas and swear it's going to be different. You've seen them. They're on the good treadmill.

- **Brock Purdy**, 4.64, on two interceptions and a fumble. His MVP campaign took a hit. Its biggest backer is Kunal, and he won by 12.66 because of it.
- **Trey McBride**, 4.2 on nine targets.
- **George Kittle**, 4.7.
- **Derrick Henry**, 0.4. On **seventeen carries.** He showed up. He just didn't lift anything.
- **Parker Washington**, 1.4. Burnes won without him. Burnes has no further questions.

Christian McCaffrey was the sixth, with 9.7. He's expected to miss the game, so his lines are off the board.

- Brock Purdy (4.64) scores 25: **Yes +250** · **No −370**
- Trey McBride (4.2) outscores Juwan Johnson this time: **Yes −650** · **No +380**
- George Kittle (4.7) scores 15: **Yes +195** · **No −280**
- Derrick Henry (0.4) scores 10: **Yes −120** · **No −110**
- Parker Washington (1.4) scores 8.2, the exact value of the call: **Yes −410** · **No +270**
- All five of them score 10. The gym is packed: **Yes +580** · **No −1300**

## New Year, New Me

One resolution each. The house wrote them. You're welcome.

- **Kunal:** Play Emeka Egbuka. He had 22.9 on the bench last week.
- **Rohan:** Hold on to a running back through Christmas. He cut Perine two days before the 31.6.
- **Tal:** Look at the bench. He left **49.16** on it and lost by 12.66.
- **Laur:** See other people. The Patriots lost 34–0 and he lost by 29.96. He covered, technically.
- **Besnoy:** Pick a tight end and stay with him.
- **BCJ:** Get used to people saying "former."
- **Lane:** Name the next punishment before somebody owes it.
- **The Rat:** Beat somebody when it counts. He lost by 1.64 to finish eighth.
- **Burnes:** One full calendar year without the words "Parker Washington."
- **Keeyan:** Stop giving Christian McCaffrey to people. One of them made the final.
- **Ethan:** Name the team after somebody who had a good season.
- **Chris:** New year, new me, new process, same lineup.

## Your New Year's Schedule

<!-- printed by scripts/props/specials-w17.mjs
     New Year's Eve: Evan McPherson kicks Rohan off with 10: fair 38.3%
     New Year's Eve: Perine scores 10 for Chris before midnight: fair 45.5%
     Saturday: Trevor Lawrence gives the house 20: fair 36.5%
     Sunday: Josh Allen scores 30 for Rohan: fair 22.8%
     Sunday: James Cook, on Allen's own team, outscores him for the house: fair 23.6% -->

**New Year's Eve, Ravens at Bengals.** **Chris** is first up, with Samaje Perine, if he starts him. Rohan has a kicker going, Evan McPherson, which is a very adult way to spend the evening.

**New Year's Day.** Nothing. Water, ibuprofen, a walk.

**Saturday, Washington at Jacksonville.** **Ethan** has Cam Little, and Kunal has Trevor Lawrence in the same game. Later, Chris has the Chargers defence against the Chiefs.

**Sunday.** Bijan and London, the 49ers defence without McCaffrey, and Allen and James Cook, who play for the same team and against each other.

**Monday.** Love, Jacobs, and a gallon of milk sweating on a counter somewhere.

- New Year's Eve: Evan McPherson kicks Rohan off with 10: **Yes +145** · **No −195**
- New Year's Eve: Perine scores 10 for Chris before midnight: **Yes +105** · **No −140**
- Saturday: Trevor Lawrence gives the house 20: **Yes +155** · **No −220**
- Sunday: Josh Allen scores 30 for Rohan: **Yes +310** · **No −490**
- Sunday: James Cook, on Allen's own team, outscores him for the house: **Yes +290** · **No −460**

## settled

**Three and three, Brier 0.235.** The house beat Tal in a game it had at −110, and it'd like to thank Juwan Johnson for his catch.

It missed on **Keeyan** (+110) and **Lane** (+135). Lane won his last two after the season stopped mattering.

**Chris** had the low, 96.94, as the +175 favourite. He places the last parlay of the year.

## Last Week's Specials, Settled

- Kunal v Rohan in the final: **Yes +270 wins.** The other three finals: **No.**
- Kunal beats the champ and then Tal, from week 15: **Yes +140 wins.**
- Tal goes worst to first: **No −300 wins.** Kunal's two outscore Tal's two on Christmas: **No −115 wins.** The house will allow it.
- Chris v Ethan for the milk: **Yes +175 wins.** Chris v Keeyan: **No −160 wins.**
- Home Alone 2, Chris beats Burnes again: **No −460 wins.** The Wet Bandits finally got the house.
- Chris places the parlay: **Yes +220 wins.**
- Washington scores 8.2: **No +420 wins.** He had 1.4. The call was worth more than he was.
- DeVonta Smith matches the 19.9 he scored on the bench: **No −1050 wins**, with 7.4.
- Josh Allen outscores Bo Nix: **Yes −470 wins.** Smith-Njigba by 10 over Watson: **Yes +125 wins.** Coal: **Yes −135 wins.**
- The milk mile alumni double: **dead at both ends.** Tal's out of the final and Burnes is out of the milk. We'll always have +6600.
- The Home Alone double, Laur or Rohan wins it and Chris or Keeyan runs it, +210: **live.** It needs Rohan and Ethan.
- Chris makes the milk mile final and gets out of it, +185: **live.** So is Ethan runs it, +250.
- A team that sent Keeyan a first wins the title, +115: **live**, if the house does.
- The 0-for-3 club runs the mile, −120: **live**, and it needs Chris to lose.
- Lane still commissioner at season end, and the Certified Parlay Asian: **still open.**

## Auld Lang Syne

The house picked winners at **59-35** with a Brier of **0.2259**, better than a coin. It went 40-54 against the spread, which is worse than a coin. Average
those and you've got a hobby.

- **Best score:** Tal, 199.86, week 1. He peaked in the first week and has been very pleasant about it.
- **Worst score:** Burnes, 58.34, week 14.
- **Closest game:** Burnes over Ethan by **0.66**, week 9. Ethan would like that one back.
- **The parlay window:** still zero hits, lifetime. One ticket left, and it's Chris's.

Should old acquaintance be forgot? Not in a dynasty league. You're stuck with all of them. See you at the rookie draft.

## bench

**Tal left 49.16** and lost by 12.66. Antonio Williams had 21.3, Dalton Kincaid had 18.1 and Justice Hill had 17.3. His best lineup scored 167.20 and beats everybody's score last week.

## card

The championship is the top row, and it pays $1,200. The milk mile is the third row, Ethan against Chris, and the loser runs it. Third place pays nothing. Burnes and Keeyan play for ninth.

## matchup:5-11

**Two men who've never been here.** One gets $1,200. The house won in week eleven by 46.38. Bijan and London are in this
price. McCaffrey isn't.

## matchup:2-7

**The 11-3 bowl.** They had the two best records in the league, and it's for third, which pays nothing. Laur won in week four, 141.96 to 124.42.

## matchup:10-9

**The main event.** The loser runs the milk mile. Ethan's favoured by 9 and won their only meeting by 53.44. If Chris is up on Sunday night, somebody check on him Monday.

## matchup:4-3

**Two free men.** They split the season series. In week fourteen Keeyan won 118.62 to 58.34, and Burnes hasn't come up with a reason yet.

## punishment

**No parlay this week.** The debts closed in Week 16. The board prints anyway, for the eight teams with a game, and Chris is the **+195** favourite on it, out of habit.

## season

**The milk mile: Chris −195, Ethan +145.** Chris was **+105** a week ago and Ethan was **+380.** Everybody else is off this board for good. Burnes was +850 and Keeyan was +220, and
both of them won.

Chris also has the first pick next year. He's −195 for the milk and a lock for dessert.

**The title: Rohan −180, Kunal +130.** They were +250 and +230 last week, and Kunal was −130 on Wednesday, before McCaffrey was expected to miss it. Tal was the +190 favourite then, and now he's playing for third, which is worth nothing here. By
Tuesday morning, somebody in this league has his first championship.
`,Fc=`---
league: dkenasty
week: 2
headline: THE ONLY BOOK THAT BEAT THE COIN
byline: The House · Week 2
---

<!-- DKENASTY SPORTSBOOK · week 2 · seed 1592606397
     Every lowercase heading is a SLOT and lands in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it. -->

## lede

<!-- The DNs 199.86 vs 149.4 projected (+50.46), biggest beat anywhere. Title 20.1% → 23.8%.
     ETN SZN low at 109.46, priced +820, 5th of 12, left 33.82 on the bench. -->

**The DNs scored 199.86 points.** Not 199.86 against a bad projection — 199.86 against a
projection of 149.4, which was already the highest number on the board. They beat their
own forecast by 50.46 — no seat in this league has ever been handed a bigger week by
this book's own standards — and they did it while leaving 12.3 on the bench, which by the
standards of this weekend counts as restraint.

The market has responded the way a market responds. They were +270 to win this thing
before a snap was played; they are **+210 now**, the shortest title price this book has
posted, and they are laying **24 points** this week — a −470 moneyline, which is a number
this house did not think it would ever print. It went and checked. Both lineups are
genuinely optimal, the bench included, and the best player Trust the Process has in
reserve is a tight end worth 10.2. The gap is real. The line is the line.

## settled

<!-- 5-1 SU, 5-1 ATS, 3-3 totals. Brier 0.232 vs 0.25. Expected 3.42 chalk wins, got 5. -->

Five-and-one on favourites, five-and-one against the spread, and a **Brier score of
0.232** against the 0.250 a coin flip scores. That is the model beating the coin in its
first week of existence, which is one week more than it was entitled to.

Before anyone gets attached to that: the model expected 3.42 of its six favourites to
win and five of them did. Running a point and a half ahead of your own forecast over six
games is variance wearing a lab coat. The house is not claiming a read. It is claiming a
week.

## bench

ETN SZN scored the fewest points in the league while Dallas Goedert put up 23.7 and
Jordan Love put up 20.48, both of them watching. The 33.82 he left behind is the
difference between the lowest score in the league and the third-highest, and therefore
the difference between owing the parlay and never thinking about it again.

## card

The board has split in two. Four games are priced inside five points and two of them are
effectively coin flips. The other two — The DNs at −470 and Tal top Smitty bottom at
−230 — are the first genuinely lopsided lines this book has posted.

## matchup:2-9

<!-- The DNs −470 / −24.0, proj 145.8 vs 122.1. −470 is 76.7% fair. -->

**−470.** The house's own house rule says a −400 weekly moneyline means the variance
model is broken, so this line got audited before it got posted. It survived. The DNs
optimise to 145.8 — Smith-Njigba, Collins and St. Brown all north of 17, Achane, Jeanty
and McBride behind them — and Trust the Process optimises to 122.1, topping out at Jayden
Daniels and then falling off a cliff into a 5.3 defence and a kicker. The fair number is
76.7%, and a closed-form check off the fitted variance says 76.0%. Everything agrees.

It is still a fantasy football game, which means it comes in about one Sunday in four.
That is the trade the plus money is for.

## matchup:10-6

<!-- ETN SZN −190 / −9.0. Last week: 109.46 (low scorer) vs 138.84. -->

Last week's low scorer opens this week as a nine-point favourite. Nothing about the
roster changed; the lineup card did. This is the cleanest illustration on the sheet of
what the settlement panel above is actually measuring — the model never thought ETN SZN
was the worst team in the league, it thought he was the fifth-likeliest to *finish*
lowest, at +820, and then he benched forty-four points of tight end and quarterback.

## matchup:1-4

<!-- Tal top Smitty bottom −230 / −11.5. Lane vs MBurnes. -->

The commissioner, who has still not invented the season-loser punishment, lays 11.5
against the man who has been the favourite to serve it since the day the board opened.
Lane scored 121.4 against a 141.4 projection last week, the second-worst miss in the
league, and is favoured here anyway. Make of that what you will.

## punishment

<!-- Board favourite was Trust the Process at +420; ETN SZN came in at +820, 5th of 12.
     Lifetime parlay record: 0 hits. -->

So: eleven legs, ten dollars, one leg chosen by each of the other managers, winnings
split league-wide, and a **lifetime record of zero.** The streak is intact and the first
entrant of 2026 is ETN SZN, who arrives at the window having benched a starting
quarterback.

The board's own favourite was Trust the Process at +420, and he came third-lowest — two
seats away from the window. Chalk went 0-for-1 on a market where the chalk is a 15% shot,
which is roughly what should happen.

## THE STANDING INVITATION

The season-loser punishment in this league remains, officially, \`TBD\`. It has been TBD
since the board opened. It was TBD all offseason, during which the commissioner found
time to propose several trades but none to specify what happens to the person who
finishes twelfth.

The market has noticed. **Little St. Lane's is +380 to owe a punishment that does not
exist**, which would make it two unserved punishments, and the house would like to point
out that an undefined forfeit compounds like interest and settles like nothing at all.
Somebody write it down.
`,Ic=`---
league: dkenasty
week: 3
headline: THE HOUSE DISCLOSES AN INTEREST
byline: The House · Week 3
---

<!-- DKENASTY · week 3
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped. -->

## lede

<!--
     biggest edge: Yan Dynasty −650 over Little St. Lane’s (80.6%, −27.5)
     5-9: 3 AM afters (kdutta) −470 over Trust the Process. Kyler Murray (FA, 17.6) fills TtP's QB.
       Daniels OUT, Mendoza is Cousins' backup. Without Kyler: 98.3 vs 138.5 → priced −2400 on the first build.
     last week: The DNs 181.7 high, ETN SZN 64.1 low
     the book went 3-3 on favourites, Brier 0.212
-->

**In the interest of full disclosure: the man who runs this book is a −470 favourite
this week, and the only reason it isn't −2400 is that the book wouldn't let it be.**

Here's what happened. Trust the Process has no quarterback. Jayden Daniels is out,
and the backup Chris drafted, Fernando Mendoza, is behind Kirk Cousins on the Raiders'
depth chart and projects for nothing. The first build of this sheet priced that empty
slot at zero and put 3 AM afters in bull room at **90.6%**. That tripped a guard the
house wrote to stop itself from ever posting a lock. The model was right. The guard did its
job anyway. So the house had a choice between loosening its own rules and pricing
Chris as a man who'll pick up a quarterback before Sunday.

It picked the second one. Trust the Process now carries **Kyler Murray, 17.6 points,
off waivers**, a player Chris doesn't own. The line moved from −2400 to −470. Of all
the things the house could do to its own game, it made that game *worse* for the
house. Remember that when someone calls this book rigged.

## settled

<!--
     favourites 3-3 SU, 2-4 ATS, totals 2-4 over
     Brier 0.212 vs 0.25 for a coin flip; expected 3.6 chalk wins, got 3
     upsets: Disciples 129.18 over ETN SZN (−190) 64.1; Empyrean over Rat (−120); Saddam over Redskins (−120)
     low scorer ETN SZN 64.1 — priced +1100, 7 of 12
     high scorer The DNs 181.7
     biggest miss: ETN SZN 64.1 vs 130.7 projected (-66.6)
-->

Three-and-three straight up, two-and-four against the number, and still a Brier of
**0.212**, which beats the coin by a respectable margin. That's how you can go .500 and
still be right. The two coin-flip games went the way coin flips go, and the only real
opinion the book lost was ETN SZN at −190. ETN SZN then scored 64.1.

That's 66.6 under projection, the biggest miss on the board. It isn't a bad beat. It's a roster that stopped trying.

## bench

<!--
     The DNs left 40.1 — Matthew Stafford 28.0, Tre Tucker 22.9
     ETN SZN left 31.5 — George Kittle 18, Oronde Gadsden 9.8, Keaton Mitchell 4.9
     Empyrean Athletic left 29.8 — Stefon Diggs 21.7, TreVeyon Henderson 13.6, Baker Mayfield 13.2
-->

The DNs scored **181.72**, the best score in the league, and left 40.1 more on the
bench, including a 28-point Matthew Stafford. The optimal lineup was 221.8. At some
point this stops being a fantasy team and becomes a zoning dispute.

ETN SZN left 31.5 on the bench and would still have lost by 33. That's the rare bench
number that doesn't make things worse, because nothing could.

## card

<!-- the board spans 246.5 to 286 on totals -->

Two lines past −600, one pick'em and a middle that actually means something. This
board looks like the NFL: a couple of teams
that are clearly better and a few that are clearly finding out.

## matchup:5-9

<!-- 3 AM afters in bull room vs Trust the Process
     −470 / +300 — 76.6% fair
     spread −22.5, total 253.5
     projected 138.5 vs 115.9 (Kyler Murray, FA, 17.6 in the QB slot)
     last week 3 AM afters in bull room: 118.9 (projected 133, -14.1)
     last week Trust the Process: 99.4 (projected 122.1, -22.7), lost to The DNs at +300
-->

The house is laying 22.5 against a man with no quarterback, and it wants that on the
record twice. Last week Trust the Process was a +300 underdog to The DNs and lost by
82. This week it's +300 again, against the house. Chris is 0-2, the favourite to finish
last at +340, and one waiver claim from making this a football game. Chris, if you're
reading: the house would like you to claim a quarterback. It would also like you not to.

## matchup:3-4

<!-- Yan Dynasty vs Little St. Lane’s
     −650 / +380 — 80.6% fair
     spread −27.5, total 263
     projected 146 vs 118.2
     last week Yan Dynasty: 165.2 (projected 138.1, +27.1)
     last week Little St. Lane’s: 118.6 (projected 117.6, +1.0), lost 121–118.56 to Lane (−230), covered
-->

MBurnes is 0-2, a 27.5-point underdog, and 2.1% to win the league. Week two he lost
by 2.44 to **Lane**, the commissioner who still hasn't invented the punishment MBurnes
still owes. So the man who can't define a punishment beat the man
who won't serve one, by a field goal, and both of them seemed fine with it.

MBurnes is +350 to finish last, a hair behind Chris. The season-loser forfeit is still
listed as **TBD**. Very little that has happened in this league since 2025 has improved
MBurnes's position on either count.

## matchup:2-8

<!-- The DNs vs Rat
     −350 / +240 — 72.3% fair
     spread −19.5, total 286
     projected 153.8 vs 133.7
     last week The DNs: 181.7 (projected 145.8, +35.9)
     last week Rat: 114.5 (projected 132.8, -18.3)
-->

The DNs have scored 381.58 in two weeks, project for the most points in the league
again, and are **24.9% to win the whole thing**. In a winner-take-all league with twelve
teams, that's the favourite running two lengths clear at the first turn. The highest
total on the board belongs to this game, and almost all of it belongs to one side.

## matchup:12-1

<!-- Saddam Hussein Al-B’esnoy vs Tal top Smitty bottom
     −120 / −115 — 50.4% fair
     spread −0.5, total 262
     projected 131.5 vs 131.6
-->

A tenth of a point apart. The house can't separate them and isn't going to pretend
otherwise. The commissioner is playing for his second straight win and, presumably,
further time to not write the punishment.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Trust the Process +290 (20.4%)
     Little St. Lane’s +370 (17.2%)
     Disciples of Yakub +540 (12.5%)
     week 2: ETN SZN 64.1, priced +1100 (7th of 12)
     TODO(kunal): the parlay — legs, which one killed it, how early. Replace the bracketed line.
     lifetimeHits in config is 0; if it HIT, bump config/leagues/dkenasty.json punishment.weekly.lifetimeHits
     (that is a builder input — it only changes sheets built after the edit, and must be gated if it
     would change a posted sheet's bytes).
-->

ETN SZN owned the parlay window after a 64.1 that came off the seventh line at
+1100. It did not hit.

The book's lifetime record on the eleven-leg parlay stays **0 hits**. The house notes
that eleven legs at −110 each pay about 1,230-to-1, and that the league's
leg-pickers have been treating it like a charity auction.

This week the favourite is Chris at +290. That's with the phantom quarterback. Without
one he's a clear favourite to be placing a ten-dollar bet with eleven other people's
ideas in it.
`,Wc=`---
league: dkenasty
week: 4
headline: MINUS SIX FIFTY
byline: The House · Week 4
---

<!-- DKENASTY SPORTSBOOK · week 4 · seed 1592621279
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.

     House rule for this book: DKEnasty prose never cites another league. -->

## lede

<!--
     biggest edge: Yan Dynasty −240 over Saddam Hussein Al-B’esnoy (65.9%, −14.0)
     closest game: The Washington Redskins vs ETN SZN at −125 (51.3%)
     highest total: 288.5
     last week: The Washington Redskins 171.2 high, Trust the Process 87.9 low
     the book went 5-1 on favourites, Brier 0.234
     THE upset: Little St. Lane’s (MBurnes) 109.92 over Yan Dynasty 105.84. Yan −650 / 80.6% —
       the biggest price ANY of the three books has posted (prior max 77.8%). Yan left 29 on the bench (Michael Wilson 25.9).
     Brier of that one game 0.650; other five combined 0.752 (avg 0.150).
-->

**Last week this book posted the biggest number it has ever posted. Yan Dynasty, −650.
An 80.6% favourite. It lost.**

It lost to Burnes. That's the same Burnes who still owes this league a punishment from
last season, has never been in a hurry to find out what it is, and opened this season
as the favourite to owe a second one. Little St. Lane's scored 109.92, which isn't a
good score. Yan Dynasty scored 105.84 with Michael Wilson's 25.9 on the bench. Nobody
played well. One man played worse, and he was the −650.

For the record, the house doesn't regret the price. An 80.6% favourite is supposed to
lose about one week in five, and this was that week. The house would just like it noted
that it happened to the man whose team is named after a dynasty.

## settled

<!--
     favourites 5-1 SU, 3-3 ATS, totals 1-5 over
     Brier 0.234 vs 0.25 for a coin flip; expected 3.9 chalk wins, got 5
     per-game Brier: Yan 0.650 | other five 0.161 0.213 0.077 0.246 0.055 (= 0.752)
     low scorer Trust the Process 87.9 — priced +290, 1 of 12
     high scorer The Washington Redskins 171.2
     biggest beat: Disciples of Yakub 170.5 vs 122.8 projected (+47.7)
     biggest miss: Yan Dynasty 105.8 vs 146 projected (-40.2)
     Redskins–Disciples total 341.62 against a posted 246.5: over by 95.1
-->

Five of six favourites won, and the Brier score is still only **0.234**, barely better
than a coin. That's what one −650 does to a report card. The other five games averaged
0.150, which is excellent. The Yan Dynasty game scored 0.650 on its own, almost as much
as the other five combined. It's the fantasy version of getting a C because one
exam was worth half the grade.

The totals went 1-5. The one over was Redskins vs. Disciples, posted at 246.5, which
finished at **341.62**. That's 95 points over. The two teams combined to outscore every
other game on the board by at least 78, and one of them still lost. Fucking Call.

## bench

<!--
     Disciples of Yakub left 34.0 — Bo Nix 25.1, Kalif Raymond 21, Pat Bryant 14.4 — lost by 0.70; Goff 19.36 started at QB
     ETN SZN left 30.9 — Jordan Love 19.5, Keenan Allen 18.3, Keaton Mitchell 13.7
     Yan Dynasty left 29 — Michael Wilson 25.9, Brian Robinson 11, Colston Loveland 7.1 — lost by 4.08
     Trust the Process: best 114.22 → NOT low scorer. Tal top Smitty bottom (lanek12, commissioner) 104.1 would have been.
-->

Call scored **170.46** and lost. He lost by 0.70, with Bo Nix's 25.14 on the bench
and Jared Goff's 19.36 starting at quarterback. Make that swap (and endure the shame of starting Bo Nix) 
and he wins by five. Leave it, and he's put up the second-highest score of the week, lost the highest-scoring game
of the week, and gets to spend the next seven days thinking about one decision.

Yan Dynasty left 29 points on the bench and lost by 4.08. The −650 didn't lose that
game. It was benched.

And then Chris. Chris left 26.3 on the bench (possibly as a failed tanking maneuver), 
including a 20-point Jordan Addison. His optimal lineup scores **114.22**. 
That isn't the low score. The low score would then have been Tal top Smitty bottom at 104.1, 
which means the eleven-leg parlay would have been
placed by Commissioner Lane. 
The same guy who has gone a full offseason without designing the punishment he's responsible for nor collecting the money for the league he founded. 
The house can't think of a better way to motivate him than being punished first.

## card

<!-- the board spans 241 to 288.5 on totals -->

Two 3-0 teams playing each other. Two 0-3 teams with very different reasons for being
0-3. And the two seats at the top of the last-place board meet head-to-head, with one
man's unserved punishment and the other man's roster both on the line.

## matchup:11-10

<!-- The Washington Redskins vs ETN SZN
     −125 / −110 — 51.3% fair
     spread −1.0, total 254
     projected 128.1 vs 126.9
     last week The Washington Redskins: 171.2 (projected 125.3, +45.9) — won by 0.70
     last week ETN SZN: 109.2 (projected 125.4, -16.2)
     ETN SZN 0-3, fewest points in the league (282.8). Placed the parlay weeks 1 and 2. Picked up Alvin Kamara Sunday.
-->

The Redskins scored 171.16 last week and won by seventy hundredths of a point, which is
the most stressful way possible to put up the best score of the week. This week they're
a one-point favourite over ETN SZN. ETN SZN is 0-3 with the fewest points in the league,
and has placed **the parlay twice already**. That makes him the most experienced
sports bettor in this league, and possibly the least successful.

## matchup:2-7

<!-- The DNs vs Empyrean Athletic
     −140 / +100 — 53.9% fair
     spread −3.5, total 288.5
     projected 147.2 vs 143.1
     last week The DNs: 133.5 (projected 153.8, -20.3) — won by 3.70 at −19.5
     last week Empyrean Athletic: 119.9 (projected 133.7, -13.8)
     records: both 3-0. PF: The DNs 515.1 (1st), Empyrean 382.8 (7th of 12)
-->

**The battle of the unbeatens.** It's the highest total on the board at 288.5, and
it's a fascinating game because these are two very different 3-0 teams.

The DNs have scored 515 points, the most in the league by 77. Empyrean Athletic has
scored 382.8, the **seventh-most**. One of these teams is 3-0 because it's good.
The other is 3-0 because it has a sense of timing. The book only makes The DNs −140,
because Empyrean's projected lineup this week is genuinely the third-best on the board.
The house isn't calling Empyrean lucky. The house is noting that they've been lucky,
and that luck runs out.

## matchup:6-1

<!-- Disciples of Yakub vs Tal top Smitty bottom
     −135 / −100 — 53.1% fair
     spread −2.5, total 259
     projected 131.1 vs 129.1
     last week Disciples of Yakub: 170.5 (projected 122.8, +47.7) — lost by 0.70, Bo Nix 25.14 on bench
     last week Tal top Smitty bottom: 104.1 (projected 131.6, -27.5) — lost by 48.28
-->

Call vs. Commish. The Disciples are coming off a 0.70 point loss and Lane is coming
off a 48-point one. In fairness to Lane, he was the one in danger of placing the
parlay had Chris set a sensible lineup, and he doesn't know that yet. He does now.

<!-- TODO(kunal): any Lane trade proposals this week? Still no season punishment? -->

## matchup:5-8

<!-- 3 AM afters in bull room vs Rat
     −210 / +150 — 62.6% fair
     spread −11.0, total 267.5
     projected 139.9 vs 129.2
     last week 3 AM afters in bull room: 147.7 (projected 138.5, +9.2) — beat Trust the Process by 59.82, covered −22.5
     last week Rat: 129.8 (projected 133.7, -3.9) — lost to The DNs by 3.70, covered +19.5
-->

Disclosure, again: the man who runs this book is −210 here. Last week he was −470 and
won by 59.82, which the house is aware looks bad. It would like to point out that
the line was set by a computer and the 59.82 was set by Chris.

Rat lost to The DNs last week by 3.70 as a 19.5-point underdog. That's the best losing
performance on last week's board. The book respects it and is still laying eleven.

## matchup:3-12

<!-- Yan Dynasty vs Saddam Hussein Al-B’esnoy
     −240 / +175 — 65.9% fair
     spread −14.0, total 286.5
     projected 150.4 vs 137.1
     last week Yan Dynasty: 105.8 (projected 146, -40.2) — lost at −650
     last week Saddam Hussein Al-B’esnoy: 152.4 (projected 131.5, +20.9) — beat Tal top Smitty bottom by 48.28
-->

Yan Dynasty is the biggest favourite on the board again, at −240. It's a long way
down from −650, and the house wants to be clear that the price came down because
of who he's playing, not because of what happened last week. The model doesn't hold
grudges. It doesn't remember last week at all. Remembering is the house's job,
and the house remembers everything.

## matchup:4-9

<!-- Little St. Lane’s vs Trust the Process
     −180 / +130 — 60% fair
     spread −8.0, total 241
     projected 125.1 vs 117.1
     last week Little St. Lane’s: 109.9 (projected 118.2, -8.3) — beat Yan −650
     last week Trust the Process: 87.9 (projected 115.9, -28.0)
     LAST PLACE board: Trust the Process 18.6% (1st), Little St. Lane’s 16.3% (2nd)
     TtP DEF priced off waivers (Chicago Bears 8.6) — Chris dropped the Saints for Kendre Miller on Wed.
-->

**The Last-Place Derby.** The two favourites to finish last and owe Lane's undefined
punishment play each other. Burnes, who already owes one, is −180 after the biggest
upset in book history. Chris, who doesn't owe one *yet*, is 0-3 and the favourite to
place another parlay.

Strictly speaking, this game is between a man trying to avoid a second punishment
and a man trying to avoid his first. The house finds both of them deeply relatable.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Trust the Process +260 (22.3%)
     Little St. Lane’s +520 (13%)
     ETN SZN +610 (11.3%)
     history: wk1 ETN SZN (+820), wk2 ETN SZN (+1100), wk3 Trust the Process (+290, the favourite)
     Trust the Process is the FIRST punishment favourite to hit in nine settled boards across all three books.
     TODO(kunal): did ETN SZN's two parlays come close? Has Chris placed his? Legs? Still 0 lifetime hits?
-->

**A first.** Across all three of this house's books, nine weekly punishment markets have
now been settled, and Trust the Process last week is the first one where the favourite
actually hit. It took three weeks for the board to be right once. Chris was +290, he
scored 87.92, and he places the parlay.

The fellas still haven't hit on a parlay. We're gonna be so rich though.

Chris is the favourite again this week at **+260**. If Chris wins the Parlay Window two weeks
running, the house will consider renaming it.

## lineups

<!--
     highest projected: Yan Dynasty
     forfeited slots: none
     priced off waivers: Trust the Process DEF Chicago Bears 8.6
     Chris's DK week: Thu 9/24 claimed Kyler Murray (the exact FA the book priced into his slot), dropped Bengals DEF.
       Sun 9/27 09:51 ET dropped Alvin Kamara for the Saints DEF. Week-3 DEF slot left EMPTY; Saints on bench (2.0).
       Wed 9/30 dropped Saints for Kendre Miller → no DEF again. ETN SZN picked up Kamara.
       Kyler scored 11.42 against the book's 17.6.
     Wed 9/30 waivers: Chris claimed Ollie Gordon — FAILED ("claimed by another owner"). Rat got him.
       Seven of twelve teams claimed Gordon. League is ROLLING waivers (waiver_type 0), not reverse standings.
       Per Kunal: Chris believed the week's low scorer goes first on waivers, and was mad it's rolling.
-->

One slot here is marked **waivers**, and for the second week running it's on Chris's
roster.

Here's his week, because it deserves to be read in order. On Thursday he claimed **Kyler
Murray**, the exact free agent this book had priced into his empty quarterback slot. The
house would like to thank him for reading. On Sunday morning he cut Alvin Kamara to pick
up the Saints defence. Then he didn't start the Saints defence. His defence slot
sat empty all day, with the Saints on his bench, where they scored two points. On
Wednesday he dropped the Saints too.

So the book is once again priced to give Chris a defence he doesn't have, this time the
Bears at 8.6. Alvin Kamara now plays for ETN SZN.

And then Wednesday morning, the twist. Chris put in a claim for **Ollie Gordon**, along
with six other teams, fully confident he'd get him. Chris believed, sincerely, that the
week's low scorer goes first on waivers. That's a rule in plenty of leagues. It
isn't one in this league. This league runs **rolling waivers**, the claim failed, Rat
got Gordon, and Chris found out the hard way.

Which forces the house to ask the question the whole league is now asking. Was last week
a tank? Read his week again. An empty defence slot. A defence he picked up and then
didn't start. A 20-point Jordan Addison on the bench. The lowest score in the league,
right on schedule. If this was a tank, it was flawless: he hit the target, lost by 60,
earned the parlay, and got absolutely nothing for it. The Process, it turns out, needed
someone to read the league settings first.

The house would like to remind the league that it prices lineups as if every manager is
trying to win. Chris is the first real test of that assumption.

## THE FUTURES DESK

<!-- The DNs title 26% (+185). winner-take-all. ROS 125.1/wk vs next 114.5.
     This tripped the house's own guard (title favourite < 25%); exempted for this week, kdutta9/fantasy-book#2. -->

The DNs are **26% to win the whole thing**, at +185. This week that number tripped one
of the house's own safety checks, which was written in week one to stop the model from
ever believing a fantasy team is a lock. The house checked: the model is right. The DNs
are 3-0, they project ten points a week better than anyone else for the rest of the
season, and this league pays one place. When there's one prize and one team clearly in
front, the odds bunch up at the top.

So the house overrode its own rule, put a note in the file saying exactly why, and
opened a ticket to fix the rule properly. That's more paperwork than Lane has done for
the season punishment.
`,Jc=`---
league: dkenasty
week: 5
headline: PUKA VIDA
byline: The House · Week 5
---

<!-- DKENASTY SPORTSBOOK · week 5 · seed 1592629704
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.

     House rule for this book: DKEnasty prose never cites another league.

     COSTA RICA (per Kunal): Kunal (5), Burnes (4, his house; "president of Costa Rica"), Lane (1),
       Jacob Call (6), Tal (2), Besnoy (12), Garrett (8, Rat), Ethan (10). 8 of 12.
       Home: Keeyan (3), samlaur (7), Chris (9), rnath (11).
     THE PUKA INCIDENT (Sat 2026-10-03, ET, from Sleeper transactions):
       Ethan's pee bag (Doritos) spilled on Lane in the car.
       18:42:51  commissioner drops Puka Nacua from ETN SZN
       18:43:18  Besnoy adds Puka, drops Terrance Ferguson (27 seconds)
       23:46:43  commissioner moves Puka back to ETN SZN
       23:47:34  commissioner restores Ferguson to Besnoy
       Sun 10:50 Besnoy drops Ferguson for Emanuel Wilson → Wilson 27.0 ON HIS BENCH. Puka scored 27.7 for Ethan.
       Besnoy claims the reversal is unfair.
     WEEK 5: still in Costa Rica (a mansion in Guanacaste), except Kunal, who leaves early.
     RENAMES (Sleeper, picked up 2026-10-07 via --refresh-names): roster 10 ETN SZN → ‘22 LA Rams;
       roster 1 Tal top Smitty bottom → Lane Doe.
     SEASON PUNISHMENT, finally: Lane enforced it. The 2024 loser (Tal) and the 2025 loser (Burnes)
       run a milk mile in Costa Rica. NB config/leagues/dkenasty.json punishment.season.copy still says
       Lane "has still not invented" it, and that copy is a builder input; fixing it needs a since-gate.
     PARLAY: placed from Costa Rica. Legs so far: Jonathan Taylor anytime TD, Marvin Harrison Jr. over rec yds. -->

## lede

<!--
     biggest edge: The DNs −650 over ETN SZN (80.6%, −29.5) — ties the biggest line this book has posted
       (Yan −650 in week 3, which LOST to Burnes)
     closest game: Yan Dynasty vs Disciples of Yakub at −160 (57.3%)
     highest total: 272
     last week: Tal top Smitty bottom 164.7 high, 3 AM afters in bull room 98.7 low
     the book went 1-5 on favourites, Brier 0.333
-->

**On Saturday, somewhere on a road in Costa Rica, Ethan's pee bag spilled on Lane.**

The house wants to be precise about what happened next, because Sleeper keeps a timestamp on
everything. At **6:42 PM**, Lane, the commissioner of this league, who has had an entire
offseason and four weeks to design the season punishment and hasn't, found the commissioner
tools in about the time it takes to dry off. He cut Ethan's Puka Nacua into free agency.

Twenty-seven seconds later, Besnoy had him.

Five hours after that, Lane put it all back. Puka went home to Ethan, Besnoy got his Terrance
Ferguson back, and Besnoy has been calling it unfair ever since. Ethan, for his part, got
Puka's 27.7 points on Sunday and lost anyway. He's 0-4. This week he's a +380 underdog to the
title favourite, and the house would like to say, gently, that he's lost more than a
bag of pee this season.

Then, sometime between the pee and this sheet, Lane did something he hadn't done in an
entire offseason and four weeks: **he enforced the season punishment.** Tal, last in 2024,
and Burnes, last in 2025, will settle their debts in Costa Rica with a **milk mile**. The
house can't prove the two events are connected. The house is pricing them as correlated.

## settled

<!--
     favourites 1-5 SU, 1-5 ATS, totals 2-4 over
     Brier 0.333 vs 0.25 for a coin flip; expected 3.5 chalk wins, got 1
     low scorer 3 AM afters in bull room 98.7 — priced +1850, 9 of 12
     high scorer Tal top Smitty bottom 164.7
     biggest beat: Tal top Smitty bottom 164.7 vs 129.1 projected (+35.6)
     biggest miss: 3 AM afters in bull room 98.7 vs 139.9 projected (-41.2)
     only chalk win: Redskins −125 over ETN, 129.92–109.48.
     House w4 copy on Empyrean: "The house isn't calling Empyrean lucky... luck runs out." Empyrean won by 17.54.
     COSTA RICA SPLIT (w4): travelers avg 130.98 (8 teams, 1047.84), home avg 130.44 (4 teams, 521.76).
       Travel-vs-home games: home 3-1 (Redskins>ETN, Empyrean>DNs, TtP>Burnes; Saddam>Yan).
-->

**One and five.** The only favourite that won was the Redskins at −125, which is about as
close to not being a favourite as it gets. The Brier score was **0.333**, the worst this book
has ever posted, and the house has a theory.

Eight of the twelve managers in this league are spending the week at a mansion in Guanacaste,
and were already there for week four. The house went looking
for a Costa Rica effect and here's what it found: the eight travelers averaged **130.98**
points, and the four who stayed home averaged **130.44**. No difference at all. Whatever was
happening down there, it wasn't affecting lineups. But when a traveler played someone who
stayed home, **home went 3-1**. The trip didn't make anyone worse. It just made them lose to
people who were at home and sober.

And a correction, for the record. Last week the house wrote that it wasn't calling Empyrean
Athletic lucky, just noting that they had been, and "luck runs out." Empyrean beat The DNs by
17.54 and is now the only unbeaten team in the league. The house's luck ran out.

## bench

<!--
     Saddam Hussein Al-B’esnoy left 55.5 — Kyle Monangai 28, Emanuel Wilson 27, Carnell Tate 21.5 — best 208.92, won by 20.32
     Empyrean Athletic left 42.2 — Drake Maye 27.2, T.J. Hockenson 24.9, DK Metcalf 16.5 — won anyway
     Trust the Process left 36.9 — Romeo Doubs 23.8, Keon Coleman 23.6, Hunter Henry 11.2
     3 AM afters in bull room best 130.68 → NOT low. Low would've been Little St. Lane's (Burnes) 108.62.
-->

**Besnoy's case, examined.** Besnoy says losing Puka was unfair. Here's what the reversal cost
him. On Sunday morning he used the roster spot Puka would have filled on **Emanuel Wilson**,
who scored **27.0**. Puka scored 27.7. So Lane's reversal cost Besnoy, at most, seven-tenths of
a point, and he didn't start Wilson anyway. Wilson was on the bench, along with 28 from Kyle
Monangai and 21.5 from Carnell Tate. Besnoy left **55.5 points** on his bench, the most in the
league. He won by 20 regardless. His best possible lineup was **208.92**, which would have
been the week's high score by 44.

The house has reviewed the appeal. Besnoy had one Puka-sized problem, and he solved it on his
own bench.

And the house's seat left 32 on its own bench. The best lineup was 130.68, which isn't the low
score. The low score would then have gone to **Burnes, at 108.62**: the president of Costa Rica,
placing an eleven-leg parlay from his own house. The house would like to formally apologize to
the people of Costa Rica for not making that happen.

## card

<!--
     the board spans 233 to 272 on totals
-->

The biggest line in this book's history, again. The last time it was posted, the favourite
lost to Burnes. The league's only unbeaten team plays the house. Two men owe a milk mile, and
one of them is playing a man who used to own Ollie Gordon. And both men from the Puka
incident are on the card: Ethan as a +380 underdog to the title favourite, Besnoy as a −190
favourite over Chris.

## matchup:2-10

<!-- The DNs vs ETN SZN
     −650 / +380 — 80.6% fair — ties biggest DK line (Yan −650 in wk3, lost to Burnes)
     spread −29.5, total 272
     projected 151.4 vs 122.1
     last week The DNs: 124.4 (projected 147.2, -22.8) — lost to Empyrean by 17.54
     last week ETN SZN: 109.5 (projected 126.9, -17.4) — lost to Redskins by 20.44 with Puka 27.7
     DNs 3-1, PF 639.5 (league high by 67.7). Title 26.0% (+185), same as last week, despite the loss.
     ETN 0-4, PF 392.3 (league low). K slot priced off waivers (Jake Bates 8.4).
     Tue 10/6 trade: DNs send Stafford + Alec Pierce to Rat for Kayshon Boutte, Ricky Pearsall, Ollie Gordon.
-->

**−650**, which ties the biggest line this book has ever posted. The last −650 was Yan Dynasty
in week three, and it lost to Burnes. The house has no comment except that Burnes isn't in
this game.

The DNs lost last week and their title odds didn't move: **26.0%** before, 26.0% after. When
you've scored 67 more points than anyone else in a winner-take-all league, one loss
doesn't mean much. They also made a trade on Tuesday, sending Matthew Stafford and Alec Pierce
to Rat for three players, including **Ollie Gordon**, the waiver claim Chris was sure he'd
get two weeks ago. Gordon has now been on two rosters in this league in two weeks, and neither
of them was Chris's.

Ethan is 0-4 with the fewest points in the league, and he has Puka Nacua only because the
commissioner who dropped him changed his mind. He has responded by renaming his team the
**'22 LA Rams**. The 2022 Rams went 5-12 the year after winning the Super Bowl, the most
losses any defending Super Bowl champion has ever had. They're also the one Rams team Puka Nacua never played
for, since he was drafted in 2023. Ethan has named his team after the only Rams season his
best player wasn't around for, and is playing like it.

## matchup:11-1

<!-- The Washington Redskins vs Tal top Smitty bottom
     −260 / +185 — 67.5% fair
     spread −14.5, total 247
     projected 131.5 vs 117.4
     last week The Washington Redskins: 129.9 (projected 128.1, +1.8) — the book's ONLY chalk win
     last week Tal top Smitty bottom: 164.7 (projected 129.1, +35.6) — HIGH SCORER, beat Call by 31.46
     Redskins 3-1, home. Lane 2-2, traveler.
-->

Lane had the best week of anyone in this league. He scored **164.74**, the high score, beat
Call by 31, used his commissioner powers for the first time all season (for revenge), and then
finally enforced the season punishment. The house has been saying for a month that something
had to happen to get Lane to do his job. It turns out that something was urine.

He has also renamed his team **Lane Doe**. That's the name you give an unidentified victim, and
after Saturday the house won't argue with it. It respects his privacy.

## matchup:7-5

<!-- Empyrean Athletic vs 3 AM afters in bull room
     −190 / +140 — 60.9% fair
     spread −9.0, total 263
     projected 136.7 vs 127.9
     last week Empyrean Athletic: 142.0 (projected 143.1, -1.1) — beat DNs by 17.54, left 42.2 on bench
     last week 3 AM afters in bull room: 98.7 (projected 139.9, -41.2) — lost to Rat by 56.52 at −210
     Empyrean 4-0 (only unbeaten), PF 524.8 (6th of 12). House 2-2.
-->

Disclosure: the house's own seat is a +140 underdog, against the team it called lucky last
week. Empyrean is 4-0 and still only sixth in points. The house is 2-2, lost by 56 last week as
a −210 favourite, and is about to place an eleven-leg parlay. It isn't the house's week.

## matchup:3-6

<!-- Yan Dynasty vs Disciples of Yakub
     −160 / +120 — 57.3% fair — closest game
     spread −6.0, total 268.5
     projected 137.9 vs 132
     last week Yan Dynasty: 133.1 (projected 150.4, -17.3) — lost to Besnoy by 20.32, left 35.4 on bench
     last week Disciples of Yakub: 133.3 (projected 131.1, +2.2) — lost to Lane by 31.46
     Yan 1-3 but PF 568.9 (3rd). Call 2-2, PF 571.8 (2nd). Yan QB priced off waivers: Jacoby Brissett 18.1.
-->

The closest game on the card is between the second- and third-highest-scoring teams in the
league, who are a combined 3-5. Call has scored 571.8 points and is 2-2. Yan Dynasty has
scored 568.9 and is 1-3. This league has spent four weeks proving that points don't win
games. Yan's quarterback slot is priced at the best free agent, Jacoby Brissett. The
dynasty is in a rebuilding year.

## matchup:8-4

<!-- Rat vs Little St. Lane’s
     −220 / +160 — 64.2% fair
     spread −11.0, total 238
     projected 125.3 vs 114
     last week Rat: 155.2 (projected 129.2, +26) — beat the house by 56.52
     last week Little St. Lane’s: 108.6 (projected 125.1, -16.5) — lost to Chris by 8.16
     Both travelers. Burnes 1-3, owes last season's punishment, 17.6% to finish last (2nd).
-->

**The Costa Rica Derby.** Two travelers, one of them hosting. Burnes is 1-3, second-favourite to
finish last again, and this week, for the first time, he's actually paying for last year:
the milk mile. He's playing a fantasy game and running off a punishment in the same week, in
his own country. A 1-3 start means he's 17.6% to come back next October and do it again.

## matchup:12-9

<!-- Saddam Hussein Al-B’esnoy vs Trust the Process
     −190 / +140 — 61% fair
     spread −8.5, total 233
     projected 121.2 vs 113
     last week Saddam Hussein Al-B’esnoy: 153.4 (projected 137.1, +16.3) — beat Yan by 20.32, left 55.5
     last week Trust the Process: 116.8 (projected 117.1, -0.3) — beat Burnes by 8.16
     Chris: Parlay Window favourite (+310), 4th time in 5 weeks.
-->

Besnoy is −190 and still upset about a player he had for five hours. Chris won last week, beat
Burnes, and is still the Parlay Window favourite for the fourth time in five weeks.
He's done everything right. The board doesn't believe in him yet.

## THE TRIP REPORT

<!-- Simmons running-diary format. Every timestamp is from Sleeper's transaction log (ET).
     Non-Sleeper: mansion in Guanacaste, "getting heinous"; Kunal leaves early. Nothing timestamped. -->

A running diary of Saturday, October 3rd, assembled from the only witness that doesn't drink:
Sleeper's transaction log.

**Earlier.** A car somewhere in Costa Rica. Ethan's pee and Lane meet. Details are
not in the transaction log.

**6:42:51 PM.** Commissioner Lane drops Puka Nacua from ETN SZN. This is the first known use
of commissioner powers in this league this season. The season punishment remains undesigned, for now.

**6:43:18 PM.** Besnoy picks up Puka Nacua and drops Terrance Ferguson. Elapsed time: 27
seconds. The house has never seen this league move that fast on anything, including the
check.

**6:43:19 PM to 11:46 PM.** Five hours in which Besnoy owns Puka Nacua. The house assumes this
was the best five hours of his season.

**11:46:43 PM.** Lane moves Puka back to Ethan. Whether this was forgiveness, guilt, or the
pee drying, the log doesn't say.

**11:47:34 PM.** Lane restores Terrance Ferguson to Besnoy, 51 seconds later. At least he was
thorough.

**Sunday, 10:50 AM.** Besnoy drops Ferguson for Emanuel Wilson. Wilson scores 27.0. On the
bench.

**Sunday, end of day.** Puka scores 27.7 for Ethan. Ethan loses by 20. Besnoy wins by 20.
Lane posts the high score of the week. Nobody involved learns anything.

**The rest of the week.** The mansion in Guanacaste is reported to be getting heinous. The
transaction log has no further comment. The house is leaving early, which is the most
responsible thing anyone in this league has done since the draft.

## THE MILK MILE

<!-- Priced by scripts/props/milk-mile.mjs (seeded, 200k sims). Regenerate the board with
     \`node scripts/props/milk-mile.mjs\` after changing any INPUT; it prints this block.
     Kunal's inputs: standard format (4 x [16 oz whole milk + quarter mile], throw-up = penalty lap),
       sober miles Burnes 7:00 / Tal 8:00, both likely to throw up (house set 60% / 70%).
     House assumptions: Guanacaste heat + a week of "getting heinous" = 12% slower; each 16 oz
       already down costs 6% a lap; Burnes chugs faster (18s vs 26s); 3% chance a throw-up ends the run.
     Fair: Burnes 80.2%, median margin 148s, median times 12:20 / 14:50.
     Date and venue TBD (Kunal, 2026-10-07). Board stands until it's run. -->

**The season punishment, priced.** The date and the course are still to be confirmed, so this
board stays open until the milk is poured. Tal finished last in 2024. Burnes finished last in 2025.
Lane, having finally been moved to act, has sentenced them both to the same thing: a **milk
mile** in Costa Rica. Four laps, sixteen ounces of whole milk before each one, and a penalty
lap every time anyone throws up.

The house ran it two hundred thousand times. The scouting report: Burnes runs a seven-minute
mile sober and can put milk away. Tal runs an eight and is leaner, which in a milk mile is a
disadvantage, because there's less of him to put the milk in. Neither of them will be sober,
and the house has priced in the Guanacaste heat and a week of getting heinous at no extra
charge.

### The line
- Winner: **Burnes −620** · **Tal +370**
- Spread: **Burnes −150.5s −115** · **Tal +150.5s −115**

### Throw-ups
- Total, over/under 1.5: **Over −155** · **Under +115**
- Burnes, over/under 0.5: **Over −180** · **Under +130**
- Tal, over/under 0.5: **Over −310** · **Under +210**

### Finishing times
- A runner who doesn't finish grades as over.
- Burnes, over/under 12:20: **Over −120** · **Under −110**
- Tal, over/under 14:50: **Over −125** · **Under −110**

### Specials
- First to throw up: **Burnes +120** · **Tal +105** · **Nobody +670**
- Both throw up: **Yes +120** · **No −165**
- Somebody doesn't finish: **Yes +1650** · **No −2400**
- Winning margin under 30 seconds: **Yes +930** · **No −2400**

The house doesn't do locks; it does fair prices. But if it did, it would point out that the
**nobody throws up** price is +670. It's the longest number on the board, and it's the one
outcome where these two men keep sixty-four ounces of milk each down in the Costa Rica heat. The
house will be very surprised to pay it. It would also note that Burnes owes this league a
punishment from last season and this is it. A man who waited a full year to serve his
sentence is a −620 favourite to serve it fastest.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Trust the Process +310 (19.4%)
     Little St. Lane’s +350 (17.7%)
     Tal top Smitty bottom +470 (14.1%)
     history: wk1 ETN SZN (+820), wk2 ETN SZN (+1100), wk3 Trust the Process (+290), wk4 3 AM afters (kdutta, +1850)
     lifetimeHits: 0
     Placed from Costa Rica. Remaining nine legs still pending as of posting; Kunal: "assume it's stupid." -->

**The house places the parlay.** Ninth of twelve at +1850, which is a long way out for the man
setting the prices. Eleven legs, one picked by each other manager, ten dollars, and it has
never hit. The house would like to point out a conflict of interest: the man who runs the book
is now the one making the bet. It's the first time all season the house has had to stake real
money on someone else's legs.

It's being placed from Costa Rica. So far, the slip includes **Jonathan Taylor to score a
touchdown** and **Marvin Harrison Jr. over his receiving yards**, which are about as sensible as
legs on an eleven-leg parlay get. The other nine are still being picked, by nine men at a
mansion in Guanacaste, which tells you everything you need to know about the other nine. The
house hasn't seen them. It doesn't need to. It's already priced the slip at its lifetime
record: zero hits.

This week's favourite is Chris again, at +310. Burnes is second, at +350. If Burnes ends up
placing a parlay in the same week he runs a milk mile, the house will consider his debts to
this league paid in full, with interest.

## lineups

<!--
     highest projected: The DNs
     forfeited slots: none
     priced off waivers: Yan Dynasty QB Jacoby Brissett 18.1; ETN SZN K Jake Bates 8.4
-->

Two slots on this card are priced off waivers: Yan Dynasty's quarterback and Ethan's kicker.
Every other player on the card is on the roster that's starting him, which, after Saturday,
the house no longer takes for granted.

## THE FUTURES DESK

<!-- The DNs title 26.0% (+185), unchanged from w4 despite the loss. Empyrean 11.7% (+530).
     The guard (favourite < 25%) tripped again; exemption extended to dkenasty w5. kdutta9/fantasy-book#2 still open. -->

The DNs are still **26% to win it all**, after a loss, which tripped the house's own safety
check for the second week running. Last week the house overrode its own rule, wrote down why,
and opened a ticket to fix it properly. This week the house extended the override and didn't
fix it. Meanwhile, Lane enforced the season punishment. As of this week, the least diligent
administrator in this league is the house.
`,zc=`---
league: dkenasty
week: 6
headline: INACTIVE
byline: The House · Week 6
---

<!-- DKENASTY SPORTSBOOK · week 6 · seed 1592638201
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper, pulled 2026-10-15):
       Laur (samlaur, Empyrean Athletic, r7): 4-1, title 12.0% (+520, 2nd), playoffs 82.7%.
         Roster moves all season: 9 (7 FA, 2 waiver, 0 trades). Lane (lanek12, Lane Doe, r1): 18 (13 FA,
         2 waiver, 3 trades), plus the commissioner moves that don't count against him.
         Laur's only loss: wk5, 152.96 vs Kunal's 187.24.
       Lane: 2-3, lost wk5 to the Redskins 142.2–98.74 (by 43.46). Playoffs 54.5% → 42.6%.
         +300 favourite to be low scorer this week, i.e. to place the parlay.
       Ethan (ethansmith2580, '22 LA Rams, r10): 0-5, 532 PF (league low). Covered +29.5 vs DNs (lost by 9.38).
         Now −370 over Lane — the commissioner who cut his Puka in wk4.
       Garrett (Garrettrh, Rat, r8): 3-2, won by 10.74 with Stafford 27.3 on the bench. +165 vs Besnoy (12.5 pts).
       Besnoy (BotBinLaden, r12): 72.8 low (+690, 4th of 12) → places the parlay. Lost to Chris by 64.26.
         Low-scorer favourite was Chris (+310) — scored 137.06.
       Kunal (r5) 187.24 high, after leaving Costa Rica early.
       The DNs 4-1, 27.4% (+170) — tripped the house's title-ceiling test (issue #2, now week-gated).
       MILK MILE (recap from Kunal, 2026-10-15; graded against the w5 board, scripts/props/milk-mile.mjs):
         Format as run: 1 gallon whole Costa Rican milk each, 4 laps of [drink, any amount + 0.25 mi].
           Not the priced format (4 x 16 oz, penalty lap per throw-up); no penalty laps were run.
         Burnes 22:29.23 (drink 11:28.46, run 11:00.77) · Tal 25:11.36 (drink 14:08.53, run 11:02.83).
           Kunal's recap header says Tal 25:01 and "covered by 1.5 seconds"; the splits say 25:11.36 and
           a 162.13s margin, covering −150.5 by 11.63s. The splits are used here.
         Cumulative leader: B +2.75 (L1), T +0.56 (L2), B +9.44 (L3). Last drink 6:47.43 vs 9:05.29 = 137.86s,
           85% of the margin. Drinking 160.07s of 162.13s (98.7%). Tal's last drink > his first three runs (7:31.57).
         Pace: B 8:16.5 → 13:05.7 /mi, T 8:23.6 → 14:05.0 /mi.
         Model: Burnes 80.2%, median margin 148s (actual 162.13), median times 12:20 / 14:50 (actual +10:09 / +10:21).
         Timing: Noah Fonck. Moral support: Mehul Ajith. Spectators followed in a golf cart. -->

## lede

<!--
     biggest edge: Empyrean Athletic −520 over Little St. Lane’s (77.9%, −24.5)
     closest game: Disciples of Yakub vs Trust the Process at −125 (51.6%)
     highest total: 280
     last week: 3 AM afters in bull room 187.2 high, Saddam Hussein Al-B’esnoy 72.8 low
     the book went 3-3 on favourites, Brier 0.224
-->

**Lane, the commissioner, called Laur inactive.**

> Laur inactive and gay

The house pulled the transaction log, because the house always pulls the transaction log. This
season Laur has made **nine** roster moves. Lane has made **eighteen**, not counting the ones
he made from the commissioner's chair, like cutting Ethan's Puka into free agency on a Saturday
night in Costa Rica.

Here's what nine moves got Laur: a 4-1 record, the second-best title odds in the league at
**+520**, and the biggest favourite on this week's board at **−520**. Here's what eighteen moves
got Lane: 2-3, a 43-point loss last week, and playoff odds that fell from 54.5% to 42.6% in
a week.

So the house would like to update the record. Laur isn't inactive. **Laur is efficient.**
Activity is what you call it when you're 2-3.

And this week Lane is the **+300 favourite to score lowest in the league**, which in this
league means placing the parlay. He's also a +250 underdog to Ethan, who has not won a game.

## settled

<!--
     favourites 3-3 SU, 1-5 ATS, totals 3-3 over
     Brier 0.224 vs 0.25 for a coin flip; expected 3.9 chalk wins, got 3
     low scorer Saddam Hussein Al-B’esnoy 72.8 — priced +690, 4 of 12
     high scorer 3 AM afters in bull room 187.2
     joint: did not hit
     biggest beat: 3 AM afters in bull room 187.2 vs 127.9 projected (+59.3)
     biggest miss: Saddam Hussein Al-B’esnoy 72.8 vs 121.2 projected (-48.4)
     Brier history: 0.232, 0.212, 0.234, 0.333, 0.224
-->

Three and three, Brier **0.224**, a real recovery from last week's 0.333. Against the spread
the favourites went **1-5**, so the house picked winners and nothing else.

Two results from Costa Rica. First, Kunal, the only manager who left the mansion early, put up
**187.24**, the high score of the week, and handed Laur the first loss of the season. The house
has been tracking a Costa Rica effect for two weeks and this is the strongest evidence yet:
the one guy who went home scored 59 over his projection.

Second, Besnoy. Besnoy spent last week telling anyone who would listen that the Puka reversal
was unfair. He then scored **72.8**, the low score of the week, and lost to Chris by 64. That
means Besnoy places the parlay: ten dollars, eleven legs, one picked by each of the eleven men
he's been complaining to (or 8, or 10, depending on Mamdani's gambling laws. which don't exist btw)

And the old debts are settled. Tal and Burnes ran the milk mile. The full grading is at the
bottom of the card.

## bench

<!--
     ‘22 LA Rams  left 28.7 — MarShawn Lloyd 16.7, Courtland Sutton 9.8, Keaton Mitchell 5.9 (lost by 9.38)
     Rat left 26.0 — Matthew Stafford 27.3, Tyler Higbee 13.3 (won by 10.74)
     Trust the Process left 22.7 — Hunter Henry 13.4, Kendre Miller 9, Keon Coleman 7.7
-->

Ethan left **28.7** on his bench and lost by **9.38**. He's the only manager in this league who
can lose to a −650 favourite while covering by twenty, and still have lost it on the bench.

Garrett benched Matthew Stafford's 27.3 and won anyway. Garrett has had a very good trip.

## card

<!--
     the board spans 237 to 280 on totals
-->

The winless team is a −370 favourite over the commissioner. The "inactive" team is the biggest
favourite on the board. And Garrett is getting points.

## matchup:10-1

<!-- ‘22 LA Rams  vs Lane Doe
     −370 / +250 — 73.3% fair
     spread −19.5, total 246
     projected 133.6 vs 114.1
     last week ‘22 LA Rams : 139.9 (projected 122.1, +17.8)
     last week Lane Doe: 98.7 (projected 117.4, -18.7)
-->

**Ethan is 0-5, and Ethan is a −370 favourite.** Over Lane.

Two weeks ago, Ethan's pee bag spilled on Lane in the car, and Lane cut Ethan's Puka Nacua into
free agency, then put him back five hours later. Last week Ethan scored 139.88, covered a
29.5-point spread against the title favourite, and lost anyway. Lane scored 98.74 and lost by
43.

The projections have Ethan at 133.6 and Lane at 114.1. This is the house's best chance yet to
price Ethan's first win, and it comes against the man who took his Puka. The house doesn't
pick sides. The house would just like to note that Puka is still on Ethan's team.

## matchup:7-4

<!-- Empyrean Athletic vs Little St. Lane’s
     −520 / +320 — 77.9% fair
     spread −24.5, total 251.5
     projected 138.5 vs 114.3
     last week Empyrean Athletic: 153.0 (projected 136.7, +16.3)
     last week Little St. Lane’s: 124.5 (projected 114, +10.5)
-->

The biggest line on the board belongs to the inactive manager. Laur projects 138.5. Burnes projects
114.3. The house has priced the inactive team at 77.9% to
win, which is the most confidence it has shown in anyone this week, including the people who
make eighteen moves a season.

Burnes doesn't owe this league anything anymore. He paid last week in Costa Rica, in milk, and
won. He's still a +320 underdog on Sunday, and the house suspects he hasn't fully digested it.

## matchup:12-8

<!-- Saddam Hussein Al-B’esnoy vs Rat
     −230 / +165 — 64.9% fair
     spread −12.5, total 255.5
     projected 134.6 vs 122
     last week Saddam Hussein Al-B’esnoy: 72.8 (projected 121.2, -48.4)
     last week Rat: 135.2 (projected 125.3, +9.9)
-->

In Costa Rica, Garrett went on a date with a woman **twenty years older** than him. This week
Rat is getting **12.5 points**. Garrett got twenty years in Costa Rica.

Garrett is 3-2, won last week with Stafford's 27.3 on his bench, and is, by every available
measure, comfortable as the underdog. Besnoy is coming off a 72.8, a parlay to place, and a
grievance. The house has Besnoy at −230, and doesn't feel great about it.

## matchup:2-5

<!-- The DNs vs 3 AM afters in bull room
     −160 / +120 — 57.3% fair
     spread −6.0, total 271
     projected 139.4 vs 132.8
     last week The DNs: 149.3 (projected 151.4, -2.1)
     last week 3 AM afters in bull room: 187.2 (projected 127.9, +59.3)
-->

Tal is 4-1 and **27.4%** to win a winner-take-all league. That number broke one of the house's
own tests this week, which had a rule that nobody could be above 25%. The house checked, and Tal
is just that good. The rule is gone. Tal is a −160 favourite over the man who scored 187 last
week, and the house thinks that's the right price.

## matchup:11-3

<!-- The Washington Redskins vs Yan Dynasty
     −135 / +100 — 53.8% fair
     spread −3.0, total 280
     projected 142.3 vs 138.9
     last week The Washington Redskins: 142.2 (projected 131.5, +10.7)
     last week Yan Dynasty: 121.0 (projected 137.9, -16.9)
-->

## matchup:6-9

<!-- Disciples of Yakub vs Trust the Process
     −125 / −110 — 51.6% fair
     spread −1.0, total 237
     projected 120 vs 118.4
     last week Disciples of Yakub: 134.5 (projected 132, +2.5)
     last week Trust the Process: 137.1 (projected 113, +24.1)
-->

## THE MILK MILE — SETTLED

<!-- See the MILK MILE receipts at the top. Every line below is graded against the w5 board. -->

**Burnes 22:29. Tal 25:11.** The 2024 and 2025 losers of this league ran the milk mile in
Costa Rica, and the debts are paid. The house apologises to the people of Costa Rica, but their
president had obligations to fulfill. He fulfilled them, mostly onto the grass.

The format, as run: a gallon of whole Costa Rican milk per man and four laps. At the start of
each lap you drink as much as you choose, then you run a quarter mile. Noah Fonck, friend of the
league, kept time. Mehul Ajith, also a friend of the league, provided moral support. Spectators
followed the athletes around in a golf cart.

### The race

**The running was a dead heat.** Over the mile that was actually run, Burnes beat Tal by
**2.06 seconds**. Tal was the faster runner on laps two and three.

**The milk decided everything.** Burnes spent 11:28 drinking and Tal spent 14:08. That's
**98.7%** of the final margin, and all of it was spent standing still.

It was a race for three laps. Burnes led by 2.75 seconds after lap one, Tal led by 0.56 after
lap two, and Burnes led by 9.44 after lap three. Then came the last drink. Burnes took **6:47**.
Tal took **9:05**. That one drink opened a gap of 2:17.86, 85% of the final margin, and Tal spent
longer on it than on his first three runs combined.

Burnes opened at an 8:16 mile pace and finished at 13:06. Tal went from 8:24 to 14:05. By the
end, both men were running five or six minutes a mile slower than they would sober, which the
house would like to point out is a pace you can walk.

### The board

- Winner: **Burnes −620**. ✓
- Spread: **Burnes −150.5s**. ✓ He won by 162.13 seconds and covered by 11.63.
- Total throw-ups, over 1.5 at **−155**. ✓ By at least 18.5.
- Burnes over 0.5, **−180**. ✓
- Tal over 0.5, **−310**. ✓
- Both throw up, **Yes +120**. ✓
- First to throw up: **Burnes +120**. ✓ The house had Tal slightly shorter, at +105.
- Nobody throws up, **+670**. ✗ By a long way.
- Somebody doesn't finish, **No −2400**. ✓
- Margin under 30 seconds, **No −2400**. ✓
- Burnes over 12:20 and Tal over 14:50. ✓ Both, by more than ten minutes.

The model had Burnes at 80.2% and a median winning margin of **148 seconds**. He won by **162**,
so it priced the race to within fourteen seconds. It priced the finishing times ten minutes too
fast, because it was told sixteen ounces a lap and the athletes were handed a gallon. For the
record, the house got the milk mile right and the amount of milk wrong.

### Intangibles

- Burnes yakked in style every time.
- Besnoy brought out his F21 DKE basement form.
- Tal is 4-1 and the favourite to win this league. Burnes is +340 to finish last in it again, the second favourite. The milk mile has been run, and the house sees no reason the standings should change.

## THE LANEOCRACY

<!-- Announced by Lane (commissioner) in the group chat, Thu 2026-10-15 morning, after this sheet's
     numbers were built. Strikes as he stated them: Rohan 2, Keeyan 2, Laur 1. -->

On Thursday morning, the commissioner issued a decree. Effective immediately, a manager loses
his **least valuable pick** when he:

- fails to send his parlay leg by Thursday Night Football, three times;
- places the parlay without every leg that was sent to him;
- doesn't place the parlay at all, which the decree calls "egregious."

It was signed **'Mish**, and it closed with the line of the season: this is a **Laneocracy**,
and he rules "with a Marvin Harrison Junior sized fist."

**The house's position: it's a good law, badly launched.** The parlay is supposed to have eleven
legs, one from each manager. By the commissioner's own account, the league has been "ass" about
placing it with all of them, and it has never hit. Those two facts may be related. Something had to give, and the house supports the principle.

The house has three notes on the launch.

**One: it's retroactive.** The rule was announced this morning, and Rohan and Keeyan are already
on two strikes. They're one late text from losing a pick under a law that didn't exist when they
broke it the first two times. The house would have started everyone at zero.

**Two: the only scoreboard is Lane's head.** He's the legislature, the judge and the
record-keeper. The same morning, the same commissioner who called Laur inactive has her at one
strike. The house doesn't allege anything. It would just like the strike count posted in the
group chat every time it changes, which is what Sleeper does for every waiver claim.

**Three: "least valuable pick" isn't defined.** Is it the latest round, or the worst pick by
somebody's chart? This should be settled before the first pick is taken, not after.

And one observation, at no charge. This week Lane is the **+300 favourite to be the low scorer**,
which makes him the man most likely to place this week's parlay. The first slip placed under the
Laneocracy has better odds of being placed by Lane than by anyone else.

### The board

<!-- printed by scripts/props/laneocracy.mjs
     Lane low scorer: 19.9% (w6 sheet)
     Rohan or Keeyan reaches strike three tonight: fair 43.8%
     Lane is the low scorer and places all eleven legs: fair 11.9%
     Lane is the low scorer and does not: fair 8.0%
     Somebody actually loses a pick this season: fair 50.0%
-->

- Rohan or Keeyan reaches strike three tonight: **Yes +115** · **No −155**
- Lane is the low scorer and places all eleven legs: **Yes +680** · **No −1750**
- Lane is the low scorer and does not: **Yes +1050** · **No −2400**
- Somebody actually loses a pick this season: **Yes −115** · **No −115**

The deadline for legs is tonight. The house has the two-strike pair at better than 40% to give
the Laneocracy its first test case by kickoff.

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Lane Doe +300 (19.9%)
     Little St. Lane’s +310 (19.4%)
     Trust the Process +460 (14.3%)
-->

The house has made Chris the favourite to place the parlay in **four of five weeks**. He's done
it once. Last week he was +310 and scored 137.

This week, for the first time since week two, the favourite isn't Chris. It's **Lane, at +300**,
narrowly ahead of Little St. Lane's at +310. Between them that's a 39.3% chance the parlay is
placed by Lane or by a team with Lane in its name.

## lineups

<!--
     highest projected: The Washington Redskins
     forfeited slots: none
     priced off waivers: none
-->
`,Yc=`---
league: dkenasty
week: 7
headline: SOLD HIGH
byline: The House · Week 7
---

<!-- DKENASTY SPORTSBOOK · week 7 · seed 1592646634
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-10-22):
       THE TRADE, Sat 2026-10-17 19:43 ET: Kunal (kdutta, r5) gets Christian McCaffrey, Davante Adams, Kaelon Black.
         Keeyan (Keeyan99, Yan Dynasty, r3) gets Denzel Boston, Jacory Croskey-Merritt, Michael Mayer + Kunal's 2027 1st.
         Status 2026-10-22: Adams IR · Croskey-Merritt IR · Boston Questionable · CMC, Black, Mayer active.
       wk6, the next day: Kunal started CMC 30.7 and Adams 6.9, benched Black 4.7. Lost to Tal 131.96–122.94 (by 9.02), now 3-3.
         Kunal left 12.3 (Egbuka 17.8). Best lineup 135.24 > Tal's 131.96.
         Keeyan started Boston 2.5, benched Mayer 16.5 and Croskey-Merritt 0. Lost to Rohan 148–99.88 (by 48.12), now 1-5.
         Keeyan 99.88 was 1.88 above the low score (Chris 98).
       Futures w6 → w7: Kunal title 8.5 → 12.4 (+540), playoffs 64.6 → 74.1, ROS 110.6 → 115.3.
         Keeyan title 6.1 → 0.9 (+8700), playoffs 32.9 → 8.5, ROS 113.2 → 99.7, P(last) 22.3%.
       Tal (tal262000, The DNs, r2): visited SF, watched Cal with Kunal, blacked out (Kunal). Beat Kunal that weekend.
         5-1, 920.76 PF (league high). Title 27.4 → 29.3 (+175). Playoffs 98.8. This week −1800 over Burnes (−38.5).
       Jacob Call (jc199, Disciples of Yakub, r6) added Christian Kirk (SF WR, on IR), dropped Darius Cooper, Wed 2026-10-21.
         "Charlie" nickname cleared by Kunal for print. 4-2, −250 over Rat this week.
       Lane (lanek12, Lane Doe, r1) lost 112.14–101.96 to Ethan (ethansmith2580, '22 LA Rams, r10): Ethan's first win, now 1-5.
         Lane's excuse (via Kunal): Ethan is a "bye week merchant." All ten of Lane's starters played and scored.
         RETRACTED 2026-10-22: the first post said "There were no byes." Wrong. Ja'Marr Chase (CIN) and Sam LaPorta (DET)
           were on bye, 0 pts on Lane's bench, and the w6 sheet priced Lane (114.1) without them. Lane in the chat:
           "Just blatant ai hallucinations". The math (variance.json closed form; w7 projections Chase 18.85, LaPorta 12.82
           stand in for the bye week, which had none):
           They'd have replaced Gainwell 3.4 (FLEX) and Barner 4.6 (TE), so Lane needed > 18.18 from the pair to beat 112.14.
           Pair by week, w1–w5: 13.0, 43.7, 32.2, 28.1, 39.5 → avg 31.3, cleared 18.18 in 4 of 5. Model P = 86.4% (sigma 12.26).
           Pre-game with both in (Chase for Dobbins 7.6 FLEX, LaPorta for Barner 7.6): Lane 130.6 vs 133.5,
           Ethan 53.5% → −135 / +100, against the posted −370 / +250.
           Lane's only wk6 move: Sat 2026-10-17 13:07, +Carolina DEF −Pittsburgh DEF (CAR scored 4). Gainwell added wk5 (10/8).
           Ethan had no confirmed byes: Jacobs/Montgomery/Etienne lacked w6 projections, but HOU and NO played (injury, not bye).
           Kunal's call (2026-10-22): correction stays, Lane stays Excuse Man; commish = league villain.
         Ethan's K Nick Folk 1, DEF Houston 1. Lane left 6.4 on the bench. Lane 2-4, playoffs 42.7 → 32.2.
         Lane was the +300 favourite to be low and finished 3rd-lowest. New nickname: "Excuse Man."
       Chris (Christopheryu21, Trust the Process, r9) 98, wk6 LOW, priced +460 → places the parlay. His 2nd (wk3).
         Favourite for low in 4 of the first 5 weeks; low in wk3 (as fav) and wk6 (not fav).
       Book wk6: 6-0 SU, 3-3 ATS, 0-6 totals (every game under). Brier 0.145; season 0.232, 0.212, 0.234, 0.333, 0.224. -->

## lede

<!--
     biggest edge: The DNs −1800 over Little St. Lane’s (88.1%, −38.5)
     closest game: Empyrean Athletic vs K9 FentPack at −135 (53.8%)
     highest total: 271.5
     last week: The Washington Redskins 148 high, Trust the Process 98 low
     the book went 6-0 on favourites, Brier 0.145
-->

**Yan Dynasty is rebuilding.** On Saturday night Keeyan sent Christian McCaffrey, Davante Adams and
Kaelon Black to Kunal for Denzel Boston, Jacory Croskey-Merritt, Michael Mayer and Kunal's **2027
first**.

Then Davante Adams went on IR. The house would like to congratulate Keeyan on selling high. Kunal
now has a receiver he can't start.

But the house checked the other side of the trade too, and it's on IR as well. **Jacory
Croskey-Merritt is on injured reserve.** The headline running back of the rebuild is hurt, and so
is the headline receiver Kunal bought to win now. Both men traded for an IR stint, and only one of
them got a first-round pick with it.

Here's the first week. Kunal started McCaffrey, who scored **30.7**, and lost by 9 anyway, falling to
3-3. Keeyan started Denzel Boston, who scored **2.5**, and benched Michael Mayer, who scored **16.5**.
Keeyan lost by 48 and is 1-5. He finished **1.88 points** above the low score of the week, which in
this league is the difference between rebuilding and rebuilding while placing the parlay.

The house's verdict is in the futures. Kunal's title odds went from 8.5% to **12.4%**. Keeyan's went
from 6.1% to **0.9%**, and he's now 22.3% to finish last. That's what a rebuild is supposed to look like.
The house just can't remember the last one that started with the seller's new running back on IR.

## settled

<!--
     favourites 6-0 SU, 3-3 ATS, totals 0-6 over
     Brier 0.145 vs 0.25 for a coin flip; expected 3.8 chalk wins, got 6
     low scorer Trust the Process 98 — priced +460, 3 of 12
     high scorer The Washington Redskins 148
     joint: did not hit
     biggest beat: The Washington Redskins 148 vs 142.3 projected (+5.7)
     biggest miss: Yan Dynasty 99.9 vs 138.9 projected (-39.0)
-->

**Six and oh.** Every favourite won, and the Brier score was **0.145**, the best this book has
posted all season by more than six hundredths. Every game also went under, so the house knew who
would win and had no idea anyone would score.

**Ethan won.** After five losses, the '22 LA Rams beat Lane, **112.14 to 101.96**. Ethan's kicker
scored one point. His defence scored one point. Lane lost anyway.

Lane's explanation was that Ethan is a **bye week merchant**, and the group chat named him **Excuse
Man** for it.

**CORRECTION.** The first version of this card said: "There were no byes. There was just Ethan."
**There were byes.** Ja'Marr Chase and Sam LaPorta both had the week off, and both sat on Lane's
bench for zero points. Worse, they were on the house's own sheet, which priced Lane without them at
+250. The house regrets the error. The commissioner responded in the group chat:

> "Just blatant ai hallucinations 🤦‍♂️"

**The house accepts the correction. It does not accept the excuse.**

Here's the math, since the commissioner asked. Lane lost by 10.18. With Chase and LaPorta in for
Kenny Gainwell's 3.4 and AJ Barner's 4.6, he needed **18.19** from the pair, and the house makes
that **86%**. So yes, the byes probably cost him the game.

Byes have been on the schedule since the spring, and every manager in this league gets them.
Here's how Lane handled his: **one roster move all week.** On Saturday afternoon he swapped the
Steelers defence for the Panthers. The Panthers scored **4**. His flex was Kenny Gainwell, picked
up the week before, who scored **3.4**. That was the plan.

And this is the commissioner. He can move any player on any roster in this league, and he has: ask
Ethan about his Puka. He could edit anybody's lineup, and he couldn't fill his own. He wrote the
Laneocracy, which takes a pick from a manager who doesn't send a parlay leg on time. The house
proposes an amendment: same penalty for a commissioner who starts AJ Barner and blames the
calendar.

Ethan didn't schedule the Bengals' bye. He just showed up the week Lane didn't. The record now reads:
the house was wrong about the byes, and right about Lane. He keeps the name. **Excuse Man**, now
with a footnote.

And **Chris places the parlay**, which is its own story, just below.

## punishment-settled

<!-- Legs from Kunal, 2026-10-22. Not placed as of then; no sportsbook price known.
     Ethan sent the Pickens TD. Per Kunal: every leg Ethan has sent this season was Chargers ML, all missed.
       Chargers 0-6, on bye wk7 (verified, see nicks w7 receipts). Leg count per week not verified.
     Chris: favourite for low in 4 of the first 5 weeks; low in wk3 (as fav) and wk6 (+460). This is his 2nd slip.
     Loveland plays TNF (Bears home, Thu 2026-10-22), so a slip placed after kickoff can't carry that leg as-is.
     Ja'Kobi Lane (WR BAL, id 13293) is on Lane's own roster; w7 projection 6.44 PPR. Yardage leg, so still 50%.
       (The first post said he wasn't in the data: the search missed the apostrophe.)
     Jefferson, Saquon and Golden were Questionable on the 2026-10-22 pull.
     ML sources: ESPN/bet365/Vegas Insider/SBR listings, 2026-10-19 to 10-21.
     Full output, including the off-board markets: node scripts/props/parlay-w7.mjs -->

Four of the first five weeks, the house made Chris the favourite to finish last. The one week it
didn't, he did. He places the first slip of the Laneocracy.

**The slip:** Loveland under receiving yards · Jets ML · Jefferson over receiving yards · Walker over
rushing yards · Jonathan Taylor anytime TD · Pickens anytime TD · Saquon over rushing yards · Ja'Kobi
Lane over receiving yards · Skattebo over rushing yards · 49ers ML · Golden over receiving yards.

Seven are yardage props with no line yet, so coin flips. The rest: Jets **66%**, 49ers **62%**,
Taylor **62.8%**, Pickens **18.1%**. Together, **one in 2,746**.

**The Pickens leg is Ethan's.** Every leg Ethan has sent this season has been the Chargers
moneyline, and the Chargers are **0-6**. This week the Chargers are on bye, so for the first time
all season Ethan had to pick something else. He picked the worst leg on the slip. Lane calls Ethan a
bye week merchant. It took a Chargers bye to get him off the Chargers.

<!-- printed by scripts/props/parlay-w7.mjs
     Chris places the parlay: fair 85.00%
     Chris loses a pick under the Laneocracy: fair 49.00%
     All eleven hit: fair 0.04%
     The slip Chris actually places hits: fair 0.05%
     George Pickens scores: fair 18.13%
-->

- Chris places the parlay: **Yes −1050** · **No +520**
- Chris forgets a leg: **Yes −110** · **No −120**
- All eleven hit: **Yes +255000** · **No −2400**
- The slip Chris actually places hits: **Yes +203000** · **No −2400**
- George Pickens scores: **Yes +410** · **No −730**

Chris will place it. All of it is another matter: eleven is a lot of legs, and Chris has a lot
going on. Hence the best line here: **the slip he actually places beats the one he was sent**,
because a forgotten leg can't miss. If one goes missing, the house suggests Ethan's.

## bench

<!--
     Yan Dynasty left 31.6 — C.J. Stroud 24.0, Michael Mayer 16.5, Quentin Johnston 6.7
     The Washington Redskins left 22.1 — Omar Cooper 22.3, Jaylin Noel 20.7
     Rat left 17.6 — Jakobi Meyers 13.3, Rico Dowdle 7.9, Kimani Vidal 7
-->

Keeyan left **31.6** on his bench, more than anyone in the league. C.J. Stroud scored 23.98 there,
and Michael Mayer, who'd been on his team for less than a day, scored 16.5. The rebuild's first
productive player was on the bench for its first game.

Kunal left 12.3, Emeka Egbuka's 17.8 included. His best lineup scored **135.24**. Tal scored 131.96.

## card

<!--
     the board spans 244.5 to 271.5 on totals
-->

The biggest line on the board belongs to the man who blacked out in San Francisco. Excuse Man is an
underdog to the team that's rebuilding. And Kunal gets Ethan, who's finally on the board.

## matchup:2-4

<!-- The DNs vs Little St. Lane’s
     −1800 / +680 — 88.1% fair
     spread −38.5, total 259
     projected 149.5 vs 110.5
     last week The DNs: 132.0 (projected 139.4, -7.4)
     last week Little St. Lane’s: 114.3 (projected 114.3, 0)
-->

Last weekend Tal flew to San Francisco, watched the Cal game with Kunal, and **immediately blacked
out**. He also beat Kunal by 9.02. The house doesn't know which of those happened first and
doesn't want to.

Tal is 5-1, has the most points in the league, and is **+175** to win it. This week he's
**−1800** over Burnes, with a spread of 38.5 points, the biggest line on the board. The
house is giving Burnes an 11.9% chance, which is roughly what it would give Tal of remembering the
second half.

## matchup:3-1

<!-- Yan Dynasty vs Lane Doe
     −145 / +110 — 55.2% fair
     spread −4.5, total 254.5
     projected 130.2 vs 126.1
     last week Yan Dynasty: 99.9 (projected 138.9, -39.0)
     last week Lane Doe: 102.0 (projected 114.1, -12.1)
-->

**Excuse Man is an underdog to a rebuild.** Keeyan traded his best players on Saturday, is 1-5, and
has a 0.9% chance to win the league. He's still a **−145** favourite over Lane, because Jonathan
Taylor and Justin Jefferson are still on his roster and the house can read a depth chart.

The house checked twice this time, against its own sheet. Chase and LaPorta are back, and neither
projected lineup has a player on bye. If Lane loses this one, the excuse will have to be new.

## matchup:5-10

<!-- 3 AM afters in bull room vs ‘22 LA Rams
     −290 / +200 — 69.4% fair
     spread −17.0, total 271.5
     projected 144.9 vs 128.4
     last week 3 AM afters in bull room: 122.9 (projected 132.8, -9.9)
     last week ‘22 LA Rams : 112.1 (projected 133.6, -21.5)
-->

Kunal's first full week with McCaffrey, and Kunal is a −290 favourite. He projects for 144.9, with
Davante Adams nowhere near the lineup. Ethan is 1-5 and has just won his first game, which by Lane's
math means somebody on Kunal's roster is about to go on bye.

## matchup:6-8

<!-- Disciples of Yakub vs Rat
     −250 / +180 — 66.8% fair
     spread −13.5, total 257
     projected 136.3 vs 122.2
     last week Disciples of Yakub: 122.6 (projected 120, +2.6)
     last week Rat: 119.1 (projected 122, -2.9)
-->

On Wednesday, Jacob added **Christian "Charlie" Kirk** to his roster. Jacob is 4-2 and a
**−250** favourite over Garrett. He didn't need the help.

## matchup:11-9

<!-- The Washington Redskins vs Trust the Process
     −350 / +240 — 72.4% fair
     spread −19.0, total 244.5
     projected 132.4 vs 113.5
     last week The Washington Redskins: 148 (projected 142.3, +5.7)
     last week Trust the Process: 98 (projected 118.4, -20.4)
-->

## matchup:7-12

<!-- Empyrean Athletic vs K9 FentPack
     −135 / +100 — 53.8% fair
     spread −3.0, total 270
     projected 137.5 vs 134.1
     last week Empyrean Athletic: 116.2 (projected 138.5, -22.3)
     last week K9 FentPack: 129.1 (projected 134.6, -5.5)
-->

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Little St. Lane’s +210 (26%)
     Trust the Process +270 (21.4%)
     Rat +620 (11.1%)
-->

Burnes is the **+210** favourite to place next week's parlay, which tracks with being an
11.9% underdog to Tal. Chris, who's placing this week's, is second at +270. The house's favourite
in this market has finished last once in six weeks.

## lineups

<!--
     highest projected: The DNs
     forfeited slots: none
     priced off waivers: The Washington Redskins QB Kirk Cousins 15.5
-->

## season

<!-- Futures receipts (w1 → w6 → w7 sheets):
       Title: DNs 20.1 → 27.4 → 29.3 (+155). Redskins 12.6 (+490), Kunal 12.4 (+500, from 8.5 in w6), Laur 12.4 (+500).
       Keeyan title 9.2 (w1, 4th) → 6.1 → 0.9 (+8100).
       Last place: Chris 23.8 (+240) · Keeyan 7.9 → 22.3 (+260) · Burnes 17.8 (+350) · Ethan 11.7 (+580) · Lane 7.4 (+990).
       Kunal 2.3 (+3400). Tal 0.0 (+400000); Chris's parlay, all eleven, is +255000 (scripts/props/parlay-w7.mjs).
     Punishment: Kunal 2026-10-22, the 2026 season loser runs the milk mile, Costa Rica format (Kunal's correction):
       one gallon each, drink any amount before each lap, gallon gone before the last running lap starts.
       No penalty laps stated. Lane named it in week 5, in Costa Rica (Kunal). w5/w6 sheets say "yet to name";
       not backfilled (Kunal: not important).
       The w7 sheet's market still reads TBD; config names it from week 8. -->

**The season punishment has a name, and has for two weeks.** The last-place market on this board
still says **TBD**, which is the house's fault: Lane named it in Costa Rica back in week five, and
the house was too busy pricing the milk to notice. The season loser runs the **milk mile**. One gallon
of whole milk, four quarter-mile laps. You can drink as much as you like before each lap, as long
as the gallon is gone before the last one starts. That's the format Tal and Burnes actually ran in
Costa Rica, and the house knows exactly how it goes: Burnes won by 2:42, and almost all of that
was spent standing still, drinking. The board below still says TBD. Next week it won't.

**The favourite to run it is Chris, at +240.** He's 2-4, he's placing this week's parlay, and the
house has had him as the favourite to finish last in a given week four times out of six. Right
behind him is the newest name on the board: **Keeyan, at +260**. A week ago he was 7.9% to finish
last. Then he traded McCaffrey and Adams for a 2027 first, and now he's **22.3%**. The rebuild comes
with a first-round pick and roughly a one-in-four shot at a gallon of milk.

Third is **Burnes, at +350**. Burnes has already run a milk mile this season, and won it. He is the
only man in the league with a course record and a real chance to defend it. The commissioner who
named the punishment is fifth, at **+990**. He has seven weeks to learn how to handle a bye.

At the top, nothing has changed except the gap. **Tal is +155** to win the league, up from 20.1% in
week one to **29.3%**. His price to finish last is **+400000**, a longer number than Chris's
eleven-leg parlay hitting. Behind him it's a three-way tie at about 12.5%: Rohan, Laur and
**Kunal**, who was 8.5% a week ago. McCaffrey did that, even with Davante Adams on IR.

Keeyan opened the season as the fourth favourite to win this league, at 9.2%. He's now 0.9%, eleventh of twelve.
That's what a rebuild looks like from the futures desk: one trade, and the line flips from the
trophy to the milk.
`,Gc=`---
league: dkenasty
week: 8
headline: CLEARED WITH THE COMMISSIONER
byline: The House · Week 8
---

<!-- DKENASTY SPORTSBOOK · week 8 · seed 1592652827
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-10-28):
       THE TANK. Rohan (rnath499, The Washington Redskins, r11) 6-1. Owns Burnes' (r4) 2027 1st (traded_picks: orig 4, owner 11).
         wk7 vs Chris (r9). Posted: Rohan −350 / +240 (72.4%), spread −19, total 244.5.
         Sheet's optimal: QB Cousins (waiver fill, 15.5; Josh Allen BUF on bye) · London 16.6 · Golden 15.4 · Burden 12.4 · Cooper 9.5 → 132.3.
         Started: McCarthy QB 13.3 · Noel 5.9 · A. Mitchell (Q) 3.6 · T. Franklin 5.0 → starters projected 99.4 (w7 projections).
         Scored: Noel 1.7, Mitchell 0, Franklin 0. Bench: London 19.6, Burden 23.7, Golden 9.9, Cooper 22.5, Douglas 21. Left 71.9.
         Chris's actual starters projected 107.6. Closed form (variance.json): Rohan 38.8% → fair ≈ +158 dog.
           With London/Golden/Burden in for Noel/Mitchell/Franklin: 129.4, Rohan 75.5%.
         Sat 2026-10-24 23:17 ET Rohan added J.J. McCarthy, dropped Chris Rodriguez Jr. Legit: Allen on bye, the sheet priced his QB
           off waivers. "Last night" in Rohan's text fits Saturday night.
         Result: Rohan 108.58, Chris 76.4 (wk7 LOW). Rohan by 32.18. Pollard 36.5.
         Burnes P(last) 17.8 → 23.2 anyway: scored 146.48 (+36.0 over proj, week's biggest beat), lost to Tal 169.42 at +680.
         Draft-order mechanics for the 1.01 NOT verified; prose says only "Burnes' pick".
       Quotes (via Kunal, verbatim): Rohan "Lane I called you last night and cleared my starting lineup with you".
         Lane, later: "So many of you fuckers are unethical and not sneaky athletic". Kunal: Lane has no idea what's going on.
         Chris to Lane, after Lane called out the TE: "Hey Karlitz we got the same record u bum. I had to drop my former first j
           to start a QB give a guy a fuckin rest". Sent before Sunday's games (Kunal): both 2-4 then.
         Former first = Travis Hunter (Kunal). Chris's 2025 firsts: Hunter 1.06 (dropped wk4, 10/4, for ARI DEF), Tyler Warren 1.10.
           2026 firsts: Jadarian Price 1.03 (IR), Fernando Mendoza 1.11 (bench QB).
       THE TE. Chris's only TE is Tyler Warren (Q in wk7, scored 0). wk7 bench: 9 players, 0.0 points (Pittman IR, Doubs IR,
         Price IR, Evans Q, Charbonnet Q, Daniels, Keon Coleman, Sarratt, Mendoza). Kunal: not unethical, rebuilding dynasty.
         Lane's TE: Hunter Henry, added Wed 10/21 dropping AJ Barner. Chris dropped Henry on wk5 waivers (10/14, for Jalen Royals).
       Lane beat Keeyan 112.32–83.3 as +110 (book's only SU loss wk7). Lane 3-4, Chris 2-5.
         wk8: NO on bye; Lane's Shough and Olave unprojected. Lane added Jacoby Brissett 10/28 10:18 (dropped Gainwell),
         Bengals DEF 03:45 (dropped Jets). He handled the bye.
       Chris low: wk3, wk6, wk7 → third slip, back to back. Priced +270 (2nd of 12); fav was Burnes +210.
         WK7 SLIP (Kunal + Parlay Tracker "Legs" tab, 2026-10-28): Chris placed it, 8 legs only, no unders
           (California prediction-market rules). Which three were dropped beyond the Loveland under: not given.
           Hits (4 of 11): Ja'Kobi Lane over 14.5 (Lane) · JT anytime TD (Tal) · Pickens anytime TD (Ethan, +155) · Skattebo
           over 31.5 rush (Sam/Laur). Misses (7): Jefferson (JC), Jets ML (Han), Loveland under (Yan), Saquon (Burnes),
           49ers ML (Kunal), Golden (Garrett), K9 over (Bes'noy). Kunal: wouldn't have hit anyway.
           w7 house priced Pickens 18.1% and called it the worst leg. It hit. Ethan's previous legs: all Chargers ML, all missed.
       MARATHON (Kunal): Burnes and Garrett (Garrettrh, Rat, r8) run the NYC Marathon Sun 2026-11-01.
         Burnes plays Kunal (−210 / +155). Garrett plays Rohan (−150 / +110). Chris owns Garrett's 2027 1st (orig 8, owner 9).
       Milk mile (lastPlace market): Chris +230 (24.8) · Burnes +250 (23.2) · Keeyan +260 (22.5) · Ethan +610 · Garrett +1450.
       Title: Tal +140 (31.1) · Kunal +440 (13.8) · Rohan +440 (13.7) · Laur +450 (13.4) · Lane +830 (8.0).
       Book wk7: 5-1 SU, 2-4 ATS, 1-5 totals. Brier 0.135, season best (prior best 0.145, wk6).
       Keeyan: C.J. Stroud on the bench two weeks running, 23.98 then 16.5. -->

## lede

<!--
     biggest edge: Lane Doe −370 over Trust the Process (73.3%, −18.5)
     closest game: Yan Dynasty vs ‘22 LA Rams  at −130 (52.8%)
     highest total: 280
     last week: The DNs 169.4 high, Trust the Process 76.4 low
     the book went 5-1 on favourites, Brier 0.135
-->

**Rohan is 6-1, and he owns Burnes' 2027 first-round pick.** Last week he played Chris. A
Chris win would have kept Burnes nearer the bottom and Burnes' pick nearer the top. So Rohan
set a lineup.

At receiver he started Jaylin Noel, Adonai Mitchell and Troy Franklin. On the bench he kept
Drake London, Luther Burden and Matthew Golden. The house ran the lineup he actually set
through its own model. It projected **99.4**. Chris's projected 107.6. Rohan had turned
himself from a −350 favourite into a **+158 underdog** against the worst team in the league.

Then Tony Pollard scored **36.5**, Chris scored **76.4**, and Rohan won by **32.18**. His three
receivers scored 1.7. His bench scored 71.9, which is 4.5 points short of Chris's entire team.
**He tried to lose to Chris and couldn't.**

The house will be fair. The Saturday-night pickup of J.J. McCarthy was legitimate: Josh Allen
was on bye, and the house's own sheet had to fill Rohan's quarterback off the waiver wire. The
receivers were not.

Rohan's defence, in the group chat:

> "Lane I called you last night and cleared my starting lineup with you"

And later, the commissioner:

> "So many of you fuckers are unethical and not sneaky athletic"

The house has read that sentence many times and is still not sure what this means.
It is sure of the order of events. The commissioner was called about a lineup on Saturday night,
the lineup ran on Sunday, and afterwards he called the league unethical. This is the man who
wrote the Laneocracy. **He cleared the tank, then condemned it.** The house's best read is that
Lane picked up the phone and had no idea what he was agreeing to.

The verdict: **Rohan, guilty, and bad at it.** Burnes' chance of finishing last went up anyway,
from 17.8% to **23.2%**, because Burnes scored 146.48 and still lost to Tal. The tank didn't
work, and the pick got better without it.

## settled

<!--
     favourites 5-1 SU, 2-4 ATS, totals 1-5 over
     Brier 0.135 vs 0.25 for a coin flip; expected 4.1 chalk wins, got 5
     low scorer Trust the Process 76.4 — priced +270, 2 of 12
     high scorer The DNs 169.4
     joint: did not hit
     biggest beat: Little St. Lane’s 146.5 vs 110.5 projected (+36.0)
     biggest miss: Yan Dynasty 83.3 vs 130.2 projected (-46.9)
-->

**Five and one, Brier 0.135**, the best this book has posted all season, beating last week's
0.145. The house has stopped missing winners. It still can't find points: one over in six.

The one loss was **Excuse Man**. Lane was a +110 underdog to Keeyan's rebuild and won by
**29.02**, 112.32 to 83.3. He even had a player on bye, Omarion Hampton, zero points on the
bench, with the Chargers off. He won anyway, and nobody needed an excuse.

Burnes scored **146.48**, 36 over his projection and the best beat of the week. He lost by 22.94,
because he was playing Tal, who scored **169.42**. Tal is 6-1 with the most points in the league,
and he didn't need to set his lineup to lose. He set it to win.

**Chris finished last**, with 76.4, while the man across from him was trying to lose. He places
the parlay again: his third slip of the season and his second in a row.

**About last week's slip.** Chris placed it. Only eight of the eleven legs made it on, and none
of the unders, because California's prediction-market rules don't take them. Last week the house
priced "Chris forgets a leg." He didn't forget any. California dropped them for him.

It wouldn't have mattered. **Four of eleven hit**: Lane's leg on his own receiver, Ja'Kobi Lane;
Tal's Jonathan Taylor touchdown; Laur's Skattebo; and **George Pickens**. Seven missed, including
the house's own 49ers.

The house owes Ethan a correction, and this one it's happy to print. Last week it called the
Pickens leg the worst on the slip, at **18.1%**. Pickens scored. Maybe the bye week merchant was onto something.

## bench

<!--
     The Washington Redskins left 71.9 — Luther Burden III 23.7, Omar Cooper Jr. 22.5, Caleb Douglas 21
     Disciples of Yakub left 27.5 — Bo Nix 26.2, Quinshon Judkins 23.4
     Yan Dynasty left 21.9 — C.J. Stroud 16.5, Michael Mayer 6.2, Michael Wilson 10.6
-->

Rohan left **71.9** on his bench, and the house has already covered why.

Keeyan left C.J. Stroud on the bench again: 23.98 points in week six, **16.5** in week seven.
Keeyan has started a rebuild. Stroud has started a protest.

## card

<!--
     the board spans 218.5 to 280 on totals
-->

Chris, who lost to a tank, plays the commissioner who cleared it.
Two first-round picks run the New York City Marathon. And Rohan plays Garrett, whose pick belongs
to Chris.

## matchup:1-9

<!-- Lane Doe vs Trust the Process
     −370 / +250 — 73.3% fair
     spread −18.5, total 218.5
     projected 119.3 vs 100.8
     last week Lane Doe: 112.3 (projected 126.1, -13.8)
     last week Trust the Process: 76.4 (projected 113.5, -37.1)
-->

Last week Lane called out Chris for not starting an active tight end. Chris's reply:

> "Hey Karlitz we got the same record u bum. I had to drop my former first j to start a QB give a guy a fuckin rest"

When he sent it, it was true: both men were **2-4**. Then Lane won and Chris didn't, so it isn't
any more.

The house looked at the tight end, though, and it **acquits Chris**. His only tight end is Tyler
Warren, his own first-round pick from 2025, who was questionable and scored zero. To start a
healthy one, Chris would have had to cut someone. Last week his nine bench players scored **0.0**
points between them: three on IR, one of them his 2026 first-round pick, two questionable, and
a backup quarterback who was his other 2026 first. The former
first in the text is Travis Hunter, the sixth pick of the 2025 draft, already cut in week four.
You don't release your future in a dynasty league to stream a tight end for a 2-5 team.

Meanwhile, Lane's tight end is **Hunter Henry**, picked up last Wednesday. Chris dropped Henry
in week five. The commissioner is lecturing Chris on tight ends with Chris's old tight end.

To be fair to Lane, he did his homework this week. The Saints are on bye, which takes out his
quarterback, Tyler Shough, and Chris Olave, so on Wednesday morning he picked up Jacoby Brissett.
**Excuse Man checked the calendar.** He's −370, and this total, **218.5**, is the lowest the house
has ever posted in this league, by 14.5 points. This is the game the parlay probably comes from: Chris is −120
to finish last and Lane is +540, so the house makes it **56.2%** that the low score comes out of
this game.

## matchup:5-4

<!-- 3 AM afters in bull room vs Little St. Lane’s
     −210 / +155 — 63.4% fair
     spread −11.0, total 255
     projected 133.5 vs 122.8
     last week 3 AM afters in bull room: 131 (projected 144.9, -13.9)
     last week Little St. Lane’s: 146.5 (projected 110.5, +36.0)
-->

**Burnes runs the New York City Marathon on Sunday.** He'll be somewhere between Staten Island
and Central Park when his lineup locks, and the house hopes he set it on Saturday.

He has run 26.2 miles' worth of bad luck already: 146.48 last week, the second-highest score in
the league, and a loss. He's 1-6. This week he's a **+155** underdog to Kunal, which the house
discloses with the usual conflict of interest. A Kunal win also improves the pick Rohan owns.
Rohan is rooting for the house. The house is used to that.

## matchup:11-8

<!-- The Washington Redskins vs Rat
     −150 / +110 — 56% fair
     spread −5.0, total 267
     projected 136.7 vs 131.7
     last week The Washington Redskins: 108.6 (projected 132.4, -23.8)
     last week Rat: 109.2 (projected 122.2, -13)
-->

**Garrett is running the marathon too.** He plays Rohan, who is a −150 favourite and presumably
starting his receivers this week.

Here's the twist. **Chris owns Garrett's 2027 first.** So the man Rohan tried to lose to last
week needs Rohan to win this week. Chris is rooting for Rohan. Burnes is rooting against Kunal.
Garrett is mostly rooting to finish.

## matchup:3-10

<!-- Yan Dynasty vs ‘22 LA Rams
     −130 / −105 — 52.8% fair
     spread −2.5, total 255
     projected 129.2 vs 126.8
     last week Yan Dynasty: 83.3 (projected 130.2, -46.9)
     last week ‘22 LA Rams : 115.0 (projected 128.4, -13.4)
-->

Both teams are 1-6, and as far as the house can tell, both are trying to win. Keeyan is −130.
His kicker plays for Houston and his defence is San Francisco, both on bye, so the house is
pricing both off the waiver wire. Lane would like a word about bye week merchants.

## matchup:2-12

<!-- The DNs vs K9 FentPack
     −195 / +140 — 61.3% fair
     spread −9.5, total 280
     projected 145.8 vs 135.9
     last week The DNs: 169.4 (projected 149.5, +19.9)
     last week K9 FentPack: 119.4 (projected 134.1, -14.7)
-->

## matchup:7-6

<!-- Empyrean Athletic vs Disciples of Yakub
     −145 / +105 — 54.9% fair
     spread −4.0, total 270
     projected 137.7 vs 133.4
     last week Empyrean Athletic: 135.6 (projected 137.5, -1.9)
     last week Disciples of Yakub: 113.4 (projected 136.3, -22.9)
-->

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Trust the Process −120 (43.7%)
     Lane Doe +540 (12.5%)
     Little St. Lane’s +770 (9.2%)
-->

Chris is **−120** to place the parlay for a third week running, the first odds-on favourite this
market has ever posted. Second is the man playing him. Third is Burnes, who'll have run a
marathon and might still have to place a parlay.

## season

<!-- milk mile: Chris +230 · Burnes +250 · Keeyan +260 · Ethan +610 · Garrett +1450. Tal title +140. -->

**The milk mile has three real candidates**, and they're close. Chris is the favourite to run it
at **+230**, Burnes **+250** and Keeyan **+260**, and nobody else is shorter than +610.

Burnes is the one to watch. He won the milk mile in Costa Rica. On Sunday he runs a marathon. He
is the only man in the league who could finish this season with a course record, a marathon medal
and a gallon of milk in his stomach, all in the same autumn. Garrett runs on Sunday too, at
**+1450** for the milk. He's training for the wrong race.

At the top, **Tal is +140**. Behind him are Kunal, Rohan and Laur, all at about 13.5%. One of them
spent last Sunday trying to lose, and he's still the third favourite to win the league.
`,_c=`---
league: dkenasty
week: 9
headline: 4:21
byline: The House · Week 9
---

<!-- DKENASTY SPORTSBOOK · week 9 · seed 1592530180
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: DKEnasty prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-05 PT):
       MARATHON (Kunal): NYC Marathon Sun 2026-11-01. Burnes (MBurnes, r4) 4:21:21 (9:59/mi), Garrett (Garrettrh, Rat, r8) 5:04:03.
         Gap 42:42. Neither texted the GC after (Kunal); "celebrated by drinking" is Kunal's assumption — printed as the house's.
       COUSINS. Kunal (r5) dropped Kirk Cousins Wed 10/28 4:21:47 PM ET for Chig Okonkwo. Burnes claimed Cousins on waivers
         Fri 10/30 3:22 PM ET, dropping Geno Smith. Kunal dropped Okonkwo Sun 11/1 10:45 AM for Eli Raridon (scored 1.5).
         wk8 Burnes 176.08 beat Kunal 124.2 by 51.88 as +155. Cousins 28.18, Higgins 37.5, Swift 27.9, PIT DEF 21. Burnes best 187.18.
         Kunal started Lamar Jackson 0, benched Trevor Lawrence 19.4; Kunal best 146.5 (still loses by 29.58).
         176.08 = wk8 high, 4th-highest score of the season (199.86, 187.24, 181.72). Burnes 2-6 (wins wk3, wk8). 176.08/26.2 = 6.72.
       Garrett lost to Rohan 132.46–120.08 (−12.38). Started Stafford 9.28 + Breece Hall 0; bench Dak 19.8, BTJ 8.2. Best 138.8.
       Lane beat Chris 90.86–87.48 (−370; Chris covered +18.5). Total 178.34 = lowest game total this season (prior 184.98, wk7);
         posted 218.5, under by 40.16. Lane QB Jacoby Brissett (Wed bye pickup) 4.46, dropped Tue 11/3 9:00 AM. Now Bo Nix,
         added Wed 11/4 8:01 AM — JC dropped Nix 10/29 for Chiefs DEF (KC scored 1 for JC wk8; JC dropped KC on 11/4 waivers).
       Chris LOW again: wk3, wk6, wk7, wk8 — fourth slip, third straight. Priced −120 (fav), hit. wk8 slip legs/result: NOT given.
       Rohan 7-1, six straight (wk3–wk8). Bench 33.7, most in league: Adonai Mitchell 27.2 benched (started him wk7, scored 0).
       Tal lost to Besnoy 126.98–107.18 as −195; −38.6 vs projection, week's biggest miss. JC +105 over Laur 137.24–127.96.
       Ethan (r10) 1-7. Sun 11/1 7:21–7:22 PM dropped Zonovan Knight + Alvin Kamara; Besnoy claimed Kamara on Wed waivers.
         Wed waivers: Ethan claimed J.J. McCarthy (Rohan dropped him 10/31), Kevin Coleman Jr., MIA DEF, Kimani Vidal, Cam Little.
       Draft picks (w8 receipts): Rohan owns Burnes' 2027 1st; Chris owns Garrett's 2027 1st.
       MODEL (2026-11-05): from wk9 rest-of-season = mean of Sleeper weekly projections wks 10–17 (ros-w9.json), not the stale
         season endpoint (Cousins was 2.2/g there). Futures moved w8→w9 partly from that — do not narrate it as football.
       Milk mile: Chris +200 (27.1) · Ethan +400 (16.1) · Burnes +420 (15.7) · Keeyan +460 (14.5) · Lane +490 (13.7).
       Title: Tal +135 (31.4) · Kunal +330 (17.2) · Rohan +350 (16.6) · JC +600 (10.6) · Laur +640 (10.0). -->

## lede

<!--
     biggest edge: 3 AM afters in bull room −290 over K9 FentPack (69.1%, −16.5)
     closest game: Little St. Lane’s vs ‘22 LA Rams  at −130 (52.8%)
     highest total: 287
     last week: Little St. Lane’s 176.1 high, Trust the Process 87.5 low
     the book went 3-3 on favourites, Brier 0.261
-->

On Wednesday, October 28, at **4:21 PM**, Kunal dropped Kirk Cousins for a tight end named Chig
Okonkwo. On Friday, Burnes claimed Cousins off waivers. On Sunday, Burnes ran the New York City
Marathon in **4:21:21**, and Cousins scored **28.18** against Kunal.

Burnes put up **176.08**. That's the high score of the week, the fourth-highest in this league all
season, and **6.72 points per mile**. He beat the house by **51.88** as a +155 underdog. Last week the
house said it hoped he'd set his lineup on Saturday. He'd set it on Friday, with the house's own
quarterback.

The house's side of the ledger: Kunal started Lamar Jackson, who scored **0**, with Trevor Lawrence's
19.4 on the bench. Okonkwo didn't last until kickoff either. Kunal cut him on Sunday morning for Eli
Raridon, who scored 1.5. Kunal's best possible lineup was 146.5, and it loses by 29.58. **The house
was beaten by a man who spent four hours, twenty-one minutes and twenty-one seconds of his Sunday
running.**

Garrett ran it too, in **5:04:03**, 42 minutes and 42 seconds behind Burnes. His fantasy team finished
behind as well. He lost to Rohan by 12.38, with Matthew Stafford's 9.28 in his lineup and Dak
Prescott's **19.8** on the bench. His best lineup was 138.8, and it wins. **Garrett finished his race.
His lineup didn't.**

And then neither man said a word in the group chat. Not a split time, not a medal photo, nothing.
Two men ran 26.2 miles through five boroughs and went silent, and the house doesn't need a model for
this one. It assumes Burnes celebrated a 4:21 marathon and a 176-point week the way any reasonable
man would, by drinking heavily. It assumes Garrett drank through a 5:04 and a loss with the same
commitment, which is the only pace that matters at that point. Kunal's team is named for 3 AM afters.
The house assumes two other men in this league went to one, and that they haven't texted because
they're still recovering.


## settled

<!--
     favourites 3-3 SU, 2-4 ATS, totals 2-4 over
     Brier 0.261 vs 0.25 for a coin flip; expected 3.6 chalk wins, got 3
     low scorer Trust the Process 87.5 — priced −120, 1 of 12
     high scorer Little St. Lane’s 176.1
     joint: did not hit
     biggest beat: Little St. Lane’s 176.1 vs 122.8 projected (+53.3)
     biggest miss: The DNs 107.2 vs 145.8 projected (-38.6)
-->

**Three and three, Brier 0.261**, a hair worse than a coin flip. Three underdogs won: Burnes over the
house at +155, Besnoy over Tal at +140, and JC over Laur at +105.

Tal scored 107.18, **38.6 under** his projection and the week's biggest miss, and lost to Besnoy by
19.8. He's 6-2 and still the title favourite.

Last week the house posted **218.5** on Lane and Chris, the lowest total it had ever posted. They
combined for **178.34**, the lowest-scoring game of the season, and went under by 40.16. Lane won by
3.38 as a −370 favourite, so Chris covered. Lane's quarterback was Jacoby Brissett, the bye-week
pickup the house praised last week. He scored **4.46**, and Lane cut him on Tuesday morning. Excuse
Man checked the calendar. He didn't check Brissett.

**Chris finished last again**, at 87.48. He places the parlay for the fourth time this season and
the third week in a row: weeks three, six, seven and eight. The house made him −120, the first
odds-on favourite this market had ever posted, and it was right.


## bench

<!--
     The Washington Redskins left 33.7 — Adonai Mitchell 27.2, Caleb Douglas 8.3
     K9 FentPack left 32.4 — Harold Fannin Jr. 23.4, Wan'Dale Robinson 15.7
     3 AM afters in bull room left 22.3 — Trevor Lawrence 19.4, Mark Andrews 4.4
-->

Rohan left the most on his bench for the second week running, **33.7**. Most of it was Adonai
Mitchell, who scored **27.2**. In week seven, the week Rohan was trying to lose, he started Mitchell
and Mitchell scored zero. This week he benched him, and Mitchell scored 27.2. Rohan won anyway, by
12.38. He's 7-1 and has won six straight, and he can't even lose a lineup decision.

He did lose something on Sunday, though. Rohan owns Burnes' 2027 first, and Burnes beat the house.


## card

<!--
     the board spans 249.5 to 287 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Burnes gets Ethan in the closest game on the board. Garrett gets the commissioner. Chris, who has
placed the last three parlays, gets Keeyan. And the house, still a little sore, is the biggest
favourite on the card.


## matchup:4-10

<!-- Little St. Lane’s vs ‘22 LA Rams 
     −130 / −105 — 52.8% fair
     spread −2.5, total 257.5
     projected 130.6 vs 128.5
     last week Little St. Lane’s: 176.1 (projected 122.8, +53.3)
     last week ‘22 LA Rams : 148.6 (projected 126.8, +21.8)
-->

**The marathon man is a favourite.** Burnes is −130 over Ethan, his quarterback is still the one Kunal
cut, and the house projects Cousins for 17.2.

Ethan is 1-7, the worst record in the league. On Sunday night he cut Zonovan Knight and Alvin Kamara
within a minute of each other. Besnoy claimed Kamara on Wednesday. Ethan claimed five players on
Wednesday himself, and one of them was **J.J. McCarthy**, the quarterback Rohan started in his tank
week. Ethan now has the tank's quarterback. The house is choosing to see this as a coincidence.


## matchup:3-9

<!-- Yan Dynasty vs Trust the Process
     −190 / +140 — 61% fair
     spread −8.5, total 249.5
     projected 129.9 vs 121.1
     last week Yan Dynasty: 152.1 (projected 129.2, +22.9)
     last week Trust the Process: 87.5 (projected 100.8, -13.3)
-->

Chris is a +140 underdog to Keeyan and the **+370 favourite** to place the parlay again. Keeyan beat
Ethan by 3.52 last week, with Tyler Allgeier scoring 36.1. Chris is still rebuilding. The parlay has
started to look like part of the rebuild.


## matchup:5-12

<!-- 3 AM afters in bull room vs K9 FentPack
     −290 / +200 — 69.1% fair
     spread −16.5, total 270
     projected 143.8 vs 127.2
     last week 3 AM afters in bull room: 124.2 (projected 133.5, -9.3)
     last week K9 FentPack: 127.0 (projected 135.9, -8.9)
-->

The house is **−290** over Besnoy, the biggest edge on the board, and it discloses the usual conflict
of interest. It would also like to note that it has started a quarterback who plays this week. Last
week it didn't.


## matchup:8-1

<!-- Rat vs Lane Doe
     −195 / +140 — 61.4% fair
     spread −9.0, total 257.5
     projected 134.1 vs 124.9
     last week Rat: 120.1 (projected 131.7, -11.6)
     last week Lane Doe: 90.9 (projected 119.3, -28.4)
-->

Garrett is −195 over Lane, and the house's lineup for him starts Dak Prescott. The house would ask
Garrett to consider doing the same.

Lane's quarterback this week is **Bo Nix**, his third starter in three weeks. He picked Nix up on
Wednesday morning, a week after JC dropped him for the Chiefs defence. The Chiefs scored one point
for JC, and JC cut them on Wednesday too.

One more thing. **Chris owns Garrett's 2027 first.** A Lane win makes that pick better. Chris, who
spent last week calling Lane a bum, needs the commissioner to win.


## matchup:2-6

<!-- The DNs vs Disciples of Yakub
     −250 / +175 — 66.3% fair
     spread −15.0, total 287
     projected 151.7 vs 136.5
     last week The DNs: 107.2 (projected 145.8, -38.6)
     last week Disciples of Yakub: 137.2 (projected 133.4, +3.8)
-->

Tal comes off a 38.6-point miss, and JC comes off a win as an underdog. It's
the highest total on the board, **287**, and Tal is −250.


## matchup:11-7

<!-- The Washington Redskins vs Empyrean Athletic
     −180 / +130 — 59.6% fair
     spread −7.5, total 268.5
     projected 138.7 vs 131.1
     last week The Washington Redskins: 132.5 (projected 136.7, -4.2)
     last week Empyrean Athletic: 128.0 (projected 137.7, -9.7)
-->

## punishment

<!-- THE PARLAY WINDOW — low scorer
     Trust the Process +370 (17%)
     Lane Doe +480 (13.9%)
     ‘22 LA Rams  +620 (11%)
-->

Chris is **+370** to place it again. He's placed the last three. Last week the house had him at
−120 and it hit. This week's price is longer, and the house doesn't believe it either.


## lineups

<!--
     highest projected: The DNs
     forfeited slots: none
     priced off waivers: Trust the Process K Evan McPherson 9.3; The Washington Redskins RB Austin Ekeler 7.4; The Washington Redskins K Evan McPherson 9.3
-->

## season

<!-- milk mile: Chris +200 · Ethan +400 · Burnes +420 · Keeyan +460 · Lane +490. Tal title +135. Model change w9. -->

**A note from the house first.** It rebuilt its season model this week. It had been pricing every week
after this one off Sleeper's preseason totals, and those still had Kirk Cousins as a backup worth
**2.2 points a game**. Now it uses Sleeper's weekly projections for every week left. If the futures
moved more than the football did, that's why, and it's Burnes' fault.

**The milk mile:** Chris is the favourite at **+200**, then Ethan +400, Burnes +420, Keeyan +460 and Lane
+490. Burnes won the milk mile in Costa Rica and now has a marathon medal. The house thinks he should
retire from distance events while he's ahead.

At the top, **Tal is +135**, then Kunal +330 and Rohan +350.
`,Uc=`---
league: loog
week: 10
headline: WEEK 10
byline: The House · Week 10
---

<!-- THE ORDINARY GENTLEMEN · week 10 · seed 1592538343
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped. -->

## lede

<!--
     biggest edge: Jahmyracle on Ice −500 over bmilgram (77.6%, −25.0)
     closest game: The Warren Ukraine vs Easy Breece-y at −140 (54.2%)
     highest total: 264
     last week: The Warren Ukraine 156.0 high, Jahmyracle on Ice 81.7 low
     the book went 3-2 on favourites, Brier 0.218
-->

Step Brockers' six-game winning streak ended against The Warren Ukraine, 156.04 to 145.88. The two teams are now tied at the top at 6-3.


## settled

<!--
     favourites 3-2 SU, 2-3 ATS, totals 1-4 over
     Brier 0.218 vs 0.25 for a coin flip; expected 3.1 chalk wins, got 3
     low scorer Jahmyracle on Ice 81.7 — priced +2350, 10 of 10
     high scorer The Warren Ukraine 156.0
     joint: did not hit
     biggest beat: The Warren Ukraine 156.0 vs 134.2 projected (+21.8)
     biggest miss: Jahmyracle on Ice 81.7 vs 138.1 projected (-56.4)
-->

Favourites went 3-2 and the Brier score was 0.218.

Jahmyracle on Ice scored the low, 81.74, 56.4 below its projection. The house had it at +2350, the longest price of the ten. It has scored the most points in the league, 1,198.18, and is 4-5. The favourite in the low-score market, McLovin at +220, scored 85.96, second-lowest. The favourite in that market has now missed nine weeks running.


## bench

<!--
     T-Posers left 23.4 — Tee Higgins 20.2, Isaiah Likely 16.3
     Jahmyracle on Ice left 14.8 — Dak Prescott 19.5, Blake Corum 11.8, Jalen Coker 6.6
     bmilgram left 13.9 — Denzel Boston 15.8
-->

T-Posers left 23.4 on the bench, the most in the league, with Tee Higgins' 20.2 and Isaiah Likely's 16.3. It won anyway. Jahmyracle on Ice benched Dak Prescott's 19.5.


## card

<!--
     the board spans 231.5 to 264 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

## matchup:2-3

<!-- Step Brockers vs McLovin
     −250 / +175 — 66.1% fair
     spread −12.0, total 231.5
     projected 122.9 vs 110.5
     last week Step Brockers: 145.9 (projected 126.8, +19.1)
     last week McLovin: 86.0 (projected 111.2, -25.2)
-->

## matchup:8-5

<!-- T-Posers vs aruni3
     −190 / +140 — 61% fair
     spread −9.5, total 258.5
     projected 134.5 vs 125.1
     last week T-Posers: 120.5 (projected 132.9, -12.4)
     last week aruni3: 131.6 (projected 124.4, +7.2)
-->

## matchup:9-1

<!-- The Warren Ukraine vs Easy Breece-y
     −140 / +105 — 54.2% fair
     spread −3.0, total 241
     projected 123.2 vs 119.3
     last week The Warren Ukraine: 156.0 (projected 134.2, +21.8)
     last week Easy Breece-y: 138.8 (projected 124.2, +14.6)
-->

The closest game on the board. The Warren Ukraine scored the high last week and is −140.


## matchup:7-10

<!-- Jahmyracle on Ice vs bmilgram
     −500 / +320 — 77.6% fair
     spread −25.0, total 264
     projected 145.3 vs 120
     last week Jahmyracle on Ice: 81.7 (projected 138.1, -56.4)
     last week bmilgram: 124.0 (projected 125.6, -1.6)
-->

Jahmyracle on Ice is −500, the biggest edge on the board, a week after scoring the low.


## matchup:4-6

<!-- Skat in LaPorta Potty vs ❄️
     −260 / +185 — 67.1% fair
     spread −13.5, total 232.5
     projected 123.9 vs 110
     last week Skat in LaPorta Potty: 99.1 (projected 124.4, -25.3)
     last week ❄️: 118.0 (projected 118.5, -0.5)
-->

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     ❄️ +250 (22.6%)
     McLovin +270 (21.6%)
     Easy Breece-y +660 (10.6%)
-->

❄️ is the +250 favourite to score the low, with McLovin +270. No favourite in this market has scored the low yet.


## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: McLovin QB Bryce Young 18.9; ❄️ RB Devin Singletary 8.4
-->

## season

<!-- Jahmyracle +210 (was +175) · Step Brockers +320 (was +410) · T-Posers +490. Last: Easy Breece-y +260 · ❄️ +370. -->

Jahmyracle on Ice is still the title favourite, at +210, out from +175 after the loss. Step Brockers is +320 and T-Posers +490. Easy Breece-y is the favourite to finish last, at +260.
`,$c=`---
league: loog
week: 11
headline: WEEK 11
byline: The House · Week 11
---

<!-- THE ORDINARY GENTLEMEN · week 11 · seed 1592546804
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped. -->

## lede

<!--
     biggest edge: T-Posers −660 over bmilgram (80.8%, −28.5)
     closest game: aruni3 vs McLovin at −140 (54.6%)
     highest total: 258.5
     last week: T-Posers 219.4 high, bmilgram 69.4 low
     the book went 4-1 on favourites, Brier 0.191
-->

The Warren Ukraine beat Easy Breece-y 175.26 to 107.06 and is alone in first at 7-3. Step Brockers lost to McLovin as a −250 favourite and fell to 6-4, level with McLovin.


## settled

<!--
     favourites 4-1 SU, 4-1 ATS, totals 2-3 over
     Brier 0.191 vs 0.25 for a coin flip; expected 3.3 chalk wins, got 4
     low scorer bmilgram 69.4 — priced +670, 4 of 10
     high scorer T-Posers 219.4
     joint: did not hit
     biggest beat: T-Posers 219.4 vs 134.5 projected (+84.9)
     biggest miss: bmilgram 69.4 vs 120 projected (-50.6)
-->

Favourites went 4-1 and the Brier score was 0.191. The one upset was McLovin over Step Brockers, 101.7 to 88.86.

T-Posers scored the high, 219.42, 84.9 above its projection. bmilgram scored the low, 69.38, priced at +670, fourth of ten.


## bench

<!--
     Jahmyracle on Ice left 44.1 — Dak Prescott 34.4, Blake Corum 20.9, Konata Mumpfield 11.1
     Skat in LaPorta Potty left 31.6 — Patrick Mahomes 35.4, Deebo Samuel Sr. 25.9
     Step Brockers left 29.3 — Omarion Hampton 17.5, KC Concepcion Jr. 11.7, Caleb Douglas 10.1
-->

Jahmyracle on Ice left 44.1 on the bench, the most in the league, with Dak Prescott's 34.4 among it. It won by 98.24 anyway.


## card

<!--
     the board spans 229 to 258.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

## matchup:5-3

<!-- aruni3 vs McLovin
     −140 / +105 — 54.6% fair
     spread −3.5, total 229
     projected 117.1 vs 113.3
     last week aruni3: 145.7 (projected 125.1, +20.6)
     last week McLovin: 101.7 (projected 110.5, -8.8)
-->

## matchup:1-2

<!-- Easy Breece-y vs Step Brockers
     −140 / +105 — 54.6% fair
     spread −3.5, total 235
     projected 120 vs 116.4
     last week Easy Breece-y: 107.1 (projected 119.3, -12.2)
     last week Step Brockers: 88.9 (projected 122.9, -34.0)
-->

## matchup:8-10

<!-- T-Posers vs bmilgram
     −660 / +380 — 80.8% fair
     spread −28.5, total 248
     projected 139.2 vs 110.7
     last week T-Posers: 219.4 (projected 134.5, +84.9)
     last week bmilgram: 69.4 (projected 120, -50.6)
-->

## matchup:9-6

<!-- The Warren Ukraine vs ❄️
     −145 / +110 — 55.4% fair
     spread −4.0, total 235.5
     projected 120.5 vs 116.9
     last week The Warren Ukraine: 175.3 (projected 123.2, +52.1)
     last week ❄️: 93 (projected 110, -17)
-->

## matchup:4-7

<!-- Skat in LaPorta Potty vs Jahmyracle on Ice
     −195 / +140 — 61.6% fair
     spread −9.0, total 258.5
     projected 134.5 vs 125.1
     last week Skat in LaPorta Potty: 126.7 (projected 123.9, +2.8)
     last week Jahmyracle on Ice: 167.6 (projected 145.3, +22.3)
-->

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     bmilgram +310 (19.7%)
     McLovin +400 (15.9%)
     Step Brockers +510 (13.1%)
-->

## lineups

<!--
     highest projected: T-Posers
     forfeited slots: none
     priced off waivers: aruni3 DEF Carolina Panthers 6.7
-->

`,Vc=`---
league: loog
week: 12
headline: WEEK 12
byline: The House · Week 12
---

<!-- THE ORDINARY GENTLEMEN · week 12. No lore in this book, by design.
     Pulled 2026-11-25 7:38 PM PT during Wed GB@LAR; GB/LAR players at pre-game projections.
     Trade deadline here is week 14, still open. Thanksgiving market: node scripts/props/specials-w12.mjs. -->

## lede

<!--
     biggest edge: Jahmyracle on Ice −280 over The Warren Ukraine (68.8%, −15.5)
     closest game: Easy Breece-y vs McLovin at −115 (50.1%)
     highest total: 271
     last week: Jahmyracle on Ice 152.9 high, Step Brockers 95.8 low
     the book went 2-3 on favourites, Brier 0.245
-->

The Warren Ukraine and McLovin are tied for first at 7-4. Jahmyracle on Ice scored the week's high, 152.90,
and is now the title favourite at +230.

## Turkey Day

<!-- printed by scripts/props/specials-w12.mjs
     tushawarma 58.1 proj · 36.9% · Swift 14.8, Lamb 19.2, Jameson Williams 13.6, Goedert 10.5
     kdutta 57.9 · 35.4% · Goff 19.6, Cook 17.3, St. Brown 21
     jirish42 45.4 · 10.7% · Prescott 19.4, Gibbs 26
     tazioer 45.0 · 8.9% · Caleb Williams 20.2, Emmett Johnson 18.6, Bass 6.2
     shayaz 34.9 · 2.9% · bmilgram 34.1 · 2.1% · MattGar0124 33.4 · Zregi4 32.4 · rbrodskiy 13.8 · aruni3 0 (nobody)
-->

Most points from starters in Thursday's three games (KC at BUF, PHI at DAL, CHI at DET), in the house's
lineups:

- ❄️: **+115**
- T-Posers: **+125**
- Jahmyracle on Ice: **+650**
- McLovin: **+800**
- Step Brockers: **+2700**
- bmilgram: **+3600**

aruni3 has no starters on Thursday.

## settled

<!--
     favourites 2-3 SU, 1-4 ATS, totals 3-2 over
     Brier 0.245 vs 0.25 for a coin flip; expected 3.1 chalk wins, got 2
     low scorer Step Brockers 95.8 — priced +510, 3 of 10
     high scorer Jahmyracle on Ice 152.9
     joint: did not hit
     biggest beat: ❄️ 151.1 vs 116.9 projected (+34.2)
     biggest miss: Skat in LaPorta Potty 106.2 vs 134.5 projected (-28.3)
-->

Favourites went 2-3 and the Brier score was 0.245. McLovin beat aruni3 134.74 to 97.36, ❄️ beat The Warren
Ukraine 151.10 to 117.50, and Jahmyracle on Ice beat Skat in LaPorta Potty 152.90 to 106.16, all as underdogs.

Step Brockers scored the low, 95.80, priced at +510, third of ten.

## bench

<!--
     Skat in LaPorta Potty left 20.6 — Patrick Mahomes 25.0, T.J. Hockenson 11.5, Aaron Jones Sr. 11.3
     Jahmyracle on Ice left 12 — Ladd McConkey 20.7
     The Warren Ukraine left 11.2 — Houston Texans 15, Mike Gesicki 12.7
-->

Skat in LaPorta Potty left 20.6 on the bench, including Patrick Mahomes's 25.0. It benched Mahomes in week 10
as well, for 35.4. It lost by 46.74.

## card

<!--
     the board spans 225.5 to 271 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

## matchup:1-3

<!-- Easy Breece-y vs McLovin
     −115 / −115 — 50.1% fair
     spread PK, total 257
     projected 129.4 vs 129.5
     last week Easy Breece-y: 110.8 (projected 120, -9.2)
     last week McLovin: 134.7 (projected 113.3, +21.4)
-->

A pick'em, 0.1 projected points apart. McLovin is 7-4 and tied for first.

## matchup:5-10

<!-- aruni3 vs bmilgram
     −210 / +155 — 63.2% fair
     spread −10.0, total 225.5
     projected 118.8 vs 108.3
     last week aruni3: 97.4 (projected 117.1, -19.7)
     last week bmilgram: 113.5 (projected 110.7, +2.8)
-->

The lowest total on the board. Both teams are 5-6.

## matchup:2-6

<!-- Step Brockers vs ❄️
     −180 / +130 — 59.8% fair
     spread −8.0, total 233
     projected 121 vs 113.2
     last week Step Brockers: 95.8 (projected 116.4, -20.6)
     last week ❄️: 151.1 (projected 116.9, +34.2)
-->

❄️ beat its projection by 34.2 last week, the most in the league, and is +130 here.

## matchup:8-4

<!-- T-Posers vs Skat in LaPorta Potty
     −150 / +110 — 55.6% fair
     spread −5.0, total 271
     projected 138.4 vs 133.8
     last week T-Posers: 120.6 (projected 139.2, -18.6)
     last week Skat in LaPorta Potty: 106.2 (projected 134.5, -28.3)
-->

The highest total on the board. Skat in LaPorta Potty is 3-8 and 1.9% to make the playoffs. Usual conflict of
interest disclosed.

## matchup:7-9

<!-- Jahmyracle on Ice vs The Warren Ukraine
     −280 / +200 — 68.8% fair
     spread −15.5, total 253
     projected 135.4 vs 119.5
     last week Jahmyracle on Ice: 152.9 (projected 125.1, +27.8)
     last week The Warren Ukraine: 117.5 (projected 120.5, -3)
-->

The title favourite against a co-leader. The Warren Ukraine is +200 and 99.0% to make the playoffs either way.

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     bmilgram +210 (26.1%)
     ❄️ +330 (18.8%)
     aruni3 +530 (12.8%)
-->

bmilgram is the +210 favourite to post the low.

## lineups

<!--
     highest projected: T-Posers
     forfeited slots: none
     priced off waivers: none
-->
`,Qc=`---
league: loog
week: 13
headline: WEEK 13
byline: The House · Week 13
---

<!-- THE ORDINARY GENTLEMEN · week 13. No lore in this book, by design (Cal lore deliberately left out).
     RECORDS thru wk12: McLovin 8-4 · Jahmyracle 7-5 (1717.74) · T-Posers 7-5 · Warren Ukraine 7-5 · ❄️ 7-5 · Step Brockers 6-6
       · aruni3 6-6 · bmilgram 5-7 · Easy Breece-y 4-8 · Skat 3-9. Six make the playoffs; two weeks left.
     WK12: aruni3 94.34 – bmilgram 94.32 (0.02). Jahmyracle 199.04 – Warren 99.34. McLovin 183.80 – Easy Breece-y 148.60.
     THANKSGIVING (actual starters): Jahmyracle 73.74 (posted +650) · ❄️ 63.60 (+115 fav) · T-Posers 56.92 (+125) · McLovin 55.90.
     FUTURES w12 → w13: title Jahmyracle +200 → +120 · T-Posers +220 → +195 · Step Brockers +380 → +1200 · ❄️ +1550 → +1200.
       Playoffs: ❄️ 64.5 → 96.5 · Step Brockers 76.0 → 47.2 · aruni3 42.0 → 45.8 · bmilgram 23.9 → 8.5.
     McLovin wk13 projects 97.7 (Mumpfield 8.6, Fields 7.8 at WR) → +135 low-scorer favourite in first place. -->

## lede

<!--
     biggest edge: Skat in LaPorta Potty −650 over aruni3 (80.7%, −27.5)
     closest game: Easy Breece-y vs ❄️ at −160 (57%)
     highest total: 251.5
     last week: Jahmyracle on Ice 199.0 high, bmilgram 94.3 low
     the book went 3-2 on favourites, Brier 0.208
-->

McLovin is alone in first at 8-4. Four teams are a game behind at 7-5. Jahmyracle on Ice scored 199.04, the
week's high, and is now the title favourite at **+120**.

## settled

<!--
     favourites 3-2 SU, 2-3 ATS, totals 3-2 over
     Brier 0.208 vs 0.25 for a coin flip; expected 3.0 chalk wins, got 3
     low scorer bmilgram 94.3 — priced +210, 1 of 10
     high scorer Jahmyracle on Ice 199.0
     joint: did not hit
     biggest beat: Jahmyracle on Ice 199.0 vs 135.4 projected (+63.6)
     biggest miss: aruni3 94.3 vs 118.8 projected (-24.5)
-->

Favourites went 3-2 and the Brier score was 0.208. ❄️ beat Step Brockers 130.32 to 114.42 as a +130
underdog. aruni3 beat bmilgram **94.34 to 94.32**, by 0.02.

bmilgram scored the low, 94.32, as the +210 favourite.

Jahmyracle on Ice won Turkey Day with 73.74 from Thursday starters, at +650. ❄️, the +115 favourite, was
second with 63.60.

## bench

<!--
     Jahmyracle on Ice left 40 — Blake Corum 28.5, Jalen Coker 28.2, Pittsburgh Steelers 27
     Skat in LaPorta Potty left 22.2 — T.J. Hockenson 18.3, Deebo Samuel Sr. 16.9, Drake London 16.8
     The Warren Ukraine left 17.5 — Harold Fannin Jr. 10.9, Woody Marks 8.8, Rico Dowdle 6.4
-->

Jahmyracle on Ice scored 199.04 and left 40.0 on the bench. Its best lineup was 239.04.

## card

<!--
     the board spans 209.5 to 251.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

## matchup:10-3

<!-- bmilgram vs McLovin
     −320 / +220 — 70.7% fair
     spread −15.5, total 209.5
     projected 113.4 vs 97.7
     last week bmilgram: 94.3 (projected 108.3, -14.0)
     last week McLovin: 183.8 (projected 129.5, +54.3)
-->

McLovin is in first place and a +220 underdog. Its lineup projects for 97.7, with Konata Mumpfield and
Malachi Fields starting at receiver.

## matchup:1-6

<!-- Easy Breece-y vs ❄️
     −160 / +115 — 57% fair
     spread −5.5, total 232
     projected 119.5 vs 113.8
     last week Easy Breece-y: 148.6 (projected 129.4, +19.2)
     last week ❄️: 130.3 (projected 113.2, +17.1)
-->

❄️ went from 64.5% to 96.5% to make the playoffs last week. It is +115 against Easy Breece-y.

## matchup:4-5

<!-- Skat in LaPorta Potty vs aruni3
     −650 / +380 — 80.7% fair
     spread −27.5, total 242
     projected 135.6 vs 108.2
     last week Skat in LaPorta Potty: 123.5 (projected 133.8, -10.3)
     last week aruni3: 94.3 (projected 118.8, -24.5)
-->

aruni3 is 45.8% to make the playoffs and +380 against Skat in LaPorta Potty, which is 3-9.

## matchup:7-2

<!-- Jahmyracle on Ice vs Step Brockers
     −420 / +270 — 75% fair
     spread −22.0, total 251.5
     projected 137.9 vs 115.3
     last week Jahmyracle on Ice: 199.0 (projected 135.4, +63.6)
     last week Step Brockers: 114.4 (projected 121, -6.6)
-->

Step Brockers dropped from 76.0% to 47.2% to make the playoffs last week. It is +270 against the title
favourite.

## matchup:8-9

<!-- T-Posers vs The Warren Ukraine
     −170 / +125 — 58.8% fair
     spread −7.0, total 244
     projected 126.6 vs 119.2
     last week T-Posers: 138.4 (projected 138.4, +0.0)
     last week The Warren Ukraine: 99.3 (projected 119.5, -20.2)
-->

The house is −170. Usual conflict of interest disclosed.

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     McLovin +135 (33.7%)
     aruni3 +380 (16.6%)
     bmilgram +670 (10.4%)
-->

McLovin, in first place, is the +135 favourite to score the low.

## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: Easy Breece-y TE AJ Barner 8.6; Easy Breece-y K Drew Stevens 7.2
-->
`,qc=`---
league: loog
week: 14
headline: WEEK 14
byline: The House · Week 14
---

<!-- THE ORDINARY GENTLEMEN · week 14. No lore in this book, by design.
     RECORDS thru wk13 (PF): T-Posers 8-5 (1762.30) · McLovin 8-5 (1584.92) · Jahmyracle 7-6 (1835.36) · Warren 7-6 (1648.94)
       · Step Brockers 7-6 (1523.10) · ❄️ 7-6 (1517.64) · aruni3 6-7 (1488.58) · bmilgram 6-7 (1418.28) · Easy Breece-y 5-8 (1534.98)
       · Skat 4-9 (1541.40). Six make it; seeding wins then PF. Last regular-season week.
     CLINCH MATH (all 32 outcomes enumerated): clinched on wins alone: T-Posers, McLovin (Kunal's lore: correct).
       Jahmyracle: out only if bmilgram outscores it by 417.08 with five teams at 8+. Warren: out only if aruni3 beats it by
       160.36+ and the rest break wrong. Both in, in all 400,000 sims. Eliminated: Easy Breece-y, Skat.
       Step Brockers lead ❄️ on PF by 5.46. aruni3 must beat Warren. bmilgram must beat Skat and get help.
     WK13: favs 4-1, Brier 0.208. T-Posers 116.22 – Warren 75.04. Step Brockers 127.42 over Jahmyracle 117.62.
       bmilgram 127.56 over McLovin 92.86. Easy Breece-y 100.30 over ❄️ 83.56. Skat 130.88 over aruni3 93.92.
       Low Warren 75.04 (+1100); high Skat 130.88.
     Specials: node scripts/props/specials-w14.mjs loog. -->

## lede

<!--
     biggest edge: McLovin −380 over ❄️ (73.5%, −17.5)
     closest game: Skat in LaPorta Potty vs bmilgram at −115 (50.1%)
     highest total: 256.5
     last week: Skat in LaPorta Potty 130.9 high, The Warren Ukraine 75.0 low
     the book went 4-1 on favourites, Brier 0.208
-->

Last week of the regular season. T-Posers and McLovin are 8-5 and have clinched. Jahmyracle on Ice and
The Warren Ukraine have not clinched on paper, but both made the playoffs in all 400,000 simulations.
Eight teams are still alive for six seats, and Easy Breece-y and Skat in LaPorta Potty are out.

## Clinching Scenarios

<!-- printed by scripts/props/specials-w14.mjs (400000 sims, seed 1414; seeding wins then real PF)
     T-Posers are the 1 seed: fair 72.9%
     T-Posers get a bye: fair 84.5%
     McLovin gets a bye: fair 76.6%
     Jahmyracle on Ice gets a bye: fair 34.9%
     The Warren Ukraine gets a bye: fair 3.8%
     Step Brockers make the playoffs: fair 96.4%
     ❄️ makes the playoffs: fair 81.0%
     aruni3 makes the playoffs: fair 21.9%
     bmilgram makes the playoffs: fair 0.741% (2962 sims)
-->

Seeding is wins, then points for. Every price is fair odds times the house margin.

- T-Posers are the 1 seed: **Yes −360** · **No +240**
- T-Posers get a bye: **Yes −990** · **No +500**
- McLovin gets a bye: **Yes −470** · **No +300**
- Jahmyracle on Ice gets a bye: **Yes +165** · **No −230**
- The Warren Ukraine gets a bye: **Yes +2350** · **No −2400**
- Step Brockers make the playoffs: **Yes −2400** · **No +2500**
- ❄️ makes the playoffs: **Yes −670** · **No +390**
- aruni3 makes the playoffs: **Yes +330** · **No −530**
- bmilgram makes the playoffs: **Yes +12000** · **No −2400**

Jahmyracle on Ice leads the league in points by 73.06, so it wins every tiebreak. Step Brockers and ❄️ are both
7-6 and 5.46 points apart. aruni3 has to beat The Warren Ukraine. bmilgram has to beat Skat in LaPorta Potty
and then needs help.

## settled

<!--
     favourites 4-1 SU, 4-1 ATS, totals 1-4 over
     Brier 0.208 vs 0.25 for a coin flip; expected 3.4 chalk wins, got 4
     low scorer The Warren Ukraine 75.0 — priced +1100, 7 of 10
     high scorer Skat in LaPorta Potty 130.9
     joint: did not hit
     biggest beat: bmilgram 127.6 vs 113.4 projected (+14.2)
     biggest miss: The Warren Ukraine 75.0 vs 119.2 projected (-44.2)
-->

Favourites went 4-1 and the Brier score was 0.208. Step Brockers beat Jahmyracle on Ice 127.42 to 117.62,
and its playoff chance went from 47.2% to 96.5%.

The Warren Ukraine scored the low, 75.04, at +1100. Skat in LaPorta Potty scored the high, 130.88.

## bench

<!--
     Jahmyracle on Ice left 22.9 — Ladd McConkey 17.2, Dalton Kincaid 14.1
     Step Brockers left 20.5 — KC Concepcion Jr. 17.4, Travis Etienne Jr. 13.4, Josh Jacobs 10.7
     Skat in LaPorta Potty left 17.6 — Aaron Jones Sr. 16.8, T.J. Hockenson 10.8
-->

Jahmyracle on Ice left 22.9 on the bench and lost by 9.80.

## matchup:3-6

<!-- McLovin vs ❄️
     −380 / +250 — 73.5% fair
     spread −17.5, total 202.5
     projected 110.8 vs 93.2
     last week McLovin: 92.9 (projected 97.7, -4.8)
     last week ❄️: 83.6 (projected 113.8, -30.2)
-->

McLovin is −380 and plays for a bye. ❄️ is +250 and 81.0% to make the playoffs.

## matchup:4-10

<!-- Skat in LaPorta Potty vs bmilgram
     −115 / −115 — 50.1% fair
     spread PK, total 242
     projected 122 vs 121.7
     last week Skat in LaPorta Potty: 130.9 (projected 135.6, -4.7)
     last week bmilgram: 127.6 (projected 113.4, +14.2)
-->

A pick'em. bmilgram needs the win to stay alive.

## matchup:7-1

<!-- Jahmyracle on Ice vs Easy Breece-y
     −350 / +240 — 72.6% fair
     spread −20.5, total 256.5
     projected 139.1 vs 119.1
     last week Jahmyracle on Ice: 117.6 (projected 137.9, -20.3)
     last week Easy Breece-y: 100.3 (projected 119.5, -19.2)
-->

Jahmyracle on Ice is the title favourite at +135 and 34.9% to get a bye.

## matchup:9-5

<!-- The Warren Ukraine vs aruni3
     −130 / −105 — 52.9% fair
     spread −2.0, total 215.5
     projected 109.2 vs 107.5
     last week The Warren Ukraine: 75.0 (projected 119.2, -44.2)
     last week aruni3: 93.9 (projected 108.2, -14.3)
-->

aruni3 has to win this one to have a chance. The Warren Ukraine is −130.

## matchup:8-2

<!-- T-Posers vs Step Brockers
     −310 / +210 — 70.3% fair
     spread −17.0, total 243
     projected 130.6 vs 113.5
     last week T-Posers: 116.2 (projected 126.6, -10.4)
     last week Step Brockers: 127.4 (projected 115.3, +12.1)
-->

A win all but locks T-Posers into the 1 seed: McLovin would have to outscore them by 177.38. The house is −310. Usual conflict of interest disclosed.

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     ❄️ +105 (39%)
     aruni3 +480 (13.8%)
     The Warren Ukraine +590 (11.5%)
-->

❄️ is the +105 favourite to score the low.

## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: T-Posers DEF Detroit Lions 8
-->

## season

<!-- Jahmyracle +135 (was +120) · T-Posers +150 (was +195) · McLovin +620 · Warren +720 · Step Brockers +730 (was +1200). -->

Jahmyracle on Ice is +135 to win the title and T-Posers are +150. Nobody else is shorter than +620.
`,Zc=`---
league: loog
week: 15
headline: THE QUARTERFINALS
byline: The House · Week 15
---

<!-- LOOG · week 15 · QUARTERFINALS + CONSOLATION ROUND 1. No lore in this book, by design.
     FINAL STANDINGS (wins, then PF): 1 T-Posers 9-5 (1898.70) · 2 Jahmyracle on Ice 8-6 (2019.50) · 3 McLovin 8-6 (1678.40)
       · 4 ❄️ 8-6 (1642.20) · 5 The Warren Ukraine 7-7 (1749.10) · 6 Step Brockers 7-7 (1646.70)
       | 7 aruni3 7-7 (1610.90) · 8 bmilgram 6-8 (1514.60) · 9 Skat in LaPorta Potty 5-9 (1686.40) · 10 Easy Breece-y 5-9 (1656.10).
       Sleeper's live bracket matches (asserted by build-book).
     BRACKET: QF ❄️ v Warren (winner → T-Posers), McLovin v Step Brockers (winner → Jahmyracle).
       Consolation: aruni3 v Easy Breece-y, bmilgram v Skat; the LOSERS meet for last place.
     aruni3 missed on points: three 7-7 teams, aruni3 had the fewest PF (Step Brockers by 35.80).
     WK14: favs 3-2, Brier 0.246. ❄️ 124.58 over McLovin 93.48 (+250). Skat 145.04 over bmilgram 96.30. Jahmyracle 184.18
       over Easy Breece-y (high). aruni3 122.36 over Warren 100.18. T-Posers 136.44 over Step Brockers 123.58.
     WK14 CLINCHING BOARD settled: T-Posers 1 seed (−360) yes · T-Posers bye (−990) yes · McLovin bye (−470) NO
       · Jahmyracle bye (+165) YES · Warren bye no · Step Brockers in (−2400) yes · ❄️ in (−670) yes · aruni3 in (+330) no · bmilgram in no.
     FUTURES w14 → w15: Jahmyracle +135 → +130 · T-Posers +150 → +145 · Step Brockers +730 → +400 · Warren +720 → +920
       · ❄️ +1600 → +2600 · McLovin +620 → +2850. Last place: aruni3 +140 · bmilgram +220 · Easy Breece-y +260 · Skat +770. -->

## lede

<!--
     biggest edge: Step Brockers −520 over McLovin (78%, −24.5)
     closest game: Easy Breece-y vs aruni3 at −155 (56.8%)
     highest total: 250.5
     last week: Jahmyracle on Ice 184.2 high, McLovin 93.5 low
-->

The playoffs start this week. T-Posers are the 1 seed at 9-5 and Jahmyracle on Ice is the 2 seed, and both
have byes. Jahmyracle has the most points in the league, 2,019.50, and is the **+130** title favourite.
T-Posers are **+145**. Usual conflict of interest disclosed.

The quarterfinals are ❄️ against The Warren Ukraine, and McLovin against Step Brockers. The bottom four
play a consolation bracket where the losers advance and the last game decides last place.

## settled

<!--
     favourites 3-2 SU, 2-3 ATS, totals 4-1 over
     Brier 0.246 vs 0.25 for a coin flip; expected 3.2 chalk wins, got 3
     low scorer McLovin 93.5 — priced +670, 4 of 10
     high scorer Jahmyracle on Ice 184.2
-->

Favourites went 3-2, Brier 0.246. ❄️ beat McLovin 124.58 to 93.48 as a +250 underdog, and that cost
McLovin the bye: McLovin is the 3 seed, and Jahmyracle took the 2.

aruni3 won and still missed. Three teams finished 7-7, and aruni3 had the fewest points of the three.

## Last Week's Specials

- T-Posers are the 1 seed (**−360**) and get a bye (**−990**): **both win.**
- Jahmyracle on Ice gets a bye: **Yes +165 wins.** McLovin gets a bye: **No.**
- Step Brockers (**−2400**) and ❄️ (**−670**) make the playoffs: **both win.** aruni3, bmilgram and The Warren Ukraine's bye: **No.**

## card

The top two rows are the quarterfinals. The bottom two are the consolation bracket, where the loser of each
game moves on toward last place.

## matchup:9-6

<!-- The Warren Ukraine vs ❄️ — −160 / +120, spread −5.5, total 224 -->

The winner plays T-Posers. The lowest total on the board, 224.

## matchup:2-3

<!-- Step Brockers vs McLovin — −520 / +320, spread −24.5, total 245 -->

The 6 seed is a 24.5-point favourite over the 3 seed. The winner plays Jahmyracle on Ice.

## matchup:1-5

<!-- Easy Breece-y vs aruni3 — −155 / +115, spread −5.5, total 240 -->

The loser plays the loser of bmilgram and Skat for last place.

## matchup:4-10

<!-- Skat in LaPorta Potty vs bmilgram — −330 / +230, spread −18.5, total 250.5 -->

bmilgram is +230 to win and +220 to finish last.

## punishment

<!-- LOW SCORER OF THE WEEK — ❄️ +270 (21.4%) · McLovin +300 (20%) · Warren +470 (14%) -->

All ten teams count. ❄️ is the +270 favourite.

## season

<!-- Jahmyracle +130 · T-Posers +145 · Step Brockers +400 · Warren +920 · ❄️ +2600 · McLovin +2850. -->

Jahmyracle on Ice is +130 and T-Posers are +145. Step Brockers went from +730 to +400 as the 6 seed, because
they project 135.4 this week. McLovin is the 3 seed and +2850.

Last place: aruni3 **+140**, bmilgram +220, Easy Breece-y +260, Skat in LaPorta Potty +770.
`,Xc=`---
league: loog
week: 16
headline: THE SEMIFINALS
byline: The House · Week 16
theme: christmas
---

<!-- LOOG · week 16 · SEMIFINALS + LAST-PLACE GAME. No lore in this book, by design.
     WK15: ❄️ 110.10 over Warren 106.88 (+120) · Step Brockers 134.18 over McLovin 132.04 (−520) · aruni3 116.40 over Easy Breece-y 95.58 (+115)
       · Skat 108.24 over bmilgram 100.92 (−330). Favs 2-2, 0-4 ATS, Brier 0.195. Bye teams' week-15 scores are never cited (Kunal, 2026-12-24).
     BRACKET: SF T-Posers v ❄️, Jahmyracle v Step Brockers. bmilgram v Easy Breece-y is for last place and is the end of that bracket.
       Warren v McLovin is for fifth. Skat v aruni3 is for seventh.
     H2H: Step Brockers beat Jahmyracle twice, wk4 126.22–123.40 and wk13 127.42–117.62. ❄️ beat T-Posers wk7 127.76–106.22. bmilgram beat Easy Breece-y wk8 124.80–114.08.
     FUTURES w15 → w16: Jahmyracle +130 → +115 · T-Posers +145 → +145 · Step Brockers +400 → +420 · ❄️ +2600 → +1250.
     Specials: node scripts/props/specials-w16.mjs loog (200k sims; validation within 0.3). -->

## lede

Four teams are left. **T-Posers** play **❄️**, and **Jahmyracle on Ice** play **Step Brockers.** Both favourites are coming
off byes. Usual conflict of interest disclosed.

Jahmyracle on Ice is the **+115** title favourite and T-Posers are +145. Step Brockers are +180 on Sunday, and they've beaten
Jahmyracle on Ice both times they've played this season.

At the other end, **bmilgram and Easy Breece-y play for last place.** It's one game.

Merry Christmas.

## Semifinal Lines

<!-- printed by scripts/props/specials-w16.mjs
     T-Posers v Jahmyracle on Ice in the final: fair 48.5%
     T-Posers v Step Brockers in the final: fair 24.8%
     ❄️ reaches the final: fair 26.6%
     Both underdogs win: fair 9.0%
     Either semifinal is decided by 5 or fewer: fair 19.9%
     Jahmyracle on Ice scores 150: fair 35.7% -->

- T-Posers v Jahmyracle on Ice in the final: **Yes −110** · **No −125**
- T-Posers v Step Brockers in the final: **Yes +270** · **No −420**
- ❄️ reaches the final: **Yes +250** · **No −370**
- Both underdogs win: **Yes +930** · **No −2400**
- Either semifinal is decided by 5 or fewer: **Yes +370** · **No −620**
- Jahmyracle on Ice scores 150: **Yes +160** · **No −220**

## Christmas Day

<!-- printed by scripts/props/specials-w16.mjs
     T-Posers gets 15 or more on Christmas Day (James Cook III): fair 51.1%
     ❄️ gets 40 or more on Christmas Day (Jordan Love, D'Andre Swift, Jaylen Waddle): fair 48.8%
     Jahmyracle on Ice gets 25 or more on Christmas Day (Jaxon Smith-Njigba): fair 36.7%
     Step Brockers gets 30 or more on Christmas Day (Josh Jacobs, Christian Watson): fair 50.7%
     Any Christmas Day starter in this league scores 30: fair 65.8% -->

Three games are on Christmas Day: Packers at Bears, Bills at Broncos and Rams at Seahawks. All four semifinalists have at
least one projected starter in them.

- T-Posers gets 15 or more on Christmas Day (James Cook III): **Yes −120** · **No −110**
- ❄️ gets 40 or more on Christmas Day (Jordan Love, D'Andre Swift, Jaylen Waddle): **Yes −110** · **No −125**
- Jahmyracle on Ice gets 25 or more on Christmas Day (Jaxon Smith-Njigba): **Yes +155** · **No −210**
- Step Brockers gets 30 or more on Christmas Day (Josh Jacobs, Christian Watson): **Yes −120** · **No −115**
- Any Christmas Day starter in this league scores 30: **Yes −240** · **No +170**

## settled

Favourites went 2-2 straight up and **0-4 against the spread**, Brier 0.195. ❄️ beat The Warren Ukraine by 3.22 as a +120
underdog. Step Brockers were 24.5-point favourites over McLovin and won by 2.14.

## card

The top two rows are the semifinals, then the fifth-place game. bmilgram and Easy Breece-y play for last place. Skat in LaPorta Potty and aruni3 play for seventh.

## matchup:8-6

❄️ won their only meeting, 127.76 to 106.22, in week seven. T-Posers are 20-point favourites.

## matchup:7-2

Step Brockers won 126.22 to 123.40 in week four and 127.42 to 117.62 in week thirteen. Highest total on the board, 268.5.

## matchup:9-3

For fifth place, which pays nothing.

## matchup:10-1

For last place. bmilgram won in week eight, 124.80 to 114.08.

## matchup:4-5

For seventh. Neither team can finish last.

## punishment

aruni3 is the +300 favourite for the week's low score, and can't finish last either way.

## season

Jahmyracle on Ice **+115**, T-Posers **+145**, Step Brockers +420, ❄️ +1250. ❄️ was +2600 a week ago.

Last place is one game: Easy Breece-y −155, bmilgram +115.
`,e1=`---
league: loog
week: 17
headline: THE FINAL
futuresHeadline: THE FINAL BOARD
byline: The House · Week 17
theme: newyear
---

<!-- LOOG · week 17 · CHAMPIONSHIP + THIRD PLACE. No lore in this book, by design.
     WK16: T-Posers 107.10 over ❄️ 104.60 (−370) · Jahmyracle 134.48 over Step Brockers 86.10 (−250) · McLovin 120.70 over Warren 109.98 (+115, 5th)
       · Skat 103.04 over aruni3 73.56 (−250, 7th) · bmilgram 116.14 over Easy Breece-y 102.22 (−155, last place). Favs 4-1, 3-2 ATS, 0-5 totals, Brier 0.160.
     LIKELY (T-Posers), MNF play-by-play, Q4 after 2:00: 1:26 McCarthy 8 yds · 0:24 Winston 21 yds · 0:15 Winston 5 yds. 34 yds + 3 catches = 6.4. 22.6 total. Without them 100.70, loses by 3.90.
     ONE-WEEK FINAL: Sleeper shows a two-week championship. Commissioner Rob: payouts go off week 17's results. Priced as one week.
     H2H: Jahmyracle beat T-Posers wk8 151.50–130.24 as a +360 dog. Step Brockers v ❄️ split: wk3 121.78–95.14 Step, wk12 130.32–114.42 ❄️.
     SEASON BOOK: 52-27 SU, 43-36 ATS, Brier 0.2282.
     REPRICED 2026-12-31 (Kunal): McCaffrey (kidney, T-Posers) reported expected to miss; priced at 0 in projections/2026/w17.overrides.json. Jahmyracle −195 → −290.
     Specials: node scripts/props/specials-w17.mjs loog (200k sims; validation within 0.45). -->

## lede

**Jahmyracle on Ice** play **T-Posers** for the title. Jahmyracle on Ice are **−290** and 17.5-point favourites. Usual conflict of interest disclosed.

They were −195 on Wednesday. **Christian McCaffrey** has a kidney issue and is expected to miss the game, so T-Posers are priced without him.

Sleeper lists this as a two-week final. **It's one week.** The commissioner is paying out on Week 17's results, and every line here is priced that way.

T-Posers got here by **2.50** over ❄️, on Isaiah Likely's last three catches of Monday night. He caught passes for 8, 21 and 5 yards after the two-minute
warning, with the Giants trailing by seven. That was 6.4 points. The last two came from Jameis Winston inside the final 30 seconds.

**Easy Breece-y finished last.** They lost to bmilgram, 116.14 to 102.22.

Happy New Year.

## Championship Lines

<!-- printed by scripts/props/specials-w17.mjs
     Decided by 5 or fewer: fair 10.3%
     Jahmyracle on Ice wins by 20 or more: fair 47.3%
     Jahmyracle on Ice scores 150: fair 40.1%
     T-Posers score 150: fair 16.6%
     Jahmyr Gibbs is the highest-scoring starter in the final: fair 21.6%
     Dak Prescott outscores Jared Goff: fair 68.9% -->

- Decided by 5 or fewer: **Yes +800** · **No −2400**
- Jahmyracle on Ice wins by 20 or more: **Yes −105** · **No −130**
- Jahmyracle on Ice scores 150: **Yes +130** · **No −180**
- T-Posers score 150: **Yes +460** · **No −870**
- Jahmyr Gibbs is the highest-scoring starter in the final: **Yes +330** · **No −530**
- Dak Prescott outscores Jared Goff: **Yes −290** · **No +200**

## New Year's Eve

<!-- printed by scripts/props/specials-w17.mjs
     Tee Higgins and the Bengals defence give T-Posers 25 on New Year's Eve: fair 42.8%
     Samaje Perine gives ❄️ 10: fair 45.4%
     The third-place game is decided by 5 or fewer: fair 11.9% -->

Ravens at Bengals is on Thursday night. T-Posers have two projected starters in it, and ❄️ have one. There are no games on New Year's Day.

- Tee Higgins and the Bengals defence give T-Posers 25 on New Year's Eve: **Yes +115** · **No −160**
- Samaje Perine gives ❄️ 10: **Yes +105** · **No −140**
- The third-place game is decided by 5 or fewer: **Yes +680** · **No −1800**

## Last Week's Specials

- T-Posers v Jahmyracle on Ice in the final: **Yes −110 wins.** The other finals: **No.**
- Either semifinal decided by 5 or fewer: **Yes +370 wins.** T-Posers won by 2.50.
- Jahmyracle on Ice scores 150: **No −220 wins.**
- ❄️ gets 40 on Christmas Day: **Yes −110 wins**, with 47.1. Jahmyracle on Ice gets 25: **Yes +155 wins**, with 27.2.
- T-Posers gets 15, Step Brockers gets 30, and any starter scores 30 on Christmas Day: **all No.**

## settled

Favourites went **4-1**, 3-2 against the spread, Brier 0.160. T-Posers beat ❄️ 107.10 to 104.60, and trailed by 3.90 before Likely's last three catches. All five totals went under. The one upset was McLovin over The Warren Ukraine at +115.

## card

The top row is the championship, and the second is for third place. The other three finishing-place games were played last week.

## matchup:7-8

Jahmyracle on Ice won their only meeting, 151.50 to 130.24, in week eight, as a +360 underdog. This time they're the favourite. $350 to the winner, $100 to the runner-up.

## matchup:2-6

For third place and $50. ❄️ missed the final by 2.50. They've split two meetings. Step Brockers won by 26.64 in week three, and ❄️ won by 15.90 in week twelve.

## punishment

Only the four teams with a game are on this board. ❄️ are the −160 favourite.

## season

Jahmyracle on Ice **−290**, T-Posers **+200.** Jahmyracle on Ice were +115 a week ago and T-Posers were +145.

Last place is settled: **Easy Breece-y.**

The house went **52-27** picking winners in this league, with a Brier score of 0.2282. A coin scores 0.2500.
`,n1=`---
league: loog
week: 2
headline: WEEK 2
byline: The House
---

<!-- THE ORDINARY GENTLEMEN · week 2 · seed 1592605807
     This league gets no lore by request. Keep this file factual and short.
     Every lowercase heading is a SLOT; any other heading becomes its own panel. -->

## lede

<!-- McLovin 173.26 vs 123.1 projected (+50.16). bmilgram 156.4 (+40.2) and won.
     Brier 0.270 vs 0.25. Step Brockers low at 101.7. -->

Two seats beat their projection by more than forty points in week one — McLovin by 50.16
and bmilgram by 40.2 — and the model graded out **worse than a coin flip**, at a Brier
score of 0.270 against 0.250. Ten teams, five games, one week. That is the sample, and it
is not one anybody should read much into in either direction.

The board has moved less than those numbers suggest. All ten seats sit between 5.1% and
16.7% to win the league — a 3.3× spread between the best roster and the worst, in a
ten-team league where an even split would be 10% each.

## settled

Favourites went 3-2 straight up, 3-2 against the spread, and totals went over three times
in five. The model expected 2.93 of its five favourites to win and got three, which is as
close to the forecast as a five-game week can land.

## card

<!-- Jahmyracle on Ice −510 / −24.0, 77.8% fair. Nine starters, so totals run in the 230s. -->

Four of the five games are priced inside seven points. The fifth is Jahmyracle on Ice at
−510, laying 24 — a 77.8% fair price off a 136.5-to-112.3 projection gap, with both
lineups optimised and nothing stranded on either bench. Skat in LaPorta Potty's most
valuable reserve is a second quarterback he cannot start.

## bench

Jahmyracle on Ice left 37.1 on the bench and lost by 1.5 points as a −260 favourite. Any
one of Jalen Coker's 33.8 or Chuba Hubbard's 23.7 wins that game on its own. Step Brockers
left 36.9 and finished last in the league. Same mistake, different bill.

## punishment

No forfeit attached in this league. The board is the number and nothing else: bmilgram
opens at +320 to score the fewest points this week, having scored the second-most last
week.
`,t1=`---
league: loog
week: 3
headline: WEEK 3
byline: The House
---

<!-- LEAGUE OF ORDINARY GENTLEMEN · week 3
     No lore in this book, deliberately. Numbers, stated plainly.
     Sections with lowercase names are SLOTS and land in a specific panel. -->

## lede

<!--
     biggest edge: Jahmyracle on Ice −300 over The Warren Ukraine (69.6%, −16.5)
     closest game: McLovin vs Easy Breece-y at −120 (50.5%)
     the book went 4-1 on favourites, Brier 0.198
-->

Three of the five games are within three points. The one real edge is Jahmyracle on
Ice, last week's high scorer, laying 16.5 to The Warren Ukraine, last week's low scorer.
Last week the book went 4-1 on favourites with a Brier score of 0.198, a week after
posting 0.270 — worse than a coin flip.

## settled

<!--
     favourites 4-1 SU, 4-1 ATS, totals 2-3 over
     Brier 0.198 vs 0.25 for a coin flip; expected 3.2 chalk wins, got 4
     low scorer The Warren Ukraine 76.5 — priced +1700, 9 of 10
     high scorer Jahmyracle on Ice 162.9
-->

Four of five favourites won and covered, against 3.2 expected. The low scorer came from
the ninth line of ten at +1700: The Warren Ukraine, 76.5 against a projection of 130.1.

## bench

<!--
     The Warren Ukraine left 35.9 — Joe Burrow 16.2, Los Angeles Rams 11, Harold Fannin 10.4
     bmilgram left 26.6 — Travis Kelce 25.1, Xavier Worthy 13.5
-->

The Warren Ukraine left 35.9 on the bench, Joe Burrow among them. The optimal lineup
scores 112.4: still a 21-point loss to ❄️, but not the week's low score, which would
have gone to McLovin at 84.9.

## matchup:7-9

<!-- Jahmyracle on Ice vs The Warren Ukraine
     −300 / +210 — 69.6% fair
     spread −16.5, total 256
     projected 137.2 vs 120.3
-->

Last week's high scorer against last week's low scorer. Jahmyracle on Ice leads the
league in points for (317.8) and projects highest again.

## lineups

<!--
     priced off waivers: bmilgram K Matt Gay 7.5
-->

bmilgram has no kicker on the roster. From this week, a slot nobody on the roster can
fill is priced at the best available free agent, here Matt Gay for 7.5, marked
**waivers** below. Week two priced his empty defence at zero, and that sheet stays as
posted.
`,a1=`---
league: loog
week: 4
headline: WEEK 4
byline: The House
---

<!-- THE ORDINARY GENTLEMEN · week 4 · seed 1592621581
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.

     LoOG is the boring book on purpose: no lore, factual copy only. -->

## lede

<!--
     biggest edge: Jahmyracle on Ice −570 over Step Brockers (79.1%, −26.0)
     closest game: T-Posers vs The Warren Ukraine at −145 (54.9%)
     highest total: 255.5
     last week: Jahmyracle on Ice 150.8 high, ❄️ 95.1 low
     the book went 5-0 on favourites, Brier 0.179 (wk1 0.270, wk2 0.198)
-->

The book went 5-0 on favourites last week with a Brier score of 0.179, its best in
this league so far, after 0.270 in week one and 0.198 in week two. This week's one real
edge is Jahmyracle on Ice at −570 over Step Brockers. The other four games are all
within twelve points.

## settled

<!--
     favourites 5-0 SU, 4-1 ATS, totals 3-2 over
     Brier 0.179 vs 0.25 for a coin flip; expected 2.9 chalk wins, got 5
     low scorer ❄️ 95.1 — priced +680, 5 of 10
     high scorer Jahmyracle on Ice 150.8
     biggest beat: McLovin 139.4 vs 119.5 projected (+19.9)
     biggest miss: ❄️ 95.1 vs 119.7 projected (-24.6)
     low-scorer history: wk1 Step Brockers (3rd of 10), wk2 The Warren Ukraine (9th), wk3 ❄️ (5th). Favourite has not hit.
-->

All five favourites won and four covered, against 2.9 expected. The low scorer was ❄️
at 95.1, priced fifth of ten at +680. In three weeks, the favourite for low scorer has
not yet finished last.

## bench

<!--
     Step Brockers left 38.8 — Kenyon Sadiq 23.5, Luther Burden 19.8, Houston Texans 11
     ❄️ left 33.4 — Michael Wilson 25.9, Rachaad White 11.1, Jameson Williams 8.9
     ❄️ optimal 128.54 → not low; Easy Breece-y 104.7 would have been.
     The Warren Ukraine left 30.1 — Harold Fannin 24.1, Los Angeles Rams 5
-->

Step Brockers left 38.8 on the bench, the most in the league, and won anyway. ❄️ left
33.4, Michael Wilson's 25.9 among it. The optimal lineup scores 128.5 and the week's low
score passes to Easy Breece-y at 104.7.

## matchup:7-2

<!-- Jahmyracle on Ice vs Step Brockers
     −570 / +340 — 79.1% fair
     spread −26.0, total 254
     projected 141.1 vs 114.5
     records: Jahmyracle 2-1, 468.6 PF (league high by 71.0); Step Brockers 1-2
-->

Jahmyracle on Ice has scored 468.6 points, 71 more than anyone else in the league,
and projects highest again. He's also the title favourite at +280.

## matchup:8-9

<!-- T-Posers vs The Warren Ukraine
     −145 / +105 — 54.9% fair
     spread −4.0, total 251.5
     projected 128.6 vs 124.9
-->

The closest game on the board. T-Posers is the house's own seat.

## matchup:5-4

<!-- aruni3 vs Skat in LaPorta Potty
     −175 / +130 — 59.2% fair
     spread −7.0, total 241.5
     projected 125 vs 118
     Skat in LaPorta Potty is the only 0-3 team.
-->

Skat in LaPorta Potty is the league's only winless team.

## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: none
     bmilgram's empty K slot (priced off waivers in wk3) is filled: Evan McPherson.
-->

No slot is priced off waivers this week. bmilgram's kicker slot, priced at the best free
agent last week, now has a kicker on the roster.
`,s1=`---
league: loog
week: 5
headline: WEEK 5
byline: The House
---

<!-- THE ORDINARY GENTLEMEN · week 5 · seed 1592630042
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     LoOG is the boring book on purpose: no lore, factual copy only. -->

## lede

<!--
     biggest edge: Skat in LaPorta Potty −430 over bmilgram (75.5%, −20.0)
     closest game: McLovin vs ❄️ at −145 (54.9%)
     highest total: 254
     last week: The Warren Ukraine 160.4 high, bmilgram 75.8 low
     the book went 2-3 on favourites, Brier 0.334 (wk1 0.270, wk2 0.198, wk3 0.179) — worst yet
     Jahmyracle −570 (79.1%), the biggest line this book has posted, lost by 2.82.
-->

The book went 2-3 on favourites last week with a Brier score of 0.334, its worst in this league
so far. The biggest line it has posted, Jahmyracle on Ice at −570, lost to Step Brockers by
2.82. This week the biggest favourite on the board is Skat in LaPorta Potty, the league's only
winless team, at −430.

## settled

<!--
     favourites 2-3 SU, 2-3 ATS, totals 3-2 over
     Brier 0.334 vs 0.25 for a coin flip; expected 3.2 chalk wins, got 2
     low scorer bmilgram 75.8 — priced +770, 4 of 10
     high scorer The Warren Ukraine 160.4
     biggest beat: The Warren Ukraine 160.4 vs 124.9 projected (+35.5)
     biggest miss: bmilgram 75.8 vs 123.9 projected (-48.1)
     low-scorer history: wk1 Step Brockers (3rd of 10), wk2 The Warren Ukraine (9th), wk3 ❄️ (5th),
       wk4 bmilgram (4th). Favourite has not hit in four weeks.
     upsets: Step Brockers over Jahmyracle −570 by 2.82; ❄️ over Easy Breece-y −230 by 0.80;
       The Warren Ukraine over T-Posers −145 by 24.54.
-->

Two of five favourites won, against 3.2 expected. Three upsets: Step Brockers over the −570
by 2.82, ❄️ over Easy Breece-y by 0.80, and The Warren Ukraine over the house's own seat by
24.54.

The low scorer was bmilgram at 75.78, priced fourth of ten at +770. In four weeks, the
favourite for low scorer hasn't once finished last. The Warren Ukraine had the high score,
160.42, beating its projection by 35.5.

## bench

<!--
     bmilgram left 72.3 — Kyle Monangai 28, RJ Harvey 19.3, Devaughn Vele 17.4
       best 148.08 → beats McLovin 138.64 by 9.44; low would have been Skat in LaPorta Potty 122.42.
       Started Rashee Rice (0) and Saquon Barkley (2). Monangai added Thu 2026-10-01.
     ❄️ left 29.5 — Romeo Doubs 23.8, MarShawn Lloyd 9.9
     aruni3 left 24.4 — Alvin Kamara 22.8, Mark Andrews 13.7, Jalen Hurts 13.5
     The Warren Ukraine: Puka Nacua (27.7) started from IR per the Tuesday snapshot; the bench pool
       now counts anyone who started (fixed in settle.mjs this week).
-->

bmilgram left **72.3** points on the bench, the most this board has recorded in this league.
Kyle Monangai, picked up on Thursday, scored 28 on the bench, while Rashee Rice and Saquon
Barkley started for a combined 2. The optimal lineup scores 148.08, which beats McLovin by
9.44, and the week's low score passes to Skat in LaPorta Potty at 122.42.

## card

<!--
     the board spans 215.5 to 254 on totals
-->

Three teams are 3-1. The 0-4 team is the biggest favourite on the card. The team with the most
points in the league is 2-2.

## matchup:3-6

<!-- McLovin vs ❄️
     −145 / +105 — 54.9% fair — closest game
     spread −4.0, total 235
     projected 120.3 vs 115.9
     last week McLovin: 138.6 (projected 133.1, +5.5)
     last week ❄️: 126.3 (projected 113.7, +12.6) — won by 0.80
     both 3-1.
-->

The closest game on the board, between two of the three 3-1 teams. ❄️ won last week by 0.80.

## matchup:4-10

<!-- Skat in LaPorta Potty vs bmilgram
     −430 / +280 — 75.5% fair
     spread −20.0, total 215.5 (lowest)
     projected 119 vs 98.4
     last week Skat in LaPorta Potty: 122.4 (projected 118, +4.4)
     last week bmilgram: 75.8 (projected 123.9, -48.1)
     Skat 0-4. bmilgram 2-2, lowest projection on the board, low-scorer favourite at +125 (35.8%) —
       shortest low-scorer price this book has posted (prior shortest +320).
-->

Skat in LaPorta Potty is 0-4 and a −430 favourite. bmilgram projects 98.4, the lowest on the
board, and is +125 to post the week's low score. That's the shortest price this market has
posted in this league; the previous shortest was +320.

## matchup:7-1

<!-- Jahmyracle on Ice vs Easy Breece-y
     −195 / +145 — 61.7% fair
     spread −10.0, total 252
     projected 131.5 vs 121.7
     last week Jahmyracle on Ice: 123.4 (projected 141.1, -17.7) — lost at −570
     last week Easy Breece-y: 125.5 (projected 126.3, -0.8) — lost by 0.80 at −230
     Jahmyracle 2-2, PF 592.0 (league high by 55.8). Title favourite 18.6% (+300). Easy Breece-y 1-3.
-->

Jahmyracle on Ice has scored 592.0 points, 55.8 more than anyone else, and is 2-2. He's still
the title favourite, at +300. Easy Breece-y is 1-3 after losing last week by 0.80.

## matchup:9-5

<!-- The Warren Ukraine vs aruni3
     −210 / +150 — 62.7% fair
     spread −10.5, total 254
     projected 132.9 vs 122.1
     last week The Warren Ukraine: 160.4 (projected 124.9, +35.5)
     last week aruni3: 131.6 (projected 125, +6.6)
     The Warren Ukraine 2-2, highest projection on the board. aruni3 3-1; K slot priced off waivers (Matt Gay 7.5).
-->

The Warren Ukraine projects highest on the board after last week's high score. aruni3 is 3-1,
and its kicker slot is priced off waivers.

## matchup:8-2

<!-- T-Posers vs Step Brockers
     −200 / +145 — 61.8% fair
     spread −9.0, total 232
     projected 121.5 vs 112
     last week T-Posers: 135.9 (projected 128.6, +7.3) — lost at −145
     last week Step Brockers: 126.2 (projected 114.5, +11.7) — beat the −570
     Step Brockers 2-2 (LLWW).
-->

T-Posers is the house's own seat. Step Brockers has won two straight, the last one as a +340
underdog.

## lineups

<!--
     highest projected: The Warren Ukraine
     forfeited slots: none
     priced off waivers: aruni3 K Matt Gay 7.5
-->

One slot is priced off waivers this week: aruni3's kicker, at Matt Gay.
`,o1=`---
league: loog
week: 6
headline: WEEK 6
byline: The House · Week 6
---

<!-- THE ORDINARY GENTLEMEN · week 6 · seed 1592637483
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped. -->

## lede

<!--
     biggest edge: Easy Breece-y −300 over T-Posers (69.7%, −16.5)
     closest game: Step Brockers vs aruni3 at −135 (53.3%)
     highest total: 255
     last week: The Warren Ukraine 165.5 high, ❄️ 92.8 low
     the book went 3-2 on favourites, Brier 0.233
-->

Skat in LaPorta Potty won as the biggest favourite on last week's board and is 1-4. This
week's biggest line is Easy Breece-y at −300 over T-Posers. The team with the most points in
the league is 2-3 and the title favourite.


## settled

<!--
     favourites 3-2 SU, 3-2 ATS, totals 4-1 over
     Brier 0.233 vs 0.25 for a coin flip; expected 3.2 chalk wins, got 3
     low scorer ❄️ 92.8 — priced +680, 3 of 10
     high scorer The Warren Ukraine 165.5
     joint: did not hit
     biggest beat: Step Brockers 152.4 vs 112 projected (+40.4)
     biggest miss: ❄️ 92.8 vs 115.9 projected (-23.1)
-->

The book went 3-2 on favourites and 3-2 against the spread, with a Brier score of 0.233.
Skat in LaPorta Potty, the −430 favourite and the only winless team, won its first game,
148.10 to 121.44, and covered the 20 by 6.66.

The low scorer was ❄️ at 92.80, priced third of ten at +680. It's ❄️'s second low score
this season, after week three. The favourite for low scorer, bmilgram, scored 121.44. In five
weeks, the favourite in that market hasn't finished last once.

The Warren Ukraine had the high score for the second week running, 165.50, after 160.42 in
week four.


## bench

<!--
     Jahmyracle on Ice left 41.4 — Drake Maye 39.5, Blake Corum 16.2
     T-Posers left 39.8 — Isaiah Likely 32.4, Emeka Egbuka 17.2
     McLovin left 20.2 — Rhamondre Stevenson 17.5, J.K. Dobbins 15.4
-->

Jahmyracle on Ice left **41.4** on the bench, 39.5 of it from Drake Maye, and lost by 41.88
as a −195 favourite. T-Posers left 39.8, Isaiah Likely's 32.4 included, and lost by 11.22.
Either bench would have been enough to win.


## card

<!--
     the board spans 237.5 to 255 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Jahmyracle on Ice has scored the most points in the league, 703, and is 2-3. It's also the
title favourite at +370. McLovin is the only one-loss team in the league and the most likely to
make the playoffs, at 82.4%, but isn't the title favourite.


## matchup:3-4

<!-- McLovin vs Skat in LaPorta Potty
     −200 / +145 — 61.8% fair
     spread −9.5, total 249.5
     projected 130.1 vs 120.5
     last week McLovin: 114.5 (projected 120.3, -5.8)
     last week Skat in LaPorta Potty: 148.1 (projected 119, +29.1)
-->

## matchup:7-6

<!-- Jahmyracle on Ice vs ❄️
     −140 / +105 — 54.2% fair
     spread −3.5, total 247
     projected 125.9 vs 122.7
     last week Jahmyracle on Ice: 111.2 (projected 131.5, -20.3)
     last week ❄️: 92.8 (projected 115.9, -23.1)
-->

## matchup:9-10

<!-- The Warren Ukraine vs bmilgram
     −240 / +170 — 65.5% fair
     spread −13.0, total 255
     projected 134.7 vs 121.4
     last week The Warren Ukraine: 165.5 (projected 132.9, +32.6)
     last week bmilgram: 121.4 (projected 98.4, +23.0)
-->

## matchup:1-8

<!-- Easy Breece-y vs T-Posers
     −300 / +210 — 69.7% fair
     spread −16.5, total 247.5
     projected 133 vs 116
     last week Easy Breece-y: 153.1 (projected 121.7, +31.4)
     last week T-Posers: 141.1 (projected 121.5, +19.6)
-->

## matchup:2-5

<!-- Step Brockers vs aruni3
     −135 / −100 — 53.3% fair
     spread −2.5, total 237.5
     projected 120.7 vs 118.1
     last week Step Brockers: 152.4 (projected 112, +40.4)
     last week aruni3: 112.1 (projected 122.1, -10.0)
-->

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     T-Posers +360 (17.2%)
     aruni3 +450 (14.6%)
     Step Brockers +550 (12.3%)
-->

T-Posers is the favourite at +360. The favourite in this market is 0 for 5.


## lineups

<!--
     highest projected: The Warren Ukraine
     forfeited slots: none
     priced off waivers: McLovin K Trey Smack 7.7; McLovin DEF Indianapolis Colts 8.1
-->
`,r1=`---
league: loog
week: 7
headline: WEEK 7
byline: The House · Week 7
---

<!-- THE ORDINARY GENTLEMEN · week 7 · seed 1592645944
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     No lore in this book, by design.
     RECEIPTS (committed files, 2026-10-22):
       wk6 low The Warren Ukraine 87.24, priced +1750 (9th of 10); high scores wk4 160.42, wk5 165.50. Lost to bmilgram 91.04 as −240.
       wk6 high T-Posers 159.82 (+43.8 over projection), beat Easy Breece-y as +210; T-Posers was the low-score favourite (+360).
       Low-score favourite has not finished last in any of weeks 1–6.
       Skat in LaPorta Potty beat McLovin 113.5–98.1 as +145: second straight win, 2-4.
       Standings: McLovin, Step Brockers 4-2; six teams 3-3; Easy Breece-y, Skat 2-4.
       Jahmyracle on Ice 840.00 PF (league high), 3-3, title 16.0% (+400).
       McLovin left 29.0 (Shough 27.0); best lineup 127.1 > 113.5. -->

## lede

<!--
     biggest edge: Jahmyracle on Ice −440 over McLovin (75.8%, −23.5)
     closest game: T-Posers vs ❄️ at −125 (51.4%)
     highest total: 266
     last week: T-Posers 159.8 high, The Warren Ukraine 87.2 low
     the book went 2-3 on favourites, Brier 0.345
-->

Six teams are 3-3 and nobody has more than four wins. The biggest line this week is Jahmyracle on Ice at −440 over McLovin, which pits the team with the most points against one of the two teams with the best record.

## settled

<!--
     favourites 2-3 SU, 2-3 ATS, totals 1-4 over
     Brier 0.345 vs 0.25 for a coin flip; expected 3.0 chalk wins, got 2
     low scorer The Warren Ukraine 87.2 — priced +1750, 9 of 10
     high scorer T-Posers 159.8
     joint: did not hit
     biggest beat: T-Posers 159.8 vs 116 projected (+43.8)
     biggest miss: The Warren Ukraine 87.2 vs 134.7 projected (-47.5)
-->

The book went 2-3 on favourites, with a Brier score of 0.345, worse than a coin flip.

The Warren Ukraine had the high score in weeks four and five. In week six it had the low, 87.24, priced ninth of ten at +1750, and lost to bmilgram as a −240 favourite.

T-Posers, the favourite to score lowest, scored the most instead: 159.82. In six weeks the favourite in that market hasn't finished last once.

## bench

<!--
     McLovin left 29.0 — Tyler Shough 27.0, Xavier Worthy 14.3, J.K. Dobbins 13.6
     The Warren Ukraine left 25.8 — Colston Loveland 18.5, Stefon Diggs 16.4, Khalil Shakir 13.4
     ❄️ left 25.1 — Rachaad White 15.7, Dallas Goedert 12.1, Romeo Doubs 11.2
-->

McLovin left 29.0 on the bench, 27.0 of it from Tyler Shough, and lost to Skat in LaPorta Potty by 15.4. The best lineup available would have scored 127.1 and won.

## card

<!--
     the board spans 234 to 266 on totals
-->

Jahmyracle on Ice has the most points in the league, 840.00, a 3-3 record, and the best title odds at +400. Skat in LaPorta Potty has won two straight and is the favourite to score lowest, at +280.

## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: T-Posers RB Zonovan Knight 7.6
-->
`,i1=`---
league: loog
week: 8
headline: WEEK 8
byline: The House · Week 8
---

<!-- THE ORDINARY GENTLEMEN · week 8 · seed 1592653513
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     No lore in this book, by design.
     RECEIPTS (committed files, 2026-10-28):
       wk7: 3-2 SU, 3-2 ATS, 1-4 totals, Brier 0.254. Upset: McLovin +280 over Jahmyracle on Ice (−440), 139.92–124.94.
       wk7 low Easy Breece-y 78.4, priced +710 (5th of 10); 121.8 projected (−43.4). High The Warren Ukraine 140.48 (wk6 low, 87.24).
       Low-score favourite has not finished last in any of weeks 1–7 (wk7 fav Skat +280).
       Standings: McLovin, Step Brockers 5-2; Warren Ukraine, ❄️, aruni3 4-3; Jahmyracle, T-Posers, bmilgram 3-4; Skat, Easy Breece-y 2-5.
       Jahmyracle on Ice 964 PF (league high) at 3-4, title favourite +310 (18.2%). Warren Ukraine +340 (17.0%).
       This week: Jahmyracle −610 over T-Posers, biggest line. -->

## lede

<!--
     biggest edge: Jahmyracle on Ice −610 over T-Posers (79.9%, −28.0)
     closest game: ❄️ vs aruni3 at −125 (52%)
     highest total: 264
     last week: The Warren Ukraine 140.5 high, Easy Breece-y 78.4 low
     the book went 3-2 on favourites, Brier 0.254
-->

McLovin and Step Brockers lead at 5-2. Jahmyracle on Ice has scored the most points in the league, 964, and is 3-4. It is also the title favourite at +310 and this week's biggest favourite, −610 over T-Posers.

## settled

<!--
     favourites 3-2 SU, 3-2 ATS, totals 1-4 over
     Brier 0.254 vs 0.25 for a coin flip; expected 3.2 chalk wins, got 3
     low scorer Easy Breece-y 78.4 — priced +710, 5 of 10
     high scorer The Warren Ukraine 140.5
     joint: did not hit
     biggest beat: McLovin 139.9 vs 122 projected (+17.9)
     biggest miss: Easy Breece-y 78.4 vs 121.8 projected (-43.4)
-->

Favourites went 3-2 and the Brier score was 0.254, a coin flip. The upset was McLovin, a +280 underdog, beating Jahmyracle on Ice 139.92 to 124.94.

The Warren Ukraine went from the low score in week six to the high score in week seven, 140.48. Easy Breece-y scored 78.4, the low, after projecting 121.8.

## bench

<!--
     Step Brockers left 34.3 — Luther Burden III 23.7, KC Concepcion Jr. 23.2, Dameon Pierce 11.8
     Easy Breece-y left 24.8 — Quinshon Judkins 23.4, Marvin Harrison Jr. 7.6
     Jahmyracle on Ice left 24.1 — Blake Corum 17.1, Kaelon Black 10.9, Carnell Tate 9.9
-->

## card

<!--
     the board spans 224 to 264 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

The board runs from a 224 total to 264. McLovin, tied for the lead at 5-2, plays The Warren Ukraine, the second favourite for the title at +340.

## matchup:9-3

<!-- The Warren Ukraine vs McLovin
     −150 / +110 — 55.8% fair
     spread −4.5, total 252
     projected 128.9 vs 124.5
     last week The Warren Ukraine: 140.5 (projected 132.2, +8.3)
     last week McLovin: 139.9 (projected 122, +17.9)
-->

## matchup:7-8

<!-- Jahmyracle on Ice vs T-Posers
     −610 / +360 — 79.9% fair
     spread −28.0, total 264
     projected 146.9 vs 118.8
     last week Jahmyracle on Ice: 124.9 (projected 145.5, -20.6)
     last week T-Posers: 106.2 (projected 118.4, -12.2)
-->

## matchup:2-4

<!-- Step Brockers vs Skat in LaPorta Potty
     −140 / +105 — 54.5% fair
     spread −3.5, total 241.5
     projected 123.1 vs 119.7
     last week Step Brockers: 110.3 (projected 125.7, -15.4)
     last week Skat in LaPorta Potty: 119.6 (projected 112, +7.6)
-->

## matchup:6-5

<!-- ❄️ vs aruni3
     −125 / −105 — 52% fair
     spread −1.5, total 242.5
     projected 122.7 vs 121.1
     last week ❄️: 127.8 (projected 117.1, +10.7)
     last week aruni3: 111.5 (projected 126.3, -14.8)
-->

## matchup:10-1

<!-- bmilgram vs Easy Breece-y
     −220 / +155 — 63.9% fair
     spread −10.5, total 224
     projected 117.9 vs 107.4
     last week bmilgram: 93.6 (projected 118, -24.4)
     last week Easy Breece-y: 78.4 (projected 121.8, -43.4)
-->

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     Easy Breece-y +210 (25.7%)
     T-Posers +560 (12.1%)
     bmilgram +580 (11.8%)
-->

Easy Breece-y is the +210 favourite to score the low for a second week running. The favourite in this market has not finished last in any of the first seven weeks.

## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: McLovin K Trey Smack 7.4; McLovin DEF Washington Commanders 9.7; ❄️ K Trey Smack 7.4
-->

`,l1=`---
league: loog
week: 9
headline: WEEK 9
byline: The House · Week 9
---

<!-- THE ORDINARY GENTLEMEN · week 9 · seed 1592530902
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     No lore in this book, by design.
     RECEIPTS (committed files, 2026-11-05):
       wk8: 5-0 SU, 4-1 ATS, 2-3 totals, Brier 0.16. Warren Ukraine beat McLovin 154.18–97.08 (57.10, 3rd-largest margin of season).
       McLovin LOW 97.08, priced +950 (8th of 10). Bench 64.5 (Allgeier 36.1, Emmett Johnson 25.3); best 161.58 > week high 154.18.
       Low-score favourite has not finished last in any of weeks 1–8 (wk8 fav Easy Breece-y +210).
       Standings: Step Brockers 6-2 (six straight); Warren Ukraine, McLovin, ❄️ 5-3; Jahmyracle, aruni3, bmilgram 4-4; T-Posers 3-5;
         Easy Breece-y, Skat 2-6. Jahmyracle PF 1116.44, league high.
       MODEL (2026-11-05): rest-of-season now off Sleeper weekly projections wks 10–17. Futures moved partly from that.
       Title: Jahmyracle +175 (26.9) · Step Brockers +410 (14.4) · Warren Ukraine +480 (12.9). -->

## lede

<!--
     biggest edge: T-Posers −430 over McLovin (75.4%, −22.0)
     closest game: Skat in LaPorta Potty vs Easy Breece-y at −120 (50.6%)
     highest total: 261
     last week: The Warren Ukraine 154.2 high, McLovin 97.1 low
     the book went 5-0 on favourites, Brier 0.16
-->

Step Brockers has won six straight and leads the league at 6-2. This week it plays The Warren Ukraine, which is a game behind at 5-3 and scored the week's high last week, 154.18.


## settled

<!--
     favourites 5-0 SU, 4-1 ATS, totals 2-3 over
     Brier 0.16 vs 0.25 for a coin flip; expected 3.1 chalk wins, got 5
     low scorer McLovin 97.1 — priced +950, 8 of 10
     high scorer The Warren Ukraine 154.2
     joint: did not hit
     biggest beat: The Warren Ukraine 154.2 vs 128.9 projected (+25.3)
     biggest miss: McLovin 97.1 vs 124.5 projected (-27.4)
-->

Favourites went 5-0 and the Brier score was 0.16, the book's best week in this league. The Warren Ukraine beat McLovin by 57.10, the third-largest margin of the season.

McLovin scored the low, 97.08, at +950. His bench scored 64.5, with Tyler Allgeier's 36.1 among it. His best lineup was 161.58, which would have been the high score of the week.


## bench

<!--
     McLovin left 64.5 — Tyler Allgeier 36.1, Emmett Johnson 25.3, Wan'Dale Robinson 15.7
     ❄️ left 28.1 — Jordan Love 21.5, Jameson Williams 17
     Skat in LaPorta Potty left 24.5 — Malik Washington 15, Rome Odunze 12.7
-->

## card

<!--
     the board spans 242.5 to 261 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Step Brockers plays The Warren Ukraine. T-Posers is the biggest favourite at −430 over McLovin, and Skat in LaPorta Potty against Easy Breece-y, both 2-6, is the closest game.


## matchup:8-3

<!-- T-Posers vs McLovin
     −430 / +280 — 75.4% fair
     spread −22.0, total 242.5
     projected 132.9 vs 111.2
     last week T-Posers: 130.2 (projected 118.8, +11.4)
     last week McLovin: 97.1 (projected 124.5, -27.4)
-->

## matchup:9-2

<!-- The Warren Ukraine vs Step Brockers
     −170 / +125 — 58.6% fair
     spread −7.0, total 259.5
     projected 134.2 vs 126.8
     last week The Warren Ukraine: 154.2 (projected 128.9, +25.3)
     last week Step Brockers: 127.2 (projected 123.1, +4.1)
-->

## matchup:7-5

<!-- Jahmyracle on Ice vs aruni3
     −240 / +175 — 66% fair
     spread −14.0, total 261
     projected 138.1 vs 124.4
     last week Jahmyracle on Ice: 151.5 (projected 146.9, +4.6)
     last week aruni3: 117.8 (projected 121.1, -3.3)
-->

## matchup:4-1

<!-- Skat in LaPorta Potty vs Easy Breece-y
     −120 / −115 — 50.6% fair
     spread −0.5, total 247.5
     projected 124.4 vs 124.2
     last week Skat in LaPorta Potty: 111.8 (projected 119.7, -7.9)
     last week Easy Breece-y: 114.1 (projected 107.4, +6.7)
-->

## matchup:10-6

<!-- bmilgram vs ❄️
     −165 / +120 — 58.2% fair
     spread −6.5, total 242.5
     projected 125.6 vs 118.5
     last week bmilgram: 124.8 (projected 117.9, +6.9)
     last week ❄️: 121.1 (projected 122.7, -1.6)
-->

## punishment

<!-- LOW SCORER OF THE WEEK — low scorer
     McLovin +220 (24.7%)
     ❄️ +420 (15.4%)
     aruni3 +680 (10.2%)
-->

McLovin is the +220 favourite to score the low. The favourite in this market has not scored the low in any of the first eight weeks.


## lineups

<!--
     highest projected: Jahmyracle on Ice
     forfeited slots: none
     priced off waivers: none
-->

## season

<!-- Jahmyracle +175 · Step Brockers +410 · Warren Ukraine +480. Model change w9. -->

From this week, the house prices every remaining week off Sleeper's weekly projections for that week, not its preseason totals. Some of this week's movement in the futures comes from that change.

Jahmyracle on Ice is the title favourite at +175. It is 4-4 and has scored the most points in the league, 1,116.44.
`,h1=`---
league: nicks
week: 10
headline: SILVER CLOUDS
byline: The House · Week 10
---

<!-- NICK'S SPORTSBOOK · week 10 · seed 1592538958
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-11 PT):
       Book wk9: 5-1 SU, 5-1 ATS, 3-3 totals, Brier 0.19. Only upset: Fonck +200 beat Call 127.56–122.8.
       Hunter (TheHumSack, r12) wk9 LOW 71.74, priced +610 (3rd of 12). Third song (wk3, wk5, wk9). 1-8, playoffs 0.1%.
         Started Ladd McConkey 0, Will Reichard 9 with Cameron Dicker 13 on bench. Best 92.34 > Burnes 87.4 → best lineup = Burnes sings.
       Kobe (A5Kobe, r8) wk9 HIGH 177.78 (+155 fav hit), beat Keeyan by 58.04 at −640. Breece Hall 11.7. 7-2, PF 1356.48 (most; Prozan 1263.64, gap 92.84).
       JOINT "Hunter sings for Kobe" HIT +2400. Only joint hits ever: wk5 +2850 and wk9 +2400, both Hunter/Kobe.
       KARAOKE favourite: 0 for 9 (wk9 fav Fonck +230 scored 127.56 and won).
       Chris (r5) 157.16 beat Burnes 87.4 by 69.76 (−220). Chris 4-5. Caleb Williams on bye (CHI) wk10 → house priced Jared Goff off waivers.
       Oanta (r9) cut Jared Goff Wed 11/11 12:50 AM PT for Konata Mumpfield. Goff now the waiver QB priced for Chris AND Burnes.
       Burnes (r10) QBs: Lamar Jackson (IR) and Malik Willis (IR, added 11/4). 3-6.
       Kunal (r1) beat Oanta 142.04–131.86, 6-3, five straight. Arnst (r4) 5-4, added KC DEF Wed.
       Prozan (r7) Wed 11/11 cut Kamara for Jordan Mason and Gainwell for Corey Kiner.
       Byes wk10: CHI, DEN, PHI, TB. Keeyan priced with 3 waiver slots (Loveland CHI, McLaughlin TB on bye).
       Kobe −770 over Fonck = biggest line this book has ever posted (prior −760 wk5).
       JENSEN (Kunal, 2026-11-11): Jensen Huang sex scandal, may be out as NVIDIA CEO. Jensen of Nick's = Kobe; scandal = THE LOAN (w5 receipts).
         Loan: trade Wed 9/30 5:57 PM PT, Kobe sent Bowers/Nabers/Purdy/J. Warren for Goff/Puka/Kincaid. Commissioner reversal Tue 10/6 6:40 AM PT.
         Goff returned to Oanta, started wk5 (28.94), benched wks 6–9, cut Wed 11/11 12:50 AM PT. Kobe wk5 (first week after reversal) 203.56.
         Since reversal Kobe 3-2 (W wk5, W wk6, L wk7, L wk8, W wk9). Oanta 3-6, bus stop fav +180.
       KARAOKE NIGHT: Thu 2026-11-12, 9 PM, Silver Clouds, after TNF. Fonck can't make it up from San Mateo; pays later.
         Unpicked songs printed as "picker's choice" (Kunal's call). Running order is the house's.
       Title: Kobe +105 (35.7, was +130) · Prozan +220 · Kunal +730. Bus stop: Oanta +180 (29, was +360) · Hunter +330 · Burnes +500. -->

## lede

<!--
     biggest edge: Beriousbeast −770 over Gus’s Balls (82.4%, −31.5)
     closest game: Haircut Haircut 🗣️ vs Return of the Menace at −135 (53.5%)
     highest total: 284
     last week: Beriousbeast 177.8 high, Death By Foriegn War  71.7 low
     the book went 5-1 on favourites, Brier 0.19
-->

**Thursday, November 12. 9 PM. Silver Clouds.** Right after the Thursday game, Nick's finally pays
what it owes. Nine weeks, nine low scorers, and nobody has sung a note. Here's the running order. The
oldest debt goes first.

- 1. **Kunal** (week 1). Kobe picked "Vamp Anthem."
- 2. **Burnes** (week 2). Prozan's pick, revealed at the mic.
- 3. **Hunter** (week 3). Prozan's pick, revealed at the mic.
- 4. **Rohan** (week 4). Oanta picked "Or Nah (Remix)."
- 5. **Hunter** (week 5). Kobe's pick, revealed at the mic.
- 6. **Burnes** (week 6). Keeyan's pick, revealed at the mic.
- 7. **Jacob** (week 8). Kunal's pick, revealed at the mic.
- 8. **Hunter** (week 9). Kobe's pick, revealed at the mic.
- Not appearing: **Fonck** (week 7, Burnes picks). He can't make it up from San Mateo. It goes on his tab.

Set your lineups before you leave the house. The game ends, the singing starts, and nobody is checking
Sleeper from the stage.

**One more thing.** Jensen Huang, the CEO of the most valuable company in the world, is in a sex scandal
and might be out of a job. The league wants to know who the Jensen of Nick's is.

It's Kobe. He's scored **1,356.48** points, 92.84 more than anyone. He's 7-2 and the title favourite at
+105, and this week the house made him **−770**, the biggest line this book has ever posted.

And he's already had his scandal. In week four Kobe lent Oanta Brock Bowers, Malik Nabers, Brock Purdy
and Jaylen Warren for Jared Goff, Puka Nacua and Dalton Kincaid. Oanta called it getting Bowers "for
part of the season." Arnst exposed it, and the commissioner reversed it. The next week Kobe scored
**203.56**.

Every scandal needs someone to take the fall, and it's never the CEO. Oanta is 3-6 and the **+180
favourite for the bus stop.** On Wednesday at 12:50 AM he cut Jared Goff, the quarterback from the loan.
**Kobe kept the company. Oanta's left holding the collateral, and now he's cut that too.**


## settled

<!--
     favourites 5-1 SU, 5-1 ATS, totals 3-3 over
     Brier 0.19 vs 0.25 for a coin flip; expected 3.9 chalk wins, got 5
     low scorer Death By Foriegn War  71.7 — priced +610, 3 of 12
     high scorer Beriousbeast 177.8
     joint: HIT at +2400
     biggest beat: Need Crumbs HMU 157.2 vs 135.1 projected (+22.1)
     biggest miss: Death By Foriegn War  71.7 vs 124.5 projected (-52.8)
-->

**Five and one, Brier 0.19.** The only favourite to lose was Jacob, at −290, to Fonck. Fonck was the
+230 favourite to sing that week. He scored 127.56 instead, and the karaoke favourite is now **0 for 9.**

**Hunter scored 71.74** and sings for the third time this season. He started Ladd McConkey, who scored
zero, and Will Reichard, who scored 9, with Cameron Dicker's 13 on his bench. Hunter has two kickers.
He started the wrong one.

**Chris beat Burnes by 69.76**, the biggest margin of the week, 157.16 to 87.4. Burnes would like it
noted that he wasn't the low. Hunter's best lineup was 92.34, so if Hunter had set it, **Burnes would be
singing a third song.**


## bench

<!--
     Death By Foriegn War  left 20.6 — Cameron Dicker 13, Zach Charbonnet 9.6, Kenyon Sadiq 8.9
     Haircut Haircut 🗣️ left 19.1 — Tyler Shough 19.7, Rome Odunze 16, Caleb Douglas 13
     George Droyd left 17.2 — Tank Dell 20.5, Ryan Flournoy 7.3, Keenan Allen 6.6
-->

Hunter left the most on his bench, 20.6. Rohan left 19.1, including Tyler Shough's 19.7, and lost to
Arnst by 6.54. Rohan's best lineup wins that game.


## card

<!--
     the board spans 236 to 284 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Four teams are on bye: Chicago, Denver, Philadelphia and Tampa. Two seats have no quarterback who
plays this week, and the house priced both of them with **the same one.**


## matchup:7-5

<!-- Need RB HMU vs Need Crumbs HMU
     −140 / +105 — 54.3% fair
     spread −3.5, total 280
     projected 142.7 vs 138.9
     last week Need RB HMU: 121.3 (projected 142.7, -21.4)
     last week Need Crumbs HMU: 157.2 (projected 135.1, +22.1)
-->

Chris scored 157.16 last week. This week his quarterback, Caleb Williams, is on bye, and he doesn't
have another one. The house priced him with **Jared Goff**, the best free agent, whom Oanta cut at 12:50
on Wednesday morning.

Prozan still needs a running back. On Wednesday he cut Alvin Kamara for Jordan Mason and Kenny
Gainwell for Corey Kiner. He's −140.


## matchup:10-9

<!-- George Droyd vs Loan Shark
     −170 / +125 — 58.3% fair
     spread −6.5, total 241.5
     projected 124.9 vs 118.6
     last week George Droyd: 87.4 (projected 123.7, -36.3)
     last week Loan Shark: 131.9 (projected 126.3, +5.6)
-->

Burnes has two quarterbacks, Lamar Jackson and Malik Willis, and **both are on injured reserve.** So
the house priced him with Jared Goff too.

Oanta cut Goff on Wednesday morning. If Burnes has any sense, he picks Goff up and starts him
against the man who cut him. Burnes
is −170, and Oanta is now the **+180 favourite** for the bus stop.


## matchup:12-6

<!-- Death By Foriegn War  vs Comet club?
     −135 / +100 — 53.6% fair
     spread −3.0, total 241
     projected 122.7 vs 119.8
     last week Death By Foriegn War : 71.7 (projected 124.5, -52.8)
     last week Comet club?: 119.7 (projected 126.7, -7.0)
-->

**Hunter is a favourite**, at −135. He's 1-8, he owes three songs, and his playoff chance is 0.1%.
It's because Keeyan's tight end and kicker are on bye, and the house had to fill three of Keeyan's
slots off waivers. The house would remind Hunter that he has two kickers, and to start the good one.


## matchup:4-1

<!-- Need Loan HMU vs Garbers mirror selfie
     −155 / +110 — 56.2% fair
     spread −5.0, total 253
     projected 130 vs 125
     last week Need Loan HMU: 132.1 (projected 133.8, -1.7)
     last week Garbers mirror selfie: 142.0 (projected 132.5, +9.5)
-->

Usual conflict of interest disclosed. Kunal has won five straight and the house still has him as a +110
underdog to Arnst. Arnst picked up the Chiefs defence on Wednesday. For once, he didn't cut anybody
the house had to mention.


## matchup:8-11

<!-- Beriousbeast vs Gus’s Balls
     −770 / +430 — 82.4% fair
     spread −31.5, total 284
     projected 158.4 vs 126.8
     last week Beriousbeast: 177.8 (projected 156.2, +21.6)
     last week Gus’s Balls: 127.6 (projected 113.6, +14.0)
-->

**−770.** Fonck beat the karaoke curse last week and won as a +200 underdog. The house is not
impressed. He also can't make it up from San Mateo on
Thursday, so his week-seven song goes on the tab.


## matchup:2-3

<!-- Haircut Haircut 🗣️ vs Return of the Menace
     −135 / +100 — 53.5% fair
     spread −3.0, total 236
     projected 120.1 vs 117.1
     last week Haircut Haircut 🗣️: 125.5 (projected 132.2, -6.7)
     last week Return of the Menace: 122.8 (projected 128.9, -6.1)
-->

The closest game and the lowest total on the board. Rohan and Jacob are both 4-5, and both owe a song.
They'll sing on Thursday and play each other on Sunday, and the house suggests they hold the trash
talk until after the second one.


## punishment

<!-- KARAOKE — low scorer
     Return of the Menace +400 (16%)
     Loan Shark +490 (13.6%)
     Comet club? +520 (12.9%)
-->

Jacob is the **+400** favourite to sing again. The favourite in this market is 0 for 9. If the curse
holds, Jacob sings once on Thursday and not again.


## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +110 (38.3%)
     Need RB HMU +380 (16.5%)
     Need Crumbs HMU +820 (8.7%)
-->

Kobe is +110 to pick another song. He's picked three so far: Kunal's, and two of Hunter's.


## joint

<!--
     Return of the Menace sings for Beriousbeast — +1400 (6.3%)
     Comet club? sings for Beriousbeast — +1750 (5%)
     Haircut Haircut 🗣️ sings for Beriousbeast — +1750 (5%)
     Loan Shark sings for Beriousbeast — +1750 (5%)
     Death By Foriegn War  sings for Beriousbeast — +2200 (4%)
     George Droyd sings for Beriousbeast — +2700 (3.3%)
-->

Every one of the top six goes through Kobe. Jacob sings for Kobe is the shortest, at **+1400**.


## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: Need Crumbs HMU QB Jared Goff 18.8; Comet club? TE Mike Gesicki 10.4; Comet club? FLEX Juwan Johnson 9.1; Comet club? K Dominic Zvada 8.3; George Droyd QB Jared Goff 18.8; George Droyd RB Zonovan Knight 8.6
-->

## season

<!-- Kobe +105 (was +130) · Prozan +220 · Kunal +730. Bus stop: Oanta +180 (was +360) · Hunter +330 · Burnes +500. -->

**Kobe is +105**, a coin flip away from even money, with Prozan next at +220. Nobody else is shorter
than +700.

The bus stop has a new favourite. **Oanta is +180**, down from +360, after losing to the house and
cutting Jared Goff. Hunter, who is 1-8, is +330. The house has made him a favourite this week, and it
would like that on the record before Sunday.
`,d1=`---
league: nicks
week: 11
headline: THE LOAN, PAID IN FULL
byline: The House · Week 11
panels: top
---

<!-- NICK'S SPORTSBOOK · week 11 · seed 1592546909
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-20 1:56 PM PT, after TNF HOU–IND;
     TNF players priced at their pre-game projections, Kunal's call):
       KARAOKE NIGHT happened Thu 11/12 at Silver Clouds (Kunal). Every debt paid except Fonck's (wk7), who was on a date.
         Rohan was queued for "Or Nah" (Oanta's pick), choked, and paid later that night with "Paris" (Kanye & JAY-Z).
         Fonck now owes "Or Nah" next time. No second date set. Song list otherwise unknown — not printed.
         Two French women at Silver Clouds; nobody from Nick's talked to them (Kunal).
       W7 KARAOKE PROPS (scripts/props/karaoke-nov12.mjs, content/nicks/w7.md:261–265) settle:
         happens Nov 12 Yes −160 WIN · over 3.5 of six Yes +550 WIN · all six Yes +7800 WIN · Burnes clears both Yes +820 WIN
         · Kunal sings "Vamp Anthem" No −140 WIN: Silver Clouds didn't have it; Kunal sang "Wet Dreamz" (J. Cole) (Kunal, 2026-11-20).
       LEDGER NOW: Fonck (wk7, "Or Nah)") · Oanta (wk10, Arnst picks).
       KARAOKE FAVOURITE 0 for 10 (wk10 fav Jacob +400; Oanta sang at +490). Wk11 fav Prozan +200.
       WK10: 6-0 SU, Brier 0.173. Oanta 53.52 = lowest score in Nick's this season (prior low Burnes 67.62 wk6).
         Arnst 210.54 high (+80.5 vs proj), beat Kunal 190.56 by 19.98, total 401.1. Arnst exposed THE LOAN (w5).
         Fonck benched Mahomes 35.42, lost to Kobe 169.16–101.44; best lineup 123.72 still loses.
         Chris lost to Prozan 115.48–97.28 with Skattebo 27.2 and Hampton 17.5 benched; best 134.48 wins.
       THE TRADE Thu 11/19 10:51 AM PT: Kobe (A5Kobe, r8) sends Jayden Daniels, Breece Hall, Alec Pierce (IR), KC Concepcion
         to Oanta (goochsniffer2nd, r9) for Puka Nacua (IR). Puka was in the original Loan (w5: Bowers/Nabers/Purdy/Warren for
         Goff/Puka/Kincaid, reversed Tue 10/6). Oanta then cut Bo Nix 10:59, Singletary 11:00, Vele 11:01.
         Oanta had cut Drake Maye for Bo Nix Wed 11/18 10:18 AM; Kobe added Maye (Out) Fri 11/20 9:52 AM.
         Kobe title +105 (35.7%) → −105 (38.2%). Kobe 8-2 (PF 1525.64), Prozan 8-2. Oanta 3-7, bus stop +195.
       OTHER TRADE Mon 11/16 11:07 PM PT: Prozan sends Garrett Wilson to Chris for Ollie Gordon II.
       Wk11 byes ATL, GB, SEA, CLE: Prozan loses JSN, Christian Watson, Fannin, Kiner → 106.1 projected, +690 to Keeyan.
       Specials: node scripts/props/specials-w11.mjs. Cal de-vigged 45.0% vs Stanford. -->

## lede

<!--
     biggest edge: Comet club? −1800 over Need RB HMU (88.2%, −36.0)
     closest game: Gus’s Balls vs Death By Foriegn War  at −130 (52.3%)
     highest total: 275
     last week: Need Loan HMU 210.5 high, Loan Shark 53.5 low
     the book went 6-0 on favourites, Brier 0.173
-->

**Nick's paid its debts.** Thursday, November 12, Silver Clouds. Kunal, Burnes, Hunter, Jacob and Rohan
were all there, and eight songs from nine weeks got sung in one night.

The oldest debt went first. Kobe had picked "Vamp Anthem" for Kunal in week one. Silver Clouds didn't
have it, so Kunal sang **"Wet Dreamz"** by J. Cole instead. The house accepts the substitution.

Almost. Rohan was queued up for "Or Nah," Oanta's pick from week four. The music started and
Rohan **choked.** He came back later that night and paid with "Paris." The debt's cleared. The song
is not, and it's been reassigned.

**Fonck** wasn't there. He was on a date with his girlfriend. The house would point out that everyone
else was at Silver Clouds, and so were two very attractive French women, and **nobody from Nick's said
a word to either of them.** So the room with the girlfriend went one-for-one, and the room with the
microphone went zero-for-two. Fonck still owes week seven, and his song is now **"Or Nah"**.

Then there's Kobe, who has never needed a karaoke night to make news. In week four he lent Oanta four
players for Puka Nacua, Jared Goff and Dalton Kincaid, and the commissioner reversed it. On Thursday
morning, seven weeks later, he paid for real. **Jayden Daniels, Breece Hall, Alec Pierce and KC Concepcion** went to Oanta. Puka went
to Kobe.

Puka Nacua is on injured reserve. So is Alec Pierce. Kobe sent away a starting running back and a
quarterback he had on his bench for a receiver who can't play this week. The house moved his title price **from +105 to −105** anyway. This
is a playoff trade, and Kobe is 8-2.

Eight minutes after it went through, Oanta cut Bo Nix, whom he'd picked up the day before by cutting
Drake Maye. On Friday morning, Kobe picked up Drake Maye.



## The Specials

<!-- printed by scripts/props/specials-w11.mjs
     outside legs, de-vigged: cal 45.0% · leafs 51.6% · psg 65.9% · raiders 18.1% · panthers 58.0% · commanders 28.6%
     Christopheryu21 61.8% vs goochsniffer2nd 38.2%
     Keeyan99 88.2% vs prozan 11.8%
     arnst 75.9% vs MBurnes 24.1%
     FonckYou 52.3% vs TheHumSack 47.7%
     kdutta 65.2% vs jc199 34.8%
     A5Kobe 63.3% vs rnath499 36.7%
     The Big Game: Cal beats Stanford and Chris beats Oanta: fair 27.8%
     Paris: Rohan beats Kobe and PSG wins at Nice: fair 24.2%
     The Loan III: Oanta beats Chris and Kobe loses to Rohan: fair 14.0%
     Daniels' Revenge: Oanta beats Chris and the Commanders beat Cincinnati on Monday night: fair 10.9%
     Date Night: Fonck beats Hunter and Cal beats Stanford: fair 23.5%
     The Bye-Week Heist: Prozan beats Keeyan and Kobe loses to Rohan: fair 4.3%
     The karaoke curse holds: Prozan, the favourite, doesn't sing: fair 73.7%
     Fonck sings "Or Nah (Remix)" before the playoffs: fair 30.0%
     Someone from Nick's talks to the French girls next time: fair 8.0%
-->

The Big Game is Saturday night in Berkeley, and San Francisco is full of Cal people. Cal is a +115
underdog. PSG kicks off at Nice at 8:15 Saturday morning, so Rohan's parlay is the first one to sweat.

- The Big Game: Cal beats Stanford and Chris beats Oanta: **Yes +230** · **No −350**
- Paris: Rohan beats Kobe and PSG wins at Nice: **Yes +280** · **No −440**
- The Loan III: Oanta beats Chris and Kobe loses to Rohan: **Yes +560** · **No −1200**
- Daniels' Revenge: Oanta beats Chris and the Commanders beat Cincinnati on Monday night: **Yes +750** · **No −2250**
- Date Night: Fonck beats Hunter and Cal beats Stanford: **Yes +300** · **No −460**
- The Bye-Week Heist: Prozan beats Keeyan and Kobe loses to Rohan: **Yes +2050** · **No −2400**
- The karaoke curse holds: Prozan, the favourite, doesn't sing: **Yes −380** · **No +250**
- Fonck sings "Or Nah (Remix)" before the playoffs: **Yes +210** · **No −300**
- Someone from Nick's talks to the French girls next time: **Yes +1050** · **No −2400**

## Nal's AI

<!-- w11 futures sorted by playoff %. Six make it, two byes, four places paid. Sim seeds on wins, then PF. -->

Twenty-five thousand seasons, seeded on wins, then points. Six make the playoffs, and four get paid:

- **Kobe** 10.9-3.1 · playoffs 100% · bye 97.5% · paid 98.9%
- **Prozan** 10.0-4.0 · 100% · bye 74.3% · paid 86.7%
- **Kunal** 8.1-5.9 · 94.7% · paid 55.7%
- **Arnst** 8.4-5.6 · 93.2% · paid 47.3%
- **Keeyan** 7.5-6.5 · 66.1% · paid 35.5%
- **Rohan** 6.8-7.2 · 55.8% · paid 28.4%
- **Chris** 6.4-7.6 · 42.7% · paid 26.0%
- **Fonck** 6.4-7.6 · 20.7% · paid 9.1%
- **Jacob** 5.8-8.2 · 18.7%
- **Burnes** 5.5-8.5 · 6.9%
- **Oanta** 4.3-9.7 · 1.1%
- **Hunter** 3.8-10.2 · 0%

Chris and Fonck are projected for the same record. Chris has twice the playoff chance, because he has
the points. Kobe is 98.9% to get paid, and he traded for a man on injured reserve.

## punishment-settled

The week-seven karaoke props, posted October 22, have settled:

- Karaoke happens on Nov 12: **Yes −160 wins**
- Of the six songs owed, over 3.5 sung: **Yes +550 wins**
- All six cleared on Nov 12: **Yes +7800 wins**
- Burnes clears both of his: **Yes +820 wins**
- Kunal sings "Vamp Anthem" on Nov 12: **No −140 wins.** Silver Clouds didn't have it. He sang "Wet Dreamz."

At **+7800**, the house would like everyone who said this league would never show up to know that it did.


## settled

<!--
     favourites 6-0 SU, 5-1 ATS, totals 2-4 over
     Brier 0.173 vs 0.25 for a coin flip; expected 3.6 chalk wins, got 6
     low scorer Loan Shark 53.5 — priced +490, 2 of 12
     high scorer Need Loan HMU 210.5
     biggest beat: Need Loan HMU 210.5 vs 130 projected (+80.5)
     biggest miss: Loan Shark 53.5 vs 118.6 projected (-65.1)
-->

**Six and oh, Brier 0.173.** Every favourite won.

**Oanta scored 53.52**, the lowest score in Nick's this season. He sings, and **Arnst picks the song.**
Arnst is the one who exposed the loan in week four. The house can't think of a better DJ.

Arnst scored **210.54**, 80.5 over his projection, and beat Kunal by 19.98. Kunal scored 190.56 and
lost. The karaoke favourite, Jacob at +400, didn't sing. The favourite in that market is now **0 for 10.**


## bench

<!--
     Need Crumbs HMU left 37.2 — Cam Skattebo 27.2, Omarion Hampton 17.5
     Need RB HMU left 25.9 — Garrett Wilson 15.6, Aaron Jones Sr. 12.5, Dylan Sampson 7.7
     Gus’s Balls left 22.3 — Patrick Mahomes 35.4, Justice Hill 8.8, Tyjae Spears 3.8
-->

Chris left **37.2** on his bench, with Cam Skattebo's 27.2 and Omarion Hampton's 17.5, and lost to Prozan
by 18.2. His best lineup wins.

Fonck skipped karaoke for a date on Thursday, and on Sunday he benched **Patrick Mahomes, who scored
35.42.** He lost by 67.72, so Mahomes wouldn't have saved him. It's still a big week to be away from
the group chat.


## card

<!--
     the board spans 224.5 to 275 on totals
-->

Atlanta, Green Bay, Seattle and Cleveland are on bye, and Prozan, who's 8-2, is a **+690** underdog.


## matchup:5-9

<!-- Need Crumbs HMU vs Loan Shark
     −200 / +145 — 61.8% fair
     spread −9.0, total 235
     projected 122.4 vs 113.9
-->

Oanta's starting **Jayden Daniels** and Breece Hall, who were Kobe's until Thursday morning. Chris is
still −200. He traded Ollie Gordon to Prozan for Garrett Wilson on Monday. The Big Game parlay needs
Chris and Cal both, at +230.


## matchup:6-7

<!-- Comet club? vs Need RB HMU
     −1800 / +690 — 88.2% fair
     spread −36.0, total 247.5
     projected 142.8 vs 106.1
-->

Prozan is 8-2 and a **+690** underdog. Jaxon Smith-Njigba, Christian Watson and Harold Fannin are on bye,
and the house had to price his tight end off waivers. He's also the +200 favourite to sing, and the
favourite in that market has never sung.


## matchup:8-2

<!-- Beriousbeast vs Haircut Haircut 🗣️
     −210 / +155 — 63.3% fair
     spread −11.5, total 275
     projected 143.9 vs 132.2
-->

The highest total on the board. Kobe traded away four players and still starts Brock Purdy, Jahmyr
Gibbs, CeeDee Lamb and Brock Bowers. Kobe's −210 over Rohan, who is now debt-free and singing "Paris"
in the shower.


## matchup:4-10

<!-- Need Loan HMU vs George Droyd
     −440 / +290 — 75.9% fair
     spread −23.0, total 267
     projected 145.7 vs 123
-->

Arnst scored 210.54 and picks Oanta's song. Burnes cleared both of his songs on Thursday, at +820, and
he's +290 here.


## matchup:1-3

<!-- Garbers mirror selfie vs Return of the Menace
     −230 / +165 — 65.2% fair
     spread −12.5, total 271
     projected 142.8 vs 129.8
-->

Usual conflict of interest disclosed. Kunal scored 190.56 last week and lost. He's −230 over Jacob,
who sang and has a clean slate.


## matchup:11-12

<!-- Gus’s Balls vs Death By Foriegn War
     −130 / −105 — 52.3% fair
     spread −1.5, total 224.5
     projected 113.9 vs 112.3
-->

The closest game and the lowest total on the board. Fonck is −130. The house would like him to start
Mahomes.


## punishment

<!-- KARAOKE — low scorer
     Need RB HMU +200 (26.3%)
     Death By Foriegn War  +370 (17.1%)
     Loan Shark +440 (14.9%)
-->

Prozan is the **+200** favourite to sing, the shortest price this market has posted all season. It's
also 0 for 10.


## punishment-paired

<!-- SONG SELECT — high scorer
     Need Loan HMU +300 (19.9%)
     Beriousbeast +310 (19.3%)
     Comet club? +380 (16.8%)
-->

Arnst is +300 to pick again.


## joint

<!--
     Need RB HMU sings for Beriousbeast — +1750 (5%)
     Need RB HMU sings for Need Loan HMU — +1800 (4.9%)
-->


## lineups

<!--
     highest projected: Need Loan HMU
     priced off waivers: Return of the Menace DEF Dallas Cowboys 7.2; Need Crumbs HMU K Drew Stevens 8.2; Need RB HMU TE Chig Okonkwo 10.3
-->


## season

<!-- Kobe −105 (was +105) · Prozan +270 (was +220) · Kunal +540 (was +730).
     Bus stop: Oanta +195 (was +180) · Hunter +320 · Fonck +430 (was +690). -->

**Kobe is −105**, the first odds-on title price this book has posted, the week he traded for a man on
injured reserve. Prozan is +270 and Kunal +540.

**The bus stop:** Oanta is still the favourite at +195. He now has Kobe's Jayden Daniels. Fonck came in
from +690 to +430.
`,u1=`---
league: nicks
week: 12
headline: PROZAN.AI
byline: The House · Week 12
panels: top
---

<!-- NICK'S SPORTSBOOK · week 12
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-25 7:38 PM PT, during Wed GB@LAR;
     GB/LAR players priced at their pre-game projections, Kunal's call):
       RECORDS thru wk11 (PF): Kobe 9-2 (1653.14) · Prozan 8-3 (1468.36) · Arnst 7-4 (1472.26) · Kunal 6-5 (1500.64)
         · Keeyan 6-5 (1303.46) · Fonck 6-5 (1182.98) · Jacob 5-6 (1391.86) · Rohan 5-6 (1383.88) · Chris 4-7 (1325.70)
         · Oanta 4-7 (1302.04) · Burnes 4-7 (1247.86) · Hunter 2-9 (1088.52).
         PF rank: Kobe, Kunal, Arnst, Prozan. Arnst leads Prozan by 3.90.
       PROZAN.AI TIER LIST (Prozan, made with Claude; Kunal): Title Favorites Kobe, "Perc Thuggins" (= Prozan's current Sleeper name:
         Perc Thuggins wk1–5, Need RB HMU wk6–11, changed back; renames timeline since 12) · Real Chance Arnst, Kunal, Keeyan · Playoff Contention Fonck, Rohan, Jacob · Outside Chris
         · Carson Wentz tier (joke, no seat) + Fonck honorary · Toiletbowl Hunter, Oanta, Burnes.
         House playoff % w12: Kobe 100, Prozan 100, Arnst 99.1, Kunal 92.5, Keeyan 78.9, Rohan 41.8, Jacob 35.7, Fonck 29.2,
         Chris 16.0, Burnes 4.2, Oanta 2.6, Hunter 0 → tiers match the house order exactly.
         Arnst: "4th most points in the league is a favorite? 🤣 Prozan AI smoking crack".
       TRADES (deadline = wk11, closed):
         Thu 11/19 Kobe → Oanta: Daniels, Breece Hall, Pierce, Concepcion for Puka (covered w11). Puka now IR, knee MCL sprain;
           ros-w11 had Puka 16.8/wk, ros-w12 has him at nothing. Kobe won wk11 127.50–105.38 and title went −105 → +105.
         Mon 11/23 4:24 PM Oanta → Prozan: Kyren Williams for Drake London + Aaron Jones Sr.
           ROS/wk: London 17.1, Jones 10.4, Kyren 14.6. Prozan ROS 147.0 → 141.4; Oanta 118.1 → 121.1 (not all of it the trade).
         Arnst: "Mike you’re back on the naughty list after that trade". ASSUMED Mike = Oanta (made both trades) — confirm.
         Jensen Huang (Kunal): fired, back within a week. Used only as that.
       RODGERS: on Chris's bench (r5). Kunal says released; Sleeper still lists him PIT / Active at the pull.
       WK11: favs 4-2, Brier 0.207. Upsets: Oanta 121.16 over Chris 98.94 (+145); Jacob 154.80 over Kunal 132.70 (+165).
         Low Hunter 78.90 (+370, 2nd of 12) sings; high Arnst 176.26 (+300 fav) picks. Joint Hunter-for-Arnst hit at +2500.
         Arnst also wk10 high (210.54) → picks for Oanta (wk10) and Hunter (wk11). Fonck still owes "Or Nah" (wk7).
         Karaoke favourite now 0 for 11 (wk11 fav Prozan +200 scored 89.24; Fonck 89.06).
       FUTURES w11 → w12 title: Kobe −105 → +105 · Prozan +270 → +310 · Kunal +540 → +520 · Arnst +830 → +570 · Keeyan +980 → +710
         · Chris +980 → +2350 (playoffs 42.7 → 16.0). Bus stop: Oanta +195 → +220 · Hunter +320 → +270 · Burnes +470 → +410 · Fonck +430 → +570.
       Specials: node scripts/props/specials-w12.mjs. -->

## lede

<!--
     biggest edge: Perc Thuggins −1200 over Gus’s Balls (85.8%, −33.0)
     closest game: Beriousbeast vs Garbers mirror selfie at −155 (56.5%)
     highest total: 293
     last week: Need Loan HMU 176.3 high, Death By Foriegn War  78.9 low
     the book went 4-2 on favourites, Brier 0.207
-->

Noah Prozan founded an AI consultancy. This week the consultancy delivered. Prozan had Claude build a tier list
of the league:

- **Title Favorites:** Beriousbeast, Perc Thuggins
- **Real Chance to Win It:** Need Loan HMU, Garbers mirror selfie, Comet club?
- **Playoff Contention:** Gus's Balls, Haircut Haircut, Return of the Menace
- **Outside Looking In:** Need Crumbs HMU
- **Carson Wentz Tier:** Carson Wentz (2017 MVP votes), Gus's Balls (honorary member)
- **Toiletbowl:** Death by Foriegn War, Loan Shark, George Droyd

Arnst reviewed the work:

> "4th most points in the league is a favorite? 🤣 Prozan AI smoking crack"

The house checked. Arnst has a point — Prozan has scored 1,468.36 points, fourth in the league, and the man
just ahead of him in third is Arnst, by 3.90. Then the house ran its own twenty-five thousand seasons and
sorted the league by playoff chance. **It matches Prozan.AI tier for tier.** Kobe and Prozan at 100%. Arnst,
Kunal and Keeyan next. Rohan, Jacob and Fonck in the middle. Chris at 16.0%. Hunter, Oanta and Burnes at the
bottom. Prozan is 8-3 and the house's second favourite at **+310**. Arnst is +570.

So the Prozan AI is smoking the same thing the house is. The house will take that.

Arnst had a second review this week:

> "Mike you’re back on the naughty list after that trade"

On Monday, Oanta sent Kyren Williams to Prozan for Drake London and Aaron Jones. That is the second time in
five days Oanta has done business with a Title Favorite. Last Thursday he sent Puka Nacua to Kobe. Jensen
Huang was out of a job for a week and got it back. So did Oanta. His job is the naughty list.

The house would like to defend him, a little. Its rest-of-season projections have London at 17.1 a
week, Jones at 10.4, and Kyren at 14.6. Prozan's team projection fell from 147.0 a week to **141.4**.
Oanta's rose from 118.1 to **121.1**. Not all of that is the trade, but on paper Oanta got the points. He
plays Arnst on Sunday, and he's +155.

## The Specials

<!-- printed by scripts/props/specials-w12.mjs
     Keeyan99 56.7% vs Christopheryu21 43.3%
     arnst 63.5% vs goochsniffer2nd 36.5%
     prozan 85.8% vs FonckYou 14.2%
     MBurnes 57.7% vs jc199 42.3%
     rnath499 60% vs TheHumSack 40.0%
     A5Kobe 56.5% vs kdutta 43.5%
     THANKSGIVING (KC BUF PHI DAL CHI DET), sheet-lineup starters, 50000 sims:
       jc199 66.9 proj · most 47.1% · Dak Prescott 19.6, Javonte Williams 18.7, Amon-Ra St. Brown 21, Tyler Bass 7.6
       MBurnes 59.3 proj · most 25.8% · Jared Goff 20.2, Saquon Barkley 15.4, Jameson Williams 13.6, DJ Moore 10.1
       A5Kobe 45.2 proj · most 7.4% · Jahmyr Gibbs 26, CeeDee Lamb 19.2
       kdutta 45.2 proj · most 6.6% · James Cook III 17.3, George Pickens 14.1, DeVonta Smith 13.8
       FonckYou 45.6 proj · most 5.1% · Josh Allen 20.2, Dallas Goedert 10.5, Brandon Aubrey 9, Buffalo Bills 5.9
       Keeyan99 43.3 proj · most 5.0% · D'Andre Swift 14.8, Luther Burden III 16.2, Colston Loveland 12.3
       arnst 40.0 proj · most 3.0% · Emmett Johnson 18.6, Rashee Rice 11.9, Travis Kelce 9.5
       Christopheryu21 20.8 (Caleb Williams) · rnath499 12.8 · goochsniffer2nd 12.8 · prozan 8.3 (Jake Bates only) · TheHumSack 0 (nobody)
     Prozan.AI's Title Favorites: Kobe or Prozan wins the title: fair 55.6%
     Prozan.AI's Toiletbowl: Hunter, Oanta and Burnes all miss the playoffs: fair 93.3%
     Smoking crack: Arnst is still ahead of Prozan on points after Sunday: fair 41.4%
     The Naughty List: Oanta beats Arnst: fair 36.5%
     The Kyren Dividend: Prozan outscores Oanta, who sold him Kyren: fair 75.4%
     The karaoke curse holds: Fonck, the favourite, doesn't sing: fair 71.8%
     Gus's Balls makes the playoffs, honouring both of his tiers: fair 29.2%
     Puka Nacua plays a snap for Kobe before the playoffs: fair 20.0% (house judgment)
     Aaron Rodgers, on Chris's bench, throws another NFL pass this season: fair 25.0% (house judgment)
     The Comeback: Kunal beats Kobe: fair 43.5%
-->

Thanksgiving is Thursday: Chiefs at Bills, Eagles at Cowboys, Bears at Lions. Green Bay and the Rams played
Wednesday, and that doesn't count. **Turkey Day** is the most points from starters in those three games, in
the house's lineups:

- Jacob: **−145**
- Burnes: **+210**
- Kobe: **+990**
- Kunal: **+1100**
- Fonck: **+1450**
- Keeyan: **+1500**
- Arnst: **+2550**

Hunter starts nobody on Thursday. Prozan, Title Favorite, has his kicker.

**The Prozan.AI board.** Every price is fair odds times the house margin. Legs are independent.

- Prozan.AI's Title Favorites: Kobe or Prozan wins the title: **Yes −150** · **No +110**
- Prozan.AI's Toiletbowl: Hunter, Oanta and Burnes all miss the playoffs: **Yes −2400** · **No +1300**
- Smoking crack: Arnst is still ahead of Prozan on points after Sunday: **Yes +125** · **No −170**
- The Naughty List: Oanta beats Arnst: **Yes +155** · **No −220**
- The Kyren Dividend: Prozan outscores Oanta, who sold him Kyren: **Yes −430** · **No +280**
- Gus's Balls makes the playoffs, honouring both of his tiers: **Yes +220** · **No −320**
- The karaoke curse holds: Fonck, the favourite, doesn't sing: **Yes −340** · **No +230**
- Puka Nacua plays a snap for Kobe before the playoffs: **Yes +370** · **No −610**
- Aaron Rodgers, on Chris's bench, throws another NFL pass this season: **Yes +270** · **No −420**
- The Comeback: Kunal beats Kobe: **Yes +115** · **No −155**

Aaron Rodgers has been released, and he's still on Chris's bench.

## The Deadline Desk

<!-- Sleeper trade_deadline 11: closed. -->

The deadline closed last week. Two trades moved the board:

- **Thu:** Kobe sends Jayden Daniels, Breece Hall, Alec Pierce and KC Concepcion to Oanta for Puka Nacua.
- **Mon:** Oanta sends Kyren Williams to Prozan for Drake London and Aaron Jones.

**Kobe won on Sunday and his price got worse.** Last week the house expected Puka back for the stretch.
He has a sprained MCL, and the house now projects him for nothing the rest of the season. Kobe went from
**−105 to +105.** He's still the favourite, and the only one in the league under +300.

**Prozan** got Kyren and drifted from +270 to **+310**, partly because he lost to Keeyan by 30.32.

**Arnst** came in from +830 to **+570** without making a trade. He scored the high again, and he has opinions.

## settled

<!--
     favourites 4-2 SU, 3-3 ATS, totals 2-4 over
     Brier 0.207 vs 0.25 for a coin flip; expected 4.1 chalk wins, got 4
     low scorer Death By Foriegn War  78.9 — priced +370, 2 of 12
     high scorer Need Loan HMU 176.3
     joint: HIT at +2500
     biggest beat: Need Loan HMU 176.3 vs 145.7 projected (+30.6)
     biggest miss: Death By Foriegn War  78.9 vs 112.3 projected (-33.4)
-->

**Four and two, Brier 0.207.** Oanta beat Chris as a +145 dog, and Jacob beat Kunal as a +165 dog.

**Hunter scored 78.90** and sings. **Arnst scored 176.26** and picks the song, so the joint hit at
**+2500**. Arnst has now scored the high two weeks running, 210.54 and then 176.26, and he picks the songs
for both Oanta and Hunter. The karaoke favourite is **0 for 11**. Prozan was +200 last week and finished
third from the bottom.

## Last Week's Specials

- The Big Game: Cal and Chris beats Oanta: **No wins.** Both lost.
- Paris: Rohan and PSG: **No wins.** Rohan lost.
- The Loan III: Oanta beats Chris and Kobe loses: **No wins.** Oanta held up his end.
- Daniels' Revenge: Oanta beats Chris and the Commanders beat Cincinnati: **Yes +750 wins.** Oanta on Sunday, Washington on Monday night. The only long shot on the board that cashed.
- Date Night: Fonck beats Hunter and Cal wins: **No wins.** Fonck held up his end.
- The Bye-Week Heist: **No wins.**
- The karaoke curse holds: Prozan doesn't sing: **Yes −380 wins.**
- Fonck sings "Or Nah" before the playoffs, and someone talks to the French girls: **still open.**

## bench

<!--
     Haircut Haircut 🗣️ left 16.5 — Chicago Bears 17, Rome Odunze 8.5
     Return of the Menace left 12 — Xavier Worthy 11.8, Darren Waller 7.2
     Beriousbeast left 11.5 — T.J. Hockenson 11.5
-->

Rohan left 16.5 on the bench, with the Bears defence's 17 sitting on it, and lost to Kobe by 22.12. It was a quiet
week on the bench. Nobody benched Mahomes.

## card

<!--
     the board spans 255.5 to 293 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

The Title Favorites against the Real Chance to Win It is the highest total on the board, and the closest
game. The Toiletbowl plays the Naughty List's accuser.

## matchup:6-5

<!-- Comet club? vs Need Crumbs HMU
     −155 / +115 — 56.7% fair
     spread −5.5, total 267.5
     projected 137.2 vs 131.7
     last week Comet club?: 119.6 (projected 142.8, -23.2)
     last week Need Crumbs HMU: 98.9 (projected 122.4, -23.5)
-->

Chris went from 42.7% to **16.0%** to make the playoffs last week, and Prozan.AI had already put him on the
outside. He's +115, with Aaron Rodgers on his bench.

## matchup:4-9

<!-- Need Loan HMU vs Loan Shark
     −210 / +155 — 63.5% fair
     spread −11.0, total 257.5
     projected 135.1 vs 123.5
     last week Need Loan HMU: 176.3 (projected 145.7, +30.6)
     last week Loan Shark: 121.2 (projected 113.9, +7.3)
-->

**The Naughty List.** Arnst put Oanta back on it. Now he plays him. Arnst is −210, picks two karaoke songs,
and is +125 to still have more points than Prozan on Monday.

## matchup:7-11

<!-- Perc Thuggins vs Gus’s Balls
     −1200 / +550 — 85.8% fair
     spread −33.0, total 257
     projected 146.1 vs 112.3
     last week Perc Thuggins: 89.2 (projected 106.1, -16.9)
     last week Gus’s Balls: 89.1 (projected 113.9, -24.8)
-->

**Title Favorite against the only man in two tiers.** Prozan is −1200 with Kyren. Fonck is +550, the
+185 karaoke favourite, and still owes "Or Nah" from week seven.

## matchup:10-3

<!-- George Droyd vs Return of the Menace
     −165 / +120 — 57.7% fair
     spread −6.0, total 256.5
     projected 131.7 vs 125.6
     last week George Droyd: 122.4 (projected 123, -0.6)
     last week Return of the Menace: 154.8 (projected 129.8, +25)
-->

The Turkey Day final. Jacob is the −145 favourite to win Thanksgiving and Burnes is +210, so this game is
half over by Thursday night. Burnes is −165 for the rest of it. Prozan.AI has him in the Toiletbowl.

## matchup:2-12

<!-- Haircut Haircut 🗣️ vs Death By Foriegn War 
     −180 / +130 — 60% fair
     spread −8.0, total 255.5
     projected 132.5 vs 124.6
     last week Haircut Haircut 🗣️: 105.4 (projected 132.2, -26.8)
     last week Death By Foriegn War : 78.9 (projected 112.3, -33.4)
-->

Hunter owes Arnst a song and starts nobody on Thanksgiving. Rohan is −180 and dropped from 55.8% to 41.8%
to make the playoffs last week.

## matchup:8-1

<!-- Beriousbeast vs Garbers mirror selfie
     −155 / +115 — 56.5% fair
     spread −6.0, total 293
     projected 150.3 vs 144.7
     last week Beriousbeast: 127.5 (projected 143.9, -16.4)
     last week Garbers mirror selfie: 132.7 (projected 142.8, -10.1)
-->

Kobe against the commissioner, 293 on the total. Kunal is +115. Usual conflict of interest disclosed.

## punishment

<!-- KARAOKE — low scorer
     Gus’s Balls +185 (28.2%)
     Loan Shark +550 (12.4%)
     Death By Foriegn War  +560 (12%)
-->

**Fonck is the +185 favourite** to sing next. The favourite is 0 for 11. Fonck already owes one.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +260 (22.3%)
     Perc Thuggins +390 (16.4%)
     Garbers mirror selfie +430 (15%)
-->

## joint

<!--
     Gus’s Balls sings for Beriousbeast — +1450 (5.9%)
     Gus’s Balls sings for Perc Thuggins — +1900 (4.6%)
     Gus’s Balls sings for Garbers mirror selfie — +2100 (4.2%)
     Gus’s Balls sings for Comet club? — +3200 (2.9%)
     Loan Shark sings for Beriousbeast — +3200 (2.8%)
     Death By Foriegn War  sings for Beriousbeast — +3400 (2.7%)
-->

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: none
-->

## season

<!-- Kobe +105 (was −105) · Prozan +310 (was +270) · Kunal +520 (was +540) · Arnst +570 (was +830) · Keeyan +710 (was +980) · Chris +2350 (was +980).
     Bus stop: Oanta +220 (was +195) · Hunter +270 (was +320) · Burnes +410 (was +470) · Fonck +570 (was +430). -->

**Kobe is +105**, back on the plus side because of a knee he traded for. Prozan is +310, Kunal +520 and
Arnst +570. Chris went from +980 to **+2350**.

**The bus stop:** Oanta is +220 and Hunter has closed to +270. The whole Toiletbowl tier is in the top three.
`,c1=`---
league: nicks
week: 13
headline: THE ROAD TO BUS STOP
byline: The House · Week 13
panels: top
---

<!-- NICK'S SPORTSBOOK · week 13 · seed 1592561723
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-02):
       RECORDS thru wk12 (PF): Kobe 10-2 (1831.46) · Prozan 9-3 (1624.18) · Arnst 8-4 (1633.60) · Keeyan 7-5 (1451.32)
         · Kunal 6-6 (1657.78) · Jacob 6-6 (1550.60) · Fonck 6-6 (1292.32) · Rohan 5-7 (1504.70) · Chris 4-8 (1449.00)
         · Oanta 4-8 (1423.04) · Burnes 4-8 (1363.18) · Hunter 3-9 (1219.06). Arnst now leads Prozan on PF by 9.42.
       SCHEDULE: wk13 Arnst–Chris (4-5), Keeyan–Fonck (6-11), Oanta–Jacob (9-3), Prozan–Rohan (7-2), Kobe–Burnes (8-10), Kunal–Hunter (1-12).
         wk14 (Sleeper GET matchups/14): 5-11, 3-4, 2-6, 8-9, 1-7, 10-12 → Burnes vs Hunter, Oanta vs Kobe, Chris vs Fonck.
       BUS STOP MECHANICS (Kunal, 2026-12-02): last place is the loser of Sleeper's TOILET BOWL. All six non-playoff seats are in it,
         it runs in reverse (11 and 12 seeds bye, losers advance), and the final's loser goes to Bus Stop. A 7 seed has to lose
         three straight. Through week 12 the sim modelled a winners-advance ladder instead, which made seeds 7–8 safe: wrong.
         Fixed from week 13 (TOILET_BOWL_SINCE_WEEK, build-book.mjs); weeks 1–12 keep their posted prices (frozen).
         First draft of this file used the wrong rule ("only seeds 9–12 can finish last"); Kunal caught it before posting.
         Toilet bowl = 100 − sheet playoffs: Hunter/Burnes 100 · Oanta 99.9 · Chris 98.8 · Rohan 91.7 · Fonck 75.0 · Jacob 27.2
         · Keeyan 4.5 · Kunal 2.9 · Arnst/Prozan/Kobe 0.
       WK12: favs 4-2, Brier 0.204. Upsets: Jacob 158.74 over Burnes 115.32 (+120); Hunter 130.54 over Rohan 120.82 (+130).
         Low Fonck 109.34 (+185, the favourite) sings; high Kobe 178.32 (+260 fav) picks. Joint Fonck-for-Kobe hit at +1450.
         Karaoke favourite was 0 for 11 → now 1 for 12. Fonck owes "Or Nah" (wk7) + Kobe's pick (wk12).
         Fonck left 23.02 on the bench (Justice Hill 14.5, Hunter Henry 8.8, Mahomes 7.16).
         Kobe beat Kunal 178.32–157.14. Arnst beat Oanta 161.34–121.00. Prozan beat Fonck 155.82–109.34.
       THANKSGIVING (actual starters): Jacob 98.74 (the −145 fav; Dak 26.54, Javonte 33.3, St. Brown 21.6, Shakir 6.3, Bass 11) · Kunal 74.20 · Kobe 68.60.
       FUTURES w12 → w13 (board): title Kobe +105 → −130 · Prozan +310 → +310 · Kunal +520 → +420 · Arnst +570 → +660 · Keeyan +710 → +1050 · Jacob → +1850.
         Playoffs: Jacob 35.7 → 72.8 · Keeyan 78.9 → 95.5 · Kunal 92.5 → 97.1 · Rohan 41.8 → 8.3 · Fonck 29.2 → 25.0 · Chris 16.0 → 1.2.
         Bus stop w13 (toilet bowl): Hunter +270 · Oanta +290 · Fonck +440 · Burnes +450 · Rohan +600 · Chris +920 · Jacob +1700
           · Keeyan +13000 · Kunal +41000. Not compared with w12: w12 was priced on the wrong bracket.
       LORE (Kunal, 2026-12-02): quiet week, it was Thanksgiving. Cal: worst season of all time, Lupoi one and done; Rodgers rough exit.
         Rodgers no longer rostered in Nick's (absent from the 2026-12-03 rostered-players file; was Chris's bench).
         Burger King Peanuts Pack w/ free Snoopy beanie: sent in the SF group chat for Jake Scigliano, NOT in the league, friend,
         fellow Cal DKE. Kunal: "it should be known". Used as an aside only, no market.
       Puka Nacua: still IR (players 2026-12-03).
       Specials: node scripts/props/specials-w13.mjs. -->

## lede

<!--
     biggest edge: Garbers mirror selfie −1450 over Death By Foriegn War  (87.1%, −35.5)
     closest game: Need Loan HMU vs Need Crumbs HMU at −140 (54.1%)
     highest total: 257.5
     last week: Beriousbeast 178.3 high, Gus’s Balls 109.3 low
     the book went 4-2 on favourites, Brier 0.204
-->

It was Thanksgiving. People saw their families. The house saw the standings.

First, the alma mater. Cal just had the worst football season of all time, Tosh Lupoi is one and done, and
Aaron Rodgers had a rough exit from his own team. Rodgers is also off Chris's bench now. Nobody in this league
has him, which makes it unanimous.

Burger King is selling a Peanuts Pack, and it comes with a free Snoopy beanie.

Now, **the Road to Bus Stop.** Two weeks left. Last place spends a day at Bus Stop, open to close, and last
place is the loser of the **toilet bowl.** Everyone who misses the playoffs is in it. It runs upside down:
the 11 and 12 seeds get byes, which only keeps them in the losers' bracket longer, and the loser of every
game moves on. A 7 seed can still get there. He just has to lose three straight.

The house has a confession. Until this week it had the toilet bowl the right way up, losers going home
and winners moving on, which made the 7 and 8 seeds safe. Every Bus Stop price through week 12 was posted
on that bracket. Those sheets stay as they were posted, wrong, and the house wears it. This week it's fixed.

The whole league, by chance of landing in the toilet bowl, with each man's price to go to Bus Stop:

- Hunter: **100%** in the bowl · Bus Stop **+270**
- Oanta: **99.9%** · **+290**
- Burnes: **100%** · **+450**
- Chris: **98.8%** · **+920**
- Rohan: **91.7%** · **+600**
- Fonck: **75.0%** · **+440**
- Jacob: **27.2%** · **+1700**
- Keeyan: **4.5%** · **+13000**
- Kunal: **2.9%** · **+41000**
- Arnst: **0%** · off the board
- Prozan: **0%** · off the board
- Kobe: **0%** · off the board

Hunter, Oanta and Burnes, Prozan.AI's Toiletbowl tier, are the top three. The surprise is Fonck. He's a
75% shot to miss the playoffs, he projects 117.1 this week, and he's **+440**, ahead of Burnes. And in week 14
**Burnes plays Hunter.**

## The Specials

<!-- printed by scripts/props/specials-w13.mjs (50000 sims, seed 1313; toilet bowl via season.mjs playToiletBowl)
     The Bus Stop Bowl, week 14: Burnes beats Hunter: fair 55.8%
     Jacob ends up in the toilet bowl: fair 26.1%
     Fonck ends up in the toilet bowl: fair 75.8%
     Fonck, who just broke the karaoke curse, goes to Bus Stop: fair 15.5% (sheet)
     Prozan.AI was right: the bus stop is Hunter, Oanta or Burnes: fair 65.3%
     Week 14, Oanta beats Kobe, who sent him Daniels for Puka: fair 10.7%
-->

**The Road to Bus Stop.** Every price is fair odds times the house margin.

- The Bus Stop Bowl, week 14: Burnes beats Hunter: **Yes −150** · **No +110**
- Jacob ends up in the toilet bowl: **Yes +260** · **No −390**
- Fonck ends up in the toilet bowl: **Yes −440** · **No +280**
- Fonck, who just broke the karaoke curse, goes to Bus Stop: **Yes +500** · **No −990**
- Prozan.AI was right: the bus stop is Hunter, Oanta or Burnes: **Yes −240** · **No +170**
- Week 14, Oanta beats Kobe, who sent him Daniels for Puka: **Yes +770** · **No −2350**

## settled

<!--
     favourites 4-2 SU, 4-2 ATS, totals 5-1 over
     Brier 0.204 vs 0.25 for a coin flip; expected 3.8 chalk wins, got 4
     low scorer Gus’s Balls 109.3 — priced +185, 1 of 12
     high scorer Beriousbeast 178.3
     joint: HIT at +1450
     biggest beat: Return of the Menace 158.7 vs 125.6 projected (+33.1)
     biggest miss: George Droyd 115.3 vs 131.7 projected (-16.4)
-->

**Four and two, Brier 0.204.** Jacob beat Burnes as a +120 dog, and Hunter beat Rohan as a +130 dog.

**The curse is broken.** The karaoke favourite was 0 for 11. Fonck was the +185 favourite, and **Fonck
scored 109.34.** Kobe scored the high, 178.32, and picks the song, so the joint hit at **+1450**. Fonck
now owes two songs: "Or Nah" from week seven, and whatever Kobe picks.

**Jacob** went from 35.7% to **72.8%** to make the playoffs. **Rohan** went from 41.8% to **8.3%**.

## Last Week's Specials

- Turkey Day: **Jacob −145 wins.** 98.74 off Thursday alone. Then he finished the job on Burnes.
- Smoking crack: Arnst is still ahead of Prozan on points: **Yes +125 wins.** By 9.42 now.
- The Kyren Dividend: Prozan outscores Oanta: **Yes −430 wins.**
- The Naughty List: Oanta beats Arnst: **No wins.** Arnst by 40.34.
- The karaoke curse holds: **No +230 wins.** Fonck sang.
- The Comeback: Kunal beats Kobe: **No wins.**
- Prozan.AI's Title Favorites, the Toiletbowl, Gus's Balls makes the playoffs, Puka, and Rodgers: **still open.**
- Fonck sings "Or Nah" before the playoffs, and someone talks to the French girls: **still open.** He owes two now.

## bench

<!--
     Gus’s Balls left 23.0 — Justice Hill 14.5, Hunter Henry 8.8, Patrick Mahomes 7.2
     Need Loan HMU left 13.5 — Deebo Samuel Sr. 16.9, Josh Cameron 10.8
     Haircut Haircut 🗣️ left 11.3 — Caleb Douglas 7.9, Austin Ekeler 5.9
-->

Fonck left 23.02 on the bench and sang. His best lineup scores 132.36, which is still nowhere near Prozan's
155.82. The bench didn't cost him the game, just the curse.

## card

<!--
     the board spans 240.5 to 257.5 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Of the seven men with a real shot at the toilet bowl, Oanta is the only one favoured this week. Hunter plays the house.

## matchup:1-12

<!-- Garbers mirror selfie vs Death By Foriegn War 
     −1450 / +620 — 87.1% fair
     spread −35.5, total 257.5
     projected 147.1 vs 111.6
     last week Garbers mirror selfie: 157.1 (projected 144.7, +12.4)
     last week Death By Foriegn War : 130.5 (projected 124.6, +5.9)
-->

Hunter beat Rohan last week as a +130 dog. This week he's **+620** against the commissioner, and he's
the **+270 favourite** for Bus Stop. Usual conflict of interest disclosed.

## matchup:9-3

<!-- Loan Shark vs Return of the Menace
     −160 / +115 — 57.2% fair
     spread −5.5, total 240.5
     projected 123.5 vs 118.4
     last week Loan Shark: 121 (projected 123.5, -2.5)
     last week Return of the Menace: 158.7 (projected 125.6, +33.1)
-->

**Oanta is the −160 favourite** and +290 for Bus Stop. Jacob won Thanksgiving, beat Burnes, and
is 72.8% to make the playoffs. Next week Oanta gets Kobe.

## matchup:8-10

<!-- Beriousbeast vs George Droyd
     −560 / +340 — 78.8% fair
     spread −25.5, total 257.5
     projected 142.7 vs 116.6
     last week Beriousbeast: 178.3 (projected 150.3, +28.0)
     last week George Droyd: 115.3 (projected 131.7, -16.4)
-->

Kobe is −560 and now **−130** to win the whole thing, the only odds-on price in the league. Burnes is +340
and plays Hunter next week for toilet-bowl seeding, where a worse seed means a longer stay.

## matchup:4-5

<!-- Need Loan HMU vs Need Crumbs HMU
     −140 / +105 — 54.1% fair
     spread −3.5, total 253
     projected 129 vs 125.6
     last week Need Loan HMU: 161.3 (projected 135.1, +26.2)
     last week Need Crumbs HMU: 123.3 (projected 131.7, -8.4)
-->

The closest game on the board. Chris went from 16.0% to **1.2%** to make the playoffs, and he's 98.8% to land in
the toilet bowl. Arnst, who has more points than Prozan, is −140.

## matchup:6-11

<!-- Comet club? vs Gus’s Balls
     −320 / +220 — 70.7% fair
     spread −17.0, total 250.5
     projected 134.4 vs 117.1
     last week Comet club?: 147.9 (projected 137.2, +10.7)
     last week Gus’s Balls: 109.3 (projected 112.3, -3.0)
-->

Fonck is +220, owes two songs, and is still 25.0% to make the playoffs. He's also **+440** to go to Bus Stop. Gus's
Balls covers a lot of ground.

## matchup:7-2

<!-- Perc Thuggins vs Haircut Haircut 🗣️
     −650 / +380 — 80.6% fair
     spread −28.5, total 253.5
     projected 141.6 vs 112.8
     last week Perc Thuggins: 155.8 (projected 146.1, +9.7)
     last week Haircut Haircut 🗣️: 120.8 (projected 132.5, -11.7)
-->

Rohan is +380 against a Title Favorite, at 8.3% to make the playoffs and +600 for Bus Stop.

## punishment

<!-- KARAOKE — low scorer
     Death By Foriegn War  +330 (18.8%)
     Haircut Haircut 🗣️ +340 (18.1%)
     George Droyd +510 (13.1%)
-->

**Hunter is the +330 favourite** to sing. The favourite is 1 for 12, and the one was last week.

## punishment-paired

<!-- SONG SELECT — high scorer
     Garbers mirror selfie +240 (23.6%)
     Beriousbeast +330 (18.6%)
     Perc Thuggins +340 (18.4%)
-->

## joint

<!--
     Death By Foriegn War  sings for Garbers mirror selfie — +2000 (4.4%)
     Haircut Haircut 🗣️ sings for Garbers mirror selfie — +2050 (4.3%)
     Death By Foriegn War  sings for Beriousbeast — +2500 (3.5%)
     Death By Foriegn War  sings for Perc Thuggins — +2550 (3.5%)
     Haircut Haircut 🗣️ sings for Perc Thuggins — +2750 (3.3%)
     Haircut Haircut 🗣️ sings for Beriousbeast — +2800 (3.2%)
-->

## lineups

<!--
     highest projected: Garbers mirror selfie
     forfeited slots: none
     priced off waivers: Garbers mirror selfie DEF Tampa Bay Buccaneers 8.8; Haircut Haircut 🗣️ K Drew Stevens 8.5; Comet club? TE AJ Barner 8.6; Comet club? K Drew Stevens 8.5; Beriousbeast K Drew Stevens 8.5
-->

## season

<!-- Kobe −130 (was +105) · Prozan +310 · Kunal +420 (was +520) · Arnst +660 (was +570).
     Bus stop (toilet bowl, first week on the right bracket): Hunter +270 · Oanta +290 · Fonck +440 · Burnes +450 · Rohan +600. -->

**Kobe is −130.** Prozan is +310 and Kunal +420.

**The bus stop:** Hunter **+270**, Oanta +290, Fonck +440, Burnes +450. These are the first Bus Stop prices on the right bracket.
`,f1=`---
league: nicks
week: 14
headline: TWO SEATS LEFT
byline: The House · Week 14
panels: top
---

<!-- NICK'S SPORTSBOOK · week 14 · seed (see sheet meta)
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-10):
       RECORDS thru wk13 (PF): Kobe 11-2 (1963.08) · Prozan 9-4 (1715.74) · Arnst 8-5 (1732.12) · Keeyan 8-5 (1573.52)
         · Kunal 6-7 (1771.22) · Jacob/BCJ 6-7 (1654.42) · Rohan 6-7 (1641.44) · Fonck 6-7 (1408.30) · Chris 5-8 (1573.86)
         · Oanta 5-8 (1543.54) · Burnes 4-9 (1478.40) · Hunter 4-9 (1350.54). Six make it; seeding wins then PF.
       CLINCH MATH (all 64 outcomes enumerated; PF gaps exact):
         Kobe: 1 seed, locked. Prozan, Arnst, Keeyan: clinched, seeds 2–4. Keeyan can't realistically get the bye
         (needs Prozan AND Arnst to lose and to outscore Prozan by 142.22).
         THE BYE: Prozan wins → his. Prozan loses + Arnst wins → both 9-5, PF decides: Arnst leads by 16.38 going in (95.0% Arnst).
         Prozan loses + Arnst loses → Prozan.
         WILD CARD (seeds 5–6): Kunal/BCJ/Rohan/Fonck at 6-7, Chris/Oanta at 5-8. Kunal win → in (highest PF of any 7-7).
         Kunal PO | loss 83.0%. Fonck loses → out (0 in 400k). Chris loses → out. BCJ | win 95.4%, | loss 41.1%.
         Rohan | win 86.1%, | loss 12.9%. Oanta 0.008% (31 sims).
         Lore said Keeyan "alive": he's already in (seed 3 or 4). Lore said Oanta alive: true, at 0.008%.
       WK13: favs 3-3, Brier 0.336 (worst of the three books). Upsets: Hunter 131.48 over Kunal 113.44 (+620; Kunal benched
         Jordan Love 24.8, left 23.7 → best lineup 137.16 would have won); Rohan 136.74 over Prozan 91.56 (+380, by 45.18);
         Chris 124.86 over Arnst 98.52 (+105). Oanta 120.50 over Jacob 103.82. Keeyan 122.20 over Fonck 115.98. Kobe 131.62 over Burnes 115.22.
         KARAOKE: low Prozan 91.56 (priced +4800, 10th of 12 on the board; 50.0 under projection) SINGS. High Rohan 136.74 PICKS.
         Song TBD (Kunal, 2026-12-10). Ledger: Fonck owes "Or Nah" (wk7) + Kobe's pick (wk12); Prozan owes Rohan's pick (wk13).
       LORE (Kunal, 2026-12-10): Prozan is taking Prozan.AI to NYC next year. Rohan, Keeyan (and Jacob/BCJ, Burnes) live together;
         Keeyan–Rohan is this week. Jacob = BCJ in both leagues (confirmed 2026-12-10).
       KARAOKE (Kunal, 2026-12-10): nothing since karaoke night (Thu 11/12, Silver Clouds, paid wk1–9 except Fonck wk7).
         Nobody has sung and nobody has picked a song since. Lows/highs (results files): wk10 Oanta 53.52 / Arnst 210.54
         · wk11 Hunter 78.90 / Arnst 176.26 · wk12 Fonck 109.34 / Kobe 178.32 · wk13 Prozan 91.56 / Rohan 136.74.
         Oanta's 53.52 is still the season low. Fonck wk7 song stays "Or Nah" (set wk11). "Or Nah before the playoffs" (wk11 board, Yes +210 / No −300) → No wins.
         Prozan.AI tier list (wk12): Title Favorites Kobe, Prozan · Real Chance Arnst, Kunal, Keeyan · Playoff Contention Fonck, Rohan, Jacob
         · Outside Chris · Toiletbowl Hunter, Oanta, Burnes.
       FUTURES w13 → w14: title Kobe −130 → −135 · Kunal +420 → +330 · Prozan +310 → +510 · Arnst +660 → +680 · Keeyan +1050 → +870.
         Playoffs: Rohan 8.3 → 34.1 · Jacob 72.8 → 56.5 · Fonck 25.0 → 13.8 · Kunal 97.1 → 94.0.
         Bus Stop: Fonck +440 → +280 · Burnes +450 → +350 · Oanta +290 → +350 · Hunter +270 → +410.
       Puka Nacua: still IR (players 2026-12-10).
       Specials: node scripts/props/specials-w14.mjs nicks. -->

## lede

<!--
     biggest edge: Beriousbeast −620 over Loan Shark (80.1%, −27.0)
     closest game: George Droyd vs Death By Foriegn War  at −120 (50.6%)
     highest total: 262
     last week: Haircut Haircut 🗣️ 136.7 high, Perc Thuggins 91.6 low
     the book went 3-3 on favourites, Brier 0.336
-->

Noah Prozan is taking Prozan.AI to New York City next year. He's leaving his friends in San Francisco, and the
house thinks that's lame. Before he goes, he has two things to do.

First, he has to sing. Prozan scored **91.56** last week, the low, fifty points under his projection. The
karaoke board had him **+4800**, tenth of twelve. Rohan scored the high and picks the song, and Rohan is
also the man who beat him by 45.18.

Second, he has to play the house. **Kunal vs Prozan** is the last regular-season game, and both of them
need it. Kunal is 6-7. Win and he's in. Prozan is 9-4. Win and he gets the bye. If he loses and Arnst beats
Jacob, they're both 9-5 and it goes to points, where Arnst leads by **16.38.**

So the house can knock Prozan out of the bye on his way to the airport. It's −220 to do it.

## The Bicoastal Bowl

<!-- printed by scripts/props/specials-w14.mjs (400000 sims, seed 1414; seeding wins then real PF)
     Prozan beats Kunal on his way to New York: fair 36.1%
     Prozan gets the bye: fair 56.9%
     Kunal beats Prozan and hands Arnst the bye: fair 43.1%
     Prozan loses and keeps the bye anyway: fair 20.7%
     Prozan sings again (week-14 low scorer): fair 8.6%
     Rohan, who picks Prozan's song, scores the high again: fair 1.9%
     Prozan.AI calls the field: its top five plus one Playoff Contention team: fair 92.3%
     Prozan.AI takes a ring to New York: fair 13.0% (sheet)
-->

San Francisco against New York. Every price is fair odds times the house margin.

- Prozan beats Kunal on his way to New York: **Yes +155** · **No −220**
- Prozan gets the bye: **Yes −155** · **No +115**
- Kunal beats Prozan and hands Arnst the bye: **Yes +115** · **No −155**
- Prozan loses and keeps the bye anyway: **Yes +350** · **No −580**
- Prozan sings again (week-14 low scorer): **Yes +980** · **No −2400**
- Rohan, who picks Prozan's song, scores the high again: **Yes +4800** · **No −2400**
- Prozan.AI calls the field: its top five plus one Playoff Contention team: **Yes −2400** · **No +1100**
- Prozan.AI takes a ring to New York: **Yes +620** · **No −1450**

Prozan.AI's tier list from week twelve has held up. Its Title Favorites and Real Chance tiers are five
teams. Four are clinched, and the fifth is the house. The sixth seat goes to someone from its Playoff
Contention tier **92.3%** of the time. Arnst said the AI was smoking crack. The house is starting to think
it's just good.

Rohan hasn't picked the song yet. Nobody has picked anything since karaoke night. See the ledger.

## The Karaoke Ledger

<!-- Since karaoke night, Thu 11/12 at Silver Clouds: nobody has sung, nobody has picked (Kunal, 2026-12-10). -->

Karaoke night at Silver Clouds was November 12. Since then nobody in this league has sung a note, and nobody
has picked a song. Here's the tab:

- Week 7: **Fonck** owes "Or Nah." He missed karaoke night.
- Week 10: **Oanta** owes, and **Arnst** picks. Oanta scored 53.52, still the lowest score in this league all season.
- Week 11: **Hunter** owes, and **Arnst** picks again.
- Week 12: **Fonck** owes again, and **Kobe** picks.
- Week 13: **Prozan** owes, and **Rohan** picks.
- Week 14: whoever scores the low on Sunday. **Rohan** is the +290 favourite.

That's five songs owed by four men, and four of the five haven't been picked. Arnst owes two picks, and he's
had one of them since week ten.

**Prozan's goes first.** He's taking Prozan.AI to the baddies in New York, and the house won't let a debt
leave the state. A recording doesn't count. Rohan, pick a song. Arnst and Kobe, pick yours too. The house is
not carrying this ledger into next season.

## Wild Card Chaos

<!-- Wild card: two seats, six men.
     Kunal makes the playoffs: fair 93.9%
     BCJ makes the playoffs: fair 56.7%
     Rohan makes the playoffs: fair 33.9%
     Fonck makes the playoffs: fair 13.9%
     Chris makes the playoffs: fair 1.6%
     Oanta makes the playoffs: fair 0.008%
     The elimination game: Chris beats Fonck: fair 78.9%
     Roommate eliminates roommate: Keeyan beats Rohan and Rohan misses: fair 62.1%
     Kunal loses and gets in anyway: fair 30.0%
     BCJ beats Arnst: fair 28.8%
     Oanta beats Kobe, who sent him Daniels for Puka: fair 19.9%
-->

Kobe, Prozan, Arnst and Keeyan are in. Keeyan doesn't know his seed yet, but he's in. That leaves **two seats
for six men**: Kunal, Jacob, Rohan and Fonck at 6-7 🫲🤪🫱, and Chris and Oanta at 5-8. Seeding goes wins, then
points. Kunal has the most points of the six, so a win gets him in. Everyone else needs help.

- Kunal makes the playoffs: **Yes −2400** · **No +1400**
- Jacob makes the playoffs: **Yes −155** · **No +115**
- Rohan makes the playoffs: **Yes +175** · **No −250**
- Fonck makes the playoffs: **Yes +570** · **No −1250**
- Chris makes the playoffs: **Yes +5800** · **No −2400**
- Oanta makes the playoffs: **Yes +1200000** · **No −2400**
- The elimination game: Chris beats Fonck: **Yes −560** · **No +340**
- Roommate eliminates roommate: Keeyan beats Rohan and Rohan misses: **Yes −200** · **No +145**
- Kunal loses and gets in anyway: **Yes +210** · **No −300**
- Jacob beats Arnst: **Yes +220** · **No −330**
- Oanta beats Kobe, who sent him Daniels for Puka: **Yes +370** · **No −620**

**Chris vs Fonck is an elimination game.** Whoever loses is out, in every one of 400,000 sims. Fonck
winning gets him in 65.7% of the time. Chris winning gets him in 2.0% of the time. Chris is −560.

**Rohan plays Keeyan, who he lives with.** Keeyan's already in. Rohan beats him and he's 86.1% to make it.
Rohan loses and it's 12.9%. Keeyan is −330, so the likeliest result is one roommate knocking the other out.

**Oanta is alive.** He has to beat Kobe, then Kunal, Jacob and Rohan all have to lose, then he needs the
points tiebreak to break his way. The house found that 31 times in 400,000. It's the only thing between Prozan.AI's
Toiletbowl tier and a perfect call.

## The Road to Bus Stop

<!-- The Bus Stop Bowl: Burnes beats Hunter: fair 51.1%
     Fonck goes to Bus Stop: fair 22.5% (sheet)
     Bus Stop is Hunter, Oanta or Burnes: fair 54.4% (sheet)
-->

- The Bus Stop Bowl: Burnes beats Hunter: **Yes −120** · **No −110**
- Fonck goes to Bus Stop: **Yes +310** · **No −500**
- Bus Stop is Hunter, Oanta or Burnes: **Yes −140** · **No +105**

**Fonck is now the Bus Stop favourite at +280.** If he loses to Chris, he's out of the playoffs and into the
toilet bowl. If he wins, he's probably in. Gus's Balls has a lot riding on Sunday.

## settled

<!--
     favourites 3-3 SU, 1-5 ATS, totals 0-6 over
     Brier 0.336 vs 0.25 for a coin flip; expected 4.3 chalk wins, got 3
     low scorer Perc Thuggins 91.6 — priced +4800, 10 of 12
     high scorer Haircut Haircut 🗣️ 136.7
     joint: did not hit
     biggest beat: Haircut Haircut 🗣️ 136.7 vs 112.8 projected (+23.9)
     biggest miss: Perc Thuggins 91.6 vs 141.6 projected (-50.0)
-->

**Three and three, Brier 0.336**, worse than a coin flip. All six games went under.

**Hunter beat the house** 131.48 to 113.44 as a **+620** dog. The house benched Jordan Love, who scored 24.8.
Its best lineup was 137.16. The house would like everyone to know it noticed.

**Rohan beat Prozan by 45.18** as a +380 dog, scored the week's high, and gets to pick Prozan's song.
His playoff chance went from 8.3% to **34.1%**. **Chris beat Arnst** 124.86 to 98.52.

## Last Week's Specials

- The Bus Stop Bowl (Burnes beats Hunter, **Yes −150**) and Oanta beats Kobe (**Yes +770**): **live this week.** The Oanta ticket is +370 today.
- Jacob ends up in the toilet bowl (**Yes +260**), Fonck ends up in the toilet bowl (**Yes −440**) and Gus's Balls makes the playoffs: **settle Sunday.**
- Prozan.AI's Toiletbowl: Hunter, Oanta and Burnes all miss the playoffs: **settles Sunday.** Oanta is the only one left, at 0.008%.
- Puka plays a snap for Kobe before the playoffs: **settles Sunday.** He's still on IR.
- Fonck goes to Bus Stop, Prozan.AI was right about Bus Stop, Prozan.AI's Title Favorites, and Rodgers: **still open.**
- Fonck sings "Or Nah" before the playoffs: **No −300 wins.** He hasn't sung anything since week seven. See the ledger.
- Someone talks to the French girls: **still open.**

## bench

<!--
     Loan Shark left 26.1 — RJ Harvey 17.6, Dalton Kincaid 14.1
     Garbers mirror selfie left 23.7 — Jordan Love 24.8, Devaughn Vele 12, Woody Marks 7.9
     Haircut Haircut 🗣️ left 18.8 — Josh Downs 16.6, Chicago Bears 15
-->

The house left 23.72 on the bench and lost by 18.04. Of the six losers, it's the only one whose best lineup
would have won.

## card

<!--
     the board spans 238.5 to 262 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Five of the six games affect the playoff picture. The sixth is Burnes against Hunter, for toilet-bowl seeding.

## matchup:5-11

<!-- Need Crumbs HMU vs Gus’s Balls
     −560 / +340 — 78.9% fair
     spread −25.0, total 247.5
     projected 137.2 vs 112
     last week Need Crumbs HMU: 124.9 (projected 125.6, -0.7)
     last week Gus’s Balls: 116.0 (projected 117.1, -1.1)
-->

**The elimination game.** The loser is out. Chris is −560 and needs a lot more than a win. Fonck is +340
and owes two songs.

## matchup:4-3

<!-- Need Loan HMU vs Return of the Menace
     −320 / +220 — 71% fair
     spread −17.5, total 248
     projected 133.5 vs 115.9
     last week Need Loan HMU: 98.5 (projected 129, -30.5)
     last week Return of the Menace: 103.8 (projected 118.4, -14.6)
-->

Arnst needs the win and a house win for the bye. Jacob needs the win for the playoffs: 95.4% with it,
41.1% without. Jacob's only quarterback, Dak Prescott, has no projection this week, so the house priced the slot off
waivers: Fernando Mendoza, 18.1.

## matchup:6-2

<!-- Comet club? vs Haircut Haircut 🗣️
     −330 / +220 — 71.3% fair
     spread −17.0, total 238.5
     projected 128.6 vs 111.2
     last week Comet club?: 122.2 (projected 134.4, -12.2)
     last week Haircut Haircut 🗣️: 136.7 (projected 112.8, +23.9)
-->

**The roommate game.** Keeyan is in and playing for seeding. Rohan is playing for his season, and picking a
song for Prozan in his spare time. Rohan is +220.

## matchup:8-9

<!-- Beriousbeast vs Loan Shark
     −620 / +370 — 80.1% fair
     spread −27.0, total 262
     projected 145.4 vs 118
     last week Beriousbeast: 131.6 (projected 142.7, -11.1)
     last week Loan Shark: 120.5 (projected 123.5, -3)
-->

Kobe is the 1 seed whatever happens. Oanta is +370 to beat him with the Jayden Daniels Kobe traded him, and
at 0.008% to make the playoffs if he does.

## matchup:1-7

<!-- Garbers mirror selfie vs Perc Thuggins
     −220 / +160 — 64.2% fair
     spread −11.5, total 254.5
     projected 134 vs 122.6
     last week Garbers mirror selfie: 113.4 (projected 147.1, -33.7)
     last week Perc Thuggins: 91.6 (projected 141.6, -50.0)
-->

**The Bicoastal Bowl.** Kunal is −220, and a win gets him in. Prozan is +160, and a win gets him the bye.
Both lost as big favourites last week. Usual conflict of interest disclosed.

## matchup:10-12

<!-- George Droyd vs Death By Foriegn War 
     −120 / −115 — 50.6% fair
     spread −0.5, total 254
     projected 127.9 vs 127.5
     last week George Droyd: 115.2 (projected 116.6, -1.4)
     last week Death By Foriegn War : 131.5 (projected 111.6, +19.9)
-->

**The Bus Stop Bowl**, posted in week thirteen at −150 for Burnes. It's a pick'em now, because Hunter just
beat the house.

## punishment

<!-- KARAOKE — low scorer
     Haircut Haircut 🗣️ +290 (20.7%)
     Gus’s Balls +330 (18.4%)
     Return of the Menace +440 (14.8%)
-->

**Rohan is the +290 favourite** to sing. He picks Prozan's song this week and could be singing one himself
next week. Prozan is +810.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +220 (24.7%)
     Need Crumbs HMU +440 (14.8%)
     Garbers mirror selfie +590 (11.5%)
-->

## joint

<!--
     Haircut Haircut 🗣️ sings for Beriousbeast — +1750 (5%)
     Gus’s Balls sings for Beriousbeast — +2000 (4.4%)
     Return of the Menace sings for Beriousbeast — +2450 (3.7%)
-->

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: Garbers mirror selfie DEF Cleveland Browns 8.4; Haircut Haircut 🗣️ TE Darren Waller 8.1; Return of the Menace QB Fernando Mendoza 18.1; Gus’s Balls K Matt Gay 9.3
-->

## season

<!-- Kobe −135 (was −130) · Kunal +330 (was +420) · Prozan +510 (was +310) · Arnst +680 · Keeyan +870 (was +1050).
     Bus Stop: Fonck +280 · Burnes +350 · Oanta +350 · Hunter +410 · Rohan +750. -->

**Kobe is −135.** The house is **+330**, second on the board. Prozan drifted from +310 to **+510** after
scoring 91.56. The bye is worth a lot.

**Bus Stop:** Fonck **+280**, Burnes +350, Oanta +350, Hunter +410. Hunter beat the house and went from
favourite to fourth.
`,p1=`---
league: nicks
week: 15
headline: TYLER BASS GAVE HIM THE BYE
byline: The House · Week 15
panels: top
---

<!-- NICK'S SPORTSBOOK · week 15 · seed 1592578585 · QUARTERFINALS + TOILET BOWL ROUND 1
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-16):
       FINAL STANDINGS (wins, then PF): 1 Kobe 11-3 (2066.82) · 2 Prozan 10-4 (1875.10) · 3 Arnst 9-5 (1885.30)
         · 4 Keeyan 9-5 (1720.50) · 5 Fonck 7-7 (1539.50) · 6 Kunal 6-8 (1888.60)
         | toilet 7 Jacob 6-8 (1749.90) · 8 Rohan 6-8 (1735.90) · 9 Oanta 6-8 (1692.80) · 10 Chris 5-9 (1702.90)
         · 11 Burnes 5-9 (1605.50) · 12 Hunter 4-10 (1464.80).
         Sleeper's live bracket matches these seeds exactly (asserted by build-book).
       BRACKET: QF Keeyan v Fonck (winner → Kobe), Kunal v Arnst (winner → Prozan).
         Toilet bowl, LOSER advances: Rohan v Oanta (loser → Hunter), Jacob v Chris (loser → Burnes); loser of the final = Bus Stop.
       ARNST ON PROZAN (lore.md, verbatim): "Fraudulent team" / "Tyler bass gave him the first round bye".
         Bass started for Prozan exactly once: week 6, 17.0 pts, in a 132.84–124.88 win (by 7.96) over ARNST.
         Flip that game: Arnst 10-4, Prozan 9-5, Arnst has the bye outright. Every other week Prozan's K was Jake Bates.
         ALL-PLAY thru wk14 (each week vs all 11): Kobe 115-39 · Prozan 96-58 · Arnst 91-63 · Kunal 91-63 · Rohan 79-75
         · Jacob 78-76 · Keeyan 73-81 · Chris 73-81 · Oanta 72-82 · Burnes 64-90 · Fonck 50-104 · Hunter 41-113.
         Luck (wins minus all-play expected): Fonck +2.5 · Keeyan +2.4 · Prozan +1.3 · Kunal −2.3 (worst). PA: Kunal 1972.7, most.
         Prozan PF 4th (behind Kobe, Kunal, Arnst).
       KOBE'S TRADES (Sleeper transactions): wk2 Fonck (Bowers ⇄ Coker) · wk4 Oanta (Goff/Puka/Kincaid ⇄ Purdy/Warren/Bowers/Nabers;
         reversed by the commissioner) · wk5 Keeyan (CeeDee + Breece ⇄ Swift/Warren/Burden) · wk11 Oanta (Puka ⇄ Pierce, Breece,
         Daniels, KC Concepcion). Kobe DROPPED Puka on 2026-12-02 (wk13); Puka never played a snap for him (IR).
         Partners: Fonck (5 seed), Keeyan (4 seed), Oanta (9th, toilet bowl). Lore listed Kobe/Fonck/Keeyan; Oanta is the
         one partner who missed. (lore is Kunal's own notes, so the page just states it.)
       WK14: favs 3-3, Brier 0.348. Prozan 159.40 over Kunal 117.38 (+160; Kunal benched Jordan Love 29.3 for the second
         straight week, started Burrow 14.68; best lineup still loses). Oanta 149.26 over Kobe 103.68 (+370): Daniels 14.66,
         KC Concepcion 16.9, Breece 8.6 = 40.16 from the Puka trade. Fonck 131.24 over Chris 129.08 (+340, by 2.16; Josh Allen 36.14).
         Arnst 153.16 over Jacob 95.46. Keeyan 146.98 over Rohan 94.44 (roommate eliminates roommate: Yes −200 hit).
         Burnes 127.14 over Hunter 114.24 (Bus Stop Bowl Yes −120 hit).
       KARAOKE: wk14 low Rohan 94.44 (the +290 favourite, hit) SINGS; high Prozan 159.40 PICKS.
         Rohan picks Prozan's (wk13) song and Prozan picks Rohan's (wk14) song. A swap.
         Ledger: Fonck "Or Nah" (wk7) · Oanta/Arnst picks (wk10) · Hunter/Arnst picks (wk11) · Fonck/Kobe picks (wk12)
         · Prozan/Rohan picks (wk13) · Rohan/Prozan picks (wk14). Nothing sung since 11/12 as of 12/10.
       PROZAN.AI (wk12): Title Favorites Kobe, Prozan · Real Chance Arnst, Kunal, Keeyan · Playoff Contention Fonck, Rohan,
         Jacob · Outside Chris · Toiletbowl Hunter, Oanta, Burnes. Result: seeds 1-2 are its Title Favorites, 3-6 are its
         Real Chance tier plus Fonck, and every Outside/Toiletbowl team missed.
       FUTURES w14 → w15: title Kobe −135 → −155 (lost and still got better: bye) · Kunal +330 → +320 · Prozan +510 → +480
         · Keeyan +870 → +950 · Arnst +680 → +1800 (lost the bye) · Fonck +20000 → +5200.
         Bus Stop: Hunter +410 → +220 · Burnes +350 · Jacob +1200 → +360 · Oanta +350 → +460 · Rohan +750 → +500
         · Chris +1250 → +1800 · Fonck +280 → off (made the playoffs).
       Specials: node scripts/props/specials-w15.mjs nicks (200k sims through the sheet's own model; validation within 0.4). -->

## lede

<!--
     biggest edge: Comet club? −390 over Gus’s Balls (74.1%, −20.0)
     closest game: Haircut Haircut 🗣️ vs Loan Shark at −125 (51.7%)
     highest total: 282.5
     last week: Perc Thuggins 159.4 high, Haircut Haircut 🗣️ 94.4 low
-->

Noah Prozan scored **159.40** last week, the high, and beat the house by 42 to take the bye. Arnst's
review:

> "Fraudulent team"

> "Tyler bass gave him the first round bye"

The house checked. Prozan started Tyler Bass **once** this season: week six. Bass scored **17.0**. Prozan
won that game by **7.96**. The other team was Arnst.

Flip that one game and Arnst is 10-4, Prozan is 9-5, and the bye is Arnst's. So the second sentence holds up.
The first one goes to trial below.

The bracket helps. If Arnst beats the house on Sunday, his semifinal is **against Prozan.** He's +180 to get
there.

Further down: Bus Stop, the Kobe trade tree, and a karaoke ledger that now has a song swap in it.

## The Fraud Trial

<!-- printed by scripts/props/specials-w15.mjs (200000 sims through the sheet's own model)
     QF lines: Arnst beats Kunal 32.9% · Keeyan beats Fonck 74.3%
     Prozan reaches final | faces Arnst: 55.5% · | faces Kunal: 35.6%
     Arnst gets his day in court: beats Kunal, plays Prozan in the semis: fair 32.9%
     Arnst beats Prozan in the semifinal: fair 14.7%
     Bicoastal Bowl II: Kunal beats Arnst and gets Prozan again: fair 67.1%
     The bye pays off: Prozan reaches the final: fair 42.2%
     Prozan wins the title: fair 14.6%
     Prozan.AI's Title Favorites meet in the final: Kobe v Prozan: fair 32.7%
     The all-play frauds: Fonck or Keeyan wins the title: fair 9.8%
     The unluckiest man in the league wins it: Kunal: fair 20.0%
-->

**The prosecution.** The Bass game. Prozan has the fourth-most points in the league, behind Kobe, the house
and Arnst, and he's the 2 seed.

**The defence.** All-play: score every team against all eleven others, every week. Prozan is **96-58**, second
in the league behind Kobe. Arnst is 91-63. By all-play Prozan won about 1.3 games more than he should have.
That's luck, but it isn't fraud.

**The actual frauds.** Fonck is **50-104** in all-play and 7-7 in real life, 2.5 wins better than he's
played. Keeyan is 73-81 and 9-5, +2.4. They play each other on Sunday, so one of them is out by Monday.

**The other side of it.** The house is 91-63 in all-play, tied with Arnst, and 6-8. It has given up
**1,972.7 points**, the most in the league. It's 2.3 wins worse than it's played, the unluckiest team here.

**The verdict.** Bass did give Prozan the bye. Prozan isn't a fraud. And the bracket gave Arnst the trial he
wanted: beat the house and the semifinal is him against Prozan. Prozan reaches the final **55.5%** of the
time against Arnst, and **35.6%** against the house. He'd rather draw Arnst.

- Arnst gets his day in court: beats Kunal, plays Prozan in the semis: **Yes +180** · **No −260**
- Arnst beats Prozan in the semifinal: **Yes +530** · **No −1100**
- Bicoastal Bowl II: Kunal beats Arnst and gets Prozan again: **Yes −260** · **No +180**
- The bye pays off: Prozan reaches the final: **Yes +120** · **No −165**
- Prozan wins the title: **Yes +540** · **No −1150**
- Prozan.AI's Title Favorites meet in the final: Kobe v Prozan: **Yes +185** · **No −260**
- The all-play frauds: Fonck or Keeyan wins the title: **Yes +850** · **No −2400**
- The unluckiest man in the league wins it: Kunal: **Yes +370** · **No −620**

Usual conflict of interest disclosed.

## The Kobe Trade Tree

<!-- Kobe wins the title: fair 51.5%
     The champion is Kobe or someone who traded with him: fair 61.2%
     Oanta, the trade partner who missed, goes to Bus Stop: fair 16.1%
     Kobe and Keeyan, who traded CeeDee and Breece, meet in the semis: fair 74.3%
     Kobe scores the week-15 high on his bye: fair 26.6%
-->

Kobe made four trades this season with three people. Fonck got Jalen Coker for Brock Bowers. Keeyan sent
CeeDee Lamb and Breece Hall. Oanta traded with him twice: once in week four, reversed by the commissioner,
and once in week eleven, for Puka Nacua.

Fonck is the 5 seed. Keeyan is the 4. **Oanta is the 9th**, the only partner in the toilet bowl, and he
got there with the leftovers. Week 14, Oanta beat Kobe **149.26 to 103.68** at +370. Jayden Daniels, KC
Concepcion and Breece Hall, all from the Puka trade, scored **40.16** for him. Kobe dropped Puka on
December 2. Puka never played a snap for him.

Kobe is still the **−155** title favourite. Losing to Oanta didn't hurt him: he was the 1 seed either way,
and he's off this week.

- Kobe wins the title: **Yes −125** · **No −110**
- The champion is Kobe or someone who traded with him: **Yes −190** · **No +140**
- Oanta, the trade partner who missed, goes to Bus Stop: **Yes +480** · **No −920**
- Kobe and Keeyan, who traded CeeDee and Breece, meet in the semis: **Yes −400** · **No +260**
- Kobe scores the week-15 high on his bye: **Yes +250** · **No −370**

Kobe's −125 here is a yes/no market. The title board's −155 is the same outcome priced against eleven
other teams.

## The Road to Bus Stop

<!-- Oanta loses to Rohan and takes a step toward Bus Stop: fair 51.4%
     Chris loses to Jacob and takes a step toward Bus Stop: fair 27.2%
     The bye teams meet in the Bus Stop final: Hunter v Burnes: fair 22.3%
     The roommates send someone to Bus Stop (Rohan, Jacob or Burnes): fair 52.6%
     Prozan.AI's Toiletbowl tier was right: Bus Stop is Hunter, Oanta or Burnes: fair 62.0%
     Hunter, four weekly lows and a bye, goes to Bus Stop anyway: fair 26.7%
     The week-15 karaoke singer also ends up at Bus Stop: fair 15.9%
     A playoff team sings karaoke this week: fair 39.2%
     Prozan sings on his bye week: fair 7.6%
-->

The trophy matters less than this. **Last place spends a day at Bus Stop, open to close.** It's decided by
the toilet bowl, where **the loser advances.** Win once and you're safe.

Round one: **Rohan vs Oanta** and **Jacob vs Chris.** The losers play Hunter and Burnes, who got byes for
being the two worst teams. Lose again and you're in the final. Lose that and you're at Bus Stop.

The house's favourite is **Hunter at +220.** He has four weekly lows this season, the most in the league, and
he only needs to lose twice.

Rohan, Jacob and Burnes all live in the same house. Keeyan does too, and he's in the playoffs. The other
three are in the toilet bowl, and one of them goes to Bus Stop a little more than half the time.

- Oanta loses to Rohan and takes a step toward Bus Stop: **Yes −125** · **No −110**
- Chris loses to Jacob and takes a step toward Bus Stop: **Yes +240** · **No −360**
- The bye teams meet in the Bus Stop final: Hunter v Burnes: **Yes +320** · **No −510**
- The roommates send someone to Bus Stop (Rohan, Jacob or Burnes): **Yes −130** · **No −105**
- Prozan.AI's Toiletbowl tier was right: Bus Stop is Hunter, Oanta or Burnes: **Yes −200** · **No +145**
- Hunter, four weekly lows and a bye, goes to Bus Stop anyway: **Yes +250** · **No −370**
- The week-15 karaoke singer also ends up at Bus Stop: **Yes +480** · **No −940**
- A playoff team sings karaoke this week: **Yes +135** · **No −190**
- Prozan sings on his bye week: **Yes +1150** · **No −2400**

Chris was +1250 to go to Bus Stop last week. He's **+1800** now. He projects for 146.3, the most in the toilet
bowl, and he's a 20.5-point favourite over Jacob.

## The Karaoke Ledger

<!-- wk14: Rohan low 94.44 (favourite at +290, hit) sings; Prozan high 159.40 picks. -->

Rohan scored the low, **94.44**, as the +290 favourite. Prozan scored the high, so Prozan picks his song.

Rohan is already picking a song for Prozan, from week thirteen. So now they're picking each other's.
**A song swap**, and neither of them has picked yet.

- Week 7: **Fonck** owes "Or Nah."
- Week 10: **Oanta** owes, and **Arnst** picks.
- Week 11: **Hunter** owes, and **Arnst** picks.
- Week 12: **Fonck** owes, and **Kobe** picks.
- Week 13: **Prozan** owes, and **Rohan** picks.
- Week 14: **Rohan** owes, and **Prozan** picks.

Prozan is still moving to New York. The house still won't let a debt leave the state.

## settled

<!--
     favourites 3-3 SU, 3-3 ATS, totals 4-2 over
     Brier 0.348 vs 0.25 for a coin flip; expected 4.2 chalk wins, got 3
     low scorer Haircut Haircut 🗣️ 94.4 — priced +290, 1 of 12
     high scorer Perc Thuggins 159.4
-->

**Three and three again, Brier 0.348.** Worse than last week, which was also worse than a coin flip.

**Oanta beat Kobe** as a **+370** dog, with three of Kobe's old players. **Fonck beat Chris by 2.16** at
+340 to take the last wild card. Fonck was the only 6-7 🫲🤪🫱 team to win, and he got in. **Prozan beat the
house** at +160.

The house lost and got in anyway, on points. It's the 6 seed at 6-8. "Kunal loses and gets in anyway" paid **+210**.

## Last Week's Specials

- The Bicoastal Bowl: Prozan beats Kunal (**Yes +155**) and Prozan gets the bye (**Yes −155**): **both win.** Kunal handing Arnst the bye and Prozan keeping it on a loss: **No.**
- Prozan sings again and Rohan scores the high again: **No and No.** It went the other way round: Rohan sang, and Prozan scored the high.
- Prozan.AI calls the field, its top five plus one Playoff Contention team: **Yes −2400 wins.** The sixth was Fonck.
- Prozan.AI's Toiletbowl, Hunter, Oanta and Burnes all miss: **wins.** So does Jacob ending up in the toilet bowl, at **+260.**
- Fonck makes the playoffs: **Yes +570 wins.** The elimination game, Chris beats Fonck: **No +340 wins.** Fonck ends up in the toilet bowl and Fonck goes to Bus Stop: **No.**
- Roommate eliminates roommate, Keeyan beats Rohan and Rohan misses: **Yes −200 wins.**
- Kunal loses and gets in anyway: **Yes +210 wins.** Kunal makes the playoffs: **Yes −2400 wins.**
- Oanta beats Kobe, who sent him Daniels for Puka: **Yes +370 wins.**
- The Bus Stop Bowl, Burnes beats Hunter: **Yes −120 wins.** 127.14 to 114.24.
- Puka plays a snap for Kobe before the playoffs: **No wins.** Kobe dropped him on December 2.
- Prozan.AI takes a ring to New York: **live**, at +480 on the title board. Prozan.AI was right about Bus Stop: **live**, −200 above.
- Rodgers and the French girls: **still open.**

## bench

<!--
     Garbers mirror selfie left 26.1 — Jordan Love 29.3, Bhayshul Tuten 13.9, Devaughn Vele 6.1
     Beriousbeast left 19.7 — Tre Tucker 19.7
     Gus’s Balls left 14.4 — Justice Hill 12.9
-->

The house benched Jordan Love for the second straight week. He scored **29.3**. The house started Joe Burrow,
who scored 14.68. The best lineup still loses to Prozan by 15.92, so this one is just embarrassing.

## card

The top two rows are the quarterfinals. The bottom two are the toilet bowl, where the loser advances toward Bus Stop. The moneyline is still on winning the game, so it's a bet against Bus Stop.

## matchup:6-11

<!-- Comet club? vs Gus’s Balls
     −390 / +260 — 74.1% fair
     spread −20.0, total 249.5
     projected 135.9 vs 115.6
-->

**The fraud bowl.** By all-play these are the two luckiest teams in the league. Keeyan is −390. The winner
gets Kobe, his old trade partner.

## matchup:1-4

<!-- Garbers mirror selfie vs Need Loan HMU
     −260 / +180 — 67.1% fair
     spread −15.0, total 282.5
     projected 149.5 vs 134.4
-->

**The house vs the prosecution.** Arnst wins and he gets Prozan. The house wins and it's the Bicoastal Bowl
again, this time for the final. Highest total on the board, **282.5**. Usual conflict of interest disclosed.

## matchup:2-9

<!-- Haircut Haircut 🗣️ vs Loan Shark
     −125 / −110 — 51.7% fair
     spread −1.5, total 246
     projected 124.4 vs 123
-->

**Toilet bowl, round one.** The closest game on the board. The loser plays Hunter. Rohan owes a song and
picks one. Oanta owes one too.

## matchup:5-3

<!-- Need Crumbs HMU vs Return of the Menace
     −360 / +240 — 72.9% fair
     spread −20.5, total 270.5
     projected 146.3 vs 125.8
-->

**Toilet bowl, round one.** Chris projects for 146.3, more than everyone in the league except Kobe and the house.
Jacob is +240 to win this, and the loser plays Burnes.

## punishment

<!-- KARAOKE — low scorer
     Gus’s Balls +290 (20.4%)
     George Droyd +430 (15.1%)
     Loan Shark +560 (12.1%)
-->

All twelve teams still count, byes included. **Fonck is the +290 favourite** to sing, in a playoff game, and
he still owes "Or Nah."

## punishment-paired

## lineups

<!--
     highest projected: Beriousbeast
     priced off waivers: Garbers mirror selfie DEF Kansas City Chiefs 8.9
-->

## season

<!-- Kobe −155 · Kunal +320 · Prozan +480 · Keeyan +950 · Arnst +1800 · Fonck +5200.
     Bus Stop: Hunter +220 · Burnes +350 · Jacob +360 · Oanta +460 · Rohan +500 · Chris +1800. -->

**Kobe is −155.** He lost to Oanta, and his price got shorter, because he doesn't play this week. **Arnst
went from +680 to +1800** when he lost the bye. Fonck went from +20000 to **+5200** by getting in.

**Bus Stop:** Hunter **+220**, Burnes +350, Jacob +360, Oanta +460, Rohan +500, Chris +1800.
`,m1=`---
league: nicks
week: 16
headline: ’TIS THE SEMIS
futuresHeadline: FOUR STOCKINGS, AND ONE HAS FIVE DOLLARS IN IT
byline: The House · Christmas Week
theme: christmas
panels: top
---

<!-- NICK'S SPORTSBOOK · week 16 · seed 1592585448 · SEMIFINALS + TOILET BOWL SEMIFINALS · CHRISTMAS
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-24):
       WK15: Fonck 142.64 over Keeyan 136.20 (+260, by 6.44) · Arnst 150.90 over Kunal 136.28 (+180, by 14.62)
         · Rohan 119.90 over Oanta 61.38 (−125) · Jacob 130.30 over Chris 129.64 (+240, by 0.66). Favs 1-3, Brier 0.441.
         HOUSE RULE (Kunal, 2026-12-24): a team on a bye has no performance. Never cite its score, lineup or bench, and leave week 15 out of all-play.
         Joint missed: Oanta sings, Arnst picks (+1000), not one of the six pairings offered.
       BRACKET: SF Kobe v Fonck, Prozan v Arnst. Toilet bowl, LOSER advances: Hunter v Oanta, Burnes v Chris. Rohan and Jacob are safe.
       FONCK: +340 (wk14, by 2.16) then +260 (wk15, by 6.44). $10 rolled = 10 × 4.4 × 3.6 = $158.40. All-play 50-104 (regular season), 11th of 12.
         Dropped Josh Jacobs 2026-09-30 for Tyjae Spears (now IR). Kunal claimed Jacobs 2026-10-16. Traded Bowers to Kobe for Coker 2026-09-20.
         Kobe beat him 169.16–101.44 in wk10. Futures: title +20000 (wk14) → +5200 → +1100.
         What-ifs vs Kobe (specials-w16): as rostered 13.8% · kept Jacobs 19.8% · no Bowers trade 24.8% · neither 32.8%.
       ARNST vs THE HOUSE'S PROJECTIONS, 15 weeks: +5.55 a week, most in the league (Kobe +1.85 next, byes excluded). ATS 11-4, best (Kobe 10-4).
         But over in only 7 of 15, and wk10 alone was +80.5 (210.54, the season high in this league). Without it: +0.2 a week.
         Since wk10: +80.5 +30.6 +26.2 −30.5 +19.7 +16.5 = +23.8 a week.
         All-play, regular season only: Kobe 115-39 · Prozan 96-58 · Arnst 91-63 · Kunal 91-63.
         Only meeting: wk6, Prozan 132.84–124.88, Tyler Bass 17.0.
       QUOTES (lore.md): Prozan "Looks like kunal ai was wrong" · Arnst "Sleeper and the house better start putting some respect on my team's projected score"
       KUNAL: Jordan Love (27.3) benched for the third straight week, Burrow 17.18. Best lineup 158.50 (Love, Addison 23.6) beats Arnst by 7.60. Love alone does not.
       CHRIS: 55.0 left on the bench, started Ameer Abdullah (0.0) over Kenneth Walker (24.8). Lost by 0.66.
       OANTA: 61.38 is the second-lowest score in this league all year. The lowest is his 53.52 in wk10. 2025: toilet bowl final, beat rodcock 133.30–83.76.
       H2H this year: Oanta 165.38–116.18 Hunter (wk4) · Chris 157.16–87.40 Burnes (wk9).
       KARAOKE: wk15 low Oanta 61.38 (+560, 3rd favourite) SINGS; high Arnst 150.90 PICKS (+1000, 5th favourite). RULING (Kunal, 2026-12-24): a bye team can't sing or pick, though week 15 was posted with all twelve in the field. Kunal chose normal song rules for Christmas week.
       NFL (searched 2026-12-24): Bowers limited Wed (ankle). Lawrence in concussion protocol. Texans at Eagles tonight, Tanner McKee starts for Philly.
       Specials: node scripts/props/specials-w16.mjs nicks (200k sims; validation within 0.3). -->

## lede

Noah Fonck is **7-7.** His all-play record is 50-104, which means that if this league had any justice he'd be
playing for eleventh. He is in the semifinals.

He was +340 to beat Chris and won by 2.16. He was +260 to beat Keeyan and won by 6.44. If you'd put ten
dollars on him two weeks ago and let it ride, you'd have **$158.** Nobody did. The house checked with itself.

He's a team of destiny, and this week destiny is a **36-point underdog.** Kobe is −1250,
the shortest price on the board.

It's Christmas, though, and there's a story about a man who gets visited by the things he did wrong. Fonck has
two of them. One is **Brock Bowers**, whom he traded to Kobe in September. The other is **Josh Jacobs**,
whom he dropped ten days later. The house ran the numbers on both. They're below, and they're not very merry.

Also inside: Arnst wants an apology and has a case, there's a twelve-line carol, and Oanta is one loss from
the Bus Stop final for the second year in a row.

Four jolly good fellows left. All four get paid. One of them gets paid about five dollars.

## The Three Ghosts of Christmas Fonck

<!-- printed by scripts/props/specials-w16.mjs
     Ghost of Christmas Past: Josh Jacobs outscores Jalen Coker: fair 68.4%
     Jacobs scores 20 on Christmas Day, for a team that's already out: fair 28.2%
     Ghost of Christmas Present: Brock Bowers outscores Jalen Coker: fair 72.8%
     Bowers outscores Coker by 10 or more: fair 36.6%
     God bless us, every one: Coker outscores Bowers AND Jacobs: fair 15.6%
     Ghost of Christmas Yet to Come: Fonck reaches the final: fair 13.8%
     Tiny Tim wins the whole thing: Fonck, 7-7, takes the title: fair 7.1% -->

**The Ghost of Christmas Past** is Josh Jacobs. On September 30, Fonck cut him to pick up **Tyjae Spears.**
Spears is on injured reserve. The house signed Jacobs two weeks later and starts him. He plays at Soldier Field on
Christmas Day, for a team that's playing for fifth place.

**The Ghost of Christmas Present** is Brock Bowers. Fonck sent him to Kobe for Jalen Coker on September 20.
Last week Bowers scored **20.0** and Coker scored **4.8.** On Sunday they're on opposite sides of a
semifinal. Bowers was limited in practice Wednesday with an ankle, so this ghost may be on a snap count.

**What it cost.** Fonck beats Kobe **13.8%** of the time. If he'd kept Jacobs, it's 19.8%. If he'd never made
the Bowers trade, it's 24.8%. If he'd done neither, it's **32.8%**, an ordinary underdog.

**The Ghost of Christmas Yet to Come** doesn't speak. It points at a grave, and the grave says +570.

- Ghost of Christmas Past: Josh Jacobs outscores Jalen Coker: **Yes −280** · **No +195**
- Jacobs scores 20 on Christmas Day, for a team that's already out: **Yes +230** · **No −340**
- Ghost of Christmas Present: Brock Bowers outscores Jalen Coker: **Yes −360** · **No +240**
- Bowers outscores Coker by 10 or more: **Yes +155** · **No −210**
- God bless us, every one: Coker outscores Bowers AND Jacobs: **Yes +500** · **No −980**
- Ghost of Christmas Yet to Come: Fonck reaches the final: **Yes +570** · **No −1250**
- Tiny Tim wins the whole thing: Fonck, 7-7, takes the title: **Yes +1200** · **No −2400**

## All Arnst Wants for Christmas

<!-- printed by scripts/props/specials-w16.mjs
     Arnst beats Prozan: fair 43.1%
     Arnst beats the house's projection again (over 126.9): fair 47.8%
     Arnst scores 150 again: fair 15.7%
     Arnst wins by 20 or more and the house has to write an apology: fair 21.7%
     Arnst wins the title: fair 10.8%
     Prozan.AI's Title Favorites meet in the final: Kobe v Prozan: fair 49.1%
     Decided by 7.96 or less, the Tyler Bass margin: fair 19.1% -->

Arnst beat the house last week, 150.90 to 136.28, at +180. The reviews came in.

> Prozan: "Looks like kunal ai was wrong"

> Arnst: "Sleeper and the house better start putting some respect on my team's projected score"

So the house audited itself. **Arnst is right.** He has beaten the house's projection by **5.55 points a
week**, the most in the league. He's **11-4 against the spread**, also the most. If you'd bet Arnst every week
you'd be insufferable.

**The house's defence, such as it is.** He's only gone over in seven weeks out of fifteen. Week ten was
210.54, eighty points over the number, against the house. Take that one out and the house has been
within two tenths of a point a week.

**The rebuttal.** Since week ten he's running **23.8 a week** over projection. At some point it stops
being variance and starts being a man you owe an apology.

And there's this. Before the playoffs he called Prozan's team fraudulent, and the all-play had Prozan ahead. It
still does, **96-58 to 91-63** over the regular season. Arnst has a reply to that: he's won a playoff game, and Prozan
hasn't played one.

They've played once. Prozan won by 7.96, and Tyler Bass had 17. Bass is on Jacob's team now. The defendant
appears without his best witness.

The house still makes Arnst the underdog, **126.9 to 132.7.** It's aware of how that looks. The
respect has shipped. It's just not getting there by Christmas.

- Arnst beats Prozan: **Yes +115** · **No −155**
- Arnst beats the house's projection again (over 126.9): **Yes −105** · **No −130**
- Arnst scores 150 again: **Yes +490** · **No −960**
- Arnst wins by 20 or more and the house has to write an apology: **Yes +330** · **No −530**
- Arnst wins the title: **Yes +770** · **No −2350**
- Prozan.AI's Title Favorites meet in the final: Kobe v Prozan: **Yes −110** · **No −120**
- Decided by 7.96 or less, the Tyler Bass margin: **Yes +390** · **No −670**

As for Prozan's review: the house had Kunal at −260 and Kunal lost, so yes, wrong. Prozan's own AI had Fonck
one tier below a real chance. It's been a hard month for computers.

## The Twelve Lines of Christmas

<!-- printed by scripts/props/specials-w16.mjs
     Twelve drummers drumming: all twelve teams score 100: fair 27.2%
     Eleven pipers piping: Prozan and Arnst are within 11 points: fair 26.4%
     Ten lords a-leaping: Kobe's brand-new kicker, Evan McPherson, scores 10: fair 48.3%
     Nine ladies dancing: Travis Kelce scores 9 or fewer: fair 38.0%
     Eight maids a-milking: all eight teams still playing for something score 110: fair 13.5%
     Seven swans a-swimming: Fonck, who is 7-7, stays within 7 of Kobe or wins: fair 19.1%
     Six geese a-laying: a Kobe starter lays an egg, 6 points or fewer: fair 78.1%
     Five golden rings: five Kobe starters score 20 or more: fair 9.0%
     Four calling birds: all four favourites with something to play for win: fair 15.8%
     Three French hens: Chris v Burnes is decided by 3 or fewer: fair 7.4%
     Two turtle doves: both semifinal underdogs win: fair 6.0%
     And a partridge in a pear tree: any of the four games that matter is decided by less than 1: fair 8.7% -->

Twelve teams, twelve lines. Sing it if you want. Oanta has to.

- Twelve drummers drumming: all twelve teams score 100: **Yes +240** · **No −360**
- Eleven pipers piping: Prozan and Arnst are within 11 points: **Yes +250** · **No −380**
- Ten lords a-leaping: Kobe's brand-new kicker, Evan McPherson, scores 10: **Yes −110** · **No −125**
- Nine ladies dancing: Travis Kelce scores 9 or fewer: **Yes +145** · **No −200**
- Eight maids a-milking: all eight teams still playing for something score 110: **Yes +590** · **No −1350**
- Seven swans a-swimming: Fonck, who is 7-7, stays within 7 of Kobe or wins: **Yes +390** · **No −660**
- Six geese a-laying: a Kobe starter lays an egg, 6 points or fewer: **Yes −520** · **No +320**
- Five golden rings: five Kobe starters score 20 or more: **Yes +940** · **No −2400**
- Four calling birds: all four favourites with something to play for win: **Yes +490** · **No −950**
- Three French hens: Chris v Burnes is decided by 3 or fewer: **Yes +1150** · **No −2400**
- Two turtle doves: both semifinal underdogs win: **Yes +1450** · **No −2400**
- And a partridge in a pear tree: any of the four games that matter is decided by less than 1: **Yes +970** · **No −2400**

The partridge would have cashed last week. Chris lost by **0.66.**

## The Polar Express to Bus Stop

<!-- printed by scripts/props/specials-w16.mjs
     Oanta loses to Hunter and rides on to the final: fair 59.0%
     Chris loses to Burnes and rides on to the final: fair 45.6%
     Oanta v Chris in the Bus Stop final: fair 27.0%
     Oanta v Burnes in the Bus Stop final: fair 32.1%
     Oanta sings two weeks running: fair 17.1%
     Oanta sings AND Arnst picks, two weeks running: fair 0.797%
     Chris goes to Bus Stop, one 0.66-point loss later: fair 11.5% -->

All aboard. In the toilet bowl **the loser advances**, and there are two stops left. Lose Sunday, lose next
week, and you spend a day at Bus Stop, open to close.

**Oanta has the window seat.** He's the **+130** favourite, up from +460. He scored **61.38** last week, the
second-lowest score in this league all season. The lowest is his too: 53.52, in week ten. Drake London and
Jakobi Meyers both gave him zero.

He's been here. Last year he made the toilet bowl final and got out, 133.30 to 83.76. He is one loss from
playing in it again, and he has to get past Hunter, who has the most weekly lows in the league.

**Chris has the seat he shouldn't have.** He lost to Jacob by **0.66** with **55 points on his bench.** He started
Ameer Abdullah, who scored zero, over Kenneth Walker, who scored 24.8. Any warm body in that slot wins the
game. He was +1800 for Bus Stop a week ago and he's +690 now. As of this morning's pull, Abdullah is still in his lineup.

Rohan and Jacob got off at the last stop. Burnes is the only roommate still on the train.

- Oanta loses to Hunter and rides on to the final: **Yes −175** · **No +125**
- Chris loses to Burnes and rides on to the final: **Yes +105** · **No −140**
- Oanta v Chris in the Bus Stop final: **Yes +250** · **No −370**
- Oanta v Burnes in the Bus Stop final: **Yes +190** · **No −270**
- Oanta sings two weeks running: **Yes +440** · **No −820**
- Oanta sings AND Arnst picks, two weeks running: **Yes +12000** · **No −2400**
- Chris goes to Bus Stop, one 0.66-point loss later: **Yes +710** · **No −1950**

## Under the Tree

<!-- printed by scripts/props/specials-w16.mjs
     Christmas Eve: C.J. Stroud, Arnst's quarterback, scores 20 in Philadelphia: fair 25.6%
     Christmas Eve: Nico Collins gives Kobe 15 before Fonck has played anybody: fair 29.0%
     Josh Allen scores 25 on Christmas Day: fair 37.8%
     Fonck's three Christmas presents (Allen, Bryant, Bills) total 50: fair 28.9%
     Prozan's three (Smith-Njigba, Watson, Kyren Williams) outscore Fonck's three: fair 55.7%
     Keeyan, playing for fifth, gets 60 on Christmas from five players: fair 36.0%
     Coal: somebody's Christmas Day starter in this league scores 2 or fewer: fair 82.3% -->

One game tonight, three tomorrow, and a lot of you will be checking your phones at the table.

**Tonight:** Texans at Eagles. Arnst has Stroud, and Kobe has Nico Collins.

**Tomorrow:** Packers at Bears, Bills at Broncos, Rams at Seahawks. **Fonck opens Josh Allen, Pat Bryant and the
Bills defence**, all in the same game. Prozan gets Smith-Njigba, Watson and Kyren Williams. Kobe has one present,
Blake Corum. Keeyan has five, and he's playing for fifth.

**Oanta gets nothing.** Not one of his projected starters plays on Christmas Day. His stocking is
just a sock.

- Christmas Eve: C.J. Stroud, Arnst's quarterback, scores 20 in Philadelphia: **Yes +260** · **No −400**
- Christmas Eve: Nico Collins gives Kobe 15 before Fonck has played anybody: **Yes +220** · **No −320**
- Josh Allen scores 25 on Christmas Day: **Yes +145** · **No −200**
- Fonck's three Christmas presents (Allen, Bryant, Bills) total 50: **Yes +220** · **No −320**
- Prozan's three (Smith-Njigba, Watson, Kyren Williams) outscore Fonck's three: **Yes −150** · **No +110**
- Keeyan, playing for fifth, gets 60 on Christmas from five players: **Yes +160** · **No −220**
- Coal: somebody's Christmas Day starter in this league scores 2 or fewer: **Yes −760** · **No +420**

## The Carol-oke Ledger

**Oanta sings, and Arnst picks.** Oanta had the low at 61.38. Arnst had the high at **150.90**, and he was **+1000** to
take Song Select. House ruling: a team on a bye can't sing and can't pick.

Oanta now owes two songs, and Arnst picks both of them.

- Week 7: **Fonck** owes "Or Nah."
- Week 10: **Oanta** owes, and **Arnst** picks.
- Week 11: **Hunter** owes, and **Arnst** picks.
- Week 12: **Fonck** owes, and **Kobe** picks.
- Week 13: **Prozan** owes, and **Rohan** picks.
- Week 14: **Rohan** owes, and **Prozan** picks.
- Week 15: **Oanta** owes, and **Arnst** picks.

There's no rule that says it has to be a Christmas song. There's no rule that says it can't.

## settled

**One and three, Brier 0.441, the house's worst week of the season.** It was wrong about Fonck (+260), Arnst (+180) and Jacob (+240), and got
Rohan right at −125. A coin would have done better, and a coin doesn't have to read the group chat.

One of those losses was the house's own.

## Last Week's Specials, Unwrapped

- Arnst gets his day in court: **Yes +180 wins.** Bicoastal Bowl II, Kunal beats Arnst and gets Prozan: **No +180 wins.**
- The unluckiest man in the league wins it, Kunal: **No −620 wins.** He's still unlucky.
- Kobe and the week-15 high: **void.** Byes don't count, so everybody gets their money back.
- Kobe and Keeyan meet in the semis: **No +260 wins.** Fonck saw to it.
- Chris loses to Jacob: **Yes +240 wins**, by 0.66. Oanta loses to Rohan: **Yes −125 wins.**
- A playoff team sings karaoke: **No −190 wins.** Prozan sings: **No −2400 wins.**
- Prozan reaches the final, Arnst beats Prozan, Kobe v Prozan in the final, Kobe wins it all: **live.**
- The all-play frauds win the title: **live**, with Fonck carrying it alone. The champion is Kobe or someone he traded with: **live**, with Kobe and Fonck both still in.
- Oanta goes to Bus Stop, the roommates send someone, Prozan.AI's Toiletbowl tier, Hunter goes anyway, Hunter v Burnes in the final: **all live.**
- The week-15 karaoke singer also ends up at Bus Stop: **live.** That's Oanta, and he's the favourite.
- Rodgers and the French girls: **still open.**

## bench

The house benched **Jordan Love for the third straight week.** He scored 27.3. Joe Burrow scored 17.18. The best lineup
the house owned scored **158.50** and beats Arnst by 7.60. Naturally, Burrow is starting again.

Chris left **55.0**, the most in the league, and lost by 0.66.

## card

The top two rows are the semifinals. The next is the fifth-place game, which pays nothing. The toilet bowl is below it, where the loser advances toward Bus Stop, and Rohan and Jacob are playing for the exercise.

## matchup:8-11

**Destiny vs. arithmetic.** Kobe won their week-ten game **169.16 to 101.44.** Fonck's best argument is Josh Allen, in
Denver, on Christmas. He'd have a better one if he still had Brock Bowers.

## matchup:7-4

**The appeal.** Arnst said "fraudulent team," and the bracket gave him the defendant. Prozan won the first one by 7.96 with
Tyler Bass. He's −160 without him. Trevor Lawrence is still in concussion protocol, and this price assumes he plays.

## matchup:1-6

**The coal game.** Fifth place pays nothing. The house is −350 in a game nobody has any reason to watch. Usual conflict of interest disclosed.

## matchup:12-9

**Toilet bowl semifinal.** Oanta beat Hunter 165.38 to 116.18 in week four. That was a different Oanta. The loser goes to
the Bus Stop final.

## matchup:5-10

**Toilet bowl semifinal.** Chris beat Burnes by almost 70 in week nine. He's −140, and he projects better if he plays his
running backs.

## matchup:3-2

**Silent night.** Two free men. Neither of them can go to Bus Stop, and both of them would like you to know it.

## punishment

**Oanta is the +360 favourite to sing again.** If he does, that's three songs.

## punishment-paired

Kobe is **+130.** At this point he should bring a list.

## season

**Kobe is −290**, from −155. Prozan is +440. **Arnst went from +1800 to +730** by beating the house, which is the kind of
respect the house can put in writing. Fonck was +20000 two weeks ago. He's **+1100.**

All four are in the money: $450, $100, $50, and for fourth place the interest on a savings account, which is about
five dollars. Somebody is going to lose twice and be handed enough for one beer.

**Bus Stop:** Oanta **+130**, Hunter +230, Burnes +320, Chris +690.
`,w1=`---
league: nicks
week: 17
headline: NEW YEAR, SAME FONCK
futuresHeadline: SHOULD OLD ACCOUNTS BE FORGOT
byline: The House · New Year's Week
theme: newyear
panels: top
---

<!-- NICK'S SPORTSBOOK · week 17 · THE FINALS · NEW YEAR'S
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-12-30 after waivers):
       WK16: Fonck 120.64 over Kobe 120.04 (+570, by 0.60) · Arnst 131.96 over Prozan 131.20 (+120, by 0.76) · Kunal 153.38 over Keeyan 123.48 (5th, −350)
         · Oanta 101.02 over Hunter 87.44 (+130) · Chris 91.80 over Burnes 90.60 (−140, by 1.20) · Jacob 94.40 over Rohan 87.34 (7th). Favs 3-3, 2-4 ATS, 1-5 totals, Brier 0.319.
       MNF, Lions 17–10 Giants: Gibbs (Kobe) lost fumble −2 · Bates (Prozan) missed FG −1, 4.0 total · Goff (Burnes) 2 fumbles, both 4Q sacks (11:50, lost; 4:02, recovered by Detroit), −2 for the one lost, 13.0 total.
         Take each one away: Kobe wins by 1.40, Prozan by 0.24, Burnes by 0.80.
       FONCK: +340 × +260 × +570 on $10 = $1,061.28; times −110 = $2,026.08. All-play 50-104 (regular season). Close games (5 or fewer) 4-1. Title +20000 wk14 → +5200 → +1100 → −110.
         Drafted Bijan 1st, Kobe drafted Gibbs 2nd. Traded Bowers to Kobe for Coker wk2. Bijan was inactive wk16, back this week.
       KOBE: 11-3, all-play 115-39, −290 for the title last week. Signed Rice (dropped by Arnst 12-23) on 12-25 at 7:34am and benched his 19.6; Collins 4.3, Hockenson 9.4, Purdy 4.64.
       PROZAN: 40.04 on the bench (Perine 31.6, Estime 23.7), started Brian Robinson 5.2, lost by 0.76.
       ARNST: 0.0 left on the bench. ATS 12-4. First time favoured in these playoffs (+180, +120, now −120).
       H2H: Fonck beat Arnst wk8 109.86–100.60 as a +210 dog · Prozan beat Kobe wk8 134.00–126.28 · Burnes beat Hunter wk3 108.04–85.92 and wk14 127.14–114.24 · Oanta beat Chris wk11 121.16–98.94.
       LINEUPS AS SET ON SLEEPER at the 12-30 pull: Kobe has Hockenson in, Rice out. Prozan has Brian Robinson in, Perine and Estime out. Chris has Abdullah and Kalif Raymond in, Walker, Skattebo and Wilson out. The posted prices assume best lineups.
       KARAOKE: wk16 low Rohan 87.34 (+450) SINGS; high Kunal 153.38 (+270) PICKS. Week 17 karaoke is on, only for the eight teams with a game (Kunal, 2026-12-30, second pass).
       REAL LIFE (Kunal, 2026-12-30): Bus Stop is Wild Card Saturday = 2027-01-16. Karaoke debts get paid afterwards. No group NYE plans.
       SEASON BOOK: 94 games, 58-36 SU, 48-46 ATS, 38-56 totals, Brier 0.2549. Best wk10 0.173, worst wk15 0.441. HYSA paid $5.31.
       REPRICED 2026-12-31 (Kunal): McCaffrey (kidney, Arnst) reported expected to miss; priced at 0 in projections/2026/w17.overrides.json. Arnst −120 → +160, Fonck −110 → −220. The $2,026.08 ticket is at Wednesday's −110. His special came down.
       Specials: node scripts/props/specials-w17.mjs nicks (200k sims; validation within 0.35). -->

## lede

The ball dropped early this year. **Jahmyr Gibbs** dropped it. **Jared Goff** dropped it. Jake Bates didn't drop
anything, he just kicked it wide right.

Three games in this league came down to Monday night, and all three were lost by **one Lion's negative points.**

- **Gibbs** lost a fumble, minus two. Kobe lost by **0.60.**
- **Bates** missed a 48-yarder, minus one. Prozan lost by **0.76.**
- **Goff** lost a fumble, minus two. Burnes lost by **1.20.**

Take away any one of those and the man who started him wins. So Kobe, who went 11-3 and was −290 for the title, is playing
for **$50.** **Burnes is playing Hunter to stay out of Bus Stop**, and the loser goes on January 16.

And **Noah Fonck is in the final.** He's 7-7. He was +340, then +260, then **+570.** Put ten dollars on him three weeks ago, let it
ride, and you have $1,061.28. The house opened him at −110 on Wednesday. If you got that price and he wins, the ticket pays **$2,026.08.**

Two thousand and twenty-six. The house didn't do that on purpose. It checked the multiplication twice and then sat quietly for
a minute.

He plays **Arnst**, who has spent four months demanding respect from the house's projections. On
Wednesday he got it, in writing: Arnst was the favourite, by **one point.** It lasted a day. **Christian McCaffrey** has a kidney issue and is expected to
miss the game, and now Fonck is **−220.** Fonck is the favourite. The house had to read that one twice, too.

There's also one more night of karaoke on the line. Happy New Year. Four jolly good fellows get paid, and one of them gets **$5.31.**

## Last Call at Bus Stop

<!-- printed by scripts/props/specials-w17.mjs
     Burnes gets what he asked for: loses, goes to Bus Stop: fair 48.6%
     Hunter goes: fair 51.4%
     Burnes beats Hunter by the 12.90 he won by in week 14: fair 35.2%
     Decided by 1.20 or less, Burnes's margin last week: fair 3.2%
     Both of them score under 100, and nobody deserves a ride home: fair 2.6%
     Justin Tucker, signed this week, gives Hunter 12: fair 19.4%
     All nine karaoke songs get sung before next year's draft: fair 25.0% (house judgment, no model) -->

**Burnes and Hunter.** The loser spends a day at Bus Stop, open to close. It's booked for **Wild Card Saturday, January 16.** Every beer he
drinks takes an hour off. Every ten beers the rest of you drink puts an hour back on.

Burnes, after losing to Chris:

> "I'm super down for the bus stop punishment tbh"

You can't be super down for a punishment. At that point it's a reservation.

The house is obliged to report that he's **−125 to avoid it.** He's beaten Hunter twice this year, by 22.12 and by 12.90. The man wants
to go to the bar, and his own team is the thing standing in the door.

**Hunter** doesn't want to go and has a better case for it. On the week he lost to Oanta, he offered his own market report:

> "Death by Foreign War in FF 📉"

> "Death by Foreign War in IRL 📈"

The house doesn't take action on the second one.

- Burnes gets what he asked for: loses, goes to Bus Stop: **Yes −110** · **No −125**
- Hunter goes: **Yes −125** · **No −110**
- Burnes beats Hunter by the 12.90 he won by in week 14: **Yes +165** · **No −230**
- Decided by 1.20 or less, Burnes's margin last week: **Yes +2850** · **No −2400**
- Both of them score under 100, and nobody deserves a ride home: **Yes +3500** · **No −2400**
- Justin Tucker, signed this week, gives Hunter 12: **Yes +380** · **No −650**
- All nine karaoke songs get sung before next year's draft: **Yes +270** · **No −420**

## One More Song

<!-- printed by scripts/props/specials-w17.mjs
     The Bus Stop double: Burnes or Hunter sings AND goes to Bus Stop: fair 32.9%
     Somebody with a clean tab sings: Arnst, Chris, Kobe or Burnes: fair 41.2%
     A finalist sings, and gets paid at least $100 to do it: fair 29.2%
     Prozan sings and Kobe picks: fair 4.8%
     The champion picks the song: fair 11.3% -->

**Karaoke's on this week, for the eight teams with a game.** Low score sings, high score picks. Kunal, Keeyan, Jacob and Rohan are finished, so they can't be
asked to sing. They can be asked to film.

**Oanta is the +240 favourite.** He owes two already, and this would be three. **Arnst** is next at **+280**, now that he's without McCaffrey. Then come **Hunter, +370**, and **Burnes, +400**,
who are playing each other for Bus Stop. One of those two could lose the game, the Saturday and the microphone in one weekend.

**Kobe is −150 to pick.** He's projected for 159.4, he's playing for fifty dollars, and he's in no mood. Whoever sings, it's going to be a cruel one.

- The Bus Stop double: Burnes or Hunter sings AND goes to Bus Stop: **Yes +185** · **No −260**
- Somebody with a clean tab sings: Arnst, Chris, Kobe or Burnes: **Yes +125** · **No −170**
- A finalist sings, and gets paid at least $100 to do it: **Yes +220** · **No −320**
- Prozan sings and Kobe picks: **Yes +1850** · **No −2400**
- The champion picks the song: **Yes +720** · **No −2050**

Nobody has sung since the first session, and it all comes due after Bus Stop. The tab, before this week's:

- Week 7: **Fonck** owes "Or Nah."
- Week 10: **Oanta** owes, and **Arnst** picks.
- Week 11: **Hunter** owes, and **Arnst** picks.
- Week 12: **Fonck** owes, and **Kobe** picks.
- Week 13: **Prozan** owes, and **Rohan** picks.
- Week 14: **Rohan** owes, and **Prozan** picks.
- Week 15: **Oanta** owes, and **Arnst** picks.
- Week 16: **Rohan** owes, and **Kunal** picks.

That's eight songs, and this week makes nine. Fonck, Oanta and Rohan have two each. That's an EP.

## New Year, New Me

<!-- printed by scripts/props/specials-w17.mjs
     Fonck keeps his running backs: Bijan, the 1.01, scores 20: fair 35.9%
     Bijan outscores Gibbs, the pick right behind him: fair 30.8%
     Rashee Rice matches the 19.6 Kobe benched last week: fair 14.6%
     Rice outscores T.J. Hockenson, who has his spot as of Wednesday: fair 53.9%
     Samaje Perine scores 31.6 again for Prozan, on the field or on the bench: fair 0.669%
     Perine outscores Brian Robinson, who has his spot as of Wednesday: fair 71.2%
     Kenneth Walker outscores Ameer Abdullah, who has his spot as of forever: fair 98.9%
     Arnst congratulates somebody before the games are over, a third straight week: fair 80.0% (house judgment, no model)
     Brock Purdy scores four times what he scored last week (4.64): fair 57.5% -->

Everybody makes resolutions. The house has made one for each of you, since it's seen the tape.

- **Fonck:** Stop giving away running backs. He cut Josh Jacobs in September. He gets Bijan back this week, so he's one for two.
- **Arnst:** Find a new jinx. Week 15, at noon: "Congrats kunal. You were due." Week 16, at 4:11 on Sunday: "I guess Prozan.AI was right." He won both. Nobody's falling for a third one, and everybody will.
- **Kobe:** Start **Rashee Rice.** He signed him at 7:34 on Christmas morning, unwrapped him, and put him on the bench. Rice scored **19.6.** Nico Collins scored 4.3. Kobe lost by 0.60.
- **Prozan:** Read his own bench. **Samaje Perine had 31.6** on it and Audric Estime had 23.7. Brian Robinson started and scored 5.2. Prozan lost by 0.76.
- **Burnes:** Be careful what he asks for. See above.
- **Hunter:** Cover a spread. He's **3-12**, the worst in the league.
- **Chris:** Open the app.
- **Oanta:** Rest the voice.
- **Rohan:** Learn a second song. He owes two now.
- **Jacob:** Find out who told him Joe Milton was starting. Milton scored zero while Dak Prescott scored 21.88 on the bench.
- **Keeyan:** Win one that counts. He went 9-5 and then 0-2.
- **The house:** Start a defence. It scored **153.38**, the high of the week, with that slot empty.

It's Wednesday, and here's how the resolutions are going. Kobe has T.J. Hockenson in his lineup and Rice on the bench. Prozan has Brian Robinson in and
Perine out. Chris still has **Ameer Abdullah** in and Kenneth Walker out. The gym's open and nobody has scanned a card.

- Fonck keeps his running backs: Bijan, the 1.01, scores 20: **Yes +160** · **No −220**
- Bijan outscores Gibbs, the pick right behind him: **Yes +200** · **No −290**
- Rashee Rice matches the 19.6 Kobe benched last week: **Yes +540** · **No −1100**
- Rice outscores T.J. Hockenson, who has his spot as of Wednesday: **Yes −140** · **No +100**
- Samaje Perine scores 31.6 again for Prozan, on the field or on the bench: **Yes +14000** · **No −2400**
- Perine outscores Brian Robinson, who has his spot as of Wednesday: **Yes −330** · **No +220**
- Kenneth Walker outscores Ameer Abdullah, who has his spot as of forever: **Yes −2400** · **No +8200**
- Arnst congratulates somebody before the games are over, a third straight week: **Yes −610** · **No +370**
- Brock Purdy scores four times what he scored last week (4.64): **Yes −160** · **No +120**

## The Countdown

<!-- printed by scripts/props/specials-w17.mjs
     TEN: a $10 ticket turns into $2,026. Fonck wins the title: fair 64.7%
     NINE: the final is decided by 9.26 or less, their week-eight margin: fair 22.3%
     EIGHT: all eight teams still playing score 100: fair 34.8%
     SEVEN: Fonck, who went 7-7, wins by 7 or more: fair 55.9%
     SIX: six Kobe starters score 15 or more, a week late: fair 27.1%
     FIVE: Kobe finishes fourth and collects $5.31: fair 20.5%
     FOUR: all four underdogs win: fair 0.795%
     THREE: the final is decided by 3 or fewer: fair 7.4%
     TWO: both finalists score 150: fair 1.4%
     ONE: a finalist wins by less than a point again: fair 2.5%
     HAPPY NEW YEAR: Fonck wins it all AND Burnes gets the bar tab he asked for: fair 31.6% -->

Grab a glass. Count it down with the house.

- TEN: a $10 ticket turns into $2,026. Fonck wins the title: **Yes −230** · **No +165**
- NINE: the final is decided by 9.26 or less, their week-eight margin: **Yes +320** · **No −510**
- EIGHT: all eight teams still playing score 100: **Yes +165** · **No −230**
- SEVEN: Fonck, who went 7-7, wins by 7 or more: **Yes −150** · **No +110**
- SIX: six Kobe starters score 15 or more, a week late: **Yes +240** · **No −360**
- FIVE: Kobe finishes fourth and collects $5.31: **Yes +350** · **No −590**
- FOUR: all four underdogs win: **Yes +12000** · **No −2400**
- THREE: the final is decided by 3 or fewer: **Yes +1150** · **No −2400**
- TWO: both finalists score 150: **Yes +6600** · **No −2400**
- ONE: a finalist wins by less than a point again: **Yes +3700** · **No −2400**
- HAPPY NEW YEAR: Fonck wins it all AND Burnes gets the bar tab he asked for: **Yes +195** · **No −280**

Last week's partridge, any game decided by less than a point, was **+970.** It hit twice.

## The Chosen One

Fonck, after beating Kobe:

> "Kobe this was karma for stealing Bowers and Gibbs."

> "I gave you a chance."

> "I am Muad'Dib"

> "(Jew)."

Let the record show how Kobe stole them. He took **Gibbs second overall**, because Fonck had the first pick and took Bijan. He
got **Bowers in a trade**, which Fonck accepted. That's two crimes, and the victim signed for both.

Fonck still won. Bijan didn't play. **Pat Bryant had 27.1**, Allen had 26.14 and Justice Hill had 17.3. His all-play record
is **50-104.** When a game's within five points, he's **4-1.** That's either a prophecy or a rounding error.

Muad'Dib could see the future. The house can see about 64.2% of it.

## Auld Lang Goff

<!-- printed by scripts/props/specials-w17.mjs
     The title game is decided by 2 or less, one lost fumble: fair 4.9%
     Any of the three games that matter is decided by 2 or less: fair 12.8%
     Jahmyr Gibbs scores 24.4 again: fair 46.9%
     Jake Bates finishes with 4 or fewer again: fair 25.9%
     Jared Goff beats the 13 he gave Burnes: fair 62.9%
     The four Lions still starting for somebody combine for 65: fair 39.1% -->

Arnst had called his shot. "Manifesting jake bates donut," he wrote on Sunday. Bates finished with **4.0**, and the miss was the game.

Kunal, on Burnes's quarterback:

> "pathetic down the stretch from goff"

Chris, who had just beaten him:

> "Lead his team to a win over one of the best defenses in the nfl and sent burnes to the kennel"

They're both right. Goff lost a fumble **in the fourth quarter**, and he won the football game. He also won Chris a game he'd left **34.6 points** on the bench for.
Ameer Abdullah, whom nobody can explain, scored his first touchdown of the season. Chris won by 1.20.

Old acquaintances should be forgot. The Lions are at Chicago on Sunday, and Kobe, Prozan and Burnes are all starting them again.

- The title game is decided by 2 or less, one lost fumble: **Yes +1800** · **No −2400**
- Any of the three games that matter is decided by 2 or less: **Yes +630** · **No −1500**
- Jahmyr Gibbs scores 24.4 again: **Yes −100** · **No −135**
- Jake Bates finishes with 4 or fewer again: **Yes +260** · **No −390**
- Jared Goff beats the 13 he gave Burnes: **Yes −210** · **No +150**
- The four Lions still starting for somebody combine for 65: **Yes +140** · **No −190**

## Your New Year's Schedule

<!-- printed by scripts/props/specials-w17.mjs
     New Year's Eve: Justice Hill, Fonck's only player going, scores 17.3 again: fair 18.4%
     New Year's Eve: Hill outscores Derrick Henry, his own teammate, who starts for Burnes: fair 52.2%
     New Year's Eve: Burnes is still up at midnight with 45 (Higgins, Henry, Lane): fair 28.9%
     Saturday: Kelce and the Chiefs give Arnst 25: fair 28.0%
     Sunday: Fonck's Josh Allen scores 30: fair 22.8%
     Monday: Arnst trails going in and is still alive, down 20 or less with Stroud left: fair 22.9%
     Monday: C.J. Stroud wins the title for Arnst, who was losing at kickoff: fair 16.9% -->

**New Year's Eve, Ravens at Bengals.** Fonck has one man going, **Justice Hill.** Burnes has three: Tee Higgins, Derrick Henry and Ja'Kobi Lane.
If you're in the toilet bowl and also at a party, that's one screen for each.

**New Year's Day.** No football. Go to the gym. It'll be packed until about the ninth.

**Saturday, Chiefs at Chargers.** Arnst has **Travis Kelce** and the Chiefs defence. Chris has Kenneth Walker, if he's heard.

**Sunday.** Nearly everybody else. Josh Allen is in Miami, with the top seed there to be clinched.

**Monday, Texans at Packers.** Fonck will be finished. Arnst will have one man left, **C.J. Stroud.** So it can come down to Monday night again. A bit more than a fifth of the time,
Arnst starts Monday behind by twenty or less with Stroud to play. The Lions won't be available to ruin it.

- New Year's Eve: Justice Hill, Fonck's only player going, scores 17.3 again: **Yes +410** · **No −720**
- New Year's Eve: Hill outscores Derrick Henry, his own teammate, who starts for Burnes: **Yes −130** · **No −105**
- New Year's Eve: Burnes is still up at midnight with 45 (Higgins, Henry, Lane): **Yes +220** · **No −320**
- Saturday: Kelce and the Chiefs give Arnst 25: **Yes +230** · **No −340**
- Sunday: Fonck's Josh Allen scores 30: **Yes +310** · **No −490**
- Monday: Arnst trails going in and is still alive, down 20 or less with Stroud left: **Yes +310** · **No −480**
- Monday: C.J. Stroud wins the title for Arnst, who was losing at kickoff: **Yes +450** · **No −840**

## settled

**Three and three, Brier 0.319.** The house had Kobe at −1250. He lost by six tenths of a point.

It got the fifth-place game right, which was its own. Usual conflict of interest disclosed.

## Last Week's Specials, Settled

- Fonck reaches the final: **Yes +570 wins.** The ghost pointed at a grave, and it was Kobe's.
- Arnst beats Prozan: **Yes +115 wins.** Over 126.9: **Yes −105 wins.** Within 7.96: **Yes +390 wins.** Prozan.AI's Title Favorites meet in the final: **No −120 wins.**
- Three French hens, Chris and Burnes within 3: **Yes +1150 wins.**
- Two turtle doves, both semifinal dogs: **Yes +1450 wins.**
- The partridge, any game by less than 1: **Yes +970 wins**, with one to spare.
- Eleven pipers **Yes +250 wins.** Seven swans **Yes +390 wins.** Ten lords **Yes −110 wins.** Six geese **Yes −520 wins**, and the goose was Brock Purdy at 4.64.
- Twelve drummers, nine ladies, eight maids, five golden rings, four calling birds: **all No.**
- Josh Allen scores 25 on Christmas: **Yes +145 wins.** Fonck's three presents total 50: **Yes +220 wins**, with 57.24.
- Oanta to the Bus Stop final, Chris to the Bus Stop final, Chris to Bus Stop: **No, No and No.**
- Hunter v Burnes in the Bus Stop final, from week 15: **Yes +320 wins.** Somebody from Prozan.AI's Toiletbowl tier goes: **Yes −200 wins** already, because it's both of them.
- Oanta goes to Bus Stop: **No −920 wins.** The week-15 singer goes: **No −940 wins.** Same man, same relief.
- The champion is Kobe or someone who traded with him: **live**, and it needs Fonck. The all-play frauds win the title, +850: **live**, and it needs Fonck.
- The roommates send someone to Bus Stop: **live**, and it needs Burnes to lose. So does Burnes.
- Rodgers and the French girls: **still open.**

## Auld Lang Syne

The house picked winners at **58-36** this season. It went 48-46 against the spread. Its Brier score was **0.2549**, and a coin gets 0.2500. Sixteen
weeks of simulations, and it lost to a quarter.

- **Best score:** Arnst, 210.54, week 10. Against the house.
- **Worst score:** Oanta, 53.52, also week 10.
- **Biggest blowout:** Kobe over the house by 88.94, in week 1.
- **Closest game:** Fonck over Chris by **0.04**, in week 3. It was all there from the start.
- **Biggest upset:** Hunter at **+620**, week 13. Against the house. The house is sensing a theme.
- **Best against the spread:** Arnst, 12-4.

For auld lang syne, then. Thanks for reading. The window's open until Sunday.

## bench

**Prozan left 40.04** and lost by 0.76. Kobe left 23.6 and lost by 0.60. **Arnst left nothing.** He played his best possible lineup and won by
less than a point, which is the difference between a finalist and a man with a really good bench.

## card

The top row is the championship. Then third place, which pays $50 to the winner and $5.31 to the loser. The toilet bowl final is next, and the loser goes to Bus Stop. Chris and Oanta play for ninth. Everybody else is done.

## matchup:4-11

**Respect vs. destiny.** Fonck won in week eight, 109.86 to 100.60, as a **+210** underdog, because of course he did. Arnst has beaten his projection
by five and a half a week, and he was finally favoured, for a day. Without McCaffrey he's getting **11.5.** $450 to the winner, $100 to the other guy.

## matchup:8-7

**The game everybody had as the final.** Prozan.AI picked these two for the title. They got the date right. Prozan won in week eight by 7.72. Kobe has the highest
projection on the board, **159.4**, for the buy-in back.

## matchup:10-12

**The Bus Stop final.** Burnes is a one-point favourite over a team he's beaten twice. One of these men has said he'd enjoy losing. Bet accordingly.

## matchup:5-9

**Two men who got out.** They're playing for ninth. Oanta won in week eleven, 121.16 to 98.94. Chris is −510 if he starts Kenneth Walker, and he hasn't.

## punishment

**Eight runners, one microphone.** Only teams with a game can sing. Oanta's the **+240** favourite, for what would be his third.

## punishment-paired

**Kobe is −150**, a week after he needed it.

## joint

Oanta sings for Kobe at **+740.** Kobe's in all but one of these.

## season

**Fonck −220, Arnst +160.** It was Arnst −120 on Wednesday, before McCaffrey was expected to miss it. Everybody else's season has a number on it already. Kobe was **−290** a week ago and can't finish higher than third.

Fonck was **+20000** in week 14. If he wins, the champion is a man who was 200-to-1 in December, with the eleventh-best all-play record in
a twelve-team league. The house will frame it.

**The money:** $450, $100, $50 and **$5.31**, which is what a season of interest came to.

**Bus Stop:** Hunter **−125**, Burnes **−110.** Wild Card Saturday, January 16. Dress warm.
`,g1=`---
league: nicks
week: 2
headline: THE KARAOKE ISSUE
byline: The House · Week 2
---

<!-- NICK'S SPORTSBOOK · week 2 · seed 1592606662
     Every lowercase heading is a SLOT and lands in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped. -->

## lede

<!-- kdutta 85.66, low, priced +980 (7th of 12). Projected 130.6. Bench had 37.7 on it.
     A5Kobe 174.6, high, was the +460 SONG SELECT favourite and won it. -->

**The commissioner of this book finished last and now has to sing about it.** That is
the week-one story in Nick's Sticky Fantasy, and the house would like the record to show that it did
not see it coming: Garbers mirror selfie opened the season priced +980 to be the low
scorer, seventh on a twelve-horse board, projected for 130.6 points. He scored 85.66.
Nobody else in the league finished within 27 points of that number.

What makes it *karaoke* rather than merely bad luck is the bench. There were 37.7 points
sitting on it — Isaiah Likely for 27.8, Denzel Boston for 13.9, Alec Pierce for 10.1 —
which means the roster that scored 85.66 had 123.4 available to it. Play the optimal
lineup and he finishes ninth, keeps his dignity, and this column is about something
else. Instead there is a night at Silver Clouds coming, and the song belongs to
A5Kobe, who put up 174.6 and was the only seat on the board the house actually called
right.

There is a second half to that joke, and it is that Kobe left 24.3 on *his* bench too —
Jalen Coker (haha), 33.8. He won the scoring title by exactly thirty points while sitting the
single best performance on his own roster. That is the state of play after one week: the
two loudest results on the sheet were both produced by managers who were not paying full
attention.

## settled

<!-- 3-3 SU, 3-3 ATS, 3-3 totals. Brier 0.251 vs 0.25. Expected 3.27 chalk wins, got 3. -->

Three-and-three, three-and-three, three-and-three. The book split every category it
posted, which sounds like a wash until you look at the Brier score: **0.251, against
0.250 for a model that calls every game a coin flip and goes home.** One week in, this
entire apparatus — 25,000 simulations, a variance model fitted on a full season of
residuals, a scoring dot product accurate to two hundredths of a point — is performing
one thousandth of a point worse than a man with a quarter.

That is not a disaster, it is a sample size of six. But the house said it would print
this number every week whether it flattered the model or not, so there it is, and it is
going to sit there until the model earns something better.

## bench

The most expensive Sunday in the league, and it is not close. Second place is Perc
Thuggins, who left Christian Watson's 32.7 on the bench and still won his game by 1.44 —
which is the cheapest possible way to make this list and he should enjoy it while it
lasts.

## card

Five of the six games this week are inside a touchdown and four of them are priced
identically at −140. This is what a flat league looks like when nothing has happened
yet: one real edge, one pick'em, and a middle you could shuffle.

## matchup:8-10

<!-- Beriousbeast −210 / −11.0, proj 140.6 vs 129.4. Last week 174.6 (+35.6) and 142.2 (+4.9). -->

The only line on the board with an opinion. Beriousbeast projects 140.6 — eleven clear
of George Droyd and the highest number in the league — and is still only a **62.9%
favourite**, which is the whole thesis of this book in one row. The best roster in a
twelve-team league, coming off a 174.6, laying eleven points, and it is barely a
two-to-one shot. Fantasy does not do locks.

## matchup:1-12

<!-- Garbers mirror selfie −120 / PK, proj 127.7 vs 127.6. Last week 85.66 and 120.96. -->

A genuine pick'em: 127.7 against 127.6, the closest projection on any of the three
sheets. The house has no read here and declines to pretend otherwise. Worth noting only
that one of these two seats scored 85.66 last week and is still projected dead level
with his opponent, which is the model telling you — politely — that last Sunday was
about the lineup card, not the roster.

## matchup:4-5

<!-- Chris's seat scored 141.66 vs 120.7 projected (+20.96), biggest riser 3.8% → 5.9%.
     Renamed himself on Sleeper this week: "Need TE HMU". Week 1's sheet keeps the old nameplate. -->

The seat this book buried in week one went out and scored 141.66 against a projection of
120.7 — the second-biggest beat in the league — and has been the biggest riser on the
futures board ever since, from 3.8% to 5.9% to win it all. He is still the seat with the
worst roster by the numbers. He is no longer the seat with the worst week.

He has also, finally, named his team. The house had taken the liberty of doing it for him
after Cal lost to UCLA on opening weekend, and that nameplate is not coming down — it is
still there on the week-1 sheet, where it was true, and it will be there in December. From
this week the sheet prints what he actually chose, which is **Need TE HMU**, filed on the
same weekend the low scorer of this league left 27.8 points of tight end on his bench.
Somebody in this room should answer that ad.

## punishment

<!-- Board favourite was Cal's seat at +370; kdutta came in at +980, 7th of 12. -->

The board's own favourite last week was Chris at +370. He finished fifth from the top.
This is a 12-runner market where the leader is barely an 11% shot, so being wrong is the
default state — but it is worth saying plainly that the singer came off the seventh line.

## punishment-paired

Called it. Beriousbeast was the +460 favourite to be the week's high scorer and was the
week's high scorer, which means he now owns a song selection, and everyone in this league
should be slightly worried about what a man who benches a 33-point receiver considers
funny.

## joint

Nothing landed — the pairing that actually came in was Garbers mirror selfie singing for
Beriousbeast, at +6100, which the sheet priced and did not feature. Six joints were on
the board. The one the house buried at the bottom is the one that hit. Read that however
you like.

## THE INTEREST WATCH

Fourth place in this league pays the interest accrued on six hundred dollars sitting in a
savings account at 4.50%. The pot started earning on 1 September. As of this sheet it has
generated **roughly a dollar.** By the payout, it will be about $8.75 if Rohan ever decides to pay.

Somebody is going to finish fourth in a fourteen-week season, beat eight other managers,
survive a playoff round, and receive a sandwich's worth of compound interest. The panel
on the season page ticks it live. 
`,y1=`---
league: nicks
week: 3
headline: THE PHANTOM QUARTERBACK
byline: The House · Week 3
---

<!-- NICK'S SPORTSBOOK · week 3 · seed 1592614613
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped. -->

## lede

<!--
     biggest edge: Beriousbeast −260 over Got My Noahs in Paris (67.1%, −14.5)
     closest game: Nonchalant Dreadhead vs Return of the Menace at −145 (54.8%)
     highest total: 266.5
     last week: Perc Thuggins 158.5 high, George Droyd 75.1 low
     the book went 6-0 on favourites, Brier 0.201
     Need TE HMU: favourite −150 only because Bo Nix (FA, 16.8) fills his QB slot.
       Without him: 113.1 vs 125.2. Caleb Williams doubtful. Zero transactions in rounds 1–3.
-->

**Last week the house lost to a coin. This week it went six-for-six.** Every favourite on
the week-2 board won, and every one of them covered. None of them was priced better than
63%, most sat at 54%, and stringing all six together was a 2.8% proposition: a **+3400
chalk parlay** that nobody in this league had the nerve to bet, because it was six
games at −140 and every one of them looked like a coin flip. They were coin flips, and
all six came up heads.

The house would love to call that skill. It will settle for the Brier score, which went
from 0.251 (lost to the quarter) to **0.201**. That's the largest one-week improvement
any model has ever made in a twelve-team league with a karaoke forfeit, as far as the
house knows.

Then the house went and made Chris a favourite. **Need TE HMU is −150 this week** and
has no starting quarterback. Caleb Williams is doubtful, nobody else on the roster
plays the position, and Chris hasn't made one transaction in this league all season. The
book now prices an empty slot as the best free agent available, which here is Bo Nix at
16.8 points. Chris doesn't own Bo Nix. Chris has never looked at Bo Nix. Take Nix out and
Chris is a 12-point underdog. That's the line. Whether the house is being generous or
prophetic depends on one waiver claim that only one man can make.

## settled

<!--
     favourites 6-0 SU, 6-0 ATS, totals 2-4 over
     Brier 0.201 vs 0.25 for a coin flip; expected 3.3 chalk wins, got 6
     low scorer George Droyd 75.1 — priced +1050, 10 of 12
     high scorer Perc Thuggins 158.5
     joint: did not hit
     biggest beat: Perc Thuggins 158.5 vs 129 projected (+29.5)
     biggest miss: George Droyd 75.1 vs 129.4 projected (-54.3)
-->

Six and oh, straight up and against the number. The model expected 3.3 favourites to
win. It got six, and the house wants the math on the record before anyone starts
asking for bigger lines: the model didn't get smarter between Tuesdays. It said
54% six times and got every one right, which happens about once every thirty-five weeks.
Last week it said 54% six times and went 3-3. Both results mean the same thing, and the
Brier score will eventually say so.

The totals went 2-4, with four unders. That's because Beriousbeast and George Droyd
combined for **177.88** against a posted 269. That's not an under, it's a missing
persons report.

## bench

<!--
     George Droyd left 43.7 — Tre Tucker 22.9, Jake Ferguson 20.3, Brenton Strange 3.7
     Perc Thuggins left 25.9 — Davante Adams 39.5, Mark Andrews 10.9
     Got My Noahs in Paris left 19.1 — Sam LaPorta 17.2, Carnell Tate 5.7
     MBurnes: 75.1 + 43.7 = 118.8 optimal vs 102.78 → would have WON by 16, and not sung.
-->

Here's the sentence that decides who sings. George Droyd scored 75.1 and lost by
27.68. His bench had 43.7 on it: Tre Tucker for 22.9, Jake Ferguson for 20.3. **The
optimal lineup scores 118.8, wins the game by sixteen, and hands the microphone to
somebody else.** MBurnes didn't lose to Beriousbeast. He lost to his own roster
settings, and he'll be singing about it.

Honourable mention, for the second week running, goes to Perc Thuggins. He benched a
**39.5-point Davante Adams** and was the week's high scorer anyway. Week one he benched a 32.7 and won by 1.44. At this point
the bench isn't a mistake, it's a handicap he plays with on purpose so the rest of the
league stays interested.

## matchup:5-11

<!-- Need TE HMU vs Gus’s Balls
     −150 / +110 — 56% fair
     spread −4.5, total 254
     projected 129.9 vs 125.2
     QB slot: Bo Nix 16.8, off waivers. Without him 113.1 — a 12-point dog.
     last week Need TE HMU: 111.6 (projected 124.5, -12.9)
     last week Gus’s Balls: 117.1 (projected 123.6, -6.5)
-->

The most honest line on the board, and it sits on top of a player who isn't on the
roster. Put Bo Nix in Chris's QB slot and he's a 56% favourite. Leave it empty and he
was a +210 karaoke favourite on the first draft of this sheet. The book had to choose
what to price, and it chose optimism.

Consider what Chris has built. The team is named **Need TE HMU**, and the roster carries
two tight ends and zero healthy quarterbacks. He answered his own ad and then ran out of
the one position every team needs. Somebody in this league should text him "QB HMU" and
see whether it's the week he checks his phone.

Gus's Balls is 0-2 and the karaoke favourite at +560. If Chris doesn't claim a
quarterback, this game becomes a race to the bottom between the two people least
prepared to win it.

## matchup:4-3

<!-- Nonchalant Dreadhead vs Return of the Menace
     −145 / +105 — 54.8% fair
     spread −4.0, total 261
     projected 133.2 vs 129.2
     last week Nonchalant Dreadhead: 149.2 (projected 128.2, +21.0)
     last week Return of the Menace: 134.5 (projected 130.9, +3.6)
-->

Two 2-0 teams, four points apart, priced like the pick'em it is. Someone leaves this
game undefeated and someone leaves it learning the standings were a rumour. It's the
closest game on the card and the only one where the house would take either side
without complaint.

## matchup:8-9

<!-- Beriousbeast vs Got My Noahs in Paris
     −260 / +185 — 67.1% fair
     spread −14.5, total 266
     projected 140.6 vs 126.4
     last week Beriousbeast: 102.8 (projected 140.6, -37.8)
     last week Got My Noahs in Paris: 92.3 (projected 127.5, -35.2)
-->

Beriousbeast scored 102.78 last week, 37.8 under his projection, and still won by
27, because his opponent's lineup card stopped at 75.1. That's the kind of luck
people get in the first month and complain about not having in December.
He's still the biggest favourite on the board, still the title favourite at 19.5%, and
still the man who picks the song if the song-select board is right (+430).

## punishment

<!-- KARAOKE — low scorer
     Gus’s Balls +560 (12.2%)
     Got My Noahs in Paris +590 (11.6%)
     Comet club? +590 (11.5%)
     week 2: George Droyd 75.1, priced +1050 (10th of 12). Perc Thuggins picked the song.
     TODO(kunal): the song, and how it went. Replace the bracketed line below.
-->

Week two's singer came off the tenth line of twelve at +1050, which is the second
straight week the karaoke market has been won by a longshot. 

Burnes and Kunal will sing together this weekend in honor of Theta Zeta DKE's 150th anniversary. 
How appropriate.

This week's board is the flattest it's been. The top three are separated by less than
a point of probability and nobody is better than a one-in-eight shot. The only seat
that was a real favourite, Chris at +210, was taken off the board by a free agent he
hasn't claimed.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +430 (15%)
     Perc Thuggins +560 (12.2%)
     Haircut Haircut 🗣️ +560 (12.1%)
-->

Perc Thuggins earned the honor to pick the song after benching 39.5 points to do it. He's +560
to pick again. The house wouldn't put him past benching his quarterback just to make
it interesting.

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: Need TE HMU QB Bo Nix 16.8
-->

One slot on this page is marked **waivers**: Chris's quarterback. From this week on,
the book prices a slot nobody on the roster can fill as the best free agent who could.
It's a better guess than zero, and it's generous to exactly one person.

## THE INTEREST WATCH

Fourth place's prize has been in the bank for 23 days at 4.50 APY and has earned
**about $1.70**. It's up fifty-two cents on the week, which beats George Droyd.
`,k1=`---
league: nicks
week: 4
headline: FOUR HUNDREDTHS
byline: The House · Week 4
---

<!-- NICK'S SPORTSBOOK · week 4 · seed 1592621476
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.

     House rule for this book: Nick's prose never cites another league. -->

## lede

<!--
     biggest edge: Haircut Haircut 🗣️ −410 over Gus’s Balls (74.9%, −22.5) — biggest line this book has posted
     closest game: Return of the Menace vs Need TE HMU at −125 (52.1%)
     highest total: 281
     last week: Perc Thuggins 172.4 high, Death By Foriegn War  85.9 low
     the book went 5-1 on favourites, Brier 0.191
     Chris: first transaction of the season, Kirk Cousins (FA) Sun 2026-09-27 15:27 ET, dropped Jalen Nailor.
       Cousins 22.22. Lost 121.92–121.96. Golden 21.0 benched. Trey Smack (K) scored 1.
       Wed: waived Oronde Gadsden (TE) for Ollie Gordon.
-->

**Last week the house told Chris he needed a quarterback. He went and got one.** At
3:27 on Sunday afternoon, with the early games already underway, Chris made the first
transaction of his season: Kirk Cousins, off the street, for Jalen Nailor. Cousins threw
for 22.22 points. The house had priced Chris's empty slot at 16.8. On the one day he
finally listened, he beat the house's own guess by five and a half points.

He lost by **0.04**.

That's four hundredths of a point. In this scoring system it's less than half a yard
of rushing. It's a running back falling forward instead of backward. It's also the
1 point Trey Smack scored all day, which means one more extra point would have won it. Chris
also had Matthew Golden's 21 points on the bench. This week the book has him
as the closest thing on the card to a coin flip, against the one man in this league who
knows exactly how he feels.

## settled

<!--
     favourites 5-1 SU, 4-2 ATS, totals 1-5 over
     Brier 0.191 vs 0.25 for a coin flip; expected 3.5 chalk wins, got 5
     low scorer Death By Foriegn War  85.9 — priced +670, 4 of 12
     high scorer Perc Thuggins 172.4
     joint: did not hit
     biggest beat: Perc Thuggins 172.4 vs 136.7 projected (+35.7)
     biggest miss: Death By Foriegn War  85.9 vs 128.3 projected (-42.4)
     only loss: Need TE HMU −150, lost by 0.04
-->

Five and one. The book's only loss of the week was by four hundredths of a point, which
means the Brier score, **0.191**, is the best this book has posted, and still
technically slightly unlucky. Two weeks ago the model lost to a coin. It's now 11-1 on
favourites since, and the house would like everyone to note that it hasn't once asked
for credit.

The totals went 1-5. Four unders the week before, five this week. Two weeks running the book has set
totals too high, and that is a real finding, not a joke: the totals are built off
projections that assume everyone starts their best lineup. This league doesn't.
See the bench panel, which is where the missing points went.

## bench

<!--
     Got My Noahs in Paris left 32.6 — Jakobi Meyers 19.4, Houston Texans 13, RJ Harvey 10.7
     Death By Foriegn War  left 24.8 — Kenyon Sadiq 23.5, Justin Herbert 13.7, Rachaad White 11.1
     Need TE HMU left 24 — Matthew Golden 21, Romeo Doubs 7.9
     DBFW optimal 110.74 vs George Droyd 108.04 → would have WON by 2.70.
       Next-lowest score was Comet club? 87.94 → Keeyan99 sings instead.
     Perc Thuggins left 11.8 — Drake London 28.4 benched. Wk1 benched 32.7, wk2 Adams 39.5.
-->

**For the second week in a row, the karaoke singer had the escape route on his own
bench.** Hunter scored 85.92 and lost by 22.12. His bench had Kenyon Sadiq for 23.5
and Justin Herbert for 13.7. The optimal lineup scores 110.74, **wins the game by
2.70**, and hands the microphone to Comet club? at 87.94. Keeyan should send flowers.
Last week it was Burnes. The house is starting to think the bench in this league
isn't a bench. It's a waiting room for people who'd rather sing.

Then there's Perc Thuggins, who has now benched a 28-point player in **three straight
weeks**: 32.7 in week one, Davante Adams's 39.5 in week two, Drake London's 28.4 last
week. He's 3-0. Noah Prozan leads the league in points. At some point you have to stop calling
it a mistake and start calling it a strategy: Xon is playing this league with one hand
tied behind his back, and the rest of the league has not yet noticed it's losing to
the other hand.

## card

<!-- the board spans 248 to 281 on totals -->

Three teams are undefeated, and two of them play each other. Two teams are winless, and
they play each other too. And the two men who lost by a combined **half a point** last
week meet in the closest game on the card. Whoever made this schedule is either a genius
or has a group-chat leak.

## matchup:3-5

<!-- Return of the Menace vs Need TE HMU
     −125 / −105 — 52.1% fair
     spread −1.5, total 248
     projected 125.9 vs 123.9
     last week Return of the Menace: 113.9 (projected 129.2, -15.3) — lost by 0.46, left 9.4 on bench
     last week Need TE HMU: 121.9 (projected 129.9, -8.0) — lost by 0.04
-->

**The Half-Point Bowl.** Call lost by 0.46 last week. Chris lost by 0.04. Combined,
the two of them were half a point from 3-0 and 2-1. Instead they're 2-1 and 1-2,
playing each other at −125 in the closest game on the card.

The house can't decide if this is the most fair game of the week or the cruelest one.
One of them is about to lose for the second week in a row, and given how these two
lose, it'll probably be by less than a point. Chris, meanwhile, has done something since Sunday the house can only describe
as character development: on Wednesday he dropped a tight end. The team is still
called **Need TE HMU**. He's down to one. He might need one again.

## matchup:2-11

<!-- Haircut Haircut 🗣️ vs Gus’s Balls
     −410 / +270 — 74.9% fair — the biggest line this book has posted (prior 67.1%)
     spread −22.5, total 272
     projected 148.4 vs 125.4
     last week Haircut Haircut 🗣️: 136.7 (projected 136.9, -0.2)
     last week Gus’s Balls: 122.0 (projected 125.2, -3.2) — won by 0.04
-->

Gus's Balls won last week by four hundredths of a point and was rewarded with the
biggest line this book has ever posted: **−410**, a 22.5-point spread. That's how
the market works. Nobody gets paid for winning ugly. Haircut Haircut projected
136.9 last week and scored 136.7, which is the most boring and most reliable thing
anyone has done in this league all year.

## matchup:8-4

<!-- Beriousbeast vs Nonchalant Dreadhead
     −320 / +220 — 71% fair
     spread −19.0, total 277.5
     projected 149.1 vs 129.7
     last week Beriousbeast: 159.5 (projected 140.6, +18.9)
     last week Nonchalant Dreadhead: 114.4 (projected 133.2, -18.8)
     WITHOUT the trade: Beriousbeast 158.6 and −600. See THE TRADE DESK.
     Nonchalant: 3-0 on 394.0 PF, fewest of the three unbeatens. Benched Jalen Hurts (13.6) last week, won by 0.46.
-->

The battle of the unbeatens, and it isn't priced like one. Nonchalant Dreadhead is 3-0 on
the fewest points of the three undefeated teams, and won last week by 0.46 with Jalen
Hurts on the bench. That's a team that's either clutch or living on borrowed time,
and the book has an opinion on which.

Beriousbeast is −320. Before Wednesday night he was **−600**. What happened in between
has its own panel below.

## matchup:1-6

<!-- Garbers mirror selfie vs Comet club?
     −195 / +140 — 61.3% fair
     spread −9.0, total 251
     projected 130.8 vs 121.6
     last week Garbers mirror selfie: 129.9 (projected 131.3, -1.4) — 4th-highest score, lost by 42.56
     last week Comet club?: 87.9 (projected 126.8, -38.9)
     Comet club? is the karaoke favourite (+410) and the last-place favourite (15.3%).
-->

In the interest of full disclosure, the house's own seat is a −195 favourite. Last week
it scored the fourth-highest total in the league and lost by 42 to Perc Thuggins, which is
the fantasy equivalent of being the second-best band at a Metallica concert.

Comet club? is the favourite for karaoke **and** the favourite to finish last, and was
two points from singing last week, and only got out of it because Hunter got
there first. Keeyan has since dropped Jayden Daniels and added two receivers and a tight end. The house admires a man who reads
his own odds.

## matchup:9-12

<!-- Got My Noahs in Paris vs Death By Foriegn War 
     −190 / +135 — 60.8% fair
     spread −9.0, total 258.5
     projected 134.2 vs 125.5
     last week Got My Noahs in Paris: 104.7 (projected 126.4, -21.7)
     last week Death By Foriegn War : 85.9 (projected 128.3, -42.4)
     WITHOUT the trade: Got My Noahs 127.1 and −125.
     both 0-3. Last place: DBFW 13.4%, GMNiP lower.
-->

**The Bus Stop Invitational.** Both teams are 0-3, and between them they left 57.4 points
on their benches last week. One of them goes to 1-3 and starts talking about a
run. The other goes to 0-4 and starts pricing beers.

Got My Noahs in Paris is −190 here, and before Wednesday's trade this was a −125 coin
flip. The trade made his week. Whether it made his season is a separate question,
and the answer is in the panel below. He won't like it.

<!-- TODO(kunal): "Foriegn". Roast the spelling, or leave it alone? -->

## matchup:7-10

<!-- Perc Thuggins vs George Droyd
     −185 / +135 — 60.5% fair
     spread −9.0, total 281
     projected 146.1 vs 136.8
     last week Perc Thuggins: 172.4 (projected 136.7, +35.7)
     last week George Droyd: 108.0 (projected 133.5, -25.5)
-->

Perc Thuggins is 3-0, leads the league in points, and benched a 28-point receiver last
week. George Droyd sang two weeks ago and won last week. This game has the highest
total on the board, 281, because it's two offences and one man who may or may not
start them.

## THE LEVELS OF LOSING

<!-- Homage to the Simmons column; tiers are the house's own.
     DBFW: lost by 22.12, optimal lineup wins by 2.70, sings.
     jc199: lost 114.40–113.94, left 9.4 on bench.
     Chris: lost 121.92–121.96, Golden 21 benched, K scored 1. First transaction of the season (Cousins 22.22). -->

Not all losses are equal. The house ranks last week's, worst last.

**Level 3: The Waiting Room.** Hunter. Lost by 22, had the win on his bench, owes a
song anyway. Painful, but there was a fork in the road and he can point at the exact moment he
took the wrong one. You can sleep after a loss like that. Eventually.

**Level 2: The Rounding Error.** Call. Lost by 0.46 to a man who benched Jalen Hurts.
Left 9.4 on his own bench, roughly twenty times the margin. Any one of a dozen
decisions flips it, which means none of them did, which is worse.

**Level 1: The Four Hundredths.** Chris. Ignored the league for two weeks. Got told by
a sportsbook, in public, that he needed a quarterback. Got one, mid-Sunday, and the
quarterback **beat the house's projection by five points**. Did everything right for
the first time all season and lost by a number that doesn't show up on the scoreboard
unless you ask it to. The kicker scored one point. The house has no further notes.

## THE TRADE DESK

<!-- Trade executed 2026-09-30 20:57 ET, three days after these two played (Beriousbeast won by 54.82).
     Beriousbeast gets: Jared Goff, Puka Nacua, Dalton Kincaid
     Got My Noahs gets: Brock Purdy, Jaylen Warren, Brock Bowers, Malik Nabers
     Counterfactual: nicks w4 rebuilt in scratch with ONLY these 7 players swapped back; same seed,
     same projections, waiver moves kept. Caveat: 4-for-3, so pre-trade Beriousbeast carries one extra bench body.
                      week 4        line      rest of season   title
     Beriousbeast    158.6→149.1   −600→−320   118.3→118.0     19.9%→19.7%
     Got My Noahs    127.1→134.2   −125→−190   109.8→109.1      5.1%→4.8%
     TODO(kunal): who started it? any group-chat context? -->

On Wednesday night, three days after Beriousbeast beat Got My Noahs in Paris by 55 points, the
two of them made a seven-player trade. Beriousbeast sent **Brock Bowers, Malik Nabers,
Brock Purdy and Jaylen Warren**. He got back **Jared Goff, Puka Nacua and Dalton
Kincaid**.

The house rebuilt this week's sheet with the trade reversed: same seed, same
projections, nothing else changed. Here's the grade.

**This week:** Beriousbeast got 9.5 points worse, in the one game all year against
another unbeaten team. His line dropped from −600 to −320. Got My Noahs got 7.1 points
better and went from a −125 coin flip to −190. A clear win for the 0-3 team.

**Rest of season:** both teams got *worse*. Beriousbeast drops from 118.3 a week to
118.0. Got My Noahs drops from 109.8 to 109.1. Title odds go 19.9% to 19.7% and 5.1% to
4.8%.

So the trade is a **loss-loss**. Each side gave up a little of its future so one of
them could win a single October game. That's the rarest trade in fantasy football, and
the house has never seen a grade it liked more.

## punishment

<!-- KARAOKE — low scorer
     Comet club? +410 (15.8%)
     Need TE HMU +480 (13.9%)
     Death By Foriegn War  +540 (12.5%)
     week 3: Death By Foriegn War 85.9, priced +670 (4th of 12). Perc Thuggins picked the song — 2nd straight week.
     BACKLOG (as of 2026-10-01): nobody has sung yet.
       wk1 Garbers mirror selfie (kdutta — the house) · wk2 George Droyd (MBurnes) · wk3 Death By Foriegn War (Hunter)
     Not this weekend either: some of the boys are in Costa Rica. Maybe week 5.
-->

**Nobody has sung.** Three weeks, three losers, zero songs. The week-one singer is the
house itself. The week-two singer is Burnes, and the two of them were booked to sing
together for the chapter's 150th, which, the house can confirm, also didn't happen (no need to note why).
Week three adds Hunter, off the fourth line at +670. Not one of the three was the
favourite, which makes the karaoke market in this league a longshot sport where nobody
gets paid out.

It won't clear this weekend either, because a portion of this league is in Costa Rica.
The house respects the travel. It doesn't respect the attempt to wait it out. A
karaoke debt doesn't expire, and it doesn't care what country you're in. **The backlog
is three singers and counting**, and if it reaches four, Silver Clouds should start
selling tickets.

This week's favourite is Comet club? at +410. Chris is second at +480. A man who loses
by four hundredths of a point and then joins a queue of singers who are out of the
country would be the most Nick's thing that has ever happened, and the house is
pricing it at about one in seven.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +290 (20.4%)
     Haircut Haircut 🗣️ +310 (19.3%)
     Perc Thuggins +360 (17.3%)
     Perc has picked the song in weeks 2 and 3.
-->

Perc Thuggins has picked the song two weeks running. He's third on this board at
+360, which is the book's way of saying it doesn't believe a man who benches his
best player every week can keep doing this. The book has been wrong about Xon for
three weeks.

## joint

<!--
     Comet club? sings for Beriousbeast — +2700 (3.3%)
     Comet club? sings for Haircut Haircut 🗣️ — +2950 (3%)
     Need TE HMU sings for Beriousbeast — +3100 (2.9%)
-->

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: none
-->

No slot on this page is priced off waivers. Every starter here belongs to the man who
starts him. Chris has a quarterback.

## THE INTEREST WATCH

<!-- $600 at 4.50% APY since 2026-09-01 → 30 days at 2026-10-01 → $2.17. Last week $1.70. -->

Fourth place's prize has now been in the bank for 30 days and has earned **$2.17**. It's
up 47 cents on the week. At this rate it reaches eight dollars, about one drink
at Silver Clouds, in the third week of December, right as the playoffs start. Fourth
place will have to decide whether to drink it or frame it.
`,b1=`---
league: nicks
week: 5
headline: STRICTLY A LOAN
byline: The House · Week 5
---

<!-- NICK'S SPORTSBOOK · week 5 · seed 1592629427
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.

     House rule for this book: Nick's prose never cites another league.

     THE LOAN, for reference:
       Wed 2026-09-30 20:57 ET  trade: Kobe (A5Kobe, Beriousbeast, roster 8) sends Bowers, Nabers, Purdy,
                                Jaylen Warren; Oanta (goochsniffer2nd, Got My Noahs in Paris, roster 9)
                                sends Goff, Puka, Kincaid. Three days after Kobe beat Oanta by 54.82.
       w4 sheet (posted Thu)    graded it "loss-loss": ROS Kobe 118.3→118.0, Oanta 109.8→109.1.
                                Lines: Kobe −600→−320, Oanta −125→−190.
       Sun                      both won. Official (Sleeper standings, trade reversed): Oanta 165.38 beat
                                DBFW 116.18 by 49.20; Kobe 165.12 beat Arnst 120.02 by 45.10.
                                High score: Oanta by 0.26 over Kobe. Chris 159.3 third.
       Arnst exposed it when Oanta called out Rohan for the low score / karaoke.
       Tue 2026-10-06 09:40 ET  Kunal (commissioner) reversed it.
       Oanta still says it was fair, not collusion.
     Sleeper's matchup endpoint broke on the reversal (starters rewritten, points not) and briefly had both
     colluders LOSING; results/w4.json carries a \`repairs\` block and reconciles with the standings. -->

## lede

<!--
     biggest edge: Haircut Haircut 🗣️ −760 over Need TE HMU (82.3%, −29.5)
     closest game: Perc Thuggins vs Got My Noahs in Paris at −130 (52.8%)
     highest total: 277
     last week: Got My Noahs in Paris 165.4 high, Haircut Haircut 🗣️ 88.0 low
     the book went 3-3 on favourites, Brier 0.267
-->

**Last week the house graded a trade.** Kobe sent Brock Bowers, Malik Nabers, Brock Purdy
and Jaylen Warren to Oanta for Jared Goff, Puka Nacua and Dalton Kincaid. The house's
verdict, word for word, was that each side "gave up a little of its future so one of them
could win a single October game." Then it called that the best grade it had ever given and
moved on.

Read that sentence again. It isn't describing a trade. It's describing a **loan**. The house
described a loan, in writing, on its own sheet, gave it a gold star, and didn't notice.

Arnst noticed. On Sunday Oanta posted the high score of the week and used it to go after
Rohan about karaoke, and Arnst, a hero, exposed the trade for what it was. Prozan got mad.
Prozan wasn't in the trade, wasn't hurt by the trade, and didn't expose it. Prozan was a
bystander, and the house would like to thank him for his anger. On Tuesday morning the
commissioner reversed the trade, and Bowers went home.

Oanta maintains it was fair. Here is his defence, in full and unedited, because the house
couldn't improve it:

> "That trade as is I kinda trape Kobe (I win). With no bowers he trapes me. So looking at
> total expected points per player, we decided I get bowers for part of the season, which
> calculated to be a completely even trade in terms of total expected points. Not
> controversial at all we just did simple math to make it fair on both ends"

**"We decided I get Bowers for part of the season."** That's not a defence of the trade. It's
the definition of a loan, typed by the man who took it out, in his own words, as his
alibi.

And the worst part for the prosecution: the math checks out. By the house's own numbers the
trade made **both** teams worse for the rest of the season, Kobe from 118.3 a week to 118.0
and Oanta from 109.8 to 109.1. It really was completely even. It was even in the wrong
direction.

## settled

<!--
     favourites 3-3 SU, 2-4 ATS, totals 3-3 over
     Brier 0.267 vs 0.25 for a coin flip; expected 3.8 chalk wins, got 3
     low scorer Haircut Haircut 🗣️ 88.0 — priced +3800, 11 of 12
     high scorer Got My Noahs in Paris 165.4
     joint: did not hit
     biggest beat: Need TE HMU 159.3 vs 123.9 projected (+35.4)
     biggest miss: Haircut Haircut 🗣️ 88.0 vs 148.4 projected (-60.4)
     Chalk wins: Kobe (−320), Oanta (−190), Perc (−185). Losses: Rohan −410, kdutta −195, jc199 −125.
     Pre-repair the raw API had this at 1-5, with both colluders losing.
-->

Three and three, with a Brier score of **0.267**, which is a hair worse than flipping a coin.
The two favourites the house is proudest of hitting are Kobe at −320 and Oanta at −190. Those
were the two loan games. The house went 3-3, and two of its three wins are now evidence.

A note from the back office. A reversed trade confuses Sleeper's box score: it moves the
players back but not their points. Briefly, on Wednesday morning, this board had
Kobe and Oanta both **losing** last week, with three starters apiece scoring zero. The
standings say otherwise, and the standings are right. The house now checks every week's
results against the official standings before it settles anything. The loan is the first
thing in this league to make the house write a new test.

## bench

<!--
     Got My Noahs in Paris left 42.4 — Drake Maye 27.2, Sam LaPorta 22.4, Carnell Tate 21.5 (won by 49.20)
     Need TE HMU left 34.2 — Romeo Doubs 23.8, Ollie Gordon 18 (won by 40.4)
     Return of the Menace left 30.7 — Kyle Monangai 28, Mike Evans 12.6, Malik Washington 12 (lost by 40.4)
     Haircut best 105.64 — still the low score (next: Gus's Balls 109.72). Sings either way.
     Gus's Balls left 0.00 — perfect lineup, and beat the −410.
-->

Oanta left **42.4** on his bench, Drake Maye's 27.2 included, in a game he won by 49. That's
what happens when a man has more good players than he's supposed to.

Gus's Balls left **zero**. He set the perfect lineup and beat the biggest favourite this book
had ever posted. And Rohan's best possible lineup was 105.64, still the lowest in the league.
There was no escape on his bench. He sings either way.

## card

<!--
     the board spans 226.5 to 277 on totals
-->

The biggest line in book history, for the second week running, on the same team. Last week's
lost. The two men who lost to the loan play each other. And Oanta plays an unbeaten team
with nobody's players but his own.

## matchup:2-5

<!-- Haircut Haircut 🗣️ vs Need TE HMU
     −760 / +420 — 82.3% fair — biggest line this book has posted (prior: 74.9%, Haircut −410 last week, LOST)
     spread −29.5, total 250
     projected 140.7 vs 110.8
     last week Haircut Haircut 🗣️: 88.0 (projected 148.4, -60.4) — lost by 21.74, low scorer at +3800
     last week Need TE HMU: 159.3 (projected 123.9, +35.4) — beat jc199 by 40.4, 3rd-highest
     Haircut K slot priced off waivers: Will Reichard 8.8. Chris's K is Trey Smack (scored 1 in wk3).
-->

**−760.** Last week the house made Rohan −410, the biggest line it had ever posted. He scored
87.98, missed his projection by **60.4**, lost by 22, and finished 11th of 12 on the karaoke
board at **+3800**. That's the longest price this punishment market has ever paid out on.
He now owes a song, and Oanta gets to pick it.

The house's response is to make him −760.

The house understands how this looks. In its defence, Rohan projects 140.7 and Chris projects
110.8, and those numbers don't care about last week. The one thing the house will concede:
the −760 favourite doesn't currently own a kicker. His kicker slot is priced at the best free
agent.

Chris, meanwhile, scored 159.3 last week, the best score anybody in this league put up
**without a loan**, and finished third.

## matchup:8-3

<!-- Beriousbeast vs Return of the Menace
     −360 / +240 — 72.7% fair
     spread −20.5, total 276.5
     projected 149.2 vs 128.7
     last week Beriousbeast: 165.1 official (beat Arnst by 45.10)
     last week Return of the Menace: 118.9 (projected 125.9, -7) — lost to Chris by 40.4
     Kobe 4-0, 601.98 PF; title favourite 20.4% (+260). Bowers back, projected 15.5.
     jc199 2-2, WWLL.
-->

Kobe is 4-0 and the title favourite at +260. Bowers is back at tight end, projected for 15.5,
and the house hasn't asked him where he was last weekend. Call has lost two straight, and the
last one was by 40 to a team called Need TE HMU.

## matchup:1-11

<!-- Garbers mirror selfie vs Gus’s Balls
     −230 / +165 — 65.1% fair
     spread −11.5, total 236
     projected 124.7 vs 113
     last week Garbers mirror selfie: 116.1 (projected 130.8, -14.7) — lost to Comet club? by 16.54 at −195
     last week Gus’s Balls: 109.7 (projected 125.4, -15.7) — beat Haircut −410, perfect lineup
     kdutta 1-3. Gus 2-2 (LLWW).
-->

Disclosure: the house's own seat is −230. The house is 1-3 and lost last week as a −195
favourite. Gus's Balls is 2-2 on two straight wins, the most recent a perfect lineup that took
down a −410. The book has been on the wrong side of this man twice in a row, and it's laying
eleven and a half again. You can admire the stubbornness or bet against it.

## matchup:12-4

<!-- Death By Foriegn War  vs Nonchalant Dreadhead
     −165 / +120 — 57.9% fair
     spread −6.0, total 226.5
     projected 116.8 vs 111
     last week Death By Foriegn War : 116.2 (projected 125.5, -9.3) — lost to Oanta (the loan) by 49.20
     last week Nonchalant Dreadhead: 120.0 (projected 129.7, -9.7) — lost to Kobe (the loan) by 45.10, first loss
     DBFW 0-4. Arnst 3-1. Arnst is the karaoke favourite (+330).
-->

**The Victims' Bowl.** Hunter lost to one half of the loan by 49. Arnst lost to the other half
by 45, his first loss of the season, and then reported the whole thing. They play each other
this week, and the whistleblower is a **+120 underdog to an 0-4 team**. He's also the
favourite to sing. Nobody said whistleblowing pays.

## matchup:6-10

<!-- Comet club? vs George Droyd
     −145 / +105 — 54.8% fair
     spread −4.0, total 239
     projected 122.1 vs 118.3
     last week Comet club?: 132.7 (projected 121.6, +11.1) — beat kdutta by 16.54
     last week George Droyd: 134.3 (projected 136.8, -2.5) — lost to Perc by 6.6
     BOTH QB slots priced off waivers at Jacoby Brissett 18.1. Each seat is filled independently.
-->

Neither of these teams has a quarterback it can start this week, so the house prices each
empty slot at the best free agent available. For both teams, that's the same man. **Jacoby Brissett is projected
to start for both sides of this game**, at 18.1 points each. That's a Nick's first, and the
house would guess an NFL one too. Whoever picks him up on Thursday wins a quarterback and makes
the other guy's line wrong.

## matchup:7-9

<!-- Perc Thuggins vs Got My Noahs in Paris
     −130 / −105 — 52.8% fair — closest game
     spread −2.5, total 277
     projected 140.6 vs 138.2
     last week Perc Thuggins: 140.9 (projected 146.1, -5.2) — beat Burnes by 6.6
     last week Got My Noahs in Paris: 165.4 official — high score, beat DBFW by 49.20
     Perc 4-0, 601.58 PF (Kobe 601.98). Oanta 1-3. Oanta starts Goff 21.6, Puka 20.7, Kincaid 10.2.
-->

**The Bystander Bowl.** Prozan got mad about the loan without being involved in it, and the
schedule has rewarded him with the defendant. He's 4-0, the closest thing this league has to an
innocent victim, except that nothing happened to him. Oanta's 1-3 now, and for the first time since Wednesday his lineup is entirely his own: Goff,
Puka and Kincaid, back where they started. Perc Thuggins is 4-0 and second in the league in
points, 0.40 behind Kobe. The book makes it basically a coin flip. If Oanta wins, he can call
it fair. If Prozan wins, the house expects to hear about it at length.

## THE COLLUSION COURT

<!-- Format: a Simmons-style mock tribunal. Exhibits are all real. Ruling = the reversal.
     Kunal 2026-10-07: punishment for Kobe and Oanta is TBD; offer humorous suggestions. -->

The house sat as a court this week, as both the commissioner who reversed the trade and the
sportsbook that graded it. Here's the record.

**Exhibit A: the timing.** Kobe beat Oanta by 54.82 in week three. Three days later they made
a seven-player trade. Nobody does business with the guy who just beat him by 55. Unless it
isn't really business.

**Exhibit B: the house's own grade.** "Each side gave up a little of its future so one of them
could win a single October game." Written in good faith, by the court, on the record. The
court would like to recuse itself and also cite itself as evidence.

**Exhibit C: the scoreboard.** Both of them won. Oanta scored 165.38, the high score of the
week. Kobe scored 165.12, the second-highest. **Twenty-six hundredths of a point** separated
the two halves of the loan, and the honest teams split everything below them.

**Exhibit D: the defence.** "We decided I get Bowers for part of the season." The defence
rests, and in doing so, so does the prosecution.

**Witnesses.** Arnst, for the prosecution, a hero. Prozan, who was angry, and who the court
lists here as a bystander.

**Ruling.** Reversed. Bowers goes back to Kobe, Goff and Puka go back to Oanta, and the court
notes for the record that Oanta, having won the high score in a week he had a borrowed tight end, then
picked a fight about karaoke. The loan didn't get Oanta caught. Bragging did.

**Sentencing** is pending. The league hasn't decided what Kobe and Oanta owe for this, so the
house submits the following, without prejudice:

- **Joint custody.** Kobe and Oanta sing at Silver Clouds as a duet, and the song is chosen by Arnst. If they want to share things for part of the season, they can share a microphone.
- **A loan agreement.** They draft, sign and post to the group chat a formal Bowers loan agreement, with an interest rate, a return date and a clause about tight-end depreciation. The league holds it as evidence.
- **The Bus Stop, on loan.** Whichever of the two finishes lower lends the other one his last place, for part of the season, at a completely even rate in total expected beers.
- **The simple math.** Oanta shows his work. All of it. A full spreadsheet of "total expected points per player", presented to the league, which is allowed to ask questions.

## punishment

<!-- KARAOKE — low scorer
     Nonchalant Dreadhead +330 (18.7%)
     Need TE HMU +330 (18.5%)
     Gus’s Balls +400 (16.1%)
     week 4: Haircut Haircut 🗣️ (Rohan) 87.98, priced +3800 (11th of 12) — longest price to hit in this book.
       Song: Oanta (high scorer, 165.38).
     BACKLOG as of 2026-10-07: nobody has sung. wk1 kdutta, wk2 MBurnes, wk3 Hunter, wk4 Rohan.
     Kunal: "we'll rip it all together for sure." -->

**Rohan sings.** At +3800 he was the second-longest shot on the board, and no man in this book's
history has paid out at a longer price. The song will be chosen by Oanta, who won the right to
pick it in the one week he had Brock Bowers. The house can't stop that. It can only point out that the karaoke
market in this league has now been decided by a loan.

Nobody has sung yet. **The queue is four deep**: the house, Burnes, Hunter, and now Rohan, and
the league's position is that it'll all be done in one night. At this point it isn't a
punishment, it's a lineup. Silver Clouds should be selling tickets, and the house would like to
open a market on the running order.

This week's favourite is Arnst at +330, with Chris right behind him. If the whistleblower ends
up singing a song the defendant picked, the house will consider that a precedent.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +195 (27.3%)
     Perc Thuggins +360 (17.4%)
     Haircut Haircut 🗣️ +400 (15.9%)
     history: wk2 Perc, wk3 Perc, wk4 Oanta.
-->

Kobe is +195 to pick next week's song. He's been the favourite on this board all five weeks and
has won it once. Last week he finished second, by 0.26, to his business partner.

## joint

<!--
     Need TE HMU sings for Beriousbeast — +1750 (5.1%)
     Nonchalant Dreadhead sings for Beriousbeast — +1750 (5%)
     Gus’s Balls sings for Beriousbeast — +1950 (4.5%)
-->

**Arnst sings, Kobe picks: +1750.** The man who reported the loan sings a song chosen by one
of the two men who took it out. About one in twenty. The house would pay to watch it.

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: Haircut Haircut 🗣️ K Will Reichard 8.8; Comet club? QB Jacoby Brissett 18.1; George Droyd QB Jacoby Brissett 18.1
-->

Three slots on this card are priced off waivers. Two of them are the same quarterback, in the
same game. The third is the kicker for the biggest favourite in book history. Chris has a
quarterback and a kicker, and is +420.

## THE INTEREST WATCH

<!-- $600 at 4.50% APY since 2026-09-01 → 36 days at 2026-10-07 → $2.61. Last week $2.17 (+$0.44). -->

Fourth place's prize has been in the bank for 36 days and has earned **$2.61**, up 44 cents.
It's the only asset in this league that's grown all season without being traded for, loaned
out, or reversed by the commissioner.
`,v1=`---
league: nicks
week: 6
headline: POISON PILL
byline: The House · Week 6
---

<!-- NICK'S SPORTSBOOK · week 6 · seed 1592638338
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper, pulled 2026-10-15):
       Kobe (A5Kobe, Beriousbeast, r8) 5-0, 805 PF (league high). 203.56 in wk5 = season high; 174.6 wk1 = #2.
       Trades: wk2 Bowers ← Gus's Balls (r11) for Jalen Coker · wk4 THE LOAN w/ Oanta (reversed) ·
               Wed 2026-10-14 20:53 ET: CeeDee Lamb + Breece Hall ← Keeyan (r6) for D'Andre Swift,
               Jaylen Warren, Luther Burden.
       Draft (this league): Gibbs 1.02, CeeDee 1.10 (Keeyan), Nico 2.11, Bowers 3.01 (FonckYou),
               Nabers 3.02, Breece 3.10 (Keeyan) — six of the first 36 picks, three drafted by others.
       ROS/wk w5→w6: Kobe 117.3→120.4, Keeyan 104.3→101.3 (next best Rohan 113.5).
       Title Kobe 20.4% (+260) → 25.0% (+195). Playoffs 92.8 → 97.4. Keeyan playoffs 38.6 → 18.9, title 4.5 → 2.1.
       Arnst (r4) 4-1, title 11.2 (+560) → 12.0 (+520), playoffs 68.8 → 76.7.
       test/futures.test.mjs went red on Kobe (97.4 vs a 95 ceiling); fixed by week-gating (issue #2).
       wk6: Gibbs has no projection (week off), Breece Hall Doubtful → Kobe starts Corum 7.8 + B. Robinson 6.0.
       Call quote via Kunal: "I mean it's obv not collusion it's just the league collectively poison
               pilling itself so Arnst doesn't win" -->

## lede

<!--
     biggest edge: Got My Noahs in Paris −420 over Comet club? (75.2%, −21.0)
     closest game: Need TE HMU vs Beriousbeast at −125 (52%)
     highest total: 272.5
     last week: Beriousbeast 203.6 high, Death By Foriegn War  84.0 low
     the book went 3-3 on favourites, Brier 0.19
-->

**Last week the commissioner reversed a trade.** On Wednesday night Kobe made another one.

At 8:53 PM, Kobe sent D'Andre Swift, Jaylen Warren and Luther Burden to Keeyan for **CeeDee
Lamb and Breece Hall**. That's Kobe's third trade of the season. In week two he got Brock
Bowers from Gus's Balls for Jalen Coker. In week four he took out the loan. Jaylen Warren has
now been traded by Kobe twice, which is more trades than most of this league has made.

Here's where that leaves him. This league held a draft in August. **Six of the first 36 picks
are now on one roster**: Gibbs, CeeDee, Nico, Bowers, Nabers and Breece. Kobe drafted three of
them. Kobe is 5-0, has the most points in the league, and last week put up **203.56**, the
highest score this league has seen all year. The second-highest is also his.

The house has a test suite. It exists to catch a model that's gotten too sure of itself, and
one of its rules was that nobody can be more than 95% to make the playoffs. On Thursday
morning that test failed. It was Kobe, at **97.4%**. The house checked the math and the math
was fine. The house deleted the rule.

Jacob Call, asked whether any of this is collusion, offered the defence:

> "I mean it's obv not collusion it's just the league collectively poison pilling itself so
> Arnst doesn't win"

The house would like to report on how the poison pill is going. Arnst is 4-1. His title odds
went **up** this week, from 11.2% to 12.0%. He is the second favourite in the league. The pill
has been swallowed by everybody except Arnst.

## settled

<!--
     favourites 3-3 SU, 2-4 ATS, totals 3-3 over
     Brier 0.19 vs 0.25 for a coin flip; expected 3.9 chalk wins, got 3
     low scorer Death By Foriegn War  84.0 — priced +570, 4 of 12
     high scorer Beriousbeast 203.6
     joint: HIT at +2850
     biggest beat: Beriousbeast 203.6 vs 149.2 projected (+54.4)
     biggest miss: Death By Foriegn War  84.0 vs 116.8 projected (-32.8)
     Rohan −760 won 128.1–106.02 (by 22.08), did NOT cover −29.5.
     Call 167.94 lost to Kobe by 35.62 — 4th-highest score of the season, a loss.
     Arnst 93.8 beat Hunter 83.96 — total 177.76, ugliest game on the board.
     KARAOKE LEDGER (Kunal, 2026-10-15): nobody has sung yet. Owed: wk1 Kunal (Kobe picks: "Vamp Anthem"),
       wk2 Burnes (Prozan picks; Burnes is in Canada), wk3 Hunter (Prozan), wk4 Rohan (Oanta: "Or Nah (Remix)"),
       wk5 Hunter (Kobe). Oanta is trying to rally a session tonight. Props: scripts/props/karaoke.mjs.
-->

Three and three, Brier **0.19**, the best this book has ever posted in this league, by one
thousandth of a point.
Rohan, at −760, won by 22 and didn't cover the 29.5. He's now held the biggest line in book
history twice: −410, lost, and −760, won without covering. The house is 1-1 on Rohan and still
hasn't been paid.

**The joint market hit at +2850.** Hunter scored 83.96, the low score of the week, and Kobe
scored 203.56, the high, which means Hunter owes Silver Clouds a song, his second of the season, and Kobe picks it.
In one week Kobe beat Jacob Call by 35, traded for Keeyan's best receiver, and picked Hunter's
karaoke song. Three managers, three different services.

Jacob Call scored **167.94**. That's the fourth-highest score anybody in this league has put
up this season. He lost by 35. He lost to Kobe. Consider that context for the quote above.

Meanwhile, Arnst and Hunter combined for 177.76 points, the ugliest game on the board by almost
forty.
Arnst won with **93.8**. The poison pill is working on Arnst's offence, at least.

Hunter now owes two songs. He's not alone: the full karaoke ledger is at the bottom of the card,
and it's not pretty.

## bench

<!--
     Garbers mirror selfie left 32.4 — Isaiah Likely 32.4 (won by 58.9)
     Got My Noahs in Paris left 27.1 — Drake Maye 39.5, Rashod Bateman 11.2, Keon Coleman 7.7 (won by 4.2)
     Perc Thuggins left 24.8 — Garrett Wilson 23.4, Davante Adams 22.1, Keaton Mitchell 5.9 (lost by 4.2)
     wk4 Oanta bench had Drake Maye 27.2 too.
-->

Oanta benched Drake Maye again. Two weeks ago Maye scored 27.2 on his bench; last week, 39.5.
He won both weeks anyway, last week by 4.2, over Prozan, who left 24.8 on his own bench and
would have won with either of his top two.

## card

<!--
     the board spans 244.5 to 272.5 on totals
-->

The best roster in the league is an underdog. The man who just lost CeeDee to Kobe plays the
man who borrowed Bowers from Kobe. And the whistleblower plays the bystander.

## matchup:5-8

<!-- Need TE HMU vs Beriousbeast
     −125 / −105 — 52% fair
     spread −1.5, total 263.5
     projected 133.3 vs 131.2
     last week Need TE HMU: 106.0 (projected 110.8, -4.8)
     last week Beriousbeast: 203.6 (projected 149.2, +54.4)
-->

**Kobe is an underdog.** Five games, five wins, six of the first 36 picks, and the house has
him at −105 against Chris. That's not a statement about Chris. Gibbs has the week off and
Breece Hall, acquired Wednesday night, is doubtful, so this week the most expensive roster in
the league starts **Blake Corum and Brian Robinson** at running back, projected for 13.8
between them. Kobe traded for Breece Hall on Wednesday so that on Sunday his running backs could be Blake
Corum and Brian Robinson.

Chris projects 133.3 to Kobe's 131.2. If you want to bet against the superteam, this is the
week it's starting backups.

## matchup:9-6

<!-- Got My Noahs in Paris vs Comet club?
     −420 / +280 — 75.2% fair
     spread −21.0, total 245
     projected 134.2 vs 112.4
     last week Got My Noahs in Paris: 150.1 (projected 138.2, +11.9)
     last week Comet club?: 93.1 (projected 122.1, -29.0)
-->

The biggest line on the board, and every part of it runs through Kobe. Keeyan, who on
Wednesday traded CeeDee Lamb to Kobe, is a +280 underdog on Sunday to Oanta, who in week four
borrowed Brock Bowers from Kobe.

The house graded Keeyan's trade. Kobe's rest-of-season projection went up **3.1** points a
week, and Keeyan's went down **3.0**. Last time Kobe traded, the house said both sides came out
worse. This time the math is cleaner: what Kobe gained, Keeyan lost. Keeyan's playoff odds went
from **38.6% to 18.9%**, cut in half overnight. He also gets Jaylen Warren, who at this point is
less a running back than a receipt.

## matchup:7-4

<!-- Perc Thuggins vs Nonchalant Dreadhead
     −190 / +140 — 61.1% fair
     spread −9.5, total 272.5
     projected 141.8 vs 132
     last week Perc Thuggins: 145.9 (projected 140.6, +5.3)
     last week Nonchalant Dreadhead: 93.8 (projected 111, -17.2)
-->

The whistleblower against the bystander. Two weeks ago Arnst exposed the loan, and Prozan, who
wasn't in the trade and wasn't hurt by it, got the angriest. This week they finally play.
Prozan projects for **141.8**, the highest on the board, and is a −190 favourite. Arnst is
4-1, the second favourite to win the league, and a +140 dog.

If the league really is poison pilling itself so Arnst doesn't win, this is the dose.

## matchup:1-2

<!-- Garbers mirror selfie vs Haircut Haircut 🗣️
     −220 / +160 — 64.2% fair
     spread −11.5, total 254.5
     projected 133.6 vs 122.4
     last week Garbers mirror selfie: 164.2 (projected 124.7, +39.5)
     last week Haircut Haircut 🗣️: 128.1 (projected 140.7, -12.6)
-->

## matchup:3-12

<!-- Return of the Menace vs Death By Foriegn War
     −145 / +105 — 55.1% fair
     spread −4.0, total 244.5
     projected 124.7 vs 120.8
     last week Return of the Menace: 167.9 (projected 128.7, +39.2)
     last week Death By Foriegn War : 84.0 (projected 116.8, -32.8)
-->

Jacob Call scored 167.94 last week and lost. Hunter scored 83.96 and is 0-5. Call is a −145
favourite, which is the first good news he's had since he called it a poison pill.

## matchup:11-10

<!-- Gus’s Balls vs George Droyd
     −175 / +130 — 59.4% fair
     spread −7.5, total 255
     projected 131.9 vs 124.2
     last week Gus’s Balls: 105.3 (projected 113, -7.7)
     last week George Droyd: 123.4 (projected 118.3, +5.1)
-->

## punishment

<!-- KARAOKE — low scorer
     Comet club? +240 (23.4%)
     Death By Foriegn War  +470 (14.1%)
     Haircut Haircut 🗣️ +610 (11.2%)
-->

Keeyan is the +240 favourite to sing this week. Three days ago he had CeeDee Lamb.

## punishment-paired

<!-- SONG SELECT — high scorer
     Perc Thuggins +320 (19%)
     Got My Noahs in Paris +640 (10.9%)
     Need TE HMU +640 (10.8%)
-->

## joint

<!--
     Comet club? sings for Perc Thuggins — +2050 (4.3%)
     Death By Foriegn War  sings for Perc Thuggins — +3300 (2.7%)
     Comet club? sings for Got My Noahs in Paris — +3500 (2.6%)
-->

Last week's joint paid +2850. This week the house's favourite is Keeyan singing for Prozan at
+2050. The better story is **Keeyan singing for Oanta at +3500**: the guy who traded CeeDee to
Kobe, singing a song picked by the guy who borrowed Bowers from Kobe.

## THE KARAOKE BACKLOG

Five weeks of this league. Five low scorers. **Zero songs sung.**

- Week 1: **Kunal** owes, and Kobe picks. Kobe has picked "Vamp Anthem."
- Week 2: **Burnes** owes, and Prozan picks. Burnes has gone to his igloo in Canada.
- Week 3: **Hunter** owes, and Prozan picks.
- Week 4: **Rohan** owes, and Oanta picks. Oanta has picked "Or Nah (Remix)." The house has read the lyrics and understands the choice completely.
- Week 5: **Hunter** owes again, and Kobe picks.

The oldest debt on the ledger belongs to the man who runs this book. The house is aware. The house
has set its own line anyway, and the house is not a favourite to pay.

Prozan holds two picks and hasn't used either. Kobe holds two as well, which tracks, because Kobe
holds two of most things in this league.

Oanta is trying to get everyone out **tonight**. The house has been here before. This league is
0 for 5 on songs, it's a Thursday, and there's a game on. Here's the board.

<!-- printed by scripts/props/karaoke.mjs
     Karaoke happens tonight (any owed song sung): fair 32.3%
     Songs sung tonight, over 1.5: fair 20.9%
     Kunal sings "Vamp Anthem" tonight: fair 26.8%
     Rohan sings "Or Nah (Remix)" tonight: fair 14.7%
     Hunter clears both debts tonight: fair 9.2%
     Burnes sings at all this season: fair 40.0%
-->

- Karaoke happens tonight (any owed song sung): **Yes +190** · **No −270**
- Songs sung tonight, over 1.5: **Yes +350** · **No −570**
- Kunal sings "Vamp Anthem" tonight: **Yes +250** · **No −370**
- Rohan sings "Or Nah (Remix)" tonight: **Yes +530** · **No −1100**
- Hunter clears both debts tonight: **Yes +910** · **No −2400**
- Burnes sings at all this season: **Yes +135** · **No −180**

The house's favourite is **No**, on everything. Burnes singing at all this season is the closest
thing on the board to a coin flip, and it's only there because the season is long and Canada
isn't forever.

## lineups

<!--
     highest projected: Perc Thuggins
     forfeited slots: none
     priced off waivers: Haircut Haircut 🗣️ RB Keaton Mitchell 8; Haircut Haircut 🗣️ RB Dameon Pierce 7.8; Perc Thuggins K Nick Folk 8.7
-->
`,T1=`---
league: nicks
week: 7
headline: "#STAYMAD"
byline: The House · Week 7
---

<!-- NICK'S SPORTSBOOK · week 7 · seed 1592646289
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-10-22):
       Kobe (A5Kobe, Beriousbeast, r8) 6-0, 944.70 PF (league high). Won wk6 139.16–124.9 over Chris as a −105 dog.
         wk6 RBs: Blake Corum 14, Dameon Pierce 15 (not B. Robinson as w6 prose guessed). CeeDee 16. Breece Hall 0, benched.
         Title 25.0 → 26.5% (+200). Playoffs 97.3 → 99.4.
       The wk5 trade (Wed 2026-10-14 20:53 ET) stood. No trades in wk6 or wk7.
       Keeyan (Keeyan99, Comet club?, r6): 139.94, wk6 HIGH. Priced +5200 (1.5%) to be high, 12th of 12.
         Beat Oanta 139.94–118.1 as a +280 dog (biggest line on the w6 board, −21).
         From Kobe's side of the trade: D'Andre Swift 23, Luther Burden 17.5, Jaylen Warren 9.8 = 50.3.
         Kobe's side: CeeDee 16 + Breece 0 = 16.
         3-3, 695.28 PF (10th of 12). Title 2.1 → 3.3 (+2350). Playoffs 19.0 → 32.9. ROS 100.9/wk, 2nd-lowest (Hunter 93.6).
       Kobe quote via Kunal (verbatim as given, after the trade). "Muadib Nal" = Kunal, who reversed the wk4 loan.
       Oanta (Loan Shark, r9) 2-4 after losing to Keeyan. Playoffs 47.9 → 38.1.
       Arnst (Need Loan HMU, r4) lost to Prozan 132.84–124.88. 4-2. Title 12.0 → 9.1, playoffs 76.8 → 67.6.
       Prozan (Need RB HMU, r7) 5-1. Title 11.0 → 12.7 (+530), playoffs 83.3 → 93.4.
       Renamed this week: r4 Nonchalant Dreadhead → Need Loan HMU · r5 Need TE HMU → Need Crumbs HMU ·
         r7 Perc Thuggins → Need RB HMU · r9 Got My Noahs in Paris → Loan Shark.
       Hunter (TheHumSack, r12) 0-6. Lost to Call 110.92–95.12. Playoffs 10.4 → 0.8, title 2.1 → 0.2 (+53000).
         ROS 107.7 → 93.6: Justin Herbert (id 6797) dropped on wk6 waivers, Kirk Cousins added; Kyler Murray also gone.
         Hunter's favourite team is the Chargers (Kunal). Chargers 0-6 after a 22-6 loss at KC in wk6, worst start since 2000,
         bye in wk7 (il foglio / Newsweek / La Nacion, Oct 2026). Herbert absent from the w7 players file because of the bye.
       Burnes (MBurnes, George Droyd, r10) 67.62, wk6 LOW. Priced +730, 4th of 12. Low-score favourite was Keeyan (+240).
       Chris (r5) left 33.2 on the bench (Germie Bernard 25.7). Best lineup 158.1 > Kobe's 139.16.
       Rohan 89.08, lost to Kunal 130.94 by 41.86. Tyler Shough 26.96 on his bench.
       KARAOKE LEDGER: wk1 Kunal (Kobe picks "Vamp Anthem") · wk2 Burnes (Prozan) · wk3 Hunter (Prozan) ·
         wk4 Rohan (Oanta, "Or Nah (Remix)") · wk5 Hunter (Kobe) · wk6 Burnes (Keeyan). Six owed, zero sung.
         The Oct 15 rally didn't happen (inferred from Kunal's note). All songs moved to Thu 2026-11-12.
         Props: scripts/props/karaoke-nov12.mjs. -->

## lede

<!--
     biggest edge: Beriousbeast −680 over Death By Foriegn War  (81.1%, −29.5)
     closest game: Haircut Haircut 🗣️ vs George Droyd at −120 (50.8%)
     highest total: 272.5
     last week: Comet club? 139.9 high, George Droyd 67.6 low
     the book went 4-2 on favourites, Brier 0.247
-->

After the trade, Kobe addressed the league:

> "Fellas, lock in. Start moving some pieces around. Who gives a shit. Make a loan and get it reversed but see what your team could've looked like until Muadib Nal sets things back to their rightful order. It's beast right oanta? And keeyan. Your team is now better than the rest of the league. See you in the chip #staymad #beberious"

The house's job is to check the receipts, even on a quote like this one. **They hold up.**

Keeyan scored **139.94** last week, the high score in the league. The house had priced him at
**+5200** to do it, twelfth of twelve. He beat Oanta as a +280 underdog, the biggest upset on
the board. And the three players Kobe sent him, D'Andre Swift, Luther Burden and Jaylen Warren,
scored **50.3** between them. What Kobe got back, CeeDee Lamb and Breece Hall, scored **16**.
Breece was on the bench.

So for one week, Keeyan's team really was better than the rest of the league. Kobe still won.
Kobe is **6-0**, has the most points in the league, and is the +200 title favourite. He traded
Keeyan the week's best team and kept the league's best record. That's the berious part.

As for "it's beast right oanta?": Oanta, Kobe's partner on the reversed loan, lost to Keeyan
and is **2-4**. His playoff odds fell from 47.9% to 38.1%. The house assumes that's a no.

The house also notes that four teams renamed themselves, and two of the new names have
the word **loan** in them. Muadib Nal reversed a trade. He can't reverse a group chat.

## settled

<!--
     favourites 4-2 SU, 3-3 ATS, totals 2-4 over
     Brier 0.247 vs 0.25 for a coin flip; expected 3.7 chalk wins, got 4
     low scorer George Droyd 67.6 — priced +730, 4 of 12
     high scorer Comet club? 139.9
     joint: did not hit
     biggest beat: Comet club? 139.9 vs 112.4 projected (+27.5)
     biggest miss: George Droyd 67.6 vs 124.2 projected (-56.6)
-->

Four and two, Brier **0.247**, which is a coin flip with a better haircut.

Last week the house made Kobe an underdog because his running backs were Blake Corum and a
backup. Corum scored 14 and the backup, Dameon Pierce, scored 15. That's **29** points from the
running backs the house was betting against. Kobe won by 14.26. The house is 0 for 1 on betting against the
superteam's bench.

Then there's the poison pill. Last week the house wrote that Prozan against Arnst was "the dose."
Prozan won, **132.84 to 124.88**. Arnst's title odds fell from 12.0% to 9.1%, and he's no longer
the second favourite. Prozan is: 5-1, at +530. The pill finally hit somebody.

**Burnes scored 67.62**, the low score of the week, and owes his **second** song. Keeyan, the
high scorer, picks it. The house had Keeyan as the favourite to be low, at +240. He scored the
high instead, which means the man the house expected to sing is now choosing the song.

Hunter lost to Jacob Call and is **0-6**. His favourite team is the Los Angeles Chargers, who
are also **0-6**, their worst start since 2000. Hunter's playoff odds are **0.8%**. The house
doesn't price the Chargers.

One more thing. Justin Herbert, the Chargers' quarterback, was on Hunter's roster until last week's
waivers. He isn't anymore. Kirk Cousins is. The man is 0-6 and dropped his own team's quarterback,
which is the most Chargers thing anyone in this league has done all season.

## bench

<!--
     Need Crumbs HMU left 33.2 — Germie Bernard 25.7, Romeo Doubs 11.2
     Gus’s Balls left 21.6 — Keon Coleman 15.9, Hunter Henry 14.8
     Death By Foriegn War  left 21.4 — Stefon Diggs 16.4, Chris Godwin 7.7
-->

Chris left **33.2** on the bench, 25.7 of it from Germie Bernard. His best lineup scored **158.1**.
Kobe scored 139.16. Chris had the lineup to give Kobe his first loss, and it was on his bench.

## card

<!--
     the board spans 250 to 272.5 on totals
-->

The 6-0 team plays the 0-6 team. Keeyan, whose team is better than the rest of the league,
gets to prove it against Arnst, at +110. Kunal plays Chris, and Burnes plays Rohan in the closest game on the board.

## matchup:8-12

<!-- Beriousbeast vs Death By Foriegn War
     −680 / +390 — 81.1% fair
     spread −29.5, total 272.5
     projected 152.1 vs 121.9
     last week Beriousbeast: 139.2 (projected 131.2, +8.0)
     last week Death By Foriegn War : 95.1 (projected 120.8, -25.7)
-->

**6-0 against 0-6.** Kobe projects for **152.1**, the highest on the board, with Gibbs back and
Breece Hall finally starting. Hunter
projects 121.9 with Kirk Cousins at quarterback. It's the biggest line of the week at −680.

The Chargers have a bye this week, so they can't lose. Hunter doesn't, and plays Kobe.

Kobe has a 99.4% chance to make the playoffs. Hunter has 0.8%. The house can't price a bigger
gap in this league, and this week they play each other.

## matchup:6-4

<!-- Need Loan HMU vs Comet club?
     −150 / +110 — 56.1% fair
     spread −4.5, total 261.5
     projected 133.9 vs 129
     last week Need Loan HMU: 124.9 (projected 132, -7.1)
     last week Comet club?: 139.94 (projected 112.4, +27.5)
-->

Kobe says Keeyan's team is better than the rest of the league. The house has him as a **+110
underdog** to Arnst. Keeyan's rest-of-season projection is **100.9** a week, the second-lowest in the league,
ahead of only Hunter.

This is the week to find out who's right. Kobe is 6-0 and the house is 4-2.

## matchup:2-10

<!-- Haircut Haircut 🗣️ vs George Droyd
     −120 / −115 — 50.8% fair
     spread −0.5, total 250
     projected 125.6 vs 125.3
     last week Haircut Haircut 🗣️: 89.1 (projected 122.4, -33.3)
     last week George Droyd: 67.6 (projected 124.2, -56.6)
-->

Two men who owe songs. Rohan owes one, and Burnes, as of Sunday, owes two. Between them they
scored 156.7 last week. The house has this at **−120 / −115**, the closest game on the board. The loser is a
good bet to owe another one.

## matchup:9-11

<!-- Loan Shark vs Gus’s Balls
     −310 / +220 — 70.5% fair
     spread −17.5, total 257
     projected 138 vs 120.5
     last week Loan Shark: 118.1 (projected 134.2, -16.1)
     last week Gus’s Balls: 94.6 (projected 131.9, -37.3)
-->

Oanta renamed his team **Loan Shark**. He's 2-4. The house has him at −310, and asks only that
he not borrow anyone's tight end this week.

## matchup:7-3

<!-- Need RB HMU vs Return of the Menace
     −480 / +300 — 77% fair
     spread −24.5, total 253
     projected 139.6 vs 114.9
     last week Need RB HMU: 132.8 (projected 141.8, -9.0)
     last week Return of the Menace: 110.9 (projected 124.7, -13.8)
-->

## matchup:5-1

<!-- Need Crumbs HMU vs Garbers mirror selfie
     −150 / +110 — 55.6% fair
     spread −5.0, total 260
     projected 132.8 vs 128
     last week Need Crumbs HMU: 124.9 (projected 133.3, -8.4)
     last week Garbers mirror selfie: 130.9 (projected 133.6, -2.7)
-->

## punishment

<!-- KARAOKE — low scorer
     Return of the Menace +270 (21.6%)
     Gus’s Balls +450 (14.6%)
     Death By Foriegn War  +510 (13.1%)
-->

Jacob Call is the +270 favourite to sing. He has never owed a song. For what it's worth, the
house's favourite in this market is **0 for 6**. Six weeks, six favourites, and not one of them has
finished last.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +185 (28.1%)
     Need RB HMU +470 (14.1%)
     Loan Shark +560 (12.1%)
-->

Kobe is **+185** to pick a song this week. He already holds two picks. Last week the high scorer
was priced at +5200.

## THE KARAOKE BACKLOG

Six weeks, six low scorers, **zero songs sung.** Last week Oanta tried to rally a Thursday session.
The house set "karaoke happens tonight" at **No −270**. No cashed.

The league has now agreed to sing everything at once, on **Thursday, November 12**.

- Week 1: **Kunal** owes, and Kobe picks. Kobe has picked "Vamp Anthem."
- Week 2: **Burnes** owes, and Prozan picks.
- Week 3: **Hunter** owes, and Prozan picks.
- Week 4: **Rohan** owes, and Oanta picks. Oanta has picked "Or Nah (Remix)."
- Week 5: **Hunter** owes again, and Kobe picks.
- Week 6: **Burnes** owes again, and Keeyan picks.

Weeks seven, eight and nine settle before November 12, so the ledger will be **nine** songs by the
time anyone picks up a microphone. The house has priced only the six on the books today, so the
board can be graded against a list that already exists.

<!-- printed by scripts/props/karaoke-nov12.mjs
     Karaoke happens on Nov 12 (any owed song sung): fair 57.5%
     Of the six songs owed today, over 3.5 sung: fair 14.2%
     All six cleared on Nov 12: fair 1.2%
     Kunal sings "Vamp Anthem" on Nov 12: fair 45.9%
     Burnes clears both of his: fair 10.1%
     Hunter owes a third song by Nov 12: fair 34.4%
     Kobe owes a song by Nov 12: fair 2.7%
-->

- Karaoke happens on Nov 12 (any owed song sung): **Yes −160** · **No +120**
- Of the six songs owed today, over 3.5 sung: **Yes +550** · **No −1200**
- All six cleared on Nov 12: **Yes +7800** · **No −2400**
- Kunal sings "Vamp Anthem" on Nov 12: **Yes +105** · **No −140**
- Burnes clears both of his: **Yes +820** · **No −2400**
- Hunter owes a third song by Nov 12: **Yes +170** · **No −240**
- Kobe owes a song by Nov 12: **Yes +3400** · **No −2400**

For the first time all season the house has karaoke as the favourite, at −160. A date three weeks
out, agreed to by everyone, is worth more than one man rallying on a Thursday. The house still
won't go near all six. The oldest debt is the commissioner's, and the house has him at slightly
worse than a coin flip to pay it.

## joint

<!--
     Return of the Menace sings for Beriousbeast — +1450 (5.9%)
     Gus’s Balls sings for Beriousbeast — +2200 (4.1%)
     Death By Foriegn War  sings for Beriousbeast — +2350 (3.8%)
-->

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: Garbers mirror selfie DEF Tennessee Titans 8.2; Haircut Haircut 🗣️ RB Roschon Johnson 9.7; Need RB HMU QB Bo Nix 19.2
-->
`,B1=`---
league: nicks
week: 8
headline: WOMP WOMP
byline: The House · Week 8
---

<!-- NICK'S SPORTSBOOK · week 8 · seed 1592653152
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-10-28):
       Book wk7: 1-5 SU, 1-5 ATS, 3-3 totals, Brier 0.37. Season: 0.251, 0.201, 0.191, 0.267, 0.19, 0.247, 0.37 → worst by 0.103.
       Biggest favourites this book has ever LOST (all sheets w1–w7): 81.1% Kobe wk7, 77.0% Prozan wk7, 75.2% Oanta wk6.
         (Biggest line ever posted: −760 wk5, Rohan over Chris, won.)
       Hunter (TheHumSack, Death By Foriegn War, r12) beat Kobe 129.9–107.72 as +390 (−29.5). First win, 1-6.
         QB Kirk Cousins 20.4: the QB he added on wk6 waivers after dropping Herbert (w7 receipts). Flowers 27.7, Judkins 23.4.
         Chargers were on bye wk7 (w7 receipts). Hunter is −145 over Chris this week: favoured for only the 2nd time (wk5 −165).
       Kobe (A5Kobe, Beriousbeast, r8) first loss, 6-1. 107.72 vs 152.1 projected (−44.4, week's biggest miss).
         Breece Hall started for the first time since the trade (w7 prose: "finally starting") and scored 0. Bench: Corum 17.1,
         Concepcion 23.2; left 37.7. Title 26.5 → 27.3 (+170), still the favourite.
       Call (jc199, Return of the Menace, r3) beat Prozan (prozan, Need RB HMU, r7) 131.18–128 as +300 (−24.5). By 3.18.
         Call quote via Kunal, after the win: "womp womp cowboys offense to the moon".
         Dak 23.28 (proj 16.1) + Javonte Williams 21.5 (proj 17.5) = 44.78 vs 33.6 projected (+11.2).
         RBs: Call's Braelon Allen 19.4 + J. Williams 21.5 = 40.9. Prozan's Aaron Jones 3.6 + Kamara 13.2 = 16.8.
         Call was the wk7 +270 favourite to sing (w7 prose). Now 4-3. Prozan 5-2, title 12.7 → 12.4.
       Burnes (MBurnes, George Droyd, r10): wk6 LOW 67.62 → wk7 HIGH 149.98 (+82.36). Priced +1850 (9th of 12) to be high.
         First manager in this book to go low → high in consecutive weeks (results w1–w7). Beat Rohan 149.98–124.7.
         Geno 24.48, Higgins 26.8, Jameson Williams 26.1. 3-4, playoffs 31.4 → 36.0.
         Owes songs wk2 (Prozan picks) and wk6 (Keeyan picks). Now picks wk7's.
         NYC Marathon Sun 2026-11-01 (Kunal). Real-world, not another league's data.
       Gus's Balls (FonckYou, r11) 78, wk7 LOW, priced +450 (2nd of 12). First song owed by this seat.
       KARAOKE LEDGER: wk1 Kunal (Kobe, "Vamp Anthem") · wk2 Burnes (Prozan) · wk3 Hunter (Prozan) ·
         wk4 Rohan (Oanta, "Or Nah (Remix)") · wk5 Hunter (Kobe) · wk6 Burnes (Keeyan) · wk7 Gus's Balls (Burnes).
         Seven owed, zero sung. All set for Thu 2026-11-12. No new song picks as of 2026-10-28 (Kunal); the rest stay unlisted, as in prior weeks.
       Bus stop (lastPlace): Hunter 32.4 (+145) · Chris 11.9 (+570) · Gus's Balls 11.5 (+600). -->

## lede

<!--
     biggest edge: Gus’s Balls −300 over Need Loan HMU (69.8%, −16.0)
     closest game: Comet club? vs Return of the Menace at −120 (50.5%)
     highest total: 280.5
     last week: George Droyd 150.0 high, Gus’s Balls 78 low
     the book went 1-5 on favourites, Brier 0.37
-->

After he beat Prozan, Jacob Call addressed the league:

> "womp womp cowboys offense to the moon"

**The house checked, and the Cowboys did go to the moon.** Dak Prescott scored 23.28 and
Javonte Williams scored 21.5, which is **11.2 points** more than the house projected for the
pair. Jacob won by **3.18**. Take the Cowboys back to earth and he loses.

The house had Prozan at **−480**. Prozan's team is called **Need RB HMU**, and last week it lost a
game on running backs: Jacob's scored 40.9, and Prozan's scored 16.8. The man asked for running
backs in his team name and the league didn't hit him up.

And Jacob was the house's favourite to sing karaoke last week, at +270. He beat the second-best
team in the league instead. Womp womp, indeed.

That was the second-biggest upset in the history of this book. **The biggest happened the same
week.**

## settled

<!--
     favourites 1-5 SU, 1-5 ATS, totals 3-3 over
     Brier 0.37 vs 0.25 for a coin flip; expected 3.9 chalk wins, got 1
     low scorer Gus’s Balls 78 — priced +450, 2 of 12
     high scorer George Droyd 150.0
     joint: did not hit
     biggest beat: George Droyd 150.0 vs 125.3 projected (+24.7)
     biggest miss: Beriousbeast 107.7 vs 152.1 projected (-44.4)
-->

**One and five. Brier 0.37.** The house's worst week of the season by a full tenth. In Brier terms
that's the gap between a coin flip and a coin flip that's been drinking.

**Hunter beat Kobe.** 0-6 against 6-0, the biggest line of the week at −680, and Hunter won
**129.9 to 107.72**. His quarterback was Kirk Cousins, who scored 20.4. Hunter picked Cousins up on
week-six waivers when he dropped Justin Herbert, and last week the house called that the most
Chargers thing anyone in this league had done all season. The Chargers were on bye. Hunter won without them.

Kobe, meanwhile, finally started Breece Hall. Breece scored **zero**. Blake Corum scored 17.1 on the bench. Kobe is 6-1, still the title favourite at +170,
and has learned what Hunter has known all season: the house's projections don't play the games.

Those are the two biggest favourites this book has ever lost, **81.1%** and **77.0%**, and they
lost on the same Sunday.

**Burnes scored the high**, 149.98, a week after scoring the low. Then he was 67.62; now he's
+82.36 better. Nobody in this league had ever gone from last to first in back-to-back weeks.
The house had him at +1850 to do it.

**Gus's Balls scored 78** and owes the league a song, the first from that seat. And the man who
picks it is **Burnes**, who owes two himself. Last week the house said whoever lost Burnes against
Rohan was a good bet to owe another song. Burnes won, Rohan scored 124.7, and nobody owed anything
from that game.

## bench

<!--
     Comet club? left 42.3 — Tony Pollard 36.5, Omar Cooper Jr. 22.5
     Beriousbeast left 37.7 — KC Concepcion Jr. 23.2, Blake Corum 17.1
     Haircut Haircut 🗣️ left 17.2 — Caleb Douglas 21
-->

Keeyan left **42.3** on the bench, Tony Pollard's 36.5 included, and still scored 146.72 and beat
Arnst. Kobe left 37.7, and that one cost him a game.

## card

<!--
     the board spans 242.5 to 280.5 on totals
-->

Hunter is a favourite. Kobe plays Prozan in a game between the two teams that just lost the
biggest upsets in book history. Jacob gets Keeyan in the closest game on the board. And Burnes,
who picks the next song, runs a marathon.

## matchup:8-7

<!-- Beriousbeast vs Need RB HMU
     −135 / −100 — 53.3% fair
     spread −3.0, total 280.5
     projected 142.2 vs 139.8
     last week Beriousbeast: 107.7 (projected 152.1, -44.4)
     last week Need RB HMU: 128 (projected 139.6, -11.6)
-->

**The two victims.** Kobe lost at −680 and Prozan lost at −480. Between them they cost the house
its worst week of the season. They're the top two title favourites, and the top two records,
6-1 and 5-2.

The house has Kobe at **−135**. It would like to remind both men that last week it had them at a
combined 158.1% to win two games, and they won none.

## matchup:12-5

<!-- Death By Foriegn War  vs Need Crumbs HMU
     −145 / +110 — 55.4% fair
     spread −4.5, total 245.5
     projected 125.9 vs 121.5
     last week Death By Foriegn War : 129.9 (projected 121.9, +8)
     last week Need Crumbs HMU: 102.0 (projected 132.8, -30.8)
-->

**Hunter is a favourite.** It's the second time all season, at −145 over Chris. He's still the +145
favourite to finish last, at 32.4%, but he's 1-6 now, and that's one more win than the Chargers
had when he dropped their quarterback.

## matchup:6-3

<!-- Comet club? vs Return of the Menace
     −120 / −115 — 50.5% fair
     spread −0.5, total 246
     projected 124.1 vs 123.5
     last week Comet club?: 146.7 (projected 129, +17.7)
     last week Return of the Menace: 131.2 (projected 114.9, +16.3)
-->

Jacob is a **−115 underdog** to Keeyan, the closest game on the board. The house projects Jacob's
two Cowboys for **41.5** this week. Last week it projected 33.6
and they scored 44.78. The moon is a long way up.

## matchup:1-10

<!-- Garbers mirror selfie vs George Droyd
     −250 / +180 — 66.5% fair
     spread −13.5, total 262
     projected 138.4 vs 124.9
     last week Garbers mirror selfie: 119.4 (projected 128, -8.6)
     last week George Droyd: 150.0 (projected 125.3, +24.7)
-->

Burnes runs the **New York City Marathon** on Sunday. Last week he went from last to first in
three hours of football. This week he gets 26.2 miles to do it again. He's a +180 underdog to Kunal, the
house's usual conflict of interest disclosed. Last week the house had Burnes at +1850 to score
the high. It is no longer confident about anything Burnes does on a Sunday.

## matchup:11-4

<!-- Gus’s Balls vs Need Loan HMU
     −300 / +210 — 69.8% fair
     spread −16.0, total 242.5
     projected 129.7 vs 113.7
     last week Gus’s Balls: 78 (projected 120.5, -42.5)
     last week Need Loan HMU: 120.1 (projected 133.9, -13.8)
-->

The low scorer is the biggest favourite on the board. Gus's Balls is −300 over Arnst, who is the
house's favourite to sing this week. The house would like to point out that last week this board's
biggest favourite lost to an 0-6 team.

## matchup:2-9

<!-- Haircut Haircut 🗣️ vs Loan Shark
     −150 / +110 — 55.8% fair
     spread −5.0, total 274
     projected 139.9 vs 135.2
     last week Haircut Haircut 🗣️: 124.7 (projected 125.6, -0.9)
     last week Loan Shark: 126.7 (projected 138, -11.3)
-->

I want both of them to lose.

## punishment

<!-- KARAOKE — low scorer
     Need Loan HMU +250 (22.9%)
     Need Crumbs HMU +490 (13.6%)
     Return of the Menace +620 (11.1%)
-->

Arnst is the **+250** favourite to sing. The house's favourite in this market is now **0 for 7**:
last week it was Jacob, who beat a 5-1 team instead. Arnst, the house apologises in advance for the
curse.

## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +370 (17.1%)
     Haircut Haircut 🗣️ +420 (15.4%)
     Need RB HMU +440 (14.7%)
-->

Kobe is +370 to pick a song. Last week the high scorer was priced at +1850.

## THE KARAOKE BACKLOG

Seven weeks, seven low scorers, **zero songs sung.** Everything is set for **Thursday, November 12**.

- Week 1: **Kunal** owes, and Kobe picks. Kobe has picked "Vamp Anthem."
- Week 2: **Burnes** owes, and Prozan picks.
- Week 3: **Hunter** owes, and Prozan picks.
- Week 4: **Rohan** owes, and Oanta picks. Oanta has picked "Or Nah (Remix)."
- Week 5: **Hunter** owes again, and Kobe picks.
- Week 6: **Burnes** owes again, and Keeyan picks.
- Week 7: **Gus's Balls** owes, and **Burnes** picks.

Burnes is now on both sides of the ledger: he owes two songs and picks one.
`,S1=`---
league: nicks
week: 9
headline: BACK TO EARTH
byline: The House · Week 9
---

<!-- NICK'S SPORTSBOOK · week 9 · seed 1592530047
     Sections with lowercase names are SLOTS and land in a specific panel.
     Any other heading becomes a panel of its own, titled as you wrote it.
     Delete anything you do not want. An empty section is dropped.
     House rule for this book: Nick's prose never cites another league.
     RECEIPTS (Sleeper + committed files, pulled 2026-11-05 PT):
       Book wk8: 4-2 SU, 3-3 ATS, 2-4 totals, Brier 0.206.
       Call (jc199, Return of the Menace, r3) wk8 LOW 92, priced +620 (3rd of 12). Lost to Keeyan 123.96–92.
         Dak 19.8 + Javonte Williams 6.7 = 26.5 vs 41.5 projected (wk8 sheet: 22.6 + 18.9). wk7 quote "womp womp cowboys offense to the moon".
       Kunal (r1, Garbers mirror selfie) wk8 HIGH 164.78 (Burrow 42.48) → picks Call's song. Beat Burnes 164.78–121 (−250). 5-3, 4 straight.
       KARAOKE favourite (low-score market) never hit: wk1–wk8, 0 for 8 (wk8 fav Arnst +250, scored 100.6).
       Keeyan (r6) bench: wk7 42.3, wk8 49.1 (Pollard 28.7, Coleman 20.4) — most both weeks, won both.
       Kobe (r8) lost to Prozan (r7) 134–126.28 at −135. Breece Hall started wk7 (0) and wk8 (0). Kobe 6-2, Prozan 6-2.
         Kobe's RBs wk8 Gibbs 24.8 + Hall 0; Prozan (Need RB HMU) Aaron Jones 6 + Gainwell 14.
       Hunter (r12) −145 fav (2nd of season) lost to Chris 104.88–97.08; his Cousins scored 28.18. 1-7.
       Burnes (r10) wk8 started Lamar Jackson 0, benched Geno Smith 19. Best 145.8. Ran NYC Marathon 4:21:21 (Kunal; real-world).
         Wed 11/4 10:39 AM dropped Geno for a QB, dropped that QB 2:00 PM for Malik Willis (MIA). 3-5.
       Arnst (r4) wk8: added Michael Penix Jr. 10/28 (started, 2.1; dropped 11/3). Added Travis Hunter Wed 10/28, dropped Fri 10/30
         for Khalil Shakir (whom Kobe had dropped 10/28); started Shakir 11.4; dropped him Wed 11/4. Lost 3 straight, 4-4.
       Rohan (r2) beat Oanta (r9) 151.18–124.76. Gus's Balls (r11) −300 beat Arnst 109.86–100.6.
       KARAOKE LEDGER: wk1 Kunal (Kobe, "Vamp Anthem") · wk2 Burnes (Prozan) · wk3 Hunter (Prozan) · wk4 Rohan (Oanta, "Or Nah (Remix)")
         · wk5 Hunter (Kobe) · wk6 Burnes (Keeyan) · wk7 Gus's Balls (Burnes) · wk8 Call (Kunal). Eight owed, zero sung. Thu 2026-11-12.
       MODEL (2026-11-05): rest-of-season now off Sleeper weekly projections wks 10–17 (ros-w9.json). Futures moved partly from that.
       Title: Kobe +130 (32.2) · Prozan +280 (19.6) · Kunal +650. Bus stop: Hunter +320 (18.9) · Oanta +360 (17.2) · Gus's Balls +430. -->

## lede

<!--
     biggest edge: Beriousbeast −640 over Comet club? (80.5%, −29.5)
     closest game: Need Loan HMU vs Haircut Haircut 🗣️ at −130 (52.6%)
     highest total: 281
     last week: Garbers mirror selfie 164.8 high, Return of the Menace 92 low
     the book went 4-2 on favourites, Brier 0.206
-->

Two weeks ago, after he beat Prozan, Jacob Call told the league:

> "womp womp cowboys offense to the moon"

Last week the house projected Jacob's two Cowboys for **41.5**. Dak Prescott scored 19.8 and Javonte
Williams scored 6.7. That's **26.5**, fifteen points short. **The Cowboys came back down to earth, and
they landed on Jacob.**

He scored **92**, the low of the week, and he sings. The house had him at +620 to do it. Two weeks
ago it had him as the +270 favourite, and he beat the second-best team in the league instead. That's
how this market works: the favourite never sings. **The house's favourite is now 0 for 8.**

And the man who picks Jacob's song is the house. Kunal scored the high, **164.78**, with Joe Burrow
throwing for 42.48.

Womp womp.


## settled

<!--
     favourites 4-2 SU, 3-3 ATS, totals 2-4 over
     Brier 0.206 vs 0.25 for a coin flip; expected 3.5 chalk wins, got 4
     low scorer Return of the Menace 92 — priced +620, 3 of 12
     high scorer Garbers mirror selfie 164.8
     joint: did not hit
     biggest beat: Garbers mirror selfie 164.8 vs 138.4 projected (+26.4)
     biggest miss: Return of the Menace 92 vs 123.5 projected (-31.5)
-->

**Four and two, Brier 0.206.** A week after the worst week this book has had, it was respectable.

**Kobe lost again.** Prozan beat him 134 to 126.28. That's two in a row for the 6-0 team, and Prozan
has caught him at 6-2. Kobe started Breece Hall for the second straight week, and Breece scored zero
for the second straight week. Prozan's team is called Need RB HMU, and Kobe was the one with the
running back problem.

**Hunter was a favourite and lost.** It was the second time all season the house had made him one,
at −145, and Chris beat him 104.88 to 97.08. His quarterback, Kirk Cousins, scored **28.18**. Hunter is
1-7. Two weeks ago he won without the Chargers. Last week he lost with a good quarterback.

**Burnes ran the New York City Marathon** in 4:21:21. His fantasy team didn't make it to the finish.
He started Lamar Jackson, who scored **0**, with Geno Smith's 19 on the bench, and lost to the house by
43.78. On Wednesday he dropped Geno for another quarterback, and three hours later he dropped that
one for Malik Willis. The house admires a man who keeps running after the race is over.


## bench

<!--
     Comet club? left 49.1 — Tony Pollard 28.7, Jonah Coleman 20.4
     George Droyd left 24.8 — Geno Smith 19, Keenan Allen 13.7, Pat Freiermuth 11.6
     Death By Foriegn War  left 20.6 — Cameron Dicker 11, Quinshon Judkins 6.9, Kenyon Sadiq 3.2
-->

**Keeyan left the most on his bench again**: 42.3 two weeks ago, **49.1** last week, Tony Pollard's
28.7 included. He won both weeks. Keeyan's bench would be a playoff team. It might be his best one.


## card

<!--
     the board spans 241.5 to 281 on totals
     replaces the default blurb under THE CARD — leave it out to keep the default
-->

Kobe is the biggest favourite on the board, at −640 over Keeyan. Jacob, who sings, gets the man most
likely to join him. And Burnes, who has picked up two new quarterbacks this week alone, gets
Chris.


## matchup:5-10

<!-- Need Crumbs HMU vs George Droyd
     −210 / +155 — 63.5% fair
     spread −11.0, total 256.5
     projected 135.1 vs 123.7
     last week Need Crumbs HMU: 104.9 (projected 121.5, -16.6)
     last week George Droyd: 121 (projected 124.9, -3.9)
-->

Chris is −210 over Burnes. Burnes' quarterback is Malik Willis, projected for 17.8, and the house
would like to know if he's still Burnes' quarterback by Sunday.


## matchup:7-12

<!-- Need RB HMU vs Death By Foriegn War 
     −310 / +220 — 70.5% fair
     spread −18.0, total 266.5
     projected 142.7 vs 124.5
     last week Need RB HMU: 134 (projected 139.8, -5.8)
     last week Death By Foriegn War : 97.1 (projected 125.9, -28.8)
-->

Prozan is −310 over Hunter. Prozan has just beaten the title favourite. Hunter has just lost
as a favourite with a 28-point quarterback.


## matchup:1-9

<!-- Garbers mirror selfie vs Loan Shark
     −165 / +120 — 58% fair
     spread −6.5, total 257.5
     projected 132.5 vs 126.3
     last week Garbers mirror selfie: 164.8 (projected 138.4, +26.4)
     last week Loan Shark: 124.8 (projected 135.2, -10.4)
-->

The house is −165 over Oanta. Usual conflict of interest disclosed. Kunal has won four straight, and
he picks a song this week either way.


## matchup:8-6

<!-- Beriousbeast vs Comet club?
     −640 / +380 — 80.5% fair
     spread −29.5, total 281
     projected 156.2 vs 126.7
     last week Beriousbeast: 126.3 (projected 142.2, -15.9)
     last week Comet club?: 124.0 (projected 124.1, -0.1)
-->

**−640.** Kobe has lost two straight, and the house has made him its biggest favourite of the week
anyway. It's not the biggest line this book has posted, which was −760 in week five, but it's close.
The house would like to point out that the biggest favourite it ever lost was Kobe, at −680, two
weeks ago.

Breece Hall is in the house's lineup again, projected for 8.4. The house is starting him on faith.


## matchup:4-2

<!-- Need Loan HMU vs Haircut Haircut 🗣️
     −130 / −105 — 52.6% fair
     spread −2.5, total 264.5
     projected 133.8 vs 132.2
     last week Need Loan HMU: 100.6 (projected 113.7, -13.1)
     last week Haircut Haircut 🗣️: 151.2 (projected 139.9, +11.3)
-->

The closest game on the board, at −130. Arnst has lost three straight, and he's been busy. In the
last eight days he picked up Michael Penix Jr., started him for 2.1 and cut him. He picked up Travis
Hunter last Wednesday and cut him on Friday for Khalil Shakir, whom Kobe had cut two days earlier. He started Shakir, got
11.4, and cut him too. **Arnst is running a waiver wire with a revolving door.**


## matchup:3-11

<!-- Return of the Menace vs Gus’s Balls
     −290 / +200 — 69.1% fair
     spread −15.5, total 241.5
     projected 128.9 vs 113.6
     last week Return of the Menace: 92 (projected 123.5, -31.5)
     last week Gus’s Balls: 109.9 (projected 129.7, -19.8)
-->

Jacob is −290 over Gus's Balls, who is the **+230 favourite** to sing this week. The house's favourite
in that market has never sung. Fonck already owes a song from week seven. Jacob owes one from
week eight. Whoever loses this game could make it a duet.


## punishment

<!-- KARAOKE — low scorer
     Gus’s Balls +230 (24.1%)
     George Droyd +590 (11.6%)
     Death By Foriegn War  +630 (11%)
-->

Gus's Balls is the **+230** favourite to sing. The house's favourite in this market has never sung,
eight weeks running. Fonck, enjoy the curse.


## punishment-paired

<!-- SONG SELECT — high scorer
     Beriousbeast +155 (31.6%)
     Need RB HMU +420 (15.4%)
     Need Crumbs HMU +820 (8.7%)
-->

Kobe is +155 to pick the song. He already picks two of the eight that are owed, and the house has
no idea how many songs Kobe intends to make this league sing.


## joint

<!--
     Gus’s Balls sings for Beriousbeast — +1150 (7.5%)
     George Droyd sings for Beriousbeast — +2400 (3.7%)
     Gus’s Balls sings for Need RB HMU — +2450 (3.7%)
     Death By Foriegn War  sings for Beriousbeast — +2550 (3.5%)
     Comet club? sings for Beriousbeast — +2850 (3.2%)
     Loan Shark sings for Beriousbeast — +3000 (3%)
-->

## lineups

<!--
     highest projected: Beriousbeast
     forfeited slots: none
     priced off waivers: Return of the Menace K Eddy Pineiro 8.5
-->

## THE KARAOKE BACKLOG

Eight weeks, eight low scorers, **zero songs sung.** Everything is set for **Thursday, November 12**.

- Week 1: **Kunal** owes, and Kobe picks. Kobe has picked "Vamp Anthem."
- Week 2: **Burnes** owes, and Prozan picks.
- Week 3: **Hunter** owes, and Prozan picks.
- Week 4: **Rohan** owes, and Oanta picks. Oanta has picked "Or Nah (Remix)."
- Week 5: **Hunter** owes again, and Kobe picks.
- Week 6: **Burnes** owes again, and Keeyan picks.
- Week 7: **Fonck** owes, and **Burnes** picks.
- Week 8: **Jacob** owes, and **Kunal** picks.

## season

<!-- Kobe +130 · Prozan +280. Bus stop Hunter +320 · Oanta +360 · Gus's Balls +430. Model change w9. -->

**A note from the house first.** It rebuilt its season model this week. Every week after this one is
now priced off Sleeper's weekly projections for that week, not its preseason totals, which never
change. If the futures moved more than the football did, that's why.

**Kobe is still the favourite**, at +130, after two straight losses. Prozan, who just beat him, is
+280. At the bottom, Hunter is the **+320** favourite for the bus stop, and Oanta is next at +360.
`,nd=Object.assign({"../content/dkenasty/w10.md":Pc,"../content/dkenasty/w11.md":Ac,"../content/dkenasty/w12.md":jc,"../content/dkenasty/w13.md":Rc,"../content/dkenasty/w14.md":Hc,"../content/dkenasty/w15.md":Dc,"../content/dkenasty/w16.md":Oc,"../content/dkenasty/w17.md":Mc,"../content/dkenasty/w2.md":Fc,"../content/dkenasty/w3.md":Ic,"../content/dkenasty/w4.md":Wc,"../content/dkenasty/w5.md":Jc,"../content/dkenasty/w6.md":zc,"../content/dkenasty/w7.md":Yc,"../content/dkenasty/w8.md":Gc,"../content/dkenasty/w9.md":_c,"../content/loog/w10.md":Uc,"../content/loog/w11.md":$c,"../content/loog/w12.md":Vc,"../content/loog/w13.md":Qc,"../content/loog/w14.md":qc,"../content/loog/w15.md":Zc,"../content/loog/w16.md":Xc,"../content/loog/w17.md":e1,"../content/loog/w2.md":n1,"../content/loog/w3.md":t1,"../content/loog/w4.md":a1,"../content/loog/w5.md":s1,"../content/loog/w6.md":o1,"../content/loog/w7.md":r1,"../content/loog/w8.md":i1,"../content/loog/w9.md":l1,"../content/nicks/w10.md":h1,"../content/nicks/w11.md":d1,"../content/nicks/w12.md":u1,"../content/nicks/w13.md":c1,"../content/nicks/w14.md":f1,"../content/nicks/w15.md":p1,"../content/nicks/w16.md":m1,"../content/nicks/w17.md":w1,"../content/nicks/w2.md":g1,"../content/nicks/w3.md":y1,"../content/nicks/w4.md":k1,"../content/nicks/w5.md":b1,"../content/nicks/w6.md":v1,"../content/nicks/w7.md":T1,"../content/nicks/w8.md":B1,"../content/nicks/w9.md":S1}),C1=/^[a-z][a-z0-9-]*(:\d+-\d+)?$/,N1=/\/content\/([^/]+)\/w(\d+)\.md$/,Os=new Map;for(const i in nd){const c=i.match(N1);c&&Os.set(`${c[1]}/w${c[2]}`,E1(nd[i]))}const id=(i,c)=>Os.get(`${i}/w${c}`)??null;function x1(){var d;const i=y=>Number(y.split("/w")[1]),c=Math.max(...[...Os.keys()].map(i));return((d=[...Os].find(([y,B])=>i(y)===c&&B.meta.theme))==null?void 0:d[1].meta.theme)??null}function E1(i){const{meta:c,body:d}=K1(i.replace(/\r\n/g,`
`)),y=d.replace(/<!--[\s\S]*?-->/g,""),B=[];let N={id:"lede",title:null,lines:[]};for(const E of y.split(`
`)){const C=E.match(/^##\s+(.+?)\s*$/);if(!C){N.lines.push(E);continue}B.push(N);const G=C[1],J=G.toLowerCase();N=C1.test(J)?{id:J,title:null,lines:[]}:{id:null,title:G,lines:[]}}B.push(N);const D=new Map,R=[];for(const E of B){const C=E.lines.join(`
`).trim();C&&(E.id?D.set(E.id,C):R.push({title:E.title,text:C}))}return{meta:c,slots:D,panels:R}}const L1=(i,c,d)=>(i==null?void 0:i.slots.get(`matchup:${c}-${d}`))??(i==null?void 0:i.slots.get(`matchup:${d}-${c}`))??null,Ae=(i,c)=>(i==null?void 0:i.slots.get(c))??null;function K1(i){const c=i.match(/^---\n([\s\S]*?)\n---\n?/);if(!c)return{meta:{},body:i};const d={};for(const y of c[1].split(`
`)){const B=y.match(/^([A-Za-z][\w-]*):\s*(.*)$/);B&&(d[B[1]]=B[2].replace(/^["']|["']$/g,"").trim())}return{meta:d,body:i.slice(c[0].length)}}const P1={christmas:xc,newyear:Lc};function A1({bookId:i,week:c,view:d}){var G,J;const[y,B]=Pn.useState({status:"loading"}),[N,D]=Pn.useState(0);Pn.useEffect(()=>{let W=!0;const oe=le=>W&&B(le);return i?wc(i).then(({weeks:le,sheets:ee})=>{oe({status:"ok",weeks:le,sheets:ee});const z=c!=null?le.indexOf(c):-1;D(z>=0?z:le.length-1)}).catch(()=>oe({status:"error"})):fc().then(le=>oe({status:"ok",index:le})).catch(()=>oe({status:"error"})),()=>{W=!1}},[i,c]);const R=(G=y.sheets)==null?void 0:G[N],E=i?R&&((J=id(R.id,R.week))==null?void 0:J.meta.theme):x1(),C=P1[E];return l.jsxs("div",{className:C?`book-root ${E}`:"book-root",children:[l.jsx("div",{className:"bk-backbar",children:l.jsx("a",{className:"bk-back",href:"?book",children:"← The lobby"})}),C&&l.jsx(C,{}),l.jsxs("div",{className:"book-wrap",children:[y.status==="loading"&&l.jsx("p",{className:"state-msg",children:"Opening the book…"}),y.status==="error"&&l.jsxs("p",{className:"state-msg",children:["No sheet posted for this league. ",l.jsx("a",{className:"bk-link",href:"?book",children:"Back to the lobby"})]}),y.status==="ok"&&y.index&&l.jsx(j1,{index:y.index}),y.status==="ok"&&y.sheets&&l.jsx(D1,{sheet:y.sheets[N],prev:N>0?y.sheets[N-1]:null,weeks:y.weeks,cur:N,view:d,onNav:D})]})]})}function j1({index:i}){return Pn.useEffect(()=>{document.title="The Fantasy Book"},[]),l.jsxs(l.Fragment,{children:[l.jsxs("header",{className:"bk-head",children:[l.jsx("p",{className:"bk-eyebrow",children:"THE HOUSE ALWAYS WINS"}),l.jsx("h1",{className:"bk-title",children:"THE FANTASY BOOK"}),l.jsx("p",{className:"bk-sub",children:"Three leagues. Eighteen weeks. One coin-flip sport."})]}),l.jsx("div",{className:"group-list",style:{marginTop:28},children:i.map(c=>l.jsxs("a",{className:"group-link",href:`?book=${c.id}`,children:[l.jsx("div",{className:"gl-name",children:c.name}),l.jsx("div",{className:"gl-meta",children:"Open the book →"})]},c.id))})]})}const R1=i=>i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),td=(i,c)=>i.toUpperCase().includes(c)?i:`${i} — ${c}`;function Xn({title:i,blurb:c,children:d}){return l.jsxs("section",{className:"bk-panel",id:R1(i),children:[l.jsx("h2",{className:"bk-panel-title",children:i}),c&&l.jsx("p",{className:"bk-blurb",children:c}),d]})}function H1({weeks:i,cur:c,onNav:d}){return l.jsxs("div",{className:"fb-weeknav",children:[l.jsx("button",{className:"bk-nav-btn",disabled:c===0,onClick:()=>d(c-1),children:"‹ PREV"}),l.jsx("select",{className:"bk-nav-select",value:c,onChange:y=>d(Number(y.target.value)),children:i.map((y,B)=>l.jsxs("option",{value:B,children:["WEEK ",y]},y))}),l.jsx("button",{className:"bk-nav-btn",disabled:c===i.length-1,onClick:()=>d(c+1),children:"NEXT ›"})]})}function D1({sheet:i,prev:c,weeks:d,cur:y,view:B,onNav:N}){const D=id(i.id,i.week),R=B;return Pn.useEffect(()=>{const E=R==="season"?zr(i):`Week ${i.week}`;document.title=`${i.bookName} · ${E}`},[i.bookName,i.week,R]),Pn.useEffect(()=>{const E=window.location.hash&&document.getElementById(decodeURIComponent(window.location.hash.slice(1)));E&&E.scrollIntoView()},[i.id,i.week]),l.jsxs(l.Fragment,{children:[l.jsx(O1,{sheet:i,weeks:d,cur:y,onNav:N,page:R}),R==="week"&&l.jsx(M1,{sheet:i,prev:c,note:D}),R==="season"&&l.jsx(F1,{sheet:i,prev:c,note:D}),l.jsx(z1,{sheet:i,page:R})]})}const zr=i=>i.week===1?"Season preview":"The futures board";function O1({sheet:i,weeks:c,cur:d,onNav:y,page:B}){return l.jsxs("header",{className:"bk-head",children:[l.jsx("p",{className:"bk-eyebrow",children:"THE HOUSE ALWAYS WINS"}),l.jsx("h1",{className:"bk-title",children:i.bookName}),l.jsxs("p",{className:"bk-sub",children:[i.tagline," · Week ",i.week,", ",i.season,i.meta.seed?l.jsxs(l.Fragment,{children:[" · Seed ",l.jsx("code",{children:i.meta.seed})]}):null]}),i.stakes&&l.jsxs("div",{className:"bk-chips",children:[l.jsxs("span",{className:"bk-chip",children:["Buy-in ",l.jsx("b",{children:i.stakes.buyIn})]}),l.jsxs("span",{className:"bk-chip",children:["Pot ",l.jsx("b",{children:i.stakes.pot})]}),i.stakes.payouts.map(N=>l.jsxs("span",{className:"bk-chip",children:[Y1(N.place)," ",l.jsx("b",{children:N.label})]},N.place))]}),l.jsxs("div",{className:"bk-banner",children:["LINES BUILT FROM ",i.meta.sources]}),c.length>1&&l.jsx(H1,{weeks:c,cur:d,onNav:y}),l.jsxs("nav",{className:"fb-viewnav",children:[l.jsxs("a",{className:B==="week"?"active":"",href:`?book=${i.id}&w=${i.week}`,children:["THE CARD — WEEK ",i.week]}),l.jsx("a",{className:B==="season"?"active":"",href:`?book=${i.id}&w=${i.week}&view=season`,children:zr(i).toUpperCase()})]}),l.jsx("nav",{className:"fb-booknav",children:l.jsx("a",{href:"?book",children:"All books"})})]})}function M1({sheet:i,prev:c,note:d}){var N,D,R,E;const{punishment:y}=i,B=(d==null?void 0:d.meta.panels)==="top";return l.jsxs(l.Fragment,{children:[Ae(d,"lede")&&l.jsxs("section",{className:"bk-panel fb-lede",id:"the-lede",children:[l.jsx("h2",{className:"bk-panel-title",children:d.meta.headline??`WEEK ${i.week}`}),l.jsx(cn,{text:Ae(d,"lede"),className:"fb-prose-cols"}),d.meta.byline&&l.jsx("p",{className:"fb-byline",children:d.meta.byline})]}),B&&l.jsx(ad,{note:d}),i.settled&&l.jsx(Sc,{settled:i.settled,punishment:y,Panel:Xn,note:Ae(d,"settled"),benchNote:Ae(d,"bench"),punishmentNote:Ae(d,"punishment-settled")}),l.jsxs(Xn,{title:`THE CARD — WEEK ${i.week}`,blurb:Ae(d,"card")??"Moneyline, spread and total on every matchup. Spreads and totals are the half-point where the simulated distribution splits evenly, so both sides post at −110 — the line moves, not the price.",children:[l.jsxs("div",{className:"fb-match-head",children:[l.jsx("span",{children:"MATCHUP"}),l.jsx("span",{children:"MONEYLINE"}),l.jsx("span",{className:"spread",children:"SPREAD"}),l.jsx("span",{className:"total",children:"TOTAL"})]}),l.jsx("div",{className:"fb-card",children:i.matchups.map(C=>l.jsx(W1,{m:C,prev:G1(c,C),note:L1(d,C.a.rosterId,C.b.rosterId)},`${C.a.rosterId}-${C.b.rosterId}`))})]}),l.jsxs("div",{className:y.paired?"fb-grid2":"",children:[l.jsxs(Xn,{title:td(y.weekly.name,"LOW SCORER"),blurb:y.weekly.copy,children:[Ae(d,"punishment")&&l.jsx(cn,{text:Ae(d,"punishment"),className:"fb-panel-prose"}),y.weekly.parlay&&l.jsxs("p",{className:"fb-note",children:[y.weekly.legs??y.weekly.parlay.legs," legs · $",y.weekly.parlay.stake," · lifetime record ",l.jsx("b",{children:y.weekly.parlay.lifetimeHits})," hits."]}),l.jsx(od,{rows:y.weekly.rows,prevRows:(D=(N=c==null?void 0:c.punishment)==null?void 0:N.weekly)==null?void 0:D.rows})]}),y.paired&&l.jsxs(Xn,{title:td(y.paired.name,"HIGH SCORER"),blurb:y.paired.copy,children:[Ae(d,"punishment-paired")&&l.jsx(cn,{text:Ae(d,"punishment-paired"),className:"fb-panel-prose"}),l.jsx(od,{rows:y.paired.rows,prevRows:(E=(R=c==null?void 0:c.punishment)==null?void 0:R.paired)==null?void 0:E.rows})]})]}),y.joints.length>0&&l.jsxs(Xn,{title:"THE JOINT — WHO SINGS WHAT",blurb:"Low scorer and high scorer in the same week, priced together rather than multiplied: a 145-point week makes you the high scorer and makes someone else the low one, so these are not independent.",children:[Ae(d,"joint")&&l.jsx(cn,{text:Ae(d,"joint"),className:"fb-panel-prose"}),y.joints.map(C=>l.jsxs("div",{className:"fb-slip",children:[l.jsxs("span",{className:"fb-slip-text",children:[l.jsx("b",{children:C.low.team})," sings a song picked by ",l.jsx("b",{children:C.high.team}),l.jsxs("span",{className:"fb-slip-note",children:[C.low.manager," · ",C.high.manager," · ",C.pct,"%"]})]}),l.jsx("span",{className:"bk-price",children:C.price})]},`${C.low.rosterId}-${C.high.rosterId}`))]}),l.jsxs(Xn,{title:"THE LINEUPS",blurb:"Optimal by projection against each league's roster slots — what a manager knows Sunday morning. Scores are drawn on the simulation, never on the projection, which would be lookahead bias.",children:[Ae(d,"lineups")&&l.jsx(cn,{text:Ae(d,"lineups"),className:"fb-panel-prose"}),l.jsx("div",{className:"fb-lineups",children:[...i.lineups].sort((C,G)=>G.projected-C.projected).map(C=>l.jsx(J1,{seat:C},C.rosterId))})]}),!B&&l.jsx(ad,{note:d})]})}function ad({note:i}){return i==null?void 0:i.panels.map(c=>l.jsx(Xn,{title:c.title.toUpperCase(),children:l.jsx(cn,{text:c.text,className:"fb-prose-cols"})},c.title))}function F1({sheet:i,prev:c,note:d}){const y=Ae(d,"season");return l.jsxs(l.Fragment,{children:[y?l.jsxs("section",{className:"bk-panel fb-preview",id:"season-preview",children:[l.jsx("h2",{className:"bk-panel-title",children:d.meta.futuresHeadline??"THE FUTURES BOARD"}),l.jsx(cn,{text:y,className:"fb-prose-cols"})]}):i.preview&&l.jsx(I1,{preview:i.preview,week:i.week}),l.jsx(kc,{sheet:i,prev:c,Panel:Xn})]})}function I1({preview:i,week:c}){return l.jsxs("section",{className:"bk-panel fb-preview",id:"season-preview",children:[l.jsx("h2",{className:"bk-panel-title",children:c===1?"SEASON PREVIEW":`SEASON PREVIEW — WRITTEN WEEK ${i.writtenWeek}`}),i.standfirst&&l.jsx("p",{className:"fb-standfirst",children:i.standfirst}),l.jsx("div",{className:"fb-prose-cols",children:i.paragraphs.map((d,y)=>l.jsx("p",{className:"fb-prose",children:d},y))}),c>i.writtenWeek&&l.jsxs("p",{className:"fb-note",children:["Written in week ",i.writtenWeek," and left alone since. The boards below are current; the prose is not."]})]})}function W1({m:i,prev:c,note:d}){var y;return l.jsxs("div",{className:d?"fb-match noted":"fb-match",children:[l.jsxs("div",{className:"fb-seats",children:[i.round&&l.jsx("span",{className:i.round.startsWith("TOILET")||i.round==="CONSOLATION"?"fb-round toilet":"fb-round",children:i.round}),l.jsx(sd,{seat:i.a,proj:i.projected.a,fav:!0}),l.jsx(sd,{seat:i.b,proj:i.projected.b})]}),l.jsxs("div",{className:"fb-cell",children:[l.jsx("span",{className:"fb-odds",children:i.moneyline.a}),l.jsx("span",{className:"fb-odds dim",children:i.moneyline.b}),l.jsx(Jr,{now:i.moneyline.a,was:(y=c==null?void 0:c.moneyline)==null?void 0:y.a})]}),l.jsxs("div",{className:"fb-cell spread",children:[l.jsxs("span",{className:"fb-odds",children:[i.spread.a,l.jsx("small",{children:i.spread.price})]}),l.jsxs("span",{className:"fb-odds dim",children:[i.spread.b,l.jsx("small",{children:i.spread.price})]})]}),l.jsxs("div",{className:"fb-cell total",children:[l.jsxs("span",{className:"fb-odds",children:["O ",i.total.line.toFixed(1),l.jsx("small",{children:i.total.over})]}),l.jsxs("span",{className:"fb-odds dim",children:["U ",i.total.line.toFixed(1),l.jsx("small",{children:i.total.under})]})]}),d&&l.jsx(cn,{text:d,className:"fb-match-note"})]})}const sd=({seat:i,proj:c,fav:d})=>l.jsxs("span",{className:d?"fb-seat fav":"fb-seat",children:[l.jsx("span",{className:"fb-seat-name",children:i.team}),l.jsx("span",{className:"fb-seat-mgr",children:i.manager}),l.jsx("span",{className:"fb-seat-proj",children:c.toFixed(1)})]});function od({rows:i,prevRows:c}){const d=Math.max(...i.map(y=>y.pct));return l.jsx("div",{className:"fb-runners",children:i.map((y,B)=>{var N;return l.jsxs("div",{className:B===0?"fb-runner lead":"fb-runner",children:[l.jsxs("span",{className:"fb-runner-main",children:[l.jsx("span",{className:"fb-runner-team",children:y.team}),l.jsx("span",{className:"fb-bar",style:{width:`${y.pct/d*100}%`}}),l.jsx("span",{className:"fb-runner-mgr",children:y.manager})]}),l.jsxs("span",{className:"fb-runner-pct",children:[y.pct,"%"]}),l.jsxs("span",{className:"bk-line-right",children:[l.jsx(Jr,{now:y.price,was:(N=c==null?void 0:c.find(D=>D.rosterId===y.rosterId))==null?void 0:N.price}),l.jsx("span",{className:"bk-price",children:y.price})]})]},y.rosterId)})})}function J1({seat:i}){return l.jsxs("div",{className:"fb-lineup",children:[l.jsxs("div",{className:"fb-lineup-head",children:[l.jsx("span",{className:"fb-lineup-name",children:i.team}),l.jsx("span",{className:"fb-lineup-proj",children:i.projected.toFixed(1)})]}),i.players.map((c,d)=>l.jsxs("div",{className:c.name?"fb-slot":"fb-slot empty",children:[l.jsx("span",{className:"fb-slot-tag",children:c.slot}),l.jsxs("span",{className:"fb-slot-name",children:[c.name??"no eligible player",c.name&&l.jsxs("small",{children:[" ",c.position," ",c.team,c.waiver&&" · waivers"]})]}),l.jsx("span",{className:"fb-slot-mu",children:c.mu.toFixed(1)})]},`${c.slot}-${d}`)),i.players.some(c=>c.waiver)&&l.jsxs("p",{className:"fb-warn",children:["Nobody on the roster can play ",i.players.filter(c=>c.waiver).map(c=>c.slot).join(", "),". Priced as if he claims the best free agent there — he has not, and until he does this line is generous to him."]}),i.emptySlots.length>0&&l.jsxs("p",{className:"fb-warn",children:["Forfeits ",i.emptySlots.join(", ")," — nobody on the roster is eligible. Worth roughly eight points, and it is why this line looks the way it does."]})]})}function z1({sheet:i,page:c}){var d;return l.jsxs("footer",{className:"bk-fine-block",children:[l.jsxs("p",{className:"bk-fine",children:[l.jsx("b",{children:"HOW THE SAUSAGE IS MADE."})," Every rostered player's projected points come from Sleeper's own weekly projection, scored through this league's exact scoring settings (",i.meta.scoringKeys," keys, reproducing Sleeper's published totals to a mean absolute error of ",i.meta.mae,"). Weekly scores are drawn from a Gamma distribution whose spread was fitted on 2025 projection residuals, position by position — a receiver projected for 18 is far more volatile than a quarterback projected for 18, and a pooled number would misprice the top and bottom of every lineup in opposite directions. The week was simulated ",i.meta.sims.toLocaleString()," times."]}),l.jsxs("p",{className:"bk-fine",children:[l.jsx("b",{children:"WHAT THIS BOOK CANNOT DO."})," ",i.meta.disclosures.join(" ")]}),((d=i.meta.overrides)==null?void 0:d.length)>0&&l.jsxs("p",{className:"bk-fine",children:[l.jsx("b",{children:"MANUAL OVERRIDES."})," ",i.meta.overrides.map(y=>`${y.player} ${y.was} → ${y.pts}${y.note?` (${y.note})`:""}`).join(" · ")]}),l.jsxs("p",{className:"bk-fine",children:[l.jsx("b",{children:"HOUSE RULES."})," All prices include the house's margin. Ties split. Rosters as pulled",i.meta.pulledAt?` ${i.meta.pulledAt.slice(0,10)}`:"","; once a week's sheet is posted it is frozen and never repriced. For entertainment only."]}),l.jsxs("p",{className:"bk-foot",children:[i.bookName," · EST. SEPTEMBER 2026 · NO REFUNDS"]}),l.jsxs("p",{className:"bk-foot-nav",children:[c==="week"&&l.jsxs(l.Fragment,{children:[l.jsx("a",{className:"bk-link",href:`?book=${i.id}&w=${i.week}&view=season`,children:zr(i)})," ·"," "]}),c==="season"&&l.jsxs(l.Fragment,{children:[l.jsxs("a",{className:"bk-link",href:`?book=${i.id}&w=${i.week}`,children:["The card — week ",i.week]})," ·"," "]}),l.jsx("a",{className:"bk-link",href:"?book",children:"All books"})]})]})}const Y1=i=>`${i}${["th","st","nd","rd"][i%100>>3^1&&i%10]||"th"}`;function G1(i,c){if(!(i!=null&&i.matchups))return null;const d=B=>new Set([B.a.rosterId,B.b.rosterId]),y=i.matchups.find(B=>{const N=d(B);return N.has(c.a.rosterId)&&N.has(c.b.rosterId)});return y?y.a.rosterId===c.a.rosterId?y:{moneyline:{a:y.moneyline.b,b:y.moneyline.a}}:null}const _1=`
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;700&display=swap');

* { box-sizing: border-box; }
body { margin: 0; background: #0B0B0E; }

/* --- ported from ../worldcup src/styles.js ------------------------------ */
.group-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
.group-link {
  display: block; text-decoration: none; color: #F2EFE6;
  background: rgba(255,255,255,0.045); border: 1px solid rgba(255,255,255,0.12);
  border-radius: 10px; padding: 20px; transition: border-color 0.15s, background 0.15s;
}
.group-link:hover { border-color: #C9A24B; background: rgba(201,162,75,0.08); }
.group-link .gl-name { font-family: 'Anton', sans-serif; font-size: 24px; color: #E4C46A; letter-spacing: 0.04em; }
.group-link .gl-meta { font-size: 12px; color: rgba(242,239,230,0.6); margin-top: 4px; }
.state-msg { text-align: center; color: rgba(242,239,230,0.6); padding: 40px 0; font-size: 15px; }

/* Sportsbook sheet — its own near-black casino look, distinct from the green felt */
.book-root {
  min-height: 100vh;
  background:
    radial-gradient(110% 70% at 50% 0%, rgba(201,162,75,0.08) 0%, rgba(201,162,75,0) 55%),
    #0B0B0E;
  color: #EDE8DA;
  font-family: 'Archivo', system-ui, sans-serif;
  padding: 36px 14px 64px;
}
.book-wrap { max-width: 980px; margin: 0 auto; }
.bk-backbar {
  position: sticky; top: 0; z-index: 10;
  margin: -36px -14px 26px; padding: 10px 14px;
  padding-top: calc(10px + env(safe-area-inset-top));
  background: rgba(11,11,14,0.88);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid rgba(201,162,75,0.18);
}
.bk-back {
  color: #C9A24B; text-decoration: none; font-weight: 700; font-size: 12px;
  letter-spacing: 0.1em; text-transform: uppercase;
}
.bk-back:hover { color: #E4C46A; }
.bk-head { text-align: center; }
.bk-eyebrow { letter-spacing: 0.55em; font-size: 10px; font-weight: 700; color: #C9A24B; margin: 0 0 10px; }
.bk-title {
  font-family: 'Anton', Impact, sans-serif;
  font-size: clamp(38px, 7vw, 64px);
  letter-spacing: 0.05em; margin: 0; color: #EDE8DA;
}
.bk-sub { color: rgba(237,232,218,0.55); font-size: 13px; margin: 8px 0 0; }
.bk-sub code { color: #C9A24B; font-size: 12px; }
.bk-chips { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
.bk-chip {
  border: 1px solid rgba(201,162,75,0.35); border-radius: 999px;
  padding: 6px 14px; font-size: 12px; color: rgba(237,232,218,0.75);
}
.bk-chip b { color: #E4C46A; }
.bk-banner {
  width: fit-content; margin: 18px auto 0;
  background: linear-gradient(180deg, #E4C46A, #C9A24B); color: #14110A;
  letter-spacing: 0.22em; font-size: 11px; font-weight: 700;
  padding: 8px 18px; border-radius: 6px;
}
.bk-panel {
  background: #131318; border: 1px solid #26262E; border-radius: 12px;
  padding: 20px 22px; margin-top: 22px;
}
.bk-panel-title {
  font-size: 14px; font-weight: 700; letter-spacing: 0.32em;
  color: #C9A24B; margin: 0 0 6px;
  border-bottom: 1px solid rgba(201,162,75,0.25); padding-bottom: 10px;
}
.bk-blurb { color: rgba(237,232,218,0.55); font-size: 12.5px; line-height: 1.55; margin: 10px 0 6px; }
.bk-rows { display: flex; flex-direction: column; }
.bk-row {
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  padding: 10px 2px; border-bottom: 1px solid rgba(255,255,255,0.06);
}
.bk-row:last-child { border-bottom: none; }
.bk-row-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.bk-player { font-family: 'Anton', sans-serif; font-size: 17px; letter-spacing: 0.04em; }
.bk-teamline { color: rgba(237,232,218,0.6); font-size: 12px; line-height: 1.5; }
.bk-flags { font-size: 16px; letter-spacing: 2px; }
.bk-price {
  font-family: 'Anton', sans-serif; font-size: 17px; color: #E4C46A;
  background: rgba(201,162,75,0.08); border: 1px solid rgba(201,162,75,0.28);
  border-radius: 8px; padding: 6px 13px; min-width: 78px; text-align: center;
  flex-shrink: 0; white-space: nowrap;
}
.bk-price.sm { font-size: 13px; }
.bk-tag {
  font-family: 'Archivo', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 0.18em;
  border-radius: 4px; padding: 3px 7px; margin-left: 9px; vertical-align: 2px;
}
.bk-tag.fav { background: rgba(201,162,75,0.18); color: #E4C46A; }
.bk-tag.dog { background: rgba(232,128,107,0.15); color: #E8806B; }
.bk-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.bk-grid2 .bk-panel { margin-top: 22px; }
.bk-h2h-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 12px; }
.bk-h2h {
  border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 12px 16px;
  background: rgba(0,0,0,0.25);
}
.bk-h2h-side { display: flex; justify-content: space-between; align-items: center; font-family: 'Anton', sans-serif; font-size: 16px; padding: 4px 0; }
.bk-h2h-vs { text-align: center; color: rgba(237,232,218,0.35); font-size: 10px; letter-spacing: 0.3em; padding: 2px 0; }
.bk-vs-grid { display: grid; grid-template-columns: 1fr auto 1fr; gap: 18px; align-items: start; margin-top: 12px; }
.bk-vs {
  align-self: center; font-family: 'Anton', sans-serif; font-size: 22px; color: rgba(201,162,75,0.7);
}
.bk-side { background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 14px 16px; }
.bk-side-name { font-family: 'Anton', sans-serif; font-size: 19px; letter-spacing: 0.08em; color: #E4C46A; margin: 0 0 8px; }
.bk-side-player { display: flex; justify-content: space-between; font-size: 13px; padding: 3px 0; color: rgba(237,232,218,0.85); }
.bk-side-lines { margin-top: 12px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 8px; }
.bk-faction-status {
  font-family: 'Anton', sans-serif; letter-spacing: 0.08em; font-size: 15px;
  text-align: center; padding: 8px 0; margin-bottom: 4px; border-radius: 8px;
}
.bk-faction-status.clinched { color: #7FE3A8; border: 1px solid rgba(127,227,168,0.35); background: rgba(127,227,168,0.08); }
.bk-faction-status.eliminated { color: rgba(237,232,218,0.4); border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.03); }
.bk-faction-decided {
  margin: 4px 0 0; padding: 8px 12px; border-radius: 8px; font-size: 12.5px; line-height: 1.5;
  color: rgba(237,232,218,0.75); border: 1px solid rgba(201,162,75,0.3); background: rgba(201,162,75,0.05);
}
.bk-line { display: flex; justify-content: space-between; align-items: center; padding: 5px 0; font-size: 13px; }
.bk-line.dim { color: rgba(237,232,218,0.5); }
.bk-mainline { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 10px; }
.bk-mainline .bk-line {
  flex: 1; min-width: 200px; border: 1px solid rgba(201,162,75,0.3); border-radius: 10px;
  padding: 10px 14px; background: rgba(201,162,75,0.05); font-size: 15px;
}
.bk-subhead { letter-spacing: 0.28em; font-size: 11px; color: rgba(237,232,218,0.5); margin: 22px 0 8px; }
.bk-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.bk-table th {
  text-align: left; font-size: 10px; letter-spacing: 0.18em; color: rgba(201,162,75,0.8);
  padding: 6px 8px; border-bottom: 1px solid rgba(201,162,75,0.25);
}
.bk-table td { padding: 7px 8px; border-bottom: 1px solid rgba(255,255,255,0.05); color: rgba(237,232,218,0.85); }
.bk-table .bk-td-team { font-weight: 500; color: #EDE8DA; }
.bk-table .bk-col-r { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.bk-table.bk-standings td.bk-col-r { font-family: 'Anton', sans-serif; letter-spacing: 0.03em; font-size: 15px; color: #E4C46A; }
.bk-table.bk-standings td.bk-col-r.out { color: rgba(237,232,218,0.35); }
.bk-table.ladder { max-width: 420px; }
.bk-table.ladder tr.main td { color: #E4C46A; font-weight: 700; }
.bk-hist { display: flex; align-items: flex-end; gap: 3px; height: 130px; margin-top: 26px; }
.bk-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; min-width: 0; }
.bk-bar { width: 100%; background: linear-gradient(180deg, #E4C46A, #8A6E2F); border-radius: 3px 3px 0 0; min-height: 1px; }
.bk-bar-pct { font-size: 9px; color: rgba(237,232,218,0.45); margin-bottom: 3px; }
.bk-bar-label { font-size: 10px; color: rgba(237,232,218,0.55); margin-top: 5px; }
.bk-hist-caption { text-align: center; color: rgba(237,232,218,0.45); font-size: 11px; margin-top: 10px; }
.bk-roster { margin-top: 18px; }
.bk-roster-head { font-family: 'Anton', sans-serif; font-size: 16px; letter-spacing: 0.04em; color: #E4C46A; margin: 0 0 8px; }
.bk-caleb-label { font-size: 13.5px; color: rgba(237,232,218,0.85); line-height: 1.4; }

/* The house organ (?post=) — editorial prose on the book chrome */
.post-wrap { max-width: 760px; }
.post-deck { color: rgba(237,232,218,0.7); font-size: 14.5px; line-height: 1.65; margin: 18px auto 0; max-width: 620px; }
.post-p { color: rgba(237,232,218,0.8); font-size: 14px; line-height: 1.7; margin: 12px 0 0; }
.post-note { color: rgba(237,232,218,0.55); font-size: 12px; }
.post-vs { color: rgba(237,232,218,0.45); font-size: 12px; letter-spacing: 0.1em; }
.post-fixture-note { color: rgba(201,162,75,0.85); }

.bk-fine-block { margin-top: 26px; }
.bk-fine { color: rgba(237,232,218,0.45); font-size: 11px; line-height: 1.65; margin: 10px 0; }
.bk-fine b { color: rgba(237,232,218,0.65); }
.bk-foot { text-align: center; letter-spacing: 0.3em; font-size: 10px; color: rgba(201,162,75,0.7); margin-top: 26px; }
.bk-foot-nav { text-align: center; font-size: 12px; margin-top: 10px; }
.bk-link { color: #C9A24B; }

/* Snapshot navigation (prev / date dropdown / next) */
.bk-nav { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 16px; }
.bk-nav-btn {
  background: transparent; color: #C9A24B; border: 1px solid rgba(201,162,75,0.5);
  border-radius: 6px; padding: 8px 14px; cursor: pointer;
  font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 11px; letter-spacing: 0.12em;
}
.bk-nav-btn:hover:not(:disabled) { background: rgba(201,162,75,0.12); }
.bk-nav-btn:disabled { opacity: 0.35; cursor: default; }
.bk-nav-select {
  background: rgba(0,0,0,0.4); color: #E4C46A; border: 1px solid rgba(201,162,75,0.5);
  border-radius: 6px; padding: 8px 12px; cursor: pointer;
  font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em;
}
.bk-nav-btn:focus-visible, .bk-nav-select:focus-visible { outline: 2px solid #E4C46A; outline-offset: 2px; }

/* Line movement vs the previous sheet */
.bk-move { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; margin-top: 2px; white-space: nowrap; }
.bk-move.up { color: #7FE3A8; }
.bk-move.down { color: #E8806B; }
.bk-line-right { display: inline-flex; align-items: center; gap: 9px; }
.bk-tick { font-size: 9px; }
.bk-tick.up { color: #7FE3A8; }
.bk-tick.down { color: #E8806B; }

/* Settled markets (clinched / eliminated) come off the board */
.bk-price.bk-settled { font-family: 'Archivo', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; }
.bk-settled.locked { color: #7FE3A8; border-color: rgba(127,227,168,0.35); background: rgba(127,227,168,0.08); }
.bk-settled.dead { color: rgba(237,232,218,0.4); border-color: rgba(255,255,255,0.12); background: rgba(255,255,255,0.03); }

/* --- THE CARD — the weekly matchup board, new to this book -------------- */
.fb-card { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.fb-match {
  display: grid; grid-template-columns: 1fr 90px 90px 90px; align-items: center;
  gap: 10px; background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px; padding: 12px 16px;
}
.fb-match-head {
  display: grid; grid-template-columns: 1fr 90px 90px 90px; gap: 10px;
  padding: 0 16px 6px; font-size: 10px; letter-spacing: 0.22em;
  color: rgba(237,232,218,0.4); font-weight: 700;
}
.fb-match-head span:not(:first-child), .fb-match > .fb-cell { text-align: center; }
.fb-seats { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.fb-round { font-size: 9px; letter-spacing: 0.22em; font-weight: 700; color: #C9A24B; }
.fb-round.toilet { color: rgba(237,232,218,0.4); }
.fb-seat { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.fb-seat-name {
  font-family: 'Anton', sans-serif; font-size: 16px; letter-spacing: 0.03em;
  color: #EDE8DA; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.fb-seat.fav .fb-seat-name { color: #E4C46A; }
.fb-seat-mgr { font-size: 11px; color: rgba(237,232,218,0.45); white-space: nowrap; }
.fb-seat-proj { font-size: 11px; color: rgba(237,232,218,0.35); margin-left: auto; padding-left: 10px; font-variant-numeric: tabular-nums; }
.fb-cell { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.fb-odds {
  font-family: 'Anton', sans-serif; font-size: 15px; letter-spacing: 0.03em;
  color: #E4C46A; border: 1px solid rgba(201,162,75,0.28); border-radius: 6px;
  padding: 4px 0; width: 100%; text-align: center; font-variant-numeric: tabular-nums;
}
.fb-odds.dim { color: rgba(237,232,218,0.7); border-color: rgba(255,255,255,0.1); }
.fb-odds small { display: block; font-family: 'Archivo', sans-serif; font-size: 9px; letter-spacing: 0.1em; color: rgba(237,232,218,0.4); font-weight: 700; }

/* --- Runner boards (low scorer, high scorer) ---------------------------- */
.fb-runners { display: flex; flex-direction: column; margin-top: 10px; }
.fb-runner {
  display: grid; grid-template-columns: 1fr auto auto; gap: 12px; align-items: center;
  padding: 8px 2px; border-bottom: 1px solid rgba(255,255,255,0.05);
}
.fb-runner:last-child { border-bottom: none; }
.fb-runner.lead .fb-runner-team { color: #E4C46A; }
.fb-runner-main { display: flex; flex-direction: column; min-width: 0; }
.fb-runner-team { font-family: 'Anton', sans-serif; font-size: 15px; letter-spacing: 0.03em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fb-runner-mgr { font-size: 11px; color: rgba(237,232,218,0.45); }
.fb-runner-pct { font-size: 11px; color: rgba(237,232,218,0.45); font-variant-numeric: tabular-nums; min-width: 46px; text-align: right; }
.fb-bar { display: block; height: 3px; max-width: 100%; border-radius: 2px; background: linear-gradient(90deg, #E4C46A, #8A6E2F); margin: 4px 0 3px; }

/* --- Joint slips ---------------------------------------------------------- */
.fb-slip {
  display: flex; justify-content: space-between; align-items: center; gap: 14px;
  padding: 10px 2px; border-bottom: 1px solid rgba(255,255,255,0.05);
}
.fb-slip:last-child { border-bottom: none; }
.fb-slip-text { font-size: 13.5px; color: rgba(237,232,218,0.85); line-height: 1.45; }
.fb-slip-text b { color: #EDE8DA; font-weight: 700; }
.fb-slip-note { display: block; font-size: 11px; color: rgba(237,232,218,0.4); margin-top: 2px; }
.fb-headline {
  background: rgba(201,162,75,0.08); border-left: 3px solid #C9A24B;
  padding: 16px 20px; margin-top: 14px; border-radius: 0 8px 8px 0;
  display: flex; justify-content: space-between; align-items: center; gap: 18px; flex-wrap: wrap;
}
.fb-headline-label { display: block; font-family: 'Anton', sans-serif; font-size: 17px; letter-spacing: 0.04em; color: #E4C46A; }
.fb-headline-copy { display: block; font-size: 12.5px; color: rgba(237,232,218,0.6); margin-top: 4px; line-height: 1.5; }
.fb-headline-price { font-family: 'Anton', sans-serif; font-size: 30px; color: #E4C46A; letter-spacing: 0.03em; }

/* --- Lineups ------------------------------------------------------------ */
.fb-lineups { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 12px; }
.fb-lineup { background: rgba(0,0,0,0.22); border: 1px solid rgba(255,255,255,0.07); border-radius: 10px; padding: 12px 14px; }
.fb-lineup-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-bottom: 8px; }
.fb-lineup-name { font-family: 'Anton', sans-serif; font-size: 15px; color: #E4C46A; letter-spacing: 0.03em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fb-lineup-proj { font-family: 'Anton', sans-serif; font-size: 15px; color: #EDE8DA; font-variant-numeric: tabular-nums; }
.fb-slot { display: grid; grid-template-columns: 44px 1fr auto; gap: 8px; padding: 3px 0; font-size: 12.5px; align-items: baseline; }
.fb-slot-tag { font-size: 9px; font-weight: 700; letter-spacing: 0.12em; color: rgba(237,232,218,0.4); }
.fb-slot-name { color: rgba(237,232,218,0.85); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fb-slot-name small { color: rgba(237,232,218,0.35); }
.fb-slot-mu { color: #C9A24B; font-variant-numeric: tabular-nums; }
.fb-slot.empty .fb-slot-name { color: #E8806B; font-style: italic; }
.fb-slot.empty .fb-slot-mu { color: rgba(232,128,107,0.7); }
.fb-warn { color: #E8806B; font-size: 11px; margin-top: 6px; }

/* --- Win totals --------------------------------------------------------- */
.fb-wintotals { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 24px; margin-top: 10px; }
.fb-wintotal {
  display: grid; grid-template-columns: 1fr 44px 118px 66px; align-items: baseline; gap: 8px;
  padding: 7px 0; border-bottom: 1px solid rgba(255,255,255,0.05);
}
.fb-wintotal-name { font-family: 'Anton', sans-serif; font-size: 14px; letter-spacing: 0.03em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fb-wintotal-line { font-family: 'Anton', sans-serif; font-size: 16px; color: #E4C46A; text-align: right; font-variant-numeric: tabular-nums; }
.fb-wintotal-prices { font-size: 12px; color: rgba(237,232,218,0.7); text-align: right; font-variant-numeric: tabular-nums; }
.fb-wintotal-exp { font-size: 11px; color: rgba(237,232,218,0.35); text-align: right; font-variant-numeric: tabular-nums; }

/* --- Chrome ------------------------------------------------------------- */
.fb-weeknav { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 16px; }
/* PROJECTED STANDINGS. One grid, twelve rows, replacing six ladders. The
   distribution strip is the whole reason this exists: a cumulative board can
   only say "35% to finish top three", the strip shows whether a season is a
   slope or a plateau. */
.fb-standings { margin-top: 4px; }
.fb-st-head, .fb-st-row {
  display: grid; align-items: center; gap: 10px;
  grid-template-columns: 22px minmax(120px, 1.5fr) 46px 62px 52px minmax(150px, 2.2fr) 58px 46px;
}
.fb-st-head {
  font-size: 9.5px; letter-spacing: 0.13em; font-weight: 700;
  color: rgba(242,239,230,0.42); padding: 0 6px 8px;
  border-bottom: 1px solid rgba(255,255,255,0.10);
}
.fb-st-row {
  padding: 9px 6px; border-bottom: 1px solid rgba(255,255,255,0.055); font-size: 12.5px;
}
.fb-st-row:last-child { border-bottom: 0; }
.fb-st-row:hover { background: rgba(201,162,75,0.05); }
.fb-st-rank { font-size: 11px; color: rgba(242,239,230,0.4); font-variant-numeric: tabular-nums; }
.fb-st-seat { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.fb-st-team {
  color: #EDE8DA; font-weight: 600; font-size: 12.5px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.fb-st-mgr { color: rgba(242,239,230,0.42); font-size: 10.5px; }
.fb-st-num {
  text-align: right; font-variant-numeric: tabular-nums;
  color: rgba(242,239,230,0.66); font-size: 12px;
}
.fb-st-num.strong { color: #E4C46A; font-weight: 600; }
.fb-st-num.dim { color: rgba(242,239,230,0.4); }
.fb-st-head .fb-st-num, .fb-st-head .fb-st-dist, .fb-st-head .fb-st-seat, .fb-st-head .fb-st-rank { text-align: inherit; }
.fb-st-head .fb-st-num { text-align: right; }

/* Twelve segments, flex-grown by probability. The "pays" segments are the
   finishes with money attached — one segment in DKEnasty, four in Nick's, which makes the two
   leagues' payout structures visible at a glance rather than a footnote. */
.fb-st-dist { display: flex; gap: 1.5px; height: 15px; align-items: stretch; min-width: 0; }
.fb-seg { background: rgba(242,239,230,0.16); border-radius: 1px; min-width: 1px; transition: background 0.12s; }
.fb-seg.pays { background: #C9A24B; }
.fb-st-row:hover .fb-seg { background: rgba(242,239,230,0.24); }
.fb-st-row:hover .fb-seg.pays { background: #E4C46A; }
.fb-seg:hover { background: #F2EFE6 !important; }

@media (max-width: 760px) {
  .fb-st-head, .fb-st-row { grid-template-columns: 20px minmax(90px, 1.4fr) 40px minmax(90px, 1.8fr) 50px; gap: 8px; }
  .fb-st-head span:nth-child(4), .fb-st-row span:nth-child(4),
  .fb-st-head span:nth-child(5), .fb-st-row span:nth-child(5),
  .fb-st-head span:nth-child(8), .fb-st-row span:nth-child(8) { display: none; }
}

/* The two league pages: the week card and the season board. Tabs, not a
   dropdown — there are exactly two and both should be one click away. */
.fb-viewnav {
  display: flex; justify-content: center; margin: 18px auto 4px; flex-wrap: wrap;
  border: 1px solid rgba(255,255,255,0.14); border-radius: 8px; overflow: hidden; width: fit-content; max-width: 100%;
}
.fb-viewnav a {
  padding: 9px 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
  text-decoration: none; color: rgba(242,239,230,0.62); background: transparent; white-space: nowrap;
  transition: background 0.15s, color 0.15s;
}
.fb-viewnav a + a { border-left: 1px solid rgba(255,255,255,0.14); }
.fb-viewnav a:hover { color: #EDE8DA; background: rgba(201,162,75,0.10); }
.fb-viewnav a.active { color: #0B0B0E; background: #E4C46A; }

/* Season-preview prose. Serif, wider measure, real leading — this is the one
   place on the sheet meant to be read rather than scanned, so it should not look
   like the boards around it. */
.fb-standfirst {
  margin: 0 0 20px; padding-bottom: 18px;
  border-bottom: 1px solid rgba(255,255,255,0.10);
  font-family: Georgia, 'Times New Roman', serif; font-size: 19px; line-height: 1.5;
  color: #EDE8DA;
}
.fb-prose-cols { columns: 2; column-gap: 40px; }
.fb-prose {
  margin: 0 0 14px;
  font-family: Georgia, 'Times New Roman', serif; font-size: 15.5px; line-height: 1.75;
  color: rgba(242,239,230,0.74);
  text-align: justify; hyphens: auto;
}
.fb-prose:last-of-type { margin-bottom: 0; }
/* A drop-cap-ish lead-in: the first line of the first paragraph in small caps,
   which is what tells the eye this block is editorial and not another board. */
.fb-prose-cols .fb-prose:first-child::first-line {
  font-variant-caps: small-caps; letter-spacing: 0.04em; color: rgba(242,239,230,0.92);
}
@media (max-width: 900px) {
  .fb-prose-cols { columns: 1; }
  .fb-prose { text-align: left; hyphens: manual; }
}
.fb-preview .fb-note { margin-top: 18px; }
@media (max-width: 640px) {
  .fb-viewnav a { padding: 8px 12px; font-size: 10px; letter-spacing: 0.1em; }
  .fb-standfirst { font-size: 16.5px; }
  .fb-prose { font-size: 15px; line-height: 1.7; }
}
.fb-booknav { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
.fb-booknav a {
  color: #C9A24B; text-decoration: none; font-size: 11px; font-weight: 700; letter-spacing: 0.16em;
  border: 1px solid rgba(201,162,75,0.3); border-radius: 999px; padding: 6px 14px;
}
.fb-booknav a:hover { background: rgba(201,162,75,0.12); }
.fb-booknav a.active { background: linear-gradient(180deg, #E4C46A, #C9A24B); color: #14110A; border-color: transparent; }
.fb-note { color: rgba(237,232,218,0.5); font-size: 12px; line-height: 1.6; margin: 8px 0 0; }
.fb-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.fb-grid2 .bk-panel { margin-top: 22px; }

/* --- THE RECKONING — settlement, and the book grading itself ------------ */
/* The settled board deliberately reuses .fb-seats / .fb-cell so last week's row
   sits in the same grid as this week's. A reader compares them by eye; two
   different layouts would make that work. */
.fb-settled {
  display: grid; grid-template-columns: 1fr 90px 90px 90px; align-items: center;
  gap: 10px; background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px; padding: 12px 16px;
}
.fb-settled-head {
  display: grid; grid-template-columns: 1fr 90px 90px 90px; gap: 10px;
  padding: 0 16px 6px; font-size: 10px; letter-spacing: 0.22em;
  color: rgba(237,232,218,0.4); font-weight: 700;
}
.fb-settled-head span:not(:first-child), .fb-settled > .fb-cell { text-align: center; }
.fb-settled .fb-odds { color: rgba(237,232,218,0.55); border-color: rgba(255,255,255,0.1); font-size: 13px; }
.fb-settled-sub { font-size: 9px; letter-spacing: 0.12em; font-weight: 700; color: rgba(237,232,218,0.4); text-transform: uppercase; }
.fb-mark { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; }
.fb-mark.hit { color: #7FE3A8; }
.fb-mark.miss { color: #E8806B; }
.fb-mark.push { color: rgba(237,232,218,0.45); font-size: 9px; }

.fb-report { margin-top: 20px; border-top: 1px solid rgba(201,162,75,0.2); padding-top: 16px; }
.fb-report-title { font-family: 'Anton', sans-serif; font-size: 14px; letter-spacing: 0.18em; color: #C9A24B; margin: 0 0 12px; }
.fb-report-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.fb-report-cell {
  background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px; padding: 12px 14px; display: flex; flex-direction: column; gap: 3px;
}
.fb-report-num { font-family: 'Anton', sans-serif; font-size: 26px; color: #E4C46A; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; }
.fb-report-label { font-size: 9px; font-weight: 700; letter-spacing: 0.16em; color: rgba(237,232,218,0.45); }
.fb-report-note { font-size: 11px; color: rgba(237,232,218,0.4); line-height: 1.45; margin-top: 2px; }

.fb-verdict {
  display: flex; justify-content: space-between; align-items: center; gap: 14px;
  padding: 12px 2px; border-bottom: 1px solid rgba(255,255,255,0.05);
}
.fb-verdict:last-of-type { border-bottom: none; }
.fb-bench { display: flex; flex-direction: column; margin-top: 10px; }
.fb-bench-row {
  display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center;
  padding: 8px 2px; border-bottom: 1px solid rgba(255,255,255,0.05);
}
.fb-bench-row:last-child { border-bottom: none; }
.fb-bench-row.lead .fb-runner-team { color: #E8806B; }
.fb-bench-main { display: flex; flex-direction: column; min-width: 0; }

/* --- The editorial layer (content/<league>/w<N>.md) ---------------------- */
.fb-lede { border-left: 3px solid #C9A24B; }
.fb-byline {
  font-size: 10px; font-weight: 700; letter-spacing: 0.22em; color: rgba(201,162,75,0.8);
  text-transform: uppercase; margin: 16px 0 0;
}
/* Prose inside a board panel is a note, not a column: one measure, no justify,
   and visibly quieter than the numbers it is annotating. */
.fb-panel-prose { margin: 12px 0 4px; max-width: 72ch; }
.fb-match.noted { grid-template-areas: none; }
.fb-match-note {
  grid-column: 1 / -1; margin-top: 8px; padding-top: 10px;
  border-top: 1px dashed rgba(201,162,75,0.22);
}
.fb-match-note .md-p, .fb-panel-prose .md-p {
  font-family: Georgia, 'Times New Roman', serif; font-size: 13.5px; line-height: 1.65;
  color: rgba(242,239,230,0.7); margin: 0 0 10px;
}
.fb-match-note .md-p:last-child, .fb-panel-prose .md-p:last-child { margin-bottom: 0; }

.md-p {
  margin: 0 0 14px;
  font-family: Georgia, 'Times New Roman', serif; font-size: 15.5px; line-height: 1.75;
  color: rgba(242,239,230,0.74); text-align: justify; hyphens: auto;
}
.fb-prose-cols .md-p:first-child::first-line {
  font-variant-caps: small-caps; letter-spacing: 0.04em; color: rgba(242,239,230,0.92);
}
.md-h3 { font-family: 'Anton', sans-serif; font-size: 13px; letter-spacing: 0.16em; color: #C9A24B; margin: 0 0 8px; break-after: avoid; }
.md-list { margin: 0 0 14px; padding-left: 20px; font-family: Georgia, serif; font-size: 15px; line-height: 1.7; color: rgba(242,239,230,0.74); }
.md-list li { margin-bottom: 5px; }
.md-quote {
  margin: 0 0 14px; padding: 8px 0 8px 16px; border-left: 2px solid rgba(201,162,75,0.5);
  font-family: Georgia, serif; font-size: 16px; line-height: 1.6; color: rgba(242,239,230,0.88); font-style: italic;
}
.md-hr { border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 18px 0; }
.md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.88em; color: #E4C46A; }
.md-p strong, .md-list strong { color: rgba(242,239,230,0.95); font-weight: 700; }
@media (max-width: 900px) {
  .fb-prose-cols .md-p { text-align: left; hyphens: manual; }
}
@media (max-width: 820px) {
  .fb-settled, .fb-settled-head { grid-template-columns: 1fr 74px 74px; }
  .fb-settled .fb-cell.total, .fb-settled-head span.total { display: none; }
  .fb-report-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .fb-settled, .fb-settled-head { grid-template-columns: 1fr 68px; }
  .fb-settled .fb-cell.spread, .fb-settled-head span.spread { display: none; }
}

@media (max-width: 820px) {
  .fb-match, .fb-match-head { grid-template-columns: 1fr 74px 74px; }
  .fb-match-head { font-size: 9px; letter-spacing: 0.08em; }
  .fb-match .fb-cell.total, .fb-match-head span.total { display: none; }
  .fb-lineups { grid-template-columns: 1fr; }
  .fb-grid2 { grid-template-columns: 1fr; }
  .fb-wintotals { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .fb-match, .fb-match-head { grid-template-columns: 1fr 68px; }
  .fb-match .fb-cell.spread, .fb-match-head span.spread { display: none; }
  .fb-seat-proj { display: none; }
}
`;function U1(){const i=new URLSearchParams(window.location.search),c=i.get("book")||null,d=i.has("w")?Number(i.get("w")):null,y=i.get("view")==="season"?"season":"week";return l.jsxs(l.Fragment,{children:[l.jsx("style",{children:_1}),l.jsx(A1,{bookId:c,week:d,view:y})]})}cc.createRoot(document.getElementById("root")).render(l.jsx(Pn.StrictMode,{children:l.jsx(U1,{})}));
