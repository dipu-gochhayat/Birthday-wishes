(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function wM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var cd={exports:{}},sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t_;function CM(){if(t_)return sl;t_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:d,ref:c!==void 0?c:null,props:f}}return sl.Fragment=e,sl.jsx=i,sl.jsxs=i,sl}var e_;function NM(){return e_||(e_=1,cd.exports=CM()),cd.exports}var U=NM(),ud={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n_;function DM(){if(n_)return re;n_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(N){return N===null||typeof N!="object"?null:(N=M&&N[M]||N["@@iterator"],typeof N=="function"?N:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function O(N,J,_t){this.props=N,this.context=J,this.refs=y,this.updater=_t||R}O.prototype.isReactComponent={},O.prototype.setState=function(N,J){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,J,"setState")},O.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function z(){}z.prototype=O.prototype;function D(N,J,_t){this.props=N,this.context=J,this.refs=y,this.updater=_t||R}var G=D.prototype=new z;G.constructor=D,S(G,O.prototype),G.isPureReactComponent=!0;var H=Array.isArray;function B(){}var k={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function C(N,J,_t){var ht=_t.ref;return{$$typeof:o,type:N,key:J,ref:ht!==void 0?ht:null,props:_t}}function V(N,J){return C(N.type,J,N.props)}function at(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function et(N){var J={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(_t){return J[_t]})}var ct=/\/+/g;function F(N,J){return typeof N=="object"&&N!==null&&N.key!=null?et(""+N.key):J.toString(36)}function A(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(B,B):(N.status="pending",N.then(function(J){N.status==="pending"&&(N.status="fulfilled",N.value=J)},function(J){N.status==="pending"&&(N.status="rejected",N.reason=J)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function Z(N,J,_t,ht,Tt){var kt=typeof N;(kt==="undefined"||kt==="boolean")&&(N=null);var Dt=!1;if(N===null)Dt=!0;else switch(kt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(N.$$typeof){case o:case e:Dt=!0;break;case x:return Dt=N._init,Z(Dt(N._payload),J,_t,ht,Tt)}}if(Dt)return Tt=Tt(N),Dt=ht===""?"."+F(N,0):ht,H(Tt)?(_t="",Dt!=null&&(_t=Dt.replace(ct,"$&/")+"/"),Z(Tt,J,_t,"",function(oe){return oe})):Tt!=null&&(at(Tt)&&(Tt=V(Tt,_t+(Tt.key==null||N&&N.key===Tt.key?"":(""+Tt.key).replace(ct,"$&/")+"/")+Dt)),J.push(Tt)),1;Dt=0;var wt=ht===""?".":ht+":";if(H(N))for(var It=0;It<N.length;It++)ht=N[It],kt=wt+F(ht,It),Dt+=Z(ht,J,_t,kt,Tt);else if(It=b(N),typeof It=="function")for(N=It.call(N),It=0;!(ht=N.next()).done;)ht=ht.value,kt=wt+F(ht,It++),Dt+=Z(ht,J,_t,kt,Tt);else if(kt==="object"){if(typeof N.then=="function")return Z(A(N),J,_t,ht,Tt);throw J=String(N),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Y(N,J,_t){if(N==null)return N;var ht=[],Tt=0;return Z(N,ht,"","",function(kt){return J.call(_t,kt,Tt++)}),ht}function vt(N){if(N._status===-1){var J=N._result,_t=J();_t.then(function(ht){(N._status===0||N._status===-1)&&(N._status=1,N._result=ht,_t.status===void 0&&(_t.status="fulfilled",_t.value=ht))},function(ht){(N._status===0||N._status===-1)&&(N._status=2,N._result=ht,_t.status===void 0&&(_t.status="rejected",_t.reason=ht))}),N._status===-1&&(N._status=0,N._result=_t)}if(N._status===1)return N._result.default;throw N._result}var yt=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function bt(N){var J=k.T,_t={};_t.types=J!==null?J.types:null,k.T=_t;try{var ht=N(),Tt=k.S;Tt!==null&&Tt(_t,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(B,yt)}catch(kt){yt(kt)}finally{J!==null&&_t.types!==null&&(J.types=_t.types),k.T=J}}function Ht(N){var J=k.T;if(J!==null){var _t=J.types;_t===null?J.types=[N]:_t.indexOf(N)===-1&&_t.push(N)}else bt(Ht.bind(null,N))}var se={map:Y,forEach:function(N,J,_t){Y(N,function(){J.apply(this,arguments)},_t)},count:function(N){var J=0;return Y(N,function(){J++}),J},toArray:function(N){return Y(N,function(J){return J})||[]},only:function(N){if(!at(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return re.Activity=m,re.Children=se,re.Component=O,re.Fragment=i,re.Profiler=c,re.PureComponent=D,re.StrictMode=s,re.Suspense=p,re.ViewTransition=_,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,re.__COMPILER_RUNTIME={__proto__:null,c:function(N){return k.H.useMemoCache(N)}},re.addTransitionType=Ht,re.cache=function(N){return function(){return N.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(N,J,_t){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var ht=S({},N.props),Tt=N.key;if(J!=null)for(kt in J.key!==void 0&&(Tt=""+J.key),J)!L.call(J,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&J.ref===void 0||(ht[kt]=J[kt]);var kt=arguments.length-2;if(kt===1)ht.children=_t;else if(1<kt){for(var Dt=Array(kt),wt=0;wt<kt;wt++)Dt[wt]=arguments[wt+2];ht.children=Dt}return C(N.type,Tt,ht)},re.createContext=function(N){return N={$$typeof:d,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:f,_context:N},N},re.createElement=function(N,J,_t){var ht,Tt={},kt=null;if(J!=null)for(ht in J.key!==void 0&&(kt=""+J.key),J)L.call(J,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(Tt[ht]=J[ht]);var Dt=arguments.length-2;if(Dt===1)Tt.children=_t;else if(1<Dt){for(var wt=Array(Dt),It=0;It<Dt;It++)wt[It]=arguments[It+2];Tt.children=wt}if(N&&N.defaultProps)for(ht in Dt=N.defaultProps,Dt)Tt[ht]===void 0&&(Tt[ht]=Dt[ht]);return C(N,kt,Tt)},re.createRef=function(){return{current:null}},re.forwardRef=function(N){return{$$typeof:h,render:N}},re.isValidElement=at,re.lazy=function(N){return{$$typeof:x,_payload:{_status:-1,_result:N},_init:vt}},re.memo=function(N,J){return{$$typeof:v,type:N,compare:J===void 0?null:J}},re.startTransition=bt,re.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},re.use=function(N){return k.H.use(N)},re.useActionState=function(N,J,_t){return k.H.useActionState(N,J,_t)},re.useCallback=function(N,J){return k.H.useCallback(N,J)},re.useContext=function(N){return k.H.useContext(N)},re.useDebugValue=function(){},re.useDeferredValue=function(N,J){return k.H.useDeferredValue(N,J)},re.useEffect=function(N,J){return k.H.useEffect(N,J)},re.useEffectEvent=function(N){return k.H.useEffectEvent(N)},re.useId=function(){return k.H.useId()},re.useImperativeHandle=function(N,J,_t){return k.H.useImperativeHandle(N,J,_t)},re.useInsertionEffect=function(N,J){return k.H.useInsertionEffect(N,J)},re.useLayoutEffect=function(N,J){return k.H.useLayoutEffect(N,J)},re.useMemo=function(N,J){return k.H.useMemo(N,J)},re.useOptimistic=function(N,J){return k.H.useOptimistic(N,J)},re.useReducer=function(N,J,_t){return k.H.useReducer(N,J,_t)},re.useRef=function(N){return k.H.useRef(N)},re.useState=function(N){return k.H.useState(N)},re.useSyncExternalStore=function(N,J,_t){return k.H.useSyncExternalStore(N,J,_t)},re.useTransition=function(){return k.H.useTransition()},re.version="19.3.1",re}var i_;function Bp(){return i_||(i_=1,ud.exports=DM()),ud.exports}var Wt=Bp();const UM=wM(Wt);var fd={exports:{}},ol={},hd={exports:{}},dd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a_;function LM(){return a_||(a_=1,(function(o){function e(A,Z){var Y=A.length;A.push(Z);t:for(;0<Y;){var vt=Y-1>>>1,yt=A[vt];if(0<c(yt,Z))A[vt]=Z,A[Y]=yt,Y=vt;else break t}}function i(A){return A.length===0?null:A[0]}function s(A){if(A.length===0)return null;var Z=A[0],Y=A.pop();if(Y!==Z){A[0]=Y;t:for(var vt=0,yt=A.length,bt=yt>>>1;vt<bt;){var Ht=2*(vt+1)-1,se=A[Ht],N=Ht+1,J=A[N];if(0>c(se,Y))N<yt&&0>c(J,se)?(A[vt]=J,A[N]=Y,vt=N):(A[vt]=se,A[Ht]=Y,vt=Ht);else if(N<yt&&0>c(J,Y))A[vt]=J,A[N]=Y,vt=N;else break t}}return Z}function c(A,Z){var Y=A.sortIndex-Z.sortIndex;return Y!==0?Y:A.id-Z.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],v=[],x=1,m=null,_=3,M=!1,b=!1,R=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function D(A){for(var Z=i(v);Z!==null;){if(Z.callback===null)s(v);else if(Z.startTime<=A)s(v),Z.sortIndex=Z.expirationTime,e(p,Z);else break;Z=i(v)}}function G(A){if(R=!1,D(A),!b)if(i(p)!==null)b=!0,H||(H=!0,at());else{var Z=i(v);Z!==null&&F(G,Z.startTime-A)}}var H=!1,B=-1,k=5,L=-1;function C(){return S?!0:!(o.unstable_now()-L<k)}function V(){if(S=!1,H){var A=o.unstable_now();L=A;var Z=!0;try{t:{b=!1,R&&(R=!1,O(B),B=-1),M=!0;var Y=_;try{e:{for(D(A),m=i(p);m!==null&&!(m.expirationTime>A&&C());){var vt=m.callback;if(typeof vt=="function"){m.callback=null,_=m.priorityLevel;var yt=vt(m.expirationTime<=A);if(A=o.unstable_now(),typeof yt=="function"){m.callback=yt,D(A),Z=!0;break e}m===i(p)&&s(p),D(A)}else s(p);m=i(p)}if(m!==null)Z=!0;else{var bt=i(v);bt!==null&&F(G,bt.startTime-A),Z=!1}}break t}finally{m=null,_=Y,M=!1}Z=void 0}}finally{Z?at():H=!1}}}var at;if(typeof z=="function")at=function(){z(V)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ct=et.port2;et.port1.onmessage=V,at=function(){ct.postMessage(null)}}else at=function(){y(V,0)};function F(A,Z){B=y(function(){A(o.unstable_now())},Z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(A){A.callback=null},o.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<A?Math.floor(1e3/A):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(A){switch(_){case 1:case 2:case 3:var Z=3;break;default:Z=_}var Y=_;_=Z;try{return A()}finally{_=Y}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(A,Z){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var Y=_;_=A;try{return Z()}finally{_=Y}},o.unstable_scheduleCallback=function(A,Z,Y){var vt=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?vt+Y:vt):Y=vt,A){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=Y+yt,A={id:x++,callback:Z,priorityLevel:A,startTime:Y,expirationTime:yt,sortIndex:-1},Y>vt?(A.sortIndex=Y,e(v,A),i(p)===null&&A===i(v)&&(R?(O(B),B=-1):R=!0,F(G,Y-vt))):(A.sortIndex=yt,e(p,A),b||M||(b=!0,H||(H=!0,at()))),A},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(A){var Z=_;return function(){var Y=_;_=Z;try{return A.apply(this,arguments)}finally{_=Y}}}})(dd)),dd}var r_;function OM(){return r_||(r_=1,hd.exports=LM()),hd.exports}var pd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var s_;function zM(){if(s_)return Ln;s_=1;var o=Bp();function e(x){var m="https://react.dev/errors/"+x;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+x+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,m,_){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===d?d:""+M,children:x,containerInfo:m,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(x,m){if(x==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(x){return{$$typeof:f,_reason:x}},Ln.createPortal=function(x,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(x,m,null,_)},Ln.flushSync=function(x){var m=p.T,_=s.p;try{if(p.T=null,s.p=2,x)return x()}finally{p.T=m,s.p=_,s.d.f()}},Ln.preconnect=function(x,m){typeof x=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(x,m))},Ln.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},Ln.preinit=function(x,m){if(typeof x=="string"&&m&&typeof m.as=="string"){var _=m.as,M=v(_,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(x,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):_==="script"&&s.d.X(x,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ln.preinitModule=function(x,m){if(typeof x=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=v(m.as,m.crossOrigin);s.d.M(x,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(x)},Ln.preload=function(x,m){if(typeof x=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,M=v(_,m.crossOrigin);s.d.L(x,_,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ln.preloadModule=function(x,m){if(typeof x=="string")if(m){var _=v(m.as,m.crossOrigin);s.d.m(x,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(x)},Ln.requestFormReset=function(x){s.d.r(x)},Ln.unstable_batchedUpdates=function(x,m){return x(m)},Ln.useFormState=function(x,m,_){return p.H.useFormState(x,m,_)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var o_;function PM(){if(o_)return pd.exports;o_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=zM(),pd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l_;function BM(){if(l_)return ol;l_=1;var o=OM(),e=Bp(),i=PM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function v(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return p(l),t;if(u===r)return p(l),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=u;else{for(var g=!1,E=l.child;E;){if(E===a){g=!0,a=l,r=u;break}if(E===r){g=!0,r=l,a=u;break}E=E.sibling}if(!g){for(E=u.child;E;){if(E===a){g=!0,a=u,r=l;break}if(E===r){g=!0,r=u,a=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,l,u))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=_(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,O=null;function z(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(y=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var u=n;u;u=a(u))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var B=Object.assign,k=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),F=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),bt=Symbol.for("react.activity"),Ht=Symbol.for("react.legacy_hidden"),se=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),_t=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case et:return"Profiler";case at:return"StrictMode";case Z:return"Suspense";case Y:return"SuspenseList";case bt:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case F:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case A:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Dt=Array.isArray,wt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},X=[],pn=-1;function le(t){return{current:t}}function Jt(t){0>pn||(t.current=X[pn],X[pn]=null,pn--)}function Ct(t,n){pn++,X[pn]=t.current,t.current=n}var Se=le(null),qt=le(null),P=le(null),T=le(null);function rt(t,n){switch(Ct(P,n),Ct(qt,t),Ct(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?cv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=cv(n),t=uv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Se),Ct(Se,t)}function gt(){Jt(Se),Jt(qt),Jt(P)}function St(t){var n=t.memoizedState;n!==null&&(zs._currentValue=n.memoizedState,Ct(T,t)),n=Se.current;var a=uv(n,t.type);n!==a&&(Ct(qt,t),Ct(Se,a))}function mt(t){qt.current===t&&(Jt(Se),Jt(qt)),T.current===t&&(Jt(T),zs._currentValue=oe)}var Xt,Ot;function Zt(t){if(Xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Xt=n&&n[1]||"",Ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xt+t+Ot}var te=!1;function Mt(t,n){if(!t||te)return"";te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Nt){var W=Nt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Nt){W=Nt}pt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){W=Nt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Nt){if(Nt&&W&&typeof Nt.stack=="string")return[Nt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),g=u[0],E=u[1];if(g&&E){var I=g.split(`
`),Q=E.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===Q.length)for(r=I.length-1,l=Q.length-1;1<=r&&0<=l&&I[r]!==Q[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==Q[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==Q[l]){var st=`
`+I[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{te=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Zt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Zt(t.type);case 16:return Zt("Lazy");case 13:return t.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ie=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ue=o.unstable_shouldYield,Fe=o.unstable_requestPaint,q=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,ce=o.unstable_IdlePriority,Qe=o.log,xn=o.unstable_setDisableYieldValue,Te=null,Ze=null;function yn(t){if(typeof Qe=="function"&&xn(t),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Te,t)}catch{}}var On=Math.clz32?Math.clz32:mo,Rl=Math.log,$i=Math.LN2;function mo(t){return t>>>=0,t===0?32:31-(Rl(t)/$i|0)|0}var pr=256,mr=262144,ta=4194304;function Oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~u,r!==0?l=Oi(r):(g&=E,g!==0?l=Oi(g):a||(a=E&~t,a!==0&&(l=Oi(a))))):(E=r&~u,E!==0?l=Oi(E):g!==0?l=Oi(g):a||(a=r&~t,a!==0&&(l=Oi(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function go(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-On(a),l=1<<r;n|=t[r],a&=~l}return n}function Pu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function vo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Bu(t,n,a,r,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var st=31-On(a),pt=1<<st;E[st]=0,I[st]=-1;var W=Q[st];if(W!==null)for(Q[st]=null,st=0;st<W.length;st++){var it=W[st];it!==null&&(it.lane&=-536870913)}a&=~pt}r!==0&&Cl(t,r,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Cl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-On(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function w(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-On(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:lt(a),(a&(t.suspendedLanes|n))!==0?0:a}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:Yv(t.type))}function Et(t,n){var a=It.p;try{return It.p=t,n()}finally{It.p=a}}var Rt=Math.random().toString(36).slice(2),At="__reactFiber$"+Rt,Ut="__reactProps$"+Rt,$t="__reactContainer$"+Rt,ae="__reactEvents$"+Rt,Qt="__reactListeners$"+Rt,Ae="__reactHandles$"+Rt,Ne="__reactResources$"+Rt,qe="__reactMarker$"+Rt,ke="__reactLoad$"+Rt;function _e(t){delete t[At],delete t[Ut],delete t[Qt],delete t[Ae]}function Yt(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Rv(t);t!==null;){if(a=t[At])return a;t=Rv(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[At]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Sn(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[qe]=!0}function zn(t){t[ke]=void 0}var Ca=new Set,je={};function ln(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(je[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var An=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Jr={};function na(t){return ie.call(Jr,t)?!0:ie.call(Rn,t)?!1:An.test(t)?Jr[t]=!0:(Rn[t]=!0,!1)}var De=!1;function Zp(){var t=De;return De=!1,t}function Nl(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Dl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Kp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Wx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Iu(t){if(!t._valueTracker){var n=Kp(t)?"checked":"value";t._valueTracker=Wx(t,n,""+t[n])}}function Qp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Kp(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Zx=/[\n"\\]/g;function ui(t){return t.replace(Zx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Fu(t,n,a,r,l,u,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Hu(t,ti(t.value)):Hu(t,ti(n)):a!=null?Hu(t,ti(a)):r!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ti(E):t.removeAttribute("name")}function Jp(t,n,a,r,l,u,g,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Iu(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Iu(t)}function Hu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $r(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function $p(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function tm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Dt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Iu(t)}function ts(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Kx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function em(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Kx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function nm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(em(t,l,r),De=!0)}else for(var u in n)n.hasOwnProperty(u)&&em(t,u,n[u])}function Gu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Jx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return Jx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Vu=null;function ku(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var es=null,ns=null;function im(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(Fu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ui(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Ut]||null;if(!l)throw Error(s(90));Fu(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Qp(r)}break t;case"textarea":$p(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$r(t,!!a.multiple,n,!1)}}}var ju=!1;function am(t,n,a){if(ju)return t(n,a);ju=!0;try{var r=t(n);return r}finally{if(ju=!1,(es!==null||ns!==null)&&(Uc(),es&&(n=es,t=ns,ns=es=null,im(n),t)))for(n=0;n<t.length;n++)im(t[n])}}function _o(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ut]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xu=!1;if(aa)try{var xo={};Object.defineProperty(xo,"passive",{get:function(){Xu=!0}}),window.addEventListener("test",xo,xo),window.removeEventListener("test",xo,xo)}catch{Xu=!1}var Na=null,qu=null,Ll=null;function rm(){if(Ll)return Ll;var t,n=qu,a=n.length,r,l="value"in Na?Na.value:Na.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===l[u-r];r++);return Ll=l.slice(t,1<r?1-r:void 0)}function Ol(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function sm(){return!1}function Fn(t){function n(a,r,l,u,g){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:sm,this.isPropagationStopped=sm,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pl=Fn(Da),yo=B({},Da,{view:0,detail:0}),$x=Fn(yo),Yu,Wu,So,Bl=B({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ku,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==So&&(So&&t.type==="mousemove"?(Yu=t.screenX-So.screenX,Wu=t.screenY-So.screenY):Wu=Yu=0,So=t),Yu)},movementY:function(t){return"movementY"in t?t.movementY:Wu}}),om=Fn(Bl),ty=B({},Bl,{dataTransfer:0}),ey=Fn(ty),ny=B({},yo,{relatedTarget:0}),Zu=Fn(ny),iy=B({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),ay=Fn(iy),ry=B({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),sy=Fn(ry),oy=B({},Da,{data:0}),lm=Fn(oy),ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=uy[t])?!!n[t]:!1}function Ku(){return fy}var hy=B({},yo,{key:function(t){if(t.key){var n=ly[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ku,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),dy=Fn(hy),py=B({},Bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=Fn(py),my=B({},Da,{submitter:0}),gy=Fn(my),vy=B({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ku}),_y=Fn(vy),xy=B({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),yy=Fn(xy),Sy=B({},Bl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),My=Fn(Sy),Ey=B({},Da,{newState:0,oldState:0,source:0}),by=Fn(Ey),Ty=[9,13,27,32],Qu=aa&&"CompositionEvent"in window,Mo=null;aa&&"documentMode"in document&&(Mo=document.documentMode);var Ay=aa&&"TextEvent"in window&&!Mo,um=aa&&(!Qu||Mo&&8<Mo&&11>=Mo),fm=" ",hm=!1;function dm(t,n){switch(t){case"keyup":return Ty.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var is=!1;function Ry(t,n){switch(t){case"compositionend":return pm(n);case"keypress":return n.which!==32?null:(hm=!0,fm);case"textInput":return t=n.data,t===fm&&hm?null:t;default:return null}}function wy(t,n){if(is)return t==="compositionend"||!Qu&&dm(t,n)?(t=rm(),Ll=qu=Na=null,is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return um&&n.locale!=="ko"?null:n.data;default:return null}}var Cy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Cy[t.type]:n==="textarea"}function gm(t,n,a,r){es?ns?ns.push(r):ns=[r]:es=r,n=Ic(n,"onChange"),0<n.length&&(a=new Pl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Eo=null,bo=null;function Ny(t){iv(t,0)}function Il(t){var n=Me(t);if(Qp(n))return t}function vm(t,n){if(t==="change")return n}var _m=!1;if(aa){var Ju;if(aa){var $u="oninput"in document;if(!$u){var xm=document.createElement("div");xm.setAttribute("oninput","return;"),$u=typeof xm.oninput=="function"}Ju=$u}else Ju=!1;_m=Ju&&(!document.documentMode||9<document.documentMode)}function ym(){Eo&&(Eo.detachEvent("onpropertychange",Sm),bo=Eo=null)}function Sm(t){if(t.propertyName==="value"&&Il(bo)){var n=[];gm(n,bo,t,ku(t)),am(Ny,n)}}function Dy(t,n,a){t==="focusin"?(ym(),Eo=n,bo=a,Eo.attachEvent("onpropertychange",Sm)):t==="focusout"&&ym()}function Uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Il(bo)}function Ly(t,n){if(t==="click")return Il(n)}function Oy(t,n){if(t==="input"||t==="change")return Il(n)}function zy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:zy;function To(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!ie.call(n,l)||!ei(t[l],n[l]))return!1}return!0}function tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Em(t,n){var a=Mm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Mm(a)}}function bm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?bm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Tm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=tf(t.document)}return n}function ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Py=aa&&"documentMode"in document&&11>=document.documentMode,as=null,nf=null,Ao=null,af=!1;function Am(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;af||as==null||as!==tf(r)||(r=as,"selectionStart"in r&&ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ao&&To(Ao,r)||(Ao=r,r=Ic(nf,"onSelect"),0<r.length&&(n=new Pl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=as)))}function vr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var rs={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionrun:vr("Transition","TransitionRun"),transitionstart:vr("Transition","TransitionStart"),transitioncancel:vr("Transition","TransitionCancel"),transitionend:vr("Transition","TransitionEnd")},rf={},Rm={};aa&&(Rm=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function _r(t){if(rf[t])return rf[t];if(!rs[t])return t;var n=rs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Rm)return rf[t]=n[a];return t}var wm=_r("animationend"),Cm=_r("animationiteration"),Nm=_r("animationstart"),By=_r("transitionrun"),Iy=_r("transitionstart"),Fy=_r("transitioncancel"),Dm=_r("transitionend"),Um=new Map,sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sf.push("scrollEnd");function Ei(t,n){Um.set(t,n),ln(n,[t])}var Hy=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=Hy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Lm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ts;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function sa(t,n){return t=Lm(t),n=Lm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Fl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},fi=[],ss=0,of=0;function Hl(){for(var t=ss,n=of=ss=0;n<t;){var a=fi[n];fi[n++]=null;var r=fi[n];fi[n++]=null;var l=fi[n];fi[n++]=null;var u=fi[n];if(fi[n++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}u!==0&&Om(a,l,u)}}function Gl(t,n,a,r){fi[ss++]=t,fi[ss++]=n,fi[ss++]=a,fi[ss++]=r,of|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function lf(t,n,a,r){return Gl(t,n,a,r),Vl(t)}function xr(t,n){return Gl(t,null,null,n),Vl(t)}function Om(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-On(a),t=u.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),u):null}function Vl(t){if(50<Wo)throw Wo=0,Dc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var os={};function Gy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,r){return new Gy(t,n,a,r)}function cf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function zm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function kl(t,n,a,r,l,u){var g=0;if(r=t,typeof r=="function")cf(r)&&(g=1);else if(typeof r=="string")g=mM(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case bt:return t=Yn(31,a,n,l),t.elementType=bt,t.lanes=u,t;case V:return yr(a.children,l,u,n);case at:g=8,l|=24;break;case et:return t=Yn(12,a,n,l|2),t.elementType=et,t.lanes=u,t;case Z:return t=Yn(13,a,n,l),t.elementType=Z,t.lanes=u,t;case Y:return t=Yn(19,a,n,l),t.elementType=Y,t.lanes=u,t;case Ht:case N:return t=l|32,t=Yn(30,a,n,t),t.elementType=N,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case F:g=10;break t;case ct:g=9;break t;case A:g=11;break t;case vt:g=14;break t;case yt:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Yn(g,a,n,l),n.elementType=t,n.type=r,n.lanes=u,n}function yr(t,n,a,r){return t=Yn(7,t,r,n),t.lanes=a,t}function uf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function Pm(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function ff(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Bm=new WeakMap;function hi(t,n){if(typeof t=="object"&&t!==null){var a=Bm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},Bm.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var ls=[],cs=0,jl=null,Ro=0,di=[],pi=0,Ua=null,Pi=1,Bi="";function la(t,n){ls[cs++]=Ro,ls[cs++]=jl,jl=t,Ro=n}function Im(t,n,a){di[pi++]=Pi,di[pi++]=Bi,di[pi++]=Ua,Ua=t;var r=Pi;t=Bi;var l=32-On(r)-1;r&=~(1<<l),a+=1;var u=32-On(n)+l;if(30<u){var g=l-l%5;u=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Pi=1<<32-On(n)+l|a<<l|r,Bi=u+t}else Pi=1<<u|a<<l|r,Bi=t}function Xl(t){t.return!==null&&(la(t,1),Im(t,1,0))}function hf(t){for(;t===jl;)jl=ls[--cs],ls[cs]=null,Ro=ls[--cs],ls[cs]=null;for(;t===Ua;)Ua=di[--pi],di[pi]=null,Bi=di[--pi],di[pi]=null,Pi=di[--pi],di[pi]=null}function Fm(t,n){di[pi++]=Pi,di[pi++]=Bi,di[pi++]=Ua,Pi=n.id,Bi=n.overflow,Ua=t}var Mn=null,Ye=null,me=!1,La=null,mi=!1,df=Error(s(519));function Oa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wo(hi(n,t)),df}function Hm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[At]=t,n[Ut]=r,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<Ko.length;a++)ye(Ko[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),Jp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),tm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||ov(n.textContent,a)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||Oa(t,!0)}function ql(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:Mn=Mn.return}}function us(t){if(t!==Mn)return!1;if(!me)return ql(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||kh(t.type,t.memoizedProps)),a=!a),a&&Ye&&Oa(t),ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=Av(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=Av(t)}else n===27?(n=Ye,Ka(t.type)?(t=Jh,Jh=null,Ye=t):Ye=n):Ye=Mn?vi(t.stateNode.nextSibling):null;return!0}function Sr(){Ye=Mn=null,me=!1}function pf(){var t=La;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),La=null),t}function wo(t){La===null?La=[t]:La.push(t)}var mf=le(null),Mr=null,ca=null;function za(t,n,a){Ct(mf,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=mf.current,Jt(mf)}function Yl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function gf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var E=u;u=l;for(var I=0;I<n.length;I++)if(E.context===n[I]){u.lanes|=a,E=u.alternate,E!==null&&(E.lanes|=a),Yl(u.return,a,t),r||(g=null);break t}u=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Yl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Yl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Er(t,n,a,r){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;ei(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===T.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(zs):t=[zs])}l=l.return}return t!==null&&gf(n,t,a,r),n.flags|=262144,t!==null}function Wl(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function br(t){Mr=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Gm(Mr,t)}function Zl(t,n){return Mr===null&&br(t),Gm(t,n)}function Gm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(s(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var Vy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ky=o.unstable_scheduleCallback,jy=o.unstable_NormalPriority,cn={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function vf(){return{controller:new Vy,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&ky(jy,function(){t.controller.abort()})}function Vm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var No=null;function Xy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Do=null,_f=0,Tr=0,fs=null;function qy(t,n){if(Do===null){var a=Do=[];_f=0,Tr=Oh(),fs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return _f++,n.then(km,km),n}function km(){if(--_f===0&&(No=null,Do!==null)){fs!==null&&(fs.status="fulfilled");var t=Do;Do=null,Tr=0,fs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Yy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var jm=wt.S;wt.S=function(t,n){if(Pg=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&qy(t,n),No!==null)for(var a=Cs;a!==null;)Vm(a,No),a=a.next;if(a=t.types,a!==null){for(var r=Cs;r!==null;)Vm(r,a),r=r.next;if(Tr!==0){r=No,r===null&&(r=No=[]);for(var l=0;l<a.length;l++){var u=a[l];r.indexOf(u)===-1&&r.push(u)}}}jm!==null&&jm(t,n)};var Ar=le(null);function xf(){var t=Ar.current;return t!==null?t:Xe.pooledCache}function Kl(t,n){n===null?Ct(Ar,Ar.current):Ct(Ar,n.pool)}function Xm(){var t=xf();return t===null?null:{parent:cn._currentValue,pool:t}}var hs=Error(s(460)),yf=Error(s(474)),Ql=Error(s(542)),Jl={then:function(){}};function qm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ym(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Zm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Zm(t),t}throw wr=n,hs}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(wr=a,hs):a}}var wr=null;function Wm(){if(wr===null)throw Error(s(459));var t=wr;return wr=null,t}function Zm(t){if(t===hs||t===Ql)throw Error(s(483))}var ds=null,Uo=0;function $l(t){var n=Uo;return Uo+=1,ds===null&&(ds=[]),Ym(ds,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function tc(t,n){throw n.$$typeof===k?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Km(t){function n(K,j){if(t){var nt=K.deletions;nt===null?(K.deletions=[j],K.flags|=16):nt.push(j)}}function a(K,j){if(!t)return null;for(;j!==null;)n(K,j),j=j.sibling;return null}function r(K){for(var j=new Map;K!==null;)K.key===null?j.set(K.index,K):j.set(K.key,K),K=K.sibling;return j}function l(K,j){return K=oa(K,j),K.index=0,K.sibling=null,K}function u(K,j,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<j?(K.flags|=2,j):nt):(K.flags|=134217730,j)):(K.flags|=1048576,j)}function g(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function E(K,j,nt,dt){return j===null||j.tag!==6?(j=uf(nt,K.mode,dt),j.return=K,j):(j=l(j,nt),j.return=K,j)}function I(K,j,nt,dt){var Ft=nt.type;return Ft===V?(K=st(K,j,nt.props.children,dt,nt.key),Pa(K,nt),K):j!==null&&(j.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===yt&&Rr(Ft)===j.type)?(j=l(j,nt.props),Pa(j,nt),j.return=K,j):(j=kl(nt.type,nt.key,nt.props,null,K.mode,dt),Pa(j,nt),j.return=K,j)}function Q(K,j,nt,dt){return j===null||j.tag!==4||j.stateNode.containerInfo!==nt.containerInfo||j.stateNode.implementation!==nt.implementation?(j=ff(nt,K.mode,dt),j.return=K,j):(j=l(j,nt.children||[]),j.return=K,j)}function st(K,j,nt,dt,Ft){return j===null||j.tag!==7?(j=yr(nt,K.mode,dt,Ft),j.return=K,j):(j=l(j,nt),j.return=K,j)}function pt(K,j,nt){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=uf(""+j,K.mode,nt),j.return=K,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case L:return nt=kl(j.type,j.key,j.props,null,K.mode,nt),Pa(nt,j),nt.return=K,nt;case C:return j=ff(j,K.mode,nt),j.return=K,j;case yt:return j=Rr(j),pt(K,j,nt)}if(Dt(j)||ht(j))return j=yr(j,K.mode,nt,null),j.return=K,j;if(typeof j.then=="function")return pt(K,$l(j),nt);if(j.$$typeof===F)return pt(K,Zl(K,j),nt);tc(K,j)}return null}function W(K,j,nt,dt){var Ft=j!==null?j.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Ft!==null?null:E(K,j,""+nt,dt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case L:return nt.key===Ft?I(K,j,nt,dt):null;case C:return nt.key===Ft?Q(K,j,nt,dt):null;case yt:return nt=Rr(nt),W(K,j,nt,dt)}if(Dt(nt)||ht(nt))return Ft!==null?null:st(K,j,nt,dt,null);if(typeof nt.then=="function")return W(K,j,$l(nt),dt);if(nt.$$typeof===F)return W(K,j,Zl(K,nt),dt);tc(K,nt)}return null}function it(K,j,nt,dt,Ft){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return K=K.get(nt)||null,E(j,K,""+dt,Ft);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case L:return K=K.get(dt.key===null?nt:dt.key)||null,I(j,K,dt,Ft);case C:return K=K.get(dt.key===null?nt:dt.key)||null,Q(j,K,dt,Ft);case yt:return dt=Rr(dt),it(K,j,nt,dt,Ft)}if(Dt(dt)||ht(dt))return K=K.get(nt)||null,st(j,K,dt,Ft,null);if(typeof dt.then=="function")return it(K,j,nt,$l(dt),Ft);if(dt.$$typeof===F)return it(K,j,nt,Zl(j,dt),Ft);tc(j,dt)}return null}function Nt(K,j,nt,dt){for(var Ft=null,be=null,Kt=j,ne=j=0,hn=null;Kt!==null&&ne<nt.length;ne++){Kt.index>ne?(hn=Kt,Kt=null):hn=Kt.sibling;var we=W(K,Kt,nt[ne],dt);if(we===null){Kt===null&&(Kt=hn);break}t&&Kt&&we.alternate===null&&n(K,Kt),j=u(we,j,ne),be===null?Ft=we:be.sibling=we,be=we,Kt=hn}if(ne===nt.length)return a(K,Kt),me&&la(K,ne),Ft;if(Kt===null){for(;ne<nt.length;ne++)Kt=pt(K,nt[ne],dt),Kt!==null&&(j=u(Kt,j,ne),be===null?Ft=Kt:be.sibling=Kt,be=Kt);return me&&la(K,ne),Ft}for(Kt=r(Kt);ne<nt.length;ne++)hn=it(Kt,K,ne,nt[ne],dt),hn!==null&&(t&&(we=hn.alternate,we!==null&&Kt.delete(we.key===null?ne:we.key)),j=u(hn,j,ne),be===null?Ft=hn:be.sibling=hn,be=hn);return t&&Kt.forEach(function(er){return n(K,er)}),me&&la(K,ne),Ft}function jt(K,j,nt,dt){if(nt==null)throw Error(s(151));for(var Ft=null,be=null,Kt=j,ne=j=0,hn=null,we=nt.next();Kt!==null&&!we.done;ne++,we=nt.next()){Kt.index>ne?(hn=Kt,Kt=null):hn=Kt.sibling;var er=W(K,Kt,we.value,dt);if(er===null){Kt===null&&(Kt=hn);break}t&&Kt&&er.alternate===null&&n(K,Kt),j=u(er,j,ne),be===null?Ft=er:be.sibling=er,be=er,Kt=hn}if(we.done)return a(K,Kt),me&&la(K,ne),Ft;if(Kt===null){for(;!we.done;ne++,we=nt.next())we=pt(K,we.value,dt),we!==null&&(j=u(we,j,ne),be===null?Ft=we:be.sibling=we,be=we);return me&&la(K,ne),Ft}for(Kt=r(Kt);!we.done;ne++,we=nt.next())we=it(Kt,K,ne,we.value,dt),we!==null&&(t&&(hn=we.alternate,hn!==null&&Kt.delete(hn.key===null?ne:hn.key)),j=u(we,j,ne),be===null?Ft=we:be.sibling=we,be=we);return t&&Kt.forEach(function(RM){return n(K,RM)}),me&&la(K,ne),Ft}function he(K,j,nt,dt){if(typeof nt=="object"&&nt!==null&&nt.type===V&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case L:t:{for(var Ft=nt.key;j!==null;){if(j.key===Ft){if(Ft=nt.type,Ft===V){if(j.tag===7){a(K,j.sibling),dt=l(j,nt.props.children),Pa(dt,nt),dt.return=K,K=dt;break t}}else if(j.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===yt&&Rr(Ft)===j.type){a(K,j.sibling),dt=l(j,nt.props),Pa(dt,nt),dt.return=K,K=dt;break t}a(K,j);break}else n(K,j);j=j.sibling}nt.type===V?(dt=yr(nt.props.children,K.mode,dt,nt.key),Pa(dt,nt),dt.return=K,K=dt):(dt=kl(nt.type,nt.key,nt.props,null,K.mode,dt),Pa(dt,nt),dt.return=K,K=dt)}return g(K);case C:t:{for(Ft=nt.key;j!==null;){if(j.key===Ft)if(j.tag===4&&j.stateNode.containerInfo===nt.containerInfo&&j.stateNode.implementation===nt.implementation){a(K,j.sibling),dt=l(j,nt.children||[]),dt.return=K,K=dt;break t}else{a(K,j);break}else n(K,j);j=j.sibling}dt=ff(nt,K.mode,dt),dt.return=K,K=dt}return g(K);case yt:return nt=Rr(nt),he(K,j,nt,dt)}if(Dt(nt))return Nt(K,j,nt,dt);if(ht(nt)){if(Ft=ht(nt),typeof Ft!="function")throw Error(s(150));return nt=Ft.call(nt),jt(K,j,nt,dt)}if(typeof nt.then=="function")return he(K,j,$l(nt),dt);if(nt.$$typeof===F)return he(K,j,Zl(K,nt),dt);tc(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,j!==null&&j.tag===6?(a(K,j.sibling),dt=l(j,nt),dt.return=K,K=dt):(a(K,j),dt=uf(nt,K.mode,dt),dt.return=K,K=dt),g(K)):a(K,j)}return function(K,j,nt,dt){try{Uo=0;var Ft=he(K,j,nt,dt);return ds=null,Ft}catch(Kt){if(Kt===hs||Kt===Ql)throw Kt;var be=Yn(29,Kt,null,K.mode);return be.lanes=dt,be.return=K,be}finally{}}}var Cr=Km(!0),Qm=Km(!1),Ba=!1;function Sf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Vl(t),Om(t,null,a),n}return Gl(t,r,n,a),Vl(t)}function Lo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}function Ef(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var bf=!1;function Oo(){if(bf){var t=fs;if(t!==null)throw t}}function zo(t,n,a,r){bf=!1;var l=t.updateQueue;Ba=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var I=E,Q=I.next;I.next=null,g===null?u=Q:g.next=Q,g=I;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==g&&(E===null?st.firstBaseUpdate=Q:E.next=Q,st.lastBaseUpdate=I))}if(u!==null){var pt=l.baseState;g=0,st=Q=I=null,E=u;do{var W=E.lane&-536870913,it=W!==E.lane;if(it?(Ee&W)===W:(r&W)===W){W!==0&&W===Tr&&(bf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Nt=t,jt=E;W=n;var he=a;switch(jt.tag){case 1:if(Nt=jt.payload,typeof Nt=="function"){pt=Nt.call(he,pt,W);break t}pt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=jt.payload,W=typeof Nt=="function"?Nt.call(he,pt,W):Nt,W==null)break t;pt=B({},pt,W);break t;case 2:Ba=!0}}W=E.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[W]:it.push(W))}else it={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(Q=st=it,I=pt):st=st.next=it,g|=W;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);st===null&&(I=pt),l.baseState=I,l.firstBaseUpdate=Q,l.lastBaseUpdate=st,u===null&&(l.shared.lanes=0),qa|=g,t.lanes=g,t.memoizedState=pt}}function Jm(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function $m(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Jm(a[t],n)}var Ha=le(null),ec=le(0);function t0(t,n){t=ma,Ct(ec,t),Ct(Ha,n),ma=t|n.baseLanes}function Tf(){Ct(ec,ma),Ct(Ha,Ha.current)}function Af(){ma=ec.current,Jt(Ha),Jt(ec)}var Cn=le(null),Pn=null;function Ga(t){var n=t.alternate;Ct(Nn,Nn.current&1),Ct(Cn,t),Pn===null&&(n===null||Ha.current!==null||n.memoizedState!==null)&&(Pn=t)}function Rf(t){Ct(Nn,Nn.current),Ct(Cn,t),Pn===null&&(Pn=t)}function e0(t){t.tag===22?(Ct(Nn,Nn.current),Ct(Cn,t),Pn===null&&(Pn=t)):Va()}function Va(){Ct(Nn,Nn.current),Ct(Cn,Cn.current)}function ni(t){Jt(Cn),Pn===t&&(Pn=null),Jt(Nn)}var Nn=le(0);function Po(t,n){Ct(Cn,Cn.current),Ct(Nn,n)}function wf(t){Jt(Nn),Jt(Cn),Pn===t&&(Pn=null)}function nc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kh(a)||Qh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,fe=null,He=null,un=null,ic=!1,ps=!1,Nr=!1,ac=0,Bo=0,ms=null,Wy=0;function en(){throw Error(s(321))}function Cf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Nf(t,n,a,r,l,u){return fa=u,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wt.H=t===null||t.memoizedState===null?I0:F0,Nr=!1,u=a(r,l),Nr=!1,ps&&(u=i0(n,a,r,l)),n0(t),u}function n0(t){wt.H=fc;var n=He!==null&&He.next!==null;if(fa=0,un=He=fe=null,ic=!1,Bo=0,ms=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Wl(t)&&(fn=!0))}function i0(t,n,a,r){fe=t;var l=0;do{if(ps&&(ms=null),Bo=0,ps=!1,25<=l)throw Error(s(301));if(l+=1,un=He=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}wt.H=nS,u=n(a,r)}while(ps);return u}function Zy(){var t=wt.H,n=t.useState()[0];return n=typeof n.then=="function"?Io(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(fe.flags|=1024),n}function Df(){var t=ac!==0;return ac=0,t}function Uf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Lf(t){if(ic){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ic=!1}fa=0,un=He=fe=null,ps=!1,Bo=ac=0,ms=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?fe.memoizedState=un=t:un=un.next=t,un}function sn(){if(He===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=un===null?fe.memoizedState:un.next;if(n!==null)un=n,He=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},un===null?fe.memoizedState=un=t:un=un.next=t}return un}function rc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Io(t){var n=Bo;return Bo+=1,ms===null&&(ms=[]),t=Ym(ms,t,n),n=fe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,wt.H=n===null||n.memoizedState===null?I0:F0),t}function sc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Io(t);if(t.$$typeof===J)return;if(t.$$typeof===F)return wn(t)}throw Error(s(438,String(t)))}function Of(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=rc(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=se;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function oc(t){var n=sn();return zf(n,He,t)}function zf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,u=r.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,r.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var E=g=null,I=null,Q=n,st=!1;do{var pt=Q.lane&-536870913;if(pt!==Q.lane?(Ee&pt)===pt:(fa&pt)===pt){var W=Q.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),pt===Tr&&(st=!0);else if((fa&W)===W){Q=Q.next,W===Tr&&(st=!0);continue}else pt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=pt,g=u):I=I.next=pt,fe.lanes|=W,qa|=W;pt=Q.action,Nr&&a(u,pt),u=Q.hasEagerState?Q.eagerState:a(u,pt)}else W={lane:pt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=W,g=u):I=I.next=W,fe.lanes|=pt,qa|=pt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=u:I.next=E,!ei(u,t.memoizedState)&&(fn=!0,st&&(a=fs,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=I,r.lastRenderedState=u}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Pf(t){var n=sn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ei(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function a0(t,n,a){var r=fe,l=sn(),u=me;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ei((He||l).memoizedState,a);if(g&&(l.memoizedState=a,fn=!0),l=l.queue,Ff(o0.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||g||un!==null&&(un.memoizedState.tag&1)!==0,gs(t?9:8,{destroy:void 0},s0.bind(null,r,l,a,n),null),t){if(r.flags|=2048,Xe===null)throw Error(s(349));u||(fa&127)!==0||r0(r,n,a)}return a}function r0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=rc(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function s0(t,n,a,r){n.value=a,n.getSnapshot=r,l0(n)&&c0(t)}function o0(t,n,a){return a(function(){l0(n)&&c0(t)})}function l0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function c0(t){var n=xr(t,2);n!==null&&Qn(n,t,2)}function Bf(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Nr){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function u0(t,n,a,r){return t.baseState=a,zf(t,He,typeof r=="function"?r:ha)}function Ky(t,n,a,r,l){if(uc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};wt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,f0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function f0(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var u=wt.T,g={};g.types=u!==null?u.types:null,wt.T=g;try{var E=a(l,r),I=wt.S;I!==null&&I(g,E),h0(t,n,E)}catch(Q){If(t,n,Q)}finally{u!==null&&g.types!==null&&(u.types=g.types),wt.T=u}}else try{u=a(l,r),h0(t,n,u)}catch(Q){If(t,n,Q)}}function h0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){d0(t,n,r)},function(r){return If(t,n,r)}):d0(t,n,a)}function d0(t,n,a){n.status="fulfilled",n.value=a,p0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,f0(t,a)))}function If(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,p0(n),n=n.next;while(n!==r)}t.action=null}function p0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function m0(t,n){return n}function g0(t,n){if(me){var a=Xe.formState;if(a!==null){t:{var r=fe;if(me){if(Ye){e:{for(var l=Ye,u=mi;l.nodeType!==8;){if(!u){l=null;break e}if(l=vi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Ye=vi(l.nextSibling),r=l.data==="F!";break t}}Oa(r)}r=!1}r&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:m0,lastRenderedState:n},a.queue=r,a=z0.bind(null,fe,r),r.dispatch=a,r=Bf(!1),u=jf.bind(null,fe,!1,r.queue),r=Hn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=Ky.bind(null,fe,l,u,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function v0(t){var n=sn();return _0(n,He,t)}function _0(t,n,a){if(n=zf(t,n,m0)[0],t=oc(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Io(n)}catch(g){throw g===hs?Ql:g}else r=n;n=sn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,gs(9,{destroy:void 0},Qy.bind(null,l,a),null)),[r,u,t]}function Qy(t,n){t.action=n}function x0(t){var n=sn(),a=He;if(a!==null)return _0(n,a,t);sn(),n=n.memoizedState,a=sn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function gs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=rc(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function y0(){return sn().memoizedState}function lc(t,n,a,r){var l=Hn();fe.flags|=t,l.memoizedState=gs(1|n,{destroy:void 0},a,r===void 0?null:r)}function cc(t,n,a,r){var l=sn();r=r===void 0?null:r;var u=l.memoizedState.inst;He!==null&&r!==null&&Cf(r,He.memoizedState.deps)?l.memoizedState=gs(n,u,a,r):(fe.flags|=t,l.memoizedState=gs(1|n,u,a,r))}function S0(t,n){lc(8390656,8,t,n)}function Ff(t,n){cc(2048,8,t,n)}function Jy(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=rc(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function M0(t){var n=sn().memoizedState;return Jy({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function E0(t,n){return cc(4,2,t,n)}function b0(t,n){return cc(4,4,t,n)}function T0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function A0(t,n,a){a=a!=null?a.concat([t]):null,cc(4,4,T0.bind(null,n,t),a)}function Hf(){}function R0(t,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Cf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function w0(t,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Cf(n,r[1]))return r[0];if(r=t(),Nr){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r}function Gf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Ig(),fe.lanes|=t,qa|=t,a)}function C0(t,n,a,r){return ei(a,n)?a:Ha.current!==null?(t=Gf(t,a,r),ei(t,n)||(fn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ee&261930)===0?(fn=!0,t.memoizedState=a):(t=Ig(),fe.lanes|=t,qa|=t,n)}function N0(t,n,a,r,l){var u=It.p;It.p=u!==0&&8>u?u:8;var g=wt.T,E={};E.types=g!==null?g.types:null,wt.T=E,jf(t,!1,n,a);try{var I=l(),Q=wt.S;if(Q!==null&&Q(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var st=Yy(I,r);Fo(t,n,st,si(t))}else Fo(t,n,r,si(t))}catch(pt){Fo(t,n,{then:function(){},status:"rejected",reason:pt},si())}finally{It.p=u,g!==null&&E.types!==null&&(g.types=E.types),wt.T=g}}function $y(){}function Vf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=D0(t).queue;N0(t,l,n,oe,a===null?$y:function(){return U0(t),a(r)})}function D0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function U0(t){var n=D0(t);n.next===null&&(n=t.alternate.memoizedState),Fo(t,n.next.queue,{},si())}function kf(){return wn(zs)}function L0(){return sn().memoizedState}function O0(){return sn().memoizedState}function tS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ia(a);var r=Fa(n,t,a);r!==null&&(Qn(r,n,a),Lo(r,n,a)),n={cache:vf()},t.payload=n;return}n=n.return}}function eS(t,n,a){var r=si();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uc(t)?P0(n,a):(a=lf(t,n,a,r),a!==null&&(Qn(a,t,r),B0(a,n,r)))}function z0(t,n,a){var r=si();Fo(t,n,a,r)}function Fo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uc(t))P0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,E=u(g,a);if(l.hasEagerState=!0,l.eagerState=E,ei(E,g))return Gl(t,n,l,0),Xe===null&&Hl(),!1}catch{}finally{}if(a=lf(t,n,l,r),a!==null)return Qn(a,t,r),B0(a,n,r),!0}return!1}function jf(t,n,a,r){if(r={lane:2,revertLane:Oh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(t)){if(n)throw Error(s(479))}else n=lf(t,a,r,2),n!==null&&Qn(n,t,2)}function uc(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function P0(t,n){ps=ic=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function B0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}var fc={readContext:wn,use:sc,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},I0={readContext:wn,use:sc,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:S0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,lc(4194308,4,T0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return lc(4194308,4,t,n)},useInsertionEffect:function(t,n){lc(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var r=t();if(Nr){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Hn();if(a!==void 0){var l=a(n);if(Nr){yn(!0);try{a(n)}finally{yn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=eS.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Bf(t);var n=t.queue,a=z0.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Hf,useDeferredValue:function(t,n){var a=Hn();return Gf(a,t,n)},useTransition:function(){var t=Bf(!1);return t=N0.bind(null,fe,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,l=Hn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xe===null)throw Error(s(349));(Ee&127)!==0||r0(r,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,S0(o0.bind(null,r,u,t),[t]),r.flags|=2048,gs(9,{destroy:void 0},s0.bind(null,r,u,a,n),null),a},useId:function(){var t=Hn(),n=Xe.identifierPrefix;if(me){var a=Bi,r=Pi;a=(r&~(1<<32-On(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ac++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Wy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:kf,useFormState:g0,useActionState:g0,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Of,useCacheRefresh:function(){return Hn().memoizedState=tS.bind(null,fe)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},F0={readContext:wn,use:sc,useCallback:R0,useContext:wn,useEffect:Ff,useImperativeHandle:A0,useInsertionEffect:E0,useLayoutEffect:b0,useMemo:w0,useReducer:oc,useRef:y0,useState:function(){return oc(ha)},useDebugValue:Hf,useDeferredValue:function(t,n){var a=sn();return C0(a,He.memoizedState,t,n)},useTransition:function(){var t=oc(ha)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:a0,useId:L0,useHostTransitionStatus:kf,useFormState:v0,useActionState:v0,useOptimistic:function(t,n){var a=sn();return u0(a,He,t,n)},useMemoCache:Of,useCacheRefresh:O0,useEffectEvent:M0},nS={readContext:wn,use:sc,useCallback:R0,useContext:wn,useEffect:Ff,useImperativeHandle:A0,useInsertionEffect:E0,useLayoutEffect:b0,useMemo:w0,useReducer:Pf,useRef:y0,useState:function(){return Pf(ha)},useDebugValue:Hf,useDeferredValue:function(t,n){var a=sn();return He===null?Gf(a,t,n):C0(a,He.memoizedState,t,n)},useTransition:function(){var t=Pf(ha)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:a0,useId:L0,useHostTransitionStatus:kf,useFormState:x0,useActionState:x0,useOptimistic:function(t,n){var a=sn();return He!==null?u0(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Of,useCacheRefresh:O0,useEffectEvent:M0};function Xf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:B({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=si(),l=Ia(r);l.payload=n,a!=null&&(l.callback=a),n=Fa(t,l,r),n!==null&&(Qn(n,t,r),Lo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=si(),l=Ia(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Fa(t,l,r),n!==null&&(Qn(n,t,r),Lo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),r=Ia(a);r.tag=2,n!=null&&(r.callback=n),n=Fa(t,r,a),n!==null&&(Qn(n,t,a),Lo(n,t,a))}};function H0(t,n,a,r,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,g):n.prototype&&n.prototype.isPureReactComponent?!To(a,r)||!To(l,u):!0}function G0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&qf.enqueueReplaceState(n,n.state,null)}function Dr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=B({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function V0(t){Fl(t)}function k0(t){console.error(t)}function j0(t){Fl(t)}function hc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function X0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Yf(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){hc(t,n)},a}function q0(t){return t=Ia(t),t.tag=3,t}function Y0(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;t.payload=function(){return l(u)},t.callback=function(){X0(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){X0(n,a,r),typeof l!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function iS(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,l,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Lc():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Dh(t,r,l)),!1;case 22:return a.flags|=65536,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Dh(t,r,l)),!1}throw Error(s(435,a.tag))}return Dh(t,r,l),Lc(),!1}if(me)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==df&&(t=Error(s(422),{cause:r}),wo(hi(t,a)))):(r!==df&&(n=Error(s(423),{cause:r}),wo(hi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=hi(r,a),l=Yf(t.stateNode,r,l),Ef(t,l),nn!==4&&(nn=2)),!1;var u=Error(s(520),{cause:r});if(u=hi(u,a),Yo===null?Yo=[u]:Yo.push(u),nn!==4&&(nn=2),n===null)return!0;r=hi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Yf(a.stateNode,r,t),Ef(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ya===null||!Ya.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=q0(l),Y0(l,t,a,r),Ef(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Wf=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?Qm(n,null,a,r):Cr(n,t.child,a,r)}function W0(t,n,a,r,l){a=a.render;var u=n.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return br(n),r=Nf(t,n,a,g,u,l),E=Df(),t!==null&&!fn?(Uf(t,n,l),da(t,n,l)):(me&&E&&Xl(n),n.flags|=1,gn(t,n,r,l),n.child)}function Z0(t,n,a,r,l){if(t===null){var u=a.type;return typeof u=="function"&&!cf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,K0(t,n,u,r,l)):(t=kl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!nh(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(g,r)&&t.ref===n.ref)return da(t,n,l)}return n.flags|=1,t=oa(u,r),t.ref=n.ref,t.return=n,n.child=t}function K0(t,n,a,r,l){if(t!==null){var u=t.memoizedProps;if(To(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,nh(t,l))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,da(t,n,l)}return Zf(t,n,a,r,l)}function Q0(t,n,a,r){var l=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,n.child=null;return J0(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,u!==null?u.cachePool:null),u!==null?t0(n,u):Tf(),e0(n);else return r=n.lanes=536870912,J0(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(Kl(n,u.cachePool),t0(n,u),Va(),n.memoizedState=null):(t!==null&&Kl(n,null),Tf(),Va());return gn(t,n,l,a),n.child}function Ho(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function J0(t,n,a,r,l){var u=xf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Kl(n,null),Tf(),e0(n),t!==null&&Er(t,n,r,!0),n.childLanes=l,null}function dc(t,n){return n=pc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function $0(t,n,a){return Cr(n,t.child,null,a),t=dc(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function aS(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=dc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ho(null,t);if(Rf(n),(t=Ye)?(t=Tv(t,mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Pi,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,Mn=n,Ye=null)):t=null,t===null)throw Oa(n);return n.lanes=536870912,null}return dc(n,r)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Rf(n),l)if(n.flags&256)n.flags&=-257,n=$0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Er(t,n,a,!1),l=(a&t.childLanes)!==0,fn||l){if(Ha.current===null){if(r=Xe,r!==null&&(g=$(r,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,xr(t,g),Qn(r,t,g),Wf;Lc()}n=$0(t,n,a)}else t=u.treeContext,Ye=vi(g.nextSibling),Mn=n,me=!0,La=null,mi=!1,t!==null&&Fm(n,t),n=dc(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function vs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Zf(t,n,a,r,l){return br(n),a=Nf(t,n,a,r,void 0,l),r=Df(),t!==null&&!fn?(Uf(t,n,l),da(t,n,l)):(me&&r&&Xl(n),n.flags|=1,gn(t,n,a,l),n.child)}function tg(t,n,a,r,l,u){return br(n),n.updateQueue=null,a=i0(n,r,a,l),n0(t),r=Df(),t!==null&&!fn?(Uf(t,n,u),da(t,n,u)):(me&&r&&Xl(n),n.flags|=1,gn(t,n,a,u),n.child)}function eg(t,n,a,r,l){if(br(n),n.stateNode===null){var u=os,g=a.contextType;typeof g=="object"&&g!==null&&(u=wn(g)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=qf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Sf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?wn(g):os,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Xf(n,a,g,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&qf.enqueueReplaceState(u,u.state,null),zo(n,r,u,l),Oo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var E=n.memoizedProps,I=Dr(a,E);u.props=I;var Q=u.context,st=a.contextType;g=os,typeof st=="object"&&st!==null&&(g=wn(st));var pt=a.getDerivedStateFromProps;st=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||Q!==g)&&G0(n,u,r,g),Ba=!1;var W=n.memoizedState;u.state=W,zo(n,r,u,l),Oo(),Q=n.memoizedState,E||W!==Q||Ba?(typeof pt=="function"&&(Xf(n,a,pt,r),Q=n.memoizedState),(I=Ba||H0(n,a,I,r,W,Q,g))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),u.props=r,u.state=Q,u.context=g,r=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Mf(t,n),g=n.memoizedProps,st=Dr(a,g),u.props=st,pt=n.pendingProps,W=u.context,Q=a.contextType,I=os,typeof Q=="object"&&Q!==null&&(I=wn(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==pt||W!==I)&&G0(n,u,r,I),Ba=!1,W=n.memoizedState,u.state=W,zo(n,r,u,l),Oo();var it=n.memoizedState;g!==pt||W!==it||Ba||t!==null&&t.dependencies!==null&&Wl(t.dependencies)?(typeof E=="function"&&(Xf(n,a,E,r),it=n.memoizedState),(st=Ba||H0(n,a,st,r,W,it,I)||t!==null&&t.dependencies!==null&&Wl(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,it,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,it,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),u.props=r,u.state=it,u.context=I,r=st):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,vs(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Cr(n,t.child,null,l),n.child=Cr(n,null,a,l)):gn(t,n,a,l),n.memoizedState=u.state,t=n.child):t=da(t,n,l),t}function ng(t,n,a,r){return Sr(),n.flags|=256,gn(t,n,a,r),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qf(t){return{baseLanes:t,cachePool:Xm()}}function Jf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function ig(t,n,a){var r=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(l?Ga(n):Va(),(t=Ye)?(t=Tv(t,mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Pi,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,Mn=n,Ye=null)):t=null,t===null)throw Oa(n);return Qh(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Va(),l=n.mode,u=pc({mode:"hidden",children:u},l),r=yr(r,l,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=Qf(a),r.childLanes=Jf(t,g,a),n.memoizedState=Kf,Ho(null,r)):(Ga(n),$f(n,u))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return rS(t,n,u,g,r,I,E,a)}return l?(Va(),l=r.fallback,u=n.mode,E=t.child,I=E.sibling,r=oa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?l=oa(I,l):(l=yr(l,u,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Ho(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Qf(a):(u=l.cachePool,u!==null?(E=cn._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Xm(),l={baseLanes:l.baseLanes|a,cachePool:u}),r.memoizedState=l,r.childLanes=Jf(t,g,a),n.memoizedState=Kf,Ho(t.child,r)):(Ga(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function $f(t,n){return n=pc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function pc(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function mc(t,n,a){return Cr(n,t.child,null,a),t=$f(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function rS(t,n,a,r,l,u,g,E){if(a)return n.flags&256?(Ga(n),n.flags&=-257,mc(t,n,E)):n.memoizedState!==null?(Va(),n.child=t.child,n.flags|=128,null):(Va(),u=l.fallback,g=n.mode,l=pc({mode:"visible",children:l.children},g),u=yr(u,g,E,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Cr(n,t.child,null,E),l=n.child,l.memoizedState=Qf(E),l.childLanes=Jf(t,r,E),n.memoizedState=Kf,Ho(null,l));if(Ga(n),Qh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,wo({value:l,source:null,stack:null})),mc(t,n,E)}if(fn||Er(t,n,E,!1),r=(E&t.childLanes)!==0,fn||r){if(Ha.current!==null)return mc(t,n,E);if(r=Xe,r!==null&&(l=$(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,xr(t,l),Qn(r,t,l),Wf;return Kh(u)||Lc(),mc(t,n,E)}return Kh(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Ye=vi(u.nextSibling),Mn=n,me=!0,La=null,mi=!1,t!==null&&Fm(n,t),n=$f(n,l.children),n.flags|=134221824,n)}function ag(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Yl(t.return,n,a)}function rg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&nc(a)===null&&(n=t),t=t.sibling}return n}function gc(t,n,a,r,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function th(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function eh(t,n,a){var r=n.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var g=Nn.current;if(n.flags&128)return Po(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Po(n,g),l==="backwards"&&t!==null?(th(t),gn(t,n,r,a),th(t)):gn(t,n,r,a),r=me?Ro:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ag(t,a,n);else if(t.tag===19)ag(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=rg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,th(n)),gc(n,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&nc(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}gc(n,!0,a,null,u,r);break;case"together":gc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=rg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),gc(n,!1,l,a,u,r)}return n.child}function sg(t,n,a){var r=n.pendingProps;return za(n,n.type,r.value),gn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function nh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Wl(t)))}function sS(t,n,a){switch(n.tag){case 3:rt(n,n.stateNode.containerInfo),za(n,cn,t.memoizedState.cache),Sr();break;case 27:case 5:St(n);break;case 4:rt(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Rf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(n),n.flags|=128,null;r=Er(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?ig(t,n,a):(Ga(n),t=da(t,n,a),t!==null?t.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return eh(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Er(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return eh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Po(n,Nn.current),r)break;return null;case 22:return n.lanes=0,Q0(t,n,a,n.pendingProps);case 24:za(n,cn,t.memoizedState.cache)}return da(t,n,a)}function og(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!nh(t,a)&&(n.flags&128)===0)return fn=!1,sS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,me&&(n.flags&1048576)!==0&&Im(n,Ro,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")cf(t)?(r=Dr(t,r),n.tag=1,n=eg(null,n,t,r,a)):(n.tag=0,n=Zf(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===A){n.tag=11,n=W0(null,n,t,r,a);break t}else if(l===vt){n.tag=14,n=Z0(null,n,t,r,a);break t}else if(l===F){n.tag=10,n.type=t,n=sg(null,n,a);break t}}throw n=kt(t)||t,Error(s(306,n,""))}}return n;case 0:return Zf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Dr(r,n.pendingProps),eg(t,n,r,l,a);case 3:t:{if(rt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;l=u.element,Mf(t,n),zo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,za(n,cn,r),r!==u.cache&&gf(n,[cn],a,!0),Oo(),r=g.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=ng(t,n,r,a);break t}else if(r!==l){l=hi(Error(s(424)),n),wo(l),n=ng(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=vi(t.firstChild),Mn=n,me=!0,La=null,mi=!0,a=Qm(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Sr(),r===l){n=da(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return vs(t,n),t===null?(a=Uv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=fv(n.type,n.pendingProps,P.current,n)):n.memoizedState=Uv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&me&&(r=n.stateNode=wv(n.type,n.pendingProps,P.current),Mn=n,mi=!0,l=Ye,Ka(n.type)?(Jh=l,Ye=vi(r.firstChild)):Ye=l),gn(t,n,n.pendingProps.children,a),vs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((l=r=Ye)&&(r=tM(r,n.type,n.pendingProps,mi),r!==null?(n.stateNode=r,Mn=n,Ye=vi(r.firstChild),mi=!1,l=!0):l=!1),l||Oa(n)),St(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,r=u.children,kh(l,u)?r=null:g!==null&&kh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Nf(t,n,Zy,null,null,a),zs._currentValue=l),vs(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=Ye)&&(a=eM(a,n.pendingProps,mi),a!==null?(n.stateNode=a,Mn=n,Ye=null,t=!0):t=!1),t||Oa(n)),null;case 13:return ig(t,n,a);case 4:return rt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Cr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return W0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,vs(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return sg(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,br(n),l=wn(l),r=r(l),n.flags|=1,gn(t,n,r,a),n.child;case 14:return Z0(t,n,n.type,n.pendingProps,a);case 15:return K0(t,n,n.type,n.pendingProps,a);case 19:return eh(t,n,a);case 31:return aS(t,n,a);case 22:return Q0(t,n,a,n.pendingProps);case 24:return br(n),r=wn(cn),t===null?(l=xf(),l===null&&(l=Xe,u=vf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:r,cache:l},Sf(n),za(n,cn,l)):((t.lanes&a)!==0&&(Mf(t,n),zo(n,null,null,a),Oo()),l=t.memoizedState,u=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),za(n,cn,r)):(r=u.cache,za(n,cn,r),r!==l.cache&&gf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Xl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:vs(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function ih(t,n,a,r,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Pv(n,r):Pv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Vg())t.flags|=8192;else throw wr=Jl,yf}else t.flags&=-16777217}function lg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Bv(n))if(Vg())t.flags|=8192;else throw wr=Jl,yf}function vc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?wl():536870912,t.lanes|=n,Ms|=n)}function Go(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function oS(t,n,a){var r=n.pendingProps;switch(hf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ua(cn),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(us(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,pf())),We(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(pa(n),u!==null?(We(n),lg(n,u)):(We(n),ih(n,l,null,r,a))):u?u!==t.memoizedState?(pa(n),We(n),lg(n,u)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),We(n),ih(n,l,t,r,a)),null;case 27:if(mt(n),a=P.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}t=Se.current,us(n)?Hm(n):(t=wv(l,r,a),n.stateNode=t,pa(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}if(u=Se.current,us(n))Hm(n);else{var g=Jo(P.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}u[At]=n,u[Ut]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Un(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return We(n),n.subtreeFlags&=-33554433,ih(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=P.current,us(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||ov(t.nodeValue,a)),t||Oa(n,!0)}else t=Jo(t).createTextNode(r),t[At]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=us(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[At]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[At]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),l=!1}else l=pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),vc(n,n.updateQueue),We(n),null);case 4:return gt(),t===null&&Ih(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return ua(n.type),We(n),null;case 19:if(wf(n),r=n.memoizedState,r===null)return We(n),null;if(l=(n.flags&128)!==0,u=r.rendering,u===null)if(l)Go(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=nc(t),u!==null){for(n.flags|=128,Go(r,!1),t=u.updateQueue,n.updateQueue=t,vc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)zm(a,t),a=a.sibling;return Po(n,Nn.current&1|2),me&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Cc&&(n.flags|=128,l=!0,Go(r,!1),n.lanes=4194304)}else{if(!l)if(t=nc(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,vc(n,t),Go(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!me)return We(n),null}else 2*q()-r.renderingStartTime>Cc&&a!==536870912&&(n.flags|=128,l=!0,Go(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,u=Nn.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Po(n,u):(a=u,Ct(Cn,n),Ct(Nn,a),Pn===null&&(Pn=n)),me&&la(n,r.treeForkCount),t}return We(n),null;case 22:case 23:return ni(n),Af(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&vc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Jt(Ar),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(cn),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(s(156,n.tag))}function lS(t,n){switch(hf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(cn),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return wf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ua(n.type),null;case 22:case 23:return ni(n),Af(),t!==null&&Jt(Ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(cn),null;case 25:return null;default:return null}}function cg(t,n){switch(hf(n),n.tag){case 3:ua(cn),gt();break;case 26:case 27:case 5:mt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:wf(n);break;case 10:ua(n.type);break;case 22:case 23:ni(n),Af(),t!==null&&Jt(Ar);break;case 24:ua(cn)}}function Vo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var u=a.create,g=a.inst;r=u(),g.destroy=r}a=a.next}while(a!==l)}}catch(E){Be(n,n.return,E)}}function ka(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=n;var I=a,Q=E;try{Q()}catch(st){Be(l,I,st)}}}r=r.next}while(r!==u)}}catch(st){Be(n,n.return,st)}}function ug(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{$m(n,a)}catch(r){Be(t,t.return,r)}}}function fg(t,n,a){a.props=Dr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Be(t,n,r)}}function Ii(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,u=ra(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=_v(u)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new oi(t);m(t.child,!1,JS,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Be(t,n,E)}}function Dn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Be(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Be(t,n,l)}else a.current=null}function _c(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)bv(t.stateNode,n[a])}function hg(t){for(var n=t.return;n!==null&&(rh(n)&&bv(t.stateNode,n.stateNode),!ah(n));)n=n.return}function ko(t){for(var n=t.return;n!==null&&(rh(n)&&$S(t.stateNode,n.stateNode),!ah(n));)n=n.return}function ah(t){return t.tag===5||t.tag===3||t.tag===27}function rh(t){return t&&t.tag===7&&t.stateNode!==null}function sh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Be(t,t.return,l)}}function oh(t,n,a){try{var r=t.stateNode;OS(r,t.type,a,n),r[Ut]=n}catch(l){Be(t,t.return,l)}}function dg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ka(t.type)||t.tag===4}function lh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||dg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ka(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ch(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi)),_c(t,r),De=!0;else if(l!==4&&(l===27&&(_c(t,r),r=null,Ka(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ch(t,n,a,r),t=t.sibling;t!==null;)ch(t,n,a,r),t=t.sibling}function xc(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),_c(t,r),De=!0;else if(l!==4&&(l===27&&(_c(t,r),r=null,Ka(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(xc(t,n,a,r),t=t.sibling;t!==null;)xc(t,n,a,r),t=t.sibling}function pg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Un(n,r,a),n[At]=t,n[Ut]=a}catch(u){Be(t,t.return,u)}}var yc=!1,ii=null;function mg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(yc=!0)}var Fi=null;function gg(){var t=Fi;return Fi=null,t}var Wn=0;function _s(t,n,a,r,l){return Wn=0,vg(t.child,n,a,r,l)}function vg(t,n,a,r,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=qh(g);r.push(E),E.view&&(u=!0)}else u||qh(g).view&&(u=!0);yc=!0,gv(g,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||vg(t.child,n,a,r,l)&&(u=!0));t=t.sibling}return u}function Hi(t,n){for(;t!==null;)t.tag===5?vv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Hi(t.child,n)),t=t.sibling}function Sc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Sc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(_s(t,a,n,null,!1)||Hi(t.child,!1))}t=t.sibling}}function uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=ra(r,a),u=sa(r.default,a.paired?r.share:r.enter);u!=="none"?_s(t,l,u,null,!1)?(Sc(t),a.paired||n||As(t,r.onEnter)):Hi(t.child,!1):Sc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uh(t,n),t=t.sibling;else Sc(t)}function fh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var u=sa(a.default,a.share);if(u!=="none"&&(_s(t,r,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,As(t,a.onShare)):Hi(t.child,!1)),n.delete(r),n.size===0)break}}}fh(t)}t=t.sibling}}}function hh(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),r=ii!==null?ii.get(a):void 0,l=sa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(_s(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ii.delete(a),As(t,n.onShare)):As(t,n.onExit):Hi(t.child,!1)),ii!==null&&fh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hh(t),t=t.sibling;else ii!==null&&fh(t)}function _g(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&_s(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&_g(t);t=t.sibling}}function dh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Hi(t.child,!1))}dh(t)}t=t.sibling}}function Mc(t){if(t.tag===30)t.stateNode.paired=null,Hi(t.child,!1),dh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mc(t),t=t.sibling;else dh(t)}function xg(t){for(t=t.child;t!==null;)t.tag===30?Hi(t.child,!1):(t.subtreeFlags&33554432)!==0&&xg(t),t=t.sibling}function ph(t,n,a,r,l,u,g){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&Wn<u.length){var Q=u[Wn],st=qh(I);(Q.view||st.view)&&(E=!0);var pt;if(pt=(t.flags&4)===0)if(st.clip)pt=!0;else{pt=Q.rect;var W=st.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(t.flags|=4),st.abs?st=!Q.abs:(Q=Q.rect,st=st.rect,st=Q.height!==st.height||Q.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&gv(I,Wn===0?a:a+"_"+Wn,l),E&&(t.flags&4)!==0||(Fi===null&&(Fi=[]),Fi.push(I,Wn===0?r:r+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:ph(t,n.child,a,r,l,u,g)&&(E=!0));n=n.sibling}return E}function yg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=ra(a,r),u=sa(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Wn=0,l=ph(r,E,l,l,u,g,!1),(t.flags&4)!==0&&l&&As(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&yg(t);t=t.sibling}}var En=!1,ze=!1,Gi=!1,mh=!1,Sg=typeof WeakSet=="function"?WeakSet:Set,bn=null,Vi=!1,jo=!1,Ec=!1,gh=!1;function cS(t,n,a){if(t=t.containerInfo,Gh=Ps,t=Tm(t),ef(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,I=-1,Q=-1,st=0,pt=0,W=t,it=null;e:for(;;){for(var Nt;W!==r||u!==0&&W.nodeType!==3||(I=E+u),W!==g||l!==0&&W.nodeType!==3||(Q=E+l),W.nodeType===3&&(E+=W.nodeValue.length),(Nt=W.firstChild)!==null;)it=W,W=Nt;for(;;){if(W===t)break e;if(it===r&&++st===u&&(I=E),it===g&&++pt===l&&(Q=E),(Nt=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=Nt}r=I===-1||Q===-1?null:{start:I,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Vh={focusedElem:t,selectionRange:r},Ps=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&hh(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&mg(t),bc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&hh(r),bc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&mg(t),bc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&_g(t),bc(a))}}ii=null}function bc(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var g=Dr(n.type,l);a=u.getSnapshotBeforeUpdate(g,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(E){Be(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Zh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Zh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ra(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=sa(l.default,l.update),l!=="none"&&_s(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function Mg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ki(t,a),r&4&&Vo(5,a);break;case 1:if(ki(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Be(a,a.return,g)}else{var l=Dr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Be(a,a.return,g)}}r&64&&ug(a),r&512&&Ii(a,a.return);break;case 3:if(ki(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{$m(t,n)}catch(g){Be(a,a.return,g)}}break;case 27:n===null&&r&4&&pg(a);case 26:case 5:ki(t,a),n===null&&r&4&&sh(a),r&512&&Ii(a,a.return);break;case 12:ki(t,a);break;case 31:ki(t,a),r&4&&Ag(t,a);break;case 13:ki(t,a),r&4&&Rg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=SS.bind(null,a),nM(t,a))));break;case 22:if(r=a.memoizedState!==null||En,!r){var u=n!==null&&n.memoizedState!==null||ze;n=En,l=ze,En=r,(ze=u)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ai(t,a,r)):ki(t,a),En=n,ze=l}break;case 30:ki(t,a),r&512&&Ii(a,a.return);break;case 7:r&512&&Ii(a,a.return);default:ki(t,a)}}function vh(t,n){for(t=t.child;t!==null;)Eg(t,n),t=t.sibling}function Eg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Be(t,t.return,I)}_h(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(I){Be(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?mv(E,!0):mv(t.stateNode,!1)}catch(I){Be(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&vh(t,n);break;default:vh(t,n)}}function _h(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Eg(a,r);break t;case 22:a.memoizedState===null&&_h(a,r);break t;default:_h(a,r)}}t=t.sibling}}function bg(t){var n=t.alternate;n!==null&&(t.alternate=null,bg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&_e(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Zn=!1;function bi(t,n,a){for(a=a.child;a!==null;)Tg(t,n,a),a=a.sibling}function Tg(t,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Te,a)}catch{}switch(a.tag){case 26:ze||Dn(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Dn(a,n),ko(a);var r=$e,l=Zn;Ka(a.type)&&($e=a.stateNode,Zn=!1),bi(t,n,a),Cv(a.stateNode,a.type,a.memoizedProps),$e=r,Zn=l;break;case 5:ze||Dn(a,n),ko(a);case 6:if(a.tag===6&&ko(a),r=$e,l=Zn,$e=null,bi(t,n,a),$e=r,Zn=l,$e!==null)if(Zn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),De=!0}catch(u){Be(a,n,u)}else try{$e.removeChild(a.stateNode),De=!0}catch(u){Be(a,n,u)}break;case 18:$e!==null&&(Zn?(t=$e,pv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Bs(t)):pv($e,a.stateNode));break;case 4:r=$e,l=Zn,$e=a.stateNode.containerInfo,Zn=!0,bi(t,n,a),$e=r,Zn=l;break;case 0:case 11:case 14:case 15:ka(2,a,n),ze||ka(4,a,n),bi(t,n,a);break;case 1:ze||(Dn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&fg(a,n,r)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:ze=(r=ze)||a.memoizedState!==null,bi(t,n,a),ze=r;break;case 30:Dn(a,n),bi(t,n,a);break;case 7:ze||Dn(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function Ag(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bs(t)}catch(a){Be(n,n.return,a)}}}function Rg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bs(t)}catch(a){Be(n,n.return,a)}}function uS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Sg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Sg),n;default:throw Error(s(435,t.tag))}}function Tc(t,n){var a=uS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=MS.bind(null,t,r);r.then(l,l)}})}function Gn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],g=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(Ka(I.type)){$e=I.stateNode,Zn=!1;break t}break;case 5:$e=I.stateNode,Zn=!1;break t;case 3:case 4:$e=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if($e===null)throw Error(s(160));Tg(g,E,u),$e=null,Zn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)wg(n,t,a),n=n.sibling}var Ti=null;function wg(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var g=r[u];g.ref.impl=g.nextImpl}Gn(n,t,a),Vn(t),l&4&&(ka(3,t,t.return),Vo(3,t),ka(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),l&512&&(ze||r===null||Dn(r,r.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ti,Gn(n,t,a),Vn(t),l&512&&(ze||r===null||Dn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=fv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[qe]||r[At]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Un(r,n,a),r[At]=t,Ke(r),n=r;break t;case"link":if(u=zv("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}r=l.createElement(n),Un(r,n,a),l.head.appendChild(r);break;case"meta":if(u=zv("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}r=l.createElement(n),Un(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[At]=t,Ke(r),n=r}t.stateNode=n}else En||nd(u,t.type,t.stateNode);else t.stateNode=Ov(u,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||ze||n.parentNode.removeChild(n)):l.count--,a===null?En||nd(u,t.type,t.stateNode):Ov(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&oh(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),l&512&&(ze||r===null||Dn(r,r.return)),r!==null&&l&4&&oh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Gi,Gi=!1,Gn(n,t,a),Gi=u,Vn(t),l&512&&(ze||r===null||Dn(r,r.return)),t.flags&32){n=t.stateNode;try{ts(n,""),De=!0}catch(st){Be(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,oh(t,n,r!==null?r.memoizedProps:n)),l&1024&&(mh=!0);break;case 6:if(Gn(n,t,a),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(st){Be(t,t.return,st)}}break;case 3:if(De=!1,Hc=null,u=Ti,Ti=$o(n.containerInfo),Gn(n,t,a),Ti=u,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Bs(n.containerInfo)}catch(st){Be(t,t.return,st)}mh&&(mh=!1,Cg(t)),De=!1;break;case 4:l=Gi,Gi=En,r=Zp(),u=Ti,Ti=$o(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Ti=u,De&&jo&&(Ec=!0),De=r,Gi=l;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(wc=q()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 22:u=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=En,I=ze,Q=Gi;En=E||u,Gi=Q||u,ze=I||g,Gn(n,t,a),ze=I,Gi=Q,En=E,Vn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||g||En||ze||(n=g||ze,a=En,r=ze,En=u||En,ze=n,ja(t,2),En=a,ze=r),!u&&Gi||vh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Tc(t,a))));break;case 19:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 30:l&512&&(ze||r===null||Dn(r,r.return)),l=Zp(),u=jo,g=(a&335544064)===a,E=t.memoizedProps,jo=g&&sa(E.default,E.update)!=="none",Gn(n,t,a),Vn(t),g&&r!==null&&De&&(t.flags|=4),jo=u,De=l;break;case 21:break;case 7:l&512&&(ze||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(dg(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(rh(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(ah(l))break;l=l.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,I=lh(t);xc(t,I,E,g);break;case 5:var Q=a.stateNode;a.flags&32&&(ts(Q,""),a.flags&=-33);var st=lh(t);xc(t,st,Q,g);break;case 3:case 4:var pt=a.stateNode.containerInfo,W=lh(t);ch(t,W,pt,g);break;default:throw Error(s(161))}}catch(it){Be(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Cg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Cg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ps=!0,n.reset(),Ps=!1),t=t.sibling}}function xs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ng(n,t),n=n.sibling;else yg(n)}function Ng(t,n){var a=t.alternate;if(a===null)uh(t,!1);else switch(t.tag){case 3:if(gh=Vi=!1,gg(),xs(n,t),!Vi&&!Ec){if(t=Fi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];vv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),gh=!0}Fi=null;break;case 5:xs(n,t);break;case 4:r=Vi,Vi=!1,xs(n,t),Vi&&(Ec=!0),Vi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?uh(t,!1):xs(n,t));break;case 30:r=Vi,l=gg(),Vi=!1,xs(n,t),Vi&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=ra(u,g),g=ra(a.memoizedProps,g);var E=sa(u.default,u.update);E==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=ph(t,a,n,g,E,u,!0),Wn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(As(t,t.memoizedProps.onUpdate),Fi=l):l!==null&&(l.push.apply(l,Fi),Fi=l),Vi=(t.flags&32)!==0?!0:r;break;default:xs(n,t)}}function ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Mg(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ka(4,a,a.return),ja(a,r);break;case 1:Dn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&fg(a,a.return,l),ja(a,r);break;case 27:(r&2)!==0&&Cv(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||ko(a),ja(a,r);break;case 6:ko(a);break;case 26:Dn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ze||l.parentNode.removeChild(l),ja(a,r);break;case 22:a.memoizedState===null&&ja(a,r);break;case 30:Dn(a,a.return),ja(a,r);break;case 7:Dn(a,a.return);default:ja(a,r)}t=t.sibling}}function Ai(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,u=n,g=u.flags,E=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ai(l,u,a),Vo(4,u);break;case 1:if(Ai(l,u,a),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Be(r,r.return,st)}if(r=u,l=r.updateQueue,l!==null){var I=r.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)Jm(Q[l],I)}catch(st){Be(r,r.return,st)}}E&&g&64&&ug(u),Ii(u,u.return);break;case 27:(a&2)!==0&&pg(u);case 5:u.tag!==5&&u.tag!==27||hg(u),Ai(l,u,a),E&&r===null&&g&4&&sh(u),Ii(u,u.return);break;case 6:hg(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||En||nd($o(I.ownerDocument),u.type,I),Ai(l,u,a),E&&r===null&&g&4&&sh(u),Ii(u,u.return);break;case 12:Ai(l,u,a);break;case 31:Ai(l,u,a),E&&g&4&&Ag(l,u);break;case 13:Ai(l,u,a),E&&g&4&&Rg(l,u);break;case 22:u.memoizedState===null&&Ai(l,u,a),Ii(u,u.return);break;case 30:Ai(l,u,a),Ii(u,u.return);break;case 7:Ii(u,u.return);default:Ai(l,u,a)}n=n.sibling}}function xh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Co(a))}function yh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Co(t))}function gi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Dg(t,n,a,r),n=n.sibling;else l&&xg(n)}function Dg(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(t,n,a,r),u&2048&&Vo(9,n);break;case 1:gi(t,n,a,r);break;case 3:gi(t,n,a,r),l&&gh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Co(u)));break;case 12:if(u&2048){gi(t,n,a,r),u=n.stateNode;try{var g=n.memoizedProps,E=g.id,I=g.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){Be(n,n.return,Q)}}else gi(t,n,a,r);break;case 31:gi(t,n,a,r);break;case 13:gi(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Mc(E),g._visibility&2?gi(t,n,a,r):Xo(t,n)):(l&&E!==null&&E.memoizedState!==null&&Mc(n),g._visibility&2?gi(t,n,a,r):(g._visibility|=2,ys(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&xh(E,n);break;case 24:gi(t,n,a,r),u&2048&&yh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Hi(u.child,!0),Hi(n.child,!0))),gi(t,n,a,r);break;default:gi(t,n,a,r)}}function ys(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,E=a,I=r,Q=g.flags;switch(g.tag){case 0:case 11:case 15:ys(u,g,E,I,l),Vo(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?ys(u,g,E,I,l):Xo(u,g):(st._visibility|=2,ys(u,g,E,I,l)),l&&Q&2048&&xh(g.alternate,g);break;case 24:ys(u,g,E,I,l),l&&Q&2048&&yh(g.alternate,g);break;default:ys(u,g,E,I,l)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:Xo(a,r),l&2048&&xh(r.alternate,r);break;case 24:Xo(a,r),l&2048&&yh(r.alternate,r);break;default:Xo(a,r)}n=n.sibling}}var Ur=8192;function Lr(t,n,a){if(t.subtreeFlags&Ur)for(t=t.child;t!==null;)Ug(t,n,a),t=t.sibling}function Ug(t,n,a){switch(t.tag){case 26:Lr(t,n,a),t.flags&Ur&&(t.memoizedState!==null?gM(a,Ti,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Fv(a,t)));break;case 5:Lr(t,n,a),t.flags&Ur&&(t=t.stateNode,(n&335544128)===n&&Fv(a,t));break;case 3:case 4:var r=Ti;Ti=$o(t.stateNode.containerInfo),Lr(t,n,a),Ti=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ur,Ur=16777216,Lr(t,n,a),Ur=r):Lr(t,n,a));break;case 30:if((t.flags&Ur)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ii===null&&(ii=new Map),ii.set(r,l)}Lr(t,n,a);break;default:Lr(t,n,a)}}function Lg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,zg(r,t)}Lg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Og(t),t=t.sibling}function Og(t){switch(t.tag){case 0:case 11:case 15:qo(t),t.flags&2048&&ka(9,t,t.return);break;case 3:qo(t);break;case 12:qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ac(t)):qo(t);break;default:qo(t)}}function Ac(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,zg(r,t)}Lg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ka(8,n,n.return),Ac(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ac(n));break;default:Ac(n)}t=t.sibling}}function zg(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Co(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var l=r.sibling,u=r.return;if(bg(r),r===a){bn=null;break t}if(l!==null){l.return=u,bn=l;break t}bn=u}}}var fS={getCacheForType:function(t){var n=wn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(cn).controller.signal}},hS=typeof WeakMap=="function"?WeakMap:Map,Le=0,Xe=null,xe=null,Ee=0,Pe=0,ai=null,Xa=!1,Ss=!1,Sh=!1,ma=0,nn=0,qa=0,Or=0,Rc=0,ri=0,Ms=0,Yo=null,Kn=null,Mh=!1,wc=0,Pg=0,Cc=1/0,Nc=null,Ya=null,tn=0,Ri=null,zr=null,ji=0,Eh=0,bh=null,Bg=null,Es=null,bs=null,Ts=null,Wo=0,Dc=null;function si(){return(Le&2)!==0&&Ee!==0?Ee&-Ee:wt.T!==null?Oh():tt()}function Ig(){if(ri===0)if((Ee&536870912)===0||me){var t=mr;mr<<=1,(mr&3932160)===0&&(mr=262144),ri=t}else ri=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ri}function As(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=_v(ra(t.memoizedProps,a))),bs===null&&(bs=[]),bs.push(n.bind(null,r))}}function Qn(t,n,a){(t===Xe&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Rs(t,0),Wa(t,Ee,ri,!1)),gr(t,a),((Le&2)===0||t!==Xe)&&(t===Xe&&((Le&2)===0&&(Or|=a),nn===4&&Wa(t,Ee,ri,!1)),Xi(t))}function Fg(t,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),l=r?mS(t,n):Ah(t,n,!0),u=r;do{if(l===0){Ss&&!r&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!dS(a)){l=Ah(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;l=Yo;var I=E.current.memoizedState.isDehydrated;if(I&&(Rs(E,g).flags|=256),g=Ah(E,g,!1),g!==2&&g!==6){if(Sh&&!I){E.errorRecoveryDisabledLanes|=u,Or|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Rs(t,0),Wa(t,n,0,!0);break}t:{switch(r=t,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(r,n,ri,!Xa);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=wc+300-q(),10<l)){if(Wa(r,n,ri,!Xa),ea(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=Xh(Hg.bind(null,r,a,Kn,Nc,Mh,n,ri,Or,Ms,Xa,u,"Throttled",-0,0),l);break t}Hg(r,a,Kn,Nc,Mh,n,ri,Or,Ms,Xa,u,null,-0,0)}}break}while(!0);Xi(t)}function Hg(t,n,a,r,l,u,g,E,I,Q,st,pt,W,it){t.timeoutHandle=-1;var Nt=n.subtreeFlags,jt=(u&335544064)===u;if(pt=null,(jt||Nt&8192||(Nt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ii=null,Ug(n,u,pt),jt&&(Nt=pt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=nl.bind(Nt),jt.finished.then(Nt,Nt))),Nt=(u&62914560)===u?wc-q():(u&4194048)===u?Pg-q():0,Nt=vM(pt,Nt),Nt!==null)){ji=u,t.cancelPendingCommit=Nt(Wg.bind(null,t,n,u,a,r,l,g,E,I,Q,st,pt,null,W,it)),Wa(t,u,g,!Q);return}Wg(t,n,u,a,r,l,g,E,I,Q,st,pt)}function dS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],u=l.getSnapshot;l=l.value;try{if(!ei(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,r){n=go(t,n),n&=~Rc,n&=~Or,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var u=31-On(l),g=1<<u;r[u]=-1,l&=~g}a!==0&&Cl(t,a,n)}function Uc(){return(Le&6)===0?(Zo(0),!1):!0}function Th(){if(xe!==null){if(Pe===0)var t=xe.return;else t=xe,ca=Mr=null,Lf(t),ds=null,Uo=0,t=xe;for(;t!==null;)cg(t.alternate,t),t=t.return;xe=null}}function Rs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,BS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Th(),Xe=t,xe=a=oa(t.current,null),Ee=n,Pe=0,ai=null,Xa=!1,Ss=wa(t,n),Sh=!1,Ms=ri=Rc=Or=qa=nn=0,Kn=Yo=null,Mh=!1,ma=go(t,n),Hl(),a}function Gg(t,n){fe=null,wt.H=fc,n===hs||n===Ql?(n=Wm(),Pe=3):n===yf?(n=Wm(),Pe=4):Pe=n===Wf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,xe===null&&(nn=1,hc(t,hi(n,t.current)))}function Vg(){var t=Cn.current;return t===null?!0:(Ee&4194048)===Ee?Pn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Pn:!1}function kg(){var t=wt.H;return wt.H=fc,t===null?fc:t}function jg(){var t=wt.A;return wt.A=fS,t}function Lc(){nn=4,Xa||(Ee&4194048)!==Ee&&Cn.current!==null||(Ss=!0),(qa&134217727)===0&&(Or&134217727)===0||Xe===null||Wa(Xe,Ee,ri,!1)}function Ah(t,n,a){var r=Le;Le|=2;var l=kg(),u=jg();(Xe!==t||Ee!==n)&&(Nc=null,Rs(t,n)),n=!1;var g=nn;t:do try{if(Pe!==0&&xe!==null){var E=xe,I=ai;switch(Pe){case 8:Th(),g=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var Q=Pe;if(Pe=0,ai=null,ws(t,E,I,Q),a&&Ss){g=0;break t}break;default:Q=Pe,Pe=0,ai=null,ws(t,E,I,Q)}}pS(),g=nn;break}catch(st){Gg(t,st)}while(!0);return n&&t.shellSuspendCounter++,ca=Mr=null,Le=r,wt.H=l,wt.A=u,xe===null&&(Xe=null,Ee=0,Hl()),g}function pS(){for(;xe!==null;)Xg(xe)}function mS(t,n){var a=Le;Le|=2;var r=kg(),l=jg();Xe!==t||Ee!==n?(Nc=null,Cc=q()+500,Rs(t,n)):Ss=wa(t,n);t:do try{if(Pe!==0&&xe!==null){n=xe;var u=ai;e:switch(Pe){case 1:Pe=0,ai=null,ws(t,n,u,1);break;case 2:case 9:if(qm(u)){Pe=0,ai=null,qg(n);break}n=function(){Pe!==2&&Pe!==9||Xe!==t||(Pe=7),Xi(t)},u.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:qm(u)?(Pe=0,ai=null,qg(n)):(Pe=0,ai=null,ws(t,n,u,7));break;case 5:var g=null;switch(xe.tag){case 26:g=xe.memoizedState;case 5:case 27:var E=xe;if(g?Bv(g):E.stateNode.complete){Pe=0,ai=null;var I=E.sibling;if(I!==null)xe=I;else{var Q=E.return;Q!==null?(xe=Q,Oc(Q)):xe=null}break e}}Pe=0,ai=null,ws(t,n,u,5);break;case 6:Pe=0,ai=null,ws(t,n,u,6);break;case 8:Th(),nn=6;break t;default:throw Error(s(462))}}gS();break}catch(st){Gg(t,st)}while(!0);return ca=Mr=null,wt.H=r,wt.A=l,Le=a,xe!==null?0:(Xe=null,Ee=0,Hl(),nn)}function gS(){for(;xe!==null&&!ue();)Xg(xe)}function Xg(t){var n=og(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Oc(t):xe=n}function qg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=tg(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=tg(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Lf(n);var r=n;r===Mn&&(me?(ql(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(ql(r),me=!0));default:cg(a,n),n=xe=zm(n,ma),n=og(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Oc(t):xe=n}function ws(t,n,a,r){ca=Mr=null,Lf(n),ds=null,Uo=0;var l=n.return;try{if(iS(t,l,n,a,Ee)){nn=1,hc(t,hi(a,t.current)),xe=null;return}}catch(u){if(l!==null)throw xe=l,u;nn=1,hc(t,hi(a,t.current)),xe=null;return}n.flags&32768?(me||r===1?t=!0:Ss||(Ee&536870912)!==0?t=!1:(Xa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Yg(n,t)):Oc(n)}function Oc(t){var n=t;do{if((n.flags&32768)!==0){Yg(n,Xa);return}t=n.return;var a=oS(n.alternate,n,ma);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);nn===0&&(nn=5)}function Yg(t,n){do{var a=lS(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);nn=6,xe=null}function Wg(t,n,a,r,l,u,g,E,I,Q,st,pt){t.cancelPendingCommit=null;do zc();while(tn!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Xe&&(xe=Xe=null,Ee=0),zr=n,Ri=t,ji=a,bh=l,Bg=r,vS(t,n,a,g,E,I,pt)}}function vS(t,n,a,r,l,u,g){var E=n.lanes|n.childLanes;if(Eh=E,E|=of,Bu(t,a,E,r,l,u),bs=null,(a&335544064)===a?(Ts=Xy(t),r=10262):(Ts=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ES(zt,function(){return Nh(),null})):(t.callbackNode=null,t.callbackPriority=0),yc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null,l=It.p,It.p=2,u=Le,Le|=4;try{cS(t,n,a)}finally{Le=u,It.p=l,wt.T=r}}tn=1,yc?Es=kS(g,t.containerInfo,Ts,Rh,wh,xS,Ch,Nh,_S):(Rh(),wh(),Ch())}function _S(t){if(tn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function xS(){tn===3&&(tn=0,Ng(zr,Ri),tn=4)}function Rh(){if(tn===1){tn=0;var t=Ri,n=zr,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null;var l=It.p;It.p=2;var u=Le;Le|=4;try{jo=Ec=!1,wg(n,t,a),a=Vh;var g=Tm(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(g!==E&&E&&E.ownerDocument&&bm(E.ownerDocument.documentElement,E)){if(I!==null&&ef(E)){var Q=I.start,st=I.end;if(st===void 0&&(st=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(st,E.value.length);else{var pt=E.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var it=W.getSelection(),Nt=E.textContent.length,jt=Math.min(I.start,Nt),he=I.end===void 0?jt:Math.min(I.end,Nt);!it.extend&&jt>he&&(g=he,he=jt,jt=g);var K=Em(E,jt),j=Em(E,he);if(K&&j&&(it.rangeCount!==1||it.anchorNode!==K.node||it.anchorOffset!==K.offset||it.focusNode!==j.node||it.focusOffset!==j.offset)){var nt=pt.createRange();nt.setStart(K.node,K.offset),it.removeAllRanges(),jt>he?(it.addRange(nt),it.extend(j.node,j.offset)):(nt.setEnd(j.node,j.offset),it.addRange(nt))}}}}for(pt=[],it=E;it=it.parentNode;)it.nodeType===1&&pt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var dt=pt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Ps=!!Gh,Vh=Gh=null}finally{Le=u,It.p=l,wt.T=r}}t.current=n,tn=2}}function wh(){if(tn===2){tn=0;var t=Ri,n=zr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=wt.T,wt.T=null;var r=It.p;It.p=2;var l=Le;Le|=4;try{Mg(t,n.alternate,n)}finally{Le=l,It.p=r,wt.T=a}}tn=3}}function Ch(){if(tn===4||tn===3){tn=0;var t=Es;Es=null,Fe();var n=Ri,a=zr,r=ji,l=Bg,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?tn=5:(tn=0,zr=Ri=null,Zg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Ya=null),ut(r),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Te,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=wt.T,u=It.p,It.p=2,wt.T=null;try{for(var g=n.onRecoverableError,E=0;E<l.length;E++){var I=l[E];g(I.value,{componentStack:I.stack})}}finally{wt.T=a,It.p=u}}if(l=bs,g=Ts,Ts=null,l!==null&&(bs=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&zc(),Xi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Dc?Wo++:(Wo=0,Dc=n):(Wo=0,Dc=null),Zo(0)}}function Zg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Co(n)))}function zc(){return Es!==null&&(Es.skipTransition(),Es=null),Rh(),wh(),Ch(),Nh()}function Nh(){if(tn!==5)return!1;var t=Ri,n=Eh;Eh=0;var a=ut(ji),r=wt.T,l=It.p;try{It.p=32>a?32:a,wt.T=null,a=bh,bh=null;var u=Ri,g=ji;if(tn=0,zr=Ri=null,ji=0,(Le&6)!==0)throw Error(s(331));var E=Le;if(Le|=4,Og(u.current),Dg(u,u.current,g,a),Le=E,Zo(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Te,u)}catch{}return!0}finally{It.p=l,wt.T=r,Zg(t,n)}}function Kg(t,n,a){n=hi(a,n),n=Yf(t.stateNode,n,2),t=Fa(t,n,2),t!==null&&(gr(t,2),Xi(t))}function Be(t,n,a){if(t.tag===3)Kg(t,t,a);else for(;n!==null;){if(n.tag===3){Kg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))){t=hi(a,t),a=q0(2),r=Fa(n,a,2),r!==null&&(Y0(a,r,n,t),gr(r,2),Xi(r));break}}n=n.return}}function Dh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new hS;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(Sh=!0,l.add(a),t=yS.bind(null,t,n,a),n.then(t,t))}function yS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(Ee&a)===a&&((nn===4||nn===3&&(Ee&62914560)===Ee&&300>q()-wc)&&(Le&2)===0?Rs(t,0):Rc|=a,Ms===Ee&&(Ms=0)),Xi(t)}function Qg(t,n){n===0&&(n=wl()),t=xr(t,n),t!==null&&(gr(t,n),Xi(t))}function SS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Qg(t,a)}function MS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Qg(t,a)}function ES(t,n){return Gt(t,n)}var Cs=null,Ns=null,Uh=!1,Pc=!1,Lh=!1,Za=0;function Xi(t){t!==Ns&&t.next===null&&(Ns===null?Cs=Ns=t:Ns=Ns.next=t),Pc=!0,Uh||(Uh=!0,TS())}function Zo(t,n){if(!Lh&&Pc){Lh=!0;do for(var a=!1,r=Cs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var g=r.suspendedLanes,E=r.pingedLanes;u=(1<<31-On(42|t)+1)-1,u&=l&~(g&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,ev(r,u))}else u=Ee,u=ea(r,r===Xe?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||wa(r,u)||(a=!0,ev(r,u));r=r.next}while(a);Lh=!1}}function bS(){Jg()}function Jg(){Pc=Uh=!1;var t=0;Za!==0&&PS()&&(t=Za);for(var n=q(),a=null,r=Cs;r!==null;){var l=r.next,u=$g(r,n);u===0?(r.next=null,a===null?Cs=l:a.next=l,l===null&&(Ns=a)):(a=r,(t!==0||(u&3)!==0)&&(Pc=!0)),r=l}tn!==0&&tn!==5||Zo(t),Za!==0&&(Za=0)}function $g(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-On(u),E=1<<g,I=l[g];I===-1?((E&a)===0||(E&r)!==0)&&(l[g]=Pu(E,n)):I<=n&&(t.expiredLanes|=E),u&=~E}if(n=Xe,a=Ee,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ge(r),ut(a)){case 2:case 8:a=xt;break;case 32:a=zt;break;case 268435456:a=ce;break;default:a=zt}return r=tv.bind(null,t),a=Gt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ge(r),t.callbackPriority=2,t.callbackNode=null,2}function tv(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zc()&&t.callbackNode!==a)return null;var r=Ee;return r=ea(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Fg(t,r,n),$g(t,q()),t.callbackNode!=null&&t.callbackNode===a?tv.bind(null,t):null)}function ev(t,n){if(zc())return null;Fg(t,n,!0)}function TS(){IS(function(){(Le&6)!==0?Gt(ft,bS):Jg()})}function Oh(){if(Za===0){var t=Tr;t===0&&(t=pr,pr<<=1,(pr&261888)===0&&(pr=256)),Za=t}return Za}function nv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function AS(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var u=nv((l[Ut]||null).action),g=r.submitter;g&&(n=(n=g[Ut]||null)?nv(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var E=new Pl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Za!==0){var I=new FormData(l,g);Vf(a,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(E.preventDefault(),I=new FormData(l,g),Vf(a,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var zh=0;zh<sf.length;zh++){var Ph=sf[zh],RS=Ph.toLowerCase(),wS=Ph[0].toUpperCase()+Ph.slice(1);Ei(RS,"on"+wS)}Ei(wm,"onAnimationEnd"),Ei(Cm,"onAnimationIteration"),Ei(Nm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(By,"onTransitionRun"),Ei(Iy,"onTransitionStart"),Ei(Fy,"onTransitionCancel"),Ei(Dm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),CS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko));function iv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var g=r.length-1;0<=g;g--){var E=r[g],I=E.instance,Q=E.currentTarget;if(E=E.listener,I!==u&&l.isPropagationStopped())break t;u=E,l.currentTarget=Q;try{u(l)}catch(st){Fl(st)}l.currentTarget=null,u=I}else for(g=0;g<r.length;g++){if(E=r[g],I=E.instance,Q=E.currentTarget,E=E.listener,I!==u&&l.isPropagationStopped())break t;u=E,l.currentTarget=Q;try{u(l)}catch(st){Fl(st)}l.currentTarget=null,u=I}}}}function ye(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var r=t+"__bubble";a.has(r)||(av(n,t,2,!1),a.add(r))}function Bh(t,n,a){var r=0;n&&(r|=4),av(a,t,r,n)}var Bc="_reactListening"+Math.random().toString(36).slice(2);function Ih(t){if(!t[Bc]){t[Bc]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(CS.has(a)||Bh(a,!1,t),Bh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Bc]||(n[Bc]=!0,Bh("selectionchange",!1,n))}}function av(t,n,a,r){switch(Yv(n)){case 2:var l=SM;break;case 8:l=MM;break;default:l=ad}a=l.bind(null,n,a,t),l=void 0,!Xu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Fh(t,n,a,r,l){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Yt(E),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){r=u=g;continue t}E=E.parentNode}}r=r.return}am(function(){var Q=u,st=ku(a),pt=[];t:{var W=Um.get(t);if(W!==void 0){var it=Pl,Nt=t;switch(t){case"keypress":if(Ol(a)===0)break t;case"keydown":case"keyup":it=dy;break;case"focusin":Nt="focus",it=Zu;break;case"focusout":Nt="blur",it=Zu;break;case"beforeblur":case"afterblur":it=Zu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=_y;break;case wm:case Cm:case Nm:it=ay;break;case Dm:it=yy;break;case"scroll":case"scrollend":it=$x;break;case"wheel":it=My;break;case"copy":case"cut":case"paste":it=sy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=cm;break;case"submit":it=gy;break;case"toggle":case"beforetoggle":it=by}var jt=(n&4)!==0,he=!jt&&(t==="scroll"||t==="scrollend"),K=jt?W!==null?W+"Capture":null:W;jt=[];for(var j=Q,nt;j!==null;){var dt=j;if(nt=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||nt===null||K===null||(dt=_o(j,K),dt!=null&&jt.push(Qo(j,dt,nt))),he)break;j=j.return}0<jt.length&&(W=new it(W,Nt,null,a,st),pt.push({event:W,listeners:jt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==Vu&&(Nt=a.relatedTarget||a.fromElement)&&(Yt(Nt)||Nt[$t]))break t;(W||it)&&(Nt=st.window===st?st:(it=st.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=Q,it=it?Yt(it):null,it!==null&&(he=f(it),jt=it.tag,it!==he||jt!==5&&jt!==27&&jt!==6)&&(it=null)):(W=null,it=Q),W!==it&&(jt=om,dt="onMouseLeave",K="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(jt=cm,dt="onPointerLeave",K="onPointerEnter",j="pointer"),he=W==null?Nt:Me(W),nt=it==null?Nt:Me(it),Nt=new jt(dt,j+"leave",W,a,st),Nt.target=he,Nt.relatedTarget=nt,dt=null,Yt(st)===Q&&(jt=new jt(K,j+"enter",it,a,st),jt.target=nt,jt.relatedTarget=he,dt=jt),he=dt,jt=W&&it?H(W,it,NS):null,W!==null&&rv(pt,Nt,W,jt,!1),it!==null&&he!==null&&rv(pt,he,it,jt,!0)))}t:{if(W=Q?Me(Q):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Ft=vm;else if(mm(W))if(_m)Ft=Oy;else{Ft=Uy;var be=Dy}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&Gu(Q.elementType)&&(Ft=vm):Ft=Ly;if(Ft&&(Ft=Ft(t,Q))){gm(pt,Ft,a,st);break t}be&&be(t,W,Q)}switch(be=Q?Me(Q):window,t){case"focusin":(mm(be)||be.contentEditable==="true")&&(as=be,nf=Q,Ao=null);break;case"focusout":Ao=nf=as=null;break;case"mousedown":af=!0;break;case"contextmenu":case"mouseup":case"dragend":af=!1,Am(pt,a,st);break;case"selectionchange":if(Py)break;case"keydown":case"keyup":Am(pt,a,st)}var Kt;if(Qu)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else is?dm(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(um&&a.locale!=="ko"&&(is||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&is&&(Kt=rm()):(Na=st,qu="value"in Na?Na.value:Na.textContent,is=!0)),be=Ic(Q,ne),0<be.length&&(ne=new lm(ne,t,null,a,st),pt.push({event:ne,listeners:be}),Kt?ne.data=Kt:(Kt=pm(a),Kt!==null&&(ne.data=Kt)))),(Kt=Ay?Ry(t,a):wy(t,a))&&(ne=Ic(Q,"onBeforeInput"),0<ne.length&&(be=new lm("onBeforeInput","beforeinput",null,a,st),pt.push({event:be,listeners:ne}),be.data=Kt)),AS(pt,t,Q,a,st)}iv(pt,n)})}function Qo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ic(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=_o(t,a),l!=null&&r.unshift(Qo(t,l,u)),l=_o(t,n),l!=null&&r.push(Qo(t,l,u))),t.tag===3)return r;t=t.return}return[]}function NS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function rv(t,n,a,r,l){for(var u=n._reactName,g=[];a!==null&&a!==r;){var E=a,I=E.alternate,Q=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||Q===null||(I=Q,l?(Q=_o(a,u),Q!=null&&g.unshift(Qo(a,Q,I))):l||(Q=_o(a,u),Q!=null&&g.push(Qo(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var DS=/\r\n?/g,US=/\u0000|\uFFFD/g;function sv(t){return(typeof t=="string"?t:""+t).replace(DS,`
`).replace(US,"")}function ov(t,n){return n=sv(n),sv(t)===n}function Ie(t,n,a,r,l,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ts(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ts(t,""+r);else return;break;case"className":Dl(t,"class",r);break;case"tabIndex":Dl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,a,r);break;case"style":nm(t,r,u);return;case"data":if(n!=="object"){Dl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ul(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ul(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=zi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ul(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Nl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Nl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Qx.get(a)||a,Nl(t,a,r);else return}De=!0}function Hh(t,n,a,r,l,u){switch(a){case"style":nm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ts(t,r);else if(typeof r=="number"||typeof r=="bigint")ts(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!je.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,l);break t}De=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Nl(t,a,r)}return}De=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,u,g,a,null)}}l&&Ie(t,n,"srcSet",a.srcSet,a,null),r&&Ie(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var E=u=g=l=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":l=st;break;case"type":g=st;break;case"checked":I=st;break;case"defaultChecked":Q=st;break;case"value":u=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:Ie(t,n,r,st,a,null)}}Jp(t,u,E,I,Q,g,l,!1);return;case"select":ye("invalid",t),r=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":u=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Ie(t,n,l,E,a,null)}n=u,a=g,t.multiple=!!r,n!=null?$r(t,!!r,n,!1):a!=null&&$r(t,!!r,a,!0);return;case"textarea":ye("invalid",t),u=l=r=null;for(g in a)if(a.hasOwnProperty(g)&&(E=a[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ie(t,n,g,E,a,null)}tm(t,r,l,u);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,n,I,r,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<Ko.length;r++)ye(Ko[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,Q,r,a,null)}return;default:if(Gu(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&Hh(t,n,st,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ie(t,n,E,r,a,null))}var LS={};function OS(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,E=null,I=null,Q=null,st=null;for(it in a){var pt=a[it];if(a.hasOwnProperty(it)&&pt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":I=pt;default:r.hasOwnProperty(it)||Ie(t,n,it,null,r,pt)}}for(var W in r){var it=r[W];if(pt=a[W],r.hasOwnProperty(W)&&(it!=null||pt!=null))switch(W){case"type":it!==pt&&(De=!0),u=it;break;case"name":it!==pt&&(De=!0),l=it;break;case"checked":it!==pt&&(De=!0),Q=it;break;case"defaultChecked":it!==pt&&(De=!0),st=it;break;case"value":it!==pt&&(De=!0),g=it;break;case"defaultValue":it!==pt&&(De=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==pt&&Ie(t,n,W,it,r,pt)}}Fu(t,g,E,I,Q,st,u,l);return;case"select":it=g=E=W=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":it=I;default:r.hasOwnProperty(u)||Ie(t,n,u,null,r,I)}for(l in r)if(u=r[l],I=a[l],r.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(De=!0),W=u;break;case"defaultValue":u!==I&&(De=!0),E=u;break;case"multiple":u!==I&&(De=!0),g=u;default:u!==I&&Ie(t,n,l,u,r,I)}n=E,a=g,r=it,W!=null?$r(t,!!a,W,!1):!!r!=!!a&&(n!=null?$r(t,!!a,n,!0):$r(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,n,E,null,r,l)}for(g in r)if(l=r[g],u=a[g],r.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(De=!0),W=l;break;case"defaultValue":l!==u&&(De=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Ie(t,n,g,l,r,u)}$p(t,W,it);return;case"option":for(var Nt in a)if(W=a[Nt],a.hasOwnProperty(Nt)&&W!=null&&!r.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:Ie(t,n,Nt,null,r,W)}for(I in r)if(W=r[I],it=a[I],r.hasOwnProperty(I)&&W!==it&&(W!=null||it!=null))switch(I){case"selected":W!==it&&(De=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Ie(t,n,I,W,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)W=a[jt],a.hasOwnProperty(jt)&&W!=null&&!r.hasOwnProperty(jt)&&Ie(t,n,jt,null,r,W);for(Q in r)if(W=r[Q],it=a[Q],r.hasOwnProperty(Q)&&W!==it&&(W!=null||it!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Ie(t,n,Q,W,r,it)}return;default:if(Gu(n)){for(var he in a)W=a[he],a.hasOwnProperty(he)&&W!==void 0&&!r.hasOwnProperty(he)&&Hh(t,n,he,void 0,r,W);for(st in r)W=r[st],it=a[st],!r.hasOwnProperty(st)||W===it||W===void 0&&it===void 0||Hh(t,n,st,W,r,it);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!r.hasOwnProperty(K)&&Ie(t,n,K,null,r,W);for(pt in r)W=r[pt],it=a[pt],!r.hasOwnProperty(pt)||W===it||W==null&&it==null||Ie(t,n,pt,W,r,it)}function lv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],u=l.transferSize,g=l.initiatorType,E=l.duration;if(u&&E&&lv(g)){for(g=0,E=l.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>E)break;var st=I.transferSize,pt=I.initiatorType;st&&lv(pt)&&(I=I.responseEnd,g+=st*(I<E?1:(E-Q)/(I-Q)))}if(--r,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Gh=null,Vh=null;function Jo(t){return t.nodeType===9?t:t.ownerDocument}function cv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function uv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function fv(t,n,a,r){return a=Jo(a).createElement(t),a[At]=r,a[Ut]=n,Un(a,t,n),Ke(a),a}function kh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function PS(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Xh=typeof setTimeout=="function"?setTimeout:void 0,BS=typeof clearTimeout=="function"?clearTimeout:void 0,hv=typeof Promise=="function"?Promise:void 0,dv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xh,IS=typeof queueMicrotask=="function"?queueMicrotask:typeof hv<"u"?function(t){return hv.resolve(null).then(t).catch(FS)}:Xh;function FS(t){setTimeout(function(){throw t})}function Ka(t){return t==="head"}function pv(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Bs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")$h(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,$h(a);for(var u=a.firstChild;u;){var g=u.nextSibling,E=u.nodeName;u[qe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&$h(t.ownerDocument.body);a=l}while(a);Bs(n)}function mv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function gv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function vv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function HS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function qh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return HS(n,a,t)}function GS(t){return t.documentElement.clientHeight}function VS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function kS(t,n,a,r,l,u,g,E,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var st=Q.startViewTransition({update:function(){var W=Q.defaultView,it=W.navigation&&W.navigation.transition,Nt=Q.fonts.status;r();var jt=[];if(Nt==="loaded"&&(GS(Q),Q.fonts.status==="loading"&&jt.push(Q.fonts.ready)),Nt=jt.length,t!==null)for(var he=t.suspenseyImages,K=0,j=0;j<he.length;j++){var nt=he[j];if(!nt.complete){var dt=nt.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<W.innerHeight&&dt.left<W.innerWidth){if(K+=Iv(nt),K>Gc){jt.length=Nt;break}nt=new Promise(VS.bind(nt)),jt.push(nt)}}}if(0<jt.length)return W=Promise.race([Promise.all(jt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),(it?Promise.allSettled([it.finished,W]):W).then(u,u);if(l(),it)return it.finished.then(u,u);u()},types:a});Q.__reactViewTransition=st;var pt=[];return st.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var Nt=W[it],jt=Nt.effect,he=jt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){pt.push(Nt),Nt=jt.getKeyframes();for(var K=he=void 0,j=!0,nt=0;nt<Nt.length;nt++){var dt=Nt[nt],Ft=dt.width;if(he===void 0)he=Ft;else if(he!==Ft){j=!1;break}if(Ft=dt.height,K===void 0)K=Ft;else if(K!==Ft){j=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}j&&he!==void 0&&K!==void 0&&(jt.setKeyframes(Nt),j=getComputedStyle(jt.target,jt.pseudoElement),j.width!==he||j.height!==K)&&(j=Nt[0],j.width=he,j.height=K,j=Nt[Nt.length-1],j.width=he,j.height=K,jt.setKeyframes(Nt))}}g()},function(W){Q.__reactViewTransition===st&&(Q.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&I(W)}finally{r(),l(),g()}}),st.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();Q.__reactViewTransition===st&&(Q.__reactViewTransition=null),E()}),st}catch{return r(),l(),g(),null}}function Pr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Pr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:B({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Pr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[l])}return r},Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function _v(t){return{name:t,group:new Pr("group",t),imagePair:new Pr("image-pair",t),old:new Pr("old",t),new:new Pr("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(yv(u,t,n,a)===-1){var g=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(l=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,jS,t,E,r)}this._eventListeners=u}};function jS(t,n,a,r){return S(t).addEventListener(n,a,r),!1}oi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=yv(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var u=l.cleanup;l=Ds(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,XS,t,a,l),r.splice(n,1),u!==null&&u()}};function XS(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function xv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function yv(t,n,a,r){if(t.length===0)return-1;r=xv(r);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&xv(u.optionsOrUseCapture)===r)return l}return-1}oi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];r.addEventListener(u.type,u.attachedListener,Ds(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],r.removeEventListener(u.type,u.attachedListener,Ds(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Sv,t,void 0,void 0)};function Sv(t,n){return t.tag===6?!1:(t=S(t),iM(t,n))}oi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Yh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Sv(n[a],t);a--);};function Yh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=S(t),t=Jo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,qS,t,void 0,void 0))};function qS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,YS,t,void 0,void 0)};function YS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,WS,t,void 0,void 0);for(var a=n=0;a<wi.length;a++){var r=wi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):wi[n++]=r}wi.length=n}};function WS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var wi=[],Wh=!1;function ZS(t,n,a){wi.push({fragmentInstance:t,observer:n,instance:a}),Wh||(Wh=!0,aM(function(){Wh=!1;var r=wi;wi=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,KS,t,void 0,void 0),t};function KS(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Yh,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&l===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||QS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function QS(t,n,a,r,l){var u=Yt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=_(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=H(a,u,G),n===null?n=!1:(m(n,!0,z,u,a),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=H(r,u,G),n===null?n=!1:(m(n,!0,D,u,r),u=y,O=y=null,n=u!==null)),n):!1}function Mv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Yh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),Mv(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=S(l),Mv(l,a)):S(l).scrollIntoView(t),r+=a?-1:1}};function JS(t,n){return t=S(t),Ev(t,n),!1}function Ev(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function bv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,E=0;E<wi.length;E++){var I=wi[E];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(wi[g++]=I)}wi.length=g,u.observe(t)}),Ev(t,n))}function $S(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ZS(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Zh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zh(a),_e(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function tM(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[qe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=vi(t.nextSibling),t===null)break}return null}function eM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=vi(t.nextSibling),t===null))return null;return t}function Tv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=vi(t.nextSibling),t===null))return null;return t}function Kh(t){return t.data==="$?"||t.data==="$~"}function Qh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function nM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Jh=null;function Av(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return vi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Rv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function iM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function aM(t){dv(function(){dv(function(n){return t(n)})})}function wv(t,n,a){switch(n=Jo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Cv(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Ie(t,n,r,null,LS,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),_e(t)}function $h(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);_e(t)}var _i=new Map,Nv=new Set;function $o(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=It.d;It.d={f:rM,r:sM,D:oM,C:lM,L:cM,m:uM,X:hM,S:fM,M:dM};function rM(){var t=ga.f(),n=Uc();return t||n}function sM(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?U0(n):ga.r(t)}var Us=typeof document>"u"?null:document;function Dv(t,n,a){var r=Us;if(r&&typeof n=="string"&&n){var l=ui(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Nv.has(l)||(Nv.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Un(n,"link",t),Ke(n),r.head.appendChild(n)))}}function oM(t){ga.D(t),Dv("dns-prefetch",t,null)}function lM(t,n){ga.C(t,n),Dv("preconnect",t,n)}function cM(t,n,a){ga.L(t,n,a);var r=Us;if(r&&t&&n){var l='link[rel="preload"][as="'+ui(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+ui(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+ui(a.imageSizes)+'"]')):l+='[href="'+ui(t)+'"]';var u=l;switch(n){case"style":u=Ls(t);break;case"script":u=Os(t)}if(!(_i.has(u)||(t=B({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),_i.set(u,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(tl(u))||n==="script"&&r.querySelector(el(u))))){var g=r.createElement("link");Un(g,"link",t),n==="style"&&(g[ke]=!0,g.onload=g.onerror=function(){zn(g)}),Ke(g),r.head.appendChild(g)}}}function uM(t,n){ga.m(t,n);var a=Us;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ui(r)+'"][href="'+ui(t)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Os(t)}if(!_i.has(u)&&(t=B({rel:"modulepreload",href:t},n),_i.set(u,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(el(u)))return}r=a.createElement("link"),Un(r,"link",t),Ke(r),a.head.appendChild(r)}}}function fM(t,n,a){ga.S(t,n,a);var r=Us;if(r&&t){var l=Sn(r).hoistableStyles,u=Ls(t);n=n||"default";var g=l.get(u);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(tl(u)))E.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":n},a),(a=_i.get(u))&&td(t,a);var I=g=r.createElement("link");Ke(I),Un(I,"link",t),I._p=new Promise(function(Q,st){I.onload=Q,I.onerror=st}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Fc(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(u,g)}}}function hM(t,n){ga.X(t,n);var a=Us;if(a&&t){var r=Sn(a).hoistableScripts,l=Os(t),u=r.get(l);u||(u=a.querySelector(el(l)),u||(t=B({src:t,async:!0},n),(n=_i.get(l))&&ed(t,n),u=a.createElement("script"),Ke(u),Un(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function dM(t,n){ga.M(t,n);var a=Us;if(a&&t){var r=Sn(a).hoistableScripts,l=Os(t),u=r.get(l);u||(u=a.querySelector(el(l)),u||(t=B({src:t,async:!0,type:"module"},n),(n=_i.get(l))&&ed(t,n),u=a.createElement("script"),Ke(u),Un(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function Uv(t,n,a,r){var l=(l=P.current)?$o(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ls(a.href),n=Sn(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ls(a.href);var u=Sn(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(tl(t)))?u._p||(g.instance=u,g.state.loading=5):(u=_i.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},_i.set(t,u)),pM(l,t,u,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Os(a),n=Sn(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ls(t){return'href="'+ui(t)+'"'}function tl(t){return'link[rel="stylesheet"]['+t+"]"}function Lv(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function pM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ke]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[ke]=!0,n.onload=n.onerror=zn.bind(null,n),Un(n,"link",a),Ke(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Os(t){return'[src="'+ui(t)+'"]'}function el(t){return"script[async]"+t}function Ov(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ui(a.href)+'"]');if(r)return n.instance=r,Ke(r),r;var l=B({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ke(r),Un(r,"style",l),Fc(r,a.precedence,t),n.instance=r;case"stylesheet":l=Ls(a.href);var u=t.querySelector(tl(l));if(u)return n.state.loading|=4,n.instance=u,Ke(u),u;r=Lv(a),(l=_i.get(l))&&td(r,l),u=(t.ownerDocument||t).createElement("link"),Ke(u);var g=u;return g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Un(u,"link",r),n.state.loading|=4,Fc(u,a.precedence,t),n.instance=u;case"script":return u=Os(a.src),(l=t.querySelector(el(u)))?(n.instance=l,Ke(l),l):(r=a,(l=_i.get(u))&&(r=B({},a),ed(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ke(l),Un(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Fc(r,a.precedence,t));return n.instance}function Fc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===n)u=E;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Hc=null;function zv(t,n,a){if(Hc===null){var r=new Map,l=Hc=new Map;l.set(a,r)}else l=Hc,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[qe]||u[At]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var E=r.get(g);E?E.push(u):r.set(g,[u])}}return r}function nd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function mM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Pv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Bv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Iv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Fv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Iv(n),t.suspenseyImages.push(n)),t=_M.bind(t),n.decode().then(t,t))}function gM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ls(r.href),u=n.querySelector(tl(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=nl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ke(u);return}u=n.ownerDocument||n,r=Lv(r),(l=_i.get(l))&&td(r,l),u=u.createElement("link"),Ke(u);var g=u;g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Un(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=nl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gc=0;function vM(t,n){return t.stylesheets&&t.count===0&&kc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Gc===0&&(Gc=62500*zS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Gc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Hv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)kc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function nl(){this.count--,Hv(this)}function _M(){this.imgCount--,Hv(this)}var Vc=null;function kc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vc=new Map,n.forEach(xM,t),Vc=null,nl.call(t))}function xM(t,n){if(!(n.state.loading&4)){var a=Vc.get(t);if(a)var r=a.get(null);else{a=new Map,Vc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||r,u===r&&a.set(null,l),a.set(g,l),this.count++,r=nl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var zs={$$typeof:F,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function yM(t,n,a,r,l,u,g,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.hiddenUpdates=vo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gv(t,n,a,r,l,u,g,E,I,Q,st,pt){return t=new yM(t,n,a,g,I,Q,st,pt,E),n=1,u===!0&&(n|=24),u=Yn(3,null,null,n),t.current=u,u.stateNode=t,n=vf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Sf(u),t}function Vv(t){return t?(t=os,t):os}function kv(t,n,a,r,l,u){l=Vv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ia(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=Fa(t,r,n),a!==null&&(Qn(a,t,n),Lo(a,t,n))}function jv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function id(t,n){jv(t,n),(t=t.alternate)&&jv(t,n)}function Xv(t){if(t.tag===13||t.tag===31){var n=xr(t,67108864);n!==null&&Qn(n,t,67108864),id(t,67108864)}}function qv(t){if(t.tag===13||t.tag===31){var n=si();n=lt(n);var a=xr(t,n);a!==null&&Qn(a,t,n),id(t,n)}}var Ps=!0;function SM(t,n,a,r){var l=wt.T;wt.T=null;var u=It.p;try{It.p=2,ad(t,n,a,r)}finally{It.p=u,wt.T=l}}function MM(t,n,a,r){var l=wt.T;wt.T=null;var u=It.p;try{It.p=8,ad(t,n,a,r)}finally{It.p=u,wt.T=l}}function ad(t,n,a,r){if(Ps){var l=rd(r);if(l===null)Fh(t,n,r,jc,a),Wv(t,r);else if(bM(l,t,n,a,r))r.stopPropagation();else if(Wv(t,r),n&4&&-1<EM.indexOf(t)){for(;l!==null;){var u=Je(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=Oi(u.pendingLanes);if(g!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var I=1<<31-On(g);E.entanglements[1]|=I,g&=~I}Xi(u),(Le&6)===0&&(Cc=q()+500,Zo(0))}}break;case 31:case 13:E=xr(u,2),E!==null&&Qn(E,u,2),Uc(),id(u,2)}if(u=rd(r),u===null&&Fh(t,n,r,jc,a),u===l)break;l=u}l!==null&&r.stopPropagation()}else Fh(t,n,r,null,a)}}function rd(t){return t=ku(t),sd(t)}var jc=null;function sd(t){if(jc=null,t=Yt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jc=t,null}function Yv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case ft:return 2;case xt:return 8;case zt:case Bt:return 32;case ce:return 268435456;default:return 32}default:return 32}}var od=!1,Qa=null,Ja=null,$a=null,il=new Map,al=new Map,tr=[],EM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wv(t,n){switch(t){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":il.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":al.delete(n.pointerId)}}function rl(t,n,a,r,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Je(n),n!==null&&Xv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function bM(t,n,a,r,l){switch(n){case"focusin":return Qa=rl(Qa,t,n,a,r,l),!0;case"dragenter":return Ja=rl(Ja,t,n,a,r,l),!0;case"mouseover":return $a=rl($a,t,n,a,r,l),!0;case"pointerover":var u=l.pointerId;return il.set(u,rl(il.get(u)||null,t,n,a,r,l)),!0;case"gotpointercapture":return u=l.pointerId,al.set(u,rl(al.get(u)||null,t,n,a,r,l)),!0}return!1}function Zv(t){var n=Yt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){qv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){qv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=rd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Vu=r,a.target.dispatchEvent(r),Vu=null}else return n=Je(a),n!==null&&Xv(n),t.blockedOn=a,!1;n.shift()}return!0}function Kv(t,n,a){Xc(t)&&a.delete(n)}function TM(){od=!1,Qa!==null&&Xc(Qa)&&(Qa=null),Ja!==null&&Xc(Ja)&&(Ja=null),$a!==null&&Xc($a)&&($a=null),il.forEach(Kv),al.forEach(Kv)}function qc(t,n){t.blockedOn===n&&(t.blockedOn=null,od||(od=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,TM)))}var Yc=null;function Qv(t){Yc!==t&&(Yc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yc===t&&(Yc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(sd(r||a)===null)continue;break}var u=Je(a);u!==null&&(t.splice(n,3),n-=3,Vf(u,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Bs(t){function n(I){return qc(I,t)}Qa!==null&&qc(Qa,t),Ja!==null&&qc(Ja,t),$a!==null&&qc($a,t),il.forEach(n),al.forEach(n);for(var a=0;a<tr.length;a++){var r=tr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<tr.length&&(a=tr[0],a.blockedOn===null);)Zv(a),a.blockedOn===null&&tr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],u=a[r+1],g=l[Ut]||null;if(typeof u=="function")g||Qv(a);else if(g){var E=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Ut]||null)E=g.formAction;else if(sd(l)!==null)continue}else E=g.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),Qv(a)}}}function Jv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ld(t){this._internalRoot=t}Wc.prototype.render=ld.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=si();kv(a,r,t,n,null,null)},Wc.prototype.unmount=ld.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;kv(t.current,2,null,t,null,null),Uc(),n[$t]=null}};function Wc(t){this._internalRoot=t}Wc.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<tr.length&&n!==0&&n<tr[a].priority;a++);tr.splice(a,0,t),a===0&&Zv(t)}};var $v=e.version;if($v!=="19.3.1")throw Error(s(527,$v,"19.3.1"));It.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var AM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zc.isDisabled&&Zc.supportsFiber)try{Te=Zc.inject(AM),Ze=Zc}catch{}}return ol.createRoot=function(t,n){if(!c(t))throw Error(s(299));var a=!1,r="",l=V0,u=k0,g=j0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Gv(t,1,!1,null,null,a,r,null,l,u,g,Jv),t[$t]=n.current,Ih(t),new ld(n)},ol.hydrateRoot=function(t,n,a){if(!c(t))throw Error(s(299));var r=!1,l="",u=V0,g=k0,E=j0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Gv(t,1,!0,n,a??null,r,l,I,u,g,E,Jv),n.context=Vv(null),a=n.current,r=si(),r=lt(r),l=Ia(r),l.callback=null,Fa(a,l,r),a=r,n.current.lanes=a,gr(n,a),Xi(n),t[$t]=n.current,Ih(t),new Wc(n)},ol.version="19.3.1",ol}var c_;function IM(){if(c_)return fd.exports;c_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fd.exports=BM(),fd.exports}var FM=IM();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),GM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),u_=o=>{const e=GM(o);return e.charAt(0).toUpperCase()+e.slice(1)},ux=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),VM=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var kM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=Wt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:d,...h},p)=>Wt.createElement("svg",{ref:p,...kM,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:ux("lucide",c),...!f&&!VM(h)&&{"aria-hidden":"true"},...h},[...d.map(([v,x])=>Wt.createElement(v,x)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=(o,e)=>{const i=Wt.forwardRef(({className:s,...c},f)=>Wt.createElement(jM,{ref:f,iconNode:e,className:ux(`lucide-${HM(u_(o))}`,`lucide-${o}`,s),...c}));return i.displayName=u_(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],qM=rn("arrow-up",XM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]],WM=rn("battery",YM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],KM=rn("chevron-down",ZM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],fx=rn("chevron-left",QM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],$M=rn("chevron-right",JM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",key:"1yo7s0"}],["path",{d:"m12 9 6 6",key:"anjzzh"}],["path",{d:"m18 9-6 6",key:"1fp51s"}]],e1=rn("delete",t1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],i1=rn("eye-off",n1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],r1=rn("eye",a1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],hx=rn("heart",s1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],l1=rn("lock",o1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]],u1=rn("move",c1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],h1=rn("pause",f1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],p1=rn("phone",d1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],g1=rn("play",m1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],dx=rn("rotate-ccw",v1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],px=rn("sparkles",_1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],y1=rn("video",x1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],M1=rn("volume-2",S1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],b1=rn("wifi",E1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],A1=rn("x",T1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],w1=rn("zoom-in",R1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],N1=rn("zoom-out",C1),ve={firstMeetPasscode:"230624",recipientName:"Sweety",previousAge:19,newAge:20,heroDescription:"Wishing you a day filled with warmth, laughter, and unforgettable memories, Sweety. Every single moment with you is a treasure I hold close to my heart. Hover over the memories to bring them to color.",music:{title:"Hey Shona",artist:"For My Sweety ♥",audioUrl:"/music.mp3",coverPhoto:"/photos/photo-1.jpg"},photos:[{src:"/photos/photo-1.jpg",caption:"Cute ❤️",tag:"Sweetheart"},{src:"/photos/photo-2.jpg",caption:"Cutie 🌷",tag:"Gorgeous"},{src:"/photos/photo-3.jpg",caption:"My Love 💕",tag:"Forever"},{src:"/photos/photo-4.jpg",caption:"Dream Girl ✨",tag:"Radiant"},{src:"/photos/photo-5.jpg",caption:"Sunshine 😊",tag:"Golden Glow"},{src:"/photos/photo-6.jpg",caption:"Beautiful 🌸",tag:"My World"},{src:"/photos/photo-7.jpg",caption:"Precious 💖",tag:"Pure Magic"},{src:"/photos/photo-8.jpg",caption:"Angel 🦋",tag:"Adored"},{src:"/photos/photo-9.jpg",caption:"My Heart 💘",tag:"Always"},{src:"/photos/photo-10.jpg",caption:"Princess 👑",tag:"Lovely"},{src:"/photos/photo-11.jpg",caption:"Starlight 🌟",tag:"Dreamy"},{src:"/photos/photo-12.jpg",caption:"Sweetest 🍓",tag:"Joyful"},{src:"/photos/photo-13.jpg",caption:"Soulmate 💫",tag:"Beloved"},{src:"/photos/photo-14.jpg",caption:"Best Smile 😊",tag:"Happiness"},{src:"/photos/photo-15.jpg",caption:"Moonlight 🌙",tag:"Serene"},{src:"/photos/photo-16.jpg",caption:"Special ✨",tag:"Cherished"},{src:"/photos/photo-17.jpg",caption:"Mine ❤️",tag:"Sweety"}],polaroids:[{id:1,photoIndex:0,caption:"Cute ❤️",x:7,y:10,rotate:-7},{id:2,photoIndex:1,caption:"Cutie 🌷",x:32,y:6,rotate:5},{id:3,photoIndex:2,caption:"My Love 💕",x:57,y:9,rotate:-4},{id:4,photoIndex:3,caption:"Dream Girl ✨",x:78,y:12,rotate:6},{id:5,photoIndex:4,caption:"Sunshine 😊",x:14,y:52,rotate:5},{id:6,photoIndex:5,caption:"Beautiful 🌸",x:39,y:50,rotate:-6},{id:7,photoIndex:6,caption:"Forever 💫",x:63,y:54,rotate:4},{id:8,photoIndex:7,caption:"Soulmate 💖",x:80,y:50,rotate:-5}],butterflies:[{id:1,x:24,y:28,color:"#f472b6",accent:"#fbcfe8",message:"Looks like you're really good at catching butterflies, Sweety... no wonder you caught my heart so easily. ❤️"},{id:2,x:50,y:36,color:"#a78bfa",accent:"#ddd6fe",message:"Every time you smile, the whole world feels softer, brighter, and infinitely happier. ✨"},{id:3,x:74,y:38,color:"#fb7185",accent:"#fecdd3",message:"You deserve every bit of love, magic, and joy on your 20th birthday and every day after. 🌸"},{id:4,x:28,y:74,color:"#60a5fa",accent:"#bfdbfe",message:"No matter how many birthdays pass, you will always be my favorite person in every room. 💕"},{id:5,x:55,y:78,color:"#fbbf24",accent:"#fde68a",message:"Here is to another year of laughing together, dreaming big, and making memories. 🥂"}],chat:{contactName:"My Love ❤️",statusText:"iMessage • online now",avatar:"/photos/photo-1.jpg",timestamp:"TODAY 8:04 PM",incomingNote:"Today's my day ✨",messages:["Happpyyyyyy birthday Sweetyyy 💛","To meri love aaj tmhara bday hai, so ye wala toh bilkul special banana chahta hu ❤️","Thank you for bringing endless warmth, smiles, and magic into my life every single day ✨","I love you forever and always! Happy 20th Birthday my Sweety 🎂💖"]}};function D1({onUnlock:o}){const[e,i]=Wt.useState(["","","","","",""]),[s,c]=Wt.useState(!1),[f,d]=Wt.useState(""),[h,p]=Wt.useState(!1),[v,x]=Wt.useState(!1),m=Wt.useRef([]),_=Wt.useRef(null);Wt.useEffect(()=>{const O=_.current;if(!O)return;const z=O.getContext("2d"),D=Math.min(window.devicePixelRatio||1,2),G=()=>{O.width=O.offsetWidth*D,O.height=O.offsetHeight*D,z.setTransform(D,0,0,D,0,0)};G();const H=()=>O.offsetWidth,B=()=>O.offsetHeight,k=new Image;k.src="/images/rose-petal.png";const L=new Image;L.src="/images/rose-leaf.png";const C=Array.from({length:34},(ct,F)=>{const A=F%3===0;return{isLeaf:A,x:Math.random()*H(),y:Math.random()*B()*-1.1-30,size:A?Math.random()*22+26:Math.random()*20+22,vy:Math.random()*1.15+.85,vx:(Math.random()-.5)*.7,rot:Math.random()*Math.PI*2,vRot:(Math.random()-.5)*.025,flutterPhase:Math.random()*Math.PI*2,flutterSpeed:Math.random()*.03+.015,alpha:Math.random()*.28+.72}});for(let ct=0;ct<14;ct++)C[ct].y=Math.random()*B()*.85;let V,at=0;const et=()=>{at+=.016,z.clearRect(0,0,H(),B());for(let ct=0;ct<C.length;ct++){const F=C[ct];F.y+=F.vy,F.x+=F.vx+Math.sin(at*1.4+F.flutterPhase)*.55,F.rot+=F.vRot,F.flutterPhase+=F.flutterSpeed,F.y>B()+50&&(F.y=-45,F.x=Math.random()*H()),F.x<-50&&(F.x=H()+40),F.x>H()+50&&(F.x=-40);const A=F.isLeaf?L:k;if(!A.complete||A.naturalWidth===0)continue;const Z=A.naturalHeight/A.naturalWidth,Y=F.size,vt=F.size*Z,yt=.55+Math.abs(Math.cos(F.flutterPhase))*.45;z.save(),z.translate(F.x,F.y),z.rotate(F.rot),z.scale(1,yt),z.globalAlpha=F.alpha,z.drawImage(A,-Y/2,-vt/2,Y,vt),z.restore()}V=requestAnimationFrame(et)};return V=requestAnimationFrame(et),window.addEventListener("resize",G),()=>{cancelAnimationFrame(V),window.removeEventListener("resize",G)}},[]),Wt.useEffect(()=>{var O;(O=m.current[0])==null||O.focus()},[]);const M=O=>{const z=O.join("");z.length<6||(z===ve.firstMeetPasscode?(d(""),x(!0),setTimeout(()=>{o()},450)):(p(!0),d("That date does not match our special day ❤️"),setTimeout(()=>{var D;p(!1),i(["","","","","",""]),(D=m.current[0])==null||D.focus()},600)))},b=(O,z)=>{var H,B;const D=z.replace(/\D/g,"");if(!D){const k=[...e];k[O]="",i(k);return}if(D.length>1){const k=D.slice(0,6).split(""),L=["","","","","",""];k.forEach((C,V)=>L[V]=C),i(L),d(""),k.length===6?M(L):(H=m.current[k.length])==null||H.focus();return}const G=[...e];G[O]=D,i(G),d(""),O<5?(B=m.current[O+1])==null||B.focus():M(G)},R=(O,z)=>{var D;z.key==="Backspace"&&!e[O]&&O>0&&((D=m.current[O-1])==null||D.focus())},S=O=>{var G;const z=e.findIndex(H=>H==="");if(z===-1)return;const D=[...e];D[z]=String(O),i(D),d(""),z===5?M(D):(G=m.current[z+1])==null||G.focus()},y=()=>{var D;let O=-1;for(let G=5;G>=0;G--)if(e[G]!==""){O=G;break}if(O===-1)return;const z=[...e];z[O]="",i(z),(D=m.current[O])==null||D.focus()};return U.jsxs("div",{className:`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0a0407] px-4 transition-all duration-500 ${v?"opacity-0 scale-105 pointer-events-none":"opacity-100 scale-100"}`,style:{backgroundImage:"radial-gradient(circle at 50% 42%, rgba(159, 18, 57, 0.25), rgba(15, 5, 10, 0.96) 70%)"},children:[U.jsx("canvas",{ref:_,className:"pointer-events-none absolute inset-0 w-full h-full z-0"}),U.jsxs("div",{className:`relative z-10 w-full max-w-md rounded-3xl bg-zinc-950/75 backdrop-blur-xl border border-rose-300/20 p-6 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-transform ${h?"animate-[shake_0.45s_ease-in-out]":""}`,children:[U.jsx("div",{className:"mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500/25 to-amber-400/20 border border-rose-400/30 flex items-center justify-center mb-4 shadow-inner",children:U.jsx(l1,{className:"w-5 h-5 text-rose-300"})}),U.jsxs("p",{className:"font-calligraphy text-3xl sm:text-4xl text-rose-200 leading-none",children:["For ",ve.recipientName]}),U.jsx("h1",{className:"mt-2 text-lg sm:text-xl font-bold tracking-tight text-white",children:"Enter First Meet Date"}),U.jsxs("p",{className:"mt-1.5 text-xs sm:text-sm text-zinc-400",children:["6-digit password: our first meet date ",U.jsx("span",{className:"text-rose-300/90",children:"(DDMMYY)"})]}),U.jsx("div",{className:"mt-6 flex items-center justify-center gap-2 sm:gap-2.5",children:e.map((O,z)=>U.jsx("input",{ref:D=>m.current[z]=D,type:s?"text":"password",inputMode:"numeric",maxLength:6,value:O,onChange:D=>b(z,D.target.value),onKeyDown:D=>R(z,D),"aria-label":`Passcode digit ${z+1}`,className:`w-10 h-12 sm:w-12 sm:h-14 rounded-xl bg-white/8 border text-center text-lg sm:text-xl font-bold text-white focus:outline-none transition-all ${O?"border-rose-400 bg-rose-500/15 shadow-[0_0_16px_rgba(244,63,94,0.25)]":"border-white/15 focus:border-rose-300"}`},z))}),U.jsx("div",{className:"mt-3 flex items-center justify-center",children:U.jsxs("button",{type:"button",onClick:()=>c(O=>!O),className:"inline-flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-zinc-200 cursor-pointer",children:[s?U.jsx(i1,{className:"w-3.5 h-3.5"}):U.jsx(r1,{className:"w-3.5 h-3.5"}),s?"Hide digits":"Show digits"]})}),f&&U.jsx("p",{className:"mt-2.5 text-xs text-rose-400 font-medium",children:f}),U.jsxs("div",{className:"mt-5 grid grid-cols-3 gap-2 max-w-[240px] mx-auto",children:[[1,2,3,4,5,6,7,8,9].map(O=>U.jsx("button",{type:"button",onClick:()=>S(O),className:"h-10 rounded-xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/10 text-sm font-semibold text-white transition-all cursor-pointer",children:O},O)),U.jsx("div",{className:"h-10 flex items-center justify-center text-rose-400/70",children:U.jsx(hx,{className:"w-4 h-4 fill-current"})}),U.jsx("button",{type:"button",onClick:()=>S(0),className:"h-10 rounded-xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/10 text-sm font-semibold text-white transition-all cursor-pointer",children:"0"}),U.jsx("button",{type:"button",onClick:y,"aria-label":"Backspace",className:"h-10 rounded-xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer",children:U.jsx(e1,{className:"w-4 h-4"})})]})]})]})}const U1=[{color:"#ef4444",highlight:"#fecaca",left:"7%",size:70,dur:"6.8s",delay:"0s",sway:"22px"},{color:"#f59e0b",highlight:"#fef3c7",left:"19%",size:80,dur:"7.5s",delay:"0.4s",sway:"-18px"},{color:"#38bdf8",highlight:"#e0f2fe",left:"34%",size:66,dur:"6.3s",delay:"0.2s",sway:"26px"},{color:"#ec4899",highlight:"#fce7f3",left:"54%",size:76,dur:"7.1s",delay:"0.7s",sway:"-24px"},{color:"#10b981",highlight:"#d1fae5",left:"70%",size:68,dur:"6.6s",delay:"0.3s",sway:"20px"},{color:"#f97316",highlight:"#ffedd5",left:"84%",size:78,dur:"7.6s",delay:"0.6s",sway:"-22px"},{color:"#a855f7",highlight:"#f3e8ff",left:"92%",size:62,dur:"6.9s",delay:"0.9s",sway:"15px"}];function L1(o,e,i,s,c,f,d){o.save(),o.translate(e,i),o.rotate(d),o.globalAlpha=f,o.fillStyle=c,o.beginPath();const h=s*.5;o.moveTo(0,h*.35),o.bezierCurveTo(-h*.1,-h*.45,-h*1.15,-h*.25,-h*1.15,h*.4),o.bezierCurveTo(-h*1.15,h*.95,-h*.4,h*1.35,0,h*1.65),o.bezierCurveTo(h*.4,h*1.35,h*1.15,h*.95,h*1.15,h*.4),o.bezierCurveTo(h*1.15,-h*.25,h*.1,-h*.45,0,h*.35),o.closePath(),o.fill(),o.restore()}function O1({onScrollNext:o}){const[e,i]=Wt.useState(!1),[s,c]=Wt.useState("before"),f=Wt.useRef(null);Wt.useEffect(()=>{const h=setTimeout(()=>i(!0),550);return()=>clearTimeout(h)},[]),Wt.useEffect(()=>{const h=f.current;if(!h)return;const p=h.getContext("2d");let v;const x=Math.min(window.devicePixelRatio||1,2),m=()=>{h.width=h.offsetWidth*x,h.height=h.offsetHeight*x,p.setTransform(x,0,0,x,0,0)};m();const _=()=>h.offsetWidth,M=()=>h.offsetHeight,b=[],R=[],S=[],y=[],O=[],z=[],D=[],G=["#fb7185","#f43f5e","#ec4899","#ef4444","#fda4af"],H=["#fbbf24","#fb7185","#f59e0b","#fef08a","#f43f5e","#fde68a"],B=(at,et)=>{const F=H[Math.floor(Math.random()*H.length)];for(let A=0;A<44;A++){const Z=A/44*Math.PI*2+(Math.random()-.5)*.15,Y=Math.random()*4.2+1.8;z.push({x:at,y:et,px:at,py:et,vx:Math.cos(Z)*Y,vy:Math.sin(Z)*Y,color:Math.random()<.7?F:"#ffffff",life:1,decay:Math.random()*.016+.014})}},k=()=>{const at=_()*(.14+Math.random()*.72);O.push({x:at,y:M()+10,targetY:M()*(.14+Math.random()*.34),vx:(Math.random()-.5)*1.4,vy:-(Math.random()*4.5+8.5),color:H[Math.floor(Math.random()*H.length)]})};let L=0;if(s==="before"&&(setTimeout(()=>k(),700),setTimeout(()=>k(),1250)),s==="celebrating"){k(),setTimeout(()=>k(),320),setTimeout(()=>k(),680),setTimeout(()=>k(),1100),setTimeout(()=>k(),1650);for(let at=0;at<34;at++)D.push({x:Math.random()*_(),y:Math.random()*M()*-1.1,vy:Math.random()*1.35+.85,vx:(Math.random()-.5)*.55,size:Math.random()*13+10,rot:(Math.random()-.5)*.45,swaySeed:Math.random()*10,color:G[Math.floor(Math.random()*G.length)],alpha:Math.random()*.38+.55})}if(s==="burning"){const at=document.createElement("canvas");at.width=_(),at.height=M();const et=at.getContext("2d"),ct=Math.max(120,Math.min(256,_()*.24));et.fillStyle="#ffffff",et.font=`800 ${ct}px Inter, -apple-system, sans-serif`,et.textAlign="center",et.textBaseline="middle",et.fillText(String(ve.previousAge),_()/2,M()/2);const F=et.getImageData(0,0,at.width,at.height).data,A=Math.max(3,Math.round(ct/56));let Z=at.height,Y=0;const vt=[];for(let bt=0;bt<at.height;bt+=A)for(let Ht=0;Ht<at.width;Ht+=A)F[(bt*at.width+Ht)*4+3]>110&&(bt<Z&&(Z=bt),bt>Y&&(Y=bt),vt.push({x:Ht,y:bt}));const yt=Math.max(1,Y-Z);for(let bt=0;bt<vt.length;bt++){const Ht=vt[bt],se=1-(Ht.y-Z)/yt,N=Math.sin(Ht.x*.045)*.12+Math.cos(Ht.y*.05)*.07+(Math.random()-.5)*.14;b.push({x:Ht.x,y:Ht.y,vx:(Math.random()-.5)*.6,vy:-Math.random()*.8-.4,size:A*.95,burnAt:Math.max(.02,Math.min(.98,se*.86+.05+N)),ignited:!1,emberLife:1,seed:Math.random()*100})}}const C=performance.now(),V=at=>{const et=(at-C)/1e3;p.clearRect(0,0,_(),M()),(s==="before"||s==="celebrating")&&(L++,L%(s==="celebrating"?115:190)===0&&k()),p.save(),p.globalCompositeOperation="lighter";for(let ct=O.length-1;ct>=0;ct--){const F=O[ct];F.x+=F.vx,F.y+=F.vy,F.vy+=.09,p.fillStyle=F.color,p.beginPath(),p.arc(F.x,F.y,2.5,0,Math.PI*2),p.fill(),(F.y<=F.targetY||F.vy>=-1.2)&&(B(F.x,F.y),O.splice(ct,1))}for(let ct=z.length-1;ct>=0;ct--){const F=z[ct];if(F.px=F.x,F.py=F.y,F.x+=F.vx,F.y+=F.vy,F.vx*=.975,F.vy=F.vy*.975+.045,F.life-=F.decay,F.life<=0){z.splice(ct,1);continue}p.strokeStyle=F.color,p.globalAlpha=F.life,p.lineWidth=1.8,p.beginPath(),p.moveTo(F.px,F.py),p.lineTo(F.x,F.y),p.stroke()}if(p.restore(),s==="burning"){const ct=Math.min(1.35,et/1.65);for(let F=0;F<b.length;F++){const A=b[F];if(!A.ignited)if(ct>=A.burnAt)A.ignited=!0,Math.random()<.22&&R.push({x:A.x+(Math.random()-.5)*10,y:A.y+(Math.random()-.5)*6,vx:(Math.random()-.5)*1.1,vy:-Math.random()*3.8-1.8,radius:Math.random()*18+10,life:1,decay:Math.random()*.028+.022,seed:Math.random()*10}),Math.random()<.06&&S.push({x:A.x,y:A.y-6,vx:(Math.random()-.5)*.9,vy:-Math.random()*1.7-.8,radius:Math.random()*20+14,alpha:.24,decay:.0055}),Math.random()<.08&&y.push({x:A.x,y:A.y,vx:(Math.random()-.5)*2.8,vy:-Math.random()*5.2-2.2,life:1,decay:Math.random()*.02+.015});else{const Z=A.burnAt-ct;p.fillStyle=Z<.07?"#ffedd5":"#ffffff",p.fillRect(A.x-A.size/2,A.y-A.size/2,A.size+.4,A.size+.4);continue}if(A.emberLife>0){const Z=Math.sin(et*5.5+A.seed)*.22;if(A.vx+=Z*.25,A.vy-=.055,A.x+=A.vx,A.y+=A.vy,A.emberLife-=.016+Math.random()*.008,A.emberLife>0){A.emberLife>.68?p.fillStyle=`rgba(255, 224, 110, ${A.emberLife})`:A.emberLife>.35?p.fillStyle=`rgba(255, 92, 18, ${A.emberLife*.95})`:p.fillStyle=`rgba(120, 100, 95, ${A.emberLife*1.1})`;const Y=A.size*(.45+A.emberLife*.65);p.fillRect(A.x,A.y,Y,Y)}}}for(let F=S.length-1;F>=0;F--){const A=S[F];if(A.x+=A.vx+Math.sin(et*2+F)*.3,A.y+=A.vy,A.radius+=.35,A.alpha-=A.decay,A.alpha<=0){S.splice(F,1);continue}const Z=p.createRadialGradient(A.x,A.y,0,A.x,A.y,A.radius);Z.addColorStop(0,`rgba(90, 75, 70, ${A.alpha})`),Z.addColorStop(1,"rgba(30, 25, 25, 0)"),p.fillStyle=Z,p.beginPath(),p.arc(A.x,A.y,A.radius,0,Math.PI*2),p.fill()}p.save(),p.globalCompositeOperation="lighter";for(let F=R.length-1;F>=0;F--){const A=R[F];if(A.x+=A.vx+Math.sin(et*9+A.seed)*.65,A.y+=A.vy,A.vy-=.05,A.life-=A.decay,A.radius*=.975,A.life<=0||A.radius<1){R.splice(F,1);continue}const Z=p.createRadialGradient(A.x,A.y,0,A.x,A.y,A.radius);Z.addColorStop(0,`rgba(255, 250, 210, ${A.life*.95})`),Z.addColorStop(.32,`rgba(255, 165, 20, ${A.life*.78})`),Z.addColorStop(.68,`rgba(225, 45, 5, ${A.life*.45})`),Z.addColorStop(1,"rgba(120, 0, 0, 0)"),p.fillStyle=Z,p.beginPath(),p.ellipse(A.x,A.y,A.radius*.75,A.radius*1.28,0,0,Math.PI*2),p.fill()}for(let F=y.length-1;F>=0;F--){const A=y[F];if(A.x+=A.vx,A.y+=A.vy,A.vy+=.04,A.life-=A.decay,A.life<=0){y.splice(F,1);continue}p.fillStyle=`rgba(255, 220, 120, ${A.life})`,p.beginPath(),p.arc(A.x,A.y,1.8,0,Math.PI*2),p.fill()}p.restore()}if(s==="celebrating")for(let ct=0;ct<D.length;ct++){const F=D[ct];F.y+=F.vy,F.x+=F.vx+Math.sin(et*1.5+F.swaySeed)*.35,F.y>M()+30&&(F.y=-25,F.x=Math.random()*_()),L1(p,F.x,F.y,F.size,F.color,F.alpha,F.rot)}v=requestAnimationFrame(V)};return v=requestAnimationFrame(V),window.addEventListener("resize",m),()=>{cancelAnimationFrame(v),window.removeEventListener("resize",m)}},[s]);const d=()=>{s==="before"&&(c("burning"),setTimeout(()=>{c("celebrating")},2450))};return U.jsxs("section",{className:"relative min-h-screen w-full overflow-hidden bg-[#050508] flex flex-col items-center justify-center select-none",children:[U.jsx("div",{className:"pointer-events-none absolute inset-0 transition-all duration-1000",style:{background:s==="burning"?"radial-gradient(circle at 50% 48%, rgba(255, 115, 29, 0.28), rgba(220, 38, 38, 0.14) 36%, transparent 72%)":"radial-gradient(ellipse at 50% 35%, rgba(255, 255, 255, 0.08), transparent 65%)"}}),U.jsx("canvas",{ref:f,className:"pointer-events-none absolute inset-0 w-full h-full z-20"}),s==="celebrating"&&U.jsx("div",{className:"pointer-events-none absolute inset-0 z-10 overflow-hidden",children:U1.map((h,p)=>U.jsx("div",{className:"absolute animate-balloon",style:{left:h.left,"--dur":h.dur,"--delay":h.delay,"--sway":h.sway},children:U.jsxs("svg",{width:h.size,height:h.size*1.48,viewBox:"0 0 80 122",fill:"none",children:[U.jsx("defs",{children:U.jsxs("radialGradient",{id:`bal-${p}`,cx:"32%",cy:"28%",r:"70%",children:[U.jsx("stop",{offset:"0%",stopColor:h.highlight,stopOpacity:"0.95"}),U.jsx("stop",{offset:"32%",stopColor:h.color,stopOpacity:"1"}),U.jsx("stop",{offset:"88%",stopColor:h.color,stopOpacity:"0.88"}),U.jsx("stop",{offset:"100%",stopColor:"#09090b",stopOpacity:"0.45"})]})}),U.jsx("ellipse",{cx:"40",cy:"42",rx:"31",ry:"38",fill:`url(#bal-${p})`}),U.jsx("ellipse",{cx:"28",cy:"26",rx:"6",ry:"12",transform:"rotate(-22 28 26)",fill:"rgba(255,255,255,0.45)"}),U.jsx("polygon",{points:"36,79 44,79 40,86",fill:h.color}),U.jsx("path",{d:"M40 86 Q 34 98 42 108 T 38 122",stroke:"rgba(255,255,255,0.4)",strokeWidth:"1.4",fill:"none"})]})},p))}),U.jsxs("div",{className:"relative z-20 flex flex-col items-center justify-center text-center px-4",children:[s==="before"&&U.jsxs("button",{type:"button",onClick:d,className:"group relative cursor-pointer focus:outline-none",title:`Click to ignite ${ve.previousAge} and reveal ${ve.newAge}!`,children:[U.jsx("span",{className:"block font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:scale-105",style:{fontSize:"clamp(7.5rem, 24vw, 16rem)",lineHeight:.95,textShadow:"0 0 42px rgba(255,255,255,0.55), 0 0 95px rgba(255,255,255,0.18)"},children:ve.previousAge}),U.jsxs("span",{className:"mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm tracking-widest uppercase text-zinc-300 group-hover:text-amber-300 group-hover:border-amber-300/40 transition-colors",children:[U.jsx(px,{className:"w-3.5 h-3.5 text-amber-300"}),"Click the ",ve.previousAge," to light the fire"]})]}),s==="burning"&&U.jsx("div",{className:"h-[240px] flex items-end justify-center pointer-events-none",children:U.jsx("span",{className:"text-xs tracking-[0.28em] uppercase text-amber-300/75 animate-pulse",children:"Making a wish..."})}),s==="celebrating"&&U.jsxs("div",{className:"relative flex flex-col items-center animate-[fadeInScale_0.85s_ease-out]",children:[U.jsx("span",{className:"block font-extrabold tracking-tight text-white",style:{fontSize:"clamp(7.5rem, 23vw, 15rem)",lineHeight:.9,textShadow:"0 0 48px rgba(255,255,255,0.7), 0 0 110px rgba(244,114,182,0.35)"},children:ve.newAge}),U.jsxs("div",{className:"mt-3 sm:mt-4 flex flex-col items-center",children:[U.jsx("span",{className:"font-calligraphy bg-gradient-to-r from-amber-200 via-pink-200 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(244,114,182,0.45)]",style:{fontSize:"clamp(3.2rem, 8.5vw, 6.2rem)",lineHeight:1.05},children:"Happy Birthday"}),U.jsxs("div",{className:"mt-1 flex items-center gap-3 text-amber-200/80",children:[U.jsx("span",{className:"h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-amber-300/80"}),U.jsx("span",{className:"font-serif-display italic text-sm sm:text-lg tracking-wider text-rose-200",children:ve.recipientName}),U.jsx("span",{className:"h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-300/80"})]})]}),U.jsxs("button",{type:"button",onClick:o,className:"mt-10 inline-flex flex-col items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer",children:[U.jsx("span",{className:"text-xs tracking-[0.22em] uppercase",children:"Scroll to explore"}),U.jsx(KM,{className:"w-5 h-5 animate-bounce text-amber-300"})]})]})]}),U.jsx("div",{onClick:()=>i(!0),className:`curtain-pleats absolute top-0 left-0 h-full w-1/2 z-30 transition-transform duration-[1500ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${e?"-translate-x-[103%]":"translate-x-0 cursor-pointer"}`}),U.jsx("div",{onClick:()=>i(!0),className:`curtain-pleats absolute top-0 right-0 h-full w-1/2 z-30 transition-transform duration-[1500ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${e?"translate-x-[103%]":"translate-x-0 cursor-pointer"}`})]})}const z1=[{x:-120,y:540},{x:-40,y:515},{x:180,y:485},{x:430,y:445},{x:645,y:375},{x:750,y:245},{x:690,y:120},{x:545,y:125},{x:485,y:270},{x:565,y:425},{x:820,y:455},{x:1090,y:405},{x:1280,y:365},{x:1380,y:345}];function P1(o,e,i,s,c){const f=c*c,d=f*c;return{x:.5*(2*e.x+(-o.x+i.x)*c+(2*o.x-5*e.x+4*i.x-s.x)*f+(-o.x+3*e.x-3*i.x+s.x)*d),y:.5*(2*e.y+(-o.y+i.y)*c+(2*o.y-5*e.y+4*i.y-s.y)*f+(-o.y+3*e.y-3*i.y+s.y)*d)}}function B1(o,e=32){const i=[];for(let c=1;c<o.length-2;c++)for(let f=0;f<e;f++){const d=f/e;i.push(P1(o[c-1],o[c],o[c+1],o[c+2],d))}i.push(o[o.length-2]);const s=[0];for(let c=1;c<i.length;c++){const f=i[c].x-i[c-1].x,d=i[c].y-i[c-1].y;s.push(s[c-1]+Math.hypot(f,d))}return{dense:i,cumulative:s,totalLength:s[s.length-1]}}function I1(o,e){const{dense:i,cumulative:s,totalLength:c}=o,f=(e%c+c)%c;let d=0,h=s.length-1;for(;d<h-1;){const R=d+h>>1;s[R]<=f?d=R:h=R}const p=s[h]-s[d]||1,v=(f-s[d])/p,x=i[d],m=i[h],_=x.x+(m.x-x.x)*v,M=x.y+(m.y-x.y)*v,b=Math.atan2(m.y-x.y,m.x-x.x)*180/Math.PI;return{x:_,y:M,angle:b}}const ll=28;function F1(){const o=Wt.useMemo(()=>B1(z1,32),[]),e=Wt.useRef(null),i=Wt.useRef([]),s=Wt.useRef([]),c=Wt.useRef(null),[f,d]=Wt.useState(null);return Wt.useEffect(()=>{let h=0,p=34;const v=new Float32Array(ll),x=o.totalLength/ll;let m=performance.now(),_;const M=b=>{const R=Math.min(.05,(b-m)/1e3);m=b;const S=c.current;p+=((S!==null?0:34)-p)*.08,h=(h+R*p)%o.totalLength;const O=e.current,z=O?O.clientWidth:1200,D=O?O.clientHeight:640;for(let G=0;G<ll;G++){const H=i.current[G],B=s.current[G];if(!H||!B)continue;const k=(G*x+h)%o.totalLength,{x:L,y:C,angle:V}=I1(o,k);let at=0;if(S!==null){const se=Math.min(Math.abs(G-S),ll-Math.abs(G-S));se===0?at=1:se===1?at=.55:se===2&&(at=.25)}v[G]+=(at-v[G])*.14;const et=v[G],ct=L/1200*z,F=C/640*D,A=S===G,Z=A?1+et*.52:1+et*.12,Y=A?V*(1-et):V,vt=L<-40||L>1240?0:1;H.style.transform=`translate3d(${ct}px, ${F}px, 0) translate(-50%, -50%) rotate(${Y}deg) scale(${Z})`,H.style.zIndex=A?"40":et>.2?"25":"10",H.style.opacity=String(vt);const yt=Math.round((1-et)*100),bt=1+et*.18,Ht=1.06-et*.04;B.style.filter=`grayscale(${yt}%) saturate(${bt}) contrast(${Ht})`}_=requestAnimationFrame(M)};return _=requestAnimationFrame(M),()=>cancelAnimationFrame(_)},[o]),U.jsxs("section",{id:"ribbon-hero",className:"relative min-h-screen w-full overflow-hidden bg-[#faf8f5] text-zinc-900 flex flex-col justify-between py-14 sm:py-20",children:[U.jsx("div",{className:"relative z-30 max-w-7xl w-full mx-auto px-6 sm:px-12 pt-4",children:U.jsxs("div",{className:"max-w-md",children:[U.jsxs("h1",{className:"font-extrabold tracking-tight leading-[0.98] text-5xl sm:text-7xl text-zinc-900",children:[U.jsx("span",{className:"block",children:"Happy"}),U.jsx("span",{className:"block",children:"Birthday"}),U.jsx("span",{className:"block text-amber-500",children:ve.recipientName})]}),U.jsx("p",{className:"mt-5 text-sm sm:text-base text-zinc-500 leading-relaxed",children:ve.heroDescription})]})}),U.jsxs("div",{ref:e,className:"relative w-full h-[54vh] min-h-[380px] sm:min-h-[480px] mt-4 md:-mt-6 select-none",onMouseLeave:()=>{c.current=null,d(null)},children:[U.jsx("svg",{viewBox:"0 0 1200 640",className:"pointer-events-none absolute inset-0 w-full h-full opacity-20",preserveAspectRatio:"none",children:U.jsx("path",{d:`M ${o.dense.map(h=>`${h.x.toFixed(1)} ${h.y.toFixed(1)}`).join(" L ")}`,fill:"none",stroke:"#c8bfb2",strokeWidth:"2",strokeDasharray:"6 6"})}),Array.from({length:ll},(h,p)=>{const v=ve.photos,x=v.length>0?v[p%v.length]:null,m=x?x.caption:"Memory ✨";return U.jsx("div",{ref:_=>i.current[p]=_,onMouseEnter:()=>{c.current=p,d(m)},onMouseLeave:()=>{c.current===p&&(c.current=null,d(null))},className:"absolute top-0 left-0 cursor-pointer will-change-transform",children:U.jsxs("div",{className:"group relative w-14 h-16 sm:w-20 sm:h-24 p-1 sm:p-1.5 bg-white rounded-[3px] shadow-[0_8px_22px_rgba(0,0,0,0.16)] border border-stone-200/90 transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(0,0,0,0.3)]",children:[U.jsx("div",{className:"pointer-events-none absolute inset-0 rounded-[3px] bg-gradient-to-tr from-transparent via-white/10 to-white/30 opacity-60 z-10"}),x?U.jsx("img",{ref:_=>s.current[p]=_,src:x.src,alt:x.caption,className:"w-full h-full object-cover rounded-[1px]",draggable:!1}):U.jsx("div",{ref:_=>s.current[p]=_,className:"w-full h-full rounded-[1px] bg-gradient-to-br from-rose-300 via-pink-200 to-amber-200 flex items-center justify-center text-rose-600/80 text-sm sm:text-base select-none",children:"♥"})]})},p)})]}),U.jsx("div",{className:"relative z-20 text-center text-xs text-zinc-500 tracking-wide h-5",children:f?U.jsx("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 text-amber-800 font-medium",children:f}):"Hover over any photo along the ribbon to bring it into color ✨"})]})}function H1(){return U.jsx("img",{src:"/images/butterfly.png",alt:"",className:"w-11 h-10 sm:w-14 sm:h-12 object-contain butterfly-img-flutter drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)] pointer-events-none select-none",draggable:!1})}function G1(){const o=Wt.useRef(null),[e,i]=Wt.useState(()=>ve.polaroids.map((M,b)=>({...M,z:b+1}))),[s,c]=Wt.useState(ve.polaroids.length+2),[f,d]=Wt.useState(null),h=Wt.useRef({dx:0,dy:0}),[p,v]=Wt.useState(null),x=(M,b)=>{M.preventDefault();const R=o.current;if(!R)return;const S=R.getBoundingClientRect(),y=b.x/100*S.width,O=b.y/100*S.height;h.current={dx:M.clientX-S.left-y,dy:M.clientY-S.top-O};const z=s+1;c(z),d(b.id),i(D=>D.map(G=>G.id===b.id?{...G,z}:G)),M.currentTarget.setPointerCapture(M.pointerId)},m=M=>{if(f===null)return;const b=o.current;if(!b)return;const R=b.getBoundingClientRect(),S=M.clientX-R.left-h.current.dx,y=M.clientY-R.top-h.current.dy,O=Math.max(2,Math.min(84,S/R.width*100)),z=Math.max(2,Math.min(76,y/R.height*100));i(D=>D.map(G=>G.id===f?{...G,x:O,y:z}:G))},_=()=>{d(null)};return U.jsxs("section",{id:"polaroid-board",className:"relative min-h-screen w-full bg-[#f2ebe1] text-zinc-900 py-14 px-4 sm:px-8 overflow-hidden select-none",children:[U.jsxs("div",{className:"max-w-6xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-xs font-semibold uppercase tracking-[0.2em] text-amber-700/80",children:"Memory Board"}),U.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-zinc-800",children:"Drag the Polaroids & Catch the Butterflies 🦋"})]}),U.jsx("span",{className:"text-xs px-3 py-1.5 rounded-full bg-white/80 border border-stone-300/80 text-stone-600 shadow-sm",children:"Tip: Click any butterfly for a secret note"})]}),U.jsxs("div",{ref:o,onPointerMove:m,onPointerUp:_,onPointerCancel:_,className:"relative max-w-6xl mx-auto h-[680px] sm:h-[740px] rounded-3xl border border-stone-300/70 bg-[#f6f0e8] shadow-[inset_0_2px_20px_rgba(120,90,60,0.08)] overflow-hidden touch-none",children:[e.map(M=>{const b=ve.photos,R=b.length>0?b[M.photoIndex%b.length]:null,S=f===M.id;return U.jsxs("div",{onPointerDown:y=>x(y,M),className:`absolute w-36 sm:w-48 bg-white p-2.5 pb-6 rounded-[3px] cursor-grab active:cursor-grabbing transition-shadow duration-200 ${S?"shadow-[0_26px_50px_rgba(0,0,0,0.28)] scale-[1.05]":"shadow-[0_10px_25px_rgba(0,0,0,0.14)] hover:shadow-[0_16px_32px_rgba(0,0,0,0.18)]"}`,style:{left:`${M.x}%`,top:`${M.y}%`,zIndex:M.z,transform:`rotate(${S?0:M.rotate}deg)`},children:[U.jsx("div",{className:"pointer-events-none absolute -top-3 -right-2.5 z-10","aria-hidden":"true",children:U.jsxs("svg",{width:"28",height:"28",viewBox:"0 0 32 32",className:"drop-shadow-[2px_4px_4px_rgba(0,0,0,0.35)]",children:[U.jsx("defs",{children:U.jsxs("radialGradient",{id:`pin-${M.id}`,cx:"35%",cy:"30%",r:"70%",children:[U.jsx("stop",{offset:"0%",stopColor:"#fca5a5"}),U.jsx("stop",{offset:"35%",stopColor:"#ef4444"}),U.jsx("stop",{offset:"100%",stopColor:"#991b1b"})]})}),U.jsx("path",{d:"M16 27s-9.5-5.8-12-11.5C2 10.8 5 5.5 9.8 5.5c2.7 0 4.9 1.6 6.2 3.5 1.3-1.9 3.5-3.5 6.2-3.5 4.8 0 7.8 5.3 5.8 10-2.5 5.7-12 11.5-12 11.5z",fill:`url(#pin-${M.id})`}),U.jsx("ellipse",{cx:"11",cy:"10.5",rx:"2.2",ry:"1.3",transform:"rotate(-25 11 10.5)",fill:"rgba(255,255,255,0.65)"})]})}),U.jsxs("div",{className:"relative w-full aspect-[4/4.4] bg-zinc-100 overflow-hidden shadow-inner",children:[R?U.jsx("img",{src:R.src,alt:M.caption,className:"w-full h-full object-cover pointer-events-none",draggable:!1}):U.jsx("div",{className:"w-full h-full bg-gradient-to-br from-rose-100 via-amber-50 to-pink-100 flex flex-col items-center justify-center gap-2 text-rose-400",children:U.jsx(hx,{className:"w-7 h-7 fill-rose-300/60"})}),U.jsx("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/25"})]}),U.jsx("p",{className:"mt-2.5 text-center font-handwriting text-lg sm:text-xl font-bold text-zinc-700 leading-none",children:M.caption})]},M.id)}),ve.butterflies.map((M,b)=>U.jsx("button",{type:"button",onClick:()=>v(M),className:"absolute z-40 butterfly-float cursor-pointer p-2 rounded-full hover:scale-125 transition-transform focus:outline-none",style:{left:`${M.x}%`,top:`${M.y}%`,animationDelay:`${b*.7}s`},"aria-label":"Catch butterfly to read secret message",children:U.jsx(H1,{})},M.id)),p&&U.jsx("div",{className:"absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4",onClick:()=>v(null),children:U.jsxs("div",{className:"relative max-w-sm w-full rounded-2xl bg-zinc-900/95 border border-white/15 p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-[fadeInScale_0.25s_ease-out]",onClick:M=>M.stopPropagation(),children:[U.jsxs("button",{type:"button",onClick:()=>v(null),className:"absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs text-zinc-300 hover:text-white transition-colors cursor-pointer",children:[U.jsx(A1,{className:"w-3.5 h-3.5"}),"Close"]}),U.jsxs("div",{className:"flex items-center gap-2 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-3",children:[U.jsx(px,{className:"w-4 h-4"}),"Butterfly Note"]}),U.jsx("p",{className:"text-base sm:text-lg leading-relaxed text-zinc-100 font-medium",children:p.message})]})})]})]})}function no({className:o=""}){return U.jsxs("svg",{viewBox:"0 0 180 180",fill:"none",className:`pointer-events-none absolute w-24 sm:w-32 h-24 sm:h-32 ${o}`,children:[U.jsx("path",{d:"M12 108 C36 86, 52 54, 96 22",stroke:"#d4af37",strokeWidth:"1.4"}),U.jsx("path",{d:"M24 142 C46 110, 74 96, 128 52",stroke:"#d4af37",strokeWidth:"1.1",opacity:"0.8"}),U.jsx("path",{d:"M52 24 C66 4, 92 6, 86 28 C72 34, 58 32, 52 24 Z",fill:"#d4af37",opacity:"0.35",stroke:"#e5c158",strokeWidth:"1"}),U.jsx("path",{d:"M18 68 C4 54, 16 32, 36 44 C38 58, 30 68, 18 68 Z",fill:"#d4af37",opacity:"0.3",stroke:"#e5c158",strokeWidth:"1"}),U.jsx("path",{d:"M98 14 C118 2, 138 14, 122 30 C110 30, 102 22, 98 14 Z",fill:"#d4af37",opacity:"0.32",stroke:"#e5c158",strokeWidth:"1"}),U.jsxs("g",{transform:"translate(46, 46)",children:[U.jsx("ellipse",{cx:"0",cy:"-22",rx:"13",ry:"20",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.3"}),U.jsx("ellipse",{cx:"21",cy:"-7",rx:"13",ry:"20",transform:"rotate(72 21 -7)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.3"}),U.jsx("ellipse",{cx:"13",cy:"18",rx:"13",ry:"20",transform:"rotate(144 13 18)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.3"}),U.jsx("ellipse",{cx:"-13",cy:"18",rx:"13",ry:"20",transform:"rotate(216 -13 18)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.3"}),U.jsx("ellipse",{cx:"-21",cy:"-7",rx:"13",ry:"20",transform:"rotate(288 -21 -7)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.3"}),U.jsx("circle",{cx:"0",cy:"0",r:"7",fill:"#d4af37"}),U.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"#fff7d6"})]}),U.jsxs("g",{transform:"translate(88, 18) scale(0.55)",children:[U.jsx("ellipse",{cx:"0",cy:"-20",rx:"12",ry:"18",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.4"}),U.jsx("ellipse",{cx:"19",cy:"-6",rx:"12",ry:"18",transform:"rotate(72 19 -6)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.4"}),U.jsx("ellipse",{cx:"12",cy:"16",rx:"12",ry:"18",transform:"rotate(144 12 16)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.4"}),U.jsx("ellipse",{cx:"-12",cy:"16",rx:"12",ry:"18",transform:"rotate(216 -12 16)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.4"}),U.jsx("ellipse",{cx:"-19",cy:"-6",rx:"12",ry:"18",transform:"rotate(288 -19 -6)",fill:"#f7eedc",stroke:"#c89d2e",strokeWidth:"1.4"}),U.jsx("circle",{cx:"0",cy:"0",r:"6",fill:"#d4af37"})]}),U.jsx("circle",{cx:"118",cy:"48",r:"2.2",fill:"#e5c158"}),U.jsx("circle",{cx:"138",cy:"30",r:"1.5",fill:"#e5c158",opacity:"0.85"}),U.jsx("circle",{cx:"102",cy:"68",r:"1.8",fill:"#e5c158",opacity:"0.7"}),U.jsx("circle",{cx:"52",cy:"112",r:"2",fill:"#e5c158",opacity:"0.75"}),U.jsx("circle",{cx:"30",cy:"126",r:"1.4",fill:"#e5c158",opacity:"0.6"})]})}function V1({side:o="right"}){const e=o==="right"?"right-3 sm:right-4":"left-3 sm:left-4",i=o==="right"?"right-5 sm:right-6":"left-5 sm:left-6";return U.jsxs(U.Fragment,{children:[U.jsx("div",{className:`pointer-events-none absolute top-4 bottom-4 ${e} w-[1px] bg-gradient-to-b from-transparent via-[#d4af37]/80 to-transparent`}),U.jsx("div",{className:`pointer-events-none absolute top-6 bottom-6 ${i} w-[2px] opacity-70`,style:{backgroundImage:"radial-gradient(#e5c158 1.2px, transparent 1.2px)",backgroundSize:"2px 10px"}})]})}function k1({count:o=12}){return U.jsx("div",{className:"pointer-events-none absolute left-0 top-0 bottom-0 -translate-x-1/2 w-9 z-40 flex flex-col justify-between py-5",children:Array.from({length:o}).map((e,i)=>U.jsxs("div",{className:"relative flex items-center justify-center h-4",children:[U.jsx("div",{className:"absolute left-0.5 w-2.5 h-2.5 rounded-full bg-zinc-950/90 shadow-inner"}),U.jsx("div",{className:"absolute right-0.5 w-2.5 h-2.5 rounded-full bg-zinc-950/90 shadow-inner"}),U.jsx("div",{className:"relative z-10 w-8 h-2 rounded-full bg-gradient-to-b from-[#fef3c7] via-[#d4af37] to-[#785912] shadow-[0_2px_5px_rgba(0,0,0,0.7)] border-t border-amber-100/80"})]},i))})}function qi({side:o,pageNumber:e,heading:i,quote:s,photoA:c,photoB:f,onClick:d}){const h=o==="left",p=h?"rounded-l-2xl border-r":"rounded-r-2xl border-l",v=h?"shadow-[inset_-14px_0_28px_rgba(0,0,0,0.45)]":"shadow-[inset_14px_0_28px_rgba(0,0,0,0.45)]";return U.jsxs("div",{onClick:d,className:`relative w-full h-full ${p} bg-[#1b2232] text-[#f5ecd9] p-4 sm:p-6 overflow-hidden cursor-pointer border-[#d4af37]/25 ${v} flex flex-col justify-between`,children:[U.jsx(no,{className:"-top-3 -left-3 opacity-85"}),U.jsx(no,{className:"-bottom-3 -right-3 rotate-180 opacity-85"}),U.jsx(V1,{side:o}),U.jsxs("div",{className:`relative z-10 flex items-center ${h?"justify-end":"justify-between"}`,children:[U.jsxs("span",{className:"text-[10px] tracking-[0.24em] uppercase text-[#d4af37]",children:["Page ",e]}),!h&&U.jsx("span",{className:"font-calligraphy text-lg text-[#e8c667]",children:ve.recipientName})]}),U.jsx("div",{className:"relative z-10 flex items-center justify-center gap-2 sm:gap-3 my-auto",children:c&&f?U.jsxs(U.Fragment,{children:[U.jsx("div",{className:"w-[46%] p-1 bg-[#121722] border border-[#d4af37]/75 shadow-[0_10px_24px_rgba(0,0,0,0.55)] -rotate-3",children:U.jsx("img",{src:c,alt:"",className:"w-full h-32 sm:h-40 object-cover"})}),U.jsx("div",{className:"w-[46%] p-1 bg-[#121722] border border-[#d4af37]/75 shadow-[0_10px_24px_rgba(0,0,0,0.55)] rotate-3 mt-5",children:U.jsx("img",{src:f,alt:"",className:"w-full h-32 sm:h-40 object-cover"})})]}):c?U.jsx("div",{className:"w-36 sm:w-44 p-1.5 bg-[#121722] border border-[#d4af37]/75 shadow-[0_12px_28px_rgba(0,0,0,0.55)] rotate-1",children:U.jsx("img",{src:c,alt:"",className:"w-full h-40 sm:h-48 object-cover"})}):U.jsx("div",{className:"w-36 sm:w-44 h-40 sm:h-48 p-1.5 bg-[#121722] border border-[#d4af37]/75 shadow-[0_12px_28px_rgba(0,0,0,0.55)] flex items-center justify-center",children:U.jsxs("div",{className:"w-full h-full border border-[#d4af37]/35 bg-gradient-to-br from-[#1b2232] via-[#232c42] to-[#141a28] flex flex-col items-center justify-center gap-2 text-[#e8c667]",children:[U.jsx("span",{className:"font-calligraphy text-3xl",children:ve.recipientName}),U.jsx("span",{className:"text-[10px] tracking-[0.22em] uppercase text-[#d4af37]/80",children:"♥ Keepsake ♥"})]})})}),U.jsxs("div",{className:"relative z-10 text-center px-2",children:[U.jsx("p",{className:"font-calligraphy text-2xl sm:text-3xl text-[#e8c667] leading-tight",children:i}),U.jsx("p",{className:"mt-1 font-serif-display italic text-[11px] sm:text-sm text-[#e6dcc8]/90 leading-snug",children:s})]})]})}function j1(){const[o,e]=Wt.useState(0),[i,s]=Wt.useState(null),c=ve.photos,f=m=>c.length>0?c[m%c.length].src:null,d=()=>{o>=6||(s(o),e(m=>m+1))},h=()=>{o<=0||(s(o-1),e(m=>m-1))},p=()=>{s(0),e(0)},v=o===0?"-translate-x-[25%]":o===6?"translate-x-[25%]":"translate-x-0",x=[{front:U.jsxs("div",{onClick:d,className:"relative w-full h-full rounded-r-2xl bg-[#1c2333] p-5 sm:p-7 overflow-hidden cursor-pointer border border-[#d4af37]/30 shadow-[inset_12px_0_28px_rgba(0,0,0,0.6)] flex flex-col items-center justify-between",children:[U.jsx("div",{className:"pointer-events-none absolute inset-0 opacity-25",style:{backgroundImage:"radial-gradient(#e5c158 1px, transparent 1px), radial-gradient(#fef3c7 0.8px, transparent 0.8px)",backgroundSize:"48px 48px, 72px 72px",backgroundPosition:"0 0, 22px 18px"}}),U.jsxs("div",{className:"relative z-10 text-[10px] tracking-[0.28em] uppercase text-[#e5c158]/80 mt-1",children:["Chapter ",ve.newAge," Keepsake"]}),U.jsxs("div",{className:"relative my-auto w-56 h-56 sm:w-68 sm:h-68 flex items-center justify-center",children:[U.jsx(no,{className:"-top-6 -left-6 rotate-0"}),U.jsx(no,{className:"-bottom-6 -right-6 rotate-180"}),U.jsx("div",{className:"absolute inset-4 border-[1.5px] border-[#d4af37] rotate-45 shadow-[0_0_25px_rgba(212,175,55,0.2)] bg-[#192030]/85"}),U.jsx("div",{className:"absolute inset-5 border border-[#e5c158]/55 rotate-[49deg]"}),U.jsxs("div",{className:"relative z-10 text-center px-4",children:[U.jsxs("p",{className:"font-calligraphy text-4xl sm:text-5xl text-[#e8c667] drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)] leading-none",children:["Happy ",ve.newAge,"th"]}),U.jsx("p",{className:"mt-1 font-calligraphy text-3xl sm:text-4xl text-[#f7eedc] leading-none",children:ve.recipientName}),U.jsxs("div",{className:"mt-2.5 flex items-center justify-center gap-2",children:[U.jsx("span",{className:"h-[1px] w-6 bg-[#d4af37]/70"}),U.jsx("span",{className:"text-[9px] tracking-[0.25em] uppercase text-[#d4af37]",children:"Memories"}),U.jsx("span",{className:"h-[1px] w-6 bg-[#d4af37]/70"})]})]})]}),U.jsx("div",{className:"relative z-10 text-center mb-1",children:U.jsx("p",{className:"font-serif-display italic text-sm sm:text-base text-[#f3e7cf]/90",children:"Click cover to open book →"})})]}),back:U.jsx(qi,{side:"left",pageNumber:"01",photoA:f(0),photoB:f(1),heading:"Golden Moments",quote:"Every moment with you feels like my favorite dream come true ✨",onClick:h})},{front:U.jsx(qi,{side:"right",pageNumber:"02",photoA:f(2),photoB:f(3),heading:"My Favorite Smile",quote:"Your smile lights up my whole world brighter than the sun ❤️",onClick:d}),back:U.jsx(qi,{side:"left",pageNumber:"03",photoA:f(4),photoB:f(5),heading:"Pure Magic",quote:"With you beside me, even the simplest days feel extraordinary 🌸",onClick:h})},{front:U.jsx(qi,{side:"right",pageNumber:"04",photoA:f(6),photoB:f(7),heading:"My Happy Place",quote:"You are the peace in my heart and my favorite person everywhere 💕",onClick:d}),back:U.jsx(qi,{side:"left",pageNumber:"05",photoA:f(8),photoB:f(9),heading:"Always & Forever",quote:"So lucky to love you more with every passing day 💖",onClick:h})},{front:U.jsx(qi,{side:"right",pageNumber:"06",photoA:f(10),photoB:f(11),heading:"Sweetest Memories",quote:"Every laugh and silly moment with you stays in my heart forever 🌷",onClick:d}),back:U.jsx(qi,{side:"left",pageNumber:"07",photoA:f(12),photoB:f(13),heading:"Endless Warmth",quote:"Thank you for bringing so much love and softness into my life ☀️",onClick:h})},{front:U.jsx(qi,{side:"right",pageNumber:"08",photoA:f(14),photoB:f(15),heading:"Starlight Glow",quote:"You shine brighter than every constellation in the night sky 🌙✨",onClick:d}),back:U.jsx(qi,{side:"left",pageNumber:"09",photoA:f(16),heading:"My Everything",quote:"Happy 20th Birthday Sweety — my forever heart & soul 🎂❤️",onClick:h})},{front:U.jsx(qi,{side:"right",pageNumber:"10",photoA:f(0),heading:"23 • 06 • 24",quote:"The day we first met, my whole life quietly became beautiful 💘",onClick:d}),back:U.jsxs("div",{onClick:p,className:"relative w-full h-full rounded-l-2xl bg-[#1c2333] text-[#f5ecd9] p-6 flex flex-col items-center justify-between text-center overflow-hidden cursor-pointer border border-[#d4af37]/30 shadow-[inset_-14px_0_28px_rgba(0,0,0,0.6)]",children:[U.jsx(no,{className:"-top-3 -left-3"}),U.jsx(no,{className:"-bottom-3 -right-3 rotate-180"}),U.jsx("span",{className:"relative z-10 text-[10px] uppercase tracking-[0.26em] text-[#d4af37]",children:"New Adventures Ahead"}),U.jsxs("div",{className:"relative z-10 my-auto",children:[U.jsx("p",{className:"font-calligraphy text-4xl sm:text-5xl text-[#e8c667]",children:"Forever Yours"}),U.jsxs("p",{className:"mt-2 font-serif-display italic text-sm text-[#f7eedc]/85",children:["Made with all my love for ",ve.recipientName," ❤️"]})]}),U.jsx("span",{className:"relative z-10 text-[11px] text-[#e5c158]/75",children:"Click to return to front cover"})]})}];return U.jsxs("section",{id:"scrapbook",className:"relative min-h-screen w-full bg-[#08080c] text-white py-16 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden select-none",children:[U.jsx("div",{className:"pointer-events-none absolute inset-0 overflow-hidden opacity-20",children:c.slice(0,8).map((m,_)=>U.jsx("img",{src:m.src,alt:"",className:"absolute w-32 sm:w-44 h-40 sm:h-52 object-cover rounded-lg blur-[1px] shadow-2xl",style:{left:_%2===0?`${4+_%4*5}%`:`${74+_%3*6}%`,top:`${8+_*17%74}%`,transform:`rotate(${_%2===0?-12:11}deg)`}},_))}),U.jsxs("div",{className:"relative z-10 text-center mb-10",children:[U.jsx("span",{className:"text-xs font-semibold uppercase tracking-[0.24em] text-[#e5c158]",children:"Interactive Keepsake"}),U.jsx("h2",{className:"mt-1 text-2xl sm:text-4xl font-bold tracking-tight",children:"Memory Book 📖"}),U.jsxs("p",{className:"mt-1.5 text-xs sm:text-sm text-zinc-400",children:["Every photo and wish for ",ve.recipientName," — click pages to flip"]})]}),U.jsx("div",{className:"relative z-10 perspective-1600 w-full flex items-center justify-center overflow-visible",children:U.jsxs("div",{className:`relative w-[320px] sm:w-[760px] h-[440px] sm:h-[520px] transition-transform duration-700 ease-out preserve-3d ${v}`,children:[o<6&&U.jsx("div",{className:"pointer-events-none absolute top-1.5 bottom-1.5 right-0 w-1/2 rounded-r-2xl bg-[#273147]",style:{boxShadow:"4px 0 0 #b8962e, 7px 0 0 #242d40, 10px 4px 28px rgba(0,0,0,0.8)"}}),o>0&&U.jsx("div",{className:"pointer-events-none absolute top-1.5 bottom-1.5 left-0 w-1/2 rounded-l-2xl bg-[#273147]",style:{boxShadow:"-4px 0 0 #b8962e, -7px 0 0 #242d40, -10px 4px 28px rgba(0,0,0,0.8)"}}),x.map((m,_)=>{const M=_<o,b=i===_?30:M?_+1:x.length-_+2;return U.jsxs("div",{className:"absolute top-0 left-1/2 w-1/2 h-full preserve-3d origin-left transition-transform duration-[900ms] ease-[cubic-bezier(0.645,0.045,0.355,1)]",style:{transform:M?"rotateY(-180deg)":"rotateY(0deg)",zIndex:b},children:[U.jsx("div",{className:"absolute inset-0 backface-hidden",children:m.front}),U.jsx("div",{className:"absolute inset-0 backface-hidden",style:{transform:"rotateY(180deg)"},children:m.back})]},_)}),U.jsx("div",{className:"pointer-events-none absolute top-0 bottom-0 left-1/2 z-40",children:U.jsx(k1,{count:12})})]})}),U.jsxs("div",{className:"relative z-10 mt-10 flex items-center gap-3",children:[U.jsxs("button",{type:"button",onClick:h,disabled:o===0,className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed text-xs font-medium transition-colors cursor-pointer",children:[U.jsx(fx,{className:"w-4 h-4"}),"Prev"]}),U.jsx("span",{className:"text-xs text-zinc-400 min-w-[115px] text-center",children:o===0?"Front Cover":o===6?"Back Cover":`Spread ${o} of 5`}),U.jsx("button",{type:"button",onClick:o===6?p:d,className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-zinc-950 text-xs font-semibold transition-colors cursor-pointer",children:o===6?U.jsxs(U.Fragment,{children:[U.jsx(dx,{className:"w-3.5 h-3.5"}),"Restart"]}):U.jsxs(U.Fragment,{children:["Next",U.jsx($M,{className:"w-4 h-4"})]})})]})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ip="176",X1=0,f_=1,q1=2,mx=1,Y1=2,Ma=3,hr=0,$n=1,Wi=2,cr=0,ao=1,h_=2,d_=3,p_=4,W1=5,Xr=100,Z1=101,K1=102,Q1=103,J1=104,$1=200,tE=201,eE=202,nE=203,Wd=204,Zd=205,iE=206,aE=207,rE=208,sE=209,oE=210,lE=211,cE=212,uE=213,fE=214,Kd=0,Qd=1,Jd=2,so=3,$d=4,tp=5,ep=6,np=7,gx=0,hE=1,dE=2,ur=0,pE=1,mE=2,gE=3,vE=4,_E=5,xE=6,yE=7,vx=300,oo=301,lo=302,ip=303,ap=304,Lu=306,rp=1e3,Yr=1001,sp=1002,Li=1003,SE=1004,Kc=1005,Ki=1006,md=1007,Wr=1008,Aa=1009,_x=1010,xx=1011,_l=1012,Fp=1013,Kr=1014,Ea=1015,Ml=1016,Hp=1017,Gp=1018,xl=1020,yx=35902,Sx=1021,Mx=1022,Ui=1023,yl=1026,Sl=1027,Ex=1028,Vp=1029,bx=1030,kp=1031,jp=1033,Mu=33776,Eu=33777,bu=33778,Tu=33779,op=35840,lp=35841,cp=35842,up=35843,fp=36196,hp=37492,dp=37496,pp=37808,mp=37809,gp=37810,vp=37811,_p=37812,xp=37813,yp=37814,Sp=37815,Mp=37816,Ep=37817,bp=37818,Tp=37819,Ap=37820,Rp=37821,Au=36492,wp=36494,Cp=36495,Tx=36283,Np=36284,Dp=36285,Up=36286,ME=3200,EE=3201,bE=0,TE=1,lr="",Jn="srgb",co="srgb-linear",Cu="linear",Ge="srgb",Is=7680,m_=519,AE=512,RE=513,wE=514,Ax=515,CE=516,NE=517,DE=518,UE=519,Lp=35044,g_="300 es",ba=2e3,Nu=2001;class fo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const c=s[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const c=s.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=Math.PI/180,Op=180/Math.PI;function fr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function LE(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function Zi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ve(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ce{constructor(e=0,i=0){Ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6],this.y=c[1]*i+c[4]*s+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),c=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*c+e.x,this.y=f*c+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,s,c,f,d,h,p,v){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,c,f,d,h,p,v)}set(e,i,s,c,f,d,h,p,v){const x=this.elements;return x[0]=e,x[1]=c,x[2]=h,x[3]=i,x[4]=f,x[5]=p,x[6]=s,x[7]=d,x[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,c=i.elements,f=this.elements,d=s[0],h=s[3],p=s[6],v=s[1],x=s[4],m=s[7],_=s[2],M=s[5],b=s[8],R=c[0],S=c[3],y=c[6],O=c[1],z=c[4],D=c[7],G=c[2],H=c[5],B=c[8];return f[0]=d*R+h*O+p*G,f[3]=d*S+h*z+p*H,f[6]=d*y+h*D+p*B,f[1]=v*R+x*O+m*G,f[4]=v*S+x*z+m*H,f[7]=v*y+x*D+m*B,f[2]=_*R+M*O+b*G,f[5]=_*S+M*z+b*H,f[8]=_*y+M*D+b*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],v=e[7],x=e[8];return i*d*x-i*h*v-s*f*x+s*h*p+c*f*v-c*d*p}invert(){const e=this.elements,i=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],v=e[7],x=e[8],m=x*d-h*v,_=h*p-x*f,M=v*f-d*p,b=i*m+s*_+c*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=m*R,e[1]=(c*v-x*s)*R,e[2]=(h*s-c*d)*R,e[3]=_*R,e[4]=(x*i-c*p)*R,e[5]=(c*f-h*i)*R,e[6]=M*R,e[7]=(s*p-v*i)*R,e[8]=(d*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,c,f,d,h){const p=Math.cos(f),v=Math.sin(f);return this.set(s*p,s*v,-s*(p*d+v*h)+d+e,-c*v,c*p,-c*(-v*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(_d.makeScale(e,i)),this}rotate(e){return this.premultiply(_d.makeRotation(-e)),this}translate(e,i){return this.premultiply(_d.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let c=0;c<9;c++)if(i[c]!==s[c])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _d=new de;function Rx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Du(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function OE(){const o=Du("canvas");return o.style.display="block",o}const v_={};function Ru(o){o in v_||(v_[o]=!0,console.warn(o))}function zE(o,e,i){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function PE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function BE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const __=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),x_=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function IE(){const o={enabled:!0,workingColorSpace:co,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Ge&&(c.r=Ta(c.r),c.g=Ta(c.g),c.b=Ta(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ge&&(c.r=ro(c.r),c.g=ro(c.g),c.b=ro(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===lr?Cu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[co]:{primaries:e,whitePoint:s,transfer:Cu,toXYZ:__,fromXYZ:x_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:__,fromXYZ:x_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),o}const Ue=IE();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ro(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fs;class FE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Fs===void 0&&(Fs=Du("canvas")),Fs.width=e.width,Fs.height=e.height;const c=Fs.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),s=Fs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Du("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const c=s.getImageData(0,0,e.width,e.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Ta(f[d]/255)*255;return s.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ta(i[s]/255)*255):i[s]=Ta(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let HE=0;class Xp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(xd(c[d].image)):f.push(xd(c[d]))}else f=xd(c);s.url=f}return i||(e.images[this.uuid]=s),s}}function xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?FE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let GE=0;class Xn extends fo{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Yr,c=Yr,f=Ki,d=Wr,h=Ui,p=Aa,v=Xn.DEFAULT_ANISOTROPY,x=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GE++}),this.uuid=fr(),this.name="",this.source=new Xp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=v,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rp:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rp:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=vx;Xn.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,s=0,c=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,c){return this.x=e,this.y=i,this.z=s,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,c=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*c+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*c+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*c+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*c+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,c,f;const p=e.elements,v=p[0],x=p[4],m=p[8],_=p[1],M=p[5],b=p[9],R=p[2],S=p[6],y=p[10];if(Math.abs(x-_)<.01&&Math.abs(m-R)<.01&&Math.abs(b-S)<.01){if(Math.abs(x+_)<.1&&Math.abs(m+R)<.1&&Math.abs(b+S)<.1&&Math.abs(v+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(v+1)/2,D=(M+1)/2,G=(y+1)/2,H=(x+_)/4,B=(m+R)/4,k=(b+S)/4;return z>D&&z>G?z<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(z),c=H/s,f=B/s):D>G?D<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(D),s=H/c,f=k/c):G<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(G),s=B/f,c=k/f),this.set(s,c,f,i),this}let O=Math.sqrt((S-b)*(S-b)+(m-R)*(m-R)+(_-x)*(_-x));return Math.abs(O)<.001&&(O=1),this.x=(S-b)/O,this.y=(m-R)/O,this.z=(_-x)/O,this.w=Math.acos((v+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class VE extends fo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth?s.depth:1,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const c={width:e,height:i,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new Xn(c,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new Xp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends VE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class wx extends Xn{constructor(e=null,i=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:c},this.magFilter=Li,this.minFilter=Li,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kE extends Xn{constructor(e=null,i=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:c},this.magFilter=Li,this.minFilter=Li,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El{constructor(e=0,i=0,s=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=c}static slerpFlat(e,i,s,c,f,d,h){let p=s[c+0],v=s[c+1],x=s[c+2],m=s[c+3];const _=f[d+0],M=f[d+1],b=f[d+2],R=f[d+3];if(h===0){e[i+0]=p,e[i+1]=v,e[i+2]=x,e[i+3]=m;return}if(h===1){e[i+0]=_,e[i+1]=M,e[i+2]=b,e[i+3]=R;return}if(m!==R||p!==_||v!==M||x!==b){let S=1-h;const y=p*_+v*M+x*b+m*R,O=y>=0?1:-1,z=1-y*y;if(z>Number.EPSILON){const G=Math.sqrt(z),H=Math.atan2(G,y*O);S=Math.sin(S*H)/G,h=Math.sin(h*H)/G}const D=h*O;if(p=p*S+_*D,v=v*S+M*D,x=x*S+b*D,m=m*S+R*D,S===1-h){const G=1/Math.sqrt(p*p+v*v+x*x+m*m);p*=G,v*=G,x*=G,m*=G}}e[i]=p,e[i+1]=v,e[i+2]=x,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,c,f,d){const h=s[c],p=s[c+1],v=s[c+2],x=s[c+3],m=f[d],_=f[d+1],M=f[d+2],b=f[d+3];return e[i]=h*b+x*m+p*M-v*_,e[i+1]=p*b+x*_+v*m-h*M,e[i+2]=v*b+x*M+h*_-p*m,e[i+3]=x*b-h*m-p*_-v*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,c){return this._x=e,this._y=i,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,c=e._y,f=e._z,d=e._order,h=Math.cos,p=Math.sin,v=h(s/2),x=h(c/2),m=h(f/2),_=p(s/2),M=p(c/2),b=p(f/2);switch(d){case"XYZ":this._x=_*x*m+v*M*b,this._y=v*M*m-_*x*b,this._z=v*x*b+_*M*m,this._w=v*x*m-_*M*b;break;case"YXZ":this._x=_*x*m+v*M*b,this._y=v*M*m-_*x*b,this._z=v*x*b-_*M*m,this._w=v*x*m+_*M*b;break;case"ZXY":this._x=_*x*m-v*M*b,this._y=v*M*m+_*x*b,this._z=v*x*b+_*M*m,this._w=v*x*m-_*M*b;break;case"ZYX":this._x=_*x*m-v*M*b,this._y=v*M*m+_*x*b,this._z=v*x*b-_*M*m,this._w=v*x*m+_*M*b;break;case"YZX":this._x=_*x*m+v*M*b,this._y=v*M*m+_*x*b,this._z=v*x*b-_*M*m,this._w=v*x*m-_*M*b;break;case"XZY":this._x=_*x*m-v*M*b,this._y=v*M*m-_*x*b,this._z=v*x*b+_*M*m,this._w=v*x*m+_*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,c=Math.sin(s);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],c=i[4],f=i[8],d=i[1],h=i[5],p=i[9],v=i[2],x=i[6],m=i[10],_=s+h+m;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(x-p)*M,this._y=(f-v)*M,this._z=(d-c)*M}else if(s>h&&s>m){const M=2*Math.sqrt(1+s-h-m);this._w=(x-p)/M,this._x=.25*M,this._y=(c+d)/M,this._z=(f+v)/M}else if(h>m){const M=2*Math.sqrt(1+h-s-m);this._w=(f-v)/M,this._x=(c+d)/M,this._y=.25*M,this._z=(p+x)/M}else{const M=2*Math.sqrt(1+m-s-h);this._w=(d-c)/M,this._x=(f+v)/M,this._y=(p+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const c=Math.min(1,i/s);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,c=e._y,f=e._z,d=e._w,h=i._x,p=i._y,v=i._z,x=i._w;return this._x=s*x+d*h+c*v-f*p,this._y=c*x+d*p+f*h-s*v,this._z=f*x+d*v+s*p-c*h,this._w=d*x-s*h-c*p-f*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,c=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+c*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=c,this._z=f,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*c+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const v=Math.sqrt(p),x=Math.atan2(v,h),m=Math.sin((1-i)*x)/v,_=Math.sin(i*x)/v;return this._w=d*m+this._w*_,this._x=s*m+this._x*_,this._y=c*m+this._y*_,this._z=f*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(e=0,i=0,s=0){ot.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(y_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(y_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*c,this.y=f[1]*i+f[4]*s+f[7]*c,this.z=f[2]*i+f[5]*s+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,c=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*c+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*c+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*c+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,c=this.z,f=e.x,d=e.y,h=e.z,p=e.w,v=2*(d*c-h*s),x=2*(h*i-f*c),m=2*(f*s-d*i);return this.x=i+p*v+d*m-h*x,this.y=s+p*x+h*v-f*m,this.z=c+p*m+f*x-d*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*c,this.y=f[1]*i+f[5]*s+f[9]*c,this.z=f[2]*i+f[6]*s+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,c=e.y,f=e.z,d=i.x,h=i.y,p=i.z;return this.x=c*p-f*h,this.y=f*d-s*p,this.z=s*h-c*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,c=this.z-e.z;return i*i+s*s+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const c=Math.sin(i)*e;return this.x=c*Math.sin(s),this.y=Math.cos(i)*e,this.z=c*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yd=new ot,y_=new El;class bl{constructor(e=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ci.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ci.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ci.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ci):Ci.fromBufferAttribute(f,d),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Qc.copy(s.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}const c=e.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),Jc.subVectors(this.max,cl),Hs.subVectors(e.a,cl),Gs.subVectors(e.b,cl),Vs.subVectors(e.c,cl),nr.subVectors(Gs,Hs),ir.subVectors(Vs,Gs),Br.subVectors(Hs,Vs);let i=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Br.z,Br.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Br.z,0,-Br.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Br.y,Br.x,0];return!Sd(i,Hs,Gs,Vs,Jc)||(i=[1,0,0,0,1,0,0,0,1],!Sd(i,Hs,Gs,Vs,Jc))?!1:($c.crossVectors(nr,ir),i=[$c.x,$c.y,$c.z],Sd(i,Hs,Gs,Vs,Jc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ci=new ot,Qc=new bl,Hs=new ot,Gs=new ot,Vs=new ot,nr=new ot,ir=new ot,Br=new ot,cl=new ot,Jc=new ot,$c=new ot,Ir=new ot;function Sd(o,e,i,s,c){for(let f=0,d=o.length-3;f<=d;f+=3){Ir.fromArray(o,f);const h=c.x*Math.abs(Ir.x)+c.y*Math.abs(Ir.y)+c.z*Math.abs(Ir.z),p=e.dot(Ir),v=i.dot(Ir),x=s.dot(Ir);if(Math.max(-Math.max(p,v,x),Math.min(p,v,x))>h)return!1}return!0}const jE=new bl,ul=new ot,Md=new ot;class Ou{constructor(e=new ot,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):jE.setFromPoints(e).getCenter(s);let c=0;for(let f=0,d=e.length;f<d;f++)c=Math.max(c,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const i=ul.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),c=(s-this.radius)*.5;this.center.addScaledVector(ul,c/s),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(Md)),this.expandByPoint(ul.copy(e.center).sub(Md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new ot,Ed=new ot,tu=new ot,ar=new ot,bd=new ot,eu=new ot,Td=new ot;class Cx{constructor(e=new ot,i=new ot(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,s,c){Ed.copy(e).add(i).multiplyScalar(.5),tu.copy(i).sub(e).normalize(),ar.copy(this.origin).sub(Ed);const f=e.distanceTo(i)*.5,d=-this.direction.dot(tu),h=ar.dot(this.direction),p=-ar.dot(tu),v=ar.lengthSq(),x=Math.abs(1-d*d);let m,_,M,b;if(x>0)if(m=d*p-h,_=d*h-p,b=f*x,m>=0)if(_>=-b)if(_<=b){const R=1/x;m*=R,_*=R,M=m*(m+d*_+2*h)+_*(d*m+_+2*p)+v}else _=f,m=Math.max(0,-(d*_+h)),M=-m*m+_*(_+2*p)+v;else _=-f,m=Math.max(0,-(d*_+h)),M=-m*m+_*(_+2*p)+v;else _<=-b?(m=Math.max(0,-(-d*f+h)),_=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+_*(_+2*p)+v):_<=b?(m=0,_=Math.min(Math.max(-f,-p),f),M=_*(_+2*p)+v):(m=Math.max(0,-(d*f+h)),_=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+_*(_+2*p)+v);else _=d>0?-f:f,m=Math.max(0,-(d*_+h)),M=-m*m+_*(_+2*p)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(Ed).addScaledVector(tu,_),M}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),c=_a.dot(_a)-s*s,f=e.radius*e.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,c,f,d,h,p;const v=1/this.direction.x,x=1/this.direction.y,m=1/this.direction.z,_=this.origin;return v>=0?(s=(e.min.x-_.x)*v,c=(e.max.x-_.x)*v):(s=(e.max.x-_.x)*v,c=(e.min.x-_.x)*v),x>=0?(f=(e.min.y-_.y)*x,d=(e.max.y-_.y)*x):(f=(e.max.y-_.y)*x,d=(e.min.y-_.y)*x),s>d||f>c||((f>s||isNaN(s))&&(s=f),(d<c||isNaN(c))&&(c=d),m>=0?(h=(e.min.z-_.z)*m,p=(e.max.z-_.z)*m):(h=(e.max.z-_.z)*m,p=(e.min.z-_.z)*m),s>p||h>c)||((h>s||s!==s)&&(s=h),(p<c||c!==c)&&(c=p),c<0)?null:this.at(s>=0?s:c,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,s,c,f){bd.subVectors(i,e),eu.subVectors(s,e),Td.crossVectors(bd,eu);let d=this.direction.dot(Td),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ar.subVectors(this.origin,e);const p=h*this.direction.dot(eu.crossVectors(ar,eu));if(p<0)return null;const v=h*this.direction.dot(bd.cross(ar));if(v<0||p+v>d)return null;const x=-h*ar.dot(Td);return x<0?null:this.at(x/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an{constructor(e,i,s,c,f,d,h,p,v,x,m,_,M,b,R,S){an.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,c,f,d,h,p,v,x,m,_,M,b,R,S)}set(e,i,s,c,f,d,h,p,v,x,m,_,M,b,R,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=c,y[1]=f,y[5]=d,y[9]=h,y[13]=p,y[2]=v,y[6]=x,y[10]=m,y[14]=_,y[3]=M,y[7]=b,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new an().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,c=1/ks.setFromMatrixColumn(e,0).length(),f=1/ks.setFromMatrixColumn(e,1).length(),d=1/ks.setFromMatrixColumn(e,2).length();return i[0]=s[0]*c,i[1]=s[1]*c,i[2]=s[2]*c,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,c=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(c),v=Math.sin(c),x=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const _=d*x,M=d*m,b=h*x,R=h*m;i[0]=p*x,i[4]=-p*m,i[8]=v,i[1]=M+b*v,i[5]=_-R*v,i[9]=-h*p,i[2]=R-_*v,i[6]=b+M*v,i[10]=d*p}else if(e.order==="YXZ"){const _=p*x,M=p*m,b=v*x,R=v*m;i[0]=_+R*h,i[4]=b*h-M,i[8]=d*v,i[1]=d*m,i[5]=d*x,i[9]=-h,i[2]=M*h-b,i[6]=R+_*h,i[10]=d*p}else if(e.order==="ZXY"){const _=p*x,M=p*m,b=v*x,R=v*m;i[0]=_-R*h,i[4]=-d*m,i[8]=b+M*h,i[1]=M+b*h,i[5]=d*x,i[9]=R-_*h,i[2]=-d*v,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const _=d*x,M=d*m,b=h*x,R=h*m;i[0]=p*x,i[4]=b*v-M,i[8]=_*v+R,i[1]=p*m,i[5]=R*v+_,i[9]=M*v-b,i[2]=-v,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const _=d*p,M=d*v,b=h*p,R=h*v;i[0]=p*x,i[4]=R-_*m,i[8]=b*m+M,i[1]=m,i[5]=d*x,i[9]=-h*x,i[2]=-v*x,i[6]=M*m+b,i[10]=_-R*m}else if(e.order==="XZY"){const _=d*p,M=d*v,b=h*p,R=h*v;i[0]=p*x,i[4]=-m,i[8]=v*x,i[1]=_*m+R,i[5]=d*x,i[9]=M*m-b,i[2]=b*m-M,i[6]=h*x,i[10]=R*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(XE,e,qE)}lookAt(e,i,s){const c=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),rr.crossVectors(s,li),rr.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),rr.crossVectors(s,li)),rr.normalize(),nu.crossVectors(li,rr),c[0]=rr.x,c[4]=nu.x,c[8]=li.x,c[1]=rr.y,c[5]=nu.y,c[9]=li.y,c[2]=rr.z,c[6]=nu.z,c[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,c=i.elements,f=this.elements,d=s[0],h=s[4],p=s[8],v=s[12],x=s[1],m=s[5],_=s[9],M=s[13],b=s[2],R=s[6],S=s[10],y=s[14],O=s[3],z=s[7],D=s[11],G=s[15],H=c[0],B=c[4],k=c[8],L=c[12],C=c[1],V=c[5],at=c[9],et=c[13],ct=c[2],F=c[6],A=c[10],Z=c[14],Y=c[3],vt=c[7],yt=c[11],bt=c[15];return f[0]=d*H+h*C+p*ct+v*Y,f[4]=d*B+h*V+p*F+v*vt,f[8]=d*k+h*at+p*A+v*yt,f[12]=d*L+h*et+p*Z+v*bt,f[1]=x*H+m*C+_*ct+M*Y,f[5]=x*B+m*V+_*F+M*vt,f[9]=x*k+m*at+_*A+M*yt,f[13]=x*L+m*et+_*Z+M*bt,f[2]=b*H+R*C+S*ct+y*Y,f[6]=b*B+R*V+S*F+y*vt,f[10]=b*k+R*at+S*A+y*yt,f[14]=b*L+R*et+S*Z+y*bt,f[3]=O*H+z*C+D*ct+G*Y,f[7]=O*B+z*V+D*F+G*vt,f[11]=O*k+z*at+D*A+G*yt,f[15]=O*L+z*et+D*Z+G*bt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],c=e[8],f=e[12],d=e[1],h=e[5],p=e[9],v=e[13],x=e[2],m=e[6],_=e[10],M=e[14],b=e[3],R=e[7],S=e[11],y=e[15];return b*(+f*p*m-c*v*m-f*h*_+s*v*_+c*h*M-s*p*M)+R*(+i*p*M-i*v*_+f*d*_-c*d*M+c*v*x-f*p*x)+S*(+i*v*m-i*h*M-f*d*m+s*d*M+f*h*x-s*v*x)+y*(-c*h*x-i*p*m+i*h*_+c*d*m-s*d*_+s*p*x)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],v=e[7],x=e[8],m=e[9],_=e[10],M=e[11],b=e[12],R=e[13],S=e[14],y=e[15],O=m*S*v-R*_*v+R*p*M-h*S*M-m*p*y+h*_*y,z=b*_*v-x*S*v-b*p*M+d*S*M+x*p*y-d*_*y,D=x*R*v-b*m*v+b*h*M-d*R*M-x*h*y+d*m*y,G=b*m*p-x*R*p-b*h*_+d*R*_+x*h*S-d*m*S,H=i*O+s*z+c*D+f*G;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/H;return e[0]=O*B,e[1]=(R*_*f-m*S*f-R*c*M+s*S*M+m*c*y-s*_*y)*B,e[2]=(h*S*f-R*p*f+R*c*v-s*S*v-h*c*y+s*p*y)*B,e[3]=(m*p*f-h*_*f-m*c*v+s*_*v+h*c*M-s*p*M)*B,e[4]=z*B,e[5]=(x*S*f-b*_*f+b*c*M-i*S*M-x*c*y+i*_*y)*B,e[6]=(b*p*f-d*S*f-b*c*v+i*S*v+d*c*y-i*p*y)*B,e[7]=(d*_*f-x*p*f+x*c*v-i*_*v-d*c*M+i*p*M)*B,e[8]=D*B,e[9]=(b*m*f-x*R*f-b*s*M+i*R*M+x*s*y-i*m*y)*B,e[10]=(d*R*f-b*h*f+b*s*v-i*R*v-d*s*y+i*h*y)*B,e[11]=(x*h*f-d*m*f-x*s*v+i*m*v+d*s*M-i*h*M)*B,e[12]=G*B,e[13]=(x*R*c-b*m*c+b*s*_-i*R*_-x*s*S+i*m*S)*B,e[14]=(b*h*c-d*R*c-b*s*p+i*R*p+d*s*S-i*h*S)*B,e[15]=(d*m*c-x*h*c+x*s*p-i*m*p-d*s*_+i*h*_)*B,this}scale(e){const i=this.elements,s=e.x,c=e.y,f=e.z;return i[0]*=s,i[4]*=c,i[8]*=f,i[1]*=s,i[5]*=c,i[9]*=f,i[2]*=s,i[6]*=c,i[10]*=f,i[3]*=s,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,c))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),c=Math.sin(i),f=1-s,d=e.x,h=e.y,p=e.z,v=f*d,x=f*h;return this.set(v*d+s,v*h-c*p,v*p+c*h,0,v*h+c*p,x*h+s,x*p-c*d,0,v*p-c*h,x*p+c*d,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,c,f,d){return this.set(1,s,f,0,e,1,d,0,i,c,1,0,0,0,0,1),this}compose(e,i,s){const c=this.elements,f=i._x,d=i._y,h=i._z,p=i._w,v=f+f,x=d+d,m=h+h,_=f*v,M=f*x,b=f*m,R=d*x,S=d*m,y=h*m,O=p*v,z=p*x,D=p*m,G=s.x,H=s.y,B=s.z;return c[0]=(1-(R+y))*G,c[1]=(M+D)*G,c[2]=(b-z)*G,c[3]=0,c[4]=(M-D)*H,c[5]=(1-(_+y))*H,c[6]=(S+O)*H,c[7]=0,c[8]=(b+z)*B,c[9]=(S-O)*B,c[10]=(1-(_+R))*B,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,s){const c=this.elements;let f=ks.set(c[0],c[1],c[2]).length();const d=ks.set(c[4],c[5],c[6]).length(),h=ks.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ni.copy(this);const v=1/f,x=1/d,m=1/h;return Ni.elements[0]*=v,Ni.elements[1]*=v,Ni.elements[2]*=v,Ni.elements[4]*=x,Ni.elements[5]*=x,Ni.elements[6]*=x,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,i.setFromRotationMatrix(Ni),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,c,f,d,h=ba){const p=this.elements,v=2*f/(i-e),x=2*f/(s-c),m=(i+e)/(i-e),_=(s+c)/(s-c);let M,b;if(h===ba)M=-(d+f)/(d-f),b=-2*d*f/(d-f);else if(h===Nu)M=-d/(d-f),b=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=x,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,c,f,d,h=ba){const p=this.elements,v=1/(i-e),x=1/(s-c),m=1/(d-f),_=(i+e)*v,M=(s+c)*x;let b,R;if(h===ba)b=(d+f)*m,R=-2*m;else if(h===Nu)b=f*m,R=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*x,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=R,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let c=0;c<16;c++)if(i[c]!==s[c])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const ks=new ot,Ni=new an,XE=new ot(0,0,0),qE=new ot(1,1,1),rr=new ot,nu=new ot,li=new ot,S_=new an,M_=new El;class Ra{constructor(e=0,i=0,s=0,c=Ra.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,c=this._order){return this._x=e,this._y=i,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const c=e.elements,f=c[0],d=c[4],h=c[8],p=c[1],v=c[5],x=c[9],m=c[2],_=c[6],M=c[10];switch(i){case"XYZ":this._y=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(_,v),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-d,v)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,v));break;case"YZX":this._z=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,v),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,v),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return S_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return M_.setFromEuler(this),this.setFromQuaternion(M_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ra.DEFAULT_ORDER="XYZ";class Nx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let YE=0;const E_=new ot,js=new El,xa=new an,iu=new ot,fl=new ot,WE=new ot,ZE=new El,b_=new ot(1,0,0),T_=new ot(0,1,0),A_=new ot(0,0,1),R_={type:"added"},KE={type:"removed"},Xs={type:"childadded",child:null},Ad={type:"childremoved",child:null};class qn extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qn.DEFAULT_UP.clone();const e=new ot,i=new Ra,s=new El,c=new ot(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new an},normalMatrix:{value:new de}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=qn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(b_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(A_,e)}translateOnAxis(e,i){return E_.copy(e).applyQuaternion(this.quaternion),this.position.add(E_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(b_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(A_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?iu.copy(e):iu.set(e,i,s);const c=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(fl,iu,this.up):xa.lookAt(iu,fl,this.up),this.quaternion.setFromRotationMatrix(xa),c&&(xa.extractRotation(c.matrixWorld),js.setFromRotationMatrix(xa),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(R_),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(KE),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(R_),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,c=this.children.length;s<c;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,WE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,ZE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?{min:h.boundingBox.min.toArray(),max:h.boundingBox.max.toArray()}:void 0,boundingSphere:h.boundingSphere?{radius:h.boundingSphere.radius,center:h.boundingSphere.center.toArray()}:void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let v=0,x=p.length;v<x;v++){const m=p[v];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,v=this.material.length;p<v;p++)h.push(f(e.materials,this.material[p]));c.material=h}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];c.animations.push(f(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),v=d(e.textures),x=d(e.images),m=d(e.shapes),_=d(e.skeletons),M=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),v.length>0&&(s.textures=v),x.length>0&&(s.images=x),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=c,s;function d(h){const p=[];for(const v in h){const x=h[v];delete x.metadata,p.push(x)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const c=e.children[s];this.add(c.clone())}return this}}qn.DEFAULT_UP=new ot(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new ot,ya=new ot,Rd=new ot,Sa=new ot,qs=new ot,Ys=new ot,w_=new ot,wd=new ot,Cd=new ot,Nd=new ot,Dd=new on,Ud=new on,Ld=new on;class Si{constructor(e=new ot,i=new ot,s=new ot){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,c){c.subVectors(s,i),Di.subVectors(e,i),c.cross(Di);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,s,c,f){Di.subVectors(c,i),ya.subVectors(s,i),Rd.subVectors(e,i);const d=Di.dot(Di),h=Di.dot(ya),p=Di.dot(Rd),v=ya.dot(ya),x=ya.dot(Rd),m=d*v-h*h;if(m===0)return f.set(0,0,0),null;const _=1/m,M=(v*p-h*x)*_,b=(d*x-h*p)*_;return f.set(1-M-b,b,M)}static containsPoint(e,i,s,c){return this.getBarycoord(e,i,s,c,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,s,c,f,d,h,p){return this.getBarycoord(e,i,s,c,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Sa.x),p.addScaledVector(d,Sa.y),p.addScaledVector(h,Sa.z),p)}static getInterpolatedAttribute(e,i,s,c,f,d){return Dd.setScalar(0),Ud.setScalar(0),Ld.setScalar(0),Dd.fromBufferAttribute(e,i),Ud.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,c),d.setScalar(0),d.addScaledVector(Dd,f.x),d.addScaledVector(Ud,f.y),d.addScaledVector(Ld,f.z),d}static isFrontFacing(e,i,s,c){return Di.subVectors(s,i),ya.subVectors(e,i),Di.cross(ya).dot(c)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,c){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,s,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Di.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Si.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,c,f){return Si.getInterpolation(e,this.a,this.b,this.c,i,s,c,f)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,c=this.b,f=this.c;let d,h;qs.subVectors(c,s),Ys.subVectors(f,s),wd.subVectors(e,s);const p=qs.dot(wd),v=Ys.dot(wd);if(p<=0&&v<=0)return i.copy(s);Cd.subVectors(e,c);const x=qs.dot(Cd),m=Ys.dot(Cd);if(x>=0&&m<=x)return i.copy(c);const _=p*m-x*v;if(_<=0&&p>=0&&x<=0)return d=p/(p-x),i.copy(s).addScaledVector(qs,d);Nd.subVectors(e,f);const M=qs.dot(Nd),b=Ys.dot(Nd);if(b>=0&&M<=b)return i.copy(f);const R=M*v-p*b;if(R<=0&&v>=0&&b<=0)return h=v/(v-b),i.copy(s).addScaledVector(Ys,h);const S=x*b-M*m;if(S<=0&&m-x>=0&&M-b>=0)return w_.subVectors(f,c),h=(m-x)/(m-x+(M-b)),i.copy(c).addScaledVector(w_,h);const y=1/(S+R+_);return d=R*y,h=_*y,i.copy(s).addScaledVector(qs,d).addScaledVector(Ys,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},au={h:0,s:0,l:0};function Od(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Oe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,c=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,c),this}setHSL(e,i,s,c=Ue.workingColorSpace){if(e=LE(e,1),i=Re(i,0,1),s=Re(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Od(d,f,e+1/3),this.g=Od(d,f,e),this.b=Od(d,f,e-1/3)}return Ue.toWorkingColorSpace(this,c),this}setStyle(e,i=Jn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Jn){const s=Dx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Ue.fromWorkingColorSpace(In.copy(this),e),Math.round(Re(In.r*255,0,255))*65536+Math.round(Re(In.g*255,0,255))*256+Math.round(Re(In.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(In.copy(this),i);const s=In.r,c=In.g,f=In.b,d=Math.max(s,c,f),h=Math.min(s,c,f);let p,v;const x=(h+d)/2;if(h===d)p=0,v=0;else{const m=d-h;switch(v=x<=.5?m/(d+h):m/(2-d-h),d){case s:p=(c-f)/m+(c<f?6:0);break;case c:p=(f-s)/m+2;break;case f:p=(s-c)/m+4;break}p/=6}return e.h=p,e.s=v,e.l=x,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(In.copy(this),i),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Jn){Ue.fromWorkingColorSpace(In.copy(this),e);const i=In.r,s=In.g,c=In.b;return e!==Jn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(e,i,s){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+i,sr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(sr),e.getHSL(au);const s=vd(sr.h,au.h,i),c=vd(sr.s,au.s,i),f=vd(sr.l,au.l,i);return this.setHSL(s,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*c,this.g=f[1]*i+f[4]*s+f[7]*c,this.b=f[2]*i+f[5]*s+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Oe;Oe.NAMES=Dx;let QE=0;class ho extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=ao,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Zd,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(s.blending=this.blending),this.side!==hr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Wd&&(s.blendSrc=this.blendSrc),this.blendDst!==Zd&&(s.blendDst=this.blendDst),this.blendEquation!==Xr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==m_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(i){const f=c(e.textures),d=c(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const c=i.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qp extends ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ra,this.combine=gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new ot,ru=new Ce;let JE=0;class Mi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Lp,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[s+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ru.fromBufferAttribute(this,i),ru.applyMatrix3(e),this.setXY(i,ru.x,ru.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Zi(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ve(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Zi(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Zi(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Zi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Zi(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,c){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),c=Ve(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=c,this}setXYZW(e,i,s,c,f){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),c=Ve(c,this.array),f=Ve(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lp&&(e.usage=this.usage),e}}class Ux extends Mi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Lx extends Mi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Zr extends Mi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let $E=0;const xi=new an,zd=new qn,Ws=new ot,ci=new bl,hl=new bl,Tn=new ot;class Ji extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?Lx:Ux)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,i,s){return xi.makeTranslation(e,i,s),this.applyMatrix4(xi),this}scale(e,i,s){return xi.makeScale(e,i,s),this.applyMatrix4(xi),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(e.length,i.count);for(let c=0;c<s;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,c=i.length;s<c;s++){const f=i[s];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ou);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(e){const s=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];hl.setFromBufferAttribute(h),this.morphTargetsRelative?(Tn.addVectors(ci.min,hl.min),ci.expandByPoint(Tn),Tn.addVectors(ci.max,hl.max),ci.expandByPoint(Tn)):(ci.expandByPoint(hl.min),ci.expandByPoint(hl.max))}ci.getCenter(s);let c=0;for(let f=0,d=e.count;f<d;f++)Tn.fromBufferAttribute(e,f),c=Math.max(c,s.distanceToSquared(Tn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],p=this.morphTargetsRelative;for(let v=0,x=h.count;v<x;v++)Tn.fromBufferAttribute(h,v),p&&(Ws.fromBufferAttribute(e,v),Tn.add(Ws)),c=Math.max(c,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let k=0;k<s.count;k++)h[k]=new ot,p[k]=new ot;const v=new ot,x=new ot,m=new ot,_=new Ce,M=new Ce,b=new Ce,R=new ot,S=new ot;function y(k,L,C){v.fromBufferAttribute(s,k),x.fromBufferAttribute(s,L),m.fromBufferAttribute(s,C),_.fromBufferAttribute(f,k),M.fromBufferAttribute(f,L),b.fromBufferAttribute(f,C),x.sub(v),m.sub(v),M.sub(_),b.sub(_);const V=1/(M.x*b.y-b.x*M.y);isFinite(V)&&(R.copy(x).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(V),S.copy(m).multiplyScalar(M.x).addScaledVector(x,-b.x).multiplyScalar(V),h[k].add(R),h[L].add(R),h[C].add(R),p[k].add(S),p[L].add(S),p[C].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let k=0,L=O.length;k<L;++k){const C=O[k],V=C.start,at=C.count;for(let et=V,ct=V+at;et<ct;et+=3)y(e.getX(et+0),e.getX(et+1),e.getX(et+2))}const z=new ot,D=new ot,G=new ot,H=new ot;function B(k){G.fromBufferAttribute(c,k),H.copy(G);const L=h[k];z.copy(L),z.sub(G.multiplyScalar(G.dot(L))).normalize(),D.crossVectors(H,L);const V=D.dot(p[k])<0?-1:1;d.setXYZW(k,z.x,z.y,z.z,V)}for(let k=0,L=O.length;k<L;++k){const C=O[k],V=C.start,at=C.count;for(let et=V,ct=V+at;et<ct;et+=3)B(e.getX(et+0)),B(e.getX(et+1)),B(e.getX(et+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Mi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const c=new ot,f=new ot,d=new ot,h=new ot,p=new ot,v=new ot,x=new ot,m=new ot;if(e)for(let _=0,M=e.count;_<M;_+=3){const b=e.getX(_+0),R=e.getX(_+1),S=e.getX(_+2);c.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,S),x.subVectors(d,f),m.subVectors(c,f),x.cross(m),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,R),v.fromBufferAttribute(s,S),h.add(x),p.add(x),v.add(x),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(S,v.x,v.y,v.z)}else for(let _=0,M=i.count;_<M;_+=3)c.fromBufferAttribute(i,_+0),f.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),x.subVectors(d,f),m.subVectors(c,f),x.cross(m),s.setXYZ(_+0,x.x,x.y,x.z),s.setXYZ(_+1,x.x,x.y,x.z),s.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(h,p){const v=h.array,x=h.itemSize,m=h.normalized,_=new v.constructor(p.length*x);let M=0,b=0;for(let R=0,S=p.length;R<S;R++){h.isInterleavedBufferAttribute?M=p[R]*h.data.stride+h.offset:M=p[R]*x;for(let y=0;y<x;y++)_[b++]=v[M++]}return new Mi(_,x,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ji,s=this.index.array,c=this.attributes;for(const h in c){const p=c[h],v=e(p,s);i.setAttribute(h,v)}const f=this.morphAttributes;for(const h in f){const p=[],v=f[h];for(let x=0,m=v.length;x<m;x++){const _=v[x],M=e(_,s);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const v=d[h];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const v=s[p];e.data.attributes[p]=v.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],x=[];for(let m=0,_=v.length;m<_;m++){const M=v[m];x.push(M.toJSON(e.data))}x.length>0&&(c[p]=x,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const c=e.attributes;for(const v in c){const x=c[v];this.setAttribute(v,x.clone(i))}const f=e.morphAttributes;for(const v in f){const x=[],m=f[v];for(let _=0,M=m.length;_<M;_++)x.push(m[_].clone(i));this.morphAttributes[v]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let v=0,x=d.length;v<x;v++){const m=d[v];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const C_=new an,Fr=new Cx,su=new Ou,N_=new ot,ou=new ot,lu=new ot,cu=new ot,Pd=new ot,uu=new ot,D_=new ot,fu=new ot;class Qi extends qn{constructor(e=new Ji,i=new qp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const c=i[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(c,e);const h=this.morphTargetInfluences;if(f&&h){uu.set(0,0,0);for(let p=0,v=f.length;p<v;p++){const x=h[p],m=f[p];x!==0&&(Pd.fromBufferAttribute(m,e),d?uu.addScaledVector(Pd,x):uu.addScaledVector(Pd.sub(i),x))}i.add(uu)}return i}raycast(e,i){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),su.copy(s.boundingSphere),su.applyMatrix4(f),Fr.copy(e.ray).recast(e.near),!(su.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(su,N_)===null||Fr.origin.distanceToSquared(N_)>(e.far-e.near)**2))&&(C_.copy(f).invert(),Fr.copy(e.ray).applyMatrix4(C_),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Fr)))}_computeIntersections(e,i,s){let c;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,v=f.attributes.uv,x=f.attributes.uv1,m=f.attributes.normal,_=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=_.length;b<R;b++){const S=_[b],y=d[S.materialIndex],O=Math.max(S.start,M.start),z=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let D=O,G=z;D<G;D+=3){const H=h.getX(D),B=h.getX(D+1),k=h.getX(D+2);c=hu(this,y,e,s,v,x,m,H,B,k),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const b=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let S=b,y=R;S<y;S+=3){const O=h.getX(S),z=h.getX(S+1),D=h.getX(S+2);c=hu(this,d,e,s,v,x,m,O,z,D),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,R=_.length;b<R;b++){const S=_[b],y=d[S.materialIndex],O=Math.max(S.start,M.start),z=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let D=O,G=z;D<G;D+=3){const H=D,B=D+1,k=D+2;c=hu(this,y,e,s,v,x,m,H,B,k),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const b=Math.max(0,M.start),R=Math.min(p.count,M.start+M.count);for(let S=b,y=R;S<y;S+=3){const O=S,z=S+1,D=S+2;c=hu(this,d,e,s,v,x,m,O,z,D),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}}}function tb(o,e,i,s,c,f,d,h){let p;if(e.side===$n?p=s.intersectTriangle(d,f,c,!0,h):p=s.intersectTriangle(c,f,d,e.side===hr,h),p===null)return null;fu.copy(h),fu.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(fu);return v<i.near||v>i.far?null:{distance:v,point:fu.clone(),object:o}}function hu(o,e,i,s,c,f,d,h,p,v){o.getVertexPosition(h,ou),o.getVertexPosition(p,lu),o.getVertexPosition(v,cu);const x=tb(o,e,i,s,ou,lu,cu,D_);if(x){const m=new ot;Si.getBarycoord(D_,ou,lu,cu,m),c&&(x.uv=Si.getInterpolatedAttribute(c,h,p,v,m,new Ce)),f&&(x.uv1=Si.getInterpolatedAttribute(f,h,p,v,m,new Ce)),d&&(x.normal=Si.getInterpolatedAttribute(d,h,p,v,m,new ot),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const _={a:h,b:p,c:v,normal:new ot,materialIndex:0};Si.getNormal(ou,lu,cu,_.normal),x.face=_,x.barycoord=m}return x}class Tl extends Ji{constructor(e=1,i=1,s=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const p=[],v=[],x=[],m=[];let _=0,M=0;b("z","y","x",-1,-1,s,i,e,d,f,0),b("z","y","x",1,-1,s,i,-e,d,f,1),b("x","z","y",1,1,e,s,i,c,d,2),b("x","z","y",1,-1,e,s,-i,c,d,3),b("x","y","z",1,-1,e,i,s,c,f,4),b("x","y","z",-1,-1,e,i,-s,c,f,5),this.setIndex(p),this.setAttribute("position",new Zr(v,3)),this.setAttribute("normal",new Zr(x,3)),this.setAttribute("uv",new Zr(m,2));function b(R,S,y,O,z,D,G,H,B,k,L){const C=D/B,V=G/k,at=D/2,et=G/2,ct=H/2,F=B+1,A=k+1;let Z=0,Y=0;const vt=new ot;for(let yt=0;yt<A;yt++){const bt=yt*V-et;for(let Ht=0;Ht<F;Ht++){const se=Ht*C-at;vt[R]=se*O,vt[S]=bt*z,vt[y]=ct,v.push(vt.x,vt.y,vt.z),vt[R]=0,vt[S]=0,vt[y]=H>0?1:-1,x.push(vt.x,vt.y,vt.z),m.push(Ht/B),m.push(1-yt/k),Z+=1}}for(let yt=0;yt<k;yt++)for(let bt=0;bt<B;bt++){const Ht=_+bt+F*yt,se=_+bt+F*(yt+1),N=_+(bt+1)+F*(yt+1),J=_+(bt+1)+F*yt;p.push(Ht,se,J),p.push(se,N,J),Y+=6}h.addGroup(M,Y,L),M+=Y,_+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const c=o[i][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=c.clone():Array.isArray(c)?e[i][s]=c.slice():e[i][s]=c}}return e}function jn(o){const e={};for(let i=0;i<o.length;i++){const s=uo(o[i]);for(const c in s)e[c]=s[c]}return e}function eb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Ox(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const nb={clone:uo,merge:jn};var ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dr extends ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ib,this.fragmentShader=ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=eb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?i.uniforms[c]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[c]={type:"m4",value:d.toArray()}:i.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class zx extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=ba}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new ot,U_=new Ce,L_=new Ce;class yi extends zx{constructor(e=50,i=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Op*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Op*2*Math.atan(Math.tan(gd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,i){return this.getViewBounds(e,U_,L_),i.subVectors(L_,U_)}setViewOffset(e,i,s,c,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(gd*.5*this.fov)/this.zoom,s=2*i,c=this.aspect*s,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,v=d.fullHeight;f+=d.offsetX*c/p,i-=d.offsetY*s/v,c*=d.width/p,s*=d.height/v}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Zs=-90,Ks=1;class rb extends qn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new yi(Zs,Ks,e,i);c.layers=this.layers,this.add(c);const f=new yi(Zs,Ks,e,i);f.layers=this.layers,this.add(f);const d=new yi(Zs,Ks,e,i);d.layers=this.layers,this.add(d);const h=new yi(Zs,Ks,e,i);h.layers=this.layers,this.add(h);const p=new yi(Zs,Ks,e,i);p.layers=this.layers,this.add(p);const v=new yi(Zs,Ks,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,c,f,d,h,p]=i;for(const v of i)this.remove(v);if(e===ba)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Nu)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,v,x]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,c),e.render(i,f),e.setRenderTarget(s,1,c),e.render(i,d),e.setRenderTarget(s,2,c),e.render(i,h),e.setRenderTarget(s,3,c),e.render(i,p),e.setRenderTarget(s,4,c),e.render(i,v),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,c),e.render(i,x),e.setRenderTarget(m,_,M),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Px extends Xn{constructor(e=[],i=oo,s,c,f,d,h,p,v,x){super(e,i,s,c,f,d,h,p,v,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sb extends Qr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},c=[s,s,s,s,s,s];this.texture=new Px(c,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ki}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},c=new Tl(5,5,5),f=new dr({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:cr});f.uniforms.tEquirect.value=i;const d=new Qi(c,f),h=i.minFilter;return i.minFilter===Wr&&(i.minFilter=Ki),new rb(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,c=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,c);e.setRenderTarget(f)}}class gl extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ob={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let c=null,f=null,d=null;const h=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){d=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,s),y=this._getHandJoint(v,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const x=v.joints["index-finger-tip"],m=v.joints["thumb-tip"],_=x.position.distanceTo(m.position),M=.02,b=.005;v.inputState.pinching&&_>M+b?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&_<=M-b&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(c=i.getPose(e.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ob)))}return h!==null&&(h.visible=c!==null),p!==null&&(p.visible=f!==null),v!==null&&(v.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new gl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Yp{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=i}clone(){return new Yp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lb extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ra,this.environmentIntensity=1,this.environmentRotation=new Ra,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class cb{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=Lp,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let c=0,f=this.stride;c<f;c++)this.array[e+c]=i.array[s+c];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new ot;class Uu{constructor(e,i,s,c=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=c}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)kn.fromBufferAttribute(this,i),kn.applyMatrix4(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)kn.fromBufferAttribute(this,i),kn.applyNormalMatrix(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)kn.fromBufferAttribute(this,i),kn.transformDirection(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=Zi(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ve(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Zi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Zi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Zi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Zi(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),c=Ve(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=c,this}setXYZW(e,i,s,c,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),c=Ve(c,this.array),f=Ve(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=c,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const c=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[c+f])}return new Mi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Uu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const c=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[c+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bx extends ho{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qs;const dl=new ot,Js=new ot,$s=new ot,to=new Ce,pl=new Ce,Ix=new an,du=new ot,ml=new ot,pu=new ot,O_=new Ce,Id=new Ce,z_=new Ce;class ub extends qn{constructor(e=new Bx){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Ji;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new cb(i,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Uu(s,3,0,!1)),Qs.setAttribute("uv",new Uu(s,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new Ce(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Ix.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-$s.z);const s=this.material.rotation;let c,f;s!==0&&(f=Math.cos(s),c=Math.sin(s));const d=this.center;mu(du.set(-.5,-.5,0),$s,d,Js,c,f),mu(ml.set(.5,-.5,0),$s,d,Js,c,f),mu(pu.set(.5,.5,0),$s,d,Js,c,f),O_.set(0,0),Id.set(1,0),z_.set(1,1);let h=e.ray.intersectTriangle(du,ml,pu,!1,dl);if(h===null&&(mu(ml.set(-.5,.5,0),$s,d,Js,c,f),Id.set(0,1),h=e.ray.intersectTriangle(du,pu,ml,!1,dl),h===null))return;const p=e.ray.origin.distanceTo(dl);p<e.near||p>e.far||i.push({distance:p,point:dl.clone(),uv:Si.getInterpolation(dl,du,ml,pu,O_,Id,z_,new Ce),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mu(o,e,i,s,c,f){to.subVectors(o,i).addScalar(.5).multiply(s),c!==void 0?(pl.x=f*to.x-c*to.y,pl.y=c*to.x+f*to.y):pl.copy(to),o.copy(e),o.x+=pl.x,o.y+=pl.y,o.applyMatrix4(Ix)}const Fd=new ot,fb=new ot,hb=new de;class kr{constructor(e=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,c){return this.normal.set(e,i,s),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const c=Fd.subVectors(s,i).cross(fb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Fd),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||hb.getNormalMatrix(e),c=this.coplanarPoint(Fd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Ou,gu=new ot;class Fx{constructor(e=new kr,i=new kr,s=new kr,c=new kr,f=new kr,d=new kr){this.planes=[e,i,s,c,f,d]}set(e,i,s,c,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ba){const s=this.planes,c=e.elements,f=c[0],d=c[1],h=c[2],p=c[3],v=c[4],x=c[5],m=c[6],_=c[7],M=c[8],b=c[9],R=c[10],S=c[11],y=c[12],O=c[13],z=c[14],D=c[15];if(s[0].setComponents(p-f,_-v,S-M,D-y).normalize(),s[1].setComponents(p+f,_+v,S+M,D+y).normalize(),s[2].setComponents(p+d,_+x,S+b,D+O).normalize(),s[3].setComponents(p-d,_-x,S-b,D-O).normalize(),s[4].setComponents(p-h,_-m,S-R,D-z).normalize(),i===ba)s[5].setComponents(p+h,_+m,S+R,D+z).normalize();else if(i===Nu)s[5].setComponents(h,m,R,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const i=this.planes,s=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const c=i[s];if(gu.x=c.normal.x>0?e.max.x:e.min.x,gu.y=c.normal.y>0?e.max.y:e.min.y,gu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(gu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hx extends ho{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const P_=new an,zp=new Cx,vu=new Ou,_u=new ot;class db extends qn{constructor(e=new Ji,i=new Hx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,c=this.matrixWorld,f=e.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vu.copy(s.boundingSphere),vu.applyMatrix4(c),vu.radius+=f,e.ray.intersectsSphere(vu)===!1)return;P_.copy(c).invert(),zp.copy(e.ray).applyMatrix4(P_);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,v=s.index,m=s.attributes.position;if(v!==null){const _=Math.max(0,d.start),M=Math.min(v.count,d.start+d.count);for(let b=_,R=M;b<R;b++){const S=v.getX(b);_u.fromBufferAttribute(m,S),B_(_u,S,p,c,e,i,this)}}else{const _=Math.max(0,d.start),M=Math.min(m.count,d.start+d.count);for(let b=_,R=M;b<R;b++)_u.fromBufferAttribute(m,b),B_(_u,b,p,c,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const c=i[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function B_(o,e,i,s,c,f,d){const h=zp.distanceSqToPoint(o);if(h<i){const p=new ot;zp.closestPointToPoint(o,p),p.applyMatrix4(s);const v=c.ray.origin.distanceTo(p);if(v<c.near||v>c.far)return;f.push({distance:v,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class Gx extends Xn{constructor(e,i,s,c,f,d,h,p,v){super(e,i,s,c,f,d,h,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vx extends Xn{constructor(e,i,s=Kr,c,f,d,h=Li,p=Li,v,x=yl){if(x!==yl&&x!==Sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,c,f,d,h,p,x,s,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Al extends Ji{constructor(e=1,i=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:c};const f=e/2,d=i/2,h=Math.floor(s),p=Math.floor(c),v=h+1,x=p+1,m=e/h,_=i/p,M=[],b=[],R=[],S=[];for(let y=0;y<x;y++){const O=y*_-d;for(let z=0;z<v;z++){const D=z*m-f;b.push(D,-O,0),R.push(0,0,1),S.push(z/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let O=0;O<h;O++){const z=O+v*y,D=O+v*(y+1),G=O+1+v*(y+1),H=O+1+v*y;M.push(z,D,H),M.push(D,G,H)}this.setIndex(M),this.setAttribute("position",new Zr(b,3)),this.setAttribute("normal",new Zr(R,3)),this.setAttribute("uv",new Zr(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Al(e.width,e.height,e.widthSegments,e.heightSegments)}}class pb extends ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ME,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mb extends ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gb extends zx{constructor(e=-1,i=1,s=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=c+i,p=c-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=v*this.view.offsetX,d=f+v*this.view.width,h-=x*this.view.offsetY,p=h-x*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class vb extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class _b{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=I_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=I_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function I_(){return performance.now()}function F_(o,e,i,s){const c=xb(s);switch(i){case Sx:return o*e;case Ex:return o*e/c.components*c.byteLength;case Vp:return o*e/c.components*c.byteLength;case bx:return o*e*2/c.components*c.byteLength;case kp:return o*e*2/c.components*c.byteLength;case Mx:return o*e*3/c.components*c.byteLength;case Ui:return o*e*4/c.components*c.byteLength;case jp:return o*e*4/c.components*c.byteLength;case Mu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:case up:return Math.max(o,16)*Math.max(e,8)/4;case op:case cp:return Math.max(o,8)*Math.max(e,8)/2;case fp:case hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Au:case wp:case Cp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Tx:case Np:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Dp:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function xb(o){switch(o){case Aa:case _x:return{byteLength:1,components:1};case _l:case xx:case Ml:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Kr:case Fp:case Ea:return{byteLength:4,components:1};case yx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ip}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ip);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kx(){let o=null,e=!1,i=null,s=null;function c(f,d){i(f,d),s=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function yb(o){const e=new WeakMap;function i(h,p){const v=h.array,x=h.usage,m=v.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,v,x),h.onUploadCallback();let M;if(v instanceof Float32Array)M=o.FLOAT;else if(v instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)M=o.SHORT;else if(v instanceof Uint32Array)M=o.UNSIGNED_INT;else if(v instanceof Int32Array)M=o.INT;else if(v instanceof Int8Array)M=o.BYTE;else if(v instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:_,type:M,bytesPerElement:v.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,p,v){const x=p.array,m=p.updateRanges;if(o.bindBuffer(v,h),m.length===0)o.bufferSubData(v,0,x);else{m.sort((M,b)=>M.start-b.start);let _=0;for(let M=1;M<m.length;M++){const b=m[_],R=m[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++_,m[_]=R)}m.length=_+1;for(let M=0,b=m.length;M<b;M++){const R=m[M];o.bufferSubData(v,R.start*x.BYTES_PER_ELEMENT,x,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const v=e.get(h);if(v===void 0)e.set(h,i(h,p));else if(v.version<h.version){if(v.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,h,p),v.version=h.version}}return{get:c,remove:f,update:d}}var Sb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Eb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ab=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Db=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ub=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ob=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$b=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,aT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_T=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ST=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,MT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ET=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,NT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,OT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,BT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,FT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,HT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,KT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$T=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,aA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,RA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,CA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,NA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,LA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,OA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,FA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,GA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,XA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ZA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,JA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$A=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:Sb,alphahash_pars_fragment:Mb,alphamap_fragment:Eb,alphamap_pars_fragment:bb,alphatest_fragment:Tb,alphatest_pars_fragment:Ab,aomap_fragment:Rb,aomap_pars_fragment:wb,batching_pars_vertex:Cb,batching_vertex:Nb,begin_vertex:Db,beginnormal_vertex:Ub,bsdfs:Lb,iridescence_fragment:Ob,bumpmap_pars_fragment:zb,clipping_planes_fragment:Pb,clipping_planes_pars_fragment:Bb,clipping_planes_pars_vertex:Ib,clipping_planes_vertex:Fb,color_fragment:Hb,color_pars_fragment:Gb,color_pars_vertex:Vb,color_vertex:kb,common:jb,cube_uv_reflection_fragment:Xb,defaultnormal_vertex:qb,displacementmap_pars_vertex:Yb,displacementmap_vertex:Wb,emissivemap_fragment:Zb,emissivemap_pars_fragment:Kb,colorspace_fragment:Qb,colorspace_pars_fragment:Jb,envmap_fragment:$b,envmap_common_pars_fragment:tT,envmap_pars_fragment:eT,envmap_pars_vertex:nT,envmap_physical_pars_fragment:dT,envmap_vertex:iT,fog_vertex:aT,fog_pars_vertex:rT,fog_fragment:sT,fog_pars_fragment:oT,gradientmap_pars_fragment:lT,lightmap_pars_fragment:cT,lights_lambert_fragment:uT,lights_lambert_pars_fragment:fT,lights_pars_begin:hT,lights_toon_fragment:pT,lights_toon_pars_fragment:mT,lights_phong_fragment:gT,lights_phong_pars_fragment:vT,lights_physical_fragment:_T,lights_physical_pars_fragment:xT,lights_fragment_begin:yT,lights_fragment_maps:ST,lights_fragment_end:MT,logdepthbuf_fragment:ET,logdepthbuf_pars_fragment:bT,logdepthbuf_pars_vertex:TT,logdepthbuf_vertex:AT,map_fragment:RT,map_pars_fragment:wT,map_particle_fragment:CT,map_particle_pars_fragment:NT,metalnessmap_fragment:DT,metalnessmap_pars_fragment:UT,morphinstance_vertex:LT,morphcolor_vertex:OT,morphnormal_vertex:zT,morphtarget_pars_vertex:PT,morphtarget_vertex:BT,normal_fragment_begin:IT,normal_fragment_maps:FT,normal_pars_fragment:HT,normal_pars_vertex:GT,normal_vertex:VT,normalmap_pars_fragment:kT,clearcoat_normal_fragment_begin:jT,clearcoat_normal_fragment_maps:XT,clearcoat_pars_fragment:qT,iridescence_pars_fragment:YT,opaque_fragment:WT,packing:ZT,premultiplied_alpha_fragment:KT,project_vertex:QT,dithering_fragment:JT,dithering_pars_fragment:$T,roughnessmap_fragment:tA,roughnessmap_pars_fragment:eA,shadowmap_pars_fragment:nA,shadowmap_pars_vertex:iA,shadowmap_vertex:aA,shadowmask_pars_fragment:rA,skinbase_vertex:sA,skinning_pars_vertex:oA,skinning_vertex:lA,skinnormal_vertex:cA,specularmap_fragment:uA,specularmap_pars_fragment:fA,tonemapping_fragment:hA,tonemapping_pars_fragment:dA,transmission_fragment:pA,transmission_pars_fragment:mA,uv_pars_fragment:gA,uv_pars_vertex:vA,uv_vertex:_A,worldpos_vertex:xA,background_vert:yA,background_frag:SA,backgroundCube_vert:MA,backgroundCube_frag:EA,cube_vert:bA,cube_frag:TA,depth_vert:AA,depth_frag:RA,distanceRGBA_vert:wA,distanceRGBA_frag:CA,equirect_vert:NA,equirect_frag:DA,linedashed_vert:UA,linedashed_frag:LA,meshbasic_vert:OA,meshbasic_frag:zA,meshlambert_vert:PA,meshlambert_frag:BA,meshmatcap_vert:IA,meshmatcap_frag:FA,meshnormal_vert:HA,meshnormal_frag:GA,meshphong_vert:VA,meshphong_frag:kA,meshphysical_vert:jA,meshphysical_frag:XA,meshtoon_vert:qA,meshtoon_frag:YA,points_vert:WA,points_frag:ZA,shadow_vert:KA,shadow_frag:QA,sprite_vert:JA,sprite_frag:$A},Lt={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Yi={basic:{uniforms:jn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:jn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:jn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:jn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:jn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:jn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:jn([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:jn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:jn([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:jn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:jn([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:jn([Lt.common,Lt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:jn([Lt.lights,Lt.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Yi.physical={uniforms:jn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const xu={r:0,b:0,g:0},Gr=new Ra,t2=new an;function e2(o,e,i,s,c,f,d){const h=new Oe(0);let p=f===!0?0:1,v,x,m=null,_=0,M=null;function b(z){let D=z.isScene===!0?z.background:null;return D&&D.isTexture&&(D=(z.backgroundBlurriness>0?i:e).get(D)),D}function R(z){let D=!1;const G=b(z);G===null?y(h,p):G&&G.isColor&&(y(G,1),D=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,d):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(z,D){const G=b(D);G&&(G.isCubeTexture||G.mapping===Lu)?(x===void 0&&(x=new Qi(new Tl(1,1,1),new dr({name:"BackgroundCubeMaterial",uniforms:uo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(H,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(x)),Gr.copy(D.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),x.material.uniforms.envMap.value=G,x.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(t2.makeRotationFromEuler(Gr)),x.material.toneMapped=Ue.getTransfer(G.colorSpace)!==Ge,(m!==G||_!==G.version||M!==o.toneMapping)&&(x.material.needsUpdate=!0,m=G,_=G.version,M=o.toneMapping),x.layers.enableAll(),z.unshift(x,x.geometry,x.material,0,0,null)):G&&G.isTexture&&(v===void 0&&(v=new Qi(new Al(2,2),new dr({name:"BackgroundMaterial",uniforms:uo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(v)),v.material.uniforms.t2D.value=G,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.toneMapped=Ue.getTransfer(G.colorSpace)!==Ge,G.matrixAutoUpdate===!0&&G.updateMatrix(),v.material.uniforms.uvTransform.value.copy(G.matrix),(m!==G||_!==G.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=G,_=G.version,M=o.toneMapping),v.layers.enableAll(),z.unshift(v,v.geometry,v.material,0,0,null))}function y(z,D){z.getRGB(xu,Ox(o)),s.buffers.color.setClear(xu.r,xu.g,xu.b,D,d)}function O(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return h},setClearColor:function(z,D=1){h.set(z),p=D,y(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(z){p=z,y(h,p)},render:R,addToRenderList:S,dispose:O}}function n2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=_(null);let f=c,d=!1;function h(C,V,at,et,ct){let F=!1;const A=m(et,at,V);f!==A&&(f=A,v(f.object)),F=M(C,et,at,ct),F&&b(C,et,at,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(F||d)&&(d=!1,D(C,V,at,et),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function p(){return o.createVertexArray()}function v(C){return o.bindVertexArray(C)}function x(C){return o.deleteVertexArray(C)}function m(C,V,at){const et=at.wireframe===!0;let ct=s[C.id];ct===void 0&&(ct={},s[C.id]=ct);let F=ct[V.id];F===void 0&&(F={},ct[V.id]=F);let A=F[et];return A===void 0&&(A=_(p()),F[et]=A),A}function _(C){const V=[],at=[],et=[];for(let ct=0;ct<i;ct++)V[ct]=0,at[ct]=0,et[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:at,attributeDivisors:et,object:C,attributes:{},index:null}}function M(C,V,at,et){const ct=f.attributes,F=V.attributes;let A=0;const Z=at.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const yt=ct[Y];let bt=F[Y];if(bt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;A++}return f.attributesNum!==A||f.index!==et}function b(C,V,at,et){const ct={},F=V.attributes;let A=0;const Z=at.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let yt=F[Y];yt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor));const bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),ct[Y]=bt,A++}f.attributes=ct,f.attributesNum=A,f.index=et}function R(){const C=f.newAttributes;for(let V=0,at=C.length;V<at;V++)C[V]=0}function S(C){y(C,0)}function y(C,V){const at=f.newAttributes,et=f.enabledAttributes,ct=f.attributeDivisors;at[C]=1,et[C]===0&&(o.enableVertexAttribArray(C),et[C]=1),ct[C]!==V&&(o.vertexAttribDivisor(C,V),ct[C]=V)}function O(){const C=f.newAttributes,V=f.enabledAttributes;for(let at=0,et=V.length;at<et;at++)V[at]!==C[at]&&(o.disableVertexAttribArray(at),V[at]=0)}function z(C,V,at,et,ct,F,A){A===!0?o.vertexAttribIPointer(C,V,at,ct,F):o.vertexAttribPointer(C,V,at,et,ct,F)}function D(C,V,at,et){R();const ct=et.attributes,F=at.getAttributes(),A=V.defaultAttributeValues;for(const Z in F){const Y=F[Z];if(Y.location>=0){let vt=ct[Z];if(vt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const yt=vt.normalized,bt=vt.itemSize,Ht=e.get(vt);if(Ht===void 0)continue;const se=Ht.buffer,N=Ht.type,J=Ht.bytesPerElement,_t=N===o.INT||N===o.UNSIGNED_INT||vt.gpuType===Fp;if(vt.isInterleavedBufferAttribute){const ht=vt.data,Tt=ht.stride,kt=vt.offset;if(ht.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Y.locationSize;Dt++)y(Y.location+Dt,ht.meshPerAttribute);C.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Dt=0;Dt<Y.locationSize;Dt++)S(Y.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,se);for(let Dt=0;Dt<Y.locationSize;Dt++)z(Y.location+Dt,bt/Y.locationSize,N,yt,Tt*J,(kt+bt/Y.locationSize*Dt)*J,_t)}else{if(vt.isInstancedBufferAttribute){for(let ht=0;ht<Y.locationSize;ht++)y(Y.location+ht,vt.meshPerAttribute);C.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ht=0;ht<Y.locationSize;ht++)S(Y.location+ht);o.bindBuffer(o.ARRAY_BUFFER,se);for(let ht=0;ht<Y.locationSize;ht++)z(Y.location+ht,bt/Y.locationSize,N,yt,bt*J,bt/Y.locationSize*ht*J,_t)}}else if(A!==void 0){const yt=A[Z];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(Y.location,yt);break;case 3:o.vertexAttrib3fv(Y.location,yt);break;case 4:o.vertexAttrib4fv(Y.location,yt);break;default:o.vertexAttrib1fv(Y.location,yt)}}}}O()}function G(){k();for(const C in s){const V=s[C];for(const at in V){const et=V[at];for(const ct in et)x(et[ct].object),delete et[ct];delete V[at]}delete s[C]}}function H(C){if(s[C.id]===void 0)return;const V=s[C.id];for(const at in V){const et=V[at];for(const ct in et)x(et[ct].object),delete et[ct];delete V[at]}delete s[C.id]}function B(C){for(const V in s){const at=s[V];if(at[C.id]===void 0)continue;const et=at[C.id];for(const ct in et)x(et[ct].object),delete et[ct];delete at[C.id]}}function k(){L(),d=!0,f!==c&&(f=c,v(f.object))}function L(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:k,resetDefaultState:L,dispose:G,releaseStatesOfGeometry:H,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:S,disableUnusedAttributes:O}}function i2(o,e,i){let s;function c(v){s=v}function f(v,x){o.drawArrays(s,v,x),i.update(x,s,1)}function d(v,x,m){m!==0&&(o.drawArraysInstanced(s,v,x,m),i.update(x,s,m))}function h(v,x,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,x,0,m);let M=0;for(let b=0;b<m;b++)M+=x[b];i.update(M,s,1)}function p(v,x,m,_){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<v.length;b++)d(v[b],x[b],_[b]);else{M.multiDrawArraysInstancedWEBGL(s,v,0,x,0,_,0,m);let b=0;for(let R=0;R<m;R++)b+=x[R]*_[R];i.update(b,s,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function a2(o,e,i,s){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(B){return!(B!==Ui&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const k=B===Ml&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Aa&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Ea&&!k)}function p(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const x=p(v);x!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",x,"instead."),v=x);const m=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=b>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:v,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:O,maxVaryings:z,maxFragmentUniforms:D,vertexTextures:G,maxSamples:H}}function r2(o){const e=this;let i=null,s=0,c=!1,f=!1;const d=new kr,h=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const M=m.length!==0||_||s!==0||c;return c=_,s=m.length,M},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,_){i=x(m,_,0)},this.setState=function(m,_,M){const b=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!c||b===null||b.length===0||f&&!S)f?x(null):v();else{const O=f?0:s,z=O*4;let D=y.clippingState||null;p.value=D,D=x(b,_,z,M);for(let G=0;G!==z;++G)D[G]=i[G];y.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=O}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(m,_,M,b){const R=m!==null?m.length:0;let S=null;if(R!==0){if(S=p.value,b!==!0||S===null){const y=M+R*4,O=_.matrixWorldInverse;h.getNormalMatrix(O),(S===null||S.length<y)&&(S=new Float32Array(y));for(let z=0,D=M;z!==R;++z,D+=4)d.copy(m[z]).applyMatrix4(O,h),d.normal.toArray(S,D),S[D+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function s2(o){let e=new WeakMap;function i(d,h){return h===ip?d.mapping=oo:h===ap&&(d.mapping=lo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ip||h===ap)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new sb(p.height);return v.fromEquirectangularTexture(o,d),e.set(d,v),d.addEventListener("dispose",c),i(v.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const io=4,H_=[.125,.215,.35,.446,.526,.582],qr=20,Hd=new gb,G_=new Oe;let Gd=null,Vd=0,kd=0,jd=!1;const jr=(1+Math.sqrt(5))/2,eo=1/jr,V_=[new ot(-jr,eo,0),new ot(jr,eo,0),new ot(-eo,0,jr),new ot(eo,0,jr),new ot(0,jr,-eo),new ot(0,jr,eo),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],o2=new ot;class k_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,c=100,f={}){const{size:d=256,position:h=o2}=f;Gd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,c,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gd,Vd,kd),this._renderer.xr.enabled=jd,e.scissorTest=!1,yu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===oo||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Ml,format:Ui,colorSpace:co,depthBuffer:!1},c=j_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j_(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l2(f)),this._blurMaterial=c2(f,e,i)}return c}_compileMaterial(e){const i=new Qi(this._lodPlanes[0],e);this._renderer.compile(i,Hd)}_sceneToCubeUV(e,i,s,c,f){const p=new yi(90,1,i,s),v=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,M=m.toneMapping;m.getClearColor(G_),m.toneMapping=ur,m.autoClear=!1;const b=new qp({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),R=new Qi(new Tl,b);let S=!1;const y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,S=!0):(b.color.copy(G_),S=!0);for(let O=0;O<6;O++){const z=O%3;z===0?(p.up.set(0,v[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+x[O],f.y,f.z)):z===1?(p.up.set(0,0,v[O]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+x[O],f.z)):(p.up.set(0,v[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+x[O]));const D=this._cubeSize;yu(c,z*D,O>2?D:0,D,D),m.setRenderTarget(c),S&&m.render(R,p),m.render(e,p)}R.geometry.dispose(),R.material.dispose(),m.toneMapping=M,m.autoClear=_,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,c=e.mapping===oo||e.mapping===lo;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=q_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=X_());const f=c?this._cubemapMaterial:this._equirectMaterial,d=new Qi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const p=this._cubeSize;yu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,Hd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=V_[(c-f-1)%V_.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,c,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,c,"latitudinal",f),this._halfBlur(d,e,s,s,c,"longitudinal",f)}_halfBlur(e,i,s,c,f,d,h){const p=this._renderer,v=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,m=new Qi(this._lodPlanes[c],v),_=v.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qr-1),R=f/b,S=isFinite(f)?1+Math.floor(x*R):qr;S>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qr}`);const y=[];let O=0;for(let B=0;B<qr;++B){const k=B/R,L=Math.exp(-k*k/2);y.push(L),B===0?O+=L:B<S&&(O+=2*L)}for(let B=0;B<y.length;B++)y[B]=y[B]/O;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=y,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:z}=this;_.dTheta.value=b,_.mipInt.value=z-s;const D=this._sizeLods[c],G=3*D*(c>z-io?c-z+io:0),H=4*(this._cubeSize-D);yu(i,G,H,3*D,2*D),p.setRenderTarget(i),p.render(m,Hd)}}function l2(o){const e=[],i=[],s=[];let c=o;const f=o-io+1+H_.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);i.push(h);let p=1/h;d>o-io?p=H_[d-o+io-1]:d===0&&(p=0),s.push(p);const v=1/(h-2),x=-v,m=1+v,_=[x,x,m,x,m,m,x,x,m,m,x,m],M=6,b=6,R=3,S=2,y=1,O=new Float32Array(R*b*M),z=new Float32Array(S*b*M),D=new Float32Array(y*b*M);for(let H=0;H<M;H++){const B=H%3*2/3-1,k=H>2?0:-1,L=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];O.set(L,R*b*H),z.set(_,S*b*H);const C=[H,H,H,H,H,H];D.set(C,y*b*H)}const G=new Ji;G.setAttribute("position",new Mi(O,R)),G.setAttribute("uv",new Mi(z,S)),G.setAttribute("faceIndex",new Mi(D,y)),e.push(G),c>io&&c--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function j_(o,e,i){const s=new Qr(o,e,i);return s.texture.mapping=Lu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function yu(o,e,i,s,c){o.viewport.set(e,i,s,c),o.scissor.set(e,i,s,c)}function c2(o,e,i){const s=new Float32Array(qr),c=new ot(0,1,0);return new dr({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function X_(){return new dr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function q_(){return new dr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Wp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u2(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,v=p===ip||p===ap,x=p===oo||p===lo;if(v||x){let m=e.get(h);const _=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new k_(o)),m=v?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const M=h.image;return v&&M&&M.height>0||x&&M&&c(M)?(i===null&&(i=new k_(o)),m=v?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function c(h){let p=0;const v=6;for(let x=0;x<v;x++)h[x]!==void 0&&p++;return p===v}function f(h){const p=h.target;p.removeEventListener("dispose",f);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function f2(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return e[s]=c,c}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const c=i(s);return c===null&&Ru("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function h2(o,e,i,s){const c={},f=new WeakMap;function d(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);_.removeEventListener("dispose",d),delete c[_.id];const M=f.get(_);M&&(e.remove(M),f.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(m,_){return c[_.id]===!0||(_.addEventListener("dispose",d),c[_.id]=!0,i.memory.geometries++),_}function p(m){const _=m.attributes;for(const M in _)e.update(_[M],o.ARRAY_BUFFER)}function v(m){const _=[],M=m.index,b=m.attributes.position;let R=0;if(M!==null){const O=M.array;R=M.version;for(let z=0,D=O.length;z<D;z+=3){const G=O[z+0],H=O[z+1],B=O[z+2];_.push(G,H,H,B,B,G)}}else if(b!==void 0){const O=b.array;R=b.version;for(let z=0,D=O.length/3-1;z<D;z+=3){const G=z+0,H=z+1,B=z+2;_.push(G,H,H,B,B,G)}}else return;const S=new(Rx(_)?Lx:Ux)(_,1);S.version=R;const y=f.get(m);y&&e.remove(y),f.set(m,S)}function x(m){const _=f.get(m);if(_){const M=m.index;M!==null&&_.version<M.version&&v(m)}else v(m);return f.get(m)}return{get:h,update:p,getWireframeAttribute:x}}function d2(o,e,i){let s;function c(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function p(_,M){o.drawElements(s,M,f,_*d),i.update(M,s,1)}function v(_,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,_*d,b),i.update(M,s,b))}function x(_,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,_,0,b);let S=0;for(let y=0;y<b;y++)S+=M[y];i.update(S,s,1)}function m(_,M,b,R){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<_.length;y++)v(_[y]/d,M[y],R[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,_,0,R,0,b);let y=0;for(let O=0;O<b;O++)y+=M[O]*R[O];i.update(y,s,1)}}this.setMode=c,this.setIndex=h,this.render=p,this.renderInstances=v,this.renderMultiDraw=x,this.renderMultiDrawInstances=m}function p2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:s}}function m2(o,e,i){const s=new WeakMap,c=new on;function f(d,h,p){const v=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=x!==void 0?x.length:0;let _=s.get(h);if(_===void 0||_.count!==m){let C=function(){k.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var M=C;_!==void 0&&_.texture.dispose();const b=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),R===!0&&(D=2),S===!0&&(D=3);let G=h.attributes.position.count*D,H=1;G>e.maxTextureSize&&(H=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const B=new Float32Array(G*H*4*m),k=new wx(B,G,H,m);k.type=Ea,k.needsUpdate=!0;const L=D*4;for(let V=0;V<m;V++){const at=y[V],et=O[V],ct=z[V],F=G*H*4*V;for(let A=0;A<at.count;A++){const Z=A*L;b===!0&&(c.fromBufferAttribute(at,A),B[F+Z+0]=c.x,B[F+Z+1]=c.y,B[F+Z+2]=c.z,B[F+Z+3]=0),R===!0&&(c.fromBufferAttribute(et,A),B[F+Z+4]=c.x,B[F+Z+5]=c.y,B[F+Z+6]=c.z,B[F+Z+7]=0),S===!0&&(c.fromBufferAttribute(ct,A),B[F+Z+8]=c.x,B[F+Z+9]=c.y,B[F+Z+10]=c.z,B[F+Z+11]=ct.itemSize===4?c.w:1)}}_={count:m,texture:k,size:new Ce(G,H)},s.set(h,_),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<v.length;S++)b+=v[S];const R=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:f}}function g2(o,e,i,s){let c=new WeakMap;function f(p){const v=s.render.frame,x=p.geometry,m=e.get(p,x);if(c.get(m)!==v&&(e.update(m),c.set(m,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),c.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const _=p.skeleton;c.get(_)!==v&&(_.update(),c.set(_,v))}return m}function d(){c=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:d}}const jx=new Xn,Y_=new Vx(1,1),Xx=new wx,qx=new kE,Yx=new Px,W_=[],Z_=[],K_=new Float32Array(16),Q_=new Float32Array(9),J_=new Float32Array(4);function po(o,e,i){const s=o[0];if(s<=0||s>0)return o;const c=e*i;let f=W_[c];if(f===void 0&&(f=new Float32Array(c),W_[c]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function zu(o,e){let i=Z_[e];i===void 0&&(i=new Int32Array(e),Z_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function v2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function _2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function x2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function y2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function S2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,s))return;J_.set(s),o.uniformMatrix2fv(this.addr,!1,J_),_n(i,s)}}function M2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,s))return;Q_.set(s),o.uniformMatrix3fv(this.addr,!1,Q_),_n(i,s)}}function E2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,s))return;K_.set(s),o.uniformMatrix4fv(this.addr,!1,K_),_n(i,s)}}function b2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function T2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function A2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function R2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function w2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function C2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function N2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function D2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function U2(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(Y_.compareFunction=Ax,f=Y_):f=jx,i.setTexture2D(e||f,c)}function L2(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),i.setTexture3D(e||qx,c)}function O2(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),i.setTextureCube(e||Yx,c)}function z2(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),i.setTexture2DArray(e||Xx,c)}function P2(o){switch(o){case 5126:return v2;case 35664:return _2;case 35665:return x2;case 35666:return y2;case 35674:return S2;case 35675:return M2;case 35676:return E2;case 5124:case 35670:return b2;case 35667:case 35671:return T2;case 35668:case 35672:return A2;case 35669:case 35673:return R2;case 5125:return w2;case 36294:return C2;case 36295:return N2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return z2}}function B2(o,e){o.uniform1fv(this.addr,e)}function I2(o,e){const i=po(e,this.size,2);o.uniform2fv(this.addr,i)}function F2(o,e){const i=po(e,this.size,3);o.uniform3fv(this.addr,i)}function H2(o,e){const i=po(e,this.size,4);o.uniform4fv(this.addr,i)}function G2(o,e){const i=po(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function V2(o,e){const i=po(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function k2(o,e){const i=po(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function j2(o,e){o.uniform1iv(this.addr,e)}function X2(o,e){o.uniform2iv(this.addr,e)}function q2(o,e){o.uniform3iv(this.addr,e)}function Y2(o,e){o.uniform4iv(this.addr,e)}function W2(o,e){o.uniform1uiv(this.addr,e)}function Z2(o,e){o.uniform2uiv(this.addr,e)}function K2(o,e){o.uniform3uiv(this.addr,e)}function Q2(o,e){o.uniform4uiv(this.addr,e)}function J2(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)i.setTexture2D(e[d]||jx,f[d])}function $2(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)i.setTexture3D(e[d]||qx,f[d])}function tR(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)i.setTextureCube(e[d]||Yx,f[d])}function eR(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)i.setTexture2DArray(e[d]||Xx,f[d])}function nR(o){switch(o){case 5126:return B2;case 35664:return I2;case 35665:return F2;case 35666:return H2;case 35674:return G2;case 35675:return V2;case 35676:return k2;case 5124:case 35670:return j2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return Y2;case 5125:return W2;case 36294:return Z2;case 36295:return K2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}class iR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=P2(i.type)}}class aR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=nR(i.type)}}class rR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(e,i[h.id],s)}}}const Xd=/(\w+)(\])?(\[|\.)?/g;function $_(o,e){o.seq.push(e),o.map[e.id]=e}function sR(o,e,i){const s=o.name,c=s.length;for(Xd.lastIndex=0;;){const f=Xd.exec(s),d=Xd.lastIndex;let h=f[1];const p=f[2]==="]",v=f[3];if(p&&(h=h|0),v===void 0||v==="["&&d+2===c){$_(i,v===void 0?new iR(h,o,e):new aR(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new rR(h),$_(i,m)),i=m}}}class wu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=e.getActiveUniform(i,c),d=e.getUniformLocation(i,f.name);sR(f,d,this)}}setValue(e,i,s,c){const f=this.map[i];f!==void 0&&f.setValue(e,s,c)}setOptional(e,i,s){const c=i[s];c!==void 0&&this.setValue(e,s,c)}static upload(e,i,s,c){for(let f=0,d=i.length;f!==d;++f){const h=i[f],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,c)}}static seqWithValue(e,i){const s=[];for(let c=0,f=e.length;c!==f;++c){const d=e[c];d.id in i&&s.push(d)}return s}}function tx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const oR=37297;let lR=0;function cR(o,e){const i=o.split(`
`),s=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=c;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const ex=new de;function uR(o){Ue._getMatrix(ex,Ue.workingColorSpace,o);const e=`mat3( ${ex.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Cu:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function nx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+cR(o.getShaderSource(e),d)}else return c}function fR(o,e){const i=uR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function hR(o,e){let i;switch(e){case pE:i="Linear";break;case mE:i="Reinhard";break;case gE:i="Cineon";break;case vE:i="ACESFilmic";break;case xE:i="AgX";break;case yE:i="Neutral";break;case _E:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Su=new ot;function dR(){Ue.getLuminanceCoefficients(Su);const o=Su.x.toFixed(4),e=Su.y.toFixed(4),i=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function mR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function gR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(e,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function vl(o){return o!==""}function ix(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ax(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(vR,xR)}const _R=new Map;function xR(o,e){let i=pe[e];if(i===void 0){const s=_R.get(e);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Pp(i)}const yR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rx(o){return o.replace(yR,SR)}function SR(o,e,i,s){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function sx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function MR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Y1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function ER(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case oo:case lo:e="ENVMAP_TYPE_CUBE";break;case Lu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function TR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gx:e="ENVMAP_BLENDING_MULTIPLY";break;case hE:e="ENVMAP_BLENDING_MIX";break;case dE:e="ENVMAP_BLENDING_ADD";break}return e}function AR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function RR(o,e,i,s){const c=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=MR(i),v=ER(i),x=bR(i),m=TR(i),_=AR(i),M=pR(i),b=mR(f),R=c.createProgram();let S,y,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(vl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(vl).join(`
`),y.length>0&&(y+=`
`)):(S=[sx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),y=[sx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+x:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ur?"#define TONE_MAPPING":"",i.toneMapping!==ur?pe.tonemapping_pars_fragment:"",i.toneMapping!==ur?hR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,fR("linearToOutputTexel",i.outputColorSpace),dR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),d=Pp(d),d=ix(d,i),d=ax(d,i),h=Pp(h),h=ix(h,i),h=ax(h,i),d=rx(d),h=rx(h),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===g_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===g_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const z=O+S+d,D=O+y+h,G=tx(c,c.VERTEX_SHADER,z),H=tx(c,c.FRAGMENT_SHADER,D);c.attachShader(R,G),c.attachShader(R,H),i.index0AttributeName!==void 0?c.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(R,0,"position"),c.linkProgram(R);function B(V){if(o.debug.checkShaderErrors){const at=c.getProgramInfoLog(R).trim(),et=c.getShaderInfoLog(G).trim(),ct=c.getShaderInfoLog(H).trim();let F=!0,A=!0;if(c.getProgramParameter(R,c.LINK_STATUS)===!1)if(F=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,R,G,H);else{const Z=nx(c,G,"vertex"),Y=nx(c,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(R,c.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+at+`
`+Z+`
`+Y)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(et===""||ct==="")&&(A=!1);A&&(V.diagnostics={runnable:F,programLog:at,vertexShader:{log:et,prefix:S},fragmentShader:{log:ct,prefix:y}})}c.deleteShader(G),c.deleteShader(H),k=new wu(c,R),L=gR(c,R)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let L;this.getAttributes=function(){return L===void 0&&B(this),L};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=c.getProgramParameter(R,oR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=lR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=G,this.fragmentShader=H,this}let wR=0;class CR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new NR(e),i.set(e,s)),s}}class NR{constructor(e){this.id=wR++,this.code=e,this.usedTimes=0}}function DR(o,e,i,s,c,f,d){const h=new Nx,p=new CR,v=new Set,x=[],m=c.logarithmicDepthBuffer,_=c.vertexTextures;let M=c.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(L){return v.add(L),L===0?"uv":`uv${L}`}function S(L,C,V,at,et){const ct=at.fog,F=et.geometry,A=L.isMeshStandardMaterial?at.environment:null,Z=(L.isMeshStandardMaterial?i:e).get(L.envMap||A),Y=Z&&Z.mapping===Lu?Z.image.height:null,vt=b[L.type];L.precision!==null&&(M=c.getMaxPrecision(L.precision),M!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",M,"instead."));const yt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,bt=yt!==void 0?yt.length:0;let Ht=0;F.morphAttributes.position!==void 0&&(Ht=1),F.morphAttributes.normal!==void 0&&(Ht=2),F.morphAttributes.color!==void 0&&(Ht=3);let se,N,J,_t;if(vt){const Te=Yi[vt];se=Te.vertexShader,N=Te.fragmentShader}else se=L.vertexShader,N=L.fragmentShader,p.update(L),J=p.getVertexShaderID(L),_t=p.getFragmentShaderID(L);const ht=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),kt=et.isInstancedMesh===!0,Dt=et.isBatchedMesh===!0,wt=!!L.map,It=!!L.matcap,oe=!!Z,X=!!L.aoMap,pn=!!L.lightMap,le=!!L.bumpMap,Jt=!!L.normalMap,Ct=!!L.displacementMap,Se=!!L.emissiveMap,qt=!!L.metalnessMap,P=!!L.roughnessMap,T=L.anisotropy>0,rt=L.clearcoat>0,gt=L.dispersion>0,St=L.iridescence>0,mt=L.sheen>0,Xt=L.transmission>0,Ot=T&&!!L.anisotropyMap,Zt=rt&&!!L.clearcoatMap,te=rt&&!!L.clearcoatNormalMap,Mt=rt&&!!L.clearcoatRoughnessMap,Vt=St&&!!L.iridescenceMap,ee=St&&!!L.iridescenceThicknessMap,ie=mt&&!!L.sheenColorMap,Gt=mt&&!!L.sheenRoughnessMap,ge=!!L.specularMap,ue=!!L.specularColorMap,Fe=!!L.specularIntensityMap,q=Xt&&!!L.transmissionMap,Pt=Xt&&!!L.thicknessMap,ft=!!L.gradientMap,xt=!!L.alphaMap,zt=L.alphaTest>0,Bt=!!L.alphaHash,ce=!!L.extensions;let Qe=ur;L.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const xn={shaderID:vt,shaderType:L.type,shaderName:L.name,vertexShader:se,fragmentShader:N,defines:L.defines,customVertexShaderID:J,customFragmentShaderID:_t,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:M,batching:Dt,batchingColor:Dt&&et._colorsTexture!==null,instancing:kt,instancingColor:kt&&et.instanceColor!==null,instancingMorph:kt&&et.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:co,alphaToCoverage:!!L.alphaToCoverage,map:wt,matcap:It,envMap:oe,envMapMode:oe&&Z.mapping,envMapCubeUVHeight:Y,aoMap:X,lightMap:pn,bumpMap:le,normalMap:Jt,displacementMap:_&&Ct,emissiveMap:Se,normalMapObjectSpace:Jt&&L.normalMapType===TE,normalMapTangentSpace:Jt&&L.normalMapType===bE,metalnessMap:qt,roughnessMap:P,anisotropy:T,anisotropyMap:Ot,clearcoat:rt,clearcoatMap:Zt,clearcoatNormalMap:te,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:St,iridescenceMap:Vt,iridescenceThicknessMap:ee,sheen:mt,sheenColorMap:ie,sheenRoughnessMap:Gt,specularMap:ge,specularColorMap:ue,specularIntensityMap:Fe,transmission:Xt,transmissionMap:q,thicknessMap:Pt,gradientMap:ft,opaque:L.transparent===!1&&L.blending===ao&&L.alphaToCoverage===!1,alphaMap:xt,alphaTest:zt,alphaHash:Bt,combine:L.combine,mapUv:wt&&R(L.map.channel),aoMapUv:X&&R(L.aoMap.channel),lightMapUv:pn&&R(L.lightMap.channel),bumpMapUv:le&&R(L.bumpMap.channel),normalMapUv:Jt&&R(L.normalMap.channel),displacementMapUv:Ct&&R(L.displacementMap.channel),emissiveMapUv:Se&&R(L.emissiveMap.channel),metalnessMapUv:qt&&R(L.metalnessMap.channel),roughnessMapUv:P&&R(L.roughnessMap.channel),anisotropyMapUv:Ot&&R(L.anisotropyMap.channel),clearcoatMapUv:Zt&&R(L.clearcoatMap.channel),clearcoatNormalMapUv:te&&R(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&R(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&R(L.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&R(L.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&R(L.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&R(L.sheenRoughnessMap.channel),specularMapUv:ge&&R(L.specularMap.channel),specularColorMapUv:ue&&R(L.specularColorMap.channel),specularIntensityMapUv:Fe&&R(L.specularIntensityMap.channel),transmissionMapUv:q&&R(L.transmissionMap.channel),thicknessMapUv:Pt&&R(L.thicknessMap.channel),alphaMapUv:xt&&R(L.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Jt||T),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!F.attributes.uv&&(wt||xt),fog:!!ct,useFog:L.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:et.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ht,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:L.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:wt&&L.map.isVideoTexture===!0&&Ue.getTransfer(L.map.colorSpace)===Ge,decodeVideoTextureEmissive:Se&&L.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(L.emissiveMap.colorSpace)===Ge,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Wi,flipSided:L.side===$n,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ce&&L.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&L.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return xn.vertexUv1s=v.has(1),xn.vertexUv2s=v.has(2),xn.vertexUv3s=v.has(3),v.clear(),xn}function y(L){const C=[];if(L.shaderID?C.push(L.shaderID):(C.push(L.customVertexShaderID),C.push(L.customFragmentShaderID)),L.defines!==void 0)for(const V in L.defines)C.push(V),C.push(L.defines[V]);return L.isRawShaderMaterial===!1&&(O(C,L),z(C,L),C.push(o.outputColorSpace)),C.push(L.customProgramCacheKey),C.join()}function O(L,C){L.push(C.precision),L.push(C.outputColorSpace),L.push(C.envMapMode),L.push(C.envMapCubeUVHeight),L.push(C.mapUv),L.push(C.alphaMapUv),L.push(C.lightMapUv),L.push(C.aoMapUv),L.push(C.bumpMapUv),L.push(C.normalMapUv),L.push(C.displacementMapUv),L.push(C.emissiveMapUv),L.push(C.metalnessMapUv),L.push(C.roughnessMapUv),L.push(C.anisotropyMapUv),L.push(C.clearcoatMapUv),L.push(C.clearcoatNormalMapUv),L.push(C.clearcoatRoughnessMapUv),L.push(C.iridescenceMapUv),L.push(C.iridescenceThicknessMapUv),L.push(C.sheenColorMapUv),L.push(C.sheenRoughnessMapUv),L.push(C.specularMapUv),L.push(C.specularColorMapUv),L.push(C.specularIntensityMapUv),L.push(C.transmissionMapUv),L.push(C.thicknessMapUv),L.push(C.combine),L.push(C.fogExp2),L.push(C.sizeAttenuation),L.push(C.morphTargetsCount),L.push(C.morphAttributeCount),L.push(C.numDirLights),L.push(C.numPointLights),L.push(C.numSpotLights),L.push(C.numSpotLightMaps),L.push(C.numHemiLights),L.push(C.numRectAreaLights),L.push(C.numDirLightShadows),L.push(C.numPointLightShadows),L.push(C.numSpotLightShadows),L.push(C.numSpotLightShadowsWithMaps),L.push(C.numLightProbes),L.push(C.shadowMapType),L.push(C.toneMapping),L.push(C.numClippingPlanes),L.push(C.numClipIntersection),L.push(C.depthPacking)}function z(L,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),L.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),L.push(h.mask)}function D(L){const C=b[L.type];let V;if(C){const at=Yi[C];V=nb.clone(at.uniforms)}else V=L.uniforms;return V}function G(L,C){let V;for(let at=0,et=x.length;at<et;at++){const ct=x[at];if(ct.cacheKey===C){V=ct,++V.usedTimes;break}}return V===void 0&&(V=new RR(o,C,L,f),x.push(V)),V}function H(L){if(--L.usedTimes===0){const C=x.indexOf(L);x[C]=x[x.length-1],x.pop(),L.destroy()}}function B(L){p.remove(L)}function k(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:D,acquireProgram:G,releaseProgram:H,releaseShaderCache:B,programs:x,dispose:k}}function UR(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function c(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:c,dispose:f}}function LR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ox(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function lx(){const o=[];let e=0;const i=[],s=[],c=[];function f(){e=0,i.length=0,s.length=0,c.length=0}function d(m,_,M,b,R,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:_,material:M,groupOrder:b,renderOrder:m.renderOrder,z:R,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=_,y.material=M,y.groupOrder=b,y.renderOrder=m.renderOrder,y.z=R,y.group=S),e++,y}function h(m,_,M,b,R,S){const y=d(m,_,M,b,R,S);M.transmission>0?s.push(y):M.transparent===!0?c.push(y):i.push(y)}function p(m,_,M,b,R,S){const y=d(m,_,M,b,R,S);M.transmission>0?s.unshift(y):M.transparent===!0?c.unshift(y):i.unshift(y)}function v(m,_){i.length>1&&i.sort(m||LR),s.length>1&&s.sort(_||ox),c.length>1&&c.sort(_||ox)}function x(){for(let m=e,_=o.length;m<_;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:c,init:f,push:h,unshift:p,finish:x,sort:v}}function OR(){let o=new WeakMap;function e(s,c){const f=o.get(s);let d;return f===void 0?(d=new lx,o.set(s,[d])):c>=f.length?(d=new lx,f.push(d)):d=f[c],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function zR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ot,color:new Oe};break;case"SpotLight":i={position:new ot,direction:new ot,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":i={color:new Oe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[e.id]=i,i}}}function PR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let BR=0;function IR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function FR(o){const e=new zR,i=PR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new ot);const c=new ot,f=new an,d=new an;function h(v){let x=0,m=0,_=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let M=0,b=0,R=0,S=0,y=0,O=0,z=0,D=0,G=0,H=0,B=0;v.sort(IR);for(let L=0,C=v.length;L<C;L++){const V=v[L],at=V.color,et=V.intensity,ct=V.distance,F=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)x+=at.r*et,m+=at.g*et,_+=at.b*et;else if(V.isLightProbe){for(let A=0;A<9;A++)s.probe[A].addScaledVector(V.sh.coefficients[A],et);B++}else if(V.isDirectionalLight){const A=e.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Z=V.shadow,Y=i.get(V);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=F,s.directionalShadowMatrix[M]=V.shadow.matrix,O++}s.directional[M]=A,M++}else if(V.isSpotLight){const A=e.get(V);A.position.setFromMatrixPosition(V.matrixWorld),A.color.copy(at).multiplyScalar(et),A.distance=ct,A.coneCos=Math.cos(V.angle),A.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),A.decay=V.decay,s.spot[R]=A;const Z=V.shadow;if(V.map&&(s.spotLightMap[G]=V.map,G++,Z.updateMatrices(V),V.castShadow&&H++),s.spotLightMatrix[R]=Z.matrix,V.castShadow){const Y=i.get(V);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,s.spotShadow[R]=Y,s.spotShadowMap[R]=F,D++}R++}else if(V.isRectAreaLight){const A=e.get(V);A.color.copy(at).multiplyScalar(et),A.halfWidth.set(V.width*.5,0,0),A.halfHeight.set(0,V.height*.5,0),s.rectArea[S]=A,S++}else if(V.isPointLight){const A=e.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),A.distance=V.distance,A.decay=V.decay,V.castShadow){const Z=V.shadow,Y=i.get(V);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,s.pointShadow[b]=Y,s.pointShadowMap[b]=F,s.pointShadowMatrix[b]=V.shadow.matrix,z++}s.point[b]=A,b++}else if(V.isHemisphereLight){const A=e.get(V);A.skyColor.copy(V.color).multiplyScalar(et),A.groundColor.copy(V.groundColor).multiplyScalar(et),s.hemi[y]=A,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=m,s.ambient[2]=_;const k=s.hash;(k.directionalLength!==M||k.pointLength!==b||k.spotLength!==R||k.rectAreaLength!==S||k.hemiLength!==y||k.numDirectionalShadows!==O||k.numPointShadows!==z||k.numSpotShadows!==D||k.numSpotMaps!==G||k.numLightProbes!==B)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=b,s.hemi.length=y,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=D+G-H,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=B,k.directionalLength=M,k.pointLength=b,k.spotLength=R,k.rectAreaLength=S,k.hemiLength=y,k.numDirectionalShadows=O,k.numPointShadows=z,k.numSpotShadows=D,k.numSpotMaps=G,k.numLightProbes=B,s.version=BR++)}function p(v,x){let m=0,_=0,M=0,b=0,R=0;const S=x.matrixWorldInverse;for(let y=0,O=v.length;y<O;y++){const z=v[y];if(z.isDirectionalLight){const D=s.directional[m];D.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(S),m++}else if(z.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(S),M++}else if(z.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(S),d.identity(),f.copy(z.matrixWorld),f.premultiply(S),d.extractRotation(f),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(z.isPointLight){const D=s.point[_];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(S),_++}else if(z.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(z.matrixWorld),D.direction.transformDirection(S),R++}}}return{setup:h,setupView:p,state:s}}function cx(o){const e=new FR(o),i=[],s=[];function c(x){v.camera=x,i.length=0,s.length=0}function f(x){i.push(x)}function d(x){s.push(x)}function h(){e.setup(i)}function p(x){e.setupView(i,x)}const v={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:v,setupLights:h,setupLightsView:p,pushLight:f,pushShadow:d}}function HR(o){let e=new WeakMap;function i(c,f=0){const d=e.get(c);let h;return d===void 0?(h=new cx(o),e.set(c,[h])):f>=d.length?(h=new cx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const GR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kR(o,e,i){let s=new Fx;const c=new Ce,f=new Ce,d=new on,h=new pb({depthPacking:EE}),p=new mb,v={},x=i.maxTextureSize,m={[hr]:$n,[$n]:hr,[Wi]:Wi},_=new dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:GR,fragmentShader:VR}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ji;b.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Qi(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mx;let y=this.type;this.render=function(H,B,k){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const L=o.getRenderTarget(),C=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),at=o.state;at.setBlending(cr),at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);const et=y!==Ma&&this.type===Ma,ct=y===Ma&&this.type!==Ma;for(let F=0,A=H.length;F<A;F++){const Z=H[F],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;c.copy(Y.mapSize);const vt=Y.getFrameExtents();if(c.multiply(vt),f.copy(Y.mapSize),(c.x>x||c.y>x)&&(c.x>x&&(f.x=Math.floor(x/vt.x),c.x=f.x*vt.x,Y.mapSize.x=f.x),c.y>x&&(f.y=Math.floor(x/vt.y),c.y=f.y*vt.y,Y.mapSize.y=f.y)),Y.map===null||et===!0||ct===!0){const bt=this.type!==Ma?{minFilter:Li,magFilter:Li}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Qr(c.x,c.y,bt),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const yt=Y.getViewportCount();for(let bt=0;bt<yt;bt++){const Ht=Y.getViewport(bt);d.set(f.x*Ht.x,f.y*Ht.y,f.x*Ht.z,f.y*Ht.w),at.viewport(d),Y.updateMatrices(Z,bt),s=Y.getFrustum(),D(B,k,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===Ma&&O(Y,k),Y.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(L,C,V)};function O(H,B){const k=e.update(R);_.defines.VSM_SAMPLES!==H.blurSamples&&(_.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Qr(c.x,c.y)),_.uniforms.shadow_pass.value=H.map.texture,_.uniforms.resolution.value=H.mapSize,_.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(B,null,k,_,R,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(B,null,k,M,R,null)}function z(H,B,k,L){let C=null;const V=k.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(V!==void 0)C=V;else if(C=k.isPointLight===!0?p:h,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const at=C.uuid,et=B.uuid;let ct=v[at];ct===void 0&&(ct={},v[at]=ct);let F=ct[et];F===void 0&&(F=C.clone(),ct[et]=F,B.addEventListener("dispose",G)),C=F}if(C.visible=B.visible,C.wireframe=B.wireframe,L===Ma?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:m[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,k.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const at=o.properties.get(C);at.light=k}return C}function D(H,B,k,L,C){if(H.visible===!1)return;if(H.layers.test(B.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&C===Ma)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,H.matrixWorld);const et=e.update(H),ct=H.material;if(Array.isArray(ct)){const F=et.groups;for(let A=0,Z=F.length;A<Z;A++){const Y=F[A],vt=ct[Y.materialIndex];if(vt&&vt.visible){const yt=z(H,vt,L,C);H.onBeforeShadow(o,H,B,k,et,yt,Y),o.renderBufferDirect(k,null,et,yt,H,Y),H.onAfterShadow(o,H,B,k,et,yt,Y)}}}else if(ct.visible){const F=z(H,ct,L,C);H.onBeforeShadow(o,H,B,k,et,F,null),o.renderBufferDirect(k,null,et,F,H,null),H.onAfterShadow(o,H,B,k,et,F,null)}}const at=H.children;for(let et=0,ct=at.length;et<ct;et++)D(at[et],B,k,L,C)}function G(H){H.target.removeEventListener("dispose",G);for(const k in v){const L=v[k],C=H.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}const jR={[Kd]:Qd,[Jd]:ep,[$d]:np,[so]:tp,[Qd]:Kd,[ep]:Jd,[np]:$d,[tp]:so};function XR(o,e){function i(){let q=!1;const Pt=new on;let ft=null;const xt=new on(0,0,0,0);return{setMask:function(zt){ft!==zt&&!q&&(o.colorMask(zt,zt,zt,zt),ft=zt)},setLocked:function(zt){q=zt},setClear:function(zt,Bt,ce,Qe,xn){xn===!0&&(zt*=Qe,Bt*=Qe,ce*=Qe),Pt.set(zt,Bt,ce,Qe),xt.equals(Pt)===!1&&(o.clearColor(zt,Bt,ce,Qe),xt.copy(Pt))},reset:function(){q=!1,ft=null,xt.set(-1,0,0,0)}}}function s(){let q=!1,Pt=!1,ft=null,xt=null,zt=null;return{setReversed:function(Bt){if(Pt!==Bt){const ce=e.get("EXT_clip_control");Bt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Pt=Bt;const Qe=zt;zt=null,this.setClear(Qe)}},getReversed:function(){return Pt},setTest:function(Bt){Bt?ht(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Bt){ft!==Bt&&!q&&(o.depthMask(Bt),ft=Bt)},setFunc:function(Bt){if(Pt&&(Bt=jR[Bt]),xt!==Bt){switch(Bt){case Kd:o.depthFunc(o.NEVER);break;case Qd:o.depthFunc(o.ALWAYS);break;case Jd:o.depthFunc(o.LESS);break;case so:o.depthFunc(o.LEQUAL);break;case $d:o.depthFunc(o.EQUAL);break;case tp:o.depthFunc(o.GEQUAL);break;case ep:o.depthFunc(o.GREATER);break;case np:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Bt}},setLocked:function(Bt){q=Bt},setClear:function(Bt){zt!==Bt&&(Pt&&(Bt=1-Bt),o.clearDepth(Bt),zt=Bt)},reset:function(){q=!1,ft=null,xt=null,zt=null,Pt=!1}}}function c(){let q=!1,Pt=null,ft=null,xt=null,zt=null,Bt=null,ce=null,Qe=null,xn=null;return{setTest:function(Te){q||(Te?ht(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Te){Pt!==Te&&!q&&(o.stencilMask(Te),Pt=Te)},setFunc:function(Te,Ze,yn){(ft!==Te||xt!==Ze||zt!==yn)&&(o.stencilFunc(Te,Ze,yn),ft=Te,xt=Ze,zt=yn)},setOp:function(Te,Ze,yn){(Bt!==Te||ce!==Ze||Qe!==yn)&&(o.stencilOp(Te,Ze,yn),Bt=Te,ce=Ze,Qe=yn)},setLocked:function(Te){q=Te},setClear:function(Te){xn!==Te&&(o.clearStencil(Te),xn=Te)},reset:function(){q=!1,Pt=null,ft=null,xt=null,zt=null,Bt=null,ce=null,Qe=null,xn=null}}}const f=new i,d=new s,h=new c,p=new WeakMap,v=new WeakMap;let x={},m={},_=new WeakMap,M=[],b=null,R=!1,S=null,y=null,O=null,z=null,D=null,G=null,H=null,B=new Oe(0,0,0),k=0,L=!1,C=null,V=null,at=null,et=null,ct=null;const F=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,Z=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),A=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),A=Z>=2);let vt=null,yt={};const bt=o.getParameter(o.SCISSOR_BOX),Ht=o.getParameter(o.VIEWPORT),se=new on().fromArray(bt),N=new on().fromArray(Ht);function J(q,Pt,ft,xt){const zt=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(q,Bt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<ft;ce++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(Pt+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Bt}const _t={};_t[o.TEXTURE_2D]=J(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=J(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=J(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=J(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ht(o.DEPTH_TEST),d.setFunc(so),le(!1),Jt(f_),ht(o.CULL_FACE),X(cr);function ht(q){x[q]!==!0&&(o.enable(q),x[q]=!0)}function Tt(q){x[q]!==!1&&(o.disable(q),x[q]=!1)}function kt(q,Pt){return m[q]!==Pt?(o.bindFramebuffer(q,Pt),m[q]=Pt,q===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Pt),q===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Dt(q,Pt){let ft=M,xt=!1;if(q){ft=_.get(Pt),ft===void 0&&(ft=[],_.set(Pt,ft));const zt=q.textures;if(ft.length!==zt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,ce=zt.length;Bt<ce;Bt++)ft[Bt]=o.COLOR_ATTACHMENT0+Bt;ft.length=zt.length,xt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ft)}function wt(q){return b!==q?(o.useProgram(q),b=q,!0):!1}const It={[Xr]:o.FUNC_ADD,[Z1]:o.FUNC_SUBTRACT,[K1]:o.FUNC_REVERSE_SUBTRACT};It[Q1]=o.MIN,It[J1]=o.MAX;const oe={[$1]:o.ZERO,[tE]:o.ONE,[eE]:o.SRC_COLOR,[Wd]:o.SRC_ALPHA,[oE]:o.SRC_ALPHA_SATURATE,[rE]:o.DST_COLOR,[iE]:o.DST_ALPHA,[nE]:o.ONE_MINUS_SRC_COLOR,[Zd]:o.ONE_MINUS_SRC_ALPHA,[sE]:o.ONE_MINUS_DST_COLOR,[aE]:o.ONE_MINUS_DST_ALPHA,[lE]:o.CONSTANT_COLOR,[cE]:o.ONE_MINUS_CONSTANT_COLOR,[uE]:o.CONSTANT_ALPHA,[fE]:o.ONE_MINUS_CONSTANT_ALPHA};function X(q,Pt,ft,xt,zt,Bt,ce,Qe,xn,Te){if(q===cr){R===!0&&(Tt(o.BLEND),R=!1);return}if(R===!1&&(ht(o.BLEND),R=!0),q!==W1){if(q!==S||Te!==L){if((y!==Xr||D!==Xr)&&(o.blendEquation(o.FUNC_ADD),y=Xr,D=Xr),Te)switch(q){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case h_:o.blendFunc(o.ONE,o.ONE);break;case d_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case p_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case h_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case d_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case p_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}O=null,z=null,G=null,H=null,B.set(0,0,0),k=0,S=q,L=Te}return}zt=zt||Pt,Bt=Bt||ft,ce=ce||xt,(Pt!==y||zt!==D)&&(o.blendEquationSeparate(It[Pt],It[zt]),y=Pt,D=zt),(ft!==O||xt!==z||Bt!==G||ce!==H)&&(o.blendFuncSeparate(oe[ft],oe[xt],oe[Bt],oe[ce]),O=ft,z=xt,G=Bt,H=ce),(Qe.equals(B)===!1||xn!==k)&&(o.blendColor(Qe.r,Qe.g,Qe.b,xn),B.copy(Qe),k=xn),S=q,L=!1}function pn(q,Pt){q.side===Wi?Tt(o.CULL_FACE):ht(o.CULL_FACE);let ft=q.side===$n;Pt&&(ft=!ft),le(ft),q.blending===ao&&q.transparent===!1?X(cr):X(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),f.setMask(q.colorWrite);const xt=q.stencilWrite;h.setTest(xt),xt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Se(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){C!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),C=q)}function Jt(q){q!==X1?(ht(o.CULL_FACE),q!==V&&(q===f_?o.cullFace(o.BACK):q===q1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),V=q}function Ct(q){q!==at&&(A&&o.lineWidth(q),at=q)}function Se(q,Pt,ft){q?(ht(o.POLYGON_OFFSET_FILL),(et!==Pt||ct!==ft)&&(o.polygonOffset(Pt,ft),et=Pt,ct=ft)):Tt(o.POLYGON_OFFSET_FILL)}function qt(q){q?ht(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function P(q){q===void 0&&(q=o.TEXTURE0+F-1),vt!==q&&(o.activeTexture(q),vt=q)}function T(q,Pt,ft){ft===void 0&&(vt===null?ft=o.TEXTURE0+F-1:ft=vt);let xt=yt[ft];xt===void 0&&(xt={type:void 0,texture:void 0},yt[ft]=xt),(xt.type!==q||xt.texture!==Pt)&&(vt!==ft&&(o.activeTexture(ft),vt=ft),o.bindTexture(q,Pt||_t[q]),xt.type=q,xt.texture=Pt)}function rt(){const q=yt[vt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{o.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xt(){try{o.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{o.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{o.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function te(){try{o.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{o.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Vt(){try{o.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{o.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ie(q){se.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),se.copy(q))}function Gt(q){N.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),N.copy(q))}function ge(q,Pt){let ft=v.get(Pt);ft===void 0&&(ft=new WeakMap,v.set(Pt,ft));let xt=ft.get(q);xt===void 0&&(xt=o.getUniformBlockIndex(Pt,q.name),ft.set(q,xt))}function ue(q,Pt){const xt=v.get(Pt).get(q);p.get(Pt)!==xt&&(o.uniformBlockBinding(Pt,xt,q.__bindingPointIndex),p.set(Pt,xt))}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),x={},vt=null,yt={},m={},_=new WeakMap,M=[],b=null,R=!1,S=null,y=null,O=null,z=null,D=null,G=null,H=null,B=new Oe(0,0,0),k=0,L=!1,C=null,V=null,at=null,et=null,ct=null,se.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ht,disable:Tt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:wt,setBlending:X,setMaterial:pn,setFlipSided:le,setCullFace:Jt,setLineWidth:Ct,setPolygonOffset:Se,setScissorTest:qt,activeTexture:P,bindTexture:T,unbindTexture:rt,compressedTexImage2D:gt,compressedTexImage3D:St,texImage2D:Vt,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:ue,texStorage2D:te,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:Xt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Zt,scissor:ie,viewport:Gt,reset:Fe}}function qR(o,e,i,s,c,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Ce,x=new WeakMap;let m;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,T){return M?new OffscreenCanvas(P,T):Du("canvas")}function R(P,T,rt){let gt=1;const St=qt(P);if((St.width>rt||St.height>rt)&&(gt=rt/Math.max(St.width,St.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const mt=Math.floor(gt*St.width),Xt=Math.floor(gt*St.height);m===void 0&&(m=b(mt,Xt));const Ot=T?b(mt,Xt):m;return Ot.width=mt,Ot.height=Xt,Ot.getContext("2d").drawImage(P,0,0,mt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+Xt+")."),Ot}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),P;return P}function S(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function O(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(P,T,rt,gt,St=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let mt=T;if(T===o.RED&&(rt===o.FLOAT&&(mt=o.R32F),rt===o.HALF_FLOAT&&(mt=o.R16F),rt===o.UNSIGNED_BYTE&&(mt=o.R8)),T===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(mt=o.R8UI),rt===o.UNSIGNED_SHORT&&(mt=o.R16UI),rt===o.UNSIGNED_INT&&(mt=o.R32UI),rt===o.BYTE&&(mt=o.R8I),rt===o.SHORT&&(mt=o.R16I),rt===o.INT&&(mt=o.R32I)),T===o.RG&&(rt===o.FLOAT&&(mt=o.RG32F),rt===o.HALF_FLOAT&&(mt=o.RG16F),rt===o.UNSIGNED_BYTE&&(mt=o.RG8)),T===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(mt=o.RG8UI),rt===o.UNSIGNED_SHORT&&(mt=o.RG16UI),rt===o.UNSIGNED_INT&&(mt=o.RG32UI),rt===o.BYTE&&(mt=o.RG8I),rt===o.SHORT&&(mt=o.RG16I),rt===o.INT&&(mt=o.RG32I)),T===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),rt===o.UNSIGNED_INT&&(mt=o.RGB32UI),rt===o.BYTE&&(mt=o.RGB8I),rt===o.SHORT&&(mt=o.RGB16I),rt===o.INT&&(mt=o.RGB32I)),T===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),rt===o.UNSIGNED_INT&&(mt=o.RGBA32UI),rt===o.BYTE&&(mt=o.RGBA8I),rt===o.SHORT&&(mt=o.RGBA16I),rt===o.INT&&(mt=o.RGBA32I)),T===o.RGB&&rt===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),T===o.RGBA){const Xt=St?Cu:Ue.getTransfer(gt);rt===o.FLOAT&&(mt=o.RGBA32F),rt===o.HALF_FLOAT&&(mt=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(mt=Xt===Ge?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function D(P,T){let rt;return P?T===null||T===Kr||T===xl?rt=o.DEPTH24_STENCIL8:T===Ea?rt=o.DEPTH32F_STENCIL8:T===_l&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kr||T===xl?rt=o.DEPTH_COMPONENT24:T===Ea?rt=o.DEPTH_COMPONENT32F:T===_l&&(rt=o.DEPTH_COMPONENT16),rt}function G(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Li&&P.minFilter!==Ki?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function H(P){const T=P.target;T.removeEventListener("dispose",H),k(T),T.isVideoTexture&&x.delete(T)}function B(P){const T=P.target;T.removeEventListener("dispose",B),C(T)}function k(P){const T=s.get(P);if(T.__webglInit===void 0)return;const rt=P.source,gt=_.get(rt);if(gt){const St=gt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&L(P),Object.keys(gt).length===0&&_.delete(rt)}s.remove(P)}function L(P){const T=s.get(P);o.deleteTexture(T.__webglTexture);const rt=P.source,gt=_.get(rt);delete gt[T.__cacheKey],d.memory.textures--}function C(P){const T=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let St=0;St<T.__webglFramebuffer[gt].length;St++)o.deleteFramebuffer(T.__webglFramebuffer[gt][St]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const rt=P.textures;for(let gt=0,St=rt.length;gt<St;gt++){const mt=s.get(rt[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),s.remove(rt[gt])}s.remove(P)}let V=0;function at(){V=0}function et(){const P=V;return P>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+c.maxTextures),V+=1,P}function ct(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function F(P,T){const rt=s.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){const gt=P.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(rt,P,T);return}}i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+T)}function A(P,T){const rt=s.get(P);if(P.version>0&&rt.__version!==P.version){N(rt,P,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+T)}function Z(P,T){const rt=s.get(P);if(P.version>0&&rt.__version!==P.version){N(rt,P,T);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+T)}function Y(P,T){const rt=s.get(P);if(P.version>0&&rt.__version!==P.version){J(rt,P,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+T)}const vt={[rp]:o.REPEAT,[Yr]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},yt={[Li]:o.NEAREST,[SE]:o.NEAREST_MIPMAP_NEAREST,[Kc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[md]:o.LINEAR_MIPMAP_NEAREST,[Wr]:o.LINEAR_MIPMAP_LINEAR},bt={[AE]:o.NEVER,[UE]:o.ALWAYS,[RE]:o.LESS,[Ax]:o.LEQUAL,[wE]:o.EQUAL,[DE]:o.GEQUAL,[CE]:o.GREATER,[NE]:o.NOTEQUAL};function Ht(P,T){if(T.type===Ea&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ki||T.magFilter===md||T.magFilter===Kc||T.magFilter===Wr||T.minFilter===Ki||T.minFilter===md||T.minFilter===Kc||T.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,vt[T.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,vt[T.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,vt[T.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,yt[T.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,bt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Li||T.minFilter!==Kc&&T.minFilter!==Wr||T.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,c.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function se(P,T){let rt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",H));const gt=T.source;let St=_.get(gt);St===void 0&&(St={},_.set(gt,St));const mt=ct(T);if(mt!==P.__cacheKey){St[mt]===void 0&&(St[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,rt=!0),St[mt].usedTimes++;const Xt=St[P.__cacheKey];Xt!==void 0&&(St[P.__cacheKey].usedTimes--,Xt.usedTimes===0&&L(T)),P.__cacheKey=mt,P.__webglTexture=St[mt].texture}return rt}function N(P,T,rt){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const St=se(P,T),mt=T.source;i.bindTexture(gt,P.__webglTexture,o.TEXTURE0+rt);const Xt=s.get(mt);if(mt.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+rt);const Ot=Ue.getPrimaries(Ue.workingColorSpace),Zt=T.colorSpace===lr?null:Ue.getPrimaries(T.colorSpace),te=T.colorSpace===lr||Ot===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Mt=R(T.image,!1,c.maxTextureSize);Mt=Se(T,Mt);const Vt=f.convert(T.format,T.colorSpace),ee=f.convert(T.type);let ie=z(T.internalFormat,Vt,ee,T.colorSpace,T.isVideoTexture);Ht(gt,T);let Gt;const ge=T.mipmaps,ue=T.isVideoTexture!==!0,Fe=Xt.__version===void 0||St===!0,q=mt.dataReady,Pt=G(T,Mt);if(T.isDepthTexture)ie=D(T.format===Sl,T.type),Fe&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ie,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,Vt,ee,null));else if(T.isDataTexture)if(ge.length>0){ue&&Fe&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,ge[0].width,ge[0].height);for(let ft=0,xt=ge.length;ft<xt;ft++)Gt=ge[ft],ue?q&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,ee,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ie,Gt.width,Gt.height,0,Vt,ee,Gt.data);T.generateMipmaps=!1}else ue?(Fe&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,Mt.width,Mt.height),q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,ee,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,Vt,ee,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ie,ge[0].width,ge[0].height,Mt.depth);for(let ft=0,xt=ge.length;ft<xt;ft++)if(Gt=ge[ft],T.format!==Ui)if(Vt!==null)if(ue){if(q)if(T.layerUpdates.size>0){const zt=F_(Gt.width,Gt.height,T.format,T.type);for(const Bt of T.layerUpdates){const ce=Gt.data.subarray(Bt*zt/Gt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Bt,Gt.width,Gt.height,1,Vt,ce)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ie,Gt.width,Gt.height,Mt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?q&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,ee,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ie,Gt.width,Gt.height,Mt.depth,0,Vt,ee,Gt.data)}else{ue&&Fe&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,ge[0].width,ge[0].height);for(let ft=0,xt=ge.length;ft<xt;ft++)Gt=ge[ft],T.format!==Ui?Vt!==null?ue?q&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ie,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?q&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,ee,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ie,Gt.width,Gt.height,0,Vt,ee,Gt.data)}else if(T.isDataArrayTexture)if(ue){if(Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ie,Mt.width,Mt.height,Mt.depth),q)if(T.layerUpdates.size>0){const ft=F_(Mt.width,Mt.height,T.format,T.type);for(const xt of T.layerUpdates){const zt=Mt.data.subarray(xt*ft/Mt.data.BYTES_PER_ELEMENT,(xt+1)*ft/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Vt,ee,zt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,ee,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,Vt,ee,Mt.data);else if(T.isData3DTexture)ue?(Fe&&i.texStorage3D(o.TEXTURE_3D,Pt,ie,Mt.width,Mt.height,Mt.depth),q&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,ee,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,Vt,ee,Mt.data);else if(T.isFramebufferTexture){if(Fe)if(ue)i.texStorage2D(o.TEXTURE_2D,Pt,ie,Mt.width,Mt.height);else{let ft=Mt.width,xt=Mt.height;for(let zt=0;zt<Pt;zt++)i.texImage2D(o.TEXTURE_2D,zt,ie,ft,xt,0,Vt,ee,null),ft>>=1,xt>>=1}}else if(ge.length>0){if(ue&&Fe){const ft=qt(ge[0]);i.texStorage2D(o.TEXTURE_2D,Pt,ie,ft.width,ft.height)}for(let ft=0,xt=ge.length;ft<xt;ft++)Gt=ge[ft],ue?q&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt,ee,Gt):i.texImage2D(o.TEXTURE_2D,ft,ie,Vt,ee,Gt);T.generateMipmaps=!1}else if(ue){if(Fe){const ft=qt(Mt);i.texStorage2D(o.TEXTURE_2D,Pt,ie,ft.width,ft.height)}q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,ee,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ie,Vt,ee,Mt);S(T)&&y(gt),Xt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,rt){if(T.image.length!==6)return;const gt=se(P,T),St=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+rt);const mt=s.get(St);if(St.version!==mt.__version||gt===!0){i.activeTexture(o.TEXTURE0+rt);const Xt=Ue.getPrimaries(Ue.workingColorSpace),Ot=T.colorSpace===lr?null:Ue.getPrimaries(T.colorSpace),Zt=T.colorSpace===lr||Xt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Vt=[];for(let xt=0;xt<6;xt++)!te&&!Mt?Vt[xt]=R(T.image[xt],!0,c.maxCubemapSize):Vt[xt]=Mt?T.image[xt].image:T.image[xt],Vt[xt]=Se(T,Vt[xt]);const ee=Vt[0],ie=f.convert(T.format,T.colorSpace),Gt=f.convert(T.type),ge=z(T.internalFormat,ie,Gt,T.colorSpace),ue=T.isVideoTexture!==!0,Fe=mt.__version===void 0||gt===!0,q=St.dataReady;let Pt=G(T,ee);Ht(o.TEXTURE_CUBE_MAP,T);let ft;if(te){ue&&Fe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,ge,ee.width,ee.height);for(let xt=0;xt<6;xt++){ft=Vt[xt].mipmaps;for(let zt=0;zt<ft.length;zt++){const Bt=ft[zt];T.format!==Ui?ie!==null?ue?q&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Bt.width,Bt.height,ie,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ge,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Bt.width,Bt.height,ie,Gt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ge,Bt.width,Bt.height,0,ie,Gt,Bt.data)}}}else{if(ft=T.mipmaps,ue&&Fe){ft.length>0&&Pt++;const xt=qt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,ge,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Vt[xt].width,Vt[xt].height,ie,Gt,Vt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,Vt[xt].width,Vt[xt].height,0,ie,Gt,Vt[xt].data);for(let zt=0;zt<ft.length;zt++){const ce=ft[zt].image[xt].image;ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,ce.width,ce.height,ie,Gt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ge,ce.width,ce.height,0,ie,Gt,ce.data)}}else{ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ie,Gt,Vt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,ie,Gt,Vt[xt]);for(let zt=0;zt<ft.length;zt++){const Bt=ft[zt];ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,ie,Gt,Bt.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ge,ie,Gt,Bt.image[xt])}}}S(T)&&y(o.TEXTURE_CUBE_MAP),mt.__version=St.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _t(P,T,rt,gt,St,mt){const Xt=f.convert(rt.format,rt.colorSpace),Ot=f.convert(rt.type),Zt=z(rt.internalFormat,Xt,Ot,rt.colorSpace),te=s.get(T),Mt=s.get(rt);if(Mt.__renderTarget=T,!te.__hasExternalTextures){const Vt=Math.max(1,T.width>>mt),ee=Math.max(1,T.height>>mt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,mt,Zt,Vt,ee,T.depth,0,Xt,Ot,null):i.texImage2D(St,mt,Zt,Vt,ee,0,Xt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Jt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,St,Mt.__webglTexture,0,le(T)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,St,Mt.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(P,T,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,P),T.depthBuffer){const gt=T.depthTexture,St=gt&&gt.isDepthTexture?gt.type:null,mt=D(T.stencilBuffer,St),Xt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=le(T);Jt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,mt,T.width,T.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,mt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,mt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,P)}else{const gt=T.textures;for(let St=0;St<gt.length;St++){const mt=gt[St],Xt=f.convert(mt.format,mt.colorSpace),Ot=f.convert(mt.type),Zt=z(mt.internalFormat,Xt,Ot,mt.colorSpace),te=le(T);rt&&Jt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Zt,T.width,T.height):Jt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const St=gt.__webglTexture,mt=le(T);if(T.depthTexture.format===yl)Jt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(T.depthTexture.format===Sl)Jt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function kt(P){const T=s.get(P),rt=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const gt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",St)};gt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=gt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");const gt=P.texture.mipmaps;gt&&gt.length>0?Tt(T.__webglFramebuffer[0],P):Tt(T.__webglFramebuffer,P)}else if(rt){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),ht(T.__webglDepthbuffer[gt],P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}else{const gt=P.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ht(T.__webglDepthbuffer,P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(P,T,rt){const gt=s.get(P);T!==void 0&&_t(gt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&kt(P)}function wt(P){const T=P.texture,rt=s.get(P),gt=s.get(T);P.addEventListener("dispose",B);const St=P.textures,mt=P.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),mt){rt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){rt.__webglFramebuffer[Ot]=[];for(let Zt=0;Zt<T.mipmaps.length;Zt++)rt.__webglFramebuffer[Ot][Zt]=o.createFramebuffer()}else rt.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)rt.__webglFramebuffer[Ot]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Ot=0,Zt=St.length;Ot<Zt;Ot++){const te=s.get(St[Ot]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&Jt(P)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<St.length;Ot++){const Zt=St[Ot];rt.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot]);const te=f.convert(Zt.format,Zt.colorSpace),Mt=f.convert(Zt.type),Vt=z(Zt.internalFormat,te,Mt,Zt.colorSpace,P.isXRRenderTarget===!0),ee=le(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Vt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(rt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)_t(rt.__webglFramebuffer[Ot][Zt],P,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Zt);else _t(rt.__webglFramebuffer[Ot],P,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);S(T)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ot=0,Zt=St.length;Ot<Zt;Ot++){const te=St[Ot],Mt=s.get(te);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),Ht(o.TEXTURE_2D,te),_t(rt.__webglFramebuffer,P,te,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,0),S(te)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ot=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,gt.__webglTexture),Ht(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)_t(rt.__webglFramebuffer[Zt],P,T,o.COLOR_ATTACHMENT0,Ot,Zt);else _t(rt.__webglFramebuffer,P,T,o.COLOR_ATTACHMENT0,Ot,0);S(T)&&y(Ot),i.unbindTexture()}P.depthBuffer&&kt(P)}function It(P){const T=P.textures;for(let rt=0,gt=T.length;rt<gt;rt++){const St=T[rt];if(S(St)){const mt=O(P),Xt=s.get(St).__webglTexture;i.bindTexture(mt,Xt),y(mt),i.unbindTexture()}}}const oe=[],X=[];function pn(P){if(P.samples>0){if(Jt(P)===!1){const T=P.textures,rt=P.width,gt=P.height;let St=o.COLOR_BUFFER_BIT;const mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(P),Ot=T.length>1;if(Ot)for(let te=0;te<T.length;te++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Zt=P.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let te=0;te<T.length;te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[te]);const Mt=s.get(T[te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,rt,gt,0,0,rt,gt,St,o.NEAREST),p===!0&&(oe.length=0,X.length=0,oe.push(o.COLOR_ATTACHMENT0+te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(oe.push(mt),X.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,X)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let te=0;te<T.length;te++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[te]);const Mt=s.get(T[te]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,Mt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const T=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function le(P){return Math.min(c.maxSamples,P.samples)}function Jt(P){const T=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(P){const T=d.render.frame;x.get(P)!==T&&(x.set(P,T),P.update())}function Se(P,T){const rt=P.colorSpace,gt=P.format,St=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||rt!==co&&rt!==lr&&(Ue.getTransfer(rt)===Ge?(gt!==Ui||St!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),T}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(v.width=P.naturalWidth||P.width,v.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(v.width=P.displayWidth,v.height=P.displayHeight):(v.width=P.width,v.height=P.height),v}this.allocateTextureUnit=et,this.resetTextureUnits=at,this.setTexture2D=F,this.setTexture2DArray=A,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=Dt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Jt}function YR(o,e){function i(s,c=lr){let f;const d=Ue.getTransfer(c);if(s===Aa)return o.UNSIGNED_BYTE;if(s===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===yx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===_x)return o.BYTE;if(s===xx)return o.SHORT;if(s===_l)return o.UNSIGNED_SHORT;if(s===Fp)return o.INT;if(s===Kr)return o.UNSIGNED_INT;if(s===Ea)return o.FLOAT;if(s===Ml)return o.HALF_FLOAT;if(s===Sx)return o.ALPHA;if(s===Mx)return o.RGB;if(s===Ui)return o.RGBA;if(s===yl)return o.DEPTH_COMPONENT;if(s===Sl)return o.DEPTH_STENCIL;if(s===Ex)return o.RED;if(s===Vp)return o.RED_INTEGER;if(s===bx)return o.RG;if(s===kp)return o.RG_INTEGER;if(s===jp)return o.RGBA_INTEGER;if(s===Mu||s===Eu||s===bu||s===Tu)if(d===Ge)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Eu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===op||s===lp||s===cp||s===up)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===lp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fp||s===hp||s===dp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===fp||s===hp)return d===Ge?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===dp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===yp||s===Sp||s===Mp||s===Ep||s===bp||s===Tp||s===Ap||s===Rp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===pp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===mp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===vp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===_p)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Sp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Mp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ep)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Tp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ap)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Au||s===wp||s===Cp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Au)return d===Ge?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Cp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Tx||s===Np||s===Dp||s===Up)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Au)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Np)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Dp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Up)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const WR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class KR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const c=new Xn,f=e.properties.get(c);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new dr({vertexShader:WR,fragmentShader:ZR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Qi(new Al(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class QR extends fo{constructor(e,i){super();const s=this;let c=null,f=1,d=null,h="local-floor",p=1,v=null,x=null,m=null,_=null,M=null,b=null;const R=new KR,S=i.getContextAttributes();let y=null,O=null;const z=[],D=[],G=new Ce;let H=null;const B=new yi;B.viewport=new on;const k=new yi;k.viewport=new on;const L=[B,k],C=new vb;let V=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let J=z[N];return J===void 0&&(J=new Bd,z[N]=J),J.getTargetRaySpace()},this.getControllerGrip=function(N){let J=z[N];return J===void 0&&(J=new Bd,z[N]=J),J.getGripSpace()},this.getHand=function(N){let J=z[N];return J===void 0&&(J=new Bd,z[N]=J),J.getHandSpace()};function et(N){const J=D.indexOf(N.inputSource);if(J===-1)return;const _t=z[J];_t!==void 0&&(_t.update(N.inputSource,N.frame,v||d),_t.dispatchEvent({type:N.type,data:N.inputSource}))}function ct(){c.removeEventListener("select",et),c.removeEventListener("selectstart",et),c.removeEventListener("selectend",et),c.removeEventListener("squeeze",et),c.removeEventListener("squeezestart",et),c.removeEventListener("squeezeend",et),c.removeEventListener("end",ct),c.removeEventListener("inputsourceschange",F);for(let N=0;N<z.length;N++){const J=D[N];J!==null&&(D[N]=null,z[N].disconnect(J))}V=null,at=null,R.reset(),e.setRenderTarget(y),M=null,_=null,m=null,c=null,O=null,se.stop(),s.isPresenting=!1,e.setPixelRatio(H),e.setSize(G.width,G.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){f=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){h=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||d},this.setReferenceSpace=function(N){v=N},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return m},this.getFrame=function(){return b},this.getSession=function(){return c},this.setSession=async function(N){if(c=N,c!==null){if(y=e.getRenderTarget(),c.addEventListener("select",et),c.addEventListener("selectstart",et),c.addEventListener("selectend",et),c.addEventListener("squeeze",et),c.addEventListener("squeezestart",et),c.addEventListener("squeezeend",et),c.addEventListener("end",ct),c.addEventListener("inputsourceschange",F),S.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ht=null,Tt=null;S.depth&&(Tt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=S.stencil?Sl:yl,ht=S.stencil?xl:Kr);const kt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};m=new XRWebGLBinding(c,i),_=m.createProjectionLayer(kt),c.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),O=new Qr(_.textureWidth,_.textureHeight,{format:Ui,type:Aa,depthTexture:new Vx(_.textureWidth,_.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,i,_t),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Qr(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),v=null,d=await c.requestReferenceSpace(h),se.setContext(c),se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function F(N){for(let J=0;J<N.removed.length;J++){const _t=N.removed[J],ht=D.indexOf(_t);ht>=0&&(D[ht]=null,z[ht].disconnect(_t))}for(let J=0;J<N.added.length;J++){const _t=N.added[J];let ht=D.indexOf(_t);if(ht===-1){for(let kt=0;kt<z.length;kt++)if(kt>=D.length){D.push(_t),ht=kt;break}else if(D[kt]===null){D[kt]=_t,ht=kt;break}if(ht===-1)break}const Tt=z[ht];Tt&&Tt.connect(_t)}}const A=new ot,Z=new ot;function Y(N,J,_t){A.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(_t.matrixWorld);const ht=A.distanceTo(Z),Tt=J.projectionMatrix.elements,kt=_t.projectionMatrix.elements,Dt=Tt[14]/(Tt[10]-1),wt=Tt[14]/(Tt[10]+1),It=(Tt[9]+1)/Tt[5],oe=(Tt[9]-1)/Tt[5],X=(Tt[8]-1)/Tt[0],pn=(kt[8]+1)/kt[0],le=Dt*X,Jt=Dt*pn,Ct=ht/(-X+pn),Se=Ct*-X;if(J.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Se),N.translateZ(Ct),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Tt[10]===-1)N.projectionMatrix.copy(J.projectionMatrix),N.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const qt=Dt+Ct,P=wt+Ct,T=le-Se,rt=Jt+(ht-Se),gt=It*wt/P*qt,St=oe*wt/P*qt;N.projectionMatrix.makePerspective(T,rt,gt,St,qt,P),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function vt(N,J){J===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(J.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(c===null)return;let J=N.near,_t=N.far;R.texture!==null&&(R.depthNear>0&&(J=R.depthNear),R.depthFar>0&&(_t=R.depthFar)),C.near=k.near=B.near=J,C.far=k.far=B.far=_t,(V!==C.near||at!==C.far)&&(c.updateRenderState({depthNear:C.near,depthFar:C.far}),V=C.near,at=C.far),B.layers.mask=N.layers.mask|2,k.layers.mask=N.layers.mask|4,C.layers.mask=B.layers.mask|k.layers.mask;const ht=N.parent,Tt=C.cameras;vt(C,ht);for(let kt=0;kt<Tt.length;kt++)vt(Tt[kt],ht);Tt.length===2?Y(C,B,k):C.projectionMatrix.copy(B.projectionMatrix),yt(N,C,ht)};function yt(N,J,_t){_t===null?N.matrix.copy(J.matrixWorld):(N.matrix.copy(_t.matrixWorld),N.matrix.invert(),N.matrix.multiply(J.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(J.projectionMatrix),N.projectionMatrixInverse.copy(J.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Op*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&M===null))return p},this.setFoveation=function(N){p=N,_!==null&&(_.fixedFoveation=N),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=N)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(C)};let bt=null;function Ht(N,J){if(x=J.getViewerPose(v||d),b=J,x!==null){const _t=x.views;M!==null&&(e.setRenderTargetFramebuffer(O,M.framebuffer),e.setRenderTarget(O));let ht=!1;_t.length!==C.cameras.length&&(C.cameras.length=0,ht=!0);for(let Dt=0;Dt<_t.length;Dt++){const wt=_t[Dt];let It=null;if(M!==null)It=M.getViewport(wt);else{const X=m.getViewSubImage(_,wt);It=X.viewport,Dt===0&&(e.setRenderTargetTextures(O,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(O))}let oe=L[Dt];oe===void 0&&(oe=new yi,oe.layers.enable(Dt),oe.viewport=new on,L[Dt]=oe),oe.matrix.fromArray(wt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(wt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(It.x,It.y,It.width,It.height),Dt===0&&(C.matrix.copy(oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ht===!0&&C.cameras.push(oe)}const Tt=c.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&m){const Dt=m.getDepthInformation(_t[0]);Dt&&Dt.isValid&&Dt.texture&&R.init(e,Dt,c.renderState)}}for(let _t=0;_t<z.length;_t++){const ht=D[_t],Tt=z[_t];ht!==null&&Tt!==void 0&&Tt.update(ht,J,v||d)}bt&&bt(N,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),b=null}const se=new kx;se.setAnimationLoop(Ht),this.setAnimationLoop=function(N){bt=N},this.dispose=function(){}}}const Vr=new Ra,JR=new an;function $R(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,Ox(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function c(S,y,O,z,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),m(S,y)):y.isMeshPhongMaterial?(f(S,y),x(S,y)):y.isMeshStandardMaterial?(f(S,y),_(S,y),y.isMeshPhysicalMaterial&&M(S,y,D)):y.isMeshMatcapMaterial?(f(S,y),b(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),R(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,O,z):y.isSpriteMaterial?v(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===$n&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===$n&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const O=e.get(y),z=O.envMap,D=O.envMapRotation;z&&(S.envMap.value=z,Vr.copy(D),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),S.envMapRotation.value.setFromMatrix4(JR.makeRotationFromEuler(Vr)),S.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,O,z){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*O,S.scale.value=z*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function x(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,O){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===$n&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){const O=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function tw(o,e,i,s){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,z){const D=z.program;s.uniformBlockBinding(O,D)}function v(O,z){let D=c[O.id];D===void 0&&(b(O),D=x(O),c[O.id]=D,O.addEventListener("dispose",S));const G=z.program;s.updateUBOMapping(O,G);const H=e.render.frame;f[O.id]!==H&&(_(O),f[O.id]=H)}function x(O){const z=m();O.__bindingPointIndex=z;const D=o.createBuffer(),G=O.__size,H=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,G,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,D),D}function m(){for(let O=0;O<h;O++)if(d.indexOf(O)===-1)return d.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(O){const z=c[O.id],D=O.uniforms,G=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let H=0,B=D.length;H<B;H++){const k=Array.isArray(D[H])?D[H]:[D[H]];for(let L=0,C=k.length;L<C;L++){const V=k[L];if(M(V,H,L,G)===!0){const at=V.__offset,et=Array.isArray(V.value)?V.value:[V.value];let ct=0;for(let F=0;F<et.length;F++){const A=et[F],Z=R(A);typeof A=="number"||typeof A=="boolean"?(V.__data[0]=A,o.bufferSubData(o.UNIFORM_BUFFER,at+ct,V.__data)):A.isMatrix3?(V.__data[0]=A.elements[0],V.__data[1]=A.elements[1],V.__data[2]=A.elements[2],V.__data[3]=0,V.__data[4]=A.elements[3],V.__data[5]=A.elements[4],V.__data[6]=A.elements[5],V.__data[7]=0,V.__data[8]=A.elements[6],V.__data[9]=A.elements[7],V.__data[10]=A.elements[8],V.__data[11]=0):(A.toArray(V.__data,ct),ct+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,at,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,z,D,G){const H=O.value,B=z+"_"+D;if(G[B]===void 0)return typeof H=="number"||typeof H=="boolean"?G[B]=H:G[B]=H.clone(),!0;{const k=G[B];if(typeof H=="number"||typeof H=="boolean"){if(k!==H)return G[B]=H,!0}else if(k.equals(H)===!1)return k.copy(H),!0}return!1}function b(O){const z=O.uniforms;let D=0;const G=16;for(let B=0,k=z.length;B<k;B++){const L=Array.isArray(z[B])?z[B]:[z[B]];for(let C=0,V=L.length;C<V;C++){const at=L[C],et=Array.isArray(at.value)?at.value:[at.value];for(let ct=0,F=et.length;ct<F;ct++){const A=et[ct],Z=R(A),Y=D%G,vt=Y%Z.boundary,yt=Y+vt;D+=vt,yt!==0&&G-yt<Z.storage&&(D+=G-yt),at.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),at.__offset=D,D+=Z.storage}}}const H=D%G;return H>0&&(D+=G-H),O.__size=D,O.__cache={},this}function R(O){const z={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(z.boundary=4,z.storage=4):O.isVector2?(z.boundary=8,z.storage=8):O.isVector3||O.isColor?(z.boundary=16,z.storage=12):O.isVector4?(z.boundary=16,z.storage=16):O.isMatrix3?(z.boundary=48,z.storage=48):O.isMatrix4?(z.boundary=64,z.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),z}function S(O){const z=O.target;z.removeEventListener("dispose",S);const D=d.indexOf(z.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(c[z.id]),delete c[z.id],delete f[z.id]}function y(){for(const O in c)o.deleteBuffer(c[O]);d=[],c={},f={}}return{bind:p,update:v,dispose:y}}class ew{constructor(e={}){const{canvas:i=OE(),context:s=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),R=new Int32Array(4);let S=null,y=null;const O=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let G=!1;this._outputColorSpace=Jn;let H=0,B=0,k=null,L=-1,C=null;const V=new on,at=new on;let et=null;const ct=new Oe(0);let F=0,A=i.width,Z=i.height,Y=1,vt=null,yt=null;const bt=new on(0,0,A,Z),Ht=new on(0,0,A,Z);let se=!1;const N=new Fx;let J=!1,_t=!1;const ht=new an,Tt=new an,kt=new ot,Dt=new on,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function oe(){return k===null?Y:1}let X=s;function pn(w,$){return i.getContext(w,$)}try{const w={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:x,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Ip}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),X===null){const $="webgl2";if(X=pn($,w),X===null)throw pn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let le,Jt,Ct,Se,qt,P,T,rt,gt,St,mt,Xt,Ot,Zt,te,Mt,Vt,ee,ie,Gt,ge,ue,Fe,q;function Pt(){le=new f2(X),le.init(),ue=new YR(X,le),Jt=new a2(X,le,e,ue),Ct=new XR(X,le),Jt.reverseDepthBuffer&&_&&Ct.buffers.depth.setReversed(!0),Se=new p2(X),qt=new UR,P=new qR(X,le,Ct,qt,Jt,ue,Se),T=new s2(D),rt=new u2(D),gt=new yb(X),Fe=new n2(X,gt),St=new h2(X,gt,Se,Fe),mt=new g2(X,St,gt,Se),ie=new m2(X,Jt,P),Mt=new r2(qt),Xt=new DR(D,T,rt,le,Jt,Fe,Mt),Ot=new $R(D,qt),Zt=new OR,te=new HR(le),ee=new e2(D,T,rt,Ct,mt,M,p),Vt=new kR(D,mt,Jt),q=new tw(X,Se,Jt,Ct),Gt=new i2(X,le,Se),ge=new d2(X,le,Se),Se.programs=Xt.programs,D.capabilities=Jt,D.extensions=le,D.properties=qt,D.renderLists=Zt,D.shadowMap=Vt,D.state=Ct,D.info=Se}Pt();const ft=new QR(D,X);this.xr=ft,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(A,Z,!1))},this.getSize=function(w){return w.set(A,Z)},this.setSize=function(w,$,lt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=w,Z=$,i.width=Math.floor(w*Y),i.height=Math.floor($*Y),lt===!0&&(i.style.width=w+"px",i.style.height=$+"px"),this.setViewport(0,0,w,$)},this.getDrawingBufferSize=function(w){return w.set(A*Y,Z*Y).floor()},this.setDrawingBufferSize=function(w,$,lt){A=w,Z=$,Y=lt,i.width=Math.floor(w*lt),i.height=Math.floor($*lt),this.setViewport(0,0,w,$)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(bt)},this.setViewport=function(w,$,lt,ut){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,$,lt,ut),Ct.viewport(V.copy(bt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,$,lt,ut){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,$,lt,ut),Ct.scissor(at.copy(Ht).multiplyScalar(Y).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Ct.setScissorTest(se=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(w=!0,$=!0,lt=!0){let ut=0;if(w){let tt=!1;if(k!==null){const Et=k.texture.format;tt=Et===jp||Et===kp||Et===Vp}if(tt){const Et=k.texture.type,Rt=Et===Aa||Et===Kr||Et===_l||Et===xl||Et===Hp||Et===Gp,At=ee.getClearColor(),Ut=ee.getClearAlpha(),$t=At.r,ae=At.g,Qt=At.b;Rt?(b[0]=$t,b[1]=ae,b[2]=Qt,b[3]=Ut,X.clearBufferuiv(X.COLOR,0,b)):(R[0]=$t,R[1]=ae,R[2]=Qt,R[3]=Ut,X.clearBufferiv(X.COLOR,0,R))}else ut|=X.COLOR_BUFFER_BIT}$&&(ut|=X.DEPTH_BUFFER_BIT),lt&&(ut|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),ee.dispose(),Zt.dispose(),te.dispose(),qt.dispose(),T.dispose(),rt.dispose(),mt.dispose(),Fe.dispose(),q.dispose(),Xt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",On),ft.removeEventListener("sessionend",Rl),$i.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const w=Se.autoReset,$=Vt.enabled,lt=Vt.autoUpdate,ut=Vt.needsUpdate,tt=Vt.type;Pt(),Se.autoReset=w,Vt.enabled=$,Vt.autoUpdate=lt,Vt.needsUpdate=ut,Vt.type=tt}function Bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ce(w){const $=w.target;$.removeEventListener("dispose",ce),Qe($)}function Qe(w){xn(w),qt.remove(w)}function xn(w){const $=qt.get(w).programs;$!==void 0&&($.forEach(function(lt){Xt.releaseProgram(lt)}),w.isShaderMaterial&&Xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,$,lt,ut,tt,Et){$===null&&($=wt);const Rt=tt.isMesh&&tt.matrixWorld.determinant()<0,At=Pu(w,$,lt,ut,tt);Ct.setMaterial(ut,Rt);let Ut=lt.index,$t=1;if(ut.wireframe===!0){if(Ut=St.getWireframeAttribute(lt),Ut===void 0)return;$t=2}const ae=lt.drawRange,Qt=lt.attributes.position;let Ae=ae.start*$t,Ne=(ae.start+ae.count)*$t;Et!==null&&(Ae=Math.max(Ae,Et.start*$t),Ne=Math.min(Ne,(Et.start+Et.count)*$t)),Ut!==null?(Ae=Math.max(Ae,0),Ne=Math.min(Ne,Ut.count)):Qt!=null&&(Ae=Math.max(Ae,0),Ne=Math.min(Ne,Qt.count));const qe=Ne-Ae;if(qe<0||qe===1/0)return;Fe.setup(tt,ut,At,lt,Ut);let ke,_e=Gt;if(Ut!==null&&(ke=gt.get(Ut),_e=ge,_e.setIndex(ke)),tt.isMesh)ut.wireframe===!0?(Ct.setLineWidth(ut.wireframeLinewidth*oe()),_e.setMode(X.LINES)):_e.setMode(X.TRIANGLES);else if(tt.isLine){let Yt=ut.linewidth;Yt===void 0&&(Yt=1),Ct.setLineWidth(Yt*oe()),tt.isLineSegments?_e.setMode(X.LINES):tt.isLineLoop?_e.setMode(X.LINE_LOOP):_e.setMode(X.LINE_STRIP)}else tt.isPoints?_e.setMode(X.POINTS):tt.isSprite&&_e.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Ru("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))_e.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Yt=tt._multiDrawStarts,Je=tt._multiDrawCounts,Me=tt._multiDrawCount,Sn=Ut?gt.get(Ut).bytesPerElement:1,Ke=qt.get(ut).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)Ke.setValue(X,"_gl_DrawID",zn),_e.render(Yt[zn]/Sn,Je[zn])}else if(tt.isInstancedMesh)_e.renderInstances(Ae,qe,tt.count);else if(lt.isInstancedBufferGeometry){const Yt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Je=Math.min(lt.instanceCount,Yt);_e.renderInstances(Ae,qe,Je)}else _e.render(Ae,qe)};function Te(w,$,lt){w.transparent===!0&&w.side===Wi&&w.forceSinglePass===!1?(w.side=$n,w.needsUpdate=!0,ea(w,$,lt),w.side=hr,w.needsUpdate=!0,ea(w,$,lt),w.side=Wi):ea(w,$,lt)}this.compile=function(w,$,lt=null){lt===null&&(lt=w),y=te.get(lt),y.init($),z.push(y),lt.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),w!==lt&&w.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ut=new Set;return w.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Et=tt.material;if(Et)if(Array.isArray(Et))for(let Rt=0;Rt<Et.length;Rt++){const At=Et[Rt];Te(At,lt,tt),ut.add(At)}else Te(Et,lt,tt),ut.add(Et)}),y=z.pop(),ut},this.compileAsync=function(w,$,lt=null){const ut=this.compile(w,$,lt);return new Promise(tt=>{function Et(){if(ut.forEach(function(Rt){qt.get(Rt).currentProgram.isReady()&&ut.delete(Rt)}),ut.size===0){tt(w);return}setTimeout(Et,10)}le.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ze=null;function yn(w){Ze&&Ze(w)}function On(){$i.stop()}function Rl(){$i.start()}const $i=new kx;$i.setAnimationLoop(yn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(w){Ze=w,ft.setAnimationLoop(w),w===null?$i.stop():$i.start()},ft.addEventListener("sessionstart",On),ft.addEventListener("sessionend",Rl),this.render=function(w,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera($),$=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,$,k),y=te.get(w,z.length),y.init($),z.push(y),Tt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N.setFromProjectionMatrix(Tt),_t=this.localClippingEnabled,J=Mt.init(this.clippingPlanes,_t),S=Zt.get(w,O.length),S.init(),O.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Et=D.xr.getDepthSensingMesh();Et!==null&&mo(Et,$,-1/0,D.sortObjects)}mo(w,$,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(vt,yt),It=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,It&&ee.addToRenderList(S,w),this.info.render.frame++,J===!0&&Mt.beginShadows();const lt=y.state.shadowsArray;Vt.render(lt,w,$),J===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=S.opaque,tt=S.transmissive;if(y.setupLights(),$.isArrayCamera){const Et=$.cameras;if(tt.length>0)for(let Rt=0,At=Et.length;Rt<At;Rt++){const Ut=Et[Rt];mr(ut,tt,w,Ut)}It&&ee.render(w);for(let Rt=0,At=Et.length;Rt<At;Rt++){const Ut=Et[Rt];pr(S,w,Ut,Ut.viewport)}}else tt.length>0&&mr(ut,tt,w,$),It&&ee.render(w),pr(S,w,$);k!==null&&B===0&&(P.updateMultisampleRenderTarget(k),P.updateRenderTargetMipmap(k)),w.isScene===!0&&w.onAfterRender(D,w,$),Fe.resetDefaultState(),L=-1,C=null,z.pop(),z.length>0?(y=z[z.length-1],J===!0&&Mt.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function mo(w,$,lt,ut){if(w.visible===!1)return;if(w.layers.test($.layers)){if(w.isGroup)lt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update($);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||N.intersectsSprite(w)){ut&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);const Rt=mt.update(w),At=w.material;At.visible&&S.push(w,Rt,At,lt,Dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||N.intersectsObject(w))){const Rt=mt.update(w),At=w.material;if(ut&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Dt.copy(Rt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(At)){const Ut=Rt.groups;for(let $t=0,ae=Ut.length;$t<ae;$t++){const Qt=Ut[$t],Ae=At[Qt.materialIndex];Ae&&Ae.visible&&S.push(w,Rt,Ae,lt,Dt.z,Qt)}}else At.visible&&S.push(w,Rt,At,lt,Dt.z,null)}}const Et=w.children;for(let Rt=0,At=Et.length;Rt<At;Rt++)mo(Et[Rt],$,lt,ut)}function pr(w,$,lt,ut){const tt=w.opaque,Et=w.transmissive,Rt=w.transparent;y.setupLightsView(lt),J===!0&&Mt.setGlobalState(D.clippingPlanes,lt),ut&&Ct.viewport(V.copy(ut)),tt.length>0&&ta(tt,$,lt),Et.length>0&&ta(Et,$,lt),Rt.length>0&&ta(Rt,$,lt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function mr(w,$,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new Qr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Ml:Aa,minFilter:Wr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Et=y.state.transmissionRenderTarget[ut.id],Rt=ut.viewport||V;Et.setSize(Rt.z*D.transmissionResolutionScale,Rt.w*D.transmissionResolutionScale);const At=D.getRenderTarget();D.setRenderTarget(Et),D.getClearColor(ct),F=D.getClearAlpha(),F<1&&D.setClearColor(16777215,.5),D.clear(),It&&ee.render(lt);const Ut=D.toneMapping;D.toneMapping=ur;const $t=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),J===!0&&Mt.setGlobalState(D.clippingPlanes,ut),ta(w,lt,ut),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et),le.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Qt=0,Ae=$.length;Qt<Ae;Qt++){const Ne=$[Qt],qe=Ne.object,ke=Ne.geometry,_e=Ne.material,Yt=Ne.group;if(_e.side===Wi&&qe.layers.test(ut.layers)){const Je=_e.side;_e.side=$n,_e.needsUpdate=!0,Oi(qe,lt,ut,ke,_e,Yt),_e.side=Je,_e.needsUpdate=!0,ae=!0}}ae===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et))}D.setRenderTarget(At),D.setClearColor(ct,F),$t!==void 0&&(ut.viewport=$t),D.toneMapping=Ut}function ta(w,$,lt){const ut=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Et=w.length;tt<Et;tt++){const Rt=w[tt],At=Rt.object,Ut=Rt.geometry,$t=Rt.group;let ae=Rt.material;ae.allowOverride===!0&&ut!==null&&(ae=ut),At.layers.test(lt.layers)&&Oi(At,$,lt,Ut,ae,$t)}}function Oi(w,$,lt,ut,tt,Et){w.onBeforeRender(D,$,lt,ut,tt,Et),w.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),tt.onBeforeRender(D,$,lt,ut,w,Et),tt.transparent===!0&&tt.side===Wi&&tt.forceSinglePass===!1?(tt.side=$n,tt.needsUpdate=!0,D.renderBufferDirect(lt,$,ut,tt,w,Et),tt.side=hr,tt.needsUpdate=!0,D.renderBufferDirect(lt,$,ut,tt,w,Et),tt.side=Wi):D.renderBufferDirect(lt,$,ut,tt,w,Et),w.onAfterRender(D,$,lt,ut,tt,Et)}function ea(w,$,lt){$.isScene!==!0&&($=wt);const ut=qt.get(w),tt=y.state.lights,Et=y.state.shadowsArray,Rt=tt.state.version,At=Xt.getParameters(w,tt.state,Et,$,lt),Ut=Xt.getProgramCacheKey(At);let $t=ut.programs;ut.environment=w.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(w.isMeshStandardMaterial?rt:T).get(w.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&w.envMap===null?$.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",ce),$t=new Map,ut.programs=$t);let ae=$t.get(Ut);if(ae!==void 0){if(ut.currentProgram===ae&&ut.lightsStateVersion===Rt)return go(w,At),ae}else At.uniforms=Xt.getUniforms(w),w.onBeforeCompile(At,D),ae=Xt.acquireProgram(At,Ut),$t.set(Ut,ae),ut.uniforms=At.uniforms;const Qt=ut.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qt.clippingPlanes=Mt.uniform),go(w,At),ut.needsLights=vo(w),ut.lightsStateVersion=Rt,ut.needsLights&&(Qt.ambientLightColor.value=tt.state.ambient,Qt.lightProbe.value=tt.state.probe,Qt.directionalLights.value=tt.state.directional,Qt.directionalLightShadows.value=tt.state.directionalShadow,Qt.spotLights.value=tt.state.spot,Qt.spotLightShadows.value=tt.state.spotShadow,Qt.rectAreaLights.value=tt.state.rectArea,Qt.ltc_1.value=tt.state.rectAreaLTC1,Qt.ltc_2.value=tt.state.rectAreaLTC2,Qt.pointLights.value=tt.state.point,Qt.pointLightShadows.value=tt.state.pointShadow,Qt.hemisphereLights.value=tt.state.hemi,Qt.directionalShadowMap.value=tt.state.directionalShadowMap,Qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Qt.spotShadowMap.value=tt.state.spotShadowMap,Qt.spotLightMatrix.value=tt.state.spotLightMatrix,Qt.spotLightMap.value=tt.state.spotLightMap,Qt.pointShadowMap.value=tt.state.pointShadowMap,Qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ut.currentProgram=ae,ut.uniformsList=null,ae}function wa(w){if(w.uniformsList===null){const $=w.currentProgram.getUniforms();w.uniformsList=wu.seqWithValue($.seq,w.uniforms)}return w.uniformsList}function go(w,$){const lt=qt.get(w);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function Pu(w,$,lt,ut,tt){$.isScene!==!0&&($=wt),P.resetTextureUnits();const Et=$.fog,Rt=ut.isMeshStandardMaterial?$.environment:null,At=k===null?D.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:co,Ut=(ut.isMeshStandardMaterial?rt:T).get(ut.envMap||Rt),$t=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ae=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Qt=!!lt.morphAttributes.position,Ae=!!lt.morphAttributes.normal,Ne=!!lt.morphAttributes.color;let qe=ur;ut.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(qe=D.toneMapping);const ke=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,_e=ke!==void 0?ke.length:0,Yt=qt.get(ut),Je=y.state.lights;if(J===!0&&(_t===!0||w!==C)){const An=w===C&&ut.id===L;Mt.setState(ut,w,An)}let Me=!1;ut.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Je.state.version||Yt.outputColorSpace!==At||tt.isBatchedMesh&&Yt.batching===!1||!tt.isBatchedMesh&&Yt.batching===!0||tt.isBatchedMesh&&Yt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Yt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Yt.instancing===!1||!tt.isInstancedMesh&&Yt.instancing===!0||tt.isSkinnedMesh&&Yt.skinning===!1||!tt.isSkinnedMesh&&Yt.skinning===!0||tt.isInstancedMesh&&Yt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Yt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Yt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Yt.instancingMorph===!1&&tt.morphTexture!==null||Yt.envMap!==Ut||ut.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==ae||Yt.morphTargets!==Qt||Yt.morphNormals!==Ae||Yt.morphColors!==Ne||Yt.toneMapping!==qe||Yt.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Yt.__version=ut.version);let Sn=Yt.currentProgram;Me===!0&&(Sn=ea(ut,$,tt));let Ke=!1,zn=!1,Ca=!1;const je=Sn.getUniforms(),ln=Yt.uniforms;if(Ct.useProgram(Sn.program)&&(Ke=!0,zn=!0,Ca=!0),ut.id!==L&&(L=ut.id,zn=!0),Ke||C!==w){Ct.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),PE(ht),BE(ht),je.setValue(X,"projectionMatrix",ht)):je.setValue(X,"projectionMatrix",w.projectionMatrix),je.setValue(X,"viewMatrix",w.matrixWorldInverse);const Rn=je.map.cameraPosition;Rn!==void 0&&Rn.setValue(X,kt.setFromMatrixPosition(w.matrixWorld)),Jt.logarithmicDepthBuffer&&je.setValue(X,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&je.setValue(X,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,zn=!0,Ca=!0)}if(tt.isSkinnedMesh){je.setOptional(X,tt,"bindMatrix"),je.setOptional(X,tt,"bindMatrixInverse");const An=tt.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),je.setValue(X,"boneTexture",An.boneTexture,P))}tt.isBatchedMesh&&(je.setOptional(X,tt,"batchingTexture"),je.setValue(X,"batchingTexture",tt._matricesTexture,P),je.setOptional(X,tt,"batchingIdTexture"),je.setValue(X,"batchingIdTexture",tt._indirectTexture,P),je.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&je.setValue(X,"batchingColorTexture",tt._colorsTexture,P));const mn=lt.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ie.update(tt,lt,Sn),(zn||Yt.receiveShadow!==tt.receiveShadow)&&(Yt.receiveShadow=tt.receiveShadow,je.setValue(X,"receiveShadow",tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(ln.envMap.value=Ut,ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(ln.envMapIntensity.value=$.environmentIntensity),zn&&(je.setValue(X,"toneMappingExposure",D.toneMappingExposure),Yt.needsLights&&wl(ln,Ca),Et&&ut.fog===!0&&Ot.refreshFogUniforms(ln,Et),Ot.refreshMaterialUniforms(ln,ut,Y,Z,y.state.transmissionRenderTarget[w.id]),wu.upload(X,wa(Yt),ln,P)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(wu.upload(X,wa(Yt),ln,P),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&je.setValue(X,"center",tt.center),je.setValue(X,"modelViewMatrix",tt.modelViewMatrix),je.setValue(X,"normalMatrix",tt.normalMatrix),je.setValue(X,"modelMatrix",tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const An=ut.uniformsGroups;for(let Rn=0,Jr=An.length;Rn<Jr;Rn++){const na=An[Rn];q.update(na,Sn),q.bind(na,Sn)}}return Sn}function wl(w,$){w.ambientLightColor.needsUpdate=$,w.lightProbe.needsUpdate=$,w.directionalLights.needsUpdate=$,w.directionalLightShadows.needsUpdate=$,w.pointLights.needsUpdate=$,w.pointLightShadows.needsUpdate=$,w.spotLights.needsUpdate=$,w.spotLightShadows.needsUpdate=$,w.rectAreaLights.needsUpdate=$,w.hemisphereLights.needsUpdate=$}function vo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,$,lt){const ut=qt.get(w);ut.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=$,qt.get(w.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,$){const lt=qt.get(w);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0};const gr=X.createFramebuffer();this.setRenderTarget=function(w,$=0,lt=0){k=w,H=$,B=lt;let ut=!0,tt=null,Et=!1,Rt=!1;if(w){const Ut=qt.get(w);if(Ut.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(X.FRAMEBUFFER,null),ut=!1;else if(Ut.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Ut.__hasExternalTextures)P.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Qt=w.depthTexture;if(Ut.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);const ae=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ae[$])?tt=ae[$][lt]:tt=ae[$],Et=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?tt=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(ae)?tt=ae[lt]:tt=ae,V.copy(w.viewport),at.copy(w.scissor),et=w.scissorTest}else V.copy(bt).multiplyScalar(Y).floor(),at.copy(Ht).multiplyScalar(Y).floor(),et=se;if(lt!==0&&(tt=gr),Ct.bindFramebuffer(X.FRAMEBUFFER,tt)&&ut&&Ct.drawBuffers(w,tt),Ct.viewport(V),Ct.scissor(at),Ct.setScissorTest(et),Et){const Ut=qt.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,lt)}else if(Rt){const Ut=qt.get(w.texture),$t=$;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.__webglTexture,lt,$t)}else if(w!==null&&lt!==0){const Ut=qt.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ut.__webglTexture,lt)}L=-1},this.readRenderTargetPixels=function(w,$,lt,ut,tt,Et,Rt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),At){Ct.bindFramebuffer(X.FRAMEBUFFER,At);try{const Ut=w.texture,$t=Ut.format,ae=Ut.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=w.width-ut&&lt>=0&&lt<=w.height-tt&&X.readPixels($,lt,ut,tt,ue.convert($t),ue.convert(ae),Et)}finally{const Ut=k!==null?qt.get(k).__webglFramebuffer:null;Ct.bindFramebuffer(X.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,$,lt,ut,tt,Et,Rt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),At)if($>=0&&$<=w.width-ut&&lt>=0&&lt<=w.height-tt){Ct.bindFramebuffer(X.FRAMEBUFFER,At);const Ut=w.texture,$t=Ut.format,ae=Ut.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Qt),X.bufferData(X.PIXEL_PACK_BUFFER,Et.byteLength,X.STREAM_READ),X.readPixels($,lt,ut,tt,ue.convert($t),ue.convert(ae),0);const Ae=k!==null?qt.get(k).__webglFramebuffer:null;Ct.bindFramebuffer(X.FRAMEBUFFER,Ae);const Ne=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await zE(X,Ne,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Qt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Et),X.deleteBuffer(Qt),X.deleteSync(Ne),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,$=null,lt=0){const ut=Math.pow(2,-lt),tt=Math.floor(w.image.width*ut),Et=Math.floor(w.image.height*ut),Rt=$!==null?$.x:0,At=$!==null?$.y:0;P.setTexture2D(w,0),X.copyTexSubImage2D(X.TEXTURE_2D,lt,0,0,Rt,At,tt,Et),Ct.unbindTexture()};const Bu=X.createFramebuffer(),Cl=X.createFramebuffer();this.copyTextureToTexture=function(w,$,lt=null,ut=null,tt=0,Et=null){Et===null&&(tt!==0?(Ru("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=tt,tt=0):Et=0);let Rt,At,Ut,$t,ae,Qt,Ae,Ne,qe;const ke=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(lt!==null)Rt=lt.max.x-lt.min.x,At=lt.max.y-lt.min.y,Ut=lt.isBox3?lt.max.z-lt.min.z:1,$t=lt.min.x,ae=lt.min.y,Qt=lt.isBox3?lt.min.z:0;else{const mn=Math.pow(2,-tt);Rt=Math.floor(ke.width*mn),At=Math.floor(ke.height*mn),w.isDataArrayTexture?Ut=ke.depth:w.isData3DTexture?Ut=Math.floor(ke.depth*mn):Ut=1,$t=0,ae=0,Qt=0}ut!==null?(Ae=ut.x,Ne=ut.y,qe=ut.z):(Ae=0,Ne=0,qe=0);const _e=ue.convert($.format),Yt=ue.convert($.type);let Je;$.isData3DTexture?(P.setTexture3D($,0),Je=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),Je=X.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),Je=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);const Me=X.getParameter(X.UNPACK_ROW_LENGTH),Sn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Ke=X.getParameter(X.UNPACK_SKIP_PIXELS),zn=X.getParameter(X.UNPACK_SKIP_ROWS),Ca=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,ke.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ke.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,$t),X.pixelStorei(X.UNPACK_SKIP_ROWS,ae),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt);const je=w.isDataArrayTexture||w.isData3DTexture,ln=$.isDataArrayTexture||$.isData3DTexture;if(w.isDepthTexture){const mn=qt.get(w),An=qt.get($),Rn=qt.get(mn.__renderTarget),Jr=qt.get(An.__renderTarget);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let na=0;na<Ut;na++)je&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,tt,Qt+na),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qt.get($).__webglTexture,Et,qe+na)),X.blitFramebuffer($t,ae,Rt,At,Ae,Ne,Rt,At,X.DEPTH_BUFFER_BIT,X.NEAREST);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||w.isRenderTargetTexture||qt.has(w)){const mn=qt.get(w),An=qt.get($);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Bu),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,Cl);for(let Rn=0;Rn<Ut;Rn++)je?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mn.__webglTexture,tt,Qt+Rn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mn.__webglTexture,tt),ln?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,An.__webglTexture,Et,qe+Rn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,An.__webglTexture,Et),tt!==0?X.blitFramebuffer($t,ae,Rt,At,Ae,Ne,Rt,At,X.COLOR_BUFFER_BIT,X.NEAREST):ln?X.copyTexSubImage3D(Je,Et,Ae,Ne,qe+Rn,$t,ae,Rt,At):X.copyTexSubImage2D(Je,Et,Ae,Ne,$t,ae,Rt,At);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ln?w.isDataTexture||w.isData3DTexture?X.texSubImage3D(Je,Et,Ae,Ne,qe,Rt,At,Ut,_e,Yt,ke.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(Je,Et,Ae,Ne,qe,Rt,At,Ut,_e,ke.data):X.texSubImage3D(Je,Et,Ae,Ne,qe,Rt,At,Ut,_e,Yt,ke):w.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Et,Ae,Ne,Rt,At,_e,Yt,ke.data):w.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Et,Ae,Ne,ke.width,ke.height,_e,ke.data):X.texSubImage2D(X.TEXTURE_2D,Et,Ae,Ne,Rt,At,_e,Yt,ke);X.pixelStorei(X.UNPACK_ROW_LENGTH,Me),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Sn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ke),X.pixelStorei(X.UNPACK_SKIP_ROWS,zn),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ca),Et===0&&$.generateMipmaps&&X.generateMipmap(Je),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,$,lt=null,ut=null,tt=0){return Ru('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,$,lt,ut,tt)},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){H=0,B=0,k=null,Ct.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const qd=["Love you ❤️","Miss you 🥺","Like you 💕","Forever ♾️","My Sweety ✨","Always Yours 💖","My Sunshine ☀️","Cutie 🌷","My World 🌍","Soulmate 💫","Pure Magic 🦋","Heart & Soul 💘","Best Smile 😊","23 • 06 • 24 🌹","Happy 20th 🎂","Only You 💛"];function nw(o,e){const i=document.createElement("canvas");i.width=420,i.height=510;const s=i.getContext("2d"),c=d=>{if(s.fillStyle="#14141b",s.fillRect(0,0,i.width,i.height),s.strokeStyle="rgba(255, 255, 255, 0.25)",s.lineWidth=4,s.strokeRect(4,4,i.width-8,i.height-8),d){const v=Math.max(380/d.width,405/d.height),x=380/v,m=405/v,_=(d.width-x)/2,M=(d.height-m)/2;s.drawImage(d,_,M,x,m,20,20,380,405)}else{const h=s.createLinearGradient(0,0,420,420);h.addColorStop(0,"#ec4899"),h.addColorStop(1,"#6366f1"),s.fillStyle=h,s.fillRect(20,20,380,405)}s.fillStyle="#f4f4f5",s.font="600 24px Inter, sans-serif",s.textAlign="center",s.fillText(e,i.width/2,472)};c(null);const f=new Gx(i);if(f.colorSpace=Jn,o){const d=new Image;d.crossOrigin="anonymous",d.onload=()=>{c(d),f.needsUpdate=!0},d.src=o}return f}function iw(o){const e=document.createElement("canvas");e.width=512,e.height=140;const i=e.getContext("2d");i.clearRect(0,0,e.width,e.height);const s=i.createRadialGradient(256,70,10,256,70,230);s.addColorStop(0,"rgba(244, 114, 182, 0.28)"),s.addColorStop(.55,"rgba(251, 191, 36, 0.12)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=s,i.fillRect(0,0,e.width,e.height),i.font='700 46px "Inter", "Segoe UI Emoji", "Apple Color Emoji", sans-serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor="rgba(244, 114, 182, 0.75)",i.shadowBlur=18,i.fillStyle="#fff5f8",i.fillText(o,e.width/2,e.height/2);const c=new Gx(e);return c.colorSpace=Jn,c}function aw(){const o=Wt.useRef(null),e=Wt.useRef(19);Wt.useEffect(()=>{const s=o.current;if(!s)return;const c=s.clientWidth,f=s.clientHeight,d=new lb;d.fog=new Yp(197384,.017);const h=new yi(60,c/f,.1,200);h.position.set(0,0,e.current);const p=new ew({antialias:!0,alpha:!1});p.setSize(c,f),p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setClearColor(197384,1),s.appendChild(p.domElement);const v=1900,x=new Float32Array(v*3);for(let A=0;A<v;A++)x[A*3]=(Math.random()-.5)*115,x[A*3+1]=(Math.random()-.5)*95,x[A*3+2]=(Math.random()-.5)*115;const m=new Ji;m.setAttribute("position",new Mi(x,3));const _=new Hx({color:16777215,size:.22,transparent:!0,opacity:.85}),M=new db(m,_);d.add(M);const b=new gl,R=[],S=ve.photos.length;for(let A=0;A<S;A++){const Z=ve.photos[A],Y=nw(Z.src,Z.tag||Z.caption),vt=new Al(3.1,3.75),yt=new qp({map:Y,side:Wi}),bt=new Qi(vt,yt),Ht=A/S*Math.PI*2+A%3*.35,se=8.5+A%4*3.4,N=(A%5-2)*3.1;bt.position.set(Math.cos(Ht)*se,N,Math.sin(Ht)*se),bt.rotation.y=-Ht+Math.PI/2,bt.rotation.x=(A%3-1)*.14,bt.userData={baseY:N,phase:A*.75},b.add(bt),R.push(bt)}for(let A=0;A<qd.length;A++){const Z=iw(qd[A]),Y=new Bx({map:Z,transparent:!0,depthWrite:!1}),vt=new ub(Y);vt.scale.set(4.6,1.25,1);const yt=A/qd.length*Math.PI*2+.22,bt=6.2+A%3*4.5,Ht=(A%6-2.5)*2.6;vt.position.set(Math.cos(yt)*bt,Ht,Math.sin(yt)*bt),vt.userData={baseY:Ht,phase:A*1.15+.5},b.add(vt),R.push(vt)}d.add(b);let y=!1,O=0,z=0,D=.2,G=.08,H=.2,B=.08;const k=A=>{y=!0,O=A.clientX,z=A.clientY},L=A=>{if(!y)return;const Z=A.clientX-O,Y=A.clientY-z;O=A.clientX,z=A.clientY,D+=Z*.0055,G=Math.max(-.7,Math.min(.7,G+Y*.004))},C=()=>{y=!1},V=p.domElement;V.addEventListener("pointerdown",k),window.addEventListener("pointermove",L),window.addEventListener("pointerup",C);const at=()=>{if(!s)return;const A=s.clientWidth,Z=s.clientHeight;h.aspect=A/Z,h.updateProjectionMatrix(),p.setSize(A,Z)};window.addEventListener("resize",at);let et;const ct=new _b,F=()=>{et=requestAnimationFrame(F);const A=ct.getElapsedTime();y||(D+=.0016),H+=(D-H)*.06,B+=(G-B)*.06,b.rotation.y=H,b.rotation.x=B,M.rotation.y=H*.35,R.forEach(Z=>{Z.position.y=Z.userData.baseY+Math.sin(A*1.1+Z.userData.phase)*.35}),h.position.z+=(e.current-h.position.z)*.08,p.render(d,h)};return F(),()=>{cancelAnimationFrame(et),V.removeEventListener("pointerdown",k),window.removeEventListener("pointermove",L),window.removeEventListener("pointerup",C),window.removeEventListener("resize",at),p.dispose(),V.parentNode===s&&s.removeChild(V)}},[]);const i=s=>{e.current=Math.max(8,Math.min(28,e.current+s))};return U.jsxs("section",{id:"photo-universe",className:"relative h-screen min-h-[680px] w-full bg-[#030308] overflow-hidden select-none",children:[U.jsx("div",{ref:o,className:"w-full h-full cursor-grab active:cursor-grabbing"}),U.jsx("div",{className:"pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 z-10 text-center px-4",children:U.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-zinc-200",children:[U.jsx(u1,{className:"w-3.5 h-3.5 text-amber-300"}),"Drag anywhere to explore our 3D Memory Universe"]})}),U.jsxs("div",{className:"absolute bottom-20 right-6 z-10 flex flex-col gap-2",children:[U.jsx("button",{type:"button",onClick:()=>i(-3),className:"w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center backdrop-blur-md cursor-pointer","aria-label":"Zoom in 3D universe",children:U.jsx(w1,{className:"w-4 h-4"})}),U.jsx("button",{type:"button",onClick:()=>i(3),className:"w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center backdrop-blur-md cursor-pointer","aria-label":"Zoom out 3D universe",children:U.jsx(N1,{className:"w-4 h-4"})})]})]})}function rw(){const o=Wt.useRef(null),e=Wt.useRef(null),[i,s]=Wt.useState(!1),[c,f]=Wt.useState([]),[d,h]=Wt.useState(""),[p,v]=Wt.useState(""),[x,m]=Wt.useState(!1),[_,M]=Wt.useState(0);Wt.useEffect(()=>{const y=o.current;if(!y)return;const O=new IntersectionObserver(z=>{z[0].isIntersecting&&s(!0)},{threshold:.35});return O.observe(y),()=>O.disconnect()},[]),Wt.useEffect(()=>{if(!i)return;let y=!1;f([]),h(""),m(!1);const O=D=>new Promise(G=>setTimeout(G,D));return(async()=>{await O(550);const D=ve.chat.messages;for(let G=0;G<D.length;G++){const H=D[G];for(let B=1;B<=H.length;B++){if(y)return;h(H.slice(0,B)),await O(H[B-1]===" "?28:34)}if(await O(320),y)return;h(""),f(B=>[...B,{id:`auto-${G}-${_}`,text:H}]),await O(520)}y||m(!0)})(),()=>{y=!0}},[i,_]),Wt.useEffect(()=>{const y=e.current;y&&y.scrollTo({top:y.scrollHeight,behavior:"smooth"})},[c,d]);const b=y=>{y.preventDefault();const O=p.trim();O&&(f(z=>[...z,{id:`user-${Date.now()}`,text:O}]),v(""))},R=()=>{s(!0),M(y=>y+1)},S=x?p:d;return U.jsxs("section",{ref:o,id:"iphone-finale",className:"relative min-h-screen w-full py-16 px-4 flex flex-col items-center justify-center overflow-hidden",style:{background:"linear-gradient(120deg, #e11d48 0%, #db2777 32%, #7c3aed 68%, #2563eb 100%)"},children:[U.jsx("div",{className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.16),transparent_65%)]"}),U.jsx("div",{className:"relative z-10 w-[330px] sm:w-[370px] h-[660px] sm:h-[710px] rounded-[50px] bg-zinc-950 p-3 shadow-[0_40px_90px_rgba(0,0,0,0.55)] border-[3px] border-zinc-700/80 ring-1 ring-white/20",children:U.jsxs("div",{className:"relative w-full h-full rounded-[40px] bg-[#0b0b10] flex flex-col overflow-hidden",children:[U.jsxs("div",{className:"relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-white",children:[U.jsx("span",{children:"8:04"}),U.jsx("div",{className:"w-24 h-6 rounded-full bg-black border border-zinc-800/80 flex items-center justify-end pr-2",children:U.jsx("div",{className:"w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-700/70"})}),U.jsxs("div",{className:"flex items-center gap-1.5 text-white",children:[U.jsx(b1,{className:"w-3.5 h-3.5"}),U.jsx(WM,{className:"w-4 h-4"})]})]}),U.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-zinc-950/75 backdrop-blur-md",children:[U.jsxs("div",{className:"flex items-center gap-2.5",children:[U.jsx(fx,{className:"w-5 h-5 text-amber-400"}),U.jsx("img",{src:ve.chat.avatar,alt:ve.chat.contactName,className:"w-9 h-9 rounded-full object-cover border border-white/20"}),U.jsxs("div",{children:[U.jsx("div",{className:"text-sm font-semibold text-white leading-tight",children:ve.chat.contactName}),U.jsx("div",{className:"text-[11px] text-emerald-400 leading-tight",children:ve.chat.statusText})]})]}),U.jsxs("div",{className:"flex items-center gap-3 text-amber-400",children:[U.jsx(y1,{className:"w-4 h-4 opacity-85"}),U.jsx(p1,{className:"w-4 h-4 opacity-85"})]})]}),U.jsxs("div",{ref:e,className:"flex-1 overflow-y-auto px-4 py-4 space-y-3",children:[U.jsx("div",{className:"text-center text-[10px] font-medium tracking-wider text-zinc-500",children:ve.chat.timestamp}),U.jsx("div",{className:"flex justify-start",children:U.jsx("div",{className:"max-w-[78%] rounded-2xl rounded-bl-sm bg-zinc-800/90 text-zinc-100 px-3.5 py-2 text-xs sm:text-[13px] shadow",children:ve.chat.incomingNote})}),c.map(y=>U.jsx("div",{className:"flex justify-end animate-[fadeInScale_0.22s_ease-out]",children:U.jsx("div",{className:"max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-zinc-950 font-medium px-3.5 py-2.5 text-xs sm:text-[13.5px] leading-snug shadow-[0_6px_18px_rgba(245,158,11,0.3)]",children:y.text})},y.id))]}),U.jsxs("form",{onSubmit:b,className:"px-3 py-3 bg-zinc-950/90 border-t border-white/10 flex items-center gap-2",children:[U.jsx("div",{className:"flex-1 min-h-[38px] max-h-24 rounded-full bg-zinc-900 border border-white/15 px-4 py-2 flex items-center",children:x?U.jsx("input",{type:"text",value:p,onChange:y=>v(y.target.value),placeholder:"Write a sweet reply...",className:"w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-zinc-500 focus:outline-none"}):U.jsx("span",{className:"text-xs sm:text-[13px] text-white break-words leading-snug",children:d?U.jsxs(U.Fragment,{children:[d,U.jsx("span",{className:"inline-block w-[1.5px] h-3.5 bg-amber-400 align-middle ml-0.5 animate-pulse"})]}):U.jsx("span",{className:"text-zinc-500",children:"iMessage"})})}),U.jsx("button",{type:"submit","aria-label":"Send message",className:`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${S?"bg-amber-400 text-zinc-950 scale-105 shadow-[0_0_12px_rgba(251,191,36,0.6)]":"bg-zinc-800 text-zinc-500"}`,children:U.jsx(qM,{className:"w-4 h-4 stroke-[2.5]"})})]}),U.jsx("div",{className:"pb-2 pt-1 flex justify-center bg-zinc-950/90",children:U.jsx("div",{className:"w-28 h-1 rounded-full bg-white/30"})})]})}),U.jsxs("button",{type:"button",onClick:R,className:"relative z-10 mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/20 text-xs font-medium text-white transition-all cursor-pointer",children:[U.jsx(dx,{className:"w-3.5 h-3.5"}),"Replay Birthday Messages"]})]})}const Yd=[[261.63,.75],[261.63,.25],[293.66,1],[261.63,1],[349.23,1],[329.63,2],[261.63,.75],[261.63,.25],[293.66,1],[261.63,1],[392,1],[349.23,2]];function sw({autoStartTrigger:o=0}){const[e,i]=Wt.useState(!1),[s,c]=Wt.useState(!1),f=Wt.useRef(null),d=Wt.useRef(null),h=Wt.useRef(null),p=Wt.useRef(0);Wt.useEffect(()=>{const _=new Audio(ve.music.audioUrl);return _.loop=!0,_.volume=.65,_.addEventListener("error",()=>{c(!0)}),f.current=_,()=>{_.pause(),d.current&&clearTimeout(d.current),h.current&&h.current.close().catch(()=>{})}},[]),Wt.useEffect(()=>{if(!o)return;(async()=>{if(f.current&&!s)try{f.current.loop=!0,await f.current.play(),i(!0)}catch{}})()},[o,s]);const v=(_,M)=>{const b=h.current;if(!b)return;const R=b.currentTime,S=b.createOscillator(),y=b.createGain();S.type="sine",S.frequency.setValueAtTime(_,R),y.gain.setValueAtTime(.001,R),y.gain.exponentialRampToValueAtTime(.11,R+.03),y.gain.exponentialRampToValueAtTime(.001,R+M*1.15),S.connect(y),y.connect(b.destination),S.start(R),S.stop(R+M*1.2)},x=()=>{const[_,M]=Yd[p.current%Yd.length],b=M*.48;v(_,b),p.current=(p.current+1)%Yd.length,d.current=setTimeout(x,b*1e3)},m=async()=>{if(e){i(!1),f.current&&f.current.pause(),d.current&&(clearTimeout(d.current),d.current=null);return}if(i(!0),!s&&f.current)try{f.current.loop=!0,await f.current.play();return}catch{c(!0)}if(!h.current){const _=window.AudioContext||window.webkitAudioContext;h.current=new _}h.current.state==="suspended"&&await h.current.resume(),x()};return U.jsx("div",{className:"fixed bottom-4 left-1/2 -translate-x-1/2 z-50",children:U.jsxs("button",{onClick:m,type:"button",className:"group flex items-center gap-3 px-3.5 py-2 rounded-full bg-zinc-900/85 hover:bg-zinc-900/95 backdrop-blur-xl border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-[1.03] cursor-pointer","aria-label":e?"Pause birthday music":"Play birthday music",children:[U.jsxs("div",{className:"relative w-9 h-9 rounded-full overflow-hidden border border-white/20 shrink-0",children:[U.jsx("img",{src:ve.music.coverPhoto,alt:ve.music.title,className:`w-full h-full object-cover ${e?"animate-[spin_10s_linear_infinite]":""}`}),U.jsx("div",{className:"absolute inset-0 bg-black/20 flex items-center justify-center",children:U.jsx("div",{className:"w-2 h-2 rounded-full bg-white/90"})})]}),U.jsxs("div",{className:"text-left pr-1",children:[U.jsxs("div",{className:"text-xs font-semibold text-white leading-tight flex items-center gap-1.5",children:[U.jsx("span",{children:ve.music.title}),e&&U.jsxs("span",{className:"inline-flex items-end gap-[2px] h-3","aria-hidden":"true",children:[U.jsx("span",{className:"w-[2px] bg-amber-400 rounded-full animate-[eqBar_0.7s_ease-in-out_infinite]"}),U.jsx("span",{className:"w-[2px] bg-pink-400 rounded-full animate-[eqBar_0.5s_ease-in-out_0.2s_infinite]"}),U.jsx("span",{className:"w-[2px] bg-amber-300 rounded-full animate-[eqBar_0.8s_ease-in-out_0.1s_infinite]"})]})]}),U.jsx("div",{className:"text-[11px] text-zinc-400 leading-tight",children:ve.music.artist})]}),U.jsx("div",{className:"w-8 h-8 rounded-full bg-white/15 group-hover:bg-amber-400 group-hover:text-black text-white flex items-center justify-center transition-colors",children:e?U.jsx(h1,{className:"w-3.5 h-3.5 fill-current"}):U.jsx(g1,{className:"w-3.5 h-3.5 fill-current ml-0.5"})}),U.jsx(M1,{className:"w-3.5 h-3.5 text-zinc-400 hidden sm:block mr-0.5"})]})})}function ow(){const[o,e]=Wt.useState(!1),[i,s]=Wt.useState(0),c=()=>{e(!0),s(d=>d+1),window.scrollTo({top:0,behavior:"instant"})},f=()=>{const d=document.getElementById("ribbon-hero");d&&d.scrollIntoView({behavior:"smooth"})};return o?U.jsxs("main",{className:"relative w-full min-h-screen overflow-x-hidden",children:[U.jsx(O1,{onScrollNext:f}),U.jsx(F1,{}),U.jsx(G1,{}),U.jsx(j1,{}),U.jsx(aw,{}),U.jsx(rw,{}),U.jsx(sw,{autoStartTrigger:i})]}):U.jsx(D1,{onUnlock:c})}FM.createRoot(document.getElementById("root")).render(U.jsx(UM.StrictMode,{children:U.jsx(ow,{})}));
