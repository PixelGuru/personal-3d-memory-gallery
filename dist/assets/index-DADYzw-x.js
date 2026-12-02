(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Bl=[{bass:65.41,pad:[130.81,196,246.94,329.63],melody:[523.25,null,493.88,440,392,null,440,null]},{bass:55,pad:[110,164.81,196,261.63],melody:[392,null,329.63,293.66,329.63,null,null,null]},{bass:87.31,pad:[174.61,220,261.63,329.63],melody:[440,null,523.25,659.25,587.33,null,523.25,null]},{bass:98,pad:[196,246.94,293.66,329.63],melody:[493.88,null,392,440,493.88,null,392,null]},{bass:82.41,pad:[164.81,196,246.94,293.66],melody:[659.25,null,587.33,523.25,493.88,null,523.25,null]},{bass:55,pad:[110,164.81,196,261.63],melody:[440,null,392,329.63,261.63,null,293.66,null]},{bass:73.42,pad:[146.83,220,261.63,349.23],melody:[329.63,null,392,440,523.25,null,440,null]},{bass:98,pad:[196,246.94,349.23,392],melody:[392,null,329.63,293.66,261.63,null,null,null]}],Ag=415;class Cg{ctx=null;masterGain=null;dryBus=null;delaySend=null;padOscs=[];padGain=null;stepTimer=null;active=!1;userMuted=!1;barIndex=0;stepIndex=0;isEnabled(){return this.active}isUserMuted(){return this.userMuted}toggle(){return this.active?(this.userMuted=!0,this.stop()):(this.userMuted=!1,this.start()),this.active}tryAutoStart(){return this.userMuted||this.active?this.active:(this.start(),this.active)}start(){if(this.active)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx||(this.ctx=new e),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime,n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.32,t+1.4),n.connect(this.ctx.destination);const i=this.ctx.createGain();i.gain.setValueAtTime(.85,t),i.connect(n);const s=this.ctx.createDelay(1);s.delayTime.setValueAtTime(.36,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1600,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.38,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.45,t);const h=this.ctx.createGain();h.gain.setValueAtTime(1,t),h.connect(s),s.connect(a),a.connect(o),o.connect(s),a.connect(l),l.connect(n),this.masterGain=n,this.dryBus=i,this.delaySend=h,this.active=!0,this.barIndex=0,this.stepIndex=0,this.triggerChordPad(Bl[0]),this.scheduleNextNote()}scheduleNextNote(){if(!this.active||!this.ctx)return;const e=Bl[this.barIndex];this.stepIndex===0&&(this.triggerChordPad(e),this.triggerBassNote(e.bass));const t=e.melody[this.stepIndex];t!==null&&this.triggerPianoNote(t,this.stepIndex===0?.24:.17),this.stepIndex++,this.stepIndex>=e.melody.length&&(this.stepIndex=0,this.barIndex=(this.barIndex+1)%Bl.length),this.stepTimer=window.setTimeout(()=>{this.scheduleNextNote()},Ag)}triggerPianoNote(e,t){if(!this.ctx||!this.dryBus||!this.delaySend)return;const n=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createOscillator();i.type="sine",s.type="triangle",i.frequency.setValueAtTime(e,n),s.frequency.setValueAtTime(e*2,n);const a=this.ctx.createGain();a.gain.setValueAtTime(.14,n);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2200,n),o.frequency.exponentialRampToValueAtTime(620,n+1.6);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(t,n+.022),l.gain.exponentialRampToValueAtTime(1e-4,n+2.1),i.connect(o),s.connect(a),a.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.delaySend),i.start(n),s.start(n),i.stop(n+2.2),s.stop(n+2.2)}triggerBassNote(e){if(!this.ctx||!this.dryBus)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(e,t);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.22,t+.14),i.gain.exponentialRampToValueAtTime(1e-4,t+3.2),n.connect(i),i.connect(this.dryBus),n.start(t),n.stop(t+3.3)}triggerChordPad(e){if(!this.ctx||!this.dryBus||!this.delaySend)return;const t=this.ctx.currentTime;if(this.padGain&&this.padOscs.length>0){const a=this.padGain,o=this.padOscs;a.gain.cancelScheduledValues(t),a.gain.setValueAtTime(Math.max(a.gain.value,1e-4),t),a.gain.exponentialRampToValueAtTime(1e-4,t+.9),window.setTimeout(()=>{for(const l of o)try{l.stop(),l.disconnect()}catch{}a.disconnect()},950)}const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(680,t);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.11,t+1.1),n.connect(i),i.connect(this.dryBus),i.connect(this.delaySend);const s=e.pad.map((a,o)=>{const l=this.ctx.createOscillator();l.type=o%2===0?"sine":"triangle",l.frequency.setValueAtTime(a,t),l.detune.setValueAtTime((o-1.5)*4,t);const h=this.ctx.createGain();return h.gain.setValueAtTime(1/e.pad.length,t),l.connect(h),h.connect(n),l.start(t),l});this.padGain=i,this.padOscs=s}stop(){if(this.stepTimer!==null&&(window.clearTimeout(this.stepTimer),this.stepTimer=null),!this.active||!this.ctx||!this.masterGain){this.active=!1;return}const e=this.ctx.currentTime,t=this.masterGain,n=this.padOscs,i=this.padGain;t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(Math.max(t.gain.value,1e-4),e),t.gain.exponentialRampToValueAtTime(1e-4,e+.6),window.setTimeout(()=>{for(const s of n)try{s.stop(),s.disconnect()}catch{}i?.disconnect(),t.disconnect()},650),this.padOscs=[],this.padGain=null,this.masterGain=null,this.dryBus=null,this.delaySend=null,this.active=!1}}var Rg=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Pg(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Io={exports:{}},Dg=Io.exports,Wh;function Lg(){return Wh||(Wh=1,(function(r,e){(function(t,n){r.exports=n()})(Dg,(function(){var t=function(c,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,y){d.__proto__=y}||function(d,y){for(var M in y)Object.prototype.hasOwnProperty.call(y,M)&&(d[M]=y[M])},t(c,u)};function n(c,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(c,u);function d(){this.constructor=c}c.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var i=function(){return i=Object.assign||function(u){for(var d,y=1,M=arguments.length;y<M;y++){d=arguments[y];for(var b in d)Object.prototype.hasOwnProperty.call(d,b)&&(u[b]=d[b])}return u},i.apply(this,arguments)};function s(c,u,d){for(var y=0,M=u.length,b;y<M;y++)(b||!(y in u))&&(b||(b=Array.prototype.slice.call(u,0,y)),b[y]=u[y]);return c.concat(b||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var a=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Rg,o=Object.keys,l=Array.isArray;typeof Promise<"u"&&!a.Promise&&(a.Promise=Promise);function h(c,u){return typeof u!="object"||o(u).forEach(function(d){c[d]=u[d]}),c}var f=Object.getPrototypeOf,p={}.hasOwnProperty;function m(c,u){return p.call(c,u)}function g(c,u){typeof u=="function"&&(u=u(f(c))),(typeof Reflect>"u"?o:Reflect.ownKeys)(u).forEach(function(d){x(c,d,u[d])})}var S=Object.defineProperty;function x(c,u,d,y){S(c,u,h(d&&m(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},y))}function _(c){return{from:function(u){return c.prototype=Object.create(u.prototype),x(c.prototype,"constructor",c),{extend:g.bind(null,c.prototype)}}}}var v=Object.getOwnPropertyDescriptor;function P(c,u){var d=v(c,u),y;return d||(y=f(c))&&P(y,u)}var T=[].slice;function E(c,u,d){return T.call(c,u,d)}function F(c,u){return u(c)}function N(c){if(!c)throw new Error("Assertion Failed")}function L(c){a.setImmediate?setImmediate(c):setTimeout(c,0)}function k(c,u){return c.reduce(function(d,y,M){var b=u(y,M);return b&&(d[b[0]]=b[1]),d},{})}function C(c,u){if(typeof u=="string"&&m(c,u))return c[u];if(!u)return c;if(typeof u!="string"){for(var d=[],y=0,M=u.length;y<M;++y){var b=C(c,u[y]);d.push(b)}return d}var A=u.indexOf(".");if(A!==-1){var I=c[u.substr(0,A)];return I==null?void 0:C(I,u.substr(A+1))}}function w(c,u,d){if(!(!c||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(c)))if(typeof u!="string"&&"length"in u){N(typeof d!="string"&&"length"in d);for(var y=0,M=u.length;y<M;++y)w(c,u[y],d[y])}else{var b=u.indexOf(".");if(b!==-1){var A=u.substr(0,b),I=u.substr(b+1);if(I==="")d===void 0?l(c)&&!isNaN(parseInt(A))?c.splice(A,1):delete c[A]:c[A]=d;else{var U=c[A];if(!U||!m(c,A)){if(d===void 0)return;U=c[A]={}}w(U,I,d)}}else d===void 0?l(c)&&!isNaN(parseInt(u))?c.splice(u,1):delete c[u]:c[u]=d}}function z(c,u){typeof u=="string"?w(c,u,void 0):"length"in u&&[].map.call(u,function(d){w(c,d,void 0)})}function ie(c){var u={};for(var d in c)m(c,d)&&(u[d]=c[d]);return u}var $=[].concat;function re(c){return $.apply([],c)}var le="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(re([8,16,32,64].map(function(c){return["Int","Uint","Float"].map(function(u){return u+c+"Array"})}))).filter(function(c){return a[c]}),te=new Set(le.map(function(c){return a[c]}));function ue(c){var u={};for(var d in c)if(m(c,d)){var y=c[d];u[d]=!y||typeof y!="object"||te.has(y.constructor)?y:ue(y)}return u}var J=null;function Ae(c){J=new WeakMap;var u=Le(c);return J=null,u}function Le(c){if(!c||typeof c!="object")return c;var u=J.get(c);if(u)return u;if(l(c)){u=[],J.set(c,u);for(var d=0,y=c.length;d<y;++d)u.push(Le(c[d]))}else if(te.has(c.constructor))u=c;else{var M=f(c);u=M===Object.prototype?{}:Object.create(M),J.set(c,u);for(var b in c)m(c,b)&&(u[b]=Le(c[b]))}return u}var We={}.toString;function ot(c){return We.call(c).slice(8,-1)}var Et=typeof Symbol<"u"?Symbol.iterator:"@@iterator",he=typeof Et=="symbol"?function(c){var u;return c!=null&&(u=c[Et])&&u.apply(c)}:function(){return null};function Se(c,u){var d=c.indexOf(u);return d>=0&&c.splice(d,1),d>=0}var Ke={};function Ce(c){var u,d,y,M;if(arguments.length===1){if(l(c))return c.slice();if(this===Ke&&typeof c=="string")return[c];if(M=he(c)){for(d=[];y=M.next(),!y.done;)d.push(y.value);return d}if(c==null)return[c];if(u=c.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=c[u];return d}return[c]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var rt=typeof Symbol<"u"?function(c){return c[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},mt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],ut=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],wt=mt.concat(ut),ye={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function we(c,u){this.name=c,this.message=u}_(we).from(Error).extend({toString:function(){return this.name+": "+this.message}});function B(c,u){return c+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,y,M){return M.indexOf(d)===y}).join(`
`)}function Ze(c,u,d,y){this.failures=u,this.failedKeys=y,this.successCount=d,this.message=B(c,u)}_(Ze).from(we);function be(c,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=B(c,this.failures)}_(be).from(we);var Xe=wt.reduce(function(c,u){return c[u]=u+"Error",c},{}),Pe=we,xe=wt.reduce(function(c,u){var d=u+"Error";function y(M,b){this.name=d,M?typeof M=="string"?(this.message="".concat(M).concat(b?`
 `+b:""),this.inner=b||null):typeof M=="object"&&(this.message="".concat(M.name," ").concat(M.message),this.inner=M):(this.message=ye[u]||d,this.inner=null)}return _(y).from(Pe),c[u]=y,c},{});xe.Syntax=SyntaxError,xe.Type=TypeError,xe.Range=RangeError;var qe=ut.reduce(function(c,u){return c[u+"Error"]=xe[u],c},{});function O(c,u){if(!c||c instanceof we||c instanceof TypeError||c instanceof SyntaxError||!c.name||!qe[c.name])return c;var d=new qe[c.name](u||c.message,c);return"stack"in c&&x(d,"stack",{get:function(){return this.inner.stack}}),d}var R=wt.reduce(function(c,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(c[u+"Error"]=xe[u]),c},{});R.ModifyError=Ze,R.DexieError=we,R.BulkError=be;function W(){}function de(c){return c}function Me(c,u){return c==null||c===de?u:function(d){return u(c(d))}}function fe(c,u){return function(){c.apply(this,arguments),u.apply(this,arguments)}}function Je(c,u){return c===W?u:function(){var d=c.apply(this,arguments);d!==void 0&&(arguments[0]=d);var y=this.onsuccess,M=this.onerror;this.onsuccess=null,this.onerror=null;var b=u.apply(this,arguments);return y&&(this.onsuccess=this.onsuccess?fe(y,this.onsuccess):y),M&&(this.onerror=this.onerror?fe(M,this.onerror):M),b!==void 0?b:d}}function ke(c,u){return c===W?u:function(){c.apply(this,arguments);var d=this.onsuccess,y=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?fe(d,this.onsuccess):d),y&&(this.onerror=this.onerror?fe(y,this.onerror):y)}}function Ye(c,u){return c===W?u:function(){var d=c.apply(this,arguments),y=arguments[0];h(y,d);var M=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var A=u.apply(this,arguments);return M&&(this.onsuccess=this.onsuccess?fe(M,this.onsuccess):M),b&&(this.onerror=this.onerror?fe(b,this.onerror):b),d===void 0?A===void 0?void 0:A:h(d,A)}}function St(c,u){return c===W?u:function(){return u.apply(this,arguments)===!1?!1:c.apply(this,arguments)}}function Te(c,u){return c===W?u:function(){var d=c.apply(this,arguments);if(d&&typeof d.then=="function"){for(var y=this,M=arguments.length,b=new Array(M);M--;)b[M]=arguments[M];return d.then(function(){return u.apply(y,b)})}return u.apply(this,arguments)}}var Ge=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function lt(c,u){Ge=c}var ct={},$e=100,bt=typeof Promise>"u"?[]:(function(){var c=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[c,f(c),c];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,f(u),c]})(),vt=bt[0],Nt=bt[1],H=bt[2],Ve=Nt&&Nt.then,ae=vt&&vt.constructor,_e=!!H;function He(){queueMicrotask(hl)}var Fe=function(c,u){Hi.push([c,u]),zt&&(He(),zt=!1)},_t=!0,zt=!0,Wt=[],Lt=[],Sn=de,nn={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:W,pgp:!1,env:{},finalize:W},Qe=nn,Hi=[],bn=0,Wi=[];function Ue(c){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=Qe;if(typeof c!="function"){if(c!==ct)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Xi(this,this._value);return}this._state=null,this._value=null,++u.ref,qs(this,c)}var es={get:function(){var c=Qe,u=je;function d(y,M){var b=this,A=!c.global&&(c!==Qe||u!==je),I=A&&!qt(),U=new Ue(function(G,Y){ts(b,new br(pn(y,c,A,I),pn(M,c,A,I),G,Y,c))});return this._consoleTask&&(U._consoleTask=this._consoleTask),U}return d.prototype=ct,d},set:function(c){x(this,"then",c&&c.prototype===ct?es:{get:function(){return c},set:es.set})}};g(Ue.prototype,{then:es,_then:function(c,u){ts(this,new br(null,null,c,u,Qe))},catch:function(c){if(arguments.length===1)return this.then(null,c);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(y){return y instanceof u?d(y):Re(y)}):this.then(null,function(y){return y&&y.name===u?d(y):Re(y)})},finally:function(c){return this.then(function(u){return Ue.resolve(c()).then(function(){return u})},function(u){return Ue.resolve(c()).then(function(){return Re(u)})})},timeout:function(c,u){var d=this;return c<1/0?new Ue(function(y,M){var b=setTimeout(function(){return M(new xe.Timeout(u))},c);d.then(y,M).finally(clearTimeout.bind(null,b))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&x(Ue.prototype,Symbol.toStringTag,"Dexie.Promise"),nn.env=Rn();function br(c,u,d,y,M){this.onFulfilled=typeof c=="function"?c:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=y,this.psd=M}g(Ue,{all:function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u,d){c.length===0&&u([]);var y=c.length;c.forEach(function(M,b){return Ue.resolve(M).then(function(A){c[b]=A,--y||u(c)},d)})})},resolve:function(c){if(c instanceof Ue)return c;if(c&&typeof c.then=="function")return new Ue(function(d,y){c.then(d,y)});var u=new Ue(ct,!0,c);return u},reject:Re,race:function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u,d){c.map(function(y){return Ue.resolve(y).then(u,d)})})},PSD:{get:function(){return Qe},set:function(c){return Qe=c}},totalEchoes:{get:function(){return je}},newPSD:Ct,usePSD:Pn,scheduler:{get:function(){return Fe},set:function(c){Fe=c}},rejectionMapper:{get:function(){return Sn},set:function(c){Sn=c}},follow:function(c,u){return new Ue(function(d,y){return Ct(function(M,b){var A=Qe;A.unhandleds=[],A.onunhandled=b,A.finalize=fe(function(){var I=this;Q(function(){I.unhandleds.length===0?M():b(I.unhandleds[0])})},A.finalize),c()},u,d,y)})}}),ae&&(ae.allSettled&&x(Ue,"allSettled",function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u){c.length===0&&u([]);var d=c.length,y=new Array(d);c.forEach(function(M,b){return Ue.resolve(M).then(function(A){return y[b]={status:"fulfilled",value:A}},function(A){return y[b]={status:"rejected",reason:A}}).then(function(){return--d||u(y)})})})}),ae.any&&typeof AggregateError<"u"&&x(Ue,"any",function(){var c=Ce.apply(null,arguments).map(Rt);return new Ue(function(u,d){c.length===0&&d(new AggregateError([]));var y=c.length,M=new Array(y);c.forEach(function(b,A){return Ue.resolve(b).then(function(I){return u(I)},function(I){M[A]=I,--y||d(new AggregateError(M))})})})}),ae.withResolvers&&(Ue.withResolvers=ae.withResolvers));function qs(c,u){try{u(function(d){if(c._state===null){if(d===c)throw new TypeError("A promise cannot be resolved with itself.");var y=c._lib&&qi();d&&typeof d.then=="function"?qs(c,function(M,b){d instanceof Ue?d._then(M,b):d.then(M,b)}):(c._state=!0,c._value=d,Ys(c)),y&&D()}},Xi.bind(null,c))}catch(d){Xi(c,d)}}function Xi(c,u){if(Lt.push(u),c._state===null){var d=c._lib&&qi();u=Sn(u),c._state=!1,c._value=u,ee(c),Ys(c),d&&D()}}function Ys(c){var u=c._listeners;c._listeners=[];for(var d=0,y=u.length;d<y;++d)ts(c,u[d]);var M=c._PSD;--M.ref||M.finalize(),bn===0&&(++bn,Fe(function(){--bn===0&&X()},[]))}function ts(c,u){if(c._state===null){c._listeners.push(u);return}var d=c._state?u.onFulfilled:u.onRejected;if(d===null)return(c._state?u.resolve:u.reject)(c._value);++u.psd.ref,++bn,Fe(ul,[d,c,u])}function ul(c,u,d){try{var y,M=u._value;!u._state&&Lt.length&&(Lt=[]),y=Ge&&u._consoleTask?u._consoleTask.run(function(){return c(M)}):c(M),!u._state&&Lt.indexOf(M)===-1&&q(u),d.resolve(y)}catch(b){d.reject(b)}finally{--bn===0&&X(),--d.psd.ref||d.psd.finalize()}}function hl(){Pn(nn,function(){qi()&&D()})}function qi(){var c=_t;return _t=!1,zt=!1,c}function D(){var c,u,d;do for(;Hi.length>0;)for(c=Hi,Hi=[],d=c.length,u=0;u<d;++u){var y=c[u];y[0].apply(null,y[1])}while(Hi.length>0);_t=!0,zt=!0}function X(){var c=Wt;Wt=[],c.forEach(function(y){y._PSD.onunhandled.call(null,y._value,y)});for(var u=Wi.slice(0),d=u.length;d;)u[--d]()}function Q(c){function u(){c(),Wi.splice(Wi.indexOf(u),1)}Wi.push(u),++bn,Fe(function(){--bn===0&&X()},[])}function ee(c){Wt.some(function(u){return u._value===c._value})||Wt.push(c)}function q(c){for(var u=Wt.length;u;)if(Wt[--u]._value===c._value){Wt.splice(u,1);return}}function Re(c){return new Ue(ct,!1,c)}function Ee(c,u){var d=Qe;return function(){var y=qi(),M=Qe;try{return Mt(d,!0),c.apply(this,arguments)}catch(b){u&&u(b)}finally{Mt(M,!1),y&&D()}}}var Oe={awaits:0,echoes:0,id:0},et=0,ht=[],gt=0,je=0,It=0;function Ct(c,u,d,y){var M=Qe,b=Object.create(M);b.parent=M,b.ref=0,b.global=!1,b.id=++It,nn.env,b.env=_e?{Promise:Ue,PromiseProp:{value:Ue,configurable:!0,writable:!0},all:Ue.all,race:Ue.race,allSettled:Ue.allSettled,any:Ue.any,resolve:Ue.resolve,reject:Ue.reject}:{},u&&h(b,u),++M.ref,b.finalize=function(){--this.parent.ref||this.parent.finalize()};var A=Pn(b,c,d,y);return b.ref===0&&b.finalize(),A}function Ot(){return Oe.id||(Oe.id=++et),++Oe.awaits,Oe.echoes+=$e,Oe.id}function qt(){return Oe.awaits?(--Oe.awaits===0&&(Oe.id=0),Oe.echoes=Oe.awaits*$e,!0):!1}(""+Ve).indexOf("[native code]")===-1&&(Ot=qt=W);function Rt(c){return Oe.echoes&&c&&c.constructor===ae?(Ot(),c.then(function(u){return qt(),u},function(u){return qt(),dt(u)})):c}function it(c){++je,(!Oe.echoes||--Oe.echoes===0)&&(Oe.echoes=Oe.awaits=Oe.id=0),ht.push(Qe),Mt(c,!0)}function ai(){var c=ht[ht.length-1];ht.pop(),Mt(c,!1)}function Mt(c,u){var d=Qe;if((u?Oe.echoes&&(!gt++||c!==Qe):gt&&(!--gt||c!==Qe))&&queueMicrotask(u?it.bind(null,c):ai),c!==Qe&&(Qe=c,d===nn&&(nn.env=Rn()),_e)){var y=nn.env.Promise,M=c.env;(d.global||c.global)&&(Object.defineProperty(a,"Promise",M.PromiseProp),y.all=M.all,y.race=M.race,y.resolve=M.resolve,y.reject=M.reject,M.allSettled&&(y.allSettled=M.allSettled),M.any&&(y.any=M.any))}}function Rn(){var c=a.Promise;return _e?{Promise:c,PromiseProp:Object.getOwnPropertyDescriptor(a,"Promise"),all:c.all,race:c.race,allSettled:c.allSettled,any:c.any,resolve:c.resolve,reject:c.reject}:{}}function Pn(c,u,d,y,M){var b=Qe;try{return Mt(c,!0),u(d,y,M)}finally{Mt(b,!1)}}function pn(c,u,d,y){return typeof c!="function"?c:function(){var M=Qe;d&&Ot(),Mt(u,!0);try{return c.apply(this,arguments)}finally{Mt(M,!1),y&&queueMicrotask(qt)}}}function wi(c){Promise===ae&&Oe.echoes===0?gt===0?c():enqueueNativeMicroTask(c):setTimeout(c,0)}var dt=Ue.reject;function Dn(c,u,d,y){if(!c.idbdb||!c._state.openComplete&&!Qe.letThrough&&!c._vip){if(c._state.openComplete)return dt(new xe.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen)return dt(new xe.DatabaseClosed);c.open().catch(W)}return c._state.dbReadyPromise.then(function(){return Dn(c,u,d,y)})}else{var M=c._createTransaction(u,d,c._dbSchema);try{M.create(),c._state.PR1398_maxLoop=3}catch(b){return b.name===Xe.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return Dn(c,u,d,y)})):dt(b)}return M._promise(u,function(b,A){return Ct(function(){return Qe.trans=M,y(b,A,M)})}).then(function(b){if(u==="readwrite")try{M.idbtrans.commit()}catch{}return u==="readonly"?b:M._completion.then(function(){return b})})}}var Yi="4.4.7",Qt="￿",Jn=-1/0,ln="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Ks="String expected.",gh=1e3,ka="__dbnames",fl="readonly",dl="readwrite";function Er(c,u){return c?u?function(){return c.apply(this,arguments)&&u.apply(this,arguments)}:c:u}var _h={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function za(c){return typeof c=="string"&&!/\./.test(c)?function(u){return u[c]===void 0&&c in u&&(u=Ae(u),delete u[c]),u}:function(u){return u}}function vh(){throw xe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pt(c,u){try{var d=yh(c),y=yh(u);if(d!==y)return d==="Array"?1:y==="Array"?-1:d==="binary"?1:y==="binary"?-1:d==="string"?1:y==="string"?-1:d==="Date"?1:y!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return c>u?1:c<u?-1:0;case"binary":return Sm(xh(c),xh(u));case"Array":return Mm(c,u)}}catch{}return NaN}function Mm(c,u){for(var d=c.length,y=u.length,M=d<y?d:y,b=0;b<M;++b){var A=Pt(c[b],u[b]);if(A!==0)return A}return d===y?0:d<y?-1:1}function Sm(c,u){for(var d=c.length,y=u.length,M=d<y?d:y,b=0;b<M;++b)if(c[b]!==u[b])return c[b]<u[b]?-1:1;return d===y?0:d<y?-1:1}function yh(c){var u=typeof c;if(u!=="object")return u;if(ArrayBuffer.isView(c))return"binary";var d=ot(c);return d==="ArrayBuffer"?"binary":d}function xh(c){return c instanceof Uint8Array?c:ArrayBuffer.isView(c)?new Uint8Array(c.buffer,c.byteOffset,c.byteLength):new Uint8Array(c)}function Ga(c,u,d){var y=c.schema.yProps;return y?(u&&d.numFailures>0&&(u=u.filter(function(M,b){return!d.failures[b]})),Promise.all(y.map(function(M){var b=M.updatesTable;return u?c.db.table(b).where("k").anyOf(u).delete():c.db.table(b).clear()})).then(function(){return d})):d}var $s=(function(){function c(u){this["@@propmod"]=u}return c.prototype.execute=function(u){var d,y=this["@@propmod"];if(y.add!==void 0){var M=y.add;if(l(M))return s(s([],l(u)?u:[],!0),M).sort();if(typeof M=="number")return(Number(u)||0)+M;if(typeof M=="bigint")try{return BigInt(u)+M}catch{return BigInt(0)+M}throw new TypeError("Invalid term ".concat(M))}if(y.remove!==void 0){var b=y.remove;if(l(b))return l(u)?u.filter(function(I){return!b.includes(I)}).sort():[];if(typeof b=="number")return Number(u)-b;if(typeof b=="bigint")try{return BigInt(u)-b}catch{return BigInt(0)-b}throw new TypeError("Invalid subtrahend ".concat(b))}var A=(d=y.replacePrefix)===null||d===void 0?void 0:d[0];return A&&typeof u=="string"&&u.startsWith(A)?y.replacePrefix[1]+u.substring(A.length):u},c})();function Mh(c,u){for(var d=o(u),y=d.length,M=!1,b=0;b<y;++b){var A=d[b],I=u[A],U=C(c,A);I instanceof $s?(w(c,A,I.execute(U)),M=!0):U!==I&&(w(c,A,I),M=!0)}return M}var Sh=(function(){function c(){}return c.prototype._trans=function(u,d,y){var M=this._tx||Qe.trans,b=this.name,A=Ge&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function I(Y,Z,ne){if(!ne.schema[b])throw new xe.NotFound("Table "+b+" not part of transaction");return d(ne.idbtrans,ne)}var U=qi();try{var G=M&&M.db._novip===this.db._novip?M===Qe.trans?M._promise(u,I,y):Ct(function(){return M._promise(u,I,y)},{trans:M,transless:Qe.transless||Qe}):Dn(this.db,u,[this.name],I);return A&&(G._consoleTask=A,G=G.catch(function(Y){return console.trace(Y),dt(Y)})),G}finally{U&&D()}},c.prototype.get=function(u,d){var y=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?dt(new xe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(M){return y.core.get({trans:M,key:u}).then(function(b){return y.hook.reading.fire(b)})}).then(d)},c.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(l(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=o(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var y=this.schema.indexes.concat(this.schema.primKey).filter(function(Y){if(Y.compound&&d.every(function(ne){return Y.keyPath.indexOf(ne)>=0})){for(var Z=0;Z<d.length;++Z)if(d.indexOf(Y.keyPath[Z])===-1)return!1;return!0}return!1}).sort(function(Y,Z){return Y.keyPath.length-Z.keyPath.length})[0];if(y&&this.db._maxKey!==Qt){var M=y.keyPath.slice(0,d.length);return this.where(M).equals(M.map(function(Y){return u[Y]}))}!y&&Ge&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var b=this.schema.idxByName;function A(Y,Z){return Pt(Y,Z)===0}var I=d.reduce(function(Y,Z){var ne=Y[0],me=Y[1],K=b[Z],j=u[Z];return[ne||K,ne||!K?Er(me,K&&K.multi?function(oe){var se=C(oe,Z);return l(se)&&se.some(function(ve){return A(j,ve)})}:function(oe){return A(j,C(oe,Z))}):me]},[null,null]),U=I[0],G=I[1];return U?this.where(U.name).equals(u[U.keyPath]).filter(G):y?this.filter(G):this.where(d).equals("")},c.prototype.filter=function(u){return this.toCollection().and(u)},c.prototype.count=function(u){return this.toCollection().count(u)},c.prototype.offset=function(u){return this.toCollection().offset(u)},c.prototype.limit=function(u){return this.toCollection().limit(u)},c.prototype.each=function(u){return this.toCollection().each(u)},c.prototype.toArray=function(u){return this.toCollection().toArray(u)},c.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},c.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,l(u)?"[".concat(u.join("+"),"]"):u))},c.prototype.reverse=function(){return this.toCollection().reverse()},c.prototype.mapToClass=function(u){var d=this,y=d.db,M=d.name;this.schema.mappedClass=u,u.prototype instanceof vh&&(u=(function(U){n(G,U);function G(){return U!==null&&U.apply(this,arguments)||this}return Object.defineProperty(G.prototype,"db",{get:function(){return y},enumerable:!1,configurable:!0}),G.prototype.table=function(){return M},G})(u));for(var b=new Set,A=u.prototype;A;A=f(A))Object.getOwnPropertyNames(A).forEach(function(U){return b.add(U)});var I=function(U){if(!U)return U;var G=Object.create(u.prototype);for(var Y in U)if(!b.has(Y))try{G[Y]=U[Y]}catch{}return G};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=I,this.hook("reading",I),u},c.prototype.defineClass=function(){function u(d){h(this,d)}return this.mapToClass(u)},c.prototype.add=function(u,d){var y=this,M=this.schema.primKey,b=M.auto,A=M.keyPath,I=u;return A&&b&&(I=za(A)(u)),this._trans("readwrite",function(U){return y.core.mutate({trans:U,type:"add",keys:d!=null?[d]:null,values:[I]})}).then(function(U){return U.numFailures?Ue.reject(U.failures[0]):U.lastResult}).then(function(U){if(A)try{w(u,A,U)}catch{}return U})},c.prototype.upsert=function(u,d){var y=this,M=this.schema.primKey.keyPath;return this._trans("readwrite",function(b){return y.core.get({trans:b,key:u}).then(function(A){var I=A??{};return Mh(I,d),M&&w(I,M,u),y.core.mutate({trans:b,type:"put",values:[I],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(U){return U.numFailures?Ue.reject(U.failures[0]):!!A})})})},c.prototype.update=function(u,d){if(typeof u=="object"&&!l(u)){var y=C(u,this.schema.primKey.keyPath);return y===void 0?dt(new xe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(y).modify(d)}else return this.where(":id").equals(u).modify(d)},c.prototype.put=function(u,d){var y=this,M=this.schema.primKey,b=M.auto,A=M.keyPath,I=u;return A&&b&&(I=za(A)(u)),this._trans("readwrite",function(U){return y.core.mutate({trans:U,type:"put",values:[I],keys:d!=null?[d]:null})}).then(function(U){return U.numFailures?Ue.reject(U.failures[0]):U.lastResult}).then(function(U){if(A)try{w(u,A,U)}catch{}return U})},c.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(y){return d.core.mutate({trans:y,type:"delete",keys:[u]}).then(function(M){return Ga(d,[u],M)}).then(function(M){return M.numFailures?Ue.reject(M.failures[0]):void 0})})},c.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:_h}).then(function(y){return Ga(u,null,y)})}).then(function(d){return d.numFailures?Ue.reject(d.failures[0]):void 0})},c.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(y){return d.core.getMany({keys:u,trans:y}).then(function(M){return M.map(function(b){return d.hook.reading.fire(b)})})})},c.prototype.bulkAdd=function(u,d,y){var M=this,b=Array.isArray(d)?d:void 0;y=y||(b?void 0:d);var A=y?y.allKeys:void 0;return this._trans("readwrite",function(I){var U=M.schema.primKey,G=U.auto,Y=U.keyPath;if(Y&&b)throw new xe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(b&&b.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var Z=u.length,ne=Y&&G?u.map(za(Y)):u;return M.core.mutate({trans:I,type:"add",keys:b,values:ne,wantResults:A}).then(function(me){var K=me.numFailures,j=me.results,oe=me.lastResult,se=me.failures,ve=A?j:oe;if(K===0)return ve;throw new be("".concat(M.name,".bulkAdd(): ").concat(K," of ").concat(Z," operations failed"),se)})})},c.prototype.bulkPut=function(u,d,y){var M=this,b=Array.isArray(d)?d:void 0;y=y||(b?void 0:d);var A=y?y.allKeys:void 0;return this._trans("readwrite",function(I){var U=M.schema.primKey,G=U.auto,Y=U.keyPath;if(Y&&b)throw new xe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(b&&b.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var Z=u.length,ne=Y&&G?u.map(za(Y)):u;return M.core.mutate({trans:I,type:"put",keys:b,values:ne,wantResults:A}).then(function(me){var K=me.numFailures,j=me.results,oe=me.lastResult,se=me.failures,ve=A?j:oe;if(K===0)return ve;throw new be("".concat(M.name,".bulkPut(): ").concat(K," of ").concat(Z," operations failed"),se)})})},c.prototype.bulkUpdate=function(u){var d=this,y=u.map(function(A){return A.key}),M=u.map(function(A){return A.changes}),b=[];return this._trans("readwrite",function(A){var I=d.core;return I.getMany({trans:A,keys:y,cache:"clone"}).then(function(U){var G=I.schema.primaryKey,Y=G.outbound,Z=G.extractKey,ne=[],me=[];u.forEach(function(j,oe){var se=j.key,ve=j.changes,ge=U[oe];if(ge){for(var ce=0,pe=Object.keys(ve);ce<pe.length;ce++){var Be=pe[ce];w(ge,Be,ve[Be])}if(!Y&&Pt(Z(ge),se)!==0)throw new xe.Constraint("Cannot update primary key in bulkUpdate()");b.push(oe),ne.push(se),me.push(ge)}});var K=ne.length;return I.mutate({trans:A,type:"put",keys:ne,values:me,updates:{keys:y,changeSpecs:M}}).then(function(j){var oe=j.numFailures,se=j.failures;if(oe===0)return K;for(var ve=0,ge=Object.keys(se);ve<ge.length;ve++){var ce=ge[ve],pe=b[Number(ce)];if(pe!=null){var Be=se[ce];delete se[ce],se[pe]=Be}}throw new be("".concat(d.name,".bulkUpdate(): ").concat(oe," of ").concat(K," operations failed"),se)})})})},c.prototype.bulkDelete=function(u){var d=this,y=u.length;return this._trans("readwrite",function(M){return d.core.mutate({trans:M,type:"delete",keys:u}).then(function(b){return Ga(d,u,b)})}).then(function(M){var b=M.numFailures,A=M.lastResult,I=M.failures;if(b===0)return A;throw new be("".concat(d.name,".bulkDelete(): ").concat(b," of ").concat(y," operations failed"),I)})},c})();function js(c){var u={},d=function(I,U){if(U){for(var G=arguments.length,Y=new Array(G-1);--G;)Y[G-1]=arguments[G];return u[I].subscribe.apply(null,Y),c}else if(typeof I=="string")return u[I]};d.addEventType=b;for(var y=1,M=arguments.length;y<M;++y)b(arguments[y]);return d;function b(I,U,G){if(typeof I=="object")return A(I);U||(U=St),G||(G=W);var Y={subscribers:[],fire:G,subscribe:function(Z){Y.subscribers.indexOf(Z)===-1&&(Y.subscribers.push(Z),Y.fire=U(Y.fire,Z))},unsubscribe:function(Z){Y.subscribers=Y.subscribers.filter(function(ne){return ne!==Z}),Y.fire=Y.subscribers.reduce(U,G)}};return u[I]=d[I]=Y,Y}function A(I){o(I).forEach(function(U){var G=I[U];if(l(G))b(U,I[U][0],I[U][1]);else if(G==="asap")var Y=b(U,de,function(){for(var ne=arguments.length,me=new Array(ne);ne--;)me[ne]=arguments[ne];Y.subscribers.forEach(function(K){L(function(){K.apply(null,me)})})});else throw new xe.InvalidArgument("Invalid event config")})}}function Zs(c,u){return _(u).from({prototype:c}),u}function bm(c){return Zs(Sh.prototype,function(d,y,M){this.db=c,this._tx=M,this.name=d,this.schema=y,this.hook=c._allTables[d]?c._allTables[d].hook:js(null,{creating:[Je,W],reading:[Me,de],updating:[Ye,W],deleting:[ke,W]})})}function ns(c,u){return!(c.filter||c.algorithm||c.or)&&(u?c.justLimit:!c.replayFilter)}function pl(c,u){c.filter=Er(c.filter,u)}function ml(c,u,d){var y=c.replayFilter;c.replayFilter=y?function(){return Er(y(),u())}:u,c.justLimit=d&&!y}function Em(c,u){c.isMatch=Er(c.isMatch,u)}function Va(c,u){if(c.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(c.index);if(!d)throw new xe.Schema("KeyPath "+c.index+" on object store "+u.name+" is not indexed");return d}function bh(c,u,d){var y=Va(c,u.schema);return u.openCursor({trans:d,values:!c.keysOnly,reverse:c.dir==="prev",unique:!!c.unique,query:{index:y,range:c.range}})}function Ha(c,u,d,y){var M=c.replayFilter?Er(c.filter,c.replayFilter()):c.filter;if(c.or){var b={},A=function(I,U,G){if(!M||M(U,G,function(ne){return U.stop(ne)},function(ne){return U.fail(ne)})){var Y=U.primaryKey,Z=""+Y;Z==="[object ArrayBuffer]"&&(Z=""+new Uint8Array(Y)),m(b,Z)||(b[Z]=!0,u(I,U,G))}};return Promise.all([c.or._iterate(A,d),Eh(bh(c,y,d),c.algorithm,A,!c.keysOnly&&c.valueMapper)])}else return Eh(bh(c,y,d),Er(c.algorithm,M),u,!c.keysOnly&&c.valueMapper)}function Eh(c,u,d,y){var M=y?function(A,I,U){return d(y(A),I,U)}:d,b=Ee(M);return c.then(function(A){if(A)return A.start(function(){var I=function(){return A.continue()};(!u||u(A,function(U){return I=U},function(U){A.stop(U),I=W},function(U){A.fail(U),I=W}))&&b(A.value,A,function(U){return I=U}),I()})})}var wm=(function(){function c(){}return c.prototype._read=function(u,d){var y=this._ctx;return y.error?y.table._trans(null,dt.bind(null,y.error)):y.table._trans("readonly",u).then(d)},c.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,dt.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},c.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=Er(d.algorithm,u)},c.prototype._iterate=function(u,d){return Ha(this._ctx,u,d,this._ctx.table.core)},c.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),y=Object.create(this._ctx);return u&&h(y,u),d._ctx=y,d},c.prototype.raw=function(){return this._ctx.valueMapper=null,this},c.prototype.each=function(u){var d=this._ctx;return this._read(function(y){return Ha(d,u,y,d.table.core)})},c.prototype.count=function(u){var d=this;return this._read(function(y){var M=d._ctx,b=M.table.core;if(ns(M,!0))return b.count({trans:y,query:{index:Va(M,b.schema),range:M.range}}).then(function(I){return Math.min(I,M.limit)});var A=0;return Ha(M,function(){return++A,!1},y,b).then(function(){return A})}).then(u)},c.prototype.sortBy=function(u,d){var y=u.split(".").reverse(),M=y[0],b=y.length-1;function A(G,Y){return Y?A(G[y[Y]],Y-1):G[M]}var I=this._ctx.dir==="next"?1:-1;function U(G,Y){var Z=A(G,b),ne=A(Y,b);return Pt(Z,ne)*I}return this.toArray(function(G){return G.slice().sort(U)}).then(d)},c.prototype.toArray=function(u){var d=this;return this._read(function(y){var M=d._ctx;if(ns(M,!0)&&M.limit>0){var b=M.valueMapper,A=Va(M,M.table.core.schema);return M.table.core.query({trans:y,limit:M.limit,values:!0,direction:M.dir==="prev"?"prev":void 0,query:{index:A,range:M.range}}).then(function(U){var G=U.result;return b?G.map(b):G})}else{var I=[];return Ha(M,function(U){return I.push(U)},y,M.table.core).then(function(){return I})}},u)},c.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,ns(d)?ml(d,function(){var y=u;return function(M,b){return y===0?!0:y===1?(--y,!1):(b(function(){M.advance(y),y=0}),!1)}}):ml(d,function(){var y=u;return function(){return--y<0}}),this)},c.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),ml(this._ctx,function(){var d=u;return function(y,M,b){return--d<=0&&M(b),d>=0}},!0),this},c.prototype.until=function(u,d){return pl(this._ctx,function(y,M,b){return u(y.value)?(M(b),d):!0}),this},c.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},c.prototype.last=function(u){return this.reverse().first(u)},c.prototype.filter=function(u){return pl(this._ctx,function(d){return u(d.value)}),Em(this._ctx,u),this},c.prototype.and=function(u){return this.filter(u)},c.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},c.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},c.prototype.desc=function(){return this.reverse()},c.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(y,M){u(M.key,M)})},c.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},c.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(y,M){u(M.primaryKey,M)})},c.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var y=[];return this.each(function(M,b){y.push(b.key)}).then(function(){return y}).then(u)},c.prototype.primaryKeys=function(u){var d=this._ctx;if(ns(d,!0)&&d.limit>0)return this._read(function(M){var b=Va(d,d.table.core.schema);return d.table.core.query({trans:M,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:b,range:d.range}})}).then(function(M){var b=M.result;return b}).then(u);d.keysOnly=!d.isMatch;var y=[];return this.each(function(M,b){y.push(b.primaryKey)}).then(function(){return y}).then(u)},c.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},c.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},c.prototype.lastKey=function(u){return this.reverse().firstKey(u)},c.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var y={};return pl(this._ctx,function(M){var b=M.primaryKey.toString(),A=m(y,b);return y[b]=!0,!A}),this},c.prototype.modify=function(u){var d=this,y=this._ctx;return this._write(function(M){var b;typeof u=="function"?b=u:b=function(se){return Mh(se,u)};var A=y.table.core,I=A.schema.primaryKey,U=I.outbound,G=I.extractKey,Y=200,Z=d.db._options.modifyChunkSize;Z&&(typeof Z=="object"?Y=Z[A.name]||Z["*"]||200:Y=Z);var ne=[],me=0,K=[],j=function(se,ve){var ge=ve.failures,ce=ve.numFailures;me+=se-ce;for(var pe=0,Be=o(ge);pe<Be.length;pe++){var De=Be[pe];ne.push(ge[De])}},oe=u===wh;return d.clone().primaryKeys().then(function(se){var ve=ns(y)&&y.limit===1/0&&(typeof u!="function"||oe)&&{index:y.index,range:y.range},ge=function(ce){var pe=Math.min(Y,se.length-ce),Be=se.slice(ce,ce+pe);return(oe?Promise.resolve([]):A.getMany({trans:M,keys:Be,cache:"immutable"})).then(function(De){var Ne=[],tt=[],Tt=U?[]:null,st=oe?Be:[];if(!oe)for(var nt=0;nt<pe;++nt){var ft=De[nt],pt={value:Ae(ft),primKey:se[ce+nt]};b.call(pt,pt.value,pt)!==!1&&(pt.value==null?st.push(se[ce+nt]):!U&&Pt(G(ft),G(pt.value))!==0?(st.push(se[ce+nt]),Ne.push(pt.value)):(tt.push(pt.value),U&&Tt.push(se[ce+nt])))}return Promise.resolve(Ne.length>0&&A.mutate({trans:M,type:"add",values:Ne}).then(function(Vt){for(var at in Vt.failures)st.splice(parseInt(at),1);j(Ne.length,Vt)})).then(function(){return(tt.length>0||ve&&typeof u=="object")&&A.mutate({trans:M,type:"put",keys:Tt,values:tt,criteria:ve,changeSpec:typeof u!="function"&&u,isAdditionalChunk:ce>0}).then(function(Vt){return j(tt.length,Vt)})}).then(function(){return(st.length>0||ve&&oe)&&A.mutate({trans:M,type:"delete",keys:st,criteria:ve,isAdditionalChunk:ce>0}).then(function(Vt){return Ga(y.table,st,Vt)}).then(function(Vt){return j(st.length,Vt)})}).then(function(){return se.length>ce+pe&&ge(ce+Y)})})};return ge(0).then(function(){if(ne.length>0)throw new Ze("Error modifying one or more objects",ne,me,K);return se.length})})})},c.prototype.delete=function(){var u=this._ctx,d=u.range;return ns(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(y){var M=u.table.core.schema.primaryKey,b=d;return u.table.core.count({trans:y,query:{index:M,range:b}}).then(function(A){return u.table.core.mutate({trans:y,type:"deleteRange",range:b}).then(function(I){var U=I.failures,G=I.numFailures;if(G)throw new Ze("Could not delete some values",Object.keys(U).map(function(Y){return U[Y]}),A-G);return A-G})})}):this.modify(wh)},c})(),wh=function(c,u){return u.value=null};function Tm(c){return Zs(wm.prototype,function(d,y){this.db=c;var M=_h,b=null;if(y)try{M=y()}catch(G){b=G}var A=d._ctx,I=A.table,U=I.hook.reading.fire;this._ctx={table:I,index:A.index,isPrimKey:!A.index||I.schema.primKey.keyPath&&A.index===I.schema.primKey.name,range:M,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:b,or:A.or,valueMapper:U!==de?U:null}})}function Am(c,u){return c<u?-1:c===u?0:1}function Cm(c,u){return c>u?-1:c===u?0:1}function kn(c,u,d){var y=c instanceof Ah?new c.Collection(c):c;return y._ctx.error=d?new d(u):new TypeError(u),y}function is(c){var u=new c.Collection(c,function(){return Th("")});return u._addAlgorithm(function(){return!1}),u}function Rm(c){return c==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function Pm(c){return c==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function Dm(c,u,d,y,M,b){for(var A=Math.min(c.length,y.length),I=-1,U=0;U<A;++U){var G=u[U];if(G!==y[U])return M(c[U],d[U])<0?c.substr(0,U)+d[U]+d.substr(U+1):M(c[U],y[U])<0?c.substr(0,U)+y[U]+d.substr(U+1):I>=0?c.substr(0,I)+u[I]+d.substr(I+1):null;M(c[U],G)<0&&(I=U)}return A<y.length&&b==="next"?c+d.substr(c.length):A<c.length&&b==="prev"?c.substr(0,d.length):I<0?null:c.substr(0,I)+y[I]+d.substr(I+1)}function Wa(c,u,d,y){var M,b,A,I,U,G,Y,Z=d.length;if(!d.every(function(j){return typeof j=="string"}))return kn(c,Ks);function ne(j){M=Rm(j),b=Pm(j),A=j==="next"?Am:Cm;var oe=d.map(function(se){return{lower:b(se),upper:M(se)}}).sort(function(se,ve){return A(se.lower,ve.lower)});I=oe.map(function(se){return se.upper}),U=oe.map(function(se){return se.lower}),G=j,Y=j==="next"?"":y}ne("next");var me=new c.Collection(c,function(){return Ki(I[0],U[Z-1]+y)});me._ondirectionchange=function(j){ne(j)};var K=0;return me._addAlgorithm(function(j,oe,se){var ve=j.key;if(typeof ve!="string")return!1;var ge=b(ve);if(u(ge,U,K))return!0;for(var ce=null,pe=K;pe<Z;++pe){var Be=Dm(ve,ge,I[pe],U[pe],A,G);Be===null&&ce===null?K=pe+1:(ce===null||A(ce,Be)>0)&&(ce=Be)}return oe(ce!==null?function(){j.continue(ce+Y)}:se),!1}),me}function Ki(c,u,d,y){return{type:2,lower:c,upper:u,lowerOpen:d,upperOpen:y}}function Th(c){return{type:1,lower:c,upper:c}}var Ah=(function(){function c(){}return Object.defineProperty(c.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),c.prototype.between=function(u,d,y,M){y=y!==!1,M=M===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(y||M)&&!(y&&M)?is(this):new this.Collection(this,function(){return Ki(u,d,!y,!M)})}catch{return kn(this,ln)}},c.prototype.equals=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return Th(u)})},c.prototype.above=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return Ki(u,void 0,!0)})},c.prototype.aboveOrEqual=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return Ki(u,void 0,!1)})},c.prototype.below=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return Ki(void 0,u,!1,!0)})},c.prototype.belowOrEqual=function(u){return u==null?kn(this,ln):new this.Collection(this,function(){return Ki(void 0,u)})},c.prototype.startsWith=function(u){return typeof u!="string"?kn(this,Ks):this.between(u,u+Qt,!0,!0)},c.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):Wa(this,function(d,y){return d.indexOf(y[0])===0},[u],Qt)},c.prototype.equalsIgnoreCase=function(u){return Wa(this,function(d,y){return d===y[0]},[u],"")},c.prototype.anyOfIgnoreCase=function(){var u=Ce.apply(Ke,arguments);return u.length===0?is(this):Wa(this,function(d,y){return y.indexOf(d)!==-1},u,"")},c.prototype.startsWithAnyOfIgnoreCase=function(){var u=Ce.apply(Ke,arguments);return u.length===0?is(this):Wa(this,function(d,y){return y.some(function(M){return d.indexOf(M)===0})},u,Qt)},c.prototype.anyOf=function(){var u=this,d=Ce.apply(Ke,arguments),y=this._cmp;try{d.sort(y)}catch{return kn(this,ln)}if(d.length===0)return is(this);var M=new this.Collection(this,function(){return Ki(d[0],d[d.length-1])});M._ondirectionchange=function(A){y=A==="next"?u._ascending:u._descending,d.sort(y)};var b=0;return M._addAlgorithm(function(A,I,U){for(var G=A.key;y(G,d[b])>0;)if(++b,b===d.length)return I(U),!1;return y(G,d[b])===0?!0:(I(function(){A.continue(d[b])}),!1)}),M},c.prototype.notEqual=function(u){return this.inAnyRange([[Jn,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},c.prototype.noneOf=function(){var u=Ce.apply(Ke,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return kn(this,ln)}var d=u.reduce(function(y,M){return y?y.concat([[y[y.length-1][1],M]]):[[Jn,M]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},c.prototype.inAnyRange=function(u,d){var y=this,M=this._cmp,b=this._ascending,A=this._descending,I=this._min,U=this._max;if(u.length===0)return is(this);if(!u.every(function(pe){return pe[0]!==void 0&&pe[1]!==void 0&&b(pe[0],pe[1])<=0}))return kn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",xe.InvalidArgument);var G=!d||d.includeLowers!==!1,Y=d&&d.includeUppers===!0;function Z(pe,Be){for(var De=0,Ne=pe.length;De<Ne;++De){var tt=pe[De];if(M(Be[0],tt[1])<0&&M(Be[1],tt[0])>0){tt[0]=I(tt[0],Be[0]),tt[1]=U(tt[1],Be[1]);break}}return De===Ne&&pe.push(Be),pe}var ne=b;function me(pe,Be){return ne(pe[0],Be[0])}var K;try{K=u.reduce(Z,[]),K.sort(me)}catch{return kn(this,ln)}var j=0,oe=Y?function(pe){return b(pe,K[j][1])>0}:function(pe){return b(pe,K[j][1])>=0},se=G?function(pe){return A(pe,K[j][0])>0}:function(pe){return A(pe,K[j][0])>=0};function ve(pe){return!oe(pe)&&!se(pe)}var ge=oe,ce=new this.Collection(this,function(){return Ki(K[0][0],K[K.length-1][1],!G,!Y)});return ce._ondirectionchange=function(pe){pe==="next"?(ge=oe,ne=b):(ge=se,ne=A),K.sort(me)},ce._addAlgorithm(function(pe,Be,De){for(var Ne=pe.key;ge(Ne);)if(++j,j===K.length)return Be(De),!1;return ve(Ne)?!0:(y._cmp(Ne,K[j][1])===0||y._cmp(Ne,K[j][0])===0||Be(function(){ne===b?pe.continue(K[j][0]):pe.continue(K[j][1])}),!1)}),ce},c.prototype.startsWithAnyOf=function(){var u=Ce.apply(Ke,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?is(this):this.inAnyRange(u.map(function(d){return[d,d+Qt]})):kn(this,"startsWithAnyOf() only works with strings")},c})();function Lm(c){return Zs(Ah.prototype,function(d,y,M){if(this.db=c,this._ctx={table:d,index:y===":id"?null:y,or:M},this._cmp=this._ascending=Pt,this._descending=function(b,A){return Pt(A,b)},this._max=function(b,A){return Pt(b,A)>0?b:A},this._min=function(b,A){return Pt(b,A)<0?b:A},this._IDBKeyRange=c._deps.IDBKeyRange,!this._IDBKeyRange)throw new xe.MissingAPI})}function oi(c){return Ee(function(u){return Js(u),c(u.target.error),!1})}function Js(c){c.stopPropagation&&c.stopPropagation(),c.preventDefault&&c.preventDefault()}var Xa="storagemutated",gl="x-storagemutated-1",$i=js(null,Xa),Im=(function(){function c(){}return c.prototype._lock=function(){return N(!Qe.global),++this._reculock,this._reculock===1&&!Qe.global&&(Qe.lockOwnerFor=this),this},c.prototype._unlock=function(){if(N(!Qe.global),--this._reculock===0)for(Qe.global||(Qe.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Pn(u[1],u[0])}catch{}}return this},c.prototype._locked=function(){return this._reculock&&Qe.lockOwnerFor!==this},c.prototype.create=function(u){var d=this;if(!this.mode)return this;var y=this.db.idbdb,M=this.db._state.dbOpenError;if(N(!this.idbtrans),!u&&!y)switch(M&&M.name){case"DatabaseClosedError":throw new xe.DatabaseClosed(M);case"MissingAPIError":throw new xe.MissingAPI(M.message,M);default:throw new xe.OpenFailed(M)}if(!this.active)throw new xe.TransactionInactive;return N(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):y.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=Ee(function(b){Js(b),d._reject(u.error)}),u.onabort=Ee(function(b){Js(b),d.active&&d._reject(new xe.Abort(u.error)),d.active=!1,d.on("abort").fire(b)}),u.oncomplete=Ee(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&$i.storagemutated.fire(u.mutatedParts)}),this},c.prototype._promise=function(u,d,y){var M=this;if(u==="readwrite"&&this.mode!=="readwrite")return dt(new xe.ReadOnly("Transaction is readonly"));if(!this.active)return dt(new xe.TransactionInactive);if(this._locked())return new Ue(function(A,I){M._blockedFuncs.push([function(){M._promise(u,d,y).then(A,I)},Qe])});if(y)return Ct(function(){var A=new Ue(function(I,U){M._lock();var G=d(I,U,M);G&&G.then&&G.then(I,U)});return A.finally(function(){return M._unlock()}),A._lib=!0,A});var b=new Ue(function(A,I){var U=d(A,I,M);U&&U.then&&U.then(A,I)});return b._lib=!0,b},c.prototype._root=function(){return this.parent?this.parent._root():this},c.prototype.waitFor=function(u){var d=this._root(),y=Ue.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return y});else{d._waitingFor=y,d._waitingQueue=[];var M=d.idbtrans.objectStore(d.storeNames[0]);(function A(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(M.get(-1/0).onsuccess=A)})()}var b=d._waitingFor;return new Ue(function(A,I){y.then(function(U){return d._waitingQueue.push(Ee(A.bind(null,U)))},function(U){return d._waitingQueue.push(Ee(I.bind(null,U)))}).finally(function(){d._waitingFor===b&&(d._waitingFor=null)})})},c.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new xe.Abort))},c.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(m(d,u))return d[u];var y=this.schema[u];if(!y)throw new xe.NotFound("Table "+u+" not part of transaction");var M=new this.db.Table(u,y,this);return M.core=this.db.core.table(u),d[u]=M,M},c})();function Um(c){return Zs(Im.prototype,function(d,y,M,b,A){var I=this;d!=="readonly"&&y.forEach(function(U){var G,Y=(G=M[U])===null||G===void 0?void 0:G.yProps;Y&&(y=y.concat(Y.map(function(Z){return Z.updatesTable})))}),this.db=c,this.mode=d,this.storeNames=y,this.schema=M,this.chromeTransactionDurability=b,this.idbtrans=null,this.on=js(this,"complete","error","abort"),this.parent=A||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Ue(function(U,G){I._resolve=U,I._reject=G}),this._completion.then(function(){I.active=!1,I.on.complete.fire()},function(U){var G=I.active;return I.active=!1,I.on.error.fire(U),I.parent?I.parent._reject(U):G&&I.idbtrans&&I.idbtrans.abort(),dt(U)})})}function _l(c,u,d,y,M,b,A,I){return{name:c,keyPath:u,unique:d,multi:y,auto:M,compound:b,src:(d&&!A?"&":"")+(y?"*":"")+(M?"++":"")+Ch(u),type:I}}function Ch(c){return typeof c=="string"?c:c?"["+[].join.call(c,"+")+"]":""}function vl(c,u,d){return{name:c,primKey:u,indexes:d,mappedClass:null,idxByName:k(d,function(y){return[y.name,y]})}}function Om(c){return c.length===1?c[0]:c}var Qs=function(c){try{return c.only([[]]),Qs=function(){return[[]]},[[]]}catch{return Qs=function(){return Qt},Qt}};function yl(c){return c==null?function(){}:typeof c=="string"?Nm(c):function(u){return C(u,c)}}function Nm(c){var u=c.split(".");return u.length===1?function(d){return d[c]}:function(d){return C(d,c)}}function Rh(c){return[].slice.call(c)}var Fm=0;function ea(c){return c==null?":id":typeof c=="string"?c:"[".concat(c.join("+"),"]")}function Bm(c,u,d){function y(ne,me){var K=Rh(ne.objectStoreNames),j=K.length>0?me.objectStore(K[0]):{};return{schema:{name:ne.name,tables:K.map(function(oe){return me.objectStore(oe)}).map(function(oe){var se=oe.keyPath,ve=oe.autoIncrement,ge=l(se),ce=se==null,pe={},Be={name:oe.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:ce,compound:ge,keyPath:se,autoIncrement:ve,unique:!0,extractKey:yl(se)},indexes:Rh(oe.indexNames).map(function(De){return oe.index(De)}).map(function(De){var Ne=De.name,tt=De.unique,Tt=De.multiEntry,st=De.keyPath,nt=l(st),ft={name:Ne,compound:nt,keyPath:st,unique:tt,multiEntry:Tt,extractKey:yl(st)};return pe[ea(st)]=ft,ft}),getIndexByKeyPath:function(De){return pe[ea(De)]}};return pe[":id"]=Be.primaryKey,se!=null&&(pe[ea(se)]=Be.primaryKey),Be})},hasGetAll:K.length>0&&"getAll"in j&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in j}}function M(ne){if(ne.type===3)return null;if(ne.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var me=ne.lower,K=ne.upper,j=ne.lowerOpen,oe=ne.upperOpen,se=me===void 0?K===void 0?null:u.upperBound(K,!!oe):K===void 0?u.lowerBound(me,!!j):u.bound(me,K,!!j,!!oe);return se}function b(ne){var me=ne.name;function K(se){var ve=se.trans,ge=se.type,ce=se.keys,pe=se.values,Be=se.range;return new Promise(function(De,Ne){De=Ee(De);var tt=ve.objectStore(me),Tt=tt.keyPath==null,st=ge==="put"||ge==="add";if(!st&&ge!=="delete"&&ge!=="deleteRange")throw new Error("Invalid operation type: "+ge);var nt=(ce||pe||{length:1}).length;if(ce&&pe&&ce.length!==pe.length)throw new Error("Given keys array must have same length as given values array.");if(nt===0)return De({numFailures:0,failures:{},results:[],lastResult:void 0});var ft,pt=[],Vt=[],at=0,rn=function(fn){++at,Js(fn)};if(ge==="deleteRange"){if(Be.type===4)return De({numFailures:at,failures:Vt,results:[],lastResult:void 0});Be.type===3?pt.push(ft=tt.clear()):pt.push(ft=tt.delete(M(Be)))}else{var Qn=st?Tt?[pe,ce]:[pe,null]:[ce,null],En=Qn[0],Ar=Qn[1];if(st)for(var gn=0;gn<nt;++gn)pt.push(ft=Ar&&Ar[gn]!==void 0?tt[ge](En[gn],Ar[gn]):tt[ge](En[gn])),ft.onerror=rn;else for(var gn=0;gn<nt;++gn)pt.push(ft=tt[ge](En[gn])),ft.onerror=rn}var ei=function(fn){var Cr=fn.target.result;pt.forEach(function(li,io){return li.error!=null&&(Vt[io]=li.error)}),De({numFailures:at,failures:Vt,results:ge==="delete"?ce:pt.map(function(li){return li.result}),lastResult:Cr})};ft.onerror=function(fn){rn(fn),ei(fn)},ft.onsuccess=ei})}function j(se){var ve=se.trans,ge=se.values,ce=se.query,pe=se.reverse,Be=se.unique;return new Promise(function(De,Ne){De=Ee(De);var tt=ce.index,Tt=ce.range,st=ve.objectStore(me),nt=tt.isPrimaryKey?st:st.index(tt.name),ft=pe?Be?"prevunique":"prev":Be?"nextunique":"next",pt=ge||!("openKeyCursor"in nt)?nt.openCursor(M(Tt),ft):nt.openKeyCursor(M(Tt),ft);pt.onerror=oi(Ne),pt.onsuccess=Ee(function(Vt){var at=pt.result;if(!at){De(null);return}at.___id=++Fm,at.done=!1;var rn=at.continue.bind(at),Qn=at.continuePrimaryKey;Qn&&(Qn=Qn.bind(at));var En=at.advance.bind(at),Ar=function(){throw new Error("Cursor not started")},gn=function(){throw new Error("Cursor not stopped")};at.trans=ve,at.stop=at.continue=at.continuePrimaryKey=at.advance=Ar,at.fail=Ee(Ne),at.next=function(){var ei=this,fn=1;return this.start(function(){return fn--?ei.continue():ei.stop()}).then(function(){return ei})},at.start=function(ei){var fn=new Promise(function(li,io){li=Ee(li),pt.onerror=oi(io),at.fail=io,at.stop=function(Tg){at.stop=at.continue=at.continuePrimaryKey=at.advance=gn,li(Tg)}}),Cr=function(){if(pt.result)try{ei()}catch(li){at.fail(li)}else at.done=!0,at.start=function(){throw new Error("Cursor behind last entry")},at.stop()};return pt.onsuccess=Ee(function(li){pt.onsuccess=Cr,Cr()}),at.continue=rn,at.continuePrimaryKey=Qn,at.advance=En,Cr(),fn},De(at)},Ne)})}function oe(se,ve){return function(ge){return new Promise(function(ce,pe){var Be;ce=Ee(ce);var De=ge.trans,Ne=ge.values,tt=ge.limit,Tt=ge.query,st=(Be=ge.direction)!==null&&Be!==void 0?Be:"next",nt=tt===1/0?void 0:tt,ft=Tt.index,pt=Tt.range,Vt=De.objectStore(me),at=ft.isPrimaryKey?Vt:Vt.index(ft.name),rn=M(pt);if(tt===0)return ce({result:[]});if(ve){var Qn={query:rn,count:nt,direction:st},En=Ne?at.getAll(Qn):at.getAllKeys(Qn);En.onsuccess=function(fn){return ce({result:fn.target.result})},En.onerror=oi(pe)}else if(se&&st==="next"){var En=Ne?at.getAll(rn,nt):at.getAllKeys(rn,nt);En.onsuccess=function(Cr){return ce({result:Cr.target.result})},En.onerror=oi(pe)}else{var Ar=0,gn=Ne||!("openKeyCursor"in at)?at.openCursor(rn,st):at.openKeyCursor(rn,st),ei=[];gn.onsuccess=function(){var fn=gn.result;if(!fn)return ce({result:ei});if(ei.push(Ne?fn.value:fn.primaryKey),++Ar===tt)return ce({result:ei});fn.continue()},gn.onerror=oi(pe)}})}}return{name:me,schema:ne,mutate:K,getMany:function(se){var ve=se.trans,ge=se.keys;return new Promise(function(ce,pe){ce=Ee(ce);for(var Be=ve.objectStore(me),De=ge.length,Ne=new Array(De),tt=0,Tt=0,st,nt=function(at){var rn=at.target;(Ne[rn._pos]=rn.result)!=null,++Tt===tt&&ce(Ne)},ft=oi(pe),pt=0;pt<De;++pt){var Vt=ge[pt];Vt!=null&&(st=Be.get(ge[pt]),st._pos=pt,st.onsuccess=nt,st.onerror=ft,++tt)}tt===0&&ce(Ne)})},get:function(se){var ve=se.trans,ge=se.key;return new Promise(function(ce,pe){ce=Ee(ce);var Be=ve.objectStore(me),De=Be.get(ge);De.onsuccess=function(Ne){return ce(Ne.target.result)},De.onerror=oi(pe)})},query:oe(U,G),openCursor:j,count:function(se){var ve=se.query,ge=se.trans,ce=ve.index,pe=ve.range;return new Promise(function(Be,De){var Ne=ge.objectStore(me),tt=ce.isPrimaryKey?Ne:Ne.index(ce.name),Tt=M(pe),st=Tt?tt.count(Tt):tt.count();st.onsuccess=Ee(function(nt){return Be(nt.target.result)}),st.onerror=oi(De)})}}}var A=y(c,d),I=A.schema,U=A.hasGetAll,G=A.hasIdb3Features,Y=I.tables.map(function(ne){return b(ne)}),Z={};return Y.forEach(function(ne){return Z[ne.name]=ne}),{stack:"dbcore",transaction:c.transaction.bind(c),table:function(ne){var me=Z[ne];if(!me)throw new Error("Table '".concat(ne,"' not found"));return Z[ne]},MIN_KEY:-1/0,MAX_KEY:Qs(u),schema:I}}function km(c,u){return u.reduce(function(d,y){var M=y.create;return i(i({},d),M(d))},c)}function zm(c,u,d,y){var M=d.IDBKeyRange;d.indexedDB;var b=km(Bm(u,M,y),c.dbcore);return{dbcore:b}}function qa(c,u){var d=u.db,y=zm(c._middlewares,d,c._deps,u);c.core=y.dbcore,c.tables.forEach(function(M){var b=M.name;c.core.schema.tables.some(function(A){return A.name===b})&&(M.core=c.core.table(b),c[b]instanceof c.Table&&(c[b].core=M.core))})}function Ya(c,u,d,y){d.forEach(function(M){var b=y[M];u.forEach(function(A){var I=P(A,M);(!I||"value"in I&&I.value===void 0)&&(A===c.Transaction.prototype||A instanceof c.Transaction?x(A,M,{get:function(){return this.table(M)},set:function(U){S(this,M,{value:U,writable:!0,configurable:!0,enumerable:!0})}}):A[M]=new c.Table(M,b))})})}function xl(c,u){u.forEach(function(d){for(var y in d)d[y]instanceof c.Table&&delete d[y]})}function Gm(c,u){return c._cfg.version-u._cfg.version}function Vm(c,u,d,y){var M=c._dbSchema;d.objectStoreNames.contains("$meta")&&!M.$meta&&(M.$meta=vl("$meta",Dh("")[0],[]),c._storeNames.push("$meta"));var b=c._createTransaction("readwrite",c._storeNames,M);b.create(d),b._completion.catch(y);var A=b._reject.bind(b),I=Qe.transless||Qe;Ct(function(){if(Qe.trans=b,Qe.transless=I,u===0)o(M).forEach(function(U){Sl(d,U,M[U].primKey,M[U].indexes)}),qa(c,d),Ue.follow(function(){return c.on.populate.fire(b)}).catch(A);else return qa(c,d),Wm(c,b,u).then(function(U){return Xm(c,U,b,d)}).catch(A)})}function Hm(c,u){Ph(c._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=$a(c,c.idbdb,u);ja(c,c._dbSchema,u);for(var y=Ml(d,c._dbSchema),M=function(G){if(G.change.length||G.recreate)return console.warn("Unable to patch indexes of table ".concat(G.name," because it has changes on the type of index or primary key.")),{value:void 0};var Y=u.objectStore(G.name);G.add.forEach(function(Z){Ge&&console.debug("Dexie upgrade patch: Creating missing index ".concat(G.name,".").concat(Z.src)),Ka(Y,Z)})},b=0,A=y.change;b<A.length;b++){var I=A[b],U=M(I);if(typeof U=="object")return U.value}}function Wm(c,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(y){return y??d}):Ue.resolve(d)}function Xm(c,u,d,y){var M=[],b=c._versions,A=c._dbSchema=$a(c,c.idbdb,y),I=b.filter(function(G){return G._cfg.version>=u});if(I.length===0)return Ue.resolve();I.forEach(function(G){M.push(function(){var Y=A,Z=G._cfg.dbschema;ja(c,Y,y),ja(c,Z,y),A=c._dbSchema=Z;var ne=Ml(Y,Z);ne.add.forEach(function(ve){Sl(y,ve[0],ve[1].primKey,ve[1].indexes)}),ne.change.forEach(function(ve){if(ve.recreate)throw new xe.Upgrade("Not yet support for changing primary key");var ge=y.objectStore(ve.name);ve.add.forEach(function(ce){return Ka(ge,ce)}),ve.change.forEach(function(ce){ge.deleteIndex(ce.name),Ka(ge,ce)}),ve.del.forEach(function(ce){return ge.deleteIndex(ce)})});var me=G._cfg.contentUpgrade;if(me&&G._cfg.version>u){qa(c,y),d._memoizedTables={};var K=ie(Z);ne.del.forEach(function(ve){K[ve]=Y[ve]}),xl(c,[c.Transaction.prototype]),Ya(c,[c.Transaction.prototype],o(K),K),d.schema=K;var j=rt(me);j&&Ot();var oe,se=Ue.follow(function(){if(oe=me(d),oe&&j){var ve=qt.bind(null,null);oe.then(ve,ve)}});return oe&&typeof oe.then=="function"?Ue.resolve(oe):se.then(function(){return oe})}}),M.push(function(Y){var Z=G._cfg.dbschema;qm(Z,Y),xl(c,[c.Transaction.prototype]),Ya(c,[c.Transaction.prototype],c._storeNames,c._dbSchema),d.schema=c._dbSchema}),M.push(function(Y){c.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(c.idbdb.version/10)===G._cfg.version?(c.idbdb.deleteObjectStore("$meta"),delete c._dbSchema.$meta,c._storeNames=c._storeNames.filter(function(Z){return Z!=="$meta"})):Y.objectStore("$meta").put(G._cfg.version,"version"))})});function U(){return M.length?Ue.resolve(M.shift()(d.idbtrans)).then(U):Ue.resolve()}return U().then(function(){Ph(A,y)})}function Ml(c,u){var d={del:[],add:[],change:[]},y;for(y in c)u[y]||d.del.push(y);for(y in u){var M=c[y],b=u[y];if(!M)d.add.push([y,b]);else{var A={name:y,def:b,recreate:!1,del:[],add:[],change:[]};if(""+(M.primKey.keyPath||"")!=""+(b.primKey.keyPath||"")||M.primKey.auto!==b.primKey.auto)A.recreate=!0,d.change.push(A);else{var I=M.idxByName,U=b.idxByName,G=void 0;for(G in I)U[G]||A.del.push(G);for(G in U){var Y=I[G],Z=U[G];Y?Y.src!==Z.src&&A.change.push(Z):A.add.push(Z)}(A.del.length>0||A.add.length>0||A.change.length>0)&&d.change.push(A)}}}return d}function Sl(c,u,d,y){var M=c.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return y.forEach(function(b){return Ka(M,b)}),M}function Ph(c,u){o(c).forEach(function(d){u.db.objectStoreNames.contains(d)||(Ge&&console.debug("Dexie: Creating missing table",d),Sl(u,d,c[d].primKey,c[d].indexes))})}function qm(c,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return c[d]==null&&u.db.deleteObjectStore(d)})}function Ka(c,u){c.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function $a(c,u,d){var y={},M=E(u.objectStoreNames,0);return M.forEach(function(b){for(var A=d.objectStore(b),I=A.keyPath,U=_l(Ch(I),I||"",!0,!1,!!A.autoIncrement,I&&typeof I!="string",!0),G=[],Y=0;Y<A.indexNames.length;++Y){var Z=A.index(A.indexNames[Y]);I=Z.keyPath;var ne=_l(Z.name,I,!!Z.unique,!!Z.multiEntry,!1,I&&typeof I!="string",!1);G.push(ne)}y[b]=vl(b,U,G)}),y}function Ym(c,u,d){c.verno=u.version/10;var y=c._dbSchema=$a(c,u,d);c._storeNames=E(u.objectStoreNames,0),Ya(c,[c._allTables],o(y),y)}function Km(c,u){var d=$a(c,c.idbdb,u),y=Ml(d,c._dbSchema);return!(y.add.length||y.change.some(function(M){return M.add.length||M.change.length}))}function ja(c,u,d){for(var y=d.db.objectStoreNames,M=0;M<y.length;++M){var b=y[M],A=d.objectStore(b);c._hasGetAll="getAll"in A;for(var I=0;I<A.indexNames.length;++I){var U=A.indexNames[I],G=A.index(U).keyPath,Y=typeof G=="string"?G:"["+E(G).join("+")+"]";if(u[b]){var Z=u[b].idxByName[Y];Z&&(Z.name=U,delete u[b].idxByName[Y],u[b].idxByName[U]=Z)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&a.WorkerGlobalScope&&a instanceof a.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(c._hasGetAll=!1)}function Dh(c){return c.split(",").map(function(u,d){var y,M=u.split(":"),b=(y=M[1])===null||y===void 0?void 0:y.trim();u=M[0].trim();var A=u.replace(/([&*]|\+\+)/g,""),I=/^\[/.test(A)?A.match(/^\[(.*)\]$/)[1].split("+"):A;return _l(A,I||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),l(I),d===0,b)})}var $m=(function(){function c(){}return c.prototype._createTableSchema=function(u,d,y){return vl(u,d,y)},c.prototype._parseIndexSyntax=function(u){return Dh(u)},c.prototype._parseStoresSpec=function(u,d){var y=this;o(u).forEach(function(M){if(u[M]!==null){var b=y._parseIndexSyntax(u[M]),A=b.shift();if(!A)throw new xe.Schema("Invalid schema for table "+M+": "+u[M]);if(A.unique=!0,A.multi)throw new xe.Schema("Primary key cannot be multiEntry*");b.forEach(function(U){if(U.auto)throw new xe.Schema("Only primary key can be marked as autoIncrement (++)");if(!U.keyPath)throw new xe.Schema("Index must have a name and cannot be an empty string")});var I=y._createTableSchema(M,A,b);d[M]=I}})},c.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?h(this._cfg.storesSource,u):u;var y=d._versions,M={},b={};return y.forEach(function(A){h(M,A._cfg.storesSource),b=A._cfg.dbschema={},A._parseStoresSpec(M,b)}),d._dbSchema=b,xl(d,[d._allTables,d,d.Transaction.prototype]),Ya(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],o(b),b),d._storeNames=o(b),this},c.prototype.upgrade=function(u){return this._cfg.contentUpgrade=Te(this._cfg.contentUpgrade||W,u),this},c})();function jm(c){return Zs($m.prototype,function(d){this.db=c,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ta=Zm();function Zm(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var c=new Set,u=new FinalizationRegistry(function(A){c.delete(A)}),d=function(){return Array.from(c).map(function(A){return A.deref()}).filter(function(A){return A!==void 0})},y=function(A){var I=new WeakRef(A._novip);if(c.add(I),u.register(A._novip,I,I),c.size>A._options.maxConnections){var U=c.values().next().value;c.delete(U),u.unregister(U)}},M=function(A){if(A)for(var I=c.values(),U=I.next();!U.done;){var G=U.value;if(G.deref()===A._novip){c.delete(G),u.unregister(G);return}U=I.next()}};return{toArray:d,add:y,remove:M}}else{var b=[],d=function(){return b},y=function(G){b.push(G._novip)},M=function(G){if(G){var Y=b.indexOf(G._novip);Y!==-1&&b.splice(Y,1)}};return{toArray:d,add:y,remove:M}}}function bl(c,u){var d=c._dbNamesDB;return d||(d=c._dbNamesDB=new Ti(ka,{addons:[],indexedDB:c,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function El(c){return c&&typeof c.databases=="function"}function Jm(c){var u=c.indexedDB,d=c.IDBKeyRange;return El(u)?Promise.resolve(u.databases()).then(function(y){return y.map(function(M){return M.name}).filter(function(M){return M!==ka})}):bl(u,d).toCollection().primaryKeys()}function Qm(c,u){var d=c.indexedDB,y=c.IDBKeyRange;!El(d)&&u!==ka&&bl(d,y).put({name:u}).catch(W)}function eg(c,u){var d=c.indexedDB,y=c.IDBKeyRange;!El(d)&&u!==ka&&bl(d,y).delete(u).catch(W)}function wl(c){return Ct(function(){return Qe.letThrough=!0,c()})}function tg(){var c=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!c||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var y=function(){return indexedDB.databases().finally(d)};u=setInterval(y,100),y()}).finally(function(){return clearInterval(u)})}var Tl;function Al(c){return!("from"in c)}var mn=function(c,u){if(this)h(this,arguments.length?{d:1,from:c,to:arguments.length>1?u:c}:{d:0});else{var d=new mn;return c&&"d"in c&&h(d,c),d}};g(mn.prototype,(Tl={add:function(c){return ia(this,c),this},addKey:function(c){return na(this,c,c),this},addKeys:function(c){var u=this;return c.forEach(function(d){return na(u,d,d)}),this},hasKey:function(c){var u=Za(this).next(c).value;return u&&Pt(u.from,c)<=0&&Pt(u.to,c)>=0}},Tl[Et]=function(){return Za(this)},Tl));function na(c,u,d){var y=Pt(u,d);if(!isNaN(y)){if(y>0)throw RangeError();if(Al(c))return h(c,{from:u,to:d,d:1});var M=c.l,b=c.r;if(Pt(d,c.from)<0)return M?na(M,u,d):c.l={from:u,to:d,d:1,l:null,r:null},Ih(c);if(Pt(u,c.to)>0)return b?na(b,u,d):c.r={from:u,to:d,d:1,l:null,r:null},Ih(c);Pt(u,c.from)<0&&(c.from=u,c.l=null,c.d=b?b.d+1:1),Pt(d,c.to)>0&&(c.to=d,c.r=null,c.d=c.l?c.l.d+1:1);var A=!c.r;M&&!c.l&&ia(c,M),b&&A&&ia(c,b)}}function ia(c,u){function d(y,M){var b=M.from,A=M.to,I=M.l,U=M.r;na(y,b,A),I&&d(y,I),U&&d(y,U)}Al(u)||d(c,u)}function Lh(c,u){var d=Za(u),y=d.next();if(y.done)return!1;for(var M=y.value,b=Za(c),A=b.next(M.from),I=A.value;!y.done&&!A.done;){if(Pt(I.from,M.to)<=0&&Pt(I.to,M.from)>=0)return!0;Pt(M.from,I.from)<0?M=(y=d.next(I.from)).value:I=(A=b.next(M.from)).value}return!1}function Za(c){var u=Al(c)?null:{s:0,n:c};return{next:function(d){for(var y=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,y)for(;u.n.l&&Pt(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!y||Pt(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Ih(c){var u,d,y=(((u=c.r)===null||u===void 0?void 0:u.d)||0)-(((d=c.l)===null||d===void 0?void 0:d.d)||0),M=y>1?"r":y<-1?"l":"";if(M){var b=M==="r"?"l":"r",A=i({},c),I=c[M];c.from=I.from,c.to=I.to,c[M]=I[M],A[M]=I[b],c[b]=A,A.d=Uh(A)}c.d=Uh(c)}function Uh(c){var u=c.r,d=c.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function Ja(c,u){return o(u).forEach(function(d){c[d]?ia(c[d],u[d]):c[d]=ue(u[d])}),c}function Cl(c,u){return c.all||u.all||Object.keys(c).some(function(d){return u[d]&&Lh(u[d],c[d])})}var wr={},Rl={},Pl=!1;function Qa(c,u){Ja(Rl,c),Pl||(Pl=!0,setTimeout(function(){Pl=!1;var d=Rl;Rl={},Dl(d,!1)},0))}function Dl(c,u){u===void 0&&(u=!1);var d=new Set;if(c.all)for(var y=0,M=Object.values(wr);y<M.length;y++){var b=M[y];Oh(b,c,d,u)}else for(var A in c){var I=/^idb\:\/\/(.*)\/(.*)\//.exec(A);if(I){var U=I[1],G=I[2],b=wr["idb://".concat(U,"/").concat(G)];b&&Oh(b,c,d,u)}}d.forEach(function(Y){return Y()})}function Oh(c,u,d,y){for(var M=[],b=0,A=Object.entries(c.queries.query);b<A.length;b++){for(var I=A[b],U=I[0],G=I[1],Y=[],Z=0,ne=G;Z<ne.length;Z++){var me=ne[Z];Cl(u,me.obsSet)?me.subscribers.forEach(function(se){return d.add(se)}):y&&Y.push(me)}y&&M.push([U,Y])}if(y)for(var K=0,j=M;K<j.length;K++){var oe=j[K],U=oe[0],Y=oe[1];c.queries.query[U]=Y}}function ng(c){var u=c._state,d=c._deps.indexedDB;if(u.isBeingOpened||c.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?dt(u.dbOpenError):c});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var y=u.openCanceller,M=Math.round(c.verno*10),b=!1;function A(){if(u.openCanceller!==y)throw new xe.DatabaseClosed("db.open() was cancelled")}var I=u.dbReadyResolve,U=null,G=!1,Y=function(){return new Ue(function(ne,me){if(A(),!d)throw new xe.MissingAPI;var K=c.name,j=u.autoSchema||!M?d.open(K):d.open(K,M);if(!j)throw new xe.MissingAPI;j.onerror=oi(me),j.onblocked=Ee(c._fireOnBlocked),j.onupgradeneeded=Ee(function(oe){if(U=j.transaction,u.autoSchema&&!c._options.allowEmptyDB){j.onerror=Js,U.abort(),j.result.close();var se=d.deleteDatabase(K);se.onsuccess=se.onerror=Ee(function(){me(new xe.NoSuchDatabase("Database ".concat(K," doesnt exist")))})}else{U.onerror=oi(me);var ve=oe.oldVersion>Math.pow(2,62)?0:oe.oldVersion;G=ve<1,c.idbdb=j.result,b&&Hm(c,U),Vm(c,ve/10,U,me)}},me),j.onsuccess=Ee(function(){U=null;var oe=c.idbdb=j.result,se=E(oe.objectStoreNames);if(se.length>0)try{var ve=oe.transaction(Om(se),"readonly");if(u.autoSchema)Ym(c,oe,ve);else if(ja(c,c._dbSchema,ve),!Km(c,ve)&&!b)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),oe.close(),M=oe.version+1,b=!0,ne(Y());qa(c,ve)}catch{}ta.add(c),oe.onversionchange=Ee(function(ge){u.vcFired=!0,c.on("versionchange").fire(ge)}),oe.onclose=Ee(function(){c.close({disableAutoOpen:!1})}),G&&Qm(c._deps,K),ne()},me)}).catch(function(ne){switch(ne?.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),Y();break;case"VersionError":if(M>0)return M=0,Y();break}return Ue.reject(ne)})},Z=typeof navigator<"u"&&!!d&&d===a.indexedDB;return Ue.race([y,(Z?tg():Ue.resolve()).then(Y)]).then(function(){return A(),u.onReadyBeingFired=[],Ue.resolve(wl(function(){return c.on.ready.fire(c.vip)})).then(function ne(){if(u.onReadyBeingFired.length>0){var me=u.onReadyBeingFired.reduce(Te,W);return u.onReadyBeingFired=[],Ue.resolve(wl(function(){return me(c.vip)})).then(ne)}})}).finally(function(){u.openCanceller===y&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(ne){u.dbOpenError=ne;try{U&&U.abort()}catch{}return y===u.openCanceller&&c._close(),dt(ne)}).finally(function(){u.openComplete=!0,I()}).then(function(){if(G){var ne={};c.tables.forEach(function(me){me.schema.indexes.forEach(function(K){K.name&&(ne["idb://".concat(c.name,"/").concat(me.name,"/").concat(K.name)]=new mn(-1/0,[[[]]]))}),ne["idb://".concat(c.name,"/").concat(me.name,"/")]=ne["idb://".concat(c.name,"/").concat(me.name,"/:dels")]=new mn(-1/0,[[[]]])}),$i(Xa).fire(ne),Dl(ne,!0)}return c})}function Ll(c){var u=function(A){return c.next(A)},d=function(A){return c.throw(A)},y=b(u),M=b(d);function b(A){return function(I){var U=A(I),G=U.value;return U.done?G:!G||typeof G.then!="function"?l(G)?Promise.all(G).then(y,M):y(G):G.then(y,M)}}return b(u)()}function ig(c,u,d){var y=arguments.length;if(y<2)throw new xe.InvalidArgument("Too few arguments");for(var M=new Array(y-1);--y;)M[y-1]=arguments[y];d=M.pop();var b=re(M);return[c,b,d]}function Nh(c,u,d,y,M){return Ue.resolve().then(function(){var b=Qe.transless||Qe,A=c._createTransaction(u,d,c._dbSchema,y);A.explicit=!0;var I={trans:A,transless:b};if(y)A.idbtrans=y.idbtrans;else try{A.create(),A.idbtrans._explicit=!0,c._state.PR1398_maxLoop=3}catch(Z){return Z.name===Xe.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return Nh(c,u,d,null,M)})):dt(Z)}var U=rt(M);U&&Ot();var G,Y=Ue.follow(function(){if(G=M.call(A,A),G)if(U){var Z=qt.bind(null,null);G.then(Z,Z)}else typeof G.next=="function"&&typeof G.throw=="function"&&(G=Ll(G))},I);return(G&&typeof G.then=="function"?Ue.resolve(G).then(function(Z){return A.active?Z:dt(new xe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):Y.then(function(){return G})).then(function(Z){return y&&A._resolve(),A._completion.then(function(){return Z})}).catch(function(Z){return A._reject(Z),dt(Z)})})}function eo(c,u,d){for(var y=l(c)?c.slice():[c],M=0;M<d;++M)y.push(u);return y}function rg(c){return i(i({},c),{table:function(u){var d=c.table(u),y=d.schema,M=Object.create(null),b=[];function A(j,oe,se){var ve=ea(j),ge=M[ve]=M[ve]||[],ce=j==null?0:typeof j=="string"?1:j.length,pe=oe>0,Be=i(i({},se),{name:pe?"".concat(ve,"(virtual-from:").concat(se.name,")"):se.name,lowLevelIndex:se,isVirtual:pe,keyTail:oe,keyLength:ce,extractKey:yl(j),unique:!pe&&se.unique});if(ge.push(Be),Be.isPrimaryKey||b.push(Be),ce>1){var De=ce===2?j[0]:j.slice(0,ce-1);A(De,oe+1,se)}return ge.sort(function(Ne,tt){return Ne.keyTail-tt.keyTail}),Be}var I=A(y.primaryKey.keyPath,0,y.primaryKey);M[":id"]=[I];for(var U=0,G=y.indexes;U<G.length;U++){var Y=G[U];A(Y.keyPath,0,Y)}function Z(j){var oe=M[ea(j)];return oe&&oe[0]}function ne(j,oe){return{type:j.type===1?2:j.type,lower:eo(j.lower,j.lowerOpen?c.MAX_KEY:c.MIN_KEY,oe),lowerOpen:!0,upper:eo(j.upper,j.upperOpen?c.MIN_KEY:c.MAX_KEY,oe),upperOpen:!0}}function me(j){var oe=j.query.index;return oe.isVirtual?i(i({},j),{query:{index:oe.lowLevelIndex,range:ne(j.query.range,oe.keyTail)}}):j}var K=i(i({},d),{schema:i(i({},y),{primaryKey:I,indexes:b,getIndexByKeyPath:Z}),count:function(j){return d.count(me(j))},query:function(j){return d.query(me(j))},openCursor:function(j){var oe=j.query.index,se=oe.keyTail,ve=oe.isVirtual,ge=oe.keyLength;if(!ve)return d.openCursor(j);function ce(pe){function Be(Ne){Ne!=null?pe.continue(eo(Ne,j.reverse?c.MAX_KEY:c.MIN_KEY,se)):j.unique?pe.continue(pe.key.slice(0,ge).concat(j.reverse?c.MIN_KEY:c.MAX_KEY,se)):pe.continue()}var De=Object.create(pe,{continue:{value:Be},continuePrimaryKey:{value:function(Ne,tt){pe.continuePrimaryKey(eo(Ne,c.MAX_KEY,se),tt)}},primaryKey:{get:function(){return pe.primaryKey}},key:{get:function(){var Ne=pe.key;return ge===1?Ne[0]:Ne.slice(0,ge)}},value:{get:function(){return pe.value}}});return De}return d.openCursor(me(j)).then(function(pe){return pe&&ce(pe)})}});return K}})}var sg={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:rg};function Il(c,u,d,y){return d=d||{},y=y||"",o(c).forEach(function(M){if(!m(u,M))d[y+M]=void 0;else{var b=c[M],A=u[M];if(typeof b=="object"&&typeof A=="object"&&b&&A){var I=ot(b),U=ot(A);I!==U?d[y+M]=u[M]:I==="Object"?Il(b,A,d,y+M+"."):b!==A&&(d[y+M]=u[M])}else b!==A&&(d[y+M]=u[M])}}),o(u).forEach(function(M){m(c,M)||(d[y+M]=u[M])}),d}function Ul(c,u){return u.type==="delete"?u.keys:u.keys||u.values.map(c.extractKey)}var ag={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(c){return i(i({},c),{table:function(u){var d=c.table(u),y=d.schema.primaryKey,M=i(i({},d),{mutate:function(b){var A=Qe.trans,I=A.table(u).hook,U=I.deleting,G=I.creating,Y=I.updating;switch(b.type){case"add":if(G.fire===W)break;return A._promise("readwrite",function(){return Z(b)},!0);case"put":if(G.fire===W&&Y.fire===W)break;return A._promise("readwrite",function(){return Z(b)},!0);case"delete":if(U.fire===W)break;return A._promise("readwrite",function(){return Z(b)},!0);case"deleteRange":if(U.fire===W)break;return A._promise("readwrite",function(){return ne(b)},!0)}return d.mutate(b);function Z(K){var j=Qe.trans,oe=K.keys||Ul(y,K);if(!oe)throw new Error("Keys missing");return K=K.type==="add"||K.type==="put"?i(i({},K),{keys:oe}):i({},K),K.type!=="delete"&&(K.values=s([],K.values)),K.keys&&(K.keys=s([],K.keys)),og(d,K,oe).then(function(se){var ve=oe.map(function(ge,ce){var pe=se[ce],Be={onerror:null,onsuccess:null};if(K.type==="delete")U.fire.call(Be,ge,pe,j);else if(K.type==="add"||pe===void 0){var De=G.fire.call(Be,ge,K.values[ce],j);ge==null&&De!=null&&(ge=De,K.keys[ce]=ge,y.outbound||w(K.values[ce],y.keyPath,ge))}else{var Ne=Il(pe,K.values[ce]),tt=Y.fire.call(Be,Ne,ge,pe,j);if(tt){var Tt=K.values[ce];Object.keys(tt).forEach(function(st){m(Tt,st)?Tt[st]=tt[st]:w(Tt,st,tt[st])})}}return Be});return d.mutate(K).then(function(ge){for(var ce=ge.failures,pe=ge.results,Be=ge.numFailures,De=ge.lastResult,Ne=0;Ne<oe.length;++Ne){var tt=pe?pe[Ne]:oe[Ne],Tt=ve[Ne];tt==null?Tt.onerror&&Tt.onerror(ce[Ne]):Tt.onsuccess&&Tt.onsuccess(K.type==="put"&&se[Ne]?K.values[Ne]:tt)}return{failures:ce,results:pe,numFailures:Be,lastResult:De}}).catch(function(ge){return ve.forEach(function(ce){return ce.onerror&&ce.onerror(ge)}),Promise.reject(ge)})})}function ne(K){return me(K.trans,K.range,1e4)}function me(K,j,oe){return d.query({trans:K,values:!1,query:{index:y,range:j},limit:oe}).then(function(se){var ve=se.result;return Z({type:"delete",keys:ve,trans:K}).then(function(ge){return ge.numFailures>0?Promise.reject(ge.failures[0]):ve.length<oe?{failures:[],numFailures:0,lastResult:void 0}:me(K,i(i({},j),{lower:ve[ve.length-1],lowerOpen:!0}),oe)})})}}});return M}})}};function og(c,u,d){return u.type==="add"?Promise.resolve([]):c.getMany({trans:u.trans,keys:d,cache:"immutable"})}function Fh(c,u,d){try{if(!u||u.keys.length<c.length)return null;for(var y=[],M=0,b=0;M<u.keys.length&&b<c.length;++M)Pt(u.keys[M],c[b])===0&&(y.push(d?Ae(u.values[M]):u.values[M]),++b);return y.length===c.length?y:null}catch{return null}}var lg={stack:"dbcore",level:-1,create:function(c){return{table:function(u){var d=c.table(u);return i(i({},d),{getMany:function(y){if(!y.cache)return d.getMany(y);var M=Fh(y.keys,y.trans._cache,y.cache==="clone");return M?Ue.resolve(M):d.getMany(y).then(function(b){return y.trans._cache={keys:y.keys,values:y.cache==="clone"?Ae(b):b},b})},mutate:function(y){return y.type!=="add"&&(y.trans._cache=null),d.mutate(y)}})}}}};function Bh(c,u){return c.trans.mode==="readonly"&&!!c.subscr&&!c.trans.explicit&&c.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function kh(c,u){switch(c){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var cg={stack:"dbcore",level:0,name:"Observability",create:function(c){var u=c.schema.name,d=new mn(c.MIN_KEY,c.MAX_KEY);return i(i({},c),{transaction:function(y,M,b){if(Qe.subscr&&M!=="readonly")throw new xe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Qe.querier));return c.transaction(y,M,b)},table:function(y){var M=c.table(y),b=M.schema,A=b.primaryKey,I=b.indexes,U=A.extractKey,G=A.outbound,Y=A.autoIncrement&&I.filter(function(K){return K.compound&&K.keyPath.includes(A.keyPath)}),Z=i(i({},M),{mutate:function(K){var j,oe,se=K.trans,ve=K.mutatedParts||(K.mutatedParts={}),ge=function(ft){var pt="idb://".concat(u,"/").concat(y,"/").concat(ft);return ve[pt]||(ve[pt]=new mn)},ce=ge(""),pe=ge(":dels"),Be=K.type,De=K.type==="deleteRange"?[K.range]:K.type==="delete"?[K.keys]:K.values.length<50?[Ul(A,K).filter(function(ft){return ft!=null}),K.values]:[],Ne=De[0],tt=De[1],Tt=K.trans._cache;if(l(Ne)){ce.addKeys(Ne);var st=Be==="delete"||Ne.length===tt.length?Fh(Ne,Tt):null;st||pe.addKeys(Ne),(st||tt)&&ug(ge,b,st,tt)}else if(Ne){var nt={from:(j=Ne.lower)!==null&&j!==void 0?j:c.MIN_KEY,to:(oe=Ne.upper)!==null&&oe!==void 0?oe:c.MAX_KEY};pe.add(nt),ce.add(nt)}else ce.add(d),pe.add(d),b.indexes.forEach(function(ft){return ge(ft.name).add(d)});return M.mutate(K).then(function(ft){return Ne&&(K.type==="add"||K.type==="put")&&(ce.addKeys(ft.results),Y&&Y.forEach(function(pt){for(var Vt=K.values.map(function(En){return pt.extractKey(En)}),at=pt.keyPath.findIndex(function(En){return En===A.keyPath}),rn=0,Qn=ft.results.length;rn<Qn;++rn)Vt[rn][at]=ft.results[rn];ge(pt.name).addKeys(Vt)})),se.mutatedParts=Ja(se.mutatedParts||{},ve),ft})}}),ne=function(K){var j,oe,se=K.query,ve=se.index,ge=se.range;return[ve,new mn((j=ge.lower)!==null&&j!==void 0?j:c.MIN_KEY,(oe=ge.upper)!==null&&oe!==void 0?oe:c.MAX_KEY)]},me={get:function(K){return[A,new mn(K.key)]},getMany:function(K){return[A,new mn().addKeys(K.keys)]},count:ne,query:ne,openCursor:ne};return o(me).forEach(function(K){Z[K]=function(j){var oe=Qe.subscr,se=!!oe,ve=Bh(Qe,M)&&kh(K,j),ge=ve?j.obsSet={}:oe;if(se){var ce=function(st){var nt="idb://".concat(u,"/").concat(y,"/").concat(st);return ge[nt]||(ge[nt]=new mn)},pe=ce(""),Be=ce(":dels"),De=me[K](j),Ne=De[0],tt=De[1];if(K==="query"&&Ne.isPrimaryKey&&!j.values?Be.add(tt):ce(Ne.name||"").add(tt),!Ne.isPrimaryKey)if(K==="count")Be.add(d);else{var Tt=K==="query"&&G&&j.values&&M.query(i(i({},j),{values:!1}));return M[K].apply(this,arguments).then(function(st){if(K==="query"){if(G&&j.values)return Tt.then(function(Vt){var at=Vt.result;return pe.addKeys(at),st});var nt=j.values?st.result.map(U):st.result;j.values?pe.addKeys(nt):Be.addKeys(nt)}else if(K==="openCursor"){var ft=st,pt=j.values;return ft&&Object.create(ft,{key:{get:function(){return Be.addKey(ft.primaryKey),ft.key}},primaryKey:{get:function(){var Vt=ft.primaryKey;return Be.addKey(Vt),Vt}},value:{get:function(){return pt&&pe.addKey(ft.primaryKey),ft.value}}})}return st})}}return M[K].apply(this,arguments)}}),Z}})}};function ug(c,u,d,y){function M(b){var A=c(b.name||"");function I(G){return G!=null?b.extractKey(G):null}var U=function(G){return b.multiEntry&&l(G)?G.forEach(function(Y){return A.addKey(Y)}):A.addKey(G)};(d||y).forEach(function(G,Y){var Z=d&&I(d[Y]),ne=y&&I(y[Y]);Pt(Z,ne)!==0&&(Z!=null&&U(Z),ne!=null&&U(ne))})}u.indexes.forEach(M)}function zh(c,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var y=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===y)return null;var M=i({},u);return l(M.keys)&&(M.keys=M.keys.filter(function(b,A){return!(A in d.failures)})),"values"in M&&l(M.values)&&(M.values=M.values.filter(function(b,A){return!(A in d.failures)})),M}function hg(c,u){return u.lower===void 0?!0:u.lowerOpen?Pt(c,u.lower)>0:Pt(c,u.lower)>=0}function fg(c,u){return u.upper===void 0?!0:u.upperOpen?Pt(c,u.upper)<0:Pt(c,u.upper)<=0}function Ol(c,u){return hg(c,u)&&fg(c,u)}function Gh(c,u,d,y,M,b){if(!d||d.length===0)return c;var A=u.query.index,I=A.multiEntry,U=u.query.range,G=y.schema.primaryKey,Y=G.extractKey,Z=A.extractKey,ne=(A.lowLevelIndex||A).extractKey,me=d.reduce(function(j,oe){var se=j,ve=[];if(oe.type==="add"||oe.type==="put")for(var ge=new mn,ce=oe.values.length-1;ce>=0;--ce){var pe=oe.values[ce],Be=Y(pe);if(!ge.hasKey(Be)){var De=Z(pe);(I&&l(De)?De.some(function(nt){return Ol(nt,U)}):Ol(De,U))&&(ge.addKey(Be),ve.push(pe))}}switch(oe.type){case"add":{var Ne=new mn().addKeys(u.values?j.map(function(nt){return Y(nt)}):j);se=j.concat(u.values?ve.filter(function(nt){var ft=Y(nt);return Ne.hasKey(ft)?!1:(Ne.addKey(ft),!0)}):ve.map(function(nt){return Y(nt)}).filter(function(nt){return Ne.hasKey(nt)?!1:(Ne.addKey(nt),!0)}));break}case"put":{var tt=new mn().addKeys(oe.values.map(function(nt){return Y(nt)}));se=j.filter(function(nt){return!tt.hasKey(u.values?Y(nt):nt)}).concat(u.values?ve:ve.map(function(nt){return Y(nt)}));break}case"delete":var Tt=new mn().addKeys(oe.keys);se=j.filter(function(nt){return!Tt.hasKey(u.values?Y(nt):nt)});break;case"deleteRange":var st=oe.range;se=j.filter(function(nt){return!Ol(Y(nt),st)});break}return se},c);if(me===c)return c;var K=function(j,oe){return Pt(ne(j),ne(oe))||Pt(Y(j),Y(oe))};return me.sort(u.direction==="prev"||u.direction==="prevunique"?function(j,oe){return K(oe,j)}:K),u.limit&&u.limit<1/0&&(me.length>u.limit?me.length=u.limit:c.length===u.limit&&me.length<u.limit&&(M.dirty=!0)),b?Object.freeze(me):me}function Vh(c,u){return Pt(c.lower,u.lower)===0&&Pt(c.upper,u.upper)===0&&!!c.lowerOpen==!!u.lowerOpen&&!!c.upperOpen==!!u.upperOpen}function dg(c,u,d,y){if(c===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var M=Pt(c,u);if(M===0){if(d&&y)return 0;if(d)return 1;if(y)return-1}return M}function pg(c,u,d,y){if(c===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var M=Pt(c,u);if(M===0){if(d&&y)return 0;if(d)return-1;if(y)return 1}return M}function mg(c,u){return dg(c.lower,u.lower,c.lowerOpen,u.lowerOpen)<=0&&pg(c.upper,u.upper,c.upperOpen,u.upperOpen)>=0}function gg(c,u,d,y){var M,b=wr["idb://".concat(c,"/").concat(u)];if(!b)return[];var A=b.queries[d];if(!A)return[null,!1,b,null];var I=y.query?y.query.index.name:null,U=A[I||""];if(!U)return[null,!1,b,null];switch(d){case"query":var G=(M=y.direction)!==null&&M!==void 0?M:"next",Y=U.find(function(me){var K;return me.req.limit===y.limit&&me.req.values===y.values&&((K=me.req.direction)!==null&&K!==void 0?K:"next")===G&&Vh(me.req.query.range,y.query.range)});if(Y)return[Y,!0,b,U];var Z=U.find(function(me){var K,j="limit"in me.req?me.req.limit:1/0;return j>=y.limit&&((K=me.req.direction)!==null&&K!==void 0?K:"next")===G&&(y.values?me.req.values:!0)&&mg(me.req.query.range,y.query.range)});return[Z,!1,b,U];case"count":var ne=U.find(function(me){return Vh(me.req.query.range,y.query.range)});return[ne,!!ne,b,U]}}function _g(c,u,d,y){c.subscribers.add(d),y.addEventListener("abort",function(){c.subscribers.delete(d),c.subscribers.size===0&&vg(c,u)})}function vg(c,u){setTimeout(function(){c.subscribers.size===0&&Se(u,c)},3e3)}var yg={stack:"dbcore",level:0,name:"Cache",create:function(c){var u=c.schema.name,d=i(i({},c),{transaction:function(y,M,b){var A=c.transaction(y,M,b);if(M==="readwrite"){var I=new AbortController,U=I.signal,G=function(Y){return function(){if(I.abort(),M==="readwrite"){for(var Z=new Set,ne=0,me=y;ne<me.length;ne++){var K=me[ne],j=wr["idb://".concat(u,"/").concat(K)];if(j){var oe=c.table(K),se=j.optimisticOps.filter(function(pt){return pt.trans===A});if(A._explicit&&Y&&A.mutatedParts)for(var ve=0,ge=Object.values(j.queries.query);ve<ge.length;ve++)for(var ce=ge[ve],pe=0,Be=ce.slice();pe<Be.length;pe++){var De=Be[pe];Cl(De.obsSet,A.mutatedParts)&&(Se(ce,De),De.subscribers.forEach(function(pt){return Z.add(pt)}))}else if(se.length>0){j.optimisticOps=j.optimisticOps.filter(function(pt){return pt.trans!==A});for(var Ne=0,tt=Object.values(j.queries.query);Ne<tt.length;Ne++)for(var ce=tt[Ne],Tt=0,st=ce.slice();Tt<st.length;Tt++){var De=st[Tt];if(De.res!=null&&A.mutatedParts)if(Y&&!De.dirty){var nt=Object.isFrozen(De.res),ft=Gh(De.res,De.req,se,oe,De,nt);De.dirty?(Se(ce,De),De.subscribers.forEach(function(at){return Z.add(at)})):ft!==De.res&&(De.res=ft,De.promise=Ue.resolve({result:ft}))}else De.dirty&&Se(ce,De),De.subscribers.forEach(function(at){return Z.add(at)})}}}}Z.forEach(function(pt){return pt()})}}};A.addEventListener("abort",G(!1),{signal:U}),A.addEventListener("error",G(!1),{signal:U}),A.addEventListener("complete",G(!0),{signal:U})}return A},table:function(y){var M=c.table(y),b=M.schema.primaryKey,A=i(i({},M),{mutate:function(I){var U=Qe.trans;if(b.outbound||U.db._options.cache==="disabled"||U.explicit||U.idbtrans.mode!=="readwrite")return M.mutate(I);var G=wr["idb://".concat(u,"/").concat(y)];if(!G)return M.mutate(I);var Y=M.mutate(I);return(I.type==="add"||I.type==="put")&&(I.values.length>=50||Ul(b,I).some(function(Z){return Z==null}))?Y.then(function(Z){var ne=i(i({},I),{values:I.values.map(function(K,j){var oe;if(Z.failures[j])return K;var se=!((oe=b.keyPath)===null||oe===void 0)&&oe.includes(".")?Ae(K):i({},K);return w(se,b.keyPath,Z.results[j]),se})}),me=zh(G,ne,Z);G.optimisticOps.push(me),queueMicrotask(function(){return I.mutatedParts&&Qa(I.mutatedParts)})}):(G.optimisticOps.push(I),I.mutatedParts&&Qa(I.mutatedParts),Y.then(function(Z){if(Z.numFailures>0){Se(G.optimisticOps,I);var ne=zh(G,I,Z);ne&&G.optimisticOps.push(ne),I.mutatedParts&&Qa(I.mutatedParts)}}),Y.catch(function(){Se(G.optimisticOps,I),I.mutatedParts&&Qa(I.mutatedParts)})),Y},query:function(I){var U;if(!Bh(Qe,M)||!kh("query",I))return M.query(I);var G=((U=Qe.trans)===null||U===void 0?void 0:U.db._options.cache)==="immutable",Y=Qe,Z=Y.requery,ne=Y.signal,me=gg(u,y,"query",I),K=me[0],j=me[1],oe=me[2],se=me[3];if(K&&j)K.obsSet=I.obsSet;else{var ve=M.query(I).then(function(ge){var ce=ge.result;if(K&&(K.res=ce),G){for(var pe=0,Be=ce.length;pe<Be;++pe)Object.freeze(ce[pe]);Object.freeze(ce)}return ge}).catch(function(ge){return se&&K&&Se(se,K),Promise.reject(ge)});K={obsSet:I.obsSet,promise:ve,subscribers:new Set,type:"query",req:I,dirty:!1},se?se.push(K):(se=[K],oe||(oe=wr["idb://".concat(u,"/").concat(y)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),oe.queries.query[I.query.index.name||""]=se)}return _g(K,se,Z,ne),K.promise.then(function(ge){var ce=Gh(ge.result,I,oe?.optimisticOps,M,K,G);return{result:G?ce:Ae(ce)}})}});return A}});return d}};function to(c,u){return new Proxy(c,{get:function(d,y,M){return y==="db"?u:Reflect.get(d,y,M)}})}var Ti=(function(){function c(u,d){var y=this;this._middlewares={},this.verno=0;var M=c.dependencies;this._options=d=i({addons:c.addons,autoOpen:!0,indexedDB:M.indexedDB,IDBKeyRange:M.IDBKeyRange,cache:"cloned",maxConnections:gh},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var b=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var A={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:W,dbReadyPromise:null,cancelOpen:W,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};A.dbReadyPromise=new Ue(function(U){A.dbReadyResolve=U}),A.openCanceller=new Ue(function(U,G){A.cancelOpen=G}),this._state=A,this.name=u,this.on=js(this,"populate","blocked","versionchange","close",{ready:[Te,W]}),this.once=function(U,G){var Y=function(){for(var Z=[],ne=0;ne<arguments.length;ne++)Z[ne]=arguments[ne];y.on(U).unsubscribe(Y),G.apply(y,Z)};return y.on(U,Y)},this.on.ready.subscribe=F(this.on.ready.subscribe,function(U){return function(G,Y){c.vip(function(){var Z=y._state;if(Z.openComplete)Z.dbOpenError||Ue.resolve().then(G),Y&&U(G);else if(Z.onReadyBeingFired)Z.onReadyBeingFired.push(G),Y&&U(G);else{U(G);var ne=y;Y||U(function me(){ne.on.ready.unsubscribe(G),ne.on.ready.unsubscribe(me)})}})}}),this.Collection=Tm(this),this.Table=bm(this),this.Transaction=Um(this),this.Version=jm(this),this.WhereClause=Lm(this),this.on("versionchange",function(U){U.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(y.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(y.name,"'. Closing db now to resume the delete request.")),y.close({disableAutoOpen:!1})}),this.on("blocked",function(U){!U.newVersion||U.newVersion<U.oldVersion?console.warn("Dexie.delete('".concat(y.name,"') was blocked")):console.warn("Upgrade '".concat(y.name,"' blocked by other connection holding version ").concat(U.oldVersion/10))}),this._maxKey=Qs(d.IDBKeyRange),this._createTransaction=function(U,G,Y,Z){return new y.Transaction(U,G,Y,y._options.chromeTransactionDurability,Z)},this._fireOnBlocked=function(U){y.on("blocked").fire(U),ta.toArray().filter(function(G){return G.name===y.name&&G!==y&&!G._state.vcFired}).map(function(G){return G.on("versionchange").fire(U)})},this.use(lg),this.use(yg),this.use(cg),this.use(sg),this.use(ag);var I=new Proxy(this,{get:function(U,G,Y){if(G==="_vip")return!0;if(G==="table")return function(ne){return to(y.table(ne),I)};var Z=Reflect.get(U,G,Y);return Z instanceof Sh?to(Z,I):G==="tables"?Z.map(function(ne){return to(ne,I)}):G==="_createTransaction"?function(){var ne=Z.apply(this,arguments);return to(ne,I)}:Z}});this.vip=I,b.forEach(function(U){return U(y)})}return c.prototype.version=function(u){if(isNaN(u)||u<.1)throw new xe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new xe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,y=d.filter(function(M){return M._cfg.version===u})[0];return y||(y=new this.Version(u),d.push(y),d.sort(Gm),y.stores({}),this._state.autoSchema=!1,y)},c.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||Qe.letThrough||this._vip)?u():new Ue(function(y,M){if(d._state.openComplete)return M(new xe.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){M(new xe.DatabaseClosed);return}d.open().catch(W)}d._state.dbReadyPromise.then(y,M)}).then(u)},c.prototype.use=function(u){var d=u.stack,y=u.create,M=u.level,b=u.name;b&&this.unuse({stack:d,name:b});var A=this._middlewares[d]||(this._middlewares[d]=[]);return A.push({stack:d,create:y,level:M??10,name:b}),A.sort(function(I,U){return I.level-U.level}),this},c.prototype.unuse=function(u){var d=u.stack,y=u.name,M=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(b){return M?b.create!==M:y?b.name!==y:!1})),this},c.prototype.open=function(){var u=this;return Pn(nn,function(){return ng(u)})},c.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(ta.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new Ue(function(d){u.dbReadyResolve=d}),u.openCanceller=new Ue(function(d,y){u.cancelOpen=y}))},c.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,y=d.disableAutoOpen,M=this._state;y?(M.isBeingOpened&&M.cancelOpen(new xe.DatabaseClosed),this._close(),M.autoOpen=!1,M.dbOpenError=new xe.DatabaseClosed):(this._close(),M.autoOpen=this._options.autoOpen||M.isBeingOpened,M.openComplete=!1,M.dbOpenError=null)},c.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var y=arguments.length>0&&typeof arguments[0]!="object",M=this._state;return new Ue(function(b,A){var I=function(){d.close(u);var U=d._deps.indexedDB.deleteDatabase(d.name);U.onsuccess=Ee(function(){eg(d._deps,d.name),b()}),U.onerror=oi(A),U.onblocked=d._fireOnBlocked};if(y)throw new xe.InvalidArgument("Invalid closeOptions argument to db.delete()");M.isBeingOpened?M.dbReadyPromise.then(I):I()})},c.prototype.backendDB=function(){return this.idbdb},c.prototype.isOpen=function(){return this.idbdb!==null},c.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},c.prototype.hasFailed=function(){return this._state.dbOpenError!==null},c.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(c.prototype,"tables",{get:function(){var u=this;return o(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),c.prototype.transaction=function(){var u=ig.apply(this,arguments);return this._transaction.apply(this,u)},c.prototype._transaction=function(u,d,y){var M=this,b=Qe.trans;(!b||b.db!==this||u.indexOf("!")!==-1)&&(b=null);var A=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var I,U;try{if(U=d.map(function(Y){var Z=Y instanceof M.Table?Y.name:Y;if(typeof Z!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return Z}),u=="r"||u===fl)I=fl;else if(u=="rw"||u==dl)I=dl;else throw new xe.InvalidArgument("Invalid transaction mode: "+u);if(b){if(b.mode===fl&&I===dl)if(A)b=null;else throw new xe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");b&&U.forEach(function(Y){if(b&&b.storeNames.indexOf(Y)===-1)if(A)b=null;else throw new xe.SubTransaction("Table "+Y+" not included in parent transaction.")}),A&&b&&!b.active&&(b=null)}}catch(Y){return b?b._promise(null,function(Z,ne){ne(Y)}):dt(Y)}var G=Nh.bind(null,this,I,U,b,y);return b?b._promise(I,G,"lock"):Qe.trans?Pn(Qe.transless,function(){return M._whenReady(G)}):this._whenReady(G)},c.prototype.table=function(u){if(!m(this._allTables,u))throw new xe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},c})(),xg=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Mg=(function(){function c(u){this._subscribe=u}return c.prototype.subscribe=function(u,d,y){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:y}:u)},c.prototype[xg]=function(){return this},c})(),no;try{no={indexedDB:a.indexedDB||a.mozIndexedDB||a.webkitIndexedDB||a.msIndexedDB,IDBKeyRange:a.IDBKeyRange||a.webkitIDBKeyRange}}catch{no={indexedDB:null,IDBKeyRange:null}}function Hh(c){var u=!1,d,y=new Mg(function(M){var b=rt(c);function A(se){var ve=qi();try{b&&Ot();var ge=Ct(c,se);return b&&(ge=ge.finally(qt)),ge}finally{ve&&D()}}var I=!1,U,G={},Y={},Z={get closed(){return I},unsubscribe:function(){I||(I=!0,U&&U.abort(),ne&&$i.storagemutated.unsubscribe(j))}};M.start&&M.start(Z);var ne=!1,me=function(){return wi(oe)};function K(){return Cl(Y,G)}var j=function(se){Ja(G,se),K()&&me()},oe=function(){if(!(I||!no.indexedDB)){G={};var se={};U&&U.abort(),U=new AbortController;var ve={subscr:se,signal:U.signal,requery:me,querier:c,trans:null},ge=A(ve);ne||($i.storagemutated.subscribe(j),ne=!0),Promise.resolve(ge).then(function(ce){u=!0,d=ce,!(I||ve.signal.aborted)&&(K()?me():(Y=se,K()?me():(G={},wi(function(){return!I&&M.next&&M.next(ce)}))))},function(ce){I||ve.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(ce?.name)||I||wi(function(){I||M.error&&M.error(ce)}))})}};return setTimeout(me,0),Z});return y.hasValue=function(){return u},y.getValue=function(){return d},y}var Tr=Ti;g(Tr,i(i({},R),{delete:function(c){var u=new Tr(c,{addons:[]});return u.delete()},exists:function(c){return new Tr(c,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(c){try{return Jm(Tr.dependencies).then(c)}catch{return dt(new xe.MissingAPI)}},defineClass:function(){function c(u){h(this,u)}return c},ignoreTransaction:function(c){return Qe.trans?Pn(Qe.transless||nn,c):c()},vip:wl,async:function(c){return function(){try{var u=Ll(c.apply(this,arguments));return!u||typeof u.then!="function"?Ue.resolve(u):u}catch(d){return dt(d)}}},spawn:function(c,u,d){try{var y=Ll(c.apply(d,u||[]));return!y||typeof y.then!="function"?Ue.resolve(y):y}catch(M){return dt(M)}},currentTransaction:{get:function(){return Qe.trans||null}},waitFor:function(c,u){var d=Ue.resolve(typeof c=="function"?Tr.ignoreTransaction(c):c).timeout(u||6e4);return Qe.trans?Qe.trans.waitFor(d):d},Promise:Ue,debug:{get:function(){return Ge},set:function(c){lt(c)}},derive:_,extend:h,props:g,override:F,Events:js,on:$i,liveQuery:Hh,extendObservabilitySet:Ja,getByKeyPath:C,setByKeyPath:w,delByKeyPath:z,shallowClone:ie,deepClone:Ae,getObjectDiff:Il,cmp:Pt,asap:L,minKey:Jn,addons:[],connections:{get:ta.toArray},errnames:Xe,dependencies:no,cache:wr,semVer:Yi,version:Yi.split(".").map(function(c){return parseInt(c)}).reduce(function(c,u,d){return c+u/Math.pow(10,d*2)})})),Tr.maxKey=Qs(Tr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&($i(Xa,function(c){if(!ji){var u;u=new CustomEvent(gl,{detail:c}),ji=!0,dispatchEvent(u),ji=!1}}),addEventListener(gl,function(c){var u=c.detail;ji||Nl(u)}));function Nl(c){var u=ji;try{ji=!0,$i.storagemutated.fire(c),Dl(c,!0)}finally{ji=u}}var ji=!1,Zi,Fl=function(){};typeof BroadcastChannel<"u"&&(Fl=function(){Zi=new BroadcastChannel(gl),Zi.onmessage=function(c){return c.data&&Nl(c.data)}},Fl(),typeof Zi.unref=="function"&&Zi.unref(),$i(Xa,function(c){ji||Zi.postMessage(c)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(c){if(!Ti.disableBfCache&&c.persisted){Ge&&console.debug("Dexie: handling persisted pagehide"),Zi?.close();for(var u=0,d=ta.toArray();u<d.length;u++){var y=d[u];y.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(c){!Ti.disableBfCache&&c.persisted&&(Ge&&console.debug("Dexie: handling persisted pageshow"),Fl(),Nl({all:new mn(-1/0,[[]])}))}));function Sg(c){return new $s({add:c})}function bg(c){return new $s({remove:c})}function Eg(c,u){return new $s({replacePrefix:[c,u]})}Ue.rejectionMapper=O,lt(Ge);var wg=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:gh,Dexie:Ti,Entity:vh,PropModification:$s,RangeSet:mn,add:Sg,cmp:Pt,default:Ti,liveQuery:Hh,mergeRanges:ia,rangesOverlap:Lh,remove:bg,replacePrefix:Eg});return i(Ti,wg,{default:Ti}),Ti}))})(Io)),Io.exports}var Ig=Lg();const Cc=Pg(Ig),Xh=Symbol.for("Dexie"),Ho=globalThis[Xh]||(globalThis[Xh]=Cc);if(Cc.semVer!==Ho.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Cc.semVer} and ${Ho.semVer}`);const{liveQuery:RE,mergeRanges:PE,rangesOverlap:DE,RangeSet:LE,cmp:IE,Entity:UE,PropModification:OE,replacePrefix:NE,add:FE,remove:BE,DexieYProvider:kE}=Ho,qh="memoryGallery:prefs:v1";class Ug extends Ho{photos;appState;constructor(){super("MemoryGalleryDB"),this.version(1).stores({photos:"&id, dateAdded, fileName",appState:"&key"})}}class Vr extends Error{constructor(e="Browser storage is full. Please free space or delete older photos."){super(e),this.name="StorageQuotaError"}}function ro(r){if(!r||typeof r!="object")return!1;const e=r;return e.name==="QuotaExceededError"||e.inner?.name==="QuotaExceededError"||typeof e.message=="string"&&e.message.toLowerCase().includes("quota")}class Og{db=new Ug;async init(){await this.db.open()}async getAllPhotos(){return this.db.photos.orderBy("dateAdded").toArray()}async addPhotos(e){if(e.length!==0)try{await this.db.photos.bulkPut(e)}catch(t){throw ro(t)?new Vr:t}}async addPhoto(e){try{await this.db.photos.put(e)}catch(t){throw ro(t)?new Vr:t}}async updateNote(e,t){try{await this.db.photos.update(e,{note:t})}catch(n){throw ro(n)?new Vr:n}}async deletePhoto(e){await this.db.photos.delete(e)}async deletePhotos(e){e.length!==0&&await this.db.photos.bulkDelete(e)}async clearAllPhotos(){await this.db.photos.clear()}async getCubeArrangement(){const e=await this.db.appState.get("cubeArrangement");return e&&"tilePhotoIds"in e&&Array.isArray(e.tilePhotoIds)?e.tilePhotoIds:null}async saveCubeArrangement(e){try{const t={key:"cubeArrangement",tilePhotoIds:e,updatedAt:Date.now()};await this.db.appState.put(t)}catch(t){throw ro(t)?new Vr:t}}async getFlag(e){const t=await this.db.appState.get(e);return!!(t&&"value"in t&&t.value)}async setFlag(e,t){const n={key:e,value:t};await this.db.appState.put(n)}async getStorageStats(e){const t=e.reduce((s,a)=>s+(a.imageBlob?.size??0)+(a.thumbnailBlob?.size??0),0);let n,i;if(navigator.storage&&typeof navigator.storage.estimate=="function")try{const s=await navigator.storage.estimate();n=s.quota,i=s.usage}catch{}return{photoCount:e.length,totalBytes:t,quotaBytes:n,usageBytes:i}}getPreferences(){const e=typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;try{const t=localStorage.getItem(qh);if(!t)return{reducedMotion:!!e,ambientAudio:!1};const n=JSON.parse(t);return{reducedMotion:typeof n.reducedMotion=="boolean"?n.reducedMotion:!!e,ambientAudio:!1}}catch{return{reducedMotion:!!e,ambientAudio:!1}}}savePreferences(e){try{localStorage.setItem(qh,JSON.stringify({reducedMotion:e.reducedMotion,ambientAudio:!1}))}catch{}}}const Dd=new Set(["image/jpeg","image/png","image/webp"]),Ng=/\.(jpe?g|png|webp)$/i,rs=240;function Fg(r){return r.type&&Dd.has(r.type.toLowerCase())?!0:Ng.test(r.name)}function Bg(r){if(r.type&&Dd.has(r.type.toLowerCase()))return r.type.toLowerCase();const e=r.name.toLowerCase();return e.endsWith(".png")?"image/png":e.endsWith(".webp")?"image/webp":"image/jpeg"}function kl(){return new Promise(r=>setTimeout(r,0))}async function Yh(r,e){let t=null,n=null,i=null;try{typeof createImageBitmap=="function"&&(t=await createImageBitmap(r))}catch{t=null}let s=0,a=0,o;if(t?(s=t.width,a=t.height,o=t):(i=URL.createObjectURL(r),n=await new Promise((x,_)=>{const v=new Image;v.onload=()=>x(v),v.onerror=()=>_(new Error("Unable to decode image")),v.src=i}),s=n.naturalWidth||n.width,a=n.naturalHeight||n.height,o=n),s<=0||a<=0)throw t&&t.close(),i&&URL.revokeObjectURL(i),new Error("Image has invalid dimensions");const l=document.createElement("canvas");l.width=rs,l.height=rs;const h=l.getContext("2d");if(!h)throw t&&t.close(),i&&URL.revokeObjectURL(i),new Error("Unable to create thumbnail context");const f=Math.min(s,a),p=(s-f)/2,m=(a-f)/2;h.clearRect(0,0,rs,rs),h.drawImage(o,p,m,f,f,0,0,rs,rs),t&&t.close(),i&&URL.revokeObjectURL(i);const g=e==="image/png"?"image/png":"image/webp",S=await new Promise((x,_)=>{l.toBlob(v=>{v?x(v):_(new Error("Failed to generate thumbnail"))},g,.82)});return{width:s,height:a,thumbnailBlob:S}}function Kh(r){return new Promise((e,t)=>{const n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(new Error("Failed to read blob")),n.readAsDataURL(r)})}async function $h(r){return(await fetch(r)).blob()}class kg{constructor(e){this.library=e}async importFiles(e,t){const n=Array.from(e),i={added:[],rejected:[],quotaError:!1},s=[];for(const l of n)Fg(l)?l.size===0?i.rejected.push({fileName:l.name,reason:"Empty file"}):s.push(l):i.rejected.push({fileName:l.name,reason:"Unsupported format (use JPG, PNG, or WEBP)"});const a=s.length,o=[];for(let l=0;l<s.length;l++){const h=s[l];t?.({completed:l,total:a,currentFile:h.name}),await kl();try{const f=Bg(h),{width:p,height:m,thumbnailBlob:g}=await Yh(h,f),S={id:crypto.randomUUID(),imageBlob:h,thumbnailBlob:g,fileName:h.name,dateAdded:Date.now()+l,note:"",metadata:{width:p,height:m,size:h.size,type:f,lastModified:h.lastModified}};o.push(S)}catch{i.rejected.push({fileName:h.name,reason:"Could not decode image file"})}}if(o.length>0)try{await this.library.addPhotos(o),i.added=o}catch(l){if(l instanceof Vr){i.quotaError=!0;for(const h of o)try{await this.library.addPhotos([h]),i.added.push(h)}catch(f){if(f instanceof Vr){i.rejected.push({fileName:h.fileName,reason:"Browser storage quota exceeded"});break}}}else throw l}return t?.({completed:a,total:a,currentFile:""}),i}async exportBackup(){const e=this.library.getAllPhotos(),t=[];for(const i of e){await kl();const[s,a]=await Promise.all([Kh(i.imageBlob),Kh(i.thumbnailBlob)]);t.push({id:i.id,fileName:i.fileName,dateAdded:i.dateAdded,note:i.note,metadata:i.metadata,imageDataUrl:s,thumbnailDataUrl:a})}const n={version:1,exportedAt:Date.now(),app:"memory-cube-gallery",photos:t};return new Blob([JSON.stringify(n)],{type:"application/json"})}async importBackup(e){const t=await e.text(),n=JSON.parse(t);if(!n||n.app!=="memory-cube-gallery"||n.version!==1||!Array.isArray(n.photos))throw new Error("Invalid Memory Cube backup file");const i=[];let s=0;for(const l of n.photos){if(await kl(),!l?.id||!l?.imageDataUrl||!l?.fileName){s++;continue}if(this.library.getPhoto(l.id)){s++;continue}try{const h=await $h(l.imageDataUrl),f=l.thumbnailDataUrl?await $h(l.thumbnailDataUrl):(await Yh(h,l.metadata?.type||"image/jpeg")).thumbnailBlob;i.push({id:l.id,imageBlob:h,thumbnailBlob:f,fileName:l.fileName,dateAdded:l.dateAdded||Date.now(),note:typeof l.note=="string"?l.note:"",metadata:l.metadata||{width:0,height:0,size:h.size,type:h.type||"image/jpeg"}})}catch{s++}}let a=0,o=!1;if(i.length>0)try{await this.library.addPhotos(i),a=i.length}catch(l){if(l instanceof Vr)o=!0;else throw l}return{restored:a,skipped:s,quotaError:o}}}const Ld="bfzkc4tn",zg="memoryCube";function Gg(r,e=768){const n=r.replace(/^\/+/,"").split("/").map(i=>encodeURIComponent(i)).join("/");return`https://res.cloudinary.com/${Ld}/image/upload/f_auto,q_auto,w_${e}/${n}`}async function Vg(r=zg){const e=`https://res.cloudinary.com/${Ld}/image/list/${encodeURIComponent(r)}.json`;console.log("[CloudinaryTag] Fetching tag list:",e);const t=await fetch(e);if(!t.ok)throw new Error(`Không lấy được danh sách tag "${r}" (HTTP ${t.status}). Hãy kiểm tra lại cài đặt Resource list trên Cloudinary.`);const s=((await t.json()).resources??[]).map((a,o)=>({id:a.public_id,publicId:a.public_id,note:`Ảnh ${o+1}`}));return console.log(`[CloudinaryTag] Found ${s.length} photos for tag "${r}"`),s}const rr=54,Hg=8,Wg=640;function so(r){const e=r.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1)),i=e[t];e[t]=e[n],e[n]=i}return e}function jh(r,e){if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function ao(r,e){if(r.length===0)return[];if(r.length===1)return Array.from({length:rr},()=>r[0]);const t=()=>{let i=[];if(r.length>=rr)i=so(r).slice(0,rr);else{const s=so(r);for(;i.length<rr;){const a=so(s);for(const o of a){if(i.length>=rr)break;i.push(o)}}i=so(i)}for(let s=0;s<6;s++){const a=s*9;for(let o=0;o<9;o++){const l=a+o,h=Math.floor(o/3),p=o%3>0?i[l-1]:null,m=h>0?i[l-3]:null;if(i[l]===p||i[l]===m)for(let g=0;g<18;g++){const S=Math.floor(Math.random()*rr),x=i[S];if(x!==p&&x!==m&&x!==i[l]){i[S]=i[l],i[l]=x;break}}}}return i};let n=t();if(e&&e.length===rr){let i=0;for(;jh(n,e)&&i<8;)n=t(),i++;if(jh(n,e)){const s=n.slice(1);s.push(n[0]),n=s}}return n}async function Xg(r,e,t){try{const n=await fetch(t);if(!n.ok)return console.warn(`[PhotoLibrary] [${e}] HTTP ${n.status} for:`,t),null;const i=await n.blob();if(i.size===0)return console.warn(`[PhotoLibrary] [${e}] Empty blob for:`,t),null;const s=i.type||"image/jpeg",a=r.publicId.split("/").pop()||r.id;return{id:r.id||r.publicId,imageBlob:i,thumbnailBlob:i,fileName:a,dateAdded:Date.now()+e,note:r.note??"",metadata:{width:0,height:0,size:i.size,type:s}}}catch(n){return console.error(`[PhotoLibrary] [${e}] Fetch failed for ${t}:`,n),null}}async function qg(r,e,t){const n=new Array(r.length);let i=0;const s=Array.from({length:Math.min(e,r.length)},async()=>{for(;;){const a=i++;if(a>=r.length)break;n[a]=await t(r[a],a)}});return await Promise.all(s),n}class Yg{constructor(e,t){this.tag=t}photos=new Map;orderedIds=[];photoUrls=new Map;cubeArrangement=[];listeners=new Set;onDisposeIdsCallback;setTextureDisposeHandler(e){this.onDisposeIdsCallback=e}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(const e of this.listeners)e()}async init(){const e=performance.now();this.photos.clear(),this.orderedIds=[],this.photoUrls.clear();try{const n=await Vg(this.tag),i=n.map(a=>Gg(a.publicId,Wg)),s=await qg(n,Hg,async(a,o)=>Xg(a,o,i[o]));for(let a=0;a<n.length;a++){const o=s[a];o&&(this.photos.set(o.id,o),this.orderedIds.push(o.id),this.photoUrls.set(o.id,i[a]))}}catch(n){console.error("[PhotoLibrary] Failed to load photos from Cloudinary tag:",n)}this.cubeArrangement=ao(this.orderedIds);const t=((performance.now()-e)/1e3).toFixed(2);console.log(`[PhotoLibrary] init() completed in ${t}s:`,{loadedCount:this.photos.size,arrangementLength:this.cubeArrangement.length})}getAllPhotos(){const e=[];for(let t=this.orderedIds.length-1;t>=0;t--){const n=this.photos.get(this.orderedIds[t]);n&&e.push(n)}return e}getPhotoCount(){return this.photos.size}getPhoto(e){return this.photos.get(e)}getCubeArrangement(){return this.cubeArrangement.slice()}getThumbnailUrl(e){return this.photoUrls.get(e)??null}createFullPreviewUrl(e){return this.photoUrls.get(e)??null}async addPhotos(e){if(e.length===0)return{replacedStarters:[]};for(const t of e)this.photos.set(t.id,t),this.orderedIds.push(t.id),t.imageBlob&&this.photoUrls.set(t.id,URL.createObjectURL(t.imageBlob));return this.cubeArrangement=ao(this.orderedIds,this.cubeArrangement),this.emit(),{replacedStarters:[]}}async updateNote(e,t){const n=this.photos.get(e);n&&(n.note=t,this.emit())}async deletePhotos(e){e.length!==0&&(this.removeLocalRecords(e),this.cubeArrangement=ao(this.orderedIds,this.cubeArrangement),this.emit())}async deleteAllPhotos(){const e=this.orderedIds.slice();this.removeLocalRecords(e),this.cubeArrangement=[],this.emit()}async reshuffleCubeArrangement(){return this.cubeArrangement=ao(this.orderedIds,this.cubeArrangement),this.cubeArrangement.slice()}async getStorageStats(){let e=0;for(const t of this.photos.values())e+=t.metadata.size||t.imageBlob.size||0;return{photoCount:this.photos.size,totalBytes:e,quotaBytes:void 0}}removeLocalRecords(e){const t=new Set(e);for(const n of e){this.photos.delete(n);const i=this.photoUrls.get(n);i&&i.startsWith("blob:")&&URL.revokeObjectURL(i),this.photoUrls.delete(n)}this.orderedIds=this.orderedIds.filter(n=>!t.has(n)),this.onDisposeIdsCallback&&e.length>0&&this.onDisposeIdsCallback(e)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lu="170",Kg=0,Zh=1,$g=2,Id=1,jg=2,Li=3,_r=0,In=1,Oi=2,fr=0,ws=1,Jh=2,Qh=3,ef=4,Zg=5,zr=100,Jg=101,Qg=102,e_=103,t_=104,n_=200,i_=201,r_=202,s_=203,Rc=204,Pc=205,a_=206,o_=207,l_=208,c_=209,u_=210,h_=211,f_=212,d_=213,p_=214,Dc=0,Lc=1,Ic=2,Ds=3,Uc=4,Oc=5,Nc=6,Fc=7,Ud=0,m_=1,g_=2,dr=0,__=1,v_=2,y_=3,Od=4,x_=5,M_=6,S_=7,Nd=300,Ls=301,Is=302,Bc=303,kc=304,nl=306,zc=1e3,Hr=1001,Gc=1002,mi=1003,b_=1004,oo=1005,di=1006,zl=1007,or=1008,ki=1009,Fd=1010,Bd=1011,Ma=1012,Iu=1013,$r=1014,Ni=1015,Oa=1016,Uu=1017,Ou=1018,Us=1020,kd=35902,zd=1021,Gd=1022,pi=1023,Vd=1024,Hd=1025,Ts=1026,Os=1027,Wd=1028,Nu=1029,Xd=1030,Fu=1031,Bu=1033,Uo=33776,Oo=33777,No=33778,Fo=33779,Vc=35840,Hc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Kc=37496,$c=37808,jc=37809,Zc=37810,Jc=37811,Qc=37812,eu=37813,tu=37814,nu=37815,iu=37816,ru=37817,su=37818,au=37819,ou=37820,lu=37821,Bo=36492,cu=36494,uu=36495,qd=36283,hu=36284,fu=36285,du=36286,E_=3200,w_=3201,Yd=0,T_=1,ar="",An="srgb",Vs="srgb-linear",il="linear",Ft="srgb",ss=7680,tf=519,A_=512,C_=513,R_=514,Kd=515,P_=516,D_=517,L_=518,I_=519,nf=35044,rf="300 es",Fi=2e3,Wo=2001;class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sf=1234567;const pa=Math.PI/180,Sa=180/Math.PI;function Jr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function un(r,e,t){return Math.max(e,Math.min(t,r))}function ku(r,e){return(r%e+e)%e}function U_(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function O_(r,e,t){return r!==e?(t-r)/(e-r):0}function ma(r,e,t){return(1-t)*r+t*e}function N_(r,e,t,n){return ma(r,e,1-Math.exp(-t*n))}function F_(r,e=1){return e-Math.abs(ku(r,e*2)-e)}function B_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function k_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function z_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function G_(r,e){return r+Math.random()*(e-r)}function V_(r){return r*(.5-Math.random())}function H_(r){r!==void 0&&(sf=r);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W_(r){return r*pa}function X_(r){return r*Sa}function q_(r){return(r&r-1)===0&&r!==0}function Y_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function K_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $_(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+n)/2),f=a((e+n)/2),p=s((e-n)/2),m=a((e-n)/2),g=s((n-e)/2),S=a((n-e)/2);switch(i){case"XYX":r.set(o*f,l*p,l*m,o*h);break;case"YZY":r.set(l*m,o*f,l*p,o*h);break;case"ZXZ":r.set(l*p,l*m,o*f,o*h);break;case"XZX":r.set(o*f,l*S,l*g,o*h);break;case"YXY":r.set(l*g,o*f,l*S,o*h);break;case"ZYZ":r.set(l*S,l*g,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function wn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const xi={DEG2RAD:pa,RAD2DEG:Sa,generateUUID:Jr,clamp:un,euclideanModulo:ku,mapLinear:U_,inverseLerp:O_,lerp:ma,damp:N_,pingpong:F_,smoothstep:B_,smootherstep:k_,randInt:z_,randFloat:G_,randFloatSpread:V_,seededRandom:H_,degToRad:W_,radToDeg:X_,isPowerOfTwo:q_,ceilPowerOfTwo:Y_,floorPowerOfTwo:K_,setQuaternionFromProperEuler:$_,normalize:wn,denormalize:xs};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,n,i,s,a,o,l,h){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,h)}set(e,t,n,i,s,a,o,l,h){const f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],f=n[4],p=n[7],m=n[2],g=n[5],S=n[8],x=i[0],_=i[3],v=i[6],P=i[1],T=i[4],E=i[7],F=i[2],N=i[5],L=i[8];return s[0]=a*x+o*P+l*F,s[3]=a*_+o*T+l*N,s[6]=a*v+o*E+l*L,s[1]=h*x+f*P+p*F,s[4]=h*_+f*T+p*N,s[7]=h*v+f*E+p*L,s[2]=m*x+g*P+S*F,s[5]=m*_+g*T+S*N,s[8]=m*v+g*E+S*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-n*s*f+n*o*l+i*s*h-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],p=f*a-o*h,m=o*l-f*s,g=h*s-a*l,S=t*p+n*m+i*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/S;return e[0]=p*x,e[1]=(i*h-f*n)*x,e[2]=(o*n-i*a)*x,e[3]=m*x,e[4]=(f*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=g*x,e[7]=(n*l-h*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-i*h,i*l,-i*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gl=new yt;function $d(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Xo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function j_(){const r=Xo("canvas");return r.style.display="block",r}const af={};function ua(r){r in af||(af[r]=!0,console.warn(r))}function Z_(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function J_(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Q_(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ut={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ft&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ft&&(r.r=As(r.r),r.g=As(r.g),r.b=As(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?il:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function As(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const of=[.64,.33,.3,.6,.15,.06],lf=[.2126,.7152,.0722],cf=[.3127,.329],uf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ut.define({[Vs]:{primaries:of,whitePoint:cf,transfer:il,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:lf,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:of,whitePoint:cf,transfer:Ft,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:lf,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});let as;class ev{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Xo("canvas")),as.width=e.width,as.height=e.height;const n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Bi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tv=0;class jd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Vl(i[a].image)):s.push(Vl(i[a]))}else s=Vl(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ev.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nv=0;class Cn extends Hs{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,n=Hr,i=Hr,s=di,a=or,o=pi,l=ki,h=Cn.DEFAULT_ANISOTROPY,f=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Jr(),this.name="",this.source=new jd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zc:e.x=e.x-Math.floor(e.x);break;case Hr:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zc:e.y=e.y-Math.floor(e.y);break;case Hr:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Nd;Cn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,i=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,h=l[0],f=l[4],p=l[8],m=l[1],g=l[5],S=l[9],x=l[2],_=l[6],v=l[10];if(Math.abs(f-m)<.01&&Math.abs(p-x)<.01&&Math.abs(S-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(S+_)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(h+1)/2,E=(g+1)/2,F=(v+1)/2,N=(f+m)/4,L=(p+x)/4,k=(S+_)/4;return T>E&&T>F?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=N/n,s=L/n):E>F?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=N/i,s=k/i):F<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(F),n=L/s,i=k/s),this.set(n,i,s,t),this}let P=Math.sqrt((_-S)*(_-S)+(p-x)*(p-x)+(m-f)*(m-f));return Math.abs(P)<.001&&(P=1),this.x=(_-S)/P,this.y=(p-x)/P,this.z=(m-f)/P,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iv extends Hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jr extends iv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Zd extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mi,this.minFilter=mi,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rv extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mi,this.minFilter=mi,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],h=n[i+1],f=n[i+2],p=n[i+3];const m=s[a+0],g=s[a+1],S=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=g,e[t+2]=S,e[t+3]=x;return}if(p!==x||l!==m||h!==g||f!==S){let _=1-o;const v=l*m+h*g+f*S+p*x,P=v>=0?1:-1,T=1-v*v;if(T>Number.EPSILON){const F=Math.sqrt(T),N=Math.atan2(F,v*P);_=Math.sin(_*N)/F,o=Math.sin(o*N)/F}const E=o*P;if(l=l*_+m*E,h=h*_+g*E,f=f*_+S*E,p=p*_+x*E,_===1-o){const F=1/Math.sqrt(l*l+h*h+f*f+p*p);l*=F,h*=F,f*=F,p*=F}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],h=n[i+2],f=n[i+3],p=s[a],m=s[a+1],g=s[a+2],S=s[a+3];return e[t]=o*S+f*p+l*g-h*m,e[t+1]=l*S+f*m+h*p-o*g,e[t+2]=h*S+f*g+o*m-l*p,e[t+3]=f*S-o*p-l*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(i/2),p=o(s/2),m=l(n/2),g=l(i/2),S=l(s/2);switch(a){case"XYZ":this._x=m*f*p+h*g*S,this._y=h*g*p-m*f*S,this._z=h*f*S+m*g*p,this._w=h*f*p-m*g*S;break;case"YXZ":this._x=m*f*p+h*g*S,this._y=h*g*p-m*f*S,this._z=h*f*S-m*g*p,this._w=h*f*p+m*g*S;break;case"ZXY":this._x=m*f*p-h*g*S,this._y=h*g*p+m*f*S,this._z=h*f*S+m*g*p,this._w=h*f*p-m*g*S;break;case"ZYX":this._x=m*f*p-h*g*S,this._y=h*g*p+m*f*S,this._z=h*f*S-m*g*p,this._w=h*f*p+m*g*S;break;case"YZX":this._x=m*f*p+h*g*S,this._y=h*g*p+m*f*S,this._z=h*f*S-m*g*p,this._w=h*f*p-m*g*S;break;case"XZY":this._x=m*f*p-h*g*S,this._y=h*g*p-m*f*S,this._z=h*f*S+m*g*p,this._w=h*f*p+m*g*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],p=t[10],m=n+o+p;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(f-l)*g,this._y=(s-h)*g,this._z=(a-i)*g}else if(n>o&&n>p){const g=2*Math.sqrt(1+n-o-p);this._w=(f-l)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(s+h)/g}else if(o>p){const g=2*Math.sqrt(1+o-n-p);this._w=(s-h)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+p-n-o);this._w=(a-i)/g,this._x=(s+h)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+a*o+i*h-s*l,this._y=i*f+a*l+s*o-n*h,this._z=s*f+a*h+n*l-i*o,this._w=a*f-n*o-i*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const h=Math.sqrt(l),f=Math.atan2(h,o),p=Math.sin((1-t)*f)/h,m=Math.sin(t*f)/h;return this._w=a*p+this._w*m,this._x=n*p+this._x*m,this._y=i*p+this._y*m,this._z=s*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*i-o*n),f=2*(o*t-s*i),p=2*(s*n-a*t);return this.x=t+l*h+a*p-o*f,this.y=n+l*f+o*h-s*p,this.z=i+l*p+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hl=new V,ff=new Kn;class Na{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(s,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),co.subVectors(this.max,ra),os.subVectors(e.a,ra),ls.subVectors(e.b,ra),cs.subVectors(e.c,ra),Ji.subVectors(ls,os),Qi.subVectors(cs,ls),Rr.subVectors(os,cs);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Rr.z,Rr.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Rr.z,0,-Rr.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Rr.y,Rr.x,0];return!Wl(t,os,ls,cs,co)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,os,ls,cs,co))?!1:(uo.crossVectors(Ji,Qi),t=[uo.x,uo.y,uo.z],Wl(t,os,ls,cs,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ai=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,lo=new Na,os=new V,ls=new V,cs=new V,Ji=new V,Qi=new V,Rr=new V,ra=new V,co=new V,uo=new V,Pr=new V;function Wl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Pr.fromArray(r,s);const o=i.x*Math.abs(Pr.x)+i.y*Math.abs(Pr.y)+i.z*Math.abs(Pr.z),l=e.dot(Pr),h=t.dot(Pr),f=n.dot(Pr);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}const sv=new Na,sa=new V,Xl=new V;class zu{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const t=sa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Xl)),this.expandByPoint(sa.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new V,ql=new V,ho=new V,er=new V,Yl=new V,fo=new V,Kl=new V;class Jd{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ql.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),er.copy(this.origin).sub(ql);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=er.dot(this.direction),l=-er.dot(ho),h=er.lengthSq(),f=Math.abs(1-a*a);let p,m,g,S;if(f>0)if(p=a*l-o,m=a*o-l,S=s*f,p>=0)if(m>=-S)if(m<=S){const x=1/f;p*=x,m*=x,g=p*(p+a*m+2*o)+m*(a*p+m+2*l)+h}else m=s,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*l)+h;else m=-s,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*l)+h;else m<=-S?(p=Math.max(0,-(-a*s+o)),m=p>0?-s:Math.min(Math.max(-s,-l),s),g=-p*p+m*(m+2*l)+h):m<=S?(p=0,m=Math.min(Math.max(-s,-l),s),g=m*(m+2*l)+h):(p=Math.max(0,-(a*s+o)),m=p>0?s:Math.min(Math.max(-s,-l),s),g=-p*p+m*(m+2*l)+h);else m=a>0?-s:s,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(ql).addScaledVector(ho,m),g}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const h=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,i=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,i=(e.min.x-m.x)*h),f>=0?(s=(e.min.y-m.y)*f,a=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,a=(e.min.y-m.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,s){Yl.subVectors(t,e),fo.subVectors(n,e),Kl.crossVectors(Yl,fo);let a=this.direction.dot(Kl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;er.subVectors(this.origin,e);const l=o*this.direction.dot(fo.crossVectors(er,fo));if(l<0)return null;const h=o*this.direction.dot(Yl.cross(er));if(h<0||l+h>a)return null;const f=-o*er.dot(Kl);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,n,i,s,a,o,l,h,f,p,m,g,S,x,_){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,h,f,p,m,g,S,x,_)}set(e,t,n,i,s,a,o,l,h,f,p,m,g,S,x,_){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=h,v[6]=f,v[10]=p,v[14]=m,v[3]=g,v[7]=S,v[11]=x,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const m=a*f,g=a*p,S=o*f,x=o*p;t[0]=l*f,t[4]=-l*p,t[8]=h,t[1]=g+S*h,t[5]=m-x*h,t[9]=-o*l,t[2]=x-m*h,t[6]=S+g*h,t[10]=a*l}else if(e.order==="YXZ"){const m=l*f,g=l*p,S=h*f,x=h*p;t[0]=m+x*o,t[4]=S*o-g,t[8]=a*h,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=g*o-S,t[6]=x+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*f,g=l*p,S=h*f,x=h*p;t[0]=m-x*o,t[4]=-a*p,t[8]=S+g*o,t[1]=g+S*o,t[5]=a*f,t[9]=x-m*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*f,g=a*p,S=o*f,x=o*p;t[0]=l*f,t[4]=S*h-g,t[8]=m*h+x,t[1]=l*p,t[5]=x*h+m,t[9]=g*h-S,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,g=a*h,S=o*l,x=o*h;t[0]=l*f,t[4]=x-m*p,t[8]=S*p+g,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=g*p+S,t[10]=m-x*p}else if(e.order==="XZY"){const m=a*l,g=a*h,S=o*l,x=o*h;t[0]=l*f,t[4]=-p,t[8]=h*f,t[1]=m*p+x,t[5]=a*f,t[9]=g*p-S,t[2]=S*p-g,t[6]=o*f,t[10]=x*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(av,e,ov)}lookAt(e,t,n){const i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),tr.crossVectors(n,zn),tr.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),tr.crossVectors(n,zn)),tr.normalize(),po.crossVectors(zn,tr),i[0]=tr.x,i[4]=po.x,i[8]=zn.x,i[1]=tr.y,i[5]=po.y,i[9]=zn.y,i[2]=tr.z,i[6]=po.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],f=n[1],p=n[5],m=n[9],g=n[13],S=n[2],x=n[6],_=n[10],v=n[14],P=n[3],T=n[7],E=n[11],F=n[15],N=i[0],L=i[4],k=i[8],C=i[12],w=i[1],z=i[5],ie=i[9],$=i[13],re=i[2],le=i[6],te=i[10],ue=i[14],J=i[3],Ae=i[7],Le=i[11],We=i[15];return s[0]=a*N+o*w+l*re+h*J,s[4]=a*L+o*z+l*le+h*Ae,s[8]=a*k+o*ie+l*te+h*Le,s[12]=a*C+o*$+l*ue+h*We,s[1]=f*N+p*w+m*re+g*J,s[5]=f*L+p*z+m*le+g*Ae,s[9]=f*k+p*ie+m*te+g*Le,s[13]=f*C+p*$+m*ue+g*We,s[2]=S*N+x*w+_*re+v*J,s[6]=S*L+x*z+_*le+v*Ae,s[10]=S*k+x*ie+_*te+v*Le,s[14]=S*C+x*$+_*ue+v*We,s[3]=P*N+T*w+E*re+F*J,s[7]=P*L+T*z+E*le+F*Ae,s[11]=P*k+T*ie+E*te+F*Le,s[15]=P*C+T*$+E*ue+F*We,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],p=e[6],m=e[10],g=e[14],S=e[3],x=e[7],_=e[11],v=e[15];return S*(+s*l*p-i*h*p-s*o*m+n*h*m+i*o*g-n*l*g)+x*(+t*l*g-t*h*m+s*a*m-i*a*g+i*h*f-s*l*f)+_*(+t*h*p-t*o*g-s*a*p+n*a*g+s*o*f-n*h*f)+v*(-i*o*f-t*l*p+t*o*m+i*a*p-n*a*m+n*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],p=e[9],m=e[10],g=e[11],S=e[12],x=e[13],_=e[14],v=e[15],P=p*_*h-x*m*h+x*l*g-o*_*g-p*l*v+o*m*v,T=S*m*h-f*_*h-S*l*g+a*_*g+f*l*v-a*m*v,E=f*x*h-S*p*h+S*o*g-a*x*g-f*o*v+a*p*v,F=S*p*l-f*x*l-S*o*m+a*x*m+f*o*_-a*p*_,N=t*P+n*T+i*E+s*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/N;return e[0]=P*L,e[1]=(x*m*s-p*_*s-x*i*g+n*_*g+p*i*v-n*m*v)*L,e[2]=(o*_*s-x*l*s+x*i*h-n*_*h-o*i*v+n*l*v)*L,e[3]=(p*l*s-o*m*s-p*i*h+n*m*h+o*i*g-n*l*g)*L,e[4]=T*L,e[5]=(f*_*s-S*m*s+S*i*g-t*_*g-f*i*v+t*m*v)*L,e[6]=(S*l*s-a*_*s-S*i*h+t*_*h+a*i*v-t*l*v)*L,e[7]=(a*m*s-f*l*s+f*i*h-t*m*h-a*i*g+t*l*g)*L,e[8]=E*L,e[9]=(S*p*s-f*x*s-S*n*g+t*x*g+f*n*v-t*p*v)*L,e[10]=(a*x*s-S*o*s+S*n*h-t*x*h-a*n*v+t*o*v)*L,e[11]=(f*o*s-a*p*s-f*n*h+t*p*h+a*n*g-t*o*g)*L,e[12]=F*L,e[13]=(f*x*i-S*p*i+S*n*m-t*x*m-f*n*_+t*p*_)*L,e[14]=(S*o*i-a*x*i-S*n*l+t*x*l+a*n*_-t*o*_)*L,e[15]=(a*p*i-f*o*i+f*n*l-t*p*l-a*n*m+t*o*m)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,f*o+n,f*l-i*a,0,h*l-i*o,f*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,p=o+o,m=s*h,g=s*f,S=s*p,x=a*f,_=a*p,v=o*p,P=l*h,T=l*f,E=l*p,F=n.x,N=n.y,L=n.z;return i[0]=(1-(x+v))*F,i[1]=(g+E)*F,i[2]=(S-T)*F,i[3]=0,i[4]=(g-E)*N,i[5]=(1-(m+v))*N,i[6]=(_+P)*N,i[7]=0,i[8]=(S+T)*L,i[9]=(_-P)*L,i[10]=(1-(m+x))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=us.set(i[0],i[1],i[2]).length();const a=us.set(i[4],i[5],i[6]).length(),o=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ui.copy(this);const h=1/s,f=1/a,p=1/o;return ui.elements[0]*=h,ui.elements[1]*=h,ui.elements[2]*=h,ui.elements[4]*=f,ui.elements[5]*=f,ui.elements[6]*=f,ui.elements[8]*=p,ui.elements[9]*=p,ui.elements[10]*=p,t.setFromRotationMatrix(ui),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Fi){const l=this.elements,h=2*s/(t-e),f=2*s/(n-i),p=(t+e)/(t-e),m=(n+i)/(n-i);let g,S;if(o===Fi)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Wo)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Fi){const l=this.elements,h=1/(t-e),f=1/(n-i),p=1/(a-s),m=(t+e)*h,g=(n+i)*f;let S,x;if(o===Fi)S=(a+s)*p,x=-2*p;else if(o===Wo)S=s*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=x,l[14]=-S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const us=new V,ui=new Ht,av=new V(0,0,0),ov=new V(1,1,1),tr=new V,po=new V,zn=new V,df=new Ht,pf=new Kn;class _i{constructor(e=0,t=0,n=0,i=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],h=i[5],f=i[9],p=i[2],m=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-un(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class Gu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lv=0;const mf=new V,hs=new Kn,Ri=new Ht,mo=new V,aa=new V,cv=new V,uv=new Kn,gf=new V(1,0,0),_f=new V(0,1,0),vf=new V(0,0,1),yf={type:"added"},hv={type:"removed"},fs={type:"childadded",child:null},$l={type:"childremoved",child:null};class xn extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new V,t=new _i,n=new Kn,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new yt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(aa,mo,this.up):Ri.lookAt(mo,aa,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),hs.setFromRotationMatrix(Ri),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hv),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,uv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){const p=l[h];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),p=a(e.shapes),m=a(e.skeletons),g=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=i,n;function a(o){const l=[];for(const h in o){const f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xn.DEFAULT_UP=new V(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new V,Pi=new V,jl=new V,Di=new V,ds=new V,ps=new V,xf=new V,Zl=new V,Jl=new V,Ql=new V,ec=new kt,tc=new kt,nc=new kt;class fi{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hi.subVectors(e,t),i.cross(hi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hi.subVectors(i,t),Pi.subVectors(n,t),jl.subVectors(e,t);const a=hi.dot(hi),o=hi.dot(Pi),l=hi.dot(jl),h=Pi.dot(Pi),f=Pi.dot(jl),p=a*h-o*o;if(p===0)return s.set(0,0,0),null;const m=1/p,g=(h*l-o*f)*m,S=(a*f-o*l)*m;return s.set(1-g-S,S,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,n),nc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ec,s.x),a.addScaledVector(tc,s.y),a.addScaledVector(nc,s.z),a}static isFrontFacing(e,t,n,i){return hi.subVectors(n,t),Pi.subVectors(e,t),hi.cross(Pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),hi.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;ds.subVectors(i,n),ps.subVectors(s,n),Zl.subVectors(e,n);const l=ds.dot(Zl),h=ps.dot(Zl);if(l<=0&&h<=0)return t.copy(n);Jl.subVectors(e,i);const f=ds.dot(Jl),p=ps.dot(Jl);if(f>=0&&p<=f)return t.copy(i);const m=l*p-f*h;if(m<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ds,a);Ql.subVectors(e,s);const g=ds.dot(Ql),S=ps.dot(Ql);if(S>=0&&g<=S)return t.copy(s);const x=g*h-l*S;if(x<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(ps,o);const _=f*S-g*p;if(_<=0&&p-f>=0&&g-S>=0)return xf.subVectors(s,i),o=(p-f)/(p-f+(g-S)),t.copy(i).addScaledVector(xf,o);const v=1/(_+x+m);return a=x*v,o=m*v,t.copy(n).addScaledVector(ds,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},go={h:0,s:0,l:0};function ic(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class At{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=ku(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ic(a,s,e+1/3),this.g=ic(a,s,e),this.b=ic(a,s,e-1/3)}return Ut.toWorkingColorSpace(this,i),this}setStyle(e,t=An){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Ut.fromWorkingColorSpace(vn.copy(this),e),Math.round(un(vn.r*255,0,255))*65536+Math.round(un(vn.g*255,0,255))*256+Math.round(un(vn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(vn.copy(this),t);const n=vn.r,i=vn.g,s=vn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,h;const f=(o+a)/2;if(o===a)l=0,h=0;else{const p=a-o;switch(h=f<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=An){Ut.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,i=vn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(go);const n=ma(nr.h,go.h,t),i=ma(nr.s,go.s,t),s=ma(nr.l,go.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new At;At.NAMES=Qd;let fv=0;class Fa extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Jr(),this.name="",this.blending=ws,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Pc,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==_r&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Pc&&(n.blendDst=this.blendDst),this.blendEquation!==zr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vu extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new V,_o=new Ie;class gi{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}}class ep extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tp extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class si extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}}let dv=0;const ti=new Ht,rc=new xn,ms=new V,Gn=new Na,oa=new Na,cn=new V;class Vi extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?tp:ep)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new si(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Gn.min,oa.min),Gn.expandByPoint(cn),cn.addVectors(Gn.max,oa.max),Gn.expandByPoint(cn)):(Gn.expandByPoint(oa.min),Gn.expandByPoint(oa.max))}Gn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)cn.fromBufferAttribute(o,h),l&&(ms.fromBufferAttribute(e,h),cn.add(ms)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gi(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new V,l[k]=new V;const h=new V,f=new V,p=new V,m=new Ie,g=new Ie,S=new Ie,x=new V,_=new V;function v(k,C,w){h.fromBufferAttribute(n,k),f.fromBufferAttribute(n,C),p.fromBufferAttribute(n,w),m.fromBufferAttribute(s,k),g.fromBufferAttribute(s,C),S.fromBufferAttribute(s,w),f.sub(h),p.sub(h),g.sub(m),S.sub(m);const z=1/(g.x*S.y-S.x*g.y);isFinite(z)&&(x.copy(f).multiplyScalar(S.y).addScaledVector(p,-g.y).multiplyScalar(z),_.copy(p).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(z),o[k].add(x),o[C].add(x),o[w].add(x),l[k].add(_),l[C].add(_),l[w].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let k=0,C=P.length;k<C;++k){const w=P[k],z=w.start,ie=w.count;for(let $=z,re=z+ie;$<re;$+=3)v(e.getX($+0),e.getX($+1),e.getX($+2))}const T=new V,E=new V,F=new V,N=new V;function L(k){F.fromBufferAttribute(i,k),N.copy(F);const C=o[k];T.copy(C),T.sub(F.multiplyScalar(F.dot(C))).normalize(),E.crossVectors(N,C);const z=E.dot(l[k])<0?-1:1;a.setXYZW(k,T.x,T.y,T.z,z)}for(let k=0,C=P.length;k<C;++k){const w=P[k],z=w.start,ie=w.count;for(let $=z,re=z+ie;$<re;$+=3)L(e.getX($+0)),L(e.getX($+1)),L(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);const i=new V,s=new V,a=new V,o=new V,l=new V,h=new V,f=new V,p=new V;if(e)for(let m=0,g=e.count;m<g;m+=3){const S=e.getX(m+0),x=e.getX(m+1),_=e.getX(m+2);i.fromBufferAttribute(t,S),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),f.subVectors(a,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),o.add(f),l.add(f),h.add(f),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),f.subVectors(a,s),p.subVectors(i,s),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){const h=o.array,f=o.itemSize,p=o.normalized,m=new h.constructor(l.length*f);let g=0,S=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?g=l[x]*o.data.stride+o.offset:g=l[x]*f;for(let v=0;v<f;v++)m[S++]=h[g++]}return new gi(m,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vi,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=e(l,n);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let f=0,p=h.length;f<p;f++){const m=h[f],g=e(m,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],f=[];for(let p=0,m=h.length;p<m;p++){const g=h[p];f.push(g.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const h in i){const f=i[h];this.setAttribute(h,f.clone(t))}const s=e.morphAttributes;for(const h in s){const f=[],p=s[h];for(let m=0,g=p.length;m<g;m++)f.push(p[m].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,f=a.length;h<f;h++){const p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mf=new Ht,Dr=new Jd,vo=new zu,Sf=new V,yo=new V,xo=new V,Mo=new V,sc=new V,So=new V,bf=new V,bo=new V;class Xn extends xn{constructor(e=new Vi,t=new Vu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){So.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const f=o[l],p=s[l];f!==0&&(sc.fromBufferAttribute(p,e),a?So.addScaledVector(sc,f):So.addScaledVector(sc.sub(t),f))}t.add(So)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),Dr.copy(e.ray).recast(e.near),!(vo.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(vo,Sf)===null||Dr.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(Mf.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,m=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,x=m.length;S<x;S++){const _=m[S],v=a[_.materialIndex],P=Math.max(_.start,g.start),T=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let E=P,F=T;E<F;E+=3){const N=o.getX(E),L=o.getX(E+1),k=o.getX(E+2);i=Eo(this,v,e,n,h,f,p,N,L,k),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const S=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let _=S,v=x;_<v;_+=3){const P=o.getX(_),T=o.getX(_+1),E=o.getX(_+2);i=Eo(this,a,e,n,h,f,p,P,T,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let S=0,x=m.length;S<x;S++){const _=m[S],v=a[_.materialIndex],P=Math.max(_.start,g.start),T=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let E=P,F=T;E<F;E+=3){const N=E,L=E+1,k=E+2;i=Eo(this,v,e,n,h,f,p,N,L,k),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const S=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let _=S,v=x;_<v;_+=3){const P=_,T=_+1,E=_+2;i=Eo(this,a,e,n,h,f,p,P,T,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}}function pv(r,e,t,n,i,s,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===_r,o),l===null)return null;bo.copy(o),bo.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(bo);return h<t.near||h>t.far?null:{distance:h,point:bo.clone(),object:r}}function Eo(r,e,t,n,i,s,a,o,l,h){r.getVertexPosition(o,yo),r.getVertexPosition(l,xo),r.getVertexPosition(h,Mo);const f=pv(r,e,t,n,yo,xo,Mo,bf);if(f){const p=new V;fi.getBarycoord(bf,yo,xo,Mo,p),i&&(f.uv=fi.getInterpolatedAttribute(i,o,l,h,p,new Ie)),s&&(f.uv1=fi.getInterpolatedAttribute(s,o,l,h,p,new Ie)),a&&(f.normal=fi.getInterpolatedAttribute(a,o,l,h,p,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const m={a:o,b:l,c:h,normal:new V,materialIndex:0};fi.getNormal(yo,xo,Mo,m.normal),f.face=m,f.barycoord=p}return f}class Ws extends Vi{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],f=[],p=[];let m=0,g=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,i,a,2),S("x","z","y",1,-1,e,n,-t,i,a,3),S("x","y","z",1,-1,e,t,n,i,s,4),S("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new si(h,3)),this.setAttribute("normal",new si(f,3)),this.setAttribute("uv",new si(p,2));function S(x,_,v,P,T,E,F,N,L,k,C){const w=E/L,z=F/k,ie=E/2,$=F/2,re=N/2,le=L+1,te=k+1;let ue=0,J=0;const Ae=new V;for(let Le=0;Le<te;Le++){const We=Le*z-$;for(let ot=0;ot<le;ot++){const Et=ot*w-ie;Ae[x]=Et*P,Ae[_]=We*T,Ae[v]=re,h.push(Ae.x,Ae.y,Ae.z),Ae[x]=0,Ae[_]=0,Ae[v]=N>0?1:-1,f.push(Ae.x,Ae.y,Ae.z),p.push(ot/L),p.push(1-Le/k),ue+=1}}for(let Le=0;Le<k;Le++)for(let We=0;We<L;We++){const ot=m+We+le*Le,Et=m+We+le*(Le+1),he=m+(We+1)+le*(Le+1),Se=m+(We+1)+le*Le;l.push(ot,Et,Se),l.push(Et,he,Se),J+=6}o.addGroup(g,J,C),g+=J,m+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ns(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Tn(r){const e={};for(let t=0;t<r.length;t++){const n=Ns(r[t]);for(const i in n)e[i]=n[i]}return e}function mv(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function np(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const gv={clone:Ns,merge:Tn};var _v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_v,this.fragmentShader=vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ip extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new V,Ef=new Ie,wf=new Ie;class Hn extends ip{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,wf),t.subVectors(wf,Ef)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const gs=-90,_s=1;class yv extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Hn(gs,_s,e,t);i.layers=this.layers,this.add(i);const s=new Hn(gs,_s,e,t);s.layers=this.layers,this.add(s);const a=new Hn(gs,_s,e,t);a.layers=this.layers,this.add(a);const o=new Hn(gs,_s,e,t);o.layers=this.layers,this.add(o);const l=new Hn(gs,_s,e,t);l.layers=this.layers,this.add(l);const h=new Hn(gs,_s,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,f]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(p,m,g),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}}class rp extends Cn{constructor(e,t,n,i,s,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:Ls,super(e,t,n,i,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xv extends jr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new rp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ws(5,5,5),s=new vr({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:fr});s.uniforms.tEquirect.value=t;const a=new Xn(i,s),o=t.minFilter;return t.minFilter===or&&(t.minFilter=di),new yv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const ac=new V,Mv=new V,Sv=new yt;class sr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ac.subVectors(n,t).cross(Mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sv.getNormalMatrix(e),i=this.coplanarPoint(ac).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new zu,wo=new V;class Hu{constructor(e=new sr,t=new sr,n=new sr,i=new sr,s=new sr,a=new sr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],h=i[4],f=i[5],p=i[6],m=i[7],g=i[8],S=i[9],x=i[10],_=i[11],v=i[12],P=i[13],T=i[14],E=i[15];if(n[0].setComponents(l-s,m-h,_-g,E-v).normalize(),n[1].setComponents(l+s,m+h,_+g,E+v).normalize(),n[2].setComponents(l+a,m+f,_+S,E+P).normalize(),n[3].setComponents(l-a,m-f,_-S,E-P).normalize(),n[4].setComponents(l-o,m-p,_-x,E-T).normalize(),t===Fi)n[5].setComponents(l+o,m+p,_+x,E+T).normalize();else if(t===Wo)n[5].setComponents(o,p,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(wo.x=i.normal.x>0?e.max.x:e.min.x,wo.y=i.normal.y>0?e.max.y:e.min.y,wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function bv(r){const e=new WeakMap;function t(o,l){const h=o.array,f=o.usage,p=h.byteLength,m=r.createBuffer();r.bindBuffer(l,m),r.bufferData(l,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?g=r.HALF_FLOAT:g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,h){const f=l.array,p=l.updateRanges;if(r.bindBuffer(h,o),p.length===0)r.bufferSubData(h,0,f);else{p.sort((g,S)=>g.start-S.start);let m=0;for(let g=1;g<p.length;g++){const S=p[m],x=p[g];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++m,p[m]=x)}p.length=m+1;for(let g=0,S=p.length;g<S;g++){const x=p[g];r.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:s,update:a}}class rl extends Vi{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),h=o+1,f=l+1,p=e/o,m=t/l,g=[],S=[],x=[],_=[];for(let v=0;v<f;v++){const P=v*m-a;for(let T=0;T<h;T++){const E=T*p-s;S.push(E,-P,0),x.push(0,0,1),_.push(T/o),_.push(1-v/l)}}for(let v=0;v<l;v++)for(let P=0;P<o;P++){const T=P+h*v,E=P+h*(v+1),F=P+1+h*(v+1),N=P+1+h*v;g.push(T,E,N),g.push(E,F,N)}this.setIndex(g),this.setAttribute("position",new si(S,3)),this.setAttribute("normal",new si(x,3)),this.setAttribute("uv",new si(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pv=`#ifdef USE_AOMAP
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
#endif`,Dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fv=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,Kv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,b0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,By=`uniform vec3 diffuse;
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
}`,ky=`#define LAMBERT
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
}`,zy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define PHONG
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
}`,qy=`#define PHONG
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
}`,Yy=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,jy=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Ev,alphahash_pars_fragment:wv,alphamap_fragment:Tv,alphamap_pars_fragment:Av,alphatest_fragment:Cv,alphatest_pars_fragment:Rv,aomap_fragment:Pv,aomap_pars_fragment:Dv,batching_pars_vertex:Lv,batching_vertex:Iv,begin_vertex:Uv,beginnormal_vertex:Ov,bsdfs:Nv,iridescence_fragment:Fv,bumpmap_pars_fragment:Bv,clipping_planes_fragment:kv,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Gv,clipping_planes_vertex:Vv,color_fragment:Hv,color_pars_fragment:Wv,color_pars_vertex:Xv,color_vertex:qv,common:Yv,cube_uv_reflection_fragment:Kv,defaultnormal_vertex:$v,displacementmap_pars_vertex:jv,displacementmap_vertex:Zv,emissivemap_fragment:Jv,emissivemap_pars_fragment:Qv,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:r0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:g0,envmap_vertex:a0,fog_vertex:o0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:u0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:_0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:x0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:b0,lights_fragment_maps:E0,lights_fragment_end:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:R0,map_fragment:P0,map_pars_fragment:D0,map_particle_fragment:L0,map_particle_pars_fragment:I0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:O0,morphinstance_vertex:N0,morphcolor_vertex:F0,morphnormal_vertex:B0,morphtarget_pars_vertex:k0,morphtarget_vertex:z0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:H0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:j0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:Q0,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ay,shadowmap_vertex:oy,shadowmask_pars_fragment:ly,skinbase_vertex:cy,skinning_pars_vertex:uy,skinning_vertex:hy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:_y,transmission_pars_fragment:vy,uv_pars_fragment:yy,uv_pars_vertex:xy,uv_vertex:My,worldpos_vertex:Sy,background_vert:by,background_frag:Ey,backgroundCube_vert:wy,backgroundCube_frag:Ty,cube_vert:Ay,cube_frag:Cy,depth_vert:Ry,depth_frag:Py,distanceRGBA_vert:Dy,distanceRGBA_frag:Ly,equirect_vert:Iy,equirect_frag:Uy,linedashed_vert:Oy,linedashed_frag:Ny,meshbasic_vert:Fy,meshbasic_frag:By,meshlambert_vert:ky,meshlambert_frag:zy,meshmatcap_vert:Gy,meshmatcap_frag:Vy,meshnormal_vert:Hy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:Ky,meshtoon_vert:$y,meshtoon_frag:jy,points_vert:Zy,points_frag:Jy,shadow_vert:Qy,shadow_frag:ex,sprite_vert:tx,sprite_frag:nx},ze={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},yi={basic:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new At(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Tn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Tn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new At(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Tn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Tn([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Tn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Tn([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Tn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Tn([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Tn([ze.common,ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Tn([ze.lights,ze.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};yi.physical={uniforms:Tn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const To={r:0,b:0,g:0},Ir=new _i,ix=new Ht;function rx(r,e,t,n,i,s,a){const o=new At(0);let l=s===!0?0:1,h,f,p=null,m=0,g=null;function S(P){let T=P.isScene===!0?P.background:null;return T&&T.isTexture&&(T=(P.backgroundBlurriness>0?t:e).get(T)),T}function x(P){let T=!1;const E=S(P);E===null?v(o,l):E&&E.isColor&&(v(E,1),T=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(P,T){const E=S(T);E&&(E.isCubeTexture||E.mapping===nl)?(f===void 0&&(f=new Xn(new Ws(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:Ns(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(F,N,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ir.copy(T.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(Ir)),f.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Ft,(p!==E||m!==E.version||g!==r.toneMapping)&&(f.material.needsUpdate=!0,p=E,m=E.version,g=r.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Xn(new rl(2,2),new vr({name:"BackgroundMaterial",uniforms:Ns(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(p!==E||m!==E.version||g!==r.toneMapping)&&(h.material.needsUpdate=!0,p=E,m=E.version,g=r.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function v(P,T){P.getRGB(To,np(r)),n.buffers.color.setClear(To.r,To.g,To.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(P,T=1){o.set(P),l=T,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,v(o,l)},render:x,addToRenderList:_}}function sx(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=m(null);let s=i,a=!1;function o(w,z,ie,$,re){let le=!1;const te=p($,ie,z);s!==te&&(s=te,h(s.object)),le=g(w,$,ie,re),le&&S(w,$,ie,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,E(w,z,ie,$),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return r.createVertexArray()}function h(w){return r.bindVertexArray(w)}function f(w){return r.deleteVertexArray(w)}function p(w,z,ie){const $=ie.wireframe===!0;let re=n[w.id];re===void 0&&(re={},n[w.id]=re);let le=re[z.id];le===void 0&&(le={},re[z.id]=le);let te=le[$];return te===void 0&&(te=m(l()),le[$]=te),te}function m(w){const z=[],ie=[],$=[];for(let re=0;re<t;re++)z[re]=0,ie[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ie,attributeDivisors:$,object:w,attributes:{},index:null}}function g(w,z,ie,$){const re=s.attributes,le=z.attributes;let te=0;const ue=ie.getAttributes();for(const J in ue)if(ue[J].location>=0){const Le=re[J];let We=le[J];if(We===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(We=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(We=w.instanceColor)),Le===void 0||Le.attribute!==We||We&&Le.data!==We.data)return!0;te++}return s.attributesNum!==te||s.index!==$}function S(w,z,ie,$){const re={},le=z.attributes;let te=0;const ue=ie.getAttributes();for(const J in ue)if(ue[J].location>=0){let Le=le[J];Le===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor));const We={};We.attribute=Le,Le&&Le.data&&(We.data=Le.data),re[J]=We,te++}s.attributes=re,s.attributesNum=te,s.index=$}function x(){const w=s.newAttributes;for(let z=0,ie=w.length;z<ie;z++)w[z]=0}function _(w){v(w,0)}function v(w,z){const ie=s.newAttributes,$=s.enabledAttributes,re=s.attributeDivisors;ie[w]=1,$[w]===0&&(r.enableVertexAttribArray(w),$[w]=1),re[w]!==z&&(r.vertexAttribDivisor(w,z),re[w]=z)}function P(){const w=s.newAttributes,z=s.enabledAttributes;for(let ie=0,$=z.length;ie<$;ie++)z[ie]!==w[ie]&&(r.disableVertexAttribArray(ie),z[ie]=0)}function T(w,z,ie,$,re,le,te){te===!0?r.vertexAttribIPointer(w,z,ie,re,le):r.vertexAttribPointer(w,z,ie,$,re,le)}function E(w,z,ie,$){x();const re=$.attributes,le=ie.getAttributes(),te=z.defaultAttributeValues;for(const ue in le){const J=le[ue];if(J.location>=0){let Ae=re[ue];if(Ae===void 0&&(ue==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),ue==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor)),Ae!==void 0){const Le=Ae.normalized,We=Ae.itemSize,ot=e.get(Ae);if(ot===void 0)continue;const Et=ot.buffer,he=ot.type,Se=ot.bytesPerElement,Ke=he===r.INT||he===r.UNSIGNED_INT||Ae.gpuType===Iu;if(Ae.isInterleavedBufferAttribute){const Ce=Ae.data,rt=Ce.stride,mt=Ae.offset;if(Ce.isInstancedInterleavedBuffer){for(let ut=0;ut<J.locationSize;ut++)v(J.location+ut,Ce.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ut=0;ut<J.locationSize;ut++)_(J.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Et);for(let ut=0;ut<J.locationSize;ut++)T(J.location+ut,We/J.locationSize,he,Le,rt*Se,(mt+We/J.locationSize*ut)*Se,Ke)}else{if(Ae.isInstancedBufferAttribute){for(let Ce=0;Ce<J.locationSize;Ce++)v(J.location+Ce,Ae.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ce=0;Ce<J.locationSize;Ce++)_(J.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,Et);for(let Ce=0;Ce<J.locationSize;Ce++)T(J.location+Ce,We/J.locationSize,he,Le,We*Se,We/J.locationSize*Ce*Se,Ke)}}else if(te!==void 0){const Le=te[ue];if(Le!==void 0)switch(Le.length){case 2:r.vertexAttrib2fv(J.location,Le);break;case 3:r.vertexAttrib3fv(J.location,Le);break;case 4:r.vertexAttrib4fv(J.location,Le);break;default:r.vertexAttrib1fv(J.location,Le)}}}}P()}function F(){k();for(const w in n){const z=n[w];for(const ie in z){const $=z[ie];for(const re in $)f($[re].object),delete $[re];delete z[ie]}delete n[w]}}function N(w){if(n[w.id]===void 0)return;const z=n[w.id];for(const ie in z){const $=z[ie];for(const re in $)f($[re].object),delete $[re];delete z[ie]}delete n[w.id]}function L(w){for(const z in n){const ie=n[z];if(ie[w.id]===void 0)continue;const $=ie[w.id];for(const re in $)f($[re].object),delete $[re];delete ie[w.id]}}function k(){C(),a=!0,s!==i&&(s=i,h(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:_,disableUnusedAttributes:P}}function ax(r,e,t){let n;function i(h){n=h}function s(h,f){r.drawArrays(n,h,f),t.update(f,n,1)}function a(h,f,p){p!==0&&(r.drawArraysInstanced(n,h,f,p),t.update(f,n,p))}function o(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,p);let g=0;for(let S=0;S<p;S++)g+=f[S];t.update(g,n,1)}function l(h,f,p,m){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let S=0;S<h.length;S++)a(h[S],f[S],m[S]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,f,0,m,0,p);let S=0;for(let x=0;x<p;x++)S+=f[x]*m[x];t.update(S,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ox(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(L){return!(L!==pi&&n.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const k=L===Oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ki&&n.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ni&&!k)}function l(L){if(L==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);const p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),F=S>0,N=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:g,maxVertexTextures:S,maxTextureSize:x,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:P,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:F,maxSamples:N}}function lx(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new sr,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const g=p.length!==0||m||n!==0||i;return i=m,n=p.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){t=f(p,m,0)},this.setState=function(p,m,g){const S=p.clippingPlanes,x=p.clipIntersection,_=p.clipShadows,v=r.get(p);if(!i||S===null||S.length===0||s&&!_)s?f(null):h();else{const P=s?0:n,T=P*4;let E=v.clippingState||null;l.value=E,E=f(S,m,T,g);for(let F=0;F!==T;++F)E[F]=t[F];v.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=P}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,m,g,S){const x=p!==null?p.length:0;let _=null;if(x!==0){if(_=l.value,S!==!0||_===null){const v=g+x*4,P=m.matrixWorldInverse;o.getNormalMatrix(P),(_===null||_.length<v)&&(_=new Float32Array(v));for(let T=0,E=g;T!==x;++T,E+=4)a.copy(p[T]).applyMatrix4(P,o),a.normal.toArray(_,E),_[E+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}function cx(r){let e=new WeakMap;function t(a,o){return o===Bc?a.mapping=Ls:o===kc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bc||o===kc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new xv(l.height);return h.fromEquirectangularTexture(r,a),e.set(a,h),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class ap extends ip{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ms=4,Tf=[.125,.215,.35,.446,.526,.582],Gr=20,oc=new ap,Af=new At;let lc=null,cc=0,uc=0,hc=!1;const Fr=(1+Math.sqrt(5))/2,vs=1/Fr,Cf=[new V(-Fr,vs,0),new V(Fr,vs,0),new V(-vs,0,Fr),new V(vs,0,Fr),new V(0,Fr,-vs),new V(0,Fr,vs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class Rf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,uc),this._renderer.xr.enabled=hc,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Oa,format:pi,colorSpace:Vs,depthBuffer:!1},i=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ux(s)),this._blurMaterial=hx(s,e,t)}return i}_compileMaterial(e){const t=new Xn(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,i){const o=new Hn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(Af),f.toneMapping=dr,f.autoClear=!1;const g=new Vu({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),S=new Xn(new Ws,g);let x=!1;const _=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,x=!0):(g.color.copy(Af),x=!0);for(let v=0;v<6;v++){const P=v%3;P===0?(o.up.set(0,l[v],0),o.lookAt(h[v],0,0)):P===1?(o.up.set(0,0,l[v]),o.lookAt(0,h[v],0)):(o.up.set(0,l[v],0),o.lookAt(0,0,h[v]));const T=this._cubeSize;Ao(i,P*T,v>2?T:0,T,T),f.setRenderTarget(i),x&&f.render(S,o),f.render(e,o)}S.geometry.dispose(),S.material.dispose(),f.toneMapping=m,f.autoClear=p,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ls||e.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Xn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ao(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cf[(i-s-1)%Cf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,p=new Xn(this._lodPlanes[i],h),m=h.uniforms,g=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Gr-1),x=s/S,_=isFinite(s)?1+Math.floor(f*x):Gr;_>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Gr}`);const v=[];let P=0;for(let L=0;L<Gr;++L){const k=L/x,C=Math.exp(-k*k/2);v.push(C),L===0?P+=C:L<_&&(P+=2*C)}for(let L=0;L<v.length;L++)v[L]=v[L]/P;m.envMap.value=e.texture,m.samples.value=_,m.weights.value=v,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:T}=this;m.dTheta.value=S,m.mipInt.value=T-n;const E=this._sizeLods[i],F=3*E*(i>T-Ms?i-T+Ms:0),N=4*(this._cubeSize-E);Ao(t,F,N,3*E,2*E),l.setRenderTarget(t),l.render(p,oc)}}function ux(r){const e=[],t=[],n=[];let i=r;const s=r-Ms+1+Tf.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-Ms?l=Tf[a-r+Ms-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),f=-h,p=1+h,m=[f,f,p,f,p,p,f,f,p,p,f,p],g=6,S=6,x=3,_=2,v=1,P=new Float32Array(x*S*g),T=new Float32Array(_*S*g),E=new Float32Array(v*S*g);for(let N=0;N<g;N++){const L=N%3*2/3-1,k=N>2?0:-1,C=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];P.set(C,x*S*N),T.set(m,_*S*N);const w=[N,N,N,N,N,N];E.set(w,v*S*N)}const F=new Vi;F.setAttribute("position",new gi(P,x)),F.setAttribute("uv",new gi(T,_)),F.setAttribute("faceIndex",new gi(E,v)),e.push(F),i>Ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(r,e,t){const n=new jr(r,e,t);return n.texture.mapping=nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function hx(r,e,t){const n=new Float32Array(Gr),i=new V(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Df(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Lf(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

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
	`}function fx(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Bc||l===kc,f=l===Ls||l===Is;if(h||f){let p=e.get(o);const m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new Rf(r)),p=h?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{const g=o.image;return h&&g&&g.height>0||f&&g&&i(g)?(t===null&&(t=new Rf(r)),p=h?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function i(o){let l=0;const h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){const l=o.target;l.removeEventListener("dispose",s);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function dx(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ua("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function px(r,e,t,n){const i={},s=new WeakMap;function a(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const S in m.attributes)e.remove(m.attributes[S]);for(const S in m.morphAttributes){const x=m.morphAttributes[S];for(let _=0,v=x.length;_<v;_++)e.remove(x[_])}m.removeEventListener("dispose",a),delete i[m.id];const g=s.get(m);g&&(e.remove(g),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,t.memory.geometries++),m}function l(p){const m=p.attributes;for(const S in m)e.update(m[S],r.ARRAY_BUFFER);const g=p.morphAttributes;for(const S in g){const x=g[S];for(let _=0,v=x.length;_<v;_++)e.update(x[_],r.ARRAY_BUFFER)}}function h(p){const m=[],g=p.index,S=p.attributes.position;let x=0;if(g!==null){const P=g.array;x=g.version;for(let T=0,E=P.length;T<E;T+=3){const F=P[T+0],N=P[T+1],L=P[T+2];m.push(F,N,N,L,L,F)}}else if(S!==void 0){const P=S.array;x=S.version;for(let T=0,E=P.length/3-1;T<E;T+=3){const F=T+0,N=T+1,L=T+2;m.push(F,N,N,L,L,F)}}else return;const _=new($d(m)?tp:ep)(m,1);_.version=x;const v=s.get(p);v&&e.remove(v),s.set(p,_)}function f(p){const m=s.get(p);if(m){const g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function mx(r,e,t){let n;function i(m){n=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,g){r.drawElements(n,g,s,m*a),t.update(g,n,1)}function h(m,g,S){S!==0&&(r.drawElementsInstanced(n,g,s,m*a,S),t.update(g,n,S))}function f(m,g,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,m,0,S);let _=0;for(let v=0;v<S;v++)_+=g[v];t.update(_,n,1)}function p(m,g,S,x){if(S===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<m.length;v++)h(m[v]/a,g[v],x[v]);else{_.multiDrawElementsInstancedWEBGL(n,g,0,s,m,0,x,0,S);let v=0;for(let P=0;P<S;P++)v+=g[P]*x[P];t.update(v,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function gx(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function _x(r,e,t){const n=new WeakMap,i=new kt;function s(a,o,l){const h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0;let m=n.get(o);if(m===void 0||m.count!==p){let w=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var g=w;m!==void 0&&m.texture.dispose();const S=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],P=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;S===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let F=o.attributes.position.count*E,N=1;F>e.maxTextureSize&&(N=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const L=new Float32Array(F*N*4*p),k=new Zd(L,F,N,p);k.type=Ni,k.needsUpdate=!0;const C=E*4;for(let z=0;z<p;z++){const ie=v[z],$=P[z],re=T[z],le=F*N*4*z;for(let te=0;te<ie.count;te++){const ue=te*C;S===!0&&(i.fromBufferAttribute(ie,te),L[le+ue+0]=i.x,L[le+ue+1]=i.y,L[le+ue+2]=i.z,L[le+ue+3]=0),x===!0&&(i.fromBufferAttribute($,te),L[le+ue+4]=i.x,L[le+ue+5]=i.y,L[le+ue+6]=i.z,L[le+ue+7]=0),_===!0&&(i.fromBufferAttribute(re,te),L[le+ue+8]=i.x,L[le+ue+9]=i.y,L[le+ue+10]=i.z,L[le+ue+11]=re.itemSize===4?i.w:1)}}m={count:p,texture:k,size:new Ie(F,N)},n.set(o,m),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let S=0;for(let _=0;_<h.length;_++)S+=h[_];const x=o.morphTargetsRelative?1:1-S;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:s}}function vx(r,e,t,n){let i=new WeakMap;function s(l){const h=n.render.frame,f=l.geometry,p=e.get(l,f);if(i.get(p)!==h&&(e.update(p),i.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const m=l.skeleton;i.get(m)!==h&&(m.update(),i.set(m,h))}return p}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}class op extends Cn{constructor(e,t,n,i,s,a,o,l,h,f=Ts){if(f!==Ts&&f!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ts&&(n=$r),n===void 0&&f===Os&&(n=Us),super(null,i,s,a,o,l,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mi,this.minFilter=l!==void 0?l:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const lp=new Cn,If=new op(1,1),cp=new Zd,up=new rv,hp=new rp,Uf=[],Of=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Bf=new Float32Array(4);function Xs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Uf[i];if(s===void 0&&(s=new Float32Array(i),Uf[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function an(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function sl(r,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function yx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function xx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function Mx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function Sx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function bx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Bf.set(n),r.uniformMatrix2fv(this.addr,!1,Bf),on(t,n)}}function Ex(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Ff.set(n),r.uniformMatrix3fv(this.addr,!1,Ff),on(t,n)}}function wx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Nf.set(n),r.uniformMatrix4fv(this.addr,!1,Nf),on(t,n)}}function Tx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ax(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function Cx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function Rx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function Px(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Dx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function Lx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function Ix(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function Ux(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(If.compareFunction=Kd,s=If):s=lp,t.setTexture2D(e||s,i)}function Ox(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||up,i)}function Nx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||hp,i)}function Fx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||cp,i)}function Bx(r){switch(r){case 5126:return yx;case 35664:return xx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return Ex;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Cx;case 35669:case 35673:return Rx;case 5125:return Px;case 36294:return Dx;case 36295:return Lx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function kx(r,e){r.uniform1fv(this.addr,e)}function zx(r,e){const t=Xs(e,this.size,2);r.uniform2fv(this.addr,t)}function Gx(r,e){const t=Xs(e,this.size,3);r.uniform3fv(this.addr,t)}function Vx(r,e){const t=Xs(e,this.size,4);r.uniform4fv(this.addr,t)}function Hx(r,e){const t=Xs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Wx(r,e){const t=Xs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Xx(r,e){const t=Xs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qx(r,e){r.uniform1iv(this.addr,e)}function Yx(r,e){r.uniform2iv(this.addr,e)}function Kx(r,e){r.uniform3iv(this.addr,e)}function $x(r,e){r.uniform4iv(this.addr,e)}function jx(r,e){r.uniform1uiv(this.addr,e)}function Zx(r,e){r.uniform2uiv(this.addr,e)}function Jx(r,e){r.uniform3uiv(this.addr,e)}function Qx(r,e){r.uniform4uiv(this.addr,e)}function eM(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||lp,s[a])}function tM(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||up,s[a])}function nM(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||hp,s[a])}function iM(r,e,t){const n=this.cache,i=e.length,s=sl(t,i);an(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||cp,s[a])}function rM(r){switch(r){case 5126:return kx;case 35664:return zx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Kx;case 35669:case 35673:return $x;case 5125:return jx;case 36294:return Zx;case 36295:return Jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}class sM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}}class aM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rM(t.type)}}class oM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const fc=/(\w+)(\])?(\[|\.)?/g;function kf(r,e){r.seq.push(e),r.map[e.id]=e}function lM(r,e,t){const n=r.name,i=n.length;for(fc.lastIndex=0;;){const s=fc.exec(n),a=fc.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){kf(t,h===void 0?new sM(o,r,e):new aM(o,r,e));break}else{let p=t.map[o];p===void 0&&(p=new oM(o),kf(t,p)),t=p}}}class ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);lM(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function zf(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const cM=37297;let uM=0;function hM(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gf=new yt;function fM(r){Ut._getMatrix(Gf,Ut.workingColorSpace,r);const e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(r)){case il:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Vf(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+hM(r.getShaderSource(e),a)}else return i}function dM(r,e){const t=fM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pM(r,e){let t;switch(e){case __:t="Linear";break;case v_:t="Reinhard";break;case y_:t="Cineon";break;case Od:t="ACESFilmic";break;case M_:t="AgX";break;case S_:t="Neutral";break;case x_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Co=new V;function mM(){Ut.getLuminanceCoefficients(Co);const r=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function _M(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vM(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ha(r){return r!==""}function Hf(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(r){return r.replace(yM,MM)}const xM=new Map;function MM(r,e){let t=xt[e];if(t===void 0){const n=xM.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}const SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(r){return r.replace(SM,bM)}function bM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qf(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function EM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===jg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function wM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ls:case Is:e="ENVMAP_TYPE_CUBE";break;case nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function AM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ud:e="ENVMAP_BLENDING_MULTIPLY";break;case m_:e="ENVMAP_BLENDING_MIX";break;case g_:e="ENVMAP_BLENDING_ADD";break}return e}function CM(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function RM(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=EM(t),h=wM(t),f=TM(t),p=AM(t),m=CM(t),g=gM(t),S=_M(s),x=i.createProgram();let _,v,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(ha).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(ha).join(`
`),v.length>0&&(v+=`
`)):(_=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),v=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?xt.tonemapping_pars_fragment:"",t.toneMapping!==dr?pM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,dM("linearToOutputTexel",t.outputColorSpace),mM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=pu(a),a=Hf(a,t),a=Wf(a,t),o=pu(o),o=Hf(o,t),o=Wf(o,t),a=Xf(a),o=Xf(o),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const T=P+_+a,E=P+v+o,F=zf(i,i.VERTEX_SHADER,T),N=zf(i,i.FRAGMENT_SHADER,E);i.attachShader(x,F),i.attachShader(x,N),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function L(z){if(r.debug.checkShaderErrors){const ie=i.getProgramInfoLog(x).trim(),$=i.getShaderInfoLog(F).trim(),re=i.getShaderInfoLog(N).trim();let le=!0,te=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,F,N);else{const ue=Vf(i,F,"vertex"),J=Vf(i,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ie+`
`+ue+`
`+J)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):($===""||re==="")&&(te=!1);te&&(z.diagnostics={runnable:le,programLog:ie,vertexShader:{log:$,prefix:_},fragmentShader:{log:re,prefix:v}})}i.deleteShader(F),i.deleteShader(N),k=new ko(i,x),C=vM(i,x)}let k;this.getUniforms=function(){return k===void 0&&L(this),k};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,cM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=N,this}let PM=0;class DM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new LM(e),t.set(e,n)),n}}class LM{constructor(e){this.id=PM++,this.code=e,this.usedTimes=0}}function IM(r,e,t,n,i,s,a){const o=new Gu,l=new DM,h=new Set,f=[],p=i.logarithmicDepthBuffer,m=i.vertexTextures;let g=i.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(C){return h.add(C),C===0?"uv":`uv${C}`}function _(C,w,z,ie,$){const re=ie.fog,le=$.geometry,te=C.isMeshStandardMaterial?ie.environment:null,ue=(C.isMeshStandardMaterial?t:e).get(C.envMap||te),J=ue&&ue.mapping===nl?ue.image.height:null,Ae=S[C.type];C.precision!==null&&(g=i.getMaxPrecision(C.precision),g!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",g,"instead."));const Le=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,We=Le!==void 0?Le.length:0;let ot=0;le.morphAttributes.position!==void 0&&(ot=1),le.morphAttributes.normal!==void 0&&(ot=2),le.morphAttributes.color!==void 0&&(ot=3);let Et,he,Se,Ke;if(Ae){const Lt=yi[Ae];Et=Lt.vertexShader,he=Lt.fragmentShader}else Et=C.vertexShader,he=C.fragmentShader,l.update(C),Se=l.getVertexShaderID(C),Ke=l.getFragmentShaderID(C);const Ce=r.getRenderTarget(),rt=r.state.buffers.depth.getReversed(),mt=$.isInstancedMesh===!0,ut=$.isBatchedMesh===!0,wt=!!C.map,ye=!!C.matcap,we=!!ue,B=!!C.aoMap,Ze=!!C.lightMap,be=!!C.bumpMap,Xe=!!C.normalMap,Pe=!!C.displacementMap,xe=!!C.emissiveMap,qe=!!C.metalnessMap,O=!!C.roughnessMap,R=C.anisotropy>0,W=C.clearcoat>0,de=C.dispersion>0,Me=C.iridescence>0,fe=C.sheen>0,Je=C.transmission>0,ke=R&&!!C.anisotropyMap,Ye=W&&!!C.clearcoatMap,St=W&&!!C.clearcoatNormalMap,Te=W&&!!C.clearcoatRoughnessMap,Ge=Me&&!!C.iridescenceMap,lt=Me&&!!C.iridescenceThicknessMap,ct=fe&&!!C.sheenColorMap,$e=fe&&!!C.sheenRoughnessMap,bt=!!C.specularMap,vt=!!C.specularColorMap,Nt=!!C.specularIntensityMap,H=Je&&!!C.transmissionMap,Ve=Je&&!!C.thicknessMap,ae=!!C.gradientMap,_e=!!C.alphaMap,He=C.alphaTest>0,Fe=!!C.alphaHash,_t=!!C.extensions;let zt=dr;C.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(zt=r.toneMapping);const Wt={shaderID:Ae,shaderType:C.type,shaderName:C.name,vertexShader:Et,fragmentShader:he,defines:C.defines,customVertexShaderID:Se,customFragmentShaderID:Ke,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:g,batching:ut,batchingColor:ut&&$._colorsTexture!==null,instancing:mt,instancingColor:mt&&$.instanceColor!==null,instancingMorph:mt&&$.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Ce===null?r.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Vs,alphaToCoverage:!!C.alphaToCoverage,map:wt,matcap:ye,envMap:we,envMapMode:we&&ue.mapping,envMapCubeUVHeight:J,aoMap:B,lightMap:Ze,bumpMap:be,normalMap:Xe,displacementMap:m&&Pe,emissiveMap:xe,normalMapObjectSpace:Xe&&C.normalMapType===T_,normalMapTangentSpace:Xe&&C.normalMapType===Yd,metalnessMap:qe,roughnessMap:O,anisotropy:R,anisotropyMap:ke,clearcoat:W,clearcoatMap:Ye,clearcoatNormalMap:St,clearcoatRoughnessMap:Te,dispersion:de,iridescence:Me,iridescenceMap:Ge,iridescenceThicknessMap:lt,sheen:fe,sheenColorMap:ct,sheenRoughnessMap:$e,specularMap:bt,specularColorMap:vt,specularIntensityMap:Nt,transmission:Je,transmissionMap:H,thicknessMap:Ve,gradientMap:ae,opaque:C.transparent===!1&&C.blending===ws&&C.alphaToCoverage===!1,alphaMap:_e,alphaTest:He,alphaHash:Fe,combine:C.combine,mapUv:wt&&x(C.map.channel),aoMapUv:B&&x(C.aoMap.channel),lightMapUv:Ze&&x(C.lightMap.channel),bumpMapUv:be&&x(C.bumpMap.channel),normalMapUv:Xe&&x(C.normalMap.channel),displacementMapUv:Pe&&x(C.displacementMap.channel),emissiveMapUv:xe&&x(C.emissiveMap.channel),metalnessMapUv:qe&&x(C.metalnessMap.channel),roughnessMapUv:O&&x(C.roughnessMap.channel),anisotropyMapUv:ke&&x(C.anisotropyMap.channel),clearcoatMapUv:Ye&&x(C.clearcoatMap.channel),clearcoatNormalMapUv:St&&x(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&x(C.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(C.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(C.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(C.sheenRoughnessMap.channel),specularMapUv:bt&&x(C.specularMap.channel),specularColorMapUv:vt&&x(C.specularColorMap.channel),specularIntensityMapUv:Nt&&x(C.specularIntensityMap.channel),transmissionMapUv:H&&x(C.transmissionMap.channel),thicknessMapUv:Ve&&x(C.thicknessMap.channel),alphaMapUv:_e&&x(C.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Xe||R),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!le.attributes.uv&&(wt||_e),fog:!!re,useFog:C.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:rt,skinning:$.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:zt,decodeVideoTexture:wt&&C.map.isVideoTexture===!0&&Ut.getTransfer(C.map.colorSpace)===Ft,decodeVideoTextureEmissive:xe&&C.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(C.emissiveMap.colorSpace)===Ft,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Oi,flipSided:C.side===In,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:_t&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&C.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Wt.vertexUv1s=h.has(1),Wt.vertexUv2s=h.has(2),Wt.vertexUv3s=h.has(3),h.clear(),Wt}function v(C){const w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(const z in C.defines)w.push(z),w.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(P(w,C),T(w,C),w.push(r.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function P(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function T(C,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),C.push(o.mask)}function E(C){const w=S[C.type];let z;if(w){const ie=yi[w];z=gv.clone(ie.uniforms)}else z=C.uniforms;return z}function F(C,w){let z;for(let ie=0,$=f.length;ie<$;ie++){const re=f[ie];if(re.cacheKey===w){z=re,++z.usedTimes;break}}return z===void 0&&(z=new RM(r,w,C,s),f.push(z)),z}function N(C){if(--C.usedTimes===0){const w=f.indexOf(C);f[w]=f[f.length-1],f.pop(),C.destroy()}}function L(C){l.remove(C)}function k(){l.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:E,acquireProgram:F,releaseProgram:N,releaseShaderCache:L,programs:f,dispose:k}}function UM(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function OM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Kf(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(p,m,g,S,x,_){let v=r[e];return v===void 0?(v={id:p.id,object:p,geometry:m,material:g,groupOrder:S,renderOrder:p.renderOrder,z:x,group:_},r[e]=v):(v.id=p.id,v.object=p,v.geometry=m,v.material=g,v.groupOrder=S,v.renderOrder=p.renderOrder,v.z=x,v.group=_),e++,v}function o(p,m,g,S,x,_){const v=a(p,m,g,S,x,_);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):t.push(v)}function l(p,m,g,S,x,_){const v=a(p,m,g,S,x,_);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function h(p,m){t.length>1&&t.sort(p||OM),n.length>1&&n.sort(m||Yf),i.length>1&&i.sort(m||Yf)}function f(){for(let p=e,m=r.length;p<m;p++){const g=r[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:h}}function NM(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Kf,r.set(n,[a])):i>=s.length?(a=new Kf,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function FM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new At};break;case"SpotLight":t={position:new V,direction:new V,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new V,halfWidth:new V,halfHeight:new V};break}return r[e.id]=t,t}}}function BM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let kM=0;function zM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function GM(r){const e=new FM,t=BM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new V);const i=new V,s=new Ht,a=new Ht;function o(h){let f=0,p=0,m=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let g=0,S=0,x=0,_=0,v=0,P=0,T=0,E=0,F=0,N=0,L=0;h.sort(zM);for(let C=0,w=h.length;C<w;C++){const z=h[C],ie=z.color,$=z.intensity,re=z.distance,le=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=ie.r*$,p+=ie.g*$,m+=ie.b*$;else if(z.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(z.sh.coefficients[te],$);L++}else if(z.isDirectionalLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ue=z.shadow,J=t.get(z);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=le,n.directionalShadowMatrix[g]=z.shadow.matrix,P++}n.directional[g]=te,g++}else if(z.isSpotLight){const te=e.get(z);te.position.setFromMatrixPosition(z.matrixWorld),te.color.copy(ie).multiplyScalar($),te.distance=re,te.coneCos=Math.cos(z.angle),te.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),te.decay=z.decay,n.spot[x]=te;const ue=z.shadow;if(z.map&&(n.spotLightMap[F]=z.map,F++,ue.updateMatrices(z),z.castShadow&&N++),n.spotLightMatrix[x]=ue.matrix,z.castShadow){const J=t.get(z);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=le,E++}x++}else if(z.isRectAreaLight){const te=e.get(z);te.color.copy(ie).multiplyScalar($),te.halfWidth.set(z.width*.5,0,0),te.halfHeight.set(0,z.height*.5,0),n.rectArea[_]=te,_++}else if(z.isPointLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),te.distance=z.distance,te.decay=z.decay,z.castShadow){const ue=z.shadow,J=t.get(z);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,J.shadowCameraNear=ue.camera.near,J.shadowCameraFar=ue.camera.far,n.pointShadow[S]=J,n.pointShadowMap[S]=le,n.pointShadowMatrix[S]=z.shadow.matrix,T++}n.point[S]=te,S++}else if(z.isHemisphereLight){const te=e.get(z);te.skyColor.copy(z.color).multiplyScalar($),te.groundColor.copy(z.groundColor).multiplyScalar($),n.hemi[v]=te,v++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;const k=n.hash;(k.directionalLength!==g||k.pointLength!==S||k.spotLength!==x||k.rectAreaLength!==_||k.hemiLength!==v||k.numDirectionalShadows!==P||k.numPointShadows!==T||k.numSpotShadows!==E||k.numSpotMaps!==F||k.numLightProbes!==L)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=S,n.hemi.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+F-N,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,k.directionalLength=g,k.pointLength=S,k.spotLength=x,k.rectAreaLength=_,k.hemiLength=v,k.numDirectionalShadows=P,k.numPointShadows=T,k.numSpotShadows=E,k.numSpotMaps=F,k.numLightProbes=L,n.version=kM++)}function l(h,f){let p=0,m=0,g=0,S=0,x=0;const _=f.matrixWorldInverse;for(let v=0,P=h.length;v<P;v++){const T=h[v];if(T.isDirectionalLight){const E=n.directional[p];E.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),p++}else if(T.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),g++}else if(T.isRectAreaLight){const E=n.rectArea[S];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(_),a.identity(),s.copy(T.matrixWorld),s.premultiply(_),a.extractRotation(s),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){const E=n.point[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(_),m++}else if(T.isHemisphereLight){const E=n.hemi[x];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function $f(r){const e=new GM(r),t=[],n=[];function i(f){h.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function VM(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new $f(r),e.set(i,[o])):s>=a.length?(o=new $f(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class HM extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=E_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WM extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`;function YM(r,e,t){let n=new Hu;const i=new Ie,s=new Ie,a=new kt,o=new HM({depthPacking:w_}),l=new WM,h={},f=t.maxTextureSize,p={[_r]:In,[In]:_r,[Oi]:Oi},m=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const S=new Vi;S.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xn(S,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Id;let v=this.type;this.render=function(N,L,k){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;const C=r.getRenderTarget(),w=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),ie=r.state;ie.setBlending(fr),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const $=v!==Li&&this.type===Li,re=v===Li&&this.type!==Li;for(let le=0,te=N.length;le<te;le++){const ue=N[le],J=ue.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);const Ae=J.getFrameExtents();if(i.multiply(Ae),s.copy(J.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/Ae.x),i.x=s.x*Ae.x,J.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/Ae.y),i.y=s.y*Ae.y,J.mapSize.y=s.y)),J.map===null||$===!0||re===!0){const We=this.type!==Li?{minFilter:mi,magFilter:mi}:{};J.map!==null&&J.map.dispose(),J.map=new jr(i.x,i.y,We),J.map.texture.name=ue.name+".shadowMap",J.camera.updateProjectionMatrix()}r.setRenderTarget(J.map),r.clear();const Le=J.getViewportCount();for(let We=0;We<Le;We++){const ot=J.getViewport(We);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),ie.viewport(a),J.updateMatrices(ue,We),n=J.getFrustum(),E(L,k,J.camera,ue,this.type)}J.isPointLightShadow!==!0&&this.type===Li&&P(J,k),J.needsUpdate=!1}v=this.type,_.needsUpdate=!1,r.setRenderTarget(C,w,z)};function P(N,L){const k=e.update(x);m.defines.VSM_SAMPLES!==N.blurSamples&&(m.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new jr(i.x,i.y)),m.uniforms.shadow_pass.value=N.map.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(L,null,k,m,x,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value=N.mapSize,g.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(L,null,k,g,x,null)}function T(N,L,k,C){let w=null;const z=k.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(z!==void 0)w=z;else if(w=k.isPointLight===!0?l:o,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const ie=w.uuid,$=L.uuid;let re=h[ie];re===void 0&&(re={},h[ie]=re);let le=re[$];le===void 0&&(le=w.clone(),re[$]=le,L.addEventListener("dispose",F)),w=le}if(w.visible=L.visible,w.wireframe=L.wireframe,C===Li?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:p[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ie=r.properties.get(w);ie.light=k}return w}function E(N,L,k,C,w){if(N.visible===!1)return;if(N.layers.test(L.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&w===Li)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,N.matrixWorld);const $=e.update(N),re=N.material;if(Array.isArray(re)){const le=$.groups;for(let te=0,ue=le.length;te<ue;te++){const J=le[te],Ae=re[J.materialIndex];if(Ae&&Ae.visible){const Le=T(N,Ae,C,w);N.onBeforeShadow(r,N,L,k,$,Le,J),r.renderBufferDirect(k,null,$,Le,N,J),N.onAfterShadow(r,N,L,k,$,Le,J)}}}else if(re.visible){const le=T(N,re,C,w);N.onBeforeShadow(r,N,L,k,$,le,null),r.renderBufferDirect(k,null,$,le,N,null),N.onAfterShadow(r,N,L,k,$,le,null)}}const ie=N.children;for(let $=0,re=ie.length;$<re;$++)E(ie[$],L,k,C,w)}function F(N){N.target.removeEventListener("dispose",F);for(const k in h){const C=h[k],w=N.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}const KM={[Dc]:Lc,[Ic]:Nc,[Uc]:Fc,[Ds]:Oc,[Lc]:Dc,[Nc]:Ic,[Fc]:Uc,[Oc]:Ds};function $M(r,e){function t(){let H=!1;const Ve=new kt;let ae=null;const _e=new kt(0,0,0,0);return{setMask:function(He){ae!==He&&!H&&(r.colorMask(He,He,He,He),ae=He)},setLocked:function(He){H=He},setClear:function(He,Fe,_t,zt,Wt){Wt===!0&&(He*=zt,Fe*=zt,_t*=zt),Ve.set(He,Fe,_t,zt),_e.equals(Ve)===!1&&(r.clearColor(He,Fe,_t,zt),_e.copy(Ve))},reset:function(){H=!1,ae=null,_e.set(-1,0,0,0)}}}function n(){let H=!1,Ve=!1,ae=null,_e=null,He=null;return{setReversed:function(Fe){if(Ve!==Fe){const _t=e.get("EXT_clip_control");Ve?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT);const zt=He;He=null,this.setClear(zt)}Ve=Fe},getReversed:function(){return Ve},setTest:function(Fe){Fe?Ce(r.DEPTH_TEST):rt(r.DEPTH_TEST)},setMask:function(Fe){ae!==Fe&&!H&&(r.depthMask(Fe),ae=Fe)},setFunc:function(Fe){if(Ve&&(Fe=KM[Fe]),_e!==Fe){switch(Fe){case Dc:r.depthFunc(r.NEVER);break;case Lc:r.depthFunc(r.ALWAYS);break;case Ic:r.depthFunc(r.LESS);break;case Ds:r.depthFunc(r.LEQUAL);break;case Uc:r.depthFunc(r.EQUAL);break;case Oc:r.depthFunc(r.GEQUAL);break;case Nc:r.depthFunc(r.GREATER);break;case Fc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=Fe}},setLocked:function(Fe){H=Fe},setClear:function(Fe){He!==Fe&&(Ve&&(Fe=1-Fe),r.clearDepth(Fe),He=Fe)},reset:function(){H=!1,ae=null,_e=null,He=null,Ve=!1}}}function i(){let H=!1,Ve=null,ae=null,_e=null,He=null,Fe=null,_t=null,zt=null,Wt=null;return{setTest:function(Lt){H||(Lt?Ce(r.STENCIL_TEST):rt(r.STENCIL_TEST))},setMask:function(Lt){Ve!==Lt&&!H&&(r.stencilMask(Lt),Ve=Lt)},setFunc:function(Lt,Sn,nn){(ae!==Lt||_e!==Sn||He!==nn)&&(r.stencilFunc(Lt,Sn,nn),ae=Lt,_e=Sn,He=nn)},setOp:function(Lt,Sn,nn){(Fe!==Lt||_t!==Sn||zt!==nn)&&(r.stencilOp(Lt,Sn,nn),Fe=Lt,_t=Sn,zt=nn)},setLocked:function(Lt){H=Lt},setClear:function(Lt){Wt!==Lt&&(r.clearStencil(Lt),Wt=Lt)},reset:function(){H=!1,Ve=null,ae=null,_e=null,He=null,Fe=null,_t=null,zt=null,Wt=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let f={},p={},m=new WeakMap,g=[],S=null,x=!1,_=null,v=null,P=null,T=null,E=null,F=null,N=null,L=new At(0,0,0),k=0,C=!1,w=null,z=null,ie=null,$=null,re=null;const le=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,ue=0;const J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(J)[1]),te=ue>=1):J.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),te=ue>=2);let Ae=null,Le={};const We=r.getParameter(r.SCISSOR_BOX),ot=r.getParameter(r.VIEWPORT),Et=new kt().fromArray(We),he=new kt().fromArray(ot);function Se(H,Ve,ae,_e){const He=new Uint8Array(4),Fe=r.createTexture();r.bindTexture(H,Fe),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _t=0;_t<ae;_t++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(Ve,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,He):r.texImage2D(Ve+_t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,He);return Fe}const Ke={};Ke[r.TEXTURE_2D]=Se(r.TEXTURE_2D,r.TEXTURE_2D,1),Ke[r.TEXTURE_CUBE_MAP]=Se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[r.TEXTURE_2D_ARRAY]=Se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ke[r.TEXTURE_3D]=Se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(r.DEPTH_TEST),a.setFunc(Ds),be(!1),Xe(Zh),Ce(r.CULL_FACE),B(fr);function Ce(H){f[H]!==!0&&(r.enable(H),f[H]=!0)}function rt(H){f[H]!==!1&&(r.disable(H),f[H]=!1)}function mt(H,Ve){return p[H]!==Ve?(r.bindFramebuffer(H,Ve),p[H]=Ve,H===r.DRAW_FRAMEBUFFER&&(p[r.FRAMEBUFFER]=Ve),H===r.FRAMEBUFFER&&(p[r.DRAW_FRAMEBUFFER]=Ve),!0):!1}function ut(H,Ve){let ae=g,_e=!1;if(H){ae=m.get(Ve),ae===void 0&&(ae=[],m.set(Ve,ae));const He=H.textures;if(ae.length!==He.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let Fe=0,_t=He.length;Fe<_t;Fe++)ae[Fe]=r.COLOR_ATTACHMENT0+Fe;ae.length=He.length,_e=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,_e=!0);_e&&r.drawBuffers(ae)}function wt(H){return S!==H?(r.useProgram(H),S=H,!0):!1}const ye={[zr]:r.FUNC_ADD,[Jg]:r.FUNC_SUBTRACT,[Qg]:r.FUNC_REVERSE_SUBTRACT};ye[e_]=r.MIN,ye[t_]=r.MAX;const we={[n_]:r.ZERO,[i_]:r.ONE,[r_]:r.SRC_COLOR,[Rc]:r.SRC_ALPHA,[u_]:r.SRC_ALPHA_SATURATE,[l_]:r.DST_COLOR,[a_]:r.DST_ALPHA,[s_]:r.ONE_MINUS_SRC_COLOR,[Pc]:r.ONE_MINUS_SRC_ALPHA,[c_]:r.ONE_MINUS_DST_COLOR,[o_]:r.ONE_MINUS_DST_ALPHA,[h_]:r.CONSTANT_COLOR,[f_]:r.ONE_MINUS_CONSTANT_COLOR,[d_]:r.CONSTANT_ALPHA,[p_]:r.ONE_MINUS_CONSTANT_ALPHA};function B(H,Ve,ae,_e,He,Fe,_t,zt,Wt,Lt){if(H===fr){x===!0&&(rt(r.BLEND),x=!1);return}if(x===!1&&(Ce(r.BLEND),x=!0),H!==Zg){if(H!==_||Lt!==C){if((v!==zr||E!==zr)&&(r.blendEquation(r.FUNC_ADD),v=zr,E=zr),Lt)switch(H){case ws:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jh:r.blendFunc(r.ONE,r.ONE);break;case Qh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ef:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jh:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Qh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ef:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,T=null,F=null,N=null,L.set(0,0,0),k=0,_=H,C=Lt}return}He=He||Ve,Fe=Fe||ae,_t=_t||_e,(Ve!==v||He!==E)&&(r.blendEquationSeparate(ye[Ve],ye[He]),v=Ve,E=He),(ae!==P||_e!==T||Fe!==F||_t!==N)&&(r.blendFuncSeparate(we[ae],we[_e],we[Fe],we[_t]),P=ae,T=_e,F=Fe,N=_t),(zt.equals(L)===!1||Wt!==k)&&(r.blendColor(zt.r,zt.g,zt.b,Wt),L.copy(zt),k=Wt),_=H,C=!1}function Ze(H,Ve){H.side===Oi?rt(r.CULL_FACE):Ce(r.CULL_FACE);let ae=H.side===In;Ve&&(ae=!ae),be(ae),H.blending===ws&&H.transparent===!1?B(fr):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);const _e=H.stencilWrite;o.setTest(_e),_e&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ce(r.SAMPLE_ALPHA_TO_COVERAGE):rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function be(H){w!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),w=H)}function Xe(H){H!==Kg?(Ce(r.CULL_FACE),H!==z&&(H===Zh?r.cullFace(r.BACK):H===$g?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):rt(r.CULL_FACE),z=H}function Pe(H){H!==ie&&(te&&r.lineWidth(H),ie=H)}function xe(H,Ve,ae){H?(Ce(r.POLYGON_OFFSET_FILL),($!==Ve||re!==ae)&&(r.polygonOffset(Ve,ae),$=Ve,re=ae)):rt(r.POLYGON_OFFSET_FILL)}function qe(H){H?Ce(r.SCISSOR_TEST):rt(r.SCISSOR_TEST)}function O(H){H===void 0&&(H=r.TEXTURE0+le-1),Ae!==H&&(r.activeTexture(H),Ae=H)}function R(H,Ve,ae){ae===void 0&&(Ae===null?ae=r.TEXTURE0+le-1:ae=Ae);let _e=Le[ae];_e===void 0&&(_e={type:void 0,texture:void 0},Le[ae]=_e),(_e.type!==H||_e.texture!==Ve)&&(Ae!==ae&&(r.activeTexture(ae),Ae=ae),r.bindTexture(H,Ve||Ke[H]),_e.type=H,_e.texture=Ve)}function W(){const H=Le[Ae];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function de(){try{r.compressedTexImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{r.compressedTexImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{r.texSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{r.texSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{r.texStorage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{r.texStorage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{r.texImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{r.texImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(H){Et.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function $e(H){he.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),he.copy(H))}function bt(H,Ve){let ae=h.get(Ve);ae===void 0&&(ae=new WeakMap,h.set(Ve,ae));let _e=ae.get(H);_e===void 0&&(_e=r.getUniformBlockIndex(Ve,H.name),ae.set(H,_e))}function vt(H,Ve){const _e=h.get(Ve).get(H);l.get(Ve)!==_e&&(r.uniformBlockBinding(Ve,_e,H.__bindingPointIndex),l.set(Ve,_e))}function Nt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},Ae=null,Le={},p={},m=new WeakMap,g=[],S=null,x=!1,_=null,v=null,P=null,T=null,E=null,F=null,N=null,L=new At(0,0,0),k=0,C=!1,w=null,z=null,ie=null,$=null,re=null,Et.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ce,disable:rt,bindFramebuffer:mt,drawBuffers:ut,useProgram:wt,setBlending:B,setMaterial:Ze,setFlipSided:be,setCullFace:Xe,setLineWidth:Pe,setPolygonOffset:xe,setScissorTest:qe,activeTexture:O,bindTexture:R,unbindTexture:W,compressedTexImage2D:de,compressedTexImage3D:Me,texImage2D:Ge,texImage3D:lt,updateUBOMapping:bt,uniformBlockBinding:vt,texStorage2D:St,texStorage3D:Te,texSubImage2D:fe,texSubImage3D:Je,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ye,scissor:ct,viewport:$e,reset:Nt}}function jf(r,e,t,n){const i=jM(n);switch(t){case zd:return r*e;case Vd:return r*e;case Hd:return r*e*2;case Wd:return r*e/i.components*i.byteLength;case Nu:return r*e/i.components*i.byteLength;case Xd:return r*e*2/i.components*i.byteLength;case Fu:return r*e*2/i.components*i.byteLength;case Gd:return r*e*3/i.components*i.byteLength;case pi:return r*e*4/i.components*i.byteLength;case Bu:return r*e*4/i.components*i.byteLength;case Uo:case Oo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case No:case Fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Xc:return Math.max(r,16)*Math.max(e,8)/4;case Vc:case Wc:return Math.max(r,8)*Math.max(e,8)/2;case qc:case Yc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Kc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case eu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case tu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case nu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case iu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ru:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case lu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Bo:case cu:case uu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case qd:case hu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case fu:case du:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jM(r){switch(r){case ki:case Fd:return{byteLength:1,components:1};case Ma:case Bd:case Oa:return{byteLength:2,components:1};case Uu:case Ou:return{byteLength:2,components:4};case $r:case Iu:case Ni:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function ZM(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ie,f=new WeakMap;let p;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(O,R){return g?new OffscreenCanvas(O,R):Xo("canvas")}function x(O,R,W){let de=1;const Me=qe(O);if((Me.width>W||Me.height>W)&&(de=W/Math.max(Me.width,Me.height)),de<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const fe=Math.floor(de*Me.width),Je=Math.floor(de*Me.height);p===void 0&&(p=S(fe,Je));const ke=R?S(fe,Je):p;return ke.width=fe,ke.height=Je,ke.getContext("2d").drawImage(O,0,0,fe,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+fe+"x"+Je+")."),ke}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),O;return O}function _(O){return O.generateMipmaps}function v(O){r.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(O,R,W,de,Me=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe=R;if(R===r.RED&&(W===r.FLOAT&&(fe=r.R32F),W===r.HALF_FLOAT&&(fe=r.R16F),W===r.UNSIGNED_BYTE&&(fe=r.R8)),R===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.R8UI),W===r.UNSIGNED_SHORT&&(fe=r.R16UI),W===r.UNSIGNED_INT&&(fe=r.R32UI),W===r.BYTE&&(fe=r.R8I),W===r.SHORT&&(fe=r.R16I),W===r.INT&&(fe=r.R32I)),R===r.RG&&(W===r.FLOAT&&(fe=r.RG32F),W===r.HALF_FLOAT&&(fe=r.RG16F),W===r.UNSIGNED_BYTE&&(fe=r.RG8)),R===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RG8UI),W===r.UNSIGNED_SHORT&&(fe=r.RG16UI),W===r.UNSIGNED_INT&&(fe=r.RG32UI),W===r.BYTE&&(fe=r.RG8I),W===r.SHORT&&(fe=r.RG16I),W===r.INT&&(fe=r.RG32I)),R===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RGB8UI),W===r.UNSIGNED_SHORT&&(fe=r.RGB16UI),W===r.UNSIGNED_INT&&(fe=r.RGB32UI),W===r.BYTE&&(fe=r.RGB8I),W===r.SHORT&&(fe=r.RGB16I),W===r.INT&&(fe=r.RGB32I)),R===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(fe=r.RGBA16UI),W===r.UNSIGNED_INT&&(fe=r.RGBA32UI),W===r.BYTE&&(fe=r.RGBA8I),W===r.SHORT&&(fe=r.RGBA16I),W===r.INT&&(fe=r.RGBA32I)),R===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(fe=r.RGB9_E5),R===r.RGBA){const Je=Me?il:Ut.getTransfer(de);W===r.FLOAT&&(fe=r.RGBA32F),W===r.HALF_FLOAT&&(fe=r.RGBA16F),W===r.UNSIGNED_BYTE&&(fe=Je===Ft?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(fe=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(fe=r.RGB5_A1)}return(fe===r.R16F||fe===r.R32F||fe===r.RG16F||fe===r.RG32F||fe===r.RGBA16F||fe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(O,R){let W;return O?R===null||R===$r||R===Us?W=r.DEPTH24_STENCIL8:R===Ni?W=r.DEPTH32F_STENCIL8:R===Ma&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===$r||R===Us?W=r.DEPTH_COMPONENT24:R===Ni?W=r.DEPTH_COMPONENT32F:R===Ma&&(W=r.DEPTH_COMPONENT16),W}function F(O,R){return _(O)===!0||O.isFramebufferTexture&&O.minFilter!==mi&&O.minFilter!==di?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function N(O){const R=O.target;R.removeEventListener("dispose",N),k(R),R.isVideoTexture&&f.delete(R)}function L(O){const R=O.target;R.removeEventListener("dispose",L),w(R)}function k(O){const R=n.get(O);if(R.__webglInit===void 0)return;const W=O.source,de=m.get(W);if(de){const Me=de[R.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&C(O),Object.keys(de).length===0&&m.delete(W)}n.remove(O)}function C(O){const R=n.get(O);r.deleteTexture(R.__webglTexture);const W=O.source,de=m.get(W);delete de[R.__cacheKey],a.memory.textures--}function w(O){const R=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let Me=0;Me<R.__webglFramebuffer[de].length;Me++)r.deleteFramebuffer(R.__webglFramebuffer[de][Me]);else r.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)r.deleteFramebuffer(R.__webglFramebuffer[de]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const W=O.textures;for(let de=0,Me=W.length;de<Me;de++){const fe=n.get(W[de]);fe.__webglTexture&&(r.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(W[de])}n.remove(O)}let z=0;function ie(){z=0}function $(){const O=z;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),z+=1,O}function re(O){const R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function le(O,R){const W=n.get(O);if(O.isVideoTexture&&Pe(O),O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){const de=O.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(W,O,R);return}}t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+R)}function te(O,R){const W=n.get(O);if(O.version>0&&W.__version!==O.version){he(W,O,R);return}t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+R)}function ue(O,R){const W=n.get(O);if(O.version>0&&W.__version!==O.version){he(W,O,R);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+R)}function J(O,R){const W=n.get(O);if(O.version>0&&W.__version!==O.version){Se(W,O,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+R)}const Ae={[zc]:r.REPEAT,[Hr]:r.CLAMP_TO_EDGE,[Gc]:r.MIRRORED_REPEAT},Le={[mi]:r.NEAREST,[b_]:r.NEAREST_MIPMAP_NEAREST,[oo]:r.NEAREST_MIPMAP_LINEAR,[di]:r.LINEAR,[zl]:r.LINEAR_MIPMAP_NEAREST,[or]:r.LINEAR_MIPMAP_LINEAR},We={[A_]:r.NEVER,[I_]:r.ALWAYS,[C_]:r.LESS,[Kd]:r.LEQUAL,[R_]:r.EQUAL,[L_]:r.GEQUAL,[P_]:r.GREATER,[D_]:r.NOTEQUAL};function ot(O,R){if(R.type===Ni&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===di||R.magFilter===zl||R.magFilter===oo||R.magFilter===or||R.minFilter===di||R.minFilter===zl||R.minFilter===oo||R.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,Ae[R.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,Ae[R.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,Ae[R.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,Le[R.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,Le[R.minFilter]),R.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,We[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===mi||R.minFilter!==oo&&R.minFilter!==or||R.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(O,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Et(O,R){let W=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",N));const de=R.source;let Me=m.get(de);Me===void 0&&(Me={},m.set(de,Me));const fe=re(R);if(fe!==O.__cacheKey){Me[fe]===void 0&&(Me[fe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Me[fe].usedTimes++;const Je=Me[O.__cacheKey];Je!==void 0&&(Me[O.__cacheKey].usedTimes--,Je.usedTimes===0&&C(R)),O.__cacheKey=fe,O.__webglTexture=Me[fe].texture}return W}function he(O,R,W){let de=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(de=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(de=r.TEXTURE_3D);const Me=Et(O,R),fe=R.source;t.bindTexture(de,O.__webglTexture,r.TEXTURE0+W);const Je=n.get(fe);if(fe.version!==Je.__version||Me===!0){t.activeTexture(r.TEXTURE0+W);const ke=Ut.getPrimaries(Ut.workingColorSpace),Ye=R.colorSpace===ar?null:Ut.getPrimaries(R.colorSpace),St=R.colorSpace===ar||ke===Ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Te=x(R.image,!1,i.maxTextureSize);Te=xe(R,Te);const Ge=s.convert(R.format,R.colorSpace),lt=s.convert(R.type);let ct=T(R.internalFormat,Ge,lt,R.colorSpace,R.isVideoTexture);ot(de,R);let $e;const bt=R.mipmaps,vt=R.isVideoTexture!==!0,Nt=Je.__version===void 0||Me===!0,H=fe.dataReady,Ve=F(R,Te);if(R.isDepthTexture)ct=E(R.format===Os,R.type),Nt&&(vt?t.texStorage2D(r.TEXTURE_2D,1,ct,Te.width,Te.height):t.texImage2D(r.TEXTURE_2D,0,ct,Te.width,Te.height,0,Ge,lt,null));else if(R.isDataTexture)if(bt.length>0){vt&&Nt&&t.texStorage2D(r.TEXTURE_2D,Ve,ct,bt[0].width,bt[0].height);for(let ae=0,_e=bt.length;ae<_e;ae++)$e=bt[ae],vt?H&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,$e.width,$e.height,Ge,lt,$e.data):t.texImage2D(r.TEXTURE_2D,ae,ct,$e.width,$e.height,0,Ge,lt,$e.data);R.generateMipmaps=!1}else vt?(Nt&&t.texStorage2D(r.TEXTURE_2D,Ve,ct,Te.width,Te.height),H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te.width,Te.height,Ge,lt,Te.data)):t.texImage2D(r.TEXTURE_2D,0,ct,Te.width,Te.height,0,Ge,lt,Te.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){vt&&Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ve,ct,bt[0].width,bt[0].height,Te.depth);for(let ae=0,_e=bt.length;ae<_e;ae++)if($e=bt[ae],R.format!==pi)if(Ge!==null)if(vt){if(H)if(R.layerUpdates.size>0){const He=jf($e.width,$e.height,R.format,R.type);for(const Fe of R.layerUpdates){const _t=$e.data.subarray(Fe*He/$e.data.BYTES_PER_ELEMENT,(Fe+1)*He/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Fe,$e.width,$e.height,1,Ge,_t)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,$e.width,$e.height,Te.depth,Ge,$e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,ct,$e.width,$e.height,Te.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?H&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,$e.width,$e.height,Te.depth,Ge,lt,$e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,ct,$e.width,$e.height,Te.depth,0,Ge,lt,$e.data)}else{vt&&Nt&&t.texStorage2D(r.TEXTURE_2D,Ve,ct,bt[0].width,bt[0].height);for(let ae=0,_e=bt.length;ae<_e;ae++)$e=bt[ae],R.format!==pi?Ge!==null?vt?H&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,$e.width,$e.height,Ge,$e.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,ct,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?H&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,$e.width,$e.height,Ge,lt,$e.data):t.texImage2D(r.TEXTURE_2D,ae,ct,$e.width,$e.height,0,Ge,lt,$e.data)}else if(R.isDataArrayTexture)if(vt){if(Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ve,ct,Te.width,Te.height,Te.depth),H)if(R.layerUpdates.size>0){const ae=jf(Te.width,Te.height,R.format,R.type);for(const _e of R.layerUpdates){const He=Te.data.subarray(_e*ae/Te.data.BYTES_PER_ELEMENT,(_e+1)*ae/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,Te.width,Te.height,1,Ge,lt,He)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ge,lt,Te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ct,Te.width,Te.height,Te.depth,0,Ge,lt,Te.data);else if(R.isData3DTexture)vt?(Nt&&t.texStorage3D(r.TEXTURE_3D,Ve,ct,Te.width,Te.height,Te.depth),H&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ge,lt,Te.data)):t.texImage3D(r.TEXTURE_3D,0,ct,Te.width,Te.height,Te.depth,0,Ge,lt,Te.data);else if(R.isFramebufferTexture){if(Nt)if(vt)t.texStorage2D(r.TEXTURE_2D,Ve,ct,Te.width,Te.height);else{let ae=Te.width,_e=Te.height;for(let He=0;He<Ve;He++)t.texImage2D(r.TEXTURE_2D,He,ct,ae,_e,0,Ge,lt,null),ae>>=1,_e>>=1}}else if(bt.length>0){if(vt&&Nt){const ae=qe(bt[0]);t.texStorage2D(r.TEXTURE_2D,Ve,ct,ae.width,ae.height)}for(let ae=0,_e=bt.length;ae<_e;ae++)$e=bt[ae],vt?H&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Ge,lt,$e):t.texImage2D(r.TEXTURE_2D,ae,ct,Ge,lt,$e);R.generateMipmaps=!1}else if(vt){if(Nt){const ae=qe(Te);t.texStorage2D(r.TEXTURE_2D,Ve,ct,ae.width,ae.height)}H&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ge,lt,Te)}else t.texImage2D(r.TEXTURE_2D,0,ct,Ge,lt,Te);_(R)&&v(de),Je.__version=fe.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Se(O,R,W){if(R.image.length!==6)return;const de=Et(O,R),Me=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+W);const fe=n.get(Me);if(Me.version!==fe.__version||de===!0){t.activeTexture(r.TEXTURE0+W);const Je=Ut.getPrimaries(Ut.workingColorSpace),ke=R.colorSpace===ar?null:Ut.getPrimaries(R.colorSpace),Ye=R.colorSpace===ar||Je===ke?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);const St=R.isCompressedTexture||R.image[0].isCompressedTexture,Te=R.image[0]&&R.image[0].isDataTexture,Ge=[];for(let _e=0;_e<6;_e++)!St&&!Te?Ge[_e]=x(R.image[_e],!0,i.maxCubemapSize):Ge[_e]=Te?R.image[_e].image:R.image[_e],Ge[_e]=xe(R,Ge[_e]);const lt=Ge[0],ct=s.convert(R.format,R.colorSpace),$e=s.convert(R.type),bt=T(R.internalFormat,ct,$e,R.colorSpace),vt=R.isVideoTexture!==!0,Nt=fe.__version===void 0||de===!0,H=Me.dataReady;let Ve=F(R,lt);ot(r.TEXTURE_CUBE_MAP,R);let ae;if(St){vt&&Nt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ve,bt,lt.width,lt.height);for(let _e=0;_e<6;_e++){ae=Ge[_e].mipmaps;for(let He=0;He<ae.length;He++){const Fe=ae[He];R.format!==pi?ct!==null?vt?H&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,Fe.width,Fe.height,ct,Fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,bt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,Fe.width,Fe.height,ct,$e,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,bt,Fe.width,Fe.height,0,ct,$e,Fe.data)}}}else{if(ae=R.mipmaps,vt&&Nt){ae.length>0&&Ve++;const _e=qe(Ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ve,bt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){vt?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ge[_e].width,Ge[_e].height,ct,$e,Ge[_e].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,bt,Ge[_e].width,Ge[_e].height,0,ct,$e,Ge[_e].data);for(let He=0;He<ae.length;He++){const _t=ae[He].image[_e].image;vt?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,_t.width,_t.height,ct,$e,_t.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,bt,_t.width,_t.height,0,ct,$e,_t.data)}}else{vt?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ct,$e,Ge[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,bt,ct,$e,Ge[_e]);for(let He=0;He<ae.length;He++){const Fe=ae[He];vt?H&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ct,$e,Fe.image[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,bt,ct,$e,Fe.image[_e])}}}_(R)&&v(r.TEXTURE_CUBE_MAP),fe.__version=Me.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Ke(O,R,W,de,Me,fe){const Je=s.convert(W.format,W.colorSpace),ke=s.convert(W.type),Ye=T(W.internalFormat,Je,ke,W.colorSpace),St=n.get(R),Te=n.get(W);if(Te.__renderTarget=R,!St.__hasExternalTextures){const Ge=Math.max(1,R.width>>fe),lt=Math.max(1,R.height>>fe);Me===r.TEXTURE_3D||Me===r.TEXTURE_2D_ARRAY?t.texImage3D(Me,fe,Ye,Ge,lt,R.depth,0,Je,ke,null):t.texImage2D(Me,fe,Ye,Ge,lt,0,Je,ke,null)}t.bindFramebuffer(r.FRAMEBUFFER,O),Xe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Me,Te.__webglTexture,0,be(R)):(Me===r.TEXTURE_2D||Me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,de,Me,Te.__webglTexture,fe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(O,R,W){if(r.bindRenderbuffer(r.RENDERBUFFER,O),R.depthBuffer){const de=R.depthTexture,Me=de&&de.isDepthTexture?de.type:null,fe=E(R.stencilBuffer,Me),Je=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=be(R);Xe(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ke,fe,R.width,R.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,fe,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,fe,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Je,r.RENDERBUFFER,O)}else{const de=R.textures;for(let Me=0;Me<de.length;Me++){const fe=de[Me],Je=s.convert(fe.format,fe.colorSpace),ke=s.convert(fe.type),Ye=T(fe.internalFormat,Je,ke,fe.colorSpace),St=be(R);W&&Xe(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,Ye,R.width,R.height):Xe(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,Ye,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Ye,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function rt(O,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=n.get(R.depthTexture);de.__renderTarget=R,(!de.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),le(R.depthTexture,0);const Me=de.__webglTexture,fe=be(R);if(R.depthTexture.format===Ts)Xe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0);else if(R.depthTexture.format===Os)Xe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function mt(O){const R=n.get(O),W=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){const de=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),de){const Me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,de.removeEventListener("dispose",Me)};de.addEventListener("dispose",Me),R.__depthDisposeCallback=Me}R.__boundDepthTexture=de}if(O.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");rt(R.__webglFramebuffer,O)}else if(W){R.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[de]),R.__webglDepthbuffer[de]===void 0)R.__webglDepthbuffer[de]=r.createRenderbuffer(),Ce(R.__webglDepthbuffer[de],O,!1);else{const Me=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer[de];r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),Ce(R.__webglDepthbuffer,O,!1);else{const de=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Me),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(O,R,W){const de=n.get(O);R!==void 0&&Ke(de.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&mt(O)}function wt(O){const R=O.texture,W=n.get(O),de=n.get(R);O.addEventListener("dispose",L);const Me=O.textures,fe=O.isWebGLCubeRenderTarget===!0,Je=Me.length>1;if(Je||(de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture()),de.__version=R.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[ke]=[];for(let Ye=0;Ye<R.mipmaps.length;Ye++)W.__webglFramebuffer[ke][Ye]=r.createFramebuffer()}else W.__webglFramebuffer[ke]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let ke=0;ke<R.mipmaps.length;ke++)W.__webglFramebuffer[ke]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Je)for(let ke=0,Ye=Me.length;ke<Ye;ke++){const St=n.get(Me[ke]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),a.memory.textures++)}if(O.samples>0&&Xe(O)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ke=0;ke<Me.length;ke++){const Ye=Me[ke];W.__webglColorRenderbuffer[ke]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[ke]);const St=s.convert(Ye.format,Ye.colorSpace),Te=s.convert(Ye.type),Ge=T(Ye.internalFormat,St,Te,Ye.colorSpace,O.isXRRenderTarget===!0),lt=be(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,Ge,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.RENDERBUFFER,W.__webglColorRenderbuffer[ke])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Ce(W.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(fe){t.bindTexture(r.TEXTURE_CUBE_MAP,de.__webglTexture),ot(r.TEXTURE_CUBE_MAP,R);for(let ke=0;ke<6;ke++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ye=0;Ye<R.mipmaps.length;Ye++)Ke(W.__webglFramebuffer[ke][Ye],O,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ye);else Ke(W.__webglFramebuffer[ke],O,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);_(R)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let ke=0,Ye=Me.length;ke<Ye;ke++){const St=Me[ke],Te=n.get(St);t.bindTexture(r.TEXTURE_2D,Te.__webglTexture),ot(r.TEXTURE_2D,St),Ke(W.__webglFramebuffer,O,St,r.COLOR_ATTACHMENT0+ke,r.TEXTURE_2D,0),_(St)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let ke=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ke=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ke,de.__webglTexture),ot(ke,R),R.mipmaps&&R.mipmaps.length>0)for(let Ye=0;Ye<R.mipmaps.length;Ye++)Ke(W.__webglFramebuffer[Ye],O,R,r.COLOR_ATTACHMENT0,ke,Ye);else Ke(W.__webglFramebuffer,O,R,r.COLOR_ATTACHMENT0,ke,0);_(R)&&v(ke),t.unbindTexture()}O.depthBuffer&&mt(O)}function ye(O){const R=O.textures;for(let W=0,de=R.length;W<de;W++){const Me=R[W];if(_(Me)){const fe=P(O),Je=n.get(Me).__webglTexture;t.bindTexture(fe,Je),v(fe),t.unbindTexture()}}}const we=[],B=[];function Ze(O){if(O.samples>0){if(Xe(O)===!1){const R=O.textures,W=O.width,de=O.height;let Me=r.COLOR_BUFFER_BIT;const fe=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Je=n.get(O),ke=R.length>1;if(ke)for(let Ye=0;Ye<R.length;Ye++)t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ye=0;Ye<R.length;Ye++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Me|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Me|=r.STENCIL_BUFFER_BIT)),ke){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Ye]);const St=n.get(R[Ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,St,0)}r.blitFramebuffer(0,0,W,de,0,0,W,de,Me,r.NEAREST),l===!0&&(we.length=0,B.length=0,we.push(r.COLOR_ATTACHMENT0+Ye),O.depthBuffer&&O.resolveDepthBuffer===!1&&(we.push(fe),B.push(fe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,B)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ke)for(let Ye=0;Ye<R.length;Ye++){t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Ye]);const St=n.get(R[Ye]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.TEXTURE_2D,St,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const R=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function be(O){return Math.min(i.maxSamples,O.samples)}function Xe(O){const R=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Pe(O){const R=a.render.frame;f.get(O)!==R&&(f.set(O,R),O.update())}function xe(O,R){const W=O.colorSpace,de=O.format,Me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||W!==Vs&&W!==ar&&(Ut.getTransfer(W)===Ft?(de!==pi||Me!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=ie,this.setTexture2D=le,this.setTexture2DArray=te,this.setTexture3D=ue,this.setTextureCube=J,this.rebindTextures=ut,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=Xe}function JM(r,e){function t(n,i=ar){let s;const a=Ut.getTransfer(i);if(n===ki)return r.UNSIGNED_BYTE;if(n===Uu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ou)return r.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return r.BYTE;if(n===Bd)return r.SHORT;if(n===Ma)return r.UNSIGNED_SHORT;if(n===Iu)return r.INT;if(n===$r)return r.UNSIGNED_INT;if(n===Ni)return r.FLOAT;if(n===Oa)return r.HALF_FLOAT;if(n===zd)return r.ALPHA;if(n===Gd)return r.RGB;if(n===pi)return r.RGBA;if(n===Vd)return r.LUMINANCE;if(n===Hd)return r.LUMINANCE_ALPHA;if(n===Ts)return r.DEPTH_COMPONENT;if(n===Os)return r.DEPTH_STENCIL;if(n===Wd)return r.RED;if(n===Nu)return r.RED_INTEGER;if(n===Xd)return r.RG;if(n===Fu)return r.RG_INTEGER;if(n===Bu)return r.RGBA_INTEGER;if(n===Uo||n===Oo||n===No||n===Fo)if(a===Ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Hc||n===Wc||n===Xc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qc||n===Yc)return a===Ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===jc||n===Zc||n===Jc||n===Qc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===au||n===ou||n===lu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$c)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===iu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===su)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lu)return a===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===cu||n===uu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Bo)return a===Ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qd||n===hu||n===fu||n===du)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Bo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class QM extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class lr extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eS={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,n),v=this._getHandJoint(h,x);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}const f=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=f.position.distanceTo(p.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eS)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`;class iS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Cn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vr({vertexShader:tS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xn(new rl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rS extends Hs{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,p=null,m=null,g=null,S=null;const x=new iS,_=t.getContextAttributes();let v=null,P=null;const T=[],E=[],F=new Ie;let N=null;const L=new Hn;L.viewport=new kt;const k=new Hn;k.viewport=new kt;const C=[L,k],w=new QM;let z=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Se=T[he];return Se===void 0&&(Se=new dc,T[he]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(he){let Se=T[he];return Se===void 0&&(Se=new dc,T[he]=Se),Se.getGripSpace()},this.getHand=function(he){let Se=T[he];return Se===void 0&&(Se=new dc,T[he]=Se),Se.getHandSpace()};function $(he){const Se=E.indexOf(he.inputSource);if(Se===-1)return;const Ke=T[Se];Ke!==void 0&&(Ke.update(he.inputSource,he.frame,h||a),Ke.dispatchEvent({type:he.type,data:he.inputSource}))}function re(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",re),i.removeEventListener("inputsourceschange",le);for(let he=0;he<T.length;he++){const Se=E[he];Se!==null&&(E[he]=null,T[he].disconnect(Se))}z=null,ie=null,x.reset(),e.setRenderTarget(v),g=null,m=null,p=null,i=null,P=null,Et.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){s=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(he){h=he},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p},this.getFrame=function(){return S},this.getSession=function(){return i},this.setSession=async function(he){if(i=he,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",re),i.addEventListener("inputsourceschange",le),_.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(F),i.renderState.layers===void 0){const Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),P=new jr(g.framebufferWidth,g.framebufferHeight,{format:pi,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Se=null,Ke=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?Os:Ts,Ke=_.stencil?Us:$r);const rt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};p=new XRWebGLBinding(i,t),m=p.createProjectionLayer(rt),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),P=new jr(m.textureWidth,m.textureHeight,{format:pi,type:ki,depthTexture:new op(m.textureWidth,m.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function le(he){for(let Se=0;Se<he.removed.length;Se++){const Ke=he.removed[Se],Ce=E.indexOf(Ke);Ce>=0&&(E[Ce]=null,T[Ce].disconnect(Ke))}for(let Se=0;Se<he.added.length;Se++){const Ke=he.added[Se];let Ce=E.indexOf(Ke);if(Ce===-1){for(let mt=0;mt<T.length;mt++)if(mt>=E.length){E.push(Ke),Ce=mt;break}else if(E[mt]===null){E[mt]=Ke,Ce=mt;break}if(Ce===-1)break}const rt=T[Ce];rt&&rt.connect(Ke)}}const te=new V,ue=new V;function J(he,Se,Ke){te.setFromMatrixPosition(Se.matrixWorld),ue.setFromMatrixPosition(Ke.matrixWorld);const Ce=te.distanceTo(ue),rt=Se.projectionMatrix.elements,mt=Ke.projectionMatrix.elements,ut=rt[14]/(rt[10]-1),wt=rt[14]/(rt[10]+1),ye=(rt[9]+1)/rt[5],we=(rt[9]-1)/rt[5],B=(rt[8]-1)/rt[0],Ze=(mt[8]+1)/mt[0],be=ut*B,Xe=ut*Ze,Pe=Ce/(-B+Ze),xe=Pe*-B;if(Se.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(xe),he.translateZ(Pe),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),rt[10]===-1)he.projectionMatrix.copy(Se.projectionMatrix),he.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const qe=ut+Pe,O=wt+Pe,R=be-xe,W=Xe+(Ce-xe),de=ye*wt/O*qe,Me=we*wt/O*qe;he.projectionMatrix.makePerspective(R,W,de,Me,qe,O),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function Ae(he,Se){Se===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Se.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(i===null)return;let Se=he.near,Ke=he.far;x.texture!==null&&(x.depthNear>0&&(Se=x.depthNear),x.depthFar>0&&(Ke=x.depthFar)),w.near=k.near=L.near=Se,w.far=k.far=L.far=Ke,(z!==w.near||ie!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),z=w.near,ie=w.far),L.layers.mask=he.layers.mask|2,k.layers.mask=he.layers.mask|4,w.layers.mask=L.layers.mask|k.layers.mask;const Ce=he.parent,rt=w.cameras;Ae(w,Ce);for(let mt=0;mt<rt.length;mt++)Ae(rt[mt],Ce);rt.length===2?J(w,L,k):w.projectionMatrix.copy(L.projectionMatrix),Le(he,w,Ce)};function Le(he,Se,Ke){Ke===null?he.matrix.copy(Se.matrixWorld):(he.matrix.copy(Ke.matrixWorld),he.matrix.invert(),he.matrix.multiply(Se.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Se.projectionMatrix),he.projectionMatrixInverse.copy(Se.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Sa*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&g===null))return l},this.setFoveation=function(he){l=he,m!==null&&(m.fixedFoveation=he),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=he)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let We=null;function ot(he,Se){if(f=Se.getViewerPose(h||a),S=Se,f!==null){const Ke=f.views;g!==null&&(e.setRenderTargetFramebuffer(P,g.framebuffer),e.setRenderTarget(P));let Ce=!1;Ke.length!==w.cameras.length&&(w.cameras.length=0,Ce=!0);for(let mt=0;mt<Ke.length;mt++){const ut=Ke[mt];let wt=null;if(g!==null)wt=g.getViewport(ut);else{const we=p.getViewSubImage(m,ut);wt=we.viewport,mt===0&&(e.setRenderTargetTextures(P,we.colorTexture,m.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(P))}let ye=C[mt];ye===void 0&&(ye=new Hn,ye.layers.enable(mt),ye.viewport=new kt,C[mt]=ye),ye.matrix.fromArray(ut.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ut.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(wt.x,wt.y,wt.width,wt.height),mt===0&&(w.matrix.copy(ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ce===!0&&w.cameras.push(ye)}const rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const mt=p.getDepthInformation(Ke[0]);mt&&mt.isValid&&mt.texture&&x.init(e,mt,i.renderState)}}for(let Ke=0;Ke<T.length;Ke++){const Ce=E[Ke],rt=T[Ke];Ce!==null&&rt!==void 0&&rt.update(Ce,Se,h||a)}We&&We(he,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),S=null}const Et=new sp;Et.setAnimationLoop(ot),this.setAnimationLoop=function(he){We=he},this.dispose=function(){}}}const Ur=new _i,sS=new Ht;function aS(r,e){function t(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function n(_,v){v.color.getRGB(_.fogColor.value,np(r)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function i(_,v,P,T,E){v.isMeshBasicMaterial||v.isMeshLambertMaterial?s(_,v):v.isMeshToonMaterial?(s(_,v),p(_,v)):v.isMeshPhongMaterial?(s(_,v),f(_,v)):v.isMeshStandardMaterial?(s(_,v),m(_,v),v.isMeshPhysicalMaterial&&g(_,v,E)):v.isMeshMatcapMaterial?(s(_,v),S(_,v)):v.isMeshDepthMaterial?s(_,v):v.isMeshDistanceMaterial?(s(_,v),x(_,v)):v.isMeshNormalMaterial?s(_,v):v.isLineBasicMaterial?(a(_,v),v.isLineDashedMaterial&&o(_,v)):v.isPointsMaterial?l(_,v,P,T):v.isSpriteMaterial?h(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,t(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===In&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,t(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===In&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,t(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,t(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);const P=e.get(v),T=P.envMap,E=P.envMapRotation;T&&(_.envMap.value=T,Ur.copy(E),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),_.envMapRotation.value.setFromMatrix4(sS.makeRotationFromEuler(Ur)),_.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,_.aoMapTransform))}function a(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform))}function o(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function l(_,v,P,T){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*P,_.scale.value=T*.5,v.map&&(_.map.value=v.map,t(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function h(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function f(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function p(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function m(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function g(_,v,P){_.ior.value=v.ior,v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===In&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=P.texture,_.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,v){v.matcap&&(_.matcap.value=v.matcap)}function x(_,v){const P=e.get(v).light;_.referencePosition.value.setFromMatrixPosition(P.matrixWorld),_.nearDistance.value=P.shadow.camera.near,_.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function oS(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,T){const E=T.program;n.uniformBlockBinding(P,E)}function h(P,T){let E=i[P.id];E===void 0&&(S(P),E=f(P),i[P.id]=E,P.addEventListener("dispose",_));const F=T.program;n.updateUBOMapping(P,F);const N=e.render.frame;s[P.id]!==N&&(m(P),s[P.id]=N)}function f(P){const T=p();P.__bindingPointIndex=T;const E=r.createBuffer(),F=P.__size,N=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,F,N),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,T,E),E}function p(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(P){const T=i[P.id],E=P.uniforms,F=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let N=0,L=E.length;N<L;N++){const k=Array.isArray(E[N])?E[N]:[E[N]];for(let C=0,w=k.length;C<w;C++){const z=k[C];if(g(z,N,C,F)===!0){const ie=z.__offset,$=Array.isArray(z.value)?z.value:[z.value];let re=0;for(let le=0;le<$.length;le++){const te=$[le],ue=x(te);typeof te=="number"||typeof te=="boolean"?(z.__data[0]=te,r.bufferSubData(r.UNIFORM_BUFFER,ie+re,z.__data)):te.isMatrix3?(z.__data[0]=te.elements[0],z.__data[1]=te.elements[1],z.__data[2]=te.elements[2],z.__data[3]=0,z.__data[4]=te.elements[3],z.__data[5]=te.elements[4],z.__data[6]=te.elements[5],z.__data[7]=0,z.__data[8]=te.elements[6],z.__data[9]=te.elements[7],z.__data[10]=te.elements[8],z.__data[11]=0):(te.toArray(z.__data,re),re+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ie,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(P,T,E,F){const N=P.value,L=T+"_"+E;if(F[L]===void 0)return typeof N=="number"||typeof N=="boolean"?F[L]=N:F[L]=N.clone(),!0;{const k=F[L];if(typeof N=="number"||typeof N=="boolean"){if(k!==N)return F[L]=N,!0}else if(k.equals(N)===!1)return k.copy(N),!0}return!1}function S(P){const T=P.uniforms;let E=0;const F=16;for(let L=0,k=T.length;L<k;L++){const C=Array.isArray(T[L])?T[L]:[T[L]];for(let w=0,z=C.length;w<z;w++){const ie=C[w],$=Array.isArray(ie.value)?ie.value:[ie.value];for(let re=0,le=$.length;re<le;re++){const te=$[re],ue=x(te),J=E%F,Ae=J%ue.boundary,Le=J+Ae;E+=Ae,Le!==0&&F-Le<ue.storage&&(E+=F-Le),ie.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=E,E+=ue.storage}}}const N=E%F;return N>0&&(E+=F-N),P.__size=E,P.__cache={},this}function x(P){const T={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(T.boundary=4,T.storage=4):P.isVector2?(T.boundary=8,T.storage=8):P.isVector3||P.isColor?(T.boundary=16,T.storage=12):P.isVector4?(T.boundary=16,T.storage=16):P.isMatrix3?(T.boundary=48,T.storage=48):P.isMatrix4?(T.boundary=64,T.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),T}function _(P){const T=P.target;T.removeEventListener("dispose",_);const E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function v(){for(const P in i)r.deleteBuffer(i[P]);a=[],i={},s={}}return{bind:l,update:h,dispose:v}}class lS{constructor(e={}){const{canvas:t=j_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const S=new Uint32Array(4),x=new Int32Array(4);let _=null,v=null;const P=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=dr,this.toneMappingExposure=1;const E=this;let F=!1,N=0,L=0,k=null,C=-1,w=null;const z=new kt,ie=new kt;let $=null;const re=new At(0);let le=0,te=t.width,ue=t.height,J=1,Ae=null,Le=null;const We=new kt(0,0,te,ue),ot=new kt(0,0,te,ue);let Et=!1;const he=new Hu;let Se=!1,Ke=!1;const Ce=new Ht,rt=new Ht,mt=new V,ut=new kt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function we(){return k===null?J:1}let B=n;function Ze(D,X){return t.getContext(D,X)}try{const D={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lu}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),B===null){const X="webgl2";if(B=Ze(X,D),B===null)throw Ze(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let be,Xe,Pe,xe,qe,O,R,W,de,Me,fe,Je,ke,Ye,St,Te,Ge,lt,ct,$e,bt,vt,Nt,H;function Ve(){be=new dx(B),be.init(),vt=new JM(B,be),Xe=new ox(B,be,e,vt),Pe=new $M(B,be),Xe.reverseDepthBuffer&&m&&Pe.buffers.depth.setReversed(!0),xe=new gx(B),qe=new UM,O=new ZM(B,be,Pe,qe,Xe,vt,xe),R=new cx(E),W=new fx(E),de=new bv(B),Nt=new sx(B,de),Me=new px(B,de,xe,Nt),fe=new vx(B,Me,de,xe),ct=new _x(B,Xe,O),Te=new lx(qe),Je=new IM(E,R,W,be,Xe,Nt,Te),ke=new aS(E,qe),Ye=new NM,St=new VM(be),lt=new rx(E,R,W,Pe,fe,g,l),Ge=new YM(E,fe,Xe),H=new oS(B,xe,Xe,Pe),$e=new ax(B,be,xe),bt=new mx(B,be,xe),xe.programs=Je.programs,E.capabilities=Xe,E.extensions=be,E.properties=qe,E.renderLists=Ye,E.shadowMap=Ge,E.state=Pe,E.info=xe}Ve();const ae=new rS(E,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const D=be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(te,ue,!1))},this.getSize=function(D){return D.set(te,ue)},this.setSize=function(D,X,Q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=D,ue=X,t.width=Math.floor(D*J),t.height=Math.floor(X*J),Q===!0&&(t.style.width=D+"px",t.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(te*J,ue*J).floor()},this.setDrawingBufferSize=function(D,X,Q){te=D,ue=X,J=Q,t.width=Math.floor(D*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(z)},this.getViewport=function(D){return D.copy(We)},this.setViewport=function(D,X,Q,ee){D.isVector4?We.set(D.x,D.y,D.z,D.w):We.set(D,X,Q,ee),Pe.viewport(z.copy(We).multiplyScalar(J).round())},this.getScissor=function(D){return D.copy(ot)},this.setScissor=function(D,X,Q,ee){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,X,Q,ee),Pe.scissor(ie.copy(ot).multiplyScalar(J).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(D){Pe.setScissorTest(Et=D)},this.setOpaqueSort=function(D){Ae=D},this.setTransparentSort=function(D){Le=D},this.getClearColor=function(D){return D.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(D=!0,X=!0,Q=!0){let ee=0;if(D){let q=!1;if(k!==null){const Re=k.texture.format;q=Re===Bu||Re===Fu||Re===Nu}if(q){const Re=k.texture.type,Ee=Re===ki||Re===$r||Re===Ma||Re===Us||Re===Uu||Re===Ou,Oe=lt.getClearColor(),et=lt.getClearAlpha(),ht=Oe.r,gt=Oe.g,je=Oe.b;Ee?(S[0]=ht,S[1]=gt,S[2]=je,S[3]=et,B.clearBufferuiv(B.COLOR,0,S)):(x[0]=ht,x[1]=gt,x[2]=je,x[3]=et,B.clearBufferiv(B.COLOR,0,x))}else ee|=B.COLOR_BUFFER_BIT}X&&(ee|=B.DEPTH_BUFFER_BIT),Q&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Ye.dispose(),St.dispose(),qe.dispose(),R.dispose(),W.dispose(),fe.dispose(),Nt.dispose(),H.dispose(),Je.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qe),ae.removeEventListener("sessionend",Hi),bn.stop()};function _e(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=xe.autoReset,X=Ge.enabled,Q=Ge.autoUpdate,ee=Ge.needsUpdate,q=Ge.type;Ve(),xe.autoReset=D,Ge.enabled=X,Ge.autoUpdate=Q,Ge.needsUpdate=ee,Ge.type=q}function Fe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function _t(D){const X=D.target;X.removeEventListener("dispose",_t),zt(X)}function zt(D){Wt(D),qe.remove(D)}function Wt(D){const X=qe.get(D).programs;X!==void 0&&(X.forEach(function(Q){Je.releaseProgram(Q)}),D.isShaderMaterial&&Je.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,Q,ee,q,Re){X===null&&(X=wt);const Ee=q.isMesh&&q.matrixWorld.determinant()<0,Oe=ul(D,X,Q,ee,q);Pe.setMaterial(ee,Ee);let et=Q.index,ht=1;if(ee.wireframe===!0){if(et=Me.getWireframeAttribute(Q),et===void 0)return;ht=2}const gt=Q.drawRange,je=Q.attributes.position;let It=gt.start*ht,Ct=(gt.start+gt.count)*ht;Re!==null&&(It=Math.max(It,Re.start*ht),Ct=Math.min(Ct,(Re.start+Re.count)*ht)),et!==null?(It=Math.max(It,0),Ct=Math.min(Ct,et.count)):je!=null&&(It=Math.max(It,0),Ct=Math.min(Ct,je.count));const Ot=Ct-It;if(Ot<0||Ot===1/0)return;Nt.setup(q,ee,Oe,Q,et);let qt,Rt=$e;if(et!==null&&(qt=de.get(et),Rt=bt,Rt.setIndex(qt)),q.isMesh)ee.wireframe===!0?(Pe.setLineWidth(ee.wireframeLinewidth*we()),Rt.setMode(B.LINES)):Rt.setMode(B.TRIANGLES);else if(q.isLine){let it=ee.linewidth;it===void 0&&(it=1),Pe.setLineWidth(it*we()),q.isLineSegments?Rt.setMode(B.LINES):q.isLineLoop?Rt.setMode(B.LINE_LOOP):Rt.setMode(B.LINE_STRIP)}else q.isPoints?Rt.setMode(B.POINTS):q.isSprite&&Rt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Rt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const it=q._multiDrawStarts,ai=q._multiDrawCounts,Mt=q._multiDrawCount,Rn=et?de.get(et).bytesPerElement:1,Pn=qe.get(ee).currentProgram.getUniforms();for(let pn=0;pn<Mt;pn++)Pn.setValue(B,"_gl_DrawID",pn),Rt.render(it[pn]/Rn,ai[pn])}else if(q.isInstancedMesh)Rt.renderInstances(It,Ot,q.count);else if(Q.isInstancedBufferGeometry){const it=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ai=Math.min(Q.instanceCount,it);Rt.renderInstances(It,Ot,ai)}else Rt.render(It,Ot)};function Lt(D,X,Q){D.transparent===!0&&D.side===Oi&&D.forceSinglePass===!1?(D.side=In,D.needsUpdate=!0,Xi(D,X,Q),D.side=_r,D.needsUpdate=!0,Xi(D,X,Q),D.side=Oi):Xi(D,X,Q)}this.compile=function(D,X,Q=null){Q===null&&(Q=D),v=St.get(Q),v.init(X),T.push(v),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),D!==Q&&D.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const ee=new Set;return D.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Re=q.material;if(Re)if(Array.isArray(Re))for(let Ee=0;Ee<Re.length;Ee++){const Oe=Re[Ee];Lt(Oe,Q,q),ee.add(Oe)}else Lt(Re,Q,q),ee.add(Re)}),T.pop(),v=null,ee},this.compileAsync=function(D,X,Q=null){const ee=this.compile(D,X,Q);return new Promise(q=>{function Re(){if(ee.forEach(function(Ee){qe.get(Ee).currentProgram.isReady()&&ee.delete(Ee)}),ee.size===0){q(D);return}setTimeout(Re,10)}be.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Sn=null;function nn(D){Sn&&Sn(D)}function Qe(){bn.stop()}function Hi(){bn.start()}const bn=new sp;bn.setAnimationLoop(nn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(D){Sn=D,ae.setAnimationLoop(D),D===null?bn.stop():bn.start()},ae.addEventListener("sessionstart",Qe),ae.addEventListener("sessionend",Hi),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(X),X=ae.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,X,k),v=St.get(D,T.length),v.init(X),T.push(v),rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),he.setFromProjectionMatrix(rt),Ke=this.localClippingEnabled,Se=Te.init(this.clippingPlanes,Ke),_=Ye.get(D,P.length),_.init(),P.push(_),ae.enabled===!0&&ae.isPresenting===!0){const Re=E.xr.getDepthSensingMesh();Re!==null&&Wi(Re,X,-1/0,E.sortObjects)}Wi(D,X,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(Ae,Le),ye=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ye&&lt.addToRenderList(_,D),this.info.render.frame++,Se===!0&&Te.beginShadows();const Q=v.state.shadowsArray;Ge.render(Q,D,X),Se===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=_.opaque,q=_.transmissive;if(v.setupLights(),X.isArrayCamera){const Re=X.cameras;if(q.length>0)for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++){const et=Re[Ee];es(ee,q,D,et)}ye&&lt.render(D);for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++){const et=Re[Ee];Ue(_,D,et,et.viewport)}}else q.length>0&&es(ee,q,D,X),ye&&lt.render(D),Ue(_,D,X);k!==null&&(O.updateMultisampleRenderTarget(k),O.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(E,D,X),Nt.resetDefaultState(),C=-1,w=null,T.pop(),T.length>0?(v=T[T.length-1],Se===!0&&Te.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,P.pop(),P.length>0?_=P[P.length-1]:_=null};function Wi(D,X,Q,ee){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)v.pushLight(D),D.castShadow&&v.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||he.intersectsSprite(D)){ee&&ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(rt);const Ee=fe.update(D),Oe=D.material;Oe.visible&&_.push(D,Ee,Oe,Q,ut.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||he.intersectsObject(D))){const Ee=fe.update(D),Oe=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ut.copy(D.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ut.copy(Ee.boundingSphere.center)),ut.applyMatrix4(D.matrixWorld).applyMatrix4(rt)),Array.isArray(Oe)){const et=Ee.groups;for(let ht=0,gt=et.length;ht<gt;ht++){const je=et[ht],It=Oe[je.materialIndex];It&&It.visible&&_.push(D,Ee,It,Q,ut.z,je)}}else Oe.visible&&_.push(D,Ee,Oe,Q,ut.z,null)}}const Re=D.children;for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++)Wi(Re[Ee],X,Q,ee)}function Ue(D,X,Q,ee){const q=D.opaque,Re=D.transmissive,Ee=D.transparent;v.setupLightsView(Q),Se===!0&&Te.setGlobalState(E.clippingPlanes,Q),ee&&Pe.viewport(z.copy(ee)),q.length>0&&br(q,X,Q),Re.length>0&&br(Re,X,Q),Ee.length>0&&br(Ee,X,Q),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function es(D,X,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ee.id]===void 0&&(v.state.transmissionRenderTarget[ee.id]=new jr(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Oa:ki,minFilter:or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Re=v.state.transmissionRenderTarget[ee.id],Ee=ee.viewport||z;Re.setSize(Ee.z,Ee.w);const Oe=E.getRenderTarget();E.setRenderTarget(Re),E.getClearColor(re),le=E.getClearAlpha(),le<1&&E.setClearColor(16777215,.5),E.clear(),ye&&lt.render(Q);const et=E.toneMapping;E.toneMapping=dr;const ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),v.setupLightsView(ee),Se===!0&&Te.setGlobalState(E.clippingPlanes,ee),br(D,Q,ee),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re),be.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let je=0,It=X.length;je<It;je++){const Ct=X[je],Ot=Ct.object,qt=Ct.geometry,Rt=Ct.material,it=Ct.group;if(Rt.side===Oi&&Ot.layers.test(ee.layers)){const ai=Rt.side;Rt.side=In,Rt.needsUpdate=!0,qs(Ot,Q,ee,qt,Rt,it),Rt.side=ai,Rt.needsUpdate=!0,gt=!0}}gt===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re))}E.setRenderTarget(Oe),E.setClearColor(re,le),ht!==void 0&&(ee.viewport=ht),E.toneMapping=et}function br(D,X,Q){const ee=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Re=D.length;q<Re;q++){const Ee=D[q],Oe=Ee.object,et=Ee.geometry,ht=ee===null?Ee.material:ee,gt=Ee.group;Oe.layers.test(Q.layers)&&qs(Oe,X,Q,et,ht,gt)}}function qs(D,X,Q,ee,q,Re){D.onBeforeRender(E,X,Q,ee,q,Re),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(E,X,Q,ee,D,Re),q.transparent===!0&&q.side===Oi&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,E.renderBufferDirect(Q,X,ee,q,D,Re),q.side=_r,q.needsUpdate=!0,E.renderBufferDirect(Q,X,ee,q,D,Re),q.side=Oi):E.renderBufferDirect(Q,X,ee,q,D,Re),D.onAfterRender(E,X,Q,ee,q,Re)}function Xi(D,X,Q){X.isScene!==!0&&(X=wt);const ee=qe.get(D),q=v.state.lights,Re=v.state.shadowsArray,Ee=q.state.version,Oe=Je.getParameters(D,q.state,Re,X,Q),et=Je.getProgramCacheKey(Oe);let ht=ee.programs;ee.environment=D.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(D.isMeshStandardMaterial?W:R).get(D.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,ht===void 0&&(D.addEventListener("dispose",_t),ht=new Map,ee.programs=ht);let gt=ht.get(et);if(gt!==void 0){if(ee.currentProgram===gt&&ee.lightsStateVersion===Ee)return ts(D,Oe),gt}else Oe.uniforms=Je.getUniforms(D),D.onBeforeCompile(Oe,E),gt=Je.acquireProgram(Oe,et),ht.set(et,gt),ee.uniforms=Oe.uniforms;const je=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(je.clippingPlanes=Te.uniform),ts(D,Oe),ee.needsLights=qi(D),ee.lightsStateVersion=Ee,ee.needsLights&&(je.ambientLightColor.value=q.state.ambient,je.lightProbe.value=q.state.probe,je.directionalLights.value=q.state.directional,je.directionalLightShadows.value=q.state.directionalShadow,je.spotLights.value=q.state.spot,je.spotLightShadows.value=q.state.spotShadow,je.rectAreaLights.value=q.state.rectArea,je.ltc_1.value=q.state.rectAreaLTC1,je.ltc_2.value=q.state.rectAreaLTC2,je.pointLights.value=q.state.point,je.pointLightShadows.value=q.state.pointShadow,je.hemisphereLights.value=q.state.hemi,je.directionalShadowMap.value=q.state.directionalShadowMap,je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,je.spotShadowMap.value=q.state.spotShadowMap,je.spotLightMatrix.value=q.state.spotLightMatrix,je.spotLightMap.value=q.state.spotLightMap,je.pointShadowMap.value=q.state.pointShadowMap,je.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=gt,ee.uniformsList=null,gt}function Ys(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=ko.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function ts(D,X){const Q=qe.get(D);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function ul(D,X,Q,ee,q){X.isScene!==!0&&(X=wt),O.resetTextureUnits();const Re=X.fog,Ee=ee.isMeshStandardMaterial?X.environment:null,Oe=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Vs,et=(ee.isMeshStandardMaterial?W:R).get(ee.envMap||Ee),ht=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,gt=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),je=!!Q.morphAttributes.position,It=!!Q.morphAttributes.normal,Ct=!!Q.morphAttributes.color;let Ot=dr;ee.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ot=E.toneMapping);const qt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rt=qt!==void 0?qt.length:0,it=qe.get(ee),ai=v.state.lights;if(Se===!0&&(Ke===!0||D!==w)){const Qt=D===w&&ee.id===C;Te.setState(ee,D,Qt)}let Mt=!1;ee.version===it.__version?(it.needsLights&&it.lightsStateVersion!==ai.state.version||it.outputColorSpace!==Oe||q.isBatchedMesh&&it.batching===!1||!q.isBatchedMesh&&it.batching===!0||q.isBatchedMesh&&it.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&it.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&it.instancing===!1||!q.isInstancedMesh&&it.instancing===!0||q.isSkinnedMesh&&it.skinning===!1||!q.isSkinnedMesh&&it.skinning===!0||q.isInstancedMesh&&it.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&it.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&it.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&it.instancingMorph===!1&&q.morphTexture!==null||it.envMap!==et||ee.fog===!0&&it.fog!==Re||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Te.numPlanes||it.numIntersection!==Te.numIntersection)||it.vertexAlphas!==ht||it.vertexTangents!==gt||it.morphTargets!==je||it.morphNormals!==It||it.morphColors!==Ct||it.toneMapping!==Ot||it.morphTargetsCount!==Rt)&&(Mt=!0):(Mt=!0,it.__version=ee.version);let Rn=it.currentProgram;Mt===!0&&(Rn=Xi(ee,X,q));let Pn=!1,pn=!1,wi=!1;const dt=Rn.getUniforms(),Dn=it.uniforms;if(Pe.useProgram(Rn.program)&&(Pn=!0,pn=!0,wi=!0),ee.id!==C&&(C=ee.id,pn=!0),Pn||w!==D){Pe.buffers.depth.getReversed()?(Ce.copy(D.projectionMatrix),J_(Ce),Q_(Ce),dt.setValue(B,"projectionMatrix",Ce)):dt.setValue(B,"projectionMatrix",D.projectionMatrix),dt.setValue(B,"viewMatrix",D.matrixWorldInverse);const Jn=dt.map.cameraPosition;Jn!==void 0&&Jn.setValue(B,mt.setFromMatrixPosition(D.matrixWorld)),Xe.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&dt.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,pn=!0,wi=!0)}if(q.isSkinnedMesh){dt.setOptional(B,q,"bindMatrix"),dt.setOptional(B,q,"bindMatrixInverse");const Qt=q.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),dt.setValue(B,"boneTexture",Qt.boneTexture,O))}q.isBatchedMesh&&(dt.setOptional(B,q,"batchingTexture"),dt.setValue(B,"batchingTexture",q._matricesTexture,O),dt.setOptional(B,q,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",q._indirectTexture,O),dt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",q._colorsTexture,O));const Yi=Q.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&ct.update(q,Q,Rn),(pn||it.receiveShadow!==q.receiveShadow)&&(it.receiveShadow=q.receiveShadow,dt.setValue(B,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Dn.envMap.value=et,Dn.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(Dn.envMapIntensity.value=X.environmentIntensity),pn&&(dt.setValue(B,"toneMappingExposure",E.toneMappingExposure),it.needsLights&&hl(Dn,wi),Re&&ee.fog===!0&&ke.refreshFogUniforms(Dn,Re),ke.refreshMaterialUniforms(Dn,ee,J,ue,v.state.transmissionRenderTarget[D.id]),ko.upload(B,Ys(it),Dn,O)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ko.upload(B,Ys(it),Dn,O),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&dt.setValue(B,"center",q.center),dt.setValue(B,"modelViewMatrix",q.modelViewMatrix),dt.setValue(B,"normalMatrix",q.normalMatrix),dt.setValue(B,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Qt=ee.uniformsGroups;for(let Jn=0,ln=Qt.length;Jn<ln;Jn++){const Ks=Qt[Jn];H.update(Ks,Rn),H.bind(Ks,Rn)}}return Rn}function hl(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function qi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,X,Q){qe.get(D.texture).__webglTexture=X,qe.get(D.depthTexture).__webglTexture=Q;const ee=qe.get(D);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,X){const Q=qe.get(D);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(D,X=0,Q=0){k=D,N=X,L=Q;let ee=!0,q=null,Re=!1,Ee=!1;if(D){const et=qe.get(D);if(et.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(B.FRAMEBUFFER,null),ee=!1;else if(et.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(et.__hasExternalTextures)O.rebindTextures(D,qe.get(D.texture).__webglTexture,qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const je=D.depthTexture;if(et.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(D.width!==je.image.width||D.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const ht=D.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ee=!0);const gt=qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[X])?q=gt[X][Q]:q=gt[X],Re=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?q=qe.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?q=gt[Q]:q=gt,z.copy(D.viewport),ie.copy(D.scissor),$=D.scissorTest}else z.copy(We).multiplyScalar(J).floor(),ie.copy(ot).multiplyScalar(J).floor(),$=Et;if(Pe.bindFramebuffer(B.FRAMEBUFFER,q)&&ee&&Pe.drawBuffers(D,q),Pe.viewport(z),Pe.scissor(ie),Pe.setScissorTest($),Re){const et=qe.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,et.__webglTexture,Q)}else if(Ee){const et=qe.get(D.texture),ht=X||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.__webglTexture,Q||0,ht)}C=-1},this.readRenderTargetPixels=function(D,X,Q,ee,q,Re,Ee){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ee!==void 0&&(Oe=Oe[Ee]),Oe){Pe.bindFramebuffer(B.FRAMEBUFFER,Oe);try{const et=D.texture,ht=et.format,gt=et.type;if(!Xe.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-ee&&Q>=0&&Q<=D.height-q&&B.readPixels(X,Q,ee,q,vt.convert(ht),vt.convert(gt),Re)}finally{const et=k!==null?qe.get(k).__webglFramebuffer:null;Pe.bindFramebuffer(B.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(D,X,Q,ee,q,Re,Ee){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ee!==void 0&&(Oe=Oe[Ee]),Oe){const et=D.texture,ht=et.format,gt=et.type;if(!Xe.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=D.width-ee&&Q>=0&&Q<=D.height-q){Pe.bindFramebuffer(B.FRAMEBUFFER,Oe);const je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(X,Q,ee,q,vt.convert(ht),vt.convert(gt),0);const It=k!==null?qe.get(k).__webglFramebuffer:null;Pe.bindFramebuffer(B.FRAMEBUFFER,It);const Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Z_(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.deleteBuffer(je),B.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,X=null,Q=0){D.isTexture!==!0&&(ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,D=arguments[1]);const ee=Math.pow(2,-Q),q=Math.floor(D.image.width*ee),Re=Math.floor(D.image.height*ee),Ee=X!==null?X.x:0,Oe=X!==null?X.y:0;O.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ee,Oe,q,Re),Pe.unbindTexture()},this.copyTextureToTexture=function(D,X,Q=null,ee=null,q=0){D.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,D=arguments[1],X=arguments[2],q=arguments[3]||0,Q=null);let Re,Ee,Oe,et,ht,gt,je,It,Ct;const Ot=D.isCompressedTexture?D.mipmaps[q]:D.image;Q!==null?(Re=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Oe=Q.isBox3?Q.max.z-Q.min.z:1,et=Q.min.x,ht=Q.min.y,gt=Q.isBox3?Q.min.z:0):(Re=Ot.width,Ee=Ot.height,Oe=Ot.depth||1,et=0,ht=0,gt=0),ee!==null?(je=ee.x,It=ee.y,Ct=ee.z):(je=0,It=0,Ct=0);const qt=vt.convert(X.format),Rt=vt.convert(X.type);let it;X.isData3DTexture?(O.setTexture3D(X,0),it=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(O.setTexture2DArray(X,0),it=B.TEXTURE_2D_ARRAY):(O.setTexture2D(X,0),it=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const ai=B.getParameter(B.UNPACK_ROW_LENGTH),Mt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Rn=B.getParameter(B.UNPACK_SKIP_PIXELS),Pn=B.getParameter(B.UNPACK_SKIP_ROWS),pn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,et),B.pixelStorei(B.UNPACK_SKIP_ROWS,ht),B.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);const wi=D.isDataArrayTexture||D.isData3DTexture,dt=X.isDataArrayTexture||X.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Dn=qe.get(D),Yi=qe.get(X),Qt=qe.get(Dn.__renderTarget),Jn=qe.get(Yi.__renderTarget);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let ln=0;ln<Oe;ln++)wi&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,q,gt+ln),D.isDepthTexture?(dt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(X).__webglTexture,q,Ct+ln),B.blitFramebuffer(et,ht,Re,Ee,je,It,Re,Ee,B.DEPTH_BUFFER_BIT,B.NEAREST)):dt?B.copyTexSubImage3D(it,q,je,It,Ct+ln,et,ht,Re,Ee):B.copyTexSubImage2D(it,q,je,It,Ct+ln,et,ht,Re,Ee);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dt?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(it,q,je,It,Ct,Re,Ee,Oe,qt,Rt,Ot.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(it,q,je,It,Ct,Re,Ee,Oe,qt,Ot.data):B.texSubImage3D(it,q,je,It,Ct,Re,Ee,Oe,qt,Rt,Ot):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,q,je,It,Re,Ee,qt,Rt,Ot.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,q,je,It,Ot.width,Ot.height,qt,Ot.data):B.texSubImage2D(B.TEXTURE_2D,q,je,It,Re,Ee,qt,Rt,Ot);B.pixelStorei(B.UNPACK_ROW_LENGTH,ai),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Rn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,pn),q===0&&X.generateMipmaps&&B.generateMipmap(it),Pe.unbindTexture()},this.copyTextureToTexture3D=function(D,X,Q=null,ee=null,q=0){return D.isTexture!==!0&&(ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,D=arguments[2],X=arguments[3],q=arguments[4]||0),ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,X,Q,ee,q)},this.initRenderTarget=function(D){qe.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),Pe.unbindTexture()},this.resetState=function(){N=0,L=0,k=null,Pe.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}class Xu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(e),this.density=t}clone(){return new Xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cS extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fp extends Cn{constructor(e,t,n,i,s,a,o,l,h){super(e,t,n,i,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const f=n[i],m=n[i+1]-f,g=(a-f)/m;return(i+g)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Ie:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new V,i=[],s=[],a=[],o=new V,l=new Ht;for(let g=0;g<=e;g++){const S=g/e;i[g]=this.getTangentAt(S,new V)}s[0]=new V,a[0]=new V;let h=Number.MAX_VALUE;const f=Math.abs(i[0].x),p=Math.abs(i[0].y),m=Math.abs(i[0].z);f<=h&&(h=f,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(i[g-1],i[g]),o.length()>Number.EPSILON){o.normalize();const S=Math.acos(un(i[g-1].dot(i[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(o,S))}a[g].crossVectors(i[g],s[g])}if(t===!0){let g=Math.acos(un(s[0].dot(s[e]),-1,1));g/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(g=-g);for(let S=1;S<=e;S++)s[S].applyMatrix4(l.makeRotationAxis(i[S],g*S)),a[S].crossVectors(i[S],s[S])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class qu extends Ei{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,g=h-this.aY;l=m*f-g*p+this.aX,h=m*p+g*f+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uS extends qu{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yu(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){i(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,p){let m=(a-s)/h-(o-s)/(h+f)+(o-a)/f,g=(o-a)/f-(l-a)/(f+p)+(l-o)/p;m*=f,g*=f,i(a,o,m,g)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Ro=new V,pc=new Yu,mc=new Yu,gc=new Yu;class hS extends Ei{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=i[(o-1)%s]:(Ro.subVectors(i[0],i[1]).add(i[0]),h=Ro);const p=i[o%s],m=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let S=Math.pow(h.distanceToSquared(p),g),x=Math.pow(p.distanceToSquared(m),g),_=Math.pow(m.distanceToSquared(f),g);x<1e-4&&(x=1),S<1e-4&&(S=x),_<1e-4&&(_=x),pc.initNonuniformCatmullRom(h.x,p.x,m.x,f.x,S,x,_),mc.initNonuniformCatmullRom(h.y,p.y,m.y,f.y,S,x,_),gc.initNonuniformCatmullRom(h.z,p.z,m.z,f.z,S,x,_)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(h.x,p.x,m.x,f.x,this.tension),mc.initCatmullRom(h.y,p.y,m.y,f.y,this.tension),gc.initCatmullRom(h.z,p.z,m.z,f.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zf(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function fS(r,e){const t=1-r;return t*t*e}function dS(r,e){return 2*(1-r)*r*e}function pS(r,e){return r*r*e}function ga(r,e,t,n){return fS(r,e)+dS(r,t)+pS(r,n)}function mS(r,e){const t=1-r;return t*t*t*e}function gS(r,e){const t=1-r;return 3*t*t*r*e}function _S(r,e){return 3*(1-r)*r*r*e}function vS(r,e){return r*r*r*e}function _a(r,e,t,n,i){return mS(r,e)+gS(r,t)+_S(r,n)+vS(r,i)}class dp extends Ei{constructor(e=new Ie,t=new Ie,n=new Ie,i=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ie){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,i.x,s.x,a.x,o.x),_a(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yS extends Ei{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,i.x,s.x,a.x,o.x),_a(e,i.y,s.y,a.y,o.y),_a(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pp extends Ei{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xS extends Ei{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mp extends Ei{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ga(e,i.x,s.x,a.x),ga(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class MS extends Ei{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ga(e,i.x,s.x,a.x),ga(e,i.y,s.y,a.y),ga(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gp extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],h=i[a],f=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(Zf(o,l.x,h.x,f.x,p.x),Zf(o,l.y,h.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ie().fromArray(i))}return this}}var mu=Object.freeze({__proto__:null,ArcCurve:uS,CatmullRomCurve3:hS,CubicBezierCurve:dp,CubicBezierCurve3:yS,EllipseCurve:qu,LineCurve:pp,LineCurve3:xS,QuadraticBezierCurve:mp,QuadraticBezierCurve3:MS,SplineCurve:gp});class SS extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){const f=l[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new mu[i.type]().fromJSON(i))}return this}}class Jf extends SS{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new pp(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new mp(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new dp(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i),new Ie(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new gp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const h=new qu(e,t,n,i,s,a,o,l);if(this.curves.length>0){const p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);const f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ku extends Jf{constructor(e){super(e),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Jf().fromJSON(i))}return this}}const bS={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=_p(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,h,f,p,m,g;if(n&&(s=CS(r,e,s,t)),r.length>80*t){o=h=r[0],l=f=r[1];for(let S=t;S<i;S+=t)p=r[S],m=r[S+1],p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m);g=Math.max(h-o,f-l),g=g!==0?32767/g:0}return ba(s,a,t,o,l,g,0),a}};function _p(r,e,t,n,i){let s,a;if(i===kS(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Qf(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Qf(s,r[s],r[s+1],a);return a&&al(a,a.next)&&(wa(a),a=a.next),a}function Zr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(al(t,t.next)||$t(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(r,e,t,n,i,s,a){if(!r)return;!a&&s&&IS(r,n,i,s);let o=r,l,h;for(;r.prev!==r.next;){if(l=r.prev,h=r.next,s?wS(r,n,i,s):ES(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(h.i/t|0),wa(r),r=h.next,o=h.next;continue}if(r=h,r===o){a?a===1?(r=TS(Zr(r),e,t),ba(r,e,t,n,i,s,2)):a===2&&AS(r,e,t,n,i,s):ba(Zr(r),e,t,n,i,s,1);break}}}function ES(r){const e=r.prev,t=r,n=r.next;if($t(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,h=n.y,f=i<s?i<a?i:a:s<a?s:a,p=o<l?o<h?o:h:l<h?l:h,m=i>s?i>a?i:a:s>a?s:a,g=o>l?o>h?o:h:l>h?l:h;let S=n.next;for(;S!==e;){if(S.x>=f&&S.x<=m&&S.y>=p&&S.y<=g&&Ss(i,o,s,l,a,h,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function wS(r,e,t,n){const i=r.prev,s=r,a=r.next;if($t(i,s,a)>=0)return!1;const o=i.x,l=s.x,h=a.x,f=i.y,p=s.y,m=a.y,g=o<l?o<h?o:h:l<h?l:h,S=f<p?f<m?f:m:p<m?p:m,x=o>l?o>h?o:h:l>h?l:h,_=f>p?f>m?f:m:p>m?p:m,v=gu(g,S,e,t,n),P=gu(x,_,e,t,n);let T=r.prevZ,E=r.nextZ;for(;T&&T.z>=v&&E&&E.z<=P;){if(T.x>=g&&T.x<=x&&T.y>=S&&T.y<=_&&T!==i&&T!==a&&Ss(o,f,l,p,h,m,T.x,T.y)&&$t(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=g&&E.x<=x&&E.y>=S&&E.y<=_&&E!==i&&E!==a&&Ss(o,f,l,p,h,m,E.x,E.y)&&$t(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=v;){if(T.x>=g&&T.x<=x&&T.y>=S&&T.y<=_&&T!==i&&T!==a&&Ss(o,f,l,p,h,m,T.x,T.y)&&$t(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=P;){if(E.x>=g&&E.x<=x&&E.y>=S&&E.y<=_&&E!==i&&E!==a&&Ss(o,f,l,p,h,m,E.x,E.y)&&$t(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function TS(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!al(i,s)&&vp(i,n,n.next,s)&&Ea(i,s)&&Ea(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),wa(n),wa(n.next),n=r=s),n=n.next}while(n!==r);return Zr(n)}function AS(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&NS(a,o)){let l=yp(a,o);a=Zr(a,a.next),l=Zr(l,l.next),ba(a,e,t,n,i,s,0),ba(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function CS(r,e,t,n){const i=[];let s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,h=_p(r,o,l,n,!1),h===h.next&&(h.steiner=!0),i.push(OS(h));for(i.sort(RS),s=0;s<i.length;s++)t=PS(i[s],t);return t}function RS(r,e){return r.x-e.x}function PS(r,e){const t=DS(r,e);if(!t)return e;const n=yp(t,r);return Zr(n,n.next),Zr(t,t.next)}function DS(r,e){let t=e,n=-1/0,i;const s=r.x,a=r.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=s&&m>n&&(n=m,i=t.x<t.next.x?t:t.next,m===s))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,l=i.x,h=i.y;let f=1/0,p;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&Ss(a<h?s:n,a,l,h,a<h?n:s,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(s-t.x),Ea(t,r)&&(p<f||p===f&&(t.x>i.x||t.x===i.x&&LS(i,t)))&&(i=t,f=p)),t=t.next;while(t!==o);return i}function LS(r,e){return $t(r.prev,r,e.prev)<0&&$t(e.next,r,r.next)<0}function IS(r,e,t,n){let i=r;do i.z===0&&(i.z=gu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,US(i)}function US(r){let e,t,n,i,s,a,o,l,h=1;do{for(t=r,r=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,h*=2}while(a>1);return r}function gu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function OS(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ss(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function NS(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!FS(r,e)&&(Ea(r,e)&&Ea(e,r)&&BS(r,e)&&($t(r.prev,r,e.prev)||$t(r,e.prev,e))||al(r,e)&&$t(r.prev,r,r.next)>0&&$t(e.prev,e,e.next)>0)}function $t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function al(r,e){return r.x===e.x&&r.y===e.y}function vp(r,e,t,n){const i=Do($t(r,e,t)),s=Do($t(r,e,n)),a=Do($t(t,n,r)),o=Do($t(t,n,e));return!!(i!==s&&a!==o||i===0&&Po(r,t,e)||s===0&&Po(r,n,e)||a===0&&Po(t,r,n)||o===0&&Po(t,e,n))}function Po(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Do(r){return r>0?1:r<0?-1:0}function FS(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&vp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ea(r,e){return $t(r.prev,r,r.next)<0?$t(r,e,r.next)>=0&&$t(r,r.prev,e)>=0:$t(r,e,r.prev)<0||$t(r,r.next,e)<0}function BS(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function yp(r,e){const t=new _u(r.i,r.x,r.y),n=new _u(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qf(r,e,t,n){const i=new _u(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function _u(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kS(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class pr{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return pr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];ed(e),td(n,e);let a=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,td(n,t[l]);const o=bS.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ed(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function td(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class $u extends Vi{constructor(e=new Ku([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const h=e[o];a(h)}this.setAttribute("position",new si(i,3)),this.setAttribute("uv",new si(s,2)),this.computeVertexNormals();function a(o){const l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:g-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,P=t.UVGenerator!==void 0?t.UVGenerator:zS;let T,E=!1,F,N,L,k;v&&(T=v.getSpacedPoints(f),E=!0,m=!1,F=v.computeFrenetFrames(f,!1),N=new V,L=new V,k=new V),m||(_=0,g=0,S=0,x=0);const C=o.extractPoints(h);let w=C.shape;const z=C.holes;if(!pr.isClockWise(w)){w=w.reverse();for(let ye=0,we=z.length;ye<we;ye++){const B=z[ye];pr.isClockWise(B)&&(z[ye]=B.reverse())}}const $=pr.triangulateShape(w,z),re=w;for(let ye=0,we=z.length;ye<we;ye++){const B=z[ye];w=w.concat(B)}function le(ye,we,B){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(we,B)}const te=w.length,ue=$.length;function J(ye,we,B){let Ze,be,Xe;const Pe=ye.x-we.x,xe=ye.y-we.y,qe=B.x-ye.x,O=B.y-ye.y,R=Pe*Pe+xe*xe,W=Pe*O-xe*qe;if(Math.abs(W)>Number.EPSILON){const de=Math.sqrt(R),Me=Math.sqrt(qe*qe+O*O),fe=we.x-xe/de,Je=we.y+Pe/de,ke=B.x-O/Me,Ye=B.y+qe/Me,St=((ke-fe)*O-(Ye-Je)*qe)/(Pe*O-xe*qe);Ze=fe+Pe*St-ye.x,be=Je+xe*St-ye.y;const Te=Ze*Ze+be*be;if(Te<=2)return new Ie(Ze,be);Xe=Math.sqrt(Te/2)}else{let de=!1;Pe>Number.EPSILON?qe>Number.EPSILON&&(de=!0):Pe<-Number.EPSILON?qe<-Number.EPSILON&&(de=!0):Math.sign(xe)===Math.sign(O)&&(de=!0),de?(Ze=-xe,be=Pe,Xe=Math.sqrt(R)):(Ze=Pe,be=xe,Xe=Math.sqrt(R/2))}return new Ie(Ze/Xe,be/Xe)}const Ae=[];for(let ye=0,we=re.length,B=we-1,Ze=ye+1;ye<we;ye++,B++,Ze++)B===we&&(B=0),Ze===we&&(Ze=0),Ae[ye]=J(re[ye],re[B],re[Ze]);const Le=[];let We,ot=Ae.concat();for(let ye=0,we=z.length;ye<we;ye++){const B=z[ye];We=[];for(let Ze=0,be=B.length,Xe=be-1,Pe=Ze+1;Ze<be;Ze++,Xe++,Pe++)Xe===be&&(Xe=0),Pe===be&&(Pe=0),We[Ze]=J(B[Ze],B[Xe],B[Pe]);Le.push(We),ot=ot.concat(We)}for(let ye=0;ye<_;ye++){const we=ye/_,B=g*Math.cos(we*Math.PI/2),Ze=S*Math.sin(we*Math.PI/2)+x;for(let be=0,Xe=re.length;be<Xe;be++){const Pe=le(re[be],Ae[be],Ze);Ce(Pe.x,Pe.y,-B)}for(let be=0,Xe=z.length;be<Xe;be++){const Pe=z[be];We=Le[be];for(let xe=0,qe=Pe.length;xe<qe;xe++){const O=le(Pe[xe],We[xe],Ze);Ce(O.x,O.y,-B)}}}const Et=S+x;for(let ye=0;ye<te;ye++){const we=m?le(w[ye],ot[ye],Et):w[ye];E?(L.copy(F.normals[0]).multiplyScalar(we.x),N.copy(F.binormals[0]).multiplyScalar(we.y),k.copy(T[0]).add(L).add(N),Ce(k.x,k.y,k.z)):Ce(we.x,we.y,0)}for(let ye=1;ye<=f;ye++)for(let we=0;we<te;we++){const B=m?le(w[we],ot[we],Et):w[we];E?(L.copy(F.normals[ye]).multiplyScalar(B.x),N.copy(F.binormals[ye]).multiplyScalar(B.y),k.copy(T[ye]).add(L).add(N),Ce(k.x,k.y,k.z)):Ce(B.x,B.y,p/f*ye)}for(let ye=_-1;ye>=0;ye--){const we=ye/_,B=g*Math.cos(we*Math.PI/2),Ze=S*Math.sin(we*Math.PI/2)+x;for(let be=0,Xe=re.length;be<Xe;be++){const Pe=le(re[be],Ae[be],Ze);Ce(Pe.x,Pe.y,p+B)}for(let be=0,Xe=z.length;be<Xe;be++){const Pe=z[be];We=Le[be];for(let xe=0,qe=Pe.length;xe<qe;xe++){const O=le(Pe[xe],We[xe],Ze);E?Ce(O.x,O.y+T[f-1].y,T[f-1].x+B):Ce(O.x,O.y,p+B)}}}he(),Se();function he(){const ye=i.length/3;if(m){let we=0,B=te*we;for(let Ze=0;Ze<ue;Ze++){const be=$[Ze];rt(be[2]+B,be[1]+B,be[0]+B)}we=f+_*2,B=te*we;for(let Ze=0;Ze<ue;Ze++){const be=$[Ze];rt(be[0]+B,be[1]+B,be[2]+B)}}else{for(let we=0;we<ue;we++){const B=$[we];rt(B[2],B[1],B[0])}for(let we=0;we<ue;we++){const B=$[we];rt(B[0]+te*f,B[1]+te*f,B[2]+te*f)}}n.addGroup(ye,i.length/3-ye,0)}function Se(){const ye=i.length/3;let we=0;Ke(re,we),we+=re.length;for(let B=0,Ze=z.length;B<Ze;B++){const be=z[B];Ke(be,we),we+=be.length}n.addGroup(ye,i.length/3-ye,1)}function Ke(ye,we){let B=ye.length;for(;--B>=0;){const Ze=B;let be=B-1;be<0&&(be=ye.length-1);for(let Xe=0,Pe=f+_*2;Xe<Pe;Xe++){const xe=te*Xe,qe=te*(Xe+1),O=we+Ze+xe,R=we+be+xe,W=we+be+qe,de=we+Ze+qe;mt(O,R,W,de)}}}function Ce(ye,we,B){l.push(ye),l.push(we),l.push(B)}function rt(ye,we,B){ut(ye),ut(we),ut(B);const Ze=i.length/3,be=P.generateTopUV(n,i,Ze-3,Ze-2,Ze-1);wt(be[0]),wt(be[1]),wt(be[2])}function mt(ye,we,B,Ze){ut(ye),ut(we),ut(Ze),ut(we),ut(B),ut(Ze);const be=i.length/3,Xe=P.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);wt(Xe[0]),wt(Xe[1]),wt(Xe[3]),wt(Xe[1]),wt(Xe[2]),wt(Xe[3])}function ut(ye){i.push(l[ye*3+0]),i.push(l[ye*3+1]),i.push(l[ye*3+2])}function wt(ye){s.push(ye.x),s.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return GS(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new mu[i.type]().fromJSON(i)),new $u(n,e.options)}}const zS={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[i*3],f=e[i*3+1];return[new Ie(s,a),new Ie(o,l),new Ie(h,f)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],f=e[n*3+1],p=e[n*3+2],m=e[i*3],g=e[i*3+1],S=e[i*3+2],x=e[s*3],_=e[s*3+1],v=e[s*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new Ie(a,1-l),new Ie(h,1-p),new Ie(m,1-S),new Ie(x,1-v)]:[new Ie(o,1-l),new Ie(f,1-p),new Ie(g,1-S),new Ie(_,1-v)]}};function GS(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ju extends Vi{constructor(e=new Ku([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let f=0;f<e.length;f++)h(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new si(i,3)),this.setAttribute("normal",new si(s,3)),this.setAttribute("uv",new si(a,2));function h(f){const p=i.length/3,m=f.extractPoints(t);let g=m.shape;const S=m.holes;pr.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,v=S.length;_<v;_++){const P=S[_];pr.isClockWise(P)===!0&&(S[_]=P.reverse())}const x=pr.triangulateShape(g,S);for(let _=0,v=S.length;_<v;_++){const P=S[_];g=g.concat(P)}for(let _=0,v=g.length;_<v;_++){const P=g[_];i.push(P.x,P.y,0),s.push(0,0,1),a.push(P.x,P.y)}for(let _=0,v=x.length;_<v;_++){const P=x[_],T=P[0]+p,E=P[1]+p,F=P[2]+p;n.push(T,E,F),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return VS(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const a=t[e.shapes[i]];n.push(a)}return new ju(n,e.curveSegments)}}function VS(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class xp extends Fa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class HS extends xp{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Zu extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const _c=new Ht,nd=new V,id=new V;class Mp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hu,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rd=new Ht,la=new V,vc=new V;class WS extends Mp{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),la.setFromMatrixPosition(e.matrixWorld),n.position.copy(la),vc.copy(n.position),vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vc),n.updateMatrixWorld(),i.makeTranslation(-la.x,-la.y,-la.z),rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rd)}}class sd extends Zu{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new WS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class XS extends Mp{constructor(){super(new ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ad extends Zu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new XS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qS extends Zu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class YS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=od();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function od(){return performance.now()}const ld=new Ht;class Sp{constructor(e,t,n=0,i=1/0){this.ray=new Jd(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(e,t=!0,n=[]){return vu(e,this,n,t),n.sort(cd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)vu(e[i],this,n,t);return n.sort(cd),n}}function cd(r,e){return r.distance-e.distance}function vu(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)vu(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);function Ii(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function bp(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $n={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ta={duration:.5,overwrite:!1,delay:0},Ju,dn,Xt,ii=1e8,Bt=1/ii,yu=Math.PI*2,KS=yu/4,$S=0,Ep=Math.sqrt,jS=Math.cos,ZS=Math.sin,hn=function(e){return typeof e=="string"},Zt=function(e){return typeof e=="function"},zi=function(e){return typeof e=="number"},Qu=function(e){return typeof e>"u"},bi=function(e){return typeof e=="object"},Un=function(e){return e!==!1},eh=function(){return typeof window<"u"},Lo=function(e){return Zt(e)||hn(e)},wp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Mn=Array.isArray,JS=/random\([^)]+\)/g,QS=/,\s*/g,ud=/(?:-?\.?\d|\.)+/gi,Tp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,bs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,yc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ap=/[+-]=-?[.\d]+/,eb=/[^,'"\[\]\s]+/gi,tb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Kt,vi,xu,th,jn={},qo={},Cp,Rp=function(e){return(qo=Fs(e,jn))&&Bn},nh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Aa=function(e,t){return!t&&console.warn(e)},Pp=function(e,t){return e&&(jn[e]=t)&&qo&&(qo[e]=t)||jn},Ca=function(){return 0},nb={suppressEvents:!0,isStart:!0,kill:!1},zo={suppressEvents:!0,kill:!1},ib={suppressEvents:!0},ih={},mr=[],Mu={},Dp,Vn={},xc={},hd=30,Go=[],rh="",sh=function(e){var t=e[0],n,i;if(bi(t)||Zt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Go.length;i--&&!Go[i].targetTest(t););n=Go[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Qp(e[i],n)))||e.splice(i,1);return e},Xr=function(e){return e._gsap||sh(ri(e))[0]._gsap},Lp=function(e,t,n){return(n=e[t])&&Zt(n)?e[t]():Qu(n)&&e.getAttribute&&e.getAttribute(t)||n},On=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Yt=function(e){return Math.round(e*1e7)/1e7||0},Cs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},rb=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Yo=function(){var e=mr.length,t=mr.slice(0),n,i;for(Mu={},mr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ah=function(e){return!!(e._initted||e._startAt||e.add)},Ip=function(e,t,n,i){mr.length&&!dn&&Yo(),e.render(t,n,!!(dn&&t<0&&ah(e))),mr.length&&!dn&&Yo()},Up=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(eb).length<2?t:hn(e)?e.trim():e},Op=function(e){return e},Zn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},sb=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Fs=function(e,t){for(var n in t)e[n]=t[n];return e},fd=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=bi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ko=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},va=function(e){var t=e.parent||Kt,n=e.keyframes?sb(Mn(e.keyframes)):Zn;if(Un(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},ab=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Np=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},ol=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},yr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ob=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Su=function(e,t,n,i){return e._startAt&&(dn?e._startAt.revert(zo):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},lb=function r(e){return!e||e._ts&&r(e.parent)},dd=function(e){return e._repeat?Bs(e._tTime,e=e.duration()+e._rDelay)*e:0},Bs=function(e,t){var n=Math.floor(e=Yt(e/t));return e&&n===e?n-1:n},$o=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ll=function(e){return e._end=Yt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Bt)||0))},cl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Yt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ll(e),n._dirty||qr(n,e)),e},Fp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=$o(e.rawTime(),t),(!t._dur||Ba(0,t.totalDuration(),n)-t._tTime>Bt)&&t.render(n,!0)),qr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Bt}},Mi=function(e,t,n,i){return t.parent&&yr(t),t._start=Yt((zi(n)?n:!n&&jo(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Kt?ni(e,n,t):e._time)+t._delay),t._end=Yt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Np(e,t,"_first","_last",e._sort?"_start":0),jo(t)||(e._recent=t),i||Fp(e,t),e._ts<0&&cl(e,e._tTime),e},Bp=function(e,t){return(jn.ScrollTrigger||nh("scrollTrigger",t))&&jn.ScrollTrigger.create(t,e)},kp=function(e,t,n,i,s){if(lh(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Dp!==Wn.frame)return mr.push(e),e._lazy=[s,i],1},cb=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},jo=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},ub=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&cb(e)&&!(!e._initted&&jo(e))||(e._ts<0||e._dp._ts<0)&&!jo(e))?0:1,o=e._rDelay,l=0,h,f,p;if(o&&e._repeat&&(l=Ba(0,e._tDur,t),f=Bs(l,o),e._yoyo&&f&1&&(a=1-a),f!==Bs(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||dn||i||e._zTime===Bt||!t&&e._zTime){if(!e._initted&&kp(e,t,i,n,l))return;for(p=e._zTime,e._zTime=t||(n?Bt:0),n||(n=t&&!p),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,h=e._pt;h;)h.r(a,h.d),h=h._next;t<0&&Su(e,t,n,!0),e._onUpdate&&!n&&qn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&qn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&yr(e,1),!n&&!dn&&(qn(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},hb=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ks=function(e,t,n,i){var s=e._repeat,a=Yt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Yt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&cl(e,e._tTime=e._tDur*o),e.parent&&ll(e),n||qr(e.parent,e),e},pd=function(e){return e instanceof Ln?qr(e):ks(e,e._dur)},fb={_start:0,endTime:Ca,totalDuration:Ca},ni=function r(e,t,n){var i=e.labels,s=e._recent||fb,a=e.duration()>=ii?s.endTime(!1):e._dur,o,l,h;return hn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),h=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),h&&n&&(l=l/100*(Mn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},ya=function(e,t,n){var i=zi(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Un(l.vars.inherit)&&l.parent;a.immediateRender=Un(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new tn(t[0],a,t[s+1])},Sr=function(e,t){return e||e===0?t(e):t},Ba=function(e,t,n){return n<e?e:n>t?t:n},yn=function(e,t){return!hn(e)||!(t=tb.exec(e))?"":t[1]},db=function(e,t,n){return Sr(n,function(i){return Ba(e,t,i)})},bu=[].slice,zp=function(e,t){return e&&bi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&bi(e[0]))&&!e.nodeType&&e!==vi},pb=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return hn(i)&&!t||zp(i,1)?(s=n).push.apply(s,ri(i)):n.push(i)})||n},ri=function(e,t,n){return Xt&&!t&&Xt.selector?Xt.selector(e):hn(e)&&!n&&(xu||!zs())?bu.call((t||th).querySelectorAll(e),0):Mn(e)?pb(e,n):zp(e)?bu.call(e,0):e?[e]:[]},Eu=function(e){return e=ri(e)[0]||Aa("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ri(t,n.querySelectorAll?n:n===e?Aa("Invalid scope")||th.createElement("div"):e)}},Gp=function(e){return e.sort(function(){return .5-Math.random()})},Vp=function(e){if(Zt(e))return e;var t=bi(e)?e:{each:e},n=Yr(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,h=t.axis,f=i,p=i;return hn(i)?f=p={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(f=i[0],p=i[1]),function(m,g,S){var x=(S||t).length,_=a[x],v,P,T,E,F,N,L,k,C;if(!_){if(C=t.grid==="auto"?0:(t.grid||[1,ii])[1],!C){for(L=-ii;L<(L=S[C++].getBoundingClientRect().left)&&C<x;);C<x&&C--}for(_=a[x]=[],v=l?Math.min(C,x)*f-.5:i%C,P=C===ii?0:l?x*p/C-.5:i/C|0,L=0,k=ii,N=0;N<x;N++)T=N%C-v,E=P-(N/C|0),_[N]=F=h?Math.abs(h==="y"?E:T):Ep(T*T+E*E),F>L&&(L=F),F<k&&(k=F);i==="random"&&Gp(_),_.max=L-k,_.min=k,_.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(C>x?x-1:h?h==="y"?x/C:C:Math.max(C,x/C))||0)*(i==="edges"?-1:1),_.b=x<0?s-x:s,_.u=yn(t.amount||t.each)||0,n=n&&x<0?Ab(n):n}return x=(_[m]-_.min)/_.max||0,Yt(_.b+(n?n(x):x)*_.v)+_.u}},wu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Yt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(zi(n)?0:yn(n))}},Hp=function(e,t){var n=Mn(e),i,s;return!n&&bi(e)&&(i=n=e.radius||ii,e.values?(e=ri(e.values),(s=!zi(e[0]))&&(i*=i)):e=wu(e.increment)),Sr(t,n?Zt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),h=ii,f=0,p=e.length,m,g;p--;)s?(m=e[p].x-o,g=e[p].y-l,m=m*m+g*g):m=Math.abs(e[p]-o),m<h&&(h=m,f=p);return f=!i||h<=i?e[f]:a,s||f===a||zi(a)?f:f+yn(a)}:wu(e))},Wp=function(e,t,n,i){return Sr(Mn(e)?!t:n===!0?!!(n=0):!i,function(){return Mn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},mb=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},gb=function(e,t){return function(n){return e(parseFloat(n))+(t||yn(n))}},_b=function(e,t,n){return qp(e,t,0,1,n)},Xp=function(e,t,n){return Sr(n,function(i){return e[~~t(i)]})},vb=function r(e,t,n){var i=t-e;return Mn(e)?Xp(e,r(0,e.length),t):Sr(n,function(s){return(i+(s-e)%i)%i+e})},yb=function r(e,t,n){var i=t-e,s=i*2;return Mn(e)?Xp(e,r(0,e.length-1),t):Sr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},Ra=function(e){return e.replace(JS,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(QS);return Wp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},qp=function(e,t,n,i,s){var a=t-e,o=i-n;return Sr(s,function(l){return n+((l-e)/a*o||0)})},xb=function r(e,t,n,i){var s=isNaN(e+t)?0:function(g){return(1-g)*e+g*t};if(!s){var a=hn(e),o={},l,h,f,p,m;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Mn(e)&&!Mn(t)){for(f=[],p=e.length,m=p-2,h=1;h<p;h++)f.push(r(e[h-1],e[h]));p--,s=function(S){S*=p;var x=Math.min(m,~~S);return f[x](S-x)},n=t}else i||(e=Fs(Mn(e)?[]:{},e));if(!f){for(l in t)oh.call(o,e,l,"get",t[l]);s=function(S){return hh(S,o)||(a?e.p:e)}}}return Sr(n,s)},md=function(e,t,n){var i=e.labels,s=ii,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},qn=function(e,t,n){var i=e.vars,s=i[t],a=Xt,o=e._ctx,l,h,f;if(s)return l=i[t+"Params"],h=i.callbackScope||e,n&&mr.length&&Yo(),o&&(Xt=o),f=l?s.apply(h,l):s.call(h),Xt=a,f},fa=function(e){return yr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!dn),e.progress()<1&&qn(e,"onInterrupt"),e},Es,Yp=[],Kp=function(e){if(e)if(e=!e.name&&e.default||e,eh()||e.headless){var t=e.name,n=Zt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Ca,render:hh,add:oh,kill:Fb,modifier:Nb,rawVars:0},a={targetTest:0,get:0,getSetter:uh,aliases:{},register:0};if(zs(),e!==i){if(Vn[t])return;Zn(i,Zn(Ko(e,s),a)),Fs(i.prototype,Fs(s,Ko(e,a))),Vn[i.prop=t]=i,e.targetTest&&(Go.push(i),ih[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Pp(t,i),e.register&&e.register(Bn,i,Nn)}else Yp.push(e)},Gt=255,da={aqua:[0,Gt,Gt],lime:[0,Gt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Gt],navy:[0,0,128],white:[Gt,Gt,Gt],olive:[128,128,0],yellow:[Gt,Gt,0],orange:[Gt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Gt,0,0],pink:[Gt,192,203],cyan:[0,Gt,Gt],transparent:[Gt,Gt,Gt,0]},Mc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Gt+.5|0},$p=function(e,t,n){var i=e?zi(e)?[e>>16,e>>8&Gt,e&Gt]:0:da.black,s,a,o,l,h,f,p,m,g,S;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),da[e])i=da[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Gt,i&Gt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Gt,e&Gt]}else if(e.substr(0,3)==="hsl"){if(i=S=e.match(ud),!t)l=+i[0]%360/360,h=+i[1]/100,f=+i[2]/100,a=f<=.5?f*(h+1):f+h-f*h,s=f*2-a,i.length>3&&(i[3]*=1),i[0]=Mc(l+1/3,s,a),i[1]=Mc(l,s,a),i[2]=Mc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(Tp),n&&i.length<4&&(i[3]=1),i}else i=e.match(ud)||da.transparent;i=i.map(Number)}return t&&!S&&(s=i[0]/Gt,a=i[1]/Gt,o=i[2]/Gt,p=Math.max(s,a,o),m=Math.min(s,a,o),f=(p+m)/2,p===m?l=h=0:(g=p-m,h=f>.5?g/(2-p-m):g/(p+m),l=p===s?(a-o)/g+(a<o?6:0):p===a?(o-s)/g+2:(s-a)/g+4,l*=60),i[0]=~~(l+.5),i[1]=~~(h*100+.5),i[2]=~~(f*100+.5)),n&&i.length<4&&(i[3]=1),i},jp=function(e){var t=[],n=[],i=-1;return e.split(gr).forEach(function(s){var a=s.match(bs)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},gd=function(e,t,n){var i="",s=(e+i).match(gr),a=t?"hsla(":"rgba(",o=0,l,h,f,p;if(!s)return e;if(s=s.map(function(m){return(m=$p(m,t,1))&&a+(t?m[0]+","+m[1]+"%,"+m[2]+"%,"+m[3]:m.join(","))+")"}),n&&(f=jp(e),l=n.c,l.join(i)!==f.c.join(i)))for(h=e.replace(gr,"1").split(bs),p=h.length-1;o<p;o++)i+=h[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(f.length?f:s.length?s:n).shift());if(!h)for(h=e.split(gr),p=h.length-1;o<p;o++)i+=h[o]+s[o];return i+h[p]},gr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in da)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Mb=/hsl[a]?\(/,Zp=function(e){var t=e.join(" "),n;if(gr.lastIndex=0,gr.test(t))return n=Mb.test(t),e[1]=gd(e[1],n),e[0]=gd(e[0],n,jp(e[1])),!0},Pa,Wn=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,h,f,p,m,g,S=function x(_){var v=r()-i,P=_===!0,T,E,F,N;if((v>e||v<0)&&(n+=v-t),i+=v,F=i-n,T=F-a,(T>0||P)&&(N=++p.frame,m=F-p.time*1e3,p.time=F=F/1e3,a+=T+(T>=s?0:s-T),E=1),P||(l=h(x)),E)for(g=0;g<o.length;g++)o[g](F,m,N,_)};return p={time:0,frame:0,tick:function(){S(!0)},deltaRatio:function(_){return m/(1e3/(_||60))},wake:function(){Cp&&(!xu&&eh()&&(vi=xu=window,th=vi.document||{},jn.gsap=Bn,(vi.gsapVersions||(vi.gsapVersions=[])).push(Bn.version),Rp(qo||vi.GreenSockGlobals||!vi.gsap&&vi||{}),Yp.forEach(Kp)),f=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&p.sleep(),h=f||function(_){return setTimeout(_,a-p.time*1e3+1|0)},Pa=1,S(2))},sleep:function(){(f?cancelAnimationFrame:clearTimeout)(l),Pa=0,h=Ca},lagSmoothing:function(_,v){e=_||1/0,t=Math.min(v||33,e)},fps:function(_){s=1e3/(_||240),a=p.time*1e3+s},add:function(_,v,P){var T=v?function(E,F,N,L){_(E,F,N,L),p.remove(T)}:_;return p.remove(_),o[P?"unshift":"push"](T),zs(),T},remove:function(_,v){~(v=o.indexOf(_))&&o.splice(v,1)&&g>=v&&g--},_listeners:o},p})(),zs=function(){return!Pa&&Wn.wake()},Dt={},Sb=/^[\d.\-M][\d.\-,\s]/,bb=/["']/g,Eb=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,h;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,h=l.substr(0,o),t[i]=isNaN(h)?h.replace(bb,"").trim():+h,i=l.substr(o+1).trim();return t},wb=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Tb=function(e){var t=(e+"").split("("),n=Dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Eb(t[1])]:wb(e).split(",").map(Up)):Dt._CE&&Sb.test(e)?Dt._CE("",e):n},Ab=function(e){return function(t){return 1-e(1-t)}},Yr=function(e,t){return e&&(Zt(e)?e:Dt[e]||Tb(e))||t},Qr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return On(e,function(o){Dt[o]=jn[o]=s,Dt[a=o.toLowerCase()]=n;for(var l in s)Dt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Dt[o+"."+l]=s[l]}),s},Jp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Sc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/yu*(Math.asin(1/i)||0),o=function(f){return f===1?1:i*Math.pow(2,-10*f)*ZS((f-a)*s)+1},l=e==="out"?o:e==="in"?function(h){return 1-o(1-h)}:Jp(o);return s=yu/s,l.config=function(h,f){return r(e,h,f)},l},bc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Jp(n);return i.config=function(s){return r(e,s)},i};On("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Qr(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Dt.Linear.easeNone=Dt.none=Dt.Linear.easeIn;Qr("Elastic",Sc("in"),Sc("out"),Sc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Qr("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Qr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Qr("Circ",function(r){return-(Ep(1-r*r)-1)});Qr("Sine",function(r){return r===1?1:-jS(r*KS)+1});Qr("Back",bc("in"),bc("out"),bc());Dt.SteppedEase=Dt.steps=jn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-Bt;return function(o){return((i*Ba(0,a,o)|0)+s)*n}}};Ta.ease=Dt["quad.out"];On("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return rh+=r+","+r+"Params,"});var Qp=function(e,t){this.id=$S++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Lp,this.set=t?t.getSetter:uh},Da=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ks(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),Pa||Wn.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ks(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(zs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(cl(this,n),!s._dp||s.parent||Fp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Mi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Ip(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+dd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+dd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Bs(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?$o(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Bt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Ba(-Math.abs(this._delay),o,s),i!==!1),ll(this),ob(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{zs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Bt,a;if(s)for(this._tTime-=Bt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Bt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Yt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Mi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Un(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$o(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=ib);var i=dn;return dn=n,ah(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,pd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,pd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(ni(this,n),Un(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Un(i)),this._dur||(this._zTime=-Bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Bt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Zt(n)?n:Op,l=function(){var f=i.then;i.then=null,s&&s(),Zt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=f),a(o),i.then=f};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){fa(this)},r})();Zn(Da.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Bt,_prom:0,_ps:!1,_rts:1});var Ln=(function(r){bp(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Un(n.sortChildren),Kt&&Mi(n.parent||Kt,Ii(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Bp(Ii(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return ya(0,arguments,this),this},t.from=function(i,s,a){return ya(1,arguments,this),this},t.fromTo=function(i,s,a,o){return ya(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,va(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new tn(i,s,ni(this,a),1),this},t.call=function(i,s,a){return Mi(this,tn.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,h,f){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=h,a.onCompleteParams=f,a.parent=this,new tn(i,a,ni(this,l)),this},t.staggerFrom=function(i,s,a,o,l,h,f){return a.runBackwards=1,va(a).immediateRender=Un(a.immediateRender),this.staggerTo(i,s,a,o,l,h,f)},t.staggerFromTo=function(i,s,a,o,l,h,f,p){return o.startAt=a,va(o).immediateRender=Un(o.immediateRender),this.staggerTo(i,s,o,l,h,f,p)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,h=this._dur,f=i<=0?0:Yt(i),p=this._zTime<0!=i<0&&(this._initted||!h),m,g,S,x,_,v,P,T,E,F,N,L;if(this!==Kt&&f>l&&i>=0&&(f=l),f!==this._tTime||a||p){if(o!==this._time&&h&&(f+=this._time-o,i+=this._time-o),m=f,E=this._start,T=this._ts,v=!T,p&&(h||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(N=this._yoyo,_=h+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(_*100+i,s,a);if(m=Yt(f%_),f===l?(x=this._repeat,m=h):(F=Yt(f/_),x=~~F,x&&x===F&&(m=h,x--),m>h&&(m=h)),F=Bs(this._tTime,_),!o&&this._tTime&&F!==x&&this._tTime-F*_-this._dur<=0&&(F=x),N&&x&1&&(m=h-m,L=1),x!==F&&!this._lock){var k=N&&F&1,C=k===(N&&x&1);if(x<F&&(k=!k),o=k?0:f%h?h:f,this._lock=1,this.render(o||(L?0:Yt(x*_)),s,!h)._lock=0,this._tTime=f,!s&&this.parent&&qn(this,"onRepeat"),this.vars.repeatRefresh&&!L&&(this.invalidate()._lock=1,F=x),o&&o!==this._time||v!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,l=this._tDur,C&&(this._lock=2,o=k?h:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!L&&this.invalidate()),this._lock=0,!this._ts&&!v)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(P=hb(this,Yt(o),Yt(m)),P&&(f-=m-(m=P._start))),this._tTime=f,this._time=m,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&f&&h&&!s&&!F&&(qn(this,"onStart"),this._tTime!==f))return this;if(m>=o&&i>=0)for(g=this._first;g;){if(S=g._next,(g._act||m>=g._start)&&g._ts&&P!==g){if(g.parent!==this)return this.render(i,s,a);if(g.render(g._ts>0?(m-g._start)*g._ts:(g._dirty?g.totalDuration():g._tDur)+(m-g._start)*g._ts,s,a),m!==this._time||!this._ts&&!v){P=0,S&&(f+=this._zTime=-Bt);break}}g=S}else{g=this._last;for(var w=i<0?i:m;g;){if(S=g._prev,(g._act||w<=g._end)&&g._ts&&P!==g){if(g.parent!==this)return this.render(i,s,a);if(g.render(g._ts>0?(w-g._start)*g._ts:(g._dirty?g.totalDuration():g._tDur)+(w-g._start)*g._ts,s,a||dn&&ah(g)),m!==this._time||!this._ts&&!v){P=0,S&&(f+=this._zTime=w?-Bt:Bt);break}}g=S}}if(P&&!s&&(this.pause(),P.render(m>=o?0:-Bt)._zTime=m>=o?1:-1,this._ts))return this._start=E,ll(this),this.render(i,s,a);this._onUpdate&&!s&&qn(this,"onUpdate",!0),(f===l&&this._tTime>=this.totalDuration()||!f&&o)&&(E===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!h)&&(f===l&&this._ts>0||!f&&this._ts<0)&&yr(this,1),!s&&!(i<0&&!o)&&(f||o||!l)&&(qn(this,f===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(zi(s)||(s=ni(this,s,i)),!(i instanceof Da)){if(Mn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(hn(i))return this.addLabel(i,s);if(Zt(i))i=tn.delayedCall(0,i);else return this}return this!==i?Mi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-ii);for(var l=[],h=this._first;h;)h._start>=o&&(h instanceof tn?s&&l.push(h):(a&&l.push(h),i&&l.push.apply(l,h.getChildren(!0,s,a)))),h=h._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return hn(i)?this.removeLabel(i):Zt(i)?this.killTweensOf(i):(i.parent===this&&ol(this,i),i===this._recent&&(this._recent=this._last),qr(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Yt(Wn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=ni(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=tn.delayedCall(0,s||Ca,a);return o.data="isPause",this._hasPause=1,Mi(this,o,ni(this,i))},t.removePause=function(i){var s=this._first;for(i=ni(this,i);s;)s._start===i&&s.data==="isPause"&&yr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)cr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=ri(i),l=this._first,h=zi(s),f;l;)l instanceof tn?rb(l._targets,o)&&(h?(!cr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(f=l.getTweensOf(o,s)).length&&a.push.apply(a,f),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=ni(a,i),l=s,h=l.startAt,f=l.onStart,p=l.onStartParams,m=l.immediateRender,g,S=tn.to(a,Zn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(h&&"time"in h?h.time:a._time))/a.timeScale())||Bt,onStart:function(){if(a.pause(),!g){var _=s.duration||Math.abs((o-(h&&"time"in h?h.time:a._time))/a.timeScale());S._dur!==_&&ks(S,_,0,1).render(S._time,!0,!0),g=1}f&&f.apply(S,p||[])}},s));return m?S.render(0):S},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,Zn({startAt:{time:ni(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),md(this,ni(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),md(this,ni(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Bt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,h;for(i=Yt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(h in l)l[h]>=a&&(l[h]+=i);return qr(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),qr(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=ii,h,f,p;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(p=a.parent;o;)h=o._prev,o._dirty&&o.totalDuration(),f=o._start,f>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Mi(a,o,f-o._delay,1)._lock=0):l=f,f<0&&o._ts&&(s-=f,(!p&&!a._dp||p&&p.smoothChildTiming)&&(a._start+=Yt(f/a._ts),a._time-=f,a._tTime-=f),a.shiftChildren(-f,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=h;ks(a,a===Kt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Kt._ts&&(Ip(Kt,$o(i,Kt)),Dp=Wn.frame),Wn.frame>=hd){hd+=$n.autoSleep||120;var s=Kt._first;if((!s||!s._ts)&&$n.autoSleep&&Wn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Wn.sleep()}}},e})(Da);Zn(Ln.prototype,{_lock:0,_hasPause:0,_forcing:0});var Cb=function(e,t,n,i,s,a,o){var l=new Nn(this._pt,e,t,0,1,rm,null,s),h=0,f=0,p,m,g,S,x,_,v,P;for(l.b=n,l.e=i,n+="",i+="",(v=~i.indexOf("random("))&&(i=Ra(i)),a&&(P=[n,i],a(P,e,t),n=P[0],i=P[1]),m=n.match(yc)||[];p=yc.exec(i);)S=p[0],x=i.substring(h,p.index),g?g=(g+1)%5:x.substr(-5)==="rgba("&&(g=1),S!==m[f++]&&(_=parseFloat(m[f-1])||0,l._pt={_next:l._pt,p:x||f===1?x:",",s:_,c:S.charAt(1)==="="?Cs(_,S)-_:parseFloat(S)-_,m:g&&g<4?Math.round:0},h=yc.lastIndex);return l.c=h<i.length?i.substring(h,i.length):"",l.fp=o,(Ap.test(i)||v)&&(l.e=0),this._pt=l,l},oh=function(e,t,n,i,s,a,o,l,h,f){Zt(i)&&(i=i(s||0,e,a));var p=e[t],m=n!=="get"?n:Zt(p)?h?e[t.indexOf("set")||!Zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():p,g=Zt(p)?h?Ib:nm:ch,S;if(hn(i)&&(~i.indexOf("random(")&&(i=Ra(i)),i.charAt(1)==="="&&(S=Cs(m,i)+(yn(m)||0),(S||S===0)&&(i=S))),!f||m!==i||Tu)return!isNaN(m*i)&&i!==""?(S=new Nn(this._pt,e,t,+m||0,i-(m||0),typeof p=="boolean"?Ob:im,0,g),h&&(S.fp=h),o&&S.modifier(o,this,e),this._pt=S):(!p&&!(t in e)&&nh(t,i),Cb.call(this,e,t,m,i,g,l||$n.stringFilter,h))},Rb=function(e,t,n,i,s){if(Zt(e)&&(e=xa(e,s,t,n,i)),!bi(e)||e.style&&e.nodeType||Mn(e)||wp(e))return hn(e)?xa(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=xa(e[o],s,t,n,i);return a},em=function(e,t,n,i,s,a){var o,l,h,f;if(Vn[e]&&(o=new Vn[e]).init(s,o.rawVars?t[e]:Rb(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Nn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Es))for(h=n._ptLookup[n._targets.indexOf(s)],f=o._props.length;f--;)h[o._props[f]]=l;return o},cr,Tu,lh=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,h=i.onUpdate,f=i.runBackwards,p=i.yoyoEase,m=i.keyframes,g=i.autoRevert,S=e._dur,x=e._startAt,_=e._targets,v=e.parent,P=v&&v.data==="nested"?v.vars.targets:_,T=e._overwrite==="auto"&&!Ju,E=e.timeline,F=i.easeReverse||p,N,L,k,C,w,z,ie,$,re,le,te,ue,J;if(E&&(!m||!s)&&(s="none"),e._ease=Yr(s,Ta.ease),e._rEase=F&&(Yr(F)||e._ease),e._from=!E&&!!i.runBackwards,e._from&&(e.ratio=1),!E||m&&!i.stagger){if($=_[0]?Xr(_[0]).harness:0,ue=$&&i[$.prop],N=Ko(i,ih),x&&(x._zTime<0&&x.progress(1),t<0&&f&&o&&!g?x.render(-1,!0):x.revert(f&&S?zo:nb),x._lazy=0),a){if(yr(e._startAt=tn.set(_,Zn({data:"isStart",overwrite:!1,parent:v,immediateRender:!0,lazy:!x&&Un(l),startAt:null,delay:0,onUpdate:h&&function(){return qn(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn||!o&&!g)&&e._startAt.revert(zo),o&&S&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(f&&S&&!x){if(t&&(o=!1),k=Zn({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Un(l),immediateRender:o,stagger:0,parent:v},N),ue&&(k[$.prop]=ue),yr(e._startAt=tn.set(_,k)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn?e._startAt.revert(zo):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Bt,Bt);else if(!t)return}for(e._pt=e._ptCache=0,l=S&&Un(l)||l&&!S,L=0;L<_.length;L++){if(w=_[L],ie=w._gsap||sh(_)[L]._gsap,e._ptLookup[L]=le={},Mu[ie.id]&&mr.length&&Yo(),te=P===_?L:P.indexOf(w),$&&(re=new $).init(w,ue||N,e,te,P)!==!1&&(e._pt=C=new Nn(e._pt,w,re.name,0,1,re.render,re,0,re.priority),re._props.forEach(function(Ae){le[Ae]=C}),re.priority&&(z=1)),!$||ue)for(k in N)Vn[k]&&(re=em(k,N,e,te,w,P))?re.priority&&(z=1):le[k]=C=oh.call(e,w,k,"get",N[k],te,P,0,i.stringFilter);e._op&&e._op[L]&&e.kill(w,e._op[L]),T&&e._pt&&(cr=e,Kt.killTweensOf(w,le,e.globalTime(t)),J=!e.parent,cr=0),e._pt&&l&&(Mu[ie.id]=1)}z&&sm(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!J,m&&t<=0&&E.render(ii,!0,!0)},Pb=function(e,t,n,i,s,a,o,l){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],f,p,m,g;if(!h)for(h=e._ptCache[t]=[],m=e._ptLookup,g=e._targets.length;g--;){if(f=m[g][t],f&&f.d&&f.d._pt)for(f=f.d._pt;f&&f.p!==t&&f.fp!==t;)f=f._next;if(!f)return Tu=1,e.vars[t]="+=0",lh(e,o),Tu=0,l?Aa(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(f)}for(g=h.length;g--;)p=h[g],f=p._pt||p,f.s=(i||i===0)&&!s?i:f.s+(i||0)+a*f.c,f.c=n-f.s,p.e&&(p.e=Jt(n)+yn(p.e)),p.b&&(p.b=f.s+yn(p.b))},Db=function(e,t){var n=e[0]?Xr(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=Fs({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},Lb=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(Mn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,h){return o.push({t:h/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},xa=function(e,t,n,i,s){return Zt(e)?e.call(t,n,i,s):hn(e)&&~e.indexOf("random(")?Ra(e):e},Zo=rh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",tm={};On(Zo+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return tm[r]=1});Zo=Zo.split(",");var tn=(function(r){bp(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:va(i))||this;var l=o.vars,h=l.duration,f=l.delay,p=l.immediateRender,m=l.stagger,g=l.overwrite,S=l.keyframes,x=l.defaults,_=l.scrollTrigger,v=i.parent||Kt,P=(Mn(n)||wp(n)?zi(n[0]):"length"in i)?[n]:ri(n),T,E,F,N,L,k,C,w;if(o._targets=P.length?sh(P):Aa("GSAP target "+n+" not found. https://gsap.com",!$n.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=g,S||m||Lo(h)||Lo(f)){i=o.vars;var z=i.easeReverse||i.yoyoEase;if(T=o.timeline=new Ln({data:"nested",defaults:x||{},targets:v&&v.data==="nested"?v.vars.targets:P}),T.kill(),T.parent=T._dp=Ii(o),T._start=0,m||Lo(h)||Lo(f)){if(N=P.length,C=m&&Vp(m),bi(m))for(L in m)~Zo.indexOf(L)&&(w||(w={}),w[L]=m[L]);for(E=0;E<N;E++)F=Ko(i,tm),F.stagger=0,z&&(F.easeReverse=z),w&&Fs(F,w),k=P[E],F.duration=+xa(h,Ii(o),E,k,P),F.delay=(+xa(f,Ii(o),E,k,P)||0)-o._delay,!m&&N===1&&F.delay&&(o._delay=f=F.delay,o._start+=f,F.delay=0),T.to(k,F,C?C(E,k,P):0),T._ease=Dt.none;T.duration()?h=f=0:o.timeline=0}else if(S){va(Zn(T.vars.defaults,{ease:"none"})),T._ease=Yr(S.ease||i.ease||"none");var ie=0,$,re,le;if(Mn(S))S.forEach(function(te){return T.to(P,te,">")}),T.duration();else{F={};for(L in S)L==="ease"||L==="easeEach"||Lb(L,S[L],F,S.easeEach);for(L in F)for($=F[L].sort(function(te,ue){return te.t-ue.t}),ie=0,E=0;E<$.length;E++)re=$[E],le={ease:re.e,duration:(re.t-(E?$[E-1].t:0))/100*h},le[L]=re.v,T.to(P,le,ie),ie+=le.duration;T.duration()<h&&T.to({},{duration:h-T.duration()})}}h||o.duration(h=T.duration())}else o.timeline=0;return g===!0&&!Ju&&(cr=Ii(o),Kt.killTweensOf(P),cr=0),Mi(v,Ii(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(p||!h&&!S&&o._start===Yt(v._time)&&Un(p)&&lb(Ii(o))&&v.data!=="nested")&&(o._tTime=-Bt,o.render(Math.max(0,-f)||0)),_&&Bp(Ii(o),_),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,h=this._dur,f=i<0,p=i>l-Bt&&!f?l:i<Bt?0:i,m,g,S,x,_,v,P,T;if(!h)ub(this,i,s,a);else if(p!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==f||this._lazy){if(m=p,T=this.timeline,this._repeat){if(x=h+this._rDelay,this._repeat<-1&&f)return this.totalTime(x*100+i,s,a);if(m=Yt(p%x),p===l?(S=this._repeat,m=h):(_=Yt(p/x),S=~~_,S&&S===_?(m=h,S--):m>h&&(m=h)),v=this._yoyo&&S&1,v&&(m=h-m),_=Bs(this._tTime,x),m===o&&!a&&this._initted&&S===_)return this._tTime=p,this;S!==_&&this.vars.repeatRefresh&&!v&&!this._lock&&m!==x&&this._initted&&(this._lock=a=1,this.render(Yt(x*S),!0).invalidate()._lock=0)}if(!this._initted){if(kp(this,f?i:m,a,s,p))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&S!==_))return this;if(h!==this._dur)return this.render(i,s,a)}if(this._rEase){var E=m<o;if(E!==this._inv){var F=E?o:h-o;this._inv=E,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=F?(E?-1:1)/F:0,this._invScale=E?-this.ratio:1-this.ratio,this._invEase=E?this._rEase:this._ease}this.ratio=P=this._invRatio+this._invScale*this._invEase((m-this._invTime)*this._invRecip)}else this.ratio=P=this._ease(m/h);if(this._from&&(this.ratio=P=1-P),this._tTime=p,this._time=m,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&p&&!s&&!_&&(qn(this,"onStart"),this._tTime!==p))return this;for(g=this._pt;g;)g.r(P,g.d),g=g._next;T&&T.render(i<0?i:T._dur*T._ease(m/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(f&&Su(this,i,s,a),qn(this,"onUpdate")),this._repeat&&S!==_&&this.vars.onRepeat&&!s&&this.parent&&qn(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(f&&!this._onUpdate&&Su(this,i,!0,!0),(i||!h)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&yr(this,1),!s&&!(f&&!o)&&(p||o||v)&&(qn(this,p===l?"onComplete":"onReverseComplete",!0),this._prom&&!(p<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){Pa||Wn.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),f;return this._initted||lh(this,h),f=this._ease(h/this._dur),Pb(this,i,s,a,o,f,h,l)?this.resetTo(i,s,a,o,1):(cl(this,0),this.parent||Np(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?fa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,cr&&cr.vars.overwrite!==!0)._first||fa(this),this.parent&&a!==this.timeline.totalDuration()&&ks(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?ri(i):o,h=this._ptLookup,f=this._pt,p,m,g,S,x,_,v;if((!s||s==="all")&&ab(o,l))return s==="all"&&(this._pt=0),fa(this);for(p=this._op=this._op||[],s!=="all"&&(hn(s)&&(x={},On(s,function(P){return x[P]=1}),s=x),s=Db(o,s)),v=o.length;v--;)if(~l.indexOf(o[v])){m=h[v],s==="all"?(p[v]=s,S=m,g={}):(g=p[v]=p[v]||{},S=s);for(x in S)_=m&&m[x],_&&((!("kill"in _.d)||_.d.kill(x)===!0)&&ol(this,_,"_pt"),delete m[x]),g!=="all"&&(g[x]=1)}return this._initted&&!this._pt&&f&&fa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return ya(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return ya(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Kt.killTweensOf(i,s,a)},e})(Da);Zn(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});On("staggerTo,staggerFrom,staggerFromTo",function(r){tn[r]=function(){var e=new Ln,t=bu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var ch=function(e,t,n){return e[t]=n},nm=function(e,t,n){return e[t](n)},Ib=function(e,t,n,i){return e[t](i.fp,n)},Ub=function(e,t,n){return e.setAttribute(t,n)},uh=function(e,t){return Zt(e[t])?nm:Qu(e[t])&&e.setAttribute?Ub:ch},im=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ob=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},rm=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},hh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Nb=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},Fb=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?ol(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Bb=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},sm=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Nn=(function(){function r(t,n,i,s,a,o,l,h,f){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||im,this.d=l||this,this.set=h||ch,this.pr=f||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Bb,this.m=n,this.mt=s,this.tween=i},r})();On(rh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ih[r]=1});jn.TweenMax=jn.TweenLite=tn;jn.TimelineLite=jn.TimelineMax=Ln;Kt=new Ln({sortChildren:!1,defaults:Ta,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});$n.stringFilter=Zp;var Kr=[],Vo={},kb=[],_d=0,zb=0,Ec=function(e){return(Vo[e]||kb).map(function(t){return t()})},La=function(){var e=Date.now(),t=[];e-_d>2&&(Ec("matchMediaInit"),Kr.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,h;for(o in i)a=vi.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,h=1);h&&(n.revert(),l&&t.push(n))}),Ec("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),_d=e,Ec("matchMedia"))},am=(function(){function r(t,n){this.selector=n&&Eu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=zb++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Zt(n)&&(s=i,i=n,n=Zt);var a=this,o=function(){var h=Xt,f=a.selector,p;return h&&h!==a&&h.data.push(a),s&&(a.selector=Eu(s)),Xt=a,p=i.apply(a,arguments),Zt(p)&&a._r.push(p),Xt=h,a.selector=f,a.isReverted=!1,p};return a.last=o,n===Zt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Xt;Xt=null,n(this),Xt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,h;l--;)h=s.data[l],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(f){return o.splice(o.indexOf(f),1)}));for(o.map(function(f){return{g:f._dur||f._delay||f._sat&&!f._sat.vars.immediateRender?f.globalTime(0):-1/0,t:f}}).sort(function(f,p){return p.g-f.g||-1/0}).forEach(function(f){return f.t.revert(n)}),l=s.data.length;l--;)h=s.data[l],h instanceof Ln?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof tn)&&h.revert&&h.revert(n);s._r.forEach(function(f){return f(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Kr.length;a--;)Kr[a].id===this.id&&Kr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(La):o.removeEventListener("change",La)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),Gb=(function(){function r(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){bi(n)||(n={matches:n});var a=new am(0,s||this.scope),o=a.conditions={},l,h,f;Xt&&!a.selector&&(a.selector=Xt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(h in n)h==="all"?f=1:(l=vi.matchMedia(n[h]),l&&(Kr.indexOf(a)<0&&Kr.push(a),(o[h]=l.matches)&&(f=1),l.addListener?l.addListener(La):l.addEventListener("change",La),(a._mqs||(a._mqs=[])).push(l)));return f&&i(a,function(p){return a.add(null,p)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Jo={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Kp(i)})},timeline:function(e){return new Ln(e)},getTweensOf:function(e,t){return Kt.getTweensOf(e,t)},getProperty:function(e,t,n,i){hn(e)&&(e=ri(e)[0]);var s=Xr(e||{}).get,a=n?Op:Up;return n==="native"&&(n=""),e&&(t?a((Vn[t]&&Vn[t].get||s)(e,t,n,i)):function(o,l,h){return a((Vn[o]&&Vn[o].get||s)(e,o,l,h))})},quickSetter:function(e,t,n){if(e=ri(e),e.length>1){var i=e.map(function(f){return Bn.quickSetter(f,t,n)}),s=i.length;return function(f){for(var p=s;p--;)i[p](f)}}e=e[0]||{};var a=Vn[t],o=Xr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,h=a?function(f){var p=new a;Es._pt=0,p.init(e,n?f+n:f,Es,0,[e]),p.render(1,p),Es._pt&&hh(1,Es)}:o.set(e,l);return a?h:function(f){return h(e,l,n?f+n:f,o,1)}},quickTo:function(e,t,n){var i,s=Bn.to(e,Zn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,h,f){return s.resetTo(t,l,h,f)};return a.tween=s,a},isTweening:function(e){return Kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yr(e.ease,Ta.ease)),fd(Ta,e||{})},config:function(e){return fd($n,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Vn[o]&&!jn[o]&&Aa(t+" effect requires "+o+" plugin.")}),xc[t]=function(o,l,h){return n(ri(o),Zn(l||{},s),h)},a&&(Ln.prototype[t]=function(o,l,h){return this.add(xc[t](o,bi(l)?l:(h=l)&&{},this),h)})},registerEase:function(e,t){Dt[e]=Yr(t)},parseEase:function(e,t){return arguments.length?Yr(e,t):Dt},getById:function(e){return Kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Ln(e),i,s;for(n.smoothChildTiming=Un(e.smoothChildTiming),Kt.remove(n),n._dp=0,n._time=n._tTime=Kt._time,i=Kt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&Mi(n,i,i._start-i._delay),i=s;return Mi(Kt,n,0),n},context:function(e,t){return e?new am(e,t):Xt},matchMedia:function(e){return new Gb(e)},matchMediaRefresh:function(){return Kr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||La()},addEventListener:function(e,t){var n=Vo[e]||(Vo[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Vo[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:vb,wrapYoyo:yb,distribute:Vp,random:Wp,snap:Hp,normalize:_b,getUnit:yn,clamp:db,splitColor:$p,toArray:ri,selector:Eu,mapRange:qp,pipe:mb,unitize:gb,interpolate:xb,shuffle:Gp},install:Rp,effects:xc,ticker:Wn,updateRoot:Ln.updateRoot,plugins:Vn,globalTimeline:Kt,core:{PropTween:Nn,globals:Pp,Tween:tn,Timeline:Ln,Animation:Da,getCache:Xr,_removeLinkedListItem:ol,reverting:function(){return dn},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return Ju=e}}};On("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Jo[r]=tn[r]});Wn.add(Ln.updateRoot);Es=Jo.to({},{duration:0});var Vb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Hb=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=Vb(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},wc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,h;if(hn(s)&&(l={},On(s,function(f){return l[f]=1}),s=l),t){l={};for(h in s)l[h]=t(s[h]);s=l}Hb(o,s)}}}},Bn=Jo.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},wc("roundProps",wu),wc("modifiers"),wc("snap",Hp))||Jo;tn.version=Ln.version=Bn.version="3.15.1";Cp=1;eh()&&zs();Dt.Power0;Dt.Power1;Dt.Power2;Dt.Power3;Dt.Power4;Dt.Linear;Dt.Quad;Dt.Cubic;Dt.Quart;Dt.Quint;Dt.Strong;Dt.Elastic;Dt.Back;Dt.SteppedEase;Dt.Bounce;Dt.Sine;Dt.Expo;Dt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var vd,ur,Rs,fh,Wr,yd,dh,Wb=function(){return typeof window<"u"},Gi={},Br=180/Math.PI,Ps=Math.PI/180,ys=Math.atan2,xd=1e8,ph=/([A-Z])/g,Xb=/(left|right|width|margin|padding|x)/i,qb=/[\s,\(]\S/,Si={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Au=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Yb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Kb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},$b=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},jb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},om=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},lm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Zb=function(e,t,n){return e.style[t]=n},Jb=function(e,t,n){return e.style.setProperty(t,n)},Qb=function(e,t,n){return e._gsap[t]=n},eE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},tE=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},nE=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},jt="transform",Fn=jt+"Origin",iE=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in Gi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Si[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Ui(i,o)}):this.tfm[e]=a.x?a[e]:Ui(i,e),e===Fn&&(this.tfm.zOrigin=a.zOrigin);else return Si.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(jt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Fn,t,"")),e=jt}(s||t)&&this.props.push(e,t,s[e])},cm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},rE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ph,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=dh(),(!s||!s.isStart)&&!n[jt]&&(cm(n),i.zOrigin&&n[Fn]&&(n[Fn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},um=function(e,t){var n={target:e,props:[],revert:rE,save:iE};return e._gsap||Bn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},hm,Cu=function(e,t){var n=ur.createElementNS?ur.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ur.createElement(e);return n&&n.style?n:ur.createElement(e)},Yn=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ph,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Gs(t)||t,1)||""},Md="O,Moz,ms,Ms,Webkit".split(","),Gs=function(e,t,n){var i=t||Wr,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Md[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Md[a]:"")+e},Ru=function(){Wb()&&window.document&&(vd=window,ur=vd.document,Rs=ur.documentElement,Wr=Cu("div")||{style:{}},Cu("div"),jt=Gs(jt),Fn=jt+"Origin",Wr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",hm=!!Gs("perspective"),dh=Bn.core.reverting,fh=1)},Sd=function(e){var t=e.ownerSVGElement,n=Cu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Rs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Rs.removeChild(n),s},bd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},fm=function(e){var t,n;try{t=e.getBBox()}catch{t=Sd(e),n=1}return t&&(t.width||t.height)||n||(t=Sd(e)),t&&!t.width&&!t.x&&!t.y?{x:+bd(e,["x","cx","x1"])||0,y:+bd(e,["y","cy","y1"])||0,width:0,height:0}:t},dm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&fm(e))},xr=function(e,t){if(t){var n=e.style,i;t in Gi&&t!==Fn&&(t=jt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ph,"-$1").toLowerCase())):n.removeAttribute(t)}},hr=function(e,t,n,i,s,a){var o=new Nn(e._pt,t,n,0,1,a?lm:om);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Ed={deg:1,rad:1,turn:1},sE={grid:1,flex:1},Mr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Wr.style,l=Xb.test(t),h=e.tagName.toLowerCase()==="svg",f=(h?"client":"offset")+(l?"Width":"Height"),p=100,m=i==="px",g=i==="%",S,x,_,v;if(i===a||!s||Ed[i]||Ed[a])return s;if(a!=="px"&&!m&&(s=r(e,t,n,"px")),v=e.getCTM&&dm(e),(g||a==="%")&&(Gi[t]||~t.indexOf("adius")))return S=v?e.getBBox()[l?"width":"height"]:e[f],Jt(g?s/S*p:s/100*S);if(o[l?"width":"height"]=p+(m?a:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!h?e:e.parentNode,v&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===ur||!x.appendChild)&&(x=ur.body),_=x._gsap,_&&g&&_.width&&l&&_.time===Wn.time&&!_.uncache)return Jt(s/_.width*p);if(g&&(t==="height"||t==="width")){var P=e.style[t];e.style[t]=p+i,S=e[f],P?e.style[t]=P:xr(e,t)}else(g||a==="%")&&!sE[Yn(x,"display")]&&(o.position=Yn(e,"position")),x===e&&(o.position="static"),x.appendChild(Wr),S=Wr[f],x.removeChild(Wr),o.position="absolute";return l&&g&&(_=Xr(x),_.time=Wn.time,_.width=x[f]),Jt(m?S*s/p:S&&s?p/S*s:0)},Ui=function(e,t,n,i){var s;return fh||Ru(),t in Si&&t!=="transform"&&(t=Si[t],~t.indexOf(",")&&(t=t.split(",")[0])),Gi[t]&&t!=="transform"?(s=Ua(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:el(Yn(e,Fn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Qo[t]&&Qo[t](e,t,n)||Yn(e,t)||Lp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Mr(e,t,s,n)+n:s},aE=function(e,t,n,i){if(!n||n==="none"){var s=Gs(t,e,1),a=s&&Yn(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=Yn(e,"borderTopColor"))}var o=new Nn(this._pt,e.style,t,0,1,rm),l=0,h=0,f,p,m,g,S,x,_,v,P,T,E,F;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Yn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=Yn(e,t)||i,x?e.style[t]=x:xr(e,t)),f=[n,i],Zp(f),n=f[0],i=f[1],m=n.match(bs)||[],F=i.match(bs)||[],F.length){for(;p=bs.exec(i);)_=p[0],P=i.substring(l,p.index),S?S=(S+1)%5:(P.substr(-5)==="rgba("||P.substr(-5)==="hsla(")&&(S=1),_!==(x=m[h++]||"")&&(g=parseFloat(x)||0,E=x.substr((g+"").length),_.charAt(1)==="="&&(_=Cs(g,_)+E),v=parseFloat(_),T=_.substr((v+"").length),l=bs.lastIndex-T.length,T||(T=T||$n.units[t]||E,l===i.length&&(i+=T,o.e+=T)),E!==T&&(g=Mr(e,t,x,T)||0),o._pt={_next:o._pt,p:P||h===1?P:",",s:g,c:v-g,m:S&&S<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?lm:om;return Ap.test(i)&&(o.e=0),this._pt=o,o},wd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},oE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=wd[n]||n,t[1]=wd[i]||i,t.join(" ")},lE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,h;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),h=s.length;--h>-1;)o=s[h],Gi[o]&&(l=1,o=o==="transformOrigin"?Fn:jt),xr(n,o);l&&(xr(n,jt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ua(n,1),a.uncache=1,cm(i)))}},Qo={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Nn(e._pt,t,n,0,0,lE);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},Ia=[1,0,0,1,0,0],pm={},mm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Td=function(e){var t=Yn(e,jt);return mm(t)?Ia:t.substr(7).match(Tp).map(Jt)},mh=function(e,t){var n=e._gsap||Xr(e),i=e.style,s=Td(e),a,o,l,h;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ia:s):(s===Ia&&!e.offsetParent&&e!==Rs&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,o=e.nextElementSibling,Rs.appendChild(e)),s=Td(e),l?i.display=l:xr(e,"display"),h&&(o?a.insertBefore(e,o):a?a.appendChild(e):Rs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Pu=function(e,t,n,i,s,a){var o=e._gsap,l=s||mh(e,!0),h=o.xOrigin||0,f=o.yOrigin||0,p=o.xOffset||0,m=o.yOffset||0,g=l[0],S=l[1],x=l[2],_=l[3],v=l[4],P=l[5],T=t.split(" "),E=parseFloat(T[0])||0,F=parseFloat(T[1])||0,N,L,k,C;n?l!==Ia&&(L=g*_-S*x)&&(k=E*(_/L)+F*(-x/L)+(x*P-_*v)/L,C=E*(-S/L)+F*(g/L)-(g*P-S*v)/L,E=k,F=C):(N=fm(e),E=N.x+(~T[0].indexOf("%")?E/100*N.width:E),F=N.y+(~(T[1]||T[0]).indexOf("%")?F/100*N.height:F)),i||i!==!1&&o.smooth?(v=E-h,P=F-f,o.xOffset=p+(v*g+P*x)-v,o.yOffset=m+(v*S+P*_)-P):o.xOffset=o.yOffset=0,o.xOrigin=E,o.yOrigin=F,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Fn]="0px 0px",a&&(hr(a,o,"xOrigin",h,E),hr(a,o,"yOrigin",f,F),hr(a,o,"xOffset",p,o.xOffset),hr(a,o,"yOffset",m,o.yOffset)),e.setAttribute("data-svg-origin",E+" "+F)},Ua=function(e,t){var n=e._gsap||new Qp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),h=Yn(e,Fn)||"0",f,p,m,g,S,x,_,v,P,T,E,F,N,L,k,C,w,z,ie,$,re,le,te,ue,J,Ae,Le,We,ot,Et,he,Se;return f=p=m=x=_=v=P=T=E=0,g=S=1,n.svg=!!(e.getCTM&&dm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[jt]!=="none"?l[jt]:"")),i.scale=i.rotate=i.translate="none"),L=mh(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),h=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",ue=""):ue=!t&&e.getAttribute("data-svg-origin"),Pu(e,ue||h,!!ue||n.originIsAbsolute,n.smooth!==!1,L)),F=n.xOrigin||0,N=n.yOrigin||0,L!==Ia&&(z=L[0],ie=L[1],$=L[2],re=L[3],f=le=L[4],p=te=L[5],L.length===6?(g=Math.sqrt(z*z+ie*ie),S=Math.sqrt(re*re+$*$),x=z||ie?ys(ie,z)*Br:0,P=$||re?ys($,re)*Br+x:0,P&&(S*=Math.abs(Math.cos(P*Ps))),n.svg&&(f-=F-(F*z+N*$),p-=N-(F*ie+N*re))):(Se=L[6],Et=L[7],Le=L[8],We=L[9],ot=L[10],he=L[11],f=L[12],p=L[13],m=L[14],k=ys(Se,ot),_=k*Br,k&&(C=Math.cos(-k),w=Math.sin(-k),ue=le*C+Le*w,J=te*C+We*w,Ae=Se*C+ot*w,Le=le*-w+Le*C,We=te*-w+We*C,ot=Se*-w+ot*C,he=Et*-w+he*C,le=ue,te=J,Se=Ae),k=ys(-$,ot),v=k*Br,k&&(C=Math.cos(-k),w=Math.sin(-k),ue=z*C-Le*w,J=ie*C-We*w,Ae=$*C-ot*w,he=re*w+he*C,z=ue,ie=J,$=Ae),k=ys(ie,z),x=k*Br,k&&(C=Math.cos(k),w=Math.sin(k),ue=z*C+ie*w,J=le*C+te*w,ie=ie*C-z*w,te=te*C-le*w,z=ue,le=J),_&&Math.abs(_)+Math.abs(x)>359.9&&(_=x=0,v=180-v),g=Jt(Math.sqrt(z*z+ie*ie+$*$)),S=Jt(Math.sqrt(te*te+Se*Se)),k=ys(le,te),P=Math.abs(k)>2e-4?k*Br:0,E=he?1/(he<0?-he:he):0),n.svg&&(ue=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!mm(Yn(e,jt)),ue&&e.setAttribute("transform",ue))),Math.abs(P)>90&&Math.abs(P)<270&&(s?(g*=-1,P+=x<=0?180:-180,x+=x<=0?180:-180):(S*=-1,P+=P<=0?180:-180)),t=t||n.uncache,n.x=f-((n.xPercent=f&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-f)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=p-((n.yPercent=p&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-p)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=m+a,n.scaleX=Jt(g),n.scaleY=Jt(S),n.rotation=Jt(x)+o,n.rotationX=Jt(_)+o,n.rotationY=Jt(v)+o,n.skewX=P+o,n.skewY=T+o,n.transformPerspective=E+a,(n.zOrigin=parseFloat(h.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Fn]=el(h)),n.xOffset=n.yOffset=0,n.force3D=$n.force3D,n.renderTransform=n.svg?uE:hm?gm:cE,n.uncache=0,n},el=function(e){return(e=e.split(" "))[0]+" "+e[1]},Tc=function(e,t,n){var i=yn(t);return Jt(parseFloat(t)+parseFloat(Mr(e,"x",n+"px",i)))+i},cE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,gm(e,t)},Or="0deg",ca="0px",Nr=") ",gm=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,h=n.rotation,f=n.rotationY,p=n.rotationX,m=n.skewX,g=n.skewY,S=n.scaleX,x=n.scaleY,_=n.transformPerspective,v=n.force3D,P=n.target,T=n.zOrigin,E="",F=v==="auto"&&e&&e!==1||v===!0;if(T&&(p!==Or||f!==Or)){var N=parseFloat(f)*Ps,L=Math.sin(N),k=Math.cos(N),C;N=parseFloat(p)*Ps,C=Math.cos(N),a=Tc(P,a,L*C*-T),o=Tc(P,o,-Math.sin(N)*-T),l=Tc(P,l,k*C*-T+T)}_!==ca&&(E+="perspective("+_+Nr),(i||s)&&(E+="translate("+i+"%, "+s+"%) "),(F||a!==ca||o!==ca||l!==ca)&&(E+=l!==ca||F?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Nr),h!==Or&&(E+="rotate("+h+Nr),f!==Or&&(E+="rotateY("+f+Nr),p!==Or&&(E+="rotateX("+p+Nr),(m!==Or||g!==Or)&&(E+="skew("+m+", "+g+Nr),(S!==1||x!==1)&&(E+="scale("+S+", "+x+Nr),P.style[jt]=E||"translate(0, 0)"},uE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,h=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,g=n.target,S=n.xOrigin,x=n.yOrigin,_=n.xOffset,v=n.yOffset,P=n.forceCSS,T=parseFloat(a),E=parseFloat(o),F,N,L,k,C;l=parseFloat(l),h=parseFloat(h),f=parseFloat(f),f&&(f=parseFloat(f),h+=f,l+=f),l||h?(l*=Ps,h*=Ps,F=Math.cos(l)*p,N=Math.sin(l)*p,L=Math.sin(l-h)*-m,k=Math.cos(l-h)*m,h&&(f*=Ps,C=Math.tan(h-f),C=Math.sqrt(1+C*C),L*=C,k*=C,f&&(C=Math.tan(f),C=Math.sqrt(1+C*C),F*=C,N*=C)),F=Jt(F),N=Jt(N),L=Jt(L),k=Jt(k)):(F=p,k=m,N=L=0),(T&&!~(a+"").indexOf("px")||E&&!~(o+"").indexOf("px"))&&(T=Mr(g,"x",a,"px"),E=Mr(g,"y",o,"px")),(S||x||_||v)&&(T=Jt(T+S-(S*F+x*L)+_),E=Jt(E+x-(S*N+x*k)+v)),(i||s)&&(C=g.getBBox(),T=Jt(T+i/100*C.width),E=Jt(E+s/100*C.height)),C="matrix("+F+","+N+","+L+","+k+","+T+","+E+")",g.setAttribute("transform",C),P&&(g.style[jt]=C)},hE=function(e,t,n,i,s){var a=360,o=hn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Br:1),h=l-i,f=i+h+"deg",p,m;return o&&(p=s.split("_")[1],p==="short"&&(h%=a,h!==h%(a/2)&&(h+=h<0?a:-a)),p==="cw"&&h<0?h=(h+a*xd)%a-~~(h/a)*a:p==="ccw"&&h>0&&(h=(h-a*xd)%a-~~(h/a)*a)),e._pt=m=new Nn(e._pt,t,n,i,h,Yb),m.e=f,m.u="deg",e._props.push(n),m},Ad=function(e,t){for(var n in t)e[n]=t[n];return e},fE=function(e,t,n){var i=Ad({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,h,f,p,m,g,S;i.svg?(h=n.getAttribute("transform"),n.setAttribute("transform",""),a[jt]=t,o=Ua(n,1),xr(n,jt),n.setAttribute("transform",h)):(h=getComputedStyle(n)[jt],a[jt]=t,o=Ua(n,1),a[jt]=h);for(l in Gi)h=i[l],f=o[l],h!==f&&s.indexOf(l)<0&&(g=yn(h),S=yn(f),p=g!==S?Mr(n,l,h,S):parseFloat(h),m=parseFloat(f),e._pt=new Nn(e._pt,o,l,p,m-p,Au),e._pt.u=S||0,e._props.push(l));Ad(o,i)};On("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Qo[e>1?"border"+r:r]=function(o,l,h,f,p){var m,g;if(arguments.length<4)return m=a.map(function(S){return Ui(o,S,h)}),g=m.join(" "),g.split(m[0]).length===5?m[0]:g;m=(f+"").split(" "),g={},a.forEach(function(S,x){return g[S]=m[x]=m[x]||m[(x-1)/2|0]}),o.init(l,g,p)}});var _m={name:"css",register:Ru,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,h,f,p,m,g,S,x,_,v,P,T,E,F,N,L,k,C;fh||Ru(),this.styles=this.styles||um(e),k=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(f=t[x],!(Vn[x]&&em(x,t,n,i,e,s)))){if(g=typeof f,S=Qo[x],g==="function"&&(f=f.call(n,i,e,s),g=typeof f),g==="string"&&~f.indexOf("random(")&&(f=Ra(f)),S)S(this,e,x,f,n)&&(L=1);else if(x.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(x)+"").trim(),f+="",gr.lastIndex=0,gr.test(h)||(_=yn(h),v=yn(f),v?_!==v&&(h=Mr(e,x,h,v)+v):_&&(f+=_)),this.add(o,"setProperty",h,f,i,s,0,0,x),a.push(x),k.push(x,0,o[x]);else if(g!=="undefined"){if(l&&x in l?(h=typeof l[x]=="function"?l[x].call(n,i,e,s):l[x],hn(h)&&~h.indexOf("random(")&&(h=Ra(h)),yn(h+"")||h==="auto"||(h+=$n.units[x]||yn(Ui(e,x))||""),(h+"").charAt(1)==="="&&(h=Ui(e,x))):h=Ui(e,x),m=parseFloat(h),P=g==="string"&&f.charAt(1)==="="&&f.substr(0,2),P&&(f=f.substr(2)),p=parseFloat(f),x in Si&&(x==="autoAlpha"&&(m===1&&Ui(e,"visibility")==="hidden"&&p&&(m=0),k.push("visibility",0,o.visibility),hr(this,o,"visibility",m?"inherit":"hidden",p?"inherit":"hidden",!p)),x!=="scale"&&x!=="transform"&&(x=Si[x],~x.indexOf(",")&&(x=x.split(",")[0]))),T=x in Gi,T){if(this.styles.save(x),C=f,g==="string"&&f.substring(0,6)==="var(--"){if(f=Yn(e,f.substring(4,f.indexOf(")"))),f.substring(0,5)==="calc("){var w=e.style.perspective;e.style.perspective=f,f=Yn(e,"perspective"),w?e.style.perspective=w:xr(e,"perspective")}p=parseFloat(f)}if(E||(F=e._gsap,F.renderTransform&&!t.parseTransform||Ua(e,t.parseTransform),N=t.smoothOrigin!==!1&&F.smooth,E=this._pt=new Nn(this._pt,o,jt,0,1,F.renderTransform,F,0,-1),E.dep=1),x==="scale")this._pt=new Nn(this._pt,F,"scaleY",F.scaleY,(P?Cs(F.scaleY,P+p):p)-F.scaleY||0,Au),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){k.push(Fn,0,o[Fn]),f=oE(f),F.svg?Pu(e,f,0,N,0,this):(v=parseFloat(f.split(" ")[2])||0,v!==F.zOrigin&&hr(this,F,"zOrigin",F.zOrigin,v),hr(this,o,x,el(h),el(f)));continue}else if(x==="svgOrigin"){Pu(e,f,1,N,0,this);continue}else if(x in pm){hE(this,F,x,m,P?Cs(m,P+f):f);continue}else if(x==="smoothOrigin"){hr(this,F,"smooth",F.smooth,f);continue}else if(x==="force3D"){F[x]=f;continue}else if(x==="transform"){fE(this,f,e);continue}}else x in o||(x=Gs(x)||x);if(T||(p||p===0)&&(m||m===0)&&!qb.test(f)&&x in o)_=(h+"").substr((m+"").length),p||(p=0),v=yn(f)||(x in $n.units?$n.units[x]:_),_!==v&&(m=Mr(e,x,h,v)),this._pt=new Nn(this._pt,T?F:o,x,m,(P?Cs(m,P+p):p)-m,!T&&(v==="px"||x==="zIndex")&&t.autoRound!==!1?jb:Au),this._pt.u=v||0,T&&C!==f?(this._pt.b=h,this._pt.e=C,this._pt.r=$b):_!==v&&v!=="%"&&(this._pt.b=h,this._pt.r=Kb);else if(x in o)aE.call(this,e,x,h,P?P+f:f);else if(x in e)this.add(e,x,h||e[x],P?P+f:f,i,s);else if(x!=="parseTransform"){nh(x,f);continue}T||(x in o?k.push(x,0,o[x]):typeof e[x]=="function"?k.push(x,2,e[x]()):k.push(x,1,h||e[x])),a.push(x)}}L&&sm(this)},render:function(e,t){if(t.tween._time||!dh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ui,aliases:Si,getSetter:function(e,t,n){var i=Si[t];return i&&i.indexOf(",")<0&&(t=i),t in Gi&&t!==Fn&&(e._gsap.x||Ui(e,"x"))?n&&yd===n?t==="scale"?eE:Qb:(yd=n||{})&&(t==="scale"?tE:nE):e.style&&!Qu(e.style[t])?Zb:~t.indexOf("-")?Jb:uh(e,t)},core:{_removeProperty:xr,_getMatrix:mh}};Bn.utils.checkPrefix=Gs;Bn.core.getStyleSaver=um;(function(r,e,t,n){var i=On(r+","+e+","+t,function(s){Gi[s]=1});On(e,function(s){$n.units[s]="deg",pm[s]=1}),Si[i[13]]=r+","+e,On(n,function(s){var a=s.split(":");Si[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");On("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){$n.units[r]="px"});Bn.registerPlugin(_m);var sn=Bn.registerPlugin(_m)||Bn;sn.core.Tween;const dE=768,tl=.88,vm=.065,Du=.026;function ym(r,e,t){const n=new Ku,i=-r/2,s=-e/2,a=Math.min(t,r/2,e/2);return n.moveTo(i+a,s),n.lineTo(i+r-a,s),n.quadraticCurveTo(i+r,s,i+r,s+a),n.lineTo(i+r,s+e-a),n.quadraticCurveTo(i+r,s+e,i+r-a,s+e),n.lineTo(i+a,s+e),n.quadraticCurveTo(i,s+e,i,s+e-a),n.lineTo(i,s+a),n.quadraticCurveTo(i,s,i+a,s),n}function pE(r,e,t){const n=ym(r,e,t),i=new ju(n,6),s=i.getAttribute("position"),a=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){const l=s.getX(o),h=s.getY(o);a[o*2]=(l+r/2)/r,a[o*2+1]=(h+e/2)/e}return i.setAttribute("uv",new gi(a,2)),{geometry:i,baseUvs:a.slice()}}function mE(r,e,t){const n=ym(r,e,t),i=new $u(n,{depth:Du,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.005,bevelThickness:.005});return i.translate(0,0,-Du/2),i}function gE(){const r=document.createElement("canvas");r.width=256,r.height=256;const e=r.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#14151a"),t.addColorStop(.5,"#0b0c10"),t.addColorStop(1,"#171920"),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255, 255, 255, 0.06)",e.lineWidth=2,e.strokeRect(10,10,236,236);const n=new fp(r);return n.colorSpace=An,n.needsUpdate=!0,n}class _E{cache=new Map;inflight=new Map;emptyTexture;maxAnisotropy;constructor(e){this.maxAnisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),this.emptyTexture=gE()}getEmptyTexture(){return this.emptyTexture}async getTexture(e){const t=this.cache.get(e.id);if(t)return t;const n=this.inflight.get(e.id);if(n)return n;const i=this.loadTexture(e).finally(()=>{this.inflight.delete(e.id)});return this.inflight.set(e.id,i),i}async loadTexture(e){let t=null,n=null,i=null;try{typeof createImageBitmap=="function"&&(t=await createImageBitmap(e.imageBlob))}catch{t=null}let s=0,a=0,o;t?(s=t.width,a=t.height,o=t):(i=URL.createObjectURL(e.imageBlob),n=await new Promise((x,_)=>{const v=new Image;v.onload=()=>x(v),v.onerror=()=>_(new Error("Failed to load texture")),v.src=i}),s=n.naturalWidth||n.width,a=n.naturalHeight||n.height,o=n);const l=Math.min(1,dE/Math.max(s,a,1)),h=Math.max(2,Math.round(s*l)),f=Math.max(2,Math.round(a*l)),p=document.createElement("canvas");p.width=h,p.height=f;const m=p.getContext("2d");m&&(m.clearRect(0,0,h,f),m.drawImage(o,0,0,h,f)),t&&t.close(),i&&URL.revokeObjectURL(i);const g=new fp(p);g.colorSpace=An,g.minFilter=or,g.magFilter=di,g.anisotropy=this.maxAnisotropy,g.generateMipmaps=!0,g.needsUpdate=!0;const S={texture:g,aspect:s/Math.max(a,1),hasAlpha:e.metadata.type==="image/png"||e.metadata.type==="image/webp"};return this.cache.set(e.id,S),S}disposeByIds(e){for(const t of e){const n=this.cache.get(t);n&&(n.texture.dispose(),this.cache.delete(t))}}disposeAll(){for(const e of this.cache.values())e.texture.dispose();this.cache.clear(),this.emptyTexture.dispose()}}class vE{chassisGeometry;chassisMaterial;constructor(){this.chassisGeometry=mE(tl+.012,tl+.012,vm+.003),this.chassisMaterial=new HS({color:1711657,roughness:.36,metalness:.35,clearcoat:.5,clearcoatRoughness:.28})}dispose(){this.chassisGeometry.dispose(),this.chassisMaterial.dispose()}}class xm{constructor(e,t,n){this.textureCache=n,this.index=e,this.floatPhase=e*.618,this.floatSpeed=.32+e%7*.045,this.floatAmp=.08+e%5*.02,this.chassisMesh=new Xn(t.chassisGeometry,t.chassisMaterial),this.chassisMesh.userData.tileIndex=e;const{geometry:i,baseUvs:s}=pE(tl,tl,vm);this.photoGeometry=i,this.baseUvs=s,this.photoMaterial=new Vu({map:this.textureCache.getEmptyTexture(),color:16777215,transparent:!0,opacity:1,fog:!1}),this.photoMesh=new Xn(this.photoGeometry,this.photoMaterial),this.photoMesh.position.z=Du/2+.008,this.photoMesh.userData.tileIndex=e,this.backPhotoMesh=new Xn(this.photoGeometry,this.photoMaterial),this.backPhotoMesh.position.z=-.020999999999999998,this.backPhotoMesh.rotation.y=Math.PI,this.backPhotoMesh.userData.tileIndex=e,this.contentGroup.add(this.chassisMesh),this.contentGroup.add(this.photoMesh),this.contentGroup.add(this.backPhotoMesh),this.group.add(this.contentGroup)}group=new lr;contentGroup=new lr;chassisMesh;photoMesh;backPhotoMesh;photoMaterial;index;photoId=null;cubeLocalPos=new V;cubeLocalQuat=new Kn;galleryAnchorPos=new V;galleryAnchorQuat=new Kn;orbitRadius=5;orbitBaseAngle=0;orbitBaseY=0;orbitSpeedFactor=1;floatPhase=0;floatSpeed=.4;floatAmp=.12;photoGeometry;baseUvs;naturalAspect=1;galleryAspect=1;cropProgress=0;async assignPhoto(e){if(!e){this.photoId=null,this.naturalAspect=1,this.galleryAspect=1,this.photoMaterial.map=this.textureCache.getEmptyTexture(),this.photoMaterial.needsUpdate=!0,this.applyAspectAndCrop();return}const t=e.id;this.photoId=t;const n=await this.textureCache.getTexture(e);this.photoId===t&&(this.naturalAspect=n.aspect,this.galleryAspect=Math.min(1.36,Math.max(.74,n.aspect)),this.photoMaterial.map=n.texture,this.photoMaterial.needsUpdate=!0,this.applyAspectAndCrop())}setCropProgress(e){const t=Math.min(1,Math.max(0,e));!(t===0||t===1)&&Math.abs(t-this.cropProgress)<.001||t!==this.cropProgress&&(this.cropProgress=t,this.applyAspectAndCrop())}applyAspectAndCrop(){const e=xi.lerp(1,this.galleryAspect,this.cropProgress),t=Math.sqrt(e),n=1/t;this.contentGroup.scale.set(t,n,1);const i=this.photoGeometry.getAttribute("uv"),s=i.array;let a=1,o=1;this.naturalAspect>e?a=e/this.naturalAspect:this.naturalAspect<e&&(o=this.naturalAspect/e);const l=(1-a)*.5,h=(1-o)*.5;for(let f=0;f<this.baseUvs.length;f+=2)s[f]=l+this.baseUvs[f]*a,s[f+1]=h+this.baseUvs[f+1]*o;i.needsUpdate=!0}setHighlight(e){}setOpacity(e){this.photoMaterial.opacity=e,this.photoMaterial.depthWrite=e>.95}dispose(){this.photoGeometry.dispose(),this.photoMaterial.dispose()}}const kr=1.14,Ac=.055;class yE{constructor(e,t,n){this.scene=e,this.sharedResources=t,this.textureCache=n,this.galleryGroup.visible=!1,this.scene.add(this.galleryGroup)}galleryGroup=new lr;tiles=[];extraTiles=[];selectedTile=null;hoveredTile=null;isPaused=!1;orbitTime=0;orbitElapsed=0;pointerX=0;pointerY=0;cameraParallaxX=0;cameraParallaxY=0;draggingTile=null;dragPlane=new sr(new V(0,0,1),0);dragOffset=new V;dragIntersect=new V;raycaster=new Sp;pointerNdc=new Ie;tempVec=new V;tempQuat=new Kn;tempEuler=new _i;attachCubeTiles(e,t=0){this.tiles=e.slice(),this.orbitTime=0,this.orbitElapsed=t;for(const n of this.tiles)this.galleryGroup.attach(n.group);this.galleryGroup.visible=!0,this.computeCircularOrbitLayout(this.tiles,t)}computeCircularOrbitLayout(e,t=0){const n=(window.innerWidth||1)/Math.max(window.innerHeight||1,1),i=n<.78?.68:n<1.1?.86:1,s=[{count:16,radius:4.55*i,y:1.95,yJitter:.28,speed:.92},{count:22,radius:6.15*i,y:0,yJitter:.34,speed:1},{count:16,radius:4.55*i,y:-1.95,yJitter:.28,speed:.92}];let a=0;for(let o=0;o<s.length&&a<e.length;o++){const l=s[o],h=Math.min(l.count,e.length-a),f=o*(Math.PI/l.count);for(let p=0;p<h;p++){const m=e[a++],g=p/h*Math.PI*2+f,S=l.radius+Math.sin(p*1.9+o)*.24*i,x=l.y+Math.sin(p*2.3+o*1.4)*l.yJitter;m.orbitRadius=S,m.orbitBaseAngle=g,m.orbitBaseY=x,m.orbitSpeedFactor=l.speed,this.computeOrbitTransform(m,0,m.galleryAnchorPos,m.galleryAnchorQuat,t)}}for(;a<e.length;){const o=e[a],l=a/e.length*Math.PI*2;o.orbitRadius=5.4*i,o.orbitBaseAngle=l,o.orbitBaseY=(a%5-2)*.85,o.orbitSpeedFactor=1,this.computeOrbitTransform(o,0,o.galleryAnchorPos,o.galleryAnchorQuat,t),a++}}advanceOrbitClock(e,t,n){const i=n?.25:1;this.orbitTime+=e*i,this.orbitElapsed=t}getOrbitTransform(e,t,n,i){this.computeOrbitTransform(e,this.orbitTime,t,n,i?0:this.orbitElapsed)}computeOrbitTransform(e,t,n,i,s=0){const a=e.orbitBaseAngle+t*Ac*e.orbitSpeedFactor,o=Math.cos(a)*e.orbitRadius,l=Math.sin(a)*e.orbitRadius,h=s>0?Math.sin(s*e.floatSpeed+e.floatPhase)*e.floatAmp:0,f=e.orbitBaseY+h;n.set(o,f,l);const p=Math.atan2(o,l),m=xi.clamp(-f*.045,-.18,.18),g=s>0?Math.sin(s*.35+e.floatPhase)*.025:0;this.tempEuler.set(m,p,g,"YXZ"),i.setFromEuler(this.tempEuler)}async addNewPhotoCards(e,t){if(e.length===0)return;const n=(window.innerWidth||1)/Math.max(window.innerHeight||1,1),i=n<.78?.68:n<1.1?.86:1;for(let s=0;s<e.length;s++){const a=e[s],o=new xm(this.tiles.length+this.extraTiles.length+s,this.sharedResources,this.textureCache);await o.assignPhoto(a),o.setCropProgress(1),o.orbitRadius=xi.lerp(4.4,6.2,Math.random())*i,o.orbitBaseAngle=Math.random()*Math.PI*2-this.orbitTime*Ac,o.orbitBaseY=xi.lerp(-1.8,1.8,Math.random()),o.orbitSpeedFactor=1,this.computeOrbitTransform(o,this.orbitTime,o.galleryAnchorPos,o.galleryAnchorQuat,this.orbitElapsed),o.group.position.copy(o.galleryAnchorPos),o.group.quaternion.copy(o.galleryAnchorQuat),o.group.scale.setScalar(.01),o.setOpacity(this.selectedTile?.42:1),this.galleryGroup.add(o.group),this.extraTiles.push(o),sn.to(o.group.scale,{x:kr,y:kr,z:kr,duration:t?.25:.75,ease:"power3.out"})}}getAllActiveTiles(){return[...this.tiles,...this.extraTiles]}getInteractiveMeshes(){const e=[];for(const t of this.getAllActiveTiles())e.push(t.photoMesh,t.chassisMesh);return e}findTileByObject(e){for(const t of this.getAllActiveTiles())if(e===t.photoMesh||e===t.chassisMesh)return t;return null}getSelectedTile(){return this.selectedTile}selectTile(e,t,n){const i=this.selectedTile;i&&i!==e&&this.returnTileToAnchor(i,n),this.selectedTile=e;const s=window.innerWidth<768,a=s?5.1:4.55,o=new V(0,0,-1).applyQuaternion(t.quaternion),l=new V(1,0,0).applyQuaternion(t.quaternion),h=new V(0,1,0).applyQuaternion(t.quaternion),f=t.position.clone().addScaledVector(o,a).addScaledVector(l,s?0:-1.08).addScaledVector(h,s?.85:.04),p=s?1.54:1.84;sn.killTweensOf(e.group.position),sn.killTweensOf(e.group.scale);const m=n?.18:.36;sn.to(e.group.position,{x:f.x,y:f.y,z:f.z,duration:m,ease:"power3.out"}),sn.to(e.group.scale,{x:p,y:p,z:p,duration:m,ease:"power3.out"});const g=e.group.quaternion.clone(),S=t.quaternion.clone(),x={t:0};sn.to(x,{t:1,duration:m,ease:"power3.out",onUpdate:()=>{e.group.quaternion.slerpQuaternions(g,S,x.t)}}),e.setHighlight(1),e.setOpacity(1);for(const _ of this.getAllActiveTiles())_!==e&&(_.setHighlight(0),sn.to(_.photoMaterial,{opacity:.42,duration:n?.15:.45,ease:"power2.out"}))}deselectTile(e){const t=this.selectedTile;if(t){this.selectedTile=null,this.returnTileToAnchor(t,e);for(const n of this.getAllActiveTiles())sn.to(n.photoMaterial,{opacity:1,duration:e?.15:.45,ease:"power2.out"})}}returnTileToAnchor(e,t){const n=t?.18:.34;sn.killTweensOf(e.group.position),sn.killTweensOf(e.group.scale);const i=new V,s=new Kn;this.computeOrbitTransform(e,this.orbitTime,i,s,this.orbitElapsed),sn.to(e.group.position,{x:i.x,y:i.y,z:i.z,duration:n,ease:"power3.out"}),sn.to(e.group.scale,{x:kr,y:kr,z:kr,duration:n,ease:"power3.out"});const a=e.group.quaternion.clone(),o={t:0};sn.to(o,{t:1,duration:n,ease:"power3.out",onUpdate:()=>{e.group.quaternion.slerpQuaternions(a,s,o.t)}}),e.setHighlight(0)}setHoveredTile(e){this.hoveredTile!==e&&(this.hoveredTile&&this.hoveredTile!==this.selectedTile&&this.hoveredTile.setHighlight(0),this.hoveredTile=e,e&&e!==this.selectedTile&&e.setHighlight(.65))}startDrag(e,t,n,i){if(e===this.selectedTile)return;this.draggingTile=e,sn.killTweensOf(e.group.position);const s=new V(0,0,1).applyQuaternion(i.quaternion);this.dragPlane.setFromNormalAndCoplanarPoint(s,e.group.position),this.updateRaycaster(t,n,i),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect)?this.dragOffset.copy(e.group.position).sub(this.dragIntersect):this.dragOffset.set(0,0,0)}moveDrag(e,t,n){if(this.draggingTile&&(this.updateRaycaster(e,t,n),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect))){const i=this.dragIntersect.add(this.dragOffset);this.draggingTile.group.position.copy(i),this.draggingTile.orbitRadius=Math.max(1.5,Math.hypot(i.x,i.z)),this.draggingTile.orbitBaseY=i.y,this.draggingTile.orbitBaseAngle=Math.atan2(i.z,i.x)-this.orbitTime*Ac*this.draggingTile.orbitSpeedFactor}}endDrag(){this.draggingTile=null}updateRaycaster(e,t,n){const i=window.innerWidth||1,s=window.innerHeight||1;this.pointerNdc.x=e/i*2-1,this.pointerNdc.y=-(t/s)*2+1,this.raycaster.setFromCamera(this.pointerNdc,n)}setPointerNormalized(e,t){this.pointerX=xi.clamp(e,-1,1),this.pointerY=xi.clamp(t,-1,1)}setPaused(e){this.isPaused=e}clearExtraTiles(){for(const e of this.extraTiles)sn.killTweensOf(e.group.position),sn.killTweensOf(e.group.scale),this.galleryGroup.remove(e.group),e.dispose();this.extraTiles=[]}getExtraTiles(){return this.extraTiles.slice()}hide(){this.selectedTile=null,this.hoveredTile=null,this.draggingTile=null,this.galleryGroup.visible=!1}update(e,t,n,i,s){if(!this.galleryGroup.visible)return;const a=this.selectedTile?.14:s?.2:.65,o=1-Math.exp(-e*3.2);if(this.cameraParallaxX+=(this.pointerX*a-this.cameraParallaxX)*o,this.cameraParallaxY+=(this.pointerY*a*.55-this.cameraParallaxY)*o,this.isPaused||(n.position.x+=(this.cameraParallaxX-n.position.x)*o,n.position.y+=(1.65+this.cameraParallaxY-n.position.y)*o,n.position.z+=(i-n.position.z)*o,n.lookAt(0,0,0)),this.isPaused)return;const l=s?.25:1;this.orbitTime+=e*l,this.orbitElapsed=t;const h=this.getAllActiveTiles(),f=1-Math.exp(-e*6.5),p=1-Math.exp(-e*6.5);for(let m=0;m<h.length;m++){const g=h[m];g===this.selectedTile||g===this.draggingTile||(this.computeOrbitTransform(g,this.orbitTime,this.tempVec,this.tempQuat,s?0:t),g.group.position.lerp(this.tempVec,f),g.group.quaternion.slerp(this.tempQuat,p))}}}class xE{constructor(e,t,n){this.sceneManager=e,this.cubeManager=t,this.memoryGallery=n}activeTimeline=null;resetRotationBlend=0;getGalleryCameraZ(){const e=window.innerWidth||1,t=window.innerHeight||1,n=e/Math.max(t,1);return n<.72?15.6:n<1?14.2:13.2}getResetRotationBlend(){return this.resetRotationBlend}async explodeCubeToGallery(e){this.killActive(),this.cubeManager.cubeGroup.updateMatrixWorld(!0),this.memoryGallery.setPaused(!0),this.memoryGallery.attachCubeTiles(this.cubeManager.tiles);const t=this.sceneManager.camera,n=this.getGalleryCameraZ(),i=this.cubeManager.tiles,s=e?.6:3,a=e?0:8*.04+5*.07,o=s+a,l=new V,h=new Kn,f=new V;return new Promise(p=>{const m=sn.timeline({onComplete:()=>{this.cubeManager.coreMesh.visible=!1,this.memoryGallery.setPaused(!1),this.activeTimeline=null,p()}});this.activeTimeline=m;const g=this.cubeManager.coreMesh.material;m.to(g,{opacity:0,duration:e?.3:1.25,ease:"power2.inOut"},0),m.to(this.cubeManager.coreMesh.scale,{x:.4,y:.4,z:.4,duration:e?.3:1.3,ease:"power2.inOut"},0),m.to(t.position,{x:0,y:1.65,z:n,duration:o,ease:"sine.inOut",onUpdate:()=>t.lookAt(0,0,0)},0);for(let S=0;S<i.length;S++){const x=i[S],_=x.group.position.clone(),v=x.group.quaternion.clone(),P=x.group.scale.x,T=_.clone().normalize();T.lengthSq()<.001&&T.set(0,0,1);const E=e?0:S%9*.04+Math.floor(S/9)*.07,F={t:0};m.to(F,{t:1,duration:s,ease:"sine.inOut",onUpdate:()=>{const N=F.t;this.memoryGallery.getOrbitTransform(x,l,h,e),f.copy(_).lerp(l,.42).addScaledVector(T,e?.25:1.4);const L=1-N;x.group.position.set(L*L*_.x+2*L*N*f.x+N*N*l.x,L*L*_.y+2*L*N*f.y+N*N*l.y,L*L*_.z+2*L*N*f.z+N*N*l.z),x.group.quaternion.slerpQuaternions(v,h,N);const k=xi.lerp(P,kr,N);x.group.scale.setScalar(k),x.setCropProgress(N)}},E)}})}async resetGalleryToCube(e,t,n){this.killActive(),this.memoryGallery.deselectTile(!0),this.memoryGallery.setPaused(!0),await this.cubeManager.syncWithLibrary(e);const i=this.sceneManager.camera,s=this.sceneManager.computeBaseDistance(window.innerWidth,window.innerHeight);this.cubeManager.cubeGroup.scale.setScalar(1),this.resetRotationBlend=0;const a=this.cubeManager.tiles,o=this.memoryGallery.getExtraTiles(),l=n?.55:2.9,h=n?0:8*.035+5*.05,f=l+h,p=new Kn,m=new V,g=new Kn,S=new V;return new Promise(x=>{const _=sn.timeline({onComplete:()=>{this.resetRotationBlend=1,this.memoryGallery.clearExtraTiles(),this.memoryGallery.hide(),this.cubeManager.reattachAllTilesToCube(),this.activeTimeline=null,x()}});this.activeTimeline=_,_.to(this,{resetRotationBlend:1,duration:f*.55,ease:"sine.inOut"},f*.45),_.to(i.position,{x:0,y:0,z:s,duration:f,ease:"sine.inOut",onUpdate:()=>i.lookAt(0,0,0)},0);for(const P of o)_.to(P.group.position,{x:0,y:0,z:0,duration:f*.72,ease:"sine.inOut"},0),_.to(P.group.scale,{x:.01,y:.01,z:.01,duration:f*.72,ease:"sine.inOut"},0);const v=this.cubeManager.coreMesh.material;this.cubeManager.coreMesh.visible=!0,this.cubeManager.coreMesh.scale.setScalar(.35),v.opacity=0,_.to(v,{opacity:1,duration:n?.25:1.05,ease:"power2.out"},f*.52),_.to(this.cubeManager.coreMesh.scale,{x:1,y:1,z:1,duration:n?.3:1.15,ease:"power2.out"},f*.48);for(let P=0;P<a.length;P++){const T=a[P],E=T.group.position.clone(),F=T.group.quaternion.clone(),N=T.group.scale.x,L=P/a.length*Math.PI*.65,k=n?0:P%9*.035+Math.floor(P/9)*.05,C={t:0};_.to(C,{t:1,duration:l,ease:"sine.inOut",onUpdate:()=>{const w=C.t;this.cubeManager.cubeGroup.updateMatrixWorld(!0),this.cubeManager.cubeGroup.getWorldQuaternion(p),m.copy(T.cubeLocalPos).applyMatrix4(this.cubeManager.cubeGroup.matrixWorld),g.copy(p).multiply(T.cubeLocalQuat),S.copy(E).lerp(m,.52),n||(S.x+=Math.cos(L)*.72,S.y+=Math.sin(L)*.48);const z=1-w;T.group.position.set(z*z*E.x+2*z*w*S.x+w*w*m.x,z*z*E.y+2*z*w*S.y+w*w*m.y,z*z*E.z+2*z*w*S.z+w*w*m.z),T.group.quaternion.slerpQuaternions(F,g,w),T.group.scale.setScalar(xi.lerp(N,1,w)),T.setCropProgress(1-w),T.setOpacity(1),T.setHighlight(0)}},k)}})}killActive(){this.activeTimeline&&(this.activeTimeline.kill(),this.activeTimeline=null)}}const Cd=[{normal:new V(0,0,1),up:new V(0,1,0),right:new V(1,0,0)},{normal:new V(0,0,-1),up:new V(0,1,0),right:new V(-1,0,0)},{normal:new V(1,0,0),up:new V(0,1,0),right:new V(0,0,-1)},{normal:new V(-1,0,0),up:new V(0,1,0),right:new V(0,0,1)},{normal:new V(0,1,0),up:new V(0,0,-1),right:new V(1,0,0)},{normal:new V(0,-1,0),up:new V(0,0,1),right:new V(1,0,0)}],Rd=.98,ME=1.47;class SE{constructor(e,t,n){this.scene=e,this.library=t,this.textureCache=n,this.coreGeometry=new Ws(2.74,2.74,2.74),this.coreMaterial=new xp({color:328967,roughness:.55,metalness:.35,transparent:!0,opacity:1}),this.coreMesh=new Xn(this.coreGeometry,this.coreMaterial),this.cubeGroup.add(this.coreMesh),this.cubeGroup.rotation.set(this.baseRotX,this.baseRotY,0),this.scene.add(this.cubeGroup),this.createTiles()}cubeGroup=new lr;coreMesh;tiles=[];sharedResources=new vE;coreMaterial;coreGeometry;baseRotX=.42;baseRotY=-.58;pointerTargetX=0;pointerTargetY=0;pointerCurrentX=0;pointerCurrentY=0;hoverMix=0;isHovered=!1;createTiles(){const e=new Ht;let t=0;for(let n=0;n<Cd.length;n++){const i=Cd[n];e.makeBasis(i.right,i.up,i.normal);const s=new Kn().setFromRotationMatrix(e);for(let a=0;a<3;a++)for(let o=0;o<3;o++){const l=new xm(t,this.sharedResources,this.textureCache),h=(o-1)*Rd,f=(1-a)*Rd;l.cubeLocalPos.copy(i.normal).multiplyScalar(ME).addScaledVector(i.right,h).addScaledVector(i.up,f),l.cubeLocalQuat.copy(s),l.group.position.copy(l.cubeLocalPos),l.group.quaternion.copy(l.cubeLocalQuat),this.cubeGroup.add(l.group),this.tiles.push(l),t++}}}async syncWithLibrary(e){const t=e??this.library.getCubeArrangement(),n=[];for(let i=0;i<rr;i++){const s=this.tiles[i],a=t[i]??null,o=a?this.library.getPhoto(a)??null:null;n.push(s.assignPhoto(o))}await Promise.all(n)}setPointerNormalized(e,t){this.pointerTargetX=xi.clamp(e,-1,1),this.pointerTargetY=xi.clamp(t,-1,1)}setHovered(e){this.isHovered=e}getInteractiveMeshes(){const e=[this.coreMesh];for(const t of this.tiles)e.push(t.photoMesh,t.chassisMesh);return e}reattachAllTilesToCube(){for(const e of this.tiles)e.group.parent!==this.cubeGroup&&this.cubeGroup.add(e.group),e.group.position.copy(e.cubeLocalPos),e.group.quaternion.copy(e.cubeLocalQuat),e.group.scale.set(1,1,1),e.setCropProgress(0),e.setOpacity(1),e.setHighlight(0);this.coreMesh.visible=!0,this.coreMesh.scale.set(1,1,1),this.coreMaterial.opacity=1}update(e,t){const n=t?.045:.14,i=t?.018:.055;this.baseRotY+=e*n,this.baseRotX+=e*i;const s=1-Math.exp(-e*4.5);this.pointerCurrentX+=(this.pointerTargetX-this.pointerCurrentX)*s,this.pointerCurrentY+=(this.pointerTargetY-this.pointerCurrentY)*s;const a=t?.06:.22;this.cubeGroup.rotation.x=this.baseRotX+this.pointerCurrentY*a,this.cubeGroup.rotation.y=this.baseRotY+this.pointerCurrentX*a;const o=this.isHovered?1:0;this.hoverMix+=(o-this.hoverMix)*(1-Math.exp(-e*7));const l=1+this.hoverMix*.025;this.cubeGroup.scale.setScalar(l)}getSharedResources(){return this.sharedResources}dispose(){for(const e of this.tiles)e.dispose();this.coreGeometry.dispose(),this.coreMaterial.dispose(),this.sharedResources.dispose()}}class bE{constructor(e){this.canvas=e,this.scene=new cS,this.scene.background=new At(592916),this.scene.fog=new Xu(592916,.012);const t=window.innerWidth||1,n=window.innerHeight||1;this.camera=new Hn(this.computeFov(t,n),t/n,.1,140),this.camera.position.set(0,0,this.computeBaseDistance(t,n)),this.renderer=new lS({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1),this.renderer.outputColorSpace=An,this.renderer.toneMapping=Od,this.renderer.toneMappingExposure=1.02,this.setupLighting(),this.bindResize()}scene;camera;renderer;raycaster=new Sp;pointerNdc=new Ie;clock=new YS;frameCallbacks=new Set;rafId=null;resizeObserver=null;computeFov(e,t){return e/Math.max(t,1)<.78?50:42}computeBaseDistance(e,t){const n=e/Math.max(t,1);return n<.7?10.6:n<1?9.4:8.4}setupLighting(){const e=new qS(16777215,.36);this.scene.add(e);const t=new ad(16775150,1.05);t.position.set(6.5,8.5,9.5),this.scene.add(t);const n=new ad(11717887,.45);n.position.set(-7.5,-3.5,6),this.scene.add(n);const i=new sd(16777215,.9,36,1.4);i.position.set(0,5.5,-9.5),this.scene.add(i);const s=new sd(16769218,.35,28,1.5);s.position.set(4.5,-6,4.5),this.scene.add(s)}bindResize(){const e=()=>{const t=window.innerWidth||1,n=window.innerHeight||1;this.camera.fov=this.computeFov(t,n),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1)};window.addEventListener("resize",e),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(e),this.resizeObserver.observe(document.documentElement))}onFrame(e){return this.frameCallbacks.add(e),()=>this.frameCallbacks.delete(e)}start(){if(this.rafId!==null)return;this.clock.start();const e=()=>{this.rafId=requestAnimationFrame(e);const t=Math.min(this.clock.getDelta(),.05),n=this.clock.elapsedTime;for(const i of this.frameCallbacks)i(t,n);this.renderer.render(this.scene,this.camera)};e()}raycast(e,t,n,i=!0){const s=this.canvas.getBoundingClientRect();return s.width===0||s.height===0?[]:(this.pointerNdc.x=(e-s.left)/s.width*2-1,this.pointerNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.intersectObjects(n,i))}dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeObserver?.disconnect(),this.renderer.dispose()}}function Pd(r){return r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KB`:r<1024*1024*1024?`${(r/(1024*1024)).toFixed(1)} MB`:`${(r/(1024*1024*1024)).toFixed(2)} GB`}class EE{constructor(e,t,n){this.library=t,this.callbacks=n,this.overlayEl=document.createElement("div"),this.overlayEl.className="library-overlay",this.overlayEl.setAttribute("aria-hidden","true"),this.overlayEl.setAttribute("role","dialog"),this.overlayEl.setAttribute("aria-label","My Memories library"),this.overlayEl.innerHTML=`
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
    `,e.appendChild(this.overlayEl),this.searchInput=this.overlayEl.querySelector(".library-search"),this.gridEl=this.overlayEl.querySelector(".library-grid"),this.countEl=this.overlayEl.querySelector(".lib-total-count"),this.storageEl=this.overlayEl.querySelector(".lib-storage-used"),this.selectionBarEl=this.overlayEl.querySelector(".library-selection-bar"),this.selectedCountEl=this.overlayEl.querySelector(".lib-selected-count"),this.selectToggleBtn=this.overlayEl.querySelector(".lib-select-toggle"),this.deleteAllBtn=this.overlayEl.querySelector(".lib-delete-all-btn"),this.previewEl=this.overlayEl.querySelector(".preview-modal"),this.previewImg=this.overlayEl.querySelector(".preview-image"),this.previewTitle=this.overlayEl.querySelector(".preview-filename"),this.previewMeta=this.overlayEl.querySelector(".preview-meta"),this.previewNoteInput=this.overlayEl.querySelector(".preview-note-textarea"),this.previewSaveStatus=this.overlayEl.querySelector(".preview-save-status"),this.confirmEl=this.overlayEl.querySelector(".confirm-modal"),this.confirmTitleEl=this.overlayEl.querySelector(".confirm-title"),this.confirmDescEl=this.overlayEl.querySelector(".confirm-desc"),this.confirmAcceptBtn=this.overlayEl.querySelector(".confirm-accept-btn"),this.bindEvents()}overlayEl;searchInput;gridEl;countEl;storageEl;selectionBarEl;selectedCountEl;selectToggleBtn;deleteAllBtn;previewEl;previewImg;previewTitle;previewMeta;previewNoteInput;previewSaveStatus;confirmEl;confirmTitleEl;confirmDescEl;confirmAcceptBtn;isOpen=!1;selectionMode=!1;selectedIds=new Set;searchQuery="";previewPhotoId=null;previewObjectUrl=null;previewNoteTimer=null;pendingConfirmAction=null;bindEvents(){this.overlayEl.querySelector(".library-backdrop").addEventListener("click",()=>this.close()),this.overlayEl.querySelector(".lib-close-btn").addEventListener("click",()=>this.close()),this.overlayEl.querySelector(".lib-add-btn").addEventListener("click",()=>this.callbacks.onRequestAddPhotos()),this.searchInput.addEventListener("input",()=>{this.searchQuery=this.searchInput.value.trim().toLowerCase(),this.renderGrid()}),this.selectToggleBtn.addEventListener("click",()=>{this.selectionMode=!this.selectionMode,this.selectionMode||this.selectedIds.clear(),this.updateSelectionBar(),this.renderGrid()}),this.overlayEl.querySelector(".lib-select-all-btn").addEventListener("click",()=>{const e=this.getFilteredPhotos();if(this.selectedIds.size===e.length)this.selectedIds.clear();else for(const t of e)this.selectedIds.add(t.id);this.updateSelectionBar(),this.renderGrid()}),this.overlayEl.querySelector(".lib-delete-selected-btn").addEventListener("click",()=>{const e=Array.from(this.selectedIds);e.length!==0&&this.openConfirm(`Delete ${e.length} ${e.length===1?"memory":"memories"}?`,"Selected photographs and their notes will be permanently removed from this device.",async()=>{await this.callbacks.onDeletePhotos(e),this.selectedIds.clear(),this.selectionMode=!1,this.updateSelectionBar(),await this.refresh()})}),this.deleteAllBtn.addEventListener("click",()=>{this.library.getPhotoCount()!==0&&this.openConfirm("Clear all memories?","Every photograph and note in your local library will be permanently deleted.",async()=>{await this.callbacks.onDeleteAllPhotos(),this.selectedIds.clear(),this.selectionMode=!1,this.updateSelectionBar(),await this.refresh()})}),this.overlayEl.querySelector(".lib-export-btn").addEventListener("click",()=>{this.callbacks.onExportBackup()}),this.overlayEl.querySelector(".lib-import-btn").addEventListener("click",()=>{this.callbacks.onRequestImportBackup()}),this.overlayEl.querySelector(".preview-backdrop").addEventListener("click",()=>this.closePreview()),this.overlayEl.querySelector(".preview-close-btn").addEventListener("click",()=>this.closePreview()),this.overlayEl.querySelector(".preview-nav.prev").addEventListener("click",()=>this.navigatePreview(-1)),this.overlayEl.querySelector(".preview-nav.next").addEventListener("click",()=>this.navigatePreview(1)),this.overlayEl.querySelector(".preview-delete-btn").addEventListener("click",()=>{const e=this.previewPhotoId;if(!e)return;const t=this.library.getPhoto(e);this.openConfirm("Delete this memory?",`“${t?.fileName??"Photo"}” and its note will be permanently removed.`,async()=>{this.closePreview(),await this.callbacks.onDeletePhotos([e]),await this.refresh()})}),this.previewNoteInput.addEventListener("input",()=>{const e=this.previewPhotoId;e&&(this.previewSaveStatus.textContent="SAVING...",this.previewNoteTimer!==null&&window.clearTimeout(this.previewNoteTimer),this.previewNoteTimer=window.setTimeout(async()=>{await this.callbacks.onSaveNote(e,this.previewNoteInput.value),this.previewPhotoId===e&&(this.previewSaveStatus.textContent="SAVED",this.renderGrid())},300))}),this.overlayEl.querySelector(".confirm-cancel-btn").addEventListener("click",()=>this.closeConfirm()),this.confirmAcceptBtn.addEventListener("click",async()=>{const e=this.pendingConfirmAction;this.closeConfirm(),e&&await e()})}open(){this.isOpen||(this.isOpen=!0,this.overlayEl.classList.add("is-open"),this.overlayEl.setAttribute("aria-hidden","false"),this.callbacks.onOpenStateChange?.(!0),this.refresh())}close(){this.isOpen&&(this.closeConfirm(),this.closePreview(),this.isOpen=!1,this.overlayEl.classList.remove("is-open"),this.overlayEl.setAttribute("aria-hidden","true"),this.callbacks.onOpenStateChange?.(!1))}getIsOpen(){return this.isOpen}hasActiveModal(){return this.confirmEl.classList.contains("is-open")||this.previewEl.classList.contains("is-open")}handleEscape(){return this.confirmEl.classList.contains("is-open")?(this.closeConfirm(),!0):this.previewEl.classList.contains("is-open")?(this.closePreview(),!0):this.isOpen?(this.close(),!0):!1}handleArrowNavigation(e){return!this.previewEl.classList.contains("is-open")||document.activeElement===this.previewNoteInput?!1:(this.navigatePreview(e),!0)}isTypingInInput(){return document.activeElement===this.searchInput||document.activeElement===this.previewNoteInput}async refresh(){if(!this.isOpen)return;this.renderGrid();const e=await this.library.getStorageStats();this.countEl.textContent=`${e.photoCount} ${e.photoCount===1?"PHOTO":"PHOTOS"}`,this.storageEl.textContent=`${Pd(e.totalBytes)} USED`,this.deleteAllBtn.disabled=e.photoCount===0}getFilteredPhotos(){const e=this.library.getAllPhotos();return this.searchQuery?e.filter(t=>t.fileName.toLowerCase().includes(this.searchQuery)):e}updateSelectionBar(){this.selectToggleBtn.classList.toggle("is-active",this.selectionMode),this.selectToggleBtn.textContent=this.selectionMode?"DONE":"SELECT",this.selectionBarEl.hidden=!this.selectionMode,this.selectedCountEl.textContent=`${this.selectedIds.size} SELECTED`}renderGrid(){const e=this.getFilteredPhotos();if(this.gridEl.innerHTML="",e.length===0){const n=document.createElement("div");n.className="library-empty",n.innerHTML=this.searchQuery?`<p>No memories match “${this.escapeHtml(this.searchQuery)}”.</p>`:"<p>Your collection is empty.</p><span>Add personal photographs to build your 3D Rubik cube.</span>",this.gridEl.appendChild(n);return}const t=document.createDocumentFragment();for(const n of e){const i=document.createElement("div");i.className="library-card";const s=this.selectedIds.has(n.id);s&&i.classList.add("is-selected"),this.selectionMode&&i.classList.add("is-selecting");const a=this.library.getThumbnailUrl(n.id)??"",o=n.note.trim().length>0;i.innerHTML=`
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
      `;const l=i.querySelector(".library-thumb-wrap"),h=i.querySelector(".library-card-delete"),f=i.querySelector(".library-card-check");h.addEventListener("click",p=>{p.stopPropagation(),this.openConfirm("Delete this memory?",`“${n.fileName}” and its note will be permanently removed.`,async()=>{this.selectedIds.delete(n.id),await this.callbacks.onDeletePhotos([n.id]),await this.refresh()})}),f.addEventListener("click",p=>{p.stopPropagation(),this.togglePhotoSelection(n.id)}),l.addEventListener("click",()=>{this.selectionMode?this.togglePhotoSelection(n.id):this.openPreview(n.id)}),t.appendChild(i)}this.gridEl.appendChild(t)}togglePhotoSelection(e){this.selectedIds.has(e)?this.selectedIds.delete(e):this.selectedIds.add(e),this.updateSelectionBar(),this.renderGrid()}openPreview(e){const t=this.library.getPhoto(e);if(!t)return;this.revokePreviewUrl();const n=this.library.createFullPreviewUrl(e);if(!n)return;this.previewPhotoId=e,this.previewObjectUrl=n,this.previewImg.src=n,this.previewImg.alt=t.fileName,this.previewTitle.textContent=t.fileName;const i=t.metadata.width&&t.metadata.height?`${t.metadata.width}×${t.metadata.height} · `:"";this.previewMeta.textContent=`${i}${Pd(t.metadata.size)}`,this.previewNoteInput.value=t.note,this.previewSaveStatus.textContent=t.note.length>0?"SAVED":"",this.previewEl.classList.add("is-open"),this.previewEl.setAttribute("aria-hidden","false")}closePreview(){this.previewNoteTimer!==null&&(window.clearTimeout(this.previewNoteTimer),this.previewNoteTimer=null,this.previewPhotoId&&this.callbacks.onSaveNote(this.previewPhotoId,this.previewNoteInput.value)),this.previewPhotoId=null,this.previewEl.classList.remove("is-open"),this.previewEl.setAttribute("aria-hidden","true"),this.previewImg.removeAttribute("src"),this.revokePreviewUrl()}navigatePreview(e){if(!this.previewPhotoId)return;const t=this.getFilteredPhotos();if(t.length<=1)return;const n=t.findIndex(s=>s.id===this.previewPhotoId);if(n===-1)return;const i=(n+e+t.length)%t.length;this.openPreview(t[i].id)}revokePreviewUrl(){this.previewObjectUrl&&(URL.revokeObjectURL(this.previewObjectUrl),this.previewObjectUrl=null)}openConfirm(e,t,n){this.confirmTitleEl.textContent=e,this.confirmDescEl.textContent=t,this.pendingConfirmAction=n,this.confirmEl.classList.add("is-open"),this.confirmEl.setAttribute("aria-hidden","false")}closeConfirm(){this.pendingConfirmAction=null,this.confirmEl.classList.remove("is-open"),this.confirmEl.setAttribute("aria-hidden","true")}escapeHtml(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class wE{constructor(e,t){this.callbacks=t,this.panelEl=document.createElement("aside"),this.panelEl.className="note-panel",this.panelEl.setAttribute("aria-label","Memory note"),this.panelEl.setAttribute("aria-hidden","true"),this.panelEl.innerHTML=`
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
    `,e.appendChild(this.panelEl),this.fileNameEl=this.panelEl.querySelector(".note-panel-filename"),this.statusEl=this.panelEl.querySelector(".note-save-status"),this.textarea=this.panelEl.querySelector(".note-textarea"),this.closeBtn=this.panelEl.querySelector(".note-close-btn"),this.prevBtn=this.panelEl.querySelector(".note-prev-btn"),this.nextBtn=this.panelEl.querySelector(".note-next-btn"),this.bindEvents()}panelEl;fileNameEl;statusEl;textarea;closeBtn;prevBtn;nextBtn;currentPhotoId=null;debounceTimer=null;lastSavedValue="";isSaving=!1;bindEvents(){this.textarea.addEventListener("input",()=>{this.currentPhotoId&&(this.statusEl.textContent="SAVING...",this.statusEl.classList.add("is-visible"),this.debounceTimer!==null&&window.clearTimeout(this.debounceTimer),this.debounceTimer=window.setTimeout(()=>{this.flushSave()},320))}),this.textarea.addEventListener("blur",()=>{this.flushSave()}),this.closeBtn.addEventListener("click",()=>{this.flushSave(),this.callbacks.onClose()}),this.prevBtn.addEventListener("click",()=>{this.flushSave(),this.callbacks.onNavigate(-1)}),this.nextBtn.addEventListener("click",()=>{this.flushSave(),this.callbacks.onNavigate(1)})}show(e){this.currentPhotoId&&this.currentPhotoId!==e.id&&this.flushSave(),this.currentPhotoId=e.id,this.fileNameEl.textContent=e.fileName,this.fileNameEl.title=e.fileName,this.textarea.value=e.note,this.lastSavedValue=e.note,this.statusEl.textContent=e.note.length>0?"SAVED":"",this.statusEl.classList.toggle("is-visible",e.note.length>0),this.panelEl.classList.add("is-open"),this.panelEl.setAttribute("aria-hidden","false")}hide(){this.flushSave(),this.currentPhotoId=null,this.panelEl.classList.remove("is-open"),this.panelEl.setAttribute("aria-hidden","true")}isOpen(){return this.currentPhotoId!==null}getCurrentPhotoId(){return this.currentPhotoId}isFocusedInInput(){return document.activeElement===this.textarea}async flushSave(){this.debounceTimer!==null&&(window.clearTimeout(this.debounceTimer),this.debounceTimer=null);const e=this.currentPhotoId;if(!e||this.isSaving)return;const t=this.textarea.value;if(t!==this.lastSavedValue){this.isSaving=!0;try{await this.callbacks.onSaveNote(e,t),this.currentPhotoId===e&&(this.lastSavedValue=t,this.statusEl.textContent="SAVED",this.statusEl.classList.add("is-visible"))}finally{this.isSaving=!1}}}}class TE{constructor(e,t,n){this.toastContainer=t,this.callbacks=n,this.hudEl=document.createElement("div"),this.hudEl.className="hud-layer",this.hudEl.innerHTML=`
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
    `,e.appendChild(this.hudEl),this.cubePromptEl=this.hudEl.querySelector(".cube-prompt"),this.resetBtn=this.hudEl.querySelector(".reset-btn"),this.libraryBtn=this.hudEl.querySelector(".hud-library-btn"),this.audioBtn=this.hudEl.querySelector(".hud-audio-btn"),this.motionBtn=this.hudEl.querySelector(".hud-motion-btn"),this.fullscreenBtn=this.hudEl.querySelector(".hud-fullscreen-btn"),this.uploadBannerEl=this.hudEl.querySelector(".upload-progress-pill"),this.uploadTextEl=this.hudEl.querySelector(".upload-progress-text"),this.bindEvents()}hudEl;cubePromptEl;resetBtn;libraryBtn;audioBtn;motionBtn;fullscreenBtn;uploadBannerEl;uploadTextEl;bindEvents(){this.libraryBtn.addEventListener("click",()=>this.callbacks.onOpenLibrary()),this.resetBtn.addEventListener("click",()=>this.callbacks.onResetCube()),this.fullscreenBtn.addEventListener("click",()=>this.callbacks.onToggleFullscreen()),this.audioBtn.addEventListener("click",()=>{const e=this.callbacks.onToggleAudio();this.setAudioActive(e)}),this.motionBtn.addEventListener("click",()=>{const e=this.callbacks.onToggleReducedMotion();this.setReducedMotionActive(e)})}setMode(e,t){const n=e==="EXPLODING"||e==="RESETTING";this.hudEl.classList.toggle("is-transitioning",n),this.cubePromptEl.hidden=e!=="CUBE",this.resetBtn.hidden=e!=="GALLERY",this.updatePhotoCount(t)}updatePhotoCount(e){this.cubePromptEl.textContent=e===0?"DROP OR OPEN MY MEMORIES TO ADD PHOTOS":"CLICK TO RELEASE MEMORIES"}setAudioActive(e){this.audioBtn.classList.toggle("is-active",e),this.audioBtn.title=e?"Music (On)":"Music (Off)",this.audioBtn.innerHTML=e?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/></svg>':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>'}setReducedMotionActive(e){this.motionBtn.classList.toggle("is-active",e),this.motionBtn.title=e?"Reduced motion (On)":"Reduced motion (Off)"}setUploadProgress(e,t="IMPORTING PHOTOS..."){this.uploadBannerEl.hidden=!e,this.uploadTextEl.textContent=t}showToast(e,t="info"){const n=document.createElement("div");n.className=`toast toast-${t}`,n.textContent=e,this.toastContainer.appendChild(n),requestAnimationFrame(()=>{n.classList.add("is-visible")}),window.setTimeout(()=>{n.classList.remove("is-visible"),window.setTimeout(()=>n.remove(),350)},3800)}}class AE{storage=new Og;library=new Yg(this.storage);importer=new kg(this.library);audio=new Cg;sceneManager;textureCache;cubeManager;memoryGallery;animationController;overlay;notePanel;libraryUI;mode="CUBE";prefs=this.storage.getPreferences();canvas=document.getElementById("scene-canvas");photoFileInput=document.getElementById("photo-file-input");backupFileInput=document.getElementById("backup-file-input");dropOverlay=document.getElementById("drop-overlay");loadingScreen=document.getElementById("loading-screen");appRoot=document.getElementById("app");pointerDownX=0;pointerDownY=0;pointerActive=!1;isDraggingCard=!1;dragCandidateTile=null;dragDepth=0;async start(){await this.library.init(),this.sceneManager=new bE(this.canvas),this.textureCache=new _E(this.sceneManager.renderer),this.library.setTextureDisposeHandler(e=>this.textureCache.disposeByIds(e)),this.cubeManager=new SE(this.sceneManager.scene,this.library,this.textureCache),await this.cubeManager.syncWithLibrary(),this.memoryGallery=new yE(this.sceneManager.scene,this.cubeManager.getSharedResources(),this.textureCache),this.animationController=new xE(this.sceneManager,this.cubeManager,this.memoryGallery),this.setupUI(),this.bindInputs(),this.bindDragAndDrop(),this.sceneManager.onFrame((e,t)=>{if(this.mode==="CUBE")this.cubeManager.update(e,this.prefs.reducedMotion);else if(this.mode==="EXPLODING")this.memoryGallery.advanceOrbitClock(e,t,this.prefs.reducedMotion);else if(this.mode==="GALLERY")this.memoryGallery.update(e,t,this.sceneManager.camera,this.animationController.getGalleryCameraZ(),this.prefs.reducedMotion);else if(this.mode==="RESETTING"){const n=this.animationController.getResetRotationBlend();n>0&&this.cubeManager.update(e*n,this.prefs.reducedMotion)}}),this.sceneManager.start(),this.overlay.setMode(this.mode,this.library.getPhotoCount()),this.overlay.setReducedMotionActive(this.prefs.reducedMotion),this.overlay.setAudioActive(!1),requestAnimationFrame(()=>{this.appRoot.classList.add("is-ready"),this.loadingScreen.classList.add("is-hidden")})}setupUI(){const e=document.getElementById("hud-root"),t=document.getElementById("note-root"),n=document.getElementById("library-root"),i=document.getElementById("toast-root");this.overlay=new TE(e,i,{onOpenLibrary:()=>this.libraryUI.open(),onResetCube:()=>void this.handleResetToCube(),onToggleAudio:()=>this.audio.toggle(),onToggleReducedMotion:()=>(this.prefs.reducedMotion=!this.prefs.reducedMotion,this.storage.savePreferences(this.prefs),this.prefs.reducedMotion),onToggleFullscreen:()=>this.toggleFullscreen()});const s=a=>{if(window.removeEventListener("pointerdown",s),window.removeEventListener("keydown",s),!a.target?.closest(".hud-audio-btn")&&!this.audio.isUserMuted()&&!this.audio.isEnabled()){const l=this.audio.tryAutoStart();this.overlay.setAudioActive(l)}};window.addEventListener("pointerdown",s,{passive:!0}),window.addEventListener("keydown",s,{passive:!0}),this.notePanel=new wE(t,{onSaveNote:async(a,o)=>{await this.library.updateNote(a,o)},onClose:()=>{this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion)},onNavigate:a=>{this.navigateGallerySelection(a)}}),this.libraryUI=new EE(n,this.library,{onRequestAddPhotos:()=>this.openPhotoPicker(),onDeletePhotos:async a=>{await this.handleDeletePhotos(a)},onDeleteAllPhotos:async()=>{await this.handleDeleteAllPhotos()},onSaveNote:async(a,o)=>{if(await this.library.updateNote(a,o),this.notePanel.getCurrentPhotoId()===a){const l=this.library.getPhoto(a);l&&this.notePanel.show(l)}},onExportBackup:async()=>{await this.handleExportBackup()},onRequestImportBackup:()=>{this.backupFileInput.value="",this.backupFileInput.click()}}),this.library.subscribe(()=>{this.overlay.updatePhotoCount(this.library.getPhotoCount()),this.libraryUI.getIsOpen()&&this.libraryUI.refresh()})}bindInputs(){this.photoFileInput.addEventListener("change",async()=>{this.photoFileInput.files&&this.photoFileInput.files.length>0&&(await this.handleImportFiles(this.photoFileInput.files),this.photoFileInput.value="")}),this.backupFileInput.addEventListener("change",async()=>{const t=this.backupFileInput.files?.[0];t&&(await this.handleImportBackup(t),this.backupFileInput.value="")}),this.canvas.addEventListener("pointermove",t=>{const n=window.innerWidth||1,i=window.innerHeight||1,s=t.clientX/n*2-1,a=-(t.clientY/i)*2+1;if(this.cubeManager.setPointerNormalized(s,a),this.memoryGallery.setPointerNormalized(s,a),this.libraryUI.getIsOpen()){this.canvas.style.cursor="default";return}if(this.mode==="GALLERY"&&this.pointerActive&&this.dragCandidateTile){const o=Math.hypot(t.clientX-this.pointerDownX,t.clientY-this.pointerDownY);if(!this.isDraggingCard&&o>6&&(this.isDraggingCard=!0,this.memoryGallery.startDrag(this.dragCandidateTile,t.clientX,t.clientY,this.sceneManager.camera),this.canvas.style.cursor="grabbing"),this.isDraggingCard){this.memoryGallery.moveDrag(t.clientX,t.clientY,this.sceneManager.camera);return}}if(this.mode==="CUBE"){const l=this.sceneManager.raycast(t.clientX,t.clientY,this.cubeManager.getInteractiveMeshes(),!1).length>0;this.cubeManager.setHovered(l),this.canvas.style.cursor=l?"pointer":"default"}else if(this.mode==="GALLERY"){const o=this.sceneManager.raycast(t.clientX,t.clientY,this.memoryGallery.getInteractiveMeshes(),!1),l=o.length>0?this.memoryGallery.findTileByObject(o[0].object):null;this.memoryGallery.setHoveredTile(l),this.canvas.style.cursor=l?"pointer":"default"}else this.canvas.style.cursor="default"}),this.canvas.addEventListener("pointerdown",t=>{if(!this.libraryUI.getIsOpen()&&!(t.button!==0&&t.pointerType==="mouse"))if(this.pointerActive=!0,this.isDraggingCard=!1,this.pointerDownX=t.clientX,this.pointerDownY=t.clientY,this.mode==="GALLERY"){const n=this.sceneManager.raycast(t.clientX,t.clientY,this.memoryGallery.getInteractiveMeshes(),!1);this.dragCandidateTile=n.length>0?this.memoryGallery.findTileByObject(n[0].object):null}else this.dragCandidateTile=null});const e=t=>{if(!this.pointerActive)return;const n=this.isDraggingCard;if(this.pointerActive=!1,this.isDraggingCard=!1,this.dragCandidateTile=null,n){this.memoryGallery.endDrag(),this.canvas.style.cursor="default";return}if(!(this.libraryUI.getIsOpen()||Math.hypot(t.clientX-this.pointerDownX,t.clientY-this.pointerDownY)>8)){if(this.mode==="CUBE")this.sceneManager.raycast(t.clientX,t.clientY,this.cubeManager.getInteractiveMeshes(),!1).length>0&&this.handleExplodeCube();else if(this.mode==="GALLERY"){const s=this.sceneManager.raycast(t.clientX,t.clientY,this.memoryGallery.getInteractiveMeshes(),!1),a=s.length>0?this.memoryGallery.findTileByObject(s[0].object):null;a?this.selectGalleryTile(a):this.memoryGallery.getSelectedTile()&&(this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion))}}};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),window.addEventListener("keydown",t=>{if(t.key==="Escape"){if(this.libraryUI.handleEscape())return;this.mode==="GALLERY"&&this.memoryGallery.getSelectedTile()&&(this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion));return}if(!(this.notePanel.isFocusedInInput()||this.libraryUI.isTypingInInput())){if(this.libraryUI.getIsOpen()){t.key==="ArrowLeft"?this.libraryUI.handleArrowNavigation(-1):t.key==="ArrowRight"&&this.libraryUI.handleArrowNavigation(1);return}(t.key==="r"||t.key==="R")&&this.mode==="GALLERY"?(t.preventDefault(),this.handleResetToCube()):t.key==="ArrowLeft"&&this.mode==="GALLERY"&&this.notePanel.isOpen()?this.navigateGallerySelection(-1):t.key==="ArrowRight"&&this.mode==="GALLERY"&&this.notePanel.isOpen()&&this.navigateGallerySelection(1)}})}bindDragAndDrop(){const e=t=>!!(t.dataTransfer?.types&&Array.from(t.dataTransfer.types).includes("Files"));window.addEventListener("dragenter",t=>{e(t)&&(t.preventDefault(),this.dragDepth++,this.dropOverlay.classList.add("is-active"),this.dropOverlay.setAttribute("aria-hidden","false"))}),window.addEventListener("dragover",t=>{e(t)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"))}),window.addEventListener("dragleave",t=>{e(t)&&(t.preventDefault(),this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0&&(this.dropOverlay.classList.remove("is-active"),this.dropOverlay.setAttribute("aria-hidden","true")))}),window.addEventListener("drop",t=>{t.preventDefault(),this.dragDepth=0,this.dropOverlay.classList.remove("is-active"),this.dropOverlay.setAttribute("aria-hidden","true");const n=t.dataTransfer?.files;n&&n.length>0&&this.handleImportFiles(n)})}openPhotoPicker(){this.photoFileInput.value="",this.photoFileInput.click()}async handleExplodeCube(){if(this.mode==="CUBE"){if(this.library.getPhotoCount()===0){this.overlay.showToast("Add personal photos to release your memories.","info"),this.openPhotoPicker();return}this.mode="EXPLODING",this.cubeManager.setHovered(!1),this.canvas.style.cursor="default",this.overlay.setMode(this.mode,this.library.getPhotoCount()),await this.animationController.explodeCubeToGallery(this.prefs.reducedMotion),this.mode="GALLERY",this.overlay.setMode(this.mode,this.library.getPhotoCount())}}async handleResetToCube(){if(this.mode!=="GALLERY")return;await this.notePanel.flushSave(),this.notePanel.hide(),this.mode="RESETTING",this.canvas.style.cursor="default",this.overlay.setMode(this.mode,this.library.getPhotoCount());const e=await this.library.reshuffleCubeArrangement();await this.animationController.resetGalleryToCube(e,this.library,this.prefs.reducedMotion),this.mode="CUBE",this.overlay.setMode(this.mode,this.library.getPhotoCount())}selectGalleryTile(e){if(!e.photoId)return;const t=this.library.getPhoto(e.photoId);t&&(this.memoryGallery.selectTile(e,this.sceneManager.camera,this.prefs.reducedMotion),this.notePanel.show(t))}navigateGallerySelection(e){const t=this.memoryGallery.getAllActiveTiles().filter(a=>!!a.photoId);if(t.length===0)return;const n=this.memoryGallery.getSelectedTile();if(!n){this.selectGalleryTile(t[0]);return}const i=t.indexOf(n),s=n.photoId;for(let a=1;a<=t.length;a++){const o=(i+e*a+t.length*2)%t.length,l=t[o];if(l.photoId!==s||a===t.length){this.selectGalleryTile(l);return}}}async handleImportFiles(e){this.overlay.setUploadProgress(!0,"IMPORTING PHOTOS...");try{const t=await this.importer.importFiles(e,n=>{n.total>1&&this.overlay.setUploadProgress(!0,`IMPORTING ${Math.min(n.completed+1,n.total)} / ${n.total}`)});if(t.added.length>0){if(this.mode==="CUBE")await this.cubeManager.syncWithLibrary();else if(this.mode==="GALLERY"){const n=new Set(this.library.getAllPhotos().map(s=>s.id));this.cubeManager.tiles.some(s=>s.photoId!==null&&!n.has(s.photoId))?await this.cubeManager.syncWithLibrary():await this.memoryGallery.addNewPhotoCards(t.added,this.prefs.reducedMotion)}this.overlay.showToast(`Added ${t.added.length} ${t.added.length===1?"memory":"memories"}.`,"success")}if(t.quotaError)this.overlay.showToast("Browser storage space is full. Delete some photos or export a backup.","error");else if(t.rejected.length>0){const n=t.rejected[0],i=t.rejected.length===1?`${n.fileName}: ${n.reason}`:`${t.rejected.length} files skipped (${n.reason}).`;this.overlay.showToast(i,"error")}}catch{this.overlay.showToast("Unable to import selected files.","error")}finally{this.overlay.setUploadProgress(!1)}}async handleDeletePhotos(e){const t=this.notePanel.getCurrentPhotoId();if(t&&e.includes(t)&&(this.notePanel.hide(),this.memoryGallery.deselectTile(this.prefs.reducedMotion)),await this.library.deletePhotos(e),await this.cubeManager.syncWithLibrary(),this.mode==="GALLERY"){const n=new Set(e);for(const i of this.memoryGallery.getExtraTiles())i.photoId&&n.has(i.photoId)&&(i.group.visible=!1,i.photoId=null);this.library.getPhotoCount()===0&&await this.handleResetToCube()}}async handleDeleteAllPhotos(){this.notePanel.hide(),this.memoryGallery.deselectTile(!0),await this.library.deleteAllPhotos(),await this.cubeManager.syncWithLibrary(),this.mode==="GALLERY"&&await this.handleResetToCube(),this.overlay.showToast("All memories cleared from local storage.","info")}async handleExportBackup(){if(this.library.getPhotoCount()===0){this.overlay.showToast("No memories to export yet.","info");return}this.overlay.setUploadProgress(!0,"PREPARING BACKUP...");try{const e=await this.importer.exportBackup(),t=URL.createObjectURL(e),n=document.createElement("a"),i=new Date().toISOString().slice(0,10);n.href=t,n.download=`memory-cube-backup-${i}.json`,document.body.appendChild(n),n.click(),n.remove(),URL.revokeObjectURL(t),this.overlay.showToast("Backup exported.","success")}catch{this.overlay.showToast("Failed to export backup.","error")}finally{this.overlay.setUploadProgress(!1)}}async handleImportBackup(e){this.overlay.setUploadProgress(!0,"RESTORING BACKUP...");try{const t=await this.importer.importBackup(e);t.restored>0?(await this.cubeManager.syncWithLibrary(),this.overlay.showToast(`Restored ${t.restored} ${t.restored===1?"memory":"memories"}.`,"success")):t.quotaError?this.overlay.showToast("Storage space insufficient to restore backup.","error"):this.overlay.showToast("No new memories found in backup.","info"),this.libraryUI.getIsOpen()&&await this.libraryUI.refresh()}catch{this.overlay.showToast("Invalid or corrupted backup file.","error")}finally{this.overlay.setUploadProgress(!1)}}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}}const CE=new AE;CE.start();
