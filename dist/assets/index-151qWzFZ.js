(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Bl=[{bass:87.31,pad:[174.61,220,261.63,329.63],melody:[523.25,659.25,587.33,523.25,440,523.25,659.25,null]},{bass:98,pad:[196,246.94,293.66,329.63],melody:[587.33,659.25,783.99,659.25,587.33,493.88,587.33,null]},{bass:82.41,pad:[164.81,196,246.94,293.66],melody:[493.88,587.33,659.25,783.99,659.25,587.33,493.88,null]},{bass:110,pad:[220,261.63,329.63,392],melody:[523.25,659.25,880,783.99,659.25,523.25,440,null]},{bass:73.42,pad:[146.83,220,261.63,329.63],melody:[440,523.25,659.25,587.33,523.25,440,392,null]},{bass:98,pad:[196,246.94,293.66,349.23],melody:[392,493.88,587.33,659.25,587.33,493.88,440,392]},{bass:65.41,pad:[130.81,196,246.94,293.66],melody:[329.63,392,493.88,523.25,659.25,587.33,523.25,null]},{bass:65.41,pad:[130.81,196,261.63,329.63],melody:[523.25,392,329.63,392,523.25,null,null,null]}],Cg=415;class Rg{ctx=null;masterGain=null;dryBus=null;delaySend=null;padOscs=[];padGain=null;stepTimer=null;active=!1;userMuted=!1;barIndex=0;stepIndex=0;isEnabled(){return this.active}isUserMuted(){return this.userMuted}toggle(){return this.active?(this.userMuted=!0,this.stop()):(this.userMuted=!1,this.start()),this.active}tryAutoStart(){return this.userMuted||this.active?this.active:(this.start(),this.active)}start(){if(this.active)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx||(this.ctx=new e),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime,n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.32,t+1.4),n.connect(this.ctx.destination);const i=this.ctx.createGain();i.gain.setValueAtTime(.85,t),i.connect(n);const s=this.ctx.createDelay(1);s.delayTime.setValueAtTime(.36,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1600,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.38,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.45,t);const h=this.ctx.createGain();h.gain.setValueAtTime(1,t),h.connect(s),s.connect(a),a.connect(o),o.connect(s),a.connect(l),l.connect(n),this.masterGain=n,this.dryBus=i,this.delaySend=h,this.active=!0,this.barIndex=0,this.stepIndex=0,this.triggerChordPad(Bl[0]),this.scheduleNextNote()}scheduleNextNote(){if(!this.active||!this.ctx)return;const e=Bl[this.barIndex];this.stepIndex===0&&(this.triggerChordPad(e),this.triggerBassNote(e.bass));const t=e.melody[this.stepIndex];t!==null&&this.triggerPianoNote(t,this.stepIndex===0?.24:.17),this.stepIndex++,this.stepIndex>=e.melody.length&&(this.stepIndex=0,this.barIndex=(this.barIndex+1)%Bl.length),this.stepTimer=window.setTimeout(()=>{this.scheduleNextNote()},Cg)}triggerPianoNote(e,t){if(!this.ctx||!this.dryBus||!this.delaySend)return;const n=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createOscillator();i.type="sine",s.type="triangle",i.frequency.setValueAtTime(e,n),s.frequency.setValueAtTime(e*2,n);const a=this.ctx.createGain();a.gain.setValueAtTime(.14,n);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2200,n),o.frequency.exponentialRampToValueAtTime(620,n+1.6);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(t,n+.022),l.gain.exponentialRampToValueAtTime(1e-4,n+2.1),i.connect(o),s.connect(a),a.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.delaySend),i.start(n),s.start(n),i.stop(n+2.2),s.stop(n+2.2)}triggerBassNote(e){if(!this.ctx||!this.dryBus)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(e,t);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.22,t+.14),i.gain.exponentialRampToValueAtTime(1e-4,t+3.2),n.connect(i),i.connect(this.dryBus),n.start(t),n.stop(t+3.3)}triggerChordPad(e){if(!this.ctx||!this.dryBus||!this.delaySend)return;const t=this.ctx.currentTime;if(this.padGain&&this.padOscs.length>0){const a=this.padGain,o=this.padOscs;a.gain.cancelScheduledValues(t),a.gain.setValueAtTime(Math.max(a.gain.value,1e-4),t),a.gain.exponentialRampToValueAtTime(1e-4,t+.9),window.setTimeout(()=>{for(const l of o)try{l.stop(),l.disconnect()}catch{}a.disconnect()},950)}const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(680,t);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.11,t+1.1),n.connect(i),i.connect(this.dryBus),i.connect(this.delaySend);const s=e.pad.map((a,o)=>{const l=this.ctx.createOscillator();l.type=o%2===0?"sine":"triangle",l.frequency.setValueAtTime(a,t),l.detune.setValueAtTime((o-1.5)*4,t);const h=this.ctx.createGain();return h.gain.setValueAtTime(1/e.pad.length,t),l.connect(h),h.connect(n),l.start(t),l});this.padGain=i,this.padOscs=s}stop(){if(this.stepTimer!==null&&(window.clearTimeout(this.stepTimer),this.stepTimer=null),!this.active||!this.ctx||!this.masterGain){this.active=!1;return}const e=this.ctx.currentTime,t=this.masterGain,n=this.padOscs,i=this.padGain;t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(Math.max(t.gain.value,1e-4),e),t.gain.exponentialRampToValueAtTime(1e-4,e+.6),window.setTimeout(()=>{for(const s of n)try{s.stop(),s.disconnect()}catch{}i?.disconnect(),t.disconnect()},650),this.padOscs=[],this.padGain=null,this.masterGain=null,this.dryBus=null,this.delaySend=null,this.active=!1}}var Pg=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Dg(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Io={exports:{}},Lg=Io.exports,Xh;function Ig(){return Xh||(Xh=1,(function(r,e){(function(t,n){r.exports=n()})(Lg,(function(){var t=function(c,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,y){d.__proto__=y}||function(d,y){for(var M in y)Object.prototype.hasOwnProperty.call(y,M)&&(d[M]=y[M])},t(c,u)};function n(c,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(c,u);function d(){this.constructor=c}c.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var i=function(){return i=Object.assign||function(u){for(var d,y=1,M=arguments.length;y<M;y++){d=arguments[y];for(var b in d)Object.prototype.hasOwnProperty.call(d,b)&&(u[b]=d[b])}return u},i.apply(this,arguments)};function s(c,u,d){for(var y=0,M=u.length,b;y<M;y++)(b||!(y in u))&&(b||(b=Array.prototype.slice.call(u,0,y)),b[y]=u[y]);return c.concat(b||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var a=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Pg,o=Object.keys,l=Array.isArray;typeof Promise<"u"&&!a.Promise&&(a.Promise=Promise);function h(c,u){return typeof u!="object"||o(u).forEach(function(d){c[d]=u[d]}),c}var f=Object.getPrototypeOf,p={}.hasOwnProperty;function m(c,u){return p.call(c,u)}function g(c,u){typeof u=="function"&&(u=u(f(c))),(typeof Reflect>"u"?o:Reflect.ownKeys)(u).forEach(function(d){x(c,d,u[d])})}var S=Object.defineProperty;function x(c,u,d,y){S(c,u,h(d&&m(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},y))}function _(c){return{from:function(u){return c.prototype=Object.create(u.prototype),x(c.prototype,"constructor",c),{extend:g.bind(null,c.prototype)}}}}var v=Object.getOwnPropertyDescriptor;function P(c,u){var d=v(c,u),y;return d||(y=f(c))&&P(y,u)}var R=[].slice;function E(c,u,d){return R.call(c,u,d)}function N(c,u){return u(c)}function F(c){if(!c)throw new Error("Assertion Failed")}function U(c){a.setImmediate?setImmediate(c):setTimeout(c,0)}function z(c,u){return c.reduce(function(d,y,M){var b=u(y,M);return b&&(d[b[0]]=b[1]),d},{})}function A(c,u){if(typeof u=="string"&&m(c,u))return c[u];if(!u)return c;if(typeof u!="string"){for(var d=[],y=0,M=u.length;y<M;++y){var b=A(c,u[y]);d.push(b)}return d}var T=u.indexOf(".");if(T!==-1){var L=c[u.substr(0,T)];return L==null?void 0:A(L,u.substr(T+1))}}function w(c,u,d){if(!(!c||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(c)))if(typeof u!="string"&&"length"in u){F(typeof d!="string"&&"length"in d);for(var y=0,M=u.length;y<M;++y)w(c,u[y],d[y])}else{var b=u.indexOf(".");if(b!==-1){var T=u.substr(0,b),L=u.substr(b+1);if(L==="")d===void 0?l(c)&&!isNaN(parseInt(T))?c.splice(T,1):delete c[T]:c[T]=d;else{var I=c[T];if(!I||!m(c,T)){if(d===void 0)return;I=c[T]={}}w(I,L,d)}}else d===void 0?l(c)&&!isNaN(parseInt(u))?c.splice(u,1):delete c[u]:c[u]=d}}function B(c,u){typeof u=="string"?w(c,u,void 0):"length"in u&&[].map.call(u,function(d){w(c,d,void 0)})}function J(c){var u={};for(var d in c)m(c,d)&&(u[d]=c[d]);return u}var $=[].concat;function re(c){return $.apply([],c)}var le="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(re([8,16,32,64].map(function(c){return["Int","Uint","Float"].map(function(u){return u+c+"Array"})}))).filter(function(c){return a[c]}),ne=new Set(le.map(function(c){return a[c]}));function ue(c){var u={};for(var d in c)if(m(c,d)){var y=c[d];u[d]=!y||typeof y!="object"||ne.has(y.constructor)?y:ue(y)}return u}var Q=null;function Ae(c){Q=new WeakMap;var u=Le(c);return Q=null,u}function Le(c){if(!c||typeof c!="object")return c;var u=Q.get(c);if(u)return u;if(l(c)){u=[],Q.set(c,u);for(var d=0,y=c.length;d<y;++d)u.push(Le(c[d]))}else if(ne.has(c.constructor))u=c;else{var M=f(c);u=M===Object.prototype?{}:Object.create(M),Q.set(c,u);for(var b in c)m(c,b)&&(u[b]=Le(c[b]))}return u}var We={}.toString;function ot(c){return We.call(c).slice(8,-1)}var Et=typeof Symbol<"u"?Symbol.iterator:"@@iterator",he=typeof Et=="symbol"?function(c){var u;return c!=null&&(u=c[Et])&&u.apply(c)}:function(){return null};function Se(c,u){var d=c.indexOf(u);return d>=0&&c.splice(d,1),d>=0}var Ke={};function Ce(c){var u,d,y,M;if(arguments.length===1){if(l(c))return c.slice();if(this===Ke&&typeof c=="string")return[c];if(M=he(c)){for(d=[];y=M.next(),!y.done;)d.push(y.value);return d}if(c==null)return[c];if(u=c.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=c[u];return d}return[c]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var rt=typeof Symbol<"u"?function(c){return c[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},mt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],ut=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],wt=mt.concat(ut),ye={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function we(c,u){this.name=c,this.message=u}_(we).from(Error).extend({toString:function(){return this.name+": "+this.message}});function k(c,u){return c+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,y,M){return M.indexOf(d)===y}).join(`
`)}function Ze(c,u,d,y){this.failures=u,this.failedKeys=y,this.successCount=d,this.message=k(c,u)}_(Ze).from(we);function be(c,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=k(c,this.failures)}_(be).from(we);var Xe=wt.reduce(function(c,u){return c[u]=u+"Error",c},{}),Pe=we,xe=wt.reduce(function(c,u){var d=u+"Error";function y(M,b){this.name=d,M?typeof M=="string"?(this.message="".concat(M).concat(b?`
 `+b:""),this.inner=b||null):typeof M=="object"&&(this.message="".concat(M.name," ").concat(M.message),this.inner=M):(this.message=ye[u]||d,this.inner=null)}return _(y).from(Pe),c[u]=y,c},{});xe.Syntax=SyntaxError,xe.Type=TypeError,xe.Range=RangeError;var qe=ut.reduce(function(c,u){return c[u+"Error"]=xe[u],c},{});function O(c,u){if(!c||c instanceof we||c instanceof TypeError||c instanceof SyntaxError||!c.name||!qe[c.name])return c;var d=new qe[c.name](u||c.message,c);return"stack"in c&&x(d,"stack",{get:function(){return this.inner.stack}}),d}var C=wt.reduce(function(c,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(c[u+"Error"]=xe[u]),c},{});C.ModifyError=Ze,C.DexieError=we,C.BulkError=be;function W(){}function de(c){return c}function Me(c,u){return c==null||c===de?u:function(d){return u(c(d))}}function fe(c,u){return function(){c.apply(this,arguments),u.apply(this,arguments)}}function Je(c,u){return c===W?u:function(){var d=c.apply(this,arguments);d!==void 0&&(arguments[0]=d);var y=this.onsuccess,M=this.onerror;this.onsuccess=null,this.onerror=null;var b=u.apply(this,arguments);return y&&(this.onsuccess=this.onsuccess?fe(y,this.onsuccess):y),M&&(this.onerror=this.onerror?fe(M,this.onerror):M),b!==void 0?b:d}}function ke(c,u){return c===W?u:function(){c.apply(this,arguments);var d=this.onsuccess,y=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?fe(d,this.onsuccess):d),y&&(this.onerror=this.onerror?fe(y,this.onerror):y)}}function Ye(c,u){return c===W?u:function(){var d=c.apply(this,arguments),y=arguments[0];h(y,d);var M=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var T=u.apply(this,arguments);return M&&(this.onsuccess=this.onsuccess?fe(M,this.onsuccess):M),b&&(this.onerror=this.onerror?fe(b,this.onerror):b),d===void 0?T===void 0?void 0:T:h(d,T)}}function St(c,u){return c===W?u:function(){return u.apply(this,arguments)===!1?!1:c.apply(this,arguments)}}function Te(c,u){return c===W?u:function(){var d=c.apply(this,arguments);if(d&&typeof d.then=="function"){for(var y=this,M=arguments.length,b=new Array(M);M--;)b[M]=arguments[M];return d.then(function(){return u.apply(y,b)})}return u.apply(this,arguments)}}var Ge=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function lt(c,u){Ge=c}var ct={},$e=100,bt=typeof Promise>"u"?[]:(function(){var c=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[c,f(c),c];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,f(u),c]})(),_t=bt[0],Nt=bt[1],H=bt[2],Ve=Nt&&Nt.then,ae=_t&&_t.constructor,ve=!!H;function He(){queueMicrotask(hl)}var Fe=function(c,u){Wi.push([c,u]),zt&&(He(),zt=!1)},vt=!0,zt=!0,Wt=[],Lt=[],Sn=de,nn={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:W,pgp:!1,env:{},finalize:W},Qe=nn,Wi=[],bn=0,Xi=[];function Ue(c){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=Qe;if(typeof c!="function"){if(c!==ct)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&qi(this,this._value);return}this._state=null,this._value=null,++u.ref,qs(this,c)}var es={get:function(){var c=Qe,u=je;function d(y,M){var b=this,T=!c.global&&(c!==Qe||u!==je),L=T&&!qt(),I=new Ue(function(G,Y){ts(b,new br(pn(y,c,T,L),pn(M,c,T,L),G,Y,c))});return this._consoleTask&&(I._consoleTask=this._consoleTask),I}return d.prototype=ct,d},set:function(c){x(this,"then",c&&c.prototype===ct?es:{get:function(){return c},set:es.set})}};g(Ue.prototype,{then:es,_then:function(c,u){ts(this,new br(null,null,c,u,Qe))},catch:function(c){if(arguments.length===1)return this.then(null,c);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(y){return y instanceof u?d(y):Re(y)}):this.then(null,function(y){return y&&y.name===u?d(y):Re(y)})},finally:function(c){return this.then(function(u){return Ue.resolve(c()).then(function(){return u})},function(u){return Ue.resolve(c()).then(function(){return Re(u)})})},timeout:function(c,u){var d=this;return c<1/0?new Ue(function(y,M){var b=setTimeout(function(){return M(new xe.Timeout(u))},c);d.then(y,M).finally(clearTimeout.bind(null,b))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&x(Ue.prototype,Symbol.toStringTag,"Dexie.Promise"),nn.env=Rn();function br(c,u,d,y,M){this.onFulfilled=typeof c=="function"?c:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=y,this.psd=M}g(Ue,{all:function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u,d){c.length===0&&u([]);var y=c.length;c.forEach(function(M,b){return Ue.resolve(M).then(function(T){c[b]=T,--y||u(c)},d)})})},resolve:function(c){if(c instanceof Ue)return c;if(c&&typeof c.then=="function")return new Ue(function(d,y){c.then(d,y)});var u=new Ue(ct,!0,c);return u},reject:Re,race:function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u,d){c.map(function(y){return Ue.resolve(y).then(u,d)})})},PSD:{get:function(){return Qe},set:function(c){return Qe=c}},totalEchoes:{get:function(){return je}},newPSD:Ct,usePSD:Pn,scheduler:{get:function(){return Fe},set:function(c){Fe=c}},rejectionMapper:{get:function(){return Sn},set:function(c){Sn=c}},follow:function(c,u){return new Ue(function(d,y){return Ct(function(M,b){var T=Qe;T.unhandleds=[],T.onunhandled=b,T.finalize=fe(function(){var L=this;ee(function(){L.unhandleds.length===0?M():b(L.unhandleds[0])})},T.finalize),c()},u,d,y)})}}),ae&&(ae.allSettled&&x(Ue,"allSettled",function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u){c.length===0&&u([]);var d=c.length,y=new Array(d);c.forEach(function(M,b){return Ue.resolve(M).then(function(T){return y[b]={status:"fulfilled",value:T}},function(T){return y[b]={status:"rejected",reason:T}}).then(function(){return--d||u(y)})})})}),ae.any&&typeof AggregateError<"u"&&x(Ue,"any",function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u,d){c.length===0&&d(new AggregateError([]));var y=c.length,M=new Array(y);c.forEach(function(b,T){return Ue.resolve(b).then(function(L){return u(L)},function(L){M[T]=L,--y||d(new AggregateError(M))})})})}),ae.withResolvers&&(Ue.withResolvers=ae.withResolvers));function qs(c,u){try{u(function(d){if(c._state===null){if(d===c)throw new TypeError("A promise cannot be resolved with itself.");var y=c._lib&&Yi();d&&typeof d.then=="function"?qs(c,function(M,b){d instanceof Ue?d._then(M,b):d.then(M,b)}):(c._state=!0,c._value=d,Ys(c)),y&&D()}},qi.bind(null,c))}catch(d){qi(c,d)}}function qi(c,u){if(Lt.push(u),c._state===null){var d=c._lib&&Yi();u=Sn(u),c._state=!1,c._value=u,te(c),Ys(c),d&&D()}}function Ys(c){var u=c._listeners;c._listeners=[];for(var d=0,y=u.length;d<y;++d)ts(c,u[d]);var M=c._PSD;--M.ref||M.finalize(),bn===0&&(++bn,Fe(function(){--bn===0&&X()},[]))}function ts(c,u){if(c._state===null){c._listeners.push(u);return}var d=c._state?u.onFulfilled:u.onRejected;if(d===null)return(c._state?u.resolve:u.reject)(c._value);++u.psd.ref,++bn,Fe(ul,[d,c,u])}function ul(c,u,d){try{var y,M=u._value;!u._state&&Lt.length&&(Lt=[]),y=Ge&&u._consoleTask?u._consoleTask.run(function(){return c(M)}):c(M),!u._state&&Lt.indexOf(M)===-1&&q(u),d.resolve(y)}catch(b){d.reject(b)}finally{--bn===0&&X(),--d.psd.ref||d.psd.finalize()}}function hl(){Pn(nn,function(){Yi()&&D()})}function Yi(){var c=vt;return vt=!1,zt=!1,c}function D(){var c,u,d;do for(;Wi.length>0;)for(c=Wi,Wi=[],d=c.length,u=0;u<d;++u){var y=c[u];y[0].apply(null,y[1])}while(Wi.length>0);vt=!0,zt=!0}function X(){var c=Wt;Wt=[],c.forEach(function(y){y._PSD.onunhandled.call(null,y._value,y)});for(var u=Xi.slice(0),d=u.length;d;)u[--d]()}function ee(c){function u(){c(),Xi.splice(Xi.indexOf(u),1)}Xi.push(u),++bn,Fe(function(){--bn===0&&X()},[])}function te(c){Wt.some(function(u){return u._value===c._value})||Wt.push(c)}function q(c){for(var u=Wt.length;u;)if(Wt[--u]._value===c._value){Wt.splice(u,1);return}}function Re(c){return new Ue(ct,!1,c)}function Ee(c,u){var d=Qe;return function(){var y=Yi(),M=Qe;try{return Mt(d,!0),c.apply(this,arguments)}catch(b){u&&u(b)}finally{Mt(M,!1),y&&D()}}}var Oe={awaits:0,echoes:0,id:0},et=0,ht=[],gt=0,je=0,It=0;function Ct(c,u,d,y){var M=Qe,b=Object.create(M);b.parent=M,b.ref=0,b.global=!1,b.id=++It,nn.env,b.env=ve?{Promise:Ue,PromiseProp:{value:Ue,configurable:!0,writable:!0},all:Ue.all,race:Ue.race,allSettled:Ue.allSettled,any:Ue.any,resolve:Ue.resolve,reject:Ue.reject}:{},u&&h(b,u),++M.ref,b.finalize=function(){--this.parent.ref||this.parent.finalize()};var T=Pn(b,c,d,y);return b.ref===0&&b.finalize(),T}function Ot(){return Oe.id||(Oe.id=++et),++Oe.awaits,Oe.echoes+=$e,Oe.id}function qt(){return Oe.awaits?(--Oe.awaits===0&&(Oe.id=0),Oe.echoes=Oe.awaits*$e,!0):!1}(""+Ve).indexOf("[native code]")===-1&&(Ot=qt=W);function Rt(c){return Oe.echoes&&c&&c.constructor===ae?(Ot(),c.then(function(u){return qt(),u},function(u){return qt(),dt(u)})):c}function it(c){++je,(!Oe.echoes||--Oe.echoes===0)&&(Oe.echoes=Oe.awaits=Oe.id=0),ht.push(Qe),Mt(c,!0)}function si(){var c=ht[ht.length-1];ht.pop(),Mt(c,!1)}function Mt(c,u){var d=Qe;if((u?Oe.echoes&&(!gt++||c!==Qe):gt&&(!--gt||c!==Qe))&&queueMicrotask(u?it.bind(null,c):si),c!==Qe&&(Qe=c,d===nn&&(nn.env=Rn()),ve)){var y=nn.env.Promise,M=c.env;(d.global||c.global)&&(Object.defineProperty(a,"Promise",M.PromiseProp),y.all=M.all,y.race=M.race,y.resolve=M.resolve,y.reject=M.reject,M.allSettled&&(y.allSettled=M.allSettled),M.any&&(y.any=M.any))}}function Rn(){var c=a.Promise;return ve?{Promise:c,PromiseProp:Object.getOwnPropertyDescriptor(a,"Promise"),all:c.all,race:c.race,allSettled:c.allSettled,any:c.any,resolve:c.resolve,reject:c.reject}:{}}function Pn(c,u,d,y,M){var b=Qe;try{return Mt(c,!0),u(d,y,M)}finally{Mt(b,!1)}}function pn(c,u,d,y){return typeof c!="function"?c:function(){var M=Qe;d&&Ot(),Mt(u,!0);try{return c.apply(this,arguments)}finally{Mt(M,!1),y&&queueMicrotask(qt)}}}function wi(c){Promise===ae&&Oe.echoes===0?gt===0?c():enqueueNativeMicroTask(c):setTimeout(c,0)}var dt=Ue.reject;function Dn(c,u,d,y){if(!c.idbdb||!c._state.openComplete&&!Qe.letThrough&&!c._vip){if(c._state.openComplete)return dt(new xe.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen)return dt(new xe.DatabaseClosed);c.open().catch(W)}return c._state.dbReadyPromise.then(function(){return Dn(c,u,d,y)})}else{var M=c._createTransaction(u,d,c._dbSchema);try{M.create(),c._state.PR1398_maxLoop=3}catch(b){return b.name===Xe.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return Dn(c,u,d,y)})):dt(b)}return M._promise(u,function(b,T){return Ct(function(){return Qe.trans=M,y(b,T,M)})}).then(function(b){if(u==="readwrite")try{M.idbtrans.commit()}catch{}return u==="readonly"?b:M._completion.then(function(){return b})})}}var Ki="4.4.7",Qt="￿",jn=-1/0,ln="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Ks="String expected.",vh=1e3,ka="__dbnames",fl="readonly",dl="readwrite";function Er(c,u){return c?u?function(){return c.apply(this,arguments)&&u.apply(this,arguments)}:c:u}var _h={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function za(c){return typeof c=="string"&&!/\./.test(c)?function(u){return u[c]===void 0&&c in u&&(u=Ae(u),delete u[c]),u}:function(u){return u}}function yh(){throw xe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pt(c,u){try{var d=xh(c),y=xh(u);if(d!==y)return d==="Array"?1:y==="Array"?-1:d==="binary"?1:y==="binary"?-1:d==="string"?1:y==="string"?-1:d==="Date"?1:y!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return c>u?1:c<u?-1:0;case"binary":return bm(Mh(c),Mh(u));case"Array":return Sm(c,u)}}catch{}return NaN}function Sm(c,u){for(var d=c.length,y=u.length,M=d<y?d:y,b=0;b<M;++b){var T=Pt(c[b],u[b]);if(T!==0)return T}return d===y?0:d<y?-1:1}function bm(c,u){for(var d=c.length,y=u.length,M=d<y?d:y,b=0;b<M;++b)if(c[b]!==u[b])return c[b]<u[b]?-1:1;return d===y?0:d<y?-1:1}function xh(c){var u=typeof c;if(u!=="object")return u;if(ArrayBuffer.isView(c))return"binary";var d=ot(c);return d==="ArrayBuffer"?"binary":d}function Mh(c){return c instanceof Uint8Array?c:ArrayBuffer.isView(c)?new Uint8Array(c.buffer,c.byteOffset,c.byteLength):new Uint8Array(c)}function Ga(c,u,d){var y=c.schema.yProps;return y?(u&&d.numFailures>0&&(u=u.filter(function(M,b){return!d.failures[b]})),Promise.all(y.map(function(M){var b=M.updatesTable;return u?c.db.table(b).where("k").anyOf(u).delete():c.db.table(b).clear()})).then(function(){return d})):d}var $s=(function(){function c(u){this["@@propmod"]=u}return c.prototype.execute=function(u){var d,y=this["@@propmod"];if(y.add!==void 0){var M=y.add;if(l(M))return s(s([],l(u)?u:[],!0),M).sort();if(typeof M=="number")return(Number(u)||0)+M;if(typeof M=="bigint")try{return BigInt(u)+M}catch{return BigInt(0)+M}throw new TypeError("Invalid term ".concat(M))}if(y.remove!==void 0){var b=y.remove;if(l(b))return l(u)?u.filter(function(L){return!b.includes(L)}).sort():[];if(typeof b=="number")return Number(u)-b;if(typeof b=="bigint")try{return BigInt(u)-b}catch{return BigInt(0)-b}throw new TypeError("Invalid subtrahend ".concat(b))}var T=(d=y.replacePrefix)===null||d===void 0?void 0:d[0];return T&&typeof u=="string"&&u.startsWith(T)?y.replacePrefix[1]+u.substring(T.length):u},c})();function Sh(c,u){for(var d=o(u),y=d.length,M=!1,b=0;b<y;++b){var T=d[b],L=u[T],I=A(c,T);L instanceof $s?(w(c,T,L.execute(I)),M=!0):I!==L&&(w(c,T,L),M=!0)}return M}var bh=(function(){function c(){}return c.prototype._trans=function(u,d,y){var M=this._tx||Qe.trans,b=this.name,T=Ge&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function L(Y,Z,ie){if(!ie.schema[b])throw new xe.NotFound("Table "+b+" not part of transaction");return d(ie.idbtrans,ie)}var I=Yi();try{var G=M&&M.db._novip===this.db._novip?M===Qe.trans?M._promise(u,L,y):Ct(function(){return M._promise(u,L,y)},{trans:M,transless:Qe.transless||Qe}):Dn(this.db,u,[this.name],L);return T&&(G._consoleTask=T,G=G.catch(function(Y){return console.trace(Y),dt(Y)})),G}finally{I&&D()}},c.prototype.get=function(u,d){var y=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?dt(new xe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(M){return y.core.get({trans:M,key:u}).then(function(b){return y.hook.reading.fire(b)})}).then(d)},c.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(l(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=o(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var y=this.schema.indexes.concat(this.schema.primKey).filter(function(Y){if(Y.compound&&d.every(function(ie){return Y.keyPath.indexOf(ie)>=0})){for(var Z=0;Z<d.length;++Z)if(d.indexOf(Y.keyPath[Z])===-1)return!1;return!0}return!1}).sort(function(Y,Z){return Y.keyPath.length-Z.keyPath.length})[0];if(y&&this.db._maxKey!==Qt){var M=y.keyPath.slice(0,d.length);return this.where(M).equals(M.map(function(Y){return u[Y]}))}!y&&Ge&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var b=this.schema.idxByName;function T(Y,Z){return Pt(Y,Z)===0}var L=d.reduce(function(Y,Z){var ie=Y[0],me=Y[1],K=b[Z],j=u[Z];return[ie||K,ie||!K?Er(me,K&&K.multi?function(oe){var se=A(oe,Z);return l(se)&&se.some(function(_e){return T(j,_e)})}:function(oe){return T(j,A(oe,Z))}):me]},[null,null]),I=L[0],G=L[1];return I?this.where(I.name).equals(u[I.keyPath]).filter(G):y?this.filter(G):this.where(d).equals("")},c.prototype.filter=function(u){return this.toCollection().and(u)},c.prototype.count=function(u){return this.toCollection().count(u)},c.prototype.offset=function(u){return this.toCollection().offset(u)},c.prototype.limit=function(u){return this.toCollection().limit(u)},c.prototype.each=function(u){return this.toCollection().each(u)},c.prototype.toArray=function(u){return this.toCollection().toArray(u)},c.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},c.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,l(u)?"[".concat(u.join("+"),"]"):u))},c.prototype.reverse=function(){return this.toCollection().reverse()},c.prototype.mapToClass=function(u){var d=this,y=d.db,M=d.name;this.schema.mappedClass=u,u.prototype instanceof yh&&(u=(function(I){n(G,I);function G(){return I!==null&&I.apply(this,arguments)||this}return Object.defineProperty(G.prototype,"db",{get:function(){return y},enumerable:!1,configurable:!0}),G.prototype.table=function(){return M},G})(u));for(var b=new Set,T=u.prototype;T;T=f(T))Object.getOwnPropertyNames(T).forEach(function(I){return b.add(I)});var L=function(I){if(!I)return I;var G=Object.create(u.prototype);for(var Y in I)if(!b.has(Y))try{G[Y]=I[Y]}catch{}return G};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=L,this.hook("reading",L),u},c.prototype.defineClass=function(){function u(d){h(this,d)}return this.mapToClass(u)},c.prototype.add=function(u,d){var y=this,M=this.schema.primKey,b=M.auto,T=M.keyPath,L=u;return T&&b&&(L=za(T)(u)),this._trans("readwrite",function(I){return y.core.mutate({trans:I,type:"add",keys:d!=null?[d]:null,values:[L]})}).then(function(I){return I.numFailures?Ue.reject(I.failures[0]):I.lastResult}).then(function(I){if(T)try{w(u,T,I)}catch{}return I})},c.prototype.upsert=function(u,d){var y=this,M=this.schema.primKey.keyPath;return this._trans("readwrite",function(b){return y.core.get({trans:b,key:u}).then(function(T){var L=T??{};return Sh(L,d),M&&w(L,M,u),y.core.mutate({trans:b,type:"put",values:[L],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(I){return I.numFailures?Ue.reject(I.failures[0]):!!T})})})},c.prototype.update=function(u,d){if(typeof u=="object"&&!l(u)){var y=A(u,this.schema.primKey.keyPath);return y===void 0?dt(new xe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(y).modify(d)}else return this.where(":id").equals(u).modify(d)},c.prototype.put=function(u,d){var y=this,M=this.schema.primKey,b=M.auto,T=M.keyPath,L=u;return T&&b&&(L=za(T)(u)),this._trans("readwrite",function(I){return y.core.mutate({trans:I,type:"put",values:[L],keys:d!=null?[d]:null})}).then(function(I){return I.numFailures?Ue.reject(I.failures[0]):I.lastResult}).then(function(I){if(T)try{w(u,T,I)}catch{}return I})},c.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(y){return d.core.mutate({trans:y,type:"delete",keys:[u]}).then(function(M){return Ga(d,[u],M)}).then(function(M){return M.numFailures?Ue.reject(M.failures[0]):void 0})})},c.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:_h}).then(function(y){return Ga(u,null,y)})}).then(function(d){return d.numFailures?Ue.reject(d.failures[0]):void 0})},c.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(y){return d.core.getMany({keys:u,trans:y}).then(function(M){return M.map(function(b){return d.hook.reading.fire(b)})})})},c.prototype.bulkAdd=function(u,d,y){var M=this,b=Array.isArray(d)?d:void 0;y=y||(b?void 0:d);var T=y?y.allKeys:void 0;return this._trans("readwrite",function(L){var I=M.schema.primKey,G=I.auto,Y=I.keyPath;if(Y&&b)throw new xe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(b&&b.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var Z=u.length,ie=Y&&G?u.map(za(Y)):u;return M.core.mutate({trans:L,type:"add",keys:b,values:ie,wantResults:T}).then(function(me){var K=me.numFailures,j=me.results,oe=me.lastResult,se=me.failures,_e=T?j:oe;if(K===0)return _e;throw new be("".concat(M.name,".bulkAdd(): ").concat(K," of ").concat(Z," operations failed"),se)})})},c.prototype.bulkPut=function(u,d,y){var M=this,b=Array.isArray(d)?d:void 0;y=y||(b?void 0:d);var T=y?y.allKeys:void 0;return this._trans("readwrite",function(L){var I=M.schema.primKey,G=I.auto,Y=I.keyPath;if(Y&&b)throw new xe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(b&&b.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var Z=u.length,ie=Y&&G?u.map(za(Y)):u;return M.core.mutate({trans:L,type:"put",keys:b,values:ie,wantResults:T}).then(function(me){var K=me.numFailures,j=me.results,oe=me.lastResult,se=me.failures,_e=T?j:oe;if(K===0)return _e;throw new be("".concat(M.name,".bulkPut(): ").concat(K," of ").concat(Z," operations failed"),se)})})},c.prototype.bulkUpdate=function(u){var d=this,y=u.map(function(T){return T.key}),M=u.map(function(T){return T.changes}),b=[];return this._trans("readwrite",function(T){var L=d.core;return L.getMany({trans:T,keys:y,cache:"clone"}).then(function(I){var G=L.schema.primaryKey,Y=G.outbound,Z=G.extractKey,ie=[],me=[];u.forEach(function(j,oe){var se=j.key,_e=j.changes,ge=I[oe];if(ge){for(var ce=0,pe=Object.keys(_e);ce<pe.length;ce++){var Be=pe[ce];w(ge,Be,_e[Be])}if(!Y&&Pt(Z(ge),se)!==0)throw new xe.Constraint("Cannot update primary key in bulkUpdate()");b.push(oe),ie.push(se),me.push(ge)}});var K=ie.length;return L.mutate({trans:T,type:"put",keys:ie,values:me,updates:{keys:y,changeSpecs:M}}).then(function(j){var oe=j.numFailures,se=j.failures;if(oe===0)return K;for(var _e=0,ge=Object.keys(se);_e<ge.length;_e++){var ce=ge[_e],pe=b[Number(ce)];if(pe!=null){var Be=se[ce];delete se[ce],se[pe]=Be}}throw new be("".concat(d.name,".bulkUpdate(): ").concat(oe," of ").concat(K," operations failed"),se)})})})},c.prototype.bulkDelete=function(u){var d=this,y=u.length;return this._trans("readwrite",function(M){return d.core.mutate({trans:M,type:"delete",keys:u}).then(function(b){return Ga(d,u,b)})}).then(function(M){var b=M.numFailures,T=M.lastResult,L=M.failures;if(b===0)return T;throw new be("".concat(d.name,".bulkDelete(): ").concat(b," of ").concat(y," operations failed"),L)})},c})();function js(c){var u={},d=function(L,I){if(I){for(var G=arguments.length,Y=new Array(G-1);--G;)Y[G-1]=arguments[G];return u[L].subscribe.apply(null,Y),c}else if(typeof L=="string")return u[L]};d.addEventType=b;for(var y=1,M=arguments.length;y<M;++y)b(arguments[y]);return d;function b(L,I,G){if(typeof L=="object")return T(L);I||(I=St),G||(G=W);var Y={subscribers:[],fire:G,subscribe:function(Z){Y.subscribers.indexOf(Z)===-1&&(Y.subscribers.push(Z),Y.fire=I(Y.fire,Z))},unsubscribe:function(Z){Y.subscribers=Y.subscribers.filter(function(ie){return ie!==Z}),Y.fire=Y.subscribers.reduce(I,G)}};return u[L]=d[L]=Y,Y}function T(L){o(L).forEach(function(I){var G=L[I];if(l(G))b(I,L[I][0],L[I][1]);else if(G==="asap")var Y=b(I,de,function(){for(var ie=arguments.length,me=new Array(ie);ie--;)me[ie]=arguments[ie];Y.subscribers.forEach(function(K){U(function(){K.apply(null,me)})})});else throw new xe.InvalidArgument("Invalid event config")})}}function Zs(c,u){return _(u).from({prototype:c}),u}function Em(c){return Zs(bh.prototype,function(d,y,M){this.db=c,this._tx=M,this.name=d,this.schema=y,this.hook=c._allTables[d]?c._allTables[d].hook:js(null,{creating:[Je,W],reading:[Me,de],updating:[Ye,W],deleting:[ke,W]})})}function ns(c,u){return!(c.filter||c.algorithm||c.or)&&(u?c.justLimit:!c.replayFilter)}function pl(c,u){c.filter=Er(c.filter,u)}function ml(c,u,d){var y=c.replayFilter;c.replayFilter=y?function(){return Er(y(),u())}:u,c.justLimit=d&&!y}function wm(c,u){c.isMatch=Er(c.isMatch,u)}function Va(c,u){if(c.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(c.index);if(!d)throw new xe.Schema("KeyPath "+c.index+" on object store "+u.name+" is not indexed");return d}function Eh(c,u,d){var y=Va(c,u.schema);return u.openCursor({trans:d,values:!c.keysOnly,reverse:c.dir==="prev",unique:!!c.unique,query:{index:y,range:c.range}})}function Ha(c,u,d,y){var M=c.replayFilter?Er(c.filter,c.replayFilter()):c.filter;if(c.or){var b={},T=function(L,I,G){if(!M||M(I,G,function(ie){return I.stop(ie)},function(ie){return I.fail(ie)})){var Y=I.primaryKey,Z=""+Y;Z==="[object ArrayBuffer]"&&(Z=""+new Uint8Array(Y)),m(b,Z)||(b[Z]=!0,u(L,I,G))}};return Promise.all([c.or._iterate(T,d),wh(Eh(c,y,d),c.algorithm,T,!c.keysOnly&&c.valueMapper)])}else return wh(Eh(c,y,d),Er(c.algorithm,M),u,!c.keysOnly&&c.valueMapper)}function wh(c,u,d,y){var M=y?function(T,L,I){return d(y(T),L,I)}:d,b=Ee(M);return c.then(function(T){if(T)return T.start(function(){var L=function(){return T.continue()};(!u||u(T,function(I){return L=I},function(I){T.stop(I),L=W},function(I){T.fail(I),L=W}))&&b(T.value,T,function(I){return L=I}),L()})})}var Tm=(function(){function c(){}return c.prototype._read=function(u,d){var y=this._ctx;return y.error?y.table._trans(null,dt.bind(null,y.error)):y.table._trans("readonly",u).then(d)},c.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,dt.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},c.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=Er(d.algorithm,u)},c.prototype._iterate=function(u,d){return Ha(this._ctx,u,d,this._ctx.table.core)},c.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),y=Object.create(this._ctx);return u&&h(y,u),d._ctx=y,d},c.prototype.raw=function(){return this._ctx.valueMapper=null,this},c.prototype.each=function(u){var d=this._ctx;return this._read(function(y){return Ha(d,u,y,d.table.core)})},c.prototype.count=function(u){var d=this;return this._read(function(y){var M=d._ctx,b=M.table.core;if(ns(M,!0))return b.count({trans:y,query:{index:Va(M,b.schema),range:M.range}}).then(function(L){return Math.min(L,M.limit)});var T=0;return Ha(M,function(){return++T,!1},y,b).then(function(){return T})}).then(u)},c.prototype.sortBy=function(u,d){var y=u.split(".").reverse(),M=y[0],b=y.length-1;function T(G,Y){return Y?T(G[y[Y]],Y-1):G[M]}var L=this._ctx.dir==="next"?1:-1;function I(G,Y){var Z=T(G,b),ie=T(Y,b);return Pt(Z,ie)*L}return this.toArray(function(G){return G.slice().sort(I)}).then(d)},c.prototype.toArray=function(u){var d=this;return this._read(function(y){var M=d._ctx;if(ns(M,!0)&&M.limit>0){var b=M.valueMapper,T=Va(M,M.table.core.schema);return M.table.core.query({trans:y,limit:M.limit,values:!0,direction:M.dir==="prev"?"prev":void 0,query:{index:T,range:M.range}}).then(function(I){var G=I.result;return b?G.map(b):G})}else{var L=[];return Ha(M,function(I){return L.push(I)},y,M.table.core).then(function(){return L})}},u)},c.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,ns(d)?ml(d,function(){var y=u;return function(M,b){return y===0?!0:y===1?(--y,!1):(b(function(){M.advance(y),y=0}),!1)}}):ml(d,function(){var y=u;return function(){return--y<0}}),this)},c.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),ml(this._ctx,function(){var d=u;return function(y,M,b){return--d<=0&&M(b),d>=0}},!0),this},c.prototype.until=function(u,d){return pl(this._ctx,function(y,M,b){return u(y.value)?(M(b),d):!0}),this},c.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},c.prototype.last=function(u){return this.reverse().first(u)},c.prototype.filter=function(u){return pl(this._ctx,function(d){return u(d.value)}),wm(this._ctx,u),this},c.prototype.and=function(u){return this.filter(u)},c.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},c.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},c.prototype.desc=function(){return this.reverse()},c.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(y,M){u(M.key,M)})},c.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},c.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(y,M){u(M.primaryKey,M)})},c.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var y=[];return this.each(function(M,b){y.push(b.key)}).then(function(){return y}).then(u)},c.prototype.primaryKeys=function(u){var d=this._ctx;if(ns(d,!0)&&d.limit>0)return this._read(function(M){var b=Va(d,d.table.core.schema);return d.table.core.query({trans:M,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:b,range:d.range}})}).then(function(M){var b=M.result;return b}).then(u);d.keysOnly=!d.isMatch;var y=[];return this.each(function(M,b){y.push(b.primaryKey)}).then(function(){return y}).then(u)},c.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},c.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},c.prototype.lastKey=function(u){return this.reverse().firstKey(u)},c.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var y={};return pl(this._ctx,function(M){var b=M.primaryKey.toString(),T=m(y,b);return y[b]=!0,!T}),this},c.prototype.modify=function(u){var d=this,y=this._ctx;return this._write(function(M){var b;typeof u=="function"?b=u:b=function(se){return Sh(se,u)};var T=y.table.core,L=T.schema.primaryKey,I=L.outbound,G=L.extractKey,Y=200,Z=d.db._options.modifyChunkSize;Z&&(typeof Z=="object"?Y=Z[T.name]||Z["*"]||200:Y=Z);var ie=[],me=0,K=[],j=function(se,_e){var ge=_e.failures,ce=_e.numFailures;me+=se-ce;for(var pe=0,Be=o(ge);pe<Be.length;pe++){var De=Be[pe];ie.push(ge[De])}},oe=u===Th;return d.clone().primaryKeys().then(function(se){var _e=ns(y)&&y.limit===1/0&&(typeof u!="function"||oe)&&{index:y.index,range:y.range},ge=function(ce){var pe=Math.min(Y,se.length-ce),Be=se.slice(ce,ce+pe);return(oe?Promise.resolve([]):T.getMany({trans:M,keys:Be,cache:"immutable"})).then(function(De){var Ne=[],tt=[],At=I?[]:null,st=oe?Be:[];if(!oe)for(var nt=0;nt<pe;++nt){var ft=De[nt],pt={value:Ae(ft),primKey:se[ce+nt]};b.call(pt,pt.value,pt)!==!1&&(pt.value==null?st.push(se[ce+nt]):!I&&Pt(G(ft),G(pt.value))!==0?(st.push(se[ce+nt]),Ne.push(pt.value)):(tt.push(pt.value),I&&At.push(se[ce+nt])))}return Promise.resolve(Ne.length>0&&T.mutate({trans:M,type:"add",values:Ne}).then(function(Vt){for(var at in Vt.failures)st.splice(parseInt(at),1);j(Ne.length,Vt)})).then(function(){return(tt.length>0||_e&&typeof u=="object")&&T.mutate({trans:M,type:"put",keys:At,values:tt,criteria:_e,changeSpec:typeof u!="function"&&u,isAdditionalChunk:ce>0}).then(function(Vt){return j(tt.length,Vt)})}).then(function(){return(st.length>0||_e&&oe)&&T.mutate({trans:M,type:"delete",keys:st,criteria:_e,isAdditionalChunk:ce>0}).then(function(Vt){return Ga(y.table,st,Vt)}).then(function(Vt){return j(st.length,Vt)})}).then(function(){return se.length>ce+pe&&ge(ce+Y)})})};return ge(0).then(function(){if(ie.length>0)throw new Ze("Error modifying one or more objects",ie,me,K);return se.length})})})},c.prototype.delete=function(){var u=this._ctx,d=u.range;return ns(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(y){var M=u.table.core.schema.primaryKey,b=d;return u.table.core.count({trans:y,query:{index:M,range:b}}).then(function(T){return u.table.core.mutate({trans:y,type:"deleteRange",range:b}).then(function(L){var I=L.failures,G=L.numFailures;if(G)throw new Ze("Could not delete some values",Object.keys(I).map(function(Y){return I[Y]}),T-G);return T-G})})}):this.modify(Th)},c})(),Th=function(c,u){return u.value=null};function Am(c){return Zs(Tm.prototype,function(d,y){this.db=c;var M=_h,b=null;if(y)try{M=y()}catch(G){b=G}var T=d._ctx,L=T.table,I=L.hook.reading.fire;this._ctx={table:L,index:T.index,isPrimKey:!T.index||L.schema.primKey.keyPath&&T.index===L.schema.primKey.name,range:M,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:b,or:T.or,valueMapper:I!==de?I:null}})}function Cm(c,u){return c<u?-1:c===u?0:1}function Rm(c,u){return c>u?-1:c===u?0:1}function kn(c,u,d){var y=c instanceof Ch?new c.Collection(c):c;return y._ctx.error=d?new d(u):new TypeError(u),y}function is(c){var u=new c.Collection(c,function(){return Ah("")});return u._addAlgorithm(function(){return!1}),u}function Pm(c){return c==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function Dm(c){return c==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function Lm(c,u,d,y,M,b){for(var T=Math.min(c.length,y.length),L=-1,I=0;I<T;++I){var G=u[I];if(G!==y[I])return M(c[I],d[I])<0?c.substr(0,I)+d[I]+d.substr(I+1):M(c[I],y[I])<0?c.substr(0,I)+y[I]+d.substr(I+1):L>=0?c.substr(0,L)+u[L]+d.substr(L+1):null;M(c[I],G)<0&&(L=I)}return T<y.length&&b==="next"?c+d.substr(c.length):T<c.length&&b==="prev"?c.substr(0,d.length):L<0?null:c.substr(0,L)+y[L]+d.substr(L+1)}function Wa(c,u,d,y){var M,b,T,L,I,G,Y,Z=d.length;if(!d.every(function(j){return typeof j=="string"}))return kn(c,Ks);function ie(j){M=Pm(j),b=Dm(j),T=j==="next"?Cm:Rm;var oe=d.map(function(se){return{lower:b(se),upper:M(se)}}).sort(function(se,_e){return T(se.lower,_e.lower)});L=oe.map(function(se){return se.upper}),I=oe.map(function(se){return se.lower}),G=j,Y=j==="next"?"":y}ie("next");var me=new c.Collection(c,function(){return $i(L[0],I[Z-1]+y)});me._ondirectionchange=function(j){ie(j)};var K=0;return me._addAlgorithm(function(j,oe,se){var _e=j.key;if(typeof _e!="string")return!1;var ge=b(_e);if(u(ge,I,K))return!0;for(var ce=null,pe=K;pe<Z;++pe){var Be=Lm(_e,ge,L[pe],I[pe],T,G);Be===null&&ce===null?K=pe+1:(ce===null||T(ce,Be)>0)&&(ce=Be)}return oe(ce!==null?function(){j.continue(ce+Y)}:se),!1}),me}function $i(c,u,d,y){return{type:2,lower:c,upper:u,lowerOpen:d,upperOpen:y}}function Ah(c){return{type:1,lower:c,upper:c}}var Ch=(function(){function c(){}return Object.defineProperty(c.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),c.prototype.between=function(u,d,y,M){y=y!==!1,M=M===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(y||M)&&!(y&&M)?is(this):new this.Collection(this,function(){return $i(u,d,!y,!M)})}catch{return kn(this,ln)}},c.prototype.equals=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return Ah(u)})},c.prototype.above=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return $i(u,void 0,!0)})},c.prototype.aboveOrEqual=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return $i(u,void 0,!1)})},c.prototype.below=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return $i(void 0,u,!1,!0)})},c.prototype.belowOrEqual=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return $i(void 0,u)})},c.prototype.startsWith=function(u){return typeof u!="string"?kn(this,Ks):this.between(u,u+Qt,!0,!0)},c.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):Wa(this,function(d,y){return d.indexOf(y[0])===0},[u],Qt)},c.prototype.equalsIgnoreCase=function(u){return Wa(this,function(d,y){return d===y[0]},[u],"")},c.prototype.anyOfIgnoreCase=function(){var u=Ce.apply(Ke,arguments);return u.length===0?is(this):Wa(this,function(d,y){return y.indexOf(d)!==-1},u,"")},c.prototype.startsWithAnyOfIgnoreCase=function(){var u=Ce.apply(Ke,arguments);return u.length===0?is(this):Wa(this,function(d,y){return y.some(function(M){return d.indexOf(M)===0})},u,Qt)},c.prototype.anyOf=function(){var u=this,d=Ce.apply(Ke,arguments),y=this._cmp;try{d.sort(y)}catch{return kn(this,ln)}if(d.length===0)return is(this);var M=new this.Collection(this,function(){return $i(d[0],d[d.length-1])});M._ondirectionchange=function(T){y=T==="next"?u._ascending:u._descending,d.sort(y)};var b=0;return M._addAlgorithm(function(T,L,I){for(var G=T.key;y(G,d[b])>0;)if(++b,b===d.length)return L(I),!1;return y(G,d[b])===0?!0:(L(function(){T.continue(d[b])}),!1)}),M},c.prototype.notEqual=function(u){return this.inAnyRange([[jn,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},c.prototype.noneOf=function(){var u=Ce.apply(Ke,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return kn(this,ln)}var d=u.reduce(function(y,M){return y?y.concat([[y[y.length-1][1],M]]):[[jn,M]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},c.prototype.inAnyRange=function(u,d){var y=this,M=this._cmp,b=this._ascending,T=this._descending,L=this._min,I=this._max;if(u.length===0)return is(this);if(!u.every(function(pe){return pe[0]!==void 0&&pe[1]!==void 0&&b(pe[0],pe[1])<=0}))return kn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",xe.InvalidArgument);var G=!d||d.includeLowers!==!1,Y=d&&d.includeUppers===!0;function Z(pe,Be){for(var De=0,Ne=pe.length;De<Ne;++De){var tt=pe[De];if(M(Be[0],tt[1])<0&&M(Be[1],tt[0])>0){tt[0]=L(tt[0],Be[0]),tt[1]=I(tt[1],Be[1]);break}}return De===Ne&&pe.push(Be),pe}var ie=b;function me(pe,Be){return ie(pe[0],Be[0])}var K;try{K=u.reduce(Z,[]),K.sort(me)}catch{return kn(this,ln)}var j=0,oe=Y?function(pe){return b(pe,K[j][1])>0}:function(pe){return b(pe,K[j][1])>=0},se=G?function(pe){return T(pe,K[j][0])>0}:function(pe){return T(pe,K[j][0])>=0};function _e(pe){return!oe(pe)&&!se(pe)}var ge=oe,ce=new this.Collection(this,function(){return $i(K[0][0],K[K.length-1][1],!G,!Y)});return ce._ondirectionchange=function(pe){pe==="next"?(ge=oe,ie=b):(ge=se,ie=T),K.sort(me)},ce._addAlgorithm(function(pe,Be,De){for(var Ne=pe.key;ge(Ne);)if(++j,j===K.length)return Be(De),!1;return _e(Ne)?!0:(y._cmp(Ne,K[j][1])===0||y._cmp(Ne,K[j][0])===0||Be(function(){ie===b?pe.continue(K[j][0]):pe.continue(K[j][1])}),!1)}),ce},c.prototype.startsWithAnyOf=function(){var u=Ce.apply(Ke,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?is(this):this.inAnyRange(u.map(function(d){return[d,d+Qt]})):kn(this,"startsWithAnyOf() only works with strings")},c})();function Im(c){return Zs(Ch.prototype,function(d,y,M){if(this.db=c,this._ctx={table:d,index:y===":id"?null:y,or:M},this._cmp=this._ascending=Pt,this._descending=function(b,T){return Pt(T,b)},this._max=function(b,T){return Pt(b,T)>0?b:T},this._min=function(b,T){return Pt(b,T)<0?b:T},this._IDBKeyRange=c._deps.IDBKeyRange,!this._IDBKeyRange)throw new xe.MissingAPI})}function ai(c){return Ee(function(u){return Js(u),c(u.target.error),!1})}function Js(c){c.stopPropagation&&c.stopPropagation(),c.preventDefault&&c.preventDefault()}var Xa="storagemutated",gl="x-storagemutated-1",ji=js(null,Xa),Um=(function(){function c(){}return c.prototype._lock=function(){return F(!Qe.global),++this._reculock,this._reculock===1&&!Qe.global&&(Qe.lockOwnerFor=this),this},c.prototype._unlock=function(){if(F(!Qe.global),--this._reculock===0)for(Qe.global||(Qe.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Pn(u[1],u[0])}catch{}}return this},c.prototype._locked=function(){return this._reculock&&Qe.lockOwnerFor!==this},c.prototype.create=function(u){var d=this;if(!this.mode)return this;var y=this.db.idbdb,M=this.db._state.dbOpenError;if(F(!this.idbtrans),!u&&!y)switch(M&&M.name){case"DatabaseClosedError":throw new xe.DatabaseClosed(M);case"MissingAPIError":throw new xe.MissingAPI(M.message,M);default:throw new xe.OpenFailed(M)}if(!this.active)throw new xe.TransactionInactive;return F(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):y.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=Ee(function(b){Js(b),d._reject(u.error)}),u.onabort=Ee(function(b){Js(b),d.active&&d._reject(new xe.Abort(u.error)),d.active=!1,d.on("abort").fire(b)}),u.oncomplete=Ee(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&ji.storagemutated.fire(u.mutatedParts)}),this},c.prototype._promise=function(u,d,y){var M=this;if(u==="readwrite"&&this.mode!=="readwrite")return dt(new xe.ReadOnly("Transaction is readonly"));if(!this.active)return dt(new xe.TransactionInactive);if(this._locked())return new Ue(function(T,L){M._blockedFuncs.push([function(){M._promise(u,d,y).then(T,L)},Qe])});if(y)return Ct(function(){var T=new Ue(function(L,I){M._lock();var G=d(L,I,M);G&&G.then&&G.then(L,I)});return T.finally(function(){return M._unlock()}),T._lib=!0,T});var b=new Ue(function(T,L){var I=d(T,L,M);I&&I.then&&I.then(T,L)});return b._lib=!0,b},c.prototype._root=function(){return this.parent?this.parent._root():this},c.prototype.waitFor=function(u){var d=this._root(),y=Ue.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return y});else{d._waitingFor=y,d._waitingQueue=[];var M=d.idbtrans.objectStore(d.storeNames[0]);(function T(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(M.get(-1/0).onsuccess=T)})()}var b=d._waitingFor;return new Ue(function(T,L){y.then(function(I){return d._waitingQueue.push(Ee(T.bind(null,I)))},function(I){return d._waitingQueue.push(Ee(L.bind(null,I)))}).finally(function(){d._waitingFor===b&&(d._waitingFor=null)})})},c.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new xe.Abort))},c.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(m(d,u))return d[u];var y=this.schema[u];if(!y)throw new xe.NotFound("Table "+u+" not part of transaction");var M=new this.db.Table(u,y,this);return M.core=this.db.core.table(u),d[u]=M,M},c})();function Om(c){return Zs(Um.prototype,function(d,y,M,b,T){var L=this;d!=="readonly"&&y.forEach(function(I){var G,Y=(G=M[I])===null||G===void 0?void 0:G.yProps;Y&&(y=y.concat(Y.map(function(Z){return Z.updatesTable})))}),this.db=c,this.mode=d,this.storeNames=y,this.schema=M,this.chromeTransactionDurability=b,this.idbtrans=null,this.on=js(this,"complete","error","abort"),this.parent=T||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Ue(function(I,G){L._resolve=I,L._reject=G}),this._completion.then(function(){L.active=!1,L.on.complete.fire()},function(I){var G=L.active;return L.active=!1,L.on.error.fire(I),L.parent?L.parent._reject(I):G&&L.idbtrans&&L.idbtrans.abort(),dt(I)})})}function vl(c,u,d,y,M,b,T,L){return{name:c,keyPath:u,unique:d,multi:y,auto:M,compound:b,src:(d&&!T?"&":"")+(y?"*":"")+(M?"++":"")+Rh(u),type:L}}function Rh(c){return typeof c=="string"?c:c?"["+[].join.call(c,"+")+"]":""}function _l(c,u,d){return{name:c,primKey:u,indexes:d,mappedClass:null,idxByName:z(d,function(y){return[y.name,y]})}}function Nm(c){return c.length===1?c[0]:c}var Qs=function(c){try{return c.only([[]]),Qs=function(){return[[]]},[[]]}catch{return Qs=function(){return Qt},Qt}};function yl(c){return c==null?function(){}:typeof c=="string"?Fm(c):function(u){return A(u,c)}}function Fm(c){var u=c.split(".");return u.length===1?function(d){return d[c]}:function(d){return A(d,c)}}function Ph(c){return[].slice.call(c)}var Bm=0;function ea(c){return c==null?":id":typeof c=="string"?c:"[".concat(c.join("+"),"]")}function km(c,u,d){function y(ie,me){var K=Ph(ie.objectStoreNames),j=K.length>0?me.objectStore(K[0]):{};return{schema:{name:ie.name,tables:K.map(function(oe){return me.objectStore(oe)}).map(function(oe){var se=oe.keyPath,_e=oe.autoIncrement,ge=l(se),ce=se==null,pe={},Be={name:oe.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:ce,compound:ge,keyPath:se,autoIncrement:_e,unique:!0,extractKey:yl(se)},indexes:Ph(oe.indexNames).map(function(De){return oe.index(De)}).map(function(De){var Ne=De.name,tt=De.unique,At=De.multiEntry,st=De.keyPath,nt=l(st),ft={name:Ne,compound:nt,keyPath:st,unique:tt,multiEntry:At,extractKey:yl(st)};return pe[ea(st)]=ft,ft}),getIndexByKeyPath:function(De){return pe[ea(De)]}};return pe[":id"]=Be.primaryKey,se!=null&&(pe[ea(se)]=Be.primaryKey),Be})},hasGetAll:K.length>0&&"getAll"in j&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in j}}function M(ie){if(ie.type===3)return null;if(ie.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var me=ie.lower,K=ie.upper,j=ie.lowerOpen,oe=ie.upperOpen,se=me===void 0?K===void 0?null:u.upperBound(K,!!oe):K===void 0?u.lowerBound(me,!!j):u.bound(me,K,!!j,!!oe);return se}function b(ie){var me=ie.name;function K(se){var _e=se.trans,ge=se.type,ce=se.keys,pe=se.values,Be=se.range;return new Promise(function(De,Ne){De=Ee(De);var tt=_e.objectStore(me),At=tt.keyPath==null,st=ge==="put"||ge==="add";if(!st&&ge!=="delete"&&ge!=="deleteRange")throw new Error("Invalid operation type: "+ge);var nt=(ce||pe||{length:1}).length;if(ce&&pe&&ce.length!==pe.length)throw new Error("Given keys array must have same length as given values array.");if(nt===0)return De({numFailures:0,failures:{},results:[],lastResult:void 0});var ft,pt=[],Vt=[],at=0,rn=function(fn){++at,Js(fn)};if(ge==="deleteRange"){if(Be.type===4)return De({numFailures:at,failures:Vt,results:[],lastResult:void 0});Be.type===3?pt.push(ft=tt.clear()):pt.push(ft=tt.delete(M(Be)))}else{var Zn=st?At?[pe,ce]:[pe,null]:[ce,null],En=Zn[0],Ar=Zn[1];if(st)for(var gn=0;gn<nt;++gn)pt.push(ft=Ar&&Ar[gn]!==void 0?tt[ge](En[gn],Ar[gn]):tt[ge](En[gn])),ft.onerror=rn;else for(var gn=0;gn<nt;++gn)pt.push(ft=tt[ge](En[gn])),ft.onerror=rn}var Jn=function(fn){var Cr=fn.target.result;pt.forEach(function(oi,io){return oi.error!=null&&(Vt[io]=oi.error)}),De({numFailures:at,failures:Vt,results:ge==="delete"?ce:pt.map(function(oi){return oi.result}),lastResult:Cr})};ft.onerror=function(fn){rn(fn),Jn(fn)},ft.onsuccess=Jn})}function j(se){var _e=se.trans,ge=se.values,ce=se.query,pe=se.reverse,Be=se.unique;return new Promise(function(De,Ne){De=Ee(De);var tt=ce.index,At=ce.range,st=_e.objectStore(me),nt=tt.isPrimaryKey?st:st.index(tt.name),ft=pe?Be?"prevunique":"prev":Be?"nextunique":"next",pt=ge||!("openKeyCursor"in nt)?nt.openCursor(M(At),ft):nt.openKeyCursor(M(At),ft);pt.onerror=ai(Ne),pt.onsuccess=Ee(function(Vt){var at=pt.result;if(!at){De(null);return}at.___id=++Bm,at.done=!1;var rn=at.continue.bind(at),Zn=at.continuePrimaryKey;Zn&&(Zn=Zn.bind(at));var En=at.advance.bind(at),Ar=function(){throw new Error("Cursor not started")},gn=function(){throw new Error("Cursor not stopped")};at.trans=_e,at.stop=at.continue=at.continuePrimaryKey=at.advance=Ar,at.fail=Ee(Ne),at.next=function(){var Jn=this,fn=1;return this.start(function(){return fn--?Jn.continue():Jn.stop()}).then(function(){return Jn})},at.start=function(Jn){var fn=new Promise(function(oi,io){oi=Ee(oi),pt.onerror=ai(io),at.fail=io,at.stop=function(Ag){at.stop=at.continue=at.continuePrimaryKey=at.advance=gn,oi(Ag)}}),Cr=function(){if(pt.result)try{Jn()}catch(oi){at.fail(oi)}else at.done=!0,at.start=function(){throw new Error("Cursor behind last entry")},at.stop()};return pt.onsuccess=Ee(function(oi){pt.onsuccess=Cr,Cr()}),at.continue=rn,at.continuePrimaryKey=Zn,at.advance=En,Cr(),fn},De(at)},Ne)})}function oe(se,_e){return function(ge){return new Promise(function(ce,pe){var Be;ce=Ee(ce);var De=ge.trans,Ne=ge.values,tt=ge.limit,At=ge.query,st=(Be=ge.direction)!==null&&Be!==void 0?Be:"next",nt=tt===1/0?void 0:tt,ft=At.index,pt=At.range,Vt=De.objectStore(me),at=ft.isPrimaryKey?Vt:Vt.index(ft.name),rn=M(pt);if(tt===0)return ce({result:[]});if(_e){var Zn={query:rn,count:nt,direction:st},En=Ne?at.getAll(Zn):at.getAllKeys(Zn);En.onsuccess=function(fn){return ce({result:fn.target.result})},En.onerror=ai(pe)}else if(se&&st==="next"){var En=Ne?at.getAll(rn,nt):at.getAllKeys(rn,nt);En.onsuccess=function(Cr){return ce({result:Cr.target.result})},En.onerror=ai(pe)}else{var Ar=0,gn=Ne||!("openKeyCursor"in at)?at.openCursor(rn,st):at.openKeyCursor(rn,st),Jn=[];gn.onsuccess=function(){var fn=gn.result;if(!fn)return ce({result:Jn});if(Jn.push(Ne?fn.value:fn.primaryKey),++Ar===tt)return ce({result:Jn});fn.continue()},gn.onerror=ai(pe)}})}}return{name:me,schema:ie,mutate:K,getMany:function(se){var _e=se.trans,ge=se.keys;return new Promise(function(ce,pe){ce=Ee(ce);for(var Be=_e.objectStore(me),De=ge.length,Ne=new Array(De),tt=0,At=0,st,nt=function(at){var rn=at.target;(Ne[rn._pos]=rn.result)!=null,++At===tt&&ce(Ne)},ft=ai(pe),pt=0;pt<De;++pt){var Vt=ge[pt];Vt!=null&&(st=Be.get(ge[pt]),st._pos=pt,st.onsuccess=nt,st.onerror=ft,++tt)}tt===0&&ce(Ne)})},get:function(se){var _e=se.trans,ge=se.key;return new Promise(function(ce,pe){ce=Ee(ce);var Be=_e.objectStore(me),De=Be.get(ge);De.onsuccess=function(Ne){return ce(Ne.target.result)},De.onerror=ai(pe)})},query:oe(I,G),openCursor:j,count:function(se){var _e=se.query,ge=se.trans,ce=_e.index,pe=_e.range;return new Promise(function(Be,De){var Ne=ge.objectStore(me),tt=ce.isPrimaryKey?Ne:Ne.index(ce.name),At=M(pe),st=At?tt.count(At):tt.count();st.onsuccess=Ee(function(nt){return Be(nt.target.result)}),st.onerror=ai(De)})}}}var T=y(c,d),L=T.schema,I=T.hasGetAll,G=T.hasIdb3Features,Y=L.tables.map(function(ie){return b(ie)}),Z={};return Y.forEach(function(ie){return Z[ie.name]=ie}),{stack:"dbcore",transaction:c.transaction.bind(c),table:function(ie){var me=Z[ie];if(!me)throw new Error("Table '".concat(ie,"' not found"));return Z[ie]},MIN_KEY:-1/0,MAX_KEY:Qs(u),schema:L}}function zm(c,u){return u.reduce(function(d,y){var M=y.create;return i(i({},d),M(d))},c)}function Gm(c,u,d,y){var M=d.IDBKeyRange;d.indexedDB;var b=zm(km(u,M,y),c.dbcore);return{dbcore:b}}function qa(c,u){var d=u.db,y=Gm(c._middlewares,d,c._deps,u);c.core=y.dbcore,c.tables.forEach(function(M){var b=M.name;c.core.schema.tables.some(function(T){return T.name===b})&&(M.core=c.core.table(b),c[b]instanceof c.Table&&(c[b].core=M.core))})}function Ya(c,u,d,y){d.forEach(function(M){var b=y[M];u.forEach(function(T){var L=P(T,M);(!L||"value"in L&&L.value===void 0)&&(T===c.Transaction.prototype||T instanceof c.Transaction?x(T,M,{get:function(){return this.table(M)},set:function(I){S(this,M,{value:I,writable:!0,configurable:!0,enumerable:!0})}}):T[M]=new c.Table(M,b))})})}function xl(c,u){u.forEach(function(d){for(var y in d)d[y]instanceof c.Table&&delete d[y]})}function Vm(c,u){return c._cfg.version-u._cfg.version}function Hm(c,u,d,y){var M=c._dbSchema;d.objectStoreNames.contains("$meta")&&!M.$meta&&(M.$meta=_l("$meta",Lh("")[0],[]),c._storeNames.push("$meta"));var b=c._createTransaction("readwrite",c._storeNames,M);b.create(d),b._completion.catch(y);var T=b._reject.bind(b),L=Qe.transless||Qe;Ct(function(){if(Qe.trans=b,Qe.transless=L,u===0)o(M).forEach(function(I){Sl(d,I,M[I].primKey,M[I].indexes)}),qa(c,d),Ue.follow(function(){return c.on.populate.fire(b)}).catch(T);else return qa(c,d),Xm(c,b,u).then(function(I){return qm(c,I,b,d)}).catch(T)})}function Wm(c,u){Dh(c._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=$a(c,c.idbdb,u);ja(c,c._dbSchema,u);for(var y=Ml(d,c._dbSchema),M=function(G){if(G.change.length||G.recreate)return console.warn("Unable to patch indexes of table ".concat(G.name," because it has changes on the type of index or primary key.")),{value:void 0};var Y=u.objectStore(G.name);G.add.forEach(function(Z){Ge&&console.debug("Dexie upgrade patch: Creating missing index ".concat(G.name,".").concat(Z.src)),Ka(Y,Z)})},b=0,T=y.change;b<T.length;b++){var L=T[b],I=M(L);if(typeof I=="object")return I.value}}function Xm(c,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(y){return y??d}):Ue.resolve(d)}function qm(c,u,d,y){var M=[],b=c._versions,T=c._dbSchema=$a(c,c.idbdb,y),L=b.filter(function(G){return G._cfg.version>=u});if(L.length===0)return Ue.resolve();L.forEach(function(G){M.push(function(){var Y=T,Z=G._cfg.dbschema;ja(c,Y,y),ja(c,Z,y),T=c._dbSchema=Z;var ie=Ml(Y,Z);ie.add.forEach(function(_e){Sl(y,_e[0],_e[1].primKey,_e[1].indexes)}),ie.change.forEach(function(_e){if(_e.recreate)throw new xe.Upgrade("Not yet support for changing primary key");var ge=y.objectStore(_e.name);_e.add.forEach(function(ce){return Ka(ge,ce)}),_e.change.forEach(function(ce){ge.deleteIndex(ce.name),Ka(ge,ce)}),_e.del.forEach(function(ce){return ge.deleteIndex(ce)})});var me=G._cfg.contentUpgrade;if(me&&G._cfg.version>u){qa(c,y),d._memoizedTables={};var K=J(Z);ie.del.forEach(function(_e){K[_e]=Y[_e]}),xl(c,[c.Transaction.prototype]),Ya(c,[c.Transaction.prototype],o(K),K),d.schema=K;var j=rt(me);j&&Ot();var oe,se=Ue.follow(function(){if(oe=me(d),oe&&j){var _e=qt.bind(null,null);oe.then(_e,_e)}});return oe&&typeof oe.then=="function"?Ue.resolve(oe):se.then(function(){return oe})}}),M.push(function(Y){var Z=G._cfg.dbschema;Ym(Z,Y),xl(c,[c.Transaction.prototype]),Ya(c,[c.Transaction.prototype],c._storeNames,c._dbSchema),d.schema=c._dbSchema}),M.push(function(Y){c.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(c.idbdb.version/10)===G._cfg.version?(c.idbdb.deleteObjectStore("$meta"),delete c._dbSchema.$meta,c._storeNames=c._storeNames.filter(function(Z){return Z!=="$meta"})):Y.objectStore("$meta").put(G._cfg.version,"version"))})});function I(){return M.length?Ue.resolve(M.shift()(d.idbtrans)).then(I):Ue.resolve()}return I().then(function(){Dh(T,y)})}function Ml(c,u){var d={del:[],add:[],change:[]},y;for(y in c)u[y]||d.del.push(y);for(y in u){var M=c[y],b=u[y];if(!M)d.add.push([y,b]);else{var T={name:y,def:b,recreate:!1,del:[],add:[],change:[]};if(""+(M.primKey.keyPath||"")!=""+(b.primKey.keyPath||"")||M.primKey.auto!==b.primKey.auto)T.recreate=!0,d.change.push(T);else{var L=M.idxByName,I=b.idxByName,G=void 0;for(G in L)I[G]||T.del.push(G);for(G in I){var Y=L[G],Z=I[G];Y?Y.src!==Z.src&&T.change.push(Z):T.add.push(Z)}(T.del.length>0||T.add.length>0||T.change.length>0)&&d.change.push(T)}}}return d}function Sl(c,u,d,y){var M=c.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return y.forEach(function(b){return Ka(M,b)}),M}function Dh(c,u){o(c).forEach(function(d){u.db.objectStoreNames.contains(d)||(Ge&&console.debug("Dexie: Creating missing table",d),Sl(u,d,c[d].primKey,c[d].indexes))})}function Ym(c,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return c[d]==null&&u.db.deleteObjectStore(d)})}function Ka(c,u){c.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function $a(c,u,d){var y={},M=E(u.objectStoreNames,0);return M.forEach(function(b){for(var T=d.objectStore(b),L=T.keyPath,I=vl(Rh(L),L||"",!0,!1,!!T.autoIncrement,L&&typeof L!="string",!0),G=[],Y=0;Y<T.indexNames.length;++Y){var Z=T.index(T.indexNames[Y]);L=Z.keyPath;var ie=vl(Z.name,L,!!Z.unique,!!Z.multiEntry,!1,L&&typeof L!="string",!1);G.push(ie)}y[b]=_l(b,I,G)}),y}function Km(c,u,d){c.verno=u.version/10;var y=c._dbSchema=$a(c,u,d);c._storeNames=E(u.objectStoreNames,0),Ya(c,[c._allTables],o(y),y)}function $m(c,u){var d=$a(c,c.idbdb,u),y=Ml(d,c._dbSchema);return!(y.add.length||y.change.some(function(M){return M.add.length||M.change.length}))}function ja(c,u,d){for(var y=d.db.objectStoreNames,M=0;M<y.length;++M){var b=y[M],T=d.objectStore(b);c._hasGetAll="getAll"in T;for(var L=0;L<T.indexNames.length;++L){var I=T.indexNames[L],G=T.index(I).keyPath,Y=typeof G=="string"?G:"["+E(G).join("+")+"]";if(u[b]){var Z=u[b].idxByName[Y];Z&&(Z.name=I,delete u[b].idxByName[Y],u[b].idxByName[I]=Z)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&a.WorkerGlobalScope&&a instanceof a.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(c._hasGetAll=!1)}function Lh(c){return c.split(",").map(function(u,d){var y,M=u.split(":"),b=(y=M[1])===null||y===void 0?void 0:y.trim();u=M[0].trim();var T=u.replace(/([&*]|\+\+)/g,""),L=/^\[/.test(T)?T.match(/^\[(.*)\]$/)[1].split("+"):T;return vl(T,L||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),l(L),d===0,b)})}var jm=(function(){function c(){}return c.prototype._createTableSchema=function(u,d,y){return _l(u,d,y)},c.prototype._parseIndexSyntax=function(u){return Lh(u)},c.prototype._parseStoresSpec=function(u,d){var y=this;o(u).forEach(function(M){if(u[M]!==null){var b=y._parseIndexSyntax(u[M]),T=b.shift();if(!T)throw new xe.Schema("Invalid schema for table "+M+": "+u[M]);if(T.unique=!0,T.multi)throw new xe.Schema("Primary key cannot be multiEntry*");b.forEach(function(I){if(I.auto)throw new xe.Schema("Only primary key can be marked as autoIncrement (++)");if(!I.keyPath)throw new xe.Schema("Index must have a name and cannot be an empty string")});var L=y._createTableSchema(M,T,b);d[M]=L}})},c.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?h(this._cfg.storesSource,u):u;var y=d._versions,M={},b={};return y.forEach(function(T){h(M,T._cfg.storesSource),b=T._cfg.dbschema={},T._parseStoresSpec(M,b)}),d._dbSchema=b,xl(d,[d._allTables,d,d.Transaction.prototype]),Ya(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],o(b),b),d._storeNames=o(b),this},c.prototype.upgrade=function(u){return this._cfg.contentUpgrade=Te(this._cfg.contentUpgrade||W,u),this},c})();function Zm(c){return Zs(jm.prototype,function(d){this.db=c,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ta=Jm();function Jm(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var c=new Set,u=new FinalizationRegistry(function(T){c.delete(T)}),d=function(){return Array.from(c).map(function(T){return T.deref()}).filter(function(T){return T!==void 0})},y=function(T){var L=new WeakRef(T._novip);if(c.add(L),u.register(T._novip,L,L),c.size>T._options.maxConnections){var I=c.values().next().value;c.delete(I),u.unregister(I)}},M=function(T){if(T)for(var L=c.values(),I=L.next();!I.done;){var G=I.value;if(G.deref()===T._novip){c.delete(G),u.unregister(G);return}I=L.next()}};return{toArray:d,add:y,remove:M}}else{var b=[],d=function(){return b},y=function(G){b.push(G._novip)},M=function(G){if(G){var Y=b.indexOf(G._novip);Y!==-1&&b.splice(Y,1)}};return{toArray:d,add:y,remove:M}}}function bl(c,u){var d=c._dbNamesDB;return d||(d=c._dbNamesDB=new Ti(ka,{addons:[],indexedDB:c,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function El(c){return c&&typeof c.databases=="function"}function Qm(c){var u=c.indexedDB,d=c.IDBKeyRange;return El(u)?Promise.resolve(u.databases()).then(function(y){return y.map(function(M){return M.name}).filter(function(M){return M!==ka})}):bl(u,d).toCollection().primaryKeys()}function eg(c,u){var d=c.indexedDB,y=c.IDBKeyRange;!El(d)&&u!==ka&&bl(d,y).put({name:u}).catch(W)}function tg(c,u){var d=c.indexedDB,y=c.IDBKeyRange;!El(d)&&u!==ka&&bl(d,y).delete(u).catch(W)}function wl(c){return Ct(function(){return Qe.letThrough=!0,c()})}function ng(){var c=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!c||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var y=function(){return indexedDB.databases().finally(d)};u=setInterval(y,100),y()}).finally(function(){return clearInterval(u)})}var Tl;function Al(c){return!("from"in c)}var mn=function(c,u){if(this)h(this,arguments.length?{d:1,from:c,to:arguments.length>1?u:c}:{d:0});else{var d=new mn;return c&&"d"in c&&h(d,c),d}};g(mn.prototype,(Tl={add:function(c){return ia(this,c),this},addKey:function(c){return na(this,c,c),this},addKeys:function(c){var u=this;return c.forEach(function(d){return na(u,d,d)}),this},hasKey:function(c){var u=Za(this).next(c).value;return u&&Pt(u.from,c)<=0&&Pt(u.to,c)>=0}},Tl[Et]=function(){return Za(this)},Tl));function na(c,u,d){var y=Pt(u,d);if(!isNaN(y)){if(y>0)throw RangeError();if(Al(c))return h(c,{from:u,to:d,d:1});var M=c.l,b=c.r;if(Pt(d,c.from)<0)return M?na(M,u,d):c.l={from:u,to:d,d:1,l:null,r:null},Uh(c);if(Pt(u,c.to)>0)return b?na(b,u,d):c.r={from:u,to:d,d:1,l:null,r:null},Uh(c);Pt(u,c.from)<0&&(c.from=u,c.l=null,c.d=b?b.d+1:1),Pt(d,c.to)>0&&(c.to=d,c.r=null,c.d=c.l?c.l.d+1:1);var T=!c.r;M&&!c.l&&ia(c,M),b&&T&&ia(c,b)}}function ia(c,u){function d(y,M){var b=M.from,T=M.to,L=M.l,I=M.r;na(y,b,T),L&&d(y,L),I&&d(y,I)}Al(u)||d(c,u)}function Ih(c,u){var d=Za(u),y=d.next();if(y.done)return!1;for(var M=y.value,b=Za(c),T=b.next(M.from),L=T.value;!y.done&&!T.done;){if(Pt(L.from,M.to)<=0&&Pt(L.to,M.from)>=0)return!0;Pt(M.from,L.from)<0?M=(y=d.next(L.from)).value:L=(T=b.next(M.from)).value}return!1}function Za(c){var u=Al(c)?null:{s:0,n:c};return{next:function(d){for(var y=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,y)for(;u.n.l&&Pt(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!y||Pt(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Uh(c){var u,d,y=(((u=c.r)===null||u===void 0?void 0:u.d)||0)-(((d=c.l)===null||d===void 0?void 0:d.d)||0),M=y>1?"r":y<-1?"l":"";if(M){var b=M==="r"?"l":"r",T=i({},c),L=c[M];c.from=L.from,c.to=L.to,c[M]=L[M],T[M]=L[b],c[b]=T,T.d=Oh(T)}c.d=Oh(c)}function Oh(c){var u=c.r,d=c.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function Ja(c,u){return o(u).forEach(function(d){c[d]?ia(c[d],u[d]):c[d]=ue(u[d])}),c}function Cl(c,u){return c.all||u.all||Object.keys(c).some(function(d){return u[d]&&Ih(u[d],c[d])})}var wr={},Rl={},Pl=!1;function Qa(c,u){Ja(Rl,c),Pl||(Pl=!0,setTimeout(function(){Pl=!1;var d=Rl;Rl={},Dl(d,!1)},0))}function Dl(c,u){u===void 0&&(u=!1);var d=new Set;if(c.all)for(var y=0,M=Object.values(wr);y<M.length;y++){var b=M[y];Nh(b,c,d,u)}else for(var T in c){var L=/^idb\:\/\/(.*)\/(.*)\//.exec(T);if(L){var I=L[1],G=L[2],b=wr["idb://".concat(I,"/").concat(G)];b&&Nh(b,c,d,u)}}d.forEach(function(Y){return Y()})}function Nh(c,u,d,y){for(var M=[],b=0,T=Object.entries(c.queries.query);b<T.length;b++){for(var L=T[b],I=L[0],G=L[1],Y=[],Z=0,ie=G;Z<ie.length;Z++){var me=ie[Z];Cl(u,me.obsSet)?me.subscribers.forEach(function(se){return d.add(se)}):y&&Y.push(me)}y&&M.push([I,Y])}if(y)for(var K=0,j=M;K<j.length;K++){var oe=j[K],I=oe[0],Y=oe[1];c.queries.query[I]=Y}}function ig(c){var u=c._state,d=c._deps.indexedDB;if(u.isBeingOpened||c.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?dt(u.dbOpenError):c});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var y=u.openCanceller,M=Math.round(c.verno*10),b=!1;function T(){if(u.openCanceller!==y)throw new xe.DatabaseClosed("db.open() was cancelled")}var L=u.dbReadyResolve,I=null,G=!1,Y=function(){return new Ue(function(ie,me){if(T(),!d)throw new xe.MissingAPI;var K=c.name,j=u.autoSchema||!M?d.open(K):d.open(K,M);if(!j)throw new xe.MissingAPI;j.onerror=ai(me),j.onblocked=Ee(c._fireOnBlocked),j.onupgradeneeded=Ee(function(oe){if(I=j.transaction,u.autoSchema&&!c._options.allowEmptyDB){j.onerror=Js,I.abort(),j.result.close();var se=d.deleteDatabase(K);se.onsuccess=se.onerror=Ee(function(){me(new xe.NoSuchDatabase("Database ".concat(K," doesnt exist")))})}else{I.onerror=ai(me);var _e=oe.oldVersion>Math.pow(2,62)?0:oe.oldVersion;G=_e<1,c.idbdb=j.result,b&&Wm(c,I),Hm(c,_e/10,I,me)}},me),j.onsuccess=Ee(function(){I=null;var oe=c.idbdb=j.result,se=E(oe.objectStoreNames);if(se.length>0)try{var _e=oe.transaction(Nm(se),"readonly");if(u.autoSchema)Km(c,oe,_e);else if(ja(c,c._dbSchema,_e),!$m(c,_e)&&!b)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),oe.close(),M=oe.version+1,b=!0,ie(Y());qa(c,_e)}catch{}ta.add(c),oe.onversionchange=Ee(function(ge){u.vcFired=!0,c.on("versionchange").fire(ge)}),oe.onclose=Ee(function(){c.close({disableAutoOpen:!1})}),G&&eg(c._deps,K),ie()},me)}).catch(function(ie){switch(ie?.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),Y();break;case"VersionError":if(M>0)return M=0,Y();break}return Ue.reject(ie)})},Z=typeof navigator<"u"&&!!d&&d===a.indexedDB;return Ue.race([y,(Z?ng():Ue.resolve()).then(Y)]).then(function(){return T(),u.onReadyBeingFired=[],Ue.resolve(wl(function(){return c.on.ready.fire(c.vip)})).then(function ie(){if(u.onReadyBeingFired.length>0){var me=u.onReadyBeingFired.reduce(Te,W);return u.onReadyBeingFired=[],Ue.resolve(wl(function(){return me(c.vip)})).then(ie)}})}).finally(function(){u.openCanceller===y&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(ie){u.dbOpenError=ie;try{I&&I.abort()}catch{}return y===u.openCanceller&&c._close(),dt(ie)}).finally(function(){u.openComplete=!0,L()}).then(function(){if(G){var ie={};c.tables.forEach(function(me){me.schema.indexes.forEach(function(K){K.name&&(ie["idb://".concat(c.name,"/").concat(me.name,"/").concat(K.name)]=new mn(-1/0,[[[]]]))}),ie["idb://".concat(c.name,"/").concat(me.name,"/")]=ie["idb://".concat(c.name,"/").concat(me.name,"/:dels")]=new mn(-1/0,[[[]]])}),ji(Xa).fire(ie),Dl(ie,!0)}return c})}function Ll(c){var u=function(T){return c.next(T)},d=function(T){return c.throw(T)},y=b(u),M=b(d);function b(T){return function(L){var I=T(L),G=I.value;return I.done?G:!G||typeof G.then!="function"?l(G)?Promise.all(G).then(y,M):y(G):G.then(y,M)}}return b(u)()}function rg(c,u,d){var y=arguments.length;if(y<2)throw new xe.InvalidArgument("Too few arguments");for(var M=new Array(y-1);--y;)M[y-1]=arguments[y];d=M.pop();var b=re(M);return[c,b,d]}function Fh(c,u,d,y,M){return Ue.resolve().then(function(){var b=Qe.transless||Qe,T=c._createTransaction(u,d,c._dbSchema,y);T.explicit=!0;var L={trans:T,transless:b};if(y)T.idbtrans=y.idbtrans;else try{T.create(),T.idbtrans._explicit=!0,c._state.PR1398_maxLoop=3}catch(Z){return Z.name===Xe.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return Fh(c,u,d,null,M)})):dt(Z)}var I=rt(M);I&&Ot();var G,Y=Ue.follow(function(){if(G=M.call(T,T),G)if(I){var Z=qt.bind(null,null);G.then(Z,Z)}else typeof G.next=="function"&&typeof G.throw=="function"&&(G=Ll(G))},L);return(G&&typeof G.then=="function"?Ue.resolve(G).then(function(Z){return T.active?Z:dt(new xe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):Y.then(function(){return G})).then(function(Z){return y&&T._resolve(),T._completion.then(function(){return Z})}).catch(function(Z){return T._reject(Z),dt(Z)})})}function eo(c,u,d){for(var y=l(c)?c.slice():[c],M=0;M<d;++M)y.push(u);return y}function sg(c){return i(i({},c),{table:function(u){var d=c.table(u),y=d.schema,M=Object.create(null),b=[];function T(j,oe,se){var _e=ea(j),ge=M[_e]=M[_e]||[],ce=j==null?0:typeof j=="string"?1:j.length,pe=oe>0,Be=i(i({},se),{name:pe?"".concat(_e,"(virtual-from:").concat(se.name,")"):se.name,lowLevelIndex:se,isVirtual:pe,keyTail:oe,keyLength:ce,extractKey:yl(j),unique:!pe&&se.unique});if(ge.push(Be),Be.isPrimaryKey||b.push(Be),ce>1){var De=ce===2?j[0]:j.slice(0,ce-1);T(De,oe+1,se)}return ge.sort(function(Ne,tt){return Ne.keyTail-tt.keyTail}),Be}var L=T(y.primaryKey.keyPath,0,y.primaryKey);M[":id"]=[L];for(var I=0,G=y.indexes;I<G.length;I++){var Y=G[I];T(Y.keyPath,0,Y)}function Z(j){var oe=M[ea(j)];return oe&&oe[0]}function ie(j,oe){return{type:j.type===1?2:j.type,lower:eo(j.lower,j.lowerOpen?c.MAX_KEY:c.MIN_KEY,oe),lowerOpen:!0,upper:eo(j.upper,j.upperOpen?c.MIN_KEY:c.MAX_KEY,oe),upperOpen:!0}}function me(j){var oe=j.query.index;return oe.isVirtual?i(i({},j),{query:{index:oe.lowLevelIndex,range:ie(j.query.range,oe.keyTail)}}):j}var K=i(i({},d),{schema:i(i({},y),{primaryKey:L,indexes:b,getIndexByKeyPath:Z}),count:function(j){return d.count(me(j))},query:function(j){return d.query(me(j))},openCursor:function(j){var oe=j.query.index,se=oe.keyTail,_e=oe.isVirtual,ge=oe.keyLength;if(!_e)return d.openCursor(j);function ce(pe){function Be(Ne){Ne!=null?pe.continue(eo(Ne,j.reverse?c.MAX_KEY:c.MIN_KEY,se)):j.unique?pe.continue(pe.key.slice(0,ge).concat(j.reverse?c.MIN_KEY:c.MAX_KEY,se)):pe.continue()}var De=Object.create(pe,{continue:{value:Be},continuePrimaryKey:{value:function(Ne,tt){pe.continuePrimaryKey(eo(Ne,c.MAX_KEY,se),tt)}},primaryKey:{get:function(){return pe.primaryKey}},key:{get:function(){var Ne=pe.key;return ge===1?Ne[0]:Ne.slice(0,ge)}},value:{get:function(){return pe.value}}});return De}return d.openCursor(me(j)).then(function(pe){return pe&&ce(pe)})}});return K}})}var ag={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:sg};function Il(c,u,d,y){return d=d||{},y=y||"",o(c).forEach(function(M){if(!m(u,M))d[y+M]=void 0;else{var b=c[M],T=u[M];if(typeof b=="object"&&typeof T=="object"&&b&&T){var L=ot(b),I=ot(T);L!==I?d[y+M]=u[M]:L==="Object"?Il(b,T,d,y+M+"."):b!==T&&(d[y+M]=u[M])}else b!==T&&(d[y+M]=u[M])}}),o(u).forEach(function(M){m(c,M)||(d[y+M]=u[M])}),d}function Ul(c,u){return u.type==="delete"?u.keys:u.keys||u.values.map(c.extractKey)}var og={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(c){return i(i({},c),{table:function(u){var d=c.table(u),y=d.schema.primaryKey,M=i(i({},d),{mutate:function(b){var T=Qe.trans,L=T.table(u).hook,I=L.deleting,G=L.creating,Y=L.updating;switch(b.type){case"add":if(G.fire===W)break;return T._promise("readwrite",function(){return Z(b)},!0);case"put":if(G.fire===W&&Y.fire===W)break;return T._promise("readwrite",function(){return Z(b)},!0);case"delete":if(I.fire===W)break;return T._promise("readwrite",function(){return Z(b)},!0);case"deleteRange":if(I.fire===W)break;return T._promise("readwrite",function(){return ie(b)},!0)}return d.mutate(b);function Z(K){var j=Qe.trans,oe=K.keys||Ul(y,K);if(!oe)throw new Error("Keys missing");return K=K.type==="add"||K.type==="put"?i(i({},K),{keys:oe}):i({},K),K.type!=="delete"&&(K.values=s([],K.values)),K.keys&&(K.keys=s([],K.keys)),lg(d,K,oe).then(function(se){var _e=oe.map(function(ge,ce){var pe=se[ce],Be={onerror:null,onsuccess:null};if(K.type==="delete")I.fire.call(Be,ge,pe,j);else if(K.type==="add"||pe===void 0){var De=G.fire.call(Be,ge,K.values[ce],j);ge==null&&De!=null&&(ge=De,K.keys[ce]=ge,y.outbound||w(K.values[ce],y.keyPath,ge))}else{var Ne=Il(pe,K.values[ce]),tt=Y.fire.call(Be,Ne,ge,pe,j);if(tt){var At=K.values[ce];Object.keys(tt).forEach(function(st){m(At,st)?At[st]=tt[st]:w(At,st,tt[st])})}}return Be});return d.mutate(K).then(function(ge){for(var ce=ge.failures,pe=ge.results,Be=ge.numFailures,De=ge.lastResult,Ne=0;Ne<oe.length;++Ne){var tt=pe?pe[Ne]:oe[Ne],At=_e[Ne];tt==null?At.onerror&&At.onerror(ce[Ne]):At.onsuccess&&At.onsuccess(K.type==="put"&&se[Ne]?K.values[Ne]:tt)}return{failures:ce,results:pe,numFailures:Be,lastResult:De}}).catch(function(ge){return _e.forEach(function(ce){return ce.onerror&&ce.onerror(ge)}),Promise.reject(ge)})})}function ie(K){return me(K.trans,K.range,1e4)}function me(K,j,oe){return d.query({trans:K,values:!1,query:{index:y,range:j},limit:oe}).then(function(se){var _e=se.result;return Z({type:"delete",keys:_e,trans:K}).then(function(ge){return ge.numFailures>0?Promise.reject(ge.failures[0]):_e.length<oe?{failures:[],numFailures:0,lastResult:void 0}:me(K,i(i({},j),{lower:_e[_e.length-1],lowerOpen:!0}),oe)})})}}});return M}})}};function lg(c,u,d){return u.type==="add"?Promise.resolve([]):c.getMany({trans:u.trans,keys:d,cache:"immutable"})}function Bh(c,u,d){try{if(!u||u.keys.length<c.length)return null;for(var y=[],M=0,b=0;M<u.keys.length&&b<c.length;++M)Pt(u.keys[M],c[b])===0&&(y.push(d?Ae(u.values[M]):u.values[M]),++b);return y.length===c.length?y:null}catch{return null}}var cg={stack:"dbcore",level:-1,create:function(c){return{table:function(u){var d=c.table(u);return i(i({},d),{getMany:function(y){if(!y.cache)return d.getMany(y);var M=Bh(y.keys,y.trans._cache,y.cache==="clone");return M?Ue.resolve(M):d.getMany(y).then(function(b){return y.trans._cache={keys:y.keys,values:y.cache==="clone"?Ae(b):b},b})},mutate:function(y){return y.type!=="add"&&(y.trans._cache=null),d.mutate(y)}})}}}};function kh(c,u){return c.trans.mode==="readonly"&&!!c.subscr&&!c.trans.explicit&&c.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function zh(c,u){switch(c){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var ug={stack:"dbcore",level:0,name:"Observability",create:function(c){var u=c.schema.name,d=new mn(c.MIN_KEY,c.MAX_KEY);return i(i({},c),{transaction:function(y,M,b){if(Qe.subscr&&M!=="readonly")throw new xe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Qe.querier));return c.transaction(y,M,b)},table:function(y){var M=c.table(y),b=M.schema,T=b.primaryKey,L=b.indexes,I=T.extractKey,G=T.outbound,Y=T.autoIncrement&&L.filter(function(K){return K.compound&&K.keyPath.includes(T.keyPath)}),Z=i(i({},M),{mutate:function(K){var j,oe,se=K.trans,_e=K.mutatedParts||(K.mutatedParts={}),ge=function(ft){var pt="idb://".concat(u,"/").concat(y,"/").concat(ft);return _e[pt]||(_e[pt]=new mn)},ce=ge(""),pe=ge(":dels"),Be=K.type,De=K.type==="deleteRange"?[K.range]:K.type==="delete"?[K.keys]:K.values.length<50?[Ul(T,K).filter(function(ft){return ft!=null}),K.values]:[],Ne=De[0],tt=De[1],At=K.trans._cache;if(l(Ne)){ce.addKeys(Ne);var st=Be==="delete"||Ne.length===tt.length?Bh(Ne,At):null;st||pe.addKeys(Ne),(st||tt)&&hg(ge,b,st,tt)}else if(Ne){var nt={from:(j=Ne.lower)!==null&&j!==void 0?j:c.MIN_KEY,to:(oe=Ne.upper)!==null&&oe!==void 0?oe:c.MAX_KEY};pe.add(nt),ce.add(nt)}else ce.add(d),pe.add(d),b.indexes.forEach(function(ft){return ge(ft.name).add(d)});return M.mutate(K).then(function(ft){return Ne&&(K.type==="add"||K.type==="put")&&(ce.addKeys(ft.results),Y&&Y.forEach(function(pt){for(var Vt=K.values.map(function(En){return pt.extractKey(En)}),at=pt.keyPath.findIndex(function(En){return En===T.keyPath}),rn=0,Zn=ft.results.length;rn<Zn;++rn)Vt[rn][at]=ft.results[rn];ge(pt.name).addKeys(Vt)})),se.mutatedParts=Ja(se.mutatedParts||{},_e),ft})}}),ie=function(K){var j,oe,se=K.query,_e=se.index,ge=se.range;return[_e,new mn((j=ge.lower)!==null&&j!==void 0?j:c.MIN_KEY,(oe=ge.upper)!==null&&oe!==void 0?oe:c.MAX_KEY)]},me={get:function(K){return[T,new mn(K.key)]},getMany:function(K){return[T,new mn().addKeys(K.keys)]},count:ie,query:ie,openCursor:ie};return o(me).forEach(function(K){Z[K]=function(j){var oe=Qe.subscr,se=!!oe,_e=kh(Qe,M)&&zh(K,j),ge=_e?j.obsSet={}:oe;if(se){var ce=function(st){var nt="idb://".concat(u,"/").concat(y,"/").concat(st);return ge[nt]||(ge[nt]=new mn)},pe=ce(""),Be=ce(":dels"),De=me[K](j),Ne=De[0],tt=De[1];if(K==="query"&&Ne.isPrimaryKey&&!j.values?Be.add(tt):ce(Ne.name||"").add(tt),!Ne.isPrimaryKey)if(K==="count")Be.add(d);else{var At=K==="query"&&G&&j.values&&M.query(i(i({},j),{values:!1}));return M[K].apply(this,arguments).then(function(st){if(K==="query"){if(G&&j.values)return At.then(function(Vt){var at=Vt.result;return pe.addKeys(at),st});var nt=j.values?st.result.map(I):st.result;j.values?pe.addKeys(nt):Be.addKeys(nt)}else if(K==="openCursor"){var ft=st,pt=j.values;return ft&&Object.create(ft,{key:{get:function(){return Be.addKey(ft.primaryKey),ft.key}},primaryKey:{get:function(){var Vt=ft.primaryKey;return Be.addKey(Vt),Vt}},value:{get:function(){return pt&&pe.addKey(ft.primaryKey),ft.value}}})}return st})}}return M[K].apply(this,arguments)}}),Z}})}};function hg(c,u,d,y){function M(b){var T=c(b.name||"");function L(G){return G!=null?b.extractKey(G):null}var I=function(G){return b.multiEntry&&l(G)?G.forEach(function(Y){return T.addKey(Y)}):T.addKey(G)};(d||y).forEach(function(G,Y){var Z=d&&L(d[Y]),ie=y&&L(y[Y]);Pt(Z,ie)!==0&&(Z!=null&&I(Z),ie!=null&&I(ie))})}u.indexes.forEach(M)}function Gh(c,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var y=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===y)return null;var M=i({},u);return l(M.keys)&&(M.keys=M.keys.filter(function(b,T){return!(T in d.failures)})),"values"in M&&l(M.values)&&(M.values=M.values.filter(function(b,T){return!(T in d.failures)})),M}function fg(c,u){return u.lower===void 0?!0:u.lowerOpen?Pt(c,u.lower)>0:Pt(c,u.lower)>=0}function dg(c,u){return u.upper===void 0?!0:u.upperOpen?Pt(c,u.upper)<0:Pt(c,u.upper)<=0}function Ol(c,u){return fg(c,u)&&dg(c,u)}function Vh(c,u,d,y,M,b){if(!d||d.length===0)return c;var T=u.query.index,L=T.multiEntry,I=u.query.range,G=y.schema.primaryKey,Y=G.extractKey,Z=T.extractKey,ie=(T.lowLevelIndex||T).extractKey,me=d.reduce(function(j,oe){var se=j,_e=[];if(oe.type==="add"||oe.type==="put")for(var ge=new mn,ce=oe.values.length-1;ce>=0;--ce){var pe=oe.values[ce],Be=Y(pe);if(!ge.hasKey(Be)){var De=Z(pe);(L&&l(De)?De.some(function(nt){return Ol(nt,I)}):Ol(De,I))&&(ge.addKey(Be),_e.push(pe))}}switch(oe.type){case"add":{var Ne=new mn().addKeys(u.values?j.map(function(nt){return Y(nt)}):j);se=j.concat(u.values?_e.filter(function(nt){var ft=Y(nt);return Ne.hasKey(ft)?!1:(Ne.addKey(ft),!0)}):_e.map(function(nt){return Y(nt)}).filter(function(nt){return Ne.hasKey(nt)?!1:(Ne.addKey(nt),!0)}));break}case"put":{var tt=new mn().addKeys(oe.values.map(function(nt){return Y(nt)}));se=j.filter(function(nt){return!tt.hasKey(u.values?Y(nt):nt)}).concat(u.values?_e:_e.map(function(nt){return Y(nt)}));break}case"delete":var At=new mn().addKeys(oe.keys);se=j.filter(function(nt){return!At.hasKey(u.values?Y(nt):nt)});break;case"deleteRange":var st=oe.range;se=j.filter(function(nt){return!Ol(Y(nt),st)});break}return se},c);if(me===c)return c;var K=function(j,oe){return Pt(ie(j),ie(oe))||Pt(Y(j),Y(oe))};return me.sort(u.direction==="prev"||u.direction==="prevunique"?function(j,oe){return K(oe,j)}:K),u.limit&&u.limit<1/0&&(me.length>u.limit?me.length=u.limit:c.length===u.limit&&me.length<u.limit&&(M.dirty=!0)),b?Object.freeze(me):me}function Hh(c,u){return Pt(c.lower,u.lower)===0&&Pt(c.upper,u.upper)===0&&!!c.lowerOpen==!!u.lowerOpen&&!!c.upperOpen==!!u.upperOpen}function pg(c,u,d,y){if(c===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var M=Pt(c,u);if(M===0){if(d&&y)return 0;if(d)return 1;if(y)return-1}return M}function mg(c,u,d,y){if(c===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var M=Pt(c,u);if(M===0){if(d&&y)return 0;if(d)return-1;if(y)return 1}return M}function gg(c,u){return pg(c.lower,u.lower,c.lowerOpen,u.lowerOpen)<=0&&mg(c.upper,u.upper,c.upperOpen,u.upperOpen)>=0}function vg(c,u,d,y){var M,b=wr["idb://".concat(c,"/").concat(u)];if(!b)return[];var T=b.queries[d];if(!T)return[null,!1,b,null];var L=y.query?y.query.index.name:null,I=T[L||""];if(!I)return[null,!1,b,null];switch(d){case"query":var G=(M=y.direction)!==null&&M!==void 0?M:"next",Y=I.find(function(me){var K;return me.req.limit===y.limit&&me.req.values===y.values&&((K=me.req.direction)!==null&&K!==void 0?K:"next")===G&&Hh(me.req.query.range,y.query.range)});if(Y)return[Y,!0,b,I];var Z=I.find(function(me){var K,j="limit"in me.req?me.req.limit:1/0;return j>=y.limit&&((K=me.req.direction)!==null&&K!==void 0?K:"next")===G&&(y.values?me.req.values:!0)&&gg(me.req.query.range,y.query.range)});return[Z,!1,b,I];case"count":var ie=I.find(function(me){return Hh(me.req.query.range,y.query.range)});return[ie,!!ie,b,I]}}function _g(c,u,d,y){c.subscribers.add(d),y.addEventListener("abort",function(){c.subscribers.delete(d),c.subscribers.size===0&&yg(c,u)})}function yg(c,u){setTimeout(function(){c.subscribers.size===0&&Se(u,c)},3e3)}var xg={stack:"dbcore",level:0,name:"Cache",create:function(c){var u=c.schema.name,d=i(i({},c),{transaction:function(y,M,b){var T=c.transaction(y,M,b);if(M==="readwrite"){var L=new AbortController,I=L.signal,G=function(Y){return function(){if(L.abort(),M==="readwrite"){for(var Z=new Set,ie=0,me=y;ie<me.length;ie++){var K=me[ie],j=wr["idb://".concat(u,"/").concat(K)];if(j){var oe=c.table(K),se=j.optimisticOps.filter(function(pt){return pt.trans===T});if(T._explicit&&Y&&T.mutatedParts)for(var _e=0,ge=Object.values(j.queries.query);_e<ge.length;_e++)for(var ce=ge[_e],pe=0,Be=ce.slice();pe<Be.length;pe++){var De=Be[pe];Cl(De.obsSet,T.mutatedParts)&&(Se(ce,De),De.subscribers.forEach(function(pt){return Z.add(pt)}))}else if(se.length>0){j.optimisticOps=j.optimisticOps.filter(function(pt){return pt.trans!==T});for(var Ne=0,tt=Object.values(j.queries.query);Ne<tt.length;Ne++)for(var ce=tt[Ne],At=0,st=ce.slice();At<st.length;At++){var De=st[At];if(De.res!=null&&T.mutatedParts)if(Y&&!De.dirty){var nt=Object.isFrozen(De.res),ft=Vh(De.res,De.req,se,oe,De,nt);De.dirty?(Se(ce,De),De.subscribers.forEach(function(at){return Z.add(at)})):ft!==De.res&&(De.res=ft,De.promise=Ue.resolve({result:ft}))}else De.dirty&&Se(ce,De),De.subscribers.forEach(function(at){return Z.add(at)})}}}}Z.forEach(function(pt){return pt()})}}};T.addEventListener("abort",G(!1),{signal:I}),T.addEventListener("error",G(!1),{signal:I}),T.addEventListener("complete",G(!0),{signal:I})}return T},table:function(y){var M=c.table(y),b=M.schema.primaryKey,T=i(i({},M),{mutate:function(L){var I=Qe.trans;if(b.outbound||I.db._options.cache==="disabled"||I.explicit||I.idbtrans.mode!=="readwrite")return M.mutate(L);var G=wr["idb://".concat(u,"/").concat(y)];if(!G)return M.mutate(L);var Y=M.mutate(L);return(L.type==="add"||L.type==="put")&&(L.values.length>=50||Ul(b,L).some(function(Z){return Z==null}))?Y.then(function(Z){var ie=i(i({},L),{values:L.values.map(function(K,j){var oe;if(Z.failures[j])return K;var se=!((oe=b.keyPath)===null||oe===void 0)&&oe.includes(".")?Ae(K):i({},K);return w(se,b.keyPath,Z.results[j]),se})}),me=Gh(G,ie,Z);G.optimisticOps.push(me),queueMicrotask(function(){return L.mutatedParts&&Qa(L.mutatedParts)})}):(G.optimisticOps.push(L),L.mutatedParts&&Qa(L.mutatedParts),Y.then(function(Z){if(Z.numFailures>0){Se(G.optimisticOps,L);var ie=Gh(G,L,Z);ie&&G.optimisticOps.push(ie),L.mutatedParts&&Qa(L.mutatedParts)}}),Y.catch(function(){Se(G.optimisticOps,L),L.mutatedParts&&Qa(L.mutatedParts)})),Y},query:function(L){var I;if(!kh(Qe,M)||!zh("query",L))return M.query(L);var G=((I=Qe.trans)===null||I===void 0?void 0:I.db._options.cache)==="immutable",Y=Qe,Z=Y.requery,ie=Y.signal,me=vg(u,y,"query",L),K=me[0],j=me[1],oe=me[2],se=me[3];if(K&&j)K.obsSet=L.obsSet;else{var _e=M.query(L).then(function(ge){var ce=ge.result;if(K&&(K.res=ce),G){for(var pe=0,Be=ce.length;pe<Be;++pe)Object.freeze(ce[pe]);Object.freeze(ce)}return ge}).catch(function(ge){return se&&K&&Se(se,K),Promise.reject(ge)});K={obsSet:L.obsSet,promise:_e,subscribers:new Set,type:"query",req:L,dirty:!1},se?se.push(K):(se=[K],oe||(oe=wr["idb://".concat(u,"/").concat(y)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),oe.queries.query[L.query.index.name||""]=se)}return _g(K,se,Z,ie),K.promise.then(function(ge){var ce=Vh(ge.result,L,oe?.optimisticOps,M,K,G);return{result:G?ce:Ae(ce)}})}});return T}});return d}};function to(c,u){return new Proxy(c,{get:function(d,y,M){return y==="db"?u:Reflect.get(d,y,M)}})}var Ti=(function(){function c(u,d){var y=this;this._middlewares={},this.verno=0;var M=c.dependencies;this._options=d=i({addons:c.addons,autoOpen:!0,indexedDB:M.indexedDB,IDBKeyRange:M.IDBKeyRange,cache:"cloned",maxConnections:vh},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var b=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var T={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:W,dbReadyPromise:null,cancelOpen:W,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};T.dbReadyPromise=new Ue(function(I){T.dbReadyResolve=I}),T.openCanceller=new Ue(function(I,G){T.cancelOpen=G}),this._state=T,this.name=u,this.on=js(this,"populate","blocked","versionchange","close",{ready:[Te,W]}),this.once=function(I,G){var Y=function(){for(var Z=[],ie=0;ie<arguments.length;ie++)Z[ie]=arguments[ie];y.on(I).unsubscribe(Y),G.apply(y,Z)};return y.on(I,Y)},this.on.ready.subscribe=N(this.on.ready.subscribe,function(I){return function(G,Y){c.vip(function(){var Z=y._state;if(Z.openComplete)Z.dbOpenError||Ue.resolve().then(G),Y&&I(G);else if(Z.onReadyBeingFired)Z.onReadyBeingFired.push(G),Y&&I(G);else{I(G);var ie=y;Y||I(function me(){ie.on.ready.unsubscribe(G),ie.on.ready.unsubscribe(me)})}})}}),this.Collection=Am(this),this.Table=Em(this),this.Transaction=Om(this),this.Version=Zm(this),this.WhereClause=Im(this),this.on("versionchange",function(I){I.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(y.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(y.name,"'. Closing db now to resume the delete request.")),y.close({disableAutoOpen:!1})}),this.on("blocked",function(I){!I.newVersion||I.newVersion<I.oldVersion?console.warn("Dexie.delete('".concat(y.name,"') was blocked")):console.warn("Upgrade '".concat(y.name,"' blocked by other connection holding version ").concat(I.oldVersion/10))}),this._maxKey=Qs(d.IDBKeyRange),this._createTransaction=function(I,G,Y,Z){return new y.Transaction(I,G,Y,y._options.chromeTransactionDurability,Z)},this._fireOnBlocked=function(I){y.on("blocked").fire(I),ta.toArray().filter(function(G){return G.name===y.name&&G!==y&&!G._state.vcFired}).map(function(G){return G.on("versionchange").fire(I)})},this.use(cg),this.use(xg),this.use(ug),this.use(ag),this.use(og);var L=new Proxy(this,{get:function(I,G,Y){if(G==="_vip")return!0;if(G==="table")return function(ie){return to(y.table(ie),L)};var Z=Reflect.get(I,G,Y);return Z instanceof bh?to(Z,L):G==="tables"?Z.map(function(ie){return to(ie,L)}):G==="_createTransaction"?function(){var ie=Z.apply(this,arguments);return to(ie,L)}:Z}});this.vip=L,b.forEach(function(I){return I(y)})}return c.prototype.version=function(u){if(isNaN(u)||u<.1)throw new xe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new xe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,y=d.filter(function(M){return M._cfg.version===u})[0];return y||(y=new this.Version(u),d.push(y),d.sort(Vm),y.stores({}),this._state.autoSchema=!1,y)},c.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||Qe.letThrough||this._vip)?u():new Ue(function(y,M){if(d._state.openComplete)return M(new xe.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){M(new xe.DatabaseClosed);return}d.open().catch(W)}d._state.dbReadyPromise.then(y,M)}).then(u)},c.prototype.use=function(u){var d=u.stack,y=u.create,M=u.level,b=u.name;b&&this.unuse({stack:d,name:b});var T=this._middlewares[d]||(this._middlewares[d]=[]);return T.push({stack:d,create:y,level:M??10,name:b}),T.sort(function(L,I){return L.level-I.level}),this},c.prototype.unuse=function(u){var d=u.stack,y=u.name,M=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(b){return M?b.create!==M:y?b.name!==y:!1})),this},c.prototype.open=function(){var u=this;return Pn(nn,function(){return ig(u)})},c.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(ta.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new Ue(function(d){u.dbReadyResolve=d}),u.openCanceller=new Ue(function(d,y){u.cancelOpen=y}))},c.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,y=d.disableAutoOpen,M=this._state;y?(M.isBeingOpened&&M.cancelOpen(new xe.DatabaseClosed),this._close(),M.autoOpen=!1,M.dbOpenError=new xe.DatabaseClosed):(this._close(),M.autoOpen=this._options.autoOpen||M.isBeingOpened,M.openComplete=!1,M.dbOpenError=null)},c.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var y=arguments.length>0&&typeof arguments[0]!="object",M=this._state;return new Ue(function(b,T){var L=function(){d.close(u);var I=d._deps.indexedDB.deleteDatabase(d.name);I.onsuccess=Ee(function(){tg(d._deps,d.name),b()}),I.onerror=ai(T),I.onblocked=d._fireOnBlocked};if(y)throw new xe.InvalidArgument("Invalid closeOptions argument to db.delete()");M.isBeingOpened?M.dbReadyPromise.then(L):L()})},c.prototype.backendDB=function(){return this.idbdb},c.prototype.isOpen=function(){return this.idbdb!==null},c.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},c.prototype.hasFailed=function(){return this._state.dbOpenError!==null},c.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(c.prototype,"tables",{get:function(){var u=this;return o(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),c.prototype.transaction=function(){var u=rg.apply(this,arguments);return this._transaction.apply(this,u)},c.prototype._transaction=function(u,d,y){var M=this,b=Qe.trans;(!b||b.db!==this||u.indexOf("!")!==-1)&&(b=null);var T=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var L,I;try{if(I=d.map(function(Y){var Z=Y instanceof M.Table?Y.name:Y;if(typeof Z!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return Z}),u=="r"||u===fl)L=fl;else if(u=="rw"||u==dl)L=dl;else throw new xe.InvalidArgument("Invalid transaction mode: "+u);if(b){if(b.mode===fl&&L===dl)if(T)b=null;else throw new xe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");b&&I.forEach(function(Y){if(b&&b.storeNames.indexOf(Y)===-1)if(T)b=null;else throw new xe.SubTransaction("Table "+Y+" not included in parent transaction.")}),T&&b&&!b.active&&(b=null)}}catch(Y){return b?b._promise(null,function(Z,ie){ie(Y)}):dt(Y)}var G=Fh.bind(null,this,L,I,b,y);return b?b._promise(L,G,"lock"):Qe.trans?Pn(Qe.transless,function(){return M._whenReady(G)}):this._whenReady(G)},c.prototype.table=function(u){if(!m(this._allTables,u))throw new xe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},c})(),Mg=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Sg=(function(){function c(u){this._subscribe=u}return c.prototype.subscribe=function(u,d,y){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:y}:u)},c.prototype[Mg]=function(){return this},c})(),no;try{no={indexedDB:a.indexedDB||a.mozIndexedDB||a.webkitIndexedDB||a.msIndexedDB,IDBKeyRange:a.IDBKeyRange||a.webkitIDBKeyRange}}catch{no={indexedDB:null,IDBKeyRange:null}}function Wh(c){var u=!1,d,y=new Sg(function(M){var b=rt(c);function T(se){var _e=Yi();try{b&&Ot();var ge=Ct(c,se);return b&&(ge=ge.finally(qt)),ge}finally{_e&&D()}}var L=!1,I,G={},Y={},Z={get closed(){return L},unsubscribe:function(){L||(L=!0,I&&I.abort(),ie&&ji.storagemutated.unsubscribe(j))}};M.start&&M.start(Z);var ie=!1,me=function(){return wi(oe)};function K(){return Cl(Y,G)}var j=function(se){Ja(G,se),K()&&me()},oe=function(){if(!(L||!no.indexedDB)){G={};var se={};I&&I.abort(),I=new AbortController;var _e={subscr:se,signal:I.signal,requery:me,querier:c,trans:null},ge=T(_e);ie||(ji.storagemutated.subscribe(j),ie=!0),Promise.resolve(ge).then(function(ce){u=!0,d=ce,!(L||_e.signal.aborted)&&(K()?me():(Y=se,K()?me():(G={},wi(function(){return!L&&M.next&&M.next(ce)}))))},function(ce){L||_e.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(ce?.name)||L||wi(function(){L||M.error&&M.error(ce)}))})}};return setTimeout(me,0),Z});return y.hasValue=function(){return u},y.getValue=function(){return d},y}var Tr=Ti;g(Tr,i(i({},C),{delete:function(c){var u=new Tr(c,{addons:[]});return u.delete()},exists:function(c){return new Tr(c,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(c){try{return Qm(Tr.dependencies).then(c)}catch{return dt(new xe.MissingAPI)}},defineClass:function(){function c(u){h(this,u)}return c},ignoreTransaction:function(c){return Qe.trans?Pn(Qe.transless||nn,c):c()},vip:wl,async:function(c){return function(){try{var u=Ll(c.apply(this,arguments));return!u||typeof u.then!="function"?Ue.resolve(u):u}catch(d){return dt(d)}}},spawn:function(c,u,d){try{var y=Ll(c.apply(d,u||[]));return!y||typeof y.then!="function"?Ue.resolve(y):y}catch(M){return dt(M)}},currentTransaction:{get:function(){return Qe.trans||null}},waitFor:function(c,u){var d=Ue.resolve(typeof c=="function"?Tr.ignoreTransaction(c):c).timeout(u||6e4);return Qe.trans?Qe.trans.waitFor(d):d},Promise:Ue,debug:{get:function(){return Ge},set:function(c){lt(c)}},derive:_,extend:h,props:g,override:N,Events:js,on:ji,liveQuery:Wh,extendObservabilitySet:Ja,getByKeyPath:A,setByKeyPath:w,delByKeyPath:B,shallowClone:J,deepClone:Ae,getObjectDiff:Il,cmp:Pt,asap:U,minKey:jn,addons:[],connections:{get:ta.toArray},errnames:Xe,dependencies:no,cache:wr,semVer:Ki,version:Ki.split(".").map(function(c){return parseInt(c)}).reduce(function(c,u,d){return c+u/Math.pow(10,d*2)})})),Tr.maxKey=Qs(Tr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ji(Xa,function(c){if(!Zi){var u;u=new CustomEvent(gl,{detail:c}),Zi=!0,dispatchEvent(u),Zi=!1}}),addEventListener(gl,function(c){var u=c.detail;Zi||Nl(u)}));function Nl(c){var u=Zi;try{Zi=!0,ji.storagemutated.fire(c),Dl(c,!0)}finally{Zi=u}}var Zi=!1,Ji,Fl=function(){};typeof BroadcastChannel<"u"&&(Fl=function(){Ji=new BroadcastChannel(gl),Ji.onmessage=function(c){return c.data&&Nl(c.data)}},Fl(),typeof Ji.unref=="function"&&Ji.unref(),ji(Xa,function(c){Zi||Ji.postMessage(c)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(c){if(!Ti.disableBfCache&&c.persisted){Ge&&console.debug("Dexie: handling persisted pagehide"),Ji?.close();for(var u=0,d=ta.toArray();u<d.length;u++){var y=d[u];y.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(c){!Ti.disableBfCache&&c.persisted&&(Ge&&console.debug("Dexie: handling persisted pageshow"),Fl(),Nl({all:new mn(-1/0,[[]])}))}));function bg(c){return new $s({add:c})}function Eg(c){return new $s({remove:c})}function wg(c,u){return new $s({replacePrefix:[c,u]})}Ue.rejectionMapper=O,lt(Ge);var Tg=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:vh,Dexie:Ti,Entity:yh,PropModification:$s,RangeSet:mn,add:bg,cmp:Pt,default:Ti,liveQuery:Wh,mergeRanges:ia,rangesOverlap:Ih,remove:Eg,replacePrefix:wg});return i(Ti,Tg,{default:Ti}),Ti}))})(Io)),Io.exports}var Ug=Ig();const Rc=Dg(Ug),qh=Symbol.for("Dexie"),Ho=globalThis[qh]||(globalThis[qh]=Rc);if(Rc.semVer!==Ho.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Rc.semVer} and ${Ho.semVer}`);const{liveQuery:TE,mergeRanges:AE,rangesOverlap:CE,RangeSet:RE,cmp:PE,Entity:DE,PropModification:LE,replacePrefix:IE,add:UE,remove:OE,DexieYProvider:NE}=Ho,Yh="memoryGallery:prefs:v1";class Og extends Ho{photos;appState;constructor(){super("MemoryGalleryDB"),this.version(1).stores({photos:"&id, dateAdded, fileName",appState:"&key"})}}class Vr extends Error{constructor(e="Browser storage is full. Please free space or delete older photos."){super(e),this.name="StorageQuotaError"}}function ro(r){if(!r||typeof r!="object")return!1;const e=r;return e.name==="QuotaExceededError"||e.inner?.name==="QuotaExceededError"||typeof e.message=="string"&&e.message.toLowerCase().includes("quota")}class Ng{db=new Og;async init(){await this.db.open()}async getAllPhotos(){return this.db.photos.orderBy("dateAdded").toArray()}async addPhotos(e){if(e.length!==0)try{await this.db.photos.bulkPut(e)}catch(t){throw ro(t)?new Vr:t}}async addPhoto(e){try{await this.db.photos.put(e)}catch(t){throw ro(t)?new Vr:t}}async updateNote(e,t){try{await this.db.photos.update(e,{note:t})}catch(n){throw ro(n)?new Vr:n}}async deletePhoto(e){await this.db.photos.delete(e)}async deletePhotos(e){e.length!==0&&await this.db.photos.bulkDelete(e)}async clearAllPhotos(){await this.db.photos.clear()}async getCubeArrangement(){const e=await this.db.appState.get("cubeArrangement");return e&&"tilePhotoIds"in e&&Array.isArray(e.tilePhotoIds)?e.tilePhotoIds:null}async saveCubeArrangement(e){try{const t={key:"cubeArrangement",tilePhotoIds:e,updatedAt:Date.now()};await this.db.appState.put(t)}catch(t){throw ro(t)?new Vr:t}}async getFlag(e){const t=await this.db.appState.get(e);return!!(t&&"value"in t&&t.value)}async setFlag(e,t){const n={key:e,value:t};await this.db.appState.put(n)}async getStorageStats(e){const t=e.reduce((s,a)=>s+(a.imageBlob?.size??0)+(a.thumbnailBlob?.size??0),0);let n,i;if(navigator.storage&&typeof navigator.storage.estimate=="function")try{const s=await navigator.storage.estimate();n=s.quota,i=s.usage}catch{}return{photoCount:e.length,totalBytes:t,quotaBytes:n,usageBytes:i}}getPreferences(){const e=typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;try{const t=localStorage.getItem(Yh);if(!t)return{reducedMotion:!!e,ambientAudio:!1};const n=JSON.parse(t);return{reducedMotion:typeof n.reducedMotion=="boolean"?n.reducedMotion:!!e,ambientAudio:!1}}catch{return{reducedMotion:!!e,ambientAudio:!1}}}savePreferences(e){try{localStorage.setItem(Yh,JSON.stringify({reducedMotion:e.reducedMotion,ambientAudio:!1}))}catch{}}}const Id=new Set(["image/jpeg","image/png","image/webp"]),Fg=/\.(jpe?g|png|webp)$/i,rs=240;function Bg(r){return r.type&&Id.has(r.type.toLowerCase())?!0:Fg.test(r.name)}function kg(r){if(r.type&&Id.has(r.type.toLowerCase()))return r.type.toLowerCase();const e=r.name.toLowerCase();return e.endsWith(".png")?"image/png":e.endsWith(".webp")?"image/webp":"image/jpeg"}function kl(){return new Promise(r=>setTimeout(r,0))}async function Kh(r,e){let t=null,n=null,i=null;try{typeof createImageBitmap=="function"&&(t=await createImageBitmap(r))}catch{t=null}let s=0,a=0,o;if(t?(s=t.width,a=t.height,o=t):(i=URL.createObjectURL(r),n=await new Promise((x,_)=>{const v=new Image;v.onload=()=>x(v),v.onerror=()=>_(new Error("Unable to decode image")),v.src=i}),s=n.naturalWidth||n.width,a=n.naturalHeight||n.height,o=n),s<=0||a<=0)throw t&&t.close(),i&&URL.revokeObjectURL(i),new Error("Image has invalid dimensions");const l=document.createElement("canvas");l.width=rs,l.height=rs;const h=l.getContext("2d");if(!h)throw t&&t.close(),i&&URL.revokeObjectURL(i),new Error("Unable to create thumbnail context");const f=Math.min(s,a),p=(s-f)/2,m=(a-f)/2;h.clearRect(0,0,rs,rs),h.drawImage(o,p,m,f,f,0,0,rs,rs),t&&t.close(),i&&URL.revokeObjectURL(i);const g=e==="image/png"?"image/png":"image/webp",S=await new Promise((x,_)=>{l.toBlob(v=>{v?x(v):_(new Error("Failed to generate thumbnail"))},g,.82)});return{width:s,height:a,thumbnailBlob:S}}function $h(r){return new Promise((e,t)=>{const n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(new Error("Failed to read blob")),n.readAsDataURL(r)})}async function jh(r){return(await fetch(r)).blob()}class zg{constructor(e){this.library=e}async importFiles(e,t){const n=Array.from(e),i={added:[],rejected:[],quotaError:!1},s=[];for(const l of n)Bg(l)?l.size===0?i.rejected.push({fileName:l.name,reason:"Empty file"}):s.push(l):i.rejected.push({fileName:l.name,reason:"Unsupported format (use JPG, PNG, or WEBP)"});const a=s.length,o=[];for(let l=0;l<s.length;l++){const h=s[l];t?.({completed:l,total:a,currentFile:h.name}),await kl();try{const f=kg(h),{width:p,height:m,thumbnailBlob:g}=await Kh(h,f),S={id:crypto.randomUUID(),imageBlob:h,thumbnailBlob:g,fileName:h.name,dateAdded:Date.now()+l,note:"",metadata:{width:p,height:m,size:h.size,type:f,lastModified:h.lastModified}};o.push(S)}catch{i.rejected.push({fileName:h.name,reason:"Could not decode image file"})}}if(o.length>0)try{await this.library.addPhotos(o),i.added=o}catch(l){if(l instanceof Vr){i.quotaError=!0;for(const h of o)try{await this.library.addPhotos([h]),i.added.push(h)}catch(f){if(f instanceof Vr){i.rejected.push({fileName:h.fileName,reason:"Browser storage quota exceeded"});break}}}else throw l}return t?.({completed:a,total:a,currentFile:""}),i}async exportBackup(){const e=this.library.getAllPhotos(),t=[];for(const i of e){await kl();const[s,a]=await Promise.all([$h(i.imageBlob),$h(i.thumbnailBlob)]);t.push({id:i.id,fileName:i.fileName,dateAdded:i.dateAdded,note:i.note,metadata:i.metadata,imageDataUrl:s,thumbnailDataUrl:a})}const n={version:1,exportedAt:Date.now(),app:"memory-cube-gallery",photos:t};return new Blob([JSON.stringify(n)],{type:"application/json"})}async importBackup(e){const t=await e.text(),n=JSON.parse(t);if(!n||n.app!=="memory-cube-gallery"||n.version!==1||!Array.isArray(n.photos))throw new Error("Invalid Memory Cube backup file");const i=[];let s=0;for(const l of n.photos){if(await kl(),!l?.id||!l?.imageDataUrl||!l?.fileName){s++;continue}if(this.library.getPhoto(l.id)){s++;continue}try{const h=await jh(l.imageDataUrl),f=l.thumbnailDataUrl?await jh(l.thumbnailDataUrl):(await Kh(h,l.metadata?.type||"image/jpeg")).thumbnailBlob;i.push({id:l.id,imageBlob:h,thumbnailBlob:f,fileName:l.fileName,dateAdded:l.dateAdded||Date.now(),note:typeof l.note=="string"?l.note:"",metadata:l.metadata||{width:0,height:0,size:h.size,type:h.type||"image/jpeg"}})}catch{s++}}let a=0,o=!1;if(i.length>0)try{await this.library.addPhotos(i),a=i.length}catch(l){if(l instanceof Vr)o=!0;else throw l}return{restored:a,skipped:s,quotaError:o}}}const zl=[{fileName:"Stillness I.webp",palette:["#0c1324","#2b4570","#c8d8e8"],motif:"horizon"},{fileName:"Eclipse Study.webp",palette:["#09090d","#3e2920","#e5b887"],motif:"eclipse"},{fileName:"Glass Refraction.webp",palette:["#10151c","#3c5268","#98b4cc"],motif:"prism"},{fileName:"Tidal Echo.webp",palette:["#07161b","#1b4956","#84b8be"],motif:"wave"},{fileName:"Northern Veil.webp",palette:["#070f17","#1d4d4f","#8bd3b8"],motif:"aurora"},{fileName:"Solstice Glow.webp",palette:["#170d10","#69343c","#e6a89c"],motif:"zenith"},{fileName:"Monolith Dusk.webp",palette:["#0d0d11","#2b2c36","#a8aab8"],motif:"monolith"},{fileName:"Amber Drift.webp",palette:["#160e08","#5e3819","#dba167"],motif:"ember"},{fileName:"Silver Fog.webp",palette:["#0c0e12","#39414d","#cfd5de"],motif:"mist"}];function Zh(r,e,t){return new Promise((n,i)=>{r.toBlob(s=>{s?n(s):i(new Error("Failed to encode starter canvas"))},e,t)})}function Gg(r,e,t,n){const i=r.getImageData(0,0,e,t),s=i.data;let a=n*9301+49297;for(let o=0;o<s.length;o+=4){a=a*1664525+1013904223>>>0;const l=((a&255)/255-.5)*14;s[o]=Math.min(255,Math.max(0,s[o]+l)),s[o+1]=Math.min(255,Math.max(0,s[o+1]+l)),s[o+2]=Math.min(255,Math.max(0,s[o+2]+l))}r.putImageData(i,0,0)}function Vg(r,e,t){const n=r.getContext("2d");if(!n)return;const i=r.width,s=r.height,[a,o,l]=e.palette,h=n.createLinearGradient(0,0,i*.2,s);switch(h.addColorStop(0,a),h.addColorStop(.55,o),h.addColorStop(1,"#050507"),n.fillStyle=h,n.fillRect(0,0,i,s),n.save(),e.motif){case"horizon":{const p=n.createRadialGradient(i*.5,s*.54,8,i*.5,s*.54,i*.48);p.addColorStop(0,l),p.addColorStop(.35,o),p.addColorStop(1,"transparent"),n.fillStyle=p,n.fillRect(0,0,i,s),n.fillStyle="rgba(4, 6, 12, 0.72)",n.fillRect(0,s*.58,i,s*.42);const m=n.createLinearGradient(0,s*.58,0,s);m.addColorStop(0,"rgba(210, 225, 240, 0.25)"),m.addColorStop(1,"transparent"),n.fillStyle=m,n.fillRect(i*.25,s*.58,i*.5,s*.42);break}case"eclipse":{const p=n.createRadialGradient(i*.5,s*.48,i*.14,i*.5,s*.48,i*.46);p.addColorStop(0,l),p.addColorStop(.28,o),p.addColorStop(1,"transparent"),n.fillStyle=p,n.fillRect(0,0,i,s),n.beginPath(),n.arc(i*.5,s*.48,i*.165,0,Math.PI*2),n.fillStyle="#060608",n.fill();break}case"prism":{for(let p=0;p<4;p++){n.save(),n.translate(i*(.28+p*.15),s*.5),n.rotate(-.35+p*.18);const m=n.createLinearGradient(0,-s*.4,0,s*.4);m.addColorStop(0,"transparent"),m.addColorStop(.5,p%2===0?"rgba(200, 224, 245, 0.26)":"rgba(130, 170, 210, 0.16)"),m.addColorStop(1,"transparent"),n.fillStyle=m,n.fillRect(-i*.08,-s*.5,i*.16,s),n.restore()}break}case"wave":{for(let p=0;p<5;p++){n.beginPath();const m=s*(.42+p*.09);n.moveTo(0,s);for(let g=0;g<=i;g+=8){const S=m+Math.sin(g*.012+p*1.1)*(18+p*4);n.lineTo(g,S)}n.lineTo(i,s),n.closePath(),n.fillStyle=p%2===0?"rgba(132, 184, 190, 0.14)":"rgba(6, 14, 18, 0.55)",n.fill()}break}case"aurora":{const p=n.createRadialGradient(i*.65,s*.32,10,i*.45,s*.45,i*.65);p.addColorStop(0,l),p.addColorStop(.45,o),p.addColorStop(1,"transparent"),n.globalAlpha=.72,n.fillStyle=p,n.fillRect(0,0,i,s);break}case"zenith":{const p=n.createRadialGradient(i*.36,s*.36,10,i*.42,s*.42,i*.55);p.addColorStop(0,l),p.addColorStop(.4,o),p.addColorStop(1,"transparent"),n.fillStyle=p,n.fillRect(0,0,i,s);break}case"monolith":{const p=n.createRadialGradient(i*.5,s*.35,10,i*.5,s*.45,i*.5);p.addColorStop(0,"rgba(220, 224, 236, 0.45)"),p.addColorStop(1,"transparent"),n.fillStyle=p,n.fillRect(0,0,i,s),n.fillStyle="rgba(8, 8, 12, 0.88)",n.fillRect(i*.36,s*.24,i*.28,s*.76),n.strokeStyle="rgba(255, 255, 255, 0.16)",n.lineWidth=1.5,n.strokeRect(i*.36,s*.24,i*.28,s*.76);break}case"ember":{const p=n.createRadialGradient(i*.55,s*.6,8,i*.5,s*.55,i*.52);p.addColorStop(0,l),p.addColorStop(.45,o),p.addColorStop(1,"transparent"),n.fillStyle=p,n.fillRect(0,0,i,s);break}case"mist":{for(let p=0;p<4;p++){const m=n.createLinearGradient(0,s*(.2+p*.16),0,s*(.5+p*.16));m.addColorStop(0,"transparent"),m.addColorStop(.5,"rgba(218, 224, 232, 0.22)"),m.addColorStop(1,"transparent"),n.fillStyle=m,n.fillRect(0,s*(.15+p*.16),i,s*.38)}break}}n.restore();const f=n.createRadialGradient(i*.5,s*.5,i*.28,i*.5,s*.5,i*.74);f.addColorStop(0,"transparent"),f.addColorStop(1,"rgba(0, 0, 0, 0.55)"),n.fillStyle=f,n.fillRect(0,0,i,s),Gg(n,i,s,t+1)}async function Hg(){const r=document.createElement("canvas");r.width=640,r.height=640;const e=document.createElement("canvas");e.width=220,e.height=220;const t=e.getContext("2d"),n=Date.now(),i=[];for(let s=0;s<zl.length;s++){const a=zl[s];Vg(r,a,s),t&&(t.clearRect(0,0,e.width,e.height),t.drawImage(r,0,0,e.width,e.height));const o=await Zh(r,"image/webp",.9),l=await Zh(e,"image/webp",.82);i.push({id:crypto.randomUUID(),imageBlob:o,thumbnailBlob:l,fileName:a.fileName,dateAdded:n-(zl.length-s)*1e3,note:"",metadata:{width:640,height:640,size:o.size,type:o.type||"image/webp",isStarter:!0}})}return i}const Ii=54;function so(r){const e=r.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1)),i=e[t];e[t]=e[n],e[n]=i}return e}function Jh(r,e){if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function ao(r,e){if(r.length===0)return[];if(r.length===1)return Array.from({length:Ii},()=>r[0]);const t=()=>{let i=[];if(r.length>=Ii)i=so(r).slice(0,Ii);else{const s=so(r);for(;i.length<Ii;){const a=so(s);for(const o of a){if(i.length>=Ii)break;i.push(o)}}i=so(i)}for(let s=0;s<6;s++){const a=s*9;for(let o=0;o<9;o++){const l=a+o,h=Math.floor(o/3),p=o%3>0?i[l-1]:null,m=h>0?i[l-3]:null;if(i[l]===p||i[l]===m)for(let g=0;g<18;g++){const S=Math.floor(Math.random()*Ii),x=i[S];if(x!==p&&x!==m&&x!==i[l]){i[S]=i[l],i[l]=x;break}}}}return i};let n=t();if(e&&e.length===Ii){let i=0;for(;Jh(n,e)&&i<8;)n=t(),i++;if(Jh(n,e)){const s=n.slice(1);s.push(n[0]),n=s}}return n}class Wg{constructor(e){this.storage=e}photos=new Map;orderedIds=[];thumbnailUrls=new Map;cubeArrangement=[];listeners=new Set;onDisposeIdsCallback;setTextureDisposeHandler(e){this.onDisposeIdsCallback=e}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(const e of this.listeners)e()}async init(){await this.storage.init();let e=await this.storage.getAllPhotos();const t=await this.storage.getFlag("hasSeededStarterMemories");if(e.length===0&&!t){const i=await Hg();await this.storage.addPhotos(i),await this.storage.setFlag("hasSeededStarterMemories",!0),e=i}this.photos.clear(),this.orderedIds=[];for(const i of e)this.photos.set(i.id,i),this.orderedIds.push(i.id);const n=await this.storage.getCubeArrangement();n&&this.isArrangementValid(n)?this.cubeArrangement=n:(this.cubeArrangement=ao(this.orderedIds),this.cubeArrangement.length>0&&await this.storage.saveCubeArrangement(this.cubeArrangement))}isArrangementValid(e){return this.orderedIds.length===0?e.length===0:e.length!==Ii?!1:e.every(t=>this.photos.has(t))}getAllPhotos(){const e=[];for(let t=this.orderedIds.length-1;t>=0;t--){const n=this.photos.get(this.orderedIds[t]);n&&e.push(n)}return e}getPhotoCount(){return this.photos.size}getPhoto(e){return this.photos.get(e)}getCubeArrangement(){return this.cubeArrangement.slice()}getThumbnailUrl(e){const t=this.thumbnailUrls.get(e);if(t)return t;const n=this.photos.get(e);if(!n)return null;const i=URL.createObjectURL(n.thumbnailBlob);return this.thumbnailUrls.set(e,i),i}createFullPreviewUrl(e){const t=this.photos.get(e);return t?URL.createObjectURL(t.imageBlob):null}async addPhotos(e){if(e.length===0)return{replacedStarters:[]};const t=this.getAllPhotos().filter(s=>s.metadata.isStarter&&s.note.trim().length===0),n=t.length>0&&t.length===this.photos.size,i=[];if(n){for(const s of t)i.push(s.id);await this.storage.deletePhotos(i),this.removeLocalRecords(i)}await this.storage.addPhotos(e);for(const s of e)this.photos.set(s.id,s),this.orderedIds.push(s.id);return this.cubeArrangement=ao(this.orderedIds,this.cubeArrangement),await this.storage.saveCubeArrangement(this.cubeArrangement),this.emit(),{replacedStarters:i}}async updateNote(e,t){const n=this.photos.get(e);n&&(n.note=t,await this.storage.updateNote(e,t),this.emit())}async deletePhotos(e){e.length!==0&&(await this.storage.deletePhotos(e),this.removeLocalRecords(e),this.cubeArrangement=ao(this.orderedIds,this.cubeArrangement),await this.storage.saveCubeArrangement(this.cubeArrangement),this.emit())}async deleteAllPhotos(){const e=this.orderedIds.slice();await this.storage.clearAllPhotos(),await this.storage.setFlag("hasSeededStarterMemories",!0),this.removeLocalRecords(e),this.cubeArrangement=[],await this.storage.saveCubeArrangement([]),this.emit()}async reshuffleCubeArrangement(){return this.cubeArrangement=ao(this.orderedIds,this.cubeArrangement),await this.storage.saveCubeArrangement(this.cubeArrangement),this.cubeArrangement.slice()}async getStorageStats(){return this.storage.getStorageStats(this.getAllPhotos())}removeLocalRecords(e){const t=new Set(e);for(const n of e){this.photos.delete(n);const i=this.thumbnailUrls.get(n);i&&(URL.revokeObjectURL(i),this.thumbnailUrls.delete(n))}this.orderedIds=this.orderedIds.filter(n=>!t.has(n)),this.onDisposeIdsCallback&&e.length>0&&this.onDisposeIdsCallback(e)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Iu="170",Xg=0,Qh=1,qg=2,Ud=1,Yg=2,Li=3,vr=0,In=1,Ni=2,fr=0,ws=1,ef=2,tf=3,nf=4,Kg=5,zr=100,$g=101,jg=102,Zg=103,Jg=104,Qg=200,ev=201,tv=202,nv=203,Pc=204,Dc=205,iv=206,rv=207,sv=208,av=209,ov=210,lv=211,cv=212,uv=213,hv=214,Lc=0,Ic=1,Uc=2,Ds=3,Oc=4,Nc=5,Fc=6,Bc=7,Od=0,fv=1,dv=2,dr=0,pv=1,mv=2,gv=3,Nd=4,vv=5,_v=6,yv=7,Fd=300,Ls=301,Is=302,kc=303,zc=304,nl=306,Gc=1e3,Hr=1001,Vc=1002,pi=1003,xv=1004,oo=1005,fi=1006,Gl=1007,or=1008,zi=1009,Bd=1010,kd=1011,Ma=1012,Uu=1013,$r=1014,Fi=1015,Oa=1016,Ou=1017,Nu=1018,Us=1020,zd=35902,Gd=1021,Vd=1022,di=1023,Hd=1024,Wd=1025,Ts=1026,Os=1027,Xd=1028,Fu=1029,qd=1030,Bu=1031,ku=1033,Uo=33776,Oo=33777,No=33778,Fo=33779,Hc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,$c=37496,jc=37808,Zc=37809,Jc=37810,Qc=37811,eu=37812,tu=37813,nu=37814,iu=37815,ru=37816,su=37817,au=37818,ou=37819,lu=37820,cu=37821,Bo=36492,uu=36494,hu=36495,Yd=36283,fu=36284,du=36285,pu=36286,Mv=3200,Sv=3201,Kd=0,bv=1,ar="",An="srgb",Vs="srgb-linear",il="linear",Ft="srgb",ss=7680,rf=519,Ev=512,wv=513,Tv=514,$d=515,Av=516,Cv=517,Rv=518,Pv=519,sf=35044,af="300 es",Bi=2e3,Wo=2001;class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let of=1234567;const pa=Math.PI/180,Sa=180/Math.PI;function Jr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function un(r,e,t){return Math.max(e,Math.min(t,r))}function zu(r,e){return(r%e+e)%e}function Dv(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Lv(r,e,t){return r!==e?(t-r)/(e-r):0}function ma(r,e,t){return(1-t)*r+t*e}function Iv(r,e,t,n){return ma(r,e,1-Math.exp(-t*n))}function Uv(r,e=1){return e-Math.abs(zu(r,e*2)-e)}function Ov(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Nv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Fv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Bv(r,e){return r+Math.random()*(e-r)}function kv(r){return r*(.5-Math.random())}function zv(r){r!==void 0&&(of=r);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gv(r){return r*pa}function Vv(r){return r*Sa}function Hv(r){return(r&r-1)===0&&r!==0}function Wv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Xv(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function qv(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+n)/2),f=a((e+n)/2),p=s((e-n)/2),m=a((e-n)/2),g=s((n-e)/2),S=a((n-e)/2);switch(i){case"XYX":r.set(o*f,l*p,l*m,o*h);break;case"YZY":r.set(l*m,o*f,l*p,o*h);break;case"ZXZ":r.set(l*p,l*m,o*f,o*h);break;case"XZX":r.set(o*f,l*S,l*g,o*h);break;case"YXY":r.set(l*g,o*f,l*S,o*h);break;case"ZYZ":r.set(l*S,l*g,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function wn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const xi={DEG2RAD:pa,RAD2DEG:Sa,generateUUID:Jr,clamp:un,euclideanModulo:zu,mapLinear:Dv,inverseLerp:Lv,lerp:ma,damp:Iv,pingpong:Uv,smoothstep:Ov,smootherstep:Nv,randInt:Fv,randFloat:Bv,randFloatSpread:kv,seededRandom:zv,degToRad:Gv,radToDeg:Vv,isPowerOfTwo:Hv,ceilPowerOfTwo:Wv,floorPowerOfTwo:Xv,setQuaternionFromProperEuler:qv,normalize:wn,denormalize:xs};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,n,i,s,a,o,l,h){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,h)}set(e,t,n,i,s,a,o,l,h){const f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],f=n[4],p=n[7],m=n[2],g=n[5],S=n[8],x=i[0],_=i[3],v=i[6],P=i[1],R=i[4],E=i[7],N=i[2],F=i[5],U=i[8];return s[0]=a*x+o*P+l*N,s[3]=a*_+o*R+l*F,s[6]=a*v+o*E+l*U,s[1]=h*x+f*P+p*N,s[4]=h*_+f*R+p*F,s[7]=h*v+f*E+p*U,s[2]=m*x+g*P+S*N,s[5]=m*_+g*R+S*F,s[8]=m*v+g*E+S*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-n*s*f+n*o*l+i*s*h-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],p=f*a-o*h,m=o*l-f*s,g=h*s-a*l,S=t*p+n*m+i*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/S;return e[0]=p*x,e[1]=(i*h-f*n)*x,e[2]=(o*n-i*a)*x,e[3]=m*x,e[4]=(f*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=g*x,e[7]=(n*l-h*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-i*h,i*l,-i*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vl=new yt;function jd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Xo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yv(){const r=Xo("canvas");return r.style.display="block",r}const lf={};function ua(r){r in lf||(lf[r]=!0,console.warn(r))}function Kv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function $v(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jv(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ut={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ft&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ft&&(r.r=As(r.r),r.g=As(r.g),r.b=As(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?il:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ki(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function As(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const cf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],hf=[.3127,.329],ff=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ut.define({[Vs]:{primaries:cf,whitePoint:hf,transfer:il,toXYZ:ff,fromXYZ:df,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:cf,whitePoint:hf,transfer:Ft,toXYZ:ff,fromXYZ:df,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});let as;class Zv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Xo("canvas")),as.width=e.width,as.height=e.height;const n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ki(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jv=0;class Zd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Hl(i[a].image)):s.push(Hl(i[a]))}else s=Hl(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Hl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Zv.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qv=0;class Cn extends Hs{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,n=Hr,i=Hr,s=fi,a=or,o=di,l=zi,h=Cn.DEFAULT_ANISOTROPY,f=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Jr(),this.name="",this.source=new Zd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gc:e.x=e.x-Math.floor(e.x);break;case Hr:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gc:e.y=e.y-Math.floor(e.y);break;case Hr:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Fd;Cn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,i=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,h=l[0],f=l[4],p=l[8],m=l[1],g=l[5],S=l[9],x=l[2],_=l[6],v=l[10];if(Math.abs(f-m)<.01&&Math.abs(p-x)<.01&&Math.abs(S-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(S+_)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,E=(g+1)/2,N=(v+1)/2,F=(f+m)/4,U=(p+x)/4,z=(S+_)/4;return R>E&&R>N?R<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(R),i=F/n,s=U/n):E>N?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=F/i,s=z/i):N<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(N),n=U/s,i=z/s),this.set(n,i,s,t),this}let P=Math.sqrt((_-S)*(_-S)+(p-x)*(p-x)+(m-f)*(m-f));return Math.abs(P)<.001&&(P=1),this.x=(_-S)/P,this.y=(p-x)/P,this.z=(m-f)/P,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class e_ extends Hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Zd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jr extends e_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jd extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class t_ extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],h=n[i+1],f=n[i+2],p=n[i+3];const m=s[a+0],g=s[a+1],S=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=g,e[t+2]=S,e[t+3]=x;return}if(p!==x||l!==m||h!==g||f!==S){let _=1-o;const v=l*m+h*g+f*S+p*x,P=v>=0?1:-1,R=1-v*v;if(R>Number.EPSILON){const N=Math.sqrt(R),F=Math.atan2(N,v*P);_=Math.sin(_*F)/N,o=Math.sin(o*F)/N}const E=o*P;if(l=l*_+m*E,h=h*_+g*E,f=f*_+S*E,p=p*_+x*E,_===1-o){const N=1/Math.sqrt(l*l+h*h+f*f+p*p);l*=N,h*=N,f*=N,p*=N}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],h=n[i+2],f=n[i+3],p=s[a],m=s[a+1],g=s[a+2],S=s[a+3];return e[t]=o*S+f*p+l*g-h*m,e[t+1]=l*S+f*m+h*p-o*g,e[t+2]=h*S+f*g+o*m-l*p,e[t+3]=f*S-o*p-l*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(i/2),p=o(s/2),m=l(n/2),g=l(i/2),S=l(s/2);switch(a){case"XYZ":this._x=m*f*p+h*g*S,this._y=h*g*p-m*f*S,this._z=h*f*S+m*g*p,this._w=h*f*p-m*g*S;break;case"YXZ":this._x=m*f*p+h*g*S,this._y=h*g*p-m*f*S,this._z=h*f*S-m*g*p,this._w=h*f*p+m*g*S;break;case"ZXY":this._x=m*f*p-h*g*S,this._y=h*g*p+m*f*S,this._z=h*f*S+m*g*p,this._w=h*f*p-m*g*S;break;case"ZYX":this._x=m*f*p-h*g*S,this._y=h*g*p+m*f*S,this._z=h*f*S-m*g*p,this._w=h*f*p+m*g*S;break;case"YZX":this._x=m*f*p+h*g*S,this._y=h*g*p+m*f*S,this._z=h*f*S-m*g*p,this._w=h*f*p-m*g*S;break;case"XZY":this._x=m*f*p-h*g*S,this._y=h*g*p-m*f*S,this._z=h*f*S+m*g*p,this._w=h*f*p+m*g*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],p=t[10],m=n+o+p;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(f-l)*g,this._y=(s-h)*g,this._z=(a-i)*g}else if(n>o&&n>p){const g=2*Math.sqrt(1+n-o-p);this._w=(f-l)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(s+h)/g}else if(o>p){const g=2*Math.sqrt(1+o-n-p);this._w=(s-h)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+p-n-o);this._w=(a-i)/g,this._x=(s+h)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+a*o+i*h-s*l,this._y=i*f+a*l+s*o-n*h,this._z=s*f+a*h+n*l-i*o,this._w=a*f-n*o-i*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const h=Math.sqrt(l),f=Math.atan2(h,o),p=Math.sin((1-t)*f)/h,m=Math.sin(t*f)/h;return this._w=a*p+this._w*m,this._x=n*p+this._x*m,this._y=i*p+this._y*m,this._z=s*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*i-o*n),f=2*(o*t-s*i),p=2*(s*n-a*t);return this.x=t+l*h+a*p-o*f,this.y=n+l*f+o*h-s*p,this.z=i+l*p+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wl=new V,pf=new gi;class Na{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),co.subVectors(this.max,ra),os.subVectors(e.a,ra),ls.subVectors(e.b,ra),cs.subVectors(e.c,ra),Qi.subVectors(ls,os),er.subVectors(cs,ls),Rr.subVectors(os,cs);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Rr.z,Rr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Rr.z,0,-Rr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Rr.y,Rr.x,0];return!Xl(t,os,ls,cs,co)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,os,ls,cs,co))?!1:(uo.crossVectors(Qi,er),t=[uo.x,uo.y,uo.z],Xl(t,os,ls,cs,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ai=[new V,new V,new V,new V,new V,new V,new V,new V],li=new V,lo=new Na,os=new V,ls=new V,cs=new V,Qi=new V,er=new V,Rr=new V,ra=new V,co=new V,uo=new V,Pr=new V;function Xl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Pr.fromArray(r,s);const o=i.x*Math.abs(Pr.x)+i.y*Math.abs(Pr.y)+i.z*Math.abs(Pr.z),l=e.dot(Pr),h=t.dot(Pr),f=n.dot(Pr);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}const n_=new Na,sa=new V,ql=new V;class Gu{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):n_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const t=sa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(ql)),this.expandByPoint(sa.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new V,Yl=new V,ho=new V,tr=new V,Kl=new V,fo=new V,$l=new V;class Qd{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(Yl);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=tr.dot(this.direction),l=-tr.dot(ho),h=tr.lengthSq(),f=Math.abs(1-a*a);let p,m,g,S;if(f>0)if(p=a*l-o,m=a*o-l,S=s*f,p>=0)if(m>=-S)if(m<=S){const x=1/f;p*=x,m*=x,g=p*(p+a*m+2*o)+m*(a*p+m+2*l)+h}else m=s,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*l)+h;else m=-s,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*l)+h;else m<=-S?(p=Math.max(0,-(-a*s+o)),m=p>0?-s:Math.min(Math.max(-s,-l),s),g=-p*p+m*(m+2*l)+h):m<=S?(p=0,m=Math.min(Math.max(-s,-l),s),g=m*(m+2*l)+h):(p=Math.max(0,-(a*s+o)),m=p>0?s:Math.min(Math.max(-s,-l),s),g=-p*p+m*(m+2*l)+h);else m=a>0?-s:s,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Yl).addScaledVector(ho,m),g}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const h=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,i=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,i=(e.min.x-m.x)*h),f>=0?(s=(e.min.y-m.y)*f,a=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,a=(e.min.y-m.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,s){Kl.subVectors(t,e),fo.subVectors(n,e),$l.crossVectors(Kl,fo);let a=this.direction.dot($l),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tr.subVectors(this.origin,e);const l=o*this.direction.dot(fo.crossVectors(tr,fo));if(l<0)return null;const h=o*this.direction.dot(Kl.cross(tr));if(h<0||l+h>a)return null;const f=-o*tr.dot($l);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,n,i,s,a,o,l,h,f,p,m,g,S,x,_){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,h,f,p,m,g,S,x,_)}set(e,t,n,i,s,a,o,l,h,f,p,m,g,S,x,_){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=h,v[6]=f,v[10]=p,v[14]=m,v[3]=g,v[7]=S,v[11]=x,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const m=a*f,g=a*p,S=o*f,x=o*p;t[0]=l*f,t[4]=-l*p,t[8]=h,t[1]=g+S*h,t[5]=m-x*h,t[9]=-o*l,t[2]=x-m*h,t[6]=S+g*h,t[10]=a*l}else if(e.order==="YXZ"){const m=l*f,g=l*p,S=h*f,x=h*p;t[0]=m+x*o,t[4]=S*o-g,t[8]=a*h,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=g*o-S,t[6]=x+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*f,g=l*p,S=h*f,x=h*p;t[0]=m-x*o,t[4]=-a*p,t[8]=S+g*o,t[1]=g+S*o,t[5]=a*f,t[9]=x-m*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*f,g=a*p,S=o*f,x=o*p;t[0]=l*f,t[4]=S*h-g,t[8]=m*h+x,t[1]=l*p,t[5]=x*h+m,t[9]=g*h-S,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,g=a*h,S=o*l,x=o*h;t[0]=l*f,t[4]=x-m*p,t[8]=S*p+g,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=g*p+S,t[10]=m-x*p}else if(e.order==="XZY"){const m=a*l,g=a*h,S=o*l,x=o*h;t[0]=l*f,t[4]=-p,t[8]=h*f,t[1]=m*p+x,t[5]=a*f,t[9]=g*p-S,t[2]=S*p-g,t[6]=o*f,t[10]=x*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i_,e,r_)}lookAt(e,t,n){const i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),nr.crossVectors(n,zn),nr.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),nr.crossVectors(n,zn)),nr.normalize(),po.crossVectors(zn,nr),i[0]=nr.x,i[4]=po.x,i[8]=zn.x,i[1]=nr.y,i[5]=po.y,i[9]=zn.y,i[2]=nr.z,i[6]=po.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],f=n[1],p=n[5],m=n[9],g=n[13],S=n[2],x=n[6],_=n[10],v=n[14],P=n[3],R=n[7],E=n[11],N=n[15],F=i[0],U=i[4],z=i[8],A=i[12],w=i[1],B=i[5],J=i[9],$=i[13],re=i[2],le=i[6],ne=i[10],ue=i[14],Q=i[3],Ae=i[7],Le=i[11],We=i[15];return s[0]=a*F+o*w+l*re+h*Q,s[4]=a*U+o*B+l*le+h*Ae,s[8]=a*z+o*J+l*ne+h*Le,s[12]=a*A+o*$+l*ue+h*We,s[1]=f*F+p*w+m*re+g*Q,s[5]=f*U+p*B+m*le+g*Ae,s[9]=f*z+p*J+m*ne+g*Le,s[13]=f*A+p*$+m*ue+g*We,s[2]=S*F+x*w+_*re+v*Q,s[6]=S*U+x*B+_*le+v*Ae,s[10]=S*z+x*J+_*ne+v*Le,s[14]=S*A+x*$+_*ue+v*We,s[3]=P*F+R*w+E*re+N*Q,s[7]=P*U+R*B+E*le+N*Ae,s[11]=P*z+R*J+E*ne+N*Le,s[15]=P*A+R*$+E*ue+N*We,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],p=e[6],m=e[10],g=e[14],S=e[3],x=e[7],_=e[11],v=e[15];return S*(+s*l*p-i*h*p-s*o*m+n*h*m+i*o*g-n*l*g)+x*(+t*l*g-t*h*m+s*a*m-i*a*g+i*h*f-s*l*f)+_*(+t*h*p-t*o*g-s*a*p+n*a*g+s*o*f-n*h*f)+v*(-i*o*f-t*l*p+t*o*m+i*a*p-n*a*m+n*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],p=e[9],m=e[10],g=e[11],S=e[12],x=e[13],_=e[14],v=e[15],P=p*_*h-x*m*h+x*l*g-o*_*g-p*l*v+o*m*v,R=S*m*h-f*_*h-S*l*g+a*_*g+f*l*v-a*m*v,E=f*x*h-S*p*h+S*o*g-a*x*g-f*o*v+a*p*v,N=S*p*l-f*x*l-S*o*m+a*x*m+f*o*_-a*p*_,F=t*P+n*R+i*E+s*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/F;return e[0]=P*U,e[1]=(x*m*s-p*_*s-x*i*g+n*_*g+p*i*v-n*m*v)*U,e[2]=(o*_*s-x*l*s+x*i*h-n*_*h-o*i*v+n*l*v)*U,e[3]=(p*l*s-o*m*s-p*i*h+n*m*h+o*i*g-n*l*g)*U,e[4]=R*U,e[5]=(f*_*s-S*m*s+S*i*g-t*_*g-f*i*v+t*m*v)*U,e[6]=(S*l*s-a*_*s-S*i*h+t*_*h+a*i*v-t*l*v)*U,e[7]=(a*m*s-f*l*s+f*i*h-t*m*h-a*i*g+t*l*g)*U,e[8]=E*U,e[9]=(S*p*s-f*x*s-S*n*g+t*x*g+f*n*v-t*p*v)*U,e[10]=(a*x*s-S*o*s+S*n*h-t*x*h-a*n*v+t*o*v)*U,e[11]=(f*o*s-a*p*s-f*n*h+t*p*h+a*n*g-t*o*g)*U,e[12]=N*U,e[13]=(f*x*i-S*p*i+S*n*m-t*x*m-f*n*_+t*p*_)*U,e[14]=(S*o*i-a*x*i-S*n*l+t*x*l+a*n*_-t*o*_)*U,e[15]=(a*p*i-f*o*i+f*n*l-t*p*l-a*n*m+t*o*m)*U,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,f*o+n,f*l-i*a,0,h*l-i*o,f*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,p=o+o,m=s*h,g=s*f,S=s*p,x=a*f,_=a*p,v=o*p,P=l*h,R=l*f,E=l*p,N=n.x,F=n.y,U=n.z;return i[0]=(1-(x+v))*N,i[1]=(g+E)*N,i[2]=(S-R)*N,i[3]=0,i[4]=(g-E)*F,i[5]=(1-(m+v))*F,i[6]=(_+P)*F,i[7]=0,i[8]=(S+R)*U,i[9]=(_-P)*U,i[10]=(1-(m+x))*U,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=us.set(i[0],i[1],i[2]).length();const a=us.set(i[4],i[5],i[6]).length(),o=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ci.copy(this);const h=1/s,f=1/a,p=1/o;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=f,ci.elements[5]*=f,ci.elements[6]*=f,ci.elements[8]*=p,ci.elements[9]*=p,ci.elements[10]*=p,t.setFromRotationMatrix(ci),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Bi){const l=this.elements,h=2*s/(t-e),f=2*s/(n-i),p=(t+e)/(t-e),m=(n+i)/(n-i);let g,S;if(o===Bi)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Wo)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Bi){const l=this.elements,h=1/(t-e),f=1/(n-i),p=1/(a-s),m=(t+e)*h,g=(n+i)*f;let S,x;if(o===Bi)S=(a+s)*p,x=-2*p;else if(o===Wo)S=s*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=x,l[14]=-S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const us=new V,ci=new Ht,i_=new V(0,0,0),r_=new V(1,1,1),nr=new V,po=new V,zn=new V,mf=new Ht,gf=new gi;class vi{constructor(e=0,t=0,n=0,i=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],h=i[5],f=i[9],p=i[2],m=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-un(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class Vu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let s_=0;const vf=new V,hs=new gi,Ri=new Ht,mo=new V,aa=new V,a_=new V,o_=new gi,_f=new V(1,0,0),yf=new V(0,1,0),xf=new V(0,0,1),Mf={type:"added"},l_={type:"removed"},fs={type:"childadded",child:null},jl={type:"childremoved",child:null};class xn extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new V,t=new vi,n=new gi,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new yt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(yf,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(yf,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(aa,mo,this.up):Ri.lookAt(mo,aa,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),hs.setFromRotationMatrix(Ri),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l_),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,a_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,o_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){const p=l[h];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),p=a(e.shapes),m=a(e.skeletons),g=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=i,n;function a(o){const l=[];for(const h in o){const f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xn.DEFAULT_UP=new V(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new V,Pi=new V,Zl=new V,Di=new V,ds=new V,ps=new V,Sf=new V,Jl=new V,Ql=new V,ec=new V,tc=new kt,nc=new kt,ic=new kt;class hi{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ui.subVectors(e,t),i.cross(ui);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ui.subVectors(i,t),Pi.subVectors(n,t),Zl.subVectors(e,t);const a=ui.dot(ui),o=ui.dot(Pi),l=ui.dot(Zl),h=Pi.dot(Pi),f=Pi.dot(Zl),p=a*h-o*o;if(p===0)return s.set(0,0,0),null;const m=1/p,g=(h*l-o*f)*m,S=(a*f-o*l)*m;return s.set(1-g-S,S,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(tc,s.x),a.addScaledVector(nc,s.y),a.addScaledVector(ic,s.z),a}static isFrontFacing(e,t,n,i){return ui.subVectors(n,t),Pi.subVectors(e,t),ui.cross(Pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ui.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;ds.subVectors(i,n),ps.subVectors(s,n),Jl.subVectors(e,n);const l=ds.dot(Jl),h=ps.dot(Jl);if(l<=0&&h<=0)return t.copy(n);Ql.subVectors(e,i);const f=ds.dot(Ql),p=ps.dot(Ql);if(f>=0&&p<=f)return t.copy(i);const m=l*p-f*h;if(m<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ds,a);ec.subVectors(e,s);const g=ds.dot(ec),S=ps.dot(ec);if(S>=0&&g<=S)return t.copy(s);const x=g*h-l*S;if(x<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(ps,o);const _=f*S-g*p;if(_<=0&&p-f>=0&&g-S>=0)return Sf.subVectors(s,i),o=(p-f)/(p-f+(g-S)),t.copy(i).addScaledVector(Sf,o);const v=1/(_+x+m);return a=x*v,o=m*v,t.copy(n).addScaledVector(ds,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},go={h:0,s:0,l:0};function rc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=zu(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=rc(a,s,e+1/3),this.g=rc(a,s,e),this.b=rc(a,s,e-1/3)}return Ut.toWorkingColorSpace(this,i),this}setStyle(e,t=An){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Ut.fromWorkingColorSpace(_n.copy(this),e),Math.round(un(_n.r*255,0,255))*65536+Math.round(un(_n.g*255,0,255))*256+Math.round(un(_n.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(_n.copy(this),t);const n=_n.r,i=_n.g,s=_n.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,h;const f=(o+a)/2;if(o===a)l=0,h=0;else{const p=a-o;switch(h=f<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=An){Ut.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,i=_n.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(go);const n=ma(ir.h,go.h,t),i=ma(ir.s,go.s,t),s=ma(ir.l,go.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Tt;Tt.NAMES=ep;let c_=0;class Fa extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Jr(),this.name="",this.blending=ws,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Dc,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==vr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==zr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tp extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new V,vo=new Ie;class mi{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}}class np extends mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ip extends mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ri extends mi{constructor(e,t,n){super(new Float32Array(e),t,n)}}let u_=0;const Qn=new Ht,sc=new xn,ms=new V,Gn=new Na,oa=new Na,cn=new V;class Hi extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?ip:np)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ri(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Gn.min,oa.min),Gn.expandByPoint(cn),cn.addVectors(Gn.max,oa.max),Gn.expandByPoint(cn)):(Gn.expandByPoint(oa.min),Gn.expandByPoint(oa.max))}Gn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)cn.fromBufferAttribute(o,h),l&&(ms.fromBufferAttribute(e,h),cn.add(ms)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mi(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new V,l[z]=new V;const h=new V,f=new V,p=new V,m=new Ie,g=new Ie,S=new Ie,x=new V,_=new V;function v(z,A,w){h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,w),m.fromBufferAttribute(s,z),g.fromBufferAttribute(s,A),S.fromBufferAttribute(s,w),f.sub(h),p.sub(h),g.sub(m),S.sub(m);const B=1/(g.x*S.y-S.x*g.y);isFinite(B)&&(x.copy(f).multiplyScalar(S.y).addScaledVector(p,-g.y).multiplyScalar(B),_.copy(p).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(B),o[z].add(x),o[A].add(x),o[w].add(x),l[z].add(_),l[A].add(_),l[w].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let z=0,A=P.length;z<A;++z){const w=P[z],B=w.start,J=w.count;for(let $=B,re=B+J;$<re;$+=3)v(e.getX($+0),e.getX($+1),e.getX($+2))}const R=new V,E=new V,N=new V,F=new V;function U(z){N.fromBufferAttribute(i,z),F.copy(N);const A=o[z];R.copy(A),R.sub(N.multiplyScalar(N.dot(A))).normalize(),E.crossVectors(F,A);const B=E.dot(l[z])<0?-1:1;a.setXYZW(z,R.x,R.y,R.z,B)}for(let z=0,A=P.length;z<A;++z){const w=P[z],B=w.start,J=w.count;for(let $=B,re=B+J;$<re;$+=3)U(e.getX($+0)),U(e.getX($+1)),U(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);const i=new V,s=new V,a=new V,o=new V,l=new V,h=new V,f=new V,p=new V;if(e)for(let m=0,g=e.count;m<g;m+=3){const S=e.getX(m+0),x=e.getX(m+1),_=e.getX(m+2);i.fromBufferAttribute(t,S),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),f.subVectors(a,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),o.add(f),l.add(f),h.add(f),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),f.subVectors(a,s),p.subVectors(i,s),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){const h=o.array,f=o.itemSize,p=o.normalized,m=new h.constructor(l.length*f);let g=0,S=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?g=l[x]*o.data.stride+o.offset:g=l[x]*f;for(let v=0;v<f;v++)m[S++]=h[g++]}return new mi(m,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Hi,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=e(l,n);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let f=0,p=h.length;f<p;f++){const m=h[f],g=e(m,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],f=[];for(let p=0,m=h.length;p<m;p++){const g=h[p];f.push(g.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const h in i){const f=i[h];this.setAttribute(h,f.clone(t))}const s=e.morphAttributes;for(const h in s){const f=[],p=s[h];for(let m=0,g=p.length;m<g;m++)f.push(p[m].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,f=a.length;h<f;h++){const p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new Ht,Dr=new Qd,_o=new Gu,Ef=new V,yo=new V,xo=new V,Mo=new V,ac=new V,So=new V,wf=new V,bo=new V;class ti extends xn{constructor(e=new Hi,t=new tp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){So.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const f=o[l],p=s[l];f!==0&&(ac.fromBufferAttribute(p,e),a?So.addScaledVector(ac,f):So.addScaledVector(ac.sub(t),f))}t.add(So)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),Dr.copy(e.ray).recast(e.near),!(_o.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(_o,Ef)===null||Dr.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(bf.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,m=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,x=m.length;S<x;S++){const _=m[S],v=a[_.materialIndex],P=Math.max(_.start,g.start),R=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let E=P,N=R;E<N;E+=3){const F=o.getX(E),U=o.getX(E+1),z=o.getX(E+2);i=Eo(this,v,e,n,h,f,p,F,U,z),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const S=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let _=S,v=x;_<v;_+=3){const P=o.getX(_),R=o.getX(_+1),E=o.getX(_+2);i=Eo(this,a,e,n,h,f,p,P,R,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let S=0,x=m.length;S<x;S++){const _=m[S],v=a[_.materialIndex],P=Math.max(_.start,g.start),R=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let E=P,N=R;E<N;E+=3){const F=E,U=E+1,z=E+2;i=Eo(this,v,e,n,h,f,p,F,U,z),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const S=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let _=S,v=x;_<v;_+=3){const P=_,R=_+1,E=_+2;i=Eo(this,a,e,n,h,f,p,P,R,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}}function h_(r,e,t,n,i,s,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===vr,o),l===null)return null;bo.copy(o),bo.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(bo);return h<t.near||h>t.far?null:{distance:h,point:bo.clone(),object:r}}function Eo(r,e,t,n,i,s,a,o,l,h){r.getVertexPosition(o,yo),r.getVertexPosition(l,xo),r.getVertexPosition(h,Mo);const f=h_(r,e,t,n,yo,xo,Mo,wf);if(f){const p=new V;hi.getBarycoord(wf,yo,xo,Mo,p),i&&(f.uv=hi.getInterpolatedAttribute(i,o,l,h,p,new Ie)),s&&(f.uv1=hi.getInterpolatedAttribute(s,o,l,h,p,new Ie)),a&&(f.normal=hi.getInterpolatedAttribute(a,o,l,h,p,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const m={a:o,b:l,c:h,normal:new V,materialIndex:0};hi.getNormal(yo,xo,Mo,m.normal),f.face=m,f.barycoord=p}return f}class Ws extends Hi{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],f=[],p=[];let m=0,g=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,i,a,2),S("x","z","y",1,-1,e,n,-t,i,a,3),S("x","y","z",1,-1,e,t,n,i,s,4),S("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ri(h,3)),this.setAttribute("normal",new ri(f,3)),this.setAttribute("uv",new ri(p,2));function S(x,_,v,P,R,E,N,F,U,z,A){const w=E/U,B=N/z,J=E/2,$=N/2,re=F/2,le=U+1,ne=z+1;let ue=0,Q=0;const Ae=new V;for(let Le=0;Le<ne;Le++){const We=Le*B-$;for(let ot=0;ot<le;ot++){const Et=ot*w-J;Ae[x]=Et*P,Ae[_]=We*R,Ae[v]=re,h.push(Ae.x,Ae.y,Ae.z),Ae[x]=0,Ae[_]=0,Ae[v]=F>0?1:-1,f.push(Ae.x,Ae.y,Ae.z),p.push(ot/U),p.push(1-Le/z),ue+=1}}for(let Le=0;Le<z;Le++)for(let We=0;We<U;We++){const ot=m+We+le*Le,Et=m+We+le*(Le+1),he=m+(We+1)+le*(Le+1),Se=m+(We+1)+le*Le;l.push(ot,Et,Se),l.push(Et,he,Se),Q+=6}o.addGroup(g,Q,A),g+=Q,m+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ns(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Tn(r){const e={};for(let t=0;t<r.length;t++){const n=Ns(r[t]);for(const i in n)e[i]=n[i]}return e}function f_(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function rp(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const d_={clone:Ns,merge:Tn};var p_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _r extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p_,this.fragmentShader=m_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class sp extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rr=new V,Tf=new Ie,Af=new Ie;class Hn extends sp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const gs=-90,vs=1;class g_ extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Hn(gs,vs,e,t);i.layers=this.layers,this.add(i);const s=new Hn(gs,vs,e,t);s.layers=this.layers,this.add(s);const a=new Hn(gs,vs,e,t);a.layers=this.layers,this.add(a);const o=new Hn(gs,vs,e,t);o.layers=this.layers,this.add(o);const l=new Hn(gs,vs,e,t);l.layers=this.layers,this.add(l);const h=new Hn(gs,vs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,f]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(p,m,g),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}}class ap extends Cn{constructor(e,t,n,i,s,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:Ls,super(e,t,n,i,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class v_ extends jr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ap(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ws(5,5,5),s=new _r({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:fr});s.uniforms.tEquirect.value=t;const a=new ti(i,s),o=t.minFilter;return t.minFilter===or&&(t.minFilter=fi),new g_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const oc=new V,__=new V,y_=new yt;class sr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=oc.subVectors(n,t).cross(__.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(oc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||y_.getNormalMatrix(e),i=this.coplanarPoint(oc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new Gu,wo=new V;class Hu{constructor(e=new sr,t=new sr,n=new sr,i=new sr,s=new sr,a=new sr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],h=i[4],f=i[5],p=i[6],m=i[7],g=i[8],S=i[9],x=i[10],_=i[11],v=i[12],P=i[13],R=i[14],E=i[15];if(n[0].setComponents(l-s,m-h,_-g,E-v).normalize(),n[1].setComponents(l+s,m+h,_+g,E+v).normalize(),n[2].setComponents(l+a,m+f,_+S,E+P).normalize(),n[3].setComponents(l-a,m-f,_-S,E-P).normalize(),n[4].setComponents(l-o,m-p,_-x,E-R).normalize(),t===Bi)n[5].setComponents(l+o,m+p,_+x,E+R).normalize();else if(t===Wo)n[5].setComponents(o,p,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(wo.x=i.normal.x>0?e.max.x:e.min.x,wo.y=i.normal.y>0?e.max.y:e.min.y,wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function op(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function x_(r){const e=new WeakMap;function t(o,l){const h=o.array,f=o.usage,p=h.byteLength,m=r.createBuffer();r.bindBuffer(l,m),r.bufferData(l,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?g=r.HALF_FLOAT:g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,h){const f=l.array,p=l.updateRanges;if(r.bindBuffer(h,o),p.length===0)r.bufferSubData(h,0,f);else{p.sort((g,S)=>g.start-S.start);let m=0;for(let g=1;g<p.length;g++){const S=p[m],x=p[g];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++m,p[m]=x)}p.length=m+1;for(let g=0,S=p.length;g<S;g++){const x=p[g];r.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:s,update:a}}class rl extends Hi{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),h=o+1,f=l+1,p=e/o,m=t/l,g=[],S=[],x=[],_=[];for(let v=0;v<f;v++){const P=v*m-a;for(let R=0;R<h;R++){const E=R*p-s;S.push(E,-P,0),x.push(0,0,1),_.push(R/o),_.push(1-v/l)}}for(let v=0;v<l;v++)for(let P=0;P<o;P++){const R=P+h*v,E=P+h*(v+1),N=P+1+h*(v+1),F=P+1+h*v;g.push(R,E,F),g.push(E,N,F)}this.setIndex(g),this.setAttribute("position",new ri(S,3)),this.setAttribute("normal",new ri(x,3)),this.setAttribute("uv",new ri(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.width,e.height,e.widthSegments,e.heightSegments)}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S_=`#ifdef USE_ALPHAHASH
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
#endif`,b_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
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
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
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
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U_=`#ifdef USE_IRIDESCENCE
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
#endif`,O_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W_=`#define PI 3.141592653589793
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
} // validated`,X_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q_=`vec3 transformedNormal = objectNormal;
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
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",J_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q_=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,Gy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,$y=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:M_,alphahash_pars_fragment:S_,alphamap_fragment:b_,alphamap_pars_fragment:E_,alphatest_fragment:w_,alphatest_pars_fragment:T_,aomap_fragment:A_,aomap_pars_fragment:C_,batching_pars_vertex:R_,batching_vertex:P_,begin_vertex:D_,beginnormal_vertex:L_,bsdfs:I_,iridescence_fragment:U_,bumpmap_pars_fragment:O_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:k_,color_fragment:z_,color_pars_fragment:G_,color_pars_vertex:V_,color_vertex:H_,common:W_,cube_uv_reflection_fragment:X_,defaultnormal_vertex:q_,displacementmap_pars_vertex:Y_,displacementmap_vertex:K_,emissivemap_fragment:$_,emissivemap_pars_fragment:j_,colorspace_fragment:Z_,colorspace_pars_fragment:J_,envmap_fragment:Q_,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:r0,fog_pars_vertex:s0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:h0,lights_pars_begin:f0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:y0,lights_fragment_begin:x0,lights_fragment_maps:M0,lights_fragment_end:S0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:R0,map_particle_pars_fragment:P0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:L0,morphinstance_vertex:I0,morphcolor_vertex:U0,morphnormal_vertex:O0,morphtarget_pars_vertex:N0,morphtarget_vertex:F0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:z0,normal_pars_vertex:G0,normal_vertex:V0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:j0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:Q0,roughnessmap_fragment:ey,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:ry,shadowmask_pars_fragment:sy,skinbase_vertex:ay,skinning_pars_vertex:oy,skinning_vertex:ly,skinnormal_vertex:cy,specularmap_fragment:uy,specularmap_pars_fragment:hy,tonemapping_fragment:fy,tonemapping_pars_fragment:dy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:vy,uv_vertex:_y,worldpos_vertex:yy,background_vert:xy,background_frag:My,backgroundCube_vert:Sy,backgroundCube_frag:by,cube_vert:Ey,cube_frag:wy,depth_vert:Ty,depth_frag:Ay,distanceRGBA_vert:Cy,distanceRGBA_frag:Ry,equirect_vert:Py,equirect_frag:Dy,linedashed_vert:Ly,linedashed_frag:Iy,meshbasic_vert:Uy,meshbasic_frag:Oy,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:By,meshmatcap_frag:ky,meshnormal_vert:zy,meshnormal_frag:Gy,meshphong_vert:Vy,meshphong_frag:Hy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:Ky,points_frag:$y,shadow_vert:jy,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Qy},ze={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},yi={basic:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Tn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Tn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Tt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Tn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Tn([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Tn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Tn([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Tn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Tn([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Tn([ze.common,ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Tn([ze.lights,ze.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};yi.physical={uniforms:Tn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const To={r:0,b:0,g:0},Ir=new vi,ex=new Ht;function tx(r,e,t,n,i,s,a){const o=new Tt(0);let l=s===!0?0:1,h,f,p=null,m=0,g=null;function S(P){let R=P.isScene===!0?P.background:null;return R&&R.isTexture&&(R=(P.backgroundBlurriness>0?t:e).get(R)),R}function x(P){let R=!1;const E=S(P);E===null?v(o,l):E&&E.isColor&&(v(E,1),R=!0);const N=r.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(P,R){const E=S(R);E&&(E.isCubeTexture||E.mapping===nl)?(f===void 0&&(f=new ti(new Ws(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:Ns(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(N,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ir.copy(R.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(Ir)),f.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Ft,(p!==E||m!==E.version||g!==r.toneMapping)&&(f.material.needsUpdate=!0,p=E,m=E.version,g=r.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new ti(new rl(2,2),new _r({name:"BackgroundMaterial",uniforms:Ns(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(p!==E||m!==E.version||g!==r.toneMapping)&&(h.material.needsUpdate=!0,p=E,m=E.version,g=r.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function v(P,R){P.getRGB(To,rp(r)),n.buffers.color.setClear(To.r,To.g,To.b,R,a)}return{getClearColor:function(){return o},setClearColor:function(P,R=1){o.set(P),l=R,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,v(o,l)},render:x,addToRenderList:_}}function nx(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=m(null);let s=i,a=!1;function o(w,B,J,$,re){let le=!1;const ne=p($,J,B);s!==ne&&(s=ne,h(s.object)),le=g(w,$,J,re),le&&S(w,$,J,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,E(w,B,J,$),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return r.createVertexArray()}function h(w){return r.bindVertexArray(w)}function f(w){return r.deleteVertexArray(w)}function p(w,B,J){const $=J.wireframe===!0;let re=n[w.id];re===void 0&&(re={},n[w.id]=re);let le=re[B.id];le===void 0&&(le={},re[B.id]=le);let ne=le[$];return ne===void 0&&(ne=m(l()),le[$]=ne),ne}function m(w){const B=[],J=[],$=[];for(let re=0;re<t;re++)B[re]=0,J[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:J,attributeDivisors:$,object:w,attributes:{},index:null}}function g(w,B,J,$){const re=s.attributes,le=B.attributes;let ne=0;const ue=J.getAttributes();for(const Q in ue)if(ue[Q].location>=0){const Le=re[Q];let We=le[Q];if(We===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(We=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(We=w.instanceColor)),Le===void 0||Le.attribute!==We||We&&Le.data!==We.data)return!0;ne++}return s.attributesNum!==ne||s.index!==$}function S(w,B,J,$){const re={},le=B.attributes;let ne=0;const ue=J.getAttributes();for(const Q in ue)if(ue[Q].location>=0){let Le=le[Q];Le===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor));const We={};We.attribute=Le,Le&&Le.data&&(We.data=Le.data),re[Q]=We,ne++}s.attributes=re,s.attributesNum=ne,s.index=$}function x(){const w=s.newAttributes;for(let B=0,J=w.length;B<J;B++)w[B]=0}function _(w){v(w,0)}function v(w,B){const J=s.newAttributes,$=s.enabledAttributes,re=s.attributeDivisors;J[w]=1,$[w]===0&&(r.enableVertexAttribArray(w),$[w]=1),re[w]!==B&&(r.vertexAttribDivisor(w,B),re[w]=B)}function P(){const w=s.newAttributes,B=s.enabledAttributes;for(let J=0,$=B.length;J<$;J++)B[J]!==w[J]&&(r.disableVertexAttribArray(J),B[J]=0)}function R(w,B,J,$,re,le,ne){ne===!0?r.vertexAttribIPointer(w,B,J,re,le):r.vertexAttribPointer(w,B,J,$,re,le)}function E(w,B,J,$){x();const re=$.attributes,le=J.getAttributes(),ne=B.defaultAttributeValues;for(const ue in le){const Q=le[ue];if(Q.location>=0){let Ae=re[ue];if(Ae===void 0&&(ue==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),ue==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor)),Ae!==void 0){const Le=Ae.normalized,We=Ae.itemSize,ot=e.get(Ae);if(ot===void 0)continue;const Et=ot.buffer,he=ot.type,Se=ot.bytesPerElement,Ke=he===r.INT||he===r.UNSIGNED_INT||Ae.gpuType===Uu;if(Ae.isInterleavedBufferAttribute){const Ce=Ae.data,rt=Ce.stride,mt=Ae.offset;if(Ce.isInstancedInterleavedBuffer){for(let ut=0;ut<Q.locationSize;ut++)v(Q.location+ut,Ce.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ut=0;ut<Q.locationSize;ut++)_(Q.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Et);for(let ut=0;ut<Q.locationSize;ut++)R(Q.location+ut,We/Q.locationSize,he,Le,rt*Se,(mt+We/Q.locationSize*ut)*Se,Ke)}else{if(Ae.isInstancedBufferAttribute){for(let Ce=0;Ce<Q.locationSize;Ce++)v(Q.location+Ce,Ae.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ce=0;Ce<Q.locationSize;Ce++)_(Q.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,Et);for(let Ce=0;Ce<Q.locationSize;Ce++)R(Q.location+Ce,We/Q.locationSize,he,Le,We*Se,We/Q.locationSize*Ce*Se,Ke)}}else if(ne!==void 0){const Le=ne[ue];if(Le!==void 0)switch(Le.length){case 2:r.vertexAttrib2fv(Q.location,Le);break;case 3:r.vertexAttrib3fv(Q.location,Le);break;case 4:r.vertexAttrib4fv(Q.location,Le);break;default:r.vertexAttrib1fv(Q.location,Le)}}}}P()}function N(){z();for(const w in n){const B=n[w];for(const J in B){const $=B[J];for(const re in $)f($[re].object),delete $[re];delete B[J]}delete n[w]}}function F(w){if(n[w.id]===void 0)return;const B=n[w.id];for(const J in B){const $=B[J];for(const re in $)f($[re].object),delete $[re];delete B[J]}delete n[w.id]}function U(w){for(const B in n){const J=n[B];if(J[w.id]===void 0)continue;const $=J[w.id];for(const re in $)f($[re].object),delete $[re];delete J[w.id]}}function z(){A(),a=!0,s!==i&&(s=i,h(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:z,resetDefaultState:A,dispose:N,releaseStatesOfGeometry:F,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:_,disableUnusedAttributes:P}}function ix(r,e,t){let n;function i(h){n=h}function s(h,f){r.drawArrays(n,h,f),t.update(f,n,1)}function a(h,f,p){p!==0&&(r.drawArraysInstanced(n,h,f,p),t.update(f,n,p))}function o(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,p);let g=0;for(let S=0;S<p;S++)g+=f[S];t.update(g,n,1)}function l(h,f,p,m){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let S=0;S<h.length;S++)a(h[S],f[S],m[S]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,f,0,m,0,p);let S=0;for(let x=0;x<p;x++)S+=f[x]*m[x];t.update(S,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(U){return!(U!==di&&n.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const z=U===Oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==zi&&n.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Fi&&!z)}function l(U){if(U==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);const p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),R=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),N=S>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:g,maxVertexTextures:S,maxTextureSize:x,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:P,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:N,maxSamples:F}}function sx(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new sr,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const g=p.length!==0||m||n!==0||i;return i=m,n=p.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){t=f(p,m,0)},this.setState=function(p,m,g){const S=p.clippingPlanes,x=p.clipIntersection,_=p.clipShadows,v=r.get(p);if(!i||S===null||S.length===0||s&&!_)s?f(null):h();else{const P=s?0:n,R=P*4;let E=v.clippingState||null;l.value=E,E=f(S,m,R,g);for(let N=0;N!==R;++N)E[N]=t[N];v.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=P}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,m,g,S){const x=p!==null?p.length:0;let _=null;if(x!==0){if(_=l.value,S!==!0||_===null){const v=g+x*4,P=m.matrixWorldInverse;o.getNormalMatrix(P),(_===null||_.length<v)&&(_=new Float32Array(v));for(let R=0,E=g;R!==x;++R,E+=4)a.copy(p[R]).applyMatrix4(P,o),a.normal.toArray(_,E),_[E+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}function ax(r){let e=new WeakMap;function t(a,o){return o===kc?a.mapping=Ls:o===zc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===kc||o===zc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new v_(l.height);return h.fromEquirectangularTexture(r,a),e.set(a,h),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class lp extends sp{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ms=4,Cf=[.125,.215,.35,.446,.526,.582],Gr=20,lc=new lp,Rf=new Tt;let cc=null,uc=0,hc=0,fc=!1;const Fr=(1+Math.sqrt(5))/2,_s=1/Fr,Pf=[new V(-Fr,_s,0),new V(Fr,_s,0),new V(-_s,0,Fr),new V(_s,0,Fr),new V(0,Fr,-_s),new V(0,Fr,_s),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class Df{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,uc,hc),this._renderer.xr.enabled=fc,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Oa,format:di,colorSpace:Vs,depthBuffer:!1},i=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(s)),this._blurMaterial=lx(s,e,t)}return i}_compileMaterial(e){const t=new ti(this._lodPlanes[0],e);this._renderer.compile(t,lc)}_sceneToCubeUV(e,t,n,i){const o=new Hn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(Rf),f.toneMapping=dr,f.autoClear=!1;const g=new tp({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),S=new ti(new Ws,g);let x=!1;const _=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,x=!0):(g.color.copy(Rf),x=!0);for(let v=0;v<6;v++){const P=v%3;P===0?(o.up.set(0,l[v],0),o.lookAt(h[v],0,0)):P===1?(o.up.set(0,0,l[v]),o.lookAt(0,h[v],0)):(o.up.set(0,l[v],0),o.lookAt(0,0,h[v]));const R=this._cubeSize;Ao(i,P*R,v>2?R:0,R,R),f.setRenderTarget(i),x&&f.render(S,o),f.render(e,o)}S.geometry.dispose(),S.material.dispose(),f.toneMapping=m,f.autoClear=p,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ls||e.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ti(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ao(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pf[(i-s-1)%Pf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,p=new ti(this._lodPlanes[i],h),m=h.uniforms,g=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Gr-1),x=s/S,_=isFinite(s)?1+Math.floor(f*x):Gr;_>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Gr}`);const v=[];let P=0;for(let U=0;U<Gr;++U){const z=U/x,A=Math.exp(-z*z/2);v.push(A),U===0?P+=A:U<_&&(P+=2*A)}for(let U=0;U<v.length;U++)v[U]=v[U]/P;m.envMap.value=e.texture,m.samples.value=_,m.weights.value=v,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:R}=this;m.dTheta.value=S,m.mipInt.value=R-n;const E=this._sizeLods[i],N=3*E*(i>R-Ms?i-R+Ms:0),F=4*(this._cubeSize-E);Ao(t,N,F,3*E,2*E),l.setRenderTarget(t),l.render(p,lc)}}function ox(r){const e=[],t=[],n=[];let i=r;const s=r-Ms+1+Cf.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-Ms?l=Cf[a-r+Ms-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),f=-h,p=1+h,m=[f,f,p,f,p,p,f,f,p,p,f,p],g=6,S=6,x=3,_=2,v=1,P=new Float32Array(x*S*g),R=new Float32Array(_*S*g),E=new Float32Array(v*S*g);for(let F=0;F<g;F++){const U=F%3*2/3-1,z=F>2?0:-1,A=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];P.set(A,x*S*F),R.set(m,_*S*F);const w=[F,F,F,F,F,F];E.set(w,v*S*F)}const N=new Hi;N.setAttribute("position",new mi(P,x)),N.setAttribute("uv",new mi(R,_)),N.setAttribute("faceIndex",new mi(E,v)),e.push(N),i>Ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lf(r,e,t){const n=new jr(r,e,t);return n.texture.mapping=nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function lx(r,e,t){const n=new Float32Array(Gr),i=new V(0,1,0);return new _r({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function If(){return new _r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Uf(){return new _r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function cx(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===kc||l===zc,f=l===Ls||l===Is;if(h||f){let p=e.get(o);const m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new Df(r)),p=h?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{const g=o.image;return h&&g&&g.height>0||f&&g&&i(g)?(t===null&&(t=new Df(r)),p=h?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function i(o){let l=0;const h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){const l=o.target;l.removeEventListener("dispose",s);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ux(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ua("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hx(r,e,t,n){const i={},s=new WeakMap;function a(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const S in m.attributes)e.remove(m.attributes[S]);for(const S in m.morphAttributes){const x=m.morphAttributes[S];for(let _=0,v=x.length;_<v;_++)e.remove(x[_])}m.removeEventListener("dispose",a),delete i[m.id];const g=s.get(m);g&&(e.remove(g),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,t.memory.geometries++),m}function l(p){const m=p.attributes;for(const S in m)e.update(m[S],r.ARRAY_BUFFER);const g=p.morphAttributes;for(const S in g){const x=g[S];for(let _=0,v=x.length;_<v;_++)e.update(x[_],r.ARRAY_BUFFER)}}function h(p){const m=[],g=p.index,S=p.attributes.position;let x=0;if(g!==null){const P=g.array;x=g.version;for(let R=0,E=P.length;R<E;R+=3){const N=P[R+0],F=P[R+1],U=P[R+2];m.push(N,F,F,U,U,N)}}else if(S!==void 0){const P=S.array;x=S.version;for(let R=0,E=P.length/3-1;R<E;R+=3){const N=R+0,F=R+1,U=R+2;m.push(N,F,F,U,U,N)}}else return;const _=new(jd(m)?ip:np)(m,1);_.version=x;const v=s.get(p);v&&e.remove(v),s.set(p,_)}function f(p){const m=s.get(p);if(m){const g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function fx(r,e,t){let n;function i(m){n=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,g){r.drawElements(n,g,s,m*a),t.update(g,n,1)}function h(m,g,S){S!==0&&(r.drawElementsInstanced(n,g,s,m*a,S),t.update(g,n,S))}function f(m,g,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,m,0,S);let _=0;for(let v=0;v<S;v++)_+=g[v];t.update(_,n,1)}function p(m,g,S,x){if(S===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<m.length;v++)h(m[v]/a,g[v],x[v]);else{_.multiDrawElementsInstancedWEBGL(n,g,0,s,m,0,x,0,S);let v=0;for(let P=0;P<S;P++)v+=g[P]*x[P];t.update(v,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function dx(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function px(r,e,t){const n=new WeakMap,i=new kt;function s(a,o,l){const h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0;let m=n.get(o);if(m===void 0||m.count!==p){let w=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var g=w;m!==void 0&&m.texture.dispose();const S=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],P=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let E=0;S===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let N=o.attributes.position.count*E,F=1;N>e.maxTextureSize&&(F=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const U=new Float32Array(N*F*4*p),z=new Jd(U,N,F,p);z.type=Fi,z.needsUpdate=!0;const A=E*4;for(let B=0;B<p;B++){const J=v[B],$=P[B],re=R[B],le=N*F*4*B;for(let ne=0;ne<J.count;ne++){const ue=ne*A;S===!0&&(i.fromBufferAttribute(J,ne),U[le+ue+0]=i.x,U[le+ue+1]=i.y,U[le+ue+2]=i.z,U[le+ue+3]=0),x===!0&&(i.fromBufferAttribute($,ne),U[le+ue+4]=i.x,U[le+ue+5]=i.y,U[le+ue+6]=i.z,U[le+ue+7]=0),_===!0&&(i.fromBufferAttribute(re,ne),U[le+ue+8]=i.x,U[le+ue+9]=i.y,U[le+ue+10]=i.z,U[le+ue+11]=re.itemSize===4?i.w:1)}}m={count:p,texture:z,size:new Ie(N,F)},n.set(o,m),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let S=0;for(let _=0;_<h.length;_++)S+=h[_];const x=o.morphTargetsRelative?1:1-S;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:s}}function mx(r,e,t,n){let i=new WeakMap;function s(l){const h=n.render.frame,f=l.geometry,p=e.get(l,f);if(i.get(p)!==h&&(e.update(p),i.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const m=l.skeleton;i.get(m)!==h&&(m.update(),i.set(m,h))}return p}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}class cp extends Cn{constructor(e,t,n,i,s,a,o,l,h,f=Ts){if(f!==Ts&&f!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ts&&(n=$r),n===void 0&&f===Os&&(n=Us),super(null,i,s,a,o,l,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pi,this.minFilter=l!==void 0?l:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const up=new Cn,Of=new cp(1,1),hp=new Jd,fp=new t_,dp=new ap,Nf=[],Ff=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function Xs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Nf[i];if(s===void 0&&(s=new Float32Array(i),Nf[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function an(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function sl(r,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function gx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function vx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function _x(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function yx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function xx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;zf.set(n),r.uniformMatrix2fv(this.addr,!1,zf),on(t,n)}}function Mx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;kf.set(n),r.uniformMatrix3fv(this.addr,!1,kf),on(t,n)}}function Sx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Bf.set(n),r.uniformMatrix4fv(this.addr,!1,Bf),on(t,n)}}function bx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ex(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function wx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function Tx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function Ax(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Cx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function Rx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function Px(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function Dx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Of.compareFunction=$d,s=Of):s=up,t.setTexture2D(e||s,i)}function Lx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fp,i)}function Ix(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||dp,i)}function Ux(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hp,i)}function Ox(r){switch(r){case 5126:return gx;case 35664:return vx;case 35665:return _x;case 35666:return yx;case 35674:return xx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return Ex;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Ux}}function Nx(r,e){r.uniform1fv(this.addr,e)}function Fx(r,e){const t=Xs(e,this.size,2);r.uniform2fv(this.addr,t)}function Bx(r,e){const t=Xs(e,this.size,3);r.uniform3fv(this.addr,t)}function kx(r,e){const t=Xs(e,this.size,4);r.uniform4fv(this.addr,t)}function zx(r,e){const t=Xs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Gx(r,e){const t=Xs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Vx(r,e){const t=Xs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Hx(r,e){r.uniform1iv(this.addr,e)}function Wx(r,e){r.uniform2iv(this.addr,e)}function Xx(r,e){r.uniform3iv(this.addr,e)}function qx(r,e){r.uniform4iv(this.addr,e)}function Yx(r,e){r.uniform1uiv(this.addr,e)}function Kx(r,e){r.uniform2uiv(this.addr,e)}function $x(r,e){r.uniform3uiv(this.addr,e)}function jx(r,e){r.uniform4uiv(this.addr,e)}function Zx(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||up,s[a])}function Jx(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||fp,s[a])}function Qx(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||dp,s[a])}function eM(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||hp,s[a])}function tM(r){switch(r){case 5126:return Nx;case 35664:return Fx;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Kx;case 36295:return $x;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return eM}}class nM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}}class iM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tM(t.type)}}class rM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const dc=/(\w+)(\])?(\[|\.)?/g;function Gf(r,e){r.seq.push(e),r.map[e.id]=e}function sM(r,e,t){const n=r.name,i=n.length;for(dc.lastIndex=0;;){const s=dc.exec(n),a=dc.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Gf(t,h===void 0?new nM(o,r,e):new iM(o,r,e));break}else{let p=t.map[o];p===void 0&&(p=new rM(o),Gf(t,p)),t=p}}}class ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);sM(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Vf(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const aM=37297;let oM=0;function lM(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Hf=new yt;function cM(r){Ut._getMatrix(Hf,Ut.workingColorSpace,r);const e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(r)){case il:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Wf(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+lM(r.getShaderSource(e),a)}else return i}function uM(r,e){const t=cM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hM(r,e){let t;switch(e){case pv:t="Linear";break;case mv:t="Reinhard";break;case gv:t="Cineon";break;case Nd:t="ACESFilmic";break;case _v:t="AgX";break;case yv:t="Neutral";break;case vv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Co=new V;function fM(){Ut.getLuminanceCoefficients(Co);const r=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function pM(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mM(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ha(r){return r!==""}function Xf(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gM=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(r){return r.replace(gM,_M)}const vM=new Map;function _M(r,e){let t=xt[e];if(t===void 0){const n=vM.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}const yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(r){return r.replace(yM,xM)}function xM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Kf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function MM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Yg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function SM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ls:case Is:e="ENVMAP_TYPE_CUBE";break;case nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function EM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Od:e="ENVMAP_BLENDING_MULTIPLY";break;case fv:e="ENVMAP_BLENDING_MIX";break;case dv:e="ENVMAP_BLENDING_ADD";break}return e}function wM(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function TM(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=MM(t),h=SM(t),f=bM(t),p=EM(t),m=wM(t),g=dM(t),S=pM(s),x=i.createProgram();let _,v,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(ha).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(ha).join(`
`),v.length>0&&(v+=`
`)):(_=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),v=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?xt.tonemapping_pars_fragment:"",t.toneMapping!==dr?hM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,uM("linearToOutputTexel",t.outputColorSpace),fM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=mu(a),a=Xf(a,t),a=qf(a,t),o=mu(o),o=Xf(o,t),o=qf(o,t),a=Yf(a),o=Yf(o),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const R=P+_+a,E=P+v+o,N=Vf(i,i.VERTEX_SHADER,R),F=Vf(i,i.FRAGMENT_SHADER,E);i.attachShader(x,N),i.attachShader(x,F),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function U(B){if(r.debug.checkShaderErrors){const J=i.getProgramInfoLog(x).trim(),$=i.getShaderInfoLog(N).trim(),re=i.getShaderInfoLog(F).trim();let le=!0,ne=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,N,F);else{const ue=Wf(i,N,"vertex"),Q=Wf(i,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+J+`
`+ue+`
`+Q)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||re==="")&&(ne=!1);ne&&(B.diagnostics={runnable:le,programLog:J,vertexShader:{log:$,prefix:_},fragmentShader:{log:re,prefix:v}})}i.deleteShader(N),i.deleteShader(F),z=new ko(i,x),A=mM(i,x)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,aM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=F,this}let AM=0;class CM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new RM(e),t.set(e,n)),n}}class RM{constructor(e){this.id=AM++,this.code=e,this.usedTimes=0}}function PM(r,e,t,n,i,s,a){const o=new Vu,l=new CM,h=new Set,f=[],p=i.logarithmicDepthBuffer,m=i.vertexTextures;let g=i.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return h.add(A),A===0?"uv":`uv${A}`}function _(A,w,B,J,$){const re=J.fog,le=$.geometry,ne=A.isMeshStandardMaterial?J.environment:null,ue=(A.isMeshStandardMaterial?t:e).get(A.envMap||ne),Q=ue&&ue.mapping===nl?ue.image.height:null,Ae=S[A.type];A.precision!==null&&(g=i.getMaxPrecision(A.precision),g!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));const Le=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,We=Le!==void 0?Le.length:0;let ot=0;le.morphAttributes.position!==void 0&&(ot=1),le.morphAttributes.normal!==void 0&&(ot=2),le.morphAttributes.color!==void 0&&(ot=3);let Et,he,Se,Ke;if(Ae){const Lt=yi[Ae];Et=Lt.vertexShader,he=Lt.fragmentShader}else Et=A.vertexShader,he=A.fragmentShader,l.update(A),Se=l.getVertexShaderID(A),Ke=l.getFragmentShaderID(A);const Ce=r.getRenderTarget(),rt=r.state.buffers.depth.getReversed(),mt=$.isInstancedMesh===!0,ut=$.isBatchedMesh===!0,wt=!!A.map,ye=!!A.matcap,we=!!ue,k=!!A.aoMap,Ze=!!A.lightMap,be=!!A.bumpMap,Xe=!!A.normalMap,Pe=!!A.displacementMap,xe=!!A.emissiveMap,qe=!!A.metalnessMap,O=!!A.roughnessMap,C=A.anisotropy>0,W=A.clearcoat>0,de=A.dispersion>0,Me=A.iridescence>0,fe=A.sheen>0,Je=A.transmission>0,ke=C&&!!A.anisotropyMap,Ye=W&&!!A.clearcoatMap,St=W&&!!A.clearcoatNormalMap,Te=W&&!!A.clearcoatRoughnessMap,Ge=Me&&!!A.iridescenceMap,lt=Me&&!!A.iridescenceThicknessMap,ct=fe&&!!A.sheenColorMap,$e=fe&&!!A.sheenRoughnessMap,bt=!!A.specularMap,_t=!!A.specularColorMap,Nt=!!A.specularIntensityMap,H=Je&&!!A.transmissionMap,Ve=Je&&!!A.thicknessMap,ae=!!A.gradientMap,ve=!!A.alphaMap,He=A.alphaTest>0,Fe=!!A.alphaHash,vt=!!A.extensions;let zt=dr;A.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(zt=r.toneMapping);const Wt={shaderID:Ae,shaderType:A.type,shaderName:A.name,vertexShader:Et,fragmentShader:he,defines:A.defines,customVertexShaderID:Se,customFragmentShaderID:Ke,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:ut,batchingColor:ut&&$._colorsTexture!==null,instancing:mt,instancingColor:mt&&$.instanceColor!==null,instancingMorph:mt&&$.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Ce===null?r.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Vs,alphaToCoverage:!!A.alphaToCoverage,map:wt,matcap:ye,envMap:we,envMapMode:we&&ue.mapping,envMapCubeUVHeight:Q,aoMap:k,lightMap:Ze,bumpMap:be,normalMap:Xe,displacementMap:m&&Pe,emissiveMap:xe,normalMapObjectSpace:Xe&&A.normalMapType===bv,normalMapTangentSpace:Xe&&A.normalMapType===Kd,metalnessMap:qe,roughnessMap:O,anisotropy:C,anisotropyMap:ke,clearcoat:W,clearcoatMap:Ye,clearcoatNormalMap:St,clearcoatRoughnessMap:Te,dispersion:de,iridescence:Me,iridescenceMap:Ge,iridescenceThicknessMap:lt,sheen:fe,sheenColorMap:ct,sheenRoughnessMap:$e,specularMap:bt,specularColorMap:_t,specularIntensityMap:Nt,transmission:Je,transmissionMap:H,thicknessMap:Ve,gradientMap:ae,opaque:A.transparent===!1&&A.blending===ws&&A.alphaToCoverage===!1,alphaMap:ve,alphaTest:He,alphaHash:Fe,combine:A.combine,mapUv:wt&&x(A.map.channel),aoMapUv:k&&x(A.aoMap.channel),lightMapUv:Ze&&x(A.lightMap.channel),bumpMapUv:be&&x(A.bumpMap.channel),normalMapUv:Xe&&x(A.normalMap.channel),displacementMapUv:Pe&&x(A.displacementMap.channel),emissiveMapUv:xe&&x(A.emissiveMap.channel),metalnessMapUv:qe&&x(A.metalnessMap.channel),roughnessMapUv:O&&x(A.roughnessMap.channel),anisotropyMapUv:ke&&x(A.anisotropyMap.channel),clearcoatMapUv:Ye&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:St&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(A.sheenRoughnessMap.channel),specularMapUv:bt&&x(A.specularMap.channel),specularColorMapUv:_t&&x(A.specularColorMap.channel),specularIntensityMapUv:Nt&&x(A.specularIntensityMap.channel),transmissionMapUv:H&&x(A.transmissionMap.channel),thicknessMapUv:Ve&&x(A.thicknessMap.channel),alphaMapUv:ve&&x(A.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Xe||C),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!le.attributes.uv&&(wt||ve),fog:!!re,useFog:A.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:rt,skinning:$.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:zt,decodeVideoTexture:wt&&A.map.isVideoTexture===!0&&Ut.getTransfer(A.map.colorSpace)===Ft,decodeVideoTextureEmissive:xe&&A.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(A.emissiveMap.colorSpace)===Ft,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ni,flipSided:A.side===In,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:vt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&A.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Wt.vertexUv1s=h.has(1),Wt.vertexUv2s=h.has(2),Wt.vertexUv3s=h.has(3),h.clear(),Wt}function v(A){const w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(const B in A.defines)w.push(B),w.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(P(w,A),R(w,A),w.push(r.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function P(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function R(A,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),A.push(o.mask)}function E(A){const w=S[A.type];let B;if(w){const J=yi[w];B=d_.clone(J.uniforms)}else B=A.uniforms;return B}function N(A,w){let B;for(let J=0,$=f.length;J<$;J++){const re=f[J];if(re.cacheKey===w){B=re,++B.usedTimes;break}}return B===void 0&&(B=new TM(r,w,A,s),f.push(B)),B}function F(A){if(--A.usedTimes===0){const w=f.indexOf(A);f[w]=f[f.length-1],f.pop(),A.destroy()}}function U(A){l.remove(A)}function z(){l.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:E,acquireProgram:N,releaseProgram:F,releaseShaderCache:U,programs:f,dispose:z}}function DM(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function LM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function $f(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function jf(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(p,m,g,S,x,_){let v=r[e];return v===void 0?(v={id:p.id,object:p,geometry:m,material:g,groupOrder:S,renderOrder:p.renderOrder,z:x,group:_},r[e]=v):(v.id=p.id,v.object=p,v.geometry=m,v.material=g,v.groupOrder=S,v.renderOrder=p.renderOrder,v.z=x,v.group=_),e++,v}function o(p,m,g,S,x,_){const v=a(p,m,g,S,x,_);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):t.push(v)}function l(p,m,g,S,x,_){const v=a(p,m,g,S,x,_);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function h(p,m){t.length>1&&t.sort(p||LM),n.length>1&&n.sort(m||$f),i.length>1&&i.sort(m||$f)}function f(){for(let p=e,m=r.length;p<m;p++){const g=r[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:h}}function IM(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new jf,r.set(n,[a])):i>=s.length?(a=new jf,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function UM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Tt};break;case"SpotLight":t={position:new V,direction:new V,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new V,halfWidth:new V,halfHeight:new V};break}return r[e.id]=t,t}}}function OM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let NM=0;function FM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function BM(r){const e=new UM,t=OM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new V);const i=new V,s=new Ht,a=new Ht;function o(h){let f=0,p=0,m=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,S=0,x=0,_=0,v=0,P=0,R=0,E=0,N=0,F=0,U=0;h.sort(FM);for(let A=0,w=h.length;A<w;A++){const B=h[A],J=B.color,$=B.intensity,re=B.distance,le=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=J.r*$,p+=J.g*$,m+=J.b*$;else if(B.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(B.sh.coefficients[ne],$);U++}else if(B.isDirectionalLight){const ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ue=B.shadow,Q=t.get(B);Q.shadowIntensity=ue.intensity,Q.shadowBias=ue.bias,Q.shadowNormalBias=ue.normalBias,Q.shadowRadius=ue.radius,Q.shadowMapSize=ue.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=le,n.directionalShadowMatrix[g]=B.shadow.matrix,P++}n.directional[g]=ne,g++}else if(B.isSpotLight){const ne=e.get(B);ne.position.setFromMatrixPosition(B.matrixWorld),ne.color.copy(J).multiplyScalar($),ne.distance=re,ne.coneCos=Math.cos(B.angle),ne.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ne.decay=B.decay,n.spot[x]=ne;const ue=B.shadow;if(B.map&&(n.spotLightMap[N]=B.map,N++,ue.updateMatrices(B),B.castShadow&&F++),n.spotLightMatrix[x]=ue.matrix,B.castShadow){const Q=t.get(B);Q.shadowIntensity=ue.intensity,Q.shadowBias=ue.bias,Q.shadowNormalBias=ue.normalBias,Q.shadowRadius=ue.radius,Q.shadowMapSize=ue.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=le,E++}x++}else if(B.isRectAreaLight){const ne=e.get(B);ne.color.copy(J).multiplyScalar($),ne.halfWidth.set(B.width*.5,0,0),ne.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=ne,_++}else if(B.isPointLight){const ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),ne.distance=B.distance,ne.decay=B.decay,B.castShadow){const ue=B.shadow,Q=t.get(B);Q.shadowIntensity=ue.intensity,Q.shadowBias=ue.bias,Q.shadowNormalBias=ue.normalBias,Q.shadowRadius=ue.radius,Q.shadowMapSize=ue.mapSize,Q.shadowCameraNear=ue.camera.near,Q.shadowCameraFar=ue.camera.far,n.pointShadow[S]=Q,n.pointShadowMap[S]=le,n.pointShadowMatrix[S]=B.shadow.matrix,R++}n.point[S]=ne,S++}else if(B.isHemisphereLight){const ne=e.get(B);ne.skyColor.copy(B.color).multiplyScalar($),ne.groundColor.copy(B.groundColor).multiplyScalar($),n.hemi[v]=ne,v++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;const z=n.hash;(z.directionalLength!==g||z.pointLength!==S||z.spotLength!==x||z.rectAreaLength!==_||z.hemiLength!==v||z.numDirectionalShadows!==P||z.numPointShadows!==R||z.numSpotShadows!==E||z.numSpotMaps!==N||z.numLightProbes!==U)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=S,n.hemi.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+N-F,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=U,z.directionalLength=g,z.pointLength=S,z.spotLength=x,z.rectAreaLength=_,z.hemiLength=v,z.numDirectionalShadows=P,z.numPointShadows=R,z.numSpotShadows=E,z.numSpotMaps=N,z.numLightProbes=U,n.version=NM++)}function l(h,f){let p=0,m=0,g=0,S=0,x=0;const _=f.matrixWorldInverse;for(let v=0,P=h.length;v<P;v++){const R=h[v];if(R.isDirectionalLight){const E=n.directional[p];E.direction.setFromMatrixPosition(R.matrixWorld),i.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),p++}else if(R.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(R.matrixWorld),i.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),g++}else if(R.isRectAreaLight){const E=n.rectArea[S];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(_),a.identity(),s.copy(R.matrixWorld),s.premultiply(_),a.extractRotation(s),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(R.isPointLight){const E=n.point[m];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(_),m++}else if(R.isHemisphereLight){const E=n.hemi[x];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function Zf(r){const e=new BM(r),t=[],n=[];function i(f){h.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function kM(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new Zf(r),e.set(i,[o])):s>=a.length?(o=new Zf(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class zM extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class GM extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HM=`uniform sampler2D shadow_pass;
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
}`;function WM(r,e,t){let n=new Hu;const i=new Ie,s=new Ie,a=new kt,o=new zM({depthPacking:Sv}),l=new GM,h={},f=t.maxTextureSize,p={[vr]:In,[In]:vr,[Ni]:Ni},m=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:VM,fragmentShader:HM}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const S=new Hi;S.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ti(S,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let v=this.type;this.render=function(F,U,z){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||F.length===0)return;const A=r.getRenderTarget(),w=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),J=r.state;J.setBlending(fr),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const $=v!==Li&&this.type===Li,re=v===Li&&this.type!==Li;for(let le=0,ne=F.length;le<ne;le++){const ue=F[le],Q=ue.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const Ae=Q.getFrameExtents();if(i.multiply(Ae),s.copy(Q.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/Ae.x),i.x=s.x*Ae.x,Q.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/Ae.y),i.y=s.y*Ae.y,Q.mapSize.y=s.y)),Q.map===null||$===!0||re===!0){const We=this.type!==Li?{minFilter:pi,magFilter:pi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new jr(i.x,i.y,We),Q.map.texture.name=ue.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();const Le=Q.getViewportCount();for(let We=0;We<Le;We++){const ot=Q.getViewport(We);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),J.viewport(a),Q.updateMatrices(ue,We),n=Q.getFrustum(),E(U,z,Q.camera,ue,this.type)}Q.isPointLightShadow!==!0&&this.type===Li&&P(Q,z),Q.needsUpdate=!1}v=this.type,_.needsUpdate=!1,r.setRenderTarget(A,w,B)};function P(F,U){const z=e.update(x);m.defines.VSM_SAMPLES!==F.blurSamples&&(m.defines.VSM_SAMPLES=F.blurSamples,g.defines.VSM_SAMPLES=F.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new jr(i.x,i.y)),m.uniforms.shadow_pass.value=F.map.texture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(U,null,z,m,x,null),g.uniforms.shadow_pass.value=F.mapPass.texture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(U,null,z,g,x,null)}function R(F,U,z,A){let w=null;const B=z.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)w=B;else if(w=z.isPointLight===!0?l:o,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const J=w.uuid,$=U.uuid;let re=h[J];re===void 0&&(re={},h[J]=re);let le=re[$];le===void 0&&(le=w.clone(),re[$]=le,U.addEventListener("dispose",N)),w=le}if(w.visible=U.visible,w.wireframe=U.wireframe,A===Li?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:p[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const J=r.properties.get(w);J.light=z}return w}function E(F,U,z,A,w){if(F.visible===!1)return;if(F.layers.test(U.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Li)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,F.matrixWorld);const $=e.update(F),re=F.material;if(Array.isArray(re)){const le=$.groups;for(let ne=0,ue=le.length;ne<ue;ne++){const Q=le[ne],Ae=re[Q.materialIndex];if(Ae&&Ae.visible){const Le=R(F,Ae,A,w);F.onBeforeShadow(r,F,U,z,$,Le,Q),r.renderBufferDirect(z,null,$,Le,F,Q),F.onAfterShadow(r,F,U,z,$,Le,Q)}}}else if(re.visible){const le=R(F,re,A,w);F.onBeforeShadow(r,F,U,z,$,le,null),r.renderBufferDirect(z,null,$,le,F,null),F.onAfterShadow(r,F,U,z,$,le,null)}}const J=F.children;for(let $=0,re=J.length;$<re;$++)E(J[$],U,z,A,w)}function N(F){F.target.removeEventListener("dispose",N);for(const z in h){const A=h[z],w=F.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}const XM={[Lc]:Ic,[Uc]:Fc,[Oc]:Bc,[Ds]:Nc,[Ic]:Lc,[Fc]:Uc,[Bc]:Oc,[Nc]:Ds};function qM(r,e){function t(){let H=!1;const Ve=new kt;let ae=null;const ve=new kt(0,0,0,0);return{setMask:function(He){ae!==He&&!H&&(r.colorMask(He,He,He,He),ae=He)},setLocked:function(He){H=He},setClear:function(He,Fe,vt,zt,Wt){Wt===!0&&(He*=zt,Fe*=zt,vt*=zt),Ve.set(He,Fe,vt,zt),ve.equals(Ve)===!1&&(r.clearColor(He,Fe,vt,zt),ve.copy(Ve))},reset:function(){H=!1,ae=null,ve.set(-1,0,0,0)}}}function n(){let H=!1,Ve=!1,ae=null,ve=null,He=null;return{setReversed:function(Fe){if(Ve!==Fe){const vt=e.get("EXT_clip_control");Ve?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT);const zt=He;He=null,this.setClear(zt)}Ve=Fe},getReversed:function(){return Ve},setTest:function(Fe){Fe?Ce(r.DEPTH_TEST):rt(r.DEPTH_TEST)},setMask:function(Fe){ae!==Fe&&!H&&(r.depthMask(Fe),ae=Fe)},setFunc:function(Fe){if(Ve&&(Fe=XM[Fe]),ve!==Fe){switch(Fe){case Lc:r.depthFunc(r.NEVER);break;case Ic:r.depthFunc(r.ALWAYS);break;case Uc:r.depthFunc(r.LESS);break;case Ds:r.depthFunc(r.LEQUAL);break;case Oc:r.depthFunc(r.EQUAL);break;case Nc:r.depthFunc(r.GEQUAL);break;case Fc:r.depthFunc(r.GREATER);break;case Bc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ve=Fe}},setLocked:function(Fe){H=Fe},setClear:function(Fe){He!==Fe&&(Ve&&(Fe=1-Fe),r.clearDepth(Fe),He=Fe)},reset:function(){H=!1,ae=null,ve=null,He=null,Ve=!1}}}function i(){let H=!1,Ve=null,ae=null,ve=null,He=null,Fe=null,vt=null,zt=null,Wt=null;return{setTest:function(Lt){H||(Lt?Ce(r.STENCIL_TEST):rt(r.STENCIL_TEST))},setMask:function(Lt){Ve!==Lt&&!H&&(r.stencilMask(Lt),Ve=Lt)},setFunc:function(Lt,Sn,nn){(ae!==Lt||ve!==Sn||He!==nn)&&(r.stencilFunc(Lt,Sn,nn),ae=Lt,ve=Sn,He=nn)},setOp:function(Lt,Sn,nn){(Fe!==Lt||vt!==Sn||zt!==nn)&&(r.stencilOp(Lt,Sn,nn),Fe=Lt,vt=Sn,zt=nn)},setLocked:function(Lt){H=Lt},setClear:function(Lt){Wt!==Lt&&(r.clearStencil(Lt),Wt=Lt)},reset:function(){H=!1,Ve=null,ae=null,ve=null,He=null,Fe=null,vt=null,zt=null,Wt=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let f={},p={},m=new WeakMap,g=[],S=null,x=!1,_=null,v=null,P=null,R=null,E=null,N=null,F=null,U=new Tt(0,0,0),z=0,A=!1,w=null,B=null,J=null,$=null,re=null;const le=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,ue=0;const Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ne=ue>=1):Q.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ne=ue>=2);let Ae=null,Le={};const We=r.getParameter(r.SCISSOR_BOX),ot=r.getParameter(r.VIEWPORT),Et=new kt().fromArray(We),he=new kt().fromArray(ot);function Se(H,Ve,ae,ve){const He=new Uint8Array(4),Fe=r.createTexture();r.bindTexture(H,Fe),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let vt=0;vt<ae;vt++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(Ve,0,r.RGBA,1,1,ve,0,r.RGBA,r.UNSIGNED_BYTE,He):r.texImage2D(Ve+vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,He);return Fe}const Ke={};Ke[r.TEXTURE_2D]=Se(r.TEXTURE_2D,r.TEXTURE_2D,1),Ke[r.TEXTURE_CUBE_MAP]=Se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[r.TEXTURE_2D_ARRAY]=Se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ke[r.TEXTURE_3D]=Se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(r.DEPTH_TEST),a.setFunc(Ds),be(!1),Xe(Qh),Ce(r.CULL_FACE),k(fr);function Ce(H){f[H]!==!0&&(r.enable(H),f[H]=!0)}function rt(H){f[H]!==!1&&(r.disable(H),f[H]=!1)}function mt(H,Ve){return p[H]!==Ve?(r.bindFramebuffer(H,Ve),p[H]=Ve,H===r.DRAW_FRAMEBUFFER&&(p[r.FRAMEBUFFER]=Ve),H===r.FRAMEBUFFER&&(p[r.DRAW_FRAMEBUFFER]=Ve),!0):!1}function ut(H,Ve){let ae=g,ve=!1;if(H){ae=m.get(Ve),ae===void 0&&(ae=[],m.set(Ve,ae));const He=H.textures;if(ae.length!==He.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let Fe=0,vt=He.length;Fe<vt;Fe++)ae[Fe]=r.COLOR_ATTACHMENT0+Fe;ae.length=He.length,ve=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,ve=!0);ve&&r.drawBuffers(ae)}function wt(H){return S!==H?(r.useProgram(H),S=H,!0):!1}const ye={[zr]:r.FUNC_ADD,[$g]:r.FUNC_SUBTRACT,[jg]:r.FUNC_REVERSE_SUBTRACT};ye[Zg]=r.MIN,ye[Jg]=r.MAX;const we={[Qg]:r.ZERO,[ev]:r.ONE,[tv]:r.SRC_COLOR,[Pc]:r.SRC_ALPHA,[ov]:r.SRC_ALPHA_SATURATE,[sv]:r.DST_COLOR,[iv]:r.DST_ALPHA,[nv]:r.ONE_MINUS_SRC_COLOR,[Dc]:r.ONE_MINUS_SRC_ALPHA,[av]:r.ONE_MINUS_DST_COLOR,[rv]:r.ONE_MINUS_DST_ALPHA,[lv]:r.CONSTANT_COLOR,[cv]:r.ONE_MINUS_CONSTANT_COLOR,[uv]:r.CONSTANT_ALPHA,[hv]:r.ONE_MINUS_CONSTANT_ALPHA};function k(H,Ve,ae,ve,He,Fe,vt,zt,Wt,Lt){if(H===fr){x===!0&&(rt(r.BLEND),x=!1);return}if(x===!1&&(Ce(r.BLEND),x=!0),H!==Kg){if(H!==_||Lt!==A){if((v!==zr||E!==zr)&&(r.blendEquation(r.FUNC_ADD),v=zr,E=zr),Lt)switch(H){case ws:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ef:r.blendFunc(r.ONE,r.ONE);break;case tf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case nf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ef:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case tf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case nf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,R=null,N=null,F=null,U.set(0,0,0),z=0,_=H,A=Lt}return}He=He||Ve,Fe=Fe||ae,vt=vt||ve,(Ve!==v||He!==E)&&(r.blendEquationSeparate(ye[Ve],ye[He]),v=Ve,E=He),(ae!==P||ve!==R||Fe!==N||vt!==F)&&(r.blendFuncSeparate(we[ae],we[ve],we[Fe],we[vt]),P=ae,R=ve,N=Fe,F=vt),(zt.equals(U)===!1||Wt!==z)&&(r.blendColor(zt.r,zt.g,zt.b,Wt),U.copy(zt),z=Wt),_=H,A=!1}function Ze(H,Ve){H.side===Ni?rt(r.CULL_FACE):Ce(r.CULL_FACE);let ae=H.side===In;Ve&&(ae=!ae),be(ae),H.blending===ws&&H.transparent===!1?k(fr):k(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);const ve=H.stencilWrite;o.setTest(ve),ve&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ce(r.SAMPLE_ALPHA_TO_COVERAGE):rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function be(H){w!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),w=H)}function Xe(H){H!==Xg?(Ce(r.CULL_FACE),H!==B&&(H===Qh?r.cullFace(r.BACK):H===qg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):rt(r.CULL_FACE),B=H}function Pe(H){H!==J&&(ne&&r.lineWidth(H),J=H)}function xe(H,Ve,ae){H?(Ce(r.POLYGON_OFFSET_FILL),($!==Ve||re!==ae)&&(r.polygonOffset(Ve,ae),$=Ve,re=ae)):rt(r.POLYGON_OFFSET_FILL)}function qe(H){H?Ce(r.SCISSOR_TEST):rt(r.SCISSOR_TEST)}function O(H){H===void 0&&(H=r.TEXTURE0+le-1),Ae!==H&&(r.activeTexture(H),Ae=H)}function C(H,Ve,ae){ae===void 0&&(Ae===null?ae=r.TEXTURE0+le-1:ae=Ae);let ve=Le[ae];ve===void 0&&(ve={type:void 0,texture:void 0},Le[ae]=ve),(ve.type!==H||ve.texture!==Ve)&&(Ae!==ae&&(r.activeTexture(ae),Ae=ae),r.bindTexture(H,Ve||Ke[H]),ve.type=H,ve.texture=Ve)}function W(){const H=Le[Ae];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function de(){try{r.compressedTexImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{r.compressedTexImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{r.texSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{r.texSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{r.texStorage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{r.texStorage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{r.texImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{r.texImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(H){Et.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function $e(H){he.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),he.copy(H))}function bt(H,Ve){let ae=h.get(Ve);ae===void 0&&(ae=new WeakMap,h.set(Ve,ae));let ve=ae.get(H);ve===void 0&&(ve=r.getUniformBlockIndex(Ve,H.name),ae.set(H,ve))}function _t(H,Ve){const ve=h.get(Ve).get(H);l.get(Ve)!==ve&&(r.uniformBlockBinding(Ve,ve,H.__bindingPointIndex),l.set(Ve,ve))}function Nt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},Ae=null,Le={},p={},m=new WeakMap,g=[],S=null,x=!1,_=null,v=null,P=null,R=null,E=null,N=null,F=null,U=new Tt(0,0,0),z=0,A=!1,w=null,B=null,J=null,$=null,re=null,Et.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ce,disable:rt,bindFramebuffer:mt,drawBuffers:ut,useProgram:wt,setBlending:k,setMaterial:Ze,setFlipSided:be,setCullFace:Xe,setLineWidth:Pe,setPolygonOffset:xe,setScissorTest:qe,activeTexture:O,bindTexture:C,unbindTexture:W,compressedTexImage2D:de,compressedTexImage3D:Me,texImage2D:Ge,texImage3D:lt,updateUBOMapping:bt,uniformBlockBinding:_t,texStorage2D:St,texStorage3D:Te,texSubImage2D:fe,texSubImage3D:Je,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ye,scissor:ct,viewport:$e,reset:Nt}}function Jf(r,e,t,n){const i=YM(n);switch(t){case Gd:return r*e;case Hd:return r*e;case Wd:return r*e*2;case Xd:return r*e/i.components*i.byteLength;case Fu:return r*e/i.components*i.byteLength;case qd:return r*e*2/i.components*i.byteLength;case Bu:return r*e*2/i.components*i.byteLength;case Vd:return r*e*3/i.components*i.byteLength;case di:return r*e*4/i.components*i.byteLength;case ku:return r*e*4/i.components*i.byteLength;case Uo:case Oo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case No:case Fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(r,16)*Math.max(e,8)/4;case Hc:case Xc:return Math.max(r,8)*Math.max(e,8)/2;case Yc:case Kc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ou:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Bo:case uu:case hu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Yd:case fu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case du:case pu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YM(r){switch(r){case zi:case Bd:return{byteLength:1,components:1};case Ma:case kd:case Oa:return{byteLength:2,components:1};case Ou:case Nu:return{byteLength:2,components:4};case $r:case Uu:case Fi:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function KM(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ie,f=new WeakMap;let p;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(O,C){return g?new OffscreenCanvas(O,C):Xo("canvas")}function x(O,C,W){let de=1;const Me=qe(O);if((Me.width>W||Me.height>W)&&(de=W/Math.max(Me.width,Me.height)),de<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const fe=Math.floor(de*Me.width),Je=Math.floor(de*Me.height);p===void 0&&(p=S(fe,Je));const ke=C?S(fe,Je):p;return ke.width=fe,ke.height=Je,ke.getContext("2d").drawImage(O,0,0,fe,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+fe+"x"+Je+")."),ke}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),O;return O}function _(O){return O.generateMipmaps}function v(O){r.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function R(O,C,W,de,Me=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe=C;if(C===r.RED&&(W===r.FLOAT&&(fe=r.R32F),W===r.HALF_FLOAT&&(fe=r.R16F),W===r.UNSIGNED_BYTE&&(fe=r.R8)),C===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.R8UI),W===r.UNSIGNED_SHORT&&(fe=r.R16UI),W===r.UNSIGNED_INT&&(fe=r.R32UI),W===r.BYTE&&(fe=r.R8I),W===r.SHORT&&(fe=r.R16I),W===r.INT&&(fe=r.R32I)),C===r.RG&&(W===r.FLOAT&&(fe=r.RG32F),W===r.HALF_FLOAT&&(fe=r.RG16F),W===r.UNSIGNED_BYTE&&(fe=r.RG8)),C===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RG8UI),W===r.UNSIGNED_SHORT&&(fe=r.RG16UI),W===r.UNSIGNED_INT&&(fe=r.RG32UI),W===r.BYTE&&(fe=r.RG8I),W===r.SHORT&&(fe=r.RG16I),W===r.INT&&(fe=r.RG32I)),C===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RGB8UI),W===r.UNSIGNED_SHORT&&(fe=r.RGB16UI),W===r.UNSIGNED_INT&&(fe=r.RGB32UI),W===r.BYTE&&(fe=r.RGB8I),W===r.SHORT&&(fe=r.RGB16I),W===r.INT&&(fe=r.RGB32I)),C===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(fe=r.RGBA16UI),W===r.UNSIGNED_INT&&(fe=r.RGBA32UI),W===r.BYTE&&(fe=r.RGBA8I),W===r.SHORT&&(fe=r.RGBA16I),W===r.INT&&(fe=r.RGBA32I)),C===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(fe=r.RGB9_E5),C===r.RGBA){const Je=Me?il:Ut.getTransfer(de);W===r.FLOAT&&(fe=r.RGBA32F),W===r.HALF_FLOAT&&(fe=r.RGBA16F),W===r.UNSIGNED_BYTE&&(fe=Je===Ft?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(fe=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(fe=r.RGB5_A1)}return(fe===r.R16F||fe===r.R32F||fe===r.RG16F||fe===r.RG32F||fe===r.RGBA16F||fe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(O,C){let W;return O?C===null||C===$r||C===Us?W=r.DEPTH24_STENCIL8:C===Fi?W=r.DEPTH32F_STENCIL8:C===Ma&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$r||C===Us?W=r.DEPTH_COMPONENT24:C===Fi?W=r.DEPTH_COMPONENT32F:C===Ma&&(W=r.DEPTH_COMPONENT16),W}function N(O,C){return _(O)===!0||O.isFramebufferTexture&&O.minFilter!==pi&&O.minFilter!==fi?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function F(O){const C=O.target;C.removeEventListener("dispose",F),z(C),C.isVideoTexture&&f.delete(C)}function U(O){const C=O.target;C.removeEventListener("dispose",U),w(C)}function z(O){const C=n.get(O);if(C.__webglInit===void 0)return;const W=O.source,de=m.get(W);if(de){const Me=de[C.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&A(O),Object.keys(de).length===0&&m.delete(W)}n.remove(O)}function A(O){const C=n.get(O);r.deleteTexture(C.__webglTexture);const W=O.source,de=m.get(W);delete de[C.__cacheKey],a.memory.textures--}function w(O){const C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(C.__webglFramebuffer[de]))for(let Me=0;Me<C.__webglFramebuffer[de].length;Me++)r.deleteFramebuffer(C.__webglFramebuffer[de][Me]);else r.deleteFramebuffer(C.__webglFramebuffer[de]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[de])}else{if(Array.isArray(C.__webglFramebuffer))for(let de=0;de<C.__webglFramebuffer.length;de++)r.deleteFramebuffer(C.__webglFramebuffer[de]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let de=0;de<C.__webglColorRenderbuffer.length;de++)C.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[de]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=O.textures;for(let de=0,Me=W.length;de<Me;de++){const fe=n.get(W[de]);fe.__webglTexture&&(r.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(W[de])}n.remove(O)}let B=0;function J(){B=0}function $(){const O=B;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),B+=1,O}function re(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function le(O,C){const W=n.get(O);if(O.isVideoTexture&&Pe(O),O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){const de=O.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(W,O,C);return}}t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+C)}function ne(O,C){const W=n.get(O);if(O.version>0&&W.__version!==O.version){he(W,O,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+C)}function ue(O,C){const W=n.get(O);if(O.version>0&&W.__version!==O.version){he(W,O,C);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+C)}function Q(O,C){const W=n.get(O);if(O.version>0&&W.__version!==O.version){Se(W,O,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+C)}const Ae={[Gc]:r.REPEAT,[Hr]:r.CLAMP_TO_EDGE,[Vc]:r.MIRRORED_REPEAT},Le={[pi]:r.NEAREST,[xv]:r.NEAREST_MIPMAP_NEAREST,[oo]:r.NEAREST_MIPMAP_LINEAR,[fi]:r.LINEAR,[Gl]:r.LINEAR_MIPMAP_NEAREST,[or]:r.LINEAR_MIPMAP_LINEAR},We={[Ev]:r.NEVER,[Pv]:r.ALWAYS,[wv]:r.LESS,[$d]:r.LEQUAL,[Tv]:r.EQUAL,[Rv]:r.GEQUAL,[Av]:r.GREATER,[Cv]:r.NOTEQUAL};function ot(O,C){if(C.type===Fi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===fi||C.magFilter===Gl||C.magFilter===oo||C.magFilter===or||C.minFilter===fi||C.minFilter===Gl||C.minFilter===oo||C.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,Ae[C.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,Ae[C.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,Ae[C.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,Le[C.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,Le[C.minFilter]),C.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,We[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===pi||C.minFilter!==oo&&C.minFilter!==or||C.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(O,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Et(O,C){let W=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",F));const de=C.source;let Me=m.get(de);Me===void 0&&(Me={},m.set(de,Me));const fe=re(C);if(fe!==O.__cacheKey){Me[fe]===void 0&&(Me[fe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Me[fe].usedTimes++;const Je=Me[O.__cacheKey];Je!==void 0&&(Me[O.__cacheKey].usedTimes--,Je.usedTimes===0&&A(C)),O.__cacheKey=fe,O.__webglTexture=Me[fe].texture}return W}function he(O,C,W){let de=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(de=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(de=r.TEXTURE_3D);const Me=Et(O,C),fe=C.source;t.bindTexture(de,O.__webglTexture,r.TEXTURE0+W);const Je=n.get(fe);if(fe.version!==Je.__version||Me===!0){t.activeTexture(r.TEXTURE0+W);const ke=Ut.getPrimaries(Ut.workingColorSpace),Ye=C.colorSpace===ar?null:Ut.getPrimaries(C.colorSpace),St=C.colorSpace===ar||ke===Ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Te=x(C.image,!1,i.maxTextureSize);Te=xe(C,Te);const Ge=s.convert(C.format,C.colorSpace),lt=s.convert(C.type);let ct=R(C.internalFormat,Ge,lt,C.colorSpace,C.isVideoTexture);ot(de,C);let $e;const bt=C.mipmaps,_t=C.isVideoTexture!==!0,Nt=Je.__version===void 0||Me===!0,H=fe.dataReady,Ve=N(C,Te);if(C.isDepthTexture)ct=E(C.format===Os,C.type),Nt&&(_t?t.texStorage2D(r.TEXTURE_2D,1,ct,Te.width,Te.height):t.texImage2D(r.TEXTURE_2D,0,ct,Te.width,Te.height,0,Ge,lt,null));else if(C.isDataTexture)if(bt.length>0){_t&&Nt&&t.texStorage2D(r.TEXTURE_2D,Ve,ct,bt[0].width,bt[0].height);for(let ae=0,ve=bt.length;ae<ve;ae++)$e=bt[ae],_t?H&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,$e.width,$e.height,Ge,lt,$e.data):t.texImage2D(r.TEXTURE_2D,ae,ct,$e.width,$e.height,0,Ge,lt,$e.data);C.generateMipmaps=!1}else _t?(Nt&&t.texStorage2D(r.TEXTURE_2D,Ve,ct,Te.width,Te.height),H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te.width,Te.height,Ge,lt,Te.data)):t.texImage2D(r.TEXTURE_2D,0,ct,Te.width,Te.height,0,Ge,lt,Te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_t&&Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ve,ct,bt[0].width,bt[0].height,Te.depth);for(let ae=0,ve=bt.length;ae<ve;ae++)if($e=bt[ae],C.format!==di)if(Ge!==null)if(_t){if(H)if(C.layerUpdates.size>0){const He=Jf($e.width,$e.height,C.format,C.type);for(const Fe of C.layerUpdates){const vt=$e.data.subarray(Fe*He/$e.data.BYTES_PER_ELEMENT,(Fe+1)*He/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Fe,$e.width,$e.height,1,Ge,vt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,$e.width,$e.height,Te.depth,Ge,$e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,ct,$e.width,$e.height,Te.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?H&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,$e.width,$e.height,Te.depth,Ge,lt,$e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,ct,$e.width,$e.height,Te.depth,0,Ge,lt,$e.data)}else{_t&&Nt&&t.texStorage2D(r.TEXTURE_2D,Ve,ct,bt[0].width,bt[0].height);for(let ae=0,ve=bt.length;ae<ve;ae++)$e=bt[ae],C.format!==di?Ge!==null?_t?H&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,$e.width,$e.height,Ge,$e.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,ct,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?H&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,$e.width,$e.height,Ge,lt,$e.data):t.texImage2D(r.TEXTURE_2D,ae,ct,$e.width,$e.height,0,Ge,lt,$e.data)}else if(C.isDataArrayTexture)if(_t){if(Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ve,ct,Te.width,Te.height,Te.depth),H)if(C.layerUpdates.size>0){const ae=Jf(Te.width,Te.height,C.format,C.type);for(const ve of C.layerUpdates){const He=Te.data.subarray(ve*ae/Te.data.BYTES_PER_ELEMENT,(ve+1)*ae/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ve,Te.width,Te.height,1,Ge,lt,He)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ge,lt,Te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ct,Te.width,Te.height,Te.depth,0,Ge,lt,Te.data);else if(C.isData3DTexture)_t?(Nt&&t.texStorage3D(r.TEXTURE_3D,Ve,ct,Te.width,Te.height,Te.depth),H&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ge,lt,Te.data)):t.texImage3D(r.TEXTURE_3D,0,ct,Te.width,Te.height,Te.depth,0,Ge,lt,Te.data);else if(C.isFramebufferTexture){if(Nt)if(_t)t.texStorage2D(r.TEXTURE_2D,Ve,ct,Te.width,Te.height);else{let ae=Te.width,ve=Te.height;for(let He=0;He<Ve;He++)t.texImage2D(r.TEXTURE_2D,He,ct,ae,ve,0,Ge,lt,null),ae>>=1,ve>>=1}}else if(bt.length>0){if(_t&&Nt){const ae=qe(bt[0]);t.texStorage2D(r.TEXTURE_2D,Ve,ct,ae.width,ae.height)}for(let ae=0,ve=bt.length;ae<ve;ae++)$e=bt[ae],_t?H&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Ge,lt,$e):t.texImage2D(r.TEXTURE_2D,ae,ct,Ge,lt,$e);C.generateMipmaps=!1}else if(_t){if(Nt){const ae=qe(Te);t.texStorage2D(r.TEXTURE_2D,Ve,ct,ae.width,ae.height)}H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ge,lt,Te)}else t.texImage2D(r.TEXTURE_2D,0,ct,Ge,lt,Te);_(C)&&v(de),Je.__version=fe.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Se(O,C,W){if(C.image.length!==6)return;const de=Et(O,C),Me=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+W);const fe=n.get(Me);if(Me.version!==fe.__version||de===!0){t.activeTexture(r.TEXTURE0+W);const Je=Ut.getPrimaries(Ut.workingColorSpace),ke=C.colorSpace===ar?null:Ut.getPrimaries(C.colorSpace),Ye=C.colorSpace===ar||Je===ke?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);const St=C.isCompressedTexture||C.image[0].isCompressedTexture,Te=C.image[0]&&C.image[0].isDataTexture,Ge=[];for(let ve=0;ve<6;ve++)!St&&!Te?Ge[ve]=x(C.image[ve],!0,i.maxCubemapSize):Ge[ve]=Te?C.image[ve].image:C.image[ve],Ge[ve]=xe(C,Ge[ve]);const lt=Ge[0],ct=s.convert(C.format,C.colorSpace),$e=s.convert(C.type),bt=R(C.internalFormat,ct,$e,C.colorSpace),_t=C.isVideoTexture!==!0,Nt=fe.__version===void 0||de===!0,H=Me.dataReady;let Ve=N(C,lt);ot(r.TEXTURE_CUBE_MAP,C);let ae;if(St){_t&&Nt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ve,bt,lt.width,lt.height);for(let ve=0;ve<6;ve++){ae=Ge[ve].mipmaps;for(let He=0;He<ae.length;He++){const Fe=ae[He];C.format!==di?ct!==null?_t?H&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,0,0,Fe.width,Fe.height,ct,Fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,bt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,0,0,Fe.width,Fe.height,ct,$e,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,bt,Fe.width,Fe.height,0,ct,$e,Fe.data)}}}else{if(ae=C.mipmaps,_t&&Nt){ae.length>0&&Ve++;const ve=qe(Ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ve,bt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Te){_t?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ge[ve].width,Ge[ve].height,ct,$e,Ge[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,bt,Ge[ve].width,Ge[ve].height,0,ct,$e,Ge[ve].data);for(let He=0;He<ae.length;He++){const vt=ae[He].image[ve].image;_t?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,0,0,vt.width,vt.height,ct,$e,vt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,bt,vt.width,vt.height,0,ct,$e,vt.data)}}else{_t?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ct,$e,Ge[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,bt,ct,$e,Ge[ve]);for(let He=0;He<ae.length;He++){const Fe=ae[He];_t?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,0,0,ct,$e,Fe.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,bt,ct,$e,Fe.image[ve])}}}_(C)&&v(r.TEXTURE_CUBE_MAP),fe.__version=Me.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Ke(O,C,W,de,Me,fe){const Je=s.convert(W.format,W.colorSpace),ke=s.convert(W.type),Ye=R(W.internalFormat,Je,ke,W.colorSpace),St=n.get(C),Te=n.get(W);if(Te.__renderTarget=C,!St.__hasExternalTextures){const Ge=Math.max(1,C.width>>fe),lt=Math.max(1,C.height>>fe);Me===r.TEXTURE_3D||Me===r.TEXTURE_2D_ARRAY?t.texImage3D(Me,fe,Ye,Ge,lt,C.depth,0,Je,ke,null):t.texImage2D(Me,fe,Ye,Ge,lt,0,Je,ke,null)}t.bindFramebuffer(r.FRAMEBUFFER,O),Xe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Me,Te.__webglTexture,0,be(C)):(Me===r.TEXTURE_2D||Me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,de,Me,Te.__webglTexture,fe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(O,C,W){if(r.bindRenderbuffer(r.RENDERBUFFER,O),C.depthBuffer){const de=C.depthTexture,Me=de&&de.isDepthTexture?de.type:null,fe=E(C.stencilBuffer,Me),Je=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=be(C);Xe(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ke,fe,C.width,C.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,fe,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,fe,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Je,r.RENDERBUFFER,O)}else{const de=C.textures;for(let Me=0;Me<de.length;Me++){const fe=de[Me],Je=s.convert(fe.format,fe.colorSpace),ke=s.convert(fe.type),Ye=R(fe.internalFormat,Je,ke,fe.colorSpace),St=be(C);W&&Xe(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,Ye,C.width,C.height):Xe(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,Ye,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Ye,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function rt(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=n.get(C.depthTexture);de.__renderTarget=C,(!de.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),le(C.depthTexture,0);const Me=de.__webglTexture,fe=be(C);if(C.depthTexture.format===Ts)Xe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0);else if(C.depthTexture.format===Os)Xe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function mt(O){const C=n.get(O),W=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const de=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),de){const Me=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,de.removeEventListener("dispose",Me)};de.addEventListener("dispose",Me),C.__depthDisposeCallback=Me}C.__boundDepthTexture=de}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");rt(C.__webglFramebuffer,O)}else if(W){C.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[de]),C.__webglDepthbuffer[de]===void 0)C.__webglDepthbuffer[de]=r.createRenderbuffer(),Ce(C.__webglDepthbuffer[de],O,!1);else{const Me=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer[de];r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Ce(C.__webglDepthbuffer,O,!1);else{const de=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Me),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(O,C,W){const de=n.get(O);C!==void 0&&Ke(de.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&mt(O)}function wt(O){const C=O.texture,W=n.get(O),de=n.get(C);O.addEventListener("dispose",U);const Me=O.textures,fe=O.isWebGLCubeRenderTarget===!0,Je=Me.length>1;if(Je||(de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture()),de.__version=C.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[ke]=[];for(let Ye=0;Ye<C.mipmaps.length;Ye++)W.__webglFramebuffer[ke][Ye]=r.createFramebuffer()}else W.__webglFramebuffer[ke]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let ke=0;ke<C.mipmaps.length;ke++)W.__webglFramebuffer[ke]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Je)for(let ke=0,Ye=Me.length;ke<Ye;ke++){const St=n.get(Me[ke]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),a.memory.textures++)}if(O.samples>0&&Xe(O)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ke=0;ke<Me.length;ke++){const Ye=Me[ke];W.__webglColorRenderbuffer[ke]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[ke]);const St=s.convert(Ye.format,Ye.colorSpace),Te=s.convert(Ye.type),Ge=R(Ye.internalFormat,St,Te,Ye.colorSpace,O.isXRRenderTarget===!0),lt=be(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,Ge,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.RENDERBUFFER,W.__webglColorRenderbuffer[ke])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Ce(W.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(fe){t.bindTexture(r.TEXTURE_CUBE_MAP,de.__webglTexture),ot(r.TEXTURE_CUBE_MAP,C);for(let ke=0;ke<6;ke++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ye=0;Ye<C.mipmaps.length;Ye++)Ke(W.__webglFramebuffer[ke][Ye],O,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ye);else Ke(W.__webglFramebuffer[ke],O,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);_(C)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let ke=0,Ye=Me.length;ke<Ye;ke++){const St=Me[ke],Te=n.get(St);t.bindTexture(r.TEXTURE_2D,Te.__webglTexture),ot(r.TEXTURE_2D,St),Ke(W.__webglFramebuffer,O,St,r.COLOR_ATTACHMENT0+ke,r.TEXTURE_2D,0),_(St)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let ke=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ke=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ke,de.__webglTexture),ot(ke,C),C.mipmaps&&C.mipmaps.length>0)for(let Ye=0;Ye<C.mipmaps.length;Ye++)Ke(W.__webglFramebuffer[Ye],O,C,r.COLOR_ATTACHMENT0,ke,Ye);else Ke(W.__webglFramebuffer,O,C,r.COLOR_ATTACHMENT0,ke,0);_(C)&&v(ke),t.unbindTexture()}O.depthBuffer&&mt(O)}function ye(O){const C=O.textures;for(let W=0,de=C.length;W<de;W++){const Me=C[W];if(_(Me)){const fe=P(O),Je=n.get(Me).__webglTexture;t.bindTexture(fe,Je),v(fe),t.unbindTexture()}}}const we=[],k=[];function Ze(O){if(O.samples>0){if(Xe(O)===!1){const C=O.textures,W=O.width,de=O.height;let Me=r.COLOR_BUFFER_BIT;const fe=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Je=n.get(O),ke=C.length>1;if(ke)for(let Ye=0;Ye<C.length;Ye++)t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ye=0;Ye<C.length;Ye++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Me|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Me|=r.STENCIL_BUFFER_BIT)),ke){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Ye]);const St=n.get(C[Ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,St,0)}r.blitFramebuffer(0,0,W,de,0,0,W,de,Me,r.NEAREST),l===!0&&(we.length=0,k.length=0,we.push(r.COLOR_ATTACHMENT0+Ye),O.depthBuffer&&O.resolveDepthBuffer===!1&&(we.push(fe),k.push(fe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,k)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ke)for(let Ye=0;Ye<C.length;Ye++){t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Ye]);const St=n.get(C[Ye]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.TEXTURE_2D,St,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const C=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function be(O){return Math.min(i.maxSamples,O.samples)}function Xe(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pe(O){const C=a.render.frame;f.get(O)!==C&&(f.set(O,C),O.update())}function xe(O,C){const W=O.colorSpace,de=O.format,Me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||W!==Vs&&W!==ar&&(Ut.getTransfer(W)===Ft?(de!==di||Me!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.setTexture2D=le,this.setTexture2DArray=ne,this.setTexture3D=ue,this.setTextureCube=Q,this.rebindTextures=ut,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=Xe}function $M(r,e){function t(n,i=ar){let s;const a=Ut.getTransfer(i);if(n===zi)return r.UNSIGNED_BYTE;if(n===Ou)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Nu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===zd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return r.BYTE;if(n===kd)return r.SHORT;if(n===Ma)return r.UNSIGNED_SHORT;if(n===Uu)return r.INT;if(n===$r)return r.UNSIGNED_INT;if(n===Fi)return r.FLOAT;if(n===Oa)return r.HALF_FLOAT;if(n===Gd)return r.ALPHA;if(n===Vd)return r.RGB;if(n===di)return r.RGBA;if(n===Hd)return r.LUMINANCE;if(n===Wd)return r.LUMINANCE_ALPHA;if(n===Ts)return r.DEPTH_COMPONENT;if(n===Os)return r.DEPTH_STENCIL;if(n===Xd)return r.RED;if(n===Fu)return r.RED_INTEGER;if(n===qd)return r.RG;if(n===Bu)return r.RG_INTEGER;if(n===ku)return r.RGBA_INTEGER;if(n===Uo||n===Oo||n===No||n===Fo)if(a===Ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Wc||n===Xc||n===qc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Kc||n===$c)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yc||n===Kc)return a===Ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$c)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Zc||n===Jc||n===Qc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===au||n===ou||n===lu||n===cu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ru)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===su)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===au)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ou)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===uu||n===hu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Bo)return a===Ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yd||n===fu||n===du||n===pu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Bo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class jM extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class lr extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZM={type:"move"};class pc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,n),v=this._getHandJoint(h,x);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}const f=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=f.position.distanceTo(p.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZM)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QM=`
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

}`;class eS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Cn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _r({vertexShader:JM,fragmentShader:QM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new rl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tS extends Hs{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,p=null,m=null,g=null,S=null;const x=new eS,_=t.getContextAttributes();let v=null,P=null;const R=[],E=[],N=new Ie;let F=null;const U=new Hn;U.viewport=new kt;const z=new Hn;z.viewport=new kt;const A=[U,z],w=new jM;let B=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Se=R[he];return Se===void 0&&(Se=new pc,R[he]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(he){let Se=R[he];return Se===void 0&&(Se=new pc,R[he]=Se),Se.getGripSpace()},this.getHand=function(he){let Se=R[he];return Se===void 0&&(Se=new pc,R[he]=Se),Se.getHandSpace()};function $(he){const Se=E.indexOf(he.inputSource);if(Se===-1)return;const Ke=R[Se];Ke!==void 0&&(Ke.update(he.inputSource,he.frame,h||a),Ke.dispatchEvent({type:he.type,data:he.inputSource}))}function re(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",re),i.removeEventListener("inputsourceschange",le);for(let he=0;he<R.length;he++){const Se=E[he];Se!==null&&(E[he]=null,R[he].disconnect(Se))}B=null,J=null,x.reset(),e.setRenderTarget(v),g=null,m=null,p=null,i=null,P=null,Et.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){s=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(he){h=he},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p},this.getFrame=function(){return S},this.getSession=function(){return i},this.setSession=async function(he){if(i=he,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",re),i.addEventListener("inputsourceschange",le),_.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(N),i.renderState.layers===void 0){const Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),P=new jr(g.framebufferWidth,g.framebufferHeight,{format:di,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Se=null,Ke=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?Os:Ts,Ke=_.stencil?Us:$r);const rt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};p=new XRWebGLBinding(i,t),m=p.createProjectionLayer(rt),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),P=new jr(m.textureWidth,m.textureHeight,{format:di,type:zi,depthTexture:new cp(m.textureWidth,m.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function le(he){for(let Se=0;Se<he.removed.length;Se++){const Ke=he.removed[Se],Ce=E.indexOf(Ke);Ce>=0&&(E[Ce]=null,R[Ce].disconnect(Ke))}for(let Se=0;Se<he.added.length;Se++){const Ke=he.added[Se];let Ce=E.indexOf(Ke);if(Ce===-1){for(let mt=0;mt<R.length;mt++)if(mt>=E.length){E.push(Ke),Ce=mt;break}else if(E[mt]===null){E[mt]=Ke,Ce=mt;break}if(Ce===-1)break}const rt=R[Ce];rt&&rt.connect(Ke)}}const ne=new V,ue=new V;function Q(he,Se,Ke){ne.setFromMatrixPosition(Se.matrixWorld),ue.setFromMatrixPosition(Ke.matrixWorld);const Ce=ne.distanceTo(ue),rt=Se.projectionMatrix.elements,mt=Ke.projectionMatrix.elements,ut=rt[14]/(rt[10]-1),wt=rt[14]/(rt[10]+1),ye=(rt[9]+1)/rt[5],we=(rt[9]-1)/rt[5],k=(rt[8]-1)/rt[0],Ze=(mt[8]+1)/mt[0],be=ut*k,Xe=ut*Ze,Pe=Ce/(-k+Ze),xe=Pe*-k;if(Se.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(xe),he.translateZ(Pe),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),rt[10]===-1)he.projectionMatrix.copy(Se.projectionMatrix),he.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const qe=ut+Pe,O=wt+Pe,C=be-xe,W=Xe+(Ce-xe),de=ye*wt/O*qe,Me=we*wt/O*qe;he.projectionMatrix.makePerspective(C,W,de,Me,qe,O),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function Ae(he,Se){Se===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Se.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(i===null)return;let Se=he.near,Ke=he.far;x.texture!==null&&(x.depthNear>0&&(Se=x.depthNear),x.depthFar>0&&(Ke=x.depthFar)),w.near=z.near=U.near=Se,w.far=z.far=U.far=Ke,(B!==w.near||J!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,J=w.far),U.layers.mask=he.layers.mask|2,z.layers.mask=he.layers.mask|4,w.layers.mask=U.layers.mask|z.layers.mask;const Ce=he.parent,rt=w.cameras;Ae(w,Ce);for(let mt=0;mt<rt.length;mt++)Ae(rt[mt],Ce);rt.length===2?Q(w,U,z):w.projectionMatrix.copy(U.projectionMatrix),Le(he,w,Ce)};function Le(he,Se,Ke){Ke===null?he.matrix.copy(Se.matrixWorld):(he.matrix.copy(Ke.matrixWorld),he.matrix.invert(),he.matrix.multiply(Se.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Se.projectionMatrix),he.projectionMatrixInverse.copy(Se.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Sa*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&g===null))return l},this.setFoveation=function(he){l=he,m!==null&&(m.fixedFoveation=he),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=he)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let We=null;function ot(he,Se){if(f=Se.getViewerPose(h||a),S=Se,f!==null){const Ke=f.views;g!==null&&(e.setRenderTargetFramebuffer(P,g.framebuffer),e.setRenderTarget(P));let Ce=!1;Ke.length!==w.cameras.length&&(w.cameras.length=0,Ce=!0);for(let mt=0;mt<Ke.length;mt++){const ut=Ke[mt];let wt=null;if(g!==null)wt=g.getViewport(ut);else{const we=p.getViewSubImage(m,ut);wt=we.viewport,mt===0&&(e.setRenderTargetTextures(P,we.colorTexture,m.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(P))}let ye=A[mt];ye===void 0&&(ye=new Hn,ye.layers.enable(mt),ye.viewport=new kt,A[mt]=ye),ye.matrix.fromArray(ut.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ut.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(wt.x,wt.y,wt.width,wt.height),mt===0&&(w.matrix.copy(ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ce===!0&&w.cameras.push(ye)}const rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const mt=p.getDepthInformation(Ke[0]);mt&&mt.isValid&&mt.texture&&x.init(e,mt,i.renderState)}}for(let Ke=0;Ke<R.length;Ke++){const Ce=E[Ke],rt=R[Ke];Ce!==null&&rt!==void 0&&rt.update(Ce,Se,h||a)}We&&We(he,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),S=null}const Et=new op;Et.setAnimationLoop(ot),this.setAnimationLoop=function(he){We=he},this.dispose=function(){}}}const Ur=new vi,nS=new Ht;function iS(r,e){function t(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function n(_,v){v.color.getRGB(_.fogColor.value,rp(r)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function i(_,v,P,R,E){v.isMeshBasicMaterial||v.isMeshLambertMaterial?s(_,v):v.isMeshToonMaterial?(s(_,v),p(_,v)):v.isMeshPhongMaterial?(s(_,v),f(_,v)):v.isMeshStandardMaterial?(s(_,v),m(_,v),v.isMeshPhysicalMaterial&&g(_,v,E)):v.isMeshMatcapMaterial?(s(_,v),S(_,v)):v.isMeshDepthMaterial?s(_,v):v.isMeshDistanceMaterial?(s(_,v),x(_,v)):v.isMeshNormalMaterial?s(_,v):v.isLineBasicMaterial?(a(_,v),v.isLineDashedMaterial&&o(_,v)):v.isPointsMaterial?l(_,v,P,R):v.isSpriteMaterial?h(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,t(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===In&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,t(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===In&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,t(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,t(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);const P=e.get(v),R=P.envMap,E=P.envMapRotation;R&&(_.envMap.value=R,Ur.copy(E),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),_.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(Ur)),_.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,_.aoMapTransform))}function a(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform))}function o(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function l(_,v,P,R){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*P,_.scale.value=R*.5,v.map&&(_.map.value=v.map,t(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function h(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function f(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function p(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function m(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function g(_,v,P){_.ior.value=v.ior,v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===In&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=P.texture,_.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,v){v.matcap&&(_.matcap.value=v.matcap)}function x(_,v){const P=e.get(v).light;_.referencePosition.value.setFromMatrixPosition(P.matrixWorld),_.nearDistance.value=P.shadow.camera.near,_.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function rS(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,R){const E=R.program;n.uniformBlockBinding(P,E)}function h(P,R){let E=i[P.id];E===void 0&&(S(P),E=f(P),i[P.id]=E,P.addEventListener("dispose",_));const N=R.program;n.updateUBOMapping(P,N);const F=e.render.frame;s[P.id]!==F&&(m(P),s[P.id]=F)}function f(P){const R=p();P.__bindingPointIndex=R;const E=r.createBuffer(),N=P.__size,F=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,N,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,R,E),E}function p(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(P){const R=i[P.id],E=P.uniforms,N=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let F=0,U=E.length;F<U;F++){const z=Array.isArray(E[F])?E[F]:[E[F]];for(let A=0,w=z.length;A<w;A++){const B=z[A];if(g(B,F,A,N)===!0){const J=B.__offset,$=Array.isArray(B.value)?B.value:[B.value];let re=0;for(let le=0;le<$.length;le++){const ne=$[le],ue=x(ne);typeof ne=="number"||typeof ne=="boolean"?(B.__data[0]=ne,r.bufferSubData(r.UNIFORM_BUFFER,J+re,B.__data)):ne.isMatrix3?(B.__data[0]=ne.elements[0],B.__data[1]=ne.elements[1],B.__data[2]=ne.elements[2],B.__data[3]=0,B.__data[4]=ne.elements[3],B.__data[5]=ne.elements[4],B.__data[6]=ne.elements[5],B.__data[7]=0,B.__data[8]=ne.elements[6],B.__data[9]=ne.elements[7],B.__data[10]=ne.elements[8],B.__data[11]=0):(ne.toArray(B.__data,re),re+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,J,B.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(P,R,E,N){const F=P.value,U=R+"_"+E;if(N[U]===void 0)return typeof F=="number"||typeof F=="boolean"?N[U]=F:N[U]=F.clone(),!0;{const z=N[U];if(typeof F=="number"||typeof F=="boolean"){if(z!==F)return N[U]=F,!0}else if(z.equals(F)===!1)return z.copy(F),!0}return!1}function S(P){const R=P.uniforms;let E=0;const N=16;for(let U=0,z=R.length;U<z;U++){const A=Array.isArray(R[U])?R[U]:[R[U]];for(let w=0,B=A.length;w<B;w++){const J=A[w],$=Array.isArray(J.value)?J.value:[J.value];for(let re=0,le=$.length;re<le;re++){const ne=$[re],ue=x(ne),Q=E%N,Ae=Q%ue.boundary,Le=Q+Ae;E+=Ae,Le!==0&&N-Le<ue.storage&&(E+=N-Le),J.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=E,E+=ue.storage}}}const F=E%N;return F>0&&(E+=N-F),P.__size=E,P.__cache={},this}function x(P){const R={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(R.boundary=4,R.storage=4):P.isVector2?(R.boundary=8,R.storage=8):P.isVector3||P.isColor?(R.boundary=16,R.storage=12):P.isVector4?(R.boundary=16,R.storage=16):P.isMatrix3?(R.boundary=48,R.storage=48):P.isMatrix4?(R.boundary=64,R.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),R}function _(P){const R=P.target;R.removeEventListener("dispose",_);const E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),r.deleteBuffer(i[R.id]),delete i[R.id],delete s[R.id]}function v(){for(const P in i)r.deleteBuffer(i[P]);a=[],i={},s={}}return{bind:l,update:h,dispose:v}}class sS{constructor(e={}){const{canvas:t=Yv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const S=new Uint32Array(4),x=new Int32Array(4);let _=null,v=null;const P=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=dr,this.toneMappingExposure=1;const E=this;let N=!1,F=0,U=0,z=null,A=-1,w=null;const B=new kt,J=new kt;let $=null;const re=new Tt(0);let le=0,ne=t.width,ue=t.height,Q=1,Ae=null,Le=null;const We=new kt(0,0,ne,ue),ot=new kt(0,0,ne,ue);let Et=!1;const he=new Hu;let Se=!1,Ke=!1;const Ce=new Ht,rt=new Ht,mt=new V,ut=new kt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function we(){return z===null?Q:1}let k=n;function Ze(D,X){return t.getContext(D,X)}try{const D={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Iu}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),k===null){const X="webgl2";if(k=Ze(X,D),k===null)throw Ze(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let be,Xe,Pe,xe,qe,O,C,W,de,Me,fe,Je,ke,Ye,St,Te,Ge,lt,ct,$e,bt,_t,Nt,H;function Ve(){be=new ux(k),be.init(),_t=new $M(k,be),Xe=new rx(k,be,e,_t),Pe=new qM(k,be),Xe.reverseDepthBuffer&&m&&Pe.buffers.depth.setReversed(!0),xe=new dx(k),qe=new DM,O=new KM(k,be,Pe,qe,Xe,_t,xe),C=new ax(E),W=new cx(E),de=new x_(k),Nt=new nx(k,de),Me=new hx(k,de,xe,Nt),fe=new mx(k,Me,de,xe),ct=new px(k,Xe,O),Te=new sx(qe),Je=new PM(E,C,W,be,Xe,Nt,Te),ke=new iS(E,qe),Ye=new IM,St=new kM(be),lt=new tx(E,C,W,Pe,fe,g,l),Ge=new WM(E,fe,Xe),H=new rS(k,xe,Xe,Pe),$e=new ix(k,be,xe),bt=new fx(k,be,xe),xe.programs=Je.programs,E.capabilities=Xe,E.extensions=be,E.properties=qe,E.renderLists=Ye,E.shadowMap=Ge,E.state=Pe,E.info=xe}Ve();const ae=new tS(E,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const D=be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(D){D!==void 0&&(Q=D,this.setSize(ne,ue,!1))},this.getSize=function(D){return D.set(ne,ue)},this.setSize=function(D,X,ee=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=D,ue=X,t.width=Math.floor(D*Q),t.height=Math.floor(X*Q),ee===!0&&(t.style.width=D+"px",t.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(ne*Q,ue*Q).floor()},this.setDrawingBufferSize=function(D,X,ee){ne=D,ue=X,Q=ee,t.width=Math.floor(D*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(We)},this.setViewport=function(D,X,ee,te){D.isVector4?We.set(D.x,D.y,D.z,D.w):We.set(D,X,ee,te),Pe.viewport(B.copy(We).multiplyScalar(Q).round())},this.getScissor=function(D){return D.copy(ot)},this.setScissor=function(D,X,ee,te){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,X,ee,te),Pe.scissor(J.copy(ot).multiplyScalar(Q).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(D){Pe.setScissorTest(Et=D)},this.setOpaqueSort=function(D){Ae=D},this.setTransparentSort=function(D){Le=D},this.getClearColor=function(D){return D.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(D=!0,X=!0,ee=!0){let te=0;if(D){let q=!1;if(z!==null){const Re=z.texture.format;q=Re===ku||Re===Bu||Re===Fu}if(q){const Re=z.texture.type,Ee=Re===zi||Re===$r||Re===Ma||Re===Us||Re===Ou||Re===Nu,Oe=lt.getClearColor(),et=lt.getClearAlpha(),ht=Oe.r,gt=Oe.g,je=Oe.b;Ee?(S[0]=ht,S[1]=gt,S[2]=je,S[3]=et,k.clearBufferuiv(k.COLOR,0,S)):(x[0]=ht,x[1]=gt,x[2]=je,x[3]=et,k.clearBufferiv(k.COLOR,0,x))}else te|=k.COLOR_BUFFER_BIT}X&&(te|=k.DEPTH_BUFFER_BIT),ee&&(te|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Ye.dispose(),St.dispose(),qe.dispose(),C.dispose(),W.dispose(),fe.dispose(),Nt.dispose(),H.dispose(),Je.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qe),ae.removeEventListener("sessionend",Wi),bn.stop()};function ve(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const D=xe.autoReset,X=Ge.enabled,ee=Ge.autoUpdate,te=Ge.needsUpdate,q=Ge.type;Ve(),xe.autoReset=D,Ge.enabled=X,Ge.autoUpdate=ee,Ge.needsUpdate=te,Ge.type=q}function Fe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function vt(D){const X=D.target;X.removeEventListener("dispose",vt),zt(X)}function zt(D){Wt(D),qe.remove(D)}function Wt(D){const X=qe.get(D).programs;X!==void 0&&(X.forEach(function(ee){Je.releaseProgram(ee)}),D.isShaderMaterial&&Je.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,ee,te,q,Re){X===null&&(X=wt);const Ee=q.isMesh&&q.matrixWorld.determinant()<0,Oe=ul(D,X,ee,te,q);Pe.setMaterial(te,Ee);let et=ee.index,ht=1;if(te.wireframe===!0){if(et=Me.getWireframeAttribute(ee),et===void 0)return;ht=2}const gt=ee.drawRange,je=ee.attributes.position;let It=gt.start*ht,Ct=(gt.start+gt.count)*ht;Re!==null&&(It=Math.max(It,Re.start*ht),Ct=Math.min(Ct,(Re.start+Re.count)*ht)),et!==null?(It=Math.max(It,0),Ct=Math.min(Ct,et.count)):je!=null&&(It=Math.max(It,0),Ct=Math.min(Ct,je.count));const Ot=Ct-It;if(Ot<0||Ot===1/0)return;Nt.setup(q,te,Oe,ee,et);let qt,Rt=$e;if(et!==null&&(qt=de.get(et),Rt=bt,Rt.setIndex(qt)),q.isMesh)te.wireframe===!0?(Pe.setLineWidth(te.wireframeLinewidth*we()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(q.isLine){let it=te.linewidth;it===void 0&&(it=1),Pe.setLineWidth(it*we()),q.isLineSegments?Rt.setMode(k.LINES):q.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else q.isPoints?Rt.setMode(k.POINTS):q.isSprite&&Rt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Rt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const it=q._multiDrawStarts,si=q._multiDrawCounts,Mt=q._multiDrawCount,Rn=et?de.get(et).bytesPerElement:1,Pn=qe.get(te).currentProgram.getUniforms();for(let pn=0;pn<Mt;pn++)Pn.setValue(k,"_gl_DrawID",pn),Rt.render(it[pn]/Rn,si[pn])}else if(q.isInstancedMesh)Rt.renderInstances(It,Ot,q.count);else if(ee.isInstancedBufferGeometry){const it=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,si=Math.min(ee.instanceCount,it);Rt.renderInstances(It,Ot,si)}else Rt.render(It,Ot)};function Lt(D,X,ee){D.transparent===!0&&D.side===Ni&&D.forceSinglePass===!1?(D.side=In,D.needsUpdate=!0,qi(D,X,ee),D.side=vr,D.needsUpdate=!0,qi(D,X,ee),D.side=Ni):qi(D,X,ee)}this.compile=function(D,X,ee=null){ee===null&&(ee=D),v=St.get(ee),v.init(X),R.push(v),ee.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),D!==ee&&D.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const te=new Set;return D.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Re=q.material;if(Re)if(Array.isArray(Re))for(let Ee=0;Ee<Re.length;Ee++){const Oe=Re[Ee];Lt(Oe,ee,q),te.add(Oe)}else Lt(Re,ee,q),te.add(Re)}),R.pop(),v=null,te},this.compileAsync=function(D,X,ee=null){const te=this.compile(D,X,ee);return new Promise(q=>{function Re(){if(te.forEach(function(Ee){qe.get(Ee).currentProgram.isReady()&&te.delete(Ee)}),te.size===0){q(D);return}setTimeout(Re,10)}be.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Sn=null;function nn(D){Sn&&Sn(D)}function Qe(){bn.stop()}function Wi(){bn.start()}const bn=new op;bn.setAnimationLoop(nn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(D){Sn=D,ae.setAnimationLoop(D),D===null?bn.stop():bn.start()},ae.addEventListener("sessionstart",Qe),ae.addEventListener("sessionend",Wi),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(X),X=ae.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,X,z),v=St.get(D,R.length),v.init(X),R.push(v),rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),he.setFromProjectionMatrix(rt),Ke=this.localClippingEnabled,Se=Te.init(this.clippingPlanes,Ke),_=Ye.get(D,P.length),_.init(),P.push(_),ae.enabled===!0&&ae.isPresenting===!0){const Re=E.xr.getDepthSensingMesh();Re!==null&&Xi(Re,X,-1/0,E.sortObjects)}Xi(D,X,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(Ae,Le),ye=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ye&&lt.addToRenderList(_,D),this.info.render.frame++,Se===!0&&Te.beginShadows();const ee=v.state.shadowsArray;Ge.render(ee,D,X),Se===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=_.opaque,q=_.transmissive;if(v.setupLights(),X.isArrayCamera){const Re=X.cameras;if(q.length>0)for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++){const et=Re[Ee];es(te,q,D,et)}ye&&lt.render(D);for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++){const et=Re[Ee];Ue(_,D,et,et.viewport)}}else q.length>0&&es(te,q,D,X),ye&&lt.render(D),Ue(_,D,X);z!==null&&(O.updateMultisampleRenderTarget(z),O.updateRenderTargetMipmap(z)),D.isScene===!0&&D.onAfterRender(E,D,X),Nt.resetDefaultState(),A=-1,w=null,R.pop(),R.length>0?(v=R[R.length-1],Se===!0&&Te.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,P.pop(),P.length>0?_=P[P.length-1]:_=null};function Xi(D,X,ee,te){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)ee=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)v.pushLight(D),D.castShadow&&v.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||he.intersectsSprite(D)){te&&ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(rt);const Ee=fe.update(D),Oe=D.material;Oe.visible&&_.push(D,Ee,Oe,ee,ut.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||he.intersectsObject(D))){const Ee=fe.update(D),Oe=D.material;if(te&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ut.copy(D.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ut.copy(Ee.boundingSphere.center)),ut.applyMatrix4(D.matrixWorld).applyMatrix4(rt)),Array.isArray(Oe)){const et=Ee.groups;for(let ht=0,gt=et.length;ht<gt;ht++){const je=et[ht],It=Oe[je.materialIndex];It&&It.visible&&_.push(D,Ee,It,ee,ut.z,je)}}else Oe.visible&&_.push(D,Ee,Oe,ee,ut.z,null)}}const Re=D.children;for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++)Xi(Re[Ee],X,ee,te)}function Ue(D,X,ee,te){const q=D.opaque,Re=D.transmissive,Ee=D.transparent;v.setupLightsView(ee),Se===!0&&Te.setGlobalState(E.clippingPlanes,ee),te&&Pe.viewport(B.copy(te)),q.length>0&&br(q,X,ee),Re.length>0&&br(Re,X,ee),Ee.length>0&&br(Ee,X,ee),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function es(D,X,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[te.id]===void 0&&(v.state.transmissionRenderTarget[te.id]=new jr(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Oa:zi,minFilter:or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Re=v.state.transmissionRenderTarget[te.id],Ee=te.viewport||B;Re.setSize(Ee.z,Ee.w);const Oe=E.getRenderTarget();E.setRenderTarget(Re),E.getClearColor(re),le=E.getClearAlpha(),le<1&&E.setClearColor(16777215,.5),E.clear(),ye&&lt.render(ee);const et=E.toneMapping;E.toneMapping=dr;const ht=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),v.setupLightsView(te),Se===!0&&Te.setGlobalState(E.clippingPlanes,te),br(D,ee,te),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re),be.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let je=0,It=X.length;je<It;je++){const Ct=X[je],Ot=Ct.object,qt=Ct.geometry,Rt=Ct.material,it=Ct.group;if(Rt.side===Ni&&Ot.layers.test(te.layers)){const si=Rt.side;Rt.side=In,Rt.needsUpdate=!0,qs(Ot,ee,te,qt,Rt,it),Rt.side=si,Rt.needsUpdate=!0,gt=!0}}gt===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re))}E.setRenderTarget(Oe),E.setClearColor(re,le),ht!==void 0&&(te.viewport=ht),E.toneMapping=et}function br(D,X,ee){const te=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Re=D.length;q<Re;q++){const Ee=D[q],Oe=Ee.object,et=Ee.geometry,ht=te===null?Ee.material:te,gt=Ee.group;Oe.layers.test(ee.layers)&&qs(Oe,X,ee,et,ht,gt)}}function qs(D,X,ee,te,q,Re){D.onBeforeRender(E,X,ee,te,q,Re),D.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(E,X,ee,te,D,Re),q.transparent===!0&&q.side===Ni&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,E.renderBufferDirect(ee,X,te,q,D,Re),q.side=vr,q.needsUpdate=!0,E.renderBufferDirect(ee,X,te,q,D,Re),q.side=Ni):E.renderBufferDirect(ee,X,te,q,D,Re),D.onAfterRender(E,X,ee,te,q,Re)}function qi(D,X,ee){X.isScene!==!0&&(X=wt);const te=qe.get(D),q=v.state.lights,Re=v.state.shadowsArray,Ee=q.state.version,Oe=Je.getParameters(D,q.state,Re,X,ee),et=Je.getProgramCacheKey(Oe);let ht=te.programs;te.environment=D.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(D.isMeshStandardMaterial?W:C).get(D.envMap||te.environment),te.envMapRotation=te.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,ht===void 0&&(D.addEventListener("dispose",vt),ht=new Map,te.programs=ht);let gt=ht.get(et);if(gt!==void 0){if(te.currentProgram===gt&&te.lightsStateVersion===Ee)return ts(D,Oe),gt}else Oe.uniforms=Je.getUniforms(D),D.onBeforeCompile(Oe,E),gt=Je.acquireProgram(Oe,et),ht.set(et,gt),te.uniforms=Oe.uniforms;const je=te.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(je.clippingPlanes=Te.uniform),ts(D,Oe),te.needsLights=Yi(D),te.lightsStateVersion=Ee,te.needsLights&&(je.ambientLightColor.value=q.state.ambient,je.lightProbe.value=q.state.probe,je.directionalLights.value=q.state.directional,je.directionalLightShadows.value=q.state.directionalShadow,je.spotLights.value=q.state.spot,je.spotLightShadows.value=q.state.spotShadow,je.rectAreaLights.value=q.state.rectArea,je.ltc_1.value=q.state.rectAreaLTC1,je.ltc_2.value=q.state.rectAreaLTC2,je.pointLights.value=q.state.point,je.pointLightShadows.value=q.state.pointShadow,je.hemisphereLights.value=q.state.hemi,je.directionalShadowMap.value=q.state.directionalShadowMap,je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,je.spotShadowMap.value=q.state.spotShadowMap,je.spotLightMatrix.value=q.state.spotLightMatrix,je.spotLightMap.value=q.state.spotLightMap,je.pointShadowMap.value=q.state.pointShadowMap,je.pointShadowMatrix.value=q.state.pointShadowMatrix),te.currentProgram=gt,te.uniformsList=null,gt}function Ys(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=ko.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function ts(D,X){const ee=qe.get(D);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function ul(D,X,ee,te,q){X.isScene!==!0&&(X=wt),O.resetTextureUnits();const Re=X.fog,Ee=te.isMeshStandardMaterial?X.environment:null,Oe=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Vs,et=(te.isMeshStandardMaterial?W:C).get(te.envMap||Ee),ht=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,gt=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),je=!!ee.morphAttributes.position,It=!!ee.morphAttributes.normal,Ct=!!ee.morphAttributes.color;let Ot=dr;te.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ot=E.toneMapping);const qt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Rt=qt!==void 0?qt.length:0,it=qe.get(te),si=v.state.lights;if(Se===!0&&(Ke===!0||D!==w)){const Qt=D===w&&te.id===A;Te.setState(te,D,Qt)}let Mt=!1;te.version===it.__version?(it.needsLights&&it.lightsStateVersion!==si.state.version||it.outputColorSpace!==Oe||q.isBatchedMesh&&it.batching===!1||!q.isBatchedMesh&&it.batching===!0||q.isBatchedMesh&&it.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&it.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&it.instancing===!1||!q.isInstancedMesh&&it.instancing===!0||q.isSkinnedMesh&&it.skinning===!1||!q.isSkinnedMesh&&it.skinning===!0||q.isInstancedMesh&&it.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&it.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&it.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&it.instancingMorph===!1&&q.morphTexture!==null||it.envMap!==et||te.fog===!0&&it.fog!==Re||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Te.numPlanes||it.numIntersection!==Te.numIntersection)||it.vertexAlphas!==ht||it.vertexTangents!==gt||it.morphTargets!==je||it.morphNormals!==It||it.morphColors!==Ct||it.toneMapping!==Ot||it.morphTargetsCount!==Rt)&&(Mt=!0):(Mt=!0,it.__version=te.version);let Rn=it.currentProgram;Mt===!0&&(Rn=qi(te,X,q));let Pn=!1,pn=!1,wi=!1;const dt=Rn.getUniforms(),Dn=it.uniforms;if(Pe.useProgram(Rn.program)&&(Pn=!0,pn=!0,wi=!0),te.id!==A&&(A=te.id,pn=!0),Pn||w!==D){Pe.buffers.depth.getReversed()?(Ce.copy(D.projectionMatrix),$v(Ce),jv(Ce),dt.setValue(k,"projectionMatrix",Ce)):dt.setValue(k,"projectionMatrix",D.projectionMatrix),dt.setValue(k,"viewMatrix",D.matrixWorldInverse);const jn=dt.map.cameraPosition;jn!==void 0&&jn.setValue(k,mt.setFromMatrixPosition(D.matrixWorld)),Xe.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&dt.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,pn=!0,wi=!0)}if(q.isSkinnedMesh){dt.setOptional(k,q,"bindMatrix"),dt.setOptional(k,q,"bindMatrixInverse");const Qt=q.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),dt.setValue(k,"boneTexture",Qt.boneTexture,O))}q.isBatchedMesh&&(dt.setOptional(k,q,"batchingTexture"),dt.setValue(k,"batchingTexture",q._matricesTexture,O),dt.setOptional(k,q,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",q._indirectTexture,O),dt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",q._colorsTexture,O));const Ki=ee.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&ct.update(q,ee,Rn),(pn||it.receiveShadow!==q.receiveShadow)&&(it.receiveShadow=q.receiveShadow,dt.setValue(k,"receiveShadow",q.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Dn.envMap.value=et,Dn.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&X.environment!==null&&(Dn.envMapIntensity.value=X.environmentIntensity),pn&&(dt.setValue(k,"toneMappingExposure",E.toneMappingExposure),it.needsLights&&hl(Dn,wi),Re&&te.fog===!0&&ke.refreshFogUniforms(Dn,Re),ke.refreshMaterialUniforms(Dn,te,Q,ue,v.state.transmissionRenderTarget[D.id]),ko.upload(k,Ys(it),Dn,O)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ko.upload(k,Ys(it),Dn,O),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&dt.setValue(k,"center",q.center),dt.setValue(k,"modelViewMatrix",q.modelViewMatrix),dt.setValue(k,"normalMatrix",q.normalMatrix),dt.setValue(k,"modelMatrix",q.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Qt=te.uniformsGroups;for(let jn=0,ln=Qt.length;jn<ln;jn++){const Ks=Qt[jn];H.update(Ks,Rn),H.bind(Ks,Rn)}}return Rn}function hl(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Yi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(D,X,ee){qe.get(D.texture).__webglTexture=X,qe.get(D.depthTexture).__webglTexture=ee;const te=qe.get(D);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,X){const ee=qe.get(D);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(D,X=0,ee=0){z=D,F=X,U=ee;let te=!0,q=null,Re=!1,Ee=!1;if(D){const et=qe.get(D);if(et.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(k.FRAMEBUFFER,null),te=!1;else if(et.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(et.__hasExternalTextures)O.rebindTextures(D,qe.get(D.texture).__webglTexture,qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const je=D.depthTexture;if(et.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(D.width!==je.image.width||D.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const ht=D.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ee=!0);const gt=qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[X])?q=gt[X][ee]:q=gt[X],Re=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?q=qe.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?q=gt[ee]:q=gt,B.copy(D.viewport),J.copy(D.scissor),$=D.scissorTest}else B.copy(We).multiplyScalar(Q).floor(),J.copy(ot).multiplyScalar(Q).floor(),$=Et;if(Pe.bindFramebuffer(k.FRAMEBUFFER,q)&&te&&Pe.drawBuffers(D,q),Pe.viewport(B),Pe.scissor(J),Pe.setScissorTest($),Re){const et=qe.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,et.__webglTexture,ee)}else if(Ee){const et=qe.get(D.texture),ht=X||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.__webglTexture,ee||0,ht)}A=-1},this.readRenderTargetPixels=function(D,X,ee,te,q,Re,Ee){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ee!==void 0&&(Oe=Oe[Ee]),Oe){Pe.bindFramebuffer(k.FRAMEBUFFER,Oe);try{const et=D.texture,ht=et.format,gt=et.type;if(!Xe.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-te&&ee>=0&&ee<=D.height-q&&k.readPixels(X,ee,te,q,_t.convert(ht),_t.convert(gt),Re)}finally{const et=z!==null?qe.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(D,X,ee,te,q,Re,Ee){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ee!==void 0&&(Oe=Oe[Ee]),Oe){const et=D.texture,ht=et.format,gt=et.type;if(!Xe.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=D.width-te&&ee>=0&&ee<=D.height-q){Pe.bindFramebuffer(k.FRAMEBUFFER,Oe);const je=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,je),k.bufferData(k.PIXEL_PACK_BUFFER,Re.byteLength,k.STREAM_READ),k.readPixels(X,ee,te,q,_t.convert(ht),_t.convert(gt),0);const It=z!==null?qe.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,It);const Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kv(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,je),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Re),k.deleteBuffer(je),k.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,X=null,ee=0){D.isTexture!==!0&&(ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,D=arguments[1]);const te=Math.pow(2,-ee),q=Math.floor(D.image.width*te),Re=Math.floor(D.image.height*te),Ee=X!==null?X.x:0,Oe=X!==null?X.y:0;O.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,Ee,Oe,q,Re),Pe.unbindTexture()},this.copyTextureToTexture=function(D,X,ee=null,te=null,q=0){D.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,D=arguments[1],X=arguments[2],q=arguments[3]||0,ee=null);let Re,Ee,Oe,et,ht,gt,je,It,Ct;const Ot=D.isCompressedTexture?D.mipmaps[q]:D.image;ee!==null?(Re=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,et=ee.min.x,ht=ee.min.y,gt=ee.isBox3?ee.min.z:0):(Re=Ot.width,Ee=Ot.height,Oe=Ot.depth||1,et=0,ht=0,gt=0),te!==null?(je=te.x,It=te.y,Ct=te.z):(je=0,It=0,Ct=0);const qt=_t.convert(X.format),Rt=_t.convert(X.type);let it;X.isData3DTexture?(O.setTexture3D(X,0),it=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(O.setTexture2DArray(X,0),it=k.TEXTURE_2D_ARRAY):(O.setTexture2D(X,0),it=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const si=k.getParameter(k.UNPACK_ROW_LENGTH),Mt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Rn=k.getParameter(k.UNPACK_SKIP_PIXELS),Pn=k.getParameter(k.UNPACK_SKIP_ROWS),pn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ot.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ot.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,et),k.pixelStorei(k.UNPACK_SKIP_ROWS,ht),k.pixelStorei(k.UNPACK_SKIP_IMAGES,gt);const wi=D.isDataArrayTexture||D.isData3DTexture,dt=X.isDataArrayTexture||X.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Dn=qe.get(D),Ki=qe.get(X),Qt=qe.get(Dn.__renderTarget),jn=qe.get(Ki.__renderTarget);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let ln=0;ln<Oe;ln++)wi&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,q,gt+ln),D.isDepthTexture?(dt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(X).__webglTexture,q,Ct+ln),k.blitFramebuffer(et,ht,Re,Ee,je,It,Re,Ee,k.DEPTH_BUFFER_BIT,k.NEAREST)):dt?k.copyTexSubImage3D(it,q,je,It,Ct+ln,et,ht,Re,Ee):k.copyTexSubImage2D(it,q,je,It,Ct+ln,et,ht,Re,Ee);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else dt?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(it,q,je,It,Ct,Re,Ee,Oe,qt,Rt,Ot.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(it,q,je,It,Ct,Re,Ee,Oe,qt,Ot.data):k.texSubImage3D(it,q,je,It,Ct,Re,Ee,Oe,qt,Rt,Ot):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,q,je,It,Re,Ee,qt,Rt,Ot.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,q,je,It,Ot.width,Ot.height,qt,Ot.data):k.texSubImage2D(k.TEXTURE_2D,q,je,It,Re,Ee,qt,Rt,Ot);k.pixelStorei(k.UNPACK_ROW_LENGTH,si),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Rn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Pn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,pn),q===0&&X.generateMipmaps&&k.generateMipmap(it),Pe.unbindTexture()},this.copyTextureToTexture3D=function(D,X,ee=null,te=null,q=0){return D.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,D=arguments[2],X=arguments[3],q=arguments[4]||0),ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,X,ee,te,q)},this.initRenderTarget=function(D){qe.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),Pe.unbindTexture()},this.resetState=function(){F=0,U=0,z=null,Pe.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}class Xu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(e),this.density=t}clone(){return new Xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class aS extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pp extends Cn{constructor(e,t,n,i,s,a,o,l,h){super(e,t,n,i,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const f=n[i],m=n[i+1]-f,g=(a-f)/m;return(i+g)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Ie:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new V,i=[],s=[],a=[],o=new V,l=new Ht;for(let g=0;g<=e;g++){const S=g/e;i[g]=this.getTangentAt(S,new V)}s[0]=new V,a[0]=new V;let h=Number.MAX_VALUE;const f=Math.abs(i[0].x),p=Math.abs(i[0].y),m=Math.abs(i[0].z);f<=h&&(h=f,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(i[g-1],i[g]),o.length()>Number.EPSILON){o.normalize();const S=Math.acos(un(i[g-1].dot(i[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(o,S))}a[g].crossVectors(i[g],s[g])}if(t===!0){let g=Math.acos(un(s[0].dot(s[e]),-1,1));g/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(g=-g);for(let S=1;S<=e;S++)s[S].applyMatrix4(l.makeRotationAxis(i[S],g*S)),a[S].crossVectors(i[S],s[S])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class qu extends Ei{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,g=h-this.aY;l=m*f-g*p+this.aX,h=m*p+g*f+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class oS extends qu{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yu(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){i(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,p){let m=(a-s)/h-(o-s)/(h+f)+(o-a)/f,g=(o-a)/f-(l-a)/(f+p)+(l-o)/p;m*=f,g*=f,i(a,o,m,g)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Ro=new V,mc=new Yu,gc=new Yu,vc=new Yu;class lS extends Ei{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=i[(o-1)%s]:(Ro.subVectors(i[0],i[1]).add(i[0]),h=Ro);const p=i[o%s],m=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let S=Math.pow(h.distanceToSquared(p),g),x=Math.pow(p.distanceToSquared(m),g),_=Math.pow(m.distanceToSquared(f),g);x<1e-4&&(x=1),S<1e-4&&(S=x),_<1e-4&&(_=x),mc.initNonuniformCatmullRom(h.x,p.x,m.x,f.x,S,x,_),gc.initNonuniformCatmullRom(h.y,p.y,m.y,f.y,S,x,_),vc.initNonuniformCatmullRom(h.z,p.z,m.z,f.z,S,x,_)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(h.x,p.x,m.x,f.x,this.tension),gc.initCatmullRom(h.y,p.y,m.y,f.y,this.tension),vc.initCatmullRom(h.z,p.z,m.z,f.z,this.tension));return n.set(mc.calc(l),gc.calc(l),vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Qf(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function cS(r,e){const t=1-r;return t*t*e}function uS(r,e){return 2*(1-r)*r*e}function hS(r,e){return r*r*e}function ga(r,e,t,n){return cS(r,e)+uS(r,t)+hS(r,n)}function fS(r,e){const t=1-r;return t*t*t*e}function dS(r,e){const t=1-r;return 3*t*t*r*e}function pS(r,e){return 3*(1-r)*r*r*e}function mS(r,e){return r*r*r*e}function va(r,e,t,n,i){return fS(r,e)+dS(r,t)+pS(r,n)+mS(r,i)}class mp extends Ei{constructor(e=new Ie,t=new Ie,n=new Ie,i=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ie){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(va(e,i.x,s.x,a.x,o.x),va(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gS extends Ei{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(va(e,i.x,s.x,a.x,o.x),va(e,i.y,s.y,a.y,o.y),va(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gp extends Ei{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vS extends Ei{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vp extends Ei{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ga(e,i.x,s.x,a.x),ga(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _S extends Ei{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ga(e,i.x,s.x,a.x),ga(e,i.y,s.y,a.y),ga(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _p extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],h=i[a],f=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(Qf(o,l.x,h.x,f.x,p.x),Qf(o,l.y,h.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ie().fromArray(i))}return this}}var gu=Object.freeze({__proto__:null,ArcCurve:oS,CatmullRomCurve3:lS,CubicBezierCurve:mp,CubicBezierCurve3:gS,EllipseCurve:qu,LineCurve:gp,LineCurve3:vS,QuadraticBezierCurve:vp,QuadraticBezierCurve3:_S,SplineCurve:_p});class yS extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){const f=l[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new gu[i.type]().fromJSON(i))}return this}}class ed extends yS{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new gp(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new vp(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new mp(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i),new Ie(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new _p(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const h=new qu(e,t,n,i,s,a,o,l);if(this.curves.length>0){const p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);const f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ku extends ed{constructor(e){super(e),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ed().fromJSON(i))}return this}}const xS={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=yp(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,h,f,p,m,g;if(n&&(s=wS(r,e,s,t)),r.length>80*t){o=h=r[0],l=f=r[1];for(let S=t;S<i;S+=t)p=r[S],m=r[S+1],p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m);g=Math.max(h-o,f-l),g=g!==0?32767/g:0}return ba(s,a,t,o,l,g,0),a}};function yp(r,e,t,n,i){let s,a;if(i===NS(r,e,t,n)>0)for(s=e;s<t;s+=n)a=td(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=td(s,r[s],r[s+1],a);return a&&al(a,a.next)&&(wa(a),a=a.next),a}function Zr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(al(t,t.next)||$t(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(r,e,t,n,i,s,a){if(!r)return;!a&&s&&PS(r,n,i,s);let o=r,l,h;for(;r.prev!==r.next;){if(l=r.prev,h=r.next,s?SS(r,n,i,s):MS(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(h.i/t|0),wa(r),r=h.next,o=h.next;continue}if(r=h,r===o){a?a===1?(r=bS(Zr(r),e,t),ba(r,e,t,n,i,s,2)):a===2&&ES(r,e,t,n,i,s):ba(Zr(r),e,t,n,i,s,1);break}}}function MS(r){const e=r.prev,t=r,n=r.next;if($t(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,h=n.y,f=i<s?i<a?i:a:s<a?s:a,p=o<l?o<h?o:h:l<h?l:h,m=i>s?i>a?i:a:s>a?s:a,g=o>l?o>h?o:h:l>h?l:h;let S=n.next;for(;S!==e;){if(S.x>=f&&S.x<=m&&S.y>=p&&S.y<=g&&Ss(i,o,s,l,a,h,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function SS(r,e,t,n){const i=r.prev,s=r,a=r.next;if($t(i,s,a)>=0)return!1;const o=i.x,l=s.x,h=a.x,f=i.y,p=s.y,m=a.y,g=o<l?o<h?o:h:l<h?l:h,S=f<p?f<m?f:m:p<m?p:m,x=o>l?o>h?o:h:l>h?l:h,_=f>p?f>m?f:m:p>m?p:m,v=vu(g,S,e,t,n),P=vu(x,_,e,t,n);let R=r.prevZ,E=r.nextZ;for(;R&&R.z>=v&&E&&E.z<=P;){if(R.x>=g&&R.x<=x&&R.y>=S&&R.y<=_&&R!==i&&R!==a&&Ss(o,f,l,p,h,m,R.x,R.y)&&$t(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=g&&E.x<=x&&E.y>=S&&E.y<=_&&E!==i&&E!==a&&Ss(o,f,l,p,h,m,E.x,E.y)&&$t(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=v;){if(R.x>=g&&R.x<=x&&R.y>=S&&R.y<=_&&R!==i&&R!==a&&Ss(o,f,l,p,h,m,R.x,R.y)&&$t(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=P;){if(E.x>=g&&E.x<=x&&E.y>=S&&E.y<=_&&E!==i&&E!==a&&Ss(o,f,l,p,h,m,E.x,E.y)&&$t(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function bS(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!al(i,s)&&xp(i,n,n.next,s)&&Ea(i,s)&&Ea(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),wa(n),wa(n.next),n=r=s),n=n.next}while(n!==r);return Zr(n)}function ES(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&IS(a,o)){let l=Mp(a,o);a=Zr(a,a.next),l=Zr(l,l.next),ba(a,e,t,n,i,s,0),ba(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function wS(r,e,t,n){const i=[];let s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,h=yp(r,o,l,n,!1),h===h.next&&(h.steiner=!0),i.push(LS(h));for(i.sort(TS),s=0;s<i.length;s++)t=AS(i[s],t);return t}function TS(r,e){return r.x-e.x}function AS(r,e){const t=CS(r,e);if(!t)return e;const n=Mp(t,r);return Zr(n,n.next),Zr(t,t.next)}function CS(r,e){let t=e,n=-1/0,i;const s=r.x,a=r.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=s&&m>n&&(n=m,i=t.x<t.next.x?t:t.next,m===s))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,l=i.x,h=i.y;let f=1/0,p;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&Ss(a<h?s:n,a,l,h,a<h?n:s,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(s-t.x),Ea(t,r)&&(p<f||p===f&&(t.x>i.x||t.x===i.x&&RS(i,t)))&&(i=t,f=p)),t=t.next;while(t!==o);return i}function RS(r,e){return $t(r.prev,r,e.prev)<0&&$t(e.next,r,r.next)<0}function PS(r,e,t,n){let i=r;do i.z===0&&(i.z=vu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,DS(i)}function DS(r){let e,t,n,i,s,a,o,l,h=1;do{for(t=r,r=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,h*=2}while(a>1);return r}function vu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function LS(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ss(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function IS(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!US(r,e)&&(Ea(r,e)&&Ea(e,r)&&OS(r,e)&&($t(r.prev,r,e.prev)||$t(r,e.prev,e))||al(r,e)&&$t(r.prev,r,r.next)>0&&$t(e.prev,e,e.next)>0)}function $t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function al(r,e){return r.x===e.x&&r.y===e.y}function xp(r,e,t,n){const i=Do($t(r,e,t)),s=Do($t(r,e,n)),a=Do($t(t,n,r)),o=Do($t(t,n,e));return!!(i!==s&&a!==o||i===0&&Po(r,t,e)||s===0&&Po(r,n,e)||a===0&&Po(t,r,n)||o===0&&Po(t,e,n))}function Po(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Do(r){return r>0?1:r<0?-1:0}function US(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&xp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ea(r,e){return $t(r.prev,r,r.next)<0?$t(r,e,r.next)>=0&&$t(r,r.prev,e)>=0:$t(r,e,r.prev)<0||$t(r,r.next,e)<0}function OS(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Mp(r,e){const t=new _u(r.i,r.x,r.y),n=new _u(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function td(r,e,t,n){const i=new _u(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function _u(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function NS(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class pr{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return pr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];nd(e),id(n,e);let a=e.length;t.forEach(nd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,id(n,t[l]);const o=xS.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function nd(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function id(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class $u extends Hi{constructor(e=new Ku([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const h=e[o];a(h)}this.setAttribute("position",new ri(i,3)),this.setAttribute("uv",new ri(s,2)),this.computeVertexNormals();function a(o){const l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:g-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,P=t.UVGenerator!==void 0?t.UVGenerator:FS;let R,E=!1,N,F,U,z;v&&(R=v.getSpacedPoints(f),E=!0,m=!1,N=v.computeFrenetFrames(f,!1),F=new V,U=new V,z=new V),m||(_=0,g=0,S=0,x=0);const A=o.extractPoints(h);let w=A.shape;const B=A.holes;if(!pr.isClockWise(w)){w=w.reverse();for(let ye=0,we=B.length;ye<we;ye++){const k=B[ye];pr.isClockWise(k)&&(B[ye]=k.reverse())}}const $=pr.triangulateShape(w,B),re=w;for(let ye=0,we=B.length;ye<we;ye++){const k=B[ye];w=w.concat(k)}function le(ye,we,k){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(we,k)}const ne=w.length,ue=$.length;function Q(ye,we,k){let Ze,be,Xe;const Pe=ye.x-we.x,xe=ye.y-we.y,qe=k.x-ye.x,O=k.y-ye.y,C=Pe*Pe+xe*xe,W=Pe*O-xe*qe;if(Math.abs(W)>Number.EPSILON){const de=Math.sqrt(C),Me=Math.sqrt(qe*qe+O*O),fe=we.x-xe/de,Je=we.y+Pe/de,ke=k.x-O/Me,Ye=k.y+qe/Me,St=((ke-fe)*O-(Ye-Je)*qe)/(Pe*O-xe*qe);Ze=fe+Pe*St-ye.x,be=Je+xe*St-ye.y;const Te=Ze*Ze+be*be;if(Te<=2)return new Ie(Ze,be);Xe=Math.sqrt(Te/2)}else{let de=!1;Pe>Number.EPSILON?qe>Number.EPSILON&&(de=!0):Pe<-Number.EPSILON?qe<-Number.EPSILON&&(de=!0):Math.sign(xe)===Math.sign(O)&&(de=!0),de?(Ze=-xe,be=Pe,Xe=Math.sqrt(C)):(Ze=Pe,be=xe,Xe=Math.sqrt(C/2))}return new Ie(Ze/Xe,be/Xe)}const Ae=[];for(let ye=0,we=re.length,k=we-1,Ze=ye+1;ye<we;ye++,k++,Ze++)k===we&&(k=0),Ze===we&&(Ze=0),Ae[ye]=Q(re[ye],re[k],re[Ze]);const Le=[];let We,ot=Ae.concat();for(let ye=0,we=B.length;ye<we;ye++){const k=B[ye];We=[];for(let Ze=0,be=k.length,Xe=be-1,Pe=Ze+1;Ze<be;Ze++,Xe++,Pe++)Xe===be&&(Xe=0),Pe===be&&(Pe=0),We[Ze]=Q(k[Ze],k[Xe],k[Pe]);Le.push(We),ot=ot.concat(We)}for(let ye=0;ye<_;ye++){const we=ye/_,k=g*Math.cos(we*Math.PI/2),Ze=S*Math.sin(we*Math.PI/2)+x;for(let be=0,Xe=re.length;be<Xe;be++){const Pe=le(re[be],Ae[be],Ze);Ce(Pe.x,Pe.y,-k)}for(let be=0,Xe=B.length;be<Xe;be++){const Pe=B[be];We=Le[be];for(let xe=0,qe=Pe.length;xe<qe;xe++){const O=le(Pe[xe],We[xe],Ze);Ce(O.x,O.y,-k)}}}const Et=S+x;for(let ye=0;ye<ne;ye++){const we=m?le(w[ye],ot[ye],Et):w[ye];E?(U.copy(N.normals[0]).multiplyScalar(we.x),F.copy(N.binormals[0]).multiplyScalar(we.y),z.copy(R[0]).add(U).add(F),Ce(z.x,z.y,z.z)):Ce(we.x,we.y,0)}for(let ye=1;ye<=f;ye++)for(let we=0;we<ne;we++){const k=m?le(w[we],ot[we],Et):w[we];E?(U.copy(N.normals[ye]).multiplyScalar(k.x),F.copy(N.binormals[ye]).multiplyScalar(k.y),z.copy(R[ye]).add(U).add(F),Ce(z.x,z.y,z.z)):Ce(k.x,k.y,p/f*ye)}for(let ye=_-1;ye>=0;ye--){const we=ye/_,k=g*Math.cos(we*Math.PI/2),Ze=S*Math.sin(we*Math.PI/2)+x;for(let be=0,Xe=re.length;be<Xe;be++){const Pe=le(re[be],Ae[be],Ze);Ce(Pe.x,Pe.y,p+k)}for(let be=0,Xe=B.length;be<Xe;be++){const Pe=B[be];We=Le[be];for(let xe=0,qe=Pe.length;xe<qe;xe++){const O=le(Pe[xe],We[xe],Ze);E?Ce(O.x,O.y+R[f-1].y,R[f-1].x+k):Ce(O.x,O.y,p+k)}}}he(),Se();function he(){const ye=i.length/3;if(m){let we=0,k=ne*we;for(let Ze=0;Ze<ue;Ze++){const be=$[Ze];rt(be[2]+k,be[1]+k,be[0]+k)}we=f+_*2,k=ne*we;for(let Ze=0;Ze<ue;Ze++){const be=$[Ze];rt(be[0]+k,be[1]+k,be[2]+k)}}else{for(let we=0;we<ue;we++){const k=$[we];rt(k[2],k[1],k[0])}for(let we=0;we<ue;we++){const k=$[we];rt(k[0]+ne*f,k[1]+ne*f,k[2]+ne*f)}}n.addGroup(ye,i.length/3-ye,0)}function Se(){const ye=i.length/3;let we=0;Ke(re,we),we+=re.length;for(let k=0,Ze=B.length;k<Ze;k++){const be=B[k];Ke(be,we),we+=be.length}n.addGroup(ye,i.length/3-ye,1)}function Ke(ye,we){let k=ye.length;for(;--k>=0;){const Ze=k;let be=k-1;be<0&&(be=ye.length-1);for(let Xe=0,Pe=f+_*2;Xe<Pe;Xe++){const xe=ne*Xe,qe=ne*(Xe+1),O=we+Ze+xe,C=we+be+xe,W=we+be+qe,de=we+Ze+qe;mt(O,C,W,de)}}}function Ce(ye,we,k){l.push(ye),l.push(we),l.push(k)}function rt(ye,we,k){ut(ye),ut(we),ut(k);const Ze=i.length/3,be=P.generateTopUV(n,i,Ze-3,Ze-2,Ze-1);wt(be[0]),wt(be[1]),wt(be[2])}function mt(ye,we,k,Ze){ut(ye),ut(we),ut(Ze),ut(we),ut(k),ut(Ze);const be=i.length/3,Xe=P.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);wt(Xe[0]),wt(Xe[1]),wt(Xe[3]),wt(Xe[1]),wt(Xe[2]),wt(Xe[3])}function ut(ye){i.push(l[ye*3+0]),i.push(l[ye*3+1]),i.push(l[ye*3+2])}function wt(ye){s.push(ye.x),s.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return BS(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new gu[i.type]().fromJSON(i)),new $u(n,e.options)}}const FS={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[i*3],f=e[i*3+1];return[new Ie(s,a),new Ie(o,l),new Ie(h,f)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],f=e[n*3+1],p=e[n*3+2],m=e[i*3],g=e[i*3+1],S=e[i*3+2],x=e[s*3],_=e[s*3+1],v=e[s*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new Ie(a,1-l),new Ie(h,1-p),new Ie(m,1-S),new Ie(x,1-v)]:[new Ie(o,1-l),new Ie(f,1-p),new Ie(g,1-S),new Ie(_,1-v)]}};function BS(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ju extends Hi{constructor(e=new Ku([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let f=0;f<e.length;f++)h(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ri(i,3)),this.setAttribute("normal",new ri(s,3)),this.setAttribute("uv",new ri(a,2));function h(f){const p=i.length/3,m=f.extractPoints(t);let g=m.shape;const S=m.holes;pr.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,v=S.length;_<v;_++){const P=S[_];pr.isClockWise(P)===!0&&(S[_]=P.reverse())}const x=pr.triangulateShape(g,S);for(let _=0,v=S.length;_<v;_++){const P=S[_];g=g.concat(P)}for(let _=0,v=g.length;_<v;_++){const P=g[_];i.push(P.x,P.y,0),s.push(0,0,1),a.push(P.x,P.y)}for(let _=0,v=x.length;_<v;_++){const P=x[_],R=P[0]+p,E=P[1]+p,N=P[2]+p;n.push(R,E,N),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kS(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const a=t[e.shapes[i]];n.push(a)}return new ju(n,e.curveSegments)}}function kS(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class Zu extends Fa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zS extends Zu{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ju extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const _c=new Ht,rd=new V,sd=new V;class Sp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hu,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sd),t.updateMatrixWorld(),_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ad=new Ht,la=new V,yc=new V;class GS extends Sp{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),la.setFromMatrixPosition(e.matrixWorld),n.position.copy(la),yc.copy(n.position),yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yc),n.updateMatrixWorld(),i.makeTranslation(-la.x,-la.y,-la.z),ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}}class od extends Ju{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new GS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class VS extends Sp{constructor(){super(new lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ld extends Ju{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new VS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class HS extends Ju{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class WS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=cd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function cd(){return performance.now()}const ud=new Ht;class bp{constructor(e,t,n=0,i=1/0){this.ray=new Qd(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(e,t=!0,n=[]){return yu(e,this,n,t),n.sort(hd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)yu(e[i],this,n,t);return n.sort(hd),n}}function hd(r,e){return r.distance-e.distance}function yu(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)yu(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Iu);function Ui(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Ep(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Yn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ta={duration:.5,overwrite:!1,delay:0},Qu,dn,Xt,ni=1e8,Bt=1/ni,xu=Math.PI*2,XS=xu/4,qS=0,wp=Math.sqrt,YS=Math.cos,KS=Math.sin,hn=function(e){return typeof e=="string"},Zt=function(e){return typeof e=="function"},Gi=function(e){return typeof e=="number"},eh=function(e){return typeof e>"u"},bi=function(e){return typeof e=="object"},Un=function(e){return e!==!1},th=function(){return typeof window<"u"},Lo=function(e){return Zt(e)||hn(e)},Tp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Mn=Array.isArray,$S=/random\([^)]+\)/g,jS=/,\s*/g,fd=/(?:-?\.?\d|\.)+/gi,Ap=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,bs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,xc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cp=/[+-]=-?[.\d]+/,ZS=/[^,'"\[\]\s]+/gi,JS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Kt,_i,Mu,nh,Kn={},qo={},Rp,Pp=function(e){return(qo=Fs(e,Kn))&&Bn},ih=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Aa=function(e,t){return!t&&console.warn(e)},Dp=function(e,t){return e&&(Kn[e]=t)&&qo&&(qo[e]=t)||Kn},Ca=function(){return 0},QS={suppressEvents:!0,isStart:!0,kill:!1},zo={suppressEvents:!0,kill:!1},eb={suppressEvents:!0},rh={},mr=[],Su={},Lp,Vn={},Mc={},dd=30,Go=[],sh="",ah=function(e){var t=e[0],n,i;if(bi(t)||Zt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Go.length;i--&&!Go[i].targetTest(t););n=Go[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new em(e[i],n)))||e.splice(i,1);return e},Xr=function(e){return e._gsap||ah(ii(e))[0]._gsap},Ip=function(e,t,n){return(n=e[t])&&Zt(n)?e[t]():eh(n)&&e.getAttribute&&e.getAttribute(t)||n},On=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Yt=function(e){return Math.round(e*1e7)/1e7||0},Cs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},tb=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Yo=function(){var e=mr.length,t=mr.slice(0),n,i;for(Su={},mr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},oh=function(e){return!!(e._initted||e._startAt||e.add)},Up=function(e,t,n,i){mr.length&&!dn&&Yo(),e.render(t,n,!!(dn&&t<0&&oh(e))),mr.length&&!dn&&Yo()},Op=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ZS).length<2?t:hn(e)?e.trim():e},Np=function(e){return e},$n=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},nb=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Fs=function(e,t){for(var n in t)e[n]=t[n];return e},pd=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=bi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ko=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},_a=function(e){var t=e.parent||Kt,n=e.keyframes?nb(Mn(e.keyframes)):$n;if(Un(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},ib=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Fp=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},ol=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},yr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},rb=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},bu=function(e,t,n,i){return e._startAt&&(dn?e._startAt.revert(zo):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},sb=function r(e){return!e||e._ts&&r(e.parent)},md=function(e){return e._repeat?Bs(e._tTime,e=e.duration()+e._rDelay)*e:0},Bs=function(e,t){var n=Math.floor(e=Yt(e/t));return e&&n===e?n-1:n},$o=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ll=function(e){return e._end=Yt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Bt)||0))},cl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Yt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ll(e),n._dirty||qr(n,e)),e},Bp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=$o(e.rawTime(),t),(!t._dur||Ba(0,t.totalDuration(),n)-t._tTime>Bt)&&t.render(n,!0)),qr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Bt}},Mi=function(e,t,n,i){return t.parent&&yr(t),t._start=Yt((Gi(n)?n:!n&&jo(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Kt?ei(e,n,t):e._time)+t._delay),t._end=Yt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Fp(e,t,"_first","_last",e._sort?"_start":0),jo(t)||(e._recent=t),i||Bp(e,t),e._ts<0&&cl(e,e._tTime),e},kp=function(e,t){return(Kn.ScrollTrigger||ih("scrollTrigger",t))&&Kn.ScrollTrigger.create(t,e)},zp=function(e,t,n,i,s){if(ch(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Lp!==Wn.frame)return mr.push(e),e._lazy=[s,i],1},ab=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},jo=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},ob=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&ab(e)&&!(!e._initted&&jo(e))||(e._ts<0||e._dp._ts<0)&&!jo(e))?0:1,o=e._rDelay,l=0,h,f,p;if(o&&e._repeat&&(l=Ba(0,e._tDur,t),f=Bs(l,o),e._yoyo&&f&1&&(a=1-a),f!==Bs(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||dn||i||e._zTime===Bt||!t&&e._zTime){if(!e._initted&&zp(e,t,i,n,l))return;for(p=e._zTime,e._zTime=t||(n?Bt:0),n||(n=t&&!p),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,h=e._pt;h;)h.r(a,h.d),h=h._next;t<0&&bu(e,t,n,!0),e._onUpdate&&!n&&Xn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Xn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&yr(e,1),!n&&!dn&&(Xn(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},lb=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ks=function(e,t,n,i){var s=e._repeat,a=Yt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Yt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&cl(e,e._tTime=e._tDur*o),e.parent&&ll(e),n||qr(e.parent,e),e},gd=function(e){return e instanceof Ln?qr(e):ks(e,e._dur)},cb={_start:0,endTime:Ca,totalDuration:Ca},ei=function r(e,t,n){var i=e.labels,s=e._recent||cb,a=e.duration()>=ni?s.endTime(!1):e._dur,o,l,h;return hn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),h=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),h&&n&&(l=l/100*(Mn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},ya=function(e,t,n){var i=Gi(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Un(l.vars.inherit)&&l.parent;a.immediateRender=Un(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new tn(t[0],a,t[s+1])},Sr=function(e,t){return e||e===0?t(e):t},Ba=function(e,t,n){return n<e?e:n>t?t:n},yn=function(e,t){return!hn(e)||!(t=JS.exec(e))?"":t[1]},ub=function(e,t,n){return Sr(n,function(i){return Ba(e,t,i)})},Eu=[].slice,Gp=function(e,t){return e&&bi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&bi(e[0]))&&!e.nodeType&&e!==_i},hb=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return hn(i)&&!t||Gp(i,1)?(s=n).push.apply(s,ii(i)):n.push(i)})||n},ii=function(e,t,n){return Xt&&!t&&Xt.selector?Xt.selector(e):hn(e)&&!n&&(Mu||!zs())?Eu.call((t||nh).querySelectorAll(e),0):Mn(e)?hb(e,n):Gp(e)?Eu.call(e,0):e?[e]:[]},wu=function(e){return e=ii(e)[0]||Aa("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ii(t,n.querySelectorAll?n:n===e?Aa("Invalid scope")||nh.createElement("div"):e)}},Vp=function(e){return e.sort(function(){return .5-Math.random()})},Hp=function(e){if(Zt(e))return e;var t=bi(e)?e:{each:e},n=Yr(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,h=t.axis,f=i,p=i;return hn(i)?f=p={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(f=i[0],p=i[1]),function(m,g,S){var x=(S||t).length,_=a[x],v,P,R,E,N,F,U,z,A;if(!_){if(A=t.grid==="auto"?0:(t.grid||[1,ni])[1],!A){for(U=-ni;U<(U=S[A++].getBoundingClientRect().left)&&A<x;);A<x&&A--}for(_=a[x]=[],v=l?Math.min(A,x)*f-.5:i%A,P=A===ni?0:l?x*p/A-.5:i/A|0,U=0,z=ni,F=0;F<x;F++)R=F%A-v,E=P-(F/A|0),_[F]=N=h?Math.abs(h==="y"?E:R):wp(R*R+E*E),N>U&&(U=N),N<z&&(z=N);i==="random"&&Vp(_),_.max=U-z,_.min=z,_.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(A>x?x-1:h?h==="y"?x/A:A:Math.max(A,x/A))||0)*(i==="edges"?-1:1),_.b=x<0?s-x:s,_.u=yn(t.amount||t.each)||0,n=n&&x<0?Eb(n):n}return x=(_[m]-_.min)/_.max||0,Yt(_.b+(n?n(x):x)*_.v)+_.u}},Tu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Yt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Gi(n)?0:yn(n))}},Wp=function(e,t){var n=Mn(e),i,s;return!n&&bi(e)&&(i=n=e.radius||ni,e.values?(e=ii(e.values),(s=!Gi(e[0]))&&(i*=i)):e=Tu(e.increment)),Sr(t,n?Zt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),h=ni,f=0,p=e.length,m,g;p--;)s?(m=e[p].x-o,g=e[p].y-l,m=m*m+g*g):m=Math.abs(e[p]-o),m<h&&(h=m,f=p);return f=!i||h<=i?e[f]:a,s||f===a||Gi(a)?f:f+yn(a)}:Tu(e))},Xp=function(e,t,n,i){return Sr(Mn(e)?!t:n===!0?!!(n=0):!i,function(){return Mn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},fb=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},db=function(e,t){return function(n){return e(parseFloat(n))+(t||yn(n))}},pb=function(e,t,n){return Yp(e,t,0,1,n)},qp=function(e,t,n){return Sr(n,function(i){return e[~~t(i)]})},mb=function r(e,t,n){var i=t-e;return Mn(e)?qp(e,r(0,e.length),t):Sr(n,function(s){return(i+(s-e)%i)%i+e})},gb=function r(e,t,n){var i=t-e,s=i*2;return Mn(e)?qp(e,r(0,e.length-1),t):Sr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},Ra=function(e){return e.replace($S,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(jS);return Xp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Yp=function(e,t,n,i,s){var a=t-e,o=i-n;return Sr(s,function(l){return n+((l-e)/a*o||0)})},vb=function r(e,t,n,i){var s=isNaN(e+t)?0:function(g){return(1-g)*e+g*t};if(!s){var a=hn(e),o={},l,h,f,p,m;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Mn(e)&&!Mn(t)){for(f=[],p=e.length,m=p-2,h=1;h<p;h++)f.push(r(e[h-1],e[h]));p--,s=function(S){S*=p;var x=Math.min(m,~~S);return f[x](S-x)},n=t}else i||(e=Fs(Mn(e)?[]:{},e));if(!f){for(l in t)lh.call(o,e,l,"get",t[l]);s=function(S){return fh(S,o)||(a?e.p:e)}}}return Sr(n,s)},vd=function(e,t,n){var i=e.labels,s=ni,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Xn=function(e,t,n){var i=e.vars,s=i[t],a=Xt,o=e._ctx,l,h,f;if(s)return l=i[t+"Params"],h=i.callbackScope||e,n&&mr.length&&Yo(),o&&(Xt=o),f=l?s.apply(h,l):s.call(h),Xt=a,f},fa=function(e){return yr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!dn),e.progress()<1&&Xn(e,"onInterrupt"),e},Es,Kp=[],$p=function(e){if(e)if(e=!e.name&&e.default||e,th()||e.headless){var t=e.name,n=Zt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Ca,render:fh,add:lh,kill:Ub,modifier:Ib,rawVars:0},a={targetTest:0,get:0,getSetter:hh,aliases:{},register:0};if(zs(),e!==i){if(Vn[t])return;$n(i,$n(Ko(e,s),a)),Fs(i.prototype,Fs(s,Ko(e,a))),Vn[i.prop=t]=i,e.targetTest&&(Go.push(i),rh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Dp(t,i),e.register&&e.register(Bn,i,Nn)}else Kp.push(e)},Gt=255,da={aqua:[0,Gt,Gt],lime:[0,Gt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Gt],navy:[0,0,128],white:[Gt,Gt,Gt],olive:[128,128,0],yellow:[Gt,Gt,0],orange:[Gt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Gt,0,0],pink:[Gt,192,203],cyan:[0,Gt,Gt],transparent:[Gt,Gt,Gt,0]},Sc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Gt+.5|0},jp=function(e,t,n){var i=e?Gi(e)?[e>>16,e>>8&Gt,e&Gt]:0:da.black,s,a,o,l,h,f,p,m,g,S;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),da[e])i=da[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Gt,i&Gt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Gt,e&Gt]}else if(e.substr(0,3)==="hsl"){if(i=S=e.match(fd),!t)l=+i[0]%360/360,h=+i[1]/100,f=+i[2]/100,a=f<=.5?f*(h+1):f+h-f*h,s=f*2-a,i.length>3&&(i[3]*=1),i[0]=Sc(l+1/3,s,a),i[1]=Sc(l,s,a),i[2]=Sc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(Ap),n&&i.length<4&&(i[3]=1),i}else i=e.match(fd)||da.transparent;i=i.map(Number)}return t&&!S&&(s=i[0]/Gt,a=i[1]/Gt,o=i[2]/Gt,p=Math.max(s,a,o),m=Math.min(s,a,o),f=(p+m)/2,p===m?l=h=0:(g=p-m,h=f>.5?g/(2-p-m):g/(p+m),l=p===s?(a-o)/g+(a<o?6:0):p===a?(o-s)/g+2:(s-a)/g+4,l*=60),i[0]=~~(l+.5),i[1]=~~(h*100+.5),i[2]=~~(f*100+.5)),n&&i.length<4&&(i[3]=1),i},Zp=function(e){var t=[],n=[],i=-1;return e.split(gr).forEach(function(s){var a=s.match(bs)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},_d=function(e,t,n){var i="",s=(e+i).match(gr),a=t?"hsla(":"rgba(",o=0,l,h,f,p;if(!s)return e;if(s=s.map(function(m){return(m=jp(m,t,1))&&a+(t?m[0]+","+m[1]+"%,"+m[2]+"%,"+m[3]:m.join(","))+")"}),n&&(f=Zp(e),l=n.c,l.join(i)!==f.c.join(i)))for(h=e.replace(gr,"1").split(bs),p=h.length-1;o<p;o++)i+=h[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(f.length?f:s.length?s:n).shift());if(!h)for(h=e.split(gr),p=h.length-1;o<p;o++)i+=h[o]+s[o];return i+h[p]},gr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in da)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),_b=/hsl[a]?\(/,Jp=function(e){var t=e.join(" "),n;if(gr.lastIndex=0,gr.test(t))return n=_b.test(t),e[1]=_d(e[1],n),e[0]=_d(e[0],n,Zp(e[1])),!0},Pa,Wn=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,h,f,p,m,g,S=function x(_){var v=r()-i,P=_===!0,R,E,N,F;if((v>e||v<0)&&(n+=v-t),i+=v,N=i-n,R=N-a,(R>0||P)&&(F=++p.frame,m=N-p.time*1e3,p.time=N=N/1e3,a+=R+(R>=s?0:s-R),E=1),P||(l=h(x)),E)for(g=0;g<o.length;g++)o[g](N,m,F,_)};return p={time:0,frame:0,tick:function(){S(!0)},deltaRatio:function(_){return m/(1e3/(_||60))},wake:function(){Rp&&(!Mu&&th()&&(_i=Mu=window,nh=_i.document||{},Kn.gsap=Bn,(_i.gsapVersions||(_i.gsapVersions=[])).push(Bn.version),Pp(qo||_i.GreenSockGlobals||!_i.gsap&&_i||{}),Kp.forEach($p)),f=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&p.sleep(),h=f||function(_){return setTimeout(_,a-p.time*1e3+1|0)},Pa=1,S(2))},sleep:function(){(f?cancelAnimationFrame:clearTimeout)(l),Pa=0,h=Ca},lagSmoothing:function(_,v){e=_||1/0,t=Math.min(v||33,e)},fps:function(_){s=1e3/(_||240),a=p.time*1e3+s},add:function(_,v,P){var R=v?function(E,N,F,U){_(E,N,F,U),p.remove(R)}:_;return p.remove(_),o[P?"unshift":"push"](R),zs(),R},remove:function(_,v){~(v=o.indexOf(_))&&o.splice(v,1)&&g>=v&&g--},_listeners:o},p})(),zs=function(){return!Pa&&Wn.wake()},Dt={},yb=/^[\d.\-M][\d.\-,\s]/,xb=/["']/g,Mb=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,h;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,h=l.substr(0,o),t[i]=isNaN(h)?h.replace(xb,"").trim():+h,i=l.substr(o+1).trim();return t},Sb=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},bb=function(e){var t=(e+"").split("("),n=Dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Mb(t[1])]:Sb(e).split(",").map(Op)):Dt._CE&&yb.test(e)?Dt._CE("",e):n},Eb=function(e){return function(t){return 1-e(1-t)}},Yr=function(e,t){return e&&(Zt(e)?e:Dt[e]||bb(e))||t},Qr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return On(e,function(o){Dt[o]=Kn[o]=s,Dt[a=o.toLowerCase()]=n;for(var l in s)Dt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Dt[o+"."+l]=s[l]}),s},Qp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},bc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/xu*(Math.asin(1/i)||0),o=function(f){return f===1?1:i*Math.pow(2,-10*f)*KS((f-a)*s)+1},l=e==="out"?o:e==="in"?function(h){return 1-o(1-h)}:Qp(o);return s=xu/s,l.config=function(h,f){return r(e,h,f)},l},Ec=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Qp(n);return i.config=function(s){return r(e,s)},i};On("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Qr(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Dt.Linear.easeNone=Dt.none=Dt.Linear.easeIn;Qr("Elastic",bc("in"),bc("out"),bc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Qr("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Qr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Qr("Circ",function(r){return-(wp(1-r*r)-1)});Qr("Sine",function(r){return r===1?1:-YS(r*XS)+1});Qr("Back",Ec("in"),Ec("out"),Ec());Dt.SteppedEase=Dt.steps=Kn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-Bt;return function(o){return((i*Ba(0,a,o)|0)+s)*n}}};Ta.ease=Dt["quad.out"];On("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return sh+=r+","+r+"Params,"});var em=function(e,t){this.id=qS++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ip,this.set=t?t.getSetter:hh},Da=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ks(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),Pa||Wn.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ks(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(zs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(cl(this,n),!s._dp||s.parent||Bp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Mi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Up(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+md(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+md(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Bs(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?$o(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Bt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Ba(-Math.abs(this._delay),o,s),i!==!1),ll(this),rb(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{zs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Bt,a;if(s)for(this._tTime-=Bt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Bt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Yt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Mi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Un(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$o(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=eb);var i=dn;return dn=n,oh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,gd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,gd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(ei(this,n),Un(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Un(i)),this._dur||(this._zTime=-Bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Bt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Zt(n)?n:Np,l=function(){var f=i.then;i.then=null,s&&s(),Zt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=f),a(o),i.then=f};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){fa(this)},r})();$n(Da.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Bt,_prom:0,_ps:!1,_rts:1});var Ln=(function(r){Ep(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Un(n.sortChildren),Kt&&Mi(n.parent||Kt,Ui(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&kp(Ui(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return ya(0,arguments,this),this},t.from=function(i,s,a){return ya(1,arguments,this),this},t.fromTo=function(i,s,a,o){return ya(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,_a(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new tn(i,s,ei(this,a),1),this},t.call=function(i,s,a){return Mi(this,tn.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,h,f){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=h,a.onCompleteParams=f,a.parent=this,new tn(i,a,ei(this,l)),this},t.staggerFrom=function(i,s,a,o,l,h,f){return a.runBackwards=1,_a(a).immediateRender=Un(a.immediateRender),this.staggerTo(i,s,a,o,l,h,f)},t.staggerFromTo=function(i,s,a,o,l,h,f,p){return o.startAt=a,_a(o).immediateRender=Un(o.immediateRender),this.staggerTo(i,s,o,l,h,f,p)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,h=this._dur,f=i<=0?0:Yt(i),p=this._zTime<0!=i<0&&(this._initted||!h),m,g,S,x,_,v,P,R,E,N,F,U;if(this!==Kt&&f>l&&i>=0&&(f=l),f!==this._tTime||a||p){if(o!==this._time&&h&&(f+=this._time-o,i+=this._time-o),m=f,E=this._start,R=this._ts,v=!R,p&&(h||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(F=this._yoyo,_=h+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(_*100+i,s,a);if(m=Yt(f%_),f===l?(x=this._repeat,m=h):(N=Yt(f/_),x=~~N,x&&x===N&&(m=h,x--),m>h&&(m=h)),N=Bs(this._tTime,_),!o&&this._tTime&&N!==x&&this._tTime-N*_-this._dur<=0&&(N=x),F&&x&1&&(m=h-m,U=1),x!==N&&!this._lock){var z=F&&N&1,A=z===(F&&x&1);if(x<N&&(z=!z),o=z?0:f%h?h:f,this._lock=1,this.render(o||(U?0:Yt(x*_)),s,!h)._lock=0,this._tTime=f,!s&&this.parent&&Xn(this,"onRepeat"),this.vars.repeatRefresh&&!U&&(this.invalidate()._lock=1,N=x),o&&o!==this._time||v!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,l=this._tDur,A&&(this._lock=2,o=z?h:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!U&&this.invalidate()),this._lock=0,!this._ts&&!v)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(P=lb(this,Yt(o),Yt(m)),P&&(f-=m-(m=P._start))),this._tTime=f,this._time=m,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&f&&h&&!s&&!N&&(Xn(this,"onStart"),this._tTime!==f))return this;if(m>=o&&i>=0)for(g=this._first;g;){if(S=g._next,(g._act||m>=g._start)&&g._ts&&P!==g){if(g.parent!==this)return this.render(i,s,a);if(g.render(g._ts>0?(m-g._start)*g._ts:(g._dirty?g.totalDuration():g._tDur)+(m-g._start)*g._ts,s,a),m!==this._time||!this._ts&&!v){P=0,S&&(f+=this._zTime=-Bt);break}}g=S}else{g=this._last;for(var w=i<0?i:m;g;){if(S=g._prev,(g._act||w<=g._end)&&g._ts&&P!==g){if(g.parent!==this)return this.render(i,s,a);if(g.render(g._ts>0?(w-g._start)*g._ts:(g._dirty?g.totalDuration():g._tDur)+(w-g._start)*g._ts,s,a||dn&&oh(g)),m!==this._time||!this._ts&&!v){P=0,S&&(f+=this._zTime=w?-Bt:Bt);break}}g=S}}if(P&&!s&&(this.pause(),P.render(m>=o?0:-Bt)._zTime=m>=o?1:-1,this._ts))return this._start=E,ll(this),this.render(i,s,a);this._onUpdate&&!s&&Xn(this,"onUpdate",!0),(f===l&&this._tTime>=this.totalDuration()||!f&&o)&&(E===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((i||!h)&&(f===l&&this._ts>0||!f&&this._ts<0)&&yr(this,1),!s&&!(i<0&&!o)&&(f||o||!l)&&(Xn(this,f===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(Gi(s)||(s=ei(this,s,i)),!(i instanceof Da)){if(Mn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(hn(i))return this.addLabel(i,s);if(Zt(i))i=tn.delayedCall(0,i);else return this}return this!==i?Mi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-ni);for(var l=[],h=this._first;h;)h._start>=o&&(h instanceof tn?s&&l.push(h):(a&&l.push(h),i&&l.push.apply(l,h.getChildren(!0,s,a)))),h=h._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return hn(i)?this.removeLabel(i):Zt(i)?this.killTweensOf(i):(i.parent===this&&ol(this,i),i===this._recent&&(this._recent=this._last),qr(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Yt(Wn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=ei(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=tn.delayedCall(0,s||Ca,a);return o.data="isPause",this._hasPause=1,Mi(this,o,ei(this,i))},t.removePause=function(i){var s=this._first;for(i=ei(this,i);s;)s._start===i&&s.data==="isPause"&&yr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)cr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=ii(i),l=this._first,h=Gi(s),f;l;)l instanceof tn?tb(l._targets,o)&&(h?(!cr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(f=l.getTweensOf(o,s)).length&&a.push.apply(a,f),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=ei(a,i),l=s,h=l.startAt,f=l.onStart,p=l.onStartParams,m=l.immediateRender,g,S=tn.to(a,$n({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(h&&"time"in h?h.time:a._time))/a.timeScale())||Bt,onStart:function(){if(a.pause(),!g){var _=s.duration||Math.abs((o-(h&&"time"in h?h.time:a._time))/a.timeScale());S._dur!==_&&ks(S,_,0,1).render(S._time,!0,!0),g=1}f&&f.apply(S,p||[])}},s));return m?S.render(0):S},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,$n({startAt:{time:ei(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),vd(this,ei(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),vd(this,ei(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Bt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,h;for(i=Yt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(h in l)l[h]>=a&&(l[h]+=i);return qr(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),qr(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=ni,h,f,p;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(p=a.parent;o;)h=o._prev,o._dirty&&o.totalDuration(),f=o._start,f>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Mi(a,o,f-o._delay,1)._lock=0):l=f,f<0&&o._ts&&(s-=f,(!p&&!a._dp||p&&p.smoothChildTiming)&&(a._start+=Yt(f/a._ts),a._time-=f,a._tTime-=f),a.shiftChildren(-f,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=h;ks(a,a===Kt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Kt._ts&&(Up(Kt,$o(i,Kt)),Lp=Wn.frame),Wn.frame>=dd){dd+=Yn.autoSleep||120;var s=Kt._first;if((!s||!s._ts)&&Yn.autoSleep&&Wn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Wn.sleep()}}},e})(Da);$n(Ln.prototype,{_lock:0,_hasPause:0,_forcing:0});var wb=function(e,t,n,i,s,a,o){var l=new Nn(this._pt,e,t,0,1,sm,null,s),h=0,f=0,p,m,g,S,x,_,v,P;for(l.b=n,l.e=i,n+="",i+="",(v=~i.indexOf("random("))&&(i=Ra(i)),a&&(P=[n,i],a(P,e,t),n=P[0],i=P[1]),m=n.match(xc)||[];p=xc.exec(i);)S=p[0],x=i.substring(h,p.index),g?g=(g+1)%5:x.substr(-5)==="rgba("&&(g=1),S!==m[f++]&&(_=parseFloat(m[f-1])||0,l._pt={_next:l._pt,p:x||f===1?x:",",s:_,c:S.charAt(1)==="="?Cs(_,S)-_:parseFloat(S)-_,m:g&&g<4?Math.round:0},h=xc.lastIndex);return l.c=h<i.length?i.substring(h,i.length):"",l.fp=o,(Cp.test(i)||v)&&(l.e=0),this._pt=l,l},lh=function(e,t,n,i,s,a,o,l,h,f){Zt(i)&&(i=i(s||0,e,a));var p=e[t],m=n!=="get"?n:Zt(p)?h?e[t.indexOf("set")||!Zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():p,g=Zt(p)?h?Pb:im:uh,S;if(hn(i)&&(~i.indexOf("random(")&&(i=Ra(i)),i.charAt(1)==="="&&(S=Cs(m,i)+(yn(m)||0),(S||S===0)&&(i=S))),!f||m!==i||Au)return!isNaN(m*i)&&i!==""?(S=new Nn(this._pt,e,t,+m||0,i-(m||0),typeof p=="boolean"?Lb:rm,0,g),h&&(S.fp=h),o&&S.modifier(o,this,e),this._pt=S):(!p&&!(t in e)&&ih(t,i),wb.call(this,e,t,m,i,g,l||Yn.stringFilter,h))},Tb=function(e,t,n,i,s){if(Zt(e)&&(e=xa(e,s,t,n,i)),!bi(e)||e.style&&e.nodeType||Mn(e)||Tp(e))return hn(e)?xa(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=xa(e[o],s,t,n,i);return a},tm=function(e,t,n,i,s,a){var o,l,h,f;if(Vn[e]&&(o=new Vn[e]).init(s,o.rawVars?t[e]:Tb(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Nn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Es))for(h=n._ptLookup[n._targets.indexOf(s)],f=o._props.length;f--;)h[o._props[f]]=l;return o},cr,Au,ch=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,h=i.onUpdate,f=i.runBackwards,p=i.yoyoEase,m=i.keyframes,g=i.autoRevert,S=e._dur,x=e._startAt,_=e._targets,v=e.parent,P=v&&v.data==="nested"?v.vars.targets:_,R=e._overwrite==="auto"&&!Qu,E=e.timeline,N=i.easeReverse||p,F,U,z,A,w,B,J,$,re,le,ne,ue,Q;if(E&&(!m||!s)&&(s="none"),e._ease=Yr(s,Ta.ease),e._rEase=N&&(Yr(N)||e._ease),e._from=!E&&!!i.runBackwards,e._from&&(e.ratio=1),!E||m&&!i.stagger){if($=_[0]?Xr(_[0]).harness:0,ue=$&&i[$.prop],F=Ko(i,rh),x&&(x._zTime<0&&x.progress(1),t<0&&f&&o&&!g?x.render(-1,!0):x.revert(f&&S?zo:QS),x._lazy=0),a){if(yr(e._startAt=tn.set(_,$n({data:"isStart",overwrite:!1,parent:v,immediateRender:!0,lazy:!x&&Un(l),startAt:null,delay:0,onUpdate:h&&function(){return Xn(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn||!o&&!g)&&e._startAt.revert(zo),o&&S&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(f&&S&&!x){if(t&&(o=!1),z=$n({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Un(l),immediateRender:o,stagger:0,parent:v},F),ue&&(z[$.prop]=ue),yr(e._startAt=tn.set(_,z)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn?e._startAt.revert(zo):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Bt,Bt);else if(!t)return}for(e._pt=e._ptCache=0,l=S&&Un(l)||l&&!S,U=0;U<_.length;U++){if(w=_[U],J=w._gsap||ah(_)[U]._gsap,e._ptLookup[U]=le={},Su[J.id]&&mr.length&&Yo(),ne=P===_?U:P.indexOf(w),$&&(re=new $).init(w,ue||F,e,ne,P)!==!1&&(e._pt=A=new Nn(e._pt,w,re.name,0,1,re.render,re,0,re.priority),re._props.forEach(function(Ae){le[Ae]=A}),re.priority&&(B=1)),!$||ue)for(z in F)Vn[z]&&(re=tm(z,F,e,ne,w,P))?re.priority&&(B=1):le[z]=A=lh.call(e,w,z,"get",F[z],ne,P,0,i.stringFilter);e._op&&e._op[U]&&e.kill(w,e._op[U]),R&&e._pt&&(cr=e,Kt.killTweensOf(w,le,e.globalTime(t)),Q=!e.parent,cr=0),e._pt&&l&&(Su[J.id]=1)}B&&am(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!Q,m&&t<=0&&E.render(ni,!0,!0)},Ab=function(e,t,n,i,s,a,o,l){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],f,p,m,g;if(!h)for(h=e._ptCache[t]=[],m=e._ptLookup,g=e._targets.length;g--;){if(f=m[g][t],f&&f.d&&f.d._pt)for(f=f.d._pt;f&&f.p!==t&&f.fp!==t;)f=f._next;if(!f)return Au=1,e.vars[t]="+=0",ch(e,o),Au=0,l?Aa(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(f)}for(g=h.length;g--;)p=h[g],f=p._pt||p,f.s=(i||i===0)&&!s?i:f.s+(i||0)+a*f.c,f.c=n-f.s,p.e&&(p.e=Jt(n)+yn(p.e)),p.b&&(p.b=f.s+yn(p.b))},Cb=function(e,t){var n=e[0]?Xr(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=Fs({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},Rb=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(Mn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,h){return o.push({t:h/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},xa=function(e,t,n,i,s){return Zt(e)?e.call(t,n,i,s):hn(e)&&~e.indexOf("random(")?Ra(e):e},Zo=sh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",nm={};On(Zo+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return nm[r]=1});Zo=Zo.split(",");var tn=(function(r){Ep(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:_a(i))||this;var l=o.vars,h=l.duration,f=l.delay,p=l.immediateRender,m=l.stagger,g=l.overwrite,S=l.keyframes,x=l.defaults,_=l.scrollTrigger,v=i.parent||Kt,P=(Mn(n)||Tp(n)?Gi(n[0]):"length"in i)?[n]:ii(n),R,E,N,F,U,z,A,w;if(o._targets=P.length?ah(P):Aa("GSAP target "+n+" not found. https://gsap.com",!Yn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=g,S||m||Lo(h)||Lo(f)){i=o.vars;var B=i.easeReverse||i.yoyoEase;if(R=o.timeline=new Ln({data:"nested",defaults:x||{},targets:v&&v.data==="nested"?v.vars.targets:P}),R.kill(),R.parent=R._dp=Ui(o),R._start=0,m||Lo(h)||Lo(f)){if(F=P.length,A=m&&Hp(m),bi(m))for(U in m)~Zo.indexOf(U)&&(w||(w={}),w[U]=m[U]);for(E=0;E<F;E++)N=Ko(i,nm),N.stagger=0,B&&(N.easeReverse=B),w&&Fs(N,w),z=P[E],N.duration=+xa(h,Ui(o),E,z,P),N.delay=(+xa(f,Ui(o),E,z,P)||0)-o._delay,!m&&F===1&&N.delay&&(o._delay=f=N.delay,o._start+=f,N.delay=0),R.to(z,N,A?A(E,z,P):0),R._ease=Dt.none;R.duration()?h=f=0:o.timeline=0}else if(S){_a($n(R.vars.defaults,{ease:"none"})),R._ease=Yr(S.ease||i.ease||"none");var J=0,$,re,le;if(Mn(S))S.forEach(function(ne){return R.to(P,ne,">")}),R.duration();else{N={};for(U in S)U==="ease"||U==="easeEach"||Rb(U,S[U],N,S.easeEach);for(U in N)for($=N[U].sort(function(ne,ue){return ne.t-ue.t}),J=0,E=0;E<$.length;E++)re=$[E],le={ease:re.e,duration:(re.t-(E?$[E-1].t:0))/100*h},le[U]=re.v,R.to(P,le,J),J+=le.duration;R.duration()<h&&R.to({},{duration:h-R.duration()})}}h||o.duration(h=R.duration())}else o.timeline=0;return g===!0&&!Qu&&(cr=Ui(o),Kt.killTweensOf(P),cr=0),Mi(v,Ui(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(p||!h&&!S&&o._start===Yt(v._time)&&Un(p)&&sb(Ui(o))&&v.data!=="nested")&&(o._tTime=-Bt,o.render(Math.max(0,-f)||0)),_&&kp(Ui(o),_),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,h=this._dur,f=i<0,p=i>l-Bt&&!f?l:i<Bt?0:i,m,g,S,x,_,v,P,R;if(!h)ob(this,i,s,a);else if(p!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==f||this._lazy){if(m=p,R=this.timeline,this._repeat){if(x=h+this._rDelay,this._repeat<-1&&f)return this.totalTime(x*100+i,s,a);if(m=Yt(p%x),p===l?(S=this._repeat,m=h):(_=Yt(p/x),S=~~_,S&&S===_?(m=h,S--):m>h&&(m=h)),v=this._yoyo&&S&1,v&&(m=h-m),_=Bs(this._tTime,x),m===o&&!a&&this._initted&&S===_)return this._tTime=p,this;S!==_&&this.vars.repeatRefresh&&!v&&!this._lock&&m!==x&&this._initted&&(this._lock=a=1,this.render(Yt(x*S),!0).invalidate()._lock=0)}if(!this._initted){if(zp(this,f?i:m,a,s,p))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&S!==_))return this;if(h!==this._dur)return this.render(i,s,a)}if(this._rEase){var E=m<o;if(E!==this._inv){var N=E?o:h-o;this._inv=E,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=N?(E?-1:1)/N:0,this._invScale=E?-this.ratio:1-this.ratio,this._invEase=E?this._rEase:this._ease}this.ratio=P=this._invRatio+this._invScale*this._invEase((m-this._invTime)*this._invRecip)}else this.ratio=P=this._ease(m/h);if(this._from&&(this.ratio=P=1-P),this._tTime=p,this._time=m,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&p&&!s&&!_&&(Xn(this,"onStart"),this._tTime!==p))return this;for(g=this._pt;g;)g.r(P,g.d),g=g._next;R&&R.render(i<0?i:R._dur*R._ease(m/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(f&&bu(this,i,s,a),Xn(this,"onUpdate")),this._repeat&&S!==_&&this.vars.onRepeat&&!s&&this.parent&&Xn(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(f&&!this._onUpdate&&bu(this,i,!0,!0),(i||!h)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&yr(this,1),!s&&!(f&&!o)&&(p||o||v)&&(Xn(this,p===l?"onComplete":"onReverseComplete",!0),this._prom&&!(p<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){Pa||Wn.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),f;return this._initted||ch(this,h),f=this._ease(h/this._dur),Ab(this,i,s,a,o,f,h,l)?this.resetTo(i,s,a,o,1):(cl(this,0),this.parent||Fp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?fa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,cr&&cr.vars.overwrite!==!0)._first||fa(this),this.parent&&a!==this.timeline.totalDuration()&&ks(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?ii(i):o,h=this._ptLookup,f=this._pt,p,m,g,S,x,_,v;if((!s||s==="all")&&ib(o,l))return s==="all"&&(this._pt=0),fa(this);for(p=this._op=this._op||[],s!=="all"&&(hn(s)&&(x={},On(s,function(P){return x[P]=1}),s=x),s=Cb(o,s)),v=o.length;v--;)if(~l.indexOf(o[v])){m=h[v],s==="all"?(p[v]=s,S=m,g={}):(g=p[v]=p[v]||{},S=s);for(x in S)_=m&&m[x],_&&((!("kill"in _.d)||_.d.kill(x)===!0)&&ol(this,_,"_pt"),delete m[x]),g!=="all"&&(g[x]=1)}return this._initted&&!this._pt&&f&&fa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return ya(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return ya(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Kt.killTweensOf(i,s,a)},e})(Da);$n(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});On("staggerTo,staggerFrom,staggerFromTo",function(r){tn[r]=function(){var e=new Ln,t=Eu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var uh=function(e,t,n){return e[t]=n},im=function(e,t,n){return e[t](n)},Pb=function(e,t,n,i){return e[t](i.fp,n)},Db=function(e,t,n){return e.setAttribute(t,n)},hh=function(e,t){return Zt(e[t])?im:eh(e[t])&&e.setAttribute?Db:uh},rm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Lb=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},sm=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},fh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Ib=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},Ub=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?ol(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Ob=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},am=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Nn=(function(){function r(t,n,i,s,a,o,l,h,f){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||rm,this.d=l||this,this.set=h||uh,this.pr=f||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Ob,this.m=n,this.mt=s,this.tween=i},r})();On(sh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return rh[r]=1});Kn.TweenMax=Kn.TweenLite=tn;Kn.TimelineLite=Kn.TimelineMax=Ln;Kt=new Ln({sortChildren:!1,defaults:Ta,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Yn.stringFilter=Jp;var Kr=[],Vo={},Nb=[],yd=0,Fb=0,wc=function(e){return(Vo[e]||Nb).map(function(t){return t()})},La=function(){var e=Date.now(),t=[];e-yd>2&&(wc("matchMediaInit"),Kr.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,h;for(o in i)a=_i.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,h=1);h&&(n.revert(),l&&t.push(n))}),wc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),yd=e,wc("matchMedia"))},om=(function(){function r(t,n){this.selector=n&&wu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Fb++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Zt(n)&&(s=i,i=n,n=Zt);var a=this,o=function(){var h=Xt,f=a.selector,p;return h&&h!==a&&h.data.push(a),s&&(a.selector=wu(s)),Xt=a,p=i.apply(a,arguments),Zt(p)&&a._r.push(p),Xt=h,a.selector=f,a.isReverted=!1,p};return a.last=o,n===Zt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Xt;Xt=null,n(this),Xt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,h;l--;)h=s.data[l],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(f){return o.splice(o.indexOf(f),1)}));for(o.map(function(f){return{g:f._dur||f._delay||f._sat&&!f._sat.vars.immediateRender?f.globalTime(0):-1/0,t:f}}).sort(function(f,p){return p.g-f.g||-1/0}).forEach(function(f){return f.t.revert(n)}),l=s.data.length;l--;)h=s.data[l],h instanceof Ln?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof tn)&&h.revert&&h.revert(n);s._r.forEach(function(f){return f(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Kr.length;a--;)Kr[a].id===this.id&&Kr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(La):o.removeEventListener("change",La)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),Bb=(function(){function r(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){bi(n)||(n={matches:n});var a=new om(0,s||this.scope),o=a.conditions={},l,h,f;Xt&&!a.selector&&(a.selector=Xt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(h in n)h==="all"?f=1:(l=_i.matchMedia(n[h]),l&&(Kr.indexOf(a)<0&&Kr.push(a),(o[h]=l.matches)&&(f=1),l.addListener?l.addListener(La):l.addEventListener("change",La),(a._mqs||(a._mqs=[])).push(l)));return f&&i(a,function(p){return a.add(null,p)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Jo={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return $p(i)})},timeline:function(e){return new Ln(e)},getTweensOf:function(e,t){return Kt.getTweensOf(e,t)},getProperty:function(e,t,n,i){hn(e)&&(e=ii(e)[0]);var s=Xr(e||{}).get,a=n?Np:Op;return n==="native"&&(n=""),e&&(t?a((Vn[t]&&Vn[t].get||s)(e,t,n,i)):function(o,l,h){return a((Vn[o]&&Vn[o].get||s)(e,o,l,h))})},quickSetter:function(e,t,n){if(e=ii(e),e.length>1){var i=e.map(function(f){return Bn.quickSetter(f,t,n)}),s=i.length;return function(f){for(var p=s;p--;)i[p](f)}}e=e[0]||{};var a=Vn[t],o=Xr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,h=a?function(f){var p=new a;Es._pt=0,p.init(e,n?f+n:f,Es,0,[e]),p.render(1,p),Es._pt&&fh(1,Es)}:o.set(e,l);return a?h:function(f){return h(e,l,n?f+n:f,o,1)}},quickTo:function(e,t,n){var i,s=Bn.to(e,$n((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,h,f){return s.resetTo(t,l,h,f)};return a.tween=s,a},isTweening:function(e){return Kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yr(e.ease,Ta.ease)),pd(Ta,e||{})},config:function(e){return pd(Yn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Vn[o]&&!Kn[o]&&Aa(t+" effect requires "+o+" plugin.")}),Mc[t]=function(o,l,h){return n(ii(o),$n(l||{},s),h)},a&&(Ln.prototype[t]=function(o,l,h){return this.add(Mc[t](o,bi(l)?l:(h=l)&&{},this),h)})},registerEase:function(e,t){Dt[e]=Yr(t)},parseEase:function(e,t){return arguments.length?Yr(e,t):Dt},getById:function(e){return Kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Ln(e),i,s;for(n.smoothChildTiming=Un(e.smoothChildTiming),Kt.remove(n),n._dp=0,n._time=n._tTime=Kt._time,i=Kt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&Mi(n,i,i._start-i._delay),i=s;return Mi(Kt,n,0),n},context:function(e,t){return e?new om(e,t):Xt},matchMedia:function(e){return new Bb(e)},matchMediaRefresh:function(){return Kr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||La()},addEventListener:function(e,t){var n=Vo[e]||(Vo[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Vo[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:mb,wrapYoyo:gb,distribute:Hp,random:Xp,snap:Wp,normalize:pb,getUnit:yn,clamp:ub,splitColor:jp,toArray:ii,selector:wu,mapRange:Yp,pipe:fb,unitize:db,interpolate:vb,shuffle:Vp},install:Pp,effects:Mc,ticker:Wn,updateRoot:Ln.updateRoot,plugins:Vn,globalTimeline:Kt,core:{PropTween:Nn,globals:Dp,Tween:tn,Timeline:Ln,Animation:Da,getCache:Xr,_removeLinkedListItem:ol,reverting:function(){return dn},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return Qu=e}}};On("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Jo[r]=tn[r]});Wn.add(Ln.updateRoot);Es=Jo.to({},{duration:0});var kb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},zb=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=kb(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},Tc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,h;if(hn(s)&&(l={},On(s,function(f){return l[f]=1}),s=l),t){l={};for(h in s)l[h]=t(s[h]);s=l}zb(o,s)}}}},Bn=Jo.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Tc("roundProps",Tu),Tc("modifiers"),Tc("snap",Wp))||Jo;tn.version=Ln.version=Bn.version="3.15.1";Rp=1;th()&&zs();Dt.Power0;Dt.Power1;Dt.Power2;Dt.Power3;Dt.Power4;Dt.Linear;Dt.Quad;Dt.Cubic;Dt.Quart;Dt.Quint;Dt.Strong;Dt.Elastic;Dt.Back;Dt.SteppedEase;Dt.Bounce;Dt.Sine;Dt.Expo;Dt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var xd,ur,Rs,dh,Wr,Md,ph,Gb=function(){return typeof window<"u"},Vi={},Br=180/Math.PI,Ps=Math.PI/180,ys=Math.atan2,Sd=1e8,mh=/([A-Z])/g,Vb=/(left|right|width|margin|padding|x)/i,Hb=/[\s,\(]\S/,Si={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Cu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Wb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Xb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},qb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Yb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},lm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},cm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Kb=function(e,t,n){return e.style[t]=n},$b=function(e,t,n){return e.style.setProperty(t,n)},jb=function(e,t,n){return e._gsap[t]=n},Zb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Jb=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},Qb=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},jt="transform",Fn=jt+"Origin",eE=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in Vi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Si[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Oi(i,o)}):this.tfm[e]=a.x?a[e]:Oi(i,e),e===Fn&&(this.tfm.zOrigin=a.zOrigin);else return Si.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(jt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Fn,t,"")),e=jt}(s||t)&&this.props.push(e,t,s[e])},um=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},tE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(mh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=ph(),(!s||!s.isStart)&&!n[jt]&&(um(n),i.zOrigin&&n[Fn]&&(n[Fn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},hm=function(e,t){var n={target:e,props:[],revert:tE,save:eE};return e._gsap||Bn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},fm,Ru=function(e,t){var n=ur.createElementNS?ur.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ur.createElement(e);return n&&n.style?n:ur.createElement(e)},qn=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(mh,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Gs(t)||t,1)||""},bd="O,Moz,ms,Ms,Webkit".split(","),Gs=function(e,t,n){var i=t||Wr,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(bd[a]+e in s););return a<0?null:(a===3?"ms":a>=0?bd[a]:"")+e},Pu=function(){Gb()&&window.document&&(xd=window,ur=xd.document,Rs=ur.documentElement,Wr=Ru("div")||{style:{}},Ru("div"),jt=Gs(jt),Fn=jt+"Origin",Wr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",fm=!!Gs("perspective"),ph=Bn.core.reverting,dh=1)},Ed=function(e){var t=e.ownerSVGElement,n=Ru("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Rs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Rs.removeChild(n),s},wd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},dm=function(e){var t,n;try{t=e.getBBox()}catch{t=Ed(e),n=1}return t&&(t.width||t.height)||n||(t=Ed(e)),t&&!t.width&&!t.x&&!t.y?{x:+wd(e,["x","cx","x1"])||0,y:+wd(e,["y","cy","y1"])||0,width:0,height:0}:t},pm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&dm(e))},xr=function(e,t){if(t){var n=e.style,i;t in Vi&&t!==Fn&&(t=jt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(mh,"-$1").toLowerCase())):n.removeAttribute(t)}},hr=function(e,t,n,i,s,a){var o=new Nn(e._pt,t,n,0,1,a?cm:lm);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Td={deg:1,rad:1,turn:1},nE={grid:1,flex:1},Mr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Wr.style,l=Vb.test(t),h=e.tagName.toLowerCase()==="svg",f=(h?"client":"offset")+(l?"Width":"Height"),p=100,m=i==="px",g=i==="%",S,x,_,v;if(i===a||!s||Td[i]||Td[a])return s;if(a!=="px"&&!m&&(s=r(e,t,n,"px")),v=e.getCTM&&pm(e),(g||a==="%")&&(Vi[t]||~t.indexOf("adius")))return S=v?e.getBBox()[l?"width":"height"]:e[f],Jt(g?s/S*p:s/100*S);if(o[l?"width":"height"]=p+(m?a:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!h?e:e.parentNode,v&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===ur||!x.appendChild)&&(x=ur.body),_=x._gsap,_&&g&&_.width&&l&&_.time===Wn.time&&!_.uncache)return Jt(s/_.width*p);if(g&&(t==="height"||t==="width")){var P=e.style[t];e.style[t]=p+i,S=e[f],P?e.style[t]=P:xr(e,t)}else(g||a==="%")&&!nE[qn(x,"display")]&&(o.position=qn(e,"position")),x===e&&(o.position="static"),x.appendChild(Wr),S=Wr[f],x.removeChild(Wr),o.position="absolute";return l&&g&&(_=Xr(x),_.time=Wn.time,_.width=x[f]),Jt(m?S*s/p:S&&s?p/S*s:0)},Oi=function(e,t,n,i){var s;return dh||Pu(),t in Si&&t!=="transform"&&(t=Si[t],~t.indexOf(",")&&(t=t.split(",")[0])),Vi[t]&&t!=="transform"?(s=Ua(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:el(qn(e,Fn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Qo[t]&&Qo[t](e,t,n)||qn(e,t)||Ip(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Mr(e,t,s,n)+n:s},iE=function(e,t,n,i){if(!n||n==="none"){var s=Gs(t,e,1),a=s&&qn(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=qn(e,"borderTopColor"))}var o=new Nn(this._pt,e.style,t,0,1,sm),l=0,h=0,f,p,m,g,S,x,_,v,P,R,E,N;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=qn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=qn(e,t)||i,x?e.style[t]=x:xr(e,t)),f=[n,i],Jp(f),n=f[0],i=f[1],m=n.match(bs)||[],N=i.match(bs)||[],N.length){for(;p=bs.exec(i);)_=p[0],P=i.substring(l,p.index),S?S=(S+1)%5:(P.substr(-5)==="rgba("||P.substr(-5)==="hsla(")&&(S=1),_!==(x=m[h++]||"")&&(g=parseFloat(x)||0,E=x.substr((g+"").length),_.charAt(1)==="="&&(_=Cs(g,_)+E),v=parseFloat(_),R=_.substr((v+"").length),l=bs.lastIndex-R.length,R||(R=R||Yn.units[t]||E,l===i.length&&(i+=R,o.e+=R)),E!==R&&(g=Mr(e,t,x,R)||0),o._pt={_next:o._pt,p:P||h===1?P:",",s:g,c:v-g,m:S&&S<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?cm:lm;return Cp.test(i)&&(o.e=0),this._pt=o,o},Ad={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},rE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Ad[n]||n,t[1]=Ad[i]||i,t.join(" ")},sE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,h;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),h=s.length;--h>-1;)o=s[h],Vi[o]&&(l=1,o=o==="transformOrigin"?Fn:jt),xr(n,o);l&&(xr(n,jt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ua(n,1),a.uncache=1,um(i)))}},Qo={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Nn(e._pt,t,n,0,0,sE);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},Ia=[1,0,0,1,0,0],mm={},gm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Cd=function(e){var t=qn(e,jt);return gm(t)?Ia:t.substr(7).match(Ap).map(Jt)},gh=function(e,t){var n=e._gsap||Xr(e),i=e.style,s=Cd(e),a,o,l,h;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ia:s):(s===Ia&&!e.offsetParent&&e!==Rs&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,o=e.nextElementSibling,Rs.appendChild(e)),s=Cd(e),l?i.display=l:xr(e,"display"),h&&(o?a.insertBefore(e,o):a?a.appendChild(e):Rs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Du=function(e,t,n,i,s,a){var o=e._gsap,l=s||gh(e,!0),h=o.xOrigin||0,f=o.yOrigin||0,p=o.xOffset||0,m=o.yOffset||0,g=l[0],S=l[1],x=l[2],_=l[3],v=l[4],P=l[5],R=t.split(" "),E=parseFloat(R[0])||0,N=parseFloat(R[1])||0,F,U,z,A;n?l!==Ia&&(U=g*_-S*x)&&(z=E*(_/U)+N*(-x/U)+(x*P-_*v)/U,A=E*(-S/U)+N*(g/U)-(g*P-S*v)/U,E=z,N=A):(F=dm(e),E=F.x+(~R[0].indexOf("%")?E/100*F.width:E),N=F.y+(~(R[1]||R[0]).indexOf("%")?N/100*F.height:N)),i||i!==!1&&o.smooth?(v=E-h,P=N-f,o.xOffset=p+(v*g+P*x)-v,o.yOffset=m+(v*S+P*_)-P):o.xOffset=o.yOffset=0,o.xOrigin=E,o.yOrigin=N,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Fn]="0px 0px",a&&(hr(a,o,"xOrigin",h,E),hr(a,o,"yOrigin",f,N),hr(a,o,"xOffset",p,o.xOffset),hr(a,o,"yOffset",m,o.yOffset)),e.setAttribute("data-svg-origin",E+" "+N)},Ua=function(e,t){var n=e._gsap||new em(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),h=qn(e,Fn)||"0",f,p,m,g,S,x,_,v,P,R,E,N,F,U,z,A,w,B,J,$,re,le,ne,ue,Q,Ae,Le,We,ot,Et,he,Se;return f=p=m=x=_=v=P=R=E=0,g=S=1,n.svg=!!(e.getCTM&&pm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[jt]!=="none"?l[jt]:"")),i.scale=i.rotate=i.translate="none"),U=gh(e,n.svg),n.svg&&(n.uncache?(Q=e.getBBox(),h=n.xOrigin-Q.x+"px "+(n.yOrigin-Q.y)+"px",ue=""):ue=!t&&e.getAttribute("data-svg-origin"),Du(e,ue||h,!!ue||n.originIsAbsolute,n.smooth!==!1,U)),N=n.xOrigin||0,F=n.yOrigin||0,U!==Ia&&(B=U[0],J=U[1],$=U[2],re=U[3],f=le=U[4],p=ne=U[5],U.length===6?(g=Math.sqrt(B*B+J*J),S=Math.sqrt(re*re+$*$),x=B||J?ys(J,B)*Br:0,P=$||re?ys($,re)*Br+x:0,P&&(S*=Math.abs(Math.cos(P*Ps))),n.svg&&(f-=N-(N*B+F*$),p-=F-(N*J+F*re))):(Se=U[6],Et=U[7],Le=U[8],We=U[9],ot=U[10],he=U[11],f=U[12],p=U[13],m=U[14],z=ys(Se,ot),_=z*Br,z&&(A=Math.cos(-z),w=Math.sin(-z),ue=le*A+Le*w,Q=ne*A+We*w,Ae=Se*A+ot*w,Le=le*-w+Le*A,We=ne*-w+We*A,ot=Se*-w+ot*A,he=Et*-w+he*A,le=ue,ne=Q,Se=Ae),z=ys(-$,ot),v=z*Br,z&&(A=Math.cos(-z),w=Math.sin(-z),ue=B*A-Le*w,Q=J*A-We*w,Ae=$*A-ot*w,he=re*w+he*A,B=ue,J=Q,$=Ae),z=ys(J,B),x=z*Br,z&&(A=Math.cos(z),w=Math.sin(z),ue=B*A+J*w,Q=le*A+ne*w,J=J*A-B*w,ne=ne*A-le*w,B=ue,le=Q),_&&Math.abs(_)+Math.abs(x)>359.9&&(_=x=0,v=180-v),g=Jt(Math.sqrt(B*B+J*J+$*$)),S=Jt(Math.sqrt(ne*ne+Se*Se)),z=ys(le,ne),P=Math.abs(z)>2e-4?z*Br:0,E=he?1/(he<0?-he:he):0),n.svg&&(ue=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!gm(qn(e,jt)),ue&&e.setAttribute("transform",ue))),Math.abs(P)>90&&Math.abs(P)<270&&(s?(g*=-1,P+=x<=0?180:-180,x+=x<=0?180:-180):(S*=-1,P+=P<=0?180:-180)),t=t||n.uncache,n.x=f-((n.xPercent=f&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-f)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=p-((n.yPercent=p&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-p)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=m+a,n.scaleX=Jt(g),n.scaleY=Jt(S),n.rotation=Jt(x)+o,n.rotationX=Jt(_)+o,n.rotationY=Jt(v)+o,n.skewX=P+o,n.skewY=R+o,n.transformPerspective=E+a,(n.zOrigin=parseFloat(h.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Fn]=el(h)),n.xOffset=n.yOffset=0,n.force3D=Yn.force3D,n.renderTransform=n.svg?oE:fm?vm:aE,n.uncache=0,n},el=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ac=function(e,t,n){var i=yn(t);return Jt(parseFloat(t)+parseFloat(Mr(e,"x",n+"px",i)))+i},aE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,vm(e,t)},Or="0deg",ca="0px",Nr=") ",vm=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,h=n.rotation,f=n.rotationY,p=n.rotationX,m=n.skewX,g=n.skewY,S=n.scaleX,x=n.scaleY,_=n.transformPerspective,v=n.force3D,P=n.target,R=n.zOrigin,E="",N=v==="auto"&&e&&e!==1||v===!0;if(R&&(p!==Or||f!==Or)){var F=parseFloat(f)*Ps,U=Math.sin(F),z=Math.cos(F),A;F=parseFloat(p)*Ps,A=Math.cos(F),a=Ac(P,a,U*A*-R),o=Ac(P,o,-Math.sin(F)*-R),l=Ac(P,l,z*A*-R+R)}_!==ca&&(E+="perspective("+_+Nr),(i||s)&&(E+="translate("+i+"%, "+s+"%) "),(N||a!==ca||o!==ca||l!==ca)&&(E+=l!==ca||N?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Nr),h!==Or&&(E+="rotate("+h+Nr),f!==Or&&(E+="rotateY("+f+Nr),p!==Or&&(E+="rotateX("+p+Nr),(m!==Or||g!==Or)&&(E+="skew("+m+", "+g+Nr),(S!==1||x!==1)&&(E+="scale("+S+", "+x+Nr),P.style[jt]=E||"translate(0, 0)"},oE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,h=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,g=n.target,S=n.xOrigin,x=n.yOrigin,_=n.xOffset,v=n.yOffset,P=n.forceCSS,R=parseFloat(a),E=parseFloat(o),N,F,U,z,A;l=parseFloat(l),h=parseFloat(h),f=parseFloat(f),f&&(f=parseFloat(f),h+=f,l+=f),l||h?(l*=Ps,h*=Ps,N=Math.cos(l)*p,F=Math.sin(l)*p,U=Math.sin(l-h)*-m,z=Math.cos(l-h)*m,h&&(f*=Ps,A=Math.tan(h-f),A=Math.sqrt(1+A*A),U*=A,z*=A,f&&(A=Math.tan(f),A=Math.sqrt(1+A*A),N*=A,F*=A)),N=Jt(N),F=Jt(F),U=Jt(U),z=Jt(z)):(N=p,z=m,F=U=0),(R&&!~(a+"").indexOf("px")||E&&!~(o+"").indexOf("px"))&&(R=Mr(g,"x",a,"px"),E=Mr(g,"y",o,"px")),(S||x||_||v)&&(R=Jt(R+S-(S*N+x*U)+_),E=Jt(E+x-(S*F+x*z)+v)),(i||s)&&(A=g.getBBox(),R=Jt(R+i/100*A.width),E=Jt(E+s/100*A.height)),A="matrix("+N+","+F+","+U+","+z+","+R+","+E+")",g.setAttribute("transform",A),P&&(g.style[jt]=A)},lE=function(e,t,n,i,s){var a=360,o=hn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Br:1),h=l-i,f=i+h+"deg",p,m;return o&&(p=s.split("_")[1],p==="short"&&(h%=a,h!==h%(a/2)&&(h+=h<0?a:-a)),p==="cw"&&h<0?h=(h+a*Sd)%a-~~(h/a)*a:p==="ccw"&&h>0&&(h=(h-a*Sd)%a-~~(h/a)*a)),e._pt=m=new Nn(e._pt,t,n,i,h,Wb),m.e=f,m.u="deg",e._props.push(n),m},Rd=function(e,t){for(var n in t)e[n]=t[n];return e},cE=function(e,t,n){var i=Rd({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,h,f,p,m,g,S;i.svg?(h=n.getAttribute("transform"),n.setAttribute("transform",""),a[jt]=t,o=Ua(n,1),xr(n,jt),n.setAttribute("transform",h)):(h=getComputedStyle(n)[jt],a[jt]=t,o=Ua(n,1),a[jt]=h);for(l in Vi)h=i[l],f=o[l],h!==f&&s.indexOf(l)<0&&(g=yn(h),S=yn(f),p=g!==S?Mr(n,l,h,S):parseFloat(h),m=parseFloat(f),e._pt=new Nn(e._pt,o,l,p,m-p,Cu),e._pt.u=S||0,e._props.push(l));Rd(o,i)};On("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Qo[e>1?"border"+r:r]=function(o,l,h,f,p){var m,g;if(arguments.length<4)return m=a.map(function(S){return Oi(o,S,h)}),g=m.join(" "),g.split(m[0]).length===5?m[0]:g;m=(f+"").split(" "),g={},a.forEach(function(S,x){return g[S]=m[x]=m[x]||m[(x-1)/2|0]}),o.init(l,g,p)}});var _m={name:"css",register:Pu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,h,f,p,m,g,S,x,_,v,P,R,E,N,F,U,z,A;dh||Pu(),this.styles=this.styles||hm(e),z=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(f=t[x],!(Vn[x]&&tm(x,t,n,i,e,s)))){if(g=typeof f,S=Qo[x],g==="function"&&(f=f.call(n,i,e,s),g=typeof f),g==="string"&&~f.indexOf("random(")&&(f=Ra(f)),S)S(this,e,x,f,n)&&(U=1);else if(x.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(x)+"").trim(),f+="",gr.lastIndex=0,gr.test(h)||(_=yn(h),v=yn(f),v?_!==v&&(h=Mr(e,x,h,v)+v):_&&(f+=_)),this.add(o,"setProperty",h,f,i,s,0,0,x),a.push(x),z.push(x,0,o[x]);else if(g!=="undefined"){if(l&&x in l?(h=typeof l[x]=="function"?l[x].call(n,i,e,s):l[x],hn(h)&&~h.indexOf("random(")&&(h=Ra(h)),yn(h+"")||h==="auto"||(h+=Yn.units[x]||yn(Oi(e,x))||""),(h+"").charAt(1)==="="&&(h=Oi(e,x))):h=Oi(e,x),m=parseFloat(h),P=g==="string"&&f.charAt(1)==="="&&f.substr(0,2),P&&(f=f.substr(2)),p=parseFloat(f),x in Si&&(x==="autoAlpha"&&(m===1&&Oi(e,"visibility")==="hidden"&&p&&(m=0),z.push("visibility",0,o.visibility),hr(this,o,"visibility",m?"inherit":"hidden",p?"inherit":"hidden",!p)),x!=="scale"&&x!=="transform"&&(x=Si[x],~x.indexOf(",")&&(x=x.split(",")[0]))),R=x in Vi,R){if(this.styles.save(x),A=f,g==="string"&&f.substring(0,6)==="var(--"){if(f=qn(e,f.substring(4,f.indexOf(")"))),f.substring(0,5)==="calc("){var w=e.style.perspective;e.style.perspective=f,f=qn(e,"perspective"),w?e.style.perspective=w:xr(e,"perspective")}p=parseFloat(f)}if(E||(N=e._gsap,N.renderTransform&&!t.parseTransform||Ua(e,t.parseTransform),F=t.smoothOrigin!==!1&&N.smooth,E=this._pt=new Nn(this._pt,o,jt,0,1,N.renderTransform,N,0,-1),E.dep=1),x==="scale")this._pt=new Nn(this._pt,N,"scaleY",N.scaleY,(P?Cs(N.scaleY,P+p):p)-N.scaleY||0,Cu),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){z.push(Fn,0,o[Fn]),f=rE(f),N.svg?Du(e,f,0,F,0,this):(v=parseFloat(f.split(" ")[2])||0,v!==N.zOrigin&&hr(this,N,"zOrigin",N.zOrigin,v),hr(this,o,x,el(h),el(f)));continue}else if(x==="svgOrigin"){Du(e,f,1,F,0,this);continue}else if(x in mm){lE(this,N,x,m,P?Cs(m,P+f):f);continue}else if(x==="smoothOrigin"){hr(this,N,"smooth",N.smooth,f);continue}else if(x==="force3D"){N[x]=f;continue}else if(x==="transform"){cE(this,f,e);continue}}else x in o||(x=Gs(x)||x);if(R||(p||p===0)&&(m||m===0)&&!Hb.test(f)&&x in o)_=(h+"").substr((m+"").length),p||(p=0),v=yn(f)||(x in Yn.units?Yn.units[x]:_),_!==v&&(m=Mr(e,x,h,v)),this._pt=new Nn(this._pt,R?N:o,x,m,(P?Cs(m,P+p):p)-m,!R&&(v==="px"||x==="zIndex")&&t.autoRound!==!1?Yb:Cu),this._pt.u=v||0,R&&A!==f?(this._pt.b=h,this._pt.e=A,this._pt.r=qb):_!==v&&v!=="%"&&(this._pt.b=h,this._pt.r=Xb);else if(x in o)iE.call(this,e,x,h,P?P+f:f);else if(x in e)this.add(e,x,h||e[x],P?P+f:f,i,s);else if(x!=="parseTransform"){ih(x,f);continue}R||(x in o?z.push(x,0,o[x]):typeof e[x]=="function"?z.push(x,2,e[x]()):z.push(x,1,h||e[x])),a.push(x)}}U&&am(this)},render:function(e,t){if(t.tween._time||!ph())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Oi,aliases:Si,getSetter:function(e,t,n){var i=Si[t];return i&&i.indexOf(",")<0&&(t=i),t in Vi&&t!==Fn&&(e._gsap.x||Oi(e,"x"))?n&&Md===n?t==="scale"?Zb:jb:(Md=n||{})&&(t==="scale"?Jb:Qb):e.style&&!eh(e.style[t])?Kb:~t.indexOf("-")?$b:hh(e,t)},core:{_removeProperty:xr,_getMatrix:gh}};Bn.utils.checkPrefix=Gs;Bn.core.getStyleSaver=hm;(function(r,e,t,n){var i=On(r+","+e+","+t,function(s){Vi[s]=1});On(e,function(s){Yn.units[s]="deg",mm[s]=1}),Si[i[13]]=r+","+e,On(n,function(s){var a=s.split(":");Si[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");On("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Yn.units[r]="px"});Bn.registerPlugin(_m);var sn=Bn.registerPlugin(_m)||Bn;sn.core.Tween;const uE=768,tl=.88,ym=.065,Lu=.044;function xm(r,e,t){const n=new Ku,i=-r/2,s=-e/2,a=Math.min(t,r/2,e/2);return n.moveTo(i+a,s),n.lineTo(i+r-a,s),n.quadraticCurveTo(i+r,s,i+r,s+a),n.lineTo(i+r,s+e-a),n.quadraticCurveTo(i+r,s+e,i+r-a,s+e),n.lineTo(i+a,s+e),n.quadraticCurveTo(i,s+e,i,s+e-a),n.lineTo(i,s+a),n.quadraticCurveTo(i,s,i+a,s),n}function hE(r,e,t){const n=xm(r,e,t),i=new ju(n,6),s=i.getAttribute("position"),a=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){const l=s.getX(o),h=s.getY(o);a[o*2]=(l+r/2)/r,a[o*2+1]=(h+e/2)/e}return i.setAttribute("uv",new mi(a,2)),{geometry:i,baseUvs:a.slice()}}function fE(r,e,t){const n=xm(r,e,t),i=new $u(n,{depth:Lu,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.014,bevelThickness:.014});return i.translate(0,0,-Lu/2),i}function dE(){const r=document.createElement("canvas");r.width=256,r.height=256;const e=r.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#14151a"),t.addColorStop(.5,"#0b0c10"),t.addColorStop(1,"#171920"),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255, 255, 255, 0.06)",e.lineWidth=2,e.strokeRect(10,10,236,236);const n=new pp(r);return n.colorSpace=An,n.needsUpdate=!0,n}class pE{cache=new Map;inflight=new Map;emptyTexture;maxAnisotropy;constructor(e){this.maxAnisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),this.emptyTexture=dE()}getEmptyTexture(){return this.emptyTexture}async getTexture(e){const t=this.cache.get(e.id);if(t)return t;const n=this.inflight.get(e.id);if(n)return n;const i=this.loadTexture(e).finally(()=>{this.inflight.delete(e.id)});return this.inflight.set(e.id,i),i}async loadTexture(e){let t=null,n=null,i=null;try{typeof createImageBitmap=="function"&&(t=await createImageBitmap(e.imageBlob))}catch{t=null}let s=0,a=0,o;t?(s=t.width,a=t.height,o=t):(i=URL.createObjectURL(e.imageBlob),n=await new Promise((x,_)=>{const v=new Image;v.onload=()=>x(v),v.onerror=()=>_(new Error("Failed to load texture")),v.src=i}),s=n.naturalWidth||n.width,a=n.naturalHeight||n.height,o=n);const l=Math.min(1,uE/Math.max(s,a,1)),h=Math.max(2,Math.round(s*l)),f=Math.max(2,Math.round(a*l)),p=document.createElement("canvas");p.width=h,p.height=f;const m=p.getContext("2d");m&&(m.clearRect(0,0,h,f),m.drawImage(o,0,0,h,f)),t&&t.close(),i&&URL.revokeObjectURL(i);const g=new pp(p);g.colorSpace=An,g.minFilter=or,g.magFilter=fi,g.anisotropy=this.maxAnisotropy,g.generateMipmaps=!0,g.needsUpdate=!0;const S={texture:g,aspect:s/Math.max(a,1),hasAlpha:e.metadata.type==="image/png"||e.metadata.type==="image/webp"};return this.cache.set(e.id,S),S}disposeByIds(e){for(const t of e){const n=this.cache.get(t);n&&(n.texture.dispose(),this.cache.delete(t))}}disposeAll(){for(const e of this.cache.values())e.texture.dispose();this.cache.clear(),this.emptyTexture.dispose()}}class mE{chassisGeometry;chassisMaterial;constructor(){this.chassisGeometry=fE(tl+.04,tl+.04,ym+.01),this.chassisMaterial=new zS({color:723984,roughness:.34,metalness:.5,clearcoat:.65,clearcoatRoughness:.25})}dispose(){this.chassisGeometry.dispose(),this.chassisMaterial.dispose()}}class Mm{constructor(e,t,n){this.textureCache=n,this.index=e,this.floatPhase=e*.618,this.floatSpeed=.32+e%7*.045,this.floatAmp=.08+e%5*.02,this.chassisMesh=new ti(t.chassisGeometry,t.chassisMaterial),this.chassisMesh.userData.tileIndex=e;const{geometry:i,baseUvs:s}=hE(tl,tl,ym);this.photoGeometry=i,this.baseUvs=s,this.photoMaterial=new Zu({map:this.textureCache.getEmptyTexture(),color:16777215,roughness:.28,metalness:.06,transparent:!0,opacity:1,emissive:new Tt(0),emissiveIntensity:0}),this.photoMesh=new ti(this.photoGeometry,this.photoMaterial),this.photoMesh.position.z=Lu/2+.016,this.photoMesh.userData.tileIndex=e,this.contentGroup.add(this.chassisMesh),this.contentGroup.add(this.photoMesh),this.group.add(this.contentGroup)}group=new lr;contentGroup=new lr;chassisMesh;photoMesh;photoMaterial;index;photoId=null;cubeLocalPos=new V;cubeLocalQuat=new gi;galleryAnchorPos=new V;galleryAnchorQuat=new gi;orbitRadius=5;orbitBaseAngle=0;orbitBaseY=0;orbitSpeedFactor=1;floatPhase=0;floatSpeed=.4;floatAmp=.12;photoGeometry;baseUvs;naturalAspect=1;galleryAspect=1;cropProgress=0;async assignPhoto(e){if(!e){this.photoId=null,this.naturalAspect=1,this.galleryAspect=1,this.photoMaterial.map=this.textureCache.getEmptyTexture(),this.photoMaterial.needsUpdate=!0,this.applyAspectAndCrop();return}const t=e.id;this.photoId=t;const n=await this.textureCache.getTexture(e);this.photoId===t&&(this.naturalAspect=n.aspect,this.galleryAspect=Math.min(1.36,Math.max(.74,n.aspect)),this.photoMaterial.map=n.texture,this.photoMaterial.needsUpdate=!0,this.applyAspectAndCrop())}setCropProgress(e){const t=Math.min(1,Math.max(0,e));!(t===0||t===1)&&Math.abs(t-this.cropProgress)<.001||t!==this.cropProgress&&(this.cropProgress=t,this.applyAspectAndCrop())}applyAspectAndCrop(){const e=xi.lerp(1,this.galleryAspect,this.cropProgress),t=Math.sqrt(e),n=1/t;this.contentGroup.scale.set(t,n,1);const i=this.photoGeometry.getAttribute("uv"),s=i.array;let a=1,o=1;this.naturalAspect>e?a=e/this.naturalAspect:this.naturalAspect<e&&(o=this.naturalAspect/e);const l=(1-a)*.5,h=(1-o)*.5;for(let f=0;f<this.baseUvs.length;f+=2)s[f]=l+this.baseUvs[f]*a,s[f+1]=h+this.baseUvs[f+1]*o;i.needsUpdate=!0}setHighlight(e){this.photoMaterial.emissive.setHex(16777215),this.photoMaterial.emissiveIntensity=e*.08}setOpacity(e){this.photoMaterial.opacity=e,this.photoMaterial.depthWrite=e>.95}dispose(){this.photoGeometry.dispose(),this.photoMaterial.dispose()}}const kr=1.14,Cc=.11;class gE{constructor(e,t,n){this.scene=e,this.sharedResources=t,this.textureCache=n,this.galleryGroup.visible=!1,this.scene.add(this.galleryGroup)}galleryGroup=new lr;tiles=[];extraTiles=[];selectedTile=null;hoveredTile=null;isPaused=!1;orbitTime=0;pointerX=0;pointerY=0;cameraParallaxX=0;cameraParallaxY=0;draggingTile=null;dragPlane=new sr(new V(0,0,1),0);dragOffset=new V;dragIntersect=new V;raycaster=new bp;pointerNdc=new Ie;tempVec=new V;tempQuat=new gi;tempEuler=new vi;attachCubeTiles(e){this.tiles=e.slice(),this.orbitTime=0;for(const t of this.tiles)this.galleryGroup.attach(t.group);this.galleryGroup.visible=!0,this.computeCircularOrbitLayout(this.tiles)}computeCircularOrbitLayout(e){const t=(window.innerWidth||1)/Math.max(window.innerHeight||1,1),n=t<.78?.68:t<1.1?.86:1,i=[{count:16,radius:4.55*n,y:1.95,yJitter:.28,speed:.92},{count:22,radius:6.15*n,y:0,yJitter:.34,speed:1},{count:16,radius:4.55*n,y:-1.95,yJitter:.28,speed:.92}];let s=0;for(let a=0;a<i.length&&s<e.length;a++){const o=i[a],l=Math.min(o.count,e.length-s),h=a*(Math.PI/o.count);for(let f=0;f<l;f++){const p=e[s++],m=f/l*Math.PI*2+h,g=o.radius+Math.sin(f*1.9+a)*.24*n,S=o.y+Math.sin(f*2.3+a*1.4)*o.yJitter;p.orbitRadius=g,p.orbitBaseAngle=m,p.orbitBaseY=S,p.orbitSpeedFactor=o.speed,this.computeOrbitTransform(p,0,p.galleryAnchorPos,p.galleryAnchorQuat)}}for(;s<e.length;){const a=e[s],o=s/e.length*Math.PI*2;a.orbitRadius=5.4*n,a.orbitBaseAngle=o,a.orbitBaseY=(s%5-2)*.85,a.orbitSpeedFactor=1,this.computeOrbitTransform(a,0,a.galleryAnchorPos,a.galleryAnchorQuat),s++}}computeOrbitTransform(e,t,n,i,s=0){const a=e.orbitBaseAngle+t*Cc*e.orbitSpeedFactor,o=Math.cos(a)*e.orbitRadius,l=Math.sin(a)*e.orbitRadius,h=s>0?Math.sin(s*e.floatSpeed+e.floatPhase)*e.floatAmp:0,f=e.orbitBaseY+h;n.set(o,f,l);const p=Math.atan2(o,l),m=xi.clamp(-f*.045,-.18,.18),g=s>0?Math.sin(s*.35+e.floatPhase)*.025:0;this.tempEuler.set(m,p,g,"YXZ"),i.setFromEuler(this.tempEuler)}async addNewPhotoCards(e,t){if(e.length===0)return;const n=(window.innerWidth||1)/Math.max(window.innerHeight||1,1),i=n<.78?.68:n<1.1?.86:1;for(let s=0;s<e.length;s++){const a=e[s],o=new Mm(this.tiles.length+this.extraTiles.length+s,this.sharedResources,this.textureCache);await o.assignPhoto(a),o.setCropProgress(1),o.orbitRadius=xi.lerp(4.4,6.2,Math.random())*i,o.orbitBaseAngle=Math.random()*Math.PI*2-this.orbitTime*Cc,o.orbitBaseY=xi.lerp(-1.8,1.8,Math.random()),o.orbitSpeedFactor=1,this.computeOrbitTransform(o,this.orbitTime,o.galleryAnchorPos,o.galleryAnchorQuat),o.group.position.copy(o.galleryAnchorPos),o.group.quaternion.copy(o.galleryAnchorQuat),o.group.scale.setScalar(.01),o.setOpacity(this.selectedTile?.42:1),this.galleryGroup.add(o.group),this.extraTiles.push(o),sn.to(o.group.scale,{x:kr,y:kr,z:kr,duration:t?.25:.75,ease:"power3.out"})}}getAllActiveTiles(){return[...this.tiles,...this.extraTiles]}getInteractiveMeshes(){const e=[];for(const t of this.getAllActiveTiles())e.push(t.photoMesh,t.chassisMesh);return e}findTileByObject(e){for(const t of this.getAllActiveTiles())if(e===t.photoMesh||e===t.chassisMesh)return t;return null}getSelectedTile(){return this.selectedTile}selectTile(e,t,n){const i=this.selectedTile;i&&i!==e&&this.returnTileToAnchor(i,n),this.selectedTile=e;const s=window.innerWidth<768,a=s?5.1:4.55,o=new V(0,0,-1).applyQuaternion(t.quaternion),l=new V(1,0,0).applyQuaternion(t.quaternion),h=new V(0,1,0).applyQuaternion(t.quaternion),f=t.position.clone().addScaledVector(o,a).addScaledVector(l,s?0:-1.08).addScaledVector(h,s?.85:.04),p=s?1.54:1.84;sn.killTweensOf(e.group.position),sn.killTweensOf(e.group.scale);const m=n?.22:.68;sn.to(e.group.position,{x:f.x,y:f.y,z:f.z,duration:m,ease:"power3.out"}),sn.to(e.group.scale,{x:p,y:p,z:p,duration:m,ease:"power3.out"});const g=e.group.quaternion.clone(),S=t.quaternion.clone(),x={t:0};sn.to(x,{t:1,duration:m,ease:"power3.out",onUpdate:()=>{e.group.quaternion.slerpQuaternions(g,S,x.t)}}),e.setHighlight(1),e.setOpacity(1);for(const _ of this.getAllActiveTiles())_!==e&&(_.setHighlight(0),sn.to(_.photoMaterial,{opacity:.42,duration:n?.15:.45,ease:"power2.out"}))}deselectTile(e){const t=this.selectedTile;if(t){this.selectedTile=null,this.returnTileToAnchor(t,e);for(const n of this.getAllActiveTiles())sn.to(n.photoMaterial,{opacity:1,duration:e?.15:.45,ease:"power2.out"})}}returnTileToAnchor(e,t){const n=t?.2:.62;sn.killTweensOf(e.group.position),sn.killTweensOf(e.group.scale);const i=new V,s=new gi;this.computeOrbitTransform(e,this.orbitTime,i,s),sn.to(e.group.position,{x:i.x,y:i.y,z:i.z,duration:n,ease:"power3.out"}),sn.to(e.group.scale,{x:kr,y:kr,z:kr,duration:n,ease:"power3.out"});const a=e.group.quaternion.clone(),o={t:0};sn.to(o,{t:1,duration:n,ease:"power3.out",onUpdate:()=>{e.group.quaternion.slerpQuaternions(a,s,o.t)}}),e.setHighlight(0)}setHoveredTile(e){this.hoveredTile!==e&&(this.hoveredTile&&this.hoveredTile!==this.selectedTile&&this.hoveredTile.setHighlight(0),this.hoveredTile=e,e&&e!==this.selectedTile&&e.setHighlight(.65))}startDrag(e,t,n,i){if(e===this.selectedTile)return;this.draggingTile=e,sn.killTweensOf(e.group.position);const s=new V(0,0,1).applyQuaternion(i.quaternion);this.dragPlane.setFromNormalAndCoplanarPoint(s,e.group.position),this.updateRaycaster(t,n,i),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect)?this.dragOffset.copy(e.group.position).sub(this.dragIntersect):this.dragOffset.set(0,0,0)}moveDrag(e,t,n){if(this.draggingTile&&(this.updateRaycaster(e,t,n),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect))){const i=this.dragIntersect.add(this.dragOffset);this.draggingTile.group.position.copy(i),this.draggingTile.orbitRadius=Math.max(1.5,Math.hypot(i.x,i.z)),this.draggingTile.orbitBaseY=i.y,this.draggingTile.orbitBaseAngle=Math.atan2(i.z,i.x)-this.orbitTime*Cc*this.draggingTile.orbitSpeedFactor}}endDrag(){this.draggingTile=null}updateRaycaster(e,t,n){const i=window.innerWidth||1,s=window.innerHeight||1;this.pointerNdc.x=e/i*2-1,this.pointerNdc.y=-(t/s)*2+1,this.raycaster.setFromCamera(this.pointerNdc,n)}setPointerNormalized(e,t){this.pointerX=xi.clamp(e,-1,1),this.pointerY=xi.clamp(t,-1,1)}setPaused(e){this.isPaused=e}clearExtraTiles(){for(const e of this.extraTiles)sn.killTweensOf(e.group.position),sn.killTweensOf(e.group.scale),this.galleryGroup.remove(e.group),e.dispose();this.extraTiles=[]}getExtraTiles(){return this.extraTiles.slice()}hide(){this.selectedTile=null,this.hoveredTile=null,this.draggingTile=null,this.galleryGroup.visible=!1}update(e,t,n,i,s){if(!this.galleryGroup.visible)return;const a=this.selectedTile?.14:s?.2:.65,o=1-Math.exp(-e*3.2);if(this.cameraParallaxX+=(this.pointerX*a-this.cameraParallaxX)*o,this.cameraParallaxY+=(this.pointerY*a*.55-this.cameraParallaxY)*o,this.isPaused||(n.position.x=this.cameraParallaxX,n.position.y=1.65+this.cameraParallaxY,n.position.z+=(i-n.position.z)*o,n.lookAt(0,0,0)),this.isPaused)return;const l=s?.25:1;this.orbitTime+=e*l;const h=this.getAllActiveTiles(),f=1-Math.exp(-e*5.5),p=1-Math.exp(-e*5.5);for(let m=0;m<h.length;m++){const g=h[m];g===this.selectedTile||g===this.draggingTile||(this.computeOrbitTransform(g,this.orbitTime,this.tempVec,this.tempQuat,s?0:t),g.group.position.lerp(this.tempVec,f),g.group.quaternion.slerp(this.tempQuat,p))}}}class vE{constructor(e,t,n){this.sceneManager=e,this.cubeManager=t,this.memoryGallery=n}activeTimeline=null;getGalleryCameraZ(){const e=window.innerWidth||1,t=window.innerHeight||1,n=e/Math.max(t,1);return n<.72?15.6:n<1?14.2:13.2}async explodeCubeToGallery(e){this.killActive(),this.cubeManager.cubeGroup.updateMatrixWorld(!0),this.memoryGallery.setPaused(!0),this.memoryGallery.attachCubeTiles(this.cubeManager.tiles);const t=this.sceneManager.camera,n=this.getGalleryCameraZ(),i=e?.7:3.8;return new Promise(s=>{const a=sn.timeline({onComplete:()=>{this.cubeManager.coreMesh.visible=!1,this.memoryGallery.setPaused(!1),this.activeTimeline=null,s()}});this.activeTimeline=a;const o=this.cubeManager.coreMesh.material;a.to(o,{opacity:0,duration:e?.3:1.25,ease:"power2.inOut"},0),a.to(this.cubeManager.coreMesh.scale,{x:.4,y:.4,z:.4,duration:e?.3:1.3,ease:"power2.inOut"},0),a.to(t.position,{x:0,y:1.65,z:n,duration:i,ease:"power2.inOut",onUpdate:()=>t.lookAt(0,0,0)},0);const l=this.cubeManager.tiles;for(let h=0;h<l.length;h++){const f=l[h],p=f.group.position.clone(),m=f.group.quaternion.clone(),g=f.group.scale.x,S=f.galleryAnchorPos.clone(),x=f.galleryAnchorQuat.clone(),_=p.clone().normalize();_.lengthSq()<.001&&_.set(0,0,1);const v=p.clone().lerp(S,.42).addScaledVector(_,e?.25:1.45),P=e?0:h%9*.045+Math.floor(h/9)*.08,R=e?.6:3.1,E={t:0};a.to(E,{t:1,duration:R,ease:"power2.inOut",onUpdate:()=>{const N=E.t,F=1-N;f.group.position.set(F*F*p.x+2*F*N*v.x+N*N*S.x,F*F*p.y+2*F*N*v.y+N*N*S.y,F*F*p.z+2*F*N*v.z+N*N*S.z),f.group.quaternion.slerpQuaternions(m,x,N);const U=xi.lerp(g,kr,N);f.group.scale.setScalar(U),f.setCropProgress(N)}},P)}})}async resetGalleryToCube(e,t,n){this.killActive(),this.memoryGallery.deselectTile(!0),this.memoryGallery.setPaused(!0);const i=this.sceneManager.camera,s=this.sceneManager.computeBaseDistance(window.innerWidth,window.innerHeight);this.cubeManager.cubeGroup.scale.setScalar(1),this.cubeManager.cubeGroup.updateMatrixWorld(!0);const a=this.cubeManager.cubeGroup.matrixWorld.clone(),o=new gi;this.cubeManager.cubeGroup.getWorldQuaternion(o);const l=this.cubeManager.syncWithLibrary(e),h=this.cubeManager.tiles,f=this.memoryGallery.getExtraTiles(),p=n?.65:3.45;return new Promise(m=>{const g=sn.timeline({onComplete:async()=>{await l,this.memoryGallery.clearExtraTiles(),this.memoryGallery.hide(),this.cubeManager.reattachAllTilesToCube(),this.activeTimeline=null,m()}});this.activeTimeline=g,g.to(i.position,{x:0,y:0,z:s,duration:p,ease:"power2.inOut",onUpdate:()=>i.lookAt(0,0,0)},0);for(const x of f)g.to(x.group.position,{x:0,y:0,z:0,duration:p*.75,ease:"power2.inOut"},0),g.to(x.group.scale,{x:.01,y:.01,z:.01,duration:p*.75,ease:"power2.inOut"},0);const S=this.cubeManager.coreMesh.material;this.cubeManager.coreMesh.visible=!0,this.cubeManager.coreMesh.scale.setScalar(.35),S.opacity=0,g.to(S,{opacity:1,duration:n?.25:1.05,ease:"power2.out"},p*.52),g.to(this.cubeManager.coreMesh.scale,{x:1,y:1,z:1,duration:n?.3:1.15,ease:"power2.out"},p*.48);for(let x=0;x<h.length;x++){const _=h[x],v=_.group.position.clone(),P=_.group.quaternion.clone(),R=_.group.scale.x,E=_.cubeLocalPos.clone().applyMatrix4(a),N=o.clone().multiply(_.cubeLocalQuat),F=x/h.length*Math.PI*.65,U=v.clone().lerp(E,.52);n||(U.x+=Math.cos(F)*.75,U.y+=Math.sin(F)*.5);const z=n?0:x%9*.04+Math.floor(x/9)*.055,A=n?.55:2.95,w={t:0};g.to(w,{t:1,duration:A,ease:"power2.inOut",onUpdate:()=>{const B=w.t,J=1-B;_.group.position.set(J*J*v.x+2*J*B*U.x+B*B*E.x,J*J*v.y+2*J*B*U.y+B*B*E.y,J*J*v.z+2*J*B*U.z+B*B*E.z),_.group.quaternion.slerpQuaternions(P,N,B),_.group.scale.setScalar(xi.lerp(R,1,B)),_.setCropProgress(1-B),_.setOpacity(1),_.setHighlight(0)}},z)}})}killActive(){this.activeTimeline&&(this.activeTimeline.kill(),this.activeTimeline=null)}}const Pd=[{normal:new V(0,0,1),up:new V(0,1,0),right:new V(1,0,0)},{normal:new V(0,0,-1),up:new V(0,1,0),right:new V(-1,0,0)},{normal:new V(1,0,0),up:new V(0,1,0),right:new V(0,0,-1)},{normal:new V(-1,0,0),up:new V(0,1,0),right:new V(0,0,1)},{normal:new V(0,1,0),up:new V(0,0,-1),right:new V(1,0,0)},{normal:new V(0,-1,0),up:new V(0,0,1),right:new V(1,0,0)}],Dd=.98,_E=1.47;class yE{constructor(e,t,n){this.scene=e,this.library=t,this.textureCache=n,this.coreGeometry=new Ws(2.74,2.74,2.74),this.coreMaterial=new Zu({color:328967,roughness:.55,metalness:.35,transparent:!0,opacity:1}),this.coreMesh=new ti(this.coreGeometry,this.coreMaterial),this.cubeGroup.add(this.coreMesh),this.cubeGroup.rotation.set(this.baseRotX,this.baseRotY,0),this.scene.add(this.cubeGroup),this.createTiles()}cubeGroup=new lr;coreMesh;tiles=[];sharedResources=new mE;coreMaterial;coreGeometry;baseRotX=.42;baseRotY=-.58;pointerTargetX=0;pointerTargetY=0;pointerCurrentX=0;pointerCurrentY=0;hoverMix=0;isHovered=!1;createTiles(){const e=new Ht;let t=0;for(let n=0;n<Pd.length;n++){const i=Pd[n];e.makeBasis(i.right,i.up,i.normal);const s=new gi().setFromRotationMatrix(e);for(let a=0;a<3;a++)for(let o=0;o<3;o++){const l=new Mm(t,this.sharedResources,this.textureCache),h=(o-1)*Dd,f=(1-a)*Dd;l.cubeLocalPos.copy(i.normal).multiplyScalar(_E).addScaledVector(i.right,h).addScaledVector(i.up,f),l.cubeLocalQuat.copy(s),l.group.position.copy(l.cubeLocalPos),l.group.quaternion.copy(l.cubeLocalQuat),this.cubeGroup.add(l.group),this.tiles.push(l),t++}}}async syncWithLibrary(e){const t=e??this.library.getCubeArrangement(),n=[];for(let i=0;i<Ii;i++){const s=this.tiles[i],a=t[i]??null,o=a?this.library.getPhoto(a)??null:null;n.push(s.assignPhoto(o))}await Promise.all(n)}setPointerNormalized(e,t){this.pointerTargetX=xi.clamp(e,-1,1),this.pointerTargetY=xi.clamp(t,-1,1)}setHovered(e){this.isHovered=e}getInteractiveMeshes(){const e=[this.coreMesh];for(const t of this.tiles)e.push(t.photoMesh,t.chassisMesh);return e}reattachAllTilesToCube(){for(const e of this.tiles)e.group.parent!==this.cubeGroup&&this.cubeGroup.add(e.group),e.group.position.copy(e.cubeLocalPos),e.group.quaternion.copy(e.cubeLocalQuat),e.group.scale.set(1,1,1),e.setCropProgress(0),e.setOpacity(1),e.setHighlight(0);this.coreMesh.visible=!0,this.coreMesh.scale.set(1,1,1),this.coreMaterial.opacity=1}update(e,t){const n=t?.045:.14,i=t?.018:.055;this.baseRotY+=e*n,this.baseRotX+=e*i;const s=1-Math.exp(-e*4.5);this.pointerCurrentX+=(this.pointerTargetX-this.pointerCurrentX)*s,this.pointerCurrentY+=(this.pointerTargetY-this.pointerCurrentY)*s;const a=t?.06:.22;this.cubeGroup.rotation.x=this.baseRotX+this.pointerCurrentY*a,this.cubeGroup.rotation.y=this.baseRotY+this.pointerCurrentX*a;const o=this.isHovered?1:0;this.hoverMix+=(o-this.hoverMix)*(1-Math.exp(-e*7));const l=1+this.hoverMix*.025;this.cubeGroup.scale.setScalar(l)}getSharedResources(){return this.sharedResources}dispose(){for(const e of this.tiles)e.dispose();this.coreGeometry.dispose(),this.coreMaterial.dispose(),this.sharedResources.dispose()}}class xE{constructor(e){this.canvas=e,this.scene=new aS,this.scene.background=new Tt(0),this.scene.fog=new Xu(0,.018);const t=window.innerWidth||1,n=window.innerHeight||1;this.camera=new Hn(this.computeFov(t,n),t/n,.1,140),this.camera.position.set(0,0,this.computeBaseDistance(t,n)),this.renderer=new sS({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1),this.renderer.outputColorSpace=An,this.renderer.toneMapping=Nd,this.renderer.toneMappingExposure=1.08,this.setupLighting(),this.bindResize()}scene;camera;renderer;raycaster=new bp;pointerNdc=new Ie;clock=new WS;frameCallbacks=new Set;rafId=null;resizeObserver=null;computeFov(e,t){return e/Math.max(t,1)<.78?50:42}computeBaseDistance(e,t){const n=e/Math.max(t,1);return n<.7?10.6:n<1?9.4:8.4}setupLighting(){const e=new HS(16777215,.62);this.scene.add(e);const t=new ld(16775150,1.45);t.position.set(6.5,8.5,9.5),this.scene.add(t);const n=new ld(11717887,.58);n.position.set(-7.5,-3.5,6),this.scene.add(n);const i=new od(16777215,1.35,36,1.4);i.position.set(0,5.5,-9.5),this.scene.add(i);const s=new od(16769218,.5,28,1.5);s.position.set(4.5,-6,4.5),this.scene.add(s)}bindResize(){const e=()=>{const t=window.innerWidth||1,n=window.innerHeight||1;this.camera.fov=this.computeFov(t,n),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1)};window.addEventListener("resize",e),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(e),this.resizeObserver.observe(document.documentElement))}onFrame(e){return this.frameCallbacks.add(e),()=>this.frameCallbacks.delete(e)}start(){if(this.rafId!==null)return;this.clock.start();const e=()=>{this.rafId=requestAnimationFrame(e);const t=Math.min(this.clock.getDelta(),.05),n=this.clock.elapsedTime;for(const i of this.frameCallbacks)i(t,n);this.renderer.render(this.scene,this.camera)};e()}raycast(e,t,n,i=!0){const s=this.canvas.getBoundingClientRect();return s.width===0||s.height===0?[]:(this.pointerNdc.x=(e-s.left)/s.width*2-1,this.pointerNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.intersectObjects(n,i))}dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeObserver?.disconnect(),this.renderer.dispose()}}function Ld(r){return r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KB`:r<1024*1024*1024?`${(r/(1024*1024)).toFixed(1)} MB`:`${(r/(1024*1024*1024)).toFixed(2)} GB`}class ME{constructor(e,t,n){this.library=t,this.callbacks=n,this.overlayEl=document.createElement("div"),this.overlayEl.className="library-overlay",this.overlayEl.setAttribute("aria-hidden","true"),this.overlayEl.setAttribute("role","dialog"),this.overlayEl.setAttribute("aria-label","My Memories library"),this.overlayEl.innerHTML=`
      <div class="library-backdrop"></div>
      <div class="library-panel">
        <header class="library-header">
          <div class="library-heading">
            <h2 class="library-title">MY MEMORIES</h2>
            <p class="library-subtitle">Your personal collection · Stored locally on your device</p>
          </div>
          <div class="library-header-actions">
            <button type="button" class="pill-btn primary lib-add-btn">+ ADD PHOTOS</button>
            <button type="button" class="icon-btn lib-close-btn" aria-label="Close library" title="Close (Esc)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </header>

        <div class="library-toolbar">
          <div class="library-search-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="search" class="library-search" placeholder="Search by filename..." aria-label="Search photos by filename" />
          </div>
          <div class="library-toolbar-actions">
            <button type="button" class="ghost-btn lib-select-toggle">SELECT</button>
            <button type="button" class="ghost-btn lib-export-btn" title="Export memories & notes backup">EXPORT</button>
            <button type="button" class="ghost-btn lib-import-btn" title="Restore memories from backup file">RESTORE</button>
            <button type="button" class="ghost-btn danger lib-delete-all-btn">CLEAR ALL</button>
          </div>
        </div>

        <div class="library-selection-bar" hidden>
          <span class="lib-selected-count">0 SELECTED</span>
          <div class="library-selection-actions">
            <button type="button" class="ghost-btn lib-select-all-btn">SELECT ALL</button>
            <button type="button" class="ghost-btn danger lib-delete-selected-btn">DELETE SELECTED</button>
          </div>
        </div>

        <div class="library-grid-scroll">
          <div class="library-grid"></div>
        </div>

        <footer class="library-footer">
          <span class="lib-total-count">0 PHOTOS</span>
          <span class="lib-storage-used">0 B USED</span>
        </footer>
      </div>

      <div class="preview-modal" aria-hidden="true">
        <div class="preview-backdrop"></div>
        <div class="preview-dialog">
          <div class="preview-media-wrap">
            <button type="button" class="icon-btn preview-nav prev" aria-label="Previous photo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <img class="preview-image" alt="" />
            <button type="button" class="icon-btn preview-nav next" aria-label="Next photo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
          <div class="preview-sidebar">
            <div class="preview-header">
              <div class="preview-title-wrap">
                <span class="preview-filename"></span>
                <span class="preview-meta"></span>
              </div>
              <button type="button" class="icon-btn preview-close-btn" aria-label="Close preview">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <label class="preview-note-label" for="preview-note-textarea">MEMORY NOTE</label>
            <textarea
              id="preview-note-textarea"
              class="preview-note-textarea"
              placeholder="Write something about this memory..."
              rows="6"
            ></textarea>
            <div class="preview-footer">
              <span class="preview-save-status"></span>
              <button type="button" class="ghost-btn danger preview-delete-btn">DELETE PHOTO</button>
            </div>
          </div>
        </div>
      </div>

      <div class="confirm-modal" aria-hidden="true">
        <div class="confirm-dialog">
          <h3 class="confirm-title"></h3>
          <p class="confirm-desc"></p>
          <div class="confirm-actions">
            <button type="button" class="ghost-btn confirm-cancel-btn">CANCEL</button>
            <button type="button" class="ghost-btn danger confirm-accept-btn">DELETE</button>
          </div>
        </div>
      </div>
    `,e.appendChild(this.overlayEl),this.searchInput=this.overlayEl.querySelector(".library-search"),this.gridEl=this.overlayEl.querySelector(".library-grid"),this.countEl=this.overlayEl.querySelector(".lib-total-count"),this.storageEl=this.overlayEl.querySelector(".lib-storage-used"),this.selectionBarEl=this.overlayEl.querySelector(".library-selection-bar"),this.selectedCountEl=this.overlayEl.querySelector(".lib-selected-count"),this.selectToggleBtn=this.overlayEl.querySelector(".lib-select-toggle"),this.deleteAllBtn=this.overlayEl.querySelector(".lib-delete-all-btn"),this.previewEl=this.overlayEl.querySelector(".preview-modal"),this.previewImg=this.overlayEl.querySelector(".preview-image"),this.previewTitle=this.overlayEl.querySelector(".preview-filename"),this.previewMeta=this.overlayEl.querySelector(".preview-meta"),this.previewNoteInput=this.overlayEl.querySelector(".preview-note-textarea"),this.previewSaveStatus=this.overlayEl.querySelector(".preview-save-status"),this.confirmEl=this.overlayEl.querySelector(".confirm-modal"),this.confirmTitleEl=this.overlayEl.querySelector(".confirm-title"),this.confirmDescEl=this.overlayEl.querySelector(".confirm-desc"),this.confirmAcceptBtn=this.overlayEl.querySelector(".confirm-accept-btn"),this.bindEvents()}overlayEl;searchInput;gridEl;countEl;storageEl;selectionBarEl;selectedCountEl;selectToggleBtn;deleteAllBtn;previewEl;previewImg;previewTitle;previewMeta;previewNoteInput;previewSaveStatus;confirmEl;confirmTitleEl;confirmDescEl;confirmAcceptBtn;isOpen=!1;selectionMode=!1;selectedIds=new Set;searchQuery="";previewPhotoId=null;previewObjectUrl=null;previewNoteTimer=null;pendingConfirmAction=null;bindEvents(){this.overlayEl.querySelector(".library-backdrop").addEventListener("click",()=>this.close()),this.overlayEl.querySelector(".lib-close-btn").addEventListener("click",()=>this.close()),this.overlayEl.querySelector(".lib-add-btn").addEventListener("click",()=>this.callbacks.onRequestAddPhotos()),this.searchInput.addEventListener("input",()=>{this.searchQuery=this.searchInput.value.trim().toLowerCase(),this.renderGrid()}),this.selectToggleBtn.addEventListener("click",()=>{this.selectionMode=!this.selectionMode,this.selectionMode||this.selectedIds.clear(),this.updateSelectionBar(),this.renderGrid()}),this.overlayEl.querySelector(".lib-select-all-btn").addEventListener("click",()=>{const e=this.getFilteredPhotos();if(this.selectedIds.size===e.length)this.selectedIds.clear();else for(const t of e)this.selectedIds.add(t.id);this.updateSelectionBar(),this.renderGrid()}),this.overlayEl.querySelector(".lib-delete-selected-btn").addEventListener("click",()=>{const e=Array.from(this.selectedIds);e.length!==0&&this.openConfirm(`Delete ${e.length} ${e.length===1?"memory":"memories"}?`,"Selected photographs and their notes will be permanently removed from this device.",async()=>{await this.callbacks.onDeletePhotos(e),this.selectedIds.clear(),this.selectionMode=!1,this.updateSelectionBar(),await this.refresh()})}),this.deleteAllBtn.addEventListener("click",()=>{this.library.getPhotoCount()!==0&&this.openConfirm("Clear all memories?","Every photograph and note in your local library will be permanently deleted.",async()=>{await this.callbacks.onDeleteAllPhotos(),this.selectedIds.clear(),this.selectionMode=!1,this.updateSelectionBar(),await this.refresh()})}),this.overlayEl.querySelector(".lib-export-btn").addEventListener("click",()=>{this.callbacks.onExportBackup()}),this.overlayEl.querySelector(".lib-import-btn").addEventListener("click",()=>{this.callbacks.onRequestImportBackup()}),this.overlayEl.querySelector(".preview-backdrop").addEventListener("click",()=>this.closePreview()),this.overlayEl.querySelector(".preview-close-btn").addEventListener("click",()=>this.closePreview()),this.overlayEl.querySelector(".preview-nav.prev").addEventListener("click",()=>this.navigatePreview(-1)),this.overlayEl.querySelector(".preview-nav.next").addEventListener("click",()=>this.navigatePreview(1)),this.overlayEl.querySelector(".preview-delete-btn").addEventListener("click",()=>{const e=this.previewPhotoId;if(!e)return;const t=this.library.getPhoto(e);this.openConfirm("Delete this memory?",`“${t?.fileName??"Photo"}” and its note will be permanently removed.`,async()=>{this.closePreview(),await this.callbacks.onDeletePhotos([e]),await this.refresh()})}),this.previewNoteInput.addEventListener("input",()=>{const e=this.previewPhotoId;e&&(this.previewSaveStatus.textContent="SAVING...",this.previewNoteTimer!==null&&window.clearTimeout(this.previewNoteTimer),this.previewNoteTimer=window.setTimeout(async()=>{await this.callbacks.onSaveNote(e,this.previewNoteInput.value),this.previewPhotoId===e&&(this.previewSaveStatus.textContent="SAVED",this.renderGrid())},300))}),this.overlayEl.querySelector(".confirm-cancel-btn").addEventListener("click",()=>this.closeConfirm()),this.confirmAcceptBtn.addEventListener("click",async()=>{const e=this.pendingConfirmAction;this.closeConfirm(),e&&await e()})}open(){this.isOpen||(this.isOpen=!0,this.overlayEl.classList.add("is-open"),this.overlayEl.setAttribute("aria-hidden","false"),this.callbacks.onOpenStateChange?.(!0),this.refresh())}close(){this.isOpen&&(this.closeConfirm(),this.closePreview(),this.isOpen=!1,this.overlayEl.classList.remove("is-open"),this.overlayEl.setAttribute("aria-hidden","true"),this.callbacks.onOpenStateChange?.(!1))}getIsOpen(){return this.isOpen}hasActiveModal(){return this.confirmEl.classList.contains("is-open")||this.previewEl.classList.contains("is-open")}handleEscape(){return this.confirmEl.classList.contains("is-open")?(this.closeConfirm(),!0):this.previewEl.classList.contains("is-open")?(this.closePreview(),!0):this.isOpen?(this.close(),!0):!1}handleArrowNavigation(e){return!this.previewEl.classList.contains("is-open")||document.activeElement===this.previewNoteInput?!1:(this.navigatePreview(e),!0)}isTypingInInput(){return document.activeElement===this.searchInput||document.activeElement===this.previewNoteInput}async refresh(){if(!this.isOpen)return;this.renderGrid();const e=await this.library.getStorageStats();this.countEl.textContent=`${e.photoCount} ${e.photoCount===1?"PHOTO":"PHOTOS"}`,this.storageEl.textContent=`${Ld(e.totalBytes)} USED`,this.deleteAllBtn.disabled=e.photoCount===0}getFilteredPhotos(){const e=this.library.getAllPhotos();return this.searchQuery?e.filter(t=>t.fileName.toLowerCase().includes(this.searchQuery)):e}updateSelectionBar(){this.selectToggleBtn.classList.toggle("is-active",this.selectionMode),this.selectToggleBtn.textContent=this.selectionMode?"DONE":"SELECT",this.selectionBarEl.hidden=!this.selectionMode,this.selectedCountEl.textContent=`${this.selectedIds.size} SELECTED`}renderGrid(){const e=this.getFilteredPhotos();if(this.gridEl.innerHTML="",e.length===0){const n=document.createElement("div");n.className="library-empty",n.innerHTML=this.searchQuery?`<p>No memories match “${this.escapeHtml(this.searchQuery)}”.</p>`:"<p>Your collection is empty.</p><span>Add personal photographs to build your 3D Rubik cube.</span>",this.gridEl.appendChild(n);return}const t=document.createDocumentFragment();for(const n of e){const i=document.createElement("div");i.className="library-card";const s=this.selectedIds.has(n.id);s&&i.classList.add("is-selected"),this.selectionMode&&i.classList.add("is-selecting");const a=this.library.getThumbnailUrl(n.id)??"",o=n.note.trim().length>0;i.innerHTML=`
        <div class="library-thumb-wrap">
          <img class="library-thumb" src="${a}" alt="${this.escapeHtml(n.fileName)}" loading="lazy" />
          ${o?'<span class="library-note-badge" title="Has memory note">NOTE</span>':""}
          <button type="button" class="library-card-check ${s?"is-checked":""}" aria-label="Select photo"></button>
          <button type="button" class="library-card-delete" aria-label="Delete ${this.escapeHtml(n.fileName)}" title="Delete photo">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
          </button>
        </div>
        <div class="library-card-meta">
          <span class="library-card-name" title="${this.escapeHtml(n.fileName)}">${this.escapeHtml(n.fileName)}</span>
        </div>
      `;const l=i.querySelector(".library-thumb-wrap"),h=i.querySelector(".library-card-delete"),f=i.querySelector(".library-card-check");h.addEventListener("click",p=>{p.stopPropagation(),this.openConfirm("Delete this memory?",`“${n.fileName}” and its note will be permanently removed.`,async()=>{this.selectedIds.delete(n.id),await this.callbacks.onDeletePhotos([n.id]),await this.refresh()})}),f.addEventListener("click",p=>{p.stopPropagation(),this.togglePhotoSelection(n.id)}),l.addEventListener("click",()=>{this.selectionMode?this.togglePhotoSelection(n.id):this.openPreview(n.id)}),t.appendChild(i)}this.gridEl.appendChild(t)}togglePhotoSelection(e){this.selectedIds.has(e)?this.selectedIds.delete(e):this.selectedIds.add(e),this.updateSelectionBar(),this.renderGrid()}openPreview(e){const t=this.library.getPhoto(e);if(!t)return;this.revokePreviewUrl();const n=this.library.createFullPreviewUrl(e);if(!n)return;this.previewPhotoId=e,this.previewObjectUrl=n,this.previewImg.src=n,this.previewImg.alt=t.fileName,this.previewTitle.textContent=t.fileName;const i=t.metadata.width&&t.metadata.height?`${t.metadata.width}×${t.metadata.height} · `:"";this.previewMeta.textContent=`${i}${Ld(t.metadata.size)}`,this.previewNoteInput.value=t.note,this.previewSaveStatus.textContent=t.note.length>0?"SAVED":"",this.previewEl.classList.add("is-open"),this.previewEl.setAttribute("aria-hidden","false")}closePreview(){this.previewNoteTimer!==null&&(window.clearTimeout(this.previewNoteTimer),this.previewNoteTimer=null,this.previewPhotoId&&this.callbacks.onSaveNote(this.previewPhotoId,this.previewNoteInput.value)),this.previewPhotoId=null,this.previewEl.classList.remove("is-open"),this.previewEl.setAttribute("aria-hidden","true"),this.previewImg.removeAttribute("src"),this.revokePreviewUrl()}navigatePreview(e){if(!this.previewPhotoId)return;const t=this.getFilteredPhotos();if(t.length<=1)return;const n=t.findIndex(s=>s.id===this.previewPhotoId);if(n===-1)return;const i=(n+e+t.length)%t.length;this.openPreview(t[i].id)}revokePreviewUrl(){this.previewObjectUrl&&(URL.revokeObjectURL(this.previewObjectUrl),this.previewObjectUrl=null)}openConfirm(e,t,n){this.confirmTitleEl.textContent=e,this.confirmDescEl.textContent=t,this.pendingConfirmAction=n,this.confirmEl.classList.add("is-open"),this.confirmEl.setAttribute("aria-hidden","false")}closeConfirm(){this.pendingConfirmAction=null,this.confirmEl.classList.remove("is-open"),this.confirmEl.setAttribute("aria-hidden","true")}escapeHtml(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class SE{constructor(e,t){this.callbacks=t,this.panelEl=document.createElement("aside"),this.panelEl.className="note-panel",this.panelEl.setAttribute("aria-label","Memory note"),this.panelEl.setAttribute("aria-hidden","true"),this.panelEl.innerHTML=`
      <div class="note-panel-header">
        <div class="note-panel-title-group">
          <span class="note-panel-label">MEMORY NOTE</span>
          <span class="note-panel-filename"></span>
        </div>
        <div class="note-panel-actions">
          <button type="button" class="icon-btn note-prev-btn" aria-label="Previous memory" title="Previous memory">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button type="button" class="icon-btn note-next-btn" aria-label="Next memory" title="Next memory">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <button type="button" class="icon-btn note-close-btn" aria-label="Close note" title="Close (Esc)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <textarea
        class="note-textarea"
        placeholder="Write something about this memory..."
        rows="6"
        spellcheck="true"
      ></textarea>
      <div class="note-panel-footer">
        <span class="note-privacy-hint">Saved locally on this device</span>
        <span class="note-save-status"></span>
      </div>
    `,e.appendChild(this.panelEl),this.fileNameEl=this.panelEl.querySelector(".note-panel-filename"),this.statusEl=this.panelEl.querySelector(".note-save-status"),this.textarea=this.panelEl.querySelector(".note-textarea"),this.closeBtn=this.panelEl.querySelector(".note-close-btn"),this.prevBtn=this.panelEl.querySelector(".note-prev-btn"),this.nextBtn=this.panelEl.querySelector(".note-next-btn"),this.bindEvents()}panelEl;fileNameEl;statusEl;textarea;closeBtn;prevBtn;nextBtn;currentPhotoId=null;debounceTimer=null;lastSavedValue="";isSaving=!1;bindEvents(){this.textarea.addEventListener("input",()=>{this.currentPhotoId&&(this.statusEl.textContent="SAVING...",this.statusEl.classList.add("is-visible"),this.debounceTimer!==null&&window.clearTimeout(this.debounceTimer),this.debounceTimer=window.setTimeout(()=>{this.flushSave()},320))}),this.textarea.addEventListener("blur",()=>{this.flushSave()}),this.closeBtn.addEventListener("click",()=>{this.flushSave(),this.callbacks.onClose()}),this.prevBtn.addEventListener("click",()=>{this.flushSave(),this.callbacks.onNavigate(-1)}),this.nextBtn.addEventListener("click",()=>{this.flushSave(),this.callbacks.onNavigate(1)})}show(e){this.currentPhotoId&&this.currentPhotoId!==e.id&&this.flushSave(),this.currentPhotoId=e.id,this.fileNameEl.textContent=e.fileName,this.fileNameEl.title=e.fileName,this.textarea.value=e.note,this.lastSavedValue=e.note,this.statusEl.textContent=e.note.length>0?"SAVED":"",this.statusEl.classList.toggle("is-visible",e.note.length>0),this.panelEl.classList.add("is-open"),this.panelEl.setAttribute("aria-hidden","false")}hide(){this.flushSave(),this.currentPhotoId=null,this.panelEl.classList.remove("is-open"),this.panelEl.setAttribute("aria-hidden","true")}isOpen(){return this.currentPhotoId!==null}getCurrentPhotoId(){return this.currentPhotoId}isFocusedInInput(){return document.activeElement===this.textarea}async flushSave(){this.debounceTimer!==null&&(window.clearTimeout(this.debounceTimer),this.debounceTimer=null);const e=this.currentPhotoId;if(!e||this.isSaving)return;const t=this.textarea.value;if(t!==this.lastSavedValue){this.isSaving=!0;try{await this.callbacks.onSaveNote(e,t),this.currentPhotoId===e&&(this.lastSavedValue=t,this.statusEl.textContent="SAVED",this.statusEl.classList.add("is-visible"))}finally{this.isSaving=!1}}}}class bE{constructor(e,t,n){this.toastContainer=t,this.callbacks=n,this.hudEl=document.createElement("div"),this.hudEl.className="hud-layer",this.hudEl.innerHTML=`
      <div class="hud-top-left">
        <button type="button" class="pill-btn reset-btn" hidden title="Rebuild & shuffle cube (R)">
          <span class="reset-icon">↻</span>
          <span>RESET</span>
        </button>
      </div>

      <div class="hud-top-right">
        <button type="button" class="icon-pill hud-motion-btn" title="Toggle reduced motion" aria-label="Toggle reduced motion">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M9 12h6"/></svg>
        </button>
        <button type="button" class="icon-pill hud-audio-btn" title="Music (Off)" aria-label="Toggle music">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>
        </button>
        <button type="button" class="icon-pill hud-fullscreen-btn" title="Fullscreen" aria-label="Toggle fullscreen">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>
        </button>
        <button type="button" class="pill-btn hud-library-btn" aria-label="Open My Memories library">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <span>MY MEMORIES</span>
        </button>
      </div>

      <div class="hud-bottom-center">
        <div class="cube-prompt">CLICK TO RELEASE MEMORIES</div>
      </div>

      <div class="upload-progress-pill" hidden>
        <span class="upload-spinner"></span>
        <span class="upload-progress-text">IMPORTING PHOTOS...</span>
      </div>
    `,e.appendChild(this.hudEl),this.cubePromptEl=this.hudEl.querySelector(".cube-prompt"),this.resetBtn=this.hudEl.querySelector(".reset-btn"),this.libraryBtn=this.hudEl.querySelector(".hud-library-btn"),this.audioBtn=this.hudEl.querySelector(".hud-audio-btn"),this.motionBtn=this.hudEl.querySelector(".hud-motion-btn"),this.fullscreenBtn=this.hudEl.querySelector(".hud-fullscreen-btn"),this.uploadBannerEl=this.hudEl.querySelector(".upload-progress-pill"),this.uploadTextEl=this.hudEl.querySelector(".upload-progress-text"),this.bindEvents()}hudEl;cubePromptEl;resetBtn;libraryBtn;audioBtn;motionBtn;fullscreenBtn;uploadBannerEl;uploadTextEl;bindEvents(){this.libraryBtn.addEventListener("click",()=>this.callbacks.onOpenLibrary()),this.resetBtn.addEventListener("click",()=>this.callbacks.onResetCube()),this.fullscreenBtn.addEventListener("click",()=>this.callbacks.onToggleFullscreen()),this.audioBtn.addEventListener("click",()=>{const e=this.callbacks.onToggleAudio();this.setAudioActive(e)}),this.motionBtn.addEventListener("click",()=>{const e=this.callbacks.onToggleReducedMotion();this.setReducedMotionActive(e)})}setMode(e,t){const n=e==="EXPLODING"||e==="RESETTING";this.hudEl.classList.toggle("is-transitioning",n),this.cubePromptEl.hidden=e!=="CUBE",this.resetBtn.hidden=e!=="GALLERY",this.updatePhotoCount(t)}updatePhotoCount(e){this.cubePromptEl.textContent=e===0?"DROP OR OPEN MY MEMORIES TO ADD PHOTOS":"CLICK TO RELEASE MEMORIES"}setAudioActive(e){this.audioBtn.classList.toggle("is-active",e),this.audioBtn.title=e?"Music (On)":"Music (Off)",this.audioBtn.innerHTML=e?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/></svg>':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>'}setReducedMotionActive(e){this.motionBtn.classList.toggle("is-active",e),this.motionBtn.title=e?"Reduced motion (On)":"Reduced motion (Off)"}setUploadProgress(e,t="IMPORTING PHOTOS..."){this.uploadBannerEl.hidden=!e,this.uploadTextEl.textContent=t}showToast(e,t="info"){const n=document.createElement("div");n.className=`toast toast-${t}`,n.textContent=e,this.toastContainer.appendChild(n),requestAnimationFrame(()=>{n.classList.add("is-visible")}),window.setTimeout(()=>{n.classList.remove("is-visible"),window.setTimeout(()=>n.remove(),350)},3800)}}class EE{storage=new Ng;library=new Wg(this.storage);importer=new zg(this.library);audio=new Rg;sceneManager;textureCache;cubeManager;memoryGallery;animationController;overlay;notePanel;libraryUI;mode="CUBE";prefs=this.storage.getPreferences();canvas=document.getElementById("scene-canvas");photoFileInput=document.getElementById("photo-file-input");backupFileInput=document.getElementById("backup-file-input");dropOverlay=document.getElementById("drop-overlay");loadingScreen=document.getElementById("loading-screen");appRoot=document.getElementById("app");pointerDownX=0;pointerDownY=0;pointerActive=!1;isDraggingCard=!1;dragCandidateTile=null;dragDepth=0;async start(){await this.library.init(),this.sceneManager=new xE(this.canvas),this.textureCache=new pE(this.sceneManager.renderer),this.library.setTextureDisposeHandler(e=>this.textureCache.disposeByIds(e)),this.cubeManager=new yE(this.sceneManager.scene,this.library,this.textureCache),await this.cubeManager.syncWithLibrary(),this.memoryGallery=new gE(this.sceneManager.scene,this.cubeManager.getSharedResources(),this.textureCache),this.animationController=new vE(this.sceneManager,this.cubeManager,this.memoryGallery),this.setupUI(),this.bindInputs(),this.bindDragAndDrop(),this.sceneManager.onFrame((e,t)=>{this.mode==="CUBE"?this.cubeManager.update(e,this.prefs.reducedMotion):this.mode==="GALLERY"&&this.memoryGallery.update(e,t,this.sceneManager.camera,this.animationController.getGalleryCameraZ(),this.prefs.reducedMotion)}),this.sceneManager.start(),this.overlay.setMode(this.mode,this.library.getPhotoCount()),this.overlay.setReducedMotionActive(this.prefs.reducedMotion),this.overlay.setAudioActive(!1),requestAnimationFrame(()=>{this.appRoot.classList.add("is-ready"),this.loadingScreen.classList.add("is-hidden")})}setupUI(){const e=document.getElementById("hud-root"),t=document.getElementById("note-root"),n=document.getElementById("library-root"),i=document.getElementById("toast-root");this.overlay=new bE(e,i,{onOpenLibrary:()=>this.libraryUI.open(),onResetCube:()=>void this.handleResetToCube(),onToggleAudio:()=>this.audio.toggle(),onToggleReducedMotion:()=>(this.prefs.reducedMotion=!this.prefs.reducedMotion,this.storage.savePreferences(this.prefs),this.prefs.reducedMotion),onToggleFullscreen:()=>this.toggleFullscreen()});const s=a=>{if(window.removeEventListener("pointerdown",s),window.removeEventListener("keydown",s),!a.target?.closest(".hud-audio-btn")&&!this.audio.isUserMuted()&&!this.audio.isEnabled()){const l=this.audio.tryAutoStart();this.overlay.setAudioActive(l)}};window.addEventListener("pointerdown",s,{passive:!0}),window.addEventListener("keydown",s,{passive:!0}),this.notePanel=new SE(t,{onSaveNote:async(a,o)=>{await this.library.updateNote(a,o)},onClose:()=>{this.memoryGallery.deselectTile(this.prefs.reducedMotion)},onNavigate:a=>{this.navigateGallerySelection(a)}}),this.libraryUI=new ME(n,this.library,{onRequestAddPhotos:()=>this.openPhotoPicker(),onDeletePhotos:async a=>{await this.handleDeletePhotos(a)},onDeleteAllPhotos:async()=>{await this.handleDeleteAllPhotos()},onSaveNote:async(a,o)=>{if(await this.library.updateNote(a,o),this.notePanel.getCurrentPhotoId()===a){const l=this.library.getPhoto(a);l&&this.notePanel.show(l)}},onExportBackup:async()=>{await this.handleExportBackup()},onRequestImportBackup:()=>{this.backupFileInput.value="",this.backupFileInput.click()}}),this.library.subscribe(()=>{this.overlay.updatePhotoCount(this.library.getPhotoCount()),this.libraryUI.getIsOpen()&&this.libraryUI.refresh()})}bindInputs(){this.photoFileInput.addEventListener("change",async()=>{this.photoFileInput.files&&this.photoFileInput.files.length>0&&(await this.handleImportFiles(this.photoFileInput.files),this.photoFileInput.value="")}),this.backupFileInput.addEventListener("change",async()=>{const t=this.backupFileInput.files?.[0];t&&(await this.handleImportBackup(t),this.backupFileInput.value="")}),this.canvas.addEventListener("pointermove",t=>{const n=window.innerWidth||1,i=window.innerHeight||1,s=t.clientX/n*2-1,a=-(t.clientY/i)*2+1;if(this.cubeManager.setPointerNormalized(s,a),this.memoryGallery.setPointerNormalized(s,a),this.libraryUI.getIsOpen()){this.canvas.style.cursor="default";return}if(this.mode==="GALLERY"&&this.pointerActive&&this.dragCandidateTile){const o=Math.hypot(t.clientX-this.pointerDownX,t.clientY-this.pointerDownY);if(!this.isDraggingCard&&o>6&&(this.isDraggingCard=!0,this.memoryGallery.startDrag(this.dragCandidateTile,t.clientX,t.clientY,this.sceneManager.camera),this.canvas.style.cursor="grabbing"),this.isDraggingCard){this.memoryGallery.moveDrag(t.clientX,t.clientY,this.sceneManager.camera);return}}if(this.mode==="CUBE"){const l=this.sceneManager.raycast(t.clientX,t.clientY,this.cubeManager.getInteractiveMeshes(),!1).length>0;this.cubeManager.setHovered(l),this.canvas.style.cursor=l?"pointer":"default"}else if(this.mode==="GALLERY"){const o=this.sceneManager.raycast(t.clientX,t.clientY,this.memoryGallery.getInteractiveMeshes(),!1),l=o.length>0?this.memoryGallery.findTileByObject(o[0].object):null;this.memoryGallery.setHoveredTile(l),this.canvas.style.cursor=l?"pointer":"default"}else this.canvas.style.cursor="default"}),this.canvas.addEventListener("pointerdown",t=>{if(!this.libraryUI.getIsOpen()&&!(t.button!==0&&t.pointerType==="mouse"))if(this.pointerActive=!0,this.isDraggingCard=!1,this.pointerDownX=t.clientX,this.pointerDownY=t.clientY,this.mode==="GALLERY"){const n=this.sceneManager.raycast(t.clientX,t.clientY,this.memoryGallery.getInteractiveMeshes(),!1);this.dragCandidateTile=n.length>0?this.memoryGallery.findTileByObject(n[0].object):null}else this.dragCandidateTile=null});const e=t=>{if(!this.pointerActive)return;const n=this.isDraggingCard;if(this.pointerActive=!1,this.isDraggingCard=!1,this.dragCandidateTile=null,n){this.memoryGallery.endDrag(),this.canvas.style.cursor="default";return}if(!(this.libraryUI.getIsOpen()||Math.hypot(t.clientX-this.pointerDownX,t.clientY-this.pointerDownY)>8)){if(this.mode==="CUBE")this.sceneManager.raycast(t.clientX,t.clientY,this.cubeManager.getInteractiveMeshes(),!1).length>0&&this.handleExplodeCube();else if(this.mode==="GALLERY"){const s=this.sceneManager.raycast(t.clientX,t.clientY,this.memoryGallery.getInteractiveMeshes(),!1),a=s.length>0?this.memoryGallery.findTileByObject(s[0].object):null;a?this.selectGalleryTile(a):this.memoryGallery.getSelectedTile()&&(this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion))}}};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),window.addEventListener("keydown",t=>{if(t.key==="Escape"){if(this.libraryUI.handleEscape())return;this.mode==="GALLERY"&&this.memoryGallery.getSelectedTile()&&(this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion));return}if(!(this.notePanel.isFocusedInInput()||this.libraryUI.isTypingInInput())){if(this.libraryUI.getIsOpen()){t.key==="ArrowLeft"?this.libraryUI.handleArrowNavigation(-1):t.key==="ArrowRight"&&this.libraryUI.handleArrowNavigation(1);return}(t.key==="r"||t.key==="R")&&this.mode==="GALLERY"?(t.preventDefault(),this.handleResetToCube()):t.key==="ArrowLeft"&&this.mode==="GALLERY"&&this.notePanel.isOpen()?this.navigateGallerySelection(-1):t.key==="ArrowRight"&&this.mode==="GALLERY"&&this.notePanel.isOpen()&&this.navigateGallerySelection(1)}})}bindDragAndDrop(){const e=t=>!!(t.dataTransfer?.types&&Array.from(t.dataTransfer.types).includes("Files"));window.addEventListener("dragenter",t=>{e(t)&&(t.preventDefault(),this.dragDepth++,this.dropOverlay.classList.add("is-active"),this.dropOverlay.setAttribute("aria-hidden","false"))}),window.addEventListener("dragover",t=>{e(t)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"))}),window.addEventListener("dragleave",t=>{e(t)&&(t.preventDefault(),this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0&&(this.dropOverlay.classList.remove("is-active"),this.dropOverlay.setAttribute("aria-hidden","true")))}),window.addEventListener("drop",t=>{t.preventDefault(),this.dragDepth=0,this.dropOverlay.classList.remove("is-active"),this.dropOverlay.setAttribute("aria-hidden","true");const n=t.dataTransfer?.files;n&&n.length>0&&this.handleImportFiles(n)})}openPhotoPicker(){this.photoFileInput.value="",this.photoFileInput.click()}async handleExplodeCube(){if(this.mode==="CUBE"){if(this.library.getPhotoCount()===0){this.overlay.showToast("Add personal photos to release your memories.","info"),this.openPhotoPicker();return}this.mode="EXPLODING",this.cubeManager.setHovered(!1),this.canvas.style.cursor="default",this.overlay.setMode(this.mode,this.library.getPhotoCount()),await this.animationController.explodeCubeToGallery(this.prefs.reducedMotion),this.mode="GALLERY",this.overlay.setMode(this.mode,this.library.getPhotoCount())}}async handleResetToCube(){if(this.mode!=="GALLERY")return;await this.notePanel.flushSave(),this.notePanel.hide(),this.mode="RESETTING",this.canvas.style.cursor="default",this.overlay.setMode(this.mode,this.library.getPhotoCount());const e=await this.library.reshuffleCubeArrangement();await this.animationController.resetGalleryToCube(e,this.library,this.prefs.reducedMotion),this.mode="CUBE",this.overlay.setMode(this.mode,this.library.getPhotoCount())}selectGalleryTile(e){if(!e.photoId)return;const t=this.library.getPhoto(e.photoId);t&&(this.memoryGallery.selectTile(e,this.sceneManager.camera,this.prefs.reducedMotion),this.notePanel.show(t))}navigateGallerySelection(e){const t=this.memoryGallery.getAllActiveTiles().filter(a=>!!a.photoId);if(t.length===0)return;const n=this.memoryGallery.getSelectedTile();if(!n){this.selectGalleryTile(t[0]);return}const i=t.indexOf(n),s=n.photoId;for(let a=1;a<=t.length;a++){const o=(i+e*a+t.length*2)%t.length,l=t[o];if(l.photoId!==s||a===t.length){this.selectGalleryTile(l);return}}}async handleImportFiles(e){this.overlay.setUploadProgress(!0,"IMPORTING PHOTOS...");try{const t=await this.importer.importFiles(e,n=>{n.total>1&&this.overlay.setUploadProgress(!0,`IMPORTING ${Math.min(n.completed+1,n.total)} / ${n.total}`)});if(t.added.length>0){if(this.mode==="CUBE")await this.cubeManager.syncWithLibrary();else if(this.mode==="GALLERY"){const n=new Set(this.library.getAllPhotos().map(s=>s.id));this.cubeManager.tiles.some(s=>s.photoId!==null&&!n.has(s.photoId))?await this.cubeManager.syncWithLibrary():await this.memoryGallery.addNewPhotoCards(t.added,this.prefs.reducedMotion)}this.overlay.showToast(`Added ${t.added.length} ${t.added.length===1?"memory":"memories"}.`,"success")}if(t.quotaError)this.overlay.showToast("Browser storage space is full. Delete some photos or export a backup.","error");else if(t.rejected.length>0){const n=t.rejected[0],i=t.rejected.length===1?`${n.fileName}: ${n.reason}`:`${t.rejected.length} files skipped (${n.reason}).`;this.overlay.showToast(i,"error")}}catch{this.overlay.showToast("Unable to import selected files.","error")}finally{this.overlay.setUploadProgress(!1)}}async handleDeletePhotos(e){const t=this.notePanel.getCurrentPhotoId();if(t&&e.includes(t)&&(this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion)),await this.library.deletePhotos(e),await this.cubeManager.syncWithLibrary(),this.mode==="GALLERY"){const n=new Set(e);for(const i of this.memoryGallery.getExtraTiles())i.photoId&&n.has(i.photoId)&&(i.group.visible=!1,i.photoId=null);this.library.getPhotoCount()===0&&await this.handleResetToCube()}}async handleDeleteAllPhotos(){this.notePanel.hide(),this.memoryGallery.deselectTile(!0),await this.library.deleteAllPhotos(),await this.cubeManager.syncWithLibrary(),this.mode==="GALLERY"&&await this.handleResetToCube(),this.overlay.showToast("All memories cleared from local storage.","info")}async handleExportBackup(){if(this.library.getPhotoCount()===0){this.overlay.showToast("No memories to export yet.","info");return}this.overlay.setUploadProgress(!0,"PREPARING BACKUP...");try{const e=await this.importer.exportBackup(),t=URL.createObjectURL(e),n=document.createElement("a"),i=new Date().toISOString().slice(0,10);n.href=t,n.download=`memory-cube-backup-${i}.json`,document.body.appendChild(n),n.click(),n.remove(),URL.revokeObjectURL(t),this.overlay.showToast("Backup exported.","success")}catch{this.overlay.showToast("Failed to export backup.","error")}finally{this.overlay.setUploadProgress(!1)}}async handleImportBackup(e){this.overlay.setUploadProgress(!0,"RESTORING BACKUP...");try{const t=await this.importer.importBackup(e);t.restored>0?(await this.cubeManager.syncWithLibrary(),this.overlay.showToast(`Restored ${t.restored} ${t.restored===1?"memory":"memories"}.`,"success")):t.quotaError?this.overlay.showToast("Storage space insufficient to restore backup.","error"):this.overlay.showToast("No new memories found in backup.","info"),this.libraryUI.getIsOpen()&&await this.libraryUI.refresh()}catch{this.overlay.showToast("Invalid or corrupted backup file.","error")}finally{this.overlay.setUploadProgress(!1)}}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}}const wE=new EE;wE.start();
