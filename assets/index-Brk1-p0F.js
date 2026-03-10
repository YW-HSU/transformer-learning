import ub from"katex";(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))r(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const d of h.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function s(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function r(f){if(f.ep)return;f.ep=!0;const h=s(f);fetch(f.href,h)}})();function Cg(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var uc={exports:{}},wl={};var Qp;function cb(){if(Qp)return wl;Qp=1;var a=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function s(r,f,h){var d=null;if(h!==void 0&&(d=""+h),f.key!==void 0&&(d=""+f.key),"key"in f){h={};for(var y in f)y!=="key"&&(h[y]=f[y])}else h=f;return f=h.ref,{$$typeof:a,type:r,key:d,ref:f!==void 0?f:null,props:h}}return wl.Fragment=i,wl.jsx=s,wl.jsxs=s,wl}var Zp;function fb(){return Zp||(Zp=1,uc.exports=cb()),uc.exports}var c=fb(),cc={exports:{}},it={};var Fp;function db(){if(Fp)return it;Fp=1;var a=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),d=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),S=Symbol.iterator;function N(E){return E===null||typeof E!="object"?null:(E=S&&E[S]||E["@@iterator"],typeof E=="function"?E:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,D={};function B(E,q,K){this.props=E,this.context=q,this.refs=D,this.updater=K||C}B.prototype.isReactComponent={},B.prototype.setState=function(E,q){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,q,"setState")},B.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function G(){}G.prototype=B.prototype;function k(E,q,K){this.props=E,this.context=q,this.refs=D,this.updater=K||C}var Y=k.prototype=new G;Y.constructor=k,_(Y,B.prototype),Y.isPureReactComponent=!0;var Q=Array.isArray;function lt(){}var W={H:null,A:null,T:null,S:null},tt=Object.prototype.hasOwnProperty;function gt(E,q,K){var J=K.ref;return{$$typeof:a,type:E,key:q,ref:J!==void 0?J:null,props:K}}function nt(E,q){return gt(E.type,q,E.props)}function vt(E){return typeof E=="object"&&E!==null&&E.$$typeof===a}function St(E){var q={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(K){return q[K]})}var ee=/\/+/g;function Bt(E,q){return typeof E=="object"&&E!==null&&E.key!=null?St(""+E.key):q.toString(36)}function Tt(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then(lt,lt):(E.status="pending",E.then(function(q){E.status==="pending"&&(E.status="fulfilled",E.value=q)},function(q){E.status==="pending"&&(E.status="rejected",E.reason=q)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function V(E,q,K,J,st){var ct=typeof E;(ct==="undefined"||ct==="boolean")&&(E=null);var Et=!1;if(E===null)Et=!0;else switch(ct){case"bigint":case"string":case"number":Et=!0;break;case"object":switch(E.$$typeof){case a:case i:Et=!0;break;case v:return Et=E._init,V(Et(E._payload),q,K,J,st)}}if(Et)return st=st(E),Et=J===""?"."+Bt(E,0):J,Q(st)?(K="",Et!=null&&(K=Et.replace(ee,"$&/")+"/"),V(st,q,K,"",function(Vi){return Vi})):st!=null&&(vt(st)&&(st=nt(st,K+(st.key==null||E&&E.key===st.key?"":(""+st.key).replace(ee,"$&/")+"/")+Et)),q.push(st)),1;Et=0;var de=J===""?".":J+":";if(Q(E))for(var Xt=0;Xt<E.length;Xt++)J=E[Xt],ct=de+Bt(J,Xt),Et+=V(J,q,K,ct,st);else if(Xt=N(E),typeof Xt=="function")for(E=Xt.call(E),Xt=0;!(J=E.next()).done;)J=J.value,ct=de+Bt(J,Xt++),Et+=V(J,q,K,ct,st);else if(ct==="object"){if(typeof E.then=="function")return V(Tt(E),q,K,J,st);throw q=String(E),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Et}function X(E,q,K){if(E==null)return E;var J=[],st=0;return V(E,J,"","",function(ct){return q.call(K,ct,st++)}),J}function Z(E){if(E._status===-1){var q=E._result;q=q(),q.then(function(K){(E._status===0||E._status===-1)&&(E._status=1,E._result=K)},function(K){(E._status===0||E._status===-1)&&(E._status=2,E._result=K)}),E._status===-1&&(E._status=0,E._result=q)}if(E._status===1)return E._result.default;throw E._result}var ot=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)},pt={map:X,forEach:function(E,q,K){X(E,function(){q.apply(this,arguments)},K)},count:function(E){var q=0;return X(E,function(){q++}),q},toArray:function(E){return X(E,function(q){return q})||[]},only:function(E){if(!vt(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return it.Activity=b,it.Children=pt,it.Component=B,it.Fragment=s,it.Profiler=f,it.PureComponent=k,it.StrictMode=r,it.Suspense=g,it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,it.__COMPILER_RUNTIME={__proto__:null,c:function(E){return W.H.useMemoCache(E)}},it.cache=function(E){return function(){return E.apply(null,arguments)}},it.cacheSignal=function(){return null},it.cloneElement=function(E,q,K){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var J=_({},E.props),st=E.key;if(q!=null)for(ct in q.key!==void 0&&(st=""+q.key),q)!tt.call(q,ct)||ct==="key"||ct==="__self"||ct==="__source"||ct==="ref"&&q.ref===void 0||(J[ct]=q[ct]);var ct=arguments.length-2;if(ct===1)J.children=K;else if(1<ct){for(var Et=Array(ct),de=0;de<ct;de++)Et[de]=arguments[de+2];J.children=Et}return gt(E.type,st,J)},it.createContext=function(E){return E={$$typeof:d,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:h,_context:E},E},it.createElement=function(E,q,K){var J,st={},ct=null;if(q!=null)for(J in q.key!==void 0&&(ct=""+q.key),q)tt.call(q,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(st[J]=q[J]);var Et=arguments.length-2;if(Et===1)st.children=K;else if(1<Et){for(var de=Array(Et),Xt=0;Xt<Et;Xt++)de[Xt]=arguments[Xt+2];st.children=de}if(E&&E.defaultProps)for(J in Et=E.defaultProps,Et)st[J]===void 0&&(st[J]=Et[J]);return gt(E,ct,st)},it.createRef=function(){return{current:null}},it.forwardRef=function(E){return{$$typeof:y,render:E}},it.isValidElement=vt,it.lazy=function(E){return{$$typeof:v,_payload:{_status:-1,_result:E},_init:Z}},it.memo=function(E,q){return{$$typeof:p,type:E,compare:q===void 0?null:q}},it.startTransition=function(E){var q=W.T,K={};W.T=K;try{var J=E(),st=W.S;st!==null&&st(K,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(lt,ot)}catch(ct){ot(ct)}finally{q!==null&&K.types!==null&&(q.types=K.types),W.T=q}},it.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},it.use=function(E){return W.H.use(E)},it.useActionState=function(E,q,K){return W.H.useActionState(E,q,K)},it.useCallback=function(E,q){return W.H.useCallback(E,q)},it.useContext=function(E){return W.H.useContext(E)},it.useDebugValue=function(){},it.useDeferredValue=function(E,q){return W.H.useDeferredValue(E,q)},it.useEffect=function(E,q){return W.H.useEffect(E,q)},it.useEffectEvent=function(E){return W.H.useEffectEvent(E)},it.useId=function(){return W.H.useId()},it.useImperativeHandle=function(E,q,K){return W.H.useImperativeHandle(E,q,K)},it.useInsertionEffect=function(E,q){return W.H.useInsertionEffect(E,q)},it.useLayoutEffect=function(E,q){return W.H.useLayoutEffect(E,q)},it.useMemo=function(E,q){return W.H.useMemo(E,q)},it.useOptimistic=function(E,q){return W.H.useOptimistic(E,q)},it.useReducer=function(E,q,K){return W.H.useReducer(E,q,K)},it.useRef=function(E){return W.H.useRef(E)},it.useState=function(E){return W.H.useState(E)},it.useSyncExternalStore=function(E,q,K){return W.H.useSyncExternalStore(E,q,K)},it.useTransition=function(){return W.H.useTransition()},it.version="19.2.4",it}var Pp;function rf(){return Pp||(Pp=1,cc.exports=db()),cc.exports}var A=rf();const hb=Cg(A);var fc={exports:{}},Cl={},dc={exports:{}},hc={};var Jp;function mb(){return Jp||(Jp=1,(function(a){function i(V,X){var Z=V.length;V.push(X);t:for(;0<Z;){var ot=Z-1>>>1,pt=V[ot];if(0<f(pt,X))V[ot]=X,V[Z]=pt,Z=ot;else break t}}function s(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var X=V[0],Z=V.pop();if(Z!==X){V[0]=Z;t:for(var ot=0,pt=V.length,E=pt>>>1;ot<E;){var q=2*(ot+1)-1,K=V[q],J=q+1,st=V[J];if(0>f(K,Z))J<pt&&0>f(st,K)?(V[ot]=st,V[J]=Z,ot=J):(V[ot]=K,V[q]=Z,ot=q);else if(J<pt&&0>f(st,Z))V[ot]=st,V[J]=Z,ot=J;else break t}}return X}function f(V,X){var Z=V.sortIndex-X.sortIndex;return Z!==0?Z:V.id-X.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;a.unstable_now=function(){return h.now()}}else{var d=Date,y=d.now();a.unstable_now=function(){return d.now()-y}}var g=[],p=[],v=1,b=null,S=3,N=!1,C=!1,_=!1,D=!1,B=typeof setTimeout=="function"?setTimeout:null,G=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function Y(V){for(var X=s(p);X!==null;){if(X.callback===null)r(p);else if(X.startTime<=V)r(p),X.sortIndex=X.expirationTime,i(g,X);else break;X=s(p)}}function Q(V){if(_=!1,Y(V),!C)if(s(g)!==null)C=!0,lt||(lt=!0,St());else{var X=s(p);X!==null&&Tt(Q,X.startTime-V)}}var lt=!1,W=-1,tt=5,gt=-1;function nt(){return D?!0:!(a.unstable_now()-gt<tt)}function vt(){if(D=!1,lt){var V=a.unstable_now();gt=V;var X=!0;try{t:{C=!1,_&&(_=!1,G(W),W=-1),N=!0;var Z=S;try{e:{for(Y(V),b=s(g);b!==null&&!(b.expirationTime>V&&nt());){var ot=b.callback;if(typeof ot=="function"){b.callback=null,S=b.priorityLevel;var pt=ot(b.expirationTime<=V);if(V=a.unstable_now(),typeof pt=="function"){b.callback=pt,Y(V),X=!0;break e}b===s(g)&&r(g),Y(V)}else r(g);b=s(g)}if(b!==null)X=!0;else{var E=s(p);E!==null&&Tt(Q,E.startTime-V),X=!1}}break t}finally{b=null,S=Z,N=!1}X=void 0}}finally{X?St():lt=!1}}}var St;if(typeof k=="function")St=function(){k(vt)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,Bt=ee.port2;ee.port1.onmessage=vt,St=function(){Bt.postMessage(null)}}else St=function(){B(vt,0)};function Tt(V,X){W=B(function(){V(a.unstable_now())},X)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(V){V.callback=null},a.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):tt=0<V?Math.floor(1e3/V):5},a.unstable_getCurrentPriorityLevel=function(){return S},a.unstable_next=function(V){switch(S){case 1:case 2:case 3:var X=3;break;default:X=S}var Z=S;S=X;try{return V()}finally{S=Z}},a.unstable_requestPaint=function(){D=!0},a.unstable_runWithPriority=function(V,X){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Z=S;S=V;try{return X()}finally{S=Z}},a.unstable_scheduleCallback=function(V,X,Z){var ot=a.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?ot+Z:ot):Z=ot,V){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=Z+pt,V={id:v++,callback:X,priorityLevel:V,startTime:Z,expirationTime:pt,sortIndex:-1},Z>ot?(V.sortIndex=Z,i(p,V),s(g)===null&&V===s(p)&&(_?(G(W),W=-1):_=!0,Tt(Q,Z-ot))):(V.sortIndex=pt,i(g,V),C||N||(C=!0,lt||(lt=!0,St()))),V},a.unstable_shouldYield=nt,a.unstable_wrapCallback=function(V){var X=S;return function(){var Z=S;S=X;try{return V.apply(this,arguments)}finally{S=Z}}}})(hc)),hc}var Wp;function pb(){return Wp||(Wp=1,dc.exports=mb()),dc.exports}var mc={exports:{}},ce={};var $p;function yb(){if($p)return ce;$p=1;var a=rf();function i(g){var p="https://react.dev/errors/"+g;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var r={d:{f:s,r:function(){throw Error(i(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},f=Symbol.for("react.portal");function h(g,p,v){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:b==null?null:""+b,children:g,containerInfo:p,implementation:v}}var d=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(g,p){if(g==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,ce.createPortal=function(g,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(i(299));return h(g,p,null,v)},ce.flushSync=function(g){var p=d.T,v=r.p;try{if(d.T=null,r.p=2,g)return g()}finally{d.T=p,r.p=v,r.d.f()}},ce.preconnect=function(g,p){typeof g=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(g,p))},ce.prefetchDNS=function(g){typeof g=="string"&&r.d.D(g)},ce.preinit=function(g,p){if(typeof g=="string"&&p&&typeof p.as=="string"){var v=p.as,b=y(v,p.crossOrigin),S=typeof p.integrity=="string"?p.integrity:void 0,N=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?r.d.S(g,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:b,integrity:S,fetchPriority:N}):v==="script"&&r.d.X(g,{crossOrigin:b,integrity:S,fetchPriority:N,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},ce.preinitModule=function(g,p){if(typeof g=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=y(p.as,p.crossOrigin);r.d.M(g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(g)},ce.preload=function(g,p){if(typeof g=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,b=y(v,p.crossOrigin);r.d.L(g,v,{crossOrigin:b,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},ce.preloadModule=function(g,p){if(typeof g=="string")if(p){var v=y(p.as,p.crossOrigin);r.d.m(g,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(g)},ce.requestFormReset=function(g){r.d.r(g)},ce.unstable_batchedUpdates=function(g,p){return g(p)},ce.useFormState=function(g,p,v){return d.H.useFormState(g,p,v)},ce.useFormStatus=function(){return d.H.useHostTransitionStatus()},ce.version="19.2.4",ce}var Ip;function gb(){if(Ip)return mc.exports;Ip=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(i){console.error(i)}}return a(),mc.exports=yb(),mc.exports}var ty;function vb(){if(ty)return Cl;ty=1;var a=pb(),i=rf(),s=gb();function r(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function h(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function y(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(h(t)!==t)throw Error(r(188))}function p(t){var e=t.alternate;if(!e){if(e=h(t),e===null)throw Error(r(188));return e!==t?null:t}for(var n=t,l=e;;){var o=n.return;if(o===null)break;var u=o.alternate;if(u===null){if(l=o.return,l!==null){n=l;continue}break}if(o.child===u.child){for(u=o.child;u;){if(u===n)return g(o),t;if(u===l)return g(o),e;u=u.sibling}throw Error(r(188))}if(n.return!==l.return)n=o,l=u;else{for(var m=!1,x=o.child;x;){if(x===n){m=!0,n=o,l=u;break}if(x===l){m=!0,l=o,n=u;break}x=x.sibling}if(!m){for(x=u.child;x;){if(x===n){m=!0,n=u,l=o;break}if(x===l){m=!0,l=u,n=o;break}x=x.sibling}if(!m)throw Error(r(189))}}if(n.alternate!==l)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}var b=Object.assign,S=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),k=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),lt=Symbol.for("react.suspense_list"),W=Symbol.for("react.memo"),tt=Symbol.for("react.lazy"),gt=Symbol.for("react.activity"),nt=Symbol.for("react.memo_cache_sentinel"),vt=Symbol.iterator;function St(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var ee=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ee?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case _:return"Fragment";case B:return"Profiler";case D:return"StrictMode";case Q:return"Suspense";case lt:return"SuspenseList";case gt:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case k:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case Y:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case W:return e=t.displayName||null,e!==null?e:Bt(t.type)||"Memo";case tt:e=t._payload,t=t._init;try{return Bt(t(e))}catch{}}return null}var Tt=Array.isArray,V=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},ot=[],pt=-1;function E(t){return{current:t}}function q(t){0>pt||(t.current=ot[pt],ot[pt]=null,pt--)}function K(t,e){pt++,ot[pt]=t.current,t.current=e}var J=E(null),st=E(null),ct=E(null),Et=E(null);function de(t,e){switch(K(ct,e),K(st,t),K(J,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?pp(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=pp(e),t=yp(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}q(J),K(J,t)}function Xt(){q(J),q(st),q(ct)}function Vi(t){t.memoizedState!==null&&K(Et,t);var e=J.current,n=yp(e,t.type);e!==n&&(K(st,t),K(J,n))}function Wl(t){st.current===t&&(q(J),q(st)),Et.current===t&&(q(Et),El._currentValue=Z)}var Xr,Kf;function oa(t){if(Xr===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Xr=e&&e[1]||"",Kf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xr+t+Kf}var Kr=!1;function Qr(t,e){if(!t||Kr)return"";Kr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var H=function(){throw Error()};if(Object.defineProperty(H.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(H,[])}catch(O){var z=O}Reflect.construct(t,[],H)}else{try{H.call()}catch(O){z=O}t.call(H.prototype)}}else{try{throw Error()}catch(O){z=O}(H=t())&&typeof H.catch=="function"&&H.catch(function(){})}}catch(O){if(O&&z&&typeof O.stack=="string")return[O.stack,z.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),m=u[0],x=u[1];if(m&&x){var j=m.split(`
`),R=x.split(`
`);for(o=l=0;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;for(;o<R.length&&!R[o].includes("DetermineComponentFrameRoot");)o++;if(l===j.length||o===R.length)for(l=j.length-1,o=R.length-1;1<=l&&0<=o&&j[l]!==R[o];)o--;for(;1<=l&&0<=o;l--,o--)if(j[l]!==R[o]){if(l!==1||o!==1)do if(l--,o--,0>o||j[l]!==R[o]){var L=`
`+j[l].replace(" at new "," at ");return t.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",t.displayName)),L}while(1<=l&&0<=o);break}}}finally{Kr=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?oa(n):""}function Hv(t,e){switch(t.tag){case 26:case 27:case 5:return oa(t.type);case 16:return oa("Lazy");case 13:return t.child!==e&&e!==null?oa("Suspense Fallback"):oa("Suspense");case 19:return oa("SuspenseList");case 0:case 15:return Qr(t.type,!1);case 11:return Qr(t.type.render,!1);case 1:return Qr(t.type,!0);case 31:return oa("Activity");default:return""}}function Qf(t){try{var e="",n=null;do e+=Hv(t,n),n=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Zr=Object.prototype.hasOwnProperty,Fr=a.unstable_scheduleCallback,Pr=a.unstable_cancelCallback,qv=a.unstable_shouldYield,Gv=a.unstable_requestPaint,Te=a.unstable_now,Yv=a.unstable_getCurrentPriorityLevel,Zf=a.unstable_ImmediatePriority,Ff=a.unstable_UserBlockingPriority,$l=a.unstable_NormalPriority,Xv=a.unstable_LowPriority,Pf=a.unstable_IdlePriority,Kv=a.log,Qv=a.unstable_setDisableYieldValue,Li=null,Ee=null;function Dn(t){if(typeof Kv=="function"&&Qv(t),Ee&&typeof Ee.setStrictMode=="function")try{Ee.setStrictMode(Li,t)}catch{}}var Ae=Math.clz32?Math.clz32:Pv,Zv=Math.log,Fv=Math.LN2;function Pv(t){return t>>>=0,t===0?32:31-(Zv(t)/Fv|0)|0}var Il=256,ts=262144,es=4194304;function ua(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ns(t,e,n){var l=t.pendingLanes;if(l===0)return 0;var o=0,u=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var x=l&134217727;return x!==0?(l=x&~u,l!==0?o=ua(l):(m&=x,m!==0?o=ua(m):n||(n=x&~t,n!==0&&(o=ua(n))))):(x=l&~u,x!==0?o=ua(x):m!==0?o=ua(m):n||(n=l&~t,n!==0&&(o=ua(n)))),o===0?0:e!==0&&e!==o&&(e&u)===0&&(u=o&-o,n=e&-e,u>=n||u===32&&(n&4194048)!==0)?e:o}function Bi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Jv(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jf(){var t=es;return es<<=1,(es&62914560)===0&&(es=4194304),t}function Jr(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ui(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Wv(t,e,n,l,o,u){var m=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var x=t.entanglements,j=t.expirationTimes,R=t.hiddenUpdates;for(n=m&~n;0<n;){var L=31-Ae(n),H=1<<L;x[L]=0,j[L]=-1;var z=R[L];if(z!==null)for(R[L]=null,L=0;L<z.length;L++){var O=z[L];O!==null&&(O.lane&=-536870913)}n&=~H}l!==0&&Wf(t,l,0),u!==0&&o===0&&t.tag!==0&&(t.suspendedLanes|=u&~(m&~e))}function Wf(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-Ae(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|n&261930}function $f(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var l=31-Ae(n),o=1<<l;o&e|t[l]&e&&(t[l]|=e),n&=~o}}function If(t,e){var n=e&-e;return n=(n&42)!==0?1:Wr(n),(n&(t.suspendedLanes|e))!==0?0:n}function Wr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $r(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function td(){var t=X.p;return t!==0?t:(t=window.event,t===void 0?32:kp(t.type))}function ed(t,e){var n=X.p;try{return X.p=t,e()}finally{X.p=n}}var On=Math.random().toString(36).slice(2),ie="__reactFiber$"+On,ye="__reactProps$"+On,_a="__reactContainer$"+On,Ir="__reactEvents$"+On,$v="__reactListeners$"+On,Iv="__reactHandles$"+On,nd="__reactResources$"+On,ki="__reactMarker$"+On;function to(t){delete t[ie],delete t[ye],delete t[Ir],delete t[$v],delete t[Iv]}function Va(t){var e=t[ie];if(e)return e;for(var n=t.parentNode;n;){if(e=n[_a]||n[ie]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Tp(t);t!==null;){if(n=t[ie])return n;t=Tp(t)}return e}t=n,n=t.parentNode}return null}function La(t){if(t=t[ie]||t[_a]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Hi(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(r(33))}function Ba(t){var e=t[nd];return e||(e=t[nd]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ne(t){t[ki]=!0}var ad=new Set,id={};function ca(t,e){Ua(t,e),Ua(t+"Capture",e)}function Ua(t,e){for(id[t]=e,t=0;t<e.length;t++)ad.add(e[t])}var tx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ld={},sd={};function ex(t){return Zr.call(sd,t)?!0:Zr.call(ld,t)?!1:tx.test(t)?sd[t]=!0:(ld[t]=!0,!1)}function as(t,e,n){if(ex(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function is(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function cn(t,e,n,l){if(l===null)t.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+l)}}function _e(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function rd(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function nx(t,e,n){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var o=l.get,u=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return o.call(this)},set:function(m){n=""+m,u.call(this,m)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(m){n=""+m},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function eo(t){if(!t._valueTracker){var e=rd(t)?"checked":"value";t._valueTracker=nx(t,e,""+t[e])}}function od(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),l="";return t&&(l=rd(t)?t.checked?"true":"false":t.value),t=l,t!==n?(e.setValue(t),!0):!1}function ls(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var ax=/[\n"\\]/g;function Ve(t){return t.replace(ax,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function no(t,e,n,l,o,u,m,x){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),e!=null?m==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+_e(e)):t.value!==""+_e(e)&&(t.value=""+_e(e)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),e!=null?ao(t,m,_e(e)):n!=null?ao(t,m,_e(n)):l!=null&&t.removeAttribute("value"),o==null&&u!=null&&(t.defaultChecked=!!u),o!=null&&(t.checked=o&&typeof o!="function"&&typeof o!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.name=""+_e(x):t.removeAttribute("name")}function ud(t,e,n,l,o,u,m,x){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){eo(t);return}n=n!=null?""+_e(n):"",e=e!=null?""+_e(e):n,x||e===t.value||(t.value=e),t.defaultValue=e}l=l??o,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=x?t.checked:!!l,t.defaultChecked=!!l,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),eo(t)}function ao(t,e,n){e==="number"&&ls(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function ka(t,e,n,l){if(t=t.options,e){e={};for(var o=0;o<n.length;o++)e["$"+n[o]]=!0;for(n=0;n<t.length;n++)o=e.hasOwnProperty("$"+t[n].value),t[n].selected!==o&&(t[n].selected=o),o&&l&&(t[n].defaultSelected=!0)}else{for(n=""+_e(n),e=null,o=0;o<t.length;o++){if(t[o].value===n){t[o].selected=!0,l&&(t[o].defaultSelected=!0);return}e!==null||t[o].disabled||(e=t[o])}e!==null&&(e.selected=!0)}}function cd(t,e,n){if(e!=null&&(e=""+_e(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+_e(n):""}function fd(t,e,n,l){if(e==null){if(l!=null){if(n!=null)throw Error(r(92));if(Tt(l)){if(1<l.length)throw Error(r(93));l=l[0]}n=l}n==null&&(n=""),e=n}n=_e(e),t.defaultValue=n,l=t.textContent,l===n&&l!==""&&l!==null&&(t.value=l),eo(t)}function Ha(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ix=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dd(t,e,n){var l=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,n):typeof n!="number"||n===0||ix.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function hd(t,e,n){if(e!=null&&typeof e!="object")throw Error(r(62));if(t=t.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var o in e)l=e[o],e.hasOwnProperty(o)&&n[o]!==l&&dd(t,o,l)}else for(var u in e)e.hasOwnProperty(u)&&dd(t,u,e[u])}function io(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ss(t){return sx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function fn(){}var lo=null;function so(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qa=null,Ga=null;function md(t){var e=La(t);if(e&&(t=e.stateNode)){var n=t[ye]||null;t:switch(t=e.stateNode,e.type){case"input":if(no(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ve(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var l=n[e];if(l!==t&&l.form===t.form){var o=l[ye]||null;if(!o)throw Error(r(90));no(l,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(e=0;e<n.length;e++)l=n[e],l.form===t.form&&od(l)}break t;case"textarea":cd(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&ka(t,!!n.multiple,e,!1)}}}var ro=!1;function pd(t,e,n){if(ro)return t(e,n);ro=!0;try{var l=t(e);return l}finally{if(ro=!1,(qa!==null||Ga!==null)&&(Zs(),qa&&(e=qa,t=Ga,Ga=qa=null,md(e),t)))for(e=0;e<t.length;e++)md(t[e])}}function qi(t,e){var n=t.stateNode;if(n===null)return null;var l=n[ye]||null;if(l===null)return null;n=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(r(231,e,typeof n));return n}var dn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),oo=!1;if(dn)try{var Gi={};Object.defineProperty(Gi,"passive",{get:function(){oo=!0}}),window.addEventListener("test",Gi,Gi),window.removeEventListener("test",Gi,Gi)}catch{oo=!1}var _n=null,uo=null,rs=null;function yd(){if(rs)return rs;var t,e=uo,n=e.length,l,o="value"in _n?_n.value:_n.textContent,u=o.length;for(t=0;t<n&&e[t]===o[t];t++);var m=n-t;for(l=1;l<=m&&e[n-l]===o[u-l];l++);return rs=o.slice(t,1<l?1-l:void 0)}function os(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function us(){return!0}function gd(){return!1}function ge(t){function e(n,l,o,u,m){this._reactName=n,this._targetInst=o,this.type=l,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var x in t)t.hasOwnProperty(x)&&(n=t[x],this[x]=n?n(u):u[x]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?us:gd,this.isPropagationStopped=gd,this}return b(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=us)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=us)},persist:function(){},isPersistent:us}),e}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cs=ge(fa),Yi=b({},fa,{view:0,detail:0}),rx=ge(Yi),co,fo,Xi,fs=b({},Yi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mo,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xi&&(Xi&&t.type==="mousemove"?(co=t.screenX-Xi.screenX,fo=t.screenY-Xi.screenY):fo=co=0,Xi=t),co)},movementY:function(t){return"movementY"in t?t.movementY:fo}}),vd=ge(fs),ox=b({},fs,{dataTransfer:0}),ux=ge(ox),cx=b({},Yi,{relatedTarget:0}),ho=ge(cx),fx=b({},fa,{animationName:0,elapsedTime:0,pseudoElement:0}),dx=ge(fx),hx=b({},fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mx=ge(hx),px=b({},fa,{data:0}),xd=ge(px),yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=vx[t])?!!e[t]:!1}function mo(){return xx}var bx=b({},Yi,{key:function(t){if(t.key){var e=yx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=os(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?gx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mo,charCode:function(t){return t.type==="keypress"?os(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?os(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Sx=ge(bx),jx=b({},fs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bd=ge(jx),Tx=b({},Yi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mo}),Ex=ge(Tx),Ax=b({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Mx=ge(Ax),Nx=b({},fs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),wx=ge(Nx),Cx=b({},fa,{newState:0,oldState:0}),Rx=ge(Cx),zx=[9,13,27,32],po=dn&&"CompositionEvent"in window,Ki=null;dn&&"documentMode"in document&&(Ki=document.documentMode);var Dx=dn&&"TextEvent"in window&&!Ki,Sd=dn&&(!po||Ki&&8<Ki&&11>=Ki),jd=" ",Td=!1;function Ed(t,e){switch(t){case"keyup":return zx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ad(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ya=!1;function Ox(t,e){switch(t){case"compositionend":return Ad(e);case"keypress":return e.which!==32?null:(Td=!0,jd);case"textInput":return t=e.data,t===jd&&Td?null:t;default:return null}}function _x(t,e){if(Ya)return t==="compositionend"||!po&&Ed(t,e)?(t=yd(),rs=uo=_n=null,Ya=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Sd&&e.locale!=="ko"?null:e.data;default:return null}}var Vx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Md(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Vx[t.type]:e==="textarea"}function Nd(t,e,n,l){qa?Ga?Ga.push(l):Ga=[l]:qa=l,e=tr(e,"onChange"),0<e.length&&(n=new cs("onChange","change",null,n,l),t.push({event:n,listeners:e}))}var Qi=null,Zi=null;function Lx(t){up(t,0)}function ds(t){var e=Hi(t);if(od(e))return t}function wd(t,e){if(t==="change")return e}var Cd=!1;if(dn){var yo;if(dn){var go="oninput"in document;if(!go){var Rd=document.createElement("div");Rd.setAttribute("oninput","return;"),go=typeof Rd.oninput=="function"}yo=go}else yo=!1;Cd=yo&&(!document.documentMode||9<document.documentMode)}function zd(){Qi&&(Qi.detachEvent("onpropertychange",Dd),Zi=Qi=null)}function Dd(t){if(t.propertyName==="value"&&ds(Zi)){var e=[];Nd(e,Zi,t,so(t)),pd(Lx,e)}}function Bx(t,e,n){t==="focusin"?(zd(),Qi=e,Zi=n,Qi.attachEvent("onpropertychange",Dd)):t==="focusout"&&zd()}function Ux(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ds(Zi)}function kx(t,e){if(t==="click")return ds(e)}function Hx(t,e){if(t==="input"||t==="change")return ds(e)}function qx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Me=typeof Object.is=="function"?Object.is:qx;function Fi(t,e){if(Me(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),l=Object.keys(e);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var o=n[l];if(!Zr.call(e,o)||!Me(t[o],e[o]))return!1}return!0}function Od(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _d(t,e){var n=Od(t);t=0;for(var l;n;){if(n.nodeType===3){if(l=t+n.textContent.length,t<=e&&l>=e)return{node:n,offset:e-t};t=l}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Od(n)}}function Vd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Vd(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ld(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=ls(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ls(t.document)}return e}function vo(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Gx=dn&&"documentMode"in document&&11>=document.documentMode,Xa=null,xo=null,Pi=null,bo=!1;function Bd(t,e,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;bo||Xa==null||Xa!==ls(l)||(l=Xa,"selectionStart"in l&&vo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Pi&&Fi(Pi,l)||(Pi=l,l=tr(xo,"onSelect"),0<l.length&&(e=new cs("onSelect","select",null,e,n),t.push({event:e,listeners:l}),e.target=Xa)))}function da(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ka={animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionrun:da("Transition","TransitionRun"),transitionstart:da("Transition","TransitionStart"),transitioncancel:da("Transition","TransitionCancel"),transitionend:da("Transition","TransitionEnd")},So={},Ud={};dn&&(Ud=document.createElement("div").style,"AnimationEvent"in window||(delete Ka.animationend.animation,delete Ka.animationiteration.animation,delete Ka.animationstart.animation),"TransitionEvent"in window||delete Ka.transitionend.transition);function ha(t){if(So[t])return So[t];if(!Ka[t])return t;var e=Ka[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Ud)return So[t]=e[n];return t}var kd=ha("animationend"),Hd=ha("animationiteration"),qd=ha("animationstart"),Yx=ha("transitionrun"),Xx=ha("transitionstart"),Kx=ha("transitioncancel"),Gd=ha("transitionend"),Yd=new Map,jo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jo.push("scrollEnd");function Ze(t,e){Yd.set(t,e),ca(e,[t])}var hs=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Le=[],Qa=0,To=0;function ms(){for(var t=Qa,e=To=Qa=0;e<t;){var n=Le[e];Le[e++]=null;var l=Le[e];Le[e++]=null;var o=Le[e];Le[e++]=null;var u=Le[e];if(Le[e++]=null,l!==null&&o!==null){var m=l.pending;m===null?o.next=o:(o.next=m.next,m.next=o),l.pending=o}u!==0&&Xd(n,o,u)}}function ps(t,e,n,l){Le[Qa++]=t,Le[Qa++]=e,Le[Qa++]=n,Le[Qa++]=l,To|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function Eo(t,e,n,l){return ps(t,e,n,l),ys(t)}function ma(t,e){return ps(t,null,null,e),ys(t)}function Xd(t,e,n){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n);for(var o=!1,u=t.return;u!==null;)u.childLanes|=n,l=u.alternate,l!==null&&(l.childLanes|=n),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(o=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,o&&e!==null&&(o=31-Ae(n),t=u.hiddenUpdates,l=t[o],l===null?t[o]=[e]:l.push(e),e.lane=n|536870912),u):null}function ys(t){if(50<gl)throw gl=0,Ou=null,Error(r(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Za={};function Qx(t,e,n,l){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ne(t,e,n,l){return new Qx(t,e,n,l)}function Ao(t){return t=t.prototype,!(!t||!t.isReactComponent)}function hn(t,e){var n=t.alternate;return n===null?(n=Ne(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function Kd(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function gs(t,e,n,l,o,u){var m=0;if(l=t,typeof t=="function")Ao(t)&&(m=1);else if(typeof t=="string")m=W1(t,n,J.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case gt:return t=Ne(31,n,e,o),t.elementType=gt,t.lanes=u,t;case _:return pa(n.children,o,u,e);case D:m=8,o|=24;break;case B:return t=Ne(12,n,e,o|2),t.elementType=B,t.lanes=u,t;case Q:return t=Ne(13,n,e,o),t.elementType=Q,t.lanes=u,t;case lt:return t=Ne(19,n,e,o),t.elementType=lt,t.lanes=u,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case k:m=10;break t;case G:m=9;break t;case Y:m=11;break t;case W:m=14;break t;case tt:m=16,l=null;break t}m=29,n=Error(r(130,t===null?"null":typeof t,"")),l=null}return e=Ne(m,n,e,o),e.elementType=t,e.type=l,e.lanes=u,e}function pa(t,e,n,l){return t=Ne(7,t,l,e),t.lanes=n,t}function Mo(t,e,n){return t=Ne(6,t,null,e),t.lanes=n,t}function Qd(t){var e=Ne(18,null,null,0);return e.stateNode=t,e}function No(t,e,n){return e=Ne(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Zd=new WeakMap;function Be(t,e){if(typeof t=="object"&&t!==null){var n=Zd.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Qf(e)},Zd.set(t,e),e)}return{value:t,source:e,stack:Qf(e)}}var Fa=[],Pa=0,vs=null,Ji=0,Ue=[],ke=0,Vn=null,Ie=1,tn="";function mn(t,e){Fa[Pa++]=Ji,Fa[Pa++]=vs,vs=t,Ji=e}function Fd(t,e,n){Ue[ke++]=Ie,Ue[ke++]=tn,Ue[ke++]=Vn,Vn=t;var l=Ie;t=tn;var o=32-Ae(l)-1;l&=~(1<<o),n+=1;var u=32-Ae(e)+o;if(30<u){var m=o-o%5;u=(l&(1<<m)-1).toString(32),l>>=m,o-=m,Ie=1<<32-Ae(e)+o|n<<o|l,tn=u+t}else Ie=1<<u|n<<o|l,tn=t}function wo(t){t.return!==null&&(mn(t,1),Fd(t,1,0))}function Co(t){for(;t===vs;)vs=Fa[--Pa],Fa[Pa]=null,Ji=Fa[--Pa],Fa[Pa]=null;for(;t===Vn;)Vn=Ue[--ke],Ue[ke]=null,tn=Ue[--ke],Ue[ke]=null,Ie=Ue[--ke],Ue[ke]=null}function Pd(t,e){Ue[ke++]=Ie,Ue[ke++]=tn,Ue[ke++]=Vn,Ie=e.id,tn=e.overflow,Vn=t}var le=null,Ot=null,yt=!1,Ln=null,He=!1,Ro=Error(r(519));function Bn(t){var e=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Wi(Be(e,t)),Ro}function Jd(t){var e=t.stateNode,n=t.type,l=t.memoizedProps;switch(e[ie]=t,e[ye]=l,n){case"dialog":dt("cancel",e),dt("close",e);break;case"iframe":case"object":case"embed":dt("load",e);break;case"video":case"audio":for(n=0;n<xl.length;n++)dt(xl[n],e);break;case"source":dt("error",e);break;case"img":case"image":case"link":dt("error",e),dt("load",e);break;case"details":dt("toggle",e);break;case"input":dt("invalid",e),ud(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":dt("invalid",e);break;case"textarea":dt("invalid",e),fd(e,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||l.suppressHydrationWarning===!0||hp(e.textContent,n)?(l.popover!=null&&(dt("beforetoggle",e),dt("toggle",e)),l.onScroll!=null&&dt("scroll",e),l.onScrollEnd!=null&&dt("scrollend",e),l.onClick!=null&&(e.onclick=fn),e=!0):e=!1,e||Bn(t,!0)}function Wd(t){for(le=t.return;le;)switch(le.tag){case 5:case 31:case 13:He=!1;return;case 27:case 3:He=!0;return;default:le=le.return}}function Ja(t){if(t!==le)return!1;if(!yt)return Wd(t),yt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Fu(t.type,t.memoizedProps)),n=!n),n&&Ot&&Bn(t),Wd(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ot=jp(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ot=jp(t)}else e===27?(e=Ot,Wn(t.type)?(t=Iu,Iu=null,Ot=t):Ot=e):Ot=le?Ge(t.stateNode.nextSibling):null;return!0}function ya(){Ot=le=null,yt=!1}function zo(){var t=Ln;return t!==null&&(Se===null?Se=t:Se.push.apply(Se,t),Ln=null),t}function Wi(t){Ln===null?Ln=[t]:Ln.push(t)}var Do=E(null),ga=null,pn=null;function Un(t,e,n){K(Do,e._currentValue),e._currentValue=n}function yn(t){t._currentValue=Do.current,q(Do)}function Oo(t,e,n){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===n)break;t=t.return}}function _o(t,e,n,l){var o=t.child;for(o!==null&&(o.return=t);o!==null;){var u=o.dependencies;if(u!==null){var m=o.child;u=u.firstContext;t:for(;u!==null;){var x=u;u=o;for(var j=0;j<e.length;j++)if(x.context===e[j]){u.lanes|=n,x=u.alternate,x!==null&&(x.lanes|=n),Oo(u.return,n,t),l||(m=null);break t}u=x.next}}else if(o.tag===18){if(m=o.return,m===null)throw Error(r(341));m.lanes|=n,u=m.alternate,u!==null&&(u.lanes|=n),Oo(m,n,t),m=null}else m=o.child;if(m!==null)m.return=o;else for(m=o;m!==null;){if(m===t){m=null;break}if(o=m.sibling,o!==null){o.return=m.return,m=o;break}m=m.return}o=m}}function Wa(t,e,n,l){t=null;for(var o=e,u=!1;o!==null;){if(!u){if((o.flags&524288)!==0)u=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var m=o.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var x=o.type;Me(o.pendingProps.value,m.value)||(t!==null?t.push(x):t=[x])}}else if(o===Et.current){if(m=o.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(t!==null?t.push(El):t=[El])}o=o.return}t!==null&&_o(e,t,n,l),e.flags|=262144}function xs(t){for(t=t.firstContext;t!==null;){if(!Me(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function va(t){ga=t,pn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function se(t){return $d(ga,t)}function bs(t,e){return ga===null&&va(t),$d(t,e)}function $d(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},pn===null){if(t===null)throw Error(r(308));pn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else pn=pn.next=e;return n}var Zx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},Fx=a.unstable_scheduleCallback,Px=a.unstable_NormalPriority,Ft={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vo(){return{controller:new Zx,data:new Map,refCount:0}}function $i(t){t.refCount--,t.refCount===0&&Fx(Px,function(){t.controller.abort()})}var Ii=null,Lo=0,$a=0,Ia=null;function Jx(t,e){if(Ii===null){var n=Ii=[];Lo=0,$a=ku(),Ia={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Lo++,e.then(Id,Id),e}function Id(){if(--Lo===0&&Ii!==null){Ia!==null&&(Ia.status="fulfilled");var t=Ii;Ii=null,$a=0,Ia=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Wx(t,e){var n=[],l={status:"pending",value:null,reason:null,then:function(o){n.push(o)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var o=0;o<n.length;o++)(0,n[o])(e)},function(o){for(l.status="rejected",l.reason=o,o=0;o<n.length;o++)(0,n[o])(void 0)}),l}var th=V.S;V.S=function(t,e){Bm=Te(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Jx(t,e),th!==null&&th(t,e)};var xa=E(null);function Bo(){var t=xa.current;return t!==null?t:Rt.pooledCache}function Ss(t,e){e===null?K(xa,xa.current):K(xa,e.pool)}function eh(){var t=Bo();return t===null?null:{parent:Ft._currentValue,pool:t}}var ti=Error(r(460)),Uo=Error(r(474)),js=Error(r(542)),Ts={then:function(){}};function nh(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ah(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(fn,fn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,lh(t),t;default:if(typeof e.status=="string")e.then(fn,fn);else{if(t=Rt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var o=e;o.status="fulfilled",o.value=l}},function(l){if(e.status==="pending"){var o=e;o.status="rejected",o.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,lh(t),t}throw Sa=e,ti}}function ba(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Sa=n,ti):n}}var Sa=null;function ih(){if(Sa===null)throw Error(r(459));var t=Sa;return Sa=null,t}function lh(t){if(t===ti||t===js)throw Error(r(483))}var ei=null,tl=0;function Es(t){var e=tl;return tl+=1,ei===null&&(ei=[]),ah(ei,t,e)}function el(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function As(t,e){throw e.$$typeof===S?Error(r(525)):(t=Object.prototype.toString.call(e),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function sh(t){function e(M,T){if(t){var w=M.deletions;w===null?(M.deletions=[T],M.flags|=16):w.push(T)}}function n(M,T){if(!t)return null;for(;T!==null;)e(M,T),T=T.sibling;return null}function l(M){for(var T=new Map;M!==null;)M.key!==null?T.set(M.key,M):T.set(M.index,M),M=M.sibling;return T}function o(M,T){return M=hn(M,T),M.index=0,M.sibling=null,M}function u(M,T,w){return M.index=w,t?(w=M.alternate,w!==null?(w=w.index,w<T?(M.flags|=67108866,T):w):(M.flags|=67108866,T)):(M.flags|=1048576,T)}function m(M){return t&&M.alternate===null&&(M.flags|=67108866),M}function x(M,T,w,U){return T===null||T.tag!==6?(T=Mo(w,M.mode,U),T.return=M,T):(T=o(T,w),T.return=M,T)}function j(M,T,w,U){var et=w.type;return et===_?L(M,T,w.props.children,U,w.key):T!==null&&(T.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===tt&&ba(et)===T.type)?(T=o(T,w.props),el(T,w),T.return=M,T):(T=gs(w.type,w.key,w.props,null,M.mode,U),el(T,w),T.return=M,T)}function R(M,T,w,U){return T===null||T.tag!==4||T.stateNode.containerInfo!==w.containerInfo||T.stateNode.implementation!==w.implementation?(T=No(w,M.mode,U),T.return=M,T):(T=o(T,w.children||[]),T.return=M,T)}function L(M,T,w,U,et){return T===null||T.tag!==7?(T=pa(w,M.mode,U,et),T.return=M,T):(T=o(T,w),T.return=M,T)}function H(M,T,w){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=Mo(""+T,M.mode,w),T.return=M,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case N:return w=gs(T.type,T.key,T.props,null,M.mode,w),el(w,T),w.return=M,w;case C:return T=No(T,M.mode,w),T.return=M,T;case tt:return T=ba(T),H(M,T,w)}if(Tt(T)||St(T))return T=pa(T,M.mode,w,null),T.return=M,T;if(typeof T.then=="function")return H(M,Es(T),w);if(T.$$typeof===k)return H(M,bs(M,T),w);As(M,T)}return null}function z(M,T,w,U){var et=T!==null?T.key:null;if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return et!==null?null:x(M,T,""+w,U);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case N:return w.key===et?j(M,T,w,U):null;case C:return w.key===et?R(M,T,w,U):null;case tt:return w=ba(w),z(M,T,w,U)}if(Tt(w)||St(w))return et!==null?null:L(M,T,w,U,null);if(typeof w.then=="function")return z(M,T,Es(w),U);if(w.$$typeof===k)return z(M,T,bs(M,w),U);As(M,w)}return null}function O(M,T,w,U,et){if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return M=M.get(w)||null,x(T,M,""+U,et);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case N:return M=M.get(U.key===null?w:U.key)||null,j(T,M,U,et);case C:return M=M.get(U.key===null?w:U.key)||null,R(T,M,U,et);case tt:return U=ba(U),O(M,T,w,U,et)}if(Tt(U)||St(U))return M=M.get(w)||null,L(T,M,U,et,null);if(typeof U.then=="function")return O(M,T,w,Es(U),et);if(U.$$typeof===k)return O(M,T,w,bs(T,U),et);As(T,U)}return null}function F(M,T,w,U){for(var et=null,xt=null,$=T,ut=T=0,mt=null;$!==null&&ut<w.length;ut++){$.index>ut?(mt=$,$=null):mt=$.sibling;var bt=z(M,$,w[ut],U);if(bt===null){$===null&&($=mt);break}t&&$&&bt.alternate===null&&e(M,$),T=u(bt,T,ut),xt===null?et=bt:xt.sibling=bt,xt=bt,$=mt}if(ut===w.length)return n(M,$),yt&&mn(M,ut),et;if($===null){for(;ut<w.length;ut++)$=H(M,w[ut],U),$!==null&&(T=u($,T,ut),xt===null?et=$:xt.sibling=$,xt=$);return yt&&mn(M,ut),et}for($=l($);ut<w.length;ut++)mt=O($,M,ut,w[ut],U),mt!==null&&(t&&mt.alternate!==null&&$.delete(mt.key===null?ut:mt.key),T=u(mt,T,ut),xt===null?et=mt:xt.sibling=mt,xt=mt);return t&&$.forEach(function(na){return e(M,na)}),yt&&mn(M,ut),et}function at(M,T,w,U){if(w==null)throw Error(r(151));for(var et=null,xt=null,$=T,ut=T=0,mt=null,bt=w.next();$!==null&&!bt.done;ut++,bt=w.next()){$.index>ut?(mt=$,$=null):mt=$.sibling;var na=z(M,$,bt.value,U);if(na===null){$===null&&($=mt);break}t&&$&&na.alternate===null&&e(M,$),T=u(na,T,ut),xt===null?et=na:xt.sibling=na,xt=na,$=mt}if(bt.done)return n(M,$),yt&&mn(M,ut),et;if($===null){for(;!bt.done;ut++,bt=w.next())bt=H(M,bt.value,U),bt!==null&&(T=u(bt,T,ut),xt===null?et=bt:xt.sibling=bt,xt=bt);return yt&&mn(M,ut),et}for($=l($);!bt.done;ut++,bt=w.next())bt=O($,M,ut,bt.value,U),bt!==null&&(t&&bt.alternate!==null&&$.delete(bt.key===null?ut:bt.key),T=u(bt,T,ut),xt===null?et=bt:xt.sibling=bt,xt=bt);return t&&$.forEach(function(ob){return e(M,ob)}),yt&&mn(M,ut),et}function Ct(M,T,w,U){if(typeof w=="object"&&w!==null&&w.type===_&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case N:t:{for(var et=w.key;T!==null;){if(T.key===et){if(et=w.type,et===_){if(T.tag===7){n(M,T.sibling),U=o(T,w.props.children),U.return=M,M=U;break t}}else if(T.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===tt&&ba(et)===T.type){n(M,T.sibling),U=o(T,w.props),el(U,w),U.return=M,M=U;break t}n(M,T);break}else e(M,T);T=T.sibling}w.type===_?(U=pa(w.props.children,M.mode,U,w.key),U.return=M,M=U):(U=gs(w.type,w.key,w.props,null,M.mode,U),el(U,w),U.return=M,M=U)}return m(M);case C:t:{for(et=w.key;T!==null;){if(T.key===et)if(T.tag===4&&T.stateNode.containerInfo===w.containerInfo&&T.stateNode.implementation===w.implementation){n(M,T.sibling),U=o(T,w.children||[]),U.return=M,M=U;break t}else{n(M,T);break}else e(M,T);T=T.sibling}U=No(w,M.mode,U),U.return=M,M=U}return m(M);case tt:return w=ba(w),Ct(M,T,w,U)}if(Tt(w))return F(M,T,w,U);if(St(w)){if(et=St(w),typeof et!="function")throw Error(r(150));return w=et.call(w),at(M,T,w,U)}if(typeof w.then=="function")return Ct(M,T,Es(w),U);if(w.$$typeof===k)return Ct(M,T,bs(M,w),U);As(M,w)}return typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint"?(w=""+w,T!==null&&T.tag===6?(n(M,T.sibling),U=o(T,w),U.return=M,M=U):(n(M,T),U=Mo(w,M.mode,U),U.return=M,M=U),m(M)):n(M,T)}return function(M,T,w,U){try{tl=0;var et=Ct(M,T,w,U);return ei=null,et}catch($){if($===ti||$===js)throw $;var xt=Ne(29,$,null,M.mode);return xt.lanes=U,xt.return=M,xt}}}var ja=sh(!0),rh=sh(!1),kn=!1;function ko(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ho(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Hn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function qn(t,e,n){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(jt&2)!==0){var o=l.pending;return o===null?e.next=e:(e.next=o.next,o.next=e),l.pending=e,e=ys(t),Xd(t,null,n),e}return ps(t,l,e,n),ys(t)}function nl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,$f(t,n)}}function qo(t,e){var n=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var o=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var m={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?o=u=m:u=u.next=m,n=n.next}while(n!==null);u===null?o=u=e:u=u.next=e}else o=u=e;n={baseState:l.baseState,firstBaseUpdate:o,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Go=!1;function al(){if(Go){var t=Ia;if(t!==null)throw t}}function il(t,e,n,l){Go=!1;var o=t.updateQueue;kn=!1;var u=o.firstBaseUpdate,m=o.lastBaseUpdate,x=o.shared.pending;if(x!==null){o.shared.pending=null;var j=x,R=j.next;j.next=null,m===null?u=R:m.next=R,m=j;var L=t.alternate;L!==null&&(L=L.updateQueue,x=L.lastBaseUpdate,x!==m&&(x===null?L.firstBaseUpdate=R:x.next=R,L.lastBaseUpdate=j))}if(u!==null){var H=o.baseState;m=0,L=R=j=null,x=u;do{var z=x.lane&-536870913,O=z!==x.lane;if(O?(ht&z)===z:(l&z)===z){z!==0&&z===$a&&(Go=!0),L!==null&&(L=L.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});t:{var F=t,at=x;z=e;var Ct=n;switch(at.tag){case 1:if(F=at.payload,typeof F=="function"){H=F.call(Ct,H,z);break t}H=F;break t;case 3:F.flags=F.flags&-65537|128;case 0:if(F=at.payload,z=typeof F=="function"?F.call(Ct,H,z):F,z==null)break t;H=b({},H,z);break t;case 2:kn=!0}}z=x.callback,z!==null&&(t.flags|=64,O&&(t.flags|=8192),O=o.callbacks,O===null?o.callbacks=[z]:O.push(z))}else O={lane:z,tag:x.tag,payload:x.payload,callback:x.callback,next:null},L===null?(R=L=O,j=H):L=L.next=O,m|=z;if(x=x.next,x===null){if(x=o.shared.pending,x===null)break;O=x,x=O.next,O.next=null,o.lastBaseUpdate=O,o.shared.pending=null}}while(!0);L===null&&(j=H),o.baseState=j,o.firstBaseUpdate=R,o.lastBaseUpdate=L,u===null&&(o.shared.lanes=0),Qn|=m,t.lanes=m,t.memoizedState=H}}function oh(t,e){if(typeof t!="function")throw Error(r(191,t));t.call(e)}function uh(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)oh(n[t],e)}var ni=E(null),Ms=E(0);function ch(t,e){t=An,K(Ms,t),K(ni,e),An=t|e.baseLanes}function Yo(){K(Ms,An),K(ni,ni.current)}function Xo(){An=Ms.current,q(ni),q(Ms)}var we=E(null),qe=null;function Gn(t){var e=t.alternate;K(Kt,Kt.current&1),K(we,t),qe===null&&(e===null||ni.current!==null||e.memoizedState!==null)&&(qe=t)}function Ko(t){K(Kt,Kt.current),K(we,t),qe===null&&(qe=t)}function fh(t){t.tag===22?(K(Kt,Kt.current),K(we,t),qe===null&&(qe=t)):Yn()}function Yn(){K(Kt,Kt.current),K(we,we.current)}function Ce(t){q(we),qe===t&&(qe=null),q(Kt)}var Kt=E(0);function Ns(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Wu(n)||$u(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var gn=0,rt=null,Nt=null,Pt=null,ws=!1,ai=!1,Ta=!1,Cs=0,ll=0,ii=null,$x=0;function qt(){throw Error(r(321))}function Qo(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Me(t[n],e[n]))return!1;return!0}function Zo(t,e,n,l,o,u){return gn=u,rt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,V.H=t===null||t.memoizedState===null?Fh:ou,Ta=!1,u=n(l,o),Ta=!1,ai&&(u=hh(e,n,l,o)),dh(t),u}function dh(t){V.H=ol;var e=Nt!==null&&Nt.next!==null;if(gn=0,Pt=Nt=rt=null,ws=!1,ll=0,ii=null,e)throw Error(r(300));t===null||Jt||(t=t.dependencies,t!==null&&xs(t)&&(Jt=!0))}function hh(t,e,n,l){rt=t;var o=0;do{if(ai&&(ii=null),ll=0,ai=!1,25<=o)throw Error(r(301));if(o+=1,Pt=Nt=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}V.H=Ph,u=e(n,l)}while(ai);return u}function Ix(){var t=V.H,e=t.useState()[0];return e=typeof e.then=="function"?sl(e):e,t=t.useState()[0],(Nt!==null?Nt.memoizedState:null)!==t&&(rt.flags|=1024),e}function Fo(){var t=Cs!==0;return Cs=0,t}function Po(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Jo(t){if(ws){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}ws=!1}gn=0,Pt=Nt=rt=null,ai=!1,ll=Cs=0,ii=null}function he(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pt===null?rt.memoizedState=Pt=t:Pt=Pt.next=t,Pt}function Qt(){if(Nt===null){var t=rt.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var e=Pt===null?rt.memoizedState:Pt.next;if(e!==null)Pt=e,Nt=t;else{if(t===null)throw rt.alternate===null?Error(r(467)):Error(r(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},Pt===null?rt.memoizedState=Pt=t:Pt=Pt.next=t}return Pt}function Rs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function sl(t){var e=ll;return ll+=1,ii===null&&(ii=[]),t=ah(ii,t,e),e=rt,(Pt===null?e.memoizedState:Pt.next)===null&&(e=e.alternate,V.H=e===null||e.memoizedState===null?Fh:ou),t}function zs(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return sl(t);if(t.$$typeof===k)return se(t)}throw Error(r(438,String(t)))}function Wo(t){var e=null,n=rt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var l=rt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(o){return o.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Rs(),rt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),l=0;l<t;l++)n[l]=nt;return e.index++,n}function vn(t,e){return typeof e=="function"?e(t):e}function Ds(t){var e=Qt();return $o(e,Nt,t)}function $o(t,e,n){var l=t.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=n;var o=t.baseQueue,u=l.pending;if(u!==null){if(o!==null){var m=o.next;o.next=u.next,u.next=m}e.baseQueue=o=u,l.pending=null}if(u=t.baseState,o===null)t.memoizedState=u;else{e=o.next;var x=m=null,j=null,R=e,L=!1;do{var H=R.lane&-536870913;if(H!==R.lane?(ht&H)===H:(gn&H)===H){var z=R.revertLane;if(z===0)j!==null&&(j=j.next={lane:0,revertLane:0,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),H===$a&&(L=!0);else if((gn&z)===z){R=R.next,z===$a&&(L=!0);continue}else H={lane:0,revertLane:R.revertLane,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},j===null?(x=j=H,m=u):j=j.next=H,rt.lanes|=z,Qn|=z;H=R.action,Ta&&n(u,H),u=R.hasEagerState?R.eagerState:n(u,H)}else z={lane:H,revertLane:R.revertLane,gesture:R.gesture,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},j===null?(x=j=z,m=u):j=j.next=z,rt.lanes|=H,Qn|=H;R=R.next}while(R!==null&&R!==e);if(j===null?m=u:j.next=x,!Me(u,t.memoizedState)&&(Jt=!0,L&&(n=Ia,n!==null)))throw n;t.memoizedState=u,t.baseState=m,t.baseQueue=j,l.lastRenderedState=u}return o===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Io(t){var e=Qt(),n=e.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=t;var l=n.dispatch,o=n.pending,u=e.memoizedState;if(o!==null){n.pending=null;var m=o=o.next;do u=t(u,m.action),m=m.next;while(m!==o);Me(u,e.memoizedState)||(Jt=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),n.lastRenderedState=u}return[u,l]}function mh(t,e,n){var l=rt,o=Qt(),u=yt;if(u){if(n===void 0)throw Error(r(407));n=n()}else n=e();var m=!Me((Nt||o).memoizedState,n);if(m&&(o.memoizedState=n,Jt=!0),o=o.queue,nu(gh.bind(null,l,o,t),[t]),o.getSnapshot!==e||m||Pt!==null&&Pt.memoizedState.tag&1){if(l.flags|=2048,li(9,{destroy:void 0},yh.bind(null,l,o,n,e),null),Rt===null)throw Error(r(349));u||(gn&127)!==0||ph(l,e,n)}return n}function ph(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=rt.updateQueue,e===null?(e=Rs(),rt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function yh(t,e,n,l){e.value=n,e.getSnapshot=l,vh(e)&&xh(t)}function gh(t,e,n){return n(function(){vh(e)&&xh(t)})}function vh(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Me(t,n)}catch{return!0}}function xh(t){var e=ma(t,2);e!==null&&je(e,t,2)}function tu(t){var e=he();if(typeof t=="function"){var n=t;if(t=n(),Ta){Dn(!0);try{n()}finally{Dn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vn,lastRenderedState:t},e}function bh(t,e,n,l){return t.baseState=n,$o(t,Nt,typeof l=="function"?l:vn)}function t1(t,e,n,l,o){if(Vs(t))throw Error(r(485));if(t=e.action,t!==null){var u={payload:o,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};V.T!==null?n(!0):u.isTransition=!1,l(u),n=e.pending,n===null?(u.next=e.pending=u,Sh(e,u)):(u.next=n.next,e.pending=n.next=u)}}function Sh(t,e){var n=e.action,l=e.payload,o=t.state;if(e.isTransition){var u=V.T,m={};V.T=m;try{var x=n(o,l),j=V.S;j!==null&&j(m,x),jh(t,e,x)}catch(R){eu(t,e,R)}finally{u!==null&&m.types!==null&&(u.types=m.types),V.T=u}}else try{u=n(o,l),jh(t,e,u)}catch(R){eu(t,e,R)}}function jh(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Th(t,e,l)},function(l){return eu(t,e,l)}):Th(t,e,n)}function Th(t,e,n){e.status="fulfilled",e.value=n,Eh(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Sh(t,n)))}function eu(t,e,n){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=n,Eh(e),e=e.next;while(e!==l)}t.action=null}function Eh(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Ah(t,e){return e}function Mh(t,e){if(yt){var n=Rt.formState;if(n!==null){t:{var l=rt;if(yt){if(Ot){e:{for(var o=Ot,u=He;o.nodeType!==8;){if(!u){o=null;break e}if(o=Ge(o.nextSibling),o===null){o=null;break e}}u=o.data,o=u==="F!"||u==="F"?o:null}if(o){Ot=Ge(o.nextSibling),l=o.data==="F!";break t}}Bn(l)}l=!1}l&&(e=n[0])}}return n=he(),n.memoizedState=n.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ah,lastRenderedState:e},n.queue=l,n=Kh.bind(null,rt,l),l.dispatch=n,l=tu(!1),u=ru.bind(null,rt,!1,l.queue),l=he(),o={state:e,dispatch:null,action:t,pending:null},l.queue=o,n=t1.bind(null,rt,o,u,n),o.dispatch=n,l.memoizedState=t,[e,n,!1]}function Nh(t){var e=Qt();return wh(e,Nt,t)}function wh(t,e,n){if(e=$o(t,e,Ah)[0],t=Ds(vn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=sl(e)}catch(m){throw m===ti?js:m}else l=e;e=Qt();var o=e.queue,u=o.dispatch;return n!==e.memoizedState&&(rt.flags|=2048,li(9,{destroy:void 0},e1.bind(null,o,n),null)),[l,u,t]}function e1(t,e){t.action=e}function Ch(t){var e=Qt(),n=Nt;if(n!==null)return wh(e,n,t);Qt(),e=e.memoizedState,n=Qt();var l=n.queue.dispatch;return n.memoizedState=t,[e,l,!1]}function li(t,e,n,l){return t={tag:t,create:n,deps:l,inst:e,next:null},e=rt.updateQueue,e===null&&(e=Rs(),rt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(l=n.next,n.next=t,t.next=l,e.lastEffect=t),t}function Rh(){return Qt().memoizedState}function Os(t,e,n,l){var o=he();rt.flags|=t,o.memoizedState=li(1|e,{destroy:void 0},n,l===void 0?null:l)}function _s(t,e,n,l){var o=Qt();l=l===void 0?null:l;var u=o.memoizedState.inst;Nt!==null&&l!==null&&Qo(l,Nt.memoizedState.deps)?o.memoizedState=li(e,u,n,l):(rt.flags|=t,o.memoizedState=li(1|e,u,n,l))}function zh(t,e){Os(8390656,8,t,e)}function nu(t,e){_s(2048,8,t,e)}function n1(t){rt.flags|=4;var e=rt.updateQueue;if(e===null)e=Rs(),rt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Dh(t){var e=Qt().memoizedState;return n1({ref:e,nextImpl:t}),function(){if((jt&2)!==0)throw Error(r(440));return e.impl.apply(void 0,arguments)}}function Oh(t,e){return _s(4,2,t,e)}function _h(t,e){return _s(4,4,t,e)}function Vh(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Lh(t,e,n){n=n!=null?n.concat([t]):null,_s(4,4,Vh.bind(null,e,t),n)}function au(){}function Bh(t,e){var n=Qt();e=e===void 0?null:e;var l=n.memoizedState;return e!==null&&Qo(e,l[1])?l[0]:(n.memoizedState=[t,e],t)}function Uh(t,e){var n=Qt();e=e===void 0?null:e;var l=n.memoizedState;if(e!==null&&Qo(e,l[1]))return l[0];if(l=t(),Ta){Dn(!0);try{t()}finally{Dn(!1)}}return n.memoizedState=[l,e],l}function iu(t,e,n){return n===void 0||(gn&1073741824)!==0&&(ht&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=km(),rt.lanes|=t,Qn|=t,n)}function kh(t,e,n,l){return Me(n,e)?n:ni.current!==null?(t=iu(t,n,l),Me(t,e)||(Jt=!0),t):(gn&42)===0||(gn&1073741824)!==0&&(ht&261930)===0?(Jt=!0,t.memoizedState=n):(t=km(),rt.lanes|=t,Qn|=t,e)}function Hh(t,e,n,l,o){var u=X.p;X.p=u!==0&&8>u?u:8;var m=V.T,x={};V.T=x,ru(t,!1,e,n);try{var j=o(),R=V.S;if(R!==null&&R(x,j),j!==null&&typeof j=="object"&&typeof j.then=="function"){var L=Wx(j,l);rl(t,e,L,De(t))}else rl(t,e,l,De(t))}catch(H){rl(t,e,{then:function(){},status:"rejected",reason:H},De())}finally{X.p=u,m!==null&&x.types!==null&&(m.types=x.types),V.T=m}}function a1(){}function lu(t,e,n,l){if(t.tag!==5)throw Error(r(476));var o=qh(t).queue;Hh(t,o,e,Z,n===null?a1:function(){return Gh(t),n(l)})}function qh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vn,lastRenderedState:Z},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vn,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Gh(t){var e=qh(t);e.next===null&&(e=t.alternate.memoizedState),rl(t,e.next.queue,{},De())}function su(){return se(El)}function Yh(){return Qt().memoizedState}function Xh(){return Qt().memoizedState}function i1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=De();t=Hn(n);var l=qn(e,t,n);l!==null&&(je(l,e,n),nl(l,e,n)),e={cache:Vo()},t.payload=e;return}e=e.return}}function l1(t,e,n){var l=De();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Vs(t)?Qh(e,n):(n=Eo(t,e,n,l),n!==null&&(je(n,t,l),Zh(n,e,l)))}function Kh(t,e,n){var l=De();rl(t,e,n,l)}function rl(t,e,n,l){var o={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Vs(t))Qh(e,o);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var m=e.lastRenderedState,x=u(m,n);if(o.hasEagerState=!0,o.eagerState=x,Me(x,m))return ps(t,e,o,0),Rt===null&&ms(),!1}catch{}if(n=Eo(t,e,o,l),n!==null)return je(n,t,l),Zh(n,e,l),!0}return!1}function ru(t,e,n,l){if(l={lane:2,revertLane:ku(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Vs(t)){if(e)throw Error(r(479))}else e=Eo(t,n,l,2),e!==null&&je(e,t,2)}function Vs(t){var e=t.alternate;return t===rt||e!==null&&e===rt}function Qh(t,e){ai=ws=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Zh(t,e,n){if((n&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,$f(t,n)}}var ol={readContext:se,use:zs,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};ol.useEffectEvent=qt;var Fh={readContext:se,use:zs,useCallback:function(t,e){return he().memoizedState=[t,e===void 0?null:e],t},useContext:se,useEffect:zh,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,Os(4194308,4,Vh.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Os(4194308,4,t,e)},useInsertionEffect:function(t,e){Os(4,2,t,e)},useMemo:function(t,e){var n=he();e=e===void 0?null:e;var l=t();if(Ta){Dn(!0);try{t()}finally{Dn(!1)}}return n.memoizedState=[l,e],l},useReducer:function(t,e,n){var l=he();if(n!==void 0){var o=n(e);if(Ta){Dn(!0);try{n(e)}finally{Dn(!1)}}}else o=e;return l.memoizedState=l.baseState=o,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:o},l.queue=t,t=t.dispatch=l1.bind(null,rt,t),[l.memoizedState,t]},useRef:function(t){var e=he();return t={current:t},e.memoizedState=t},useState:function(t){t=tu(t);var e=t.queue,n=Kh.bind(null,rt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:au,useDeferredValue:function(t,e){var n=he();return iu(n,t,e)},useTransition:function(){var t=tu(!1);return t=Hh.bind(null,rt,t.queue,!0,!1),he().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var l=rt,o=he();if(yt){if(n===void 0)throw Error(r(407));n=n()}else{if(n=e(),Rt===null)throw Error(r(349));(ht&127)!==0||ph(l,e,n)}o.memoizedState=n;var u={value:n,getSnapshot:e};return o.queue=u,zh(gh.bind(null,l,u,t),[t]),l.flags|=2048,li(9,{destroy:void 0},yh.bind(null,l,u,n,e),null),n},useId:function(){var t=he(),e=Rt.identifierPrefix;if(yt){var n=tn,l=Ie;n=(l&~(1<<32-Ae(l)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Cs++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=$x++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:su,useFormState:Mh,useActionState:Mh,useOptimistic:function(t){var e=he();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=ru.bind(null,rt,!0,n),n.dispatch=e,[t,e]},useMemoCache:Wo,useCacheRefresh:function(){return he().memoizedState=i1.bind(null,rt)},useEffectEvent:function(t){var e=he(),n={impl:t};return e.memoizedState=n,function(){if((jt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},ou={readContext:se,use:zs,useCallback:Bh,useContext:se,useEffect:nu,useImperativeHandle:Lh,useInsertionEffect:Oh,useLayoutEffect:_h,useMemo:Uh,useReducer:Ds,useRef:Rh,useState:function(){return Ds(vn)},useDebugValue:au,useDeferredValue:function(t,e){var n=Qt();return kh(n,Nt.memoizedState,t,e)},useTransition:function(){var t=Ds(vn)[0],e=Qt().memoizedState;return[typeof t=="boolean"?t:sl(t),e]},useSyncExternalStore:mh,useId:Yh,useHostTransitionStatus:su,useFormState:Nh,useActionState:Nh,useOptimistic:function(t,e){var n=Qt();return bh(n,Nt,t,e)},useMemoCache:Wo,useCacheRefresh:Xh};ou.useEffectEvent=Dh;var Ph={readContext:se,use:zs,useCallback:Bh,useContext:se,useEffect:nu,useImperativeHandle:Lh,useInsertionEffect:Oh,useLayoutEffect:_h,useMemo:Uh,useReducer:Io,useRef:Rh,useState:function(){return Io(vn)},useDebugValue:au,useDeferredValue:function(t,e){var n=Qt();return Nt===null?iu(n,t,e):kh(n,Nt.memoizedState,t,e)},useTransition:function(){var t=Io(vn)[0],e=Qt().memoizedState;return[typeof t=="boolean"?t:sl(t),e]},useSyncExternalStore:mh,useId:Yh,useHostTransitionStatus:su,useFormState:Ch,useActionState:Ch,useOptimistic:function(t,e){var n=Qt();return Nt!==null?bh(n,Nt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:Wo,useCacheRefresh:Xh};Ph.useEffectEvent=Dh;function uu(t,e,n,l){e=t.memoizedState,n=n(l,e),n=n==null?e:b({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var cu={enqueueSetState:function(t,e,n){t=t._reactInternals;var l=De(),o=Hn(l);o.payload=e,n!=null&&(o.callback=n),e=qn(t,o,l),e!==null&&(je(e,t,l),nl(e,t,l))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var l=De(),o=Hn(l);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=qn(t,o,l),e!==null&&(je(e,t,l),nl(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=De(),l=Hn(n);l.tag=2,e!=null&&(l.callback=e),e=qn(t,l,n),e!==null&&(je(e,t,n),nl(e,t,n))}};function Jh(t,e,n,l,o,u,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,u,m):e.prototype&&e.prototype.isPureReactComponent?!Fi(n,l)||!Fi(o,u):!0}function Wh(t,e,n,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,l),e.state!==t&&cu.enqueueReplaceState(e,e.state,null)}function Ea(t,e){var n=e;if("ref"in e){n={};for(var l in e)l!=="ref"&&(n[l]=e[l])}if(t=t.defaultProps){n===e&&(n=b({},n));for(var o in t)n[o]===void 0&&(n[o]=t[o])}return n}function $h(t){hs(t)}function Ih(t){console.error(t)}function tm(t){hs(t)}function Ls(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function em(t,e,n){try{var l=t.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function fu(t,e,n){return n=Hn(n),n.tag=3,n.payload={element:null},n.callback=function(){Ls(t,e)},n}function nm(t){return t=Hn(t),t.tag=3,t}function am(t,e,n,l){var o=n.type.getDerivedStateFromError;if(typeof o=="function"){var u=l.value;t.payload=function(){return o(u)},t.callback=function(){em(e,n,l)}}var m=n.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){em(e,n,l),typeof o!="function"&&(Zn===null?Zn=new Set([this]):Zn.add(this));var x=l.stack;this.componentDidCatch(l.value,{componentStack:x!==null?x:""})})}function s1(t,e,n,l,o){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=n.alternate,e!==null&&Wa(e,n,o,!0),n=we.current,n!==null){switch(n.tag){case 31:case 13:return qe===null?Fs():n.alternate===null&&Gt===0&&(Gt=3),n.flags&=-257,n.flags|=65536,n.lanes=o,l===Ts?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([l]):e.add(l),Lu(t,l,o)),!1;case 22:return n.flags|=65536,l===Ts?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([l]):n.add(l)),Lu(t,l,o)),!1}throw Error(r(435,n.tag))}return Lu(t,l,o),Fs(),!1}if(yt)return e=we.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=o,l!==Ro&&(t=Error(r(422),{cause:l}),Wi(Be(t,n)))):(l!==Ro&&(e=Error(r(423),{cause:l}),Wi(Be(e,n))),t=t.current.alternate,t.flags|=65536,o&=-o,t.lanes|=o,l=Be(l,n),o=fu(t.stateNode,l,o),qo(t,o),Gt!==4&&(Gt=2)),!1;var u=Error(r(520),{cause:l});if(u=Be(u,n),yl===null?yl=[u]:yl.push(u),Gt!==4&&(Gt=2),e===null)return!0;l=Be(l,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=o&-o,n.lanes|=t,t=fu(n.stateNode,l,t),qo(n,t),!1;case 1:if(e=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Zn===null||!Zn.has(u))))return n.flags|=65536,o&=-o,n.lanes|=o,o=nm(o),am(o,t,n,l),qo(n,o),!1}n=n.return}while(n!==null);return!1}var du=Error(r(461)),Jt=!1;function re(t,e,n,l){e.child=t===null?rh(e,null,n,l):ja(e,t.child,n,l)}function im(t,e,n,l,o){n=n.render;var u=e.ref;if("ref"in l){var m={};for(var x in l)x!=="ref"&&(m[x]=l[x])}else m=l;return va(e),l=Zo(t,e,n,m,u,o),x=Fo(),t!==null&&!Jt?(Po(t,e,o),xn(t,e,o)):(yt&&x&&wo(e),e.flags|=1,re(t,e,l,o),e.child)}function lm(t,e,n,l,o){if(t===null){var u=n.type;return typeof u=="function"&&!Ao(u)&&u.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=u,sm(t,e,u,l,o)):(t=gs(n.type,null,l,e,e.mode,o),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!bu(t,o)){var m=u.memoizedProps;if(n=n.compare,n=n!==null?n:Fi,n(m,l)&&t.ref===e.ref)return xn(t,e,o)}return e.flags|=1,t=hn(u,l),t.ref=e.ref,t.return=e,e.child=t}function sm(t,e,n,l,o){if(t!==null){var u=t.memoizedProps;if(Fi(u,l)&&t.ref===e.ref)if(Jt=!1,e.pendingProps=l=u,bu(t,o))(t.flags&131072)!==0&&(Jt=!0);else return e.lanes=t.lanes,xn(t,e,o)}return hu(t,e,n,l,o)}function rm(t,e,n,l){var o=l.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,t!==null){for(l=e.child=t.child,o=0;l!==null;)o=o|l.lanes|l.childLanes,l=l.sibling;l=o&~u}else l=0,e.child=null;return om(t,e,u,n,l)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ss(e,u!==null?u.cachePool:null),u!==null?ch(e,u):Yo(),fh(e);else return l=e.lanes=536870912,om(t,e,u!==null?u.baseLanes|n:n,n,l)}else u!==null?(Ss(e,u.cachePool),ch(e,u),Yn(),e.memoizedState=null):(t!==null&&Ss(e,null),Yo(),Yn());return re(t,e,o,n),e.child}function ul(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function om(t,e,n,l,o){var u=Bo();return u=u===null?null:{parent:Ft._currentValue,pool:u},e.memoizedState={baseLanes:n,cachePool:u},t!==null&&Ss(e,null),Yo(),fh(e),t!==null&&Wa(t,e,l,!0),e.childLanes=o,null}function Bs(t,e){return e=ks({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function um(t,e,n){return ja(e,t.child,null,n),t=Bs(e,e.pendingProps),t.flags|=2,Ce(e),e.memoizedState=null,t}function r1(t,e,n){var l=e.pendingProps,o=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(yt){if(l.mode==="hidden")return t=Bs(e,l),e.lanes=536870912,ul(null,t);if(Ko(e),(t=Ot)?(t=Sp(t,He),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Vn!==null?{id:Ie,overflow:tn}:null,retryLane:536870912,hydrationErrors:null},n=Qd(t),n.return=e,e.child=n,le=e,Ot=null)):t=null,t===null)throw Bn(e);return e.lanes=536870912,null}return Bs(e,l)}var u=t.memoizedState;if(u!==null){var m=u.dehydrated;if(Ko(e),o)if(e.flags&256)e.flags&=-257,e=um(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(r(558));else if(Jt||Wa(t,e,n,!1),o=(n&t.childLanes)!==0,Jt||o){if(l=Rt,l!==null&&(m=If(l,n),m!==0&&m!==u.retryLane))throw u.retryLane=m,ma(t,m),je(l,t,m),du;Fs(),e=um(t,e,n)}else t=u.treeContext,Ot=Ge(m.nextSibling),le=e,yt=!0,Ln=null,He=!1,t!==null&&Pd(e,t),e=Bs(e,l),e.flags|=4096;return e}return t=hn(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Us(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(r(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function hu(t,e,n,l,o){return va(e),n=Zo(t,e,n,l,void 0,o),l=Fo(),t!==null&&!Jt?(Po(t,e,o),xn(t,e,o)):(yt&&l&&wo(e),e.flags|=1,re(t,e,n,o),e.child)}function cm(t,e,n,l,o,u){return va(e),e.updateQueue=null,n=hh(e,l,n,o),dh(t),l=Fo(),t!==null&&!Jt?(Po(t,e,u),xn(t,e,u)):(yt&&l&&wo(e),e.flags|=1,re(t,e,n,u),e.child)}function fm(t,e,n,l,o){if(va(e),e.stateNode===null){var u=Za,m=n.contextType;typeof m=="object"&&m!==null&&(u=se(m)),u=new n(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=cu,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},ko(e),m=n.contextType,u.context=typeof m=="object"&&m!==null?se(m):Za,u.state=e.memoizedState,m=n.getDerivedStateFromProps,typeof m=="function"&&(uu(e,n,m,l),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&cu.enqueueReplaceState(u,u.state,null),il(e,l,u,o),al(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){u=e.stateNode;var x=e.memoizedProps,j=Ea(n,x);u.props=j;var R=u.context,L=n.contextType;m=Za,typeof L=="object"&&L!==null&&(m=se(L));var H=n.getDerivedStateFromProps;L=typeof H=="function"||typeof u.getSnapshotBeforeUpdate=="function",x=e.pendingProps!==x,L||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x||R!==m)&&Wh(e,u,l,m),kn=!1;var z=e.memoizedState;u.state=z,il(e,l,u,o),al(),R=e.memoizedState,x||z!==R||kn?(typeof H=="function"&&(uu(e,n,H,l),R=e.memoizedState),(j=kn||Jh(e,n,j,l,z,R,m))?(L||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=R),u.props=l,u.state=R,u.context=m,l=j):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,Ho(t,e),m=e.memoizedProps,L=Ea(n,m),u.props=L,H=e.pendingProps,z=u.context,R=n.contextType,j=Za,typeof R=="object"&&R!==null&&(j=se(R)),x=n.getDerivedStateFromProps,(R=typeof x=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==H||z!==j)&&Wh(e,u,l,j),kn=!1,z=e.memoizedState,u.state=z,il(e,l,u,o),al();var O=e.memoizedState;m!==H||z!==O||kn||t!==null&&t.dependencies!==null&&xs(t.dependencies)?(typeof x=="function"&&(uu(e,n,x,l),O=e.memoizedState),(L=kn||Jh(e,n,L,l,z,O,j)||t!==null&&t.dependencies!==null&&xs(t.dependencies))?(R||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,O,j),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,O,j)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&z===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&z===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=O),u.props=l,u.state=O,u.context=j,l=L):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&z===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&z===t.memoizedState||(e.flags|=1024),l=!1)}return u=l,Us(t,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&l?(e.child=ja(e,t.child,null,o),e.child=ja(e,null,n,o)):re(t,e,n,o),e.memoizedState=u.state,t=e.child):t=xn(t,e,o),t}function dm(t,e,n,l){return ya(),e.flags|=256,re(t,e,n,l),e.child}var mu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pu(t){return{baseLanes:t,cachePool:eh()}}function yu(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=ze),t}function hm(t,e,n){var l=e.pendingProps,o=!1,u=(e.flags&128)!==0,m;if((m=u)||(m=t!==null&&t.memoizedState===null?!1:(Kt.current&2)!==0),m&&(o=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,t===null){if(yt){if(o?Gn(e):Yn(),(t=Ot)?(t=Sp(t,He),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Vn!==null?{id:Ie,overflow:tn}:null,retryLane:536870912,hydrationErrors:null},n=Qd(t),n.return=e,e.child=n,le=e,Ot=null)):t=null,t===null)throw Bn(e);return $u(t)?e.lanes=32:e.lanes=536870912,null}var x=l.children;return l=l.fallback,o?(Yn(),o=e.mode,x=ks({mode:"hidden",children:x},o),l=pa(l,o,n,null),x.return=e,l.return=e,x.sibling=l,e.child=x,l=e.child,l.memoizedState=pu(n),l.childLanes=yu(t,m,n),e.memoizedState=mu,ul(null,l)):(Gn(e),gu(e,x))}var j=t.memoizedState;if(j!==null&&(x=j.dehydrated,x!==null)){if(u)e.flags&256?(Gn(e),e.flags&=-257,e=vu(t,e,n)):e.memoizedState!==null?(Yn(),e.child=t.child,e.flags|=128,e=null):(Yn(),x=l.fallback,o=e.mode,l=ks({mode:"visible",children:l.children},o),x=pa(x,o,n,null),x.flags|=2,l.return=e,x.return=e,l.sibling=x,e.child=l,ja(e,t.child,null,n),l=e.child,l.memoizedState=pu(n),l.childLanes=yu(t,m,n),e.memoizedState=mu,e=ul(null,l));else if(Gn(e),$u(x)){if(m=x.nextSibling&&x.nextSibling.dataset,m)var R=m.dgst;m=R,l=Error(r(419)),l.stack="",l.digest=m,Wi({value:l,source:null,stack:null}),e=vu(t,e,n)}else if(Jt||Wa(t,e,n,!1),m=(n&t.childLanes)!==0,Jt||m){if(m=Rt,m!==null&&(l=If(m,n),l!==0&&l!==j.retryLane))throw j.retryLane=l,ma(t,l),je(m,t,l),du;Wu(x)||Fs(),e=vu(t,e,n)}else Wu(x)?(e.flags|=192,e.child=t.child,e=null):(t=j.treeContext,Ot=Ge(x.nextSibling),le=e,yt=!0,Ln=null,He=!1,t!==null&&Pd(e,t),e=gu(e,l.children),e.flags|=4096);return e}return o?(Yn(),x=l.fallback,o=e.mode,j=t.child,R=j.sibling,l=hn(j,{mode:"hidden",children:l.children}),l.subtreeFlags=j.subtreeFlags&65011712,R!==null?x=hn(R,x):(x=pa(x,o,n,null),x.flags|=2),x.return=e,l.return=e,l.sibling=x,e.child=l,ul(null,l),l=e.child,x=t.child.memoizedState,x===null?x=pu(n):(o=x.cachePool,o!==null?(j=Ft._currentValue,o=o.parent!==j?{parent:j,pool:j}:o):o=eh(),x={baseLanes:x.baseLanes|n,cachePool:o}),l.memoizedState=x,l.childLanes=yu(t,m,n),e.memoizedState=mu,ul(t.child,l)):(Gn(e),n=t.child,t=n.sibling,n=hn(n,{mode:"visible",children:l.children}),n.return=e,n.sibling=null,t!==null&&(m=e.deletions,m===null?(e.deletions=[t],e.flags|=16):m.push(t)),e.child=n,e.memoizedState=null,n)}function gu(t,e){return e=ks({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ks(t,e){return t=Ne(22,t,null,e),t.lanes=0,t}function vu(t,e,n){return ja(e,t.child,null,n),t=gu(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function mm(t,e,n){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Oo(t.return,e,n)}function xu(t,e,n,l,o,u){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:o,treeForkCount:u}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=n,m.tailMode=o,m.treeForkCount=u)}function pm(t,e,n){var l=e.pendingProps,o=l.revealOrder,u=l.tail;l=l.children;var m=Kt.current,x=(m&2)!==0;if(x?(m=m&1|2,e.flags|=128):m&=1,K(Kt,m),re(t,e,l,n),l=yt?Ji:0,!x&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&mm(t,n,e);else if(t.tag===19)mm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(o){case"forwards":for(n=e.child,o=null;n!==null;)t=n.alternate,t!==null&&Ns(t)===null&&(o=n),n=n.sibling;n=o,n===null?(o=e.child,e.child=null):(o=n.sibling,n.sibling=null),xu(e,!1,o,n,u,l);break;case"backwards":case"unstable_legacy-backwards":for(n=null,o=e.child,e.child=null;o!==null;){if(t=o.alternate,t!==null&&Ns(t)===null){e.child=o;break}t=o.sibling,o.sibling=n,n=o,o=t}xu(e,!0,n,null,u,l);break;case"together":xu(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function xn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Qn|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Wa(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(r(153));if(e.child!==null){for(t=e.child,n=hn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=hn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function bu(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&xs(t)))}function o1(t,e,n){switch(e.tag){case 3:de(e,e.stateNode.containerInfo),Un(e,Ft,t.memoizedState.cache),ya();break;case 27:case 5:Vi(e);break;case 4:de(e,e.stateNode.containerInfo);break;case 10:Un(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Ko(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(Gn(e),e.flags|=128,null):(n&e.child.childLanes)!==0?hm(t,e,n):(Gn(e),t=xn(t,e,n),t!==null?t.sibling:null);Gn(e);break;case 19:var o=(t.flags&128)!==0;if(l=(n&e.childLanes)!==0,l||(Wa(t,e,n,!1),l=(n&e.childLanes)!==0),o){if(l)return pm(t,e,n);e.flags|=128}if(o=e.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),K(Kt,Kt.current),l)break;return null;case 22:return e.lanes=0,rm(t,e,n,e.pendingProps);case 24:Un(e,Ft,t.memoizedState.cache)}return xn(t,e,n)}function ym(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Jt=!0;else{if(!bu(t,n)&&(e.flags&128)===0)return Jt=!1,o1(t,e,n);Jt=(t.flags&131072)!==0}else Jt=!1,yt&&(e.flags&1048576)!==0&&Fd(e,Ji,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=ba(e.elementType),e.type=t,typeof t=="function")Ao(t)?(l=Ea(t,l),e.tag=1,e=fm(null,e,t,l,n)):(e.tag=0,e=hu(null,e,t,l,n));else{if(t!=null){var o=t.$$typeof;if(o===Y){e.tag=11,e=im(null,e,t,l,n);break t}else if(o===W){e.tag=14,e=lm(null,e,t,l,n);break t}}throw e=Bt(t)||t,Error(r(306,e,""))}}return e;case 0:return hu(t,e,e.type,e.pendingProps,n);case 1:return l=e.type,o=Ea(l,e.pendingProps),fm(t,e,l,o,n);case 3:t:{if(de(e,e.stateNode.containerInfo),t===null)throw Error(r(387));l=e.pendingProps;var u=e.memoizedState;o=u.element,Ho(t,e),il(e,l,null,n);var m=e.memoizedState;if(l=m.cache,Un(e,Ft,l),l!==u.cache&&_o(e,[Ft],n,!0),al(),l=m.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=dm(t,e,l,n);break t}else if(l!==o){o=Be(Error(r(424)),e),Wi(o),e=dm(t,e,l,n);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ot=Ge(t.firstChild),le=e,yt=!0,Ln=null,He=!0,n=rh(e,null,l,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ya(),l===o){e=xn(t,e,n);break t}re(t,e,l,n)}e=e.child}return e;case 26:return Us(t,e),t===null?(n=Np(e.type,null,e.pendingProps,null))?e.memoizedState=n:yt||(n=e.type,t=e.pendingProps,l=er(ct.current).createElement(n),l[ie]=e,l[ye]=t,oe(l,n,t),ne(l),e.stateNode=l):e.memoizedState=Np(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Vi(e),t===null&&yt&&(l=e.stateNode=Ep(e.type,e.pendingProps,ct.current),le=e,He=!0,o=Ot,Wn(e.type)?(Iu=o,Ot=Ge(l.firstChild)):Ot=o),re(t,e,e.pendingProps.children,n),Us(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&yt&&((o=l=Ot)&&(l=U1(l,e.type,e.pendingProps,He),l!==null?(e.stateNode=l,le=e,Ot=Ge(l.firstChild),He=!1,o=!0):o=!1),o||Bn(e)),Vi(e),o=e.type,u=e.pendingProps,m=t!==null?t.memoizedProps:null,l=u.children,Fu(o,u)?l=null:m!==null&&Fu(o,m)&&(e.flags|=32),e.memoizedState!==null&&(o=Zo(t,e,Ix,null,null,n),El._currentValue=o),Us(t,e),re(t,e,l,n),e.child;case 6:return t===null&&yt&&((t=n=Ot)&&(n=k1(n,e.pendingProps,He),n!==null?(e.stateNode=n,le=e,Ot=null,t=!0):t=!1),t||Bn(e)),null;case 13:return hm(t,e,n);case 4:return de(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=ja(e,null,l,n):re(t,e,l,n),e.child;case 11:return im(t,e,e.type,e.pendingProps,n);case 7:return re(t,e,e.pendingProps,n),e.child;case 8:return re(t,e,e.pendingProps.children,n),e.child;case 12:return re(t,e,e.pendingProps.children,n),e.child;case 10:return l=e.pendingProps,Un(e,e.type,l.value),re(t,e,l.children,n),e.child;case 9:return o=e.type._context,l=e.pendingProps.children,va(e),o=se(o),l=l(o),e.flags|=1,re(t,e,l,n),e.child;case 14:return lm(t,e,e.type,e.pendingProps,n);case 15:return sm(t,e,e.type,e.pendingProps,n);case 19:return pm(t,e,n);case 31:return r1(t,e,n);case 22:return rm(t,e,n,e.pendingProps);case 24:return va(e),l=se(Ft),t===null?(o=Bo(),o===null&&(o=Rt,u=Vo(),o.pooledCache=u,u.refCount++,u!==null&&(o.pooledCacheLanes|=n),o=u),e.memoizedState={parent:l,cache:o},ko(e),Un(e,Ft,o)):((t.lanes&n)!==0&&(Ho(t,e),il(e,null,null,n),al()),o=t.memoizedState,u=e.memoizedState,o.parent!==l?(o={parent:l,cache:l},e.memoizedState=o,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=o),Un(e,Ft,l)):(l=u.cache,Un(e,Ft,l),l!==o.cache&&_o(e,[Ft],n,!0))),re(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(r(156,e.tag))}function bn(t){t.flags|=4}function Su(t,e,n,l,o){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(o&335544128)===o)if(t.stateNode.complete)t.flags|=8192;else if(Ym())t.flags|=8192;else throw Sa=Ts,Uo}else t.flags&=-16777217}function gm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Dp(e))if(Ym())t.flags|=8192;else throw Sa=Ts,Uo}function Hs(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Jf():536870912,t.lanes|=e,ui|=e)}function cl(t,e){if(!yt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function _t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,l=0;if(e)for(var o=t.child;o!==null;)n|=o.lanes|o.childLanes,l|=o.subtreeFlags&65011712,l|=o.flags&65011712,o.return=t,o=o.sibling;else for(o=t.child;o!==null;)n|=o.lanes|o.childLanes,l|=o.subtreeFlags,l|=o.flags,o.return=t,o=o.sibling;return t.subtreeFlags|=l,t.childLanes=n,e}function u1(t,e,n){var l=e.pendingProps;switch(Co(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _t(e),null;case 1:return _t(e),null;case 3:return n=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),yn(Ft),Xt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ja(e)?bn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,zo())),_t(e),null;case 26:var o=e.type,u=e.memoizedState;return t===null?(bn(e),u!==null?(_t(e),gm(e,u)):(_t(e),Su(e,o,null,l,n))):u?u!==t.memoizedState?(bn(e),_t(e),gm(e,u)):(_t(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&bn(e),_t(e),Su(e,o,t,l,n)),null;case 27:if(Wl(e),n=ct.current,o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&bn(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return _t(e),null}t=J.current,Ja(e)?Jd(e):(t=Ep(o,l,n),e.stateNode=t,bn(e))}return _t(e),null;case 5:if(Wl(e),o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&bn(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return _t(e),null}if(u=J.current,Ja(e))Jd(e);else{var m=er(ct.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?m.createElement("select",{is:l.is}):m.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?m.createElement(o,{is:l.is}):m.createElement(o)}}u[ie]=e,u[ye]=l;t:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break t;for(;m.sibling===null;){if(m.return===null||m.return===e)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=u;t:switch(oe(u,o,l),o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&bn(e)}}return _t(e),Su(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&bn(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(r(166));if(t=ct.current,Ja(e)){if(t=e.stateNode,n=e.memoizedProps,l=null,o=le,o!==null)switch(o.tag){case 27:case 5:l=o.memoizedProps}t[ie]=e,t=!!(t.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||hp(t.nodeValue,n)),t||Bn(e,!0)}else t=er(t).createTextNode(l),t[ie]=e,e.stateNode=t}return _t(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(l=Ja(e),n!==null){if(t===null){if(!l)throw Error(r(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[ie]=e}else ya(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;_t(e),t=!1}else n=zo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Ce(e),e):(Ce(e),null);if((e.flags&128)!==0)throw Error(r(558))}return _t(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(o=Ja(e),l!==null&&l.dehydrated!==null){if(t===null){if(!o)throw Error(r(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(r(317));o[ie]=e}else ya(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;_t(e),o=!1}else o=zo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=o),o=!0;if(!o)return e.flags&256?(Ce(e),e):(Ce(e),null)}return Ce(e),(e.flags&128)!==0?(e.lanes=n,e):(n=l!==null,t=t!==null&&t.memoizedState!==null,n&&(l=e.child,o=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(o=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==o&&(l.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Hs(e,e.updateQueue),_t(e),null);case 4:return Xt(),t===null&&Yu(e.stateNode.containerInfo),_t(e),null;case 10:return yn(e.type),_t(e),null;case 19:if(q(Kt),l=e.memoizedState,l===null)return _t(e),null;if(o=(e.flags&128)!==0,u=l.rendering,u===null)if(o)cl(l,!1);else{if(Gt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=Ns(t),u!==null){for(e.flags|=128,cl(l,!1),t=u.updateQueue,e.updateQueue=t,Hs(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)Kd(n,t),n=n.sibling;return K(Kt,Kt.current&1|2),yt&&mn(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&Te()>Ks&&(e.flags|=128,o=!0,cl(l,!1),e.lanes=4194304)}else{if(!o)if(t=Ns(u),t!==null){if(e.flags|=128,o=!0,t=t.updateQueue,e.updateQueue=t,Hs(e,t),cl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!u.alternate&&!yt)return _t(e),null}else 2*Te()-l.renderingStartTime>Ks&&n!==536870912&&(e.flags|=128,o=!0,cl(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(t=l.last,t!==null?t.sibling=u:e.child=u,l.last=u)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Te(),t.sibling=null,n=Kt.current,K(Kt,o?n&1|2:n&1),yt&&mn(e,l.treeForkCount),t):(_t(e),null);case 22:case 23:return Ce(e),Xo(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(n&536870912)!==0&&(e.flags&128)===0&&(_t(e),e.subtreeFlags&6&&(e.flags|=8192)):_t(e),n=e.updateQueue,n!==null&&Hs(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==n&&(e.flags|=2048),t!==null&&q(xa),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),yn(Ft),_t(e),null;case 25:return null;case 30:return null}throw Error(r(156,e.tag))}function c1(t,e){switch(Co(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return yn(Ft),Xt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Wl(e),null;case 31:if(e.memoizedState!==null){if(Ce(e),e.alternate===null)throw Error(r(340));ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ce(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(r(340));ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return q(Kt),null;case 4:return Xt(),null;case 10:return yn(e.type),null;case 22:case 23:return Ce(e),Xo(),t!==null&&q(xa),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return yn(Ft),null;case 25:return null;default:return null}}function vm(t,e){switch(Co(e),e.tag){case 3:yn(Ft),Xt();break;case 26:case 27:case 5:Wl(e);break;case 4:Xt();break;case 31:e.memoizedState!==null&&Ce(e);break;case 13:Ce(e);break;case 19:q(Kt);break;case 10:yn(e.type);break;case 22:case 23:Ce(e),Xo(),t!==null&&q(xa);break;case 24:yn(Ft)}}function fl(t,e){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var o=l.next;n=o;do{if((n.tag&t)===t){l=void 0;var u=n.create,m=n.inst;l=u(),m.destroy=l}n=n.next}while(n!==o)}}catch(x){Mt(e,e.return,x)}}function Xn(t,e,n){try{var l=e.updateQueue,o=l!==null?l.lastEffect:null;if(o!==null){var u=o.next;l=u;do{if((l.tag&t)===t){var m=l.inst,x=m.destroy;if(x!==void 0){m.destroy=void 0,o=e;var j=n,R=x;try{R()}catch(L){Mt(o,j,L)}}}l=l.next}while(l!==u)}}catch(L){Mt(e,e.return,L)}}function xm(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{uh(e,n)}catch(l){Mt(t,t.return,l)}}}function bm(t,e,n){n.props=Ea(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(l){Mt(t,e,l)}}function dl(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof n=="function"?t.refCleanup=n(l):n.current=l}}catch(o){Mt(t,e,o)}}function en(t,e){var n=t.ref,l=t.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(o){Mt(t,e,o)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(o){Mt(t,e,o)}else n.current=null}function Sm(t){var e=t.type,n=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break t;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(o){Mt(t,t.return,o)}}function ju(t,e,n){try{var l=t.stateNode;D1(l,t.type,n,e),l[ye]=e}catch(o){Mt(t,t.return,o)}}function jm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wn(t.type)||t.tag===4}function Tu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||jm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wn(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Eu(t,e,n){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=fn));else if(l!==4&&(l===27&&Wn(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Eu(t,e,n),t=t.sibling;t!==null;)Eu(t,e,n),t=t.sibling}function qs(t,e,n){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(l!==4&&(l===27&&Wn(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(qs(t,e,n),t=t.sibling;t!==null;)qs(t,e,n),t=t.sibling}function Tm(t){var e=t.stateNode,n=t.memoizedProps;try{for(var l=t.type,o=e.attributes;o.length;)e.removeAttributeNode(o[0]);oe(e,l,n),e[ie]=t,e[ye]=n}catch(u){Mt(t,t.return,u)}}var Sn=!1,Wt=!1,Au=!1,Em=typeof WeakSet=="function"?WeakSet:Set,ae=null;function f1(t,e){if(t=t.containerInfo,Qu=or,t=Ld(t),vo(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var o=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break t}var m=0,x=-1,j=-1,R=0,L=0,H=t,z=null;e:for(;;){for(var O;H!==n||o!==0&&H.nodeType!==3||(x=m+o),H!==u||l!==0&&H.nodeType!==3||(j=m+l),H.nodeType===3&&(m+=H.nodeValue.length),(O=H.firstChild)!==null;)z=H,H=O;for(;;){if(H===t)break e;if(z===n&&++R===o&&(x=m),z===u&&++L===l&&(j=m),(O=H.nextSibling)!==null)break;H=z,z=H.parentNode}H=O}n=x===-1||j===-1?null:{start:x,end:j}}else n=null}n=n||{start:0,end:0}}else n=null;for(Zu={focusedElem:t,selectionRange:n},or=!1,ae=e;ae!==null;)if(e=ae,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ae=t;else for(;ae!==null;){switch(e=ae,u=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)o=t[n],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&u!==null){t=void 0,n=e,o=u.memoizedProps,u=u.memoizedState,l=n.stateNode;try{var F=Ea(n.type,o);t=l.getSnapshotBeforeUpdate(F,u),l.__reactInternalSnapshotBeforeUpdate=t}catch(at){Mt(n,n.return,at)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Ju(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Ju(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=e.sibling,t!==null){t.return=e.return,ae=t;break}ae=e.return}}function Am(t,e,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Tn(t,n),l&4&&fl(5,n);break;case 1:if(Tn(t,n),l&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(m){Mt(n,n.return,m)}else{var o=Ea(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(o,e,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Mt(n,n.return,m)}}l&64&&xm(n),l&512&&dl(n,n.return);break;case 3:if(Tn(t,n),l&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{uh(t,e)}catch(m){Mt(n,n.return,m)}}break;case 27:e===null&&l&4&&Tm(n);case 26:case 5:Tn(t,n),e===null&&l&4&&Sm(n),l&512&&dl(n,n.return);break;case 12:Tn(t,n);break;case 31:Tn(t,n),l&4&&wm(t,n);break;case 13:Tn(t,n),l&4&&Cm(t,n),l&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=b1.bind(null,n),H1(t,n))));break;case 22:if(l=n.memoizedState!==null||Sn,!l){e=e!==null&&e.memoizedState!==null||Wt,o=Sn;var u=Wt;Sn=l,(Wt=e)&&!u?En(t,n,(n.subtreeFlags&8772)!==0):Tn(t,n),Sn=o,Wt=u}break;case 30:break;default:Tn(t,n)}}function Mm(t){var e=t.alternate;e!==null&&(t.alternate=null,Mm(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&to(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Vt=null,ve=!1;function jn(t,e,n){for(n=n.child;n!==null;)Nm(t,e,n),n=n.sibling}function Nm(t,e,n){if(Ee&&typeof Ee.onCommitFiberUnmount=="function")try{Ee.onCommitFiberUnmount(Li,n)}catch{}switch(n.tag){case 26:Wt||en(n,e),jn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Wt||en(n,e);var l=Vt,o=ve;Wn(n.type)&&(Vt=n.stateNode,ve=!1),jn(t,e,n),Sl(n.stateNode),Vt=l,ve=o;break;case 5:Wt||en(n,e);case 6:if(l=Vt,o=ve,Vt=null,jn(t,e,n),Vt=l,ve=o,Vt!==null)if(ve)try{(Vt.nodeType===9?Vt.body:Vt.nodeName==="HTML"?Vt.ownerDocument.body:Vt).removeChild(n.stateNode)}catch(u){Mt(n,e,u)}else try{Vt.removeChild(n.stateNode)}catch(u){Mt(n,e,u)}break;case 18:Vt!==null&&(ve?(t=Vt,xp(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),gi(t)):xp(Vt,n.stateNode));break;case 4:l=Vt,o=ve,Vt=n.stateNode.containerInfo,ve=!0,jn(t,e,n),Vt=l,ve=o;break;case 0:case 11:case 14:case 15:Xn(2,n,e),Wt||Xn(4,n,e),jn(t,e,n);break;case 1:Wt||(en(n,e),l=n.stateNode,typeof l.componentWillUnmount=="function"&&bm(n,e,l)),jn(t,e,n);break;case 21:jn(t,e,n);break;case 22:Wt=(l=Wt)||n.memoizedState!==null,jn(t,e,n),Wt=l;break;default:jn(t,e,n)}}function wm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{gi(t)}catch(n){Mt(e,e.return,n)}}}function Cm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{gi(t)}catch(n){Mt(e,e.return,n)}}function d1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Em),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Em),e;default:throw Error(r(435,t.tag))}}function Gs(t,e){var n=d1(t);e.forEach(function(l){if(!n.has(l)){n.add(l);var o=S1.bind(null,t,l);l.then(o,o)}})}function xe(t,e){var n=e.deletions;if(n!==null)for(var l=0;l<n.length;l++){var o=n[l],u=t,m=e,x=m;t:for(;x!==null;){switch(x.tag){case 27:if(Wn(x.type)){Vt=x.stateNode,ve=!1;break t}break;case 5:Vt=x.stateNode,ve=!1;break t;case 3:case 4:Vt=x.stateNode.containerInfo,ve=!0;break t}x=x.return}if(Vt===null)throw Error(r(160));Nm(u,m,o),Vt=null,ve=!1,u=o.alternate,u!==null&&(u.return=null),o.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Rm(e,t),e=e.sibling}var Fe=null;function Rm(t,e){var n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:xe(e,t),be(t),l&4&&(Xn(3,t,t.return),fl(3,t),Xn(5,t,t.return));break;case 1:xe(e,t),be(t),l&512&&(Wt||n===null||en(n,n.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?l:n.concat(l))));break;case 26:var o=Fe;if(xe(e,t),be(t),l&512&&(Wt||n===null||en(n,n.return)),l&4){var u=n!==null?n.memoizedState:null;if(l=t.memoizedState,n===null)if(l===null)if(t.stateNode===null){t:{l=t.type,n=t.memoizedProps,o=o.ownerDocument||o;e:switch(l){case"title":u=o.getElementsByTagName("title")[0],(!u||u[ki]||u[ie]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=o.createElement(l),o.head.insertBefore(u,o.querySelector("head > title"))),oe(u,l,n),u[ie]=t,ne(u),l=u;break t;case"link":var m=Rp("link","href",o).get(l+(n.href||""));if(m){for(var x=0;x<m.length;x++)if(u=m[x],u.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&u.getAttribute("rel")===(n.rel==null?null:n.rel)&&u.getAttribute("title")===(n.title==null?null:n.title)&&u.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){m.splice(x,1);break e}}u=o.createElement(l),oe(u,l,n),o.head.appendChild(u);break;case"meta":if(m=Rp("meta","content",o).get(l+(n.content||""))){for(x=0;x<m.length;x++)if(u=m[x],u.getAttribute("content")===(n.content==null?null:""+n.content)&&u.getAttribute("name")===(n.name==null?null:n.name)&&u.getAttribute("property")===(n.property==null?null:n.property)&&u.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&u.getAttribute("charset")===(n.charSet==null?null:n.charSet)){m.splice(x,1);break e}}u=o.createElement(l),oe(u,l,n),o.head.appendChild(u);break;default:throw Error(r(468,l))}u[ie]=t,ne(u),l=u}t.stateNode=l}else zp(o,t.type,t.stateNode);else t.stateNode=Cp(o,l,t.memoizedProps);else u!==l?(u===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):u.count--,l===null?zp(o,t.type,t.stateNode):Cp(o,l,t.memoizedProps)):l===null&&t.stateNode!==null&&ju(t,t.memoizedProps,n.memoizedProps)}break;case 27:xe(e,t),be(t),l&512&&(Wt||n===null||en(n,n.return)),n!==null&&l&4&&ju(t,t.memoizedProps,n.memoizedProps);break;case 5:if(xe(e,t),be(t),l&512&&(Wt||n===null||en(n,n.return)),t.flags&32){o=t.stateNode;try{Ha(o,"")}catch(F){Mt(t,t.return,F)}}l&4&&t.stateNode!=null&&(o=t.memoizedProps,ju(t,o,n!==null?n.memoizedProps:o)),l&1024&&(Au=!0);break;case 6:if(xe(e,t),be(t),l&4){if(t.stateNode===null)throw Error(r(162));l=t.memoizedProps,n=t.stateNode;try{n.nodeValue=l}catch(F){Mt(t,t.return,F)}}break;case 3:if(ir=null,o=Fe,Fe=nr(e.containerInfo),xe(e,t),Fe=o,be(t),l&4&&n!==null&&n.memoizedState.isDehydrated)try{gi(e.containerInfo)}catch(F){Mt(t,t.return,F)}Au&&(Au=!1,zm(t));break;case 4:l=Fe,Fe=nr(t.stateNode.containerInfo),xe(e,t),be(t),Fe=l;break;case 12:xe(e,t),be(t);break;case 31:xe(e,t),be(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Gs(t,l)));break;case 13:xe(e,t),be(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Xs=Te()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Gs(t,l)));break;case 22:o=t.memoizedState!==null;var j=n!==null&&n.memoizedState!==null,R=Sn,L=Wt;if(Sn=R||o,Wt=L||j,xe(e,t),Wt=L,Sn=R,be(t),l&8192)t:for(e=t.stateNode,e._visibility=o?e._visibility&-2:e._visibility|1,o&&(n===null||j||Sn||Wt||Aa(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){j=n=e;try{if(u=j.stateNode,o)m=u.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none";else{x=j.stateNode;var H=j.memoizedProps.style,z=H!=null&&H.hasOwnProperty("display")?H.display:null;x.style.display=z==null||typeof z=="boolean"?"":(""+z).trim()}}catch(F){Mt(j,j.return,F)}}}else if(e.tag===6){if(n===null){j=e;try{j.stateNode.nodeValue=o?"":j.memoizedProps}catch(F){Mt(j,j.return,F)}}}else if(e.tag===18){if(n===null){j=e;try{var O=j.stateNode;o?bp(O,!0):bp(j.stateNode,!1)}catch(F){Mt(j,j.return,F)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=t.updateQueue,l!==null&&(n=l.retryQueue,n!==null&&(l.retryQueue=null,Gs(t,n))));break;case 19:xe(e,t),be(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Gs(t,l)));break;case 30:break;case 21:break;default:xe(e,t),be(t)}}function be(t){var e=t.flags;if(e&2){try{for(var n,l=t.return;l!==null;){if(jm(l)){n=l;break}l=l.return}if(n==null)throw Error(r(160));switch(n.tag){case 27:var o=n.stateNode,u=Tu(t);qs(t,u,o);break;case 5:var m=n.stateNode;n.flags&32&&(Ha(m,""),n.flags&=-33);var x=Tu(t);qs(t,x,m);break;case 3:case 4:var j=n.stateNode.containerInfo,R=Tu(t);Eu(t,R,j);break;default:throw Error(r(161))}}catch(L){Mt(t,t.return,L)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function zm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;zm(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Tn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Am(t,e.alternate,e),e=e.sibling}function Aa(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Xn(4,e,e.return),Aa(e);break;case 1:en(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&bm(e,e.return,n),Aa(e);break;case 27:Sl(e.stateNode);case 26:case 5:en(e,e.return),Aa(e);break;case 22:e.memoizedState===null&&Aa(e);break;case 30:Aa(e);break;default:Aa(e)}t=t.sibling}}function En(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,o=t,u=e,m=u.flags;switch(u.tag){case 0:case 11:case 15:En(o,u,n),fl(4,u);break;case 1:if(En(o,u,n),l=u,o=l.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(R){Mt(l,l.return,R)}if(l=u,o=l.updateQueue,o!==null){var x=l.stateNode;try{var j=o.shared.hiddenCallbacks;if(j!==null)for(o.shared.hiddenCallbacks=null,o=0;o<j.length;o++)oh(j[o],x)}catch(R){Mt(l,l.return,R)}}n&&m&64&&xm(u),dl(u,u.return);break;case 27:Tm(u);case 26:case 5:En(o,u,n),n&&l===null&&m&4&&Sm(u),dl(u,u.return);break;case 12:En(o,u,n);break;case 31:En(o,u,n),n&&m&4&&wm(o,u);break;case 13:En(o,u,n),n&&m&4&&Cm(o,u);break;case 22:u.memoizedState===null&&En(o,u,n),dl(u,u.return);break;case 30:break;default:En(o,u,n)}e=e.sibling}}function Mu(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&$i(n))}function Nu(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&$i(t))}function Pe(t,e,n,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Dm(t,e,n,l),e=e.sibling}function Dm(t,e,n,l){var o=e.flags;switch(e.tag){case 0:case 11:case 15:Pe(t,e,n,l),o&2048&&fl(9,e);break;case 1:Pe(t,e,n,l);break;case 3:Pe(t,e,n,l),o&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&$i(t)));break;case 12:if(o&2048){Pe(t,e,n,l),t=e.stateNode;try{var u=e.memoizedProps,m=u.id,x=u.onPostCommit;typeof x=="function"&&x(m,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(j){Mt(e,e.return,j)}}else Pe(t,e,n,l);break;case 31:Pe(t,e,n,l);break;case 13:Pe(t,e,n,l);break;case 23:break;case 22:u=e.stateNode,m=e.alternate,e.memoizedState!==null?u._visibility&2?Pe(t,e,n,l):hl(t,e):u._visibility&2?Pe(t,e,n,l):(u._visibility|=2,si(t,e,n,l,(e.subtreeFlags&10256)!==0||!1)),o&2048&&Mu(m,e);break;case 24:Pe(t,e,n,l),o&2048&&Nu(e.alternate,e);break;default:Pe(t,e,n,l)}}function si(t,e,n,l,o){for(o=o&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,m=e,x=n,j=l,R=m.flags;switch(m.tag){case 0:case 11:case 15:si(u,m,x,j,o),fl(8,m);break;case 23:break;case 22:var L=m.stateNode;m.memoizedState!==null?L._visibility&2?si(u,m,x,j,o):hl(u,m):(L._visibility|=2,si(u,m,x,j,o)),o&&R&2048&&Mu(m.alternate,m);break;case 24:si(u,m,x,j,o),o&&R&2048&&Nu(m.alternate,m);break;default:si(u,m,x,j,o)}e=e.sibling}}function hl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,l=e,o=l.flags;switch(l.tag){case 22:hl(n,l),o&2048&&Mu(l.alternate,l);break;case 24:hl(n,l),o&2048&&Nu(l.alternate,l);break;default:hl(n,l)}e=e.sibling}}var ml=8192;function ri(t,e,n){if(t.subtreeFlags&ml)for(t=t.child;t!==null;)Om(t,e,n),t=t.sibling}function Om(t,e,n){switch(t.tag){case 26:ri(t,e,n),t.flags&ml&&t.memoizedState!==null&&$1(n,Fe,t.memoizedState,t.memoizedProps);break;case 5:ri(t,e,n);break;case 3:case 4:var l=Fe;Fe=nr(t.stateNode.containerInfo),ri(t,e,n),Fe=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=ml,ml=16777216,ri(t,e,n),ml=l):ri(t,e,n));break;default:ri(t,e,n)}}function _m(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function pl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];ae=l,Lm(l,t)}_m(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Vm(t),t=t.sibling}function Vm(t){switch(t.tag){case 0:case 11:case 15:pl(t),t.flags&2048&&Xn(9,t,t.return);break;case 3:pl(t);break;case 12:pl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ys(t)):pl(t);break;default:pl(t)}}function Ys(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];ae=l,Lm(l,t)}_m(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Xn(8,e,e.return),Ys(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Ys(e));break;default:Ys(e)}t=t.sibling}}function Lm(t,e){for(;ae!==null;){var n=ae;switch(n.tag){case 0:case 11:case 15:Xn(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:$i(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,ae=l;else t:for(n=t;ae!==null;){l=ae;var o=l.sibling,u=l.return;if(Mm(l),l===n){ae=null;break t}if(o!==null){o.return=u,ae=o;break t}ae=u}}}var h1={getCacheForType:function(t){var e=se(Ft),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return se(Ft).controller.signal}},m1=typeof WeakMap=="function"?WeakMap:Map,jt=0,Rt=null,ft=null,ht=0,At=0,Re=null,Kn=!1,oi=!1,wu=!1,An=0,Gt=0,Qn=0,Ma=0,Cu=0,ze=0,ui=0,yl=null,Se=null,Ru=!1,Xs=0,Bm=0,Ks=1/0,Qs=null,Zn=null,It=0,Fn=null,ci=null,Mn=0,zu=0,Du=null,Um=null,gl=0,Ou=null;function De(){return(jt&2)!==0&&ht!==0?ht&-ht:V.T!==null?ku():td()}function km(){if(ze===0)if((ht&536870912)===0||yt){var t=ts;ts<<=1,(ts&3932160)===0&&(ts=262144),ze=t}else ze=536870912;return t=we.current,t!==null&&(t.flags|=32),ze}function je(t,e,n){(t===Rt&&(At===2||At===9)||t.cancelPendingCommit!==null)&&(fi(t,0),Pn(t,ht,ze,!1)),Ui(t,n),((jt&2)===0||t!==Rt)&&(t===Rt&&((jt&2)===0&&(Ma|=n),Gt===4&&Pn(t,ht,ze,!1)),nn(t))}function Hm(t,e,n){if((jt&6)!==0)throw Error(r(327));var l=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Bi(t,e),o=l?g1(t,e):Vu(t,e,!0),u=l;do{if(o===0){oi&&!l&&Pn(t,e,0,!1);break}else{if(n=t.current.alternate,u&&!p1(n)){o=Vu(t,e,!1),u=!1;continue}if(o===2){if(u=e,t.errorRecoveryDisabledLanes&u)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;t:{var x=t;o=yl;var j=x.current.memoizedState.isDehydrated;if(j&&(fi(x,m).flags|=256),m=Vu(x,m,!1),m!==2){if(wu&&!j){x.errorRecoveryDisabledLanes|=u,Ma|=u,o=4;break t}u=Se,Se=o,u!==null&&(Se===null?Se=u:Se.push.apply(Se,u))}o=m}if(u=!1,o!==2)continue}}if(o===1){fi(t,0),Pn(t,e,0,!0);break}t:{switch(l=t,u=o,u){case 0:case 1:throw Error(r(345));case 4:if((e&4194048)!==e)break;case 6:Pn(l,e,ze,!Kn);break t;case 2:Se=null;break;case 3:case 5:break;default:throw Error(r(329))}if((e&62914560)===e&&(o=Xs+300-Te(),10<o)){if(Pn(l,e,ze,!Kn),ns(l,0,!0)!==0)break t;Mn=e,l.timeoutHandle=gp(qm.bind(null,l,n,Se,Qs,Ru,e,ze,Ma,ui,Kn,u,"Throttled",-0,0),o);break t}qm(l,n,Se,Qs,Ru,e,ze,Ma,ui,Kn,u,null,-0,0)}}break}while(!0);nn(t)}function qm(t,e,n,l,o,u,m,x,j,R,L,H,z,O){if(t.timeoutHandle=-1,H=e.subtreeFlags,H&8192||(H&16785408)===16785408){H={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fn},Om(e,u,H);var F=(u&62914560)===u?Xs-Te():(u&4194048)===u?Bm-Te():0;if(F=I1(H,F),F!==null){Mn=u,t.cancelPendingCommit=F(Pm.bind(null,t,e,u,n,l,o,m,x,j,L,H,null,z,O)),Pn(t,u,m,!R);return}}Pm(t,e,u,n,l,o,m,x,j)}function p1(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var o=n[l],u=o.getSnapshot;o=o.value;try{if(!Me(u(),o))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pn(t,e,n,l){e&=~Cu,e&=~Ma,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var o=e;0<o;){var u=31-Ae(o),m=1<<u;l[u]=-1,o&=~m}n!==0&&Wf(t,n,e)}function Zs(){return(jt&6)===0?(vl(0),!1):!0}function _u(){if(ft!==null){if(At===0)var t=ft.return;else t=ft,pn=ga=null,Jo(t),ei=null,tl=0,t=ft;for(;t!==null;)vm(t.alternate,t),t=t.return;ft=null}}function fi(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,V1(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Mn=0,_u(),Rt=t,ft=n=hn(t.current,null),ht=e,At=0,Re=null,Kn=!1,oi=Bi(t,e),wu=!1,ui=ze=Cu=Ma=Qn=Gt=0,Se=yl=null,Ru=!1,(e&8)!==0&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var o=31-Ae(l),u=1<<o;e|=t[o],l&=~u}return An=e,ms(),n}function Gm(t,e){rt=null,V.H=ol,e===ti||e===js?(e=ih(),At=3):e===Uo?(e=ih(),At=4):At=e===du?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Re=e,ft===null&&(Gt=1,Ls(t,Be(e,t.current)))}function Ym(){var t=we.current;return t===null?!0:(ht&4194048)===ht?qe===null:(ht&62914560)===ht||(ht&536870912)!==0?t===qe:!1}function Xm(){var t=V.H;return V.H=ol,t===null?ol:t}function Km(){var t=V.A;return V.A=h1,t}function Fs(){Gt=4,Kn||(ht&4194048)!==ht&&we.current!==null||(oi=!0),(Qn&134217727)===0&&(Ma&134217727)===0||Rt===null||Pn(Rt,ht,ze,!1)}function Vu(t,e,n){var l=jt;jt|=2;var o=Xm(),u=Km();(Rt!==t||ht!==e)&&(Qs=null,fi(t,e)),e=!1;var m=Gt;t:do try{if(At!==0&&ft!==null){var x=ft,j=Re;switch(At){case 8:_u(),m=6;break t;case 3:case 2:case 9:case 6:we.current===null&&(e=!0);var R=At;if(At=0,Re=null,di(t,x,j,R),n&&oi){m=0;break t}break;default:R=At,At=0,Re=null,di(t,x,j,R)}}y1(),m=Gt;break}catch(L){Gm(t,L)}while(!0);return e&&t.shellSuspendCounter++,pn=ga=null,jt=l,V.H=o,V.A=u,ft===null&&(Rt=null,ht=0,ms()),m}function y1(){for(;ft!==null;)Qm(ft)}function g1(t,e){var n=jt;jt|=2;var l=Xm(),o=Km();Rt!==t||ht!==e?(Qs=null,Ks=Te()+500,fi(t,e)):oi=Bi(t,e);t:do try{if(At!==0&&ft!==null){e=ft;var u=Re;e:switch(At){case 1:At=0,Re=null,di(t,e,u,1);break;case 2:case 9:if(nh(u)){At=0,Re=null,Zm(e);break}e=function(){At!==2&&At!==9||Rt!==t||(At=7),nn(t)},u.then(e,e);break t;case 3:At=7;break t;case 4:At=5;break t;case 7:nh(u)?(At=0,Re=null,Zm(e)):(At=0,Re=null,di(t,e,u,7));break;case 5:var m=null;switch(ft.tag){case 26:m=ft.memoizedState;case 5:case 27:var x=ft;if(m?Dp(m):x.stateNode.complete){At=0,Re=null;var j=x.sibling;if(j!==null)ft=j;else{var R=x.return;R!==null?(ft=R,Ps(R)):ft=null}break e}}At=0,Re=null,di(t,e,u,5);break;case 6:At=0,Re=null,di(t,e,u,6);break;case 8:_u(),Gt=6;break t;default:throw Error(r(462))}}v1();break}catch(L){Gm(t,L)}while(!0);return pn=ga=null,V.H=l,V.A=o,jt=n,ft!==null?0:(Rt=null,ht=0,ms(),Gt)}function v1(){for(;ft!==null&&!qv();)Qm(ft)}function Qm(t){var e=ym(t.alternate,t,An);t.memoizedProps=t.pendingProps,e===null?Ps(t):ft=e}function Zm(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=cm(n,e,e.pendingProps,e.type,void 0,ht);break;case 11:e=cm(n,e,e.pendingProps,e.type.render,e.ref,ht);break;case 5:Jo(e);default:vm(n,e),e=ft=Kd(e,An),e=ym(n,e,An)}t.memoizedProps=t.pendingProps,e===null?Ps(t):ft=e}function di(t,e,n,l){pn=ga=null,Jo(e),ei=null,tl=0;var o=e.return;try{if(s1(t,o,e,n,ht)){Gt=1,Ls(t,Be(n,t.current)),ft=null;return}}catch(u){if(o!==null)throw ft=o,u;Gt=1,Ls(t,Be(n,t.current)),ft=null;return}e.flags&32768?(yt||l===1?t=!0:oi||(ht&536870912)!==0?t=!1:(Kn=t=!0,(l===2||l===9||l===3||l===6)&&(l=we.current,l!==null&&l.tag===13&&(l.flags|=16384))),Fm(e,t)):Ps(e)}function Ps(t){var e=t;do{if((e.flags&32768)!==0){Fm(e,Kn);return}t=e.return;var n=u1(e.alternate,e,An);if(n!==null){ft=n;return}if(e=e.sibling,e!==null){ft=e;return}ft=e=t}while(e!==null);Gt===0&&(Gt=5)}function Fm(t,e){do{var n=c1(t.alternate,t);if(n!==null){n.flags&=32767,ft=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ft=t;return}ft=t=n}while(t!==null);Gt=6,ft=null}function Pm(t,e,n,l,o,u,m,x,j){t.cancelPendingCommit=null;do Js();while(It!==0);if((jt&6)!==0)throw Error(r(327));if(e!==null){if(e===t.current)throw Error(r(177));if(u=e.lanes|e.childLanes,u|=To,Wv(t,n,u,m,x,j),t===Rt&&(ft=Rt=null,ht=0),ci=e,Fn=t,Mn=n,zu=u,Du=o,Um=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,j1($l,function(){return tp(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=V.T,V.T=null,o=X.p,X.p=2,m=jt,jt|=4;try{f1(t,e,n)}finally{jt=m,X.p=o,V.T=l}}It=1,Jm(),Wm(),$m()}}function Jm(){if(It===1){It=0;var t=Fn,e=ci,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=V.T,V.T=null;var l=X.p;X.p=2;var o=jt;jt|=4;try{Rm(e,t);var u=Zu,m=Ld(t.containerInfo),x=u.focusedElem,j=u.selectionRange;if(m!==x&&x&&x.ownerDocument&&Vd(x.ownerDocument.documentElement,x)){if(j!==null&&vo(x)){var R=j.start,L=j.end;if(L===void 0&&(L=R),"selectionStart"in x)x.selectionStart=R,x.selectionEnd=Math.min(L,x.value.length);else{var H=x.ownerDocument||document,z=H&&H.defaultView||window;if(z.getSelection){var O=z.getSelection(),F=x.textContent.length,at=Math.min(j.start,F),Ct=j.end===void 0?at:Math.min(j.end,F);!O.extend&&at>Ct&&(m=Ct,Ct=at,at=m);var M=_d(x,at),T=_d(x,Ct);if(M&&T&&(O.rangeCount!==1||O.anchorNode!==M.node||O.anchorOffset!==M.offset||O.focusNode!==T.node||O.focusOffset!==T.offset)){var w=H.createRange();w.setStart(M.node,M.offset),O.removeAllRanges(),at>Ct?(O.addRange(w),O.extend(T.node,T.offset)):(w.setEnd(T.node,T.offset),O.addRange(w))}}}}for(H=[],O=x;O=O.parentNode;)O.nodeType===1&&H.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<H.length;x++){var U=H[x];U.element.scrollLeft=U.left,U.element.scrollTop=U.top}}or=!!Qu,Zu=Qu=null}finally{jt=o,X.p=l,V.T=n}}t.current=e,It=2}}function Wm(){if(It===2){It=0;var t=Fn,e=ci,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=V.T,V.T=null;var l=X.p;X.p=2;var o=jt;jt|=4;try{Am(t,e.alternate,e)}finally{jt=o,X.p=l,V.T=n}}It=3}}function $m(){if(It===4||It===3){It=0,Gv();var t=Fn,e=ci,n=Mn,l=Um;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?It=5:(It=0,ci=Fn=null,Im(t,t.pendingLanes));var o=t.pendingLanes;if(o===0&&(Zn=null),$r(n),e=e.stateNode,Ee&&typeof Ee.onCommitFiberRoot=="function")try{Ee.onCommitFiberRoot(Li,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=V.T,o=X.p,X.p=2,V.T=null;try{for(var u=t.onRecoverableError,m=0;m<l.length;m++){var x=l[m];u(x.value,{componentStack:x.stack})}}finally{V.T=e,X.p=o}}(Mn&3)!==0&&Js(),nn(t),o=t.pendingLanes,(n&261930)!==0&&(o&42)!==0?t===Ou?gl++:(gl=0,Ou=t):gl=0,vl(0)}}function Im(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,$i(e)))}function Js(){return Jm(),Wm(),$m(),tp()}function tp(){if(It!==5)return!1;var t=Fn,e=zu;zu=0;var n=$r(Mn),l=V.T,o=X.p;try{X.p=32>n?32:n,V.T=null,n=Du,Du=null;var u=Fn,m=Mn;if(It=0,ci=Fn=null,Mn=0,(jt&6)!==0)throw Error(r(331));var x=jt;if(jt|=4,Vm(u.current),Dm(u,u.current,m,n),jt=x,vl(0,!1),Ee&&typeof Ee.onPostCommitFiberRoot=="function")try{Ee.onPostCommitFiberRoot(Li,u)}catch{}return!0}finally{X.p=o,V.T=l,Im(t,e)}}function ep(t,e,n){e=Be(n,e),e=fu(t.stateNode,e,2),t=qn(t,e,2),t!==null&&(Ui(t,2),nn(t))}function Mt(t,e,n){if(t.tag===3)ep(t,t,n);else for(;e!==null;){if(e.tag===3){ep(e,t,n);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Zn===null||!Zn.has(l))){t=Be(n,t),n=nm(2),l=qn(e,n,2),l!==null&&(am(n,l,e,t),Ui(l,2),nn(l));break}}e=e.return}}function Lu(t,e,n){var l=t.pingCache;if(l===null){l=t.pingCache=new m1;var o=new Set;l.set(e,o)}else o=l.get(e),o===void 0&&(o=new Set,l.set(e,o));o.has(n)||(wu=!0,o.add(n),t=x1.bind(null,t,e,n),e.then(t,t))}function x1(t,e,n){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Rt===t&&(ht&n)===n&&(Gt===4||Gt===3&&(ht&62914560)===ht&&300>Te()-Xs?(jt&2)===0&&fi(t,0):Cu|=n,ui===ht&&(ui=0)),nn(t)}function np(t,e){e===0&&(e=Jf()),t=ma(t,e),t!==null&&(Ui(t,e),nn(t))}function b1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),np(t,n)}function S1(t,e){var n=0;switch(t.tag){case 31:case 13:var l=t.stateNode,o=t.memoizedState;o!==null&&(n=o.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(e),np(t,n)}function j1(t,e){return Fr(t,e)}var Ws=null,hi=null,Bu=!1,$s=!1,Uu=!1,Jn=0;function nn(t){t!==hi&&t.next===null&&(hi===null?Ws=hi=t:hi=hi.next=t),$s=!0,Bu||(Bu=!0,E1())}function vl(t,e){if(!Uu&&$s){Uu=!0;do for(var n=!1,l=Ws;l!==null;){if(t!==0){var o=l.pendingLanes;if(o===0)var u=0;else{var m=l.suspendedLanes,x=l.pingedLanes;u=(1<<31-Ae(42|t)+1)-1,u&=o&~(m&~x),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,sp(l,u))}else u=ht,u=ns(l,l===Rt?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||Bi(l,u)||(n=!0,sp(l,u));l=l.next}while(n);Uu=!1}}function T1(){ap()}function ap(){$s=Bu=!1;var t=0;Jn!==0&&_1()&&(t=Jn);for(var e=Te(),n=null,l=Ws;l!==null;){var o=l.next,u=ip(l,e);u===0?(l.next=null,n===null?Ws=o:n.next=o,o===null&&(hi=n)):(n=l,(t!==0||(u&3)!==0)&&($s=!0)),l=o}It!==0&&It!==5||vl(t),Jn!==0&&(Jn=0)}function ip(t,e){for(var n=t.suspendedLanes,l=t.pingedLanes,o=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var m=31-Ae(u),x=1<<m,j=o[m];j===-1?((x&n)===0||(x&l)!==0)&&(o[m]=Jv(x,e)):j<=e&&(t.expiredLanes|=x),u&=~x}if(e=Rt,n=ht,n=ns(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,n===0||t===e&&(At===2||At===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Pr(l),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Bi(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(l!==null&&Pr(l),$r(n)){case 2:case 8:n=Ff;break;case 32:n=$l;break;case 268435456:n=Pf;break;default:n=$l}return l=lp.bind(null,t),n=Fr(n,l),t.callbackPriority=e,t.callbackNode=n,e}return l!==null&&l!==null&&Pr(l),t.callbackPriority=2,t.callbackNode=null,2}function lp(t,e){if(It!==0&&It!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Js()&&t.callbackNode!==n)return null;var l=ht;return l=ns(t,t===Rt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Hm(t,l,e),ip(t,Te()),t.callbackNode!=null&&t.callbackNode===n?lp.bind(null,t):null)}function sp(t,e){if(Js())return null;Hm(t,e,!0)}function E1(){L1(function(){(jt&6)!==0?Fr(Zf,T1):ap()})}function ku(){if(Jn===0){var t=$a;t===0&&(t=Il,Il<<=1,(Il&261888)===0&&(Il=256)),Jn=t}return Jn}function rp(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ss(""+t)}function op(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function A1(t,e,n,l,o){if(e==="submit"&&n&&n.stateNode===o){var u=rp((o[ye]||null).action),m=l.submitter;m&&(e=(e=m[ye]||null)?rp(e.formAction):m.getAttribute("formAction"),e!==null&&(u=e,m=null));var x=new cs("action","action",null,l,o);t.push({event:x,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Jn!==0){var j=m?op(o,m):new FormData(o);lu(n,{pending:!0,data:j,method:o.method,action:u},null,j)}}else typeof u=="function"&&(x.preventDefault(),j=m?op(o,m):new FormData(o),lu(n,{pending:!0,data:j,method:o.method,action:u},u,j))},currentTarget:o}]})}}for(var Hu=0;Hu<jo.length;Hu++){var qu=jo[Hu],M1=qu.toLowerCase(),N1=qu[0].toUpperCase()+qu.slice(1);Ze(M1,"on"+N1)}Ze(kd,"onAnimationEnd"),Ze(Hd,"onAnimationIteration"),Ze(qd,"onAnimationStart"),Ze("dblclick","onDoubleClick"),Ze("focusin","onFocus"),Ze("focusout","onBlur"),Ze(Yx,"onTransitionRun"),Ze(Xx,"onTransitionStart"),Ze(Kx,"onTransitionCancel"),Ze(Gd,"onTransitionEnd"),Ua("onMouseEnter",["mouseout","mouseover"]),Ua("onMouseLeave",["mouseout","mouseover"]),Ua("onPointerEnter",["pointerout","pointerover"]),Ua("onPointerLeave",["pointerout","pointerover"]),ca("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ca("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ca("onBeforeInput",["compositionend","keypress","textInput","paste"]),ca("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ca("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ca("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xl));function up(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var l=t[n],o=l.event;l=l.listeners;t:{var u=void 0;if(e)for(var m=l.length-1;0<=m;m--){var x=l[m],j=x.instance,R=x.currentTarget;if(x=x.listener,j!==u&&o.isPropagationStopped())break t;u=x,o.currentTarget=R;try{u(o)}catch(L){hs(L)}o.currentTarget=null,u=j}else for(m=0;m<l.length;m++){if(x=l[m],j=x.instance,R=x.currentTarget,x=x.listener,j!==u&&o.isPropagationStopped())break t;u=x,o.currentTarget=R;try{u(o)}catch(L){hs(L)}o.currentTarget=null,u=j}}}}function dt(t,e){var n=e[Ir];n===void 0&&(n=e[Ir]=new Set);var l=t+"__bubble";n.has(l)||(cp(e,t,2,!1),n.add(l))}function Gu(t,e,n){var l=0;e&&(l|=4),cp(n,t,l,e)}var Is="_reactListening"+Math.random().toString(36).slice(2);function Yu(t){if(!t[Is]){t[Is]=!0,ad.forEach(function(n){n!=="selectionchange"&&(w1.has(n)||Gu(n,!1,t),Gu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Is]||(e[Is]=!0,Gu("selectionchange",!1,e))}}function cp(t,e,n,l){switch(kp(e)){case 2:var o=nb;break;case 8:o=ab;break;default:o=ic}n=o.bind(null,e,n,t),o=void 0,!oo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(o=!0),l?o!==void 0?t.addEventListener(e,n,{capture:!0,passive:o}):t.addEventListener(e,n,!0):o!==void 0?t.addEventListener(e,n,{passive:o}):t.addEventListener(e,n,!1)}function Xu(t,e,n,l,o){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var m=l.tag;if(m===3||m===4){var x=l.stateNode.containerInfo;if(x===o)break;if(m===4)for(m=l.return;m!==null;){var j=m.tag;if((j===3||j===4)&&m.stateNode.containerInfo===o)return;m=m.return}for(;x!==null;){if(m=Va(x),m===null)return;if(j=m.tag,j===5||j===6||j===26||j===27){l=u=m;continue t}x=x.parentNode}}l=l.return}pd(function(){var R=u,L=so(n),H=[];t:{var z=Yd.get(t);if(z!==void 0){var O=cs,F=t;switch(t){case"keypress":if(os(n)===0)break t;case"keydown":case"keyup":O=Sx;break;case"focusin":F="focus",O=ho;break;case"focusout":F="blur",O=ho;break;case"beforeblur":case"afterblur":O=ho;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=vd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=Ex;break;case kd:case Hd:case qd:O=dx;break;case Gd:O=Mx;break;case"scroll":case"scrollend":O=rx;break;case"wheel":O=wx;break;case"copy":case"cut":case"paste":O=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=bd;break;case"toggle":case"beforetoggle":O=Rx}var at=(e&4)!==0,Ct=!at&&(t==="scroll"||t==="scrollend"),M=at?z!==null?z+"Capture":null:z;at=[];for(var T=R,w;T!==null;){var U=T;if(w=U.stateNode,U=U.tag,U!==5&&U!==26&&U!==27||w===null||M===null||(U=qi(T,M),U!=null&&at.push(bl(T,U,w))),Ct)break;T=T.return}0<at.length&&(z=new O(z,F,null,n,L),H.push({event:z,listeners:at}))}}if((e&7)===0){t:{if(z=t==="mouseover"||t==="pointerover",O=t==="mouseout"||t==="pointerout",z&&n!==lo&&(F=n.relatedTarget||n.fromElement)&&(Va(F)||F[_a]))break t;if((O||z)&&(z=L.window===L?L:(z=L.ownerDocument)?z.defaultView||z.parentWindow:window,O?(F=n.relatedTarget||n.toElement,O=R,F=F?Va(F):null,F!==null&&(Ct=h(F),at=F.tag,F!==Ct||at!==5&&at!==27&&at!==6)&&(F=null)):(O=null,F=R),O!==F)){if(at=vd,U="onMouseLeave",M="onMouseEnter",T="mouse",(t==="pointerout"||t==="pointerover")&&(at=bd,U="onPointerLeave",M="onPointerEnter",T="pointer"),Ct=O==null?z:Hi(O),w=F==null?z:Hi(F),z=new at(U,T+"leave",O,n,L),z.target=Ct,z.relatedTarget=w,U=null,Va(L)===R&&(at=new at(M,T+"enter",F,n,L),at.target=w,at.relatedTarget=Ct,U=at),Ct=U,O&&F)e:{for(at=C1,M=O,T=F,w=0,U=M;U;U=at(U))w++;U=0;for(var et=T;et;et=at(et))U++;for(;0<w-U;)M=at(M),w--;for(;0<U-w;)T=at(T),U--;for(;w--;){if(M===T||T!==null&&M===T.alternate){at=M;break e}M=at(M),T=at(T)}at=null}else at=null;O!==null&&fp(H,z,O,at,!1),F!==null&&Ct!==null&&fp(H,Ct,F,at,!0)}}t:{if(z=R?Hi(R):window,O=z.nodeName&&z.nodeName.toLowerCase(),O==="select"||O==="input"&&z.type==="file")var xt=wd;else if(Md(z))if(Cd)xt=Hx;else{xt=Ux;var $=Bx}else O=z.nodeName,!O||O.toLowerCase()!=="input"||z.type!=="checkbox"&&z.type!=="radio"?R&&io(R.elementType)&&(xt=wd):xt=kx;if(xt&&(xt=xt(t,R))){Nd(H,xt,n,L);break t}$&&$(t,z,R),t==="focusout"&&R&&z.type==="number"&&R.memoizedProps.value!=null&&ao(z,"number",z.value)}switch($=R?Hi(R):window,t){case"focusin":(Md($)||$.contentEditable==="true")&&(Xa=$,xo=R,Pi=null);break;case"focusout":Pi=xo=Xa=null;break;case"mousedown":bo=!0;break;case"contextmenu":case"mouseup":case"dragend":bo=!1,Bd(H,n,L);break;case"selectionchange":if(Gx)break;case"keydown":case"keyup":Bd(H,n,L)}var ut;if(po)t:{switch(t){case"compositionstart":var mt="onCompositionStart";break t;case"compositionend":mt="onCompositionEnd";break t;case"compositionupdate":mt="onCompositionUpdate";break t}mt=void 0}else Ya?Ed(t,n)&&(mt="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(mt="onCompositionStart");mt&&(Sd&&n.locale!=="ko"&&(Ya||mt!=="onCompositionStart"?mt==="onCompositionEnd"&&Ya&&(ut=yd()):(_n=L,uo="value"in _n?_n.value:_n.textContent,Ya=!0)),$=tr(R,mt),0<$.length&&(mt=new xd(mt,t,null,n,L),H.push({event:mt,listeners:$}),ut?mt.data=ut:(ut=Ad(n),ut!==null&&(mt.data=ut)))),(ut=Dx?Ox(t,n):_x(t,n))&&(mt=tr(R,"onBeforeInput"),0<mt.length&&($=new xd("onBeforeInput","beforeinput",null,n,L),H.push({event:$,listeners:mt}),$.data=ut)),A1(H,t,R,n,L)}up(H,e)})}function bl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function tr(t,e){for(var n=e+"Capture",l=[];t!==null;){var o=t,u=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||u===null||(o=qi(t,n),o!=null&&l.unshift(bl(t,o,u)),o=qi(t,e),o!=null&&l.push(bl(t,o,u))),t.tag===3)return l;t=t.return}return[]}function C1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function fp(t,e,n,l,o){for(var u=e._reactName,m=[];n!==null&&n!==l;){var x=n,j=x.alternate,R=x.stateNode;if(x=x.tag,j!==null&&j===l)break;x!==5&&x!==26&&x!==27||R===null||(j=R,o?(R=qi(n,u),R!=null&&m.unshift(bl(n,R,j))):o||(R=qi(n,u),R!=null&&m.push(bl(n,R,j)))),n=n.return}m.length!==0&&t.push({event:e,listeners:m})}var R1=/\r\n?/g,z1=/\u0000|\uFFFD/g;function dp(t){return(typeof t=="string"?t:""+t).replace(R1,`
`).replace(z1,"")}function hp(t,e){return e=dp(e),dp(t)===e}function wt(t,e,n,l,o,u){switch(n){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||Ha(t,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&Ha(t,""+l);break;case"className":is(t,"class",l);break;case"tabIndex":is(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":is(t,n,l);break;case"style":hd(t,l,u);break;case"data":if(e!=="object"){is(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=ss(""+l),t.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(e!=="input"&&wt(t,e,"name",o.name,o,null),wt(t,e,"formEncType",o.formEncType,o,null),wt(t,e,"formMethod",o.formMethod,o,null),wt(t,e,"formTarget",o.formTarget,o,null)):(wt(t,e,"encType",o.encType,o,null),wt(t,e,"method",o.method,o,null),wt(t,e,"target",o.target,o,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=ss(""+l),t.setAttribute(n,l);break;case"onClick":l!=null&&(t.onclick=fn);break;case"onScroll":l!=null&&dt("scroll",t);break;case"onScrollEnd":l!=null&&dt("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(n=l.__html,n!=null){if(o.children!=null)throw Error(r(60));t.innerHTML=n}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}n=ss(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""+l):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":l===!0?t.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(n,l):t.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(n):t.setAttribute(n,l);break;case"popover":dt("beforetoggle",t),dt("toggle",t),as(t,"popover",l);break;case"xlinkActuate":cn(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":cn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":cn(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":cn(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":cn(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":cn(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":cn(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":cn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":cn(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":as(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=lx.get(n)||n,as(t,n,l))}}function Ku(t,e,n,l,o,u){switch(n){case"style":hd(t,l,u);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(n=l.__html,n!=null){if(o.children!=null)throw Error(r(60));t.innerHTML=n}}break;case"children":typeof l=="string"?Ha(t,l):(typeof l=="number"||typeof l=="bigint")&&Ha(t,""+l);break;case"onScroll":l!=null&&dt("scroll",t);break;case"onScrollEnd":l!=null&&dt("scrollend",t);break;case"onClick":l!=null&&(t.onclick=fn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!id.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(o=n.endsWith("Capture"),e=n.slice(2,o?n.length-7:void 0),u=t[ye]||null,u=u!=null?u[n]:null,typeof u=="function"&&t.removeEventListener(e,u,o),typeof l=="function")){typeof u!="function"&&u!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,l,o);break t}n in t?t[n]=l:l===!0?t.setAttribute(n,""):as(t,n,l)}}}function oe(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":dt("error",t),dt("load",t);var l=!1,o=!1,u;for(u in n)if(n.hasOwnProperty(u)){var m=n[u];if(m!=null)switch(u){case"src":l=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:wt(t,e,u,m,n,null)}}o&&wt(t,e,"srcSet",n.srcSet,n,null),l&&wt(t,e,"src",n.src,n,null);return;case"input":dt("invalid",t);var x=u=m=o=null,j=null,R=null;for(l in n)if(n.hasOwnProperty(l)){var L=n[l];if(L!=null)switch(l){case"name":o=L;break;case"type":m=L;break;case"checked":j=L;break;case"defaultChecked":R=L;break;case"value":u=L;break;case"defaultValue":x=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(r(137,e));break;default:wt(t,e,l,L,n,null)}}ud(t,u,x,j,R,m,o,!1);return;case"select":dt("invalid",t),l=m=u=null;for(o in n)if(n.hasOwnProperty(o)&&(x=n[o],x!=null))switch(o){case"value":u=x;break;case"defaultValue":m=x;break;case"multiple":l=x;default:wt(t,e,o,x,n,null)}e=u,n=m,t.multiple=!!l,e!=null?ka(t,!!l,e,!1):n!=null&&ka(t,!!l,n,!0);return;case"textarea":dt("invalid",t),u=o=l=null;for(m in n)if(n.hasOwnProperty(m)&&(x=n[m],x!=null))switch(m){case"value":l=x;break;case"defaultValue":o=x;break;case"children":u=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(r(91));break;default:wt(t,e,m,x,n,null)}fd(t,l,o,u);return;case"option":for(j in n)n.hasOwnProperty(j)&&(l=n[j],l!=null)&&(j==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":wt(t,e,j,l,n,null));return;case"dialog":dt("beforetoggle",t),dt("toggle",t),dt("cancel",t),dt("close",t);break;case"iframe":case"object":dt("load",t);break;case"video":case"audio":for(l=0;l<xl.length;l++)dt(xl[l],t);break;case"image":dt("error",t),dt("load",t);break;case"details":dt("toggle",t);break;case"embed":case"source":case"link":dt("error",t),dt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(R in n)if(n.hasOwnProperty(R)&&(l=n[R],l!=null))switch(R){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:wt(t,e,R,l,n,null)}return;default:if(io(e)){for(L in n)n.hasOwnProperty(L)&&(l=n[L],l!==void 0&&Ku(t,e,L,l,n,void 0));return}}for(x in n)n.hasOwnProperty(x)&&(l=n[x],l!=null&&wt(t,e,x,l,n,null))}function D1(t,e,n,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,u=null,m=null,x=null,j=null,R=null,L=null;for(O in n){var H=n[O];if(n.hasOwnProperty(O)&&H!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":j=H;default:l.hasOwnProperty(O)||wt(t,e,O,null,l,H)}}for(var z in l){var O=l[z];if(H=n[z],l.hasOwnProperty(z)&&(O!=null||H!=null))switch(z){case"type":u=O;break;case"name":o=O;break;case"checked":R=O;break;case"defaultChecked":L=O;break;case"value":m=O;break;case"defaultValue":x=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(r(137,e));break;default:O!==H&&wt(t,e,z,O,l,H)}}no(t,m,x,j,R,L,u,o);return;case"select":O=m=x=z=null;for(u in n)if(j=n[u],n.hasOwnProperty(u)&&j!=null)switch(u){case"value":break;case"multiple":O=j;default:l.hasOwnProperty(u)||wt(t,e,u,null,l,j)}for(o in l)if(u=l[o],j=n[o],l.hasOwnProperty(o)&&(u!=null||j!=null))switch(o){case"value":z=u;break;case"defaultValue":x=u;break;case"multiple":m=u;default:u!==j&&wt(t,e,o,u,l,j)}e=x,n=m,l=O,z!=null?ka(t,!!n,z,!1):!!l!=!!n&&(e!=null?ka(t,!!n,e,!0):ka(t,!!n,n?[]:"",!1));return;case"textarea":O=z=null;for(x in n)if(o=n[x],n.hasOwnProperty(x)&&o!=null&&!l.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:wt(t,e,x,null,l,o)}for(m in l)if(o=l[m],u=n[m],l.hasOwnProperty(m)&&(o!=null||u!=null))switch(m){case"value":z=o;break;case"defaultValue":O=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(r(91));break;default:o!==u&&wt(t,e,m,o,l,u)}cd(t,z,O);return;case"option":for(var F in n)z=n[F],n.hasOwnProperty(F)&&z!=null&&!l.hasOwnProperty(F)&&(F==="selected"?t.selected=!1:wt(t,e,F,null,l,z));for(j in l)z=l[j],O=n[j],l.hasOwnProperty(j)&&z!==O&&(z!=null||O!=null)&&(j==="selected"?t.selected=z&&typeof z!="function"&&typeof z!="symbol":wt(t,e,j,z,l,O));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var at in n)z=n[at],n.hasOwnProperty(at)&&z!=null&&!l.hasOwnProperty(at)&&wt(t,e,at,null,l,z);for(R in l)if(z=l[R],O=n[R],l.hasOwnProperty(R)&&z!==O&&(z!=null||O!=null))switch(R){case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(r(137,e));break;default:wt(t,e,R,z,l,O)}return;default:if(io(e)){for(var Ct in n)z=n[Ct],n.hasOwnProperty(Ct)&&z!==void 0&&!l.hasOwnProperty(Ct)&&Ku(t,e,Ct,void 0,l,z);for(L in l)z=l[L],O=n[L],!l.hasOwnProperty(L)||z===O||z===void 0&&O===void 0||Ku(t,e,L,z,l,O);return}}for(var M in n)z=n[M],n.hasOwnProperty(M)&&z!=null&&!l.hasOwnProperty(M)&&wt(t,e,M,null,l,z);for(H in l)z=l[H],O=n[H],!l.hasOwnProperty(H)||z===O||z==null&&O==null||wt(t,e,H,z,l,O)}function mp(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function O1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var o=n[l],u=o.transferSize,m=o.initiatorType,x=o.duration;if(u&&x&&mp(m)){for(m=0,x=o.responseEnd,l+=1;l<n.length;l++){var j=n[l],R=j.startTime;if(R>x)break;var L=j.transferSize,H=j.initiatorType;L&&mp(H)&&(j=j.responseEnd,m+=L*(j<x?1:(x-R)/(j-R)))}if(--l,e+=8*(u+m)/(o.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qu=null,Zu=null;function er(t){return t.nodeType===9?t:t.ownerDocument}function pp(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function yp(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Fu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Pu=null;function _1(){var t=window.event;return t&&t.type==="popstate"?t===Pu?!1:(Pu=t,!0):(Pu=null,!1)}var gp=typeof setTimeout=="function"?setTimeout:void 0,V1=typeof clearTimeout=="function"?clearTimeout:void 0,vp=typeof Promise=="function"?Promise:void 0,L1=typeof queueMicrotask=="function"?queueMicrotask:typeof vp<"u"?function(t){return vp.resolve(null).then(t).catch(B1)}:gp;function B1(t){setTimeout(function(){throw t})}function Wn(t){return t==="head"}function xp(t,e){var n=e,l=0;do{var o=n.nextSibling;if(t.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"||n==="/&"){if(l===0){t.removeChild(o),gi(e);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Sl(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Sl(n);for(var u=n.firstChild;u;){var m=u.nextSibling,x=u.nodeName;u[ki]||x==="SCRIPT"||x==="STYLE"||x==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=m}}else n==="body"&&Sl(t.ownerDocument.body);n=o}while(n);gi(e)}function bp(t,e){var n=t;t=0;do{var l=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=l}while(n)}function Ju(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ju(n),to(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function U1(t,e,n,l){for(;t.nodeType===1;){var o=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[ki])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==o.rel||t.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||t.getAttribute("title")!==(o.title==null?null:o.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(o.src==null?null:o.src)||t.getAttribute("type")!==(o.type==null?null:o.type)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=o.name==null?null:""+o.name;if(o.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Ge(t.nextSibling),t===null)break}return null}function k1(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ge(t.nextSibling),t===null))return null;return t}function Sp(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ge(t.nextSibling),t===null))return null;return t}function Wu(t){return t.data==="$?"||t.data==="$~"}function $u(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function H1(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var l=function(){e(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Ge(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Iu=null;function jp(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Ge(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Tp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Ep(t,e,n){switch(e=er(n),t){case"html":if(t=e.documentElement,!t)throw Error(r(452));return t;case"head":if(t=e.head,!t)throw Error(r(453));return t;case"body":if(t=e.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Sl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);to(t)}var Ye=new Map,Ap=new Set;function nr(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Nn=X.d;X.d={f:q1,r:G1,D:Y1,C:X1,L:K1,m:Q1,X:F1,S:Z1,M:P1};function q1(){var t=Nn.f(),e=Zs();return t||e}function G1(t){var e=La(t);e!==null&&e.tag===5&&e.type==="form"?Gh(e):Nn.r(t)}var mi=typeof document>"u"?null:document;function Mp(t,e,n){var l=mi;if(l&&typeof e=="string"&&e){var o=Ve(e);o='link[rel="'+t+'"][href="'+o+'"]',typeof n=="string"&&(o+='[crossorigin="'+n+'"]'),Ap.has(o)||(Ap.add(o),t={rel:t,crossOrigin:n,href:e},l.querySelector(o)===null&&(e=l.createElement("link"),oe(e,"link",t),ne(e),l.head.appendChild(e)))}}function Y1(t){Nn.D(t),Mp("dns-prefetch",t,null)}function X1(t,e){Nn.C(t,e),Mp("preconnect",t,e)}function K1(t,e,n){Nn.L(t,e,n);var l=mi;if(l&&t&&e){var o='link[rel="preload"][as="'+Ve(e)+'"]';e==="image"&&n&&n.imageSrcSet?(o+='[imagesrcset="'+Ve(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(o+='[imagesizes="'+Ve(n.imageSizes)+'"]')):o+='[href="'+Ve(t)+'"]';var u=o;switch(e){case"style":u=pi(t);break;case"script":u=yi(t)}Ye.has(u)||(t=b({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Ye.set(u,t),l.querySelector(o)!==null||e==="style"&&l.querySelector(jl(u))||e==="script"&&l.querySelector(Tl(u))||(e=l.createElement("link"),oe(e,"link",t),ne(e),l.head.appendChild(e)))}}function Q1(t,e){Nn.m(t,e);var n=mi;if(n&&t){var l=e&&typeof e.as=="string"?e.as:"script",o='link[rel="modulepreload"][as="'+Ve(l)+'"][href="'+Ve(t)+'"]',u=o;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=yi(t)}if(!Ye.has(u)&&(t=b({rel:"modulepreload",href:t},e),Ye.set(u,t),n.querySelector(o)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Tl(u)))return}l=n.createElement("link"),oe(l,"link",t),ne(l),n.head.appendChild(l)}}}function Z1(t,e,n){Nn.S(t,e,n);var l=mi;if(l&&t){var o=Ba(l).hoistableStyles,u=pi(t);e=e||"default";var m=o.get(u);if(!m){var x={loading:0,preload:null};if(m=l.querySelector(jl(u)))x.loading=5;else{t=b({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Ye.get(u))&&tc(t,n);var j=m=l.createElement("link");ne(j),oe(j,"link",t),j._p=new Promise(function(R,L){j.onload=R,j.onerror=L}),j.addEventListener("load",function(){x.loading|=1}),j.addEventListener("error",function(){x.loading|=2}),x.loading|=4,ar(m,e,l)}m={type:"stylesheet",instance:m,count:1,state:x},o.set(u,m)}}}function F1(t,e){Nn.X(t,e);var n=mi;if(n&&t){var l=Ba(n).hoistableScripts,o=yi(t),u=l.get(o);u||(u=n.querySelector(Tl(o)),u||(t=b({src:t,async:!0},e),(e=Ye.get(o))&&ec(t,e),u=n.createElement("script"),ne(u),oe(u,"link",t),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(o,u))}}function P1(t,e){Nn.M(t,e);var n=mi;if(n&&t){var l=Ba(n).hoistableScripts,o=yi(t),u=l.get(o);u||(u=n.querySelector(Tl(o)),u||(t=b({src:t,async:!0,type:"module"},e),(e=Ye.get(o))&&ec(t,e),u=n.createElement("script"),ne(u),oe(u,"link",t),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(o,u))}}function Np(t,e,n,l){var o=(o=ct.current)?nr(o):null;if(!o)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=pi(n.href),n=Ba(o).hoistableStyles,l=n.get(e),l||(l={type:"style",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=pi(n.href);var u=Ba(o).hoistableStyles,m=u.get(t);if(m||(o=o.ownerDocument||o,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,m),(u=o.querySelector(jl(t)))&&!u._p&&(m.instance=u,m.state.loading=5),Ye.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ye.set(t,n),u||J1(o,t,n,m.state))),e&&l===null)throw Error(r(528,""));return m}if(e&&l!==null)throw Error(r(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=yi(n),n=Ba(o).hoistableScripts,l=n.get(e),l||(l={type:"script",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function pi(t){return'href="'+Ve(t)+'"'}function jl(t){return'link[rel="stylesheet"]['+t+"]"}function wp(t){return b({},t,{"data-precedence":t.precedence,precedence:null})}function J1(t,e,n,l){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=t.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),oe(e,"link",n),ne(e),t.head.appendChild(e))}function yi(t){return'[src="'+Ve(t)+'"]'}function Tl(t){return"script[async]"+t}function Cp(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Ve(n.href)+'"]');if(l)return e.instance=l,ne(l),l;var o=b({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),ne(l),oe(l,"style",o),ar(l,n.precedence,t),e.instance=l;case"stylesheet":o=pi(n.href);var u=t.querySelector(jl(o));if(u)return e.state.loading|=4,e.instance=u,ne(u),u;l=wp(n),(o=Ye.get(o))&&tc(l,o),u=(t.ownerDocument||t).createElement("link"),ne(u);var m=u;return m._p=new Promise(function(x,j){m.onload=x,m.onerror=j}),oe(u,"link",l),e.state.loading|=4,ar(u,n.precedence,t),e.instance=u;case"script":return u=yi(n.src),(o=t.querySelector(Tl(u)))?(e.instance=o,ne(o),o):(l=n,(o=Ye.get(u))&&(l=b({},n),ec(l,o)),t=t.ownerDocument||t,o=t.createElement("script"),ne(o),oe(o,"link",l),t.head.appendChild(o),e.instance=o);case"void":return null;default:throw Error(r(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,ar(l,n.precedence,t));return e.instance}function ar(t,e,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=l.length?l[l.length-1]:null,u=o,m=0;m<l.length;m++){var x=l[m];if(x.dataset.precedence===e)u=x;else if(u!==o)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function tc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ec(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ir=null;function Rp(t,e,n){if(ir===null){var l=new Map,o=ir=new Map;o.set(n,l)}else o=ir,l=o.get(n),l||(l=new Map,o.set(n,l));if(l.has(t))return l;for(l.set(t,null),n=n.getElementsByTagName(t),o=0;o<n.length;o++){var u=n[o];if(!(u[ki]||u[ie]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(e)||"";m=t+m;var x=l.get(m);x?x.push(u):l.set(m,[u])}}return l}function zp(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function W1(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Dp(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function $1(t,e,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var o=pi(l.href),u=e.querySelector(jl(o));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=lr.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=u,ne(u);return}u=e.ownerDocument||e,l=wp(l),(o=Ye.get(o))&&tc(l,o),u=u.createElement("link"),ne(u);var m=u;m._p=new Promise(function(x,j){m.onload=x,m.onerror=j}),oe(u,"link",l),n.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=lr.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var nc=0;function I1(t,e){return t.stylesheets&&t.count===0&&rr(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var l=setTimeout(function(){if(t.stylesheets&&rr(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&nc===0&&(nc=62500*O1());var o=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&rr(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>nc?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(o)}}:null}function lr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)rr(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var sr=null;function rr(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,sr=new Map,e.forEach(tb,t),sr=null,lr.call(t))}function tb(t,e){if(!(e.state.loading&4)){var n=sr.get(t);if(n)var l=n.get(null);else{n=new Map,sr.set(t,n);for(var o=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<o.length;u++){var m=o[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(n.set(m.dataset.precedence,m),l=m)}l&&n.set(null,l)}o=e.instance,m=o.getAttribute("data-precedence"),u=n.get(m)||l,u===l&&n.set(null,o),n.set(m,o),this.count++,l=lr.bind(this),o.addEventListener("load",l),o.addEventListener("error",l),u?u.parentNode.insertBefore(o,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(o,t.firstChild)),e.state.loading|=4}}var El={$$typeof:k,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function eb(t,e,n,l,o,u,m,x,j){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jr(0),this.hiddenUpdates=Jr(null),this.identifierPrefix=l,this.onUncaughtError=o,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=j,this.incompleteTransitions=new Map}function Op(t,e,n,l,o,u,m,x,j,R,L,H){return t=new eb(t,e,n,m,j,R,L,H,x),e=1,u===!0&&(e|=24),u=Ne(3,null,null,e),t.current=u,u.stateNode=t,e=Vo(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:n,cache:e},ko(u),t}function _p(t){return t?(t=Za,t):Za}function Vp(t,e,n,l,o,u){o=_p(o),l.context===null?l.context=o:l.pendingContext=o,l=Hn(e),l.payload={element:n},u=u===void 0?null:u,u!==null&&(l.callback=u),n=qn(t,l,e),n!==null&&(je(n,t,e),nl(n,t,e))}function Lp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function ac(t,e){Lp(t,e),(t=t.alternate)&&Lp(t,e)}function Bp(t){if(t.tag===13||t.tag===31){var e=ma(t,67108864);e!==null&&je(e,t,67108864),ac(t,67108864)}}function Up(t){if(t.tag===13||t.tag===31){var e=De();e=Wr(e);var n=ma(t,e);n!==null&&je(n,t,e),ac(t,e)}}var or=!0;function nb(t,e,n,l){var o=V.T;V.T=null;var u=X.p;try{X.p=2,ic(t,e,n,l)}finally{X.p=u,V.T=o}}function ab(t,e,n,l){var o=V.T;V.T=null;var u=X.p;try{X.p=8,ic(t,e,n,l)}finally{X.p=u,V.T=o}}function ic(t,e,n,l){if(or){var o=lc(l);if(o===null)Xu(t,e,l,ur,n),Hp(t,l);else if(lb(o,t,e,n,l))l.stopPropagation();else if(Hp(t,l),e&4&&-1<ib.indexOf(t)){for(;o!==null;){var u=La(o);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=ua(u.pendingLanes);if(m!==0){var x=u;for(x.pendingLanes|=2,x.entangledLanes|=2;m;){var j=1<<31-Ae(m);x.entanglements[1]|=j,m&=~j}nn(u),(jt&6)===0&&(Ks=Te()+500,vl(0))}}break;case 31:case 13:x=ma(u,2),x!==null&&je(x,u,2),Zs(),ac(u,2)}if(u=lc(l),u===null&&Xu(t,e,l,ur,n),u===o)break;o=u}o!==null&&l.stopPropagation()}else Xu(t,e,l,null,n)}}function lc(t){return t=so(t),sc(t)}var ur=null;function sc(t){if(ur=null,t=Va(t),t!==null){var e=h(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=d(e),t!==null)return t;t=null}else if(n===31){if(t=y(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ur=t,null}function kp(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Yv()){case Zf:return 2;case Ff:return 8;case $l:case Xv:return 32;case Pf:return 268435456;default:return 32}default:return 32}}var rc=!1,$n=null,In=null,ta=null,Al=new Map,Ml=new Map,ea=[],ib="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hp(t,e){switch(t){case"focusin":case"focusout":$n=null;break;case"dragenter":case"dragleave":In=null;break;case"mouseover":case"mouseout":ta=null;break;case"pointerover":case"pointerout":Al.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(e.pointerId)}}function Nl(t,e,n,l,o,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:n,eventSystemFlags:l,nativeEvent:u,targetContainers:[o]},e!==null&&(e=La(e),e!==null&&Bp(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,o!==null&&e.indexOf(o)===-1&&e.push(o),t)}function lb(t,e,n,l,o){switch(e){case"focusin":return $n=Nl($n,t,e,n,l,o),!0;case"dragenter":return In=Nl(In,t,e,n,l,o),!0;case"mouseover":return ta=Nl(ta,t,e,n,l,o),!0;case"pointerover":var u=o.pointerId;return Al.set(u,Nl(Al.get(u)||null,t,e,n,l,o)),!0;case"gotpointercapture":return u=o.pointerId,Ml.set(u,Nl(Ml.get(u)||null,t,e,n,l,o)),!0}return!1}function qp(t){var e=Va(t.target);if(e!==null){var n=h(e);if(n!==null){if(e=n.tag,e===13){if(e=d(n),e!==null){t.blockedOn=e,ed(t.priority,function(){Up(n)});return}}else if(e===31){if(e=y(n),e!==null){t.blockedOn=e,ed(t.priority,function(){Up(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function cr(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=lc(t.nativeEvent);if(n===null){n=t.nativeEvent;var l=new n.constructor(n.type,n);lo=l,n.target.dispatchEvent(l),lo=null}else return e=La(n),e!==null&&Bp(e),t.blockedOn=n,!1;e.shift()}return!0}function Gp(t,e,n){cr(t)&&n.delete(e)}function sb(){rc=!1,$n!==null&&cr($n)&&($n=null),In!==null&&cr(In)&&(In=null),ta!==null&&cr(ta)&&(ta=null),Al.forEach(Gp),Ml.forEach(Gp)}function fr(t,e){t.blockedOn===e&&(t.blockedOn=null,rc||(rc=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,sb)))}var dr=null;function Yp(t){dr!==t&&(dr=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){dr===t&&(dr=null);for(var e=0;e<t.length;e+=3){var n=t[e],l=t[e+1],o=t[e+2];if(typeof l!="function"){if(sc(l||n)===null)continue;break}var u=La(n);u!==null&&(t.splice(e,3),e-=3,lu(u,{pending:!0,data:o,method:n.method,action:l},l,o))}}))}function gi(t){function e(j){return fr(j,t)}$n!==null&&fr($n,t),In!==null&&fr(In,t),ta!==null&&fr(ta,t),Al.forEach(e),Ml.forEach(e);for(var n=0;n<ea.length;n++){var l=ea[n];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ea.length&&(n=ea[0],n.blockedOn===null);)qp(n),n.blockedOn===null&&ea.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var o=n[l],u=n[l+1],m=o[ye]||null;if(typeof u=="function")m||Yp(n);else if(m){var x=null;if(u&&u.hasAttribute("formAction")){if(o=u,m=u[ye]||null)x=m.formAction;else if(sc(o)!==null)continue}else x=m.action;typeof x=="function"?n[l+1]=x:(n.splice(l,3),l-=3),Yp(n)}}}function Xp(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return o=m})},focusReset:"manual",scroll:"manual"})}function e(){o!==null&&(o(),o=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,o=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),o!==null&&(o(),o=null)}}}function oc(t){this._internalRoot=t}hr.prototype.render=oc.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(r(409));var n=e.current,l=De();Vp(n,l,t,e,null,null)},hr.prototype.unmount=oc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Vp(t.current,2,null,t,null,null),Zs(),e[_a]=null}};function hr(t){this._internalRoot=t}hr.prototype.unstable_scheduleHydration=function(t){if(t){var e=td();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ea.length&&e!==0&&e<ea[n].priority;n++);ea.splice(n,0,t),n===0&&qp(t)}};var Kp=i.version;if(Kp!=="19.2.4")throw Error(r(527,Kp,"19.2.4"));X.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var rb={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:V,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mr.isDisabled&&mr.supportsFiber)try{Li=mr.inject(rb),Ee=mr}catch{}}return Cl.createRoot=function(t,e){if(!f(t))throw Error(r(299));var n=!1,l="",o=$h,u=Ih,m=tm;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(o=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=Op(t,1,!1,null,null,n,l,null,o,u,m,Xp),t[_a]=e.current,Yu(t),new oc(e)},Cl.hydrateRoot=function(t,e,n){if(!f(t))throw Error(r(299));var l=!1,o="",u=$h,m=Ih,x=tm,j=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(m=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError),n.formState!==void 0&&(j=n.formState)),e=Op(t,1,!0,e,n??null,l,o,j,u,m,x,Xp),e.context=_p(null),n=e.current,l=De(),l=Wr(l),o=Hn(l),o.callback=null,qn(n,o,l),n=l,e.current.lanes=n,Ui(e,n),nn(e),t[_a]=e.current,Yu(t),new hr(e)},Cl.version="19.2.4",Cl}var ey;function xb(){if(ey)return fc.exports;ey=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(i){console.error(i)}}return a(),fc.exports=vb(),fc.exports}var bb=xb();const Sb=Cg(bb);var ny="popstate";function ay(a){return typeof a=="object"&&a!=null&&"pathname"in a&&"search"in a&&"hash"in a&&"state"in a&&"key"in a}function jb(a={}){function i(r,f){let h=f.state?.masked,{pathname:d,search:y,hash:g}=h||r.location;return _c("",{pathname:d,search:y,hash:g},f.state&&f.state.usr||null,f.state&&f.state.key||"default",h?{pathname:r.location.pathname,search:r.location.search,hash:r.location.hash}:void 0)}function s(r,f){return typeof f=="string"?f:Ul(f)}return Eb(i,s,null,a)}function Ht(a,i){if(a===!1||a===null||typeof a>"u")throw new Error(i)}function rn(a,i){if(!a){typeof console<"u"&&console.warn(i);try{throw new Error(i)}catch{}}}function Tb(){return Math.random().toString(36).substring(2,10)}function iy(a,i){return{usr:a.state,key:a.key,idx:i,masked:a.unstable_mask?{pathname:a.pathname,search:a.search,hash:a.hash}:void 0}}function _c(a,i,s=null,r,f){return{pathname:typeof a=="string"?a:a.pathname,search:"",hash:"",...typeof i=="string"?Ri(i):i,state:s,key:i&&i.key||r||Tb(),unstable_mask:f}}function Ul({pathname:a="/",search:i="",hash:s=""}){return i&&i!=="?"&&(a+=i.charAt(0)==="?"?i:"?"+i),s&&s!=="#"&&(a+=s.charAt(0)==="#"?s:"#"+s),a}function Ri(a){let i={};if(a){let s=a.indexOf("#");s>=0&&(i.hash=a.substring(s),a=a.substring(0,s));let r=a.indexOf("?");r>=0&&(i.search=a.substring(r),a=a.substring(0,r)),a&&(i.pathname=a)}return i}function Eb(a,i,s,r={}){let{window:f=document.defaultView,v5Compat:h=!1}=r,d=f.history,y="POP",g=null,p=v();p==null&&(p=0,d.replaceState({...d.state,idx:p},""));function v(){return(d.state||{idx:null}).idx}function b(){y="POP";let D=v(),B=D==null?null:D-p;p=D,g&&g({action:y,location:_.location,delta:B})}function S(D,B){y="PUSH";let G=ay(D)?D:_c(_.location,D,B);p=v()+1;let k=iy(G,p),Y=_.createHref(G.unstable_mask||G);try{d.pushState(k,"",Y)}catch(Q){if(Q instanceof DOMException&&Q.name==="DataCloneError")throw Q;f.location.assign(Y)}h&&g&&g({action:y,location:_.location,delta:1})}function N(D,B){y="REPLACE";let G=ay(D)?D:_c(_.location,D,B);p=v();let k=iy(G,p),Y=_.createHref(G.unstable_mask||G);d.replaceState(k,"",Y),h&&g&&g({action:y,location:_.location,delta:0})}function C(D){return Ab(D)}let _={get action(){return y},get location(){return a(f,d)},listen(D){if(g)throw new Error("A history only accepts one active listener");return f.addEventListener(ny,b),g=D,()=>{f.removeEventListener(ny,b),g=null}},createHref(D){return i(f,D)},createURL:C,encodeLocation(D){let B=C(D);return{pathname:B.pathname,search:B.search,hash:B.hash}},push:S,replace:N,go(D){return d.go(D)}};return _}function Ab(a,i=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),Ht(s,"No window.location.(origin|href) available to create URL");let r=typeof a=="string"?a:Ul(a);return r=r.replace(/ $/,"%20"),!i&&r.startsWith("//")&&(r=s+r),new URL(r,s)}function Rg(a,i,s="/"){return Mb(a,i,s,!1)}function Mb(a,i,s,r){let f=typeof i=="string"?Ri(i):i,h=Cn(f.pathname||"/",s);if(h==null)return null;let d=zg(a);Nb(d);let y=null;for(let g=0;y==null&&g<d.length;++g){let p=Ub(h);y=Lb(d[g],p,r)}return y}function zg(a,i=[],s=[],r="",f=!1){let h=(d,y,g=f,p)=>{let v={relativePath:p===void 0?d.path||"":p,caseSensitive:d.caseSensitive===!0,childrenIndex:y,route:d};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(r)&&g)return;Ht(v.relativePath.startsWith(r),`Absolute route path "${v.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(r.length)}let b=ln([r,v.relativePath]),S=s.concat(v);d.children&&d.children.length>0&&(Ht(d.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${b}".`),zg(d.children,i,S,b,g)),!(d.path==null&&!d.index)&&i.push({path:b,score:_b(b,d.index),routesMeta:S})};return a.forEach((d,y)=>{if(d.path===""||!d.path?.includes("?"))h(d,y);else for(let g of Dg(d.path))h(d,y,!0,g)}),i}function Dg(a){let i=a.split("/");if(i.length===0)return[];let[s,...r]=i,f=s.endsWith("?"),h=s.replace(/\?$/,"");if(r.length===0)return f?[h,""]:[h];let d=Dg(r.join("/")),y=[];return y.push(...d.map(g=>g===""?h:[h,g].join("/"))),f&&y.push(...d),y.map(g=>a.startsWith("/")&&g===""?"/":g)}function Nb(a){a.sort((i,s)=>i.score!==s.score?s.score-i.score:Vb(i.routesMeta.map(r=>r.childrenIndex),s.routesMeta.map(r=>r.childrenIndex)))}var wb=/^:[\w-]+$/,Cb=3,Rb=2,zb=1,Db=10,Ob=-2,ly=a=>a==="*";function _b(a,i){let s=a.split("/"),r=s.length;return s.some(ly)&&(r+=Ob),i&&(r+=Rb),s.filter(f=>!ly(f)).reduce((f,h)=>f+(wb.test(h)?Cb:h===""?zb:Db),r)}function Vb(a,i){return a.length===i.length&&a.slice(0,-1).every((r,f)=>r===i[f])?a[a.length-1]-i[i.length-1]:0}function Lb(a,i,s=!1){let{routesMeta:r}=a,f={},h="/",d=[];for(let y=0;y<r.length;++y){let g=r[y],p=y===r.length-1,v=h==="/"?i:i.slice(h.length)||"/",b=Cr({path:g.relativePath,caseSensitive:g.caseSensitive,end:p},v),S=g.route;if(!b&&p&&s&&!r[r.length-1].route.index&&(b=Cr({path:g.relativePath,caseSensitive:g.caseSensitive,end:!1},v)),!b)return null;Object.assign(f,b.params),d.push({params:f,pathname:ln([h,b.pathname]),pathnameBase:Gb(ln([h,b.pathnameBase])),route:S}),b.pathnameBase!=="/"&&(h=ln([h,b.pathnameBase]))}return d}function Cr(a,i){typeof a=="string"&&(a={path:a,caseSensitive:!1,end:!0});let[s,r]=Bb(a.path,a.caseSensitive,a.end),f=i.match(s);if(!f)return null;let h=f[0],d=h.replace(/(.)\/+$/,"$1"),y=f.slice(1);return{params:r.reduce((p,{paramName:v,isOptional:b},S)=>{if(v==="*"){let C=y[S]||"";d=h.slice(0,h.length-C.length).replace(/(.)\/+$/,"$1")}const N=y[S];return b&&!N?p[v]=void 0:p[v]=(N||"").replace(/%2F/g,"/"),p},{}),pathname:h,pathnameBase:d,pattern:a}}function Bb(a,i=!1,s=!0){rn(a==="*"||!a.endsWith("*")||a.endsWith("/*"),`Route path "${a}" will be treated as if it were "${a.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${a.replace(/\*$/,"/*")}".`);let r=[],f="^"+a.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(d,y,g,p,v)=>{if(r.push({paramName:y,isOptional:g!=null}),g){let b=v.charAt(p+d.length);return b&&b!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return a.endsWith("*")?(r.push({paramName:"*"}),f+=a==="*"||a==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":a!==""&&a!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,i?void 0:"i"),r]}function Ub(a){try{return a.split("/").map(i=>decodeURIComponent(i).replace(/\//g,"%2F")).join("/")}catch(i){return rn(!1,`The URL path "${a}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${i}).`),a}}function Cn(a,i){if(i==="/")return a;if(!a.toLowerCase().startsWith(i.toLowerCase()))return null;let s=i.endsWith("/")?i.length-1:i.length,r=a.charAt(s);return r&&r!=="/"?null:a.slice(s)||"/"}var kb=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Hb(a,i="/"){let{pathname:s,search:r="",hash:f=""}=typeof a=="string"?Ri(a):a,h;return s?(s=s.replace(/\/\/+/g,"/"),s.startsWith("/")?h=sy(s.substring(1),"/"):h=sy(s,i)):h=i,{pathname:h,search:Yb(r),hash:Xb(f)}}function sy(a,i){let s=i.replace(/\/+$/,"").split("/");return a.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function pc(a,i,s,r){return`Cannot include a '${a}' character in a manually specified \`to.${i}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function qb(a){return a.filter((i,s)=>s===0||i.route.path&&i.route.path.length>0)}function Og(a){let i=qb(a);return i.map((s,r)=>r===i.length-1?s.pathname:s.pathnameBase)}function of(a,i,s,r=!1){let f;typeof a=="string"?f=Ri(a):(f={...a},Ht(!f.pathname||!f.pathname.includes("?"),pc("?","pathname","search",f)),Ht(!f.pathname||!f.pathname.includes("#"),pc("#","pathname","hash",f)),Ht(!f.search||!f.search.includes("#"),pc("#","search","hash",f)));let h=a===""||f.pathname==="",d=h?"/":f.pathname,y;if(d==null)y=s;else{let b=i.length-1;if(!r&&d.startsWith("..")){let S=d.split("/");for(;S[0]==="..";)S.shift(),b-=1;f.pathname=S.join("/")}y=b>=0?i[b]:"/"}let g=Hb(f,y),p=d&&d!=="/"&&d.endsWith("/"),v=(h||d===".")&&s.endsWith("/");return!g.pathname.endsWith("/")&&(p||v)&&(g.pathname+="/"),g}var ln=a=>a.join("/").replace(/\/\/+/g,"/"),Gb=a=>a.replace(/\/+$/,"").replace(/^\/*/,"/"),Yb=a=>!a||a==="?"?"":a.startsWith("?")?a:"?"+a,Xb=a=>!a||a==="#"?"":a.startsWith("#")?a:"#"+a,Kb=class{constructor(a,i,s,r=!1){this.status=a,this.statusText=i||"",this.internal=r,s instanceof Error?(this.data=s.toString(),this.error=s):this.data=s}};function Qb(a){return a!=null&&typeof a.status=="number"&&typeof a.statusText=="string"&&typeof a.internal=="boolean"&&"data"in a}function Zb(a){return a.map(i=>i.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var _g=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Vg(a,i){let s=a;if(typeof s!="string"||!kb.test(s))return{absoluteURL:void 0,isExternal:!1,to:s};let r=s,f=!1;if(_g)try{let h=new URL(window.location.href),d=s.startsWith("//")?new URL(h.protocol+s):new URL(s),y=Cn(d.pathname,i);d.origin===h.origin&&y!=null?s=y+d.search+d.hash:f=!0}catch{rn(!1,`<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:f,to:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Lg=["POST","PUT","PATCH","DELETE"];new Set(Lg);var Fb=["GET",...Lg];new Set(Fb);var zi=A.createContext(null);zi.displayName="DataRouter";var kr=A.createContext(null);kr.displayName="DataRouterState";var Pb=A.createContext(!1),Bg=A.createContext({isTransitioning:!1});Bg.displayName="ViewTransition";var Jb=A.createContext(new Map);Jb.displayName="Fetchers";var Wb=A.createContext(null);Wb.displayName="Await";var Qe=A.createContext(null);Qe.displayName="Navigation";var Xl=A.createContext(null);Xl.displayName="Location";var un=A.createContext({outlet:null,matches:[],isDataRoute:!1});un.displayName="Route";var uf=A.createContext(null);uf.displayName="RouteError";var Ug="REACT_ROUTER_ERROR",$b="REDIRECT",Ib="ROUTE_ERROR_RESPONSE";function t2(a){if(a.startsWith(`${Ug}:${$b}:{`))try{let i=JSON.parse(a.slice(28));if(typeof i=="object"&&i&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.location=="string"&&typeof i.reloadDocument=="boolean"&&typeof i.replace=="boolean")return i}catch{}}function e2(a){if(a.startsWith(`${Ug}:${Ib}:{`))try{let i=JSON.parse(a.slice(40));if(typeof i=="object"&&i&&typeof i.status=="number"&&typeof i.statusText=="string")return new Kb(i.status,i.statusText,i.data)}catch{}}function n2(a,{relative:i}={}){Ht(Kl(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:r}=A.useContext(Qe),{hash:f,pathname:h,search:d}=Ql(a,{relative:i}),y=h;return s!=="/"&&(y=h==="/"?s:ln([s,h])),r.createHref({pathname:y,search:d,hash:f})}function Kl(){return A.useContext(Xl)!=null}function zn(){return Ht(Kl(),"useLocation() may be used only in the context of a <Router> component."),A.useContext(Xl).location}var kg="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Hg(a){A.useContext(Qe).static||A.useLayoutEffect(a)}function a2(){let{isDataRoute:a}=A.useContext(un);return a?v2():i2()}function i2(){Ht(Kl(),"useNavigate() may be used only in the context of a <Router> component.");let a=A.useContext(zi),{basename:i,navigator:s}=A.useContext(Qe),{matches:r}=A.useContext(un),{pathname:f}=zn(),h=JSON.stringify(Og(r)),d=A.useRef(!1);return Hg(()=>{d.current=!0}),A.useCallback((g,p={})=>{if(rn(d.current,kg),!d.current)return;if(typeof g=="number"){s.go(g);return}let v=of(g,JSON.parse(h),f,p.relative==="path");a==null&&i!=="/"&&(v.pathname=v.pathname==="/"?i:ln([i,v.pathname])),(p.replace?s.replace:s.push)(v,p.state,p)},[i,s,h,f,a])}var l2=A.createContext(null);function s2(a){let i=A.useContext(un).outlet;return A.useMemo(()=>i&&A.createElement(l2.Provider,{value:a},i),[i,a])}function Ql(a,{relative:i}={}){let{matches:s}=A.useContext(un),{pathname:r}=zn(),f=JSON.stringify(Og(s));return A.useMemo(()=>of(a,JSON.parse(f),r,i==="path"),[a,f,r,i])}function r2(a,i){return qg(a,i)}function qg(a,i,s){Ht(Kl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=A.useContext(Qe),{matches:f}=A.useContext(un),h=f[f.length-1],d=h?h.params:{},y=h?h.pathname:"/",g=h?h.pathnameBase:"/",p=h&&h.route;{let D=p&&p.path||"";Yg(y,!p||D.endsWith("*")||D.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${D}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${D}"> to <Route path="${D==="/"?"*":`${D}/*`}">.`)}let v=zn(),b;if(i){let D=typeof i=="string"?Ri(i):i;Ht(g==="/"||D.pathname?.startsWith(g),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${g}" but pathname "${D.pathname}" was given in the \`location\` prop.`),b=D}else b=v;let S=b.pathname||"/",N=S;if(g!=="/"){let D=g.replace(/^\//,"").split("/");N="/"+S.replace(/^\//,"").split("/").slice(D.length).join("/")}let C=Rg(a,{pathname:N});rn(p||C!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),rn(C==null||C[C.length-1].route.element!==void 0||C[C.length-1].route.Component!==void 0||C[C.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=d2(C&&C.map(D=>Object.assign({},D,{params:Object.assign({},d,D.params),pathname:ln([g,r.encodeLocation?r.encodeLocation(D.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:D.pathname]),pathnameBase:D.pathnameBase==="/"?g:ln([g,r.encodeLocation?r.encodeLocation(D.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:D.pathnameBase])})),f,s);return i&&_?A.createElement(Xl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,...b},navigationType:"POP"}},_):_}function o2(){let a=g2(),i=Qb(a)?`${a.status} ${a.statusText}`:a instanceof Error?a.message:JSON.stringify(a),s=a instanceof Error?a.stack:null,r="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:r},h={padding:"2px 4px",backgroundColor:r},d=null;return console.error("Error handled by React Router default ErrorBoundary:",a),d=A.createElement(A.Fragment,null,A.createElement("p",null,"💿 Hey developer 👋"),A.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",A.createElement("code",{style:h},"ErrorBoundary")," or"," ",A.createElement("code",{style:h},"errorElement")," prop on your route.")),A.createElement(A.Fragment,null,A.createElement("h2",null,"Unexpected Application Error!"),A.createElement("h3",{style:{fontStyle:"italic"}},i),s?A.createElement("pre",{style:f},s):null,d)}var u2=A.createElement(o2,null),Gg=class extends A.Component{constructor(a){super(a),this.state={location:a.location,revalidation:a.revalidation,error:a.error}}static getDerivedStateFromError(a){return{error:a}}static getDerivedStateFromProps(a,i){return i.location!==a.location||i.revalidation!=="idle"&&a.revalidation==="idle"?{error:a.error,location:a.location,revalidation:a.revalidation}:{error:a.error!==void 0?a.error:i.error,location:i.location,revalidation:a.revalidation||i.revalidation}}componentDidCatch(a,i){this.props.onError?this.props.onError(a,i):console.error("React Router caught the following error during render",a)}render(){let a=this.state.error;if(this.context&&typeof a=="object"&&a&&"digest"in a&&typeof a.digest=="string"){const s=e2(a.digest);s&&(a=s)}let i=a!==void 0?A.createElement(un.Provider,{value:this.props.routeContext},A.createElement(uf.Provider,{value:a,children:this.props.component})):this.props.children;return this.context?A.createElement(c2,{error:a},i):i}};Gg.contextType=Pb;var yc=new WeakMap;function c2({children:a,error:i}){let{basename:s}=A.useContext(Qe);if(typeof i=="object"&&i&&"digest"in i&&typeof i.digest=="string"){let r=t2(i.digest);if(r){let f=yc.get(i);if(f)throw f;let h=Vg(r.location,s);if(_g&&!yc.get(i))if(h.isExternal||r.reloadDocument)window.location.href=h.absoluteURL||h.to;else{const d=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(h.to,{replace:r.replace}));throw yc.set(i,d),d}return A.createElement("meta",{httpEquiv:"refresh",content:`0;url=${h.absoluteURL||h.to}`})}}return a}function f2({routeContext:a,match:i,children:s}){let r=A.useContext(zi);return r&&r.static&&r.staticContext&&(i.route.errorElement||i.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=i.route.id),A.createElement(un.Provider,{value:a},s)}function d2(a,i=[],s){let r=s?.state;if(a==null){if(!r)return null;if(r.errors)a=r.matches;else if(i.length===0&&!r.initialized&&r.matches.length>0)a=r.matches;else return null}let f=a,h=r?.errors;if(h!=null){let v=f.findIndex(b=>b.route.id&&h?.[b.route.id]!==void 0);Ht(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),f=f.slice(0,Math.min(f.length,v+1))}let d=!1,y=-1;if(s&&r){d=r.renderFallback;for(let v=0;v<f.length;v++){let b=f[v];if((b.route.HydrateFallback||b.route.hydrateFallbackElement)&&(y=v),b.route.id){let{loaderData:S,errors:N}=r,C=b.route.loader&&!S.hasOwnProperty(b.route.id)&&(!N||N[b.route.id]===void 0);if(b.route.lazy||C){s.isStatic&&(d=!0),y>=0?f=f.slice(0,y+1):f=[f[0]];break}}}}let g=s?.onError,p=r&&g?(v,b)=>{g(v,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:Zb(r.matches),errorInfo:b})}:void 0;return f.reduceRight((v,b,S)=>{let N,C=!1,_=null,D=null;r&&(N=h&&b.route.id?h[b.route.id]:void 0,_=b.route.errorElement||u2,d&&(y<0&&S===0?(Yg("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),C=!0,D=null):y===S&&(C=!0,D=b.route.hydrateFallbackElement||null)));let B=i.concat(f.slice(0,S+1)),G=()=>{let k;return N?k=_:C?k=D:b.route.Component?k=A.createElement(b.route.Component,null):b.route.element?k=b.route.element:k=v,A.createElement(f2,{match:b,routeContext:{outlet:v,matches:B,isDataRoute:r!=null},children:k})};return r&&(b.route.ErrorBoundary||b.route.errorElement||S===0)?A.createElement(Gg,{location:r.location,revalidation:r.revalidation,component:_,error:N,children:G(),routeContext:{outlet:null,matches:B,isDataRoute:!0},onError:p}):G()},null)}function cf(a){return`${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function h2(a){let i=A.useContext(zi);return Ht(i,cf(a)),i}function m2(a){let i=A.useContext(kr);return Ht(i,cf(a)),i}function p2(a){let i=A.useContext(un);return Ht(i,cf(a)),i}function ff(a){let i=p2(a),s=i.matches[i.matches.length-1];return Ht(s.route.id,`${a} can only be used on routes that contain a unique "id"`),s.route.id}function y2(){return ff("useRouteId")}function g2(){let a=A.useContext(uf),i=m2("useRouteError"),s=ff("useRouteError");return a!==void 0?a:i.errors?.[s]}function v2(){let{router:a}=h2("useNavigate"),i=ff("useNavigate"),s=A.useRef(!1);return Hg(()=>{s.current=!0}),A.useCallback(async(f,h={})=>{rn(s.current,kg),s.current&&(typeof f=="number"?await a.navigate(f):await a.navigate(f,{fromRouteId:i,...h}))},[a,i])}var ry={};function Yg(a,i,s){!i&&!ry[a]&&(ry[a]=!0,rn(!1,s))}A.memo(x2);function x2({routes:a,future:i,state:s,isStatic:r,onError:f}){return qg(a,void 0,{state:s,isStatic:r,onError:f})}function b2(a){return s2(a.context)}function wn(a){Ht(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function S2({basename:a="/",children:i=null,location:s,navigationType:r="POP",navigator:f,static:h=!1,unstable_useTransitions:d}){Ht(!Kl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let y=a.replace(/^\/*/,"/"),g=A.useMemo(()=>({basename:y,navigator:f,static:h,unstable_useTransitions:d,future:{}}),[y,f,h,d]);typeof s=="string"&&(s=Ri(s));let{pathname:p="/",search:v="",hash:b="",state:S=null,key:N="default",unstable_mask:C}=s,_=A.useMemo(()=>{let D=Cn(p,y);return D==null?null:{location:{pathname:D,search:v,hash:b,state:S,key:N,unstable_mask:C},navigationType:r}},[y,p,v,b,S,N,r,C]);return rn(_!=null,`<Router basename="${y}"> is not able to match the URL "${p}${v}${b}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:A.createElement(Qe.Provider,{value:g},A.createElement(Xl.Provider,{children:i,value:_}))}function j2({children:a,location:i}){return r2(Vc(a),i)}function Vc(a,i=[]){let s=[];return A.Children.forEach(a,(r,f)=>{if(!A.isValidElement(r))return;let h=[...i,f];if(r.type===A.Fragment){s.push.apply(s,Vc(r.props.children,h));return}Ht(r.type===wn,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ht(!r.props.index||!r.props.children,"An index route cannot have child routes.");let d={id:r.props.id||h.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(d.children=Vc(r.props.children,h)),s.push(d)}),s}var br="get",Sr="application/x-www-form-urlencoded";function Hr(a){return typeof HTMLElement<"u"&&a instanceof HTMLElement}function T2(a){return Hr(a)&&a.tagName.toLowerCase()==="button"}function E2(a){return Hr(a)&&a.tagName.toLowerCase()==="form"}function A2(a){return Hr(a)&&a.tagName.toLowerCase()==="input"}function M2(a){return!!(a.metaKey||a.altKey||a.ctrlKey||a.shiftKey)}function N2(a,i){return a.button===0&&(!i||i==="_self")&&!M2(a)}var pr=null;function w2(){if(pr===null)try{new FormData(document.createElement("form"),0),pr=!1}catch{pr=!0}return pr}var C2=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function gc(a){return a!=null&&!C2.has(a)?(rn(!1,`"${a}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Sr}"`),null):a}function R2(a,i){let s,r,f,h,d;if(E2(a)){let y=a.getAttribute("action");r=y?Cn(y,i):null,s=a.getAttribute("method")||br,f=gc(a.getAttribute("enctype"))||Sr,h=new FormData(a)}else if(T2(a)||A2(a)&&(a.type==="submit"||a.type==="image")){let y=a.form;if(y==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let g=a.getAttribute("formaction")||y.getAttribute("action");if(r=g?Cn(g,i):null,s=a.getAttribute("formmethod")||y.getAttribute("method")||br,f=gc(a.getAttribute("formenctype"))||gc(y.getAttribute("enctype"))||Sr,h=new FormData(y,a),!w2()){let{name:p,type:v,value:b}=a;if(v==="image"){let S=p?`${p}.`:"";h.append(`${S}x`,"0"),h.append(`${S}y`,"0")}else p&&h.append(p,b)}}else{if(Hr(a))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=br,r=null,f=Sr,d=a}return h&&f==="text/plain"&&(d=h,h=void 0),{action:r,method:s.toLowerCase(),encType:f,formData:h,body:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function df(a,i){if(a===!1||a===null||typeof a>"u")throw new Error(i)}function z2(a,i,s,r){let f=typeof a=="string"?new URL(a,typeof window>"u"?"server://singlefetch/":window.location.origin):a;return s?f.pathname.endsWith("/")?f.pathname=`${f.pathname}_.${r}`:f.pathname=`${f.pathname}.${r}`:f.pathname==="/"?f.pathname=`_root.${r}`:i&&Cn(f.pathname,i)==="/"?f.pathname=`${i.replace(/\/$/,"")}/_root.${r}`:f.pathname=`${f.pathname.replace(/\/$/,"")}.${r}`,f}async function D2(a,i){if(a.id in i)return i[a.id];try{let s=await import(a.module);return i[a.id]=s,s}catch(s){return console.error(`Error loading route module \`${a.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function O2(a){return a==null?!1:a.href==null?a.rel==="preload"&&typeof a.imageSrcSet=="string"&&typeof a.imageSizes=="string":typeof a.rel=="string"&&typeof a.href=="string"}async function _2(a,i,s){let r=await Promise.all(a.map(async f=>{let h=i.routes[f.route.id];if(h){let d=await D2(h,s);return d.links?d.links():[]}return[]}));return U2(r.flat(1).filter(O2).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function oy(a,i,s,r,f,h){let d=(g,p)=>s[p]?g.route.id!==s[p].route.id:!0,y=(g,p)=>s[p].pathname!==g.pathname||s[p].route.path?.endsWith("*")&&s[p].params["*"]!==g.params["*"];return h==="assets"?i.filter((g,p)=>d(g,p)||y(g,p)):h==="data"?i.filter((g,p)=>{let v=r.routes[g.route.id];if(!v||!v.hasLoader)return!1;if(d(g,p)||y(g,p))return!0;if(g.route.shouldRevalidate){let b=g.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(a,window.origin),nextParams:g.params,defaultShouldRevalidate:!0});if(typeof b=="boolean")return b}return!0}):[]}function V2(a,i,{includeHydrateFallback:s}={}){return L2(a.map(r=>{let f=i.routes[r.route.id];if(!f)return[];let h=[f.module];return f.clientActionModule&&(h=h.concat(f.clientActionModule)),f.clientLoaderModule&&(h=h.concat(f.clientLoaderModule)),s&&f.hydrateFallbackModule&&(h=h.concat(f.hydrateFallbackModule)),f.imports&&(h=h.concat(f.imports)),h}).flat(1))}function L2(a){return[...new Set(a)]}function B2(a){let i={},s=Object.keys(a).sort();for(let r of s)i[r]=a[r];return i}function U2(a,i){let s=new Set;return new Set(i),a.reduce((r,f)=>{let h=JSON.stringify(B2(f));return s.has(h)||(s.add(h),r.push({key:h,link:f})),r},[])}function Xg(){let a=A.useContext(zi);return df(a,"You must render this element inside a <DataRouterContext.Provider> element"),a}function k2(){let a=A.useContext(kr);return df(a,"You must render this element inside a <DataRouterStateContext.Provider> element"),a}var hf=A.createContext(void 0);hf.displayName="FrameworkContext";function Kg(){let a=A.useContext(hf);return df(a,"You must render this element inside a <HydratedRouter> element"),a}function H2(a,i){let s=A.useContext(hf),[r,f]=A.useState(!1),[h,d]=A.useState(!1),{onFocus:y,onBlur:g,onMouseEnter:p,onMouseLeave:v,onTouchStart:b}=i,S=A.useRef(null);A.useEffect(()=>{if(a==="render"&&d(!0),a==="viewport"){let _=B=>{B.forEach(G=>{d(G.isIntersecting)})},D=new IntersectionObserver(_,{threshold:.5});return S.current&&D.observe(S.current),()=>{D.disconnect()}}},[a]),A.useEffect(()=>{if(r){let _=setTimeout(()=>{d(!0)},100);return()=>{clearTimeout(_)}}},[r]);let N=()=>{f(!0)},C=()=>{f(!1),d(!1)};return s?a!=="intent"?[h,S,{}]:[h,S,{onFocus:Rl(y,N),onBlur:Rl(g,C),onMouseEnter:Rl(p,N),onMouseLeave:Rl(v,C),onTouchStart:Rl(b,N)}]:[!1,S,{}]}function Rl(a,i){return s=>{a&&a(s),s.defaultPrevented||i(s)}}function q2({page:a,...i}){let{router:s}=Xg(),r=A.useMemo(()=>Rg(s.routes,a,s.basename),[s.routes,a,s.basename]);return r?A.createElement(Y2,{page:a,matches:r,...i}):null}function G2(a){let{manifest:i,routeModules:s}=Kg(),[r,f]=A.useState([]);return A.useEffect(()=>{let h=!1;return _2(a,i,s).then(d=>{h||f(d)}),()=>{h=!0}},[a,i,s]),r}function Y2({page:a,matches:i,...s}){let r=zn(),{future:f,manifest:h,routeModules:d}=Kg(),{basename:y}=Xg(),{loaderData:g,matches:p}=k2(),v=A.useMemo(()=>oy(a,i,p,h,r,"data"),[a,i,p,h,r]),b=A.useMemo(()=>oy(a,i,p,h,r,"assets"),[a,i,p,h,r]),S=A.useMemo(()=>{if(a===r.pathname+r.search+r.hash)return[];let _=new Set,D=!1;if(i.forEach(G=>{let k=h.routes[G.route.id];!k||!k.hasLoader||(!v.some(Y=>Y.route.id===G.route.id)&&G.route.id in g&&d[G.route.id]?.shouldRevalidate||k.hasClientLoader?D=!0:_.add(G.route.id))}),_.size===0)return[];let B=z2(a,y,f.unstable_trailingSlashAwareDataRequests,"data");return D&&_.size>0&&B.searchParams.set("_routes",i.filter(G=>_.has(G.route.id)).map(G=>G.route.id).join(",")),[B.pathname+B.search]},[y,f.unstable_trailingSlashAwareDataRequests,g,r,h,v,i,a,d]),N=A.useMemo(()=>V2(b,h),[b,h]),C=G2(b);return A.createElement(A.Fragment,null,S.map(_=>A.createElement("link",{key:_,rel:"prefetch",as:"fetch",href:_,...s})),N.map(_=>A.createElement("link",{key:_,rel:"modulepreload",href:_,...s})),C.map(({key:_,link:D})=>A.createElement("link",{key:_,nonce:s.nonce,...D,crossOrigin:D.crossOrigin??s.crossOrigin})))}function X2(...a){return i=>{a.forEach(s=>{typeof s=="function"?s(i):s!=null&&(s.current=i)})}}var K2=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{K2&&(window.__reactRouterVersion="7.13.1")}catch{}function Q2({basename:a,children:i,unstable_useTransitions:s,window:r}){let f=A.useRef();f.current==null&&(f.current=jb({window:r,v5Compat:!0}));let h=f.current,[d,y]=A.useState({action:h.action,location:h.location}),g=A.useCallback(p=>{s===!1?y(p):A.startTransition(()=>y(p))},[s]);return A.useLayoutEffect(()=>h.listen(g),[h,g]),A.createElement(S2,{basename:a,children:i,location:d.location,navigationType:d.action,navigator:h,unstable_useTransitions:s})}var Qg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ai=A.forwardRef(function({onClick:i,discover:s="render",prefetch:r="none",relative:f,reloadDocument:h,replace:d,unstable_mask:y,state:g,target:p,to:v,preventScrollReset:b,viewTransition:S,unstable_defaultShouldRevalidate:N,...C},_){let{basename:D,navigator:B,unstable_useTransitions:G}=A.useContext(Qe),k=typeof v=="string"&&Qg.test(v),Y=Vg(v,D);v=Y.to;let Q=n2(v,{relative:f}),lt=zn(),W=null;if(y){let Tt=of(y,[],lt.unstable_mask?lt.unstable_mask.pathname:"/",!0);D!=="/"&&(Tt.pathname=Tt.pathname==="/"?D:ln([D,Tt.pathname])),W=B.createHref(Tt)}let[tt,gt,nt]=H2(r,C),vt=J2(v,{replace:d,unstable_mask:y,state:g,target:p,preventScrollReset:b,relative:f,viewTransition:S,unstable_defaultShouldRevalidate:N,unstable_useTransitions:G});function St(Tt){i&&i(Tt),Tt.defaultPrevented||vt(Tt)}let ee=!(Y.isExternal||h),Bt=A.createElement("a",{...C,...nt,href:(ee?W:void 0)||Y.absoluteURL||Q,onClick:ee?St:i,ref:X2(_,gt),target:p,"data-discover":!k&&s==="render"?"true":void 0});return tt&&!k?A.createElement(A.Fragment,null,Bt,A.createElement(q2,{page:Q})):Bt});Ai.displayName="Link";var Z2=A.forwardRef(function({"aria-current":i="page",caseSensitive:s=!1,className:r="",end:f=!1,style:h,to:d,viewTransition:y,children:g,...p},v){let b=Ql(d,{relative:p.relative}),S=zn(),N=A.useContext(kr),{navigator:C,basename:_}=A.useContext(Qe),D=N!=null&&eS(b)&&y===!0,B=C.encodeLocation?C.encodeLocation(b).pathname:b.pathname,G=S.pathname,k=N&&N.navigation&&N.navigation.location?N.navigation.location.pathname:null;s||(G=G.toLowerCase(),k=k?k.toLowerCase():null,B=B.toLowerCase()),k&&_&&(k=Cn(k,_)||k);const Y=B!=="/"&&B.endsWith("/")?B.length-1:B.length;let Q=G===B||!f&&G.startsWith(B)&&G.charAt(Y)==="/",lt=k!=null&&(k===B||!f&&k.startsWith(B)&&k.charAt(B.length)==="/"),W={isActive:Q,isPending:lt,isTransitioning:D},tt=Q?i:void 0,gt;typeof r=="function"?gt=r(W):gt=[r,Q?"active":null,lt?"pending":null,D?"transitioning":null].filter(Boolean).join(" ");let nt=typeof h=="function"?h(W):h;return A.createElement(Ai,{...p,"aria-current":tt,className:gt,ref:v,style:nt,to:d,viewTransition:y},typeof g=="function"?g(W):g)});Z2.displayName="NavLink";var F2=A.forwardRef(({discover:a="render",fetcherKey:i,navigate:s,reloadDocument:r,replace:f,state:h,method:d=br,action:y,onSubmit:g,relative:p,preventScrollReset:v,viewTransition:b,unstable_defaultShouldRevalidate:S,...N},C)=>{let{unstable_useTransitions:_}=A.useContext(Qe),D=I2(),B=tS(y,{relative:p}),G=d.toLowerCase()==="get"?"get":"post",k=typeof y=="string"&&Qg.test(y),Y=Q=>{if(g&&g(Q),Q.defaultPrevented)return;Q.preventDefault();let lt=Q.nativeEvent.submitter,W=lt?.getAttribute("formmethod")||d,tt=()=>D(lt||Q.currentTarget,{fetcherKey:i,method:W,navigate:s,replace:f,state:h,relative:p,preventScrollReset:v,viewTransition:b,unstable_defaultShouldRevalidate:S});_&&s!==!1?A.startTransition(()=>tt()):tt()};return A.createElement("form",{ref:C,method:G,action:B,onSubmit:r?g:Y,...N,"data-discover":!k&&a==="render"?"true":void 0})});F2.displayName="Form";function P2(a){return`${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Zg(a){let i=A.useContext(zi);return Ht(i,P2(a)),i}function J2(a,{target:i,replace:s,unstable_mask:r,state:f,preventScrollReset:h,relative:d,viewTransition:y,unstable_defaultShouldRevalidate:g,unstable_useTransitions:p}={}){let v=a2(),b=zn(),S=Ql(a,{relative:d});return A.useCallback(N=>{if(N2(N,i)){N.preventDefault();let C=s!==void 0?s:Ul(b)===Ul(S),_=()=>v(a,{replace:C,unstable_mask:r,state:f,preventScrollReset:h,relative:d,viewTransition:y,unstable_defaultShouldRevalidate:g});p?A.startTransition(()=>_()):_()}},[b,v,S,s,r,f,i,a,h,d,y,g,p])}var W2=0,$2=()=>`__${String(++W2)}__`;function I2(){let{router:a}=Zg("useSubmit"),{basename:i}=A.useContext(Qe),s=y2(),r=a.fetch,f=a.navigate;return A.useCallback(async(h,d={})=>{let{action:y,method:g,encType:p,formData:v,body:b}=R2(h,i);if(d.navigate===!1){let S=d.fetcherKey||$2();await r(S,s,d.action||y,{unstable_defaultShouldRevalidate:d.unstable_defaultShouldRevalidate,preventScrollReset:d.preventScrollReset,formData:v,body:b,formMethod:d.method||g,formEncType:d.encType||p,flushSync:d.flushSync})}else await f(d.action||y,{unstable_defaultShouldRevalidate:d.unstable_defaultShouldRevalidate,preventScrollReset:d.preventScrollReset,formData:v,body:b,formMethod:d.method||g,formEncType:d.encType||p,replace:d.replace,state:d.state,fromRouteId:s,flushSync:d.flushSync,viewTransition:d.viewTransition})},[r,f,i,s])}function tS(a,{relative:i}={}){let{basename:s}=A.useContext(Qe),r=A.useContext(un);Ht(r,"useFormAction must be used inside a RouteContext");let[f]=r.matches.slice(-1),h={...Ql(a||".",{relative:i})},d=zn();if(a==null){h.search=d.search;let y=new URLSearchParams(h.search),g=y.getAll("index");if(g.some(v=>v==="")){y.delete("index"),g.filter(b=>b).forEach(b=>y.append("index",b));let v=y.toString();h.search=v?`?${v}`:""}}return(!a||a===".")&&f.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(h.pathname=h.pathname==="/"?s:ln([s,h.pathname])),Ul(h)}function eS(a,{relative:i}={}){let s=A.useContext(Bg);Ht(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Zg("useViewTransitionState"),f=Ql(a,{relative:i});if(!s.isTransitioning)return!1;let h=Cn(s.currentLocation.pathname,r)||s.currentLocation.pathname,d=Cn(s.nextLocation.pathname,r)||s.nextLocation.pathname;return Cr(f.pathname,d)!=null||Cr(f.pathname,h)!=null}const Fg=A.createContext({});function nS(a){const i=A.useRef(null);return i.current===null&&(i.current=a()),i.current}const aS=typeof window<"u",iS=aS?A.useLayoutEffect:A.useEffect,mf=A.createContext(null);function pf(a,i){a.indexOf(i)===-1&&a.push(i)}function Rr(a,i){const s=a.indexOf(i);s>-1&&a.splice(s,1)}const on=(a,i,s)=>s>i?i:s<a?a:s;let yf=()=>{};const Rn={},Pg=a=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a);function Jg(a){return typeof a=="object"&&a!==null}const Wg=a=>/^0[^.\s]+$/u.test(a);function $g(a){let i;return()=>(i===void 0&&(i=a()),i)}const Ke=a=>a,lS=(a,i)=>s=>i(a(s)),Zl=(...a)=>a.reduce(lS),kl=(a,i,s)=>{const r=i-a;return r===0?1:(s-a)/r};class gf{constructor(){this.subscriptions=[]}add(i){return pf(this.subscriptions,i),()=>Rr(this.subscriptions,i)}notify(i,s,r){const f=this.subscriptions.length;if(f)if(f===1)this.subscriptions[0](i,s,r);else for(let h=0;h<f;h++){const d=this.subscriptions[h];d&&d(i,s,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Oe=a=>a*1e3,Xe=a=>a/1e3;function Ig(a,i){return i?a*(1e3/i):0}const t0=(a,i,s)=>(((1-3*s+3*i)*a+(3*s-6*i))*a+3*i)*a,sS=1e-7,rS=12;function oS(a,i,s,r,f){let h,d,y=0;do d=i+(s-i)/2,h=t0(d,r,f)-a,h>0?s=d:i=d;while(Math.abs(h)>sS&&++y<rS);return d}function Fl(a,i,s,r){if(a===i&&s===r)return Ke;const f=h=>oS(h,0,1,a,s);return h=>h===0||h===1?h:t0(f(h),i,r)}const e0=a=>i=>i<=.5?a(2*i)/2:(2-a(2*(1-i)))/2,n0=a=>i=>1-a(1-i),a0=Fl(.33,1.53,.69,.99),vf=n0(a0),i0=e0(vf),l0=a=>(a*=2)<1?.5*vf(a):.5*(2-Math.pow(2,-10*(a-1))),xf=a=>1-Math.sin(Math.acos(a)),s0=n0(xf),r0=e0(xf),uS=Fl(.42,0,1,1),cS=Fl(0,0,.58,1),o0=Fl(.42,0,.58,1),fS=a=>Array.isArray(a)&&typeof a[0]!="number",u0=a=>Array.isArray(a)&&typeof a[0]=="number",dS={linear:Ke,easeIn:uS,easeInOut:o0,easeOut:cS,circIn:xf,circInOut:r0,circOut:s0,backIn:vf,backInOut:i0,backOut:a0,anticipate:l0},hS=a=>typeof a=="string",uy=a=>{if(u0(a)){yf(a.length===4);const[i,s,r,f]=a;return Fl(i,s,r,f)}else if(hS(a))return dS[a];return a},yr=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function mS(a,i){let s=new Set,r=new Set,f=!1,h=!1;const d=new WeakSet;let y={delta:0,timestamp:0,isProcessing:!1};function g(v){d.has(v)&&(p.schedule(v),a()),v(y)}const p={schedule:(v,b=!1,S=!1)=>{const C=S&&f?s:r;return b&&d.add(v),C.has(v)||C.add(v),v},cancel:v=>{r.delete(v),d.delete(v)},process:v=>{if(y=v,f){h=!0;return}f=!0,[s,r]=[r,s],s.forEach(g),s.clear(),f=!1,h&&(h=!1,p.process(v))}};return p}const pS=40;function c0(a,i){let s=!1,r=!0;const f={delta:0,timestamp:0,isProcessing:!1},h=()=>s=!0,d=yr.reduce((k,Y)=>(k[Y]=mS(h),k),{}),{setup:y,read:g,resolveKeyframes:p,preUpdate:v,update:b,preRender:S,render:N,postRender:C}=d,_=()=>{const k=Rn.useManualTiming?f.timestamp:performance.now();s=!1,Rn.useManualTiming||(f.delta=r?1e3/60:Math.max(Math.min(k-f.timestamp,pS),1)),f.timestamp=k,f.isProcessing=!0,y.process(f),g.process(f),p.process(f),v.process(f),b.process(f),S.process(f),N.process(f),C.process(f),f.isProcessing=!1,s&&i&&(r=!1,a(_))},D=()=>{s=!0,r=!0,f.isProcessing||a(_)};return{schedule:yr.reduce((k,Y)=>{const Q=d[Y];return k[Y]=(lt,W=!1,tt=!1)=>(s||D(),Q.schedule(lt,W,tt)),k},{}),cancel:k=>{for(let Y=0;Y<yr.length;Y++)d[yr[Y]].cancel(k)},state:f,steps:d}}const{schedule:zt,cancel:sa,state:ue,steps:vc}=c0(typeof requestAnimationFrame<"u"?requestAnimationFrame:Ke,!0);let jr;function yS(){jr=void 0}const me={now:()=>(jr===void 0&&me.set(ue.isProcessing||Rn.useManualTiming?ue.timestamp:performance.now()),jr),set:a=>{jr=a,queueMicrotask(yS)}},f0=a=>i=>typeof i=="string"&&i.startsWith(a),d0=f0("--"),gS=f0("var(--"),bf=a=>gS(a)?vS.test(a.split("/*")[0].trim()):!1,vS=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function cy(a){return typeof a!="string"?!1:a.split("/*")[0].includes("var(--")}const Di={test:a=>typeof a=="number",parse:parseFloat,transform:a=>a},Hl={...Di,transform:a=>on(0,1,a)},gr={...Di,default:1},Ol=a=>Math.round(a*1e5)/1e5,Sf=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function xS(a){return a==null}const bS=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,jf=(a,i)=>s=>!!(typeof s=="string"&&bS.test(s)&&s.startsWith(a)||i&&!xS(s)&&Object.prototype.hasOwnProperty.call(s,i)),h0=(a,i,s)=>r=>{if(typeof r!="string")return r;const[f,h,d,y]=r.match(Sf);return{[a]:parseFloat(f),[i]:parseFloat(h),[s]:parseFloat(d),alpha:y!==void 0?parseFloat(y):1}},SS=a=>on(0,255,a),xc={...Di,transform:a=>Math.round(SS(a))},Ca={test:jf("rgb","red"),parse:h0("red","green","blue"),transform:({red:a,green:i,blue:s,alpha:r=1})=>"rgba("+xc.transform(a)+", "+xc.transform(i)+", "+xc.transform(s)+", "+Ol(Hl.transform(r))+")"};function jS(a){let i="",s="",r="",f="";return a.length>5?(i=a.substring(1,3),s=a.substring(3,5),r=a.substring(5,7),f=a.substring(7,9)):(i=a.substring(1,2),s=a.substring(2,3),r=a.substring(3,4),f=a.substring(4,5),i+=i,s+=s,r+=r,f+=f),{red:parseInt(i,16),green:parseInt(s,16),blue:parseInt(r,16),alpha:f?parseInt(f,16)/255:1}}const Lc={test:jf("#"),parse:jS,transform:Ca.transform},Pl=a=>({test:i=>typeof i=="string"&&i.endsWith(a)&&i.split(" ").length===1,parse:parseFloat,transform:i=>`${i}${a}`}),aa=Pl("deg"),sn=Pl("%"),P=Pl("px"),TS=Pl("vh"),ES=Pl("vw"),fy={...sn,parse:a=>sn.parse(a)/100,transform:a=>sn.transform(a*100)},xi={test:jf("hsl","hue"),parse:h0("hue","saturation","lightness"),transform:({hue:a,saturation:i,lightness:s,alpha:r=1})=>"hsla("+Math.round(a)+", "+sn.transform(Ol(i))+", "+sn.transform(Ol(s))+", "+Ol(Hl.transform(r))+")"},$t={test:a=>Ca.test(a)||Lc.test(a)||xi.test(a),parse:a=>Ca.test(a)?Ca.parse(a):xi.test(a)?xi.parse(a):Lc.parse(a),transform:a=>typeof a=="string"?a:a.hasOwnProperty("red")?Ca.transform(a):xi.transform(a),getAnimatableNone:a=>{const i=$t.parse(a);return i.alpha=0,$t.transform(i)}},AS=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function MS(a){return isNaN(a)&&typeof a=="string"&&(a.match(Sf)?.length||0)+(a.match(AS)?.length||0)>0}const m0="number",p0="color",NS="var",wS="var(",dy="${}",CS=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function wi(a){const i=a.toString(),s=[],r={color:[],number:[],var:[]},f=[];let h=0;const y=i.replace(CS,g=>($t.test(g)?(r.color.push(h),f.push(p0),s.push($t.parse(g))):g.startsWith(wS)?(r.var.push(h),f.push(NS),s.push(g)):(r.number.push(h),f.push(m0),s.push(parseFloat(g))),++h,dy)).split(dy);return{values:s,split:y,indexes:r,types:f}}function RS(a){return wi(a).values}function y0({split:a,types:i}){const s=a.length;return r=>{let f="";for(let h=0;h<s;h++)if(f+=a[h],r[h]!==void 0){const d=i[h];d===m0?f+=Ol(r[h]):d===p0?f+=$t.transform(r[h]):f+=r[h]}return f}}function zS(a){return y0(wi(a))}const DS=a=>typeof a=="number"?0:$t.test(a)?$t.getAnimatableNone(a):a,OS=(a,i)=>typeof a=="number"?i?.trim().endsWith("/")?a:0:DS(a);function _S(a){const i=wi(a);return y0(i)(i.values.map((r,f)=>OS(r,i.split[f])))}const $e={test:MS,parse:RS,createTransformer:zS,getAnimatableNone:_S};function bc(a,i,s){return s<0&&(s+=1),s>1&&(s-=1),s<1/6?a+(i-a)*6*s:s<1/2?i:s<2/3?a+(i-a)*(2/3-s)*6:a}function VS({hue:a,saturation:i,lightness:s,alpha:r}){a/=360,i/=100,s/=100;let f=0,h=0,d=0;if(!i)f=h=d=s;else{const y=s<.5?s*(1+i):s+i-s*i,g=2*s-y;f=bc(g,y,a+1/3),h=bc(g,y,a),d=bc(g,y,a-1/3)}return{red:Math.round(f*255),green:Math.round(h*255),blue:Math.round(d*255),alpha:r}}function zr(a,i){return s=>s>0?i:a}const kt=(a,i,s)=>a+(i-a)*s,Sc=(a,i,s)=>{const r=a*a,f=s*(i*i-r)+r;return f<0?0:Math.sqrt(f)},LS=[Lc,Ca,xi],BS=a=>LS.find(i=>i.test(a));function hy(a){const i=BS(a);if(!i)return!1;let s=i.parse(a);return i===xi&&(s=VS(s)),s}const my=(a,i)=>{const s=hy(a),r=hy(i);if(!s||!r)return zr(a,i);const f={...s};return h=>(f.red=Sc(s.red,r.red,h),f.green=Sc(s.green,r.green,h),f.blue=Sc(s.blue,r.blue,h),f.alpha=kt(s.alpha,r.alpha,h),Ca.transform(f))},Bc=new Set(["none","hidden"]);function US(a,i){return Bc.has(a)?s=>s<=0?a:i:s=>s>=1?i:a}function kS(a,i){return s=>kt(a,i,s)}function Tf(a){return typeof a=="number"?kS:typeof a=="string"?bf(a)?zr:$t.test(a)?my:GS:Array.isArray(a)?g0:typeof a=="object"?$t.test(a)?my:HS:zr}function g0(a,i){const s=[...a],r=s.length,f=a.map((h,d)=>Tf(h)(h,i[d]));return h=>{for(let d=0;d<r;d++)s[d]=f[d](h);return s}}function HS(a,i){const s={...a,...i},r={};for(const f in s)a[f]!==void 0&&i[f]!==void 0&&(r[f]=Tf(a[f])(a[f],i[f]));return f=>{for(const h in r)s[h]=r[h](f);return s}}function qS(a,i){const s=[],r={color:0,var:0,number:0};for(let f=0;f<i.values.length;f++){const h=i.types[f],d=a.indexes[h][r[h]],y=a.values[d]??0;s[f]=y,r[h]++}return s}const GS=(a,i)=>{const s=$e.createTransformer(i),r=wi(a),f=wi(i);return r.indexes.var.length===f.indexes.var.length&&r.indexes.color.length===f.indexes.color.length&&r.indexes.number.length>=f.indexes.number.length?Bc.has(a)&&!f.values.length||Bc.has(i)&&!r.values.length?US(a,i):Zl(g0(qS(r,f),f.values),s):zr(a,i)};function v0(a,i,s){return typeof a=="number"&&typeof i=="number"&&typeof s=="number"?kt(a,i,s):Tf(a)(a,i)}const YS=a=>{const i=({timestamp:s})=>a(s);return{start:(s=!0)=>zt.update(i,s),stop:()=>sa(i),now:()=>ue.isProcessing?ue.timestamp:me.now()}},x0=(a,i,s=10)=>{let r="";const f=Math.max(Math.round(i/s),2);for(let h=0;h<f;h++)r+=Math.round(a(h/(f-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`},Dr=2e4;function Ef(a){let i=0;const s=50;let r=a.next(i);for(;!r.done&&i<Dr;)i+=s,r=a.next(i);return i>=Dr?1/0:i}function XS(a,i=100,s){const r=s({...a,keyframes:[0,i]}),f=Math.min(Ef(r),Dr);return{type:"keyframes",ease:h=>r.next(f*h).value/i,duration:Xe(f)}}const Yt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Uc(a,i){return a*Math.sqrt(1-i*i)}const KS=12;function QS(a,i,s){let r=s;for(let f=1;f<KS;f++)r=r-a(r)/i(r);return r}const jc=.001;function ZS({duration:a=Yt.duration,bounce:i=Yt.bounce,velocity:s=Yt.velocity,mass:r=Yt.mass}){let f,h,d=1-i;d=on(Yt.minDamping,Yt.maxDamping,d),a=on(Yt.minDuration,Yt.maxDuration,Xe(a)),d<1?(f=p=>{const v=p*d,b=v*a,S=v-s,N=Uc(p,d),C=Math.exp(-b);return jc-S/N*C},h=p=>{const b=p*d*a,S=b*s+s,N=Math.pow(d,2)*Math.pow(p,2)*a,C=Math.exp(-b),_=Uc(Math.pow(p,2),d);return(-f(p)+jc>0?-1:1)*((S-N)*C)/_}):(f=p=>{const v=Math.exp(-p*a),b=(p-s)*a+1;return-jc+v*b},h=p=>{const v=Math.exp(-p*a),b=(s-p)*(a*a);return v*b});const y=5/a,g=QS(f,h,y);if(a=Oe(a),isNaN(g))return{stiffness:Yt.stiffness,damping:Yt.damping,duration:a};{const p=Math.pow(g,2)*r;return{stiffness:p,damping:d*2*Math.sqrt(r*p),duration:a}}}const FS=["duration","bounce"],PS=["stiffness","damping","mass"];function py(a,i){return i.some(s=>a[s]!==void 0)}function JS(a){let i={velocity:Yt.velocity,stiffness:Yt.stiffness,damping:Yt.damping,mass:Yt.mass,isResolvedFromDuration:!1,...a};if(!py(a,PS)&&py(a,FS))if(i.velocity=0,a.visualDuration){const s=a.visualDuration,r=2*Math.PI/(s*1.2),f=r*r,h=2*on(.05,1,1-(a.bounce||0))*Math.sqrt(f);i={...i,mass:Yt.mass,stiffness:f,damping:h}}else{const s=ZS({...a,velocity:0});i={...i,...s,mass:Yt.mass},i.isResolvedFromDuration=!0}return i}function Or(a=Yt.visualDuration,i=Yt.bounce){const s=typeof a!="object"?{visualDuration:a,keyframes:[0,1],bounce:i}:a;let{restSpeed:r,restDelta:f}=s;const h=s.keyframes[0],d=s.keyframes[s.keyframes.length-1],y={done:!1,value:h},{stiffness:g,damping:p,mass:v,duration:b,velocity:S,isResolvedFromDuration:N}=JS({...s,velocity:-Xe(s.velocity||0)}),C=S||0,_=p/(2*Math.sqrt(g*v)),D=d-h,B=Xe(Math.sqrt(g/v)),G=Math.abs(D)<5;r||(r=G?Yt.restSpeed.granular:Yt.restSpeed.default),f||(f=G?Yt.restDelta.granular:Yt.restDelta.default);let k,Y,Q,lt,W,tt;if(_<1)Q=Uc(B,_),lt=(C+_*B*D)/Q,k=nt=>{const vt=Math.exp(-_*B*nt);return d-vt*(lt*Math.sin(Q*nt)+D*Math.cos(Q*nt))},W=_*B*lt+D*Q,tt=_*B*D-lt*Q,Y=nt=>Math.exp(-_*B*nt)*(W*Math.sin(Q*nt)+tt*Math.cos(Q*nt));else if(_===1){k=vt=>d-Math.exp(-B*vt)*(D+(C+B*D)*vt);const nt=C+B*D;Y=vt=>Math.exp(-B*vt)*(B*nt*vt-C)}else{const nt=B*Math.sqrt(_*_-1);k=Bt=>{const Tt=Math.exp(-_*B*Bt),V=Math.min(nt*Bt,300);return d-Tt*((C+_*B*D)*Math.sinh(V)+nt*D*Math.cosh(V))/nt};const vt=(C+_*B*D)/nt,St=_*B*vt-D*nt,ee=_*B*D-vt*nt;Y=Bt=>{const Tt=Math.exp(-_*B*Bt),V=Math.min(nt*Bt,300);return Tt*(St*Math.sinh(V)+ee*Math.cosh(V))}}const gt={calculatedDuration:N&&b||null,velocity:nt=>Oe(Y(nt)),next:nt=>{if(!N&&_<1){const St=Math.exp(-_*B*nt),ee=Math.sin(Q*nt),Bt=Math.cos(Q*nt),Tt=d-St*(lt*ee+D*Bt),V=Oe(St*(W*ee+tt*Bt));return y.done=Math.abs(V)<=r&&Math.abs(d-Tt)<=f,y.value=y.done?d:Tt,y}const vt=k(nt);if(N)y.done=nt>=b;else{const St=Oe(Y(nt));y.done=Math.abs(St)<=r&&Math.abs(d-vt)<=f}return y.value=y.done?d:vt,y},toString:()=>{const nt=Math.min(Ef(gt),Dr),vt=x0(St=>gt.next(nt*St).value,nt,30);return nt+"ms "+vt},toTransition:()=>{}};return gt}Or.applyToOptions=a=>{const i=XS(a,100,Or);return a.ease=i.ease,a.duration=Oe(i.duration),a.type="keyframes",a};const WS=5;function b0(a,i,s){const r=Math.max(i-WS,0);return Ig(s-a(r),i-r)}function kc({keyframes:a,velocity:i=0,power:s=.8,timeConstant:r=325,bounceDamping:f=10,bounceStiffness:h=500,modifyTarget:d,min:y,max:g,restDelta:p=.5,restSpeed:v}){const b=a[0],S={done:!1,value:b},N=tt=>y!==void 0&&tt<y||g!==void 0&&tt>g,C=tt=>y===void 0?g:g===void 0||Math.abs(y-tt)<Math.abs(g-tt)?y:g;let _=s*i;const D=b+_,B=d===void 0?D:d(D);B!==D&&(_=B-b);const G=tt=>-_*Math.exp(-tt/r),k=tt=>B+G(tt),Y=tt=>{const gt=G(tt),nt=k(tt);S.done=Math.abs(gt)<=p,S.value=S.done?B:nt};let Q,lt;const W=tt=>{N(S.value)&&(Q=tt,lt=Or({keyframes:[S.value,C(S.value)],velocity:b0(k,tt,S.value),damping:f,stiffness:h,restDelta:p,restSpeed:v}))};return W(0),{calculatedDuration:null,next:tt=>{let gt=!1;return!lt&&Q===void 0&&(gt=!0,Y(tt),W(tt)),Q!==void 0&&tt>=Q?lt.next(tt-Q):(!gt&&Y(tt),S)}}}function $S(a,i,s){const r=[],f=s||Rn.mix||v0,h=a.length-1;for(let d=0;d<h;d++){let y=f(a[d],a[d+1]);if(i){const g=Array.isArray(i)?i[d]||Ke:i;y=Zl(g,y)}r.push(y)}return r}function IS(a,i,{clamp:s=!0,ease:r,mixer:f}={}){const h=a.length;if(yf(h===i.length),h===1)return()=>i[0];if(h===2&&i[0]===i[1])return()=>i[1];const d=a[0]===a[1];a[0]>a[h-1]&&(a=[...a].reverse(),i=[...i].reverse());const y=$S(i,r,f),g=y.length,p=v=>{if(d&&v<a[0])return i[0];let b=0;if(g>1)for(;b<a.length-2&&!(v<a[b+1]);b++);const S=kl(a[b],a[b+1],v);return y[b](S)};return s?v=>p(on(a[0],a[h-1],v)):p}function tj(a,i){const s=a[a.length-1];for(let r=1;r<=i;r++){const f=kl(0,i,r);a.push(kt(s,1,f))}}function ej(a){const i=[0];return tj(i,a.length-1),i}function nj(a,i){return a.map(s=>s*i)}function aj(a,i){return a.map(()=>i||o0).splice(0,a.length-1)}function _l({duration:a=300,keyframes:i,times:s,ease:r="easeInOut"}){const f=fS(r)?r.map(uy):uy(r),h={done:!1,value:i[0]},d=nj(s&&s.length===i.length?s:ej(i),a),y=IS(d,i,{ease:Array.isArray(f)?f:aj(i,f)});return{calculatedDuration:a,next:g=>(h.value=y(g),h.done=g>=a,h)}}const ij=a=>a!==null;function Af(a,{repeat:i,repeatType:s="loop"},r,f=1){const h=a.filter(ij),y=f<0||i&&s!=="loop"&&i%2===1?0:h.length-1;return!y||r===void 0?h[y]:r}const lj={decay:kc,inertia:kc,tween:_l,keyframes:_l,spring:Or};function S0(a){typeof a.type=="string"&&(a.type=lj[a.type])}class Mf{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(i=>{this.resolve=i})}notifyFinished(){this.resolve()}then(i,s){return this.finished.then(i,s)}}const sj=a=>a/100;class Nf extends Mf{constructor(i){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{const{motionValue:s}=this.options;s&&s.updatedAt!==me.now()&&this.tick(me.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=i,this.initAnimation(),this.play(),i.autoplay===!1&&this.pause()}initAnimation(){const{options:i}=this;S0(i);const{type:s=_l,repeat:r=0,repeatDelay:f=0,repeatType:h,velocity:d=0}=i;let{keyframes:y}=i;const g=s||_l;g!==_l&&typeof y[0]!="number"&&(this.mixKeyframes=Zl(sj,v0(y[0],y[1])),y=[0,100]);const p=g({...i,keyframes:y});h==="mirror"&&(this.mirroredGenerator=g({...i,keyframes:[...y].reverse(),velocity:-d})),p.calculatedDuration===null&&(p.calculatedDuration=Ef(p));const{calculatedDuration:v}=p;this.calculatedDuration=v,this.resolvedDuration=v+f,this.totalDuration=this.resolvedDuration*(r+1)-f,this.generator=p}updateTime(i){const s=Math.round(i-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=s}tick(i,s=!1){const{generator:r,totalDuration:f,mixKeyframes:h,mirroredGenerator:d,resolvedDuration:y,calculatedDuration:g}=this;if(this.startTime===null)return r.next(0);const{delay:p=0,keyframes:v,repeat:b,repeatType:S,repeatDelay:N,type:C,onUpdate:_,finalKeyframe:D}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,i):this.speed<0&&(this.startTime=Math.min(i-f/this.speed,this.startTime)),s?this.currentTime=i:this.updateTime(i);const B=this.currentTime-p*(this.playbackSpeed>=0?1:-1),G=this.playbackSpeed>=0?B<0:B>f;this.currentTime=Math.max(B,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=f);let k=this.currentTime,Y=r;if(b){const tt=Math.min(this.currentTime,f)/y;let gt=Math.floor(tt),nt=tt%1;!nt&&tt>=1&&(nt=1),nt===1&&gt--,gt=Math.min(gt,b+1),gt%2&&(S==="reverse"?(nt=1-nt,N&&(nt-=N/y)):S==="mirror"&&(Y=d)),k=on(0,1,nt)*y}const Q=G?{done:!1,value:v[0]}:Y.next(k);h&&!G&&(Q.value=h(Q.value));let{done:lt}=Q;!G&&g!==null&&(lt=this.playbackSpeed>=0?this.currentTime>=f:this.currentTime<=0);const W=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&lt);return W&&C!==kc&&(Q.value=Af(v,this.options,D,this.speed)),_&&_(Q.value),W&&this.finish(),Q}then(i,s){return this.finished.then(i,s)}get duration(){return Xe(this.calculatedDuration)}get iterationDuration(){const{delay:i=0}=this.options||{};return this.duration+Xe(i)}get time(){return Xe(this.currentTime)}set time(i){i=Oe(i),this.currentTime=i,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=i:this.driver&&(this.startTime=this.driver.now()-i/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=i,this.tick(i))}getGeneratorVelocity(){const i=this.currentTime;if(i<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(i);const s=this.generator.next(i).value;return b0(r=>this.generator.next(r).value,i,s)}get speed(){return this.playbackSpeed}set speed(i){const s=this.playbackSpeed!==i;s&&this.driver&&this.updateTime(me.now()),this.playbackSpeed=i,s&&this.driver&&(this.time=Xe(this.currentTime))}play(){if(this.isStopped)return;const{driver:i=YS,startTime:s}=this.options;this.driver||(this.driver=i(f=>this.tick(f))),this.options.onPlay?.();const r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=s??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(me.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(i){return this.startTime=0,this.tick(i,!0)}attachTimeline(i){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),i.observe(this)}}function rj(a){for(let i=1;i<a.length;i++)a[i]??(a[i]=a[i-1])}const Ra=a=>a*180/Math.PI,Hc=a=>{const i=Ra(Math.atan2(a[1],a[0]));return qc(i)},oj={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:a=>(Math.abs(a[0])+Math.abs(a[3]))/2,rotate:Hc,rotateZ:Hc,skewX:a=>Ra(Math.atan(a[1])),skewY:a=>Ra(Math.atan(a[2])),skew:a=>(Math.abs(a[1])+Math.abs(a[2]))/2},qc=a=>(a=a%360,a<0&&(a+=360),a),yy=Hc,gy=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]),vy=a=>Math.sqrt(a[4]*a[4]+a[5]*a[5]),uj={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:gy,scaleY:vy,scale:a=>(gy(a)+vy(a))/2,rotateX:a=>qc(Ra(Math.atan2(a[6],a[5]))),rotateY:a=>qc(Ra(Math.atan2(-a[2],a[0]))),rotateZ:yy,rotate:yy,skewX:a=>Ra(Math.atan(a[4])),skewY:a=>Ra(Math.atan(a[1])),skew:a=>(Math.abs(a[1])+Math.abs(a[4]))/2};function Gc(a){return a.includes("scale")?1:0}function Yc(a,i){if(!a||a==="none")return Gc(i);const s=a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let r,f;if(s)r=uj,f=s;else{const y=a.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=oj,f=y}if(!f)return Gc(i);const h=r[i],d=f[1].split(",").map(fj);return typeof h=="function"?h(d):d[h]}const cj=(a,i)=>{const{transform:s="none"}=getComputedStyle(a);return Yc(s,i)};function fj(a){return parseFloat(a.trim())}const Oi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],_i=new Set(Oi),xy=a=>a===Di||a===P,dj=new Set(["x","y","z"]),hj=Oi.filter(a=>!dj.has(a));function mj(a){const i=[];return hj.forEach(s=>{const r=a.getValue(s);r!==void 0&&(i.push([s,r.get()]),r.set(s.startsWith("scale")?1:0))}),i}const ia={width:({x:a},{paddingLeft:i="0",paddingRight:s="0"})=>a.max-a.min-parseFloat(i)-parseFloat(s),height:({y:a},{paddingTop:i="0",paddingBottom:s="0"})=>a.max-a.min-parseFloat(i)-parseFloat(s),top:(a,{top:i})=>parseFloat(i),left:(a,{left:i})=>parseFloat(i),bottom:({y:a},{top:i})=>parseFloat(i)+(a.max-a.min),right:({x:a},{left:i})=>parseFloat(i)+(a.max-a.min),x:(a,{transform:i})=>Yc(i,"x"),y:(a,{transform:i})=>Yc(i,"y")};ia.translateX=ia.x;ia.translateY=ia.y;const Da=new Set;let Xc=!1,Kc=!1,Qc=!1;function j0(){if(Kc){const a=Array.from(Da).filter(r=>r.needsMeasurement),i=new Set(a.map(r=>r.element)),s=new Map;i.forEach(r=>{const f=mj(r);f.length&&(s.set(r,f),r.render())}),a.forEach(r=>r.measureInitialState()),i.forEach(r=>{r.render();const f=s.get(r);f&&f.forEach(([h,d])=>{r.getValue(h)?.set(d)})}),a.forEach(r=>r.measureEndState()),a.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Kc=!1,Xc=!1,Da.forEach(a=>a.complete(Qc)),Da.clear()}function T0(){Da.forEach(a=>{a.readKeyframes(),a.needsMeasurement&&(Kc=!0)})}function pj(){Qc=!0,T0(),j0(),Qc=!1}class wf{constructor(i,s,r,f,h,d=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...i],this.onComplete=s,this.name=r,this.motionValue=f,this.element=h,this.isAsync=d}scheduleResolve(){this.state="scheduled",this.isAsync?(Da.add(this),Xc||(Xc=!0,zt.read(T0),zt.resolveKeyframes(j0))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:i,name:s,element:r,motionValue:f}=this;if(i[0]===null){const h=f?.get(),d=i[i.length-1];if(h!==void 0)i[0]=h;else if(r&&s){const y=r.readValue(s,d);y!=null&&(i[0]=y)}i[0]===void 0&&(i[0]=d),f&&h===void 0&&f.set(i[0])}rj(i)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(i=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,i),Da.delete(this)}cancel(){this.state==="scheduled"&&(Da.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const yj=a=>a.startsWith("--");function E0(a,i,s){yj(i)?a.style.setProperty(i,s):a.style[i]=s}const gj={};function A0(a,i){const s=$g(a);return()=>gj[i]??s()}const vj=A0(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),M0=A0(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Dl=([a,i,s,r])=>`cubic-bezier(${a}, ${i}, ${s}, ${r})`,by={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Dl([0,.65,.55,1]),circOut:Dl([.55,0,1,.45]),backIn:Dl([.31,.01,.66,-.59]),backOut:Dl([.33,1.53,.69,.99])};function N0(a,i){if(a)return typeof a=="function"?M0()?x0(a,i):"ease-out":u0(a)?Dl(a):Array.isArray(a)?a.map(s=>N0(s,i)||by.easeOut):by[a]}function xj(a,i,s,{delay:r=0,duration:f=300,repeat:h=0,repeatType:d="loop",ease:y="easeOut",times:g}={},p=void 0){const v={[i]:s};g&&(v.offset=g);const b=N0(y,f);Array.isArray(b)&&(v.easing=b);const S={delay:r,duration:f,easing:Array.isArray(b)?"linear":b,fill:"both",iterations:h+1,direction:d==="reverse"?"alternate":"normal"};return p&&(S.pseudoElement=p),a.animate(v,S)}function w0(a){return typeof a=="function"&&"applyToOptions"in a}function bj({type:a,...i}){return w0(a)&&M0()?a.applyToOptions(i):(i.duration??(i.duration=300),i.ease??(i.ease="easeOut"),i)}class C0 extends Mf{constructor(i){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!i)return;const{element:s,name:r,keyframes:f,pseudoElement:h,allowFlatten:d=!1,finalKeyframe:y,onComplete:g}=i;this.isPseudoElement=!!h,this.allowFlatten=d,this.options=i,yf(typeof i.type!="string");const p=bj(i);this.animation=xj(s,r,f,p,h),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!h){const v=Af(f,this.options,y,this.speed);this.updateMotionValue&&this.updateMotionValue(v),E0(s,r,v),this.animation.cancel()}g?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:i}=this;i==="idle"||i==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){const i=this.options?.element;!this.isPseudoElement&&i?.isConnected&&this.animation.commitStyles?.()}get duration(){const i=this.animation.effect?.getComputedTiming?.().duration||0;return Xe(Number(i))}get iterationDuration(){const{delay:i=0}=this.options||{};return this.duration+Xe(i)}get time(){return Xe(Number(this.animation.currentTime)||0)}set time(i){const s=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Oe(i),s&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(i){i<0&&(this.finishedTime=null),this.animation.playbackRate=i}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(i){this.manualStartTime=this.animation.startTime=i}attachTimeline({timeline:i,rangeStart:s,rangeEnd:r,observe:f}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,i&&vj()?(this.animation.timeline=i,s&&(this.animation.rangeStart=s),r&&(this.animation.rangeEnd=r),Ke):f(this)}}const R0={anticipate:l0,backInOut:i0,circInOut:r0};function Sj(a){return a in R0}function jj(a){typeof a.ease=="string"&&Sj(a.ease)&&(a.ease=R0[a.ease])}const Tc=10;class Tj extends C0{constructor(i){jj(i),S0(i),super(i),i.startTime!==void 0&&i.autoplay!==!1&&(this.startTime=i.startTime),this.options=i}updateMotionValue(i){const{motionValue:s,onUpdate:r,onComplete:f,element:h,...d}=this.options;if(!s)return;if(i!==void 0){s.set(i);return}const y=new Nf({...d,autoplay:!1}),g=Math.max(Tc,me.now()-this.startTime),p=on(0,Tc,g-Tc),v=y.sample(g).value,{name:b}=this.options;h&&b&&E0(h,b,v),s.setWithVelocity(y.sample(Math.max(0,g-p)).value,v,p),y.stop()}}const Sy=(a,i)=>i==="zIndex"?!1:!!(typeof a=="number"||Array.isArray(a)||typeof a=="string"&&($e.test(a)||a==="0")&&!a.startsWith("url("));function Ej(a){const i=a[0];if(a.length===1)return!0;for(let s=0;s<a.length;s++)if(a[s]!==i)return!0}function Aj(a,i,s,r){const f=a[0];if(f===null)return!1;if(i==="display"||i==="visibility")return!0;const h=a[a.length-1],d=Sy(f,i),y=Sy(h,i);return!d||!y?!1:Ej(a)||(s==="spring"||w0(s))&&r}function Zc(a){a.duration=0,a.type="keyframes"}const Mj=new Set(["opacity","clipPath","filter","transform"]),Nj=$g(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function wj(a){const{motionValue:i,name:s,repeatDelay:r,repeatType:f,damping:h,type:d}=a;if(!(i?.owner?.current instanceof HTMLElement))return!1;const{onUpdate:g,transformTemplate:p}=i.owner.getProps();return Nj()&&s&&Mj.has(s)&&(s!=="transform"||!p)&&!g&&!r&&f!=="mirror"&&h!==0&&d!=="inertia"}const Cj=40;class Rj extends Mf{constructor({autoplay:i=!0,delay:s=0,type:r="keyframes",repeat:f=0,repeatDelay:h=0,repeatType:d="loop",keyframes:y,name:g,motionValue:p,element:v,...b}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=me.now();const S={autoplay:i,delay:s,type:r,repeat:f,repeatDelay:h,repeatType:d,name:g,motionValue:p,element:v,...b},N=v?.KeyframeResolver||wf;this.keyframeResolver=new N(y,(C,_,D)=>this.onKeyframesResolved(C,_,S,!D),g,p,v),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(i,s,r,f){this.keyframeResolver=void 0;const{name:h,type:d,velocity:y,delay:g,isHandoff:p,onUpdate:v}=r;this.resolvedAt=me.now(),Aj(i,h,d,y)||((Rn.instantAnimations||!g)&&v?.(Af(i,r,s)),i[0]=i[i.length-1],Zc(r),r.repeat=0);const S={startTime:f?this.resolvedAt?this.resolvedAt-this.createdAt>Cj?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:s,...r,keyframes:i},N=!p&&wj(S),C=S.motionValue?.owner?.current,_=N?new Tj({...S,element:C}):new Nf(S);_.finished.then(()=>{this.notifyFinished()}).catch(Ke),this.pendingTimeline&&(this.stopTimeline=_.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=_}get finished(){return this._animation?this.animation.finished:this._finished}then(i,s){return this.finished.finally(i).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),pj()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(i){this.animation.time=i}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(i){this.animation.speed=i}get startTime(){return this.animation.startTime}attachTimeline(i){return this._animation?this.stopTimeline=this.animation.attachTimeline(i):this.pendingTimeline=i,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}function z0(a,i,s,r=0,f=1){const h=Array.from(a).sort((p,v)=>p.sortNodePosition(v)).indexOf(i),d=a.size,y=(d-1)*r;return typeof s=="function"?s(h,d):f===1?h*r:y-h*r}const zj=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Dj(a){const i=zj.exec(a);if(!i)return[,];const[,s,r,f]=i;return[`--${s??r}`,f]}function D0(a,i,s=1){const[r,f]=Dj(a);if(!r)return;const h=window.getComputedStyle(i).getPropertyValue(r);if(h){const d=h.trim();return Pg(d)?parseFloat(d):d}return bf(f)?D0(f,i,s+1):f}const Oj={type:"spring",stiffness:500,damping:25,restSpeed:10},_j=a=>({type:"spring",stiffness:550,damping:a===0?2*Math.sqrt(550):30,restSpeed:10}),Vj={type:"keyframes",duration:.8},Lj={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Bj=(a,{keyframes:i})=>i.length>2?Vj:_i.has(a)?a.startsWith("scale")?_j(i[1]):Oj:Lj,Uj=a=>a!==null;function kj(a,{repeat:i,repeatType:s="loop"},r){const f=a.filter(Uj),h=i&&s!=="loop"&&i%2===1?0:f.length-1;return f[h]}function O0(a,i){if(a?.inherit&&i){const{inherit:s,...r}=a;return{...i,...r}}return a}function Cf(a,i){const s=a?.[i]??a?.default??a;return s!==a?O0(s,a):s}function Hj({when:a,delay:i,delayChildren:s,staggerChildren:r,staggerDirection:f,repeat:h,repeatType:d,repeatDelay:y,from:g,elapsed:p,...v}){return!!Object.keys(v).length}const Rf=(a,i,s,r={},f,h)=>d=>{const y=Cf(r,a)||{},g=y.delay||r.delay||0;let{elapsed:p=0}=r;p=p-Oe(g);const v={keyframes:Array.isArray(s)?s:[null,s],ease:"easeOut",velocity:i.getVelocity(),...y,delay:-p,onUpdate:S=>{i.set(S),y.onUpdate&&y.onUpdate(S)},onComplete:()=>{d(),y.onComplete&&y.onComplete()},name:a,motionValue:i,element:h?void 0:f};Hj(y)||Object.assign(v,Bj(a,v)),v.duration&&(v.duration=Oe(v.duration)),v.repeatDelay&&(v.repeatDelay=Oe(v.repeatDelay)),v.from!==void 0&&(v.keyframes[0]=v.from);let b=!1;if((v.type===!1||v.duration===0&&!v.repeatDelay)&&(Zc(v),v.delay===0&&(b=!0)),(Rn.instantAnimations||Rn.skipAnimations||f?.shouldSkipAnimations)&&(b=!0,Zc(v),v.delay=0),v.allowFlatten=!y.type&&!y.ease,b&&!h&&i.get()!==void 0){const S=kj(v.keyframes,y);if(S!==void 0){zt.update(()=>{v.onUpdate(S),v.onComplete()});return}}return y.isSync?new Nf(v):new Rj(v)};function jy(a){const i=[{},{}];return a?.values.forEach((s,r)=>{i[0][r]=s.get(),i[1][r]=s.getVelocity()}),i}function zf(a,i,s,r){if(typeof i=="function"){const[f,h]=jy(r);i=i(s!==void 0?s:a.custom,f,h)}if(typeof i=="string"&&(i=a.variants&&a.variants[i]),typeof i=="function"){const[f,h]=jy(r);i=i(s!==void 0?s:a.custom,f,h)}return i}function Mi(a,i,s){const r=a.getProps();return zf(r,i,s!==void 0?s:r.custom,a)}const _0=new Set(["width","height","top","left","right","bottom",...Oi]),Ty=30,qj=a=>!isNaN(parseFloat(a));class Gj{constructor(i,s={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{const f=me.now();if(this.updatedAt!==f&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const h of this.dependents)h.dirty()},this.hasAnimated=!1,this.setCurrent(i),this.owner=s.owner}setCurrent(i){this.current=i,this.updatedAt=me.now(),this.canTrackVelocity===null&&i!==void 0&&(this.canTrackVelocity=qj(this.current))}setPrevFrameValue(i=this.current){this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt}onChange(i){return this.on("change",i)}on(i,s){this.events[i]||(this.events[i]=new gf);const r=this.events[i].add(s);return i==="change"?()=>{r(),zt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const i in this.events)this.events[i].clear()}attach(i,s){this.passiveEffect=i,this.stopPassiveEffect=s}set(i){this.passiveEffect?this.passiveEffect(i,this.updateAndNotify):this.updateAndNotify(i)}setWithVelocity(i,s,r){this.set(s),this.prev=void 0,this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt-r}jump(i,s=!0){this.updateAndNotify(i),this.prev=i,this.prevUpdatedAt=this.prevFrameValue=void 0,s&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(i){this.dependents||(this.dependents=new Set),this.dependents.add(i)}removeDependent(i){this.dependents&&this.dependents.delete(i)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const i=me.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||i-this.updatedAt>Ty)return 0;const s=Math.min(this.updatedAt-this.prevUpdatedAt,Ty);return Ig(parseFloat(this.current)-parseFloat(this.prevFrameValue),s)}start(i){return this.stop(),new Promise(s=>{this.hasAnimated=!0,this.animation=i(s),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ci(a,i){return new Gj(a,i)}const Fc=a=>Array.isArray(a);function Yj(a,i,s){a.hasValue(i)?a.getValue(i).set(s):a.addValue(i,Ci(s))}function Xj(a){return Fc(a)?a[a.length-1]||0:a}function Kj(a,i){const s=Mi(a,i);let{transitionEnd:r={},transition:f={},...h}=s||{};h={...h,...r};for(const d in h){const y=Xj(h[d]);Yj(a,d,y)}}const fe=a=>!!(a&&a.getVelocity);function Qj(a){return!!(fe(a)&&a.add)}function Pc(a,i){const s=a.getValue("willChange");if(Qj(s))return s.add(i);if(!s&&Rn.WillChange){const r=new Rn.WillChange("auto");a.addValue("willChange",r),r.add(i)}}function Df(a){return a.replace(/([A-Z])/g,i=>`-${i.toLowerCase()}`)}const Zj="framerAppearId",V0="data-"+Df(Zj);function L0(a){return a.props[V0]}function Fj({protectedKeys:a,needsAnimating:i},s){const r=a.hasOwnProperty(s)&&i[s]!==!0;return i[s]=!1,r}function B0(a,i,{delay:s=0,transitionOverride:r,type:f}={}){let{transition:h,transitionEnd:d,...y}=i;const g=a.getDefaultTransition();h=h?O0(h,g):g;const p=h?.reduceMotion;r&&(h=r);const v=[],b=f&&a.animationState&&a.animationState.getState()[f];for(const S in y){const N=a.getValue(S,a.latestValues[S]??null),C=y[S];if(C===void 0||b&&Fj(b,S))continue;const _={delay:s,...Cf(h||{},S)},D=N.get();if(D!==void 0&&!N.isAnimating&&!Array.isArray(C)&&C===D&&!_.velocity)continue;let B=!1;if(window.MotionHandoffAnimation){const Y=L0(a);if(Y){const Q=window.MotionHandoffAnimation(Y,S,zt);Q!==null&&(_.startTime=Q,B=!0)}}Pc(a,S);const G=p??a.shouldReduceMotion;N.start(Rf(S,N,C,G&&_0.has(S)?{type:!1}:_,a,B));const k=N.animation;k&&v.push(k)}if(d){const S=()=>zt.update(()=>{d&&Kj(a,d)});v.length?Promise.all(v).then(S):S()}return v}function Jc(a,i,s={}){const r=Mi(a,i,s.type==="exit"?a.presenceContext?.custom:void 0);let{transition:f=a.getDefaultTransition()||{}}=r||{};s.transitionOverride&&(f=s.transitionOverride);const h=r?()=>Promise.all(B0(a,r,s)):()=>Promise.resolve(),d=a.variantChildren&&a.variantChildren.size?(g=0)=>{const{delayChildren:p=0,staggerChildren:v,staggerDirection:b}=f;return Pj(a,i,g,p,v,b,s)}:()=>Promise.resolve(),{when:y}=f;if(y){const[g,p]=y==="beforeChildren"?[h,d]:[d,h];return g().then(()=>p())}else return Promise.all([h(),d(s.delay)])}function Pj(a,i,s=0,r=0,f=0,h=1,d){const y=[];for(const g of a.variantChildren)g.notify("AnimationStart",i),y.push(Jc(g,i,{...d,delay:s+(typeof r=="function"?0:r)+z0(a.variantChildren,g,r,f,h)}).then(()=>g.notify("AnimationComplete",i)));return Promise.all(y)}function Jj(a,i,s={}){a.notify("AnimationStart",i);let r;if(Array.isArray(i)){const f=i.map(h=>Jc(a,h,s));r=Promise.all(f)}else if(typeof i=="string")r=Jc(a,i,s);else{const f=typeof i=="function"?Mi(a,i,s.custom):i;r=Promise.all(B0(a,f,s))}return r.then(()=>{a.notify("AnimationComplete",i)})}const Wj={test:a=>a==="auto",parse:a=>a},U0=a=>i=>i.test(a),k0=[Di,P,sn,aa,ES,TS,Wj],Ey=a=>k0.find(U0(a));function $j(a){return typeof a=="number"?a===0:a!==null?a==="none"||a==="0"||Wg(a):!0}const Ij=new Set(["brightness","contrast","saturate","opacity"]);function tT(a){const[i,s]=a.slice(0,-1).split("(");if(i==="drop-shadow")return a;const[r]=s.match(Sf)||[];if(!r)return a;const f=s.replace(r,"");let h=Ij.has(i)?1:0;return r!==s&&(h*=100),i+"("+h+f+")"}const eT=/\b([a-z-]*)\(.*?\)/gu,Wc={...$e,getAnimatableNone:a=>{const i=a.match(eT);return i?i.map(tT).join(" "):a}},$c={...$e,getAnimatableNone:a=>{const i=$e.parse(a);return $e.createTransformer(a)(i.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}},Ay={...Di,transform:Math.round},nT={rotate:aa,rotateX:aa,rotateY:aa,rotateZ:aa,scale:gr,scaleX:gr,scaleY:gr,scaleZ:gr,skew:aa,skewX:aa,skewY:aa,distance:P,translateX:P,translateY:P,translateZ:P,x:P,y:P,z:P,perspective:P,transformPerspective:P,opacity:Hl,originX:fy,originY:fy,originZ:P},Of={borderWidth:P,borderTopWidth:P,borderRightWidth:P,borderBottomWidth:P,borderLeftWidth:P,borderRadius:P,borderTopLeftRadius:P,borderTopRightRadius:P,borderBottomRightRadius:P,borderBottomLeftRadius:P,width:P,maxWidth:P,height:P,maxHeight:P,top:P,right:P,bottom:P,left:P,inset:P,insetBlock:P,insetBlockStart:P,insetBlockEnd:P,insetInline:P,insetInlineStart:P,insetInlineEnd:P,padding:P,paddingTop:P,paddingRight:P,paddingBottom:P,paddingLeft:P,paddingBlock:P,paddingBlockStart:P,paddingBlockEnd:P,paddingInline:P,paddingInlineStart:P,paddingInlineEnd:P,margin:P,marginTop:P,marginRight:P,marginBottom:P,marginLeft:P,marginBlock:P,marginBlockStart:P,marginBlockEnd:P,marginInline:P,marginInlineStart:P,marginInlineEnd:P,fontSize:P,backgroundPositionX:P,backgroundPositionY:P,...nT,zIndex:Ay,fillOpacity:Hl,strokeOpacity:Hl,numOctaves:Ay},aT={...Of,color:$t,backgroundColor:$t,outlineColor:$t,fill:$t,stroke:$t,borderColor:$t,borderTopColor:$t,borderRightColor:$t,borderBottomColor:$t,borderLeftColor:$t,filter:Wc,WebkitFilter:Wc,mask:$c,WebkitMask:$c},H0=a=>aT[a],iT=new Set([Wc,$c]);function q0(a,i){let s=H0(a);return iT.has(s)||(s=$e),s.getAnimatableNone?s.getAnimatableNone(i):void 0}const lT=new Set(["auto","none","0"]);function sT(a,i,s){let r=0,f;for(;r<a.length&&!f;){const h=a[r];typeof h=="string"&&!lT.has(h)&&wi(h).values.length&&(f=a[r]),r++}if(f&&s)for(const h of i)a[h]=q0(s,f)}class rT extends wf{constructor(i,s,r,f,h){super(i,s,r,f,h,!0)}readKeyframes(){const{unresolvedKeyframes:i,element:s,name:r}=this;if(!s||!s.current)return;super.readKeyframes();for(let v=0;v<i.length;v++){let b=i[v];if(typeof b=="string"&&(b=b.trim(),bf(b))){const S=D0(b,s.current);S!==void 0&&(i[v]=S),v===i.length-1&&(this.finalKeyframe=b)}}if(this.resolveNoneKeyframes(),!_0.has(r)||i.length!==2)return;const[f,h]=i,d=Ey(f),y=Ey(h),g=cy(f),p=cy(h);if(g!==p&&ia[r]){this.needsMeasurement=!0;return}if(d!==y)if(xy(d)&&xy(y))for(let v=0;v<i.length;v++){const b=i[v];typeof b=="string"&&(i[v]=parseFloat(b))}else ia[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:i,name:s}=this,r=[];for(let f=0;f<i.length;f++)(i[f]===null||$j(i[f]))&&r.push(f);r.length&&sT(i,r,s)}measureInitialState(){const{element:i,unresolvedKeyframes:s,name:r}=this;if(!i||!i.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ia[r](i.measureViewportBox(),window.getComputedStyle(i.current)),s[0]=this.measuredOrigin;const f=s[s.length-1];f!==void 0&&i.getValue(r,f).jump(f,!1)}measureEndState(){const{element:i,name:s,unresolvedKeyframes:r}=this;if(!i||!i.current)return;const f=i.getValue(s);f&&f.jump(this.measuredOrigin,!1);const h=r.length-1,d=r[h];r[h]=ia[s](i.measureViewportBox(),window.getComputedStyle(i.current)),d!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=d),this.removedTransforms?.length&&this.removedTransforms.forEach(([y,g])=>{i.getValue(y).set(g)}),this.resolveNoneKeyframes()}}const oT=new Set(["opacity","clipPath","filter","transform"]);function G0(a,i,s){if(a==null)return[];if(a instanceof EventTarget)return[a];if(typeof a=="string"){let r=document;const f=s?.[a]??r.querySelectorAll(a);return f?Array.from(f):[]}return Array.from(a).filter(r=>r!=null)}const Y0=(a,i)=>i&&typeof a=="number"?i.transform(a):a;function uT(a){return Jg(a)&&"offsetHeight"in a}const{schedule:_f}=c0(queueMicrotask,!1),We={x:!1,y:!1};function X0(){return We.x||We.y}function cT(a){return a==="x"||a==="y"?We[a]?null:(We[a]=!0,()=>{We[a]=!1}):We.x||We.y?null:(We.x=We.y=!0,()=>{We.x=We.y=!1})}function K0(a,i){const s=G0(a),r=new AbortController,f={passive:!0,...i,signal:r.signal};return[s,f,()=>r.abort()]}function fT(a){return!(a.pointerType==="touch"||X0())}function dT(a,i,s={}){const[r,f,h]=K0(a,s);return r.forEach(d=>{let y=!1,g=!1,p;const v=()=>{d.removeEventListener("pointerleave",C)},b=D=>{p&&(p(D),p=void 0),v()},S=D=>{y=!1,window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",S),g&&(g=!1,b(D))},N=()=>{y=!0,window.addEventListener("pointerup",S,f),window.addEventListener("pointercancel",S,f)},C=D=>{if(D.pointerType!=="touch"){if(y){g=!0;return}b(D)}},_=D=>{if(!fT(D))return;g=!1;const B=i(d,D);typeof B=="function"&&(p=B,d.addEventListener("pointerleave",C,f))};d.addEventListener("pointerenter",_,f),d.addEventListener("pointerdown",N,f)}),h}const Q0=(a,i)=>i?a===i?!0:Q0(a,i.parentElement):!1,Vf=a=>a.pointerType==="mouse"?typeof a.button!="number"||a.button<=0:a.isPrimary!==!1,hT=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function mT(a){return hT.has(a.tagName)||a.isContentEditable===!0}const pT=new Set(["INPUT","SELECT","TEXTAREA"]);function yT(a){return pT.has(a.tagName)||a.isContentEditable===!0}const Tr=new WeakSet;function My(a){return i=>{i.key==="Enter"&&a(i)}}function Ec(a,i){a.dispatchEvent(new PointerEvent("pointer"+i,{isPrimary:!0,bubbles:!0}))}const gT=(a,i)=>{const s=a.currentTarget;if(!s)return;const r=My(()=>{if(Tr.has(s))return;Ec(s,"down");const f=My(()=>{Ec(s,"up")}),h=()=>Ec(s,"cancel");s.addEventListener("keyup",f,i),s.addEventListener("blur",h,i)});s.addEventListener("keydown",r,i),s.addEventListener("blur",()=>s.removeEventListener("keydown",r),i)};function Ny(a){return Vf(a)&&!X0()}const wy=new WeakSet;function vT(a,i,s={}){const[r,f,h]=K0(a,s),d=y=>{const g=y.currentTarget;if(!Ny(y)||wy.has(y))return;Tr.add(g),s.stopPropagation&&wy.add(y);const p=i(g,y),v=(N,C)=>{window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",S),Tr.has(g)&&Tr.delete(g),Ny(N)&&typeof p=="function"&&p(N,{success:C})},b=N=>{v(N,g===window||g===document||s.useGlobalTarget||Q0(g,N.target))},S=N=>{v(N,!1)};window.addEventListener("pointerup",b,f),window.addEventListener("pointercancel",S,f)};return r.forEach(y=>{(s.useGlobalTarget?window:y).addEventListener("pointerdown",d,f),uT(y)&&(y.addEventListener("focus",p=>gT(p,f)),!mT(y)&&!y.hasAttribute("tabindex")&&(y.tabIndex=0))}),h}function Lf(a){return Jg(a)&&"ownerSVGElement"in a}const Er=new WeakMap;let Ar;const Z0=(a,i,s)=>(r,f)=>f&&f[0]?f[0][a+"Size"]:Lf(r)&&"getBBox"in r?r.getBBox()[i]:r[s],xT=Z0("inline","width","offsetWidth"),bT=Z0("block","height","offsetHeight");function ST({target:a,borderBoxSize:i}){Er.get(a)?.forEach(s=>{s(a,{get width(){return xT(a,i)},get height(){return bT(a,i)}})})}function jT(a){a.forEach(ST)}function TT(){typeof ResizeObserver>"u"||(Ar=new ResizeObserver(jT))}function ET(a,i){Ar||TT();const s=G0(a);return s.forEach(r=>{let f=Er.get(r);f||(f=new Set,Er.set(r,f)),f.add(i),Ar?.observe(r)}),()=>{s.forEach(r=>{const f=Er.get(r);f?.delete(i),f?.size||Ar?.unobserve(r)})}}const Mr=new Set;let bi;function AT(){bi=()=>{const a={get width(){return window.innerWidth},get height(){return window.innerHeight}};Mr.forEach(i=>i(a))},window.addEventListener("resize",bi)}function MT(a){return Mr.add(a),bi||AT(),()=>{Mr.delete(a),!Mr.size&&typeof bi=="function"&&(window.removeEventListener("resize",bi),bi=void 0)}}function Cy(a,i){return typeof a=="function"?MT(a):ET(a,i)}function NT(a){return Lf(a)&&a.tagName==="svg"}const wT=[...k0,$t,$e],CT=a=>wT.find(U0(a)),Ry=()=>({translate:0,scale:1,origin:0,originPoint:0}),Si=()=>({x:Ry(),y:Ry()}),zy=()=>({min:0,max:0}),te=()=>({x:zy(),y:zy()}),RT=new WeakMap;function qr(a){return a!==null&&typeof a=="object"&&typeof a.start=="function"}function ql(a){return typeof a=="string"||Array.isArray(a)}const Bf=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Uf=["initial",...Bf];function Gr(a){return qr(a.animate)||Uf.some(i=>ql(a[i]))}function F0(a){return!!(Gr(a)||a.variants)}function zT(a,i,s){for(const r in i){const f=i[r],h=s[r];if(fe(f))a.addValue(r,f);else if(fe(h))a.addValue(r,Ci(f,{owner:a}));else if(h!==f)if(a.hasValue(r)){const d=a.getValue(r);d.liveStyle===!0?d.jump(f):d.hasAnimated||d.set(f)}else{const d=a.getStaticValue(r);a.addValue(r,Ci(d!==void 0?d:f,{owner:a}))}}for(const r in s)i[r]===void 0&&a.removeValue(r);return i}const Ic={current:null},P0={current:!1},DT=typeof window<"u";function OT(){if(P0.current=!0,!!DT)if(window.matchMedia){const a=window.matchMedia("(prefers-reduced-motion)"),i=()=>Ic.current=a.matches;a.addEventListener("change",i),i()}else Ic.current=!1}const Dy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let _r={};function J0(a){_r=a}function _T(){return _r}class VT{scrapeMotionValuesFromProps(i,s,r){return{}}constructor({parent:i,props:s,presenceContext:r,reducedMotionConfig:f,skipAnimations:h,blockInitialAnimation:d,visualState:y},g={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=wf,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const N=me.now();this.renderScheduledAt<N&&(this.renderScheduledAt=N,zt.render(this.render,!1,!0))};const{latestValues:p,renderState:v}=y;this.latestValues=p,this.baseTarget={...p},this.initialValues=s.initial?{...p}:{},this.renderState=v,this.parent=i,this.props=s,this.presenceContext=r,this.depth=i?i.depth+1:0,this.reducedMotionConfig=f,this.skipAnimationsConfig=h,this.options=g,this.blockInitialAnimation=!!d,this.isControllingVariants=Gr(s),this.isVariantNode=F0(s),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(i&&i.current);const{willChange:b,...S}=this.scrapeMotionValuesFromProps(s,{},this);for(const N in S){const C=S[N];p[N]!==void 0&&fe(C)&&C.set(p[N])}}mount(i){if(this.hasBeenMounted)for(const s in this.initialValues)this.values.get(s)?.jump(this.initialValues[s]),this.latestValues[s]=this.initialValues[s];this.current=i,RT.set(i,this),this.projection&&!this.projection.instance&&this.projection.mount(i),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((s,r)=>this.bindToMotionValue(r,s)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(P0.current||OT(),this.shouldReduceMotion=Ic.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),sa(this.notifyUpdate),sa(this.render),this.valueSubscriptions.forEach(i=>i()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const i in this.events)this.events[i].clear();for(const i in this.features){const s=this.features[i];s&&(s.unmount(),s.isMounted=!1)}this.current=null}addChild(i){this.children.add(i),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(i)}removeChild(i){this.children.delete(i),this.enteringChildren&&this.enteringChildren.delete(i)}bindToMotionValue(i,s){if(this.valueSubscriptions.has(i)&&this.valueSubscriptions.get(i)(),s.accelerate&&oT.has(i)&&this.current instanceof HTMLElement){const{factory:d,keyframes:y,times:g,ease:p,duration:v}=s.accelerate,b=new C0({element:this.current,name:i,keyframes:y,times:g,ease:p,duration:Oe(v)}),S=d(b);this.valueSubscriptions.set(i,()=>{S(),b.cancel()});return}const r=_i.has(i);r&&this.onBindTransform&&this.onBindTransform();const f=s.on("change",d=>{this.latestValues[i]=d,this.props.onUpdate&&zt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let h;typeof window<"u"&&window.MotionCheckAppearSync&&(h=window.MotionCheckAppearSync(this,i,s)),this.valueSubscriptions.set(i,()=>{f(),h&&h(),s.owner&&s.stop()})}sortNodePosition(i){return!this.current||!this.sortInstanceNodePosition||this.type!==i.type?0:this.sortInstanceNodePosition(this.current,i.current)}updateFeatures(){let i="animation";for(i in _r){const s=_r[i];if(!s)continue;const{isEnabled:r,Feature:f}=s;if(!this.features[i]&&f&&r(this.props)&&(this.features[i]=new f(this)),this.features[i]){const h=this.features[i];h.isMounted?h.update():(h.mount(),h.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):te()}getStaticValue(i){return this.latestValues[i]}setStaticValue(i,s){this.latestValues[i]=s}update(i,s){(i.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=i,this.prevPresenceContext=this.presenceContext,this.presenceContext=s;for(let r=0;r<Dy.length;r++){const f=Dy[r];this.propEventSubscriptions[f]&&(this.propEventSubscriptions[f](),delete this.propEventSubscriptions[f]);const h="on"+f,d=i[h];d&&(this.propEventSubscriptions[f]=this.on(f,d))}this.prevMotionValues=zT(this,this.scrapeMotionValuesFromProps(i,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(i){return this.props.variants?this.props.variants[i]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(i){const s=this.getClosestVariantNode();if(s)return s.variantChildren&&s.variantChildren.add(i),()=>s.variantChildren.delete(i)}addValue(i,s){const r=this.values.get(i);s!==r&&(r&&this.removeValue(i),this.bindToMotionValue(i,s),this.values.set(i,s),this.latestValues[i]=s.get())}removeValue(i){this.values.delete(i);const s=this.valueSubscriptions.get(i);s&&(s(),this.valueSubscriptions.delete(i)),delete this.latestValues[i],this.removeValueFromRenderState(i,this.renderState)}hasValue(i){return this.values.has(i)}getValue(i,s){if(this.props.values&&this.props.values[i])return this.props.values[i];let r=this.values.get(i);return r===void 0&&s!==void 0&&(r=Ci(s===null?void 0:s,{owner:this}),this.addValue(i,r)),r}readValue(i,s){let r=this.latestValues[i]!==void 0||!this.current?this.latestValues[i]:this.getBaseTargetFromProps(this.props,i)??this.readValueFromInstance(this.current,i,this.options);return r!=null&&(typeof r=="string"&&(Pg(r)||Wg(r))?r=parseFloat(r):!CT(r)&&$e.test(s)&&(r=q0(i,s)),this.setBaseTarget(i,fe(r)?r.get():r)),fe(r)?r.get():r}setBaseTarget(i,s){this.baseTarget[i]=s}getBaseTarget(i){const{initial:s}=this.props;let r;if(typeof s=="string"||typeof s=="object"){const h=zf(this.props,s,this.presenceContext?.custom);h&&(r=h[i])}if(s&&r!==void 0)return r;const f=this.getBaseTargetFromProps(this.props,i);return f!==void 0&&!fe(f)?f:this.initialValues[i]!==void 0&&r===void 0?void 0:this.baseTarget[i]}on(i,s){return this.events[i]||(this.events[i]=new gf),this.events[i].add(s)}notify(i,...s){this.events[i]&&this.events[i].notify(...s)}scheduleRenderMicrotask(){_f.render(this.render)}}class W0 extends VT{constructor(){super(...arguments),this.KeyframeResolver=rT}sortInstanceNodePosition(i,s){return i.compareDocumentPosition(s)&2?1:-1}getBaseTargetFromProps(i,s){const r=i.style;return r?r[s]:void 0}removeValueFromRenderState(i,{vars:s,style:r}){delete s[i],delete r[i]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:i}=this.props;fe(i)&&(this.childSubscription=i.on("change",s=>{this.current&&(this.current.textContent=`${s}`)}))}}class ra{constructor(i){this.isMounted=!1,this.node=i}update(){}}function $0({top:a,left:i,right:s,bottom:r}){return{x:{min:i,max:s},y:{min:a,max:r}}}function LT({x:a,y:i}){return{top:i.min,right:a.max,bottom:i.max,left:a.min}}function BT(a,i){if(!i)return a;const s=i({x:a.left,y:a.top}),r=i({x:a.right,y:a.bottom});return{top:s.y,left:s.x,bottom:r.y,right:r.x}}function Ac(a){return a===void 0||a===1}function tf({scale:a,scaleX:i,scaleY:s}){return!Ac(a)||!Ac(i)||!Ac(s)}function wa(a){return tf(a)||I0(a)||a.z||a.rotate||a.rotateX||a.rotateY||a.skewX||a.skewY}function I0(a){return Oy(a.x)||Oy(a.y)}function Oy(a){return a&&a!=="0%"}function Vr(a,i,s){const r=a-s,f=i*r;return s+f}function _y(a,i,s,r,f){return f!==void 0&&(a=Vr(a,f,r)),Vr(a,s,r)+i}function ef(a,i=0,s=1,r,f){a.min=_y(a.min,i,s,r,f),a.max=_y(a.max,i,s,r,f)}function tv(a,{x:i,y:s}){ef(a.x,i.translate,i.scale,i.originPoint),ef(a.y,s.translate,s.scale,s.originPoint)}const Vy=.999999999999,Ly=1.0000000000001;function UT(a,i,s,r=!1){const f=s.length;if(!f)return;i.x=i.y=1;let h,d;for(let y=0;y<f;y++){h=s[y],d=h.projectionDelta;const{visualElement:g}=h.options;g&&g.props.style&&g.props.style.display==="contents"||(r&&h.options.layoutScroll&&h.scroll&&h!==h.root&&Ti(a,{x:-h.scroll.offset.x,y:-h.scroll.offset.y}),d&&(i.x*=d.x.scale,i.y*=d.y.scale,tv(a,d)),r&&wa(h.latestValues)&&Ti(a,h.latestValues,h.layout?.layoutBox))}i.x<Ly&&i.x>Vy&&(i.x=1),i.y<Ly&&i.y>Vy&&(i.y=1)}function ji(a,i){a.min=a.min+i,a.max=a.max+i}function By(a,i,s,r,f=.5){const h=kt(a.min,a.max,f);ef(a,i,s,h,r)}function Uy(a,i){return typeof a=="string"?parseFloat(a)/100*(i.max-i.min):a}function Ti(a,i,s){const r=s??a;By(a.x,Uy(i.x,r.x),i.scaleX,i.scale,i.originX),By(a.y,Uy(i.y,r.y),i.scaleY,i.scale,i.originY)}function ev(a,i){return $0(BT(a.getBoundingClientRect(),i))}function kT(a,i,s){const r=ev(a,s),{scroll:f}=i;return f&&(ji(r.x,f.offset.x),ji(r.y,f.offset.y)),r}const HT={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},qT=Oi.length;function GT(a,i,s){let r="",f=!0;for(let h=0;h<qT;h++){const d=Oi[h],y=a[d];if(y===void 0)continue;let g=!0;if(typeof y=="number")g=y===(d.startsWith("scale")?1:0);else{const p=parseFloat(y);g=d.startsWith("scale")?p===1:p===0}if(!g||s){const p=Y0(y,Of[d]);if(!g){f=!1;const v=HT[d]||d;r+=`${v}(${p}) `}s&&(i[d]=p)}}return r=r.trim(),s?r=s(i,f?"":r):f&&(r="none"),r}function kf(a,i,s){const{style:r,vars:f,transformOrigin:h}=a;let d=!1,y=!1;for(const g in i){const p=i[g];if(_i.has(g)){d=!0;continue}else if(d0(g)){f[g]=p;continue}else{const v=Y0(p,Of[g]);g.startsWith("origin")?(y=!0,h[g]=v):r[g]=v}}if(i.transform||(d||s?r.transform=GT(i,a.transform,s):r.transform&&(r.transform="none")),y){const{originX:g="50%",originY:p="50%",originZ:v=0}=h;r.transformOrigin=`${g} ${p} ${v}`}}function nv(a,{style:i,vars:s},r,f){const h=a.style;let d;for(d in i)h[d]=i[d];f?.applyProjectionStyles(h,r);for(d in s)h.setProperty(d,s[d])}function ky(a,i){return i.max===i.min?0:a/(i.max-i.min)*100}const zl={correct:(a,i)=>{if(!i.target)return a;if(typeof a=="string")if(P.test(a))a=parseFloat(a);else return a;const s=ky(a,i.target.x),r=ky(a,i.target.y);return`${s}% ${r}%`}},YT={correct:(a,{treeScale:i,projectionDelta:s})=>{const r=a,f=$e.parse(a);if(f.length>5)return r;const h=$e.createTransformer(a),d=typeof f[0]!="number"?1:0,y=s.x.scale*i.x,g=s.y.scale*i.y;f[0+d]/=y,f[1+d]/=g;const p=kt(y,g,.5);return typeof f[2+d]=="number"&&(f[2+d]/=p),typeof f[3+d]=="number"&&(f[3+d]/=p),h(f)}},nf={borderRadius:{...zl,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:zl,borderTopRightRadius:zl,borderBottomLeftRadius:zl,borderBottomRightRadius:zl,boxShadow:YT};function av(a,{layout:i,layoutId:s}){return _i.has(a)||a.startsWith("origin")||(i||s!==void 0)&&(!!nf[a]||a==="opacity")}function Hf(a,i,s){const r=a.style,f=i?.style,h={};if(!r)return h;for(const d in r)(fe(r[d])||f&&fe(f[d])||av(d,a)||s?.getValue(d)?.liveStyle!==void 0)&&(h[d]=r[d]);return h}function XT(a){return window.getComputedStyle(a)}class KT extends W0{constructor(){super(...arguments),this.type="html",this.renderInstance=nv}readValueFromInstance(i,s){if(_i.has(s))return this.projection?.isProjecting?Gc(s):cj(i,s);{const r=XT(i),f=(d0(s)?r.getPropertyValue(s):r[s])||0;return typeof f=="string"?f.trim():f}}measureInstanceViewportBox(i,{transformPagePoint:s}){return ev(i,s)}build(i,s,r){kf(i,s,r.transformTemplate)}scrapeMotionValuesFromProps(i,s,r){return Hf(i,s,r)}}const QT={offset:"stroke-dashoffset",array:"stroke-dasharray"},ZT={offset:"strokeDashoffset",array:"strokeDasharray"};function FT(a,i,s=1,r=0,f=!0){a.pathLength=1;const h=f?QT:ZT;a[h.offset]=`${-r}`,a[h.array]=`${i} ${s}`}const PT=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function iv(a,{attrX:i,attrY:s,attrScale:r,pathLength:f,pathSpacing:h=1,pathOffset:d=0,...y},g,p,v){if(kf(a,y,p),g){a.style.viewBox&&(a.attrs.viewBox=a.style.viewBox);return}a.attrs=a.style,a.style={};const{attrs:b,style:S}=a;b.transform&&(S.transform=b.transform,delete b.transform),(S.transform||b.transformOrigin)&&(S.transformOrigin=b.transformOrigin??"50% 50%",delete b.transformOrigin),S.transform&&(S.transformBox=v?.transformBox??"fill-box",delete b.transformBox);for(const N of PT)b[N]!==void 0&&(S[N]=b[N],delete b[N]);i!==void 0&&(b.x=i),s!==void 0&&(b.y=s),r!==void 0&&(b.scale=r),f!==void 0&&FT(b,f,h,d,!1)}const lv=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),sv=a=>typeof a=="string"&&a.toLowerCase()==="svg";function JT(a,i,s,r){nv(a,i,void 0,r);for(const f in i.attrs)a.setAttribute(lv.has(f)?f:Df(f),i.attrs[f])}function rv(a,i,s){const r=Hf(a,i,s);for(const f in a)if(fe(a[f])||fe(i[f])){const h=Oi.indexOf(f)!==-1?"attr"+f.charAt(0).toUpperCase()+f.substring(1):f;r[h]=a[f]}return r}class WT extends W0{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=te}getBaseTargetFromProps(i,s){return i[s]}readValueFromInstance(i,s){if(_i.has(s)){const r=H0(s);return r&&r.default||0}return s=lv.has(s)?s:Df(s),i.getAttribute(s)}scrapeMotionValuesFromProps(i,s,r){return rv(i,s,r)}build(i,s,r){iv(i,s,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(i,s,r,f){JT(i,s,r,f)}mount(i){this.isSVGTag=sv(i.tagName),super.mount(i)}}const $T=Uf.length;function ov(a){if(!a)return;if(!a.isControllingVariants){const s=a.parent?ov(a.parent)||{}:{};return a.props.initial!==void 0&&(s.initial=a.props.initial),s}const i={};for(let s=0;s<$T;s++){const r=Uf[s],f=a.props[r];(ql(f)||f===!1)&&(i[r]=f)}return i}function uv(a,i){if(!Array.isArray(i))return!1;const s=i.length;if(s!==a.length)return!1;for(let r=0;r<s;r++)if(i[r]!==a[r])return!1;return!0}const IT=[...Bf].reverse(),t5=Bf.length;function e5(a){return i=>Promise.all(i.map(({animation:s,options:r})=>Jj(a,s,r)))}function n5(a){let i=e5(a),s=Hy(),r=!0,f=!1;const h=p=>(v,b)=>{const S=Mi(a,b,p==="exit"?a.presenceContext?.custom:void 0);if(S){const{transition:N,transitionEnd:C,..._}=S;v={...v,..._,...C}}return v};function d(p){i=p(a)}function y(p){const{props:v}=a,b=ov(a.parent)||{},S=[],N=new Set;let C={},_=1/0;for(let B=0;B<t5;B++){const G=IT[B],k=s[G],Y=v[G]!==void 0?v[G]:b[G],Q=ql(Y),lt=G===p?k.isActive:null;lt===!1&&(_=B);let W=Y===b[G]&&Y!==v[G]&&Q;if(W&&(r||f)&&a.manuallyAnimateOnMount&&(W=!1),k.protectedKeys={...C},!k.isActive&&lt===null||!Y&&!k.prevProp||qr(Y)||typeof Y=="boolean")continue;if(G==="exit"&&k.isActive&&lt!==!0){k.prevResolvedValues&&(C={...C,...k.prevResolvedValues});continue}const tt=a5(k.prevProp,Y);let gt=tt||G===p&&k.isActive&&!W&&Q||B>_&&Q,nt=!1;const vt=Array.isArray(Y)?Y:[Y];let St=vt.reduce(h(G),{});lt===!1&&(St={});const{prevResolvedValues:ee={}}=k,Bt={...ee,...St},Tt=Z=>{gt=!0,N.has(Z)&&(nt=!0,N.delete(Z)),k.needsAnimating[Z]=!0;const ot=a.getValue(Z);ot&&(ot.liveStyle=!1)};for(const Z in Bt){const ot=St[Z],pt=ee[Z];if(C.hasOwnProperty(Z))continue;let E=!1;Fc(ot)&&Fc(pt)?E=!uv(ot,pt):E=ot!==pt,E?ot!=null?Tt(Z):N.add(Z):ot!==void 0&&N.has(Z)?Tt(Z):k.protectedKeys[Z]=!0}k.prevProp=Y,k.prevResolvedValues=St,k.isActive&&(C={...C,...St}),(r||f)&&a.blockInitialAnimation&&(gt=!1);const V=W&&tt;gt&&(!V||nt)&&S.push(...vt.map(Z=>{const ot={type:G};if(typeof Z=="string"&&(r||f)&&!V&&a.manuallyAnimateOnMount&&a.parent){const{parent:pt}=a,E=Mi(pt,Z);if(pt.enteringChildren&&E){const{delayChildren:q}=E.transition||{};ot.delay=z0(pt.enteringChildren,a,q)}}return{animation:Z,options:ot}}))}if(N.size){const B={};if(typeof v.initial!="boolean"){const G=Mi(a,Array.isArray(v.initial)?v.initial[0]:v.initial);G&&G.transition&&(B.transition=G.transition)}N.forEach(G=>{const k=a.getBaseTarget(G),Y=a.getValue(G);Y&&(Y.liveStyle=!0),B[G]=k??null}),S.push({animation:B})}let D=!!S.length;return r&&(v.initial===!1||v.initial===v.animate)&&!a.manuallyAnimateOnMount&&(D=!1),r=!1,f=!1,D?i(S):Promise.resolve()}function g(p,v){if(s[p].isActive===v)return Promise.resolve();a.variantChildren?.forEach(S=>S.animationState?.setActive(p,v)),s[p].isActive=v;const b=y(p);for(const S in s)s[S].protectedKeys={};return b}return{animateChanges:y,setActive:g,setAnimateFunction:d,getState:()=>s,reset:()=>{s=Hy(),f=!0}}}function a5(a,i){return typeof i=="string"?i!==a:Array.isArray(i)?!uv(i,a):!1}function Na(a=!1){return{isActive:a,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Hy(){return{animate:Na(!0),whileInView:Na(),whileHover:Na(),whileTap:Na(),whileDrag:Na(),whileFocus:Na(),exit:Na()}}function qy(a,i){a.min=i.min,a.max=i.max}function Je(a,i){qy(a.x,i.x),qy(a.y,i.y)}function Gy(a,i){a.translate=i.translate,a.scale=i.scale,a.originPoint=i.originPoint,a.origin=i.origin}const cv=1e-4,i5=1-cv,l5=1+cv,fv=.01,s5=0-fv,r5=0+fv;function pe(a){return a.max-a.min}function o5(a,i,s){return Math.abs(a-i)<=s}function Yy(a,i,s,r=.5){a.origin=r,a.originPoint=kt(i.min,i.max,a.origin),a.scale=pe(s)/pe(i),a.translate=kt(s.min,s.max,a.origin)-a.originPoint,(a.scale>=i5&&a.scale<=l5||isNaN(a.scale))&&(a.scale=1),(a.translate>=s5&&a.translate<=r5||isNaN(a.translate))&&(a.translate=0)}function Vl(a,i,s,r){Yy(a.x,i.x,s.x,r?r.originX:void 0),Yy(a.y,i.y,s.y,r?r.originY:void 0)}function Xy(a,i,s){a.min=s.min+i.min,a.max=a.min+pe(i)}function u5(a,i,s){Xy(a.x,i.x,s.x),Xy(a.y,i.y,s.y)}function Ky(a,i,s){a.min=i.min-s.min,a.max=a.min+pe(i)}function Lr(a,i,s){Ky(a.x,i.x,s.x),Ky(a.y,i.y,s.y)}function Qy(a,i,s,r,f){return a-=i,a=Vr(a,1/s,r),f!==void 0&&(a=Vr(a,1/f,r)),a}function c5(a,i=0,s=1,r=.5,f,h=a,d=a){if(sn.test(i)&&(i=parseFloat(i),i=kt(d.min,d.max,i/100)-d.min),typeof i!="number")return;let y=kt(h.min,h.max,r);a===h&&(y-=i),a.min=Qy(a.min,i,s,y,f),a.max=Qy(a.max,i,s,y,f)}function Zy(a,i,[s,r,f],h,d){c5(a,i[s],i[r],i[f],i.scale,h,d)}const f5=["x","scaleX","originX"],d5=["y","scaleY","originY"];function Fy(a,i,s,r){Zy(a.x,i,f5,s?s.x:void 0,r?r.x:void 0),Zy(a.y,i,d5,s?s.y:void 0,r?r.y:void 0)}function Py(a){return a.translate===0&&a.scale===1}function dv(a){return Py(a.x)&&Py(a.y)}function Jy(a,i){return a.min===i.min&&a.max===i.max}function h5(a,i){return Jy(a.x,i.x)&&Jy(a.y,i.y)}function Wy(a,i){return Math.round(a.min)===Math.round(i.min)&&Math.round(a.max)===Math.round(i.max)}function hv(a,i){return Wy(a.x,i.x)&&Wy(a.y,i.y)}function $y(a){return pe(a.x)/pe(a.y)}function Iy(a,i){return a.translate===i.translate&&a.scale===i.scale&&a.originPoint===i.originPoint}function an(a){return[a("x"),a("y")]}function m5(a,i,s){let r="";const f=a.x.translate/i.x,h=a.y.translate/i.y,d=s?.z||0;if((f||h||d)&&(r=`translate3d(${f}px, ${h}px, ${d}px) `),(i.x!==1||i.y!==1)&&(r+=`scale(${1/i.x}, ${1/i.y}) `),s){const{transformPerspective:p,rotate:v,rotateX:b,rotateY:S,skewX:N,skewY:C}=s;p&&(r=`perspective(${p}px) ${r}`),v&&(r+=`rotate(${v}deg) `),b&&(r+=`rotateX(${b}deg) `),S&&(r+=`rotateY(${S}deg) `),N&&(r+=`skewX(${N}deg) `),C&&(r+=`skewY(${C}deg) `)}const y=a.x.scale*i.x,g=a.y.scale*i.y;return(y!==1||g!==1)&&(r+=`scale(${y}, ${g})`),r||"none"}const mv=["TopLeft","TopRight","BottomLeft","BottomRight"],p5=mv.length,tg=a=>typeof a=="string"?parseFloat(a):a,eg=a=>typeof a=="number"||P.test(a);function y5(a,i,s,r,f,h){f?(a.opacity=kt(0,s.opacity??1,g5(r)),a.opacityExit=kt(i.opacity??1,0,v5(r))):h&&(a.opacity=kt(i.opacity??1,s.opacity??1,r));for(let d=0;d<p5;d++){const y=`border${mv[d]}Radius`;let g=ng(i,y),p=ng(s,y);if(g===void 0&&p===void 0)continue;g||(g=0),p||(p=0),g===0||p===0||eg(g)===eg(p)?(a[y]=Math.max(kt(tg(g),tg(p),r),0),(sn.test(p)||sn.test(g))&&(a[y]+="%")):a[y]=p}(i.rotate||s.rotate)&&(a.rotate=kt(i.rotate||0,s.rotate||0,r))}function ng(a,i){return a[i]!==void 0?a[i]:a.borderRadius}const g5=pv(0,.5,s0),v5=pv(.5,.95,Ke);function pv(a,i,s){return r=>r<a?0:r>i?1:s(kl(a,i,r))}function x5(a,i,s){const r=fe(a)?a:Ci(a);return r.start(Rf("",r,i,s)),r.animation}function Gl(a,i,s,r={passive:!0}){return a.addEventListener(i,s,r),()=>a.removeEventListener(i,s)}const b5=(a,i)=>a.depth-i.depth;class S5{constructor(){this.children=[],this.isDirty=!1}add(i){pf(this.children,i),this.isDirty=!0}remove(i){Rr(this.children,i),this.isDirty=!0}forEach(i){this.isDirty&&this.children.sort(b5),this.isDirty=!1,this.children.forEach(i)}}function j5(a,i){const s=me.now(),r=({timestamp:f})=>{const h=f-s;h>=i&&(sa(r),a(h-i))};return zt.setup(r,!0),()=>sa(r)}function Nr(a){return fe(a)?a.get():a}class T5{constructor(){this.members=[]}add(i){pf(this.members,i);for(let s=this.members.length-1;s>=0;s--){const r=this.members[s];if(r===i||r===this.lead||r===this.prevLead)continue;const f=r.instance;(!f||f.isConnected===!1)&&!r.snapshot&&(Rr(this.members,r),r.unmount())}i.scheduleRender()}remove(i){if(Rr(this.members,i),i===this.prevLead&&(this.prevLead=void 0),i===this.lead){const s=this.members[this.members.length-1];s&&this.promote(s)}}relegate(i){for(let s=this.members.indexOf(i)-1;s>=0;s--){const r=this.members[s];if(r.isPresent!==!1&&r.instance?.isConnected!==!1)return this.promote(r),!0}return!1}promote(i,s){const r=this.lead;if(i!==r&&(this.prevLead=r,this.lead=i,i.show(),r)){r.updateSnapshot(),i.scheduleRender();const{layoutDependency:f}=r.options,{layoutDependency:h}=i.options;(f===void 0||f!==h)&&(i.resumeFrom=r,s&&(r.preserveOpacity=!0),r.snapshot&&(i.snapshot=r.snapshot,i.snapshot.latestValues=r.animationValues||r.latestValues),i.root?.isUpdating&&(i.isLayoutDirty=!0)),i.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(i=>{i.options.onExitComplete?.(),i.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(i=>i.instance&&i.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}}const wr={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Mc=["","X","Y","Z"],E5=1e3;let A5=0;function Nc(a,i,s,r){const{latestValues:f}=i;f[a]&&(s[a]=f[a],i.setStaticValue(a,0),r&&(r[a]=0))}function yv(a){if(a.hasCheckedOptimisedAppear=!0,a.root===a)return;const{visualElement:i}=a.options;if(!i)return;const s=L0(i);if(window.MotionHasOptimisedAnimation(s,"transform")){const{layout:f,layoutId:h}=a.options;window.MotionCancelOptimisedAnimation(s,"transform",zt,!(f||h))}const{parent:r}=a;r&&!r.hasCheckedOptimisedAppear&&yv(r)}function gv({attachResizeListener:a,defaultParent:i,measureScroll:s,checkIsScrollRoot:r,resetTransform:f}){return class{constructor(d={},y=i?.()){this.id=A5++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(w5),this.nodes.forEach(D5),this.nodes.forEach(O5),this.nodes.forEach(C5)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=d,this.root=y?y.root||y:this,this.path=y?[...y.path,y]:[],this.parent=y,this.depth=y?y.depth+1:0;for(let g=0;g<this.path.length;g++)this.path[g].shouldResetTransform=!0;this.root===this&&(this.nodes=new S5)}addEventListener(d,y){return this.eventHandlers.has(d)||this.eventHandlers.set(d,new gf),this.eventHandlers.get(d).add(y)}notifyListeners(d,...y){const g=this.eventHandlers.get(d);g&&g.notify(...y)}hasListeners(d){return this.eventHandlers.has(d)}mount(d){if(this.instance)return;this.isSVG=Lf(d)&&!NT(d),this.instance=d;const{layoutId:y,layout:g,visualElement:p}=this.options;if(p&&!p.current&&p.mount(d),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(g||y)&&(this.isLayoutDirty=!0),a){let v,b=0;const S=()=>this.root.updateBlockedByResize=!1;zt.read(()=>{b=window.innerWidth}),a(d,()=>{const N=window.innerWidth;N!==b&&(b=N,this.root.updateBlockedByResize=!0,v&&v(),v=j5(S,250),wr.hasAnimatedSinceResize&&(wr.hasAnimatedSinceResize=!1,this.nodes.forEach(lg)))})}y&&this.root.registerSharedNode(y,this),this.options.animate!==!1&&p&&(y||g)&&this.addEventListener("didUpdate",({delta:v,hasLayoutChanged:b,hasRelativeLayoutChanged:S,layout:N})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const C=this.options.transition||p.getDefaultTransition()||U5,{onLayoutAnimationStart:_,onLayoutAnimationComplete:D}=p.getProps(),B=!this.targetLayout||!hv(this.targetLayout,N),G=!b&&S;if(this.options.layoutRoot||this.resumeFrom||G||b&&(B||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const k={...Cf(C,"layout"),onPlay:_,onComplete:D};(p.shouldReduceMotion||this.options.layoutRoot)&&(k.delay=0,k.type=!1),this.startAnimation(k),this.setAnimationOrigin(v,G)}else b||lg(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=N})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const d=this.getStack();d&&d.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),sa(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(_5),this.animationId++)}getTransformTemplate(){const{visualElement:d}=this.options;return d&&d.getProps().transformTemplate}willUpdate(d=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&yv(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let v=0;v<this.path.length;v++){const b=this.path[v];b.shouldResetTransform=!0,(typeof b.latestValues.x=="string"||typeof b.latestValues.y=="string")&&(b.isLayoutDirty=!0),b.updateScroll("snapshot"),b.options.layoutRoot&&b.willUpdate(!1)}const{layoutId:y,layout:g}=this.options;if(y===void 0&&!g)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),d&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(ag);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(ig);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(z5),this.nodes.forEach(M5),this.nodes.forEach(N5)):this.nodes.forEach(ig),this.clearAllSnapshots();const y=me.now();ue.delta=on(0,1e3/60,y-ue.timestamp),ue.timestamp=y,ue.isProcessing=!0,vc.update.process(ue),vc.preRender.process(ue),vc.render.process(ue),ue.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,_f.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(R5),this.sharedNodes.forEach(V5)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,zt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){zt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!pe(this.snapshot.measuredBox.x)&&!pe(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let g=0;g<this.path.length;g++)this.path[g].updateScroll();const d=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected=te(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:y}=this.options;y&&y.notify("LayoutMeasure",this.layout.layoutBox,d?d.layoutBox:void 0)}updateScroll(d="measure"){let y=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===d&&(y=!1),y&&this.instance){const g=r(this.instance);this.scroll={animationId:this.root.animationId,phase:d,isRoot:g,offset:s(this.instance),wasRoot:this.scroll?this.scroll.isRoot:g}}}resetTransform(){if(!f)return;const d=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,y=this.projectionDelta&&!dv(this.projectionDelta),g=this.getTransformTemplate(),p=g?g(this.latestValues,""):void 0,v=p!==this.prevTransformTemplateValue;d&&this.instance&&(y||wa(this.latestValues)||v)&&(f(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(d=!0){const y=this.measurePageBox();let g=this.removeElementScroll(y);return d&&(g=this.removeTransform(g)),k5(g),{animationId:this.root.animationId,measuredBox:y,layoutBox:g,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:d}=this.options;if(!d)return te();const y=d.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(H5))){const{scroll:p}=this.root;p&&(ji(y.x,p.offset.x),ji(y.y,p.offset.y))}return y}removeElementScroll(d){const y=te();if(Je(y,d),this.scroll?.wasRoot)return y;for(let g=0;g<this.path.length;g++){const p=this.path[g],{scroll:v,options:b}=p;p!==this.root&&v&&b.layoutScroll&&(v.wasRoot&&Je(y,d),ji(y.x,v.offset.x),ji(y.y,v.offset.y))}return y}applyTransform(d,y=!1){const g=te();Je(g,d);for(let p=0;p<this.path.length;p++){const v=this.path[p];!y&&v.options.layoutScroll&&v.scroll&&v!==v.root&&Ti(g,{x:-v.scroll.offset.x,y:-v.scroll.offset.y}),wa(v.latestValues)&&Ti(g,v.latestValues,v.layout?.layoutBox)}return wa(this.latestValues)&&Ti(g,this.latestValues,this.layout?.layoutBox),g}removeTransform(d){const y=te();Je(y,d);for(let g=0;g<this.path.length;g++){const p=this.path[g];if(!wa(p.latestValues))continue;let v;p.instance&&(tf(p.latestValues)&&p.updateSnapshot(),v=te(),Je(v,p.measurePageBox())),Fy(y,p.latestValues,p.snapshot?.layoutBox,v)}return wa(this.latestValues)&&Fy(y,this.latestValues),y}setTargetDelta(d){this.targetDelta=d,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(d){this.options={...this.options,...d,crossfade:d.crossfade!==void 0?d.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==ue.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(d=!1){const y=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=y.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=y.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=y.isSharedProjectionDirty);const g=!!this.resumingFrom||this!==y;if(!(d||g&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:v,layoutId:b}=this.options;if(!this.layout||!(v||b))return;this.resolvedRelativeTargetAt=ue.timestamp;const S=this.getClosestProjectingParent();S&&this.linkedParentVersion!==S.layoutVersion&&!S.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(S&&S.layout?this.createRelativeTarget(S,this.layout.layoutBox,S.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=te(),this.targetWithTransforms=te()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),u5(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Je(this.target,this.layout.layoutBox),tv(this.target,this.targetDelta)):Je(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,S&&!!S.resumingFrom==!!this.resumingFrom&&!S.options.layoutScroll&&S.target&&this.animationProgress!==1?this.createRelativeTarget(S,this.target,S.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||tf(this.parent.latestValues)||I0(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(d,y,g){this.relativeParent=d,this.linkedParentVersion=d.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=te(),this.relativeTargetOrigin=te(),Lr(this.relativeTargetOrigin,y,g),Je(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){const d=this.getLead(),y=!!this.resumingFrom||this!==d;let g=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(g=!1),y&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(g=!1),this.resolvedRelativeTargetAt===ue.timestamp&&(g=!1),g)return;const{layout:p,layoutId:v}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||v))return;Je(this.layoutCorrected,this.layout.layoutBox);const b=this.treeScale.x,S=this.treeScale.y;UT(this.layoutCorrected,this.treeScale,this.path,y),d.layout&&!d.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(d.target=d.layout.layoutBox,d.targetWithTransforms=te());const{target:N}=d;if(!N){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Gy(this.prevProjectionDelta.x,this.projectionDelta.x),Gy(this.prevProjectionDelta.y,this.projectionDelta.y)),Vl(this.projectionDelta,this.layoutCorrected,N,this.latestValues),(this.treeScale.x!==b||this.treeScale.y!==S||!Iy(this.projectionDelta.x,this.prevProjectionDelta.x)||!Iy(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",N))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(d=!0){if(this.options.visualElement?.scheduleRender(),d){const y=this.getStack();y&&y.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Si(),this.projectionDelta=Si(),this.projectionDeltaWithTransform=Si()}setAnimationOrigin(d,y=!1){const g=this.snapshot,p=g?g.latestValues:{},v={...this.latestValues},b=Si();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!y;const S=te(),N=g?g.source:void 0,C=this.layout?this.layout.source:void 0,_=N!==C,D=this.getStack(),B=!D||D.members.length<=1,G=!!(_&&!B&&this.options.crossfade===!0&&!this.path.some(B5));this.animationProgress=0;let k;this.mixTargetDelta=Y=>{const Q=Y/1e3;sg(b.x,d.x,Q),sg(b.y,d.y,Q),this.setTargetDelta(b),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Lr(S,this.layout.layoutBox,this.relativeParent.layout.layoutBox),L5(this.relativeTarget,this.relativeTargetOrigin,S,Q),k&&h5(this.relativeTarget,k)&&(this.isProjectionDirty=!1),k||(k=te()),Je(k,this.relativeTarget)),_&&(this.animationValues=v,y5(v,p,this.latestValues,Q,G,B)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=Q},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(d){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(sa(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=zt.update(()=>{wr.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ci(0)),this.motionValue.jump(0,!1),this.currentAnimation=x5(this.motionValue,[0,1e3],{...d,velocity:0,isSync:!0,onUpdate:y=>{this.mixTargetDelta(y),d.onUpdate&&d.onUpdate(y)},onStop:()=>{},onComplete:()=>{d.onComplete&&d.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const d=this.getStack();d&&d.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(E5),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const d=this.getLead();let{targetWithTransforms:y,target:g,layout:p,latestValues:v}=d;if(!(!y||!g||!p)){if(this!==d&&this.layout&&p&&vv(this.options.animationType,this.layout.layoutBox,p.layoutBox)){g=this.target||te();const b=pe(this.layout.layoutBox.x);g.x.min=d.target.x.min,g.x.max=g.x.min+b;const S=pe(this.layout.layoutBox.y);g.y.min=d.target.y.min,g.y.max=g.y.min+S}Je(y,g),Ti(y,v),Vl(this.projectionDeltaWithTransform,this.layoutCorrected,y,v)}}registerSharedNode(d,y){this.sharedNodes.has(d)||this.sharedNodes.set(d,new T5),this.sharedNodes.get(d).add(y);const p=y.options.initialPromotionConfig;y.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(y):void 0})}isLead(){const d=this.getStack();return d?d.lead===this:!0}getLead(){const{layoutId:d}=this.options;return d?this.getStack()?.lead||this:this}getPrevLead(){const{layoutId:d}=this.options;return d?this.getStack()?.prevLead:void 0}getStack(){const{layoutId:d}=this.options;if(d)return this.root.sharedNodes.get(d)}promote({needsReset:d,transition:y,preserveFollowOpacity:g}={}){const p=this.getStack();p&&p.promote(this,g),d&&(this.projectionDelta=void 0,this.needsReset=!0),y&&this.setOptions({transition:y})}relegate(){const d=this.getStack();return d?d.relegate(this):!1}resetSkewAndRotation(){const{visualElement:d}=this.options;if(!d)return;let y=!1;const{latestValues:g}=d;if((g.z||g.rotate||g.rotateX||g.rotateY||g.rotateZ||g.skewX||g.skewY)&&(y=!0),!y)return;const p={};g.z&&Nc("z",d,p,this.animationValues);for(let v=0;v<Mc.length;v++)Nc(`rotate${Mc[v]}`,d,p,this.animationValues),Nc(`skew${Mc[v]}`,d,p,this.animationValues);d.render();for(const v in p)d.setStaticValue(v,p[v]),this.animationValues&&(this.animationValues[v]=p[v]);d.scheduleRender()}applyProjectionStyles(d,y){if(!this.instance||this.isSVG)return;if(!this.isVisible){d.visibility="hidden";return}const g=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,d.visibility="",d.opacity="",d.pointerEvents=Nr(y?.pointerEvents)||"",d.transform=g?g(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(d.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,d.pointerEvents=Nr(y?.pointerEvents)||""),this.hasProjected&&!wa(this.latestValues)&&(d.transform=g?g({},""):"none",this.hasProjected=!1);return}d.visibility="";const v=p.animationValues||p.latestValues;this.applyTransformsToTarget();let b=m5(this.projectionDeltaWithTransform,this.treeScale,v);g&&(b=g(v,b)),d.transform=b;const{x:S,y:N}=this.projectionDelta;d.transformOrigin=`${S.origin*100}% ${N.origin*100}% 0`,p.animationValues?d.opacity=p===this?v.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:d.opacity=p===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const C in nf){if(v[C]===void 0)continue;const{correct:_,applyTo:D,isCSSVariable:B}=nf[C],G=b==="none"?v[C]:_(v[C],p);if(D){const k=D.length;for(let Y=0;Y<k;Y++)d[D[Y]]=G}else B?this.options.visualElement.renderState.vars[C]=G:d[C]=G}this.options.layoutId&&(d.pointerEvents=p===this?Nr(y?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(d=>d.currentAnimation?.stop()),this.root.nodes.forEach(ag),this.root.sharedNodes.clear()}}}function M5(a){a.updateLayout()}function N5(a){const i=a.resumeFrom?.snapshot||a.snapshot;if(a.isLead()&&a.layout&&i&&a.hasListeners("didUpdate")){const{layoutBox:s,measuredBox:r}=a.layout,{animationType:f}=a.options,h=i.source!==a.layout.source;f==="size"?an(v=>{const b=h?i.measuredBox[v]:i.layoutBox[v],S=pe(b);b.min=s[v].min,b.max=b.min+S}):vv(f,i.layoutBox,s)&&an(v=>{const b=h?i.measuredBox[v]:i.layoutBox[v],S=pe(s[v]);b.max=b.min+S,a.relativeTarget&&!a.currentAnimation&&(a.isProjectionDirty=!0,a.relativeTarget[v].max=a.relativeTarget[v].min+S)});const d=Si();Vl(d,s,i.layoutBox);const y=Si();h?Vl(y,a.applyTransform(r,!0),i.measuredBox):Vl(y,s,i.layoutBox);const g=!dv(d);let p=!1;if(!a.resumeFrom){const v=a.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:b,layout:S}=v;if(b&&S){const N=te();Lr(N,i.layoutBox,b.layoutBox);const C=te();Lr(C,s,S.layoutBox),hv(N,C)||(p=!0),v.options.layoutRoot&&(a.relativeTarget=C,a.relativeTargetOrigin=N,a.relativeParent=v)}}}a.notifyListeners("didUpdate",{layout:s,snapshot:i,delta:y,layoutDelta:d,hasLayoutChanged:g,hasRelativeLayoutChanged:p})}else if(a.isLead()){const{onExitComplete:s}=a.options;s&&s()}a.options.transition=void 0}function w5(a){a.parent&&(a.isProjecting()||(a.isProjectionDirty=a.parent.isProjectionDirty),a.isSharedProjectionDirty||(a.isSharedProjectionDirty=!!(a.isProjectionDirty||a.parent.isProjectionDirty||a.parent.isSharedProjectionDirty)),a.isTransformDirty||(a.isTransformDirty=a.parent.isTransformDirty))}function C5(a){a.isProjectionDirty=a.isSharedProjectionDirty=a.isTransformDirty=!1}function R5(a){a.clearSnapshot()}function ag(a){a.clearMeasurements()}function ig(a){a.isLayoutDirty=!1}function z5(a){const{visualElement:i}=a.options;i&&i.getProps().onBeforeLayoutMeasure&&i.notify("BeforeLayoutMeasure"),a.resetTransform()}function lg(a){a.finishAnimation(),a.targetDelta=a.relativeTarget=a.target=void 0,a.isProjectionDirty=!0}function D5(a){a.resolveTargetDelta()}function O5(a){a.calcProjection()}function _5(a){a.resetSkewAndRotation()}function V5(a){a.removeLeadSnapshot()}function sg(a,i,s){a.translate=kt(i.translate,0,s),a.scale=kt(i.scale,1,s),a.origin=i.origin,a.originPoint=i.originPoint}function rg(a,i,s,r){a.min=kt(i.min,s.min,r),a.max=kt(i.max,s.max,r)}function L5(a,i,s,r){rg(a.x,i.x,s.x,r),rg(a.y,i.y,s.y,r)}function B5(a){return a.animationValues&&a.animationValues.opacityExit!==void 0}const U5={duration:.45,ease:[.4,0,.1,1]},og=a=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(a),ug=og("applewebkit/")&&!og("chrome/")?Math.round:Ke;function cg(a){a.min=ug(a.min),a.max=ug(a.max)}function k5(a){cg(a.x),cg(a.y)}function vv(a,i,s){return a==="position"||a==="preserve-aspect"&&!o5($y(i),$y(s),.2)}function H5(a){return a!==a.root&&a.scroll?.wasRoot}const q5=gv({attachResizeListener:(a,i)=>Gl(a,"resize",i),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),wc={current:void 0},xv=gv({measureScroll:a=>({x:a.scrollLeft,y:a.scrollTop}),defaultParent:()=>{if(!wc.current){const a=new q5({});a.mount(window),a.setOptions({layoutScroll:!0}),wc.current=a}return wc.current},resetTransform:(a,i)=>{a.style.transform=i!==void 0?i:"none"},checkIsScrollRoot:a=>window.getComputedStyle(a).position==="fixed"}),bv=A.createContext({transformPagePoint:a=>a,isStatic:!1,reducedMotion:"never"});function G5(a=!0){const i=A.useContext(mf);if(i===null)return[!0,null];const{isPresent:s,onExitComplete:r,register:f}=i,h=A.useId();A.useEffect(()=>{if(a)return f(h)},[a]);const d=A.useCallback(()=>a&&r&&r(h),[h,r,a]);return!s&&r?[!1,d]:[!0]}const Sv=A.createContext({strict:!1}),fg={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let dg=!1;function Y5(){if(dg)return;const a={};for(const i in fg)a[i]={isEnabled:s=>fg[i].some(r=>!!s[r])};J0(a),dg=!0}function jv(){return Y5(),_T()}function X5(a){const i=jv();for(const s in a)i[s]={...i[s],...a[s]};J0(i)}const K5=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Br(a){return a.startsWith("while")||a.startsWith("drag")&&a!=="draggable"||a.startsWith("layout")||a.startsWith("onTap")||a.startsWith("onPan")||a.startsWith("onLayout")||K5.has(a)}let Tv=a=>!Br(a);function Q5(a){typeof a=="function"&&(Tv=i=>i.startsWith("on")?!Br(i):a(i))}try{Q5(require("@emotion/is-prop-valid").default)}catch{}function Z5(a,i,s){const r={};for(const f in a)f==="values"&&typeof a.values=="object"||(Tv(f)||s===!0&&Br(f)||!i&&!Br(f)||a.draggable&&f.startsWith("onDrag"))&&(r[f]=a[f]);return r}const Yr=A.createContext({});function F5(a,i){if(Gr(a)){const{initial:s,animate:r}=a;return{initial:s===!1||ql(s)?s:void 0,animate:ql(r)?r:void 0}}return a.inherit!==!1?i:{}}function P5(a){const{initial:i,animate:s}=F5(a,A.useContext(Yr));return A.useMemo(()=>({initial:i,animate:s}),[hg(i),hg(s)])}function hg(a){return Array.isArray(a)?a.join(" "):a}const qf=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Ev(a,i,s){for(const r in i)!fe(i[r])&&!av(r,s)&&(a[r]=i[r])}function J5({transformTemplate:a},i){return A.useMemo(()=>{const s=qf();return kf(s,i,a),Object.assign({},s.vars,s.style)},[i])}function W5(a,i){const s=a.style||{},r={};return Ev(r,s,a),Object.assign(r,J5(a,i)),r}function $5(a,i){const s={},r=W5(a,i);return a.drag&&a.dragListener!==!1&&(s.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=a.drag===!0?"none":`pan-${a.drag==="x"?"y":"x"}`),a.tabIndex===void 0&&(a.onTap||a.onTapStart||a.whileTap)&&(s.tabIndex=0),s.style=r,s}const Av=()=>({...qf(),attrs:{}});function I5(a,i,s,r){const f=A.useMemo(()=>{const h=Av();return iv(h,i,sv(r),a.transformTemplate,a.style),{...h.attrs,style:{...h.style}}},[i]);if(a.style){const h={};Ev(h,a.style,a),f.style={...h,...f.style}}return f}const tE=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Gf(a){return typeof a!="string"||a.includes("-")?!1:!!(tE.indexOf(a)>-1||/[A-Z]/u.test(a))}function eE(a,i,s,{latestValues:r},f,h=!1,d){const g=(d??Gf(a)?I5:$5)(i,r,f,a),p=Z5(i,typeof a=="string",h),v=a!==A.Fragment?{...p,...g,ref:s}:{},{children:b}=i,S=A.useMemo(()=>fe(b)?b.get():b,[b]);return A.createElement(a,{...v,children:S})}function nE({scrapeMotionValuesFromProps:a,createRenderState:i},s,r,f){return{latestValues:aE(s,r,f,a),renderState:i()}}function aE(a,i,s,r){const f={},h=r(a,{});for(const S in h)f[S]=Nr(h[S]);let{initial:d,animate:y}=a;const g=Gr(a),p=F0(a);i&&p&&!g&&a.inherit!==!1&&(d===void 0&&(d=i.initial),y===void 0&&(y=i.animate));let v=s?s.initial===!1:!1;v=v||d===!1;const b=v?y:d;if(b&&typeof b!="boolean"&&!qr(b)){const S=Array.isArray(b)?b:[b];for(let N=0;N<S.length;N++){const C=zf(a,S[N]);if(C){const{transitionEnd:_,transition:D,...B}=C;for(const G in B){let k=B[G];if(Array.isArray(k)){const Y=v?k.length-1:0;k=k[Y]}k!==null&&(f[G]=k)}for(const G in _)f[G]=_[G]}}}return f}const Mv=a=>(i,s)=>{const r=A.useContext(Yr),f=A.useContext(mf),h=()=>nE(a,i,r,f);return s?h():nS(h)},iE=Mv({scrapeMotionValuesFromProps:Hf,createRenderState:qf}),lE=Mv({scrapeMotionValuesFromProps:rv,createRenderState:Av}),sE=Symbol.for("motionComponentSymbol");function rE(a,i,s){const r=A.useRef(s);A.useInsertionEffect(()=>{r.current=s});const f=A.useRef(null);return A.useCallback(h=>{h&&a.onMount?.(h);const d=r.current;if(typeof d=="function")if(h){const y=d(h);typeof y=="function"&&(f.current=y)}else f.current?(f.current(),f.current=null):d(h);else d&&(d.current=h);i&&(h?i.mount(h):i.unmount())},[i])}const Nv=A.createContext({});function vi(a){return a&&typeof a=="object"&&Object.prototype.hasOwnProperty.call(a,"current")}function oE(a,i,s,r,f,h){const{visualElement:d}=A.useContext(Yr),y=A.useContext(Sv),g=A.useContext(mf),p=A.useContext(bv),v=p.reducedMotion,b=p.skipAnimations,S=A.useRef(null),N=A.useRef(!1);r=r||y.renderer,!S.current&&r&&(S.current=r(a,{visualState:i,parent:d,props:s,presenceContext:g,blockInitialAnimation:g?g.initial===!1:!1,reducedMotionConfig:v,skipAnimations:b,isSVG:h}),N.current&&S.current&&(S.current.manuallyAnimateOnMount=!0));const C=S.current,_=A.useContext(Nv);C&&!C.projection&&f&&(C.type==="html"||C.type==="svg")&&uE(S.current,s,f,_);const D=A.useRef(!1);A.useInsertionEffect(()=>{C&&D.current&&C.update(s,g)});const B=s[V0],G=A.useRef(!!B&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(B)&&window.MotionHasOptimisedAnimation?.(B));return iS(()=>{N.current=!0,C&&(D.current=!0,window.MotionIsMounted=!0,C.updateFeatures(),C.scheduleRenderMicrotask(),G.current&&C.animationState&&C.animationState.animateChanges())}),A.useEffect(()=>{C&&(!G.current&&C.animationState&&C.animationState.animateChanges(),G.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(B)}),G.current=!1),C.enteringChildren=void 0)}),C}function uE(a,i,s,r){const{layoutId:f,layout:h,drag:d,dragConstraints:y,layoutScroll:g,layoutRoot:p,layoutCrossfade:v}=i;a.projection=new s(a.latestValues,i["data-framer-portal-id"]?void 0:wv(a.parent)),a.projection.setOptions({layoutId:f,layout:h,alwaysMeasureLayout:!!d||y&&vi(y),visualElement:a,animationType:typeof h=="string"?h:"both",initialPromotionConfig:r,crossfade:v,layoutScroll:g,layoutRoot:p})}function wv(a){if(a)return a.options.allowProjection!==!1?a.projection:wv(a.parent)}function Cc(a,{forwardMotionProps:i=!1,type:s}={},r,f){r&&X5(r);const h=s?s==="svg":Gf(a),d=h?lE:iE;function y(p,v){let b;const S={...A.useContext(bv),...p,layoutId:cE(p)},{isStatic:N}=S,C=P5(p),_=d(p,N);if(!N&&typeof window<"u"){fE();const D=dE(S);b=D.MeasureLayout,C.visualElement=oE(a,_,S,f,D.ProjectionNode,h)}return c.jsxs(Yr.Provider,{value:C,children:[b&&C.visualElement?c.jsx(b,{visualElement:C.visualElement,...S}):null,eE(a,p,rE(_,C.visualElement,v),_,N,i,h)]})}y.displayName=`motion.${typeof a=="string"?a:`create(${a.displayName??a.name??""})`}`;const g=A.forwardRef(y);return g[sE]=a,g}function cE({layoutId:a}){const i=A.useContext(Fg).id;return i&&a!==void 0?i+"-"+a:a}function fE(a,i){A.useContext(Sv).strict}function dE(a){const i=jv(),{drag:s,layout:r}=i;if(!s&&!r)return{};const f={...s,...r};return{MeasureLayout:s?.isEnabled(a)||r?.isEnabled(a)?f.MeasureLayout:void 0,ProjectionNode:f.ProjectionNode}}function hE(a,i){if(typeof Proxy>"u")return Cc;const s=new Map,r=(h,d)=>Cc(h,d,a,i),f=(h,d)=>r(h,d);return new Proxy(f,{get:(h,d)=>d==="create"?r:(s.has(d)||s.set(d,Cc(d,void 0,a,i)),s.get(d))})}const mE=(a,i)=>i.isSVG??Gf(a)?new WT(i):new KT(i,{allowProjection:a!==A.Fragment});class pE extends ra{constructor(i){super(i),i.animationState||(i.animationState=n5(i))}updateAnimationControlsSubscription(){const{animate:i}=this.node.getProps();qr(i)&&(this.unmountControls=i.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:i}=this.node.getProps(),{animate:s}=this.node.prevProps||{};i!==s&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let yE=0;class gE extends ra{constructor(){super(...arguments),this.id=yE++}update(){if(!this.node.presenceContext)return;const{isPresent:i,onExitComplete:s}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||i===r)return;const f=this.node.animationState.setActive("exit",!i);s&&!i&&f.then(()=>{s(this.id)})}mount(){const{register:i,onExitComplete:s}=this.node.presenceContext||{};s&&s(this.id),i&&(this.unmount=i(this.id))}unmount(){}}const vE={animation:{Feature:pE},exit:{Feature:gE}};function Jl(a){return{point:{x:a.pageX,y:a.pageY}}}const xE=a=>i=>Vf(i)&&a(i,Jl(i));function Ll(a,i,s,r){return Gl(a,i,xE(s),r)}const Cv=({current:a})=>a?a.ownerDocument.defaultView:null,mg=(a,i)=>Math.abs(a-i);function bE(a,i){const s=mg(a.x,i.x),r=mg(a.y,i.y);return Math.sqrt(s**2+r**2)}const pg=new Set(["auto","scroll"]);class Rv{constructor(i,s,{transformPagePoint:r,contextWindow:f=window,dragSnapToOrigin:h=!1,distanceThreshold:d=3,element:y}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=N=>{this.handleScroll(N.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=vr(this.lastRawMoveEventInfo,this.transformPagePoint));const N=Rc(this.lastMoveEventInfo,this.history),C=this.startEvent!==null,_=bE(N.offset,{x:0,y:0})>=this.distanceThreshold;if(!C&&!_)return;const{point:D}=N,{timestamp:B}=ue;this.history.push({...D,timestamp:B});const{onStart:G,onMove:k}=this.handlers;C||(G&&G(this.lastMoveEvent,N),this.startEvent=this.lastMoveEvent),k&&k(this.lastMoveEvent,N)},this.handlePointerMove=(N,C)=>{this.lastMoveEvent=N,this.lastRawMoveEventInfo=C,this.lastMoveEventInfo=vr(C,this.transformPagePoint),zt.update(this.updatePoint,!0)},this.handlePointerUp=(N,C)=>{this.end();const{onEnd:_,onSessionEnd:D,resumeAnimation:B}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&B&&B(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const G=Rc(N.type==="pointercancel"?this.lastMoveEventInfo:vr(C,this.transformPagePoint),this.history);this.startEvent&&_&&_(N,G),D&&D(N,G)},!Vf(i))return;this.dragSnapToOrigin=h,this.handlers=s,this.transformPagePoint=r,this.distanceThreshold=d,this.contextWindow=f||window;const g=Jl(i),p=vr(g,this.transformPagePoint),{point:v}=p,{timestamp:b}=ue;this.history=[{...v,timestamp:b}];const{onSessionStart:S}=s;S&&S(i,Rc(p,this.history)),this.removeListeners=Zl(Ll(this.contextWindow,"pointermove",this.handlePointerMove),Ll(this.contextWindow,"pointerup",this.handlePointerUp),Ll(this.contextWindow,"pointercancel",this.handlePointerUp)),y&&this.startScrollTracking(y)}startScrollTracking(i){let s=i.parentElement;for(;s;){const r=getComputedStyle(s);(pg.has(r.overflowX)||pg.has(r.overflowY))&&this.scrollPositions.set(s,{x:s.scrollLeft,y:s.scrollTop}),s=s.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(i){const s=this.scrollPositions.get(i);if(!s)return;const r=i===window,f=r?{x:window.scrollX,y:window.scrollY}:{x:i.scrollLeft,y:i.scrollTop},h={x:f.x-s.x,y:f.y-s.y};h.x===0&&h.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=h.x,this.lastMoveEventInfo.point.y+=h.y):this.history.length>0&&(this.history[0].x-=h.x,this.history[0].y-=h.y),this.scrollPositions.set(i,f),zt.update(this.updatePoint,!0))}updateHandlers(i){this.handlers=i}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),sa(this.updatePoint)}}function vr(a,i){return i?{point:i(a.point)}:a}function yg(a,i){return{x:a.x-i.x,y:a.y-i.y}}function Rc({point:a},i){return{point:a,delta:yg(a,zv(i)),offset:yg(a,SE(i)),velocity:jE(i,.1)}}function SE(a){return a[0]}function zv(a){return a[a.length-1]}function jE(a,i){if(a.length<2)return{x:0,y:0};let s=a.length-1,r=null;const f=zv(a);for(;s>=0&&(r=a[s],!(f.timestamp-r.timestamp>Oe(i)));)s--;if(!r)return{x:0,y:0};r===a[0]&&a.length>2&&f.timestamp-r.timestamp>Oe(i)*2&&(r=a[1]);const h=Xe(f.timestamp-r.timestamp);if(h===0)return{x:0,y:0};const d={x:(f.x-r.x)/h,y:(f.y-r.y)/h};return d.x===1/0&&(d.x=0),d.y===1/0&&(d.y=0),d}function TE(a,{min:i,max:s},r){return i!==void 0&&a<i?a=r?kt(i,a,r.min):Math.max(a,i):s!==void 0&&a>s&&(a=r?kt(s,a,r.max):Math.min(a,s)),a}function gg(a,i,s){return{min:i!==void 0?a.min+i:void 0,max:s!==void 0?a.max+s-(a.max-a.min):void 0}}function EE(a,{top:i,left:s,bottom:r,right:f}){return{x:gg(a.x,s,f),y:gg(a.y,i,r)}}function vg(a,i){let s=i.min-a.min,r=i.max-a.max;return i.max-i.min<a.max-a.min&&([s,r]=[r,s]),{min:s,max:r}}function AE(a,i){return{x:vg(a.x,i.x),y:vg(a.y,i.y)}}function ME(a,i){let s=.5;const r=pe(a),f=pe(i);return f>r?s=kl(i.min,i.max-r,a.min):r>f&&(s=kl(a.min,a.max-f,i.min)),on(0,1,s)}function NE(a,i){const s={};return i.min!==void 0&&(s.min=i.min-a.min),i.max!==void 0&&(s.max=i.max-a.min),s}const af=.35;function wE(a=af){return a===!1?a=0:a===!0&&(a=af),{x:xg(a,"left","right"),y:xg(a,"top","bottom")}}function xg(a,i,s){return{min:bg(a,i),max:bg(a,s)}}function bg(a,i){return typeof a=="number"?a:a[i]||0}const CE=new WeakMap;class RE{constructor(i){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=te(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=i}start(i,{snapToCursor:s=!1,distanceThreshold:r}={}){const{presenceContext:f}=this.visualElement;if(f&&f.isPresent===!1)return;const h=b=>{s&&this.snapToCursor(Jl(b).point),this.stopAnimation()},d=(b,S)=>{const{drag:N,dragPropagation:C,onDragStart:_}=this.getProps();if(N&&!C&&(this.openDragLock&&this.openDragLock(),this.openDragLock=cT(N),!this.openDragLock))return;this.latestPointerEvent=b,this.latestPanInfo=S,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),an(B=>{let G=this.getAxisMotionValue(B).get()||0;if(sn.test(G)){const{projection:k}=this.visualElement;if(k&&k.layout){const Y=k.layout.layoutBox[B];Y&&(G=pe(Y)*(parseFloat(G)/100))}}this.originPoint[B]=G}),_&&zt.update(()=>_(b,S),!1,!0),Pc(this.visualElement,"transform");const{animationState:D}=this.visualElement;D&&D.setActive("whileDrag",!0)},y=(b,S)=>{this.latestPointerEvent=b,this.latestPanInfo=S;const{dragPropagation:N,dragDirectionLock:C,onDirectionLock:_,onDrag:D}=this.getProps();if(!N&&!this.openDragLock)return;const{offset:B}=S;if(C&&this.currentDirection===null){this.currentDirection=DE(B),this.currentDirection!==null&&_&&_(this.currentDirection);return}this.updateAxis("x",S.point,B),this.updateAxis("y",S.point,B),this.visualElement.render(),D&&zt.update(()=>D(b,S),!1,!0)},g=(b,S)=>{this.latestPointerEvent=b,this.latestPanInfo=S,this.stop(b,S),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>{const{dragSnapToOrigin:b}=this.getProps();(b||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:v}=this.getProps();this.panSession=new Rv(i,{onSessionStart:h,onStart:d,onMove:y,onSessionEnd:g,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:v,distanceThreshold:r,contextWindow:Cv(this.visualElement),element:this.visualElement.current})}stop(i,s){const r=i||this.latestPointerEvent,f=s||this.latestPanInfo,h=this.isDragging;if(this.cancel(),!h||!f||!r)return;const{velocity:d}=f;this.startAnimation(d);const{onDragEnd:y}=this.getProps();y&&zt.postRender(()=>y(r,f))}cancel(){this.isDragging=!1;const{projection:i,animationState:s}=this.visualElement;i&&(i.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),s&&s.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(i,s,r){const{drag:f}=this.getProps();if(!r||!xr(i,f,this.currentDirection))return;const h=this.getAxisMotionValue(i);let d=this.originPoint[i]+r[i];this.constraints&&this.constraints[i]&&(d=TE(d,this.constraints[i],this.elastic[i])),h.set(d)}resolveConstraints(){const{dragConstraints:i,dragElastic:s}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,f=this.constraints;i&&vi(i)?this.constraints||(this.constraints=this.resolveRefConstraints()):i&&r?this.constraints=EE(r.layoutBox,i):this.constraints=!1,this.elastic=wE(s),f!==this.constraints&&!vi(i)&&r&&this.constraints&&!this.hasMutatedConstraints&&an(h=>{this.constraints!==!1&&this.getAxisMotionValue(h)&&(this.constraints[h]=NE(r.layoutBox[h],this.constraints[h]))})}resolveRefConstraints(){const{dragConstraints:i,onMeasureDragConstraints:s}=this.getProps();if(!i||!vi(i))return!1;const r=i.current,{projection:f}=this.visualElement;if(!f||!f.layout)return!1;const h=kT(r,f.root,this.visualElement.getTransformPagePoint());let d=AE(f.layout.layoutBox,h);if(s){const y=s(LT(d));this.hasMutatedConstraints=!!y,y&&(d=$0(y))}return d}startAnimation(i){const{drag:s,dragMomentum:r,dragElastic:f,dragTransition:h,dragSnapToOrigin:d,onDragTransitionEnd:y}=this.getProps(),g=this.constraints||{},p=an(v=>{if(!xr(v,s,this.currentDirection))return;let b=g&&g[v]||{};d&&(b={min:0,max:0});const S=f?200:1e6,N=f?40:1e7,C={type:"inertia",velocity:r?i[v]:0,bounceStiffness:S,bounceDamping:N,timeConstant:750,restDelta:1,restSpeed:10,...h,...b};return this.startAxisValueAnimation(v,C)});return Promise.all(p).then(y)}startAxisValueAnimation(i,s){const r=this.getAxisMotionValue(i);return Pc(this.visualElement,i),r.start(Rf(i,r,0,s,this.visualElement,!1))}stopAnimation(){an(i=>this.getAxisMotionValue(i).stop())}getAxisMotionValue(i){const s=`_drag${i.toUpperCase()}`,r=this.visualElement.getProps(),f=r[s];return f||this.visualElement.getValue(i,(r.initial?r.initial[i]:void 0)||0)}snapToCursor(i){an(s=>{const{drag:r}=this.getProps();if(!xr(s,r,this.currentDirection))return;const{projection:f}=this.visualElement,h=this.getAxisMotionValue(s);if(f&&f.layout){const{min:d,max:y}=f.layout.layoutBox[s],g=h.get()||0;h.set(i[s]-kt(d,y,.5)+g)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:i,dragConstraints:s}=this.getProps(),{projection:r}=this.visualElement;if(!vi(s)||!r||!this.constraints)return;this.stopAnimation();const f={x:0,y:0};an(d=>{const y=this.getAxisMotionValue(d);if(y&&this.constraints!==!1){const g=y.get();f[d]=ME({min:g,max:g},this.constraints[d])}});const{transformTemplate:h}=this.visualElement.getProps();this.visualElement.current.style.transform=h?h({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),an(d=>{if(!xr(d,i,null))return;const y=this.getAxisMotionValue(d),{min:g,max:p}=this.constraints[d];y.set(kt(g,p,f[d]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;CE.set(this.visualElement,this);const i=this.visualElement.current,s=Ll(i,"pointerdown",p=>{const{drag:v,dragListener:b=!0}=this.getProps(),S=p.target,N=S!==i&&yT(S);v&&b&&!N&&this.start(p)});let r;const f=()=>{const{dragConstraints:p}=this.getProps();vi(p)&&p.current&&(this.constraints=this.resolveRefConstraints(),r||(r=zE(i,p.current,()=>this.scalePositionWithinConstraints())))},{projection:h}=this.visualElement,d=h.addEventListener("measure",f);h&&!h.layout&&(h.root&&h.root.updateScroll(),h.updateLayout()),zt.read(f);const y=Gl(window,"resize",()=>this.scalePositionWithinConstraints()),g=h.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:v})=>{this.isDragging&&v&&(an(b=>{const S=this.getAxisMotionValue(b);S&&(this.originPoint[b]+=p[b].translate,S.set(S.get()+p[b].translate))}),this.visualElement.render())}));return()=>{y(),s(),d(),g&&g(),r&&r()}}getProps(){const i=this.visualElement.getProps(),{drag:s=!1,dragDirectionLock:r=!1,dragPropagation:f=!1,dragConstraints:h=!1,dragElastic:d=af,dragMomentum:y=!0}=i;return{...i,drag:s,dragDirectionLock:r,dragPropagation:f,dragConstraints:h,dragElastic:d,dragMomentum:y}}}function Sg(a){let i=!0;return()=>{if(i){i=!1;return}a()}}function zE(a,i,s){const r=Cy(a,Sg(s)),f=Cy(i,Sg(s));return()=>{r(),f()}}function xr(a,i,s){return(i===!0||i===a)&&(s===null||s===a)}function DE(a,i=10){let s=null;return Math.abs(a.y)>i?s="y":Math.abs(a.x)>i&&(s="x"),s}class OE extends ra{constructor(i){super(i),this.removeGroupControls=Ke,this.removeListeners=Ke,this.controls=new RE(i)}mount(){const{dragControls:i}=this.node.getProps();i&&(this.removeGroupControls=i.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Ke}update(){const{dragControls:i}=this.node.getProps(),{dragControls:s}=this.node.prevProps||{};i!==s&&(this.removeGroupControls(),i&&(this.removeGroupControls=i.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const zc=a=>(i,s)=>{a&&zt.update(()=>a(i,s),!1,!0)};class _E extends ra{constructor(){super(...arguments),this.removePointerDownListener=Ke}onPointerDown(i){this.session=new Rv(i,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Cv(this.node)})}createPanHandlers(){const{onPanSessionStart:i,onPanStart:s,onPan:r,onPanEnd:f}=this.node.getProps();return{onSessionStart:zc(i),onStart:zc(s),onMove:zc(r),onEnd:(h,d)=>{delete this.session,f&&zt.postRender(()=>f(h,d))}}}mount(){this.removePointerDownListener=Ll(this.node.current,"pointerdown",i=>this.onPointerDown(i))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let Dc=!1;class VE extends A.Component{componentDidMount(){const{visualElement:i,layoutGroup:s,switchLayoutGroup:r,layoutId:f}=this.props,{projection:h}=i;h&&(s.group&&s.group.add(h),r&&r.register&&f&&r.register(h),Dc&&h.root.didUpdate(),h.addEventListener("animationComplete",()=>{this.safeToRemove()}),h.setOptions({...h.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),wr.hasEverUpdated=!0}getSnapshotBeforeUpdate(i){const{layoutDependency:s,visualElement:r,drag:f,isPresent:h}=this.props,{projection:d}=r;return d&&(d.isPresent=h,i.layoutDependency!==s&&d.setOptions({...d.options,layoutDependency:s}),Dc=!0,f||i.layoutDependency!==s||s===void 0||i.isPresent!==h?d.willUpdate():this.safeToRemove(),i.isPresent!==h&&(h?d.promote():d.relegate()||zt.postRender(()=>{const y=d.getStack();(!y||!y.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:i}=this.props.visualElement;i&&(i.root.didUpdate(),_f.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:i,layoutGroup:s,switchLayoutGroup:r}=this.props,{projection:f}=i;Dc=!0,f&&(f.scheduleCheckAfterUnmount(),s&&s.group&&s.group.remove(f),r&&r.deregister&&r.deregister(f))}safeToRemove(){const{safeToRemove:i}=this.props;i&&i()}render(){return null}}function Dv(a){const[i,s]=G5(),r=A.useContext(Fg);return c.jsx(VE,{...a,layoutGroup:r,switchLayoutGroup:A.useContext(Nv),isPresent:i,safeToRemove:s})}const LE={pan:{Feature:_E},drag:{Feature:OE,ProjectionNode:xv,MeasureLayout:Dv}};function jg(a,i,s){const{props:r}=a;a.animationState&&r.whileHover&&a.animationState.setActive("whileHover",s==="Start");const f="onHover"+s,h=r[f];h&&zt.postRender(()=>h(i,Jl(i)))}class BE extends ra{mount(){const{current:i}=this.node;i&&(this.unmount=dT(i,(s,r)=>(jg(this.node,r,"Start"),f=>jg(this.node,f,"End"))))}unmount(){}}class UE extends ra{constructor(){super(...arguments),this.isActive=!1}onFocus(){let i=!1;try{i=this.node.current.matches(":focus-visible")}catch{i=!0}!i||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Zl(Gl(this.node.current,"focus",()=>this.onFocus()),Gl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Tg(a,i,s){const{props:r}=a;if(a.current instanceof HTMLButtonElement&&a.current.disabled)return;a.animationState&&r.whileTap&&a.animationState.setActive("whileTap",s==="Start");const f="onTap"+(s==="End"?"":s),h=r[f];h&&zt.postRender(()=>h(i,Jl(i)))}class kE extends ra{mount(){const{current:i}=this.node;if(!i)return;const{globalTapTarget:s,propagate:r}=this.node.props;this.unmount=vT(i,(f,h)=>(Tg(this.node,h,"Start"),(d,{success:y})=>Tg(this.node,d,y?"End":"Cancel")),{useGlobalTarget:s,stopPropagation:r?.tap===!1})}unmount(){}}const lf=new WeakMap,Oc=new WeakMap,HE=a=>{const i=lf.get(a.target);i&&i(a)},qE=a=>{a.forEach(HE)};function GE({root:a,...i}){const s=a||document;Oc.has(s)||Oc.set(s,{});const r=Oc.get(s),f=JSON.stringify(i);return r[f]||(r[f]=new IntersectionObserver(qE,{root:a,...i})),r[f]}function YE(a,i,s){const r=GE(i);return lf.set(a,s),r.observe(a),()=>{lf.delete(a),r.unobserve(a)}}const XE={some:0,all:1};class KE extends ra{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:i={}}=this.node.getProps(),{root:s,margin:r,amount:f="some",once:h}=i,d={root:s?s.current:void 0,rootMargin:r,threshold:typeof f=="number"?f:XE[f]},y=g=>{const{isIntersecting:p}=g;if(this.isInView===p||(this.isInView=p,h&&!p&&this.hasEnteredView))return;p&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",p);const{onViewportEnter:v,onViewportLeave:b}=this.node.getProps(),S=p?v:b;S&&S(g)};return YE(this.node.current,d,y)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:i,prevProps:s}=this.node;["amount","margin","root"].some(QE(i,s))&&this.startObserver()}unmount(){}}function QE({viewport:a={}},{viewport:i={}}={}){return s=>a[s]!==i[s]}const ZE={inView:{Feature:KE},tap:{Feature:kE},focus:{Feature:UE},hover:{Feature:BE}},FE={layout:{ProjectionNode:xv,MeasureLayout:Dv}},PE={...vE,...ZE,...LE,...FE},Ut=hE(PE,mE);const Ov=(...a)=>a.filter((i,s,r)=>!!i&&i.trim()!==""&&r.indexOf(i)===s).join(" ").trim();const JE=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();const WE=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(i,s,r)=>r?r.toUpperCase():s.toLowerCase());const Eg=a=>{const i=WE(a);return i.charAt(0).toUpperCase()+i.slice(1)};var $E={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const IE=a=>{for(const i in a)if(i.startsWith("aria-")||i==="role"||i==="title")return!0;return!1};const tA=A.forwardRef(({color:a="currentColor",size:i=24,strokeWidth:s=2,absoluteStrokeWidth:r,className:f="",children:h,iconNode:d,...y},g)=>A.createElement("svg",{ref:g,...$E,width:i,height:i,stroke:a,strokeWidth:r?Number(s)*24/Number(i):s,className:Ov("lucide",f),...!h&&!IE(y)&&{"aria-hidden":"true"},...y},[...d.map(([p,v])=>A.createElement(p,v)),...Array.isArray(h)?h:[h]]));const Dt=(a,i)=>{const s=A.forwardRef(({className:r,...f},h)=>A.createElement(tA,{ref:h,iconNode:i,className:Ov(`lucide-${JE(Eg(a))}`,`lucide-${a}`,r),...f}));return s.displayName=Eg(a),s};const eA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],sf=Dt("arrow-right",eA);const nA=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Ei=Dt("award",nA);const aA=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Yl=Dt("book-open",aA);const iA=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],Ag=Dt("box",iA);const lA=[["path",{d:"M12 18V5",key:"adv99a"}],["path",{d:"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4",key:"1e3is1"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5",key:"1gqd8o"}],["path",{d:"M17.997 5.125a4 4 0 0 1 2.526 5.77",key:"iwvgf7"}],["path",{d:"M18 18a4 4 0 0 0 2-7.464",key:"efp6ie"}],["path",{d:"M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",key:"1gq6am"}],["path",{d:"M6 18a4 4 0 0 1-2-7.464",key:"k1g0md"}],["path",{d:"M6.003 5.125a4 4 0 0 0-2.526 5.77",key:"q97ue3"}]],Oa=Dt("brain",lA);const sA=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],_v=Dt("calculator",sA);const rA=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Mg=Dt("calendar",rA);const oA=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],uA=Dt("check",oA);const cA=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],fA=Dt("copy",cA);const dA=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ng=Dt("eye",dA);const hA=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],Vv=Dt("gamepad-2",hA);const mA=[["path",{d:"M15 6a9 9 0 0 0-9 9V3",key:"1cii5b"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}]],wg=Dt("git-branch",mA);const pA=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Lv=Dt("globe",pA);const yA=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Bv=Dt("history",yA);const gA=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Yf=Dt("layers",gA);const vA=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Xf=Dt("lightbulb",vA);const xA=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],bA=Dt("menu",xA);const SA=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],jA=Dt("play",SA);const TA=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],Uv=Dt("rocket",TA);const EA=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],AA=Dt("rotate-ccw",EA);const MA=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],kv=Dt("shield",MA);const NA=[["path",{d:"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2",key:"wuwx1p"}]],Ur=Dt("sigma",NA);const wA=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],CA=Dt("target",wA);const RA=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Bl=Dt("trending-up",RA);const zA=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],DA=Dt("x",zA);const OA=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],la=Dt("zap",OA),_A=[{path:"/",label:"首頁",icon:Yl},{path:"/basics",label:"基礎概念",icon:Oa},{path:"/mathematics",label:"數學原理",icon:Ur},{path:"/architecture",label:"架構詳解",icon:Yf},{path:"/history",label:"歷史發展",icon:Bv},{path:"/future",label:"未來展望",icon:Uv},{path:"/interactive",label:"互動演示",icon:Vv}];function VA(){const a=zn(),[i,s]=A.useState(!1);return c.jsxs("div",{className:"app",children:[c.jsxs("aside",{className:`sidebar ${i?"mobile-open":""}`,children:[c.jsxs("div",{className:"sidebar-header",children:[c.jsxs(Ut.div,{className:"logo",initial:{scale:.8,opacity:0},animate:{scale:1,opacity:1},transition:{duration:.5},children:[c.jsx(Oa,{className:"logo-icon"}),c.jsx("span",{className:"logo-text",children:"Transformer"})]}),c.jsx("button",{className:"mobile-menu-close",onClick:()=>s(!1),children:c.jsx(DA,{size:24})})]}),c.jsx("nav",{className:"sidebar-nav",children:_A.map((r,f)=>{const h=r.icon,d=a.pathname===r.path;return c.jsx(Ut.div,{initial:{x:-20,opacity:0},animate:{x:0,opacity:1},transition:{delay:f*.1},children:c.jsxs(Ai,{to:r.path,className:`nav-item ${d?"active":""}`,onClick:()=>s(!1),children:[c.jsx(h,{size:20}),c.jsx("span",{children:r.label}),d&&c.jsx(Ut.div,{className:"nav-indicator",layoutId:"nav-indicator",transition:{type:"spring",stiffness:300,damping:30}})]})},r.path)})}),c.jsx("div",{className:"sidebar-footer",children:c.jsx("p",{className:"footer-text",children:"深度學習教學平台"})})]}),c.jsxs("main",{className:"main-content",children:[c.jsxs("header",{className:"top-header",children:[c.jsx("button",{className:"mobile-menu-toggle",onClick:()=>s(!0),children:c.jsx(bA,{size:24})}),c.jsxs("div",{className:"header-content",children:[c.jsxs("h1",{className:"header-title",children:[c.jsx("span",{className:"gradient-text",children:"Transformer"})," 深度教學"]}),c.jsx("p",{className:"header-subtitle",children:"探索注意力機制的奧秘"})]})]}),c.jsx(Ut.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.3},className:"content-wrapper",children:c.jsx(b2,{})},a.pathname)]}),c.jsx("style",{children:`
        .app {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          width: 280px;
          height: 100vh;
          background: var(--background-secondary);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          z-index: 100;
          transition: transform 0.3s ease;
        }

        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          color: var(--primary);
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .mobile-menu-close {
          display: none;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
        }

        .sidebar-nav {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          margin-bottom: 0.5rem;
          border-radius: 0.75rem;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.2s;
          position: relative;
          overflow: hidden;
        }

        .nav-item:hover {
          background: var(--background-tertiary);
          color: var(--text);
        }

        .nav-item.active {
          background: var(--primary);
          color: white;
        }

        .nav-indicator {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--secondary);
          border-radius: 0 3px 3px 0;
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--border);
        }

        .footer-text {
          font-size: 0.875rem;
          color: var(--text-muted);
          text-align: center;
        }

        .main-content {
          flex: 1;
          margin-left: 280px;
          min-height: 100vh;
        }

        .top-header {
          padding: 2rem 3rem;
          background: var(--background-secondary);
          border-bottom: 1px solid var(--border);
        }

        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
          margin-bottom: 1rem;
        }

        .header-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .header-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .content-wrapper {
          padding: 2rem 3rem;
        }

        @media (max-width: 1024px) {
          .main-content {
            margin-left: 0;
          }

          .sidebar {
            transform: translateX(-100%);
          }

          .sidebar.mobile-open {
            transform: translateX(0);
          }

          .mobile-menu-toggle {
            display: block;
          }

          .mobile-menu-close {
            display: block;
          }

          .content-wrapper {
            padding: 1.5rem;
          }

          .top-header {
            padding: 1.5rem;
          }
        }
      `})]})}function I({children:a,className:i="",hover:s=!0}){return c.jsxs(Ut.div,{className:`card ${i}`,...s?{whileHover:{y:-5,boxShadow:"0 20px 40px rgba(0,0,0,0.3)"},transition:{duration:.2}}:{},children:[a,c.jsx("style",{children:`
        .card {
          background: var(--background-secondary);
          border-radius: 1rem;
          padding: 1.5rem;
          border: 1px solid var(--border);
          transition: border-color 0.2s;
        }

        .card:hover {
          border-color: var(--primary);
        }
      `})]})}function Lt({title:a,subtitle:i,children:s,icon:r}){return c.jsxs("section",{className:"section",children:[c.jsxs("div",{className:"section-header",children:[r&&c.jsx("div",{className:"section-icon",children:r}),c.jsxs("div",{children:[c.jsx("h2",{className:"section-title",children:a}),i&&c.jsx("p",{className:"section-subtitle",children:i})]})]}),c.jsx("div",{className:"section-content",children:s}),c.jsx("style",{children:`
        .section {
          margin-bottom: 3rem;
        }

        .section-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .section-icon {
          width: 48px;
          height: 48px;
          background: var(--gradient-1);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 0.25rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .section-content {
          padding-left: 0;
        }
      `})]})}const LA=[{icon:Oa,title:"基礎概念",description:"了解 Transformer 的核心思想與基本架構",color:"#6366f1",link:"/basics"},{icon:Ur,title:"數學原理",description:"深入探討 Self-Attention 的數學公式與推導",color:"#06b6d4",link:"/mathematics"},{icon:Yf,title:"架構詳解",description:"解析 Encoder-Decoder 結構與多頭注意力",color:"#f472b6",link:"/architecture"},{icon:Vv,title:"互動演示",description:"透過可視化互動深入理解運作機制",color:"#10b981",link:"/interactive"}];function BA(){return c.jsxs("div",{className:"home",children:[c.jsxs("section",{className:"hero",children:[c.jsxs(Ut.div,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.6},className:"hero-content",children:[c.jsxs("h1",{className:"hero-title",children:["掌握 ",c.jsx("span",{className:"gradient-text",children:"Transformer"})," 架構"]}),c.jsx("p",{className:"hero-subtitle",children:"從 Attention Is All You Need 到現代大型語言模型， 探索改變深度學習領域的革新性架構"}),c.jsxs("div",{className:"hero-actions",children:[c.jsxs(Ai,{to:"/basics",className:"btn btn-primary",children:["開始學習 ",c.jsx(sf,{size:18})]}),c.jsx(Ai,{to:"/interactive",className:"btn btn-secondary",children:"互動演示"})]})]}),c.jsx(Ut.div,{initial:{opacity:0,scale:.8},animate:{opacity:1,scale:1},transition:{duration:.8,delay:.2},className:"hero-visual",children:c.jsxs("div",{className:"transformer-diagram",children:[c.jsx("div",{className:"diagram-layer",children:"輸入嵌入"}),c.jsx("div",{className:"diagram-layer",children:"位置編碼"}),c.jsx("div",{className:"diagram-layer attention",children:"Self-Attention"}),c.jsx("div",{className:"diagram-layer",children:"多頭注意力"}),c.jsx("div",{className:"diagram-layer",children:"前饋網絡"}),c.jsx("div",{className:"diagram-layer output",children:"輸出"})]})})]}),c.jsxs("section",{className:"features-section",children:[c.jsxs(Ut.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},className:"section-header",children:[c.jsx("h2",{className:"section-title",children:"學習路徑"}),c.jsx("p",{className:"section-description",children:"系統化的學習內容，從基礎到進階逐步掌握"})]}),c.jsx("div",{className:"features-grid",children:LA.map((a,i)=>{const s=a.icon;return c.jsx(Ut.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.4,delay:i*.1},children:c.jsx(Ai,{to:a.link,className:"feature-card-link",children:c.jsxs(I,{className:"feature-card",children:[c.jsx("div",{className:"feature-icon",style:{background:`linear-gradient(135deg, ${a.color}22, ${a.color}11)`},children:c.jsx(s,{size:28,style:{color:a.color}})}),c.jsx("h3",{className:"feature-title",children:a.title}),c.jsx("p",{className:"feature-description",children:a.description}),c.jsx("div",{className:"feature-arrow",children:c.jsx(sf,{size:18})})]})})},a.title)})})]}),c.jsx("section",{className:"stats-section",children:c.jsxs("div",{className:"stats-grid",children:[c.jsxs(Ut.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},transition:{duration:.4},className:"stat-card",children:[c.jsx("div",{className:"stat-number",children:"2017"}),c.jsx("div",{className:"stat-label",children:"Transformer 誕生"})]}),c.jsxs(Ut.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},transition:{duration:.4,delay:.1},className:"stat-card",children:[c.jsx("div",{className:"stat-number",children:"N×N"}),c.jsx("div",{className:"stat-label",children:"Attention 矩陣"})]}),c.jsxs(Ut.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},transition:{duration:.4,delay:.2},className:"stat-card",children:[c.jsx("div",{className:"stat-number",children:"O(1)"}),c.jsx("div",{className:"stat-label",children:"序列操作複雜度"})]}),c.jsxs(Ut.div,{initial:{scale:.9,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},transition:{duration:.4,delay:.3},className:"stat-card",children:[c.jsx("div",{className:"stat-number",children:"175B+"}),c.jsx("div",{className:"stat-label",children:"現代模型參數"})]})]})}),c.jsx("style",{children:`
        .home {
          max-width: 1200px;
          margin: 0 auto;
        }

        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          padding: 3rem 0;
          align-items: center;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.8;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.875rem 1.5rem;
          border-radius: 0.75rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s;
        }

        .btn-primary {
          background: var(--gradient-1);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
        }

        .btn-secondary {
          background: var(--background-tertiary);
          color: var(--text);
          border: 1px solid var(--border);
        }

        .btn-secondary:hover {
          background: var(--background);
          border-color: var(--primary);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .transformer-diagram {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 2rem;
          background: var(--background-secondary);
          border-radius: 1rem;
          border: 1px solid var(--border);
        }

        .diagram-layer {
          padding: 1rem 2rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
          text-align: center;
          font-weight: 500;
          font-size: 0.875rem;
          border: 1px solid var(--border);
          transition: all 0.3s;
        }

        .diagram-layer:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }

        .diagram-layer.attention {
          background: var(--gradient-1);
          border: none;
          color: white;
        }

        .diagram-layer.output {
          background: var(--gradient-2);
          border: none;
          color: white;
        }

        .features-section {
          margin-top: 4rem;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .section-description {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .feature-card-link {
          text-decoration: none;
          display: block;
        }

        .feature-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .feature-icon {
          width: 56px;
          height: 56px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--text);
        }

        .feature-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .feature-arrow {
          position: absolute;
          right: 1rem;
          bottom: 1rem;
          color: var(--primary);
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.2s;
        }

        .feature-card:hover .feature-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .stats-section {
          margin-top: 4rem;
          padding: 3rem 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          background: var(--background-secondary);
          border-radius: 1rem;
          padding: 2rem;
          text-align: center;
          border: 1px solid var(--border);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        @media (max-width: 968px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-visual {
            order: -1;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function za({formula:a,displayMode:i=!1,className:s=""}){A.useEffect(()=>{},[a]);try{const r=ub.renderToString(a,{displayMode:i,throwOnError:!1,trust:!0});return c.jsx("span",{className:s,dangerouslySetInnerHTML:{__html:r}})}catch{return c.jsx("span",{className:"math-error",children:"公式渲染錯誤"})}}function Zt({formula:a,title:i,description:s}){return c.jsxs("div",{className:"math-display-container",children:[i&&c.jsx("h4",{className:"math-title",children:i}),s&&c.jsx("p",{className:"math-description",children:s}),c.jsx("div",{className:"math-display",children:c.jsx(za,{formula:a,displayMode:!0})}),c.jsx("style",{children:`
        .math-display-container {
          margin: 2rem 0;
          padding: 1.5rem;
          background: var(--background-secondary);
          border-radius: 1rem;
          border: 1px solid var(--border);
        }

        .math-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .math-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .math-display {
          overflow-x: auto;
          overflow-y: hidden;
        }
      `})]})}function Ni({code:a,language:i="typescript",title:s}){const[r,f]=A.useState(!1),h=async()=>{await navigator.clipboard.writeText(a),f(!0),setTimeout(()=>f(!1),2e3)};return c.jsxs("div",{className:"code-block-container",children:[s&&c.jsx("div",{className:"code-title",children:s}),c.jsxs("div",{className:"code-header",children:[c.jsx("span",{className:"code-language",children:i}),c.jsxs(Ut.button,{className:"copy-button",onClick:h,whileHover:{scale:1.05},whileTap:{scale:.95},children:[r?c.jsx(uA,{size:16}):c.jsx(fA,{size:16}),r?"已複製":"複製"]})]}),c.jsx("pre",{className:"code-block",children:c.jsx("code",{children:a})}),c.jsx("style",{children:`
        .code-block-container {
          margin: 1.5rem 0;
          border-radius: 0.75rem;
          overflow: hidden;
          background: var(--background);
          border: 1px solid var(--border);
        }

        .code-title {
          padding: 0.75rem 1rem;
          background: var(--background-tertiary);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border);
        }

        .code-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 1rem;
          background: var(--background-secondary);
          border-bottom: 1px solid var(--border);
        }

        .code-language {
          font-size: 0.75rem;
          color: var(--primary-light);
          text-transform: uppercase;
          font-weight: 600;
        }

        .copy-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          background: var(--background-tertiary);
          border: none;
          border-radius: 0.375rem;
          color: var(--text-secondary);
          font-size: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .copy-button:hover {
          background: var(--primary);
          color: white;
        }

        .code-block {
          padding: 1.5rem;
          overflow-x: auto;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 0.875rem;
          line-height: 1.7;
          color: var(--text);
        }

        .code-block ::selection {
          background: var(--primary);
          color: white;
        }
      `})]})}function UA(){return c.jsxs("div",{className:"basics-page",children:[c.jsx(Lt,{title:"什麼是 Transformer？",subtitle:"理解這個改變自然語言處理領域的革新性架構",icon:c.jsx(Oa,{}),children:c.jsxs("div",{className:"content-block",children:[c.jsxs("p",{children:["Transformer 是由 Google Brain 團隊在 2017 年提出的神經網絡架構， 其論文 ",c.jsx("strong",{children:'"Attention Is All You Need"'})," 成為了深度學習領域被引用最多的論文之一。"]}),c.jsxs(I,{className:"highlight-card",children:[c.jsx("div",{className:"highlight-icon",children:c.jsx(Xf,{size:24})}),c.jsxs("div",{children:[c.jsx("h4",{children:"核心思想"}),c.jsxs("p",{children:["Transformer 完全基於",c.jsx("strong",{children:"注意力機制（Attention Mechanism）"}),"， 摒棄了傳統的循環神經網絡（RNN）和卷積神經網絡（CNN）的架構， 能夠並行處理序列數據，大幅提升了訓練效率。"]})]})]}),c.jsxs("div",{className:"comparison-grid",children:[c.jsxs(I,{children:[c.jsx("h4",{children:"RNN/LSTM"}),c.jsxs("ul",{children:[c.jsx("li",{children:"序列處理（無法並行）"}),c.jsx("li",{children:"長期依賴問題"}),c.jsx("li",{children:"計算複雜度 O(n)"})]})]}),c.jsxs(I,{className:"transformer-card",children:[c.jsx("h4",{children:"Transformer"}),c.jsxs("ul",{children:[c.jsx("li",{children:"並行處理"}),c.jsx("li",{children:"完美的長期依賴"}),c.jsx("li",{children:"計算複雜度 O(1) 序列操作"})]})]})]})]})}),c.jsxs(Lt,{title:"Self-Attention 機制",subtitle:"理解 Transformer 的核心組件",icon:c.jsx(CA,{}),children:[c.jsx("p",{children:"Self-Attention（自注意力）機制允許模型在處理序列時， 讓每個位置都能關注到序列中的所有其他位置，捕捉長距離依賴關係。"}),c.jsx(Zt,{formula:"\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V",title:"Attention 公式",description:"其中 Q 是 Query 矩陣，K 是 Key 矩陣，V 是 Value 矩陣，d_k 是 Key 的維度"}),c.jsxs("div",{className:"explanation-grid",children:[c.jsxs(I,{children:[c.jsxs("div",{className:"concept-header",children:[c.jsx(la,{size:20}),c.jsx("h4",{children:"Query (Q)"})]}),c.jsx("p",{children:"查詢向量，表示當前需要關注的位置想要尋找什麼信息"})]}),c.jsxs(I,{children:[c.jsxs("div",{className:"concept-header",children:[c.jsx(la,{size:20}),c.jsx("h4",{children:"Key (K)"})]}),c.jsx("p",{children:"鍵向量，表示每個位置可以提供什麼信息"})]}),c.jsxs(I,{children:[c.jsxs("div",{className:"concept-header",children:[c.jsx(la,{size:20}),c.jsx("h4",{children:"Value (V)"})]}),c.jsx("p",{children:"值向量，表示每個位置的實際內容信息"})]})]})]}),c.jsxs(Lt,{title:"Positional Encoding",subtitle:"為序列注入位置信息",icon:c.jsx(Oa,{}),children:[c.jsx("p",{children:"由於 Transformer 沒有像 RNN 那樣的序列順序概念， 需要通過位置編碼來為模型提供詞語在序列中的位置信息。"}),c.jsx(Zt,{formula:"PE_{(pos, 2i)} = \\sin\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)",title:"位置編碼公式（偶數維度）"}),c.jsx(Zt,{formula:"PE_{(pos, 2i+1)} = \\cos\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)",title:"位置編碼公式（奇數維度）"}),c.jsxs(I,{children:[c.jsx("h4",{children:"為什麼使用正弦和餘弦？"}),c.jsxs("p",{children:["使用正弦和餘弦函數可以讓模型學習到相對位置關係， 因為對於任何固定的偏移量 k，PE",c.jsx("sub",{children:"pos+k"})," 可以表示為 PE",c.jsx("sub",{children:"pos"})," 的線性函數。"]})]})]}),c.jsx(Lt,{title:"完整流程",subtitle:"從輸入到輸出的數據流",icon:c.jsx(la,{}),children:c.jsx(Ni,{language:"typescript",title:"Transformer 前向傳播流程",code:`// Transformer 前向傳播簡化版本
class Transformer {
  forward(input: Tensor): Tensor {
    // 1. 輸入嵌入
    let embedded = this.embedding(input);
    
    // 2. 添加位置編碼
    embedded = embedded + this.positionalEncoding;
    
    // 3. 通過多個 Encoder 層
    let output = embedded;
    for (const layer of this.encoderLayers) {
      output = layer(output);
    }
    
    // 4. 輸出投影
    return this.outputProjection(output);
  }
}

// Encoder 層結構
class EncoderLayer {
  forward(x: Tensor): Tensor {
    // Self-Attention + 殘差連接 + LayerNorm
    let attnOutput = selfAttention(x);
    x = layerNorm(x + attnOutput);
    
    // Feed-Forward + 殘差連接 + LayerNorm
    let ffOutput = feedForward(x);
    x = layerNorm(x + ffOutput);
    
    return x;
  }
}`})}),c.jsx("style",{children:`
        .basics-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .content-block {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .content-block p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .highlight-card {
          display: flex;
          gap: 1rem;
          background: linear-gradient(135deg, var(--background-secondary), var(--background-tertiary));
          border-color: var(--primary);
        }

        .highlight-icon {
          width: 48px;
          height: 48px;
          background: var(--gradient-1);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .highlight-card h4 {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
          color: var(--text);
        }

        .highlight-card p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .transformer-card {
          border-color: var(--primary);
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), var(--background-secondary));
        }

        .comparison-grid h4 {
          font-size: 1rem;
          margin-bottom: 0.75rem;
          color: var(--text);
        }

        .comparison-grid ul {
          list-style: none;
          padding: 0;
        }

        .comparison-grid li {
          padding: 0.5rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .comparison-grid li:last-child {
          border-bottom: none;
        }

        .comparison-grid li::before {
          content: "→ ";
          color: var(--primary);
        }

        .explanation-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .concept-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          color: var(--primary-light);
        }

        .concept-header h4 {
          font-size: 1rem;
          font-weight: 600;
        }

        .concept-header p {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
      `})]})}function kA(){return c.jsxs("div",{className:"mathematics-page",children:[c.jsx(Lt,{title:"Self-Attention 數學詳解",subtitle:"深入理解注意力機制的數學原理",icon:c.jsx(Ur,{}),children:c.jsxs("div",{className:"math-content",children:[c.jsx("p",{children:"Self-Attention 的核心是計算查詢（Query）與鍵（Key）之間的相似度， 然後用這個相似度作為權重對值（Value）進行加權求和。"}),c.jsx(Zt,{formula:"\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V",title:"Scaled Dot-Product Attention",description:"這是 Transformer 的核心公式，讓我們逐步拆解每個部分"}),c.jsxs("div",{className:"step-by-step",children:[c.jsx("h3",{children:"計算步驟詳解"}),c.jsxs(I,{className:"step-card",children:[c.jsx("div",{className:"step-number",children:"1"}),c.jsxs("div",{className:"step-content",children:[c.jsx("h4",{children:"計算相似度分數"}),c.jsx(za,{formula:"S = QK^T"}),c.jsx("p",{children:"Query 矩陣與 Key 矩陣的轉置相乘，得到每個位置之間的相似度分數矩陣 S。 如果 Q 和 K 的維度是 (n, d_k)，那麼 S 的維度是 (n, n)。"})]})]}),c.jsxs(I,{className:"step-card",children:[c.jsx("div",{className:"step-number",children:"2"}),c.jsxs("div",{className:"step-content",children:[c.jsx("h4",{children:"縮放（Scaling）"}),c.jsx(Zt,{formula:"S_{\\text{scaled}} = \\frac{S}{\\sqrt{d_k}} = \\frac{QK^T}{\\sqrt{d_k}}",description:"除以 √d_k 是為了防止點積結果過大導致 softmax 梯度消失"}),c.jsx("p",{children:"當 d_k 較大時，點積結果會變得很大，softmax 函數會進入飽和區， 導致梯度變得很小。縮放操作可以緩解這個問題。"})]})]}),c.jsxs(I,{className:"step-card",children:[c.jsx("div",{className:"step-number",children:"3"}),c.jsxs("div",{className:"step-content",children:[c.jsx("h4",{children:"Softmax 歸一化"}),c.jsx(Zt,{formula:"\\text{softmax}(x_i) = \\frac{e^{x_i}}{\\sum_{j=1}^{n} e^{x_j}}",description:"將分數轉換為概率分佈，所有注意力權重之和為 1"}),c.jsx("p",{children:"Softmax 函數將相似度分數轉換為概率分佈， 表示每個位置應該分配多少注意力。"})]})]}),c.jsxs(I,{className:"step-card",children:[c.jsx("div",{className:"step-number",children:"4"}),c.jsxs("div",{className:"step-content",children:[c.jsx("h4",{children:"加權求和"}),c.jsx(Zt,{formula:"\\text{Output} = \\text{Attention Weights} \\times V",description:"使用注意力權重對 Value 進行加權求和"}),c.jsx("p",{children:"最後，使用歸一化後的注意力權重對 Value 矩陣進行加權求和， 得到最終的輸出表示。"})]})]})]})]})}),c.jsxs(Lt,{title:"Multi-Head Attention",subtitle:"多頭注意力機制的數學表達",icon:c.jsx(Yl,{}),children:[c.jsx("p",{children:"Multi-Head Attention 允許模型同時從多個不同的表示子空間中學習注意力， 增強了模型的表達能力。"}),c.jsx(Zt,{formula:"\\text{MultiHead}(Q, K, V) = \\text{Concat}(\\text{head}_1, \\ldots, \\text{head}_h)W^O",title:"Multi-Head Attention 公式"}),c.jsx(Zt,{formula:"\\text{where head}_i = \\text{Attention}(QW_i^Q, KW_i^K, VW_i^V)",description:"每個頭都有獨立的 Q、K、V 投影矩陣"}),c.jsxs(I,{children:[c.jsx("h4",{children:"為什麼需要多頭？"}),c.jsxs("div",{className:"multi-head-benefits",children:[c.jsxs("div",{className:"benefit-item",children:[c.jsx("strong",{children:"多視角學習"}),c.jsx("span",{children:"不同的頭可以學習不同類型的依賴關係（如語法、語義等）"})]}),c.jsxs("div",{className:"benefit-item",children:[c.jsx("strong",{children:"增強表達力"}),c.jsx("span",{children:"多個子空間的組合比單一注意力機制更強大"})]}),c.jsxs("div",{className:"benefit-item",children:[c.jsx("strong",{children:"並行計算"}),c.jsx("span",{children:"所有頭可以同時計算，提高效率"})]})]})]})]}),c.jsxs(Lt,{title:"前饋神經網絡 (FFN)",subtitle:"位置級別的非線性變換",icon:c.jsx(_v,{}),children:[c.jsx("p",{children:"每個 Encoder 和 Decoder 層都包含一個位置級別的前饋神經網絡， 它獨立地應用到每個位置上。"}),c.jsx(Zt,{formula:"\\text{FFN}(x) = \\max(0, xW_1 + b_1)W_2 + b_2",title:"FFN 公式（使用 ReLU 激活）"}),c.jsx(Zt,{formula:"\\text{FFN}(x) = \\text{GELU}(xW_1 + b_1)W_2 + b_2",title:"現代變體（使用 GELU 激活）",description:"GELU 在大型語言模型中更為常見"}),c.jsxs(I,{children:[c.jsx("h4",{children:"FFN 的作用"}),c.jsx("p",{children:"前饋網絡為模型提供了非線性變換能力， 使其能夠學習更複雜的模式。通常 FFN 的隱藏層維度是輸入維度的 4 倍， 這被稱為「擴展 - 壓縮」結構。"})]})]}),c.jsxs(Lt,{title:"Layer Normalization",subtitle:"穩定訓練的關鍵技術",icon:c.jsx(Xf,{}),children:[c.jsx("p",{children:"Layer Normalization 是 Transformer 中不可或缺的組件， 它通過標準化每一層的激活值來穩定訓練過程。"}),c.jsx(Zt,{formula:"\\text{LayerNorm}(x) = \\gamma \\odot \\frac{x - \\mu}{\\sqrt{\\sigma^2 + \\epsilon}} + \\beta",title:"Layer Norm 公式"}),c.jsx(Zt,{formula:"\\mu = \\frac{1}{d}\\sum_{i=1}^{d}x_i, \\quad \\sigma^2 = \\frac{1}{d}\\sum_{i=1}^{d}(x_i - \\mu)^2",description:"均值和方差的計算"}),c.jsxs("div",{className:"residual-block",children:[c.jsx("h3",{children:"殘差連接 + LayerNorm"}),c.jsx("p",{children:"Transformer 使用 Pre-LN 或 Post-LN 結構："}),c.jsx(Ni,{language:"typescript",title:"殘差連接與 LayerNorm 實現",code:`// Post-LN (原始 Transformer)
function postLN(x: Tensor, sublayer: Tensor): Tensor {
  return layerNorm(x + sublayer);
}

// Pre-LN (現代變體，更穩定)
function preLN(x: Tensor, sublayer: Tensor): Tensor {
  return x + sublayer(layerNorm(x));
}

// 完整的 Encoder 層前向傳播
function encoderLayer(x: Tensor): Tensor {
  // Self-Attention with Pre-LN
  let attnOutput = attention(layerNorm(x));
  x = x + attnOutput;
  
  // FFN with Pre-LN
  let ffOutput = ffN(layerNorm(x));
  x = x + ffOutput;
  
  return x;
}`})]})]}),c.jsx(Lt,{title:"完整數學推導",subtitle:"從輸入到輸出的完整流程",icon:c.jsx(Ur,{}),children:c.jsxs("div",{className:"derivation-content",children:[c.jsx("p",{children:"讓我們完整地推導一個 Encoder 層的前向傳播過程："}),c.jsxs(I,{className:"derivation-card",children:[c.jsx("h4",{children:"步驟 1: 輸入嵌入"}),c.jsx(za,{formula:"X \\in \\mathbb{R}^{n \\times d_{\\text{model}}}"}),c.jsx("p",{children:"輸入序列 X 包含 n 個 token，每個 token 的維度是 d_model（通常為 512）"})]}),c.jsxs(I,{className:"derivation-card",children:[c.jsx("h4",{children:"步驟 2: 線性投影"}),c.jsx(Zt,{formula:"Q = XW^Q, \\quad K = XW^K, \\quad V = XW^V",description:"將輸入投影到 Query、Key、Value 空間"})]}),c.jsxs(I,{className:"derivation-card",children:[c.jsx("h4",{children:"步驟 3: Self-Attention"}),c.jsx(Zt,{formula:"\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V"}),c.jsx("p",{children:"輸出維度保持為 (n, d_model)"})]}),c.jsxs(I,{className:"derivation-card",children:[c.jsx("h4",{children:"步驟 4: 殘差連接與歸一化"}),c.jsx(za,{formula:"X_1 = \\text{LayerNorm}(X + \\text{Attention}(Q, K, V))"})]}),c.jsxs(I,{className:"derivation-card",children:[c.jsx("h4",{children:"步驟 5: 前饋網絡"}),c.jsx(Zt,{formula:"\\text{FFN}(X_1) = \\text{GELU}(X_1W_1 + b_1)W_2 + b_2"})]}),c.jsxs(I,{className:"derivation-card",children:[c.jsx("h4",{children:"步驟 6: 最終輸出"}),c.jsx(za,{formula:"X_{\\text{out}} = \\text{LayerNorm}(X_1 + \\text{FFN}(X_1))"}),c.jsx("p",{children:"這就是單個 Encoder 層的完整輸出"})]})]})}),c.jsx("style",{children:`
        .mathematics-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .math-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .math-content > p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .step-by-step {
          margin-top: 2rem;
        }

        .step-by-step h3 {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          color: var(--text);
        }

        .step-card {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
          align-items: flex-start;
        }

        .step-number {
          width: 40px;
          height: 40px;
          background: var(--gradient-1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .step-content {
          flex: 1;
        }

        .step-content h4 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .step-content p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin-top: 0.75rem;
        }

        .multi-head-benefits {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        .benefit-item {
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .benefit-item strong {
          display: block;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .benefit-item span {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .residual-block {
          margin-top: 1.5rem;
        }

        .residual-block h3 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .residual-block p {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .derivation-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .derivation-content > p {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .derivation-card {
          border-left: 3px solid var(--primary);
        }

        .derivation-card h4 {
          font-size: 1rem;
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .derivation-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }
      `})]})}function HA(){return c.jsxs("div",{className:"architecture-page",children:[c.jsxs(Lt,{title:"Transformer 整體架構",subtitle:"Encoder-Decoder 結構詳解",icon:c.jsx(Yf,{}),children:[c.jsx("div",{className:"architecture-overview",children:c.jsxs("div",{className:"architecture-diagram",children:[c.jsxs("div",{className:"diagram-column",children:[c.jsx("h4",{children:"Encoder"}),c.jsxs("div",{className:"encoder-stack",children:[c.jsx("div",{className:"stack-layer output-layer",children:"輸出"}),c.jsx("div",{className:"stack-layer",children:"Add & Norm"}),c.jsx("div",{className:"stack-layer",children:"Feed Forward"}),c.jsx("div",{className:"stack-layer",children:"Add & Norm"}),c.jsx("div",{className:"stack-layer attention-layer",children:"Multi-Head Attention"}),c.jsx("div",{className:"stack-layer",children:"Position Encoding"}),c.jsx("div",{className:"stack-layer input-layer",children:"輸入嵌入"})]})]}),c.jsx("div",{className:"diagram-arrow",children:c.jsx(sf,{size:32})}),c.jsxs("div",{className:"diagram-column",children:[c.jsx("h4",{children:"Decoder"}),c.jsxs("div",{className:"decoder-stack",children:[c.jsx("div",{className:"stack-layer output-layer",children:"輸出概率"}),c.jsx("div",{className:"stack-layer",children:"Linear + Softmax"}),c.jsx("div",{className:"stack-layer",children:"Add & Norm"}),c.jsx("div",{className:"stack-layer",children:"Cross-Attention"}),c.jsx("div",{className:"stack-layer",children:"Add & Norm"}),c.jsx("div",{className:"stack-layer attention-layer",children:"Masked Multi-Head Attention"}),c.jsx("div",{className:"stack-layer",children:"Add & Norm"}),c.jsx("div",{className:"stack-layer",children:"Feed Forward"}),c.jsx("div",{className:"stack-layer",children:"Position Encoding"}),c.jsx("div",{className:"stack-layer input-layer",children:"輸出嵌入"})]})]})]})}),c.jsxs(I,{children:[c.jsx("h4",{children:"架構特點"}),c.jsxs("div",{className:"architecture-features",children:[c.jsxs("div",{className:"feature-item",children:[c.jsx(la,{size:18}),c.jsxs("div",{children:[c.jsx("strong",{children:"並行計算"}),c.jsx("span",{children:"所有位置可以同時處理，大幅提升訓練速度"})]})]}),c.jsxs("div",{className:"feature-item",children:[c.jsx(wg,{size:18}),c.jsxs("div",{children:[c.jsx("strong",{children:"殘差連接"}),c.jsx("span",{children:"每個子層都有跳躍連接，緩解梯度消失"})]})]}),c.jsxs("div",{className:"feature-item",children:[c.jsx(Ag,{size:18}),c.jsxs("div",{children:[c.jsx("strong",{children:"層歸一化"}),c.jsx("span",{children:"穩定訓練過程，加速收斂"})]})]})]})]})]}),c.jsxs(Lt,{title:"Encoder 詳解",subtitle:"編碼器的內部結構",icon:c.jsx(Ag,{}),children:[c.jsx("p",{children:"Encoder 由 N 個相同的層堆疊而成（原始論文使用 N=6）， 每個層包含兩個子層：Multi-Head Self-Attention 和 Position-wise Feed-Forward Network。"}),c.jsx(Ni,{language:"typescript",title:"Encoder 層實現",code:`interface EncoderConfig {
  dModel: number;        // 模型維度 (512)
  dFF: number;           // 前饋網絡隱藏層維度 (2048)
  numHeads: number;      // 注意力頭數 (8)
  dropout: number;       // Dropout 比率
}

class EncoderLayer {
  private attention: MultiHeadAttention;
  private feedForward: FeedForward;
  private norm1: LayerNorm;
  private norm2: LayerNorm;
  private dropout: Dropout;

  constructor(config: EncoderConfig) {
    this.attention = new MultiHeadAttention(
      config.dModel, 
      config.numHeads
    );
    this.feedForward = new FeedForward(
      config.dModel, 
      config.dFF
    );
    this.norm1 = new LayerNorm(config.dModel);
    this.norm2 = new LayerNorm(config.dModel);
    this.dropout = new Dropout(config.dropout);
  }

  forward(x: Tensor, mask?: Tensor): Tensor {
    // Self-Attention with Pre-LN
    const normed = this.norm1(x);
    const attnOutput = this.attention(normed, normed, normed, mask);
    const dropped = this.dropout(attnOutput);
    x = x + dropped;  // 殘差連接
    
    // Feed-Forward with Pre-LN
    const normed2 = this.norm2(x);
    const ffOutput = this.feedForward(normed2);
    const dropped2 = this.dropout(ffOutput);
    x = x + dropped2;  // 殘差連接
    
    return x;
  }
}`}),c.jsx(Zt,{formula:"\\text{EncoderLayer}(X) = \\text{LayerNorm}(X + \\text{FFN}(\\text{LayerNorm}(X + \\text{MHA}(X))))",title:"Encoder 層數學表達"})]}),c.jsxs(Lt,{title:"Decoder 詳解",subtitle:"解碼器的三層結構",icon:c.jsx(wg,{}),children:[c.jsx("p",{children:"Decoder 同樣由 N 個相同的層堆疊而成，但每個層包含三個子層： Masked Multi-Head Self-Attention、Cross-Attention 和 Feed-Forward Network。"}),c.jsxs("div",{className:"decoder-layers",children:[c.jsxs(I,{className:"decoder-layer-card",children:[c.jsxs("div",{className:"layer-header",children:[c.jsx("span",{className:"layer-badge",children:"Layer 1"}),c.jsx("h4",{children:"Masked Self-Attention"})]}),c.jsx("p",{children:"使用掩碼防止模型看到未來的 token，確保訓練時的因果關係。 掩碼矩陣將未來位置設為 -∞，使 softmax 後這些位置的權重為 0。"}),c.jsx(za,{formula:"\\text{Masked Attention} = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}} + M\\right)V"}),c.jsx("p",{className:"math-note",children:"其中 M 是掩碼矩陣，未來位置為 -∞，過去位置為 0"})]}),c.jsxs(I,{className:"decoder-layer-card",children:[c.jsxs("div",{className:"layer-header",children:[c.jsx("span",{className:"layer-badge",children:"Layer 2"}),c.jsx("h4",{children:"Cross-Attention"})]}),c.jsx("p",{children:"將 Encoder 的輸出作為 Key 和 Value，Decoder 的當前表示作為 Query。 這使得 Decoder 可以關注輸入序列的所有位置。"}),c.jsx(za,{formula:"\\text{Cross Attention} = \\text{Attention}(Q_{\\text{dec}}, K_{\\text{enc}}, V_{\\text{enc}})"})]}),c.jsxs(I,{className:"decoder-layer-card",children:[c.jsxs("div",{className:"layer-header",children:[c.jsx("span",{className:"layer-badge",children:"Layer 3"}),c.jsx("h4",{children:"Feed-Forward"})]}),c.jsx("p",{children:"與 Encoder 相同的位置級別前饋網絡，提供非線性變換能力。"})]})]}),c.jsx(Ni,{language:"typescript",title:"Decoder 層實現",code:`class DecoderLayer {
  private maskedAttention: MultiHeadAttention;
  private crossAttention: MultiHeadAttention;
  private feedForward: FeedForward;
  private norm1: LayerNorm;
  private norm2: LayerNorm;
  private norm3: LayerNorm;

  forward(
    x: Tensor,           // Decoder 輸入
    encoderOutput: Tensor, // Encoder 輸出
    causalMask?: Tensor  // 因果掩碼
  ): Tensor {
    // Layer 1: Masked Self-Attention
    const normed1 = this.norm1(x);
    const maskedAttn = this.maskedAttention(
      normed1, normed1, normed1, 
      causalMask
    );
    x = x + maskedAttn;
    
    // Layer 2: Cross-Attention
    const normed2 = this.norm2(x);
    const crossAttn = this.crossAttention(
      normed2,           // Q from decoder
      encoderOutput,     // K from encoder
      encoderOutput,     // V from encoder
      null               // 無掩碼
    );
    x = x + crossAttn;
    
    // Layer 3: Feed-Forward
    const normed3 = this.norm3(x);
    const ffOutput = this.feedForward(normed3);
    x = x + ffOutput;
    
    return x;
  }
}`})]}),c.jsxs(Lt,{title:"Multi-Head Attention 實現",subtitle:"多頭注意力的詳細實現",icon:c.jsx(la,{}),children:[c.jsx("p",{children:"Multi-Head Attention 是 Transformer 的核心組件， 它通過並行運行多個注意力頭來增強模型的表達能力。"}),c.jsx(Ni,{language:"typescript",title:"Multi-Head Attention 完整實現",code:`class MultiHeadAttention {
  private dModel: number;
  private numHeads: number;
  private dK: number;
  private dV: number;
  
  // 線性投影矩陣
  private Wq: Linear;
  private Wk: Linear;
  private Wv: Linear;
  private Wo: Linear;

  constructor(dModel: number, numHeads: number) {
    this.dModel = dModel;
    this.numHeads = numHeads;
    this.dK = dModel / numHeads;
    this.dV = dModel / numHeads;
    
    this.Wq = new Linear(dModel, dModel);
    this.Wk = new Linear(dModel, dModel);
    this.Wv = new Linear(dModel, dModel);
    this.Wo = new Linear(dModel, dModel);
  }

  forward(
    Q: Tensor, 
    K: Tensor, 
    V: Tensor, 
    mask?: Tensor
  ): Tensor {
    const batchSize = Q.shape[0];
    const seqLen = Q.shape[1];
    
    // 線性投影並分割成多頭
    let q = this.Wq(Q).reshape([batchSize, seqLen, this.numHeads, this.dK]);
    let k = this.Wk(K).reshape([batchSize, seqLen, this.numHeads, this.dK]);
    let v = this.Wv(V).reshape([batchSize, seqLen, this.numHeads, this.dV]);
    
    // 轉置以便於頭間計算 [batch, heads, seq, dim]
    q = q.transpose(0, 2, 1, 3);
    k = k.transpose(0, 2, 1, 3);
    v = v.transpose(0, 2, 1, 3);
    
    // Scaled Dot-Product Attention
    let scores = matmul(q, k.transpose(0, 1, 3, 2)) / Math.sqrt(this.dK);
    
    // 應用掩碼
    if (mask) {
      scores = scores.add(mask);  // 掩碼值為 -∞ 的位置會被 softmax 忽略
    }
    
    const attnWeights = softmax(scores, -1);
    const attnOutput = matmul(attnWeights, v);
    
    // 合併多頭 [batch, seq, dModel]
    let output = attnOutput.transpose(0, 2, 1, 3)
      .reshape([batchSize, seqLen, this.dModel]);
    
    // 最終線性投影
    return this.Wo(output);
  }
}`}),c.jsxs("div",{className:"attention-dimensions",children:[c.jsx("h4",{children:"維度變化說明"}),c.jsx(I,{children:c.jsxs("table",{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"步驟"}),c.jsx("th",{children:"形狀"}),c.jsx("th",{children:"說明"})]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("td",{children:"輸入 Q, K, V"}),c.jsx("td",{children:c.jsx("code",{children:"(batch, seq_len, d_model)"})}),c.jsx("td",{children:"原始輸入"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"線性投影後"}),c.jsx("td",{children:c.jsx("code",{children:"(batch, seq_len, d_model)"})}),c.jsx("td",{children:"維度不變"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"分割多頭"}),c.jsx("td",{children:c.jsx("code",{children:"(batch, seq_len, heads, d_k)"})}),c.jsx("td",{children:"d_k = d_model / heads"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"轉置後"}),c.jsx("td",{children:c.jsx("code",{children:"(batch, heads, seq_len, d_k)"})}),c.jsx("td",{children:"便於並行計算"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"Attention 輸出"}),c.jsx("td",{children:c.jsx("code",{children:"(batch, heads, seq_len, d_v)"})}),c.jsx("td",{children:"加權求和結果"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"合併後"}),c.jsx("td",{children:c.jsx("code",{children:"(batch, seq_len, d_model)"})}),c.jsx("td",{children:"恢復原始維度"})]})]})]})})]})]}),c.jsx("style",{children:`
        .architecture-page {
          max-width: 1100px;
          margin: 0 auto;
        }

        .architecture-page > section > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .architecture-overview {
          margin-bottom: 2rem;
          overflow-x: auto;
        }

        .architecture-diagram {
          display: flex;
          gap: 2rem;
          padding: 2rem;
          justify-content: center;
          align-items: stretch;
        }

        .diagram-column {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .diagram-column h4 {
          text-align: center;
          font-size: 1.125rem;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .encoder-stack, .decoder-stack {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 200px;
        }

        .stack-layer {
          padding: 0.75rem 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
          text-align: center;
          font-size: 0.875rem;
          font-weight: 500;
          border: 1px solid var(--border);
          transition: all 0.2s;
        }

        .stack-layer:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }

        .stack-layer.attention-layer {
          background: var(--gradient-1);
          border: none;
          color: white;
        }

        .stack-layer.input-layer {
          background: var(--gradient-3);
          border: none;
          color: white;
        }

        .stack-layer.output-layer {
          background: var(--gradient-2);
          border: none;
          color: white;
        }

        .diagram-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .architecture-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        .feature-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .feature-item > div {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .feature-item strong {
          color: var(--text);
          font-size: 0.875rem;
        }

        .feature-item span {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .feature-item svg {
          color: var(--primary);
          flex-shrink: 0;
        }

        .decoder-layers {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin: 1.5rem 0;
        }

        .decoder-layer-card {
          border-left: 3px solid var(--primary);
        }

        .layer-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .layer-badge {
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .decoder-layer-card h4 {
          font-size: 1rem;
          color: var(--text);
        }

        .decoder-layer-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin-bottom: 0.75rem;
        }

        .math-note {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .attention-dimensions {
          margin-top: 2rem;
        }

        .attention-dimensions h4 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .attention-dimensions table {
          width: 100%;
          border-collapse: collapse;
        }

        .attention-dimensions th,
        .attention-dimensions td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .attention-dimensions th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .attention-dimensions td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .attention-dimensions code {
          background: var(--background-tertiary);
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.8rem;
          color: var(--secondary);
        }

        @media (max-width: 768px) {
          .architecture-diagram {
            flex-direction: column;
            align-items: center;
          }

          .diagram-arrow {
            transform: rotate(90deg);
          }
        }
      `})]})}const qA=[{year:"2014",title:"Seq2Seq 模型",description:"Sutskever 等人提出 Sequence to Sequence 學習框架，使用 Encoder-Decoder 架構進行序列轉換任務",icon:Yl,color:"#6366f1"},{year:"2015",title:"Attention 機制誕生",description:"Bahdanau 等人將注意力機制引入神經機器翻譯，允許模型動態關注輸入序列的不同部分",icon:Mg,color:"#06b6d4"},{year:"2016",title:"Pointer Networks",description:"Vinyals 等人提出 Pointer Network，擴展了注意力機制的應用範圍",icon:Bl,color:"#f472b6"},{year:"2017",title:"Transformer 誕生",description:'Google Brain 發表 "Attention Is All You Need"，提出純基於注意力的架構，開啟新時代',icon:Ei,color:"#10b981",highlight:!0},{year:"2018",title:"BERT 發布",description:"Google 發布 BERT，使用雙向 Transformer Encoder，在多個 NLP 任務上取得 SOTA",icon:Ei,color:"#f59e0b"},{year:"2019",title:"GPT-2 與大规模預訓練",description:"OpenAI 發布 GPT-2（1.5B 參數），展示大規模預訓練模型的強大能力",icon:Bl,color:"#8b5cf6"},{year:"2020",title:"GPT-3 與 Few-Shot Learning",description:"GPT-3 以 175B 參數震撼業界，展示驚人的 few-shot 和 zero-shot 能力",icon:Ei,color:"#ec4899"},{year:"2021",title:"Vision Transformer 興起",description:"ViT 將 Transformer 應用於圖像識別，證明其在視覺任務上的有效性",icon:Yl,color:"#14b8a6"},{year:"2022",title:"ChatGPT 與對話式 AI",description:"ChatGPT 發布，成為史上最快達到 1 億用戶的應用，開啟生成式 AI 新紀元",icon:Ei,color:"#06b6d4",highlight:!0},{year:"2023",title:"多模態與 GPT-4",description:"GPT-4 支持圖像和文本輸入，多模態大模型成為主流研究方向",icon:Bl,color:"#6366f1"},{year:"2024",title:"效率優化與專用模型",description:"模型效率優化、MoE 架構、長上下文處理成為研究熱點",icon:Mg,color:"#10b981"}];function GA(){return c.jsxs("div",{className:"history-page",children:[c.jsx(Lt,{title:"Transformer 發展歷程",subtitle:"從 2017 年到現在的技術演進",icon:c.jsx(Bv,{}),children:c.jsxs("div",{className:"timeline-container",children:[c.jsx("div",{className:"timeline-line"}),qA.map((a,i)=>{const s=a.icon;return c.jsxs(Ut.div,{className:`timeline-item ${a.highlight?"highlight":""}`,initial:{opacity:0,x:-50},whileInView:{opacity:1,x:0},viewport:{once:!0},transition:{duration:.5,delay:i*.1},children:[c.jsx("div",{className:"timeline-marker",children:c.jsx("div",{className:"marker-icon",style:{background:a.color},children:c.jsx(s,{size:18})})}),c.jsxs(I,{className:`timeline-content ${a.highlight?"highlight":""}`,children:[c.jsx("div",{className:"timeline-year",children:a.year}),c.jsx("h4",{className:"timeline-title",children:a.title}),c.jsx("p",{className:"timeline-description",children:a.description})]})]},a.year)})]})}),c.jsx(Lt,{title:"經典論文：",subtitle:"Attention Is All You Need 詳解",icon:c.jsx(Yl,{}),children:c.jsxs("div",{className:"paper-section",children:[c.jsxs(I,{className:"paper-card",children:[c.jsxs("div",{className:"paper-header",children:[c.jsxs("div",{className:"paper-info",children:[c.jsx("h4",{children:"Attention Is All You Need"}),c.jsx("p",{className:"paper-authors",children:"Ashish Vaswani*, Noam Shazeer*, Niki Parmar*, Jakob Uszkoreit*, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin"}),c.jsx("p",{className:"paper-meta",children:"NeurIPS 2017 · Google Brain, University of Toronto"})]}),c.jsx(Ei,{size:48,className:"paper-award"})]}),c.jsxs("div",{className:"paper-abstract",children:[c.jsx("h5",{children:"摘要"}),c.jsx("p",{children:"本文提出了 Transformer，一個完全基於注意力機制的新型神經網絡架構。 與傳統的循環和卷積架構不同，Transformer 允許並行處理序列， 顯著提高了訓練效率。在 WMT 2014 英德翻譯任務上， Transformer 達到了 28.4 BLEU 的新 SOTA，訓練成本僅為之前最佳模型的 1/4。"})]}),c.jsxs("div",{className:"paper-contributions",children:[c.jsx("h5",{children:"主要貢獻"}),c.jsxs("ul",{children:[c.jsx("li",{children:"提出純基於注意力的序列轉換架構"}),c.jsx("li",{children:"引入 Multi-Head Self-Attention 機制"}),c.jsx("li",{children:"實現 O(1) 序列複雜度的長距離依賴建模"}),c.jsx("li",{children:"在機器翻譯任務上刷新 SOTA"}),c.jsx("li",{children:"證明架構的通用性（成功應用於句法分析）"})]})]})]}),c.jsx(Ni,{language:"typescript",title:"原始 Transformer 超參數配置",code:`// 來自 "Attention Is All You Need" 的超參數
const TRANSFORMER_CONFIG = {
  // 基礎模型 (Base)
  base: {
    d_model: 512,          // 模型維度
    d_ff: 2048,            // 前饋網絡隱藏層維度
    num_heads: 8,          // 注意力頭數
    num_layers: 6,         // Encoder/Decoder 層數
    dropout: 0.1,          // Dropout 比率
    label_smoothing: 0.1,
  },
  
  // 大型模型 (Big)
  big: {
    d_model: 1024,
    d_ff: 4096,
    num_heads: 16,
    num_layers: 6,
    dropout: 0.3,
    label_smoothing: 0.1,
  },
  
  // 訓練配置
  training: {
    optimizer: 'Adam',
    beta1: 0.9,
    beta2: 0.98,
    eps: 1e-9,
    warmup_steps: 4000,
    label_smoothing: 0.1,
  },
};

// 學習率調度器 (來自論文)
function transformerLr(step: number, warmupSteps: number = 4000): number {
  return Math.pow(d_model, -0.5) * Math.min(
    Math.pow(step, -0.5),
    step * Math.pow(warmupSteps, -1.5)
  );
}`})]})}),c.jsx(Lt,{title:"模型規模演進",subtitle:"從百萬億到萬億參數的發展",icon:c.jsx(Bl,{}),children:c.jsxs("div",{className:"model-evolution",children:[c.jsx(I,{children:c.jsxs("table",{className:"evolution-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"模型"}),c.jsx("th",{children:"年份"}),c.jsx("th",{children:"參數量"}),c.jsx("th",{children:"機構"}),c.jsx("th",{children:"意義"})]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("td",{children:"Transformer (Base)"}),c.jsx("td",{children:"2017"}),c.jsx("td",{children:"65M"}),c.jsx("td",{children:"Google"}),c.jsx("td",{children:"開創性架構"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"Transformer (Big)"}),c.jsx("td",{children:"2017"}),c.jsx("td",{children:"213M"}),c.jsx("td",{children:"Google"}),c.jsx("td",{children:"更大規模嘗試"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"BERT-Base"}),c.jsx("td",{children:"2018"}),c.jsx("td",{children:"110M"}),c.jsx("td",{children:"Google"}),c.jsx("td",{children:"預訓練範式"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"BERT-Large"}),c.jsx("td",{children:"2018"}),c.jsx("td",{children:"340M"}),c.jsx("td",{children:"Google"}),c.jsx("td",{children:"更大預訓練模型"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"GPT-2"}),c.jsx("td",{children:"2019"}),c.jsx("td",{children:"1.5B"}),c.jsx("td",{children:"OpenAI"}),c.jsx("td",{children:"生成能力突破"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"Turing-NLG"}),c.jsx("td",{children:"2019"}),c.jsx("td",{children:"17B"}),c.jsx("td",{children:"Microsoft"}),c.jsx("td",{children:"當時最大語言模型"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"GPT-3"}),c.jsx("td",{children:"2020"}),c.jsx("td",{children:"175B"}),c.jsx("td",{children:"OpenAI"}),c.jsx("td",{children:"Few-shot 學習"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"Switch Transformer"}),c.jsx("td",{children:"2021"}),c.jsx("td",{children:"1.6T"}),c.jsx("td",{children:"Google"}),c.jsx("td",{children:"稀疏 MoE 架構"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:"GPT-4"}),c.jsx("td",{children:"2023"}),c.jsx("td",{children:"~1T"}),c.jsx("td",{children:"OpenAI"}),c.jsx("td",{children:"多模態能力"})]})]})]})}),c.jsxs("div",{className:"scale-insights",children:[c.jsx("h4",{children:"規模定律 (Scaling Laws)"}),c.jsx("p",{children:"研究發現，模型性能隨著參數量、數據量和計算量的增加而呈現冪律提升。 這推動了大語言模型（LLM）的發展趨勢。"}),c.jsxs(I,{className:"formula-card",children:[c.jsx("p",{className:"formula-title",children:"性能預測公式"}),c.jsx("p",{className:"formula",children:"L(N, D) = (C₁/N^α) + (C₂/D^β) + L₀"}),c.jsx("p",{className:"formula-note",children:"其中 N 是參數量，D 是訓練數據量，α ≈ 0.34，β ≈ 0.28"})]})]})]})}),c.jsx(Lt,{title:"重要技術演進",subtitle:"關鍵技術突破時間線",icon:c.jsx(Ei,{}),children:c.jsx("div",{className:"tech-evolution",children:c.jsxs("div",{className:"tech-grid",children:[c.jsxs(I,{className:"tech-card",children:[c.jsx("div",{className:"tech-year",children:"2018"}),c.jsx("h4",{children:"預訓練 - 微調範式"}),c.jsx("p",{children:"BERT 提出先在大量無標籤數據上預訓練，然後在下游任務上微調的範式"})]}),c.jsxs(I,{className:"tech-card",children:[c.jsx("div",{className:"tech-year",children:"2019"}),c.jsx("h4",{children:"大規模生成模型"}),c.jsx("p",{children:"GPT-2 展示大規模無監督預訓練在生成任務上的強大能力"})]}),c.jsxs(I,{className:"tech-card",children:[c.jsx("div",{className:"tech-year",children:"2020"}),c.jsx("h4",{children:"In-Context Learning"}),c.jsx("p",{children:"GPT-3 展示通過提示（prompting）進行少樣本學習的能力"})]}),c.jsxs(I,{className:"tech-card",children:[c.jsx("div",{className:"tech-year",children:"2021"}),c.jsx("h4",{children:"指令微調"}),c.jsx("p",{children:"通過指令微調提升模型的遵循指令能力和泛化性"})]}),c.jsxs(I,{className:"tech-card",children:[c.jsx("div",{className:"tech-year",children:"2022"}),c.jsx("h4",{children:"RLHF"}),c.jsx("p",{children:"基於人類反饋的強化學習，使模型輸出更符合人類偏好"})]}),c.jsxs(I,{className:"tech-card",children:[c.jsx("div",{className:"tech-year",children:"2023"}),c.jsx("h4",{children:"長上下文處理"}),c.jsx("p",{children:"支持數十萬 token 的上下文窗口，實現更長文本的理解"})]})]})})}),c.jsx("style",{children:`
        .history-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .timeline-container {
          position: relative;
          padding: 2rem 0;
        }

        .timeline-line {
          position: absolute;
          left: 2rem;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--border);
        }

        .timeline-item {
          position: relative;
          padding-left: 5rem;
          margin-bottom: 2rem;
        }

        .timeline-item.highlight .timeline-content {
          border-color: var(--primary);
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), var(--background-secondary));
        }

        .timeline-marker {
          position: absolute;
          left: 0;
          width: 4rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .marker-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 0 0 4px var(--background);
        }

        .timeline-content {
          transition: all 0.3s;
        }

        .timeline-content.highlight {
          border-width: 2px;
        }

        .timeline-year {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .timeline-title {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .timeline-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .paper-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .paper-card {
          overflow: hidden;
        }

        .paper-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border);
          margin-bottom: 1.5rem;
        }

        .paper-info h4 {
          font-size: 1.25rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .paper-authors {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .paper-meta {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        .paper-award {
          color: var(--primary);
          flex-shrink: 0;
        }

        .paper-abstract,
        .paper-contributions {
          margin-bottom: 1.5rem;
        }

        .paper-abstract h5,
        .paper-contributions h5 {
          font-size: 0.875rem;
          color: var(--primary-light);
          margin-bottom: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .paper-abstract p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 0.875rem;
        }

        .paper-contributions ul {
          list-style: none;
          padding: 0;
        }

        .paper-contributions li {
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          position: relative;
        }

        .paper-contributions li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--success);
          font-weight: bold;
        }

        .model-evolution {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .evolution-table {
          width: 100%;
          border-collapse: collapse;
        }

        .evolution-table th,
        .evolution-table td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .evolution-table th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .evolution-table td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .scale-insights {
          margin-top: 1rem;
        }

        .scale-insights h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .scale-insights > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .formula-card {
          text-align: center;
          padding: 2rem;
        }

        .formula-title {
          font-size: 0.875rem;
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .formula {
          font-size: 1.25rem;
          font-family: 'Times New Roman', serif;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .formula-note {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .tech-evolution {
          margin-top: 1rem;
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
        }

        .tech-card {
          position: relative;
          overflow: hidden;
        }

        .tech-year {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--gradient-1);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .tech-card h4 {
          font-size: 1rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .tech-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 1rem;
          }

          .timeline-item {
            padding-left: 3.5rem;
          }

          .timeline-marker {
            width: 2rem;
          }

          .marker-icon {
            width: 32px;
            height: 32px;
          }

          .paper-header {
            flex-direction: column;
          }

          .evolution-table {
            font-size: 0.75rem;
          }

          .evolution-table th,
          .evolution-table td {
            padding: 0.5rem;
          }
        }
      `})]})}const YA=[{icon:la,title:"高效注意力機制",description:"線性注意力、稀疏注意力等技術降低計算複雜度，使處理更長序列成為可能",color:"#f59e0b",examples:["Linear Attention","Sparse Attention","FlashAttention","Ring Attention"]},{icon:Oa,title:"混合專家模型 (MoE)",description:"稀疏激活的 MoE 架構允許模型規模擴展到萬億參數，同時保持計算效率",color:"#8b5cf6",examples:["Switch Transformer","Mixtral","GShard","GLaM"]},{icon:Lv,title:"多模態融合",description:"統一架構處理文本、圖像、音頻、視頻等多種模態，實現更全面的理解",color:"#06b6d4",examples:["GPT-4V","CLIP","Flamingo","PaLI"]},{icon:kv,title:"安全與對齊",description:"確保 AI 系統的輸出符合人類價值觀，減少有害內容和偏見",color:"#10b981",examples:["RLHF","Constitutional AI","RLAIF","Direct Preference Optimization"]}],XA=[{title:"計算資源需求",description:"訓練大型模型需要巨大的計算資源，限制了研究和應用的普及",solutions:["模型壓縮","知識蒸餾","量化技術","高效架構設計"]},{title:"長序列建模",description:"標準 Transformer 的 O(n²) 複雜度限制了處理長文本的能力",solutions:["線性注意力","分層處理","記憶機制","狀態空間模型"]},{title:"推理效率",description:"大模型的推理延遲和成本是實際應用的主要障礙",solutions:["模型剪枝","KV Cache 優化","推測解碼","連續批處理"]},{title:"可解釋性",description:"理解模型內部運作機制對於調試和信任至關重要",solutions:["注意力可視化","探針分類器","機械可解釋性","歸因分析"]}];function KA(){return c.jsxs("div",{className:"future-page",children:[c.jsx(Lt,{title:"Transformer 的未來發展",subtitle:"探索前沿研究方向和技術趨勢",icon:c.jsx(Uv,{}),children:c.jsxs("div",{className:"future-intro",children:[c.jsx("p",{children:"Transformer 架構自 2017 年提出以來，已經徹底改變了自然語言處理領域。 隨著技術的不斷發展，我們看到了許多令人興奮的新方向和潛在突破。"}),c.jsxs(I,{className:"vision-card",children:[c.jsx(Xf,{size:32}),c.jsxs("div",{children:[c.jsx("h4",{children:"未來願景"}),c.jsx("p",{children:"下一代 Transformer 變體將更加高效、強大且易於使用， 能夠處理更長的上下文、更多的模態，同時保持較低的計算成本。"})]})]})]})}),c.jsx(Lt,{title:"前沿技術趨勢",subtitle:"正在塑造未來的關鍵技術方向",icon:c.jsx(Bl,{}),children:c.jsx("div",{className:"trends-grid",children:YA.map((a,i)=>{const s=a.icon;return c.jsx(Ut.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.4,delay:i*.1},children:c.jsxs(I,{className:"trend-card",children:[c.jsx("div",{className:"trend-icon",style:{background:`linear-gradient(135deg, ${a.color}22, ${a.color}11)`,borderColor:a.color},children:c.jsx(s,{size:28,style:{color:a.color}})}),c.jsx("h4",{className:"trend-title",children:a.title}),c.jsx("p",{className:"trend-description",children:a.description}),c.jsx("div",{className:"trend-examples",children:a.examples.map(r=>c.jsx("span",{className:"example-tag",children:r},r))})]})},a.title)})})}),c.jsx(Lt,{title:"新型注意力機制",subtitle:"突破 O(n²) 複雜度的創新方法",icon:c.jsx(la,{}),children:c.jsxs("div",{className:"attention-innovations",children:[c.jsx("p",{children:"標準 Self-Attention 的二次方複雜度是限制其應用於長序列的主要瓶頸。 研究者們提出了多種創新方法來解決這個問題。"}),c.jsxs("div",{className:"attention-methods",children:[c.jsxs(I,{className:"method-card",children:[c.jsx("h4",{children:"Linear Attention"}),c.jsx("p",{children:"通過核函數近似 softmax，將複雜度從 O(n²) 降低到 O(n)"}),c.jsx(Zt,{formula:"\\text{LinearAttn}(Q, K, V) = \\frac{\\phi(Q)(\\phi(K)^T V)}{\\phi(Q)(\\phi(K)^T \\mathbf{1})}",description:"φ 是核函數，如 elu(x) + 1"})]}),c.jsxs(I,{className:"method-card",children:[c.jsx("h4",{children:"Sparse Attention"}),c.jsx("p",{children:"只計算部分位置之間的注意力，大幅減少計算量"}),c.jsxs("div",{className:"sparse-patterns",children:[c.jsxs("div",{className:"pattern",children:[c.jsx("strong",{children:"Sliding Window"}),c.jsx("span",{children:"每個位置只關注局部窗口"})]}),c.jsxs("div",{className:"pattern",children:[c.jsx("strong",{children:"Strided"}),c.jsx("span",{children:"固定間隔的稀疏模式"})]}),c.jsxs("div",{className:"pattern",children:[c.jsx("strong",{children:"Global + Local"}),c.jsx("span",{children:"全局 token + 局部注意力"})]})]})]}),c.jsxs(I,{className:"method-card",children:[c.jsx("h4",{children:"FlashAttention"}),c.jsx("p",{children:"通過 IO 感知算法和分塊計算，在 GPU 上實現高效的注意力計算"}),c.jsxs("ul",{className:"benefits-list",children:[c.jsx("li",{children:"精確計算（無近似）"}),c.jsx("li",{children:"顯著減少 HBM 訪問"}),c.jsx("li",{children:"支持超長序列"})]})]}),c.jsxs(I,{className:"method-card",children:[c.jsx("h4",{children:"State Space Models (SSM)"}),c.jsx("p",{children:"Mamba 等新型架構使用狀態空間模型替代注意力，實現線性複雜度"}),c.jsx(Zt,{formula:"h_t = \\bar{A}h_{t-1} + \\bar{B}x_t, \\quad y_t = Ch_t",description:"遞歸形式允許 O(1) 推理複雜度"})]})]})]})}),c.jsx(Lt,{title:"面臨的挑戰",subtitle:"當前技術限制和解決方案",icon:c.jsx(kv,{}),children:c.jsx("div",{className:"challenges-grid",children:XA.map((a,i)=>c.jsx(Ut.div,{initial:{opacity:0,scale:.95},whileInView:{opacity:1,scale:1},viewport:{once:!0},transition:{duration:.4,delay:i*.1},children:c.jsxs(I,{className:"challenge-card",children:[c.jsx("h4",{className:"challenge-title",children:a.title}),c.jsx("p",{className:"challenge-description",children:a.description}),c.jsxs("div",{className:"challenge-solutions",children:[c.jsx("h5",{children:"解決方案"}),c.jsx("div",{className:"solutions-list",children:a.solutions.map(s=>c.jsx("span",{className:"solution-tag",children:s},s))})]})]})},a.title))})}),c.jsx(Lt,{title:"新興架構探索",subtitle:"超越傳統 Transformer 的創新嘗試",icon:c.jsx(Oa,{}),children:c.jsxs("div",{className:"new-architectures",children:[c.jsx("div",{className:"arch-comparison",children:c.jsxs(I,{children:[c.jsx("h4",{children:"Transformer vs 新型架構"}),c.jsxs("table",{className:"arch-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"架構"}),c.jsx("th",{children:"訓練複雜度"}),c.jsx("th",{children:"推理複雜度"}),c.jsx("th",{children:"長程依賴"})]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("td",{children:c.jsx("strong",{children:"Transformer"})}),c.jsx("td",{children:"O(n²)"}),c.jsx("td",{children:"O(n)"}),c.jsx("td",{children:"優秀"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:c.jsx("strong",{children:"Linear Transformer"})}),c.jsx("td",{children:"O(n)"}),c.jsx("td",{children:"O(1)"}),c.jsx("td",{children:"良好"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:c.jsx("strong",{children:"Mamba (SSM)"})}),c.jsx("td",{children:"O(n)"}),c.jsx("td",{children:"O(1)"}),c.jsx("td",{children:"良好"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:c.jsx("strong",{children:"RWKV"})}),c.jsx("td",{children:"O(n)"}),c.jsx("td",{children:"O(1)"}),c.jsx("td",{children:"良好"})]}),c.jsxs("tr",{children:[c.jsx("td",{children:c.jsx("strong",{children:"Hybrid"})}),c.jsx("td",{children:"O(n)"}),c.jsx("td",{children:"O(1)"}),c.jsx("td",{children:"優秀"})]})]})]})]})}),c.jsxs("div",{className:"hybrid-approach",children:[c.jsx("h4",{children:"混合架構：未來的方向？"}),c.jsx("p",{children:"結合 Transformer 的強大表達能力和新型架構的高效性， 混合架構可能是未來的發展方向。例如："}),c.jsxs("div",{className:"hybrid-examples",children:[c.jsxs(I,{className:"hybrid-example",children:[c.jsx("strong",{children:"Transformer + SSM"}),c.jsx("span",{children:"在關鍵層使用注意力，其他層使用 SSM"})]}),c.jsxs(I,{className:"hybrid-example",children:[c.jsx("strong",{children:"Local Attention + RNN"}),c.jsx("span",{children:"局部注意力捕捉細節，RNN 處理長程依賴"})]}),c.jsxs(I,{className:"hybrid-example",children:[c.jsx("strong",{children:"Sparse + Dense"}),c.jsx("span",{children:"稀疏注意力處理長序列，稠密注意力處理局部"})]})]})]})]})}),c.jsx(Lt,{title:"應用前景",subtitle:"Transformer 技術的廣泛應用領域",icon:c.jsx(Lv,{}),children:c.jsxs("div",{className:"applications-grid",children:[c.jsxs(I,{className:"app-card",children:[c.jsx("h4",{children:"📝 自然語言處理"}),c.jsxs("ul",{children:[c.jsx("li",{children:"機器翻譯"}),c.jsx("li",{children:"文本生成"}),c.jsx("li",{children:"問答系統"}),c.jsx("li",{children:"情感分析"})]})]}),c.jsxs(I,{className:"app-card",children:[c.jsx("h4",{children:"🖼️ 計算機視覺"}),c.jsxs("ul",{children:[c.jsx("li",{children:"圖像分類"}),c.jsx("li",{children:"目標檢測"}),c.jsx("li",{children:"圖像生成"}),c.jsx("li",{children:"視頻理解"})]})]}),c.jsxs(I,{className:"app-card",children:[c.jsx("h4",{children:"🔬 科學研究"}),c.jsxs("ul",{children:[c.jsx("li",{children:"蛋白質折疊預測"}),c.jsx("li",{children:"藥物發現"}),c.jsx("li",{children:"氣候建模"}),c.jsx("li",{children:"材料科學"})]})]}),c.jsxs(I,{className:"app-card",children:[c.jsx("h4",{children:"💻 軟件工程"}),c.jsxs("ul",{children:[c.jsx("li",{children:"代碼生成"}),c.jsx("li",{children:"代碼補全"}),c.jsx("li",{children:"Bug 檢測"}),c.jsx("li",{children:"文檔生成"})]})]}),c.jsxs(I,{className:"app-card",children:[c.jsx("h4",{children:"🎵 多媒體創作"}),c.jsxs("ul",{children:[c.jsx("li",{children:"音樂生成"}),c.jsx("li",{children:"語音合成"}),c.jsx("li",{children:"藝術創作"}),c.jsx("li",{children:"遊戲設計"})]})]}),c.jsxs(I,{className:"app-card",children:[c.jsx("h4",{children:"🤖 機器人學"}),c.jsxs("ul",{children:[c.jsx("li",{children:"任務規劃"}),c.jsx("li",{children:"視覺導航"}),c.jsx("li",{children:"人机交互"}),c.jsx("li",{children:"技能學習"})]})]})]})}),c.jsx("style",{children:`
        .future-page {
          max-width: 1100px;
          margin: 0 auto;
        }

        .future-page > section > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .future-intro {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .future-intro > p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .vision-card {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), var(--background-secondary));
          border-color: var(--primary);
        }

        .vision-card > svg {
          color: var(--primary);
          flex-shrink: 0;
        }

        .vision-card h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .vision-card p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin: 0;
        }

        .trends-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .trend-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .trend-icon {
          width: 56px;
          height: 56px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid;
          flex-shrink: 0;
        }

        .trend-title {
          font-size: 1.125rem;
          color: var(--text);
        }

        .trend-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .trend-examples {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: auto;
        }

        .example-tag {
          padding: 0.25rem 0.75rem;
          background: var(--background-tertiary);
          border-radius: 1rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
          border: 1px solid var(--border);
        }

        .attention-innovations {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .attention-innovations > p {
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .attention-methods {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }

        .method-card {
          border-left: 3px solid var(--primary);
        }

        .method-card h4 {
          font-size: 1rem;
          color: var(--primary-light);
          margin-bottom: 0.75rem;
        }

        .method-card > p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .sparse-patterns {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .pattern {
          padding: 0.75rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .pattern strong {
          display: block;
          color: var(--secondary);
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .pattern span {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        .benefits-list {
          list-style: none;
          padding: 0;
          margin-top: 1rem;
        }

        .benefits-list li {
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          position: relative;
        }

        .benefits-list li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--success);
        }

        .challenges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
        }

        .challenge-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .challenge-title {
          font-size: 1.125rem;
          color: var(--text);
        }

        .challenge-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .challenge-solutions h5 {
          font-size: 0.75rem;
          color: var(--primary-light);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .solutions-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .solution-tag {
          padding: 0.375rem 0.75rem;
          background: var(--background-tertiary);
          border-radius: 0.375rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
          border: 1px solid var(--border);
          transition: all 0.2s;
        }

        .solution-tag:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .new-architectures {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .arch-comparison h4,
        .hybrid-approach h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .arch-table {
          width: 100%;
          border-collapse: collapse;
        }

        .arch-table th,
        .arch-table td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .arch-table th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .arch-table td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .hybrid-approach > p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .hybrid-examples {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .hybrid-example {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .hybrid-example strong {
          color: var(--text);
          font-size: 0.875rem;
        }

        .hybrid-example span {
          color: var(--text-secondary);
          font-size: 0.75rem;
        }

        .applications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1rem;
        }

        .app-card h4 {
          font-size: 1rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .app-card ul {
          list-style: none;
          padding: 0;
        }

        .app-card li {
          padding: 0.375rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .app-card li:last-child {
          border-bottom: none;
        }

        .app-card li::before {
          content: "• ";
          color: var(--primary);
        }
      `})]})}function QA(a){const i=Math.max(...a),s=a.map(f=>Math.exp(f-i)),r=s.reduce((f,h)=>f+h,0);return s.map(f=>f/r)}function ZA(a,i){return a.reduce((s,r,f)=>s+r*i[f],0)}function FA(){const[a,i]=A.useState("attention"),[s,r]=A.useState(null),f=[{id:0,text:"我",embedding:[.8,.2,.5,.3]},{id:1,text:"愛",embedding:[.6,.7,.2,.8]},{id:2,text:"機",embedding:[.3,.5,.9,.4]},{id:3,text:"器",embedding:[.4,.6,.8,.5]},{id:4,text:"學",embedding:[.5,.4,.7,.6]},{id:5,text:"習",embedding:[.2,.3,.6,.9]}],h=A.useMemo(()=>({Q:f.map(p=>p.embedding.map(v=>v*.9+.1)),K:f.map(p=>p.embedding.map(v=>v*.8+.2)),V:f.map(p=>p.embedding.map(v=>v*.7+.3))}),[]),d=A.useMemo(()=>{const p=Math.sqrt(h.Q[0].length),v=[];for(let b=0;b<f.length;b++){v[b]=[];for(let S=0;S<f.length;S++){const N=ZA(h.Q[b],h.K[S])/p;v[b].push(N)}}return v},[h,f]),y=A.useMemo(()=>d.map(p=>QA(p)),[d]),g=()=>{r(null)};return c.jsxs("div",{className:"interactive-page",children:[c.jsx(Lt,{title:"互動演示",subtitle:"透過可視化深入理解 Transformer 運作機制",icon:c.jsx(Ng,{}),children:c.jsxs("div",{className:"demo-tabs",children:[c.jsxs("button",{className:`tab-btn ${a==="attention"?"active":""}`,onClick:()=>i("attention"),children:[c.jsx(_v,{size:18}),"Self-Attention 計算"]}),c.jsxs("button",{className:`tab-btn ${a==="positional"?"active":""}`,onClick:()=>i("positional"),children:[c.jsx(jA,{size:18}),"位置編碼可視化"]}),c.jsxs("button",{className:`tab-btn ${a==="multihead"?"active":""}`,onClick:()=>i("multihead"),children:[c.jsx(Ng,{size:18}),"多頭注意力"]})]})}),a==="attention"&&c.jsxs("section",{className:"demo-section",children:[c.jsxs("div",{className:"demo-intro",children:[c.jsx("h3",{children:"Self-Attention 可視化"}),c.jsx("p",{children:"選擇一個詞，查看它如何關注句子中的其他詞。 注意力權重越高，表示兩個詞之間的關係越緊密。"})]}),c.jsxs("div",{className:"attention-demo",children:[c.jsxs("div",{className:"input-tokens",children:[c.jsx("h4",{children:"輸入序列"}),c.jsx("div",{className:"token-row",children:f.map(p=>c.jsx(Ut.button,{className:`token ${s===p.id?"selected":""}`,onClick:()=>r(p.id),whileHover:{scale:1.05},whileTap:{scale:.95},children:p.text},p.id))})]}),c.jsxs(I,{className:"attention-matrix",children:[c.jsx("h4",{children:"注意力權重矩陣"}),c.jsxs("div",{className:"matrix-grid",children:[c.jsxs("div",{className:"matrix-labels",children:[c.jsx("div",{className:"label-placeholder"}),f.map(p=>c.jsx("div",{className:"matrix-label",children:p.text},`row-${p.id}`))]}),c.jsx("div",{className:"matrix-content",children:y.map((p,v)=>c.jsx("div",{className:`matrix-row ${s===v?"highlighted":""}`,children:p.map((b,S)=>c.jsx(Ut.div,{className:"matrix-cell",style:{background:`rgba(99, 102, 241, ${b})`},whileHover:{scale:1.1},children:c.jsxs("span",{className:"cell-value",children:[(b*100).toFixed(1),"%"]})},`cell-${v}-${S}`))},`row-${v}`))})]})]}),s!==null&&c.jsxs(Ut.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"attention-visualization",children:[c.jsxs("h4",{children:['"',f[s].text,'" 的注意力分布']}),c.jsx("div",{className:"attention-bars",children:f.map(p=>{const v=y[s][p.id];return c.jsxs("div",{className:"attention-bar-container",children:[c.jsx("div",{className:"attention-bar-label",children:p.text}),c.jsx("div",{className:"attention-bar-bg",children:c.jsx(Ut.div,{className:"attention-bar-fill",initial:{width:0},animate:{width:`${v*100}%`},transition:{duration:.5,delay:p.id*.1}})}),c.jsxs("div",{className:"attention-bar-value",children:[(v*100).toFixed(1),"%"]})]},p.id)})}),c.jsxs("div",{className:"calculation-steps",children:[c.jsx("h4",{children:"計算過程"}),c.jsxs("div",{className:"steps-container",children:[c.jsxs(I,{className:"step-item",children:[c.jsx("div",{className:"step-badge",children:"1"}),c.jsxs("div",{children:[c.jsx("strong",{children:"計算 Query"}),c.jsx("p",{children:"Q = Embedding × W^Q"})]})]}),c.jsxs(I,{className:"step-item",children:[c.jsx("div",{className:"step-badge",children:"2"}),c.jsxs("div",{children:[c.jsx("strong",{children:"計算 Key"}),c.jsx("p",{children:"K = Embedding × W^K"})]})]}),c.jsxs(I,{className:"step-item",children:[c.jsx("div",{className:"step-badge",children:"3"}),c.jsxs("div",{children:[c.jsx("strong",{children:"計算分數"}),c.jsx("p",{children:"Score = Q · K^T / √d_k"})]})]}),c.jsxs(I,{className:"step-item",children:[c.jsx("div",{className:"step-badge",children:"4"}),c.jsxs("div",{children:[c.jsx("strong",{children:"Softmax 歸一化"}),c.jsx("p",{children:"Weight = softmax(Score)"})]})]}),c.jsxs(I,{className:"step-item",children:[c.jsx("div",{className:"step-badge",children:"5"}),c.jsxs("div",{children:[c.jsx("strong",{children:"加權求和"}),c.jsx("p",{children:"Output = Σ(Weight × V)"})]})]})]})]})]}),c.jsx("div",{className:"demo-controls",children:c.jsxs("button",{className:"control-btn",onClick:g,children:[c.jsx(AA,{size:18}),"重置"]})})]})]}),a==="positional"&&c.jsxs("section",{className:"demo-section",children:[c.jsxs("div",{className:"demo-intro",children:[c.jsx("h3",{children:"位置編碼可視化"}),c.jsx("p",{children:"Transformer 使用正弦和餘弦函數為序列注入位置信息。 移動滑桿查看不同位置的編碼值。"})]}),c.jsx(PA,{})]}),a==="multihead"&&c.jsxs("section",{className:"demo-section",children:[c.jsxs("div",{className:"demo-intro",children:[c.jsx("h3",{children:"多頭注意力可視化"}),c.jsx("p",{children:"多頭注意力允許模型同時從多個不同的表示子空間中學習。 每個頭可以關注不同類型的關係。"})]}),c.jsx(JA,{tokens:f})]}),c.jsx("style",{children:`
        .interactive-page {
          max-width: 1200px;
          margin: 0 auto;
        }

        .demo-tabs {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: var(--background-tertiary);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-btn:hover {
          background: var(--background);
          border-color: var(--primary);
        }

        .tab-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .demo-section {
          margin-top: 2rem;
        }

        .demo-intro {
          margin-bottom: 2rem;
        }

        .demo-intro h3 {
          font-size: 1.5rem;
          color: var(--text);
          margin-bottom: 0.75rem;
        }

        .demo-intro p {
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .attention-demo {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .input-tokens h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .token-row {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .token {
          padding: 0.75rem 1.25rem;
          background: var(--background-tertiary);
          border: 2px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text);
          font-size: 1.125rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .token:hover {
          border-color: var(--primary-light);
        }

        .token.selected {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .attention-matrix h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .matrix-grid {
          display: grid;
          gap: 0.5rem;
        }

        .matrix-labels {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.25rem;
        }

        .matrix-label {
          text-align: center;
          padding: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .label-placeholder {
          padding: 0.5rem;
        }

        .matrix-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .matrix-row {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.25rem;
          padding: 0.25rem;
          border-radius: 0.25rem;
          transition: all 0.2s;
        }

        .matrix-row.highlighted {
          background: rgba(99, 102, 241, 0.1);
        }

        .matrix-cell {
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cell-value {
          font-size: 0.625rem;
          color: white;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .attention-visualization {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .attention-visualization h4 {
          font-size: 1.125rem;
          color: var(--text);
        }

        .attention-bars {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .attention-bar-container {
          display: grid;
          grid-template-columns: 40px 1fr 60px;
          gap: 0.75rem;
          align-items: center;
        }

        .attention-bar-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text);
        }

        .attention-bar-bg {
          height: 24px;
          background: var(--background-tertiary);
          border-radius: 0.25rem;
          overflow: hidden;
        }

        .attention-bar-fill {
          height: 100%;
          background: var(--gradient-1);
          border-radius: 0.25rem;
        }

        .attention-bar-value {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--primary-light);
          text-align: right;
        }

        .calculation-steps {
          margin-top: 1rem;
        }

        .calculation-steps h4 {
          margin-bottom: 1rem;
        }

        .steps-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .step-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .step-badge {
          width: 32px;
          height: 32px;
          background: var(--gradient-1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 0.875rem;
          flex-shrink: 0;
        }

        .step-item strong {
          display: block;
          color: var(--text);
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .step-item p {
          color: var(--text-muted);
          font-size: 0.75rem;
          margin: 0;
          font-family: monospace;
        }

        .demo-controls {
          display: flex;
          gap: 1rem;
          justify-content: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .control-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: var(--background-tertiary);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .control-btn:hover {
          background: var(--primary);
          border-color: var(--primary);
        }

        @media (max-width: 768px) {
          .matrix-labels,
          .matrix-row {
            grid-template-columns: repeat(6, 1fr);
            font-size: 0.625rem;
          }

          .cell-value {
            font-size: 0.5rem;
          }

          .attention-bar-container {
            grid-template-columns: 30px 1fr 50px;
          }

          .attention-bar-label {
            font-size: 0.75rem;
          }
        }
      `})]})}function PA(){const[a,i]=A.useState(0),s=20,r=8,f=A.useMemo(()=>{const h=[];for(let d=0;d<r;d++)d%2===0?h.push(Math.sin(a/Math.pow(1e4,d/r))):h.push(Math.cos(a/Math.pow(1e4,(d-1)/r)));return h},[a]);return c.jsxs("div",{className:"positional-demo",children:[c.jsxs("div",{className:"slider-container",children:[c.jsxs("label",{children:["位置：",c.jsx("span",{className:"gradient-text",children:a})]}),c.jsx("input",{type:"range",min:"0",max:s-1,value:a,onChange:h=>i(Number(h.target.value)),className:"position-slider"})]}),c.jsxs(I,{className:"pe-visualization",children:[c.jsx("h4",{children:"位置編碼值 (PE)"}),c.jsx("div",{className:"pe-grid",children:f.map((h,d)=>c.jsxs(Ut.div,{className:"pe-cell",initial:{scale:.8,opacity:0},animate:{scale:1,opacity:1},transition:{delay:d*.05},children:[c.jsxs("div",{className:"pe-dimension",children:["d=",d]}),c.jsx("div",{className:"pe-bar-container",children:c.jsx("div",{className:"pe-bar",style:{height:`${Math.abs(h)*100}%`,background:h>=0?"var(--gradient-1)":"var(--gradient-2)"}})}),c.jsx("div",{className:"pe-value",children:h.toFixed(3)})]},d))})]}),c.jsxs(I,{className:"pe-formula",children:[c.jsx("h4",{children:"位置編碼公式"}),c.jsxs("div",{className:"formula-display",children:[c.jsx(Zt,{formula:"PE_{(pos, 2i)} = \\\\sin\\\\left(\\\\frac{pos}{10000^{2i/d_{\\\\text{model}}}}\\\\right)",description:"偶數維度使用正弦"}),c.jsx(Zt,{formula:"PE_{(pos, 2i+1)} = \\\\cos\\\\left(\\\\frac{pos}{10000^{2i/d_{\\\\text{model}}}}\\\\right)",description:"奇數維度使用餘弦"})]})]}),c.jsx("style",{children:`
        .positional-demo {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .slider-container {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.5rem;
          background: var(--background-secondary);
          border-radius: 0.75rem;
        }

        .slider-container label {
          font-size: 1rem;
          color: var(--text-secondary);
        }

        .slider-container .gradient-text {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .position-slider {
          width: 100%;
          height: 8px;
          -webkit-appearance: none;
          background: var(--background-tertiary);
          border-radius: 4px;
          outline: none;
        }

        .position-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          background: var(--gradient-1);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
        }

        .pe-visualization h4,
        .pe-formula h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .pe-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
          gap: 1rem;
        }

        .pe-cell {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .pe-dimension {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: monospace;
        }

        .pe-bar-container {
          width: 100%;
          height: 80px;
          background: var(--background);
          border-radius: 0.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .pe-bar {
          width: 100%;
          position: absolute;
          bottom: 0;
          border-radius: 0.25rem;
          transition: height 0.3s ease;
        }

        .pe-value {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text);
          font-family: monospace;
        }

        .formula-display {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
      `})]})}function JA({tokens:a}){const[s,r]=A.useState(0),f=[{name:"語法頭",description:"關注語法相關的詞（如動詞 - 主語）"},{name:"語義頭",description:"關注語義相似的詞"},{name:"鄰近頭",description:"關注相鄰的詞"},{name:"全局頭",description:"均勻關注所有詞"}],h=A.useMemo(()=>{const d=[];for(let y=0;y<4;y++){const g=[];for(let p=0;p<a.length;p++){const v=[];for(let S=0;S<a.length;S++){let N;switch(y){case 0:N=S===(p+1)%a.length?.6:.4/(a.length-1);break;case 1:N=.3+.7*Math.exp(-Math.abs(p-S)/3);break;case 2:N=Math.exp(-Math.abs(p-S))/2;break;default:N=1/a.length}v.push(N)}const b=v.reduce((S,N)=>S+N,0);g.push(v.map(S=>S/b))}d.push(g)}return d},[a]);return c.jsxs("div",{className:"multihead-demo",children:[c.jsx("div",{className:"head-selector",children:f.map((d,y)=>c.jsxs("button",{className:`head-btn ${s===y?"active":""}`,onClick:()=>r(y),children:[c.jsx("span",{className:"head-name",children:d.name}),c.jsx("span",{className:"head-desc",children:d.description})]},y))}),c.jsxs(I,{className:"head-visualization",children:[c.jsxs("h4",{children:["頭 ",s+1,": ",f[s].name]}),c.jsx("p",{className:"head-description",children:f[s].description}),c.jsx("div",{className:"multihead-matrix",children:h[s].map((d,y)=>c.jsx("div",{className:"mh-row",children:d.map((g,p)=>c.jsx(Ut.div,{className:"mh-cell",style:{background:`rgba(6, 182, 212, ${g})`},whileHover:{scale:1.1},children:c.jsxs("span",{className:"mh-value",children:[(g*100).toFixed(0),"%"]})},p))},y))}),c.jsx("div",{className:"token-labels",children:a.map(d=>c.jsx("div",{className:"token-label",children:d.text},d.id))})]}),c.jsx("style",{children:`
        .multihead-demo {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .head-selector {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.75rem;
        }

        .head-btn {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1rem;
          background: var(--background-tertiary);
          border: 2px solid var(--border);
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .head-btn:hover {
          border-color: var(--primary-light);
        }

        .head-btn.active {
          border-color: var(--secondary);
          background: rgba(6, 182, 212, 0.1);
        }

        .head-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text);
        }

        .head-desc {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .head-visualization h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .head-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .multihead-matrix {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          margin-bottom: 0.5rem;
        }

        .mh-row {
          display: flex;
          gap: 0.25rem;
        }

        .mh-cell {
          flex: 1;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .mh-value {
          font-size: 0.625rem;
          color: white;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .token-labels {
          display: flex;
          gap: 0.25rem;
          justify-content: flex-start;
          padding-left: 0;
        }

        .token-label {
          flex: 1;
          text-align: center;
          padding: 0.5rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
      `})]})}function WA(){return c.jsx(j2,{children:c.jsxs(wn,{path:"/",element:c.jsx(VA,{}),children:[c.jsx(wn,{index:!0,element:c.jsx(BA,{})}),c.jsx(wn,{path:"basics",element:c.jsx(UA,{})}),c.jsx(wn,{path:"mathematics",element:c.jsx(kA,{})}),c.jsx(wn,{path:"architecture",element:c.jsx(HA,{})}),c.jsx(wn,{path:"history",element:c.jsx(GA,{})}),c.jsx(wn,{path:"future",element:c.jsx(KA,{})}),c.jsx(wn,{path:"interactive",element:c.jsx(FA,{})})]})})}class $A extends A.Component{state={hasError:!1,error:null};static getDerivedStateFromError(i){return{hasError:!0,error:i}}componentDidCatch(i,s){console.error("Uncaught error:",i,s)}render(){return this.state.hasError?c.jsxs("div",{style:{padding:"2rem",background:"#1e293b",color:"#f1f5f9",borderRadius:"1rem",margin:"2rem"},children:[c.jsx("h1",{style:{color:"#ef4444",marginBottom:"1rem"},children:"發生錯誤"}),c.jsx("p",{style:{marginBottom:"1rem"},children:"很抱歉，應用程序遇到了錯誤。"}),this.state.error&&c.jsx("pre",{style:{background:"#0f172a",padding:"1rem",borderRadius:"0.5rem",overflow:"auto",fontSize:"0.875rem"},children:this.state.error.message}),c.jsx("button",{onClick:()=>window.location.reload(),style:{marginTop:"1rem",padding:"0.75rem 1.5rem",background:"#6366f1",color:"white",border:"none",borderRadius:"0.5rem",cursor:"pointer"},children:"重新載入頁面"})]}):this.props.children}}Sb.createRoot(document.getElementById("root")).render(c.jsx(hb.StrictMode,{children:c.jsx($A,{children:c.jsx(Q2,{children:c.jsx(WA,{})})})}));
